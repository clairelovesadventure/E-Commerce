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

(function () {
  window.addEventListener("load", init);

  /**
   * Initializes the order detail page by loading the order details based on the order ID in the URL.
   */
  function init() {
    loadOrderDetails();
  }

  /**
   * Loads the order details from sessionStorage using the order ID from the URL,
   * displays billing information and ordered items, and calculates the subtotal,
   * shipping fee, and total price.
   */
  function loadOrderDetails() {
    const orderId = window.getIdFromUrl("order_id");
    const allOrders = JSON.parse(sessionStorage.getItem("orders")) || {};
    const order = allOrders[orderId];

    if (!order) {
      alert("No order details found.");
      window.location.href = "orders.html";
      return;
    }

    document.getElementById("order-id").textContent = order.orderId;
    document.getElementById("order-date").textContent = new Date(order.date).toLocaleDateString();

    document.getElementById("billing-name").textContent = order["full-name"] || "N/A";
    document.getElementById("billing-email").textContent = order.email || "N/A";
    document.getElementById("billing-phone").textContent = order.phone || "N/A";
    document.getElementById("billing-address").textContent = order.address || "N/A";
    document.getElementById("billing-city").textContent = order.city || "N/A";
    document.getElementById("billing-postal-code").textContent = order["postal-code"] || "N/A";
    document.getElementById("billing-country").textContent = order.country || "N/A";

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

  /**
   * Redirects the user to the orders page when the "Back to Orders" button is clicked.
   */
  window.goBackToOrders = function () {
    window.location.href = "orders.html";
  }
})();