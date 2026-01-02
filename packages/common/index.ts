export type SignupIncomingMessage = {
  ip: string;
  signedMessage: string;
  publicKey: string;
  callbackId: string;
};

export type ValidateIncomingMessage = {
  websiteId: string;
  validatorId: string;
  latency: number;
  status: 'Good' | 'Bad';
  publicKey: string;
  signedMessage: string;
  callbackId: string;
};

export type SignupOutgoingMessage = {
  validatorId: string;
  callbackId: string;
};

export type ValidateOutgoingMessage = {
  url: string;
  websiteId: string;
  callbackId: string;
};

export type IncomingMessage =
  | {
      type: 'signup';
      data: SignupIncomingMessage;
    }
  | {
      type: 'validate';
      data: ValidateIncomingMessage;
    };

export type OutgoingMessage =
  | {
      type: 'signup';
      data: SignupOutgoingMessage;
    }
  | {
      type: 'validate';
      data: ValidateOutgoingMessage;
    };
