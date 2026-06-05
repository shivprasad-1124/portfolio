const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
const navLinks = siteNav.querySelectorAll('a');

navToggle.addEventListener('click', () => {
  siteNav.classList.toggle('show');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('show');
  });
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 760) {
    siteNav.classList.remove('show');
  }
});
