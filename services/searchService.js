const productDao = require('../daos/productsDao');

// 搜索商品的服务
exports.searchProducts = async (query, category) => {
  return await productDao.searchProducts(query, category);
};