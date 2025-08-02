import { Request } from 'express';
import { constant } from '@divorcex/config';
import { User, Verification } from '@divorcex/db';
import { customToken, password as passwordHelper } from '@divorcex/tokens';
import { Pre, SecondaryValidation } from '@divorcex/xacml';

const checkUserPre: Pre = {
  assign: 'user',
  method: async (req: Request) => {
    const user = await User.query()
      .select()
      .findOne({ email: req?.body?.email });
    return user || null;
  },
};

const checkUserSecondary: SecondaryValidation = {
  assign: 'USER_NOT_FOUND',
  method: ({ pre: { user } = { user: User } }) => !!user,
};

const checkPasswordPre: Pre = {
  assign: 'userPassword',
  method: async (req: Request) => {
    const { body, user } = req;

    const userData = await User.query()
      .select(['id', 'email', 'password'])
      .findById(user.id);

    return passwordHelper.decryptPassword(user.password, body.currentPassword)
  },
};

const checkPasswordSecondary: SecondaryValidation = {
  assign: 'INVALID_OLD_PASS',
  method: ({ pre: { userPassword } = { userPassword: User } }) => !!userPassword,
};

const pre: {
  [key: string]: Pre[];
} = {
  updateProfile: [checkUserPre],
  updatePassword: [checkPasswordPre],
};

const secondaryValidation: {
  [key: string]: SecondaryValidation[];
} = {
  updateProfile: [checkUserSecondary],
  updatePassword: [checkPasswordSecondary],
};

export default {
  pre,
  secondaryValidation,
};