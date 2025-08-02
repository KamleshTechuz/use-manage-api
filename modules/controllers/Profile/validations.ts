const Joi = require('joi');

const updateProfileSchema = {
  body: {
    name: Joi.string().min(1).max(100).required(),
    email: Joi.string().email().required(),
    avatar: Joi.string().allow('', null).optional(),
  }
};

const updatePasswordSchema = {
  body: {
    currentPassword: Joi.string().min(8).max(20).required(),
    newPassword: Joi.string().min(8).max(20).required(),
    confirmPassword: Joi.any().valid(Joi.ref('newPassword')).required()
  }
};


export default {
	updateProfileSchema, updatePasswordSchema
}
