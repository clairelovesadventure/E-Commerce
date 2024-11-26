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
};

module.exports = productsService;