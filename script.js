// Effet sticky + activation du lien actif
document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.main-nav a');

  navLinks.forEach(link => {
    if (link.href === window.location.href) {
      link.classList.add('active');
    }
  });
});

// Animation douce des sections à l’apparition
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.content, .service-card, .project-card').forEach(el => {
  observer.observe(el);
});

// Formulaire de contact (simulation d’envoi)
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const status = document.getElementById('form-status');
    status.textContent = "Envoi en cours...";
    setTimeout(() => {
      status.textContent = "Message envoyé avec succès !";
      status.style.color = "#00ffff";
      form.reset();
    }, 1000);
  });
}