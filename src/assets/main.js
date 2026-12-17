document.querySelector('[data-print]')?.addEventListener('click', () => window.print());
const languageLink = document.querySelector('[data-language-switch]');
if (languageLink) {
  // A language switch on the homepage preserves its current section anchor.
  const updateLanguageLink = () => {
    const target = new URL(languageLink.href);
    if (['/', '/en/'].includes(location.pathname) && ['/', '/en/'].includes(target.pathname)) {
      target.hash = location.hash;
      languageLink.href = target.pathname + target.hash;
    }
  };
  updateLanguageLink();
  window.addEventListener('hashchange', updateLanguageLink);
}

const theme = document.querySelector('#theme');
function setTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', String(dark));
}
setTheme(localStorage.getItem('theme') === 'dark');
theme.onclick = () => {
  setTheme(!document.documentElement.classList.contains('dark'));
  localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
};
const panels = [...document.querySelectorAll('.right > section')];
if (panels.length) {
  const links = [...document.querySelectorAll('.mast nav a')];
  function showPanel() {
    const requested = location.hash.slice(1);
    const id = requested === 'all' ? 'publications' :
      panels.some(p => p.id === requested) ? requested : 'about';
    panels.forEach(panel => panel.hidden = panel.id !== id);
    links.forEach(link => {
      const current = link.hash === '#' + id;
      link.classList.toggle('active', current);
      if (current) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    document.querySelector('.right').classList.add('ready');
    window.scrollTo({top:0,behavior:'instant'});
  }
  window.addEventListener('hashchange', showPanel);
  showPanel();
}
