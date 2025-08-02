import { jwt } from '@divorcex/tokens';
import { User } from '@divorcex/db';
import { NextFunction, Request, Response } from 'express';
import { JwtPayload } from 'jsonwebtoken';

export default async (req: Request, _res: Response, next: NextFunction) => {
  const token = jwt.findJwt(req);
  if (token) {
    const decoded = jwt.validateJwt(token) as JwtPayload;
    if (decoded) {
      const user = await User.query()
        .select(
          'id',
          'name',
          'email',
          'password',
          'is_email_verified',
          'status',
          'image_url'
        )
        .modifiers({
          selectRealtor(builder) {
            builder.select('balance');
          },
        })
        .findById(decoded.data.id);
      if (user) {
        req.user = user;
      }
    }
  }

  return next();
};
