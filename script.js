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
const select=document.getElementById('service-select');
document.querySelectorAll('[data-service]').forEach(btn=>btn.addEventListener('click',()=>{select.value=btn.dataset.service;document.getElementById('enquire').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});setTimeout(()=>select.focus({preventScroll:true}),450);}));
const dialog=document.getElementById('preview-dialog');
const preview=document.getElementById('enquiry-preview');
const status=document.getElementById('copy-status');
document.getElementById('care-form').addEventListener('submit',e=>{
  e.preventDefault();
  const data=new FormData(e.currentTarget);
  preview.textContent=['Hello Caring Hearts, I would like to enquire about home care.','', 'Name: '+data.get('name'),'Phone: '+data.get('phone'),'Service: '+data.get('service'),'Location: '+data.get('location'),'Preferred schedule: '+(data.get('schedule')||'To be discussed')].join('\n');
  status.textContent='';
  dialog.showModal();
});
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
document.getElementById('copy-enquiry').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(preview.textContent);status.textContent='Enquiry copied.'}catch{const range=document.createRange();range.selectNodeContents(preview);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);status.textContent='Text selected — use your device’s Copy command.';}});
document.getElementById('year').textContent=new Date().getFullYear();
