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
    const username = document.getElementById("login-username").value;
    const password = document.getElementById("login-password").value;
    const errorMessage = document.getElementById("error-message");

    // Clear previous error messages
    errorMessage.textContent = '';

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: username,
          password: password
        })
      });

      const data = await response.json();

      if (response.ok) {
        // 登录成功，保存用户信息到 sessionStorage
        sessionStorage.setItem('loggedInUser', JSON.stringify({
          username: username,
          ...data
        }));
        window.location.href = "index.html";
      } else {
        // 登录失败，显示错误信息
        errorMessage.textContent = data.message || 'Invalid username or password.';
      }
    } catch (error) {
      console.error('Error:', error);
      errorMessage.textContent = 'An error occurred. Please try again later.';
    }
  }
})();