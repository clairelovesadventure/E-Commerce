const express = require('express');
const productsDetailController = require('../controllers/productsDetailController');

const router = express.Router();

router.post('/e_commerce/products_detail', productsDetailController.createProductDetail); // 创建产品详情
router.get('/e_commerce/products_detail', productsDetailController.getAllProductDetails); // 获取所有产品详情

module.exports = router;