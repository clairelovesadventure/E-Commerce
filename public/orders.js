/**
 * Name: Shuxin Tan
 * Name: Fengrui Cheng
 * Date: Nov 3, 2024
 * Section: CSE 154 AA
 * This JavaScript file manages the "My Orders" page for an e-commerce platform. It initializes by
 * checking if the user is logged in, redirecting to the login page if not. The `loadUserOrders`
 * function retrieves orders from sessionStorage, dynamically populating a table with the order
 * details, including product names, prices, quantities, and subtotals. If no orders are found,
 * a message is displayed instead of the table. The `viewOrderDetails` function redirects users
 * to a detailed order view page for the selected order, using the order ID as a URL parameter.
 */

"use strict";

(function() {
  window.addEventListener("load", init);

  /**
   * Initializes the "My Orders" page by verifying login status
   * and loading the user's orders.
   */
  function init() {
    checkLoginStatus();
    loadUserOrders();
  }

  /**
   * Checks if the user is logged in by verifying sessionStorage.
   * If not logged in, redirects the user to the login page.
   */
  function checkLoginStatus() {
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      window.location.href = "auth.html";
    }
  }

  /**
   * Loads the user's orders from sessionStorage, dynamically populating
   * the orders table with order details including product names, prices,
   * quantities, and subtotals. Displays a message if no orders are found.
   */
  async function loadUserOrders() {
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      alert("Please log in to view your orders.");
      window.location.href = "auth.html";
      return;
    }
  
    const ordersTable = document.getElementById("orders-table");
    const ordersBody = document.getElementById("orders-body");
    const noOrdersMessage = document.getElementById("no-orders-message");
    ordersBody.innerHTML = "";
  
    try {
      // 向后端获取用户订单
      const response = await fetch(`/e_commerce/orders/${loggedInUser.userId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch orders");
      }
  
      const userOrders = await response.json();
  
      if (userOrders.length === 0) {
        noOrdersMessage.style.display = "block";
        ordersTable.style.display = "none";
      } else {
        noOrdersMessage.style.display = "none";
        ordersTable.style.display = "table";
  
        userOrders.forEach(order => {
          let isFirstRow = true;
          order.items.forEach(item => {
            const row = document.createElement("tr");
  
            row.innerHTML = `
                          <td>${isFirstRow ? order.orderId : ""}</td>
                          <td>${isFirstRow ? new Date(order.orderDate).toLocaleDateString() : ""}</td>
                          <td>${item.productName || "N/A"}</td>
                          <td>¥${parseFloat(item.price).toFixed(2)}</td>
                          <td>${item.quantity || 0}</td>
                          <td>¥${(item.price * item.quantity).toFixed(2)}</td>
                          <td>${isFirstRow ? `<button onclick="viewOrderDetails('${order.orderId}')">View Details</button>` : ""}</td>
                      `;
  
            ordersBody.appendChild(row);
            isFirstRow = false;
          });
        });
      }
    } catch (error) {
      console.error("Error loading orders:", error);
      alert("Failed to load orders. Please try again later.");
    }
  }

  /**
   * Redirects the user to the detailed order view page for the selected order.
   * @param {string} orderId - The ID of the order to view.
   */
  window.viewOrderDetails = function (orderId) {
    window.location.href = `order-detail.html?order_id=${orderId}`;
  }
})();