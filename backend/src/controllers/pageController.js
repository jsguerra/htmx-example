const homePage = require('../views/pages/homePage');

class PageController {
  home(req, res) {
    res.send(homePage());
  }
}

module.exports = PageController;
