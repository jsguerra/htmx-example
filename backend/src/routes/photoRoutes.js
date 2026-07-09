const express = require('express');
const PhotoController = require('../controllers/photoController');

function createPhotoRoutes(photoService) {
  const router = express.Router();
  const controller = new PhotoController(photoService);

  router.get('/', (req, res) => controller.index(req, res));

  return router;
}

module.exports = createPhotoRoutes;
