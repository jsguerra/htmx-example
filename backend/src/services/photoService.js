const ApiService = require('./apiService');
const config = require('../config/config');

class PhotoService extends ApiService {
  constructor() {
    super(config.apiBaseUrl);
  }

  async getPhotos(limit = 20) {
    const photos = await this.get('/photos');
    return photos.slice(0, limit);
  }
}

module.exports = PhotoService;
