// Wait until the DOM is fully loaded

document.addEventListener('DOMContentLoaded', function () {

  const form = document.querySelector('form');

  form.addEventListener('submit', function (e) {

    e.preventDefault(); // Prevent actual form submission

    // Get form field values

    const name = document.getElementById('name').value.trim();

    const studentId = document.getElementById('studentId').value.trim();

    const email = document.getElementById('email').value.trim();

    const portfolio = document.getElementById('portfolio').value.trim();

    // Simple validation

    if (!name || !studentId || !email || !portfolio) {

      alert('Please fill out all fields.');

      return;

    }

    // Success message (can be replaced with backend call)

    alert(`Thank you, ${name}! Your portfolio has been registered.`);

    // Optional: Reset the form

    form.reset();

  });

});