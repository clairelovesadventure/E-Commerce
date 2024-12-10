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

  /**
   * Initializes the cart page by loading cart items and setting up the header and footer.
   */
  function init() {
    if (!window.isLoggedIn()) {
      window.location.href = "auth.html";
      return;
    }
    loadCartItems();
    window.loadHeader();
    window.loadFooter();
  }

  /**
   * Loads the cart items from local storage and updates the cart display.
   */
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

    renderCartItems(cart, cartItemsContainer);
    updateCartDisplay(cart, emptyCartMessage, cartContent, totalPriceElement);
  }

  /**
   * Renders the cart items in the given container.
   * @param {Object} cart - The cart object containing product items.
   * @param {HTMLElement} container - The container element to render the cart items in.
   */
  function renderCartItems(cart, container) {
    container.innerHTML = "";
    Object.entries(cart).forEach(([productId, item]) => {
      const row = createCartItemRow(productId, item);
      container.appendChild(row);
    });
  }

  /**
   * Creates a table row for a cart item.
   * @param {string} productId - The ID of the product.
   * @param {Object} item - The cart item details.
   * @returns {HTMLElement} The table row element for the cart item.
   */
  function createCartItemRow(productId, item) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.name}</td>
      <td>
        ¥${item.price.toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })}
      </td>
      <td>
        <div class="quantity">
          <button class="quantity-btn minus" onclick="updateQuantity('${productId}', ${item.quantity - 1})">−</button>
          <span class="quantity-num">${item.quantity}</span>
          <button class="quantity-btn plus" onclick="updateQuantity('${productId}', ${item.quantity + 1})">+</button>
        </div>
      </td>
      <td>
        ¥${(item.price * item.quantity).toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })}
      </td>
      <td>
        <button class="remove-btn" onclick="removeFromCart('${productId}')">
          <i class="fas fa-trash"></i> Remove
        </button>
      </td>
    `;
    return row;
  }

  /**
   * Updates the cart display based on the given cart object.
   * @param {Object} cart - The cart object containing product items.
   * @param {HTMLElement} emptyMessage - The element to display when the cart is empty.
   * @param {HTMLElement} content - The element to display when the cart is not empty.
   * @param {HTMLElement} totalElement - The element to display the total price in.
   */
  function updateCartDisplay(cart, emptyMessage, content, totalElement) {
    if (Object.keys(cart).length === 0) {
      emptyMessage.style.display = "block";
      content.style.display = "none";
      return;
    }
    emptyMessage.style.display = "none";
    content.style.display = "block";
    let total = Object.values(cart).reduce((sum, item) => sum + item.price * item.quantity, 0);
    totalElement.textContent = `¥${total.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  }

  /**
   * Updates the quantity of a product in the cart.
   * @param {string} productId - The ID of the product to update.
   * @param {number} newQuantity - The new quantity for the product.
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
  };

  /**
   * Removes a product from the cart.
   * @param {string} productId - The ID of the product to remove.
   */
  window.removeFromCart = function(productId) {
    const cart = JSON.parse(localStorage.getItem("cart")) || {};
    if (cart[productId]) {
      delete cart[productId];
      localStorage.setItem("cart", JSON.stringify(cart));
      loadCartItems();
      window.updateCartCount();
    }
  };

  /**
   * Places an order for the products in the cart.
   */
  window.placeOrder = function() {
    const cart = JSON.parse(localStorage.getItem("cart")) || {};
    const feedbackElement = document.getElementById("feedback");
    if (!feedbackElement) {
      console.error("Feedback element not found. Please ensure there is an element with id 'feedback' in the HTML.");
      return;
    }
    if (Object.keys(cart).length === 0) {
      feedbackElement.textContent = "Your cart is empty.";
      feedbackElement.style.display = "block";
      return;
    }

    feedbackElement.textContent = "Order placed successfully!";
    feedbackElement.style.display = "block";
    localStorage.removeItem("cart");
    loadCartItems();
    window.updateCartCount();
    window.location.href = "checkout.html";
  };

  // 将这些函数暴露到全局作用域
  window.loadCartItems = loadCartItems;
})();