import fs from 'fs';
import Bluebird from 'bluebird';
import Mustache from 'mustache';
import nodemailer from 'nodemailer';
import { email } from '@divorcex/config';
import { templates } from './templates';
import { MailValidator } from './MailValidator';
import { EmailType, EmailTemplates, MailingObject } from './type';
import { head, header, footer } from './templates/common/index';
import nodemailerSendgrid from 'nodemailer-sendgrid';

const emailData: EmailType = {
  host: process.env.MAIL_HOST ?? '',
  port: parseInt(process.env.MAIL_PORT ?? ''),
  secure: !!process.env.MAIL_SECURE || false,
  auth: {
    user: process.env.MAIL_USERNAME ?? '',
    pass: process.env.MAIL_PASSWORD ?? '',
  },
};

class Mailer extends MailValidator {
  transporter;

  constructor() {
    super();
    this.transporter = nodemailer.createTransport(emailData);
    // this.transporter = nodemailer.createTransport(
    //   nodemailerSendgrid({ apiKey: process.env.MAIL_PASSWORD }),
    //   { from: process.env.MAIL_FROM }
    // );
  }

  renderMail(
    templateName: string,
    res: (data: unknown) => void,
    rej: (data: unknown) => void
  ) {
    const allTemplates: EmailTemplates = { ...templates };
    const template = allTemplates[templateName];

    if (typeof template === 'undefined') {
      rej(new Error('Wrong template name'));
    }

    fs.readFile(template.template, 'utf8', (err, context) => {
      if (err) {
        rej(new Error(err as unknown as string));
      }

      const html = Mustache.render(context, template.data || {});
      const subject = Mustache.render(template.subject, template.data || {});

      res({ subject, html });
    });
  }

  sendMail(options: MailingObject) {
    return new Bluebird(
      (res: (data: unknown) => void, rej: (data: unknown) => void) => {
        if (options.template) {
          const allTemplates: EmailTemplates = { ...templates };
          const template = allTemplates[options.template];
          if (typeof template === 'undefined') {
            rej(new Error('Wrong template name'));
            return;
          } else {
            fs.readFile(template.template, 'utf8', (err, context) => {
              if (err) {
                rej(err);
              }
              let html = Mustache.render(context, options.data);
              html = html.replace('<CUSTOM-HEAD></CUSTOM-HEAD>', head);
              html = html.replace('<CUSTOM-HEADER></CUSTOM-HEADER>', header);
              html = html.replace('<CUSTOM-FOOTER></CUSTOM-FOOTER>', footer);
              const templateSubject = Mustache.render(
                options.subject,
                options.data
              );
              const mailingObject = {
                html,
                to: options.to,
                from: options.from || email.defaultFrom,
                subject: options.subject || templateSubject || 'Test',
              };
              if (options.attachments) {
                mailingObject['attachments'] = options.attachments;
              }
              this.validateTemplate(mailingObject, rej, () => {
                this.send(mailingObject, res, rej);
              });
            });
          }
        } else {
          this.validateRaw(options, rej, () => {
            this.send(options, res, rej);
          });
        }
      }
    );
  }

  send(
    options: object,
    res: (data: unknown) => void,
    rej: (data: unknown) => void
  ) {
    this.transporter.sendMail(options, (err: unknown, info: unknown) => {
      if (err) {
        rej(err);
      } else {
        res(info);
      }
    });
  }
}

export default Mailer;
