const productsDetailDao = require('../daos/productsDetailDao');

const productsDetailService = {
  async createProductDetail(productId, description) {
    return productsDetailDao.createProductDetail(productId, description);
  },

  async getAllProductDetails() {
    return productsDetailDao.getAllProductDetails();
  },

  async getProductDetail(productId) {
    try {
      const detail = await productsDetailDao.getProductDetail(productId);
      return detail; // 返回从 DAO 层获取的产品详情
    } catch (error) {
      throw new Error(`Failed to fetch product detail for ID ${productId}: ${error.message}`);
    }
  }
};

module.exports = productsDetailService;