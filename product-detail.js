/**
 * Name: Fengrui Cheng
 * Date: Nov 3, 2024
 * Section: CSE 154 AA
 * This JavaScript file manages the functionality for a product detail page on an e-commerce
 * platform. On page load, it retrieves the product ID from the URL and displays the corresponding
 * product details using a global function `displayProductDetails`. The
 * `initializeThumbnailClickEvents` function adds click event listeners to thumbnail images,
 * allowing users to change the main product image by clicking on a thumbnail. This script enhances
 * the interactive experience of viewing product images.
 */

"use strict";

(function () {
  window.addEventListener("load", init);

  function init() {
    const productId = window.getIdFromUrl("product_id");
    window.displayProductDetails(productId);
    initializeThumbnailClickEvents();
  }

  function initializeThumbnailClickEvents() {
    const thumbnails = document.querySelectorAll(".thumbnail");
    thumbnails.forEach(thumbnail => {
      thumbnail.addEventListener("click", function () {
        document.getElementById("main-image").src = thumbnail.src;
      });
    });
  }
})();