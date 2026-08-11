const categories = ['Electronics', 'Apparel', 'Footwear'];
const ratings = [0, 1, 2, 3, 4, 5];

function FilterSidebar({ filters, dispatch }) {
  const handleCategoryToggle = (category) => {
    dispatch({ type: 'toggleCategory', category });
  };

  const handlePriceChange = (field, value) => {
    const numericValue = Number(value);

    if (field === 'minPrice') {
      if (numericValue > filters.maxPrice) {
        dispatch({ type: 'setMinPrice', value: filters.maxPrice });
        dispatch({ type: 'setMaxPrice', value: numericValue });
        return;
      }
      dispatch({ type: 'setMinPrice', value: numericValue });
      return;
    }

    if (field === 'maxPrice') {
      if (numericValue < filters.minPrice) {
        dispatch({ type: 'setMinPrice', value: numericValue });
        dispatch({ type: 'setMaxPrice', value: filters.minPrice });
        return;
      }
      dispatch({ type: 'setMaxPrice', value: numericValue });
    }
  };

  const handleRatingChange = (value) => {
    dispatch({ type: 'setMinRating', value });
  };

  return (
    <div className="sidebar-card">
      <h2>Filters</h2>
      <p>Refine products by category, price, and rating.</p>

      <section className="filter-group">
        <h3>Categories</h3>
        <div className="filter-list">
          {categories.map((category) => {
            const isActive = filters.categories.includes(category);
            return (
              <label key={category} className={`filter-label${isActive ? ' active' : ''}`}>
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={() => handleCategoryToggle(category)}
                />
                <span>{category}</span>
              </label>
            );
          })}
        </div>
      </section>

      <section className="filter-group">
        <h3>Price range</h3>
        <div className="price-values">
          <span>₹{filters.minPrice}</span>
          <span>₹{filters.maxPrice}</span>
        </div>
        <div className="range-wrapper">
          <input
            type="range"
            min="0"
            max="250"
            step="1"
            value={filters.minPrice}
            onChange={(event) => handlePriceChange('minPrice', event.target.value)}
            className="range-input"
          />
          <input
            type="range"
            min="0"
            max="250"
            step="1"
            value={filters.maxPrice}
            onChange={(event) => handlePriceChange('maxPrice', event.target.value)}
            className="range-input"
          />
        </div>
      </section>

      <section className="filter-group">
        <h3>Minimum rating</h3>
        <div className="filter-list">
          {ratings.map((rating) => {
            const value = rating === 0 ? null : rating;
            const isActive = filters.minRating === value;
            return (
              <label key={rating} className={`filter-label${isActive ? ' active' : ''}`}>
                <input
                  type="radio"
                  name="minRating"
                  value={rating}
                  checked={isActive}
                  onChange={() => handleRatingChange(value)}
                />
                <span>{rating === 0 ? 'Any' : `${rating}★ & up`}</span>
              </label>
            );
          })}
        </div>
      </section>

      <button type="button" className="reset-button" onClick={() => dispatch({ type: 'reset' })}>
        Reset Filters
      </button>
    </div>
  );
}

export default FilterSidebar;
