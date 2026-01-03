// Mobile nav toggle
const btn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav-links');
if (btn && nav) {
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Footer year
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// Simple form handling (prevent empty submits)
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name');
    alert(`Thanks, ${name}! Your enquiry has been received. We will contact you soon.`);
    form.reset();
  });
}
