const getDBConnection = require('../db/connection');

const userDao = {
  async createUser(username, password, email) {
    const db = await getDBConnection();
    return db.run('INSERT INTO users (username, password, email) VALUES (?, ?, ?)', [username, password, email]);
  },

  async getAllUsers() {
    const db = await getDBConnection();
    return db.all('SELECT * FROM users');
  },

  async updateUser(id, username, password, email) {
    const db = await getDBConnection();
    return db.run('UPDATE users SET username = ?, password = ?, email = ? WHERE user_id = ?', [username, password, email, id]);
  },

  async deleteUser(id) {
    const db = await getDBConnection();
    return db.run('DELETE FROM users WHERE user_id = ?', [id]);
  },

  async getUserByUsername(username) {
    const db = await getDBConnection();
    return db.get('SELECT * FROM users WHERE username = ?', [username]);
  }
};

module.exports = userDao;