document.getElementById('registrationform').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Get form data
  const formData = new FormData(this);
  const data = Object.fromEntries(formData);
  
  // Debug: Log the data to verify
  console.log('Form Data:', data);
  
  // Get individual field values
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const dob = document.getElementById('dob').value;
  const gender = document.getElementById('gender').value;
  const course = document.getElementById('course').value.trim();
  const messageDiv = document.getElementById('message');

  // Validation
  if (!name || !email || !dob || !gender || !course) {
    messageDiv.textContent = 'Please fill out all fields!';
    messageDiv.className = 'error';
    return;
  }

  if (!validateEmail(email)) {
    messageDiv.textContent = 'Invalid email address!';
    messageDiv.className = 'error';
    return;
  }

  // Send data to server
  fetch('http://localhost:3000/save-registration', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  .then(response => {
    if (!response.ok) {
      throw new Error(`Network response was not ok: ${response.statusText}`);
    }
    return response.json();
  })
  .then(result => {
    messageDiv.textContent = 'Registration Successful!';
    messageDiv.className = 'success';
    this.reset();
    // Navigate to welcome page after a short delay to show success message
    setTimeout(() => {
      try {
        console.log('Attempting to navigate to welcome.html');
        window.location.href = 'welcome.html';
      } catch (err) {
        console.error('Navigation error:', err);
        messageDiv.textContent = 'Error navigating to welcome page!';
        messageDiv.className = 'error';
      }
    }, 1500);
  })
  .catch(error => {
    messageDiv.textContent = 'Error saving data!';
    messageDiv.className = 'error';
    console.error('Error:', error);
  });
});

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
}