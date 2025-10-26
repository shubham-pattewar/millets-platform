const db = require('../config/database');

exports.addReview = (req, res) => {
  const { product_id, rating, comment } = req.body;
  const user_id = req.user.id;

  if (!product_id || !rating || rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Valid product ID and rating (1-5) are required' });
  }

  // Check if user has purchased the product
  db.get(
    'SELECT * FROM orders WHERE customer_id = ? AND product_id = ? AND status = "delivered"',
    [user_id, product_id],
    (err, order) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!order) return res.status(403).json({ error: 'You can only review purchased products' });

      // Check if review already exists
      db.get(
        'SELECT * FROM reviews WHERE user_id = ? AND product_id = ?',
        [user_id, product_id],
        (err, existingReview) => {
          if (err) return res.status(500).json({ error: err.message });
          if (existingReview) return res.status(400).json({ error: 'You have already reviewed this product' });

          // Add review
          db.run(
            'INSERT INTO reviews (product_id, user_id, rating, comment) VALUES (?, ?, ?, ?)',
            [product_id, user_id, rating, comment],
            function(err) {
              if (err) return res.status(500).json({ error: err.message });

              // Update product rating
              db.all(
                'SELECT AVG(rating) as avg_rating, COUNT(*) as count FROM reviews WHERE product_id = ?',
                [product_id],
                (err, result) => {
                  if (err) console.error('Error calculating rating:', err);
                  
                  const avgRating = result[0].avg_rating;
                  const reviewCount = result[0].count;

                  db.run(
                    'UPDATE products SET rating = ?, review_count = ? WHERE id = ?',
                    [avgRating, reviewCount, product_id],
                    (err) => {
                      if (err) console.error('Error updating product rating:', err);
                    }
                  );
                }
              );

              res.status(201).json({
                message: 'Review added successfully',
                review: {
                  id: this.lastID,
                  product_id,
                  user_id,
                  rating,
                  comment,
                  user_name: req.user.name
                }
              });
            }
          );
        }
      );
    }
  );
};

exports.getProductReviews = (req, res) => {
  const { product_id } = req.params;

  db.all(`
    SELECT r.*, u.name as user_name 
    FROM reviews r 
    LEFT JOIN users u ON r.user_id = u.id 
    WHERE r.product_id = ? 
    ORDER BY r.created_at DESC
  `, [product_id], (err, reviews) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ reviews });
  });
};