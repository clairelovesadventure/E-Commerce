const ordersService = require('../services/ordersService');

const ordersController = {
  async createOrder(req, res) {
    try {
      const orderData = req.body; // 获取订单数据
      await ordersService.createOrder(orderData); // 调用服务层处理订单
      res.status(201).json({ message: "Order placed successfully!" });
    } catch (error) {
      console.error("Error creating order:", error);
      res.status(500).json({ error: "Failed to place order." });
    }
  },

  async getAllOrders(req, res) {
    try {
      const orders = await ordersService.getAllOrders();
      res.json(orders);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getOrdersByUserId(req, res) {
    try {
      const userId = req.params.userId;
      const orders = await ordersService.getOrdersByUserId(userId);
      res.status(200).json(orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ error: "Failed to fetch orders." });
    }
  }
};

module.exports = ordersController;