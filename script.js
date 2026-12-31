//Script js
document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
// Contact and WhatsApp integration settings. The form shares the enquiry directly through WhatsApp.
const contactConfig = { phone: '+919087890800', whatsapp: '+919087890800', email: 'caringhearts104@gmail.com', office: '11/327-2, Calicut Road, Gudalur, The Nilgiris - 643212, Tamil Nadu - India' };
const locationOptions = ['Tamil Nadu', 'Kerala', 'Karnataka', 'Puducherry'];
const whatsappIntegration = { enabled: true, number: contactConfig.whatsapp };
document.querySelector('#location-list').replaceChildren(...locationOptions.map(location=>{const item=document.createElement('span');item.textContent=location;return item;}));
function closeMenu(){nav.classList.remove('is-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
window.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const reveals=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window){
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');revealObserver.unobserve(e.target);}}),{rootMargin:'0px 0px -28px 0px',threshold:.06});
 reveals.forEach(e=>revealObserver.observe(e));
 const sectionObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){const href=e.target.id==='main'?'#top':'#'+e.target.id;nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')===href));}}),{rootMargin:'-16% 0px -62% 0px'});
 document.querySelectorAll('#about,#services,#specialized,#elderly-program,#faq,#enquire').forEach(e=>sectionObserver.observe(e));
}else reveals.forEach(e=>e.classList.add('is-visible'));
window.addEventListener('scroll',()=>{if(window.scrollY<200){nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#top'));}},{passive:true});
document.getElementById('year').textContent=new Date().getFullYear();

const form=document.querySelector('#enquiry-form');
const serviceSelect=document.querySelector('#service-select');
document.querySelectorAll('[data-service]').forEach(button=>button.addEventListener('click',()=>{
 const aliases={'Doctor Home Visit':'Doctor on Call','Sample Collection':'Blood Sample Collection','Medical Equipment':'Medical Equipment Rental and Sales','Post-Surgery Care':'Post-operative Care','Mother & Baby Care':'Mother and Baby Care'};
 const wanted=aliases[button.dataset.service]||button.dataset.service;
 const option=[...serviceSelect.options].find(item=>item.text===wanted||item.value===wanted);
 if(option)serviceSelect.value=option.value||option.text;
 document.querySelector('#enquire').scrollIntoView({behavior:'smooth'});
 setTimeout(()=>serviceSelect.focus(),450);
}));
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const values = new FormData(form);
  const message = [
    "Hello Caring Hearts, I would like to enquire about home care.",
    "Name: " + values.get("name"),
    "Mobile: " + values.get("mobile"),
    "Location: " + values.get("location"),
    "Service: " + values.get("service"),
    "Preferred duration: " + values.get("duration")
  ].join("\n");
  const whatsappUrl = "https://wa.me/" + whatsappIntegration.number.replace(/\D/g, "") + "?text=" + encodeURIComponent(message);
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
document.querySelectorAll('.preview-dialog .dialog-close').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
document.querySelectorAll('[data-policy]').forEach(button=>button.addEventListener('click',()=>{
 const policy=button.dataset.policy;
 document.querySelector('#policy-title').textContent=policy==='privacy'?'Privacy Policy (Draft)':'Terms and Conditions (Draft)';
 document.querySelector('#policy-copy').textContent=policy==='privacy'?'This draft explains that the enquiry form opens WhatsApp with the details entered by the visitor. This static website does not store submitted details. Final privacy terms require client approval.':'This draft describes an informational home nursing services website. Service availability, clinical suitability, staffing and pricing must be confirmed directly before arrangements are made. The enquiry form opens WhatsApp with the details entered by the visitor and does not store information. Final terms require client approval.';
 document.querySelector('#policy-dialog').showModal();
}));
// Contact settings and WhatsApp integration configuration are kept together for future updates.
