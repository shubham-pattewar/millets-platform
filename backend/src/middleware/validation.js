const validateProduct = (req, res, next) => {
  const { name, millet_type, price, quantity } = req.body;

  if (!name || name.trim().length < 2) {
    return res.status(400).json({ error: 'Product name must be at least 2 characters long' });
  }

  if (!millet_type || !['ragi', 'jowar', 'bajra', 'foxtail', 'other'].includes(millet_type)) {
    return res.status(400).json({ error: 'Valid millet type is required' });
  }

  if (!price || isNaN(price) || price <= 0) {
    return res.status(400).json({ error: 'Valid price is required' });
  }

  if (!quantity || isNaN(quantity) || quantity <= 0) {
    return res.status(400).json({ error: 'Valid quantity is required' });
  }

  next();
};

const validateUser = (req, res, next) => {
  const { email, password, name, role } = req.body;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    return res.status(400).json({ error: 'Valid email is required' });
  }

  if (!password || password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters long' });
  }

  if (!name || name.trim().length < 2) {
    return res.status(400).json({ error: 'Name must be at least 2 characters long' });
  }

  if (!role || !['farmer', 'processor', 'customer'].includes(role)) {
    return res.status(400).json({ error: 'Valid role is required' });
  }

  next();
};

module.exports = { validateProduct, validateUser };