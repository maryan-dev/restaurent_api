exports.seed = function(knex, Promise) {
  return knex('ratings').insert([
    { rating: 5, restaurant_id: 1, created: '2024-03-30', updated: '2024-03-30' },
    { rating: 4, restaurant_id: 3, created: '2024-03-30', updated: '2024-03-30' },
    { rating: 3, restaurant_id: 2, created: '2025-03-30', updated: '2025-03-30' }
  ]);
};