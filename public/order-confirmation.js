/**
 * Name: Fengrui Cheng
 * Date: Nov 3, 2024
 * Section: CSE 154 AA
 * This JavaScript file manages the order confirmation page for an e-commerce platform. It
 * initializes the page by loading the order summary from the user's cart stored in localStorage.
 * After displaying the purchased items, it clears the cart, updates the cart count, and calculates
 * the subtotal, shipping fee, and total price. A function `goToHomePage` redirects the user back
 * to the homepage when the "Continue Shopping" button is clicked.
 */

"use strict";

(function() {
  window.addEventListener("load", init);

  /**
   * Initializes the order confirmation page by loading the order summary.
   */
  function init() {
    loadOrderSummary();
  }

  /**
   * Loads the order summary from localStorage, displays the purchased items,
   * clears the cart, and updates the subtotal, shipping fee, and total price.
   */
  function loadOrderSummary() {
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
    localStorage.removeItem("cart");
    window.updateCartCount();
    let subtotal = 0;
    const orderItemsContainer = document.getElementById("order-items");
    orderItemsContainer.innerHTML = "";

    cartItems.forEach(item => {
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
    const threshold = 200;
    const fee = 20;
    const shippingFee = subtotal > threshold ? 0 : fee;
    const totalPrice = subtotal + shippingFee;

    document.getElementById('subtotal').innerText = '¥' + subtotal.toFixed(2);
    document.getElementById('shipping-fee').innerText = '¥' + shippingFee.toFixed(2);
    document.getElementById('total-price').innerText = '¥' + totalPrice.toFixed(2);
  }

  /**
   * Redirects the user to the homepage when the "Continue Shopping" button is clicked.
   */
  window.goToHomePage = function() {
    window.location.href = "index.html";
  }
})();