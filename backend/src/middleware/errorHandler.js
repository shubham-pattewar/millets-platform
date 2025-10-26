const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);

  if (err.code === 'SQLITE_CONSTRAINT') {
    return res.status(400).json({ error: 'Database constraint error' });
  }

  if (err.message.includes('UPLOAD')) {
    return res.status(400).json({ error: err.message });
  }

  res.status(500).json({ 
    error: process.env.NODE_ENV === 'production' 
      ? 'Internal server error' 
      : err.message 
  });
};

module.exports = errorHandler;