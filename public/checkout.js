/**
 * Name: Shuxin Tan
 * Name: Fengrui Cheng
 * Date: Nov 3, 2024
 * Section: CSE 154 AA
 * This JavaScript file handles the checkout process for an e-commerce platform.
 */

"use strict";

(function() {
  window.addEventListener("load", init);

  function init() {
    checkLoginStatus();
    calculateOrderSummary();
    document.getElementById("checkout-form").addEventListener("submit", submitOrder);
  }

  function checkLoginStatus() {
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      window.location.href = "auth.html";
      return;
    }

    // 预填充用户邮箱
    document.getElementById("email").value = loggedInUser.username;
  }

  function calculateOrderSummary() {
    const cart = JSON.parse(sessionStorage.getItem("cart")) || {};
    let subtotal = 0;

    const cartItemsContainer = document.getElementById("order-items");
    cartItemsContainer.innerHTML = "";

    Object.entries(cart).forEach(([productId, item]) => {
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

    const shippingFee = subtotal > 0 ? 10 : 0;
    const totalPrice = subtotal + shippingFee;

    document.getElementById('subtotal').innerText = '¥' + subtotal.toFixed(2);
    document.getElementById('shipping-fee').innerText = '¥' + shippingFee.toFixed(2);
    document.getElementById('total-price').innerText = '¥' + totalPrice.toFixed(2);
  }
  
  async function submitOrder(event) {
    event.preventDefault();
  
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      window.location.href = "auth.html";
      return;
    }
  
    const cart = JSON.parse(sessionStorage.getItem("cart")) || {};
    if (Object.keys(cart).length === 0) {
      alert("Your cart is empty!");
      return;
    }
  
    const form = document.getElementById("checkout-form");
    const formData = new FormData(form);
    const billingInfo = {};
    formData.forEach((value, key) => {
      billingInfo[key] = value;
    });
  
    const orderId = "ORD" + Date.now();
    const orderItems = Object.entries(cart).map(([productId, item]) => ({
      productId,
      price: parseFloat(item.productPrice), // 转换为数字
      quantity: parseInt(item.quantity, 10) // 转换为整数
    }));
  
    const totalPrice = orderItems.reduce((total, item) => total + item.price * item.quantity, 0);
  
    const orderData = {
      orderId,
      userId: loggedInUser.userId,
      date: new Date().toISOString(),
      totalPrice,
      items: orderItems,
      billingInfo
    };
  
    try {
      const response = await fetch("/e_commerce/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(orderData)
      });
  
      if (!response.ok) {
        throw new Error(`Failed to place order: ${response.statusText}`);
      }
  
      sessionStorage.removeItem("cart");
      window.updateCartCount();
      alert("Order placed successfully!");
      window.location.href = "orders.html";
    } catch (error) {
      console.error("Error submitting order:", error);
      alert("Failed to place order. Please try again later.");
    }
  }

})();