-- 用户表
CREATE TABLE users (
    user_id INTEGER PRIMARY KEY AUTOINCREMENT, -- 用户ID
    username TEXT NOT NULL UNIQUE,            -- 用户名
    password TEXT NOT NULL,                   -- 密码
    email TEXT NOT NULL UNIQUE,               -- 邮箱
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP -- 创建时间
);

-- 产品表
CREATE TABLE products (
    product_id INTEGER PRIMARY KEY AUTOINCREMENT, -- 产品ID
    product_name TEXT NOT NULL,                   -- 产品名称
    price REAL NOT NULL,                          -- 价格
    stock INTEGER DEFAULT 1000,                  -- 库存
    image TEXT,                                   -- 主图片路径
    category TEXT NOT NULL,                       -- 分类
    brand TEXT,                                   -- 品牌
    rating REAL DEFAULT 0,                        -- 评分
    reviews INTEGER DEFAULT 0,                   -- 评论数量
    in_stock BOOLEAN DEFAULT TRUE,               -- 是否有库存
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP -- 创建时间
);

-- 产品详情表
CREATE TABLE products_detail (
    product_id INTEGER PRIMARY KEY,              -- 产品ID
    description TEXT,                            -- 产品描述
    images TEXT,                                 -- 多图片路径（JSON 格式存储）
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP, -- 创建时间
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

-- 订单表
CREATE TABLE orders (
    order_id INTEGER PRIMARY KEY AUTOINCREMENT,  -- 订单ID
    user_id INTEGER NOT NULL,                    -- 用户ID
    total_price REAL NOT NULL,                   -- 总价
    order_date DATETIME DEFAULT CURRENT_TIMESTAMP, -- 下单时间
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- 订单项表
CREATE TABLE order_items (
    order_item_id INTEGER PRIMARY KEY AUTOINCREMENT, -- 订单项ID
    order_id INTEGER NOT NULL,                      -- 订单ID
    product_id INTEGER NOT NULL,                    -- 产品ID
    quantity INTEGER NOT NULL,                      -- 数量
    price REAL NOT NULL,                            -- 单价
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);