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

(function() {
  document.addEventListener("load", init);

  /**
   * Initializes the homepage by setting up event listeners for the "Shop Now" button
   * and calling global functions to display products and handle product interactions.
   */
  function init() {
    const shopNowButton = document.getElementById("shopNowButton");
    if (shopNowButton) {
      shopNowButton.addEventListener("click", shopNow);
    }
    window.displayProducts(window.products, 0, window.products.length);
    window.handleAddToCartClick();
    window.handleProductItemClick();
  }

  /**
   * Redirects the user to the products page when the "Shop Now" button is clicked.
   */
  function shopNow() {
    window.location.href = 'products.html';
  }
})();