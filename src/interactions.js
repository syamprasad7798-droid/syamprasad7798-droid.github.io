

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
  if (open) header.querySelector('.head details').open = false;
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
matchMedia('(min-width:1141px)').addEventListener('change', e => { if (e.matches) toggleMenu(false); });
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
const rail = document.querySelector('.rail');
if (rail) {
const prev = document.querySelector('#prev'), next = document.querySelector('#next');
function updateCarousel(){prev.disabled=rail.scrollLeft<2;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;}
for(const [btn,direction] of [[prev,-1],[next,1]]){
  btn.addEventListener('click',()=>rail.scrollBy({left:direction*(rail.children[1].offsetLeft-rail.children[0].offsetLeft),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
}
rail.addEventListener('scroll',updateCarousel,{passive:true});new ResizeObserver(updateCarousel).observe(rail);
}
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
enter('.sponsor-steps li,.profile-activities article,#benefits .benefit,.sponsor-brand',0,55);
enter('.rail',96,25);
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
<p>To <strong>info@tgbf.com</strong></p>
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
  current.addEventListener('submit', event => {
    event.preventDefault();
    const subject = current.querySelector('h3').textContent;
    const lines = Array.from(new FormData(current), ([key,value]) => {
      const el=current.elements.namedItem(key);
      if (!el || !value) return '';
      const caption=el.labels[0]?.firstChild.textContent.trim();
      return key==='consent' ? el.labels[0].textContent.trim() : caption+' — '+value;
    }).filter(Boolean);
    const request = current.id === 'newsletter' ? 'Please subscribe me to your newsletter.' :
      current===form ? 'I am interested in founding membership.' : 'I would like to discuss sponsorship.';
    const body = ['Hello TGBF,', '', request, '', ...lines].join('\n');
    feedback.textContent = '';
    message.textContent = body;
    draft.querySelector('a').href = 'mailto:info@tgbf.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    draft.showModal();
    draft.scrollTop=0;
  });
}
const committeeName = new URLSearchParams(location.search).get('committee');
if (form && committeeName && [...document.querySelectorAll('.directory-list a')].some(a=>a.textContent===committeeName)) {
  form.elements.message.value = 'I am interested in the ' + committeeName + ' committee.';
}
const dropdown = document.querySelector('.head .directory');
document.addEventListener('click', event => {
  if (!dropdown.contains(event.target) || event.target.closest('a')) dropdown.open = false;
});
document.addEventListener('focusin', event => {
  if (!dropdown.contains(event.target)) dropdown.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && dropdown.open) {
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
if (opening) {
  const homeLinks = document.querySelectorAll('header nav > a[href="/"]');
  const aboutLinks = document.querySelectorAll('header nav > a[href="/#about"]');
  const about = document.querySelector('#about');
  const end = document.querySelector('.ecosystem');
  let wasAbout = false;
  function updateSection() {
    const line = header.offsetHeight + innerHeight * .2;
    const isAbout = about.getBoundingClientRect().top <= line && end.getBoundingClientRect().top > line;
    if (isAbout === wasAbout) return;
    wasAbout = isAbout;
    for (const link of isAbout ? aboutLinks : homeLinks) link.setAttribute('aria-current','page');
    for (const link of isAbout ? homeLinks : aboutLinks) link.removeAttribute('aria-current');
  }
  addEventListener('scroll',updateSection,{passive:true});
  updateSection();
}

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

const options = document.querySelector('.offer-tabs');
if(options) {
  const container=document.querySelector('#opportunities');
  const choices=[...options.querySelectorAll('a')];
  function displayOffer(hash,scroll) {
    const active=choices.find(a=>a.hash===hash)||choices[0];
    for (const choice of choices) {
      document.querySelector(choice.hash).hidden=choice!==active;
      if (choice===active) choice.setAttribute('aria-current','true');
      else choice.removeAttribute('aria-current');
    }
    document.querySelector('#add-ons').hidden=active.hash!=='#sponsor-event';
    if(scroll) container.scrollIntoView({behavior:'instant'});
  }
  for(const choice of choices) {
    choice.addEventListener('click',e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      history.replaceState(null,'',choice.hash);
      displayOffer(choice.hash,false);
    });
  }
  const syncOptions=()=>{
    if (choices.some(a=>a.hash===location.hash)) displayOffer(location.hash,true);
    else if(location.hash==='#opportunities' || !container.dataset.ready) displayOffer('#annual',false);
    container.dataset.ready='true';
  };
  addEventListener('hashchange',syncOptions);
  syncOptions();
}

// Keep native touch and keyboard scrolling. Mouse drag uses the same card stops.
if (rail) {
  let drag;
  rail.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('a,button'))return;
    drag={x:e.clientX,origin:rail.scrollLeft};
    rail.setPointerCapture(e.pointerId);
    rail.classList.add('dragging');
  });
  rail.addEventListener('pointermove',e=>{
    if(drag)rail.scrollLeft=drag.origin+drag.x-e.clientX;
  });
  const finish=()=>{
    if(!drag)return;
    const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
    const offset=rail.scrollLeft-drag.origin;
    const distance=Math.abs(offset)>35?Math.sign(offset)*Math.max(1,Math.round(Math.abs(offset)/step)):0;
    rail.classList.remove('dragging');
    rail.scrollTo({left:drag.origin+step*distance,behavior:reduced.matches?'instant':'smooth'});
    drag=null;
  };
  rail.addEventListener('lostpointercapture',finish);
}
