import {EMAIL, FORM_ENDPOINT, FORM_KEY} from './site.js';


const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector('header');
const menu = document.querySelector('.menu');
const mobile = document.querySelector('#mobile-nav');
function toggleMenu(open, restoreFocus = false) {
  menu.firstChild.textContent = open ? 'Close' : 'Menu';
  menu.setAttribute('aria-expanded', String(open));
  mobile.hidden = !open;
  header.querySelector('.head>.btn').inert=open;
  header.querySelector('.brand').inert=open;
  header.querySelector('.head nav').inert=open;
  if (open) header.querySelectorAll('.head details').forEach(d => d.open = false);
  document.body.style.overflow = open ? 'hidden' : '';
  document.querySelector('main').inert = open;
  document.querySelector('footer').inert = open;
  if (!open) mobile.querySelector('details').open=false;
  if (open) {mobile.querySelector('a').focus();mobile.scrollTop=0;}
  else if (restoreFocus) menu.focus();
}
menu.addEventListener('click', () => toggleMenu(mobile.hidden));
mobile.addEventListener('click', e => {if (e.target.closest('a')) toggleMenu(false);});
document.addEventListener('keydown', e => {
  if (mobile.hidden) return;
  if (e.key === 'Escape') toggleMenu(false, true);
  if (e.key !== 'Tab') return;
  const last = mobile.lastElementChild;
  if (e.shiftKey && document.activeElement === menu) { e.preventDefault(); last.focus(); }
  if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); menu.focus(); }
});
matchMedia('(min-width:1301px)').addEventListener('change', e => { if (e.matches) toggleMenu(false); });
function onScroll(){
  header.classList.toggle('solid', scrollY > 12);
  header.style.setProperty('--read',scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));
}
addEventListener('scroll',onScroll,{passive:true}); onScroll();
const form = document.querySelector('#membership');
function markRole() {
  document.querySelectorAll('button[data-role]').forEach(b=>{
    const selected = b.dataset.role === form.elements.role.value;
    b.classList.toggle('selected',selected);
    b.setAttribute('aria-pressed',String(selected));
  });
}
form?.elements.role.addEventListener('change', markRole);
document.addEventListener('click',e=>{
  const choice=e.target.closest('[data-role],[data-need]');
  if(!choice || !form)return;
  if(choice.dataset.role)form.elements.role.value=choice.dataset.role;
  if(choice.dataset.need)form.elements.need.value=choice.dataset.need;
  markRole();
});
markRole();
const clear = n=>Math.max(0,Math.min(1,n));
const ease = n=>1-(1-clear(n))**3;
let pending=false;
const opening=document.querySelector('.front');
const backdrop=document.querySelector('.depth');
const map=document.querySelector('.wheel');
const dots=map?[...map.querySelectorAll('li a')]:[];
const spokes=map?[...map.querySelectorAll('line')]:[];

const sketches=[...document.querySelectorAll('.pen svg:not(.lead svg),.swoop')];
sketches.forEach(s=>s.classList.add('draw'));
const drifts=[];
function enter(selector,x,y,delay=0){
  document.querySelectorAll(selector).forEach(el=>{
    el.classList.add('drift');
    drifts.push({el,x,y,delay});
  });
}
enter('.wing.give .wing-inner',-120,40);
enter('.wing.find .wing-inner',120,40);
enter('.women-discussion, .purpose, .summary>div:first-child, .session-layout>div, .contact-grid article:first-child',-120,40);
enter('.women-panel>div,.summary>div+div,.session-layout aside,.contact-grid article+article',120,40);
enter('.assembly .gathering',160,40);
enter('.assembly .part3',-140,105,.10);
enter('.assembly .part2',110,105,.18);
enter('.assembly .monogram',50,-70,.18);
enter('.about-grid>div:first-child',-94,30);
enter('.price-list article:first-child',-74,55);
enter('.price-list article:last-child',74,55);
enter('.sponsor-steps li,.profile-activities article,#benefits .benefit,.sp-brand',0,55);
enter('.pair .portrait-tile',-160,18);
enter('.pair i',160,18);
const gallery = document.querySelector('.assembly');
// Read stable parent positions rather than the transformed child.
const scenes = new Map();
for(const item of drifts){
  const anchor=item.el.parentElement;
  if(!scenes.has(anchor))scenes.set(anchor,[]);
  scenes.get(anchor).push(item);
}
function paint(){
  pending=false;
  const h=innerHeight;
  if(reduced.matches)return;
  const mobile=innerWidth<=740;
  if(opening){
    const progress=clear(scrollY/opening.offsetHeight);
    opening.style.setProperty('--travel',progress*(mobile?50:165)+'px');
    opening.style.setProperty('--zoom',1+.155*progress);
    opening.style.setProperty('--lift',-progress*65+'px');
    opening.style.setProperty('--alpha',1-clear((progress-.07)*1.6));
  }
  if(gallery){
    const rect=gallery.getBoundingClientRect();
    if(rect.top<h && rect.bottom>0){
      const t=clear((h-rect.top)/(.52*h));
      gallery.style.setProperty('--fan',t);
    }
  }
  if(backdrop){
    const r=backdrop.parentElement.getBoundingClientRect();
    const depth=clear((h-r.top)/(h+r.height))-.5;
    backdrop.style.setProperty('--depth',depth*r.height*.38+'px');
  }
  for(const [el,items] of scenes){
    const r=el.getBoundingClientRect();
    if(r.bottom<0 || r.top>h+100) continue;
    items.forEach(({el:node,x,y,delay},i)=>{
      const stagger=items.length>2?Math.min(i*.065,.27):0;
      const t=ease((h-r.top)/(Math.min(h*.62,Math.max(320,r.height*.85)))-delay-stagger);
      node.style.setProperty('--tx',x*(mobile?.25:1)*(1-t)+'px');
      node.style.setProperty('--ty',y*(1-t)+'px');
      node.style.setProperty('--alpha',.24+t*.76);
    });
  }
  for(const svg of sketches){
    const r=svg.getBoundingClientRect();
    if(r.top<=h+60 && r.bottom>0)svg.style.setProperty('--remaining',1-clear((h-r.top-h*.09)/(h*.30)));
  }
  if(map){
    const r=map.getBoundingClientRect();
    if (r.top<h+60 && r.bottom>0) {
      const t=clear((h-r.top)/(h*.78));
      dots.forEach((dot,i)=>{
        const amount=clear((t-i*.024)*1.55);
        dot.style.setProperty('--reveal',.68+.32*ease(amount));
        spokes[i].style.setProperty('--length',amount);
        spokes[i+dots.length].style.setProperty('--length',amount);
      });
    }
  }
}
function schedule(){
  if(!pending)requestAnimationFrame(paint);
  pending=true;
}
document.documentElement.classList.add('motion');
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule);
addEventListener('pageshow',schedule);
reduced.addEventListener('change',schedule);
new ResizeObserver(schedule).observe(document.body);
paint();
const params = new URLSearchParams(location.search);
function choose(field, value) {
  if (field && [...field.options].some(o=>o.value===value)) field.value=value;
}
if (form) {
  choose(form.elements.role,params.get('role'));
  choose(form.elements.need,params.get('need'));
  markRole();
}
const sponsor = document.querySelector('#sponsor-preview-form');
if (sponsor) {
  if (params.has('event')) choose(sponsor.elements.interest,'Event — '+params.get('event'));
  document.querySelectorAll('[data-tier]').forEach(link=>link.onclick=()=>{
    choose(sponsor.elements.interest,'Annual tier — '+link.dataset.tier);
  });
}
// Keep every field on the device until the visitor explicitly opens a draft.
const draft = document.createElement('dialog');
draft.setAttribute('aria-labelledby','draft-title');
draft.innerHTML = `<h2 id="draft-title">Review your email</h2>
<p>To <strong>${EMAIL}</strong></p>
<pre tabindex="0"></pre>
<p>Nothing has been sent. Send this draft in your email app or copy the message into your preferred email service.</p>
<div class="actions"><a class="btn gold">Open email app</a><button class="inline" data-copy>Copy message</button><button class="inline" data-edit>Edit details</button></div><div role="status"></div>`;
document.body.append(draft);
const message = draft.querySelector('pre');
const feedback = draft.querySelector('[role=status]');
draft.querySelector('[data-edit]').onclick = () => draft.close();
draft.querySelector('[data-copy]').onclick = async () => {
  try {
    await navigator.clipboard.writeText(message.textContent);
    feedback.textContent = 'Message copied.';
  } catch {
    const selection = getSelection();
    selection.selectAllChildren(message);
    feedback.textContent = 'Copy the highlighted message using your device’s Copy command.';
  }
};
for (const current of document.forms) {
  current.addEventListener('submit', async event => {
    event.preventDefault();
    const subject = current.querySelector('h3').textContent;
    const lines = Array.from(new FormData(current), ([key,value]) => {
      const el=current.elements.namedItem(key);
      if (!el || !value) return '';
      const caption=el.labels[0]?.firstChild.textContent.trim();
      return key==='consent' ? el.labels[0].textContent.trim() : caption+' — '+value;
    }).filter(Boolean);
    const request = current.id === 'newsletter' ? 'Please subscribe me to your newsletter.' :
      current===form ? 'I am interested in founding membership.' :
      current.id === 'investor-form' ? 'I am interested in joining the investor network.' :
      current.id === 'contact-form' ? 'I have a question for TGBF.' : 'I would like to discuss sponsorship.';
    const body = ['Hello TGBF,', '', request, '', ...lines].join('\n');
    // With a form service configured, send the details directly and thank the visitor.
    if (FORM_ENDPOINT) {
      const status = current.querySelector('[role=status]');
      const button = current.querySelector('button:not([type=button])');
      if (button) button.disabled = true;
      if (status) status.textContent = 'Sending…';
      try {
        const fields = Object.fromEntries(new FormData(current));
        const response = await fetch(FORM_ENDPOINT, {method:'POST', headers:{'Content-Type':'application/json', Accept:'application/json'},
          body: JSON.stringify({...(FORM_KEY ? {access_key: FORM_KEY} : {}), subject: 'TGBF website: ' + subject, from_name: 'TGBF website', ...fields, message: body})});
        if (!response.ok) throw new Error(response.status);
        current.reset();
        if (status) status.textContent = 'Thank you. Your message has been sent, and the forum will reply by email.';
        if (button) button.disabled = false;
        return;
      } catch {
        if (button) button.disabled = false;
        if (status) status.textContent = 'We couldn’t send that automatically, so here is an email draft instead.';
      }
    }
    feedback.textContent = '';
    message.textContent = body;
    draft.querySelector('a').href = `mailto:${EMAIL}?subject=`  + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    draft.showModal();
    draft.scrollTop=0;
  });
}
const committeeName = new URLSearchParams(location.search).get('committee');
if (form && committeeName && [...document.querySelectorAll('a[data-committee]')].some(a=>a.dataset.committee===committeeName)) {
  form.elements.message.value = 'I am interested in the ' + committeeName + ' committee.';
}
// Header dropdowns: close on an outside click or focus, a link click or Escape, and keep one open at a time.
const dropdowns = [...document.querySelectorAll('.head .directory')];
for (const dropdown of dropdowns) dropdown.addEventListener('toggle', () => {
  if (dropdown.open) dropdowns.forEach(other => { if (other !== dropdown) other.open = false; });
});
document.addEventListener('click', event => {
  for (const dropdown of dropdowns) if (!dropdown.contains(event.target) || event.target.closest('a')) dropdown.open = false;
});
document.addEventListener('focusin', event => {
  for (const dropdown of dropdowns) if (!dropdown.contains(event.target)) dropdown.open = false;
});
document.addEventListener('keydown', event => {
  const dropdown = dropdowns.find(d => d.open);
  if (event.key === 'Escape' && dropdown) {
    dropdown.open = false;
    dropdown.querySelector('summary').focus();
  }
});

for (const link of document.querySelectorAll('[data-plan]')) {
  link.addEventListener('click', () => { form.elements.plan.value = link.dataset.plan; });
}
document.querySelectorAll('[data-sponsor]').forEach(link => {
  link.addEventListener('click', () => choose(sponsor.elements.interest, link.dataset.sponsor));
});
const network = document.querySelector('.wheel');
if (network) {
  const spokes = [...network.querySelectorAll('.spokes')];
  network.querySelectorAll('li a').forEach((link,index)=>{
    const highlight = () => {
      for (const diagram of spokes) {
        diagram.children[index]?.classList.toggle('lit',link.matches(':hover,:focus-visible'));
      }
    };
    for (const type of ['pointerenter','pointerleave','focus','blur']) {
      link.addEventListener(type,highlight);
    }
  });
}

const menuArt=mobile.querySelector('.menu-art');
for(const entry of mobile.querySelectorAll(':scope > a,summary')){
  const name=entry.textContent.trim();
  const asset=/Membership|TGBF|Contact/.test(name)?'handshake':/Sponsorship|About/.test(name)?'banyan':'globe';
  function preview() {menuArt.style.backgroundImage='url("/assets/'+asset+'.webp")';}
  entry.addEventListener('focus',preview);
  entry.addEventListener('pointerenter',preview);
}


// Contact details: copy the email address with one tap.
for (const button of document.querySelectorAll('[data-copy-text]')) {
  const label = button.querySelector('span');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copyText);
      label.textContent = 'Copied';
    } catch {
      // No clipboard access: select the address so it can be copied by hand.
      const value = button.closest('.cc-email, .fc-email')?.querySelector('.cc-value, .fc-value');
      if (value) getSelection().selectAllChildren(value);
      label.textContent = 'Selected';
    }
    clearTimeout(button.timer);
    button.timer = setTimeout(() => { label.textContent = 'Copy'; }, 2000);
  });
}
