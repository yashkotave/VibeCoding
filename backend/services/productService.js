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

function sortProducts(products, sortBy) {
  if (!sortBy) {
    return [...products];
  }

  const sorted = [...products];

  if (sortBy === 'price_asc') {
    return sorted.sort((a, b) => a.price - b.price);
  }

  if (sortBy === 'rating_desc') {
    return sorted.sort((a, b) => b.rating - a.rating);
  }

  return sorted;
}

module.exports = {
  filterProducts,
  sortProducts,
};
