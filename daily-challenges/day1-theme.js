const THEME_KEY = 'theme';
const toggle = document.getElementById('toggle');

function applyTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
}

const saved = localStorage.getItem(THEME_KEY) || 'light';
applyTheme(saved);

toggle.addEventListener('click', () => {
  const current = localStorage.getItem(THEME_KEY) || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});