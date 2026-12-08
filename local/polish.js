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
if(hero&&heroImage&&matchMedia('(pointer:fine)').matches&&!reduced()){
hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();if(!r.width||!r.height)return;pointerX=((e.clientX-r.left)/r.width-.5)*20;pointerY=((e.clientY-r.top)/r.height-.5)*16;schedule();},{passive:true,signal});
hero.addEventListener('pointerleave',()=>{pointerX=0;pointerY=0;schedule();},{signal});
}
// Pointer-responsive emphasis on the image-free project directory.
const directory=select('.directory-list',root);
let directoryFrame=0,activeRow=null,px=0,py=0;
function clearDirectory(){if(activeRow)activeRow.classList.remove('directory-active');activeRow=null;if(directoryFrame){cancelAnimationFrame(directoryFrame);directoryFrame=0;}}
function updateDirectory(){directoryFrame=0;if(!activeRow)return;activeRow.style.setProperty('--directory-x',px+'px');activeRow.style.setProperty('--directory-y',py+'px');}
if(directory&&!reduced()&&matchMedia('(pointer:fine)').matches){
directory.addEventListener('pointermove',ev=>{const row=ev.target.closest('.directory-row');if(!row||!directory.contains(row)){clearDirectory();return;}if(activeRow!==row){clearDirectory();activeRow=row;row.classList.add('directory-active');}const r=row.getBoundingClientRect();px=ev.clientX-r.left;py=ev.clientY-r.top;if(!directoryFrame)directoryFrame=requestAnimationFrame(updateDirectory);},{passive:true,signal});
directory.addEventListener('pointerleave',clearDirectory,{signal});
}
let entryObserver=null;
if(!reduced()&&typeof IntersectionObserver==='function'){
const entries=all('.platform-feature,.purpose-panel,.technology-grid a,.corporate-technology article,.company-editorial,.contact-editorial,.directory-row,.clean-workflow article,.clean-details article',root);
entryObserver=new IntersectionObserver(items=>{let order=0;for(const item of items){if(!item.isIntersecting)continue;entryObserver.unobserve(item.target);if(item.target.animate){item.target.animate([{opacity:.72,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:540,delay:Math.min(order++,3)*55,easing:'cubic-bezier(.2,.7,.2,1)'});}}},{threshold:.12});
entries.forEach(el=>entryObserver.observe(el));
}
if(directory){
directory.addEventListener('keydown',ev=>{if(!['ArrowDown','ArrowUp','Home','End'].includes(ev.key)||ev.altKey||ev.ctrlKey||ev.metaKey||ev.shiftKey)return;const links=all('.directory-row',directory),i=links.indexOf(ev.target.closest('.directory-row'));if(i<0)return;const next=ev.key==='Home'?0:ev.key==='End'?links.length-1:Math.max(0,Math.min(links.length-1,i+(ev.key==='ArrowDown'?1:-1)));ev.preventDefault();links[next]?.focus();},{signal});
}
const pageHeading=select('.detail-head h1,.corporate-page-head h1',root);
if(pageHeading&&!reduced()&&pageHeading.animate)pageHeading.animate([{opacity:.6,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:620,easing:'cubic-bezier(.2,.7,.2,1)'});
const platformGrid=select('.defense-platforms',root);
let platformFrame=0,platformActive=null,platformX=0,platformY=0;
function releasePlatform(){if(platformActive)platformActive.classList.remove('platform-active');platformActive=null;if(platformFrame){cancelAnimationFrame(platformFrame);platformFrame=0;}}
if(platformGrid&&!reduced()&&matchMedia('(pointer:fine)').matches){
platformGrid.addEventListener('pointermove',ev=>{const card=ev.target.closest('.platform-feature');if(!card){releasePlatform();return;}if(platformActive!==card){releasePlatform();platformActive=card;card.classList.add('platform-active');}const r=card.getBoundingClientRect();platformX=(ev.clientX-r.left)/r.width*100;platformY=(ev.clientY-r.top)/r.height*100;if(!platformFrame)platformFrame=requestAnimationFrame(()=>{platformFrame=0;if(platformActive){platformActive.style.setProperty('--px',platformX+'%');platformActive.style.setProperty('--py',platformY+'%');}});},{passive:true,signal});
platformGrid.addEventListener('pointerleave',releasePlatform,{signal});
}
function update(){frame=0;if(closed)return;const top=window.scrollY||0;const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);if(bar)bar.style.transform='scaleX('+Math.min(1,Math.max(0,top/max))+')';
const boundary=(select('.header')?.offsetHeight||72)+(select('.project-index',root)?.offsetHeight||0)+65;let active=null,closest=-Infinity;
for(const item of sections){const y=item.section.getBoundingClientRect().top;if(y<=boundary&&y>closest){closest=y;active=item.button;}}
for(const b of sectionButtons){if(b===active)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current');}
if(!reduced()&&heroImage){const r=hero.getBoundingClientRect();heroImage.style.setProperty('--hero-shift',Math.min(72,Math.max(0,-r.top*.14))+'px');heroImage.style.setProperty('--hero-x',pointerX+'px');heroImage.style.setProperty('--hero-y',pointerY+'px');}
if(!reduced()&&cover){const r=cover.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){const f=Math.max(-1,Math.min(1,(r.top-innerHeight*.45)/innerHeight));cover.style.setProperty('--cover-shift',(-f*24)+'px');}}
if(!reduced()){for(const img of all('.project-card .media-slot img',root)){const card=img.closest('.project-card');if(!card||card.dataset.project==='sram-puf')continue;const r=card.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;const f=Math.max(-1,Math.min(1,(r.top+r.height/2-innerHeight/2)/innerHeight));img.style.setProperty('--mg-y',(-f*14).toFixed(1)+'px');}}
}
function schedule(){if(!frame)frame=requestAnimationFrame(update);}
window.addEventListener('scroll',schedule,{passive:true,signal});window.addEventListener('resize',schedule,{passive:true,signal});
if(!reduced()&&typeof IntersectionObserver==='function'){observer=new IntersectionObserver(items=>{for(const item of items){if(item.isIntersecting){item.target.classList.add('polish-visible');observer.unobserve(item.target);}}},{threshold:.08});for(const el of all('.project-card,.next,.spec,.step-detail,.problem-grid,.overview,.head-row,.profile-columns',root)){el.classList.add('polish-reveal');observer.observe(el);}}
schedule();
return()=>{closed=true;releasePlatform();clearDirectory();close();abort.abort();observer?.disconnect();entryObserver?.disconnect();if(frame)cancelAnimationFrame(frame);if(bar)bar.style.transform='scaleX(0)';};
}
window.PortfolioPolish={mount};
})();