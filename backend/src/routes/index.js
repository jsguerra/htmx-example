const createPageRoutes = require('./pageRoutes');
const createUserRoutes = require('./userRoutes');
const createPhotoRoutes = require('./photoRoutes');

function registerRoutes(app, services) {
  app.use('/api/pages', createPageRoutes());
  app.use('/api/users', createUserRoutes(services.userService));
  app.use('/api/photos', createPhotoRoutes(services.photoService));
}

module.exports = registerRoutes;
