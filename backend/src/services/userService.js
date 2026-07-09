const ApiService = require('./apiService');
const config = require('../config/config');

class UserService extends ApiService {
  constructor() {
    super(config.apiBaseUrl);
  }

  async getAll() {
    return this.get('/users');
  }

  async search(query) {
    const users = await this.getAll();
    const lowerQuery = query.toLowerCase();

    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(lowerQuery) ||
        user.email.toLowerCase().includes(lowerQuery) ||
        user.username.toLowerCase().includes(lowerQuery)
    );
  }
}

module.exports = UserService;
