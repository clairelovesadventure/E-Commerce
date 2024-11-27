const express = require('express');
const router = express.Router();

// 获取商品详情页面
router.get('/product/:id', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/product-detail.html'));
});

// API路由
router.get('/api/products_detail/:id', (req, res) => {
  const productId = req.params.id;
  const products = require('../public/public.js');
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  res.json(product);
});

module.exports = router;