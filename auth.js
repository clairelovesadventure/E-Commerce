"use strict";

(function() {
    const user = {
        username: "cfr",
        password: "cfr"
    };

    window.addEventListener("load", init);

    function init() {
        document.getElementById("login-form").addEventListener("submit", handleLogin);
        setUserSession();
    }

    function setUserSession(){
        sessionStorage.setItem("loggedInUser", JSON.stringify(user));
    }

    function handleLogin(event) {
        event.preventDefault();
        const username = document.getElementById("login-username").value;
        const password = document.getElementById("login-password").value;
        const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser")) || {};
        if (loggedInUser["username"] == username && loggedInUser["password"] === password) {
            alert("Login successful!");
            sessionStorage.setItem("loggedInUser", username);
            window.location.href = "index.html";
        } else {
            alert("Invalid username or password. Please try again.");
        }
    }
})();