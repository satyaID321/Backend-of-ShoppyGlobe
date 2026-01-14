const Cart = require('../models/Cart');
const Product = require('../models/Product');

// add product to cart
// POST /api/cart
const addToCart = async (req, res) => {
  const { productId, quantity } = req.body;

  const product = await Product.findById(productId);

  if (!product) {
    res.status(404).json({ message: 'Product not found' });
    return;
  }

  let cart = await Cart.findOne({ user: req.user._id });

  if (cart) {
    // check if product exists in cart
    const itemIndex = cart.items.findIndex((item) => item.product.toString() === productId);

    if (itemIndex > -1) {
      // product exists in the cart update the quantity
      cart.items[itemIndex].quantity += quantity;
    } else {
      // Product does not exist in cart add new item
      cart.items.push({ product: productId, quantity });
    }
    cart = await cart.save();
    res.status(200).json(cart);
  } else {
    // no cart for user. create new cart
    const newCart = await Cart.create({
      user: req.user._id,
      items: [{ product: productId, quantity }],
    });
    res.status(201).json(newCart);
  }
};

// update product quantity in cart
const updateCartItem = async (req, res) => {
  const { quantity } = req.body;
  const { id: cartItemId } = req.params;

  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    res.status(404).json({ message: 'Cart not found' });
    return;
  }

  const itemIndex = cart.items.findIndex((item) => item._id.toString() === cartItemId);

  if (itemIndex > -1) {
    cart.items[itemIndex].quantity = quantity;
    cart = await cart.save();
    res.status(200).json(cart);
  } else {
    res.status(404).json({ message: 'Cart item not found' });
  }
};

// remove product from cart
const removeCartItem = async (req, res) => {
  const { id: cartItemId } = req.params;

  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    res.status(404).json({ message: 'Cart not found' });
    return;
  }

  const initialLength = cart.items.length;
  cart.items = cart.items.filter((item) => item._id.toString() !== cartItemId);

  if (cart.items.length < initialLength) {
    await cart.save();
    res.status(200).json({ message: 'Item removed from cart' });
  } else {
    res.status(404).json({ message: 'Cart item not found' });
  }
};

module.exports = { addToCart, updateCartItem, removeCartItem };