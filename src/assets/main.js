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
