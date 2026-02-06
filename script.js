// Handle form submission
document.querySelector('form').addEventListener('submit', function(e) {
  e.preventDefault();

  // Collect form data
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const message = document.getElementById('message').value.trim();

  // Simple validation (optional)
  if (!name || !email || !message) {
    alert('Please fill in all required fields.');
    return;
  }

  // Show a confirmation message
  alert(`Thank you, ${name}! Your message has been received.\n\nContact Details:\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`);

  // Optionally, clear the form
  document.querySelector('form').reset();

  // You can add AJAX submission here if needed
});