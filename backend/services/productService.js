function filterProducts(products, criteria) {
  return products.filter((product) => {
    if (criteria.categories && criteria.categories.length > 0) {
      if (!criteria.categories.includes(product.category)) {
        return false;
      }
    }

    if (criteria.minPrice !== null) {
      if (product.price < criteria.minPrice) {
        return false;
      }
    }

    if (criteria.maxPrice !== null) {
      if (product.price > criteria.maxPrice) {
        return false;
      }
    }

    if (criteria.minRating !== null) {
      if (product.rating < criteria.minRating) {
        return false;
      }
    }

    return true;
  });
}

module.exports = {
  filterProducts,
};
