const Joi = require('joi');

const signupSchema = {
	body: {
		id: Joi.number().optional(),
		name: Joi.string().required(),
		email: Joi.string().email()
			.message('Please enter a correct email address')
			.required(),
		password: Joi.string().min(8).max(20).required(),
	}
};

const verifyEmailSchema = {
	params: {
		code: Joi.string().required()
	}
};

const loginSchema = {
	body: {
		email: Joi.string()
			.email()
			.message('Please enter a correct email address')
			.required(),
		password: Joi.string().required(),
	}
};

export default {
	signupSchema, verifyEmailSchema, loginSchema
}
