"use strict";

(function() {

    window.addEventListener("load", init);

    function init() {
        const addToCartButtons = document.querySelectorAll(".addToCartButton");
        addToCartButtons.forEach(button => {
            button.addEventListener("click", addToCart);
        });
    }

    function addToCart() {
        alert('Product has been added to the cart!');
    }

})();