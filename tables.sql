-- SQLite does not support CREATE SCHEMA, so it's removed.
-- No need for USE command in SQLite.

CREATE TABLE users (
    user_id INTEGER PRIMARY KEY AUTOINCREMENT, -- AUTO_INCREMENT -> AUTOINCREMENT
    username TEXT NOT NULL UNIQUE,            -- VARCHAR -> TEXT
    password TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP -- TIMESTAMP -> DATETIME
);

CREATE TABLE products (
    product_id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_name TEXT NOT NULL,
    price REAL NOT NULL,                      -- DECIMAL -> REAL (for floating-point numbers)
    stock INTEGER DEFAULT 1000,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products_detail (
    product_id INTEGER PRIMARY KEY,
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

CREATE TABLE orders (
    order_id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    total_price REAL NOT NULL,
    order_date DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_items (
    order_item_id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    price REAL NOT NULL
);