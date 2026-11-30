'use strict';
(function(){
const select=(s,r=document)=>r.querySelector(s);
const all=(s,r=document)=>Array.from(r.querySelectorAll(s));
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function mount(root){
const abort=new AbortController(),signal=abort.signal,bar=select('.page-progress span'),dialog=select('.image-inspector');
let frame=0,observer=null,closed=false,focusBack=null;
const sectionButtons=all('[data-scroll-section]',root);
const sections=sectionButtons.map(b=>({button:b,section:document.getElementById(b.dataset.scrollSection)})).filter(x=>x.section);
const results=select('.evidence-section',root);if(results)results.id='results';
if(results){const b=sectionButtons.find(x=>x.dataset.scrollSection==='results');if(b&&!sections.some(x=>x.button===b))sections.push({button:b,section:results});}
function close(){if(dialog?.open)dialog.close();}
if(dialog){dialog.addEventListener('close',()=>{if(focusBack?.isConnected)focusBack.focus({preventScroll:true});focusBack=null;},{signal});select('[data-close-image]',dialog)?.addEventListener('click',close,{signal});dialog.addEventListener('click',e=>{if(e.target===dialog)close();},{signal});}
root.addEventListener('click',e=>{const expand=e.target.closest('[data-expand-image]');if(!expand||!dialog?.showModal)return;const fig=expand.closest('figure');const image=select('.media-slot img',fig);if(!image)return;focusBack=expand;const preview=select('img',dialog);preview.src=image.currentSrc||image.src;preview.alt=image.alt;select('p',dialog).textContent=select('figcaption',fig)?.textContent||'';dialog.showModal();select('[data-close-image]',dialog)?.focus();},{signal});
const hero=select('.home-hero',root),heroImage=hero&&select('.hero-image',hero),cover=select('.detail-cover',root);
let pointerX=0,pointerY=0;
if(hero){const links=all('[data-ecu]',hero);function highlight(id){for(const a of links)a.classList.toggle('ecu-active',a.dataset.ecu===id);}
for(const a of links){a.addEventListener('pointerenter',()=>highlight(a.dataset.ecu),{signal});a.addEventListener('pointerleave',()=>highlight(null),{signal});a.addEventListener('focus',()=>highlight(a.dataset.ecu),{signal});a.addEventListener('blur',()=>highlight(null),{signal});}}

if(hero&&heroImage&&matchMedia('(pointer:fine)').matches&&!reduced()){
hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();if(!r.width||!r.height)return;pointerX=((e.clientX-r.left)/r.width-.5)*20;pointerY=((e.clientY-r.top)/r.height-.5)*16;schedule();},{passive:true,signal});
hero.addEventListener('pointerleave',()=>{pointerX=0;pointerY=0;schedule();},{signal});
}
function update(){frame=0;if(closed)return;const top=window.scrollY||0;const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);if(bar)bar.style.transform='scaleX('+Math.min(1,Math.max(0,top/max))+')';
const boundary=(select('.header')?.offsetHeight||72)+(select('.project-index',root)?.offsetHeight||0)+65;let active=null,closest=-Infinity;
for(const item of sections){const y=item.section.getBoundingClientRect().top;if(y<=boundary&&y>closest){closest=y;active=item.button;}}
for(const b of sectionButtons){if(b===active)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current');}
if(!reduced()&&heroImage){const r=hero.getBoundingClientRect();heroImage.style.setProperty('--hero-shift',Math.min(54,Math.max(0,-r.top*.11))+'px');heroImage.style.setProperty('--hero-x',pointerX+'px');heroImage.style.setProperty('--hero-y',pointerY+'px');}
if(!reduced()&&cover){const r=cover.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){const f=Math.max(-1,Math.min(1,(r.top-innerHeight*.45)/innerHeight));cover.style.setProperty('--cover-shift',(-f*17)+'px');}}
}
function schedule(){if(!frame)frame=requestAnimationFrame(update);}
window.addEventListener('scroll',schedule,{passive:true,signal});window.addEventListener('resize',schedule,{passive:true,signal});
if(!reduced()&&typeof IntersectionObserver==='function'){observer=new IntersectionObserver(items=>{for(const item of items){if(item.isIntersecting){item.target.classList.add('polish-visible');observer.unobserve(item.target);}}},{threshold:.08});for(const el of all('.project-card,.next,.spec,.step-detail,.problem-grid,.overview,.field-heading,.channel-content,.skill-item,.publication,.milestones article',root)){el.classList.add('polish-reveal');observer.observe(el);}}
schedule();
return()=>{closed=true;close();abort.abort();observer?.disconnect();if(frame)cancelAnimationFrame(frame);if(bar)bar.style.transform='scaleX(0)';};
}
window.PortfolioPolish={mount};
})();