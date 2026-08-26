const express = require('express');
const router = express.Router();

// Mock product data
const products = [
  { id: 1, name: 'iPhone 15 Pro Max', description: 'Apple iPhone 15 Pro Max with A17 Pro chip', price: 134900, discount_percentage: 5, category: 'Electronics', image_url: 'https://via.placeholder.com/300x300/4A90D9/FFFFFF?text=iPhone+15', rating: 4.8, stock_quantity: 25, reviews_count: 1250 },
  { id: 2, name: 'Samsung Galaxy S24 Ultra', description: 'Samsung Galaxy S24 Ultra with Galaxy AI', price: 129999, discount_percentage: 8, category: 'Electronics', image_url: 'https://via.placeholder.com/300x300/1A73E8/FFFFFF?text=Galaxy+S24', rating: 4.7, stock_quantity: 30, reviews_count: 980 },
  { id: 3, name: 'Nike Air Max 270', description: 'Nike Air Max 270 running shoes', price: 12995, discount_percentage: 15, category: 'Fashion', image_url: 'https://via.placeholder.com/300x300/FF6B00/FFFFFF?text=Nike+Air', rating: 4.5, stock_quantity: 100, reviews_count: 3420 },
  { id: 4, name: 'Sony WH-1000XM5', description: 'Sony noise-cancelling headphones', price: 29990, discount_percentage: 10, category: 'Electronics', image_url: 'https://via.placeholder.com/300x300/333333/FFFFFF?text=Sony+XM5', rating: 4.6, stock_quantity: 50, reviews_count: 2100 },
  { id: 5, name: 'MacBook Air M3', description: 'Apple MacBook Air with M3 chip', price: 134900, discount_percentage: 0, category: 'Electronics', image_url: 'https://via.placeholder.com/300x300/A0A0A0/FFFFFF?text=MacBook+Air', rating: 4.9, stock_quantity: 15, reviews_count: 650 },
  { id: 6, name: "Levi's 501 Original Jeans", description: "The iconic Levi's 501 Original Fit jeans", price: 4999, discount_percentage: 20, category: 'Fashion', image_url: 'https://via.placeholder.com/300x300/1E3A5F/FFFFFF?text=Levis+501', rating: 4.4, stock_quantity: 200, reviews_count: 5600 },
  { id: 7, name: 'Kindle Paperwhite', description: 'Amazon Kindle Paperwhite e-reader', price: 14999, discount_percentage: 12, category: 'Electronics', image_url: 'https://via.placeholder.com/300x300/232F3E/FFFFFF?text=Kindle', rating: 4.7, stock_quantity: 80, reviews_count: 4300 },
  { id: 8, name: 'Dyson V15 Detect', description: 'Dyson cordless vacuum with laser detection', price: 62900, discount_percentage: 5, category: 'Home & Kitchen', image_url: 'https://via.placeholder.com/300x300/7B2D8B/FFFFFF?text=Dyson+V15', rating: 4.5, stock_quantity: 20, reviews_count: 890 },
];

// GET /api/products
router.get('/', (req, res) => {
  const { search, category } = req.query;
  let filtered = [...products];

  if (search) {
    filtered = filtered.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (category && category !== 'All') {
    filtered = filtered.filter((p) => p.category === category);
  }

  res.json({ products: filtered, total: filtered.length });
});

// GET /api/products/:id
router.get('/:id', (req, res) => {
  const product = products.find((p) => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

module.exports = router;
