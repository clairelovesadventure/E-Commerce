const express = require('express');
const router = express.Router();
const searchController = require('../controllers/searchController');

// 定义搜索路由
router.post('/e_commerce/search', searchController.searchProducts);

module.exports = router;