/**
 * Name: Fengrui Cheng
 * Date: Nov 3, 2024
 * Section: CSE 154 AA
 * This script manages a shopping cart system on an e-commerce platform. It loads cart items from
 * localStorage, dynamically populates them into an HTML table, and provides functionalities for
 * removing items and updating quantities. The script recalculates subtotals and the total price
 * whenever an item quantity is adjusted or an item is removed. It also handles checkout
 * redirection and updates cart data back into localStorage for persistence.
 */

"use strict";

(function() {
  window.addEventListener("load", init);

  function init() {
    loadCartItems();
    const cartItemsContainer = document.getElementById("cart-items");
    cartItemsContainer.addEventListener("click", function(event) {
      if (event.target.classList.contains("remove-item")) {
        removeItem(event.target);
      }
    });
    cartItemsContainer.addEventListener("change", function(event) {
      if (event.target.classList.contains("quantity-input")) {
        updateSubtotal(event.target);
      }
    });
    const checkoutButton = document.querySelector(".cart-summary button");
    if (checkoutButton) {
      checkoutButton.addEventListener("click", proceedToCheckout);
    }
    window.updateCartCount();
    updateTotalPrice();
  }

  function loadCartItems() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartItemsContainer = document.getElementById("cart-items");
    const emptyCartMessage = document.querySelector(".empty-cart-message");
    
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
      const emptyRow = document.createElement("tr");
      emptyRow.innerHTML = `
        <td colspan="5" class="empty-cart">
          <div class="empty-cart-content">
            <p>Your cart is empty</p>
            <a href="index.html" class="btn btn-primary">Continue Shopping</a>
          </div>
        </td>
      `;
      cartItemsContainer.appendChild(emptyRow);
      if (emptyCartMessage) emptyCartMessage.style.display = "block";
      return;
    }

    if (emptyCartMessage) emptyCartMessage.style.display = "none";

    cart.forEach(item => {
      const row = document.createElement("tr");
      row.setAttribute("data-product-id", item.productId);
      
      const subtotal = (item.quantity * item.productPrice).toFixed(2);
      
      row.innerHTML = `
        <td class="product-info">
          <div class="product-details">
            <img src="${item.image || 'placeholder.jpg'}" alt="${item.productName}" class="cart-product-image">
            <div class="product-text">
              <span class="product-name">${item.productName}</span>
              ${item.brand ? `<span class="product-brand">${item.brand}</span>` : ''}
            </div>
          </div>
        </td>
        <td class="price">¥${parseFloat(item.productPrice).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
        <td class="quantity">
          <input type="number" class="quantity-input" value="${item.quantity}" min="1" max="99">
        </td>
        <td class="subtotal">¥${parseFloat(subtotal).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
        <td class="actions">
          <button class="btn btn-danger remove-item">Remove</button>
        </td>
      `;
      
      cartItemsContainer.appendChild(row);
    });
  }

  function updateSubtotal(input) {
    const row = input.closest("tr");
    const quantity = Math.max(1, Math.min(99, parseInt(input.value) || 1));
    input.value = quantity; // Ensure the input shows a valid number
    
    const priceText = row.querySelector(".price").textContent;
    const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));
    const subtotalCell = row.querySelector(".subtotal");
    const subtotal = price * quantity;
    
    subtotalCell.textContent = `¥${subtotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    
    // Update localStorage
    const productId = row.getAttribute("data-product-id");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const productIndex = cart.findIndex(item => item.productId === productId);
    
    if (productIndex > -1) {
      cart[productIndex].quantity = quantity;
      localStorage.setItem("cart", JSON.stringify(cart));
      window.updateCartCount();
      updateTotalPrice();
    }
  }

  function removeItem(button) {
    const row = button.closest("tr");
    const productId = row.getAttribute("data-product-id");
    
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(item => item.productId !== productId);
    localStorage.setItem("cart", JSON.stringify(cart));
    
    // Animate removal
    row.style.animation = "fadeOut 0.3s ease-out";
    setTimeout(() => {
      row.remove();
      if (cart.length === 0) {
        loadCartItems(); // Reload to show empty cart message
      }
      window.updateCartCount();
      updateTotalPrice();
    }, 300);
  }

  function updateTotalPrice() {
    const totalPriceElement = document.getElementById("total-price");
    if (!totalPriceElement) return;
    
    const subtotals = Array.from(document.querySelectorAll(".subtotal"))
      .map(el => parseFloat(el.textContent.replace(/[^0-9.]/g, '')) || 0);
    
    const total = subtotals.reduce((sum, price) => sum + price, 0);
    totalPriceElement.textContent = `¥${total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
  }

  function proceedToCheckout() {
    // Add checkout logic here
    alert("Proceeding to checkout...");
  }
})();