"use strict";

(function() {
    window.addEventListener("load", init);

    function init() {
    }

    function addToCart(productId, productName, productPrice) {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const productIndex = cart.findIndex(item => item.productId === productId);
        if (productIndex > -1) {
            cart[productIndex].quantity += 1;
        } else {
            cart.push({ productId, productName, productPrice, quantity: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        alert("Product has been added to the cart!");
        updateCartCount();
    }

    function updateCartCount() {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
        const cartCountElement = document.getElementById("cartCount");
        if (cartCountElement) {
            cartCountElement.textContent = cartItemCount;
        }
    }

    window.addToCart = addToCart;
    window.updateCartCount = updateCartCount;
})();