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

(function () {
  window.addEventListener("load", init);

  function init() {
    loadCartItems();
    const cartItemsContainer = document.getElementById("cart-items");
    cartItemsContainer.addEventListener("click", function (event) {
      if (event.target.tagName === "BUTTON" && event.target.textContent === "Remove") {
        removeItem(event.target);
      }
    });
    cartItemsContainer.addEventListener("change", function (event) {
      if (event.target.tagName === "INPUT" && event.target.type === "number") {
        updateSubtotal(event.target);
      }
    });
    const checkoutButton = document.querySelector(".cart-summary button");
    checkoutButton.addEventListener("click", proceedToCheckout);
    window.updateCartCount();
    updateTotalPrice();
  }

  function loadCartItems() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartItemsContainer = document.getElementById("cart-items");
    if (!cartItemsContainer) {
      console.error("Cart items container not found");
      return;
    }
    cartItemsContainer.innerHTML = "";
    cart.forEach(item => {
      const row = document.createElement("tr");
      row.setAttribute("data-product-id", item.productId);

      row.innerHTML = `
                <td>
                    <img src="img/img1.png" alt="${item.productName}">
                    <span>${item.productName}</span>
                </td>
                <td class="price">¥${parseFloat(item.productPrice).toFixed(2)}</td>
                <td>
                    <input type="number" value="${item.quantity}" min="1">
                </td>
                <td class="subtotal">¥${(item.quantity * item.productPrice).toFixed(2)}</td>
                <td>
                    <button>Remove</button>
                </td>
            `;
      cartItemsContainer.appendChild(row);
    });
  }

  function updateSubtotal(element) {
    const quantity = element.value;
    const row = element.closest("tr");
    const priceText = row.querySelector(".price").innerText;
    const price = parseFloat(priceText.replace("¥", ""));
    const subtotalCell = row.querySelector(".subtotal");
    const subtotal = price * quantity;
    subtotalCell.innerText = "¥" + subtotal.toFixed(2);
    updateTotalPrice();

    // 更新 localStorage 中的购物车
    const productId = row.getAttribute("data-product-id");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const productIndex = cart.findIndex(item => item.productId === productId);
    if (productIndex > -1) {
      cart[productIndex].quantity = parseInt(quantity);
      localStorage.setItem("cart", JSON.stringify(cart));
    }
    window.updateCartCount();
  }

  function removeItem(button) {
    const row = button.closest("tr");
    const productId = row.getAttribute("data-product-id");

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(item => item.productId !== productId);
    localStorage.setItem("cart", JSON.stringify(cart));

    row.remove();
    window.updateCartCount();
    updateTotalPrice();
  }

  function updateTotalPrice() {
    let total = 0;
    const subtotals = document.querySelectorAll(".subtotal");
    subtotals.forEach(subtotalCell => {
      const subtotalText = subtotalCell.innerText;
      const subtotal = parseFloat(subtotalText.replace("¥", ""));
      total += subtotal;
    });
    const totalPriceElement = document.getElementById("total-price");
    if (totalPriceElement) {
      totalPriceElement.innerText = "¥" + total.toFixed(2);
    }
  }

  function proceedToCheckout() {
    window.location.href = "checkout.html";
  }
})();