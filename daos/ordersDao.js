const getDBConnection = require('../db/connection');

const ordersDao = {
  async getAllOrders() {
    const db = await getDBConnection();
    return db.all('SELECT * FROM orders');
  },

  async createOrderWithItems(orderData) {
    const db = await getDBConnection();
    const { userId, totalPrice, items } = orderData;

    try {
      // 开始事务
      await db.run("BEGIN TRANSACTION");

      // 插入订单
      const orderResult = await db.run(
        "INSERT INTO orders (user_id, total_price) VALUES (?, ?)",
        [userId, totalPrice]
      );
      const orderId = orderResult.lastID; // 获取插入订单的 ID

      // 插入订单项
      const insertOrderItemQuery = `
      INSERT INTO order_items (order_id, product_id, quantity, price)
      VALUES (?, ?, ?, ?)
     `;
    
      for (const item of items) {
        const { productId, quantity, price } = item; // 确保从 items 中解构出 price
        await db.run(insertOrderItemQuery, [orderId, productId, quantity, price]);
      }

      // 提交事务
      await db.run("COMMIT");
    } catch (error) {
      console.error("Error in ordersDao.createOrderWithItems:", error);
      // 回滚事务
      await db.run("ROLLBACK");
      throw new Error("Failed to create order and items.");
    }
  },

  async getOrdersByUserId(userId) {
    const db = await getDBConnection();

    try {
      const ordersQuery = `
        SELECT o.order_id, o.total_price, o.order_date, 
               i.product_id, i.quantity, i.price, p.product_name
        FROM orders o
        JOIN order_items i ON o.order_id = i.order_id
        JOIN products p ON  i.product_id = p.product_id
        WHERE o.user_id = ?
        ORDER BY o.order_date DESC
      `;
      const rows = await db.all(ordersQuery, [userId]);

      // 处理查询结果，按订单分组
      const orders = {};
      rows.forEach(row => {
        const { order_id, total_price, order_date, product_id, product_name, quantity, price } = row;

        if (!orders[order_id]) {
          orders[order_id] = {
            orderId: order_id,
            totalPrice: total_price,
            orderDate: order_date,
            items: []
          };
        }

        orders[order_id].items.push({
          productId: product_id,
          productName: product_name,
          quantity,
          price
        });
      });

      return Object.values(orders); // 返回按订单分组的数组
    } catch (error) {
      console.error("Error in ordersDao.getOrdersByUserId:", error);
      throw new Error("Failed to fetch orders by userId.");
    }
  }
};

module.exports = ordersDao;