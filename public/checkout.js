/**
 * Name: Fengrui Cheng
 * Date: Nov 3, 2024
 * Section: CSE 154 AA
 * This JavaScript file handles the checkout process for an e-commerce platform. It calculates
 * the order summary by retrieving cart items from localStorage, then computes the subtotal,
 * shipping fee, and total price, which are displayed dynamically on the page. The `submitOrder`
 * function manages order submission by first checking if the user is logged in (redirecting to
 * login if not), then gathering form data and cart items into an order object. The order is saved
 * in sessionStorage, and the user is redirected to an order confirmation page after form
 * submission.
 */

"use strict";

(function() {
  window.addEventListener("load", init);

  /**
   * Initializes the checkout page by calculating the order summary
   * and setting up the order submission event listener.
   */
  function init() {
    calculateOrderSummary();
    document.getElementById("checkout-form").addEventListener("submit", submitOrder);
  }

  /**
   * Calculates and displays the order summary by iterating through cart items,
   * calculating subtotals, and adding shipping fees. Updates the subtotal,
   * shipping fee, and total price on the page.
   */
  function calculateOrderSummary() {
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
    let subtotal = 0;

    const cartItemsContainer = document.getElementById("order-items");
    cartItemsContainer.innerHTML = "";

    cartItems.forEach(item => {
      const productPrice = parseFloat(item.productPrice);
      const quantity = parseInt(item.quantity);

      if (!isNaN(productPrice) && quantity > 0) {
        subtotal += productPrice * quantity;

        const row = document.createElement("tr");
        row.innerHTML = `
                    <td>${item.productName}</td>
                    <td>¥${productPrice.toFixed(2)}</td>
                    <td>${quantity}</td>
                    <td>¥${(productPrice * quantity).toFixed(2)}</td>
                `;
        cartItemsContainer.appendChild(row);
      }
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
   * Submits the order by gathering form and cart data into an order object.
   * Redirects to login if the user is not logged in, otherwise stores the order
   * in sessionStorage and navigates to the order confirmation page.
   * @param {Event} event - The form submission event.
   */
  function submitOrder(event) {
    event.preventDefault();

    const loggedInUser = sessionStorage.getItem("loggedInUser");
    if (!loggedInUser) {
      window.location.href = "auth.html";
      return;
    }

    const formData = new FormData(document.getElementById("checkout-form"));
    const orderData = {
      orderId: "order_" + Date.now(),
      date: new Date().toISOString(),
      user: loggedInUser,
      items: JSON.parse(localStorage.getItem("cart")) || [],
    };

    formData.forEach((value, key) => {
      orderData[key] = value;
    });

    let orders = JSON.parse(sessionStorage.getItem("orders")) || {};
    orders[orderData.orderId] = orderData;
    sessionStorage.setItem("orders", JSON.stringify(orders));
    window.updateCartCount();
    document.getElementById("checkout-form").reset();

    window.location.href = "order-confirmation.html";
  }
})();