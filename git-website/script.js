// Simple mobile nav toggle
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
if(navToggle){
  navToggle.addEventListener('click', ()=>{
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    if(siteNav.style.display === 'block'){
      siteNav.style.display = '';
    } else {
      siteNav.style.display = 'block';
    }
  });
}
// Simple behavior: close mobile nav when a nav link is clicked
if(siteNav){
  siteNav.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>{
    if(window.innerWidth < 760){
      siteNav.style.display = '';
      navToggle.setAttribute('aria-expanded','false');
    }
  }));
}