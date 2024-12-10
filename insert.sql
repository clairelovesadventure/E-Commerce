-- 插入用户数据
INSERT INTO users (username, password, email) VALUES 
('john_doe', 'password123', 'john@example.com'),
('jane_smith', 'securepass', 'jane@example.com'),
('alice_wonder', 'wonderland', 'alice@example.com');

-- 插入产品数据
INSERT INTO products (product_name, price, stock, image, category, brand, rating, reviews, in_stock) VALUES 
('Laptop', 1500.00, 50, 'img/laptop.jpg', 'Electronics', 'Dell', 4.7, 150, TRUE),
('Smartphone', 800.00, 200, 'img/smartphone.jpg', 'Electronics', 'Apple', 4.8, 300, TRUE),
('Headphones', 150.00, 500, 'img/headphones.jpg', 'Electronics', 'Sony', 4.5, 450, TRUE),
('Tablet', 400.00, 100, 'img/tablet.jpg', 'Electronics', 'Samsung', 4.6, 220, TRUE);

-- 插入产品详情数据
INSERT INTO products_detail (product_id, description, images) VALUES 
(1, 'High-performance laptop with 16GB RAM and 512GB SSD.', 
 '["img/laptop1.jpg", "img/laptop2.jpg"]'),
(2, 'Latest smartphone with OLED display and 5G support.', 
 '["img/smartphone1.jpg", "img/smartphone2.jpg"]'),
(3, 'Noise-cancelling wireless headphones.', 
 '["img/headphones1.jpg", "img/headphones2.jpg"]'),
(4, 'Compact tablet with 10.5-inch screen and 64GB storage.', 
 '["img/tablet1.jpg", "img/tablet2.jpg"]');

-- 插入订单数据
INSERT INTO orders (user_id, total_price) VALUES 
(1, 1650.00), -- 用户 1 的订单
(2, 150.00),  -- 用户 2 的订单
(1, 1200.00); -- 用户 1 的另一个订单

-- 插入订单项数据
INSERT INTO order_items (order_id, product_id, quantity, price) VALUES 
(1, 1, 1, 1500.00),    -- 订单 1 包含 1 个产品 1
(1, 3, 1, 150.00),     -- 订单 1 包含 1 个产品 3
(2, 3, 1, 150.00),     -- 订单 2 包含 1 个产品 3
(3, 2, 2, 800.00);     -- 订单 3 包含 2 个产品 2