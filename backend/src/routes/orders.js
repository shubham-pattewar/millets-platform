const express = require('express');
const { createOrder, getMyOrders, updateOrderStatus } = require('../controllers/orderController');
const { auth, requireRole } = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, requireRole(['customer']), createOrder);
router.get('/my-orders', auth, getMyOrders);
router.put('/:id/status', auth, updateOrderStatus);

module.exports = router;