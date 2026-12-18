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
const dialRegions='AD:376 AE:971 AF:93 AG:1 AI:1 AL:355 AM:374 AO:244 AR:54 AS:1 AT:43 AU:61 AW:297 AX:358 AZ:994 BA:387 BB:1 BD:880 BE:32 BF:226 BG:359 BH:973 BI:257 BJ:229 BL:590 BM:1 BN:673 BO:591 BQ:599 BR:55 BS:1 BT:975 BW:267 BY:375 BZ:501 CA:1 CC:61 CD:243 CF:236 CG:242 CH:41 CI:225 CK:682 CL:56 CM:237 CN:86 CO:57 CR:506 CU:53 CV:238 CW:599 CX:61 CY:357 CZ:420 DE:49 DJ:253 DK:45 DM:1 DO:1 DZ:213 EC:593 EE:372 EG:20 EH:212 ER:291 ES:34 ET:251 FI:358 FJ:679 FK:500 FM:691 FO:298 FR:33 GA:241 GB:44 GD:1 GE:995 GF:594 GG:44 GH:233 GI:350 GL:299 GM:220 GN:224 GP:590 GQ:240 GR:30 GT:502 GU:1 GW:245 GY:592 HK:852 HN:504 HR:385 HT:509 HU:36 ID:62 IE:353 IL:972 IM:44 IN:91 IO:246 IQ:964 IR:98 IS:354 IT:39 JE:44 JM:1 JO:962 JP:81 KE:254 KG:996 KH:855 KI:686 KM:269 KN:1 KP:850 KR:82 KW:965 KY:1 KZ:7 LA:856 LB:961 LC:1 LI:423 LK:94 LR:231 LS:266 LT:370 LU:352 LV:371 LY:218 MA:212 MC:377 MD:373 ME:382 MF:590 MG:261 MH:692 MK:389 ML:223 MM:95 MN:976 MO:853 MP:1 MQ:596 MR:222 MS:1 MT:356 MU:230 MV:960 MW:265 MX:52 MY:60 MZ:258 NA:264 NC:687 NE:227 NF:672 NG:234 NI:505 NL:31 NO:47 NP:977 NR:674 NU:683 NZ:64 OM:968 PA:507 PE:51 PF:689 PG:675 PH:63 PK:92 PL:48 PM:508 PN:64 PR:1 PS:970 PT:351 PW:680 PY:595 QA:974 RE:262 RO:40 RS:381 RU:7 RW:250 SA:966 SB:677 SC:248 SD:249 SE:46 SG:65 SH:290 SI:386 SJ:47 SK:421 SL:232 SM:378 SN:221 SO:252 SR:597 SS:211 ST:239 SV:503 SX:1 SY:963 SZ:268 TC:1 TD:235 TG:228 TH:66 TJ:992 TK:690 TL:670 TM:993 TN:216 TO:676 TR:90 TT:1 TV:688 TW:886 TZ:255 UA:380 UG:256 US:1 UY:598 UZ:998 VA:39 VC:1 VE:58 VG:1 VI:1 VN:84 VU:678 WF:681 WS:685 XK:383 YE:967 YT:262 ZA:27 ZM:260 ZW:263'.split(' ').map(item=>item.split(':'));
const regionNames=typeof Intl.DisplayNames==='function'?new Intl.DisplayNames(['en'],{type:'region'}):null;
const regionName=iso=>regionNames?.of(iso)||iso;
const flag=iso=>String.fromCodePoint(...Array.from(iso,c=>127397+c.charCodeAt(0)));
const countries=dialRegions.map(([iso,dial])=>({iso,dial:'+'+dial,name:regionName(iso)})).sort((a,b)=>a.name.localeCompare(b.name,'en'));
const destinationRegions=[...countries,...'AQ BV GS HM TF UM'.split(' ').map(iso=>({iso,name:regionName(iso)}))].sort((a,b)=>a.name.localeCompare(b.name,'en'));
const searchStyle=document.createElement('style');
searchStyle.textContent='.pre-country-search{position:relative;min-width:0}.pre-country-search input{width:100%;box-sizing:border-box}.pre-country-results{position:absolute;top:100%;left:0;right:0;z-index:60;background:#fff;border:1px solid #c4cec5;box-shadow:0 8px 24px #092b3026;max-height:230px;overflow:auto;margin:3px 0 0;padding:4px;list-style:none}.pre-country-results[hidden]{display:none!important}.pre-country-results li{padding:10px 9px;cursor:pointer;color:#092b30;font-size:13px;line-height:1.4;overflow-wrap:anywhere}.pre-country-results li[aria-selected=true],.pre-country-results li:hover{background:#eaf1ec}.pre-country-results .pre-empty{cursor:default;color:#657571}.pre-country-search:focus-within{z-index:61}';
document.head.append(searchStyle);
const normalizeCountry=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const aliases={US:'usa united states of america',GB:'uk great britain england',AE:'uae emirates',IN:'bharat',CZ:'czech republic',TR:'turkey',CI:'ivory coast',KR:'south korea',KP:'north korea',TZ:'tanzania',VN:'vietnam',CD:'drc congo kinshasa',CG:'congo brazzaville'};
const makeCountrySearch=(input,items,withDial,onChange)=>{
  const wrap=document.createElement('div');wrap.className='pre-country-search';
  const list=document.createElement('ul');list.id=input.id+'-suggestions';list.className='pre-country-results';list.hidden=true;list.setAttribute('role','listbox');
  input.type='text';input.autocomplete='off';input.spellcheck=false;input.setAttribute('role','combobox');input.setAttribute('aria-autocomplete','list');input.setAttribute('aria-controls',list.id);input.setAttribute('aria-expanded','false');
  input.replaceWith(wrap);wrap.append(input,list);
  let selected=null,results=[],active=-1;
  const label=c=>flag(c.iso)+' '+(withDial?c.dial+' — ':'')+c.name;
  const close=()=>{list.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');active=-1;};
  const highlight=i=>{active=i;Array.from(list.children).forEach((el,k)=>el.setAttribute('aria-selected',String(k===i)));if(i>=0&&list.children[i]){input.setAttribute('aria-activedescendant',list.children[i].id);list.children[i].scrollIntoView({block:'nearest'});}else input.removeAttribute('aria-activedescendant');};
  const choose=c=>{selected=c;input.value=label(c);close();onChange();};
  const render=()=>{
    const q=normalizeCountry(input.value);
    if(!q||selected){close();return;}
    const digits=q.replace(/^\+/,'');
    const numeric=withDial&&/^\+?\d+$/.test(q);
    const matches=items.map(c=>{const name=normalizeCountry(c.name),alias=aliases[c.iso]||'',iso=c.iso.toLowerCase(),dial=c.dial||'';let rank=99;
      if(numeric){if(dial.slice(1)===digits)rank=0;else if(dial.slice(1).startsWith(digits))rank=1;}
      else if(name===q||iso===q)rank=0;else if(name.startsWith(q)||alias.split(' ').some(a=>a.startsWith(q)))rank=1;else if(normalizeCountry(label(c)+' '+alias+' '+iso).includes(q))rank=2;
      return {c,rank};}).filter(x=>x.rank<99).sort((a,b)=>a.rank-b.rank);
    results=matches.map(x=>x.c);list.replaceChildren();active=-1;input.removeAttribute('aria-activedescendant');
    if(!results.length){const li=document.createElement('li');li.className='pre-empty';li.setAttribute('role','presentation');li.textContent='No matching country';list.append(li);}
    results.forEach((c,i)=>{const li=document.createElement('li');li.id=list.id+'-'+i;li.setAttribute('role','option');li.setAttribute('aria-selected','false');li.textContent=label(c);li.addEventListener('mousedown',e=>e.preventDefault());li.addEventListener('click',()=>choose(c));list.append(li);});
    list.hidden=false;input.setAttribute('aria-expanded','true');
  };
  input.addEventListener('input',()=>{selected=null;onChange();render();});
  input.addEventListener('focus',render);
  input.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==input)close();},150));
  input.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!list.hidden){e.preventDefault();e.stopPropagation();close();return;}
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(list.hidden)render();if(results.length&&!list.hidden){e.preventDefault();highlight(e.key==='ArrowDown'?Math.min(active+1,results.length-1):active<0?results.length-1:Math.max(active-1,0));}return;}
    if(e.key==='Enter'&&!list.hidden){e.preventDefault();if(active>=0&&results[active])choose(results[active]);}
  });
  return {get:()=>selected&&input.value===label(selected)?selected:null,reset:()=>{selected=null;input.value='';close();}};
};
const setupInternationalFields=(form,grid)=>{
  if(!grid||form.querySelector('[name="phone"]'))return ()=>{};
  const uid='phone-enquiry-'+enquiryForms.indexOf(form);
  const makeField=(labelText,control)=>{const field=document.createElement('div');field.className='field';field.style.minWidth='0';const label=document.createElement('label');label.htmlFor=control.id;label.textContent=labelText;field.append(label,control);return field;};
  const old=form.querySelector('[name="country"]');
  const countryField=old?.closest('.field');
  const countryValue=document.createElement('input');countryValue.type='hidden';countryValue.name='country';form.append(countryValue);
  const destination=document.createElement('input');destination.id=old?.id||uid+'-destination';destination.required=true;destination.placeholder='Type country name';if(old)old.replaceWith(destination);else grid.append(makeField('Destination country *',destination));
  const code=document.createElement('input');code.id=uid+'-code';code.placeholder='Type country or +code';
  const number=document.createElement('input');number.id=uid+'-number';number.type='tel';number.inputMode='tel';number.autocomplete='tel-national';number.placeholder='Number without country code';number.maxLength=24;
  const hidden=document.createElement('input');hidden.type='hidden';hidden.name='phone';form.append(hidden);
  const codeField=makeField('Country calling code',code),numberField=makeField('Mobile / WhatsApp number',number);
  if(countryField)countryField.before(codeField,numberField);else grid.append(codeField,numberField);
  const codeSearch=makeCountrySearch(code,countries,true,()=>sync());
  const destinationSearch=makeCountrySearch(destination,destinationRegions,false,()=>sync());
  const sync=()=>{
    const raw=number.value.trim(),digits=raw.replace(/[\s().-]/g,''),dial=codeSearch.get()?.dial||'';
    const validNumber=/^\d{4,15}$/.test(digits)&&dial.length-1+digits.length<=15;
    code.setCustomValidity((raw||code.value.trim())&&!dial?'Select a country calling code from the suggestions.':'');
    number.setCustomValidity(raw&&!validNumber?'Enter your national number without the country code (digits, spaces or hyphens only).':!raw&&dial?'Enter your mobile number or clear the calling code.':'');
    const dest=destinationSearch.get();destination.setCustomValidity(!dest?'Select a destination country from the suggestions.':'');
    countryValue.value=dest?.name||'';
    hidden.value=raw&&dial&&validNumber?dial+digits:'';
  };
  number.addEventListener('input',sync);number.addEventListener('change',sync);
  code.addEventListener('change',sync);destination.addEventListener('change',sync);
  form.addEventListener('reset',()=>setTimeout(()=>{codeSearch.reset();destinationSearch.reset();sync();},0));window.addEventListener('pageshow',sync);
  form.addEventListener('formdata',e=>{sync();e.formData.set('phone',hidden.value);e.formData.set('country',countryValue.value);});
  sync();return sync;
};

// Load the challenge only after a visitor interacts with an enquiry form.
let turnstileLoad=null,turnstileLoadId=0;
const loadTurnstile=()=>{
  if(window.turnstile&&typeof window.turnstile.render==='function')return Promise.resolve(window.turnstile);
  if(turnstileLoad)return turnstileLoad;
  turnstileLoad=new Promise((resolve,reject)=>{
    const callback='preTurnstileReady'+(++turnstileLoadId),script=document.createElement('script');
    let settled=false;
    const finish=(error)=>{if(settled)return;settled=true;clearTimeout(timer);delete window[callback];script.onerror=null;if(error){script.remove();reject(error)}else resolve(window.turnstile)};
    const timer=setTimeout(()=>finish(new Error('Turnstile loading timed out')),15000);
    window[callback]=()=>finish(window.turnstile&&typeof window.turnstile.render==='function'?null:new Error('Turnstile API unavailable'));
    script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?onload='+callback+'&render=explicit';script.async=true;
    script.onerror=()=>finish(new Error('Turnstile script blocked or unavailable'));document.head.append(script);
  }).catch(err=>{turnstileLoad=null;throw err});
  return turnstileLoad;
};
enquiryForms.forEach(form=>{const note=$('.form-feedback',form),valid=()=>{syncPhone();return form.reportValidity()};
const endpoint='https://script.google.com/macros/s/AKfycbwfIBXwVs5FUfMhipVooH9-yfcNxEiwKdDGYs2IwAB9XcG3ud2RxeIc7998mFo4rYfrhw/exec';
form.method='post';form.action=endpoint;
const grid=$('.field-grid',form),actions=$('.form-actions',form),product=$('[name="product"]',form);
if(product&&!Array.from(product.options).some(o=>o.value==='Flour Mill Machinery')){const opt=new Option('Flour Mill Machinery','Flour Mill Machinery');product.add(opt,product.options[1]||null)}
const syncPhone=setupInternationalFields(form,grid);
const trap=document.createElement('div');trap.hidden=true;trap.setAttribute('aria-hidden','true');const honeypot=document.createElement('input');honeypot.name='website_confirm';honeypot.tabIndex=-1;honeypot.autocomplete='off';trap.append(honeypot);form.append(trap);
const submit=document.createElement('button');submit.type='submit';submit.className='btn btn-dark';submit.style.background='#d8b573';submit.style.color='#092b30';submit.textContent='Submit Enquiry →';if(actions)actions.prepend(submit);else form.append(submit);
const security=document.createElement('div');security.style.cssText='margin:16px 0;padding:12px;border:1px solid #dce5df;border-radius:8px;min-width:0';
const status=document.createElement('p');status.style.cssText='font-size:13px;margin:0 0 8px;line-height:1.5';status.setAttribute('role','status');status.setAttribute('aria-live','polite');status.textContent='Security check will start when you begin filling in your enquiry.';
const challenge=document.createElement('div');challenge.style.cssText='max-width:100%;margin:8px 0';challenge.hidden=true;
const retry=document.createElement('button');retry.type='button';retry.className='btn btn-outline';retry.textContent='Retry verification';retry.hidden=true;retry.style.cssText='font-size:13px;margin:4px 0';
const fallback=document.createElement('div');fallback.hidden=true;fallback.style.cssText='font-size:13px;line-height:1.6;margin-top:10px';
const fallbackText=document.createElement('p');fallbackText.textContent='Having trouble? Send your enquiry directly instead. Your form details will be included in the message.';fallbackText.style.margin='0 0 6px';
const wa=document.createElement('a');wa.href='https://wa.me/919694681337';wa.target='_blank';wa.rel='noopener noreferrer';wa.textContent='WhatsApp us';wa.style.cssText='text-decoration:underline;margin-right:16px';
const mail=document.createElement('a');mail.href='mailto:sales@primereachexporters.in';mail.textContent='Email us';mail.style.textDecoration='underline';
wa.addEventListener('click',()=>{syncPhone();wa.href='https://wa.me/919694681337?text='+encodeURIComponent(createMessage(form))});
mail.addEventListener('click',()=>{syncPhone();mail.href='mailto:sales@primereachexporters.in?subject='+encodeURIComponent('Export Enquiry | Prime Reach Exporters')+'&body='+encodeURIComponent(createMessage(form))});
fallback.append(fallbackText,wa,mail);security.append(status,challenge,retry,fallback);if(actions)actions.before(security);else form.insertBefore(security,submit);
const tokenField=document.createElement('input');tokenField.type='hidden';tokenField.name='cf-turnstile-response';form.append(tokenField);
const drawerForm=form.closest('.quote-drawer'),visible=()=>!drawerForm||drawerForm.classList.contains('open');
let widgetId=null,api=null,phase='idle',generation=0,attempts=0,retryTimer=null,watchdog=null;
const MAX_RETRIES=2;
const clearTimers=()=>{clearTimeout(retryTimer);clearTimeout(watchdog);retryTimer=null;watchdog=null};
const discard=()=>{generation++;clearTimers();tokenField.value='';if(widgetId!==null){try{api?.remove(widgetId)}catch(err){console.warn('Turnstile cleanup',err)}widgetId=null}challenge.replaceChildren();challenge.hidden=true};
const fail=(message,gen,automatic=true)=>{
  if(gen!==generation)return;
  discard();fallback.hidden=false;retry.hidden=false;
  if(automatic&&attempts<MAX_RETRIES&&visible()){
    const delay=attempts===0?3000:8000;attempts++;phase='waiting';status.textContent=message+' Retrying automatically ('+attempts+'/'+MAX_RETRIES+')…';
    retryTimer=setTimeout(()=>{retryTimer=null;if(visible())start();else{phase='failed';status.textContent='Security check paused. Select Retry verification to continue.'}},delay);
  }else{phase='failed';status.textContent=message+' Select Retry verification or contact us directly.'}
};
const start=async()=>{
  if(!visible()||phase==='loading'||phase==='verifying'||phase==='verified')return;
  discard();const gen=generation;phase='loading';retry.hidden=true;status.textContent='Loading security check…';
  try{
    api=await loadTurnstile();if(gen!==generation)return;if(!visible()){phase='idle';status.textContent='Security check will start when you continue your enquiry.';return}
    phase='verifying';challenge.hidden=false;status.textContent='Verifying your browser. Please complete the challenge if prompted.';
    watchdog=setTimeout(()=>fail('Security check is taking too long.',gen),45000);
    const id=api.render(challenge,{sitekey:'0x4AAAAAAG1nduUx4XOteVEB',action:'website_enquiry',size:'flexible',theme:'light',appearance:'always','response-field':false,retry:'never','refresh-expired':'manual','refresh-timeout':'manual',
      callback:token=>{if(gen!==generation)return;clearTimers();tokenField.value=token;phase='verified';attempts=0;status.textContent='Security check complete. You can submit your enquiry.';retry.hidden=true;fallback.hidden=true;if(note)note.textContent=''},
      'expired-callback':()=>fail('Security check expired.',gen),
      'timeout-callback':()=>fail('Security check timed out.',gen),
      'error-callback':code=>{fail('Security check unavailable (code '+String(code)+').',gen);return true}
    });
    if(gen===generation)widgetId=id;else try{api.remove(id)}catch{}
  }catch(err){if(gen===generation){console.warn('Turnstile verification',err);fail('Security check could not load.',gen)}}
};
const begin=()=>{if(phase==='idle')start()};
form.addEventListener('focusin',e=>{if(e.target.matches('input:not([type=hidden]),select,textarea')&&!trap.contains(e.target))begin()});
form.addEventListener('input',e=>{if(!trap.contains(e.target))begin()});form.addEventListener('change',begin);
retry.addEventListener('click',()=>{discard();attempts=0;phase='idle';start()});
if(drawerForm){new MutationObserver(()=>{if(!visible()&&phase!=='idle'){discard();attempts=0;phase='idle';retry.hidden=true;fallback.hidden=true;status.textContent='Security check will start when you continue your enquiry.'}}).observe(drawerForm,{attributes:true,attributeFilter:['class']})}
window.addEventListener('pageshow',e=>{if(e.persisted&&phase!=='idle'){discard();attempts=0;phase='idle';retry.hidden=true;status.textContent='Security check will restart when you continue your enquiry.'}});
form.addEventListener('reset',()=>{discard();attempts=0;phase='idle';retry.hidden=true;fallback.hidden=true;status.textContent='Security check will start when you begin filling in your enquiry.'});
const privacy=$('.form-note',form);if(privacy){privacy.textContent='By submitting, you agree that Prime Reach Exporters may store your enquiry details and contact you regarding your requirements. See our ';const link=document.createElement('a');link.href='privacy.html';link.textContent='Privacy Policy';privacy.append(link,'. WhatsApp and email remain optional contact methods.');}
form.addEventListener('submit',e=>{if(!valid()){e.preventDefault();return}if(submit.disabled){e.preventDefault();return}if(!tokenField.value){e.preventDefault();begin();if(note)note.textContent='Please complete the security check before submitting, or use the contact alternatives.';security.scrollIntoView({block:'nearest',behavior:reduce?'instant':'smooth'});return}submit.disabled=true;submit.textContent='Submitting…';if(note)note.textContent='Submitting your enquiry. Please wait for the confirmation page.';window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'enquiry_submit_attempt',form_location:form.closest('.quote-drawer')?'quote_drawer':'contact_page'});});
window.addEventListener('pageshow',()=>{submit.disabled=false;submit.textContent='Submit Enquiry →';if(note)note.textContent='';});

$('[data-action="whatsapp"]',form)?.addEventListener('click',()=>{if(!valid())return;window.open('https://wa.me/919694681337?text='+encodeURIComponent(createMessage(form)),'_blank','noopener,noreferrer');if(note)note.textContent='WhatsApp opened with your enquiry. Press Send there to complete it.'});
$('[data-action="copy"]',form)?.addEventListener('click',async()=>{if(!valid())return;try{await navigator.clipboard.writeText(createMessage(form));if(note)note.textContent='Enquiry copied.'}catch{if(note)note.textContent='Copy unavailable in this browser; use WhatsApp instead.'}});
$('[data-action="email"]',form)?.addEventListener('click',()=>{if(!valid())return;location.href='mailto:sales@primereachexporters.in?subject='+encodeURIComponent('Export Enquiry | Prime Reach Exporters')+'&body='+encodeURIComponent(createMessage(form));if(note)note.textContent='Email draft addressed to sales@primereachexporters.in. Review and send it from your mail app.'})});
})();
