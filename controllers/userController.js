const userService = require('../services/userService');

const userController = {
  async createUser(req, res) {
    const { username, password, email } = req.body;
    try {
      await userService.createUser(username, password, email);
      res.status(201).json({ message: 'User created successfully.' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getAllUsers(req, res) {
    try {
      const users = await userService.getAllUsers();
      res.json(users);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async updateUser(req, res) {
    const { id } = req.params;
    const { username, password, email } = req.body;
    try {
      await userService.updateUser(id, username, password, email);
      res.json({ message: 'User updated successfully.' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async deleteUser(req, res) {
    const { id } = req.params;
    try {
      await userService.deleteUser(id);
      res.json({ message: 'User deleted successfully.' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = userController;