import { log } from '@divorcex/logger';
import { authService } from '@divorcex/services';
import { Request, Response } from 'express';
import { app, constant } from '@divorcex/config';

const signup = async (req: Request, res: Response) => {
  try {
    const { body } = req;
    const link = app.getBaseUrlFromUrl(constant.frontendBaseUrl);
    const signupData = await authService.signup({ ...body, link });
    return res.withData(signupData, 'EMAIL_VERIFICATION', 200);
  } catch (error) {
    log.error(error);
    return res.withError(error);
  }
};

const emailVerification = async (req: Request, res: Response) => {
  try {
    const { pre: { userVerification : { user_id } }, params } = req;
    
    const verified = await authService.verifyEmail(user_id, params.code);
    if(verified) {
      return res.withData(null, 'EMAIL_VERIFIED', 200);
    }
  } catch (error) {
    log.error(error);
    return res.withError(error);
  }
};

const resendEmailVerification = async (req: Request, res: Response) => {
  try {
    const { body } = req;
    const link = app.getBaseUrlFromUrl(constant.frontendBaseUrl);
    await authService.resendEmailVerification({ body, link });
    return res.withData(null, 'EMAIL_VERIFICATION', 200);
  } catch (error) {
    log.error(error);
    return res.withError(error);
  }
};

const login = async (req: Request, res: Response) => {
  try {
    const {
      body,
      pre: { user },
    } = req;
    const loginDetails = await authService.login(user, body.password);
    if (loginDetails) {
      return res.withData(loginDetails, 'SUCCESSFULL_LOGIN', 200);
    }
    return res.withError('INVALID_CREDENTIALS', 400);
  } catch (error) {
    log.error(error);
    return res.withError(error);
  }
};

export default {
  signup,
  emailVerification,
  resendEmailVerification,
  login,
};
