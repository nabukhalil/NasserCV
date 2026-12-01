const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(link => {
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

// Add an accessible theme switch to the navigation.
const themeToggle = document.createElement('button');
themeToggle.className = 'theme-toggle';
themeToggle.type = 'button';
themeToggle.setAttribute('aria-label', 'Switch to dark mode');
themeToggle.setAttribute('aria-pressed', 'false');
themeToggle.innerHTML = '<span class="theme-icon" aria-hidden="true">☾</span><span class="theme-label">Dark mode</span>';
navLinks.parentElement.insertBefore(themeToggle, navLinks);

const savedTheme = localStorage.getItem('nasser-cv-theme');
if (savedTheme === 'dark') {
  document.body.dataset.theme = 'dark';
}

function updateThemeButton() {
  const isDark = document.body.dataset.theme === 'dark';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
  themeToggle.innerHTML = isDark
    ? '<span class="theme-icon" aria-hidden="true">☀</span><span class="theme-label">Light mode</span>'
    : '<span class="theme-icon" aria-hidden="true">☾</span><span class="theme-label">Dark mode</span>';
}

updateThemeButton();
themeToggle.addEventListener('click', () => {
  const isDark = document.body.dataset.theme !== 'dark';
  document.body.dataset.theme = isDark ? 'dark' : 'light';
  localStorage.setItem('nasser-cv-theme', isDark ? 'dark' : 'light');
  updateThemeButton();
});
