const usersPage = require('../views/pages/usersPage');
const userList = require('../views/partials/userList');

class UserController {
  constructor(userService) {
    this.userService = userService;
  }

  async index(req, res) {
    try {
      const users = await this.userService.getAll();
      res.send(usersPage(users));
    } catch (error) {
      res.status(500).send('<p class="error">Failed to load users.</p>');
    }
  }

  async search(req, res) {
    try {
      const query = req.query.search || '';
      const users = query
        ? await this.userService.search(query)
        : await this.userService.getAll();

      res.send(userList(users));
    } catch (error) {
      res.status(500).send('<p class="error">Search failed.</p>');
    }
  }
}

module.exports = UserController;
