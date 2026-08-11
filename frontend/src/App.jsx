import { useReducer } from 'react';
import { useProducts } from './hooks/useProducts';
import FilterSidebar from './components/FilterSidebar';
import ProductGrid from './components/ProductGrid';

const initialFilters = {
  categories: [],
  minPrice: 0,
  maxPrice: 250,
  minRating: null,
  sortBy: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'toggleCategory': {
      const categories = state.categories.includes(action.category)
        ? state.categories.filter((value) => value !== action.category)
        : [...state.categories, action.category];
      return { ...state, categories };
    }
    case 'setMinPrice': {
      const minPrice = Math.min(action.value, state.maxPrice);
      return { ...state, minPrice };
    }
    case 'setMaxPrice': {
      const maxPrice = Math.max(action.value, state.minPrice);
      return { ...state, maxPrice };
    }
    case 'setMinRating':
      return { ...state, minRating: action.value };
    case 'setSortBy':
      return { ...state, sortBy: action.value };
    case 'reset':
      return initialFilters;
    default:
      return state;
  }
}

function App() {
  const [filters, dispatch] = useReducer(reducer, initialFilters);
  const { products, loading, error, hasFetched } = useProducts(filters);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <FilterSidebar filters={filters} dispatch={dispatch} />
      </aside>

      <main className="content">
        <div className="top-bar">
          <div>
            <p className="eyebrow">Vibe Coding Marketplace</p>
            <h1>Product Browser</h1>
          </div>

          <div className="results-top-bar">
            <div>
              <p className="result-count">
                Showing {loading ? '...' : products.length} product
                {products.length === 1 ? '' : 's'}
              </p>
            </div>

            <label htmlFor="sort-select" className="sort-label">
              Sort By
            </label>
            <select
              id="sort-select"
              value={filters.sortBy}
              onChange={(event) =>
                dispatch({ type: 'setSortBy', value: event.target.value })
              }
              className="sort-select"
            >
              <option value="">Default</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="rating_desc">Top Rated First</option>
            </select>
          </div>
        </div>

        <ProductGrid
          products={products}
          loading={loading}
          hasFetched={hasFetched}
          error={error}
          onReset={() => dispatch({ type: 'reset' })}
        />
      </main>
    </div>
  );
}

export default App;
