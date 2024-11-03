"use strict";

(function() {
    window.addEventListener("load", init);

    function init() {
        const productId = getProductIdFromUrl();
        window.displayProductDetails(productId);
        initializeThumbnailClickEvents();
        window.handleAddToCartClick();
    }

    function getProductIdFromUrl() {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get("product_id");
    }

    function initializeThumbnailClickEvents() {
        const thumbnails = document.querySelectorAll(".thumbnail");
        console.log(thumbnails)
        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener("click", function() {
                document.getElementById("main-image").src = thumbnail.src;
            });
        });
    }
})();