"use strict";

(function() {
    window.products = [
        {
            id: "1",
            name: "Product Name 1",
            price: 99.00,
            description: "This is a detailed description of Product 1, including its features and specifications.",
            images: ["img/img1.png", "img/img1.png", "img/img1.png"]
        },
        {
            id: "2",
            name: "Product Name 2",
            price: 199.00,
            description: "This is a detailed description of Product 2, providing insights into the product's key aspects.",
            images: ["img/img1.png", "img/img1.png", "img/img1.png"]
        },
        {
            id: "3",
            name: "Product Name 3",
            price: 299.00,
            description: "This is a detailed description of Product 3, explaining the unique qualities of the product.",
            images: ["img/img1.png", "img/img1.png", "img/img1.png"]
        },
        {
            id: "4",
            name: "Product Name 4",
            price: 399.00,
            description: "This is a detailed description of Product 4, highlighting the product's main features and uses.",
            images: ["img/img1.png", "img/img1.png", "img/img1.png"]
        }
    ];

    window.addEventListener("load", init);

    function init() {
        loadHeader();
        loadFooter();
    }

    function loadHeader() {
        const headerPlaceholder = document.getElementById("header-placeholder");
    
        if (headerPlaceholder) {
            const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser")) || {};
            const username = loggedInUser["username"];
            const headerHTML = `
                <header>
                    <h1>Welcome to Our E-Commerce Platform</h1>
                    <nav>
                        <ul>
                            <li><a href="index.html">Home</a></li>
                            <li><a href="products.html">Products</a></li>
                            <li><a href="cart.html">Cart (<span id="cartCount">0</span>)</a></li>
                            <li><a href="orders.html">Orders</a></li>
                            <li class="user-section">
                                ${username ? `<span>Welcome, ${username}</span> <a href="#" id="logout">Logout</a>` 
                                           : `<a href="auth.html">Login</a> | <a href="auth.html">Register</a>`}
                            </li>
                        </ul>
                    </nav>
                </header>
            `;
    
            headerPlaceholder.innerHTML = headerHTML;
            updateCartCount();
    
            if (username) {
                document.getElementById("logout").addEventListener("click", window.handleLogout);
            }
        }
    }
    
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

    window.displayProductDetails = function(productId) {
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
        addToCartButton.addEventListener("click", function() {
            const quantity = parseInt(document.getElementById("quantity").value, 10) || 1;
            addToCart(product.id, product.name, product.price, quantity);
        });
    };

    window.displayProducts = function(products, startIndex, endIndex) {
        const productContainer = document.querySelector(".product-list");
        productContainer.innerHTML = "";
    
        products.slice(startIndex, endIndex).forEach(product => {
            const productItem = document.createElement("div");
            productItem.classList.add("product-item");
            productItem.setAttribute("data-product-id", product.id);
    
            productItem.innerHTML = `
                <img src="${product.images[0]}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">¥${product.price.toFixed(2)}</p>
                <button class="addToCartButton">Add to Cart</button>
            `;
    
            productContainer.appendChild(productItem);
        });
    };

    window.handleProductItemClick = function() {
        const productItems = document.querySelectorAll(".product-item");
        productItems.forEach(item => {
            item.addEventListener("click", function(event) {
                if (event.target.classList.contains("addToCartButton")) {
                    return;
                }
                const productId = item.getAttribute("data-product-id");
                if (productId) {
                    window.location.href = `product-detail.html?product_id=${productId}`;
                } else {
                    console.error("Product ID not found.");
                }
            });
        });
    }

    window.handleAddToCartClick = function() {
        const addToCartButtons = document.querySelectorAll(".addToCartButton");
        addToCartButtons.forEach(button => {
            button.addEventListener("click", function(event) {
                const productItem = event.target.closest(".product-item");
                if (productItem) {
                    const productId = productItem.getAttribute("data-product-id");
                    const productName = productItem.querySelector("h3").textContent;
                    const productPriceText = productItem.querySelector(".price").textContent;
                    const productPrice = parseFloat(productPriceText.replace(/[^\d.]/g, ''));
                    if (productId && productName && !isNaN(productPrice)) {
                        addToCart(productId, productName, productPrice);
                    } else {
                        console.error("Failed to retrieve product details.");
                    }
                }
                event.stopPropagation();
            });
        });
    }

    window.addToCart = function(productId, productName, productPrice, quantity = 1) {
        let cart = [];
        try {
            cart = JSON.parse(localStorage.getItem("cart")) || [];
        } catch (error) {
            console.error("Error parsing cart data from localStorage", error);
            cart = [];
        }
        productPrice = parseFloat(productPrice);

        const productIndex = cart.findIndex(item => item.productId === productId);
        if (productIndex > -1) {
            cart[productIndex].quantity += quantity;
        } else {
            cart.push({ productId, productName, productPrice, quantity });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
    }

    window.updateCartCount = function() {
        let cart = [];
        try {
            cart = JSON.parse(localStorage.getItem("cart")) || [];
        } catch (error) {
            console.error("Error parsing cart data from localStorage", error);
            cart = [];
        }
        const cartItemCount = cart.reduce((total, item) => total + parseInt(item.quantity), 0);
        const cartCountElement = document.getElementById("cartCount");
        if (cartCountElement) {
            cartCountElement.textContent = cartItemCount;
        }
    }

    window.getIdFromUrl = function(id) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(id);
    }

    window.handleLogout = function(event) {
        event.preventDefault();
        sessionStorage.removeItem("loggedInUser");
        window.location.reload();
    }
})();