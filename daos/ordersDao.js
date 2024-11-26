const getDBConnection = require('../db/connection');

const ordersDao = {
  async createOrder(userId, totalPrice) {
    const db = await getDBConnection();
    return db.run('INSERT INTO orders (user_id, total_price) VALUES (?, ?)', [userId, totalPrice]);
  },

  async getAllOrders() {
    const db = await getDBConnection();
    return db.all('SELECT * FROM orders');
  },
};

module.exports = ordersDao;