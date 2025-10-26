const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');

const JWT_SECRET = process.env.JWT_SECRET;

exports.register = (req, res) => {
  const { email, password, role, name, phone, location } = req.body;

  if (!email || !password || !role || !name) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  if (!['farmer', 'processor', 'customer'].includes(role)) {
    return res.status(400).json({ error: 'Invalid role' });
  }

  // Check if user exists
  db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (user) return res.status(400).json({ error: 'User already exists' });

    // Hash password and create user
    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) return res.status(500).json({ error: err.message });

      db.run(
        'INSERT INTO users (email, password, role, name, phone, location) VALUES (?, ?, ?, ?, ?, ?)',
        [email, hashedPassword, role, name, phone, location],
        function(err) {
          if (err) return res.status(500).json({ error: err.message });

          const token = jwt.sign({ id: this.lastID, role }, JWT_SECRET, { expiresIn: '7d' });
          
          res.status(201).json({
            message: 'User created successfully',
            token,
            user: { 
              id: this.lastID, 
              email, 
              role, 
              name, 
              phone, 
              location,
              is_verified: true 
            }
          });
        }
      );
    });
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });

    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!isMatch) return res.status(400).json({ error: 'Invalid credentials' });

      const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
      
      res.json({
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          name: user.name,
          phone: user.phone,
          location: user.location,
          is_verified: user.is_verified
        }
      });
    });
  });
};

exports.getProfile = (req, res) => {
  res.json({ user: req.user });
};

exports.updateProfile = (req, res) => {
  const { name, phone, location } = req.body;
  const userId = req.user.id;

  db.run(
    'UPDATE users SET name = ?, phone = ?, location = ? WHERE id = ?',
    [name, phone, location, userId],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      
      res.json({ 
        message: 'Profile updated successfully',
        user: { ...req.user, name, phone, location }
      });
    }
  );
};