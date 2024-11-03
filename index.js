"use strict";

(function() {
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