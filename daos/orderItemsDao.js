const getDBConnection = require('../db/connection');

const orderItemsDao = {
  async createOrderItem(orderId, productId, quantity, price) {
    const db = await getDBConnection();
    return db.run('INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)', [orderId, productId, quantity, price]);
  },

  async getAllOrderItems() {
    const db = await getDBConnection();
    return db.all('SELECT * FROM order_items');
  },
};

module.exports = orderItemsDao;