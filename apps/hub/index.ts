import { randomUUIDv7, type ServerWebSocket } from 'bun';
import type { IncomingMessage, SignupIncomingMessage } from 'common/types';
import { prismaClient } from 'db/client';
import { PublicKey } from '@solana/web3.js';
import nacl from 'tweetnacl';
import nacl_util from 'tweetnacl-util';

const availableValidators: {
  validatorId: String;
  socket: ServerWebSocket<unknown>;
  publicKey: string;
}[] = [];

const CALLBACKS: { [callbackId: string]: (data: IncomingMessage) => void } = {};
const COST_PER_VALIDATION = 100; // in lamports

Bun.serve({
  fetch(req, server) {
    // upgrade the request to a WebSocket
    if (server.upgrade(req)) {
      return; // do not return a Response
    }
    return new Response('Upgrade failed', { status: 500 });
  },
  port: 8081,
  websocket: {
    async message(ws, message: string) {
      const data = JSON.parse(message);
      if (data.type === 'signup') {
        const verified = await verifyMessage(
          `Signed Message for ${data.data.callbackId}, ${data.data.publicKey}`,
          data.data.publicKey,
          data.data.signedMessage
        );

        if (verified) {
          await signupHandler(ws, data.data);
        }
      } else if (data.type === 'validate') {
        CALLBACKS[data.data.callbackId]?.(data);
        delete CALLBACKS[data.data.callbackId];
      }
    },

    async close(ws) {
      availableValidators.splice(
        availableValidators.findIndex((v) => v.socket === ws),
        1
      );
    },
  },
});

async function signupHandler(
  ws: ServerWebSocket<unknown>,
  data: SignupIncomingMessage
) {
  const existing = await prismaClient.validator.findFirst({
    where: {
      publicKey: data.publicKey,
    },
  });

  if (existing) {
    ws.send(
      JSON.stringify({
        type: 'signup',
        data: {
          validatorId: existing.id,
          callbackId: data.callbackId,
        },
      })
    );

    availableValidators.push({
      validatorId: existing.id,
      publicKey: existing.publicKey,
      socket: ws,
    });

    return;
  }

  //TODO: Given the ip, return the location
  const validator = await prismaClient.validator.create({
    data: {
      ip: data.ip,
      publicKey: data.publicKey,
      location: 'unknown',
    },
  });

  ws.send(
    JSON.stringify({
      type: 'signup',
      data: {
        validatorId: validator.id,
        callbackId: data.callbackId,
      },
    })
  );

  availableValidators.push({
    validatorId: validator.id,
    socket: ws,
    publicKey: validator.publicKey,
  });
}

async function verifyMessage(
  message: string,
  publicKey: string,
  signature: string
) {
  const messageBytes = nacl_util.decodeUTF8(message);
  const result = nacl.sign.detached.verify(
    messageBytes,
    new Uint8Array(JSON.parse(signature)),
    new PublicKey(publicKey).toBytes()
  );

  return result;
}

// TODO: dont sent all the websites to all the validators, make clusters for each
setInterval(
  async () => {
    const websiteToMonitor = await prismaClient.website.findMany({
      where: {
        disabled: false,
      },
    });

    for (const website of websiteToMonitor) {
      availableValidators.forEach((validator) => {
        const callbackId = randomUUIDv7();
        console.log(
          `Sending validate to ${validator.validatorId} ${website.url}`
        );
        validator.socket.send(
          JSON.stringify({
            type: 'validate',
            data: {
              url: website.url,
              callbackId,
            },
          })
        );

        CALLBACKS[callbackId] = async (data: IncomingMessage) => {
          if (data.type === 'validate') {
            const { validatorId, status, latency, signedMessage } = data.data;
            const verified = await verifyMessage(
              `Replying to ${callbackId}`,
              validator.publicKey,
              signedMessage
            );

            if (!verified) {
              return;
            }

            await prismaClient.$transaction(async (tx) => {
              await tx.websiteTick.create({
                data: {
                  websiteId: website.id,
                  validatorId,
                  latency,
                  status,
                  createdAt: new Date(),
                },
              });

              await tx.validator.update({
                where: { id: validatorId },
                data: {
                  pendingPayout: { increment: COST_PER_VALIDATION },
                },
              });
            });
          }
        };
      });
    }
  },
  60 * 1000 * 2
);
