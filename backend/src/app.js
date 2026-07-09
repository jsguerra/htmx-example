const express = require('express');
const corsMiddleware = require('./middleware/corsMiddleware');
const registerRoutes = require('./routes');
const UserService = require('./services/userService');
const PhotoService = require('./services/photoService');

function createApp() {
  const app = express();

  app.use(corsMiddleware);
  app.use(express.urlencoded({ extended: true }));

  const services = {
    userService: new UserService(),
    photoService: new PhotoService(),
  };

  registerRoutes(app, services);

  return app;
}

module.exports = createApp;
