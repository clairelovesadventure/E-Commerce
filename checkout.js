"use strict";

(function () {
    window.addEventListener("load", init);

    function init() {
        // calculateOrderSummary();
    }

    function calculateOrderSummary() {
        // Simulated cart data; in a real application, this should be fetched from a server or local storage
        let cartItems = [
            { name: "Product Name 1", price: 99.00, quantity: 2 },
            { name: "Product Name 2", price: 199.00, quantity: 1 }
        ];

        let subtotal = 0;
        cartItems.forEach(function(item) {
            subtotal += item.price * item.quantity;
        });

        let shippingFee = subtotal > 200 ? 0 : 20; // Example: Free shipping for orders over 200

        let totalPrice = subtotal + shippingFee;

        document.getElementById('subtotal').innerText = '¥' + subtotal.toFixed(2);
        document.getElementById('shipping-fee').innerText = '¥' + shippingFee.toFixed(2);
        document.getElementById('total-price').innerText = '¥' + totalPrice.toFixed(2);
    }

    function submitOrder(event) {
        event.preventDefault();
        // Get form data
        let formData = new FormData(document.getElementById('checkout-form'));
        let orderData = {};
        formData.forEach(function(value, key){
            orderData[key] = value;
        });

        // Simulate order submission; in a real application, this data would be sent to a server
        console.log("Order Data:", orderData);
        alert("Order has been placed! Thank you for your purchase.");

        // Reset the form or redirect to an order confirmation page
        document.getElementById('checkout-form').reset();
    }
})();