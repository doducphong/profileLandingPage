const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => observer.observe(item));

const typingTarget = document.getElementById('typing');
const phrases = [
  'Building reliable APIs with Java & Spring Boot',
  'Designing scalable web systems with React & Next.js',
  'Creating smooth experiences with modern UI and clean architecture',
  'Learning fast and adapting to new technologies'
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentText = phrases[phraseIndex];

  if (!typingTarget) return;

  if (!deleting) {
    typingTarget.textContent = currentText.slice(0, charIndex + 1);
    charIndex += 1;

    if (charIndex === currentText.length) {
      deleting = true;
      setTimeout(typeEffect, 1400);
      return;
    }
  } else {
    typingTarget.textContent = currentText.slice(0, charIndex - 1);
    charIndex -= 1;

    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  setTimeout(typeEffect, deleting ? 60 : 90);
}

typeEffect();

document.getElementById('year').textContent = new Date().getFullYear();

const modal = document.getElementById('cvModal');
const modalClose = document.querySelector('.modal-close');
const modalTriggers = document.querySelectorAll('[data-modal-open]');

function openModal() {
  if (modal) {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    window.open('CVDevWeb.pdf', '_blank', 'noopener,noreferrer');
  }
}

function closeModal() {
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

modalTriggers.forEach((trigger) => trigger.addEventListener('click', openModal));
if (modalClose) modalClose.addEventListener('click', closeModal);
if (modal) modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});
