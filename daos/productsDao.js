const getDBConnection = require('../db/connection');

const productsDao = {
  async createProduct(productName, price, stock) {
    const db = await getDBConnection();
    return db.run('INSERT INTO products (product_name, price, stock) VALUES (?, ?, ?)', [productName, price, stock]);
  },

  async getAllProducts() {
    const db = await getDBConnection();
    return db.all('SELECT * FROM products');
  },

  async updateProduct(productId, productName, price, stock) {
    const db = await getDBConnection();
    return db.run('UPDATE products SET product_name = ?, price = ?, stock = ? WHERE product_id = ?', [productName, price, stock, productId]);
  },

  async deleteProduct(productId) {
    const db = await getDBConnection();
    return db.run('DELETE FROM products WHERE product_id = ?', [productId]);
  },

  async getProductById(productId) {
    const db = await getDBConnection();
    const query = `
      SELECT product_id, product_name, price, stock, image, category, brand, 
             rating, reviews, in_stock, created_at
      FROM products
      WHERE product_id = ?;
    `;
    try {
      const product = await db.get(query, [productId]);
      return product;
    } catch (error) {
      throw new Error(`Error fetching product by ID: ${error.message}`);
    }
  }
};

module.exports = productsDao;