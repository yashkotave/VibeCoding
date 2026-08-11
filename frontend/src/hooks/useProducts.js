import { useEffect, useRef, useState } from 'react';
import { getProducts } from '../api/client';

function arraysEqual(left, right) {
  if (left.length !== right.length) {
    return false;
  }

  for (let i = 0; i < left.length; i += 1) {
    if (left[i] !== right[i]) {
      return false;
    }
  }

  return true;
}

export function useProducts(filters) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [hasFetched, setHasFetched] = useState(false);
  const prevFiltersRef = useRef(filters);
  const debounceTimerRef = useRef(null);
  const abortControllerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      abortControllerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    const prev = prevFiltersRef.current;
    const sliderChanged = prev.minPrice !== filters.minPrice || prev.maxPrice !== filters.maxPrice;
    const categoriesChanged = !arraysEqual(prev.categories, filters.categories);
    const ratingChanged = prev.minRating !== filters.minRating;
    const sortChanged = prev.sortBy !== filters.sortBy;
    const shouldFetchImmediately = !hasFetched || categoriesChanged || ratingChanged || sortChanged;

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    abortControllerRef.current?.abort();
    abortControllerRef.current = new AbortController();
    const signal = abortControllerRef.current.signal;

    const fetchProducts = async () => {
      setLoading(true);
      setError('');

      try {
        const result = await getProducts(filters, signal);
        setProducts(result.products || []);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }

        setError(err.message || 'Unable to load products.');
        setProducts([]);
      } finally {
        setLoading(false);
        setHasFetched(true);
      }
    };

    if (shouldFetchImmediately) {
      fetchProducts();
    } else if (sliderChanged) {
      debounceTimerRef.current = window.setTimeout(fetchProducts, 250);
    }

    prevFiltersRef.current = filters;
  }, [filters, hasFetched]);

  return { products, loading, error, hasFetched };
}
