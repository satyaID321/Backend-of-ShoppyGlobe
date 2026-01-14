const express = require('express');
const router = express.Router();
const { addToCart, updateCartItem, removeCartItem } = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validationMiddleware');
const { check } = require('express-validator');

router.route('/').post(protect, [check('productId', 'Product ID is required').not().isEmpty(), check('quantity', 'Quantity is required and must be a number').not().isEmpty().isNumeric()], validate, addToCart);
router.route('/:id').put(protect, [check('quantity', 'Quantity is required and must be a number').not().isEmpty().isNumeric()], validate, updateCartItem).delete(protect, removeCartItem);

module.exports = router;