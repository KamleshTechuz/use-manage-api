import { log } from '@divorcex/logger';
import { User, Verification } from '@divorcex/db';
import { jwt, password as passwordHelper, customToken } from '@divorcex/tokens';
import {
  commonResponse,
  generateRandom,
  constant,
} from '@divorcex/config';
import authMails from './authMail';

const signUpData = (data) => ({
  email: data.email,
  name: data.name,
  password: data.password,
  status: data.status,
  social_token: data.social_token,
});

const signup = async (body) => {
  // const trx = await User.startTransaction();
  try {
    let userId: number;
    const data = signUpData(body);

    const encrypted = passwordHelper.encryptPassword(body.password);
    const randomString = generateRandom.uniqueString();

    const user = await User.query().insert({ ...data, role: constant.roles.user , password: encrypted });
    if (user) {
      const emailVerificationData = { type: constant.emailType.emailVerification, code: randomString };
      await user.$relatedQuery('verification').insert(emailVerificationData);
      userId = user.id;
    }

    // trx.commit();
    const emailData = {
      email: body.email,
      name: body.name,
      link: `${body.link}/${constant.login}?access=${randomString}`,
    };
    authMails.sendMailOnEmailVerification(emailData);

    return true;
  } catch (error) {
    // trx.rollback();
    log.error('signupService Catch: ', error);
    throw commonResponse.SOMETHING_WENT_WRONG;
  }
};

const verifyEmail = async (user_id, code) => {
  const trx = await Verification.startTransaction();
  try {
    await User.query(trx).patchAndFetchById(user_id, { is_email_verified: true });
    await Verification.query(trx).patch({ code: '' }).where({ user_id: user_id });
    trx.commit();
    return true;
  } catch (error) {
    trx.rollback();
    log.error('verifyEmailService Catch: ', error);
    throw error;
  }
};

const resendEmailVerification = async ({ body, link }) => {
  const trx = await Verification.startTransaction();
  try {

    let currentUser = await User.query().findOne({ email: body.email });

    const { id, email, name } = currentUser;

    const code = generateRandom.uniqueString();
    if (id) {
      await Verification.query(trx).patch({ code }).where({ user_id: id, type: constant.emailType.emailVerification });
    }
    trx.commit();
    const emailData = {
      email: email,
      name: `${name}`,
      link: `${link}/${constant.login}?access=${code}`,
    };

    authMails.sendMailOnEmailVerification(emailData);
  } catch (error) {
    trx.rollback();
    log.error('resendEmailVerificationService Catch: ', error);
    throw commonResponse.SOMETHING_WENT_WRONG;
  }
};

const login = async (user: User, password: string) => {
  try {
    const { password: passwordHash } = user;
    if (passwordHelper.decryptPassword(passwordHash, password)) {
      const token = jwt.signJwt({
        id: user.id,
        fname: user.name,
        email: user.email,
        status: user.status,
      });

      if (token) {
        let loginData: any= {
          token,
          loginDetails: {
            ...user,
            id: user.id,
            password: undefined,
          },
        };
        return loginData;
      }
    }
    throw commonResponse.INVALID_CREDENTIALS;
  } catch (error) {
    log.error('loginService Catch: ', error);
    throw error;
  }
};

export default {
  signup, verifyEmail, resendEmailVerification, login
};
