// Insert <div id="services"><biltro-services></biltro-services></div> before Founders.
(()=>{
const host=document.querySelector('biltro-services');
if(!host||host.shadowRoot)return;
const asset=new URL('services.png',document.currentScript.src).href;
const data=[
['Strategy & Research','We talk to potential users, test your assumptions and decide which features belong in the first release.','User interviews','Competitor analysis','Product roadmap','Research board with user profiles and notes'],
['Brand Identity','We give your product a distinctive look that customers can recognise across screens, packaging and print.','Logo and brand marks','Colour and typography','Brand guidelines','Navy stationery and orange colour samples'],
['UI/UX Design','We turn complex tasks into clear, intuitive screens for websites and mobile apps.','User flows and wireframes','Interactive prototypes','Design systems','Two mobile banking interface concepts'],
['Web Development','We build responsive websites and web apps, connecting what users see to the systems behind it.','Business websites and online stores','Front-end and back-end development','API integrations','Architecture website on a laptop'],
['Mobile Apps','We build iOS and Android apps around the tasks your customers need to complete on the go.','Mobile app development','Account and data integration','App store preparation','Running app with a route map and activity charts'],
['Testing & Launch','We check key journeys on real devices, fix problems and help you release your product.','Usability and accessibility checks','Cross-browser testing','Deployment and launch support','Testing dashboard with a check mark']
];
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
:host{display:block;color:white;background:#050817;font:16px/1.5 Montserrat,Arial,sans-serif}
*{box-sizing:border-box}section{position:relative;isolation:isolate;min-height:calc(100svh - var(--head,70px));display:grid;align-content:center;padding:clamp(18px,4svh,54px) 0}
section:before{content:"";position:absolute;inset:0 0 auto;height:195px;background:radial-gradient(#335ec3 1.6px,transparent 2px) 0 0/19px 19px;mask-image:radial-gradient(ellipse 20% 100% at top left,black,transparent),radial-gradient(ellipse 20% 100% at top right,black,transparent);z-index:-1}
.wrap{width:min(91vw,1320px);margin:auto}small{display:flex;align-items:center;justify-content:center;gap:18px;color:#ff931e;font-weight:bold;letter-spacing:.22em;font-size:12px}small:before,small:after{content:"";height:2px;width:40px;background:currentColor}
h2{font-size:clamp(27px,3.45vw,54px);text-align:center;line-height:1.12;letter-spacing:-.04em;margin:12px 0 clamp(14px,3vh,35px)}span{color:#8199ff}
nav{position:relative;display:flex;justify-content:space-between;overflow-x:auto;scrollbar-width:none;box-shadow:inset 0 -1px #364059}
button{font:inherit;font-size:clamp(13px,1.19vw,18px);padding:12px .85em 15px;white-space:nowrap;background:none;border:0;color:#cbd3e6;cursor:pointer}
button:hover,button[aria-selected=true]{color:white;text-shadow:0 0 1px white}button:focus-visible,a:focus-visible{outline:2px solid #ff9822;outline-offset:-3px}
i{position:absolute;left:0;bottom:0;height:3px;background:#ff901e;transition:width .32s,transform .32s}
article{display:grid;grid-template-columns:53% 43%;gap:4%;align-items:center;margin-top:12px}
figure{margin:0 auto;width:min(100%,57svh,560px);aspect-ratio:1;background-size:300% 200%;background-repeat:no-repeat;mask-image:linear-gradient(90deg,transparent,#000 5% 95%,transparent),linear-gradient(transparent,#000 5% 95%,transparent);mask-composite:intersect}
h3{font-size:clamp(26px,3.2vw,48px);line-height:1.12;letter-spacing:-.035em;margin:0}p,ul{font-size:clamp(14px,1.22vw,19px);margin:1em 0;max-width:43ch;color:#d8def0}ul{list-style:none;padding:0}li{margin:.4em 0}li:before{content:'✓';color:#809aff;font-weight:bold;margin-right:14px}
a{display:inline-flex;align-items:center;gap:14px;background:#ff901e;color:#060b19;border-radius:40px;font-size:14px;font-weight:700;padding:12px 22px;text-decoration:none;margin-top:6px}a:hover{background:#ffac46}
@media(max-width:760px){section{min-height:0;padding:32px 0}article{grid-template-columns:100%;gap:10px;text-align:center}figure{width:min(64vw,31svh,300px)}h2 span{display:block}ul{width:fit-content;text-align:left;margin:14px auto}p{margin:10px auto}button{min-height:45px}}
@media(prefers-reduced-motion:reduce){i{transition:none}}
</style><section aria-labelledby="service-title"><div class="wrap"><small>OUR SERVICES</small><h2 id="service-title">What we can <span>build together.</span></h2><nav role="tablist" aria-label="Services"><i></i></nav><article id="panel" role="tabpanel"><figure role="img"></figure><div><h3></h3><p></p><ul></ul><a href="#contact">Start a project <b aria-hidden="true">↗</b></a></div></article></div></section>`;
const $=s=>root.querySelector(s),bar=$('nav'),panel=$('article'),pic=$('figure'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
pic.style.backgroundImage='url("'+asset+'")';
let active=2;
const tabs=data.map(([name],i)=>{
 const btn=document.createElement('button');btn.type='button';btn.id='service-'+i;btn.textContent=name;btn.setAttribute('role','tab');btn.setAttribute('aria-controls','panel');bar.append(btn);
 btn.onclick=()=>select(i);
 btn.onkeydown=e=>{const j={ArrowLeft:(i+5)%6,ArrowRight:(i+1)%6,Home:0,End:5}[e.key];if(j!==undefined){e.preventDefault();tabs[j].focus({preventScroll:true});select(j)}};
 return btn;
});
function align(){
 const btn=tabs[active],line=$('i');line.style.width=btn.offsetWidth+'px';line.style.transform='translateX('+btn.offsetLeft+'px)';
 if(btn.offsetLeft<bar.scrollLeft||btn.offsetLeft+btn.offsetWidth>bar.scrollLeft+bar.clientWidth)bar.scrollTo({left:btn.offsetLeft+(btn.offsetWidth-bar.clientWidth)/2,behavior:reduce.matches?'instant':'smooth'});
}
function select(i){
 const changed=active!==i;active=i;const row=data[i];
 tabs.forEach((t,j)=>{t.tabIndex=i===j?0:-1;t.setAttribute('aria-selected',String(i===j))});
 panel.setAttribute('aria-labelledby',tabs[i].id);
 $('h3').textContent=row[0];$('p').textContent=row[1];$('ul').replaceChildren(...row.slice(2,5).map(text=>{const li=document.createElement('li');li.textContent=text;return li}));
 pic.style.backgroundPosition=(i%3)*50+'% '+Math.floor(i/3)*100+'%';pic.setAttribute('aria-label',row[5]);align();
 if(changed&&!reduce.matches)panel.animate([{opacity:.15,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'});
}
select(2);new ResizeObserver(align).observe(bar);document.fonts.ready.then(align);
const head=document.querySelector('.site-header');if(head)new ResizeObserver(()=>host.style.setProperty('--head',head.offsetHeight+'px')).observe(head);
})();
