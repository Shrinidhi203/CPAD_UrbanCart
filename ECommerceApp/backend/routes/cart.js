const express = require('express');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

// In-memory cart store (replace with DB in production)
const carts = {};

// GET /api/cart - Get user's cart
router.get('/', authMiddleware, (req, res) => {
  const userCart = carts[req.user.id] || { items: [] };
  res.json(userCart);
});

// POST /api/cart/add - Add item to cart
router.post('/add', authMiddleware, (req, res) => {
  const { productId, quantity = 1 } = req.body;

  if (!productId) {
    return res.status(400).json({ error: 'Product ID is required' });
  }

  if (!carts[req.user.id]) {
    carts[req.user.id] = { items: [] };
  }

  const cart = carts[req.user.id];
  const existingItem = cart.items.find((i) => i.productId === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.items.push({ productId, quantity });
  }

  res.json(cart);
});

// PUT /api/cart/update - Update item quantity
router.put('/update', authMiddleware, (req, res) => {
  const { productId, quantity } = req.body;

  if (!carts[req.user.id]) {
    return res.status(404).json({ error: 'Cart not found' });
  }

  const cart = carts[req.user.id];

  if (quantity <= 0) {
    cart.items = cart.items.filter((i) => i.productId !== productId);
  } else {
    const item = cart.items.find((i) => i.productId === productId);
    if (item) {
      item.quantity = quantity;
    }
  }

  res.json(cart);
});

// DELETE /api/cart/:productId - Remove item from cart
router.delete('/:productId', authMiddleware, (req, res) => {
  const productId = parseInt(req.params.productId);

  if (!carts[req.user.id]) {
    return res.status(404).json({ error: 'Cart not found' });
  }

  carts[req.user.id].items = carts[req.user.id].items.filter(
    (i) => i.productId !== productId
  );

  res.json(carts[req.user.id]);
});

module.exports = router;
