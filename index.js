"use strict";

(function() {
    window.addEventListener("load", init);

    function init() {
        const shopNowButton = document.getElementById("shopNowButton");
        if (shopNowButton) {
            shopNowButton.addEventListener("click", shopNow);
        }

        const addToCartButtons = document.querySelectorAll(".addToCartButton");
        addToCartButtons.forEach(button => {
            button.addEventListener("click", function(event) {
                const productItem = event.target.closest(".product-item");
                const productId = productItem.getAttribute("data-product-id");
                const productName = productItem.querySelector("h3").textContent;
                const productPrice = productItem.querySelector(".price").textContent;
                addToCart(productId, productName, productPrice);
                event.stopPropagation();
            });
        });

        const productItems = document.querySelectorAll(".product-item");
        productItems.forEach(item => {
            item.addEventListener("click", function(event) {
                if (event.target.classList.contains("addToCartButton")) {
                    return;
                }
                const productId = item.getAttribute("data-product-id");
                window.location.href = `product-detail.html?product_id=${productId}`;
            });
        });

        updateCartCount();
    }

    function shopNow() {
        window.location.href = 'products.html';
    }
})();