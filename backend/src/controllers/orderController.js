const db = require('../config/database');

exports.createOrder = (req, res) => {
  const { product_id, quantity, delivery_address } = req.body;
  const customer_id = req.user.id;

  if (!product_id || !quantity) {
    return res.status(400).json({ error: 'Product ID and quantity are required' });
  }

  // Get product details
  db.get('SELECT * FROM products WHERE id = ?', [product_id], (err, product) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    if (product.quantity < quantity) return res.status(400).json({ error: 'Insufficient stock' });

    const total_amount = product.price * quantity;

    db.run(
      `INSERT INTO orders (customer_id, product_id, farmer_id, quantity, total_amount, delivery_address) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [customer_id, product_id, product.farmer_id, quantity, total_amount, delivery_address],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });

        // Update product quantity
        db.run(
          'UPDATE products SET quantity = quantity - ? WHERE id = ?',
          [quantity, product_id],
          function(err) {
            if (err) console.error('Error updating product quantity:', err);
          }
        );

        res.status(201).json({
          message: 'Order created successfully',
          order: {
            id: this.lastID,
            customer_id,
            product_id,
            quantity,
            total_amount,
            status: 'pending',
            payment_status: 'pending'
          }
        });
      }
    );
  });
};

exports.getMyOrders = (req, res) => {
  const user_id = req.user.id;
  const user_role = req.user.role;

  let query = '';
  let params = [user_id];

  if (user_role === 'customer') {
    query = `
      SELECT o.*, p.name as product_name, p.price, p.images, u.name as farmer_name 
      FROM orders o 
      LEFT JOIN products p ON o.product_id = p.id 
      LEFT JOIN users u ON o.farmer_id = u.id 
      WHERE o.customer_id = ?
      ORDER BY o.created_at DESC
    `;
  } else if (user_role === 'farmer') {
    query = `
      SELECT o.*, p.name as product_name, p.price, p.images, u.name as customer_name 
      FROM orders o 
      LEFT JOIN products p ON o.product_id = p.id 
      LEFT JOIN users u ON o.customer_id = u.id 
      WHERE o.farmer_id = ?
      ORDER BY o.created_at DESC
    `;
  }

  db.all(query, params, (err, orders) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ orders });
  });
};

exports.updateOrderStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const user_id = req.user.id;
  const user_role = req.user.role;

  const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  let query = '';
  let params = [status, id];

  if (user_role === 'farmer') {
    query = 'UPDATE orders SET status = ? WHERE id = ? AND farmer_id = ?';
    params.push(user_id);
  } else if (user_role === 'customer') {
    // Customers can only cancel orders
    if (status !== 'cancelled') {
      return res.status(403).json({ error: 'Customers can only cancel orders' });
    }
    query = 'UPDATE orders SET status = ? WHERE id = ? AND customer_id = ?';
    params.push(user_id);
  }

  db.run(query, params, function(err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Order not found or access denied' });

    res.json({ message: 'Order status updated successfully' });
  });
};