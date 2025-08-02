export interface EmailType {
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string;
    pass: string;
  };
}

export interface EmailTemplates {
  [key: string]: {
    subject: string;
    template: string;
    data?: {
      username: string;
      link: string;
    };
  };
}

export interface MailingObject {
  from?: string;
  to?: string[] | string;
  subject?: string;
  data?: object;
  template?: string;
  html?: string;
  text?: string;
  attachments?: object[];
}

export interface Details {
  message: string;
}

export interface ErrType {
  details: Details[];
}

export interface ContentType {
  subject: string;
  html: string;
}
