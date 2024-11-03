"use strict";

(function() {
    window.addEventListener("load", init);

    function init() {
        checkLoginStatus();
        loadUserOrders();
    }

    function checkLoginStatus() {
        const loggedInUser = sessionStorage.getItem("loggedInUser");
        if (!loggedInUser) {
            alert("Please log in to view your orders.");
            window.location.href = "auth.html";
        }
    }

    function loadUserOrders() {
        const allOrders = JSON.parse(sessionStorage.getItem("orders")) || {};
        const ordersTable = document.getElementById("orders-table");
        const ordersBody = document.getElementById("orders-body");
        const noOrdersMessage = document.getElementById("no-orders-message");
        ordersBody.innerHTML = "";

        const orderList = Object.values(allOrders);

        if (orderList.length === 0) {
            noOrdersMessage.style.display = "block";
            ordersTable.style.display = "none";
        } else {
            noOrdersMessage.style.display = "none";
            ordersTable.style.display = "table";
            
            orderList.forEach(order => {
                let isFirstRow = true;
                order.items.forEach(item => {
                    const row = document.createElement("tr");
                    
                    row.innerHTML = `
                        <td>${isFirstRow ? order.orderId : ""}</td>
                        <td>${isFirstRow ? new Date(order.date).toLocaleDateString() : ""}</td>
                        <td>${item.productName || "N/A"}</td>
                        <td>¥${parseFloat(item.productPrice).toFixed(2)}</td>
                        <td>${item.quantity || 0}</td>
                        <td>¥${(item.productPrice * item.quantity).toFixed(2)}</td>
                        <td>${isFirstRow ? `<button onclick="viewOrderDetails('${order.orderId}')">View Details</button>` : ""}</td>
                    `;

                    ordersBody.appendChild(row);
                    isFirstRow = false;
                });
            });
        }
    }

    window.viewOrderDetails = function(orderId) {
        const allOrders = JSON.parse(sessionStorage.getItem("orders")) || {};
        const order = allOrders[orderId];

        if (order) {
            sessionStorage.setItem("currentOrder", JSON.stringify(order));
            window.location.href = "order-details.html";
        } else {
            alert("Order not found.");
        }
    }
})();