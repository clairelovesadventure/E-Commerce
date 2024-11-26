const orderItemsService = require('../services/orderItemsService');

const orderItemsController = {
  async createOrderItem(req, res) {
    const { order_id, product_id, quantity, price } = req.body;
    try {
      await orderItemsService.createOrderItem(order_id, product_id, quantity, price);
      res.status(201).json({ message: 'Order item created successfully.' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getAllOrderItems(req, res) {
    try {
      const items = await orderItemsService.getAllOrderItems();
      res.json(items);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = orderItemsController;