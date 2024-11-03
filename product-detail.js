"use strict";

(function() {
    window.addEventListener("load", init);

    function init() {
        const productId = getProductIdFromUrl();
        if (productId) {
            loadProductDetails(productId);
        }
        const thumbnails = document.querySelectorAll(".thumbnail");
        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener("click", function() {
                changeImage(thumbnail.src);
            });
        });
        const addToCartButton = document.getElementById("addToCartButton");
        addToCartButton.addEventListener("click", addToCart);
    }

    function getProductIdFromUrl() {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get("product_id");
    }

    function loadProductDetails(productId) {
        // 模拟数据, 后期用node.js, 改为后端传值 --CFR
        const products = {
            1: {
                name: "Product Name 1",
                price: "¥99.00",
                description: "This is the detailed description of Product 1.",
                images: ["img/img1.png", "img/img1.png", "img/img1.png"]
            },
            2: {
                name: "Product Name 2",
                price: "¥199.00",
                description: "This is the detailed description of Product 2.",
                images: ["img/img1.png", "img/img1.png", "img/img1.png"]
            }
        };

        const product = products[productId];
        if (product) {
            document.getElementById("product-name").textContent = product.name;
            document.getElementById("product-price").textContent = product.price;
            document.getElementById("product-description").textContent = product.description;
            document.getElementById("main-image").src = product.images[0];

            const thumbnails = document.querySelectorAll(".thumbnail");
            thumbnails.forEach((thumbnail, index) => {
                if (product.images[index]) {
                    thumbnail.src = product.images[index];
                }
            });
        } else {
            console.error("Product not found");
        }
    }

    function changeImage(src) {
        document.getElementById("main-image").src = src;
    }

    function addToCart() {
        const quantity = document.getElementById("quantity").value;
        alert(`Added ${quantity} items to the cart!`);
    }

})();