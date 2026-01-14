const express = require('express');
const router = express.Router();
const { getProducts, getProductById, createProduct } = require('../controllers/productController');
const { validate } = require('../middleware/validationMiddleware');
const { check } = require('express-validator');

router
  .route('/')
  .get(getProducts)
  .post(
    [
      check('name', 'Product name is required').not().isEmpty(),
      check('price', 'Price is required and must be a number').not().isEmpty().isNumeric(),
      check('description', 'Description is required').not().isEmpty(),
      check('stockQuantity', 'Stock quantity is required and must be a number').not().isEmpty().isNumeric(),
    ],
    validate,
    createProduct
  );
router.route('/:id').get(getProductById);

module.exports = router;
