"use strict";

(function() {
    window.addEventListener("load", init);

    function init() {
        loadOrderSummary();
    }

    function loadOrderSummary() {
        const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
        localStorage.removeItem("cart");
        window.updateCartCount();
        let subtotal = 0;
        const orderItemsContainer = document.getElementById("order-items");
        orderItemsContainer.innerHTML = "";

        cartItems.forEach(item => {
            const productPrice = parseFloat(item.productPrice);
            const quantity = parseInt(item.quantity);

            subtotal += productPrice * quantity;

            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${item.productName}</td>
                <td>¥${productPrice.toFixed(2)}</td>
                <td>${quantity}</td>
                <td>¥${(productPrice * quantity).toFixed(2)}</td>
            `;
            orderItemsContainer.appendChild(row);
        });

        const shippingFee = subtotal > 200 ? 0 : 20;
        const totalPrice = subtotal + shippingFee;

        document.getElementById('subtotal').innerText = '¥' + subtotal.toFixed(2);
        document.getElementById('shipping-fee').innerText = '¥' + shippingFee.toFixed(2);
        document.getElementById('total-price').innerText = '¥' + totalPrice.toFixed(2);
    }

    window.goToHomePage = function() {
        window.location.href = "index.html";
    }
})();