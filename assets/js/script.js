// Small helper: smooth scroll for header nav
document.querySelectorAll('header nav a').forEach(a=>{
  a.addEventListener('click', e=>{ e.preventDefault(); document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'}); });
});