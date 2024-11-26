const productsDetailDao = require('../daos/productsDetailDao');

const productsDetailService = {
  async createProductDetail(productId, description) {
    return productsDetailDao.createProductDetail(productId, description);
  },

  async getAllProductDetails() {
    return productsDetailDao.getAllProductDetails();
  },
};

module.exports = productsDetailService;