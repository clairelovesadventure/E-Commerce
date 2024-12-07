const express = require('express');
const path = require('path');
const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const productDetailRoutes = require('./routes/productDetailRoutes');
const orderRoutes = require('./routes/orderRoutes');
const orderItemRoutes = require('./routes/orderItemRoutes');
const cartRoutes = require('./routes/cartRoutes');
const searchRoutes = require('./routes/search');

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const dbFile = path.resolve(__dirname, 'e_commerce.db');
const tablesFile = path.resolve(__dirname, 'tables.sql');
const insertFile = path.resolve(__dirname, 'insert.sql');

async function initializeDatabase() {
  if (!fs.existsSync(dbFile)) {
    console.log('Database file does not exist. Initializing...');
    const db = new sqlite3.Database(dbFile);

    if (!fs.existsSync(tablesFile)) {
      console.error(`Critical Error: ${tablesFile} not found.`);
      process.exit(1);
    }
    const tablesSQL = await fs.promises.readFile(tablesFile, 'utf-8');
    db.exec(tablesSQL, (err) => {
      if (err) throw new Error(`Error in tables.sql: ${err.message}`);
      console.log('Tables created successfully.');
    });

    if (fs.existsSync(insertFile)) {
      const insertSQL = await fs.promises.readFile(insertFile, 'utf-8');
      db.exec(insertSQL, (err) => {
        if (err) throw new Error(`Error in insert.sql: ${err.message}`);
        console.log('Initial data inserted successfully.');
      });
    } else {
      console.warn(`Warning: ${insertFile} not found.`);
    }
    db.close();
  } else {
    console.log('Database file already exists. Skipping initialization.');
  }
}

async function startServer() {
  try {
    await initializeDatabase();
    console.log('Database initialization complete.');

    app.use(userRoutes);
    app.use(productRoutes);
    app.use(productDetailRoutes);
    app.use(orderRoutes);
    app.use(orderItemRoutes);
    app.use(cartRoutes);
    app.use(searchRoutes);

    const PORT = 8000;
    app.listen(PORT, () => {
      console.log(`[INFO] Server is running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error(`[ERROR] ${err.message}`);
    process.exit(1);
  }
}

startServer();