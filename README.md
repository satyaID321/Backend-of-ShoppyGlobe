# ShoppyGlobe Backend API

A fully functional e-commerce backend API built with Node.js, Express, and MongoDB. This API provides endpoints for product management, user authentication, and shopping cart operations.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Authentication](#authentication)
- [Database Schema](#database-schema)
- [Error Handling](#error-handling)
- [Example Usage](#example-usage)

## Features

- ✅ **Product Management**: Create, read products with full CRUD operations
- ✅ **User Authentication**: JWT-based authentication with registration and login
- ✅ **Shopping Cart**: Add, update, and remove items from cart
- ✅ **Input Validation**: Comprehensive validation using express-validator
- ✅ **Error Handling**: Global error handling middleware
- ✅ **Security**: Password hashing with bcryptjs, JWT token-based authentication

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator
- **Environment Variables**: dotenv

## Installation

1. **Clone the repository** (if applicable) or navigate to the backend directory:
```bash
cd backend
```

2. **Install dependencies**:
```bash
npm install
```

3. **Create a `.env` file** in the backend directory (see [Environment Variables](#environment-variables))

4. **Start the server**:
```bash
node server.js
```

The server will run on `http://localhost:5000` (or the port specified in your `.env` file).

## Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

```env
MONGO_URI=mongodb://localhost:27017/shoppyglobe
JWT_SECRET=your_super_secret_jwt_key_here
PORT=5000
NODE_ENV=development
```

### Environment Variables Explanation

- **MONGO_URI**: MongoDB connection string. For local MongoDB: `mongodb://localhost:27017/shoppyglobe`. For MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/shoppyglobe`
- **JWT_SECRET**: A secret key used to sign JWT tokens. Use a strong, random string.
- **PORT**: Port number for the server (default: 5000)
- **NODE_ENV**: Environment mode (development/production)

## API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Products

#### Get All Products
```http
GET /api/products
```

**Response:**
```json
[
  {
    "_id": "product_id",
    "name": "Laptop",
    "price": 999.99,
    "description": "High-performance laptop",
    "stockQuantity": 50,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Get Product by ID
```http
GET /api/products/:id
```

**Response:**
```json
{
  "_id": "product_id",
  "name": "Laptop",
  "price": 999.99,
  "description": "High-performance laptop",
  "stockQuantity": 50,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

#### Create Product
```http
POST /api/products
Content-Type: application/json

{
  "name": "Laptop",
  "price": 999.99,
  "description": "High-performance laptop",
  "stockQuantity": 50
}
```

**Validation:**
- `name`: Required, non-empty string
- `price`: Required, must be a number
- `description`: Required, non-empty string
- `stockQuantity`: Required, must be a number

**Response:**
```json
{
  "_id": "product_id",
  "name": "Laptop",
  "price": 999.99,
  "description": "High-performance laptop",
  "stockQuantity": 50,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### Authentication

#### Register User
```http
POST /api/users/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Validation:**
- `username`: Required, non-empty string
- `email`: Required, valid email format
- `password`: Required, minimum 6 characters

**Response:**
```json
{
  "_id": "user_id",
  "username": "john_doe",
  "email": "john@example.com",
  "token": "jwt_token_here"
}
```

#### Login User
```http
POST /api/users/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Validation:**
- `email`: Required, valid email format
- `password`: Required

**Response:**
```json
{
  "_id": "user_id",
  "username": "john_doe",
  "email": "john@example.com",
  "token": "jwt_token_here"
}
```

### Shopping Cart

**Note:** All cart endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Add Product to Cart
```http
POST /api/cart
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "productId": "product_id",
  "quantity": 2
}
```

**Validation:**
- `productId`: Required, non-empty string (must be a valid product ID)
- `quantity`: Required, must be a number

**Response:**
```json
{
  "_id": "cart_id",
  "user": "user_id",
  "items": [
    {
      "_id": "cart_item_id",
      "product": "product_id",
      "quantity": 2
    }
  ],
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

**Note:** If the product already exists in the cart, the quantity will be added to the existing quantity.

#### Update Cart Item Quantity
```http
PUT /api/cart/:id
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "quantity": 5
}
```

**Parameters:**
- `id`: Cart item ID (not product ID)

**Validation:**
- `quantity`: Required, must be a number

**Response:**
```json
{
  "_id": "cart_id",
  "user": "user_id",
  "items": [
    {
      "_id": "cart_item_id",
      "product": "product_id",
      "quantity": 5
    }
  ],
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

#### Remove Product from Cart
```http
DELETE /api/cart/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

**Parameters:**
- `id`: Cart item ID (not product ID)

**Response:**
```json
{
  "message": "Item removed from cart"
}
```

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. To access protected routes (cart endpoints), you must:

1. Register or login to get a JWT token
2. Include the token in the Authorization header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

### Token Format
The JWT token is returned when you register or login. It expires after 1 hour.

## Database Schema

### Product Schema
```javascript
{
  name: String (required),
  price: Number (required, default: 0),
  description: String (required),
  stockQuantity: Number (required, default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

### User Schema
```javascript
{
  username: String (required, unique),
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Cart Schema
```javascript
{
  user: ObjectId (required, ref: 'User'),
  items: [{
    product: ObjectId (required, ref: 'Product'),
    quantity: Number (required, default: 1)
  }],
  createdAt: Date,
  updatedAt: Date
}
```

## Error Handling

The API includes comprehensive error handling:

### Error Response Format
```json
{
  "message": "Error message here"
}
```

### Common Error Codes

- **400 Bad Request**: Invalid input data or validation errors
- **401 Unauthorized**: Missing or invalid authentication token
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server error

### Validation Errors
When validation fails, the response includes detailed error information:
```json
{
  "errors": [
    {
      "email": "Please include a valid email"
    },
    {
      "password": "Please enter a password with 6 or more characters"
    }
  ]
}
```

## Example Usage

### Complete Workflow Example

1. **Register a new user:**
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

2. **Login to get token:**
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

3. **Create a product:**
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "price": 999.99,
    "description": "High-performance laptop",
    "stockQuantity": 50
  }'
```

4. **Get all products:**
```bash
curl http://localhost:5000/api/products
```

5. **Add product to cart (use token from login):**
```bash
curl -X POST http://localhost:5000/api/cart \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "productId": "PRODUCT_ID_FROM_STEP_3",
    "quantity": 2
  }'
```

6. **Update cart item quantity:**
```bash
curl -X PUT http://localhost:5000/api/cart/CART_ITEM_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "quantity": 5
  }'
```

7. **Remove item from cart:**
```bash
curl -X DELETE http://localhost:5000/api/cart/CART_ITEM_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Project Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection configuration
├── controllers/
│   ├── cartController.js     # Cart business logic
│   ├── productController.js  # Product business logic
│   └── userController.js     # User authentication logic
├── middleware/
│   ├── authMiddleware.js     # JWT authentication middleware
│   ├── errorMiddleware.js    # Global error handling
│   └── validationMiddleware.js # Input validation middleware
├── models/
│   ├── Cart.js               # Cart schema
│   ├── Product.js            # Product schema
│   └── User.js               # User schema
├── routes/
│   ├── cartRoutes.js         # Cart routes
│   ├── productRoutes.js      # Product routes
│   └── userRoutes.js         # User authentication routes
├── utils/
│   └── generateToken.js      # JWT token generation utility
├── .env                      # Environment variables (create this)
├── package.json              # Dependencies and scripts
└── server.js                 # Application entry point
```

## License

ISC

## Author

ShoppyGlobe Backend API
