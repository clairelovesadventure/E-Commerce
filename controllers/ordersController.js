const ordersService = require('../services/ordersService');

const ordersController = {
  async createOrder(req, res) {
    const { user_id, total_price } = req.body;
    try {
      await ordersService.createOrder(user_id, total_price);
      res.status(201).json({ message: 'Order created successfully.' });
    } catch (err) {
      res.status(500).json({ error: err.message });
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
};

module.exports = ordersController;