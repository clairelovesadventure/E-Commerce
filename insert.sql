-- No need for "USE e_commerce;" in SQLite.

-- Insert data into the users table
INSERT INTO users (username, password, email) VALUES 
('john_doe', 'password123', 'john@example.com'),
('jane_smith', 'securepass', 'jane@example.com'),
('alice_wonder', 'wonderland', 'alice@example.com');

-- Insert data into the products table
INSERT INTO products (product_name, price, stock, image) VALUES 
('Laptop', 1500.00, 50, 'public/img/laptop.jpg'),
('Smartphone', 800.00, 200, 'public/img/smartphone.jpg'),
('Headphones', 150.00, 500, 'public/img/headphones.jpg'),
('Tablet', 400.00, 100, 'public/img/tablet.jpg');

-- Insert data into the products_detail table
INSERT INTO products_detail (product_id, description) VALUES 
(1, 'High-performance laptop with 16GB RAM and 512GB SSD.'),
(2, 'Latest smartphone with OLED display and 5G support.'),
(3, 'Noise-cancelling wireless headphones.'),
(4, 'Compact tablet with 10.5-inch screen and 64GB storage.');

-- Insert data into the orders table
INSERT INTO orders (user_id, total_price) VALUES 
(1, 1650.00),
(2, 150.00),
(1, 1200.00);

-- Insert data into the order_items table
INSERT INTO order_items (order_id, product_id, quantity, price) VALUES 
(1, 1, 1, 1500.00),    
(1, 3, 1, 150.00),     
(2, 3, 1, 150.00),     
(3, 2, 2, 800.00);