const intro = document.getElementById('intro');
document.getElementById('enterBtn').addEventListener('click', () => {
  intro.classList.add('closed');
  document.body.classList.add('invitation-open');
  document.getElementById('home').setAttribute('tabindex', '-1');
  document.getElementById('home').focus({ preventScroll: true });
});

const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.setAttribute('aria-expanded', 'false');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuToggle.textContent = isOpen ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  menuToggle.textContent = '☰';
}));

// Event date: 13 January 2027. Update the time below when the school confirms it.
const eventDate = new Date('2027-01-13T18:00:00+05:30');
function updateCountdown() {
  const diff = eventDate.getTime() - Date.now();
  if (diff <= 0) {
    document.querySelector('.countdown').innerHTML = '<p class="countdown-finished">The celebration is here!</p>';
    return;
  }
  const units = {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  };
  Object.entries(units).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, '0');
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
