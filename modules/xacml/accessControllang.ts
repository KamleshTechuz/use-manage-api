const languages: {
	en: {
		[key: string]: string;
	};
} = {
	en: {
		'GENERAL_ERROR': 'Oops! Something went wrong, Please try again.',
		'INVALID_REQUEST': 'Invalid request',
		'USER_NOT_FOUND': 'User not found',
		'INVALID_ID': 'ID not found',
		'SESSION_INVALID': 'Invalid Session, Please check and retry',
		'EMAIL_EXIST': 'Email already in use',
		'CODE_LINK_EXPIRED': 'Your Email Verification Link has been Expired.',
		'EMAIL_ALREADY_VERIFIED': 'Your Email already verified.',
		'INVALID_LINK_OR_EXPIRED': 'Link is Invalid or Expired',
	},
};

const transform = (message: string, lang: "en" = 'en') => {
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
