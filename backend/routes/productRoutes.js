const express = require('express');
const { getProducts } = require('../controllers/productController');

const router = express.Router();

router.get('/products', (req, res, next) => {
  try {
    const result = getProducts(req.query);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
