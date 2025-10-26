const express = require('express');
const { getPendingProducts, verifyProduct, getPlatformStats } = require('../controllers/adminController');
const { auth, requireRole } = require('../middleware/auth');

const router = express.Router();

router.use(auth, requireRole(['admin']));

router.get('/pending-products', getPendingProducts);
router.post('/verify-product/:id', verifyProduct);
router.get('/stats', getPlatformStats);

module.exports = router;