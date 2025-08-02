/** @typedef {import('knex/types').Knex} knex */

const tableName = 'verification';

/**
 * 
 * @param {knex} knex 
 * @returns 
 */
exports.up = (knex) => {
	return knex.schema.createTable(tableName, (table) => {
		table.increments('id').primary();
		table.integer('user_id').unsigned()
			.notNullable()
			.references('id')
			.inTable('user');
		table.integer('type').notNullable()
			.comment('0->email_verification, 1->forget_password');
		table.string('code', 50).notNullable();
		table.timestamps();
		table.unique(['code'], 'key-code');
	});
};

/**
 * 
 * @param {knex} knex 
 * @returns 
 */
exports.down = (knex) => {
	return knex.schema.dropTableIfExists(tableName);
};
