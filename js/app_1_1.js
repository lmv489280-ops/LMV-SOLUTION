import { CONFIG } from './config.js';
import { Security } from './security.js';
import { Utils } from './utils.js';
import { Cart } from './cart.js';
import { createChatbot } from './chatbot.js';
const chatbot=createChatbot();
function el(tag,cls,text){ const e=document.createElement(tag); if(cls) e.className=cls; if(text) e.textContent=text; return e; }
function safeSetText(sel,text){ const n=document.querySelector(sel); if(n) n.textContent=text; }
function mountLeafRain(count=18){
  if(Utils.prefersReducedMotion()) return;
  const container=document.getElementById('leaf-rain'); if(!container) return;
  const greens=['#3e6b31','#4f7d3d','#6da252','#8cbf6e','#a8d37f'];
  const shapes=['M5 19 C 5 10 10 5 19 5 C 19 14 14 19 5 19 Z','M12 2 C 18 8 19 15 12 22 C 5 15 6 8 12 2 Z','M3 12 C 6 5 15 3 21 6 C 20 14 12 20 3 12 Z'];
  for(let i=0;i<count;i++){
    const size=14+Math.random()*22;
    const span=el('span');
    span.style.cssText=`position:absolute;top:0;left:${(Math.random()*98).toFixed(1)}%;width:${size}px;height:${size}px;--drift:${((Math.random()-0.5)*140).toFixed(0)}px;--op:${(size<22?0.5:0.85).toFixed(2)};opacity:0;animation:lmvRainFall ${(22+Math.random()*20).toFixed(1)}s linear ${(-Math.random()*20).toFixed(1)}s infinite`;
    const svgNS='http://www.w3.org/2000/svg';
    const svg=document.createElementNS(svgNS,'svg');
    svg.setAttribute('viewBox','0 0 24 24'); svg.style.cssText=`display:block;width:100%;height:100%;--sway:${(14+Math.random()*26).toFixed(0)}px;--tilt:${(20+Math.random()*50).toFixed(0)}deg;animation:lmvRainSway ${(4.5+Math.random()*4).toFixed(1)}s ease-in-out infinite alternate`;
    const path=document.createElementNS(svgNS,'path'); path.setAttribute('d',shapes[i%shapes.length]); path.setAttribute('fill',greens[i%greens.length]);
    svg.appendChild(path); span.appendChild(svg); container.appendChild(span);
  }
}
function mountSplash(){
  const splash=document.getElementById('splash'); if(!splash) return;
  const progressEl=splash.querySelector('[data-progress]');
  const duration=Utils.prefersReducedMotion()?900:3600;
  const start=performance.now();
  function step(now){
    const x=Math.min(1,(now-start)/duration);
    const pct=100*(x<0.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2);
    if(progressEl) progressEl.textContent=`${Math.round(pct)}%`;
    if(pct<100){ requestAnimationFrame(step); return; }
    const finish=()=>{ splash.style.opacity='0'; splash.style.transform='scale(1.07)'; splash.style.filter='blur(6px)'; setTimeout(()=>splash.remove(),850); document.body.style.overflow=''; };
    if(document.readyState==='complete') setTimeout(finish,250); else { window.addEventListener('load',()=>setTimeout(finish,250),{once:true}); setTimeout(finish,1200); }
    setTimeout(finish,9000);
  }
  document.body.style.overflow='hidden'; requestAnimationFrame(step);
}
function mountDevisForm(){
  const form=document.getElementById('devis-form'); if(!form) return;
  const state={prestations:new Set(Cart.load().map(r=>r.value)),ville:'',surface:'',haies:'',arbres:'',hauteur:'',bien:'',dechets:'',acces:'',delai:'',details:'',nom:'',tel:'',email:'',contact:'',rgpd:false};
  function renderPrestations(){
    const grid=form.querySelector('[data-prestations]'); if(!grid) return; grid.innerHTML='';
    CONFIG.PRESTATIONS.forEach(presta=>{
      const label=el('label','form__chip'+(state.prestations.has(presta)?' form__chip--active':''));
      const input=el('input'); input.type='checkbox'; input.checked=state.prestations.has(presta); input.className='sr-only';
      input.addEventListener('change',()=>{ if(input.checked) state.prestations.add(presta); else state.prestations.delete(presta); renderPrestations(); });
      label.append(input,document.createTextNode(presta)); grid.appendChild(label);
    });
  }
  function collectErrors(){
    const errors={};
    if(state.prestations.size===0) errors.prestations='Choisissez au moins une prestation';
    if(!Security.isValidCommune(state.ville)) errors.ville='Commune requise';
    if(!state.nom||state.nom.trim().length<2) errors.nom='Nom requis';
    if(!Security.isValidPhone(state.tel)) errors.tel='Numero invalide';
    if(state.email&&!Security.isValidEmail(state.email)) errors.email='Email invalide';
    if(!state.rgpd) errors.rgpd='Vous devez accepter';
    return errors;
  }
  function showErrors(errors){
    form.querySelectorAll('[data-error]').forEach(n=>n.textContent='');
    Object.entries(errors).forEach(([k,msg])=>{ const node=form.querySelector(`[data-error="${k}"]`); if(node) node.textContent=msg; });
  }
  form.addEventListener('input',(e)=>{
    const t=e.target; if(!t.name) return;
    if(t.type==='checkbox'&&t.name==='rgpd'){ state.rgpd=t.checked; return; }
    state[t.name]=Security.sanitize(t.value,t.name==='details'?1000:200);
  });
  form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const errors=collectErrors(); showErrors(errors);
    if(Object.keys(errors).length) return;
    const recap=[`*Demande de devis LMV*`,'',`*Prestations:* ${[...state.prestations].join(', ')}`,`*Commune:* ${state.ville}`,`*Surface:* ${state.surface||'NC'} m2`,`*Haies:* ${state.haies||'NC'} ml`,`*Bien:* ${state.bien||'NC'}`,`*Acces:* ${state.acces||'NC'}`,`*Delai:* ${state.delai||'NC'}`,`*Details:* ${state.details||'NC'}`,'',`*Nom:* ${state.nom}`,`*Tel:* ${state.tel}`,`*Email:* ${state.email||'NC'}`,`*Contact pref:* ${state.contact||'NC'}`].join('\n');
    window.open(Security.buildWhatsAppLink(CONFIG.WHATSAPP_NUMBER,recap),'_blank','noopener');
  });
  form.querySelectorAll('[data-choice]').forEach(group=>{
    const name=group.dataset.choice;
    group.addEventListener('click',(e)=>{
      const chip=e.target.closest('[data-value]'); if(!chip) return;
      state[name]=chip.dataset.value;
      group.querySelectorAll('.form__chip').forEach(c=> c.classList.toggle('form__chip--active',c.dataset.value===chip.dataset.value));
    });
  });
  renderPrestations();
}
function mountChat(){
  const root=document.getElementById('chat'); if(!root) return;
  const toggle=root.querySelector('[data-chat-toggle]');
  const panel=root.querySelector('[data-chat-panel]');
  const messagesEl=root.querySelector('[data-chat-messages]');
  const input=root.querySelector('[data-chat-input]');
  const quickEl=root.querySelector('[data-chat-quick]');
  let history=Utils.storage.get('chat-history',[{role:'bot',text:'Bonjour ! Je suis l assistant LMV. Comment puis-je vous aider ?'}]).slice(-40);
  function render(){
    messagesEl.innerHTML='';
    history.forEach(m=>{
      const b=el('div',m.role==='user'?'chat__bubble chat__bubble--user':'chat__bubble chat__bubble--bot');
      b.textContent=m.text; messagesEl.appendChild(b);
      if(m.actions){ m.actions.forEach(a=>{ const btn=el('a','btn btn--ghost'); btn.textContent=a.label; if(a.href){ btn.href=a.href; Security.secureExternalLink(btn); } if(a.go){ btn.addEventListener('click',()=>{ if(a.go==='devis') document.getElementById('devis')?.scrollIntoView({behavior:'smooth'}); }); } messagesEl.appendChild(btn); }); }
    });
    messagesEl.scrollTop=messagesEl.scrollHeight;
    Utils.storage.set('chat-history',history);
  }
  function renderQuick(quick){
    if(!quickEl) return; quickEl.innerHTML='';
    (quick||[]).forEach(q=>{ const chip=el('button','form__chip'); chip.textContent=q; chip.type='button'; chip.addEventListener('click',()=>handleUser(q)); quickEl.appendChild(chip); });
  }
  function handleUser(text){
    const safe=Security.sanitize(text,300); if(!safe) return;
    history.push({role:'user',text:safe}); render();
    const res=chatbot.respond(safe);
    setTimeout(()=>{ history.push({role:'bot',text:res.text,actions:res.actions}); render(); renderQuick(res.quick); },350);
  }
  toggle?.addEventListener('click',()=>{ panel.classList.toggle('hidden'); });
  root.querySelector('[data-chat-form]')?.addEventListener('submit',(e)=>{ e.preventDefault(); const val=input.value; input.value=''; handleUser(val); });
  render();
}
document.addEventListener('DOMContentLoaded',()=>{
  safeSetText('[data-phone]',CONFIG.PHONE_DISPLAY);
  safeSetText('[data-email]',CONFIG.EMAIL);
  safeSetText('[data-zone]',CONFIG.ZONE);
  safeSetText('[data-siret]','SIRET '+CONFIG.SIRET);
  mountLeafRain(18); mountSplash(); mountDevisForm(); mountChat();
  document.querySelectorAll('a[href^="http"]').forEach(a=> Security.secureExternalLink(a));
});
