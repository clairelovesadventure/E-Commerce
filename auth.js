/**
 * Name: Fengrui Cheng
 * Date: Nov 3, 2024
 * Section: CSE 154 AA
 * This script sets up a basic login system by storing a sample user in sessionStorage.
 * It verifies entered credentials against this stored user, redirecting on success or
 * showing an error on failure.
 */

"use strict";

(function() {
  const user = {
    "username": "cfr",
    "password": "cfr"
  };

  window.addEventListener("load", init);

  /**
   * Initializes the login page by adding an event listener to the login form 
   * and setting the user session with sample user data.
   */
  function init() {
    document.getElementById("login-form").addEventListener("submit", handleLogin);
    setUserSession();
  }

  /**
   * Sets the sample user session by storing a predefined user object in sessionStorage.
   */
  function setUserSession() {
    sessionStorage.setItem("loggedInUser", JSON.stringify(user));
  }

  /**
   * Handles the login form submission, verifying the entered credentials 
   * against the stored user in sessionStorage.
   * @param {Event} event - The form submission event.
   */
  function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById("login-username").value;
    const password = document.getElementById("login-password").value;
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser")) || {};
    if (loggedInUser["username"] == username && loggedInUser["password"] === password) {
      alert("Login successful!");
      window.location.href = "index.html";
    } else {
      alert("Invalid username or password. Please try again.");
    }
  }
})();