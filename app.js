const express = require('express');
const path = require('path');
const fs = require('fs'); // 引入 fs 模块
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const productDetailRoutes = require('./routes/productDetailRoutes');
const orderRoutes = require('./routes/orderRoutes');
const orderItemRoutes = require('./routes/orderItemRoutes');
const cartRoutes = require('./routes/cartRoutes');

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

const dbPath = path.join(__dirname, 'db', 'e_commerce.sqlite');
if (!fs.existsSync(dbPath)) {
  console.error(`Database file not found at ${dbPath}`);
  process.exit(1);
} else {
  console.log(`Database file found at ${dbPath}`);
}

app.use(userRoutes);
app.use(productRoutes);
app.use(productDetailRoutes);
app.use(orderRoutes);
app.use(orderItemRoutes);
app.use(cartRoutes);

const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});