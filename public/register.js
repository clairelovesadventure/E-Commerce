"use strict";

(function() {
  window.addEventListener('load', init);

  function init() {
    const form = document.getElementById('register-form');
    form.addEventListener('submit', handleRegister);
  }

  async function handleRegister(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const errorMessage = document.getElementById('error-message');

    // Clear previous error messages
    errorMessage.textContent = '';

    // Basic validation
    if (password !== confirmPassword) {
      errorMessage.textContent = 'Passwords do not match!';
      return;
    }

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: username,
          email: email,
          password: password
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Registration successful
        alert('Registration successful! Please login.');
        window.location.href = 'auth.html';
      } else {
        // Registration failed
        errorMessage.textContent = data.message || 'Registration failed. Please try again.';
      }
    } catch (error) {
      console.error('Error:', error);
      errorMessage.textContent = 'An error occurred. Please try again later.';
    }
  }
})();
