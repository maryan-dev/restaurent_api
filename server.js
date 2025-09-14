const express = require('express'); 

// ROUTES
const restaurantRouter = require('./api/restaurent/restaurant-router.js');
const ratingRouter = require('./api/rating/rating-router.js');
const ownerRouter = require('./api/owners/owner-router.js');

const server = express();
server.use(express.json());

server.use('/api/restaurants', restaurantRouter);
server.use('/api/ratings', ratingRouter);
server.use('/api/owners', ownerRouter);

server.use('*', (req, res) => {
  res.status(404).json({ message: `${req.method} ${req.baseUrl} not found!` });
});

module.exports = server;