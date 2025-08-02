const Joi = require('joi');

const getUsersSchema = {
  query: {
    search: Joi.string().allow('').optional(),
    page: Joi.number().required(),
  }
};

const deleteUsersSchema = {
  params: {
    id: Joi.number().required()
  }
};

export default {
	getUsersSchema, deleteUsersSchema
}
