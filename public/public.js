/**
 * Name: Shuxin Tan
 * Name: Fengrui Cheng
 * Date: Nov 3, 2024
 * Section: CSE 154 AA
 * This JavaScript file supports various functionalities across different pages on an e-commerce
 * platform. It initializes global product data, loads a header with login and cart details, and
 * dynamically populates product listings. Functions include handling product selection, adding
 * items to the cart, updating the cart count, displaying product details, and handling logout
 * functionality. Each function is designed to enhance user interaction, providing a seamless
 * shopping experience through session and local storage management, dynamic event handling,
 * and DOM manipulation.
 */

"use strict";

(function () {
  // window.products = [
  //   {
  //     id: "1",
  //     name: "Sony WH-1000XM4 Wireless Noise Cancelling Headphones",
  //     price: 349.99,
  //     description: "Industry-leading noise cancellation with Dual Noise Sensor microphones. Up to 30-hour battery life with quick charging (10 min charge for 5 hours of playback).",
  //     images: [
  //       "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800",
  //       "https://images.unsplash.com/photo-1578319439584-104c94d37305?w=800"
  //     ],
  //     category: "Electronics",
  //     brand: "Sony",
  //     inStock: true,
  //     rating: 4.8,
  //     reviews: 2547
  //   },
  //   {
  //     id: "2",
  //     name: "Patagonia Men's Better Sweater Fleece Jacket",
  //     price: 139.00,
  //     description: "Made with 100% recycled polyester fleece with a sweater-knit face and a warm, fleece interior.",
  //     images: [
  //       "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800",
  //       "https://images.unsplash.com/photo-1541519481457-763224276691?w=800"
  //     ],
  //     category: "Clothing",
  //     brand: "Patagonia",
  //     inStock: true,
  //     rating: 4.7,
  //     reviews: 1832
  //   },
  //   {
  //     id: "3",
  //     name: "Apple MacBook Pro 14-inch (2023)",
  //     price: 1999.00,
  //     description: "Apple M2 Pro chip, 16GB RAM, 512GB SSD, Liquid Retina XDR display, up to 18 hours battery life.",
  //     images: [
  //       "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800",
  //       "https://images.unsplash.com/photo-1524143986875-3b098d78b363?w=800"
  //     ],
  //     category: "Electronics",
  //     brand: "Apple",
  //     inStock: true,
  //     rating: 4.9,
  //     reviews: 892
  //   },
  //   {
  //     id: "4",
  //     name: "Nintendo Switch OLED Model",
  //     price: 349.99,
  //     description: "7-inch OLED screen, enhanced audio, wide adjustable stand, 64 GB internal storage.",
  //     images: [
  //       "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800",
  //       "https://images.unsplash.com/photo-1617096200347-cb04ae810b1d?w=800"
  //     ],
  //     category: "Gaming",
  //     brand: "Nintendo",
  //     inStock: true,
  //     rating: 4.8,
  //     reviews: 3421
  //   },
  //   {
  //     id: "5",
  //     name: "Samsung 49\" Odyssey G9 Gaming Monitor",
  //     price: 1399.99,
  //     description: "49-inch QLED gaming monitor with Dual QHD resolution, 240Hz refresh rate, 1ms response time.",
  //     images: [
  //       "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?w=800",
  //       "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800"
  //     ],
  //     category: "Electronics",
  //     brand: "Samsung",
  //     inStock: true,
  //     rating: 4.6,
  //     reviews: 567
  //   },
  //   {
  //     id: "6",
  //     name: "Philips Hue White and Color Ambiance Starter Kit",
  //     price: 199.99,
  //     description: "Smart LED bulbs that can be controlled via app or voice commands. Create the perfect atmosphere with 16 million colors.",
  //     images: [
  //       "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800",
  //       "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=800"
  //     ],
  //     category: "Smart Home",
  //     brand: "Philips",
  //     inStock: true,
  //     rating: 4.7,
  //     reviews: 2134
  //   },
  //   {
  //     id: "7",
  //     name: "DJI Mini 3 Pro Drone",
  //     price: 759.00,
  //     description: "Lightweight drone with 4K/60fps video, 48MP photos, and up to 34 minutes of flight time.",
  //     images: [
  //       "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800",
  //       "https://images.unsplash.com/photo-1524143986875-3b098d78b363?w=800"
  //     ],
  //     category: "Electronics",
  //     brand: "DJI",
  //     inStock: true,
  //     rating: 4.8,
  //     reviews: 743
  //   },
  //   {
  //     id: "8",
  //     name: "Dyson V15 Detect Absolute",
  //     price: 749.99,
  //     description: "Cordless vacuum with laser dust detection, HEPA filtration, and up to 60 minutes run time.",
  //     images: [
  //       "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800",
  //       "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=800"
  //     ],
  //     category: "Home Appliances",
  //     brand: "Dyson",
  //     inStock: true,
  //     rating: 4.7,
  //     reviews: 1256
  //   },
  //   {
  //     id: "9",
  //     name: "LEGO Star Wars Millennium Falcon",
  //     price: 159.99,
  //     description: "Detailed LEGO replica of the iconic Millennium Falcon, includes 7 minifigures.",
  //     images: [
  //       "https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?w=800",
  //       "https://images.unsplash.com/photo-1472457897821-70d3819a0e24?w=800"
  //     ],
  //     category: "Toys",
  //     brand: "LEGO",
  //     inStock: true,
  //     rating: 4.9,
  //     reviews: 4521
  //   },
  //   {
  //     id: "10",
  //     name: "Bose QuietComfort Earbuds II",
  //     price: 299.00,
  //     description: "True wireless earbuds with personalized noise cancellation and high-fidelity audio.",
  //     images: [
  //       "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800",
  //       "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800"
  //     ],
  //     category: "Electronics",
  //     brand: "Bose",
  //     inStock: true,
  //     rating: 4.6,
  //     reviews: 892
  //   }
  // ];
  window.products = [];

  // 支持模块导出
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = products;
  }

  window.addEventListener("load", init);

  /**
   * Initializes the page by loading the header and footer.
   */
  function init() {
    loadHeader();
    loadFooter();
    updateCartCount();
    
    // Initialize cart functionality if we're on the products page
    if (document.querySelector('.product-grid')) {
      fetchProducts()
      .then(products => {
        window.products = products;
        displayProducts(products, 0, products.length);
      })
      .catch(error => console.error("Failed to fetch products:", error));
    }
  }

/**
 * Fetches products data from the backend API and maps it to the expected format.
 * @returns {Promise<Array>} - A promise that resolves with an array of product objects.
 */
async function fetchProducts() {
  try {
    const response = await fetch('/e_commerce/products');
    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.statusText}`);
    }
    const products = await response.json();
    return products.map(product => ({
      id: product.product_id,
      name: product.product_name,
      price: product.price,
      images: [product.image],
      inStock: product.stock > 0,
      description: product.description || '',
      rating: product.rating || 0,
      reviews: product.reviews || 0,
      brand: product.brand || 'Unknown',       // 确保 brand 有默认值
      category: product.category || 'Misc'
    }));
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

  /**
   * Loads the header with navigation links, cart count, and user login status.
   */
  function loadHeader() {
    const headerPlaceholder = document.getElementById("header-placeholder");

    if (headerPlaceholder) {
      const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
      const username = loggedInUser ? loggedInUser.username : null;
      const headerHTML = `
        <header class="site-header">
          <div class="header-container">
            <div class="logo-section">
              <a href="index.html" class="logo">
                <span class="logo-text">TechMart</span>
              </a>
            </div>
            
            <div class="nav-section">
              <nav class="main-nav">
                <ul class="nav-list">
                  <li><a href="index.html" class="nav-link">Home</a></li>
                  <li><a href="products.html" class="nav-link">Products</a></li>
                  <li><a href="${username ? 'orders.html' : 'auth.html'}" class="nav-link">Orders</a></li>
                </ul>
              </nav>

              <div class="user-section">
                <div class="cart-menu">
                  <a href="cart.html" class="nav-link cart-link">
                    <span class="cart-icon">🛒</span>
                    <span class="cart-count" id="cartCount">0</span>
                  </a>
                </div>
                ${username 
                  ? `
                    <div class="user-menu">
                      <span class="user-greeting">Hi, ${username}!</span>
                      <button class="logout-btn" id="logout">
                        <span class="logout-icon">⟲</span>
                        <span>Logout</span>
                      </button>
                    </div>
                  `
                  : `
                    <div class="auth-buttons">
                      <a href="auth.html" class="auth-link login">Login</a>
                      <a href="register.html" class="auth-link register">Register</a>
                    </div>
                  `
                }
              </div>
            </div>
          </div>
        </header>
      `;

      headerPlaceholder.innerHTML = headerHTML;
      updateCartCount();

      if (username) {
        document.getElementById("logout").addEventListener("click", window.handleLogout);
      }

      // 添加订单页面的访问限制
      const ordersLink = headerPlaceholder.querySelector('a[href="orders.html"]');
      if (ordersLink) {
        ordersLink.addEventListener('click', function(e) {
          if (!username) {
            e.preventDefault();
            window.location.href = 'auth.html';
          }
        });
      }

      // 添加购物车页面的访问限制
      const cartLink = headerPlaceholder.querySelector('a[href="cart.html"]');
      if (cartLink) {
        cartLink.addEventListener('click', function(e) {
          if (!username) {
            e.preventDefault();
            alert('Please login first to view cart');
            window.location.href = 'auth.html';
          }
        });
      }
    }
  }

  /**
   * Loads the footer with a copyright notice.
   */
  function loadFooter() {
    const footerPlaceholder = document.getElementById("footer-placeholder");

    if (footerPlaceholder) {
      const footerHTML = `
                <footer>
                    <p>&copy; 2024 E-commerce Platform</p>
                </footer>
            `;

      footerPlaceholder.innerHTML = footerHTML;
    }
  }

  /**
   * Displays detailed information for a specific product on the product detail page.
   * @param {string} productId - The ID of the product to display.
   */
  window.displayProductDetails = function (productId) {
    if (!window.products) {
      console.error("Product data not loaded yet.");
      return;
    }
  
    const product = window.products.find(p => p.id === productId);
    if (!product) {
      console.error("Product not found.");
      return;
    }

    document.querySelector(".product-detail").setAttribute("data-product-id", product.id);
    document.getElementById("product-name").textContent = product.name;
    document.getElementById("product-price").textContent = `¥${product.price.toFixed(2)}`;
    document.getElementById("product-description").textContent = product.description;
    document.getElementById("product-brand").textContent = product.brand;
    document.getElementById("product-category").textContent = product.category;


    const mainImage = document.getElementById("main-image");
    mainImage.src = product.images[0];
    mainImage.alt = product.name;

    const thumbnailContainer = document.querySelector(".thumbnail-images");
    thumbnailContainer.innerHTML = "";

    product.images.forEach((src, index) => {
      const thumbnail = document.createElement("img");
      thumbnail.src = src;
      thumbnail.alt = `${product.name} Thumbnail ${index + 1}`;
      thumbnail.classList.add("thumbnail");
      thumbnail.addEventListener("click", () => {
        mainImage.src = src;
      });
      thumbnailContainer.appendChild(thumbnail);
    });

    const addToCartButton = document.querySelector(".addToCartButton");
    addToCartButton.addEventListener("click", function () {
      const quantity = parseInt(document.getElementById("quantity").value, 10) || 1;
      addToCart(product.id, product.name, product.price, quantity);
    });
  };

  /**
   * Displays a range of products in a grid layout on the product listing page.
   * @param {Array} products - Array of product objects to display.
   * @param {number} startIndex - The start index of products to display.
   * @param {number} endIndex - The end index of products to display.
   */
  window.displayProducts = function (products, startIndex, endIndex) {
    const productContainer = document.querySelector(".product-grid");
    if (!productContainer) return;

    productContainer.innerHTML = "";

    // 显示所有商品，按评分排序
    const sortedProducts = products.sort((a, b) => b.rating - a.rating);

    sortedProducts.forEach(product => {
      const productItem = document.createElement("div");
      productItem.classList.add("product-card");
      productItem.setAttribute("data-product-id", product.id);

      // Create stock badge HTML
      const stockBadge = product.inStock 
        ? '<span class="badge in-stock">In Stock</span>'
        : '<span class="badge out-of-stock">Out of Stock</span>';

      // Create rating stars
      const fullStars = Math.floor(product.rating);
      const hasHalfStar = product.rating % 1 >= 0.5;
      const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
      
      const stars = '★'.repeat(fullStars) + 
                   (hasHalfStar ? '½' : '') + 
                   '☆'.repeat(emptyStars);

      productItem.innerHTML = `
        <div class="product-image">
          <img src="${product.images[0]}" alt="${product.name}">
          ${stockBadge}
          <div class="product-brand">${product.brand}</div>
        </div>
        <div class="product-details">
          <div class="product-category">${product.category}</div>
          <h3 class="product-name">${product.name}</h3>
          <div class="product-rating">
            <span class="stars">${stars}</span>
            <span class="rating-number">${product.rating}</span>
            <span class="reviews-count">(${product.reviews.toLocaleString()} reviews)</span>
          </div>
          <p class="product-description">${product.description.substring(0, 100)}...</p>
          <div class="product-price-row">
            <p class="product-price">¥${product.price.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
            <button class="btn btn-primary addToCartButton" ${!product.inStock ? 'disabled' : ''}>
              ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </div>
      `;

      // Add click event listener for the Add to Cart button
      const addToCartButton = productItem.querySelector('.addToCartButton');
      if (addToCartButton && product.inStock) {
        addToCartButton.addEventListener('click', function(event) {
          event.preventDefault();
          event.stopPropagation();
          
          // Add to cart
          addToCart(product.id, product.name, product.price);
          
          // Show feedback
          const button = event.target;
          const originalText = button.textContent;
          button.textContent = "Added to Cart!";
          button.disabled = true;
          
          setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
          }, 2000);
        });
      }

      // Add click event for product details
      productItem.addEventListener('click', function(event) {
        if (!event.target.classList.contains('addToCartButton')) {
          window.location.href = `product-detail.html?id=${product.id}`;
        }
      });

      productContainer.appendChild(productItem);
    });
  };

  /**
   * Adds click event listeners to product items for navigation to product details.
   */
  window.handleAddToCartClick = function () {
    const addToCartButtons = document.querySelectorAll(".addToCartButton");
    addToCartButtons.forEach(button => {
      button.addEventListener("click", function (event) {
        event.preventDefault();

        // 检查用户是否已登录
        const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
        if (!loggedInUser) {
          alert('Please login first to add items to cart');
          window.location.href = 'auth.html';
          return;
        }

        const productCard = event.target.closest(".product-card");
        if (productCard) {
          const productId = productCard.getAttribute("data-product-id");
          const productName = productCard.querySelector(".product-name").textContent;
          const productPriceText = productCard.querySelector(".product-price").textContent;
          const productPrice = parseFloat(productPriceText.replace(/[^0-9.]/g, ''));
          
          if (productId && productName && !isNaN(productPrice)) {
            addToCart(productId, productName, productPrice);
            // Show feedback to user
            const button = event.target;
            const originalText = button.textContent;
            button.textContent = "Added to Cart!";
            button.disabled = true;
            setTimeout(() => {
              button.textContent = originalText;
              button.disabled = false;
            }, 2000);
          } else {
            console.error("Failed to retrieve product details:", { productId, productName, productPrice });
          }
        }
        event.stopPropagation();
      });
    });
  }

  /**
   * Adds click event listeners to "Add to Cart" buttons for adding products to the cart.
   */
  window.handleAddToCartClick = function () {
    const addToCartButtons = document.querySelectorAll(".addToCartButton");
    addToCartButtons.forEach(button => {
      button.addEventListener("click", function (event) {
        event.preventDefault();
        const productCard = event.target.closest(".product-card");
        if (productCard) {
          const productId = productCard.getAttribute("data-product-id");
          const productName = productCard.querySelector(".product-name").textContent;
          const productPriceText = productCard.querySelector(".product-price").textContent;
          const productPrice = parseFloat(productPriceText.replace(/[^0-9.]/g, ''));
          
          if (productId && productName && !isNaN(productPrice)) {
            addToCart(productId, productName, productPrice);
            // Show feedback to user
            const button = event.target;
            const originalText = button.textContent;
            button.textContent = "Added to Cart!";
            button.disabled = true;
            setTimeout(() => {
              button.textContent = originalText;
              button.disabled = false;
            }, 2000);
          } else {
            console.error("Failed to retrieve product details:", { productId, productName, productPrice });
          }
        }
        event.stopPropagation();
      });
    });
  }

  /**
   * Adds a product to the cart and updates the cart count.
   * @param {string} productId - The ID of the product.
   * @param {string} productName - The name of the product.
   * @param {number} productPrice - The price of the product.
   * @param {number} [quantity=1] - The quantity to add.
   */
  window.addToCart = function (productId, productName, productPrice, quantity = 1) {
    const cart = JSON.parse(localStorage.getItem("cart")) || {};
    // console.log(cart);
    if (cart[productId]) {
      cart[productId].quantity += quantity;
    } else {
      cart[productId] = {
        productName,
        productPrice,
        quantity
      };
    }
    // console.log(cart);
    localStorage.setItem("cart", JSON.stringify(cart));
    // console.log(JSON.parse(localStorage.getItem("cart")));
    updateCartCount();
  }

  /**
   * Redirects to checkout page if user is logged in and cart is not empty
   */
  window.placeOrder = function() {
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      window.location.href = "auth.html";
      return;
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || {};
    if (Object.keys(cart).length === 0) {
      alert("Your cart is empty!");
      return;
    }

    window.location.href = "checkout.html";
  }

  /**
   * Updates the cart count displayed in the header.
   */
  window.updateCartCount = function () {
    const cartCountElement = document.getElementById("cartCount");
    if (cartCountElement) {
      try {
        const cart = JSON.parse(localStorage.getItem("cart")) || {};
        const totalItems = Object.values(cart).reduce((total, item) => total + item.quantity, 0);
        cartCountElement.textContent = totalItems;
      } catch (error) {
        console.error("Error updating cart count:", error);
        cartCountElement.textContent = "0";
      }
    }
  }

  /**
   * Retrieves a specified parameter value from the URL.
   * @param {string} id - The name of the parameter to retrieve.
   * @returns {string|null} - The value of the parameter, or null if not found.
   */
  window.getIdFromUrl = function (id) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(id);
  }

  /**
   * Logs out the user by clearing session data and reloading the page.
   * @param {Event} event - The click event for logout.
   */
  window.handleLogout = function (event) {
    event.preventDefault();
    sessionStorage.removeItem("loggedInUser");
    window.location.reload();
  }
})();