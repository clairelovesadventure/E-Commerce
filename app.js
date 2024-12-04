const express = require('express');
const path = require('path');
const fs = require('fs');
const sqlite3 = require('sqlite3').verbose(); // 引入 sqlite3 模块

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

// 数据库文件和 SQL 文件路径
const dbFile = path.join(__dirname, 'e_commerce.db');
const tablesFile = path.join(__dirname, 'tables.sql');
const insertFile = path.join(__dirname, 'insert.sql');

// Function to initialize the database
function initializeDatabase() {
  return new Promise((resolve, reject) => {
    // 检查数据库文件是否存在
    if (!fs.existsSync(dbFile)) {
      console.log('Database file does not exist. Initializing...');
      const db = new sqlite3.Database(dbFile, (err) => {
        if (err) {
          return reject(`Error opening database: ${err.message}`);
        }

        // 执行 tables.sql 文件以创建表
        if (fs.existsSync(tablesFile)) {
          const tablesSQL = fs.readFileSync(tablesFile, 'utf-8');
          db.exec(tablesSQL, (err) => {
            if (err) {
              return reject(`Error executing tables.sql: ${err.message}`);
            }
            console.log('Tables created successfully.');

            // 执行 insert.sql 文件以插入初始数据
            if (fs.existsSync(insertFile)) {
              const insertSQL = fs.readFileSync(insertFile, 'utf-8');
              db.exec(insertSQL, (err) => {
                if (err) {
                  return reject(`Error executing insert.sql: ${err.message}`);
                }
                console.log('Initial data inserted successfully.');
                db.close();
                resolve();
              });
            } else {
              console.warn(`Warning: ${insertFile} not found. Skipping data insertion.`);
              db.close();
              resolve();
            }
          });
        } else {
          return reject(`Error: ${tablesFile} not found.`);
        }
      });
    } else {
      console.log('Database file already exists. Skipping initialization.');
      resolve();
    }
  });
}

// Initialize the database
initializeDatabase()
  .then(() => {
    console.log('Database initialization complete.');
  })
  .catch((err) => {
    console.error('Error initializing database:', err);
    process.exit(1); // 如果初始化失败，退出程序
  });

// 路由
app.use(userRoutes);
app.use(productRoutes);
app.use(productDetailRoutes);
app.use(orderRoutes);
app.use(orderItemRoutes);
app.use(cartRoutes);

// 启动服务器
const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});