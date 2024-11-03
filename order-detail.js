"use strict";

(function() {
    window.addEventListener("load", init);

    function init() {
        loadOrderDetails();
    }

    function loadOrderDetails() {
        const orderId = window.getIdFromUrl("order_id");
        const allOrders = JSON.parse(sessionStorage.getItem("orders")) || {};
        const order = allOrders[orderId];

        if (!order) {
            alert("No order details found.");
            window.location.href = "orders.html";
            return;
        }

        document.getElementById("order-id").textContent = order.orderId;
        document.getElementById("order-date").textContent = new Date(order.date).toLocaleDateString();

        document.getElementById("billing-name").textContent = order["full-name"] || "N/A";
        document.getElementById("billing-email").textContent = order.email || "N/A";
        document.getElementById("billing-phone").textContent = order.phone || "N/A";
        document.getElementById("billing-address").textContent = order.address || "N/A";
        document.getElementById("billing-city").textContent = order.city || "N/A";
        document.getElementById("billing-postal-code").textContent = order["postal-code"] || "N/A";
        document.getElementById("billing-country").textContent = order.country || "N/A";

        const orderItemsContainer = document.getElementById("order-items-body");
        orderItemsContainer.innerHTML = "";
        let subtotal = 0;

        order.items.forEach(item => {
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

        document.getElementById("subtotal").textContent = subtotal.toFixed(2);
        document.getElementById("shipping-fee").textContent = shippingFee.toFixed(2);
        document.getElementById("total-price").textContent = totalPrice.toFixed(2);
    }

    window.goBackToOrders = function() {
        window.location.href = "orders.html";
    }
})();