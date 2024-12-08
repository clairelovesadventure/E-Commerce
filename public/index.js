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

  window.handleAddToCartClick = function() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(button => {
      button.addEventListener('click', async (e) => {
        e.preventDefault();
        
        // 检查用户是否已登录
        const isLoggedIn = await checkLoginStatus();
        if (!isLoggedIn) {
          alert('Please login first to add items to cart');
          return;
        }

        const productId = button.getAttribute('data-product-id');
        try {
          const response = await fetch('/e_commerce/cart', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({ productId: productId })
          });

          if (!response.ok) {
            throw new Error('Failed to add item to cart');
          }

          const result = await response.json();
          if (result.success) {
            alert('Item added to cart successfully!');
            updateCartCount();
          }
        } catch (error) {
          console.error('Error adding item to cart:', error);
          alert('Failed to add item to cart. Please try again.');
        }
      });
    });
  };

  // 检查用户登录状态
  async function checkLoginStatus() {
    try {
      const response = await fetch('/e_commerce/check-login');
      const data = await response.json();
      return data.isLoggedIn;
    } catch (error) {
      console.error('Error checking login status:', error);
      return false;
    }
  }
})();