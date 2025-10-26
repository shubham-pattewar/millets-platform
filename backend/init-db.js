const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, 'millets.db');
const db = new sqlite3.Database(dbPath);

console.log('🔄 Initializing database...');

// Initialize database tables
db.serialize(() => {
  // Users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT NOT NULL CHECK(role IN ('farmer', 'processor', 'customer', 'admin')),
    name TEXT NOT NULL,
    phone TEXT,
    location TEXT,
    avatar TEXT,
    is_verified BOOLEAN DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Products table
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    farmer_id INTEGER REFERENCES users(id),
    name TEXT NOT NULL,
    description TEXT,
    millet_type TEXT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    quantity INTEGER NOT NULL,
    unit TEXT DEFAULT 'kg',
    certification_docs TEXT,
    is_verified BOOLEAN DEFAULT 0,
    images TEXT,
    rating DECIMAL(3,2) DEFAULT 0,
    review_count INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Orders table
  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER REFERENCES users(id),
    product_id INTEGER REFERENCES products(id),
    farmer_id INTEGER REFERENCES users(id),
    quantity INTEGER NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    status TEXT DEFAULT 'pending',
    payment_status TEXT DEFAULT 'pending',
    payment_method TEXT DEFAULT 'qr',
    delivery_address TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Reviews table
  db.run(`CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER REFERENCES products(id),
    user_id INTEGER REFERENCES users(id),
    rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Cart table
  db.run(`CREATE TABLE IF NOT EXISTS cart (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    product_id INTEGER REFERENCES products(id),
    quantity INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Wishlist table
  db.run(`CREATE TABLE IF NOT EXISTS wishlist (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    product_id INTEGER REFERENCES products(id),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Create admin user
  const adminPassword = bcrypt.hashSync('admin123', 10);
  db.run(
    `INSERT OR IGNORE INTO users (email, password, role, name, phone, location) VALUES (?, ?, ?, ?, ?, ?)`,
    ['admin@millets.com', adminPassword, 'admin', 'Platform Admin', '9876543210', 'India']
  );

  // Create sample farmer
  const farmerPassword = bcrypt.hashSync('farmer123', 10);
  db.run(
    `INSERT OR IGNORE INTO users (email, password, role, name, phone, location) VALUES (?, ?, ?, ?, ?, ?)`,
    ['farmer@example.com', farmerPassword, 'farmer', 'Raj Kumar', '9876543211', 'Maharashtra']
  );

  // Create sample products
  db.run(`INSERT OR IGNORE INTO products (farmer_id, name, description, millet_type, price, quantity, is_verified, rating, review_count) VALUES 
    (2, 'Organic Ragi', 'High-quality organic finger millet', 'ragi', 120.00, 100, 1, 4.5, 12),
    (2, 'Premium Jowar', 'Fresh sorghum millet', 'jowar', 85.00, 200, 1, 4.2, 8),
    (2, 'Pearl Bajra', 'Pure pearl millet grains', 'bajra', 95.00, 150, 0, 4.0, 5)
  `);

  console.log('✅ Database initialized successfully!');
  console.log('👤 Default admin: admin@millets.com / admin123');
  console.log('👨‍🌾 Sample farmer: farmer@example.com / farmer123');
});

db.close();