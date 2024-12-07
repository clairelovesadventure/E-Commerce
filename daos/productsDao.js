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
  },
  
  async searchProducts(query, category) {
    const db = await getDBConnection();
    
    let sql = `
      SELECT 
        product_id, product_name, price, stock, image, category, brand, 
        rating, reviews, 
        in_stock, 
        created_at
      FROM products
      WHERE 1=1
    `;
    const params = [];
    if (query) {
      sql += ' AND product_name LIKE ?';
      params.push(`%${query}%`);
    }
    
    if (category) {
      sql += ' AND category = ?';
      params.push(category);
    }
  
    try {
      const products = await db.all(sql, params);
  
      // 将 `in_stock` 转换为布尔值
      return products.map(product => ({
        ...product,
        in_stock: !!product.in_stock // 转换为布尔值
      }));
    } catch (error) {
      throw new Error(`Error searching products: ${error.message}`);
    }
  }
};

module.exports = productsDao;