/**
 * Name: Fengrui Cheng
 * Date: Nov 3, 2024
 * Section: CSE 154 AA
 * This JavaScript file is responsible for displaying detailed order information on an order
 * detail page for an e-commerce platform. It retrieves a specific order's details from
 * sessionStorage based on the order ID found in the URL, and populates the page with information
 * including billing details, ordered items, and calculated subtotal, shipping fee, and total
 * price. If the order is not found, the user is redirected to the orders page. A function
 * `goBackToOrders` enables navigation back to the main orders page.
 */

"use strict";

(function() {
  window.addEventListener("load", init);

  /**
   * Initializes the order detail page by loading the order details based on the order ID in URL.
   */
  function init() {
    const order = getOrderDetails();
    if (order) {
      renderBillingDetails(order);
      renderOrderItems(order);
    }
  }

  /**
   * Redirects the user to the orders page when the "Back to Orders" button is clicked.
   */
  window.goBackToOrders = function () {
    window.location.href = "orders.html";
  }

  /**
   * Retrieves the order details from session storage based on the order ID in the URL.
   * Redirects to the orders page if the order is not found.
   * @returns {Object|null} The order details object if found, otherwise null.
   */
  function getOrderDetails() {
    const orderId = window.getIdFromUrl("order_id");
    const allOrders = JSON.parse(sessionStorage.getItem("orders")) || {};
    const order = allOrders[orderId];
  
    if (!order) {
      window.location.href = "orders.html";
      return null;
    }
  
    return order;
  }

  /**
   * Renders the billing and order information in the specified DOM elements.
   * If a field is missing in the order data, it displays "N/A" as a fallback.
   * @param {Object} order - The order details object containing billing information.
   */
  function renderBillingDetails(order) {
    document.getElementById("order-id").textContent = order.orderId;
    document.getElementById("order-date").textContent = new Date(order.date).toLocaleDateString();
    document.getElementById("billing-name").textContent = order["full-name"] || "N/A";
    document.getElementById("billing-email").textContent = order.email || "N/A";
    document.getElementById("billing-phone").textContent = order.phone || "N/A";
    document.getElementById("billing-address").textContent = order.address || "N/A";
    document.getElementById("billing-city").textContent = order.city || "N/A";
    document.getElementById("billing-postal-code").textContent = order["postal-code"] || "N/A";
    document.getElementById("billing-country").textContent = order.country || "N/A";
  }

  /**
   * Renders the list of ordered items, calculates the subtotal, shipping fee, and total price,
   * and displays these values in the specified DOM elements.
   * @param {Object} order - The order details object containing the items array.
   */
  function renderOrderItems(order) {
    const orderItemsContainer = document.getElementById("order-items-body");
    orderItemsContainer.innerHTML = "";
    let subtotal = 0;
  
    order.items.forEach(item => {
      const productPrice = parseFloat(item.productPrice);
      const quantity = parseInt(item.quantity);
      subtotal += productPrice * quantity;
  
      const row = document.createElement("tr");
      row.innerHTML = `
                  <td>${item.productName}</td>
                  <td>¥${productPrice.toFixed(2)}</td>
                  <td>${quantity}</td>
                  <td>¥${(productPrice * quantity).toFixed(2)}</td>
              `;
      orderItemsContainer.appendChild(row);
    });
  
    const shippingFee = subtotal > 200 ? 0 : 20;
    const totalPrice = subtotal + shippingFee;
  
    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("shipping-fee").textContent = shippingFee.toFixed(2);
    document.getElementById("total-price").textContent = totalPrice.toFixed(2);
  }
})();