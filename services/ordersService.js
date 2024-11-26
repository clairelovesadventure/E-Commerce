const ordersDao = require('../daos/ordersDao');

const ordersService = {
  async createOrder(userId, totalPrice) {
    return ordersDao.createOrder(userId, totalPrice);
  },

  async getAllOrders() {
    return ordersDao.getAllOrders();
  },
};

module.exports = ordersService;