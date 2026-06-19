document.getElementById('year').textContent = new Date().getFullYear();

const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => navLinks.classList.remove('open'))
);

const form = document.getElementById('quote-form');
const success = document.getElementById('form-success');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const data = new FormData(form);
  const name = data.get('name');
  const phone = data.get('phone');
  const location = data.get('location');
  const service = data.get('service');
  const details = data.get('details');

  const subject = encodeURIComponent(`Callout Request: ${service} — ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nPhone: ${phone}\nLocation: ${location}\nService: ${service}\nDetails: ${details || 'N/A'}`
  );

  window.location.href = `mailto:info@keytek.co.za?subject=${subject}&body=${body}`;

  success.hidden = false;
  form.reset();
});
