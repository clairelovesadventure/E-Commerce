"use strict";

(function() {
    window.addEventListener("load", init);

    function init() {
        const productId = window.getIdFromUrl("product_id");
        window.displayProductDetails(productId);
        initializeThumbnailClickEvents();
    }

    function initializeThumbnailClickEvents() {
        const thumbnails = document.querySelectorAll(".thumbnail");
        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener("click", function() {
                document.getElementById("main-image").src = thumbnail.src;
            });
        });
    }
})();