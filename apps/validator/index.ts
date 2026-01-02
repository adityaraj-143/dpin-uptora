import { Keypair, PublicKey } from '@solana/web3.js';
import { randomUUIDv7 } from 'bun';
import type {
  OutgoingMessage,
  SignupOutgoingMessage,
  ValidateOutgoingMessage,
} from 'common/types';
import nacl from 'tweetnacl';
import nacl_util from 'tweetnacl-util';

const CALLBACKS: {
  [callbackId: string]: (data: SignupOutgoingMessage) => void;
} = {};

let validatorId: string | null = null;

async function main() {
  const keypair = Keypair.fromSecretKey(
    Uint8Array.from(JSON.parse(process.env.PRIVATE_KEY!))
  );

  const ws = new WebSocket('ws://localhost:8081');

  ws.onmessage = async (event) => {
    const data: OutgoingMessage = JSON.parse(event.data);
    if (data.type === 'signup') {
      CALLBACKS[data.data.callbackId]?.(data.data);
      delete CALLBACKS[data.data.callbackId];
    } else if (data.type === 'validate') {
      await validateHandler(ws, data.data, keypair);
    }
  };

  ws.onopen = async () => {
    const callbackId = randomUUIDv7();
    CALLBACKS[callbackId] = (data: SignupOutgoingMessage) => {
      validatorId = data.validatorId;
    };

    const signedMessage = await signMessage(
      `Signed message for ${callbackId}, ${keypair.publicKey}`,
      keypair
    );

    ws.send(
      JSON.stringify({
        type: 'signup',
        data: {
          callbackId,
          ip: '127.0.0.1',
          publicKey: keypair.publicKey,
          signedMessage,
        },
      })
    );
  };
}

async function validateHandler(
  ws: WebSocket,
  { url, callbackId, websiteId }: ValidateOutgoingMessage,
  keypair: Keypair
) {
  console.log('Checking url: ', url);
  const startTime = Date.now();
  const signature = await signMessage(`Replying to ${callbackId}`, keypair);

  try {
    const resp = await fetch(url);
    const endTime = Date.now();
    const latency = endTime - startTime;
    const status = resp.status;

    console.log(status);
    ws.send(
      JSON.stringify({
        type: 'validate',
        data: {
          websiteId,
          validatorId,
          latency,
          status: status === 200 ? 'Good' : 'Bad',
          publicKey: PublicKey,
          signedMessage: signature,
          callbackId,
        },
      })
    );
  } catch (error) {
    ws.send(
      JSON.stringify({
        type: 'validate',
        data: {
          websiteId,
          validatorId,
          latency: 1000,
          status: 'Bad',
          publicKey: PublicKey,
          signedMessage: signature,
          callbackId,
        },
      })
    );
  }
}

async function signMessage(message: string, keypair: Keypair) {
  const messageBytes = nacl_util.decodeUTF8(message);
  const signature = nacl.sign.detached(messageBytes, keypair.secretKey);

  return JSON.stringify(Array.from(signature));
}

main();
