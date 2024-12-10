/**
 * Name: Fengrui Cheng
 * Name: Shuxin Tan
 * Date: Nov 3, 2024
 * Section: CSE 154 AA
 * This script sets up a basic login system by storing a sample user in sessionStorage.
 * It verifies entered credentials against this stored user, redirecting on success or
 * showing an error on failure.
 */

"use strict";

(function() {
  window.addEventListener("load", init);

  /**
   * Initializes the login page by adding an event listener to the login form.
   */
  function init() {
    document.getElementById("login-form").addEventListener("submit", handleLogin);
  }

  /**
   * Handles the login form submission, verifying the entered credentials
   * against the stored user in sessionStorage.
   * @param {Event} event - The form submission event.
   */
  async function handleLogin(event) {
    event.preventDefault();

    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value.trim();
    const errorMessage = document.getElementById("error-message");

    // 清空之前的错误信息
    errorMessage.textContent = "";

    if (!username || !password) {
      errorMessage.textContent = "Username and password cannot be empty.";
      return;
    }

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({username, password})
      });

      const data = await response.json();

      if (response.ok) {
        handleLoginSuccess(data);
      } else {
        handleLoginError(data);
      }
    } catch (error) {
      console.error('Error:', error);
      errorMessage.textContent = "An error occurred. Please try again later.";
    }
  }

  /**
   * Handles successful login by storing user information and redirecting.
   * @param {Object} data - The response data from the server.
   */
  function handleLoginSuccess(data) {
    const errorMessage = document.getElementById("error-message");
    if (data.user && data.user.id) {
      sessionStorage.setItem('loggedInUser', JSON.stringify({
        username: data.user.username,
        userId: data.user.id
      }));
      window.location.href = "index.html";
    } else {
      errorMessage.textContent = "Login successful, but user ID is missing from response.";
    }
  }

  /**
   * Handles login error by displaying an error message.
   * @param {Object} data - The response data from the server.
   */
  function handleLoginError(data) {
    const errorMessage = document.getElementById("error-message");
    errorMessage.textContent = data.message || "Invalid username or password.";
  }
})();