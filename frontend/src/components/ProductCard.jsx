function getStars(rating) {
  const filledCount = Math.round(rating);
  return Array.from({ length: 5 }, (_, index) => (
    <span key={index} style={{ color: index < filledCount ? '#f59e0b' : '#cbd5e1' }}>
      ★
    </span>
  ));
}

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-card-body">
        <div>
          <h3 className="product-card-title">{product.name}</h3>
          <p className="product-card-category">{product.category}</p>
        </div>
        <div className="product-card-footer">
          <span className="product-card-price">₹{product.price.toFixed(2)}</span>
          <div className="product-card-rating">
            <span className="product-card-stars">{getStars(product.rating)}</span>
            <span>{product.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
