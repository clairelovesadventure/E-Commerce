const orderItemsDao = require('../daos/orderItemsDao');

const orderItemsService = {
  async createOrderItem(orderId, productId, quantity, price) {
    return orderItemsDao.createOrderItem(orderId, productId, quantity, price);
  },

  async getAllOrderItems() {
    return orderItemsDao.getAllOrderItems();
  },
};

module.exports = orderItemsService;