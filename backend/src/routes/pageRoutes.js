const express = require('express');
const PageController = require('../controllers/pageController');

function createPageRoutes() {
  const router = express.Router();
  const controller = new PageController();

  router.get('/home', (req, res) => controller.home(req, res));

  return router;
}

module.exports = createPageRoutes;
