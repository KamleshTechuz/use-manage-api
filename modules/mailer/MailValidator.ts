import Joi from 'joi';
import { MailingObject, ErrType } from './type';

export class MailValidator {
  commonRequired = {
    to: Joi.alternatives().try(Joi.string(), Joi.array()).required(),
    from: Joi.string().required(),
    subject: Joi.string().required(),
  };

  dynamicValidate(
    data: MailingObject,
    rej: (data: unknown) => void,
    cb: (data: boolean) => void
  ) {
    if (data.html) {
      this.validateTemplate(data, rej, cb);
    } else {
      this.validateRaw(data, rej, cb);
    }
  }

  validateRaw(
    data: MailingObject,
    rej: (data: unknown) => void,
    cb: (data: boolean) => void
  ) {
    const { error } = Joi.object({
      ...this.commonRequired,
      text: Joi.string().required(),
    }).validate(data, { abortEarly: false });

    this.validate(error, rej, cb);
  }

  validateTemplate(
    data: object,
    rej: (data: unknown) => void,
    cb: (data: boolean) => void
  ) {
    const { error } = Joi.object({
      ...this.commonRequired,
      html: Joi.string().required(),
      data: Joi.any().optional(),
      attachments: Joi.any().optional(),
    }).validate(data, { abortEarly: false });
    this.validate(error, rej, cb);
  }

  validate(
    error: ErrType | undefined,
    rej: (data: unknown) => void,
    cb: (data: boolean) => void
  ) {
    if (error) {
      rej({ message: error.details[0].message });
      return;
    }
    cb(true);
  }
}
