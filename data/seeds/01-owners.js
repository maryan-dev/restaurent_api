exports.seed = function(knex, Promise) {
  return knex('owners').insert([
    { name: 'Abdikafi Isse Isak', email: "Abdikafi@gmail.com", created: '2025-03-30', updated: '2025-03-30' },
    { name: 'Abdirahman Yusuf', email: "abdirahman@gmail.com", created: '2024-03-30', updated: '2024-03-30' },
    { name: 'kalthum mohamed', email: "kalthum@gmail.com", created: '2024-03-30', updated: '2024-03-30' }
  ]);
};