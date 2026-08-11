const express = require('express');
const cors = require('cors');
const productRoutes = require('./routes/productRoutes');
const miscRoutes = require('./routes/miscRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  })
);

app.use(express.json());
app.use('/api', miscRoutes);
app.use('/api', productRoutes);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
