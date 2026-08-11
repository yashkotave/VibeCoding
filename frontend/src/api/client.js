function buildQuery(filters) {
  const params = new URLSearchParams();

  if (filters.categories.length > 0) {
    params.set('categories', filters.categories.join(','));
  }

  if (filters.minPrice !== null) {
    params.set('minPrice', String(filters.minPrice));
  }

  if (filters.maxPrice !== null) {
    params.set('maxPrice', String(filters.maxPrice));
  }

  if (filters.minRating !== null) {
    params.set('minRating', String(filters.minRating));
  }

  if (filters.sortBy) {
    params.set('sortBy', filters.sortBy);
  }

  return params.toString();
}

export async function getProducts(filters = {}, signal) {
  const query = buildQuery(filters);
  const url = query ? `/api/products?${query}` : '/api/products';
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  return response.json();
}
