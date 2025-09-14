/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */

//table kan sameyneyno ayu date base u dirayaa
exports.up = function(knex) {
return knex.schema
    .createTable('owners', tbl => {
        tbl.increments('id').notNullable();
        tbl.string('name');
        tbl.string('email');
        tbl.string('created');
        tbl.string('updated');
    })
    .createTable('restaurants', tbl => {
        // CREATE TABLE table_name (
        //     column1 datatype,
        //     column2 datatype,
        //     column3 datatype,
        //    ....
        // );
        tbl.increments('id').notNullable();
        tbl.string('name');
        tbl.string('location');
        tbl.integer('owner_id')
            .unsigned()
            .notNullable()
            .references('id')
            .inTable('owners')
            .onDelete('CASCADE')
            .onUpdate('CASCADE')
        tbl.string('created');
        tbl.string('updated');
    })
    .createTable('ratings', tbl => {
        tbl.increments('id').notNullable();
        tbl.integer('rating');
        tbl.integer('restaurant_id')
            .unsigned()
            .notNullable()
            .references('id')
            .inTable('restaurants')
            .onDelete('CASCADE')
            .onUpdate('CASCADE')
        tbl.string('created');
        tbl.string('updated');
    })
};

/**n
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  // Wuxuu u tir tirayaa sida ay u kala hooseeyaa
    return knex.schema
        .dropTableIfExists('owners')
        .dropTableIfExists('restaurants')
        .dropTableIfExists('ratings');

        
};
