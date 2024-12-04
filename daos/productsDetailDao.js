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

  async getProductDetail(productId) {
    const db = await getDBConnection();
    const query = `
      SELECT product_id, description, images, created_at
      FROM products_detail
      WHERE product_id = ?;
    `;
    try {
      const detail = await db.get(query, [productId]);
      return detail;
    } catch (error) {
      throw new Error(`Error fetching product detail: ${error.message}`);
    }
  }
};

module.exports = productsDetailDao;