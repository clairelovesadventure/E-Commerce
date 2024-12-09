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
('Tablet', 400.00, 100, 'img/tablet.jpg', 'Electronics', 'Samsung', 4.6, 220, TRUE),
('Smart Watch', 299.99, 150, 'img/Smart Watch.jpg', 'Electronics', 'Apple', 4.7, 280, TRUE),
('Gaming Console', 499.99, 75, 'img/Gaming Console.jpg', 'Electronics', 'Sony', 4.9, 420, TRUE),
('Bluetooth Speaker', 79.99, 300, 'img/Bluetooth Speaker.jpg', 'Electronics', 'JBL', 4.6, 550, TRUE),
('Digital Camera', 699.99, 80, 'img/Digital Camera.jpg', 'Electronics', 'Canon', 4.8, 190, TRUE),
('E-Reader', 129.99, 200, 'img/E-Reader.jpg', 'Electronics', 'Amazon', 4.7, 320, TRUE),

('Designer Handbag', 299.99, 50, 'img/Designer Handbag.jpg', 'Fashion', 'Gucci', 4.8, 120, TRUE),
('Running Shoes', 89.99, 200, 'img/Running Shoes.jpg', 'Fashion', 'Nike', 4.7, 350, TRUE),
('Leather Wallet', 49.99, 150, 'img/Leather Wallet.jpg', 'Fashion', 'Coach', 4.6, 180, TRUE),

('Smart LED Bulb', 29.99, 500, 'img/Smart LED Bulb.jpg', 'Home & Living', 'Philips', 4.5, 280, TRUE),
('Coffee Maker', 159.99, 100, 'img/Coffee Maker.jpg', 'Home & Living', 'Breville', 4.8, 420, TRUE),
('Air Purifier', 199.99, 80, 'img/Air Purifier.jpg', 'Home & Living', 'Dyson', 4.7, 150, TRUE),

('Mountain Bike', 799.99, 30, 'img/Mountain Bike.jpg', 'Sports & Outdoors', 'Trek', 4.9, 90, TRUE),
('Camping Tent', 199.99, 100, 'img/Camping Tent.jpg', 'Sports & Outdoors', 'Coleman', 4.6, 210, TRUE),
('Yoga Mat', 39.99, 300, 'img/Yoga Mat.jpg', 'Sports & Outdoors', 'Lululemon', 4.7, 280, TRUE);

-- 插入产品详情数据
INSERT INTO products_detail (product_id, description, images) VALUES 
(1, 'High-performance laptop with Intel Core i7 processor, 16GB RAM, and 512GB SSD storage.',
 '["img/laptop.jpg", "img/laptop2.jpg"]'),
(2, 'Latest generation smartphone with 5G capability and advanced camera system.',
 '["img/smartphone.jpg", "img/smartphone2.jpg"]'),
(3, 'Noise-cancelling wireless headphones with premium sound quality.',
 '["img/headphones.jpg", "img/headphones2.jpg"]'),
(4, 'Versatile tablet with high-resolution display and long battery life.',
 '["img/tablet.jpg", "img/tablet2.jpg"]'),
(5, 'Advanced smartwatch with health monitoring and notifications.',
 '["img/Smart Watch.jpg", "img/Smart Watch2.jpg"]'),
(6, 'Next-gen gaming console with 4K graphics and fast loading times.',
 '["img/Gaming Console.jpg", "img/Gaming Console2.jpg"]'),
(7, 'Portable Bluetooth speaker with rich sound and water resistance.',
 '["img/Bluetooth Speaker.jpg", "img/Bluetooth Speaker2.jpg"]'),
(8, 'Professional digital camera with advanced shooting modes.',
 '["img/Digital Camera.jpg", "img/Digital Camera2.jpg"]'),
(9, 'E-reader with adjustable backlight and weeks of battery life.',
 '["img/E-Reader.jpg", "img/E-Reader2.jpg"]'),

((SELECT product_id FROM products WHERE product_name = 'Designer Handbag'),
'Luxury designer handbag made with premium materials.',
'["img/Designer Handbag.jpg", "img/Designer Handbag2.jpg"]'),

((SELECT product_id FROM products WHERE product_name = 'Running Shoes'),
'Performance running shoes with advanced cushioning.',
'["img/Running Shoes.jpg", "img/Running Shoes2.jpg"]'),

((SELECT product_id FROM products WHERE product_name = 'Leather Wallet'),
'Genuine leather wallet with multiple card slots.',
'["img/Leather Wallet.jpg", "img/Leather Wallet2.jpg"]'),

((SELECT product_id FROM products WHERE product_name = 'Smart LED Bulb'),
'Smart LED bulb with adjustable colors and smartphone control.',
'["img/Smart LED Bulb.jpg", "img/Smart LED Bulb2.jpg"]'),

((SELECT product_id FROM products WHERE product_name = 'Coffee Maker'),
'Premium coffee maker with multiple brewing options.',
'["img/Coffee Maker.jpg", "img/Coffee Maker2.jpg"]'),

((SELECT product_id FROM products WHERE product_name = 'Air Purifier'),
'Advanced air purifier with HEPA filtration.',
'["img/Air Purifier.jpg", "img/Air Purifier2.jpg"]'),

((SELECT product_id FROM products WHERE product_name = 'Mountain Bike'),
'Durable mountain bike for all terrain types.',
'["img/Mountain Bike.jpg", "img/Mountain Bike2.jpg"]'),

((SELECT product_id FROM products WHERE product_name = 'Camping Tent'),
'Spacious 4-person camping tent with weatherproof design and easy setup.',
'["img/Camping Tent.jpg", "img/Camping Tent2.jpg"]'),

((SELECT product_id FROM products WHERE product_name = 'Yoga Mat'),
'High-quality yoga mat with excellent grip and cushioning.',
'["img/Yoga Mat.jpg", "img/Yoga Mat2.jpg"]');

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