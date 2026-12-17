// Biltro contact section. The default state never transmits data.
(() => {
const host = document.querySelector('biltro-contact');
if (!host || host.shadowRoot) return;
const root = host.attachShadow({mode:'open'});
const choices = ['Branding','UX research','UI/UX design','Website','Mobile app','Full product','Not sure yet'];
const endpoint = host.getAttribute('endpoint')?.trim();
const localPreview = location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
const demo = localPreview && !endpoint && host.hasAttribute('demo');
root.innerHTML = `
<style>
:host{display:block;font:16px/1.5 Montserrat,Arial,sans-serif;background:#050817;color:#fff;color-scheme:dark}
*{box-sizing:border-box}
section{display:grid;align-content:center;min-height:calc(100svh - var(--header,70px));position:relative;isolation:isolate;overflow:hidden;padding:clamp(22px,4vh,60px) 0;background:radial-gradient(ellipse at 16% 0%,#0a215b,transparent 35%),radial-gradient(ellipse at 28% 78%,#0a1a48,transparent 32%)}
section:before{content:"";position:absolute;inset:0 0 auto;height:240px;z-index:-1;background:radial-gradient(#2153b7 1.7px,transparent 2px) 0 0/18px 18px;mask-image:radial-gradient(ellipse 31% 100% at top left,black,transparent)}
.wrap{width:min(88vw,1320px);margin:auto;display:grid;grid-template-columns:43% 53%;gap:4%;align-items:center}
small{display:flex;align-items:center;gap:15px;letter-spacing:.24em;font-size:13px;font-weight:700;color:#ff9224}
small:before{content:'';height:2px;width:44px;background:currentColor}
h2,h3,p{margin:0}h2{font-size:clamp(36px,4.42vw,68px);letter-spacing:-.055em;line-height:1.07;margin:25px 0 18px}
h2 span{display:block;color:#7596ff;background:linear-gradient(115deg,#96afff,#416aff);background-clip:text;-webkit-text-fill-color:transparent}
.intro p{font-size:clamp(15px,1.35vw,20px);max-width:39ch;color:#dbe2fa;text-wrap:pretty}
svg{display:block;width:108%;margin:8px 0 0 -7%;overflow:visible;max-height:32svh}
#paper{animation:drift 4.3s ease-in-out infinite;filter:drop-shadow(0 5px 12px #075fff72)}
.trail{animation:dash 2s linear infinite}
.fly{animation:launch 1.35s ease-in-out}
@keyframes drift{50%{transform:translateY(-7px)}}
@keyframes dash{to{stroke-dashoffset:-40}}
@keyframes launch{0%{transform:translate(0,0)}15%{transform:translate(-10px,5px)}49%{transform:translate(164px,-92px);opacity:0}50%{transform:translate(-110px,60px);opacity:0}100%{transform:translate(0,0);opacity:1}}
form{background:linear-gradient(137deg,#0e1833ed,#070d20f5);border:1px solid #49669f;border-radius:24px;padding:clamp(22px,2.8vw,42px);display:grid;gap:clamp(21px,3vh,30px);box-shadow:0 15px 55px #01031238;min-width:0}
h3{font-size:clamp(20px,1.87vw,28px);color:#fff;line-height:1.18;letter-spacing:-.035em}
.row{display:grid;grid-template-columns:1fr 1fr;gap:20px}
label,legend{display:block;font:600 13px/1.5 system-ui,sans-serif;color:#e1e5ee}
label,fieldset{min-width:0}
input:not([type=checkbox]),textarea{display:block;background:#060c1e80;width:100%;margin-top:9px;border-radius:10px;border:1px solid #425577;color:#e1e5ee;font:400 14px/1.4 Montserrat,Arial;padding:10px 13px;transition:.2s}
textarea{resize:vertical;height:clamp(82px,11vh,118px);min-height:78px}
::placeholder{color:#b3bdd0;font-size:14px}
input:focus,textarea:focus{outline:0;border-color:#88aaff;box-shadow:0 0 0 3px #4783ff40}
fieldset,legend{border:0;padding:0;margin:0}legend span{color:#bfc9dc;font-weight:400;font-size:12px}
.options{display:flex;flex-wrap:wrap;gap:12px 14px;margin-top:12px}
.choice{position:relative;cursor:pointer}.choice input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}
.choice span{display:flex;align-items:center;justify-content:center;border-radius:50px;border:1px solid #475a7b;min-height:32px;padding:5px 11px;font:400 12px/1.45 Montserrat,Arial,sans-serif;color:#dce2ef;transition:.22s}
.choice:hover span{border-color:#b6caff}
.choice input:checked+span{background:linear-gradient(120deg,#244ecd,#123789);border-color:#57c6ff;box-shadow:0 0 14px #2857ff3b}
.choice input:checked+span:after{content:'✓';margin-left:7px}
.choice input:focus-visible+span,button:focus-visible{outline:2px solid #ffb450;outline-offset:3px}
button{border:0;border-radius:40px;background:#ff901a;color:#060b17;font:600 13px system-ui,sans-serif;min-height:40px;padding:9px 18px;cursor:pointer;transition:.2s;white-space:nowrap}
button:enabled:hover{background:#ffab42;transform:translateY(-2px)}
button:disabled{opacity:.62;cursor:default}
.actions{display:flex;align-items:center;gap:13px;flex-wrap:wrap}
.status:empty{display:none}.status{flex:1 1 135px;font-size:12px;color:#b9c8ec}
.status[data-state=error]{color:#ffb3a5}.status[data-state=ok]{color:#99efd0}
@media(max-width:1050px){.wrap{width:92vw;grid-template-columns:40% 57%;gap:3%}h2{font-size:3.9vw}.choice span{font-size:12px}}
@media(max-width:800px){section{padding:36px 0}.wrap{width:min(90vw,590px);display:block}.intro{text-align:center}.intro p{margin:auto}small{justify-content:center}small:after{content:'';width:44px;height:2px;background:currentColor}h2{font-size:clamp(34px,7vw,44px);margin:16px 0}svg{width:210px;margin:6px auto 14px}form{padding:22px;gap:23px}.choice span{min-height:40px}input:not([type=checkbox]),textarea{font-size:16px}}
@media(max-width:520px){.row{grid-template-columns:1fr}button{min-height:42px}.status{text-align:center}.options{gap:11px}form{padding:18px}.choice span{padding:6px 10px}}
@media(max-height:690px) and (min-width:801px){form{padding:18px 22px;gap:17px}section{padding:14px 0}.options{margin-top:8px;gap:10px}textarea{height:78px}}
@media(prefers-reduced-motion:reduce){*,#paper,.trail,.fly{animation:none!important;transition:none!important}}
</style>
<section aria-labelledby="title"><div class="wrap">
<div class="intro"><small>CONTACT US</small><h2 id="title">Let’s talk about <span>your idea.</span></h2>
<p>Whether you have a rough sketch or a detailed brief, we’d love to hear what you’re working on.</p>
<svg viewBox="0 0 560 236" aria-hidden="true">
<defs>
<linearGradient id="top" x1="0" y1="0" x2=".9" y2=".3"><stop stop-color="#144ae5"/><stop offset=".45" stop-color="#56c6ff"/><stop offset=".58" stop-color="#177bff"/><stop offset="1" stop-color="#c7ffff"/></linearGradient>
<linearGradient id="wing" x1=".4" y1="0" x2=".72" y2="1"><stop stop-color="#dcffff"/><stop offset=".24" stop-color="#176dff"/><stop offset=".56" stop-color="#0943d9"/><stop offset=".85" stop-color="#3fa9ff"/><stop offset="1" stop-color="#c3ffff"/></linearGradient>
<linearGradient id="fold"><stop stop-color="#218aff"/><stop offset=".25" stop-color="#001a84"/><stop offset="1" stop-color="#020c45"/></linearGradient>
</defs>
<path class="trail" d="M0 224C170 210 215 82 137 101S85 242 249 163" fill="none" stroke="#45b6ff" stroke-width="2" stroke-dasharray="9 11"/>
<g id="flight"><g id="paper" stroke-linejoin="round" stroke-width="1.4">
<path d="M274 97L511 18 263 176Z" fill="url(#fold)" stroke="#378aff"/>
<path d="M263 176L301 116 368 129Z" fill="url(#top)" stroke="#398dff"/>
<path d="M211 93L245 60 511 18 274 97Z" fill="url(#top)" stroke="#8cdfff"/>
<path d="M301 116L511 18 373 171Z" fill="url(#wing)" stroke="#92dfff"/>
</g></g>
<path d="M532 0Q533 11 544 12Q533 13 532 24Q531 13 520 12Q531 11 532 0" fill="#ffac46" style="filter:drop-shadow(0 0 6px orange)"/>
</svg></div>
<form><h3>Start a conversation</h3>
<div class="row"><label>Your name<input name="name" autocomplete="name" placeholder="Full name" maxlength="100" required></label>
<label>Email address<input name="email" type="email" autocomplete="email" placeholder="you@example.com" maxlength="254" required></label></div>
<fieldset><legend>What do you need? <span>(optional)</span></legend><div class="options"></div></fieldset>
<label>Project details<textarea name="message" placeholder="Tell us what you’re building…" maxlength="4000" required></textarea></label>
<div class="actions"><button type="submit">Send message ↗</button><p class="status" role="status" aria-live="polite"></p></div>
</form></div></section>`;
const $ = selector => root.querySelector(selector);
const form=$('form'), button=$('button'), flight=$('#flight'), status=$('.status');
const header=document.querySelector('.site-header');
if(header) new ResizeObserver(()=>host.style.setProperty('--header',header.offsetHeight+'px')).observe(header);
const boxes=choices.map((text,index)=>{
 const label=document.createElement('label');
 label.className='choice';
 const input=document.createElement('input');
 input.type='checkbox';input.name='services';input.value=text;
 const span=document.createElement('span');span.textContent=text;
 label.append(input,span);$('.options').append(label);
 input.onchange=()=>{
  if(!input.checked)return;
  if(index===choices.length-1)boxes.slice(0,-1).forEach(item=>item.checked=false);
  else boxes[boxes.length-1].checked=false;
 };
 return input;
});
function notify(text,state=''){status.textContent=text;status.dataset.state=state}

if(!demo&&!endpoint){button.disabled=true;notify('Message delivery is currently unavailable.')}
for(const field of [form.elements.namedItem('name'),$('textarea')]){
 field.oninput=()=>field.setCustomValidity(field.value && !field.value.trim()?'Please enter more than spaces.':'');
}
flight.onanimationend=e=>{if(e.animationName==='launch') flight.classList.remove('fly')};
form.addEventListener('submit',async event=>{
 event.preventDefault();
 if(button.disabled||!form.reportValidity())return;
 const data=new FormData(form);
 const payload={name:data.get('name').trim(),email:data.get('email').trim(),services:data.getAll('services'),message:data.get('message').trim()};
 button.disabled=true;
 const controls=Array.from(form.elements).filter(el=>el.matches('input, textarea'));
 controls.forEach(el=>el.disabled=true);
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
 try{
  if(demo){
   notify('Previewing…');
   await new Promise(resolve=>setTimeout(resolve,450));
   notify('Form checked. Delivery isn’t connected.');
  }else{
   const url=new URL(endpoint,document.baseURI);
   if(url.protocol!=='https:'&&!['localhost','127.0.0.1'].includes(url.hostname))throw Error();
   notify('Sending…');
   const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload),signal:controller.signal,redirect:'error'});
   if(!response.ok||(await response.json()).ok!==true)throw Error();
   form.reset();notify('Thanks! Your message has been received.','ok');
  }
  flight.classList.remove('fly');flight.getBoundingClientRect();flight.classList.add('fly');
 }catch{
  notify('Delivery could not be confirmed. Your message is still here.','error');
 }finally{
  clearTimeout(timer);controls.forEach(el=>el.disabled=false);button.disabled=false;
 }
});
})();
