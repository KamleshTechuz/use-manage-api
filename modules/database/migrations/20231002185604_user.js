/** @typedef {import('knex/types').Knex} knex */

const tableName = 'users';

/**
 * 
 * @param {knex} knex 
 * @returns 
 */
exports.up = (knex) => {
	return knex.schema.createTable(tableName, (table) => {
		table.increments('id').primary();
		table.string('name', 100).notNullable();
		table.string('email', 100).notNullable();
		table.string('password', 150);
		table.integer('role');
		table.boolean('is_email_verified').notNullable()
			.defaultTo(false);
		table.string('image_url', 150);
		table.enum('status', [0, 1]).notNullable()
			.defaultTo(1)
			.comment('0->inactive, 1->active');
		table.timestamps();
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
