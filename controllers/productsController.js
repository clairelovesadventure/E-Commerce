const productsService = require('../services/productsService');

const productsController = {
  async createProduct(req, res) {
    const { product_name, price, stock } = req.body;
    try {
      await productsService.createProduct(product_name, price, stock);
      res.status(201).json({ message: 'Product created successfully.' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getAllProducts(req, res) {
    try {
      const products = await productsService.getAllProducts();
      res.json(products);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async updateProduct(req, res) {
    const { id } = req.params;
    const { product_name, price, stock } = req.body;
    try {
      await productsService.updateProduct(id, product_name, price, stock);
      res.json({ message: 'Product updated successfully.' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async deleteProduct(req, res) {
    const { id } = req.params;
    try {
      await productsService.deleteProduct(id);
      res.json({ message: 'Product deleted successfully.' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getProduct(req, res) {
    try {
      const productId = parseInt(req.params.id, 10);
      const product = await productsService.getProductById(productId);
      res.status(200).json(product);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  },
};

module.exports = productsController;