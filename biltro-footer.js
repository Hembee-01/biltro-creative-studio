// Load once using defer. Keep the original footer as a no-JS fallback.
(() => {
  const footer = document.querySelector('footer.site-footer');
  if (!footer || footer.shadowRoot) return;
  const logo = footer.querySelector('img')?.currentSrc || footer.querySelector('img')?.src || 'assets/logos/biltro-logo.png';
  const links = {LinkedIn:'', Instagram:'', X:'', Behance:''};
  const icons = {
    LinkedIn:'<path fill="currentColor" d="M3 8h4v13H3zm2-6a2.2 2.2 0 1 0 0 4.4A2.2 2.2 0 1 0 5 2zm5 6h3.8v1.8C15 8 16.4 7.7 18 7.7c3.3 0 4 2.4 4 6V21h-4v-7c0-2-.5-3-2-3s-2.1 1.1-2.1 3v7H10Z"/>',
    Instagram:'<g stroke="currentColor" stroke-width="2" fill="none"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.5"/></g><circle fill="currentColor" cx="17.7" cy="6.5" r="1.3"/>',
    X:'<path fill="currentColor" d="M2 3h6l5.2 6.9L19.1 3h2.5l-7.3 8.4L22 21h-6l-5.5-7.2L4.3 21H1.8l7.6-8.7zm3.6 1.8 11.3 14.4h1.6L7.2 4.8z"/>',
    Behance:'<path fill="currentColor" fill-rule="evenodd" d="M1 5h6q7 0 4 6 4 6-3 8H1zm3 2.5v3h3q3 0 1-3zm0 5.4v3.6h3q4 0 1-3.6zM15 5h6v1.8h-6zm8 10h-7.4q.4 3.7 4.4 1.1h2.8q-1 3-5 3c-7 0-7-11 0-11q5.6 0 5.2 6.9zm-7.4-2h4.6q-2-5-4.6 0z"/>'
  };
  const tabs = document.querySelector('biltro-services')?.shadowRoot?.querySelectorAll('[role="tab"]');
  if (!tabs?.length) return;
  const root = footer.attachShadow({mode:'open'});
  footer.classList.add('bf-ready');
  root.innerHTML = `
  <style>
  :host(.bf-ready){display:block!important;position:relative!important;padding:0!important;margin:0!important;width:100%!important;max-width:none!important;height:auto!important;min-height:0!important;background:#050817!important;color:white;font:400 14px/1.55 Montserrat,Arial,sans-serif}
  :host::before,:host::after{display:none!important}
  *{box-sizing:border-box}
  .base{position:relative;isolation:isolate;background:radial-gradient(ellipse 32% 100% at 0 30%,#102758,transparent),#050817;border-top:1px solid #223156;text-align:left}
  .base:after{content:"";position:absolute;top:0;right:0;width:210px;height:140px;background:radial-gradient(#345dc0 1.4px,transparent 1.8px) 0 0/17px 17px;mask-image:radial-gradient(ellipse at top right,black,transparent 73%);z-index:-1}
  .inner{width:min(87%,1320px);margin:auto}
  .cols{display:grid;grid-template-columns:1.28fr .84fr 1.16fr 1.04fr;gap:clamp(20px,3vw,52px);padding:clamp(40px,5vw,74px) 0 36px}
  h2{font-size:17px;font-weight:700;color:#fff;margin:0 0 12px}
  a,p,.social{color:#cdd5e9}a{display:inline-flex;align-items:center;text-decoration:none;transition:color .2s,transform .2s}a:hover,a:focus-visible{color:#8daaff}a:focus-visible{outline:2px solid #ff9727;outline-offset:4px}
  .logo img{display:block;width:130px;height:auto;filter:brightness(0) invert(1)}
  p{margin:0} .brand p{margin:14px 0;max-width:23ch}
  nav a{display:flex;width:fit-content;min-height:30px}
  .social{display:flex;flex-wrap:wrap;gap:8px;margin-left:-6px}
  .social>*{display:grid;place-items:center;width:36px;height:38px}
  .social a:hover{transform:translateY(-2px)}
  svg{width:21px;height:21px}
  .cta{background:#ff901a;color:#070b16;font-weight:700;font-size:13px;border-radius:32px;gap:10px;padding:10px 20px;margin-top:16px;min-height:42px}
  .cta:hover,.cta:focus-visible{color:#070b16;background:#ffab43;transform:translateY(-2px)}
  .end{border-top:1px solid #344368;display:flex;align-items:center;justify-content:space-between;padding:18px 0 23px;gap:10px;font-size:13px}
  .end a{color:#fff;font-weight:bold;gap:8px;min-height:36px}.end span{color:#86a2ff;font-size:19px}
  .end a:is(:hover,:focus-visible){color:#8daaff}
  @media(max-width:940px){.cols{grid-template-columns:1fr 1fr;gap:28px 40px}}
  @media(max-width:580px){
  .inner{width:calc(100% - clamp(32px,9vw,52px))}
  .cols{grid-template-columns:repeat(2,minmax(0,1fr));gap:26px clamp(14px,4vw,24px);align-items:start;text-align:left;padding:32px 0 24px}
  .cols>*{min-width:0}
  .cols h2{font-size:clamp(14px,3.75vw,16px);line-height:1.35;margin-bottom:10px}
  .cols p,.cols nav a{font-size:clamp(12px,3.3vw,14px);line-height:1.45}
  .logo img{width:min(105px,100%)}
  .brand p{margin:10px 0}
  .social{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;max-width:168px;margin:0}
  .social>*{width:100%;height:38px;justify-items:start}
  .social svg{width:18px;height:18px}
  .cols nav a{min-height:32px;padding:4px 0;max-width:100%}
  .cta{font-size:12px;gap:5px;padding:9px 12px;min-height:38px;margin-top:13px;max-width:100%;justify-content:center}
  .end{font-size:11px;gap:10px;padding:14px 0;line-height:1.45}
  .end a{flex-shrink:0;gap:4px;min-height:40px}
  }
  @media(prefers-reduced-motion:reduce){a{transition:none!important;transform:none!important}}
  </style>
  <div class="base"><div class="inner"><div class="cols">
  <div class="brand"><a href="#home" class="logo"><img alt="Biltro"></a><p>Making ambitious ideas beautifully come alive.</p><div class="social"></div></div>
  <nav aria-label="Explore"><h2>Explore</h2><a href="#home">Home</a><a href="#about">About</a><a href="#projects">Projects</a><a href="#services">Services</a><a href="#founders">Founders</a></nav>
  <nav class="services" aria-label="Our services"><h2>Our Services</h2></nav>
  <div><h2>Let’s Connect</h2><p>Have a project in mind?</p><a class="cta" href="#contact">Get in touch <span aria-hidden="true">↗</span></a></div>
  </div><div class="end"><p>© ${new Date().getFullYear()} Biltro Creative Studio. All rights reserved.</p><a href="#home">Back to top <span aria-hidden="true">↑</span></a></div></div></div>`;
  root.querySelector('img').src=logo;
  for(const [name,url] of Object.entries(links)){
    const enabled = /^https:\/\//i.test(url);
    const item=document.createElement(enabled?'a':'span');
    if(enabled){item.href=url;item.target='_blank';item.rel='noopener noreferrer'}
    else {item.setAttribute('role','img');item.setAttribute('aria-disabled','true')}
    item.setAttribute('aria-label',enabled?name:name+' unavailable');
    item.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[name]+'</svg>';
    root.querySelector('.social').append(item);
  }
  for(const tab of tabs){
    const link=document.createElement('a');
    link.href='#services';
    link.textContent=tab.textContent;
    link.dataset.service=tab.id;
    root.querySelector('.services').append(link);
  }
  // The light DOM is only needed until the enhanced footer is ready.
  footer.replaceChildren();
  root.addEventListener('click',e=>{
    const link=e.target.closest('a[href^="#"]');
    if(!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button!==0)return;
    const hash=link.getAttribute('href'),target=document.querySelector(hash);
    if(!target)return;
    e.preventDefault();
    const tab = link.dataset.service && Array.from(tabs).find(item => item.id === link.dataset.service);
    if (tab) tab.click();
    const header=document.querySelector('.site-header');
    const offset=header?.getBoundingClientRect().height || 0;
    if(location.hash!==hash)history.pushState(null,'',hash);
    // pushState doesn't fire the site's hashchange listener.
    syncCurrentLink();
    const destination = tab || (hash === '#home' ? header.querySelector('.brand') : target);
    if (destination === target && !target.hasAttribute('tabindex')) {
      target.tabIndex = -1;
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
    }
    destination.focus({preventScroll:true});
    window.scrollTo({top:hash==='#home'?0:Math.max(0,target.getBoundingClientRect().top+window.scrollY-offset),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });
})();
