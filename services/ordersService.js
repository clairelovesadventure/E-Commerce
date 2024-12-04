const ordersDao = require('../daos/ordersDao');

const ordersService = {
  async getAllOrders() {
    return ordersDao.getAllOrders();
  },

  async createOrder(orderData) {
    try {
      // 调用 DAO 层事务处理订单和订单项
      await ordersDao.createOrderWithItems(orderData);
    } catch (error) {
      console.error("Error in ordersService.createOrder:", error);
      throw new Error("Failed to process order.");
    }
  },

  async getOrdersByUserId(userId) {
    try {
      return await ordersDao.getOrdersByUserId(userId);
    } catch (error) {
      console.error("Error in ordersService.getOrdersByUserId:", error);
      throw new Error("Failed to fetch orders.");
    }
  }
};

module.exports = ordersService;