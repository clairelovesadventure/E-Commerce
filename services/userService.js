const userDao = require('../daos/userDao');

const userService = {
  async createUser(username, password, email) {
    return userDao.createUser(username, password, email);
  },

  async getAllUsers() {
    return userDao.getAllUsers();
  },

  async updateUser(id, username, password, email) {
    return userDao.updateUser(id, username, password, email);
  },

  async deleteUser(id) {
    return userDao.deleteUser(id);
  },

  async getUserByUsername(username) {
    return userDao.getUserByUsername(username);
  }
};

module.exports = userService;