import { customToken, jwt } from '@divorcex/tokens';
import { commonResponse } from '@divorcex/config';
import { log } from '@divorcex/logger';
import { NextFunction, Request, Response } from 'express';
import { User } from '@divorcex/db';
import { JwtPayload } from 'jsonwebtoken';


export default async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = jwt.findJwt(req);
    if (!token) {
      return res.withError('TOKEN_REQUIRED', 401);
    }
    const decodeToken = jwt.validateJwt(token as string) as JwtPayload;

    if (!decodeToken) {
      throw commonResponse.TOKEN_EXPIRED;
    }
    const user = await User.query().findById(decodeToken.data.id);
    if (!user) {
      throw commonResponse.UNAUTHENTICATED;
    }  
   
    return next();
  } catch (error) {
    log.error('validate token middleware Catch: ', error);
    res.withError(error);
  }
};
