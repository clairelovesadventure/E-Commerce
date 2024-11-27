const express = require('express');
const path = require('path');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const productDetailRoutes = require('./routes/productDetailRoutes');
const orderRoutes = require('./routes/orderRoutes');
const orderItemRoutes = require('./routes/orderItemRoutes');
const cartRoutes = require('./routes/cartRoutes');

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// 设置静态文件服务
app.use(express.static(path.join(__dirname, 'public')));

// 所有HTML页面的路由
app.get(['/', '/product/*'], (req, res) => {
  if (req.path.startsWith('/product/')) {
    res.sendFile(path.join(__dirname, 'public/product-detail.html'));
  } else {
    res.sendFile(path.join(__dirname, 'public/index.html'));
  }
});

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