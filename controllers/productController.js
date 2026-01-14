const Product = require('../models/Product');

// fetch all products
// GET /api/products
const getProducts = async (req, res) => {
  const products = await Product.find({});
  res.json(products);
};

// fetch single product
// get /api/products/:id
const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

// create a new product
// POST /api/products
const createProduct = async (req, res) => {
  const { name, price, description, stockQuantity } = req.body;

  const product = await Product.create({
    name,
    price,
    description,
    stockQuantity,
  });

  if (product) {
    res.status(201).json(product);
  } else {
    res.status(400).json({ message: 'Invalid product data' });
  }
};

module.exports = { getProducts, getProductById, createProduct };
