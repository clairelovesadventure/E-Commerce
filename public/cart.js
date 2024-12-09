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
    loadCartItems();
    const cartItemsContainer = document.getElementById("cart-items");
    cartItemsContainer.addEventListener("click", function(event) {
      if (event.target.classList.contains("remove-item")) {
        removeItem(event.target.dataset.productId);
      }
    });
  }

  function loadCartItems() {
    const cart = JSON.parse(sessionStorage.getItem("cart")) || {};
    const cartItemsContainer = document.getElementById("cart-items");
    const emptyCartMessage = document.getElementById("empty-cart-message");
    const cartContent = document.getElementById("cart-content");
    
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
      const subtotal = item.productPrice * item.quantity;
      total += subtotal;
      
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${item.productName}</td>
        <td>¥${parseFloat(item.productPrice).toFixed(2)}</td>
        <td>
          <input type="number" 
                 min="1" 
                 value="${item.quantity}" 
                 onchange="updateQuantity('${productId}', this.value)"
                 class="quantity-input">
        </td>
        <td>¥${subtotal.toFixed(2)}</td>
        <td>
          <button class="remove-item" data-product-id="${productId}">Remove</button>
        </td>
      `;
      
      cartItemsContainer.appendChild(row);
    });

    document.getElementById("total-price").textContent = `¥${total.toFixed(2)}`;
  }

  window.updateQuantity = function(productId, newQuantity) {
    const cart = JSON.parse(sessionStorage.getItem("cart")) || {};
    if (cart[productId]) {
      cart[productId].quantity = parseInt(newQuantity);
      // console.log(cart);
      sessionStorage.setItem("cart", JSON.stringify(cart));
      loadCartItems();
      window.updateCartCount();
    }
  }

  function removeItem(productId) {
    const cart = JSON.parse(sessionStorage.getItem("cart")) || {};
    delete cart[productId];
    // console.log(cart);
    sessionStorage.setItem("cart", JSON.stringify(cart));
    loadCartItems();
    window.updateCartCount();
  }
})();