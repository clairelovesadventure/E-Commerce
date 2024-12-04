const express = require('express');
const ordersController = require('../controllers/ordersController');

const router = express.Router();

router.post('/e_commerce/orders', ordersController.createOrder); // 创建订单
router.get('/e_commerce/orders/:userId', ordersController.getOrdersByUserId); // 根据用户ID获取所有订单

module.exports = router;