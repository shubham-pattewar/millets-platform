const db = require('../config/database');

exports.getPendingProducts = (req, res) => {
  db.all(`
    SELECT p.*, u.name as farmer_name, u.email as farmer_email, u.location as farmer_location 
    FROM products p 
    LEFT JOIN users u ON p.farmer_id = u.id 
    WHERE p.is_verified = 0
    ORDER BY p.created_at DESC
  `, (err, products) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ products });
  });
};

exports.verifyProduct = (req, res) => {
  const { id } = req.params;
  const { action } = req.body; // 'approve' or 'reject'

  if (!['approve', 'reject'].includes(action)) {
    return res.status(400).json({ error: 'Invalid action' });
  }

  const is_verified = action === 'approve' ? 1 : 0;

  db.run(
    'UPDATE products SET is_verified = ? WHERE id = ?',
    [is_verified, id],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0) return res.status(404).json({ error: 'Product not found' });

      res.json({ 
        message: `Product ${action === 'approve' ? 'approved' : 'rejected'} successfully` 
      });
    }
  );
};

exports.getPlatformStats = (req, res) => {
  const stats = {};

  // Get total users by role
  db.get('SELECT COUNT(*) as total FROM users', (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    stats.totalUsers = result.total;

    db.get('SELECT COUNT(*) as total FROM products', (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      stats.totalProducts = result.total;

      db.get('SELECT COUNT(*) as total FROM orders', (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        stats.totalOrders = result.total;

        db.get('SELECT SUM(total_amount) as total FROM orders WHERE payment_status = "completed"', (err, result) => {
          if (err) return res.status(500).json({ error: err.message });
          stats.totalRevenue = result.total || 0;

          res.json({ stats });
        });
      });
    });
  });
};