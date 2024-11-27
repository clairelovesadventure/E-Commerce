const productsDetailService = require('../services/productsDetailService');

const productsDetailController = {
  async createProductDetail(req, res) {
    const { product_id, description } = req.body;
    try {
      await productsDetailService.createProductDetail(product_id, description);
      res.status(201).json({ message: 'Product detail created successfully.' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getAllProductDetails(req, res) {
    try {
      const details = await productsDetailService.getAllProductDetails();
      res.json(details);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getProductDetail(req, res) {
    try {
      const productId = req.params.id;
      const detail = await productsDetailService.getProductDetail(productId);
      if (!detail) {
        return res.status(404).json({ error: 'Product detail not found' });
      }
      res.json(detail);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};

module.exports = productsDetailController;