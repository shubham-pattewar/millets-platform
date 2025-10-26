const db = require('../config/database');

exports.getAllProducts = (req, res) => {
  const { search, millet_type, min_price, max_price, sort_by = 'created_at', order = 'DESC' } = req.query;
  
  let query = `
    SELECT p.*, u.name as farmer_name, u.location as farmer_location 
    FROM products p 
    LEFT JOIN users u ON p.farmer_id = u.id 
    WHERE p.is_verified = 1
  `;
  let params = [];

  if (search) {
    query += ' AND (p.name LIKE ? OR p.description LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  if (millet_type) {
    query += ' AND p.millet_type = ?';
    params.push(millet_type);
  }

  if (min_price) {
    query += ' AND p.price >= ?';
    params.push(min_price);
  }

  if (max_price) {
    query += ' AND p.price <= ?';
    params.push(max_price);
  }

  // Add sorting
  const validSortColumns = ['price', 'rating', 'created_at', 'name'];
  const sortColumn = validSortColumns.includes(sort_by) ? sort_by : 'created_at';
  const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';
  
  query += ` ORDER BY p.${sortColumn} ${sortOrder}`;

  db.all(query, params, (err, products) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ products });
  });
};

exports.getProductById = (req, res) => {
  const { id } = req.params;

  db.get(`
    SELECT p.*, u.name as farmer_name, u.location as farmer_location, u.phone as farmer_phone 
    FROM products p 
    LEFT JOIN users u ON p.farmer_id = u.id 
    WHERE p.id = ?
  `, [id], (err, product) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!product) return res.status(404).json({ error: 'Product not found' });

    // Get reviews for this product
    db.all(`
      SELECT r.*, u.name as user_name 
      FROM reviews r 
      LEFT JOIN users u ON r.user_id = u.id 
      WHERE r.product_id = ? 
      ORDER BY r.created_at DESC
    `, [id], (err, reviews) => {
      if (err) return res.status(500).json({ error: err.message });
      
      res.json({ 
        product: {
          ...product,
          reviews: reviews || []
        }
      });
    });
  });
};

exports.createProduct = (req, res) => {
  const { name, description, millet_type, price, quantity, unit } = req.body;
  const farmer_id = req.user.id;

  if (!name || !millet_type || !price || !quantity) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const images = req.files ? req.files.map(file => `/uploads/products/${file.filename}`).join(',') : '';

  db.run(
    `INSERT INTO products (farmer_id, name, description, millet_type, price, quantity, unit, images) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [farmer_id, name, description, millet_type, price, quantity, unit || 'kg', images],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });

      // Get the created product
      db.get(`
        SELECT p.*, u.name as farmer_name, u.location as farmer_location 
        FROM products p 
        LEFT JOIN users u ON p.farmer_id = u.id 
        WHERE p.id = ?
      `, [this.lastID], (err, product) => {
        if (err) return res.status(500).json({ error: err.message });
        
        res.status(201).json({
          message: 'Product created successfully',
          product
        });
      });
    }
  );
};

exports.getMyProducts = (req, res) => {
  const farmer_id = req.user.id;

  db.all(`
    SELECT p.*, u.name as farmer_name, u.location as farmer_location 
    FROM products p 
    LEFT JOIN users u ON p.farmer_id = u.id 
    WHERE p.farmer_id = ?
    ORDER BY p.created_at DESC
  `, [farmer_id], (err, products) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ products });
  });
};

exports.updateProduct = (req, res) => {
  const { id } = req.params;
  const { name, description, millet_type, price, quantity, unit } = req.body;
  const farmer_id = req.user.id;

  // Check if product belongs to farmer
  db.get('SELECT * FROM products WHERE id = ? AND farmer_id = ?', [id, farmer_id], (err, product) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!product) return res.status(404).json({ error: 'Product not found or access denied' });

    db.run(
      `UPDATE products SET name = ?, description = ?, millet_type = ?, price = ?, quantity = ?, unit = ? 
       WHERE id = ?`,
      [name, description, millet_type, price, quantity, unit || 'kg', id],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        
        res.json({ message: 'Product updated successfully' });
      }
    );
  });
};