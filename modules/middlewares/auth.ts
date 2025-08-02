import { log } from '@divorcex/logger';
import { NextFunction, Response, Request } from 'express';
import { constant } from '@divorcex/config';

type ValidRoleTypes = 'super_admin' | 'sub_admin' | 'user' | 'divorcex';

export default (roles: ValidRoleTypes | ValidRoleTypes[] = []) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!roles || !(roles || []).length) {
        return res.withError('The middleware does not have any role defined');
      }
      const allRoles = typeof roles === 'string' ? [roles] : roles;
      const roleStringToNumber = allRoles.reduce(
        (acc, role) => {
          const roleNumber = constant.roles[role];
          if (roleNumber) {
            acc.valid.push(roleNumber);
          } else {
            acc.invalid.push(role);
          }
          return acc;
        },
        {
          valid: [],
          invalid: [],
        }
      );
      if (roleStringToNumber.invalid.length) {
        return res.withError(
          `Roles: ${roleStringToNumber.invalid.join(',')} are not valid`
        );
      }
      if (!req.user) {
        return res.withError('NOT_AUTHENTICATED', 401);
      }

      return next();
    } catch (error) {
      log.error('auth middleware Catch: ', error);
      res.withError(error);
    }
  };
