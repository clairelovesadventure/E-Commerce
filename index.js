/**
 * Name: Fengrui Cheng
 * Date: Nov 3, 2024
 * Section: CSE 154 AA
 * This JavaScript file manages the functionality for the home page of an e-commerce platform.
 * The script initializes event listeners on page load, setting up a "Shop Now" button to navigate
 * users to the products page. It also calls functions to display products, handle adding items to
 * the cart, and manage product item clicks. These functions are assumed to be available globally,
 * enabling dynamic interactions on the homepage.
 */
"use strict";

(function () {
  window.addEventListener("load", init);

  function init() {
    const shopNowButton = document.getElementById("shopNowButton");
    shopNowButton.addEventListener("click", shopNow);
    window.displayProducts(window.products, 0, window.products.length);
    window.handleAddToCartClick();
    window.handleProductItemClick();
  }

  function shopNow() {
    window.location.href = 'products.html';
  }
})();