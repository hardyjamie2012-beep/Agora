
  // Reuse toggle function from before...
  function togglePassword(id, btn) {
    const input = document.getElementById(id);
    if (input.type === "password") {
      input.type = "text";
      btn.textContent = "Hide";
    } else {
      input.type = "password";
      btn.textContent = "Show";
    }
  }

  // Event listeners for toggle
  document.querySelector('.toggle-password').addEventListener('click', function () {
    togglePassword('password', this);
  });

  document.querySelector('.toggle-confirmpassword').addEventListener('click', function () {
    togglePassword('confirm-password', this);
  });

  // Password match validation
const form = document.getElementById('signup-form');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirm-password');

form.addEventListener('submit', function (e) {
  // Reset custom validity and error text
  confirmInput.setCustomValidity('');
  document.getElementById('password-error').textContent = '';

  const password = passwordInput.value;
  const confirmPassword = confirmInput.value;

  if (password !== confirmPassword) {
    confirmInput.setCustomValidity("Passwords do not match.");
    document.getElementById('password-error').textContent = "Passwords do not match.";
    confirmInput.reportValidity();
    e.preventDefault();
    
  }

  confirmInput.addEventListener('input', function () {
  if (confirmInput.value === passwordInput.value) {
    confirmInput.setCustomValidity('');
    document.getElementById('password-error').textContent = '';
  }
});

});


