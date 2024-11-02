"use strict";

(function() {

    window.addEventListener("load", init);

    function init() {
        updateTotalPrice();
    };

    function updateSubtotal(element) {
        let quantity = element.value;
        let row = element.parentElement.parentElement;
        let priceText = row.cells[1].innerText;
        let price = parseFloat(priceText.replace('¥', ''));
        let subtotalCell = row.querySelector('.subtotal');
        let subtotal = price * quantity;
        subtotalCell.innerText = '¥' + subtotal.toFixed(2);
        updateTotalPrice();
    }

    function removeItem(button) {
        let row = button.parentElement.parentElement;
        row.remove();
        updateTotalPrice();
    }

    function updateTotalPrice() {
        let total = 0;
        let subtotals = document.querySelectorAll('.subtotal');
        subtotals.forEach(function (subtotalCell) {
            let subtotalText = subtotalCell.innerText;
            let subtotal = parseFloat(subtotalText.replace('¥', ''));
            total += subtotal;
        });
        document.getElementById('total-price').innerText = '¥' + total.toFixed(2);
    }

    function proceedToCheckout() {
        window.location.href = 'checkout.html';
    }
})();