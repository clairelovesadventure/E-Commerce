"use strict";

(function() {

    window.addEventListener("load", init);

    function init(){};

    function changeImage(src) {
        document.getElementById('main-image').src = src;
    }

    function addToCart() {
        let quantity = document.getElementById('quantity').value;
        alert('Added ' + quantity + ' items to the cart!');
    }
})();