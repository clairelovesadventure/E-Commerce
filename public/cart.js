/**
 * Name: Shuxin Tan
 * Name: Fengrui Cheng
 * Date: Nov 3, 2024
 * Section: CSE 154 AA
 * This script manages a shopping cart system on an e-commerce platform.
 */

"use strict";

(function() {
  window.addEventListener("load", init);

  function init() {
    if (!window.isLoggedIn()) {
      window.location.href = "auth.html";
      return;
    }
    loadCartItems();
    loadHeader();
    loadFooter();
  }

  function loadCartItems() {
    const cart = JSON.parse(localStorage.getItem("cart")) || {};
    const cartItemsContainer = document.getElementById("cart-items");
    const emptyCartMessage = document.getElementById("empty-cart-message");
    const cartContent = document.getElementById("cart-content");
    const totalPriceElement = document.getElementById("total-price");
    
    // 清理无效的购物车项目
    let hasInvalidItems = false;
    Object.entries(cart).forEach(([productId, item]) => {
      if (!item || !item.price || !item.quantity) {
        delete cart[productId];
        hasInvalidItems = true;
      }
    });
    if (hasInvalidItems) {
      localStorage.setItem("cart", JSON.stringify(cart));
    }

    if (Object.keys(cart).length === 0) {
      emptyCartMessage.style.display = "block";
      cartContent.style.display = "none";
      return;
    }

    emptyCartMessage.style.display = "none";
    cartContent.style.display = "block";
    cartItemsContainer.innerHTML = "";

    let total = 0;
    
    Object.entries(cart).forEach(([productId, item]) => {
      const subtotal = item.price * item.quantity;
      total += subtotal;
      
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${item.name}</td>
        <td>¥${item.price.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
        <td>
          <div class="quantity">
            <button class="quantity-btn minus" onclick="updateQuantity('${productId}', ${item.quantity - 1})">−</button>
            <span class="quantity-num">${item.quantity}</span>
            <button class="quantity-btn plus" onclick="updateQuantity('${productId}', ${item.quantity + 1})">+</button>
          </div>
        </td>
        <td>¥${subtotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
        <td>
          <button class="remove-btn" onclick="removeFromCart('${productId}')">
            <i class="fas fa-trash"></i> Remove
          </button>
        </td>
      `;
      
      cartItemsContainer.appendChild(row);
    });

    totalPriceElement.textContent = `¥${total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
  }

  /**
   * 更新购物车中商品的数量
   * @param {string} productId - 商品ID
   * @param {number} newQuantity - 新的数量
   */
  window.updateQuantity = function(productId, newQuantity) {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || {};
    if (cart[productId]) {
      cart[productId].quantity = newQuantity;
      localStorage.setItem("cart", JSON.stringify(cart));
      loadCartItems();
      window.updateCartCount();
    }
  }

  /**
   * 从购物车中移除商品
   * @param {string} productId - 商品ID
   */
  window.removeFromCart = function(productId) {
    const cart = JSON.parse(localStorage.getItem("cart")) || {};
    delete cart[productId];
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCartItems();
    window.updateCartCount();
  }

  // 将这些函数暴露到全局作用域
  window.loadCartItems = loadCartItems;
  
  // 更新原有的placeOrder函数
  window.placeOrder = function() {
    if (!window.isLoggedIn()) {
      alert("Please log in to place an order!");
      window.location.href = "auth.html";
      return;
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || {};
    if (Object.keys(cart).length === 0) {
      alert("Your cart is empty!");
      return;
    }

    // 跳转到结账页面
    window.location.href = "checkout.html";
  };
})();