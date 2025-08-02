const languages: {
  en: {
    [key: string]: string;
  };
} = {
  en: {
    USER_UPDATED:"User Profile Updated",
    TOKEN_REQUIRED: 'Token is required',
    TOKEN_NOT_FOUND: 'Token not found',
    TOKEN_EXPIRED: 'Token has been expired',
    INVALID_CREDENTIALS: 'Invalid email or password',
    INVALID_OLD_PASS: 'Invalid old password',
    SUCCESS: 'Success',
    USER_NOT_FOUND: 'User not found Please check and Retry',
    CODE_INVALID_OR_EXPIRED:"Link is Invalid or Expired, Please check and Retry",
    INVALID_LINK_OR_EXPIRED:"Link is Invalid or Expired",
    EMAIL_VERIFICATION_SECONDARY: "Please verify your email address",
    SUCCESSFULL_LOGIN: 'Logged in successfully',
    AUTH_RESET_PASSWORD: 'Reset password email resent successfully',
    PASSWORD_UPDATED: 'Password updated successfully',
    INVALID_REQUEST: 'Invalid request',
    NO_DATA_FOUND: 'No data found',
    EMAIL_VERIFICATION: 'Email verification link sent successfully',
    OTP_SENT: 'Verification code sent successfully',
    OTP_VERIFIED: 'Verification code verified successfully',
    PROFILE_UPDATED: 'Profile updated successfully',
    INVALID_FILE_SIZE: 'File is too large',
    INVALID_FILE_FORMAT: 'Invalid file format',
    DUPLICATE_EMAIL: 'Email already in use',
    NOT_AUTHENTICATED: 'Please login',
    NOT_AUTHORIZED: 'You are not authorized',
    EMAIL_VERIFIED: "Email verified successfully",
    EMAIL_CODE_NOT_FOUND: "Your Email is Already Verified.",
    SOMETHING_WENT_WRONG: "Something went wrong, Please check and retry again",
    PASS_UPDATED: 'Password updated successfully',
    NOT_AVAILABLE: 'Service not available at this moment',
  },
};

const transform = (message: string, lang: 'en' = 'en') => {
  if (languages[lang]) {
    if (languages[lang][message]) {
      return languages[lang][message];
    }
    if (languages.en[message]) {
      return languages.en[message];
    }
  } else if (languages.en[message]) {
    return languages.en[message];
  }
  return message;
};

export default transform;
