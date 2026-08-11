import ProductCard from './ProductCard';

function ProductGrid({ products, loading, hasFetched, error, onReset }) {
  if (loading) {
    return (
      <div className="grid product-grid">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="skeleton-card">
            <div className="skeleton-image" />
            <div className="skeleton-line short" />
            <div className="skeleton-line medium" />
            <div className="skeleton-line small" />
          </div>
        ))}
      </div>
    );
  }

  if (!loading && error) {
    return (
      <div className="message-card">
        <h2>Something went wrong</h2>
        <p>{error}</p>
        <button type="button" className="reset-button" onClick={onReset}>
          Try again
        </button>
      </div>
    );
  }

  if (!loading && hasFetched && products.length === 0) {
    return (
      <div className="message-card">
        <h2>No items match your criteria</h2>
        <p>Please try different filters or reset to browse the full inventory.</p>
        <button type="button" className="reset-button" onClick={onReset}>
          Reset filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductGrid;
