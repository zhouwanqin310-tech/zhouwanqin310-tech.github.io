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
const all = document.querySelector('#all');
if (all) {
  const expand = () => { if(location.hash === '#all') all.open = true; };
  expand();
  window.addEventListener('hashchange', expand);
  document.querySelector('[href="#all"]').onclick = () => all.open = true;
  const links = [...document.querySelectorAll('.mast nav a[href*="#"]')];
  function update() {
    const active = links.filter(a => document.querySelector(a.hash).getBoundingClientRect().top < 150).pop() || links[0];
    links.forEach(a => a.classList.toggle('active', a === active));
  }
  window.addEventListener('scroll', update, {passive:true});
  update();
}
