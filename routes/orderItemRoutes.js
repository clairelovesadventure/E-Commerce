const express = require('express');
const orderItemsController = require('../controllers/orderItemsController');

const router = express.Router();

router.post('/e_commerce/order_items', orderItemsController.createOrderItem); // 创建订单商品
router.get('/e_commerce/order_items', orderItemsController.getAllOrderItems); // 获取所有订单商品

module.exports = router;