import mailer from '@divorcex/mailer';

type restType = {
  email: string | string[];
};

const sendMailOnForgetPassword = (rest: restType) => {
  return mailer().sendMail({
    to: rest.email,
    template: 'forgetPassword',
    data: rest,
    subject: "Forget Password",
  });
};

const sendMailOnEmailVerification = (rest: restType) => {
  return mailer().sendMail({
    to: rest.email,
    template: 'emailVerification',
    data: rest,
    subject: "Email Verification",
  });
};

export default {
  sendMailOnForgetPassword,
  sendMailOnEmailVerification
};
