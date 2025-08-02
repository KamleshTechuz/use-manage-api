const bcrypt = require('bcrypt');

exports.seed = function (knex) {
	// Deletes ALL existing entries
	return knex('users')
		.del()
		.then(async function () {
			// Inserts seed entries
			const insertData = [
				{
					name : 'Admin',
					email : 'kamlesh@techuz.com',
					password : await bcrypt.hash('Kamlesh@123', 10),
					is_email_verified : true,
					status : '1',
					role : '1'
				}
			];
			return knex('users').insert(insertData);
		});
};
