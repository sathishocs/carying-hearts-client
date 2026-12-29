document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('is-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
window.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const reveals=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window){
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');revealObserver.unobserve(e.target);}}),{rootMargin:'0px 0px -28px 0px',threshold:.06});
 reveals.forEach(e=>revealObserver.observe(e));
 const sectionObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){const href=e.target.id==='main'?'#top':'#'+e.target.id;nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')===href));}}),{rootMargin:'-16% 0px -62% 0px'});
 document.querySelectorAll('#about,#services,#how-it-works,#faq').forEach(e=>sectionObserver.observe(e));
}else reveals.forEach(e=>e.classList.add('is-visible'));
window.addEventListener('scroll',()=>{if(window.scrollY<200){nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#top'));}},{passive:true});
document.getElementById('year').textContent=new Date().getFullYear();
