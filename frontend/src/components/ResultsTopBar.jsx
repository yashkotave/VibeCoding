function ResultsTopBar({ productCount, sortBy, onSortChange }) {
  return (
    <div className="flex flex-col gap-4 rounded-[28px] bg-white px-5 py-4 shadow-panel sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm text-slate-500">Showing {productCount} product{productCount === 1 ? '' : 's'}</p>
      </div>
      <div className="flex items-center gap-3">
        <label htmlFor="sort-select" className="text-sm font-medium text-slate-700">
          Sort By
        </label>
        <select
          id="sort-select"
          value={sortBy}
          onChange={(event) => onSortChange(event.target.value)}
          className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
        >
          <option value="">Default</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="rating_desc">Top Rated First</option>
        </select>
      </div>
    </div>
  );
}

export default ResultsTopBar;
