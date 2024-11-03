"use strict";

(function() {
    window.addEventListener("load", init);

    function init() {
        window.displayProducts(window.products, 0, window.products.length);
        window.handleAddToCartClick();
        window.handleProductItemClick();
    }
})();