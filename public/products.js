/**
 * Name: Fengrui Cheng
 * Date: Nov 3, 2024
 * Section: CSE 154 AA
 * This JavaScript file manages the product listing page for an e-commerce platform. On page load,
 * it initializes by displaying available products using a global `displayProducts` function. It
 * also sets up event listeners for adding items to the cart and handling product item clicks,
 * enhancing user interaction on the product listing page. These functions are assumed to be
 * globally accessible.
 */

"use strict";

(function () {
  window.addEventListener("load", init);

  /**
   * Initializes the product listing page by displaying products
   * and setting up event listeners for cart and product item interactions.
   */
  function init() {
    window.displayProducts(window.products, 0, window.products.length);
    window.handleAddToCartClick();
    window.handleProductItemClick();
  }
})();