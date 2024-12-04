const express = require('express');
const productsDetailController = require('../controllers/productsDetailController');

const router = express.Router();

// 创建产品详情
router.post('/e_commerce/products_detail', productsDetailController.createProductDetail);

// 获取所有产品详情
router.get('/e_commerce/products_detail', productsDetailController.getAllProductDetails);

// 获取特定产品详情
router.get('/e_commerce/products_detail/:id', productsDetailController.getProductDetail);

module.exports = router;