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
    // 确保 window.isLoggedIn 函数已经加载
    if (typeof window.isLoggedIn !== 'function') {
      console.error('Required functions not loaded. Please check if public.js is loaded correctly.');
      return;
    }

    if (!window.isLoggedIn()) {
      window.location.href = "auth.html";
      return;
    }

    // 确保 window.loadHeader 和 window.loadFooter 函数已经加载
    if (typeof window.loadHeader === 'function' && typeof window.loadFooter === 'function') {
      window.loadHeader();
      window.loadFooter();
    } else {
      console.error('Header/Footer functions not loaded. Please check if public.js is loaded correctly.');
    }

    calculateOrderSummary();
    document.getElementById("checkout-form").addEventListener("submit", submitOrder);
  }

  function calculateOrderSummary() {
    const cart = JSON.parse(localStorage.getItem("cart")) || {};
    console.log("Cart data:", cart);
    let subtotal = 0;

    const cartItemsContainer = document.getElementById("order-items");
    cartItemsContainer.innerHTML = "";

    Object.entries(cart).forEach(([productId, item]) => {
      console.log("Processing item:", item);
      // 使用 parseFloat 并四舍五入到两位小数
      const productPrice = Math.round(parseFloat(item.price) * 100) / 100;
      console.log("Product price:", productPrice);
      const quantity = parseInt(item.quantity);
      console.log("Quantity:", quantity);

      if (!isNaN(productPrice) && quantity > 0) {
        // 使用整数计算避免浮点数精度问题
        const itemTotal = Math.round(productPrice * quantity * 100) / 100;
        console.log("Item total:", itemTotal);
        subtotal = Math.round((subtotal + itemTotal) * 100) / 100;
        console.log("Running subtotal:", subtotal);

        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${item.name}</td>
          <td>¥${productPrice.toFixed(2)}</td>
          <td>${quantity}</td>
          <td>¥${itemTotal.toFixed(2)}</td>
        `;
        cartItemsContainer.appendChild(row);
      }
    });

    const shippingFee = subtotal > 0 ? 10 : 0;
    const totalPrice = Math.round((subtotal + shippingFee) * 100) / 100;
    console.log("Final totals:", { subtotal, shippingFee, totalPrice });

    document.getElementById('subtotal').textContent = '¥' + subtotal.toFixed(2);
    document.getElementById('shipping-fee').textContent = '¥' + shippingFee.toFixed(2);
    document.getElementById('total-price').textContent = '¥' + totalPrice.toFixed(2);
  }
  
  async function submitOrder(event) {
    event.preventDefault();
  
    if (!window.isLoggedIn()) {
      window.location.href = "auth.html";
      return;
    }
  
    const cart = JSON.parse(localStorage.getItem("cart")) || {};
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
      name: item.name,
      price: parseFloat(item.price),
      quantity: parseInt(item.quantity, 10)
    }));
  
    const subtotal = orderItems.reduce((total, item) => total + item.price * item.quantity, 0);
    const shippingFee = subtotal > 0 ? 10 : 0;
    const totalPrice = subtotal + shippingFee;
  
    // 从用户信息中获取 user_id（假设 user_id 存储在 localStorage 或通过 window.user 获取）
    const userId = JSON.parse(sessionStorage.getItem("loggedInUser")).userId || window.user?.id;
    if (!userId) {
      alert("User information is missing. Please log in again.");
      window.location.href = "auth.html";
      return;
    }
  
    const orderData = {
      userId, // 添加 user_id
      orderId,
      date: new Date().toISOString(),
      subtotal,
      shippingFee,
      totalPrice,
      items: orderItems,
      billingInfo
    };
  
    try {
      // 向服务器发送订单数据
      const response = await fetch('/e_commerce/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderData)
      });
  
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
  
      const result = await response.json();
      console.log("Order placed:", result);
      // 清空购物车
      localStorage.removeItem("cart");
  
      // 显示成功消息并跳转
      alert("Order placed successfully! Order ID: " + orderId);
      window.location.href = "index.html";
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Failed to place order. Please try again.");
    }
  }


})();