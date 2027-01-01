const template = document.getElementById('service');

for (const [category, services] of Object.entries(window.HUB_CONFIG)) {
  const grid = document.getElementById(category);
  for (const service of services) {
    const card = template.content.cloneNode(true);
    card.querySelector('a').href = service.url;
    card.querySelector('img').src = 'assets/logos/' + service.logo;
    card.querySelector('h3').textContent = service.title;
    card.querySelector('p').textContent = service.description;
    grid.append(card);
  }
}

document.getElementById('year').textContent = new Date().getFullYear();

const root = document.documentElement;
const toggle = document.querySelector('.theme-toggle');

function updateThemeLabel() {
  const label = root.dataset.theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
  toggle.setAttribute('aria-label', label);
  toggle.title = label;
}

updateThemeLabel();
toggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  updateThemeLabel();
  try {
    localStorage.setItem('guacamole_hub_theme', root.dataset.theme);
  } catch { /* El tema sigue funcionando durante esta visita. */ }
});
