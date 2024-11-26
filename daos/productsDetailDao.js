const getDBConnection = require('../db/connection');

const productsDetailDao = {
  async createProductDetail(productId, description) {
    const db = await getDBConnection();
    return db.run('INSERT INTO products_detail (product_id, description) VALUES (?, ?)', [productId, description]);
  },

  async getAllProductDetails() {
    const db = await getDBConnection();
    return db.all('SELECT * FROM products_detail');
  },
};

module.exports = productsDetailDao;