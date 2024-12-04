const productsDao = require('../daos/productsDao');

const productsService = {
  async createProduct(productName, price, stock) {
    return productsDao.createProduct(productName, price, stock);
  },

  async getAllProducts() {
    return productsDao.getAllProducts();
  },

  async updateProduct(productId, productName, price, stock) {
    return productsDao.updateProduct(productId, productName, price, stock);
  },

  async deleteProduct(productId) {
    return productsDao.deleteProduct(productId);
  },

  async getProductById(id) {
    if (!id || isNaN(id)) {
      throw new Error('Invalid product ID');
    }
    const product = await productsDao.getProductById(id);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  },
};

module.exports = productsService;