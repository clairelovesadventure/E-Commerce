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
};

module.exports = productsDao;