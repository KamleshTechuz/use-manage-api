import { Request } from 'express';
import { constant } from '@divorcex/config';
import { User, Verification } from '@divorcex/db';
import { customToken } from '@divorcex/tokens';
import { Pre, SecondaryValidation } from '@divorcex/xacml';

const checkUserByIdPre: Pre = {
  assign: 'user',
  method: async (req) => {
    const {
      body: { email },
    } = req;
    if (email) {
      const user = await User.query().select().findOne({ email });
      return user || null;
    }
    return null;
  },
};

const checkEmailSecondary: SecondaryValidation = {
  assign: 'EMAIL_EXIST',
  method: ({
    pre: { user } = { user: User },
  }) => !user,
};

const checkCodeUserPre: Pre = {
  assign: 'userVerification',
  method: async (req) => {
    const { params } = req;
    const userVerification = await Verification.query()
      .select()
      .findOne({ code: params.code });
    return userVerification || null;
  },
};

const checkUserVerificationSecondary: SecondaryValidation = {
  assign: 'CODE_INVALID_OR_EXPIRED',
  method: ({
    pre: { userVerification } = { userVerification: Verification },
  }) => !!userVerification,
};

const checkUserEmailVerifiedPre: Pre = {
  assign: 'emailVerified',
  method: async (req) => {
    const { params } = req;
    const userVerification = await Verification.query()
      .select()
      .findOne({ code: params.code });
    if(!userVerification) return true;
    const user = await User.query().findOne({ id: userVerification.user_id });
    return user.is_email_verified;
  },
};

const checkUserEmailVerifiedSecondary: SecondaryValidation = {
  assign: 'EMAIL_ALREADY_VERIFIED',
  method: ({ pre: { emailVerified } }) => !emailVerified,
};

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
  method: ({ pre: { user } = { user: User } }) => !!user
};

const checkActiveStatusSecondary: SecondaryValidation = {
  assign: 'ACCOUNT_INACTIVE',
  method: ({ pre: { user } = { user: User } }) =>
      user && user.status === `${constant.userStatus.Active}`,
};

const checkEmailVerificationSecondary: SecondaryValidation = {
  assign: 'EMAIL_VERIFICATION_SECONDARY',
  method: ({ pre: { user } = { user: User } }) => !!user.is_email_verified,
};

const pre: {
  [key: string]: Pre[];
} = {
  signup: [checkUserByIdPre],
  verifyEmail: [checkCodeUserPre, checkUserEmailVerifiedPre],
  login: [checkUserPre],
};

const secondaryValidation: {
  [key: string]: SecondaryValidation[];
} = {
  signup: [checkEmailSecondary],
  verifyEmail: [checkUserVerificationSecondary, checkUserEmailVerifiedSecondary],
  login: [checkUserSecondary, checkActiveStatusSecondary, checkEmailVerificationSecondary],
};

export default {
  pre,
  secondaryValidation,
};