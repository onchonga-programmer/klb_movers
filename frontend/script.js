// Auto-update footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Submit contact form to Formspree without leaving the page
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const data = new FormData(form);

  fetch(form.action, {
    method: 'POST',
    body: data,
    headers: { 'Accept': 'application/json' }
  })
    .then((response) => {
      if (response.ok) {
        formMessage.textContent = "Thank you! We'll be in touch soon.";
        formMessage.style.color = '#2d5be3';
        form.reset();
      } else {
        formMessage.textContent = 'Something went wrong. Please email us directly.';
        formMessage.style.color = '#c0392b';
      }
    })
    .catch(() => {
      formMessage.textContent = 'Something went wrong. Please email us directly.';
      formMessage.style.color = '#c0392b';
    });
});