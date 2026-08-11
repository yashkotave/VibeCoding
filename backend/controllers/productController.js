const products = require('../data/products');
const { filterProducts, sortProducts } = require('../services/productService');

const VALID_SORTS = new Set(['price_asc', 'rating_desc']);

function parseQueryArray(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value.map(String);
  return String(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function buildFilters(query) {
  const categories = parseQueryArray(query.categories);
  const minPrice = parseNumber(query.minPrice);
  const maxPrice = parseNumber(query.maxPrice);
  const minRating = parseNumber(query.minRating);
  const sortBy = VALID_SORTS.has(query.sortBy) ? query.sortBy : '';

  // If both bounds are present but inconsistent, disable the price filter
  // so the API does not apply a nonsensical range.
  if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
    return {
      categories,
      minPrice: null,
      maxPrice: null,
      minRating: minRating !== null ? Math.min(Math.max(minRating, 1), 5) : null,
      sortBy,
    };
  }

  return {
    categories,
    minPrice,
    maxPrice,
    minRating: minRating !== null ? Math.min(Math.max(minRating, 1), 5) : null,
    sortBy,
  };
}

function getProducts(query) {
  const filters = buildFilters(query);
  const filtered = filterProducts(products, filters);
  const sorted = sortProducts(filtered, filters.sortBy);

  return {
    products: sorted,
    count: sorted.length,
  };
}

module.exports = {
  getProducts,
};
