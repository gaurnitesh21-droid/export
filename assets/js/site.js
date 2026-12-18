(()=>{'use strict';const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>Array.from(p.querySelectorAll(s)),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;const header=$('.site-header'),progress=$('.scroll-progress'),back=$('.back-to-top'),menu=$('.menu-toggle'),mobile=$('.mobile-menu');
const onScroll=()=>{const y=scrollY;header?.classList.toggle('is-scrolled',y>42);back?.classList.toggle('show',y>420);if(progress)progress.style.width=y/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100+'%'};addEventListener('scroll',onScroll,{passive:true});onScroll();
if('IntersectionObserver'in window&&!reduce){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.08});$$('.reveal').forEach(el=>io.observe(el))}else{$$('.reveal').forEach(el=>el.classList.add('visible'))}
$('.hero')?.classList.add('loaded');const setMobile=open=>{mobile?.classList.toggle('open',open);menu?.setAttribute('aria-expanded',String(open));menu?.setAttribute('aria-label',open?'Close menu':'Open menu');if(menu)menu.textContent=open?'×':'☰';document.body.classList.toggle('lock',open)};
menu?.addEventListener('click',()=>setMobile(!mobile?.classList.contains('open')));$$('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>setMobile(false)));back?.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'instant':'smooth'}));
$$('.product-toolbar').forEach(toolbar=>{$$('.filter-btn',toolbar).forEach(btn=>btn.addEventListener('click',()=>{const v=btn.dataset.filter;$$('.filter-btn',toolbar).forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn))});const grid=toolbar.nextElementSibling;if(grid)$$('.catalog-card',grid).forEach(card=>{card.hidden=!(v==='all'||card.dataset.category===v)})}))});
const backdrop=$('.drawer-backdrop'),drawer=$('.quote-drawer');let lastFocus=null;
const openDrawer=product=>{if(!drawer)return;lastFocus=document.activeElement;backdrop?.classList.add('open');drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');document.body.classList.add('lock');if(product){const sel=$('[name="product"]',drawer);if(sel){if(!Array.from(sel.options).some(x=>x.value===product)){const o=document.createElement('option');o.value=product;o.textContent=product;sel.appendChild(o)}sel.value=product}}$('.close-btn',drawer)?.focus()};
const closeDrawer=()=>{backdrop?.classList.remove('open');drawer?.classList.remove('open');drawer?.setAttribute('aria-hidden','true');document.body.classList.remove('lock');lastFocus?.focus?.()};
$$('[data-quote]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();openDrawer(el.dataset.quote||'')}));$('.close-btn',drawer)?.addEventListener('click',closeDrawer);backdrop?.addEventListener('click',closeDrawer);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDrawer();setMobile(false)}if(e.key==='Tab'&&drawer?.classList.contains('open')){const nodes=$$('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled])',drawer);if(nodes.length){const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}});
const createMessage=form=>{const d=new FormData(form),v=k=>(d.get(k)||'').toString().trim();return ['Hello Prime Reach Exporters,','I would like to discuss joint venture manufacturing and request an export quotation.','',`Name: ${v('name')||'Not specified'}`,`Company: ${v('company')||'Not specified'}`,`Email: ${v('email')||'Not specified'}`,`Phone / WhatsApp: ${v('phone')||'Not specified'}`,`Country: ${v('country')||'Not specified'}`,`Product: ${v('product')||'Not specified'}`,`Quantity: ${v('quantity')||'To discuss'}`,`Destination port: ${v('port')||'To discuss'}`,`Requirements: ${v('message')||'Please share your details.'}`,'','Please advise available specifications, commercial terms and quotation.'].join('\n')};
const enquiryForms=$$('form.enquiry-form');
const turnstileReady=enquiryForms.length?new Promise((resolve,reject)=>{
  const ready=()=>{if(window.turnstile&&typeof window.turnstile.render==='function'){clearTimeout(timer);resolve(window.turnstile)}else{clearTimeout(timer);reject(new Error('Turnstile API unavailable'))}};
  const timer=setTimeout(()=>reject(new Error('Turnstile loading timed out')),15000);
  if(window.turnstile&&typeof window.turnstile.render==='function'){ready();return}
  window.preTurnstileReady=ready;
  const script=document.createElement('script');
  script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?onload=preTurnstileReady&render=explicit';
  script.async=true;
  script.onerror=()=>{clearTimeout(timer);reject(new Error('Turnstile script blocked or unavailable'))};
  document.head.append(script);
}):Promise.resolve(null);
enquiryForms.forEach(form=>{const note=$('.form-feedback',form),valid=()=>form.reportValidity();
const endpoint='https://script.google.com/macros/s/AKfycbwfIBXwVs5FUfMhipVooH9-yfcNxEiwKdDGYs2IwAB9XcG3ud2RxeIc7998mFo4rYfrhw/exec';
form.method='post';form.action=endpoint;
const grid=$('.field-grid',form),actions=$('.form-actions',form),product=$('[name="product"]',form);
if(product&&!Array.from(product.options).some(o=>o.value==='Flour Mill Machinery')){const opt=new Option('Flour Mill Machinery','Flour Mill Machinery');product.add(opt,product.options[1]||null)}
if(grid&&!$('[name="phone"]',form)){const field=document.createElement('div');field.className='field';const id='phone-enquiry-'+Array.from(document.querySelectorAll('form.enquiry-form')).indexOf(form);const label=document.createElement('label');label.htmlFor=id;label.textContent='Phone / WhatsApp (with country code)';const input=document.createElement('input');input.id=id;input.name='phone';input.type='tel';input.autocomplete='tel';input.placeholder='+91 98765 43210';input.maxLength=40;field.append(label,input);const country=$('[name="country"]',form)?.closest('.field');if(country)country.before(field);else grid.append(field)}
const trap=document.createElement('div');trap.hidden=true;trap.setAttribute('aria-hidden','true');const honeypot=document.createElement('input');honeypot.name='website_confirm';honeypot.tabIndex=-1;honeypot.autocomplete='off';trap.append(honeypot);form.append(trap);
const submit=document.createElement('button');submit.type='submit';submit.className='btn btn-dark';submit.style.background='#d8b573';submit.style.color='#092b30';submit.textContent='Submit Enquiry →';if(actions)actions.prepend(submit);else form.append(submit);
const challenge=document.createElement('div');challenge.style.margin='12px 0';challenge.style.maxWidth='100%';
challenge.style.minHeight='65px';if(actions)actions.before(challenge);else form.insertBefore(challenge,submit);
const tokenField=document.createElement('input');tokenField.type='hidden';tokenField.name='cf-turnstile-response';form.append(tokenField);
let widgetId=null;
const status=document.createElement('p');status.style.fontSize='13px';status.setAttribute('role','status');status.textContent='Loading security check…';challenge.before(status);
const clearChallenge=()=>{tokenField.value='';};
const showError=message=>{clearChallenge();status.textContent=message;};
const drawerForm=form.closest('.quote-drawer');
turnstileReady.then(ts=>{
  const render=()=>{
    if(widgetId!==null)return;
    if(drawerForm&&!drawerForm.classList.contains('open'))return;
    try{
      widgetId=ts.render(challenge,{sitekey:'0x4AAAAAAG1nduUx4XOteVEB',action:'website_enquiry',size:'normal',theme:'light',appearance:'always','response-field':false,callback:token=>{tokenField.value=token;status.textContent='Security check complete.';if(note)note.textContent='';},'expired-callback':()=>{clearChallenge();status.textContent='Security check expired. Refreshing…';if(widgetId!==null)ts.reset(widgetId);},'timeout-callback':()=>showError('Security check timed out. Please reload the page.'),'error-callback':code=>{showError('Security check unavailable (code '+String(code)+'). Please reload or use WhatsApp or email.');}});
      if(!tokenField.value)status.textContent='Complete the security check below.';
    }catch(err){showError('Security widget could not render. Please reload or use WhatsApp or email.');console.error('Turnstile render error',err);}
  };
  if(drawerForm){const observer=new MutationObserver(render);observer.observe(drawerForm,{attributes:true,attributeFilter:['class']});}
  render();
}).catch(err=>{showError('Security check could not load. Please allow Cloudflare challenges and reload, or use WhatsApp or email.');console.error(err);});
window.addEventListener('pageshow',e=>{if(e.persisted&&widgetId!==null){clearChallenge();status.textContent='Refreshing security check…';window.turnstile?.reset(widgetId);}});
const privacy=$('.form-note',form);if(privacy){privacy.textContent='By submitting, you agree that Prime Reach Exporters may store your enquiry details and contact you regarding your requirements. See our ';const link=document.createElement('a');link.href='privacy.html';link.textContent='Privacy Policy';privacy.append(link,'. WhatsApp and email remain optional contact methods.');}
form.addEventListener('submit',e=>{if(!valid()){e.preventDefault();return}if(submit.disabled){e.preventDefault();return}if(!tokenField.value){e.preventDefault();if(note)note.textContent='Please complete the security check before submitting.';return}submit.disabled=true;submit.textContent='Submitting…';if(note)note.textContent='Submitting your enquiry. Please wait for the confirmation page.';window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'enquiry_submit_attempt',form_location:form.closest('.quote-drawer')?'quote_drawer':'contact_page'});});
window.addEventListener('pageshow',()=>{submit.disabled=false;submit.textContent='Submit Enquiry →';if(note)note.textContent='';});

$('[data-action="whatsapp"]',form)?.addEventListener('click',()=>{if(!valid())return;window.open('https://wa.me/919694681337?text='+encodeURIComponent(createMessage(form)),'_blank','noopener,noreferrer');if(note)note.textContent='WhatsApp opened with your enquiry. Press Send there to complete it.'});
$('[data-action="copy"]',form)?.addEventListener('click',async()=>{if(!valid())return;try{await navigator.clipboard.writeText(createMessage(form));if(note)note.textContent='Enquiry copied.'}catch{if(note)note.textContent='Copy unavailable in this browser; use WhatsApp instead.'}});
$('[data-action="email"]',form)?.addEventListener('click',()=>{if(!valid())return;location.href='mailto:sales@primereachexporters.in?subject='+encodeURIComponent('Export Enquiry | Prime Reach Exporters')+'&body='+encodeURIComponent(createMessage(form));if(note)note.textContent='Email draft addressed to sales@primereachexporters.in. Review and send it from your mail app.'})});
})();
