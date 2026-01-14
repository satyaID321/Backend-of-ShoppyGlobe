const express = require('express');
const router = express.Router();
const { registerUser, authUser } = require('../controllers/userController');
const { validate } = require('../middleware/validationMiddleware');
const { check } = require('express-validator');

router.post(
  '/register',
  [
    check('username', 'Username is required').not().isEmpty(),
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 }),
  ],
  validate,
  registerUser
);
router.post(
  '/login',
  [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists(),
  ],
  validate,
  authUser
);

module.exports = router;
