const loader = document.getElementById('loader');
const header = document.getElementById('header');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('load', () => {
  setTimeout(() => loader.classList.add('done'), 450);
});

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
});

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

const sections = document.querySelectorAll('main section[id]');
const navItems = document.querySelectorAll('.nav-link[href^="#"]');

const activeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });

sections.forEach(section => activeObserver.observe(section));

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();

  const name = document.getElementById('clientName').value.trim();
  const email = document.getElementById('clientEmail').value.trim();
  const type = document.getElementById('projectType').value;
  const message = document.getElementById('projectMessage').value.trim();
  const note = document.getElementById('formNote');

  if (!name || !email || !type || !message) {
    note.textContent = 'Please complete all fields before sending.';
    return;
  }

  // Replace this address with your real company email before launch.
  const companyEmail = 'YOUR_EMAIL@example.com';

  if (companyEmail === 'YOUR_EMAIL@example.com') {
    note.textContent = 'The form is ready. PIXORA must add its real email address in script.js before accepting inquiries.';
    return;
  }

  const subject = encodeURIComponent('New PIXORA Project Inquiry — ' + type);
  const body = encodeURIComponent(
    'Name: ' + name + '\n' +
    'Email: ' + email + '\n' +
    'Service: ' + type + '\n\n' +
    'Project details:\n' + message
  );

  window.location.href = `mailto:${companyEmail}?subject=${subject}&body=${body}`;
  note.textContent = 'Your email application is opening. Please send the prepared message.';
});
