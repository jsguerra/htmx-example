const photosPage = require('../views/pages/photosPage');

class PhotoController {
  constructor(photoService) {
    this.photoService = photoService;
  }

  async index(req, res) {
    try {
      const photos = await this.photoService.getPhotos(20);
      res.send(photosPage(photos));
    } catch (error) {
      res.status(500).send('<p class="error">Failed to load photos.</p>');
    }
  }
}

module.exports = PhotoController;
