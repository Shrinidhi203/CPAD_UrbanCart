const express = require('express');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

// In-memory orders store
const orders = [];

// POST /api/orders - Place an order
router.post('/', authMiddleware, (req, res) => {
  const { items, totalAmount, shippingAddress, paymentMethod } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'Order must contain at least one item' });
  }

  const newOrder = {
    id: orders.length + 1,
    userId: req.user.id,
    items,
    totalAmount,
    shippingAddress,
    paymentMethod,
    status: 'confirmed',
    paymentStatus: 'completed',
    orderDate: new Date().toISOString(),
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
});

// GET /api/orders - Get user's orders
router.get('/', authMiddleware, (req, res) => {
  const userOrders = orders.filter((o) => o.userId === req.user.id);
  res.json({ orders: userOrders });
});

// GET /api/orders/:id - Get order by ID
router.get('/:id', authMiddleware, (req, res) => {
  const order = orders.find(
    (o) => o.id === parseInt(req.params.id) && o.userId === req.user.id
  );

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  res.json(order);
});

module.exports = router;
