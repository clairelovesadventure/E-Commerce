const express = require('express');
const productsController = require('../controllers/productsController');

const router = express.Router();

router.post('/e_commerce/products', productsController.createProduct); // 创建产品
router.get('/e_commerce/products', productsController.getAllProducts); // 获取所有产品
router.get('/e_commerce/products/:id', productsController.getProduct); // 更新产品
router.put('/e_commerce/products/:id', productsController.updateProduct); // 更新产品
router.delete('/e_commerce/products/:id', productsController.deleteProduct); // 删除产品

module.exports = router;