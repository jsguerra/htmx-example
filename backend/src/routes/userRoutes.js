const express = require('express');
const UserController = require('../controllers/userController');

function createUserRoutes(userService) {
  const router = express.Router();
  const controller = new UserController(userService);

  router.get('/', (req, res) => controller.index(req, res));
  router.get('/search', (req, res) => controller.search(req, res));

  return router;
}

module.exports = createUserRoutes;
