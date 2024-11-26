const express = require('express');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const productDetailRoutes = require('./routes/productDetailRoutes');
const orderRoutes = require('./routes/orderRoutes');
const orderItemRoutes = require('./routes/orderItemRoutes');

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(userRoutes);
app.use(productRoutes);
app.use(productDetailRoutes);
app.use(orderRoutes);
app.use(orderItemRoutes);

const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});