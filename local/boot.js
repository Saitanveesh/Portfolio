'use strict';
(function(){
const root=document.documentElement,screen=document.querySelector('.boot-screen'),mark=screen?.querySelector('.boot-mark'),curtain=screen?.querySelector('.boot-curtain'),target=document.querySelector('.header .brand svg');
if(!root.classList.contains('boot-pending')||!screen||!mark||!target){root.classList.remove('boot-pending');return;}
let ended=false,timer=0;
function finish(){if(ended)return;ended=true;root.classList.remove('boot-pending');screen.remove();clearTimeout(timer);window.removeEventListener('resize',finish);window.removeEventListener('keydown',onKey);}
function onKey(e){if(e.key==='Escape')finish();}
timer=setTimeout(finish,5400);
if(!mark.animate||!curtain.animate){finish();return;}
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(reduced.matches){finish();return;}
const glyph=mark.querySelector('svg');
if(glyph){for(const side of ['glitch-upper','glitch-lower']){const ghost=glyph.cloneNode(true);ghost.setAttribute('class',side);mark.append(ghost);}}
window.addEventListener('resize',finish,{once:true});window.addEventListener('keydown',onKey);
(async()=>{try{
await mark.animate([{opacity:0,transform:'scale(.82)'},{opacity:1,transform:'scale(1)'}],{duration:520,easing:'cubic-bezier(.2,.7,.2,1)',fill:'forwards'}).finished;
if(ended)return;
await delay(1500);if(ended)return;
screen.classList.add('boot-glitch');
await delay(580);if(ended)return;
screen.classList.remove('boot-glitch');screen.classList.add('boot-depart');
const a=mark.getBoundingClientRect(),b=target.getBoundingClientRect(),dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2,scale=b.width/a.width;
if(!Number.isFinite(scale)||scale<=0){finish();return;}
curtain.animate([{opacity:1},{opacity:0}],{duration:900,delay:80,easing:'ease-in-out',fill:'forwards'});
await mark.animate([{transform:'translate3d(0,0,0) scale(1)',opacity:1},{transform:'translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')',opacity:1}],{duration:1050,easing:'cubic-bezier(.68,0,.18,1)',fill:'forwards'}).finished;
finish();
}catch{finish();}})();
})();