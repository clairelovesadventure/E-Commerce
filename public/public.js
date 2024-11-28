/**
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
  window.products = [
    {
      id: "1",
      name: "Sony WH-1000XM4 Wireless Noise Cancelling Headphones",
      price: 349.99,
      description: "Industry-leading noise cancellation with Dual Noise Sensor microphones. Up to 30-hour battery life with quick charging (10 min charge for 5 hours of playback). Touch Sensor controls to pause/play/skip tracks, control volume, activate your voice assistant, and answer phone calls. Superior call quality with precise voice pickup. Multipoint pairing allows you to quickly switch between two devices.",
      images: [
        "https://m.media-amazon.com/images/I/71o8Q5XJS5L._AC_SL1500_.jpg",
        "https://m.media-amazon.com/images/I/81d0PKT2RBL._AC_SL1500_.jpg",
        "https://m.media-amazon.com/images/I/81NZX2WDqrL._AC_SL1500_.jpg"
      ],
      category: "Electronics",
      brand: "Sony",
      inStock: true,
      rating: 4.8,
      reviews: 2547
    },
    {
      id: "2",
      name: "Patagonia Men's Better Sweater Fleece Jacket",
      price: 139.00,
      description: "Made with 100% recycled polyester fleece with a sweater-knit face and a warm, fleece interior. Features a full-length zipper with zip-through collar, zippered chest pocket and handwarmer pockets. Fair Trade Certified™ sewn. Perfect for layering in cold weather or as a standalone piece in mild conditions.",
      images: [
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800",
        "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=800",
        "https://images.unsplash.com/photo-1604644401890-0bd678c83788?w=800"
      ],
      category: "Clothing",
      brand: "Patagonia",
      inStock: true,
      rating: 4.7,
      reviews: 1832,
      sizes: ["S", "M", "L", "XL"],
      colors: ["Navy", "Gray", "Black", "Green"]
    },
    {
      id: "3",
      name: "Le Creuset Enameled Cast Iron Dutch Oven",
      price: 369.95,
      description: "45% larger handles that provide a sure grip, even with oven mitts. The superior heat distribution and retention of le creuset enameled cast iron. An advanced sand-colored interior enamel with even more resistance to wear. Colorful, long-lasting exterior enamel that resists chipping and cracking. Built-in lid stabilizers provide a secure, no-slide fit.",
      images: [
        "https://images.unsplash.com/photo-1545794827-6bfac46d0788?w=800",
        "https://images.unsplash.com/photo-1585837575652-267c041d77d4?w=800",
        "https://images.unsplash.com/photo-1591223203791-05138dc53c05?w=800"
      ],
      category: "Kitchen",
      brand: "Le Creuset",
      inStock: true,
      rating: 4.9,
      reviews: 1245,
      capacity: "5.5 Qt",
      colors: ["Flame", "Marine", "White", "Cherry"]
    },
    {
      id: "4",
      name: "Dyson V15 Detect Absolute Cordless Vacuum",
      price: 749.99,
      description: "Engineered to detect hidden dust as small as 10 microns and equipped with an acoustic piezo sensor to enable scientific proof of what's been removed. Features a precisely-angled laser that makes invisible dust visible on hard floors. Up to 60 minutes of fade-free runtime. Whole-machine HEPA filtration traps 99.99% of particles.",
      images: [
        "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800",
        "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=800",
        "https://images.unsplash.com/photo-1584792286710-aa70146a76e8?w=800"
      ],
      category: "Home Appliances",
      brand: "Dyson",
      inStock: true,
      rating: 4.6,
      reviews: 892,
      warranty: "2 years"
    },
    {
      id: "5",
      name: "Nintendo Switch OLED Model",
      price: 349.99,
      description: "7-inch OLED screen provides vivid colors and crisp contrast. Wide adjustable stand for comfortable viewing angles. 64 GB internal storage. Enhanced audio for handheld and tabletop play. Wired LAN port for stable online play. Includes white Joy-Con controllers and a Nintendo Switch dock with a wired LAN port.",
      images: [
        "https://assets.nintendo.com/image/upload/f_auto/q_auto/dpr_2.0/c_scale,w_800/ncom/en_US/switch/site-design-update/hardware/switch/nintendo-switch-oled-model-white-set/gallery/image01",
        "https://assets.nintendo.com/image/upload/f_auto/q_auto/dpr_2.0/c_scale,w_800/ncom/en_US/switch/site-design-update/hardware/switch/nintendo-switch-oled-model-white-set/gallery/image02",
        "https://assets.nintendo.com/image/upload/f_auto/q_auto/dpr_2.0/c_scale,w_800/ncom/en_US/switch/site-design-update/hardware/switch/nintendo-switch-oled-model-white-set/gallery/image03"
      ],
      category: "Gaming",
      brand: "Nintendo",
      inStock: false,
      rating: 4.9,
      reviews: 3421,
      storage: "64GB",
      color: "White"
    },
    {
      id: "6",
      name: "Philips Hue White and Color Ambiance Starter Kit",
      price: 199.99,
      description: "Smart LED bulbs that can be controlled via app or voice commands. Create the perfect atmosphere with 16 million colors and warm to cool white light. Includes Bridge hub for smart home integration. Compatible with Alexa, Google Assistant, and Apple HomeKit. Set timers, routines, and scenes for automated lighting.",
      images: [
        "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800",
        "https://images.unsplash.com/photo-1499678329028-101435549a4e?w=800",
        "https://images.unsplash.com/photo-1533729590644-695ded775a63?w=800"
      ],
      category: "Smart Home",
      brand: "Philips",
      inStock: true,
      rating: 4.7,
      reviews: 2156,
      bulbType: "A19 E26",
      kitContents: ["3 Color Bulbs", "1 Bridge", "1 Dimmer Switch"]
    },
    {
      id: "7",
      name: "Vitamix 5200 Blender Professional-Grade",
      price: 549.95,
      description: "Variable Speed Control lets you refine every texture with culinary precision, from the smoothest purées to the heartiest soups. Aircraft-grade stainless steel blades. Self-cleaning with a drop of dish soap and warm water. 64-ounce container perfect for family meals and entertaining.",
      images: [
        "https://images.unsplash.com/photo-1544233726-9f1d2b27be8b?w=800",
        "https://images.unsplash.com/photo-1561668048-fe9c092832bf?w=800",
        "https://images.unsplash.com/photo-1522675378371-f1cf16a0fc0a?w=800"
      ],
      category: "Kitchen Appliances",
      brand: "Vitamix",
      inStock: true,
      rating: 4.8,
      reviews: 1876,
      warranty: "7 years",
      power: "1380 watts"
    },
    {
      id: "8",
      name: "Apple iPad Air (5th Generation)",
      price: 599.00,
      description: "10.9-inch Liquid Retina display with True Tone and P3 wide color. M1 chip for next-level performance. 12MP Ultra Wide front camera with Center Stage. USB-C connector for charging and accessories. Works with Apple Pencil (2nd generation) and Magic Keyboard.",
      images: [
        "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-air-select-wifi-blue-202203",
        "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-air-select-cell-blue-202203",
        "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-air-storage-select-202203"
      ],
      category: "Electronics",
      brand: "Apple",
      inStock: true,
      rating: 4.9,
      reviews: 4521,
      storage: ["64GB", "256GB"],
      colors: ["Space Gray", "Starlight", "Pink", "Purple", "Blue"]
    }
  ];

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
      displayProducts(window.products, 0, window.products.length);
    }
  }

  /**
   * Loads the header with navigation links, cart count, and user login status.
   */
  function loadHeader() {
    const headerPlaceholder = document.getElementById("header-placeholder");

    if (headerPlaceholder) {
      const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser")) || {};
      const username = loggedInUser["username"];
      const headerHTML = `
        <header class="site-header">
          <div class="header-container">
            <div class="logo-section">
              <a href="index.html" class="logo">
                <span class="logo-text">TechMart</span>
              </a>
            </div>
            
            <nav class="main-nav">
              <ul class="nav-list">
                <li><a href="index.html" class="nav-link">Home</a></li>
                <li><a href="products.html" class="nav-link">Products</a></li>
                <li>
                  <a href="cart.html" class="nav-link cart-link">
                    <span class="cart-icon">🛒</span>
                    <span class="cart-count" id="cartCount">0</span>
                  </a>
                </li>
                <li><a href="orders.html" class="nav-link">Orders</a></li>
              </ul>
            </nav>

            <div class="user-section">
              ${username 
                ? `
                  <div class="user-menu">
                    <span class="user-greeting">Welcome, ${username}</span>
                    <button class="logout-btn" id="logout">
                      <span class="logout-icon">⟲</span>
                      <span>Logout</span>
                    </button>
                  </div>
                `
                : `
                  <div class="auth-buttons">
                    <a href="auth.html" class="auth-link login">Login</a>
                    <a href="auth.html" class="auth-link register">Register</a>
                  </div>
                `
              }
            </div>
          </div>
        </header>
      `;

      headerPlaceholder.innerHTML = headerHTML;
      updateCartCount();

      if (username) {
        document.getElementById("logout").addEventListener("click", window.handleLogout);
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
    const product = window.products.find(p => p.id === productId);

    if (!product) {
      console.error("Product not found.");
      return;
    }

    document.querySelector(".product-detail").setAttribute("data-product-id", product.id);
    document.getElementById("product-name").textContent = product.name;
    document.getElementById("product-price").textContent = `¥${product.price.toFixed(2)}`;
    document.getElementById("product-description").textContent = product.description;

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
          window.location.href = `/product/${product.id}`;
        }
      });

      productContainer.appendChild(productItem);
    });
  };

  /**
   * Adds click event listeners to product items for navigation to product details.
   */
  window.handleProductItemClick = function () {
    const productItems = document.querySelectorAll(".product-item");
    productItems.forEach(item => {
      item.addEventListener("click", function (event) {
        if (event.target.classList.contains("addToCartButton")) {
          return;
        }
        const productId = item.getAttribute("data-product-id");
        if (productId) {
          window.location.href = `/product/${productId}`;
        } else {
          console.error("Product ID not found.");
        }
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
    let cart = [];
    try {
      cart = JSON.parse(localStorage.getItem("cart")) || [];
    } catch (error) {
      console.error("Error parsing cart data from localStorage", error);
      cart = [];
    }
    
    productPrice = parseFloat(productPrice);
    
    const existingItem = cart.find(item => item.productId === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      // Find the product details from our products array
      const product = window.products.find(p => p.id === productId);
      cart.push({
        productId,
        productName,
        productPrice,
        quantity,
        image: product ? product.images[0] : null,
        brand: product ? product.brand : null
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
  }

  /**
   * Updates the cart count displayed in the header.
   */
  window.updateCartCount = function () {
    const cartCountElement = document.getElementById("cartCount");
    if (cartCountElement) {
      try {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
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