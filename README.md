# E-commerce Marketplace

A full-stack e-commerce product browser with a React frontend and Express backend.

## Architecture overview

This project separates responsibilities clearly:

- `backend/` contains the Express API, inventory data, and all filtering and sorting logic.
- `frontend/` contains the React UI, client-side state, and API request layer.

### Why logic is server-side

All inventory filtering and sorting are handled on the backend so the frontend stays lightweight and predictable. This avoids duplicated logic between client and server, ensures consistent API behavior, and makes it easier to validate the pipeline.

The server pipeline is explicit and composable:

1. `filterProducts(products, criteria)` applies categories, price range, and minimum rating.
2. `sortProducts(products, sortBy)` runs afterward and always copies the filtered list before sorting so the master inventory is never mutated.

This filter-then-sort design keeps product results deterministic and preserves the original dataset.

## Run instructions

### Backend

```bash
cd backend
npm install
npm start
```

The backend listens on `http://localhost:5000` and exposes:

- `GET /api/health` → `{ status: 'ok' }`
- `GET /api/categories` → distinct product categories
- `GET /api/products` → current inventory

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies `/api` requests to the backend.

## API reference

### GET /api/products

Query parameters:

- `categories` — comma-separated list of categories
- `minPrice` — minimum price filter
- `maxPrice` — maximum price filter
- `minRating` — minimum rating filter
- `sortBy` — `price_asc` or `rating_desc`

Example request:

```http
GET /api/products?categories=Electronics,Apparel&minPrice=50&maxPrice=200&minRating=4&sortBy=price_asc
```

Example response:

```json
{
  "products": [
    {
      "id": 7,
      "name": "Ultra Wireless Headphones",
      "category": "Electronics",
      "price": 159.99,
      "rating": 4.8,
      "image": "https://picsum.photos/seed/1/520/320"
    }
  ],
  "count": 1
}
```

## Project structure

- `backend/`
  - `server.js` — Express setup and route registration
  - `controllers/` — request parsing and response handling
  - `services/` — pure filter and sort functions
  - `data/` — seeded product inventory
- `frontend/`
  - `src/` — React app source files
  - `components/` — UI elements and filter controls
  - `hooks/` — custom data-fetching hook
  - `api/` — query builder and fetch client
  - `index.css` — responsive layout and interactive styling
