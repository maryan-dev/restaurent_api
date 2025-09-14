exports.seed = function(knex, Promise) {
  return knex('restaurants').insert([
    { name: 'Salama Restaurant', location: 'kenya ,nairbi, MN', owner_id: 1, created: '2024-03-30', updated: '2024-03-30' },
    { name: 'Afro dafi', location: 'muqdisho', owner_id: 2, created: '2023-03-30', updated: '2023-03-30' },
    { name: 'Pizza Hut', location: 'Saint Paul, MN', owner_id: 1, created: '2025-03-30', updated: '2025-03-30' }
  ]);
};