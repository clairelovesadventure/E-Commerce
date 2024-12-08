const userService = require('../services/userService');

const userController = {
  async register(req, res) {
    const { username, password, email } = req.body;
    try {
      // Check if user already exists
      const existingUser = await userService.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ message: 'Username already exists' });
      }

      // Create new user
      await userService.createUser(username, password, email);
      res.status(201).json({ message: 'Registration successful' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async login(req, res) {
    const { username, password } = req.body;
    try {
      const user = await userService.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ message: 'Invalid username or password' });
      }

      // Verify password
      if (user.password !== password) { // In production, use proper password hashing
        return res.status(401).json({ message: 'Invalid username or password' });
      }

      // Create session or token here if needed
      res.json({ 
        message: 'Login successful',
        user: {
          id: user.user_id,
          username: user.username,
          email: user.email
        }
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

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

  async checkLoginStatus(req, res) {
    try {
      // 检查用户是否已登录
      const isLoggedIn = req.session && req.session.user;
      res.json({ 
        isLoggedIn: !!isLoggedIn,
        user: isLoggedIn ? {
          id: req.session.user.id,
          username: req.session.user.username
        } : null
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = userController;