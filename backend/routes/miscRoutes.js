const express = require('express');
const products = require('../data/products');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

router.get('/categories', (req, res) => {
  const categories = Array.from(new Set(products.map((product) => product.category)));
  res.json({ categories });
});

module.exports = router;
