const express = require('express');
const { auth } = require('../middleware/auth');
const router = express.Router();

// Get user dashboard stats
router.get('/dashboard', auth, (req, res) => {
  const userId = req.user.id;
  const userRole = req.user.role;

  let productCountQuery = '';
  let orderCountQuery = '';
  let revenueQuery = '';

  if (userRole === 'farmer') {
    productCountQuery = 'SELECT COUNT(*) as count FROM products WHERE farmer_id = ?';
    orderCountQuery = 'SELECT COUNT(*) as count FROM orders WHERE farmer_id = ?';
    revenueQuery = 'SELECT SUM(total_amount) as total FROM orders WHERE farmer_id = ? AND payment_status = "completed"';
  } else if (userRole === 'customer') {
    productCountQuery = 'SELECT 0 as count';
    orderCountQuery = 'SELECT COUNT(*) as count FROM orders WHERE customer_id = ?';
    revenueQuery = 'SELECT 0 as total';
  }

  // Get product count
  require('../config/database').get(productCountQuery, [userId], (err, productResult) => {
    if (err) return res.status(500).json({ error: err.message });

    // Get order count
    require('../config/database').get(orderCountQuery, [userId], (err, orderResult) => {
      if (err) return res.status(500).json({ error: err.message });

      // Get revenue
      require('../config/database').get(revenueQuery, [userId], (err, revenueResult) => {
        if (err) return res.status(500).json({ error: err.message });

        res.json({
          stats: {
            products: productResult.count,
            orders: orderResult.count,
            revenue: revenueResult.total || 0
          }
        });
      });
    });
  });
});

module.exports = router;