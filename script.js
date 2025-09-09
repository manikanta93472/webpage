// Wait for the page to fully load before running the script
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('registerForm');
    const message = document.getElementById('message');

    form.addEventListener('submit', function (e) {
        e.preventDefault(); // Prevent form from submitting so we can validate

        // Get input values and trim spaces
        const username = form.username.value.trim();
        const email = form.email.value.trim();
        const password = form.password.value.trim();

        // Clear previous messages
        message.textContent = '';
        message.style.color = 'red'; // Default error color

        // Validation checks
        if (!username) {
            message.textContent = 'Username is required.';
            return;
        }

        if (!email) {
            message.textContent = 'Email is required.';
            return;
        }

        // Simple email regex pattern for validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            message.textContent = 'Please enter a valid email.';
            return;
        }

        if (!password) {
            message.textContent = 'Password is required.';
            return;
        }

        if (password.length < 6) {
            message.textContent = 'Password must be at least 6 characters.';
            return;
        }

        // If all validations pass:
        message.style.color = 'green';
        message.textContent = 'Success! Your form is valid.';

        // Optionally, you can submit the form here if using a backend.
        // form.submit();
    });
});
