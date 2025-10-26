const express = require('express');
const { 
  getAllProducts, 
  getProductById, 
  createProduct, 
  getMyProducts, 
  updateProduct 
} = require('../controllers/productController');
const { auth, requireRole } = require('../middleware/auth');
const { uploadProduct } = require('../middleware/upload');

const router = express.Router();

router.get('/', getAllProducts);
router.get('/my-products', auth, requireRole(['farmer']), getMyProducts);
router.get('/:id', getProductById);
router.post('/', auth, requireRole(['farmer']), uploadProduct.array('images', 5), createProduct);
router.put('/:id', auth, requireRole(['farmer']), updateProduct);

module.exports = router;