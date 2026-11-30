'use strict';
(function(){
const root=document.documentElement,screen=document.querySelector('.boot-screen'),mark=screen?.querySelector('.boot-mark'),curtain=screen?.querySelector('.boot-curtain'),target=document.querySelector('.header .brand svg');
if(!root.classList.contains('boot-pending')||!screen||!mark||!target){root.classList.remove('boot-pending');return;}
let ended=false;function finish(){if(ended)return;ended=true;root.classList.remove('boot-pending');screen.remove();clearTimeout(timer);}
const timer=setTimeout(finish,2800);
if(!mark.animate||!curtain.animate){finish();return;}
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
(async()=>{try{await mark.animate([{opacity:0,transform:'scale(.78)'},{opacity:1,transform:'scale(1)'}],{duration:410,easing:'cubic-bezier(.2,.7,.2,1)',fill:'forwards'}).finished;await delay(300);if(ended)return;const a=mark.getBoundingClientRect(),b=target.getBoundingClientRect();const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2,scale=b.width/a.width;if(!Number.isFinite(scale)||scale<=0){finish();return;}curtain.animate([{opacity:1},{opacity:0}],{duration:820,delay:100,easing:'ease-in-out',fill:'forwards'});await mark.animate([{transform:'translate(0px,0px) scale(1)',opacity:1},{transform:'translate('+dx+'px,'+dy+'px) scale('+scale+')',opacity:1}],{duration:850,easing:'cubic-bezier(.68,0,.18,1)',fill:'forwards'}).finished;finish();}catch{finish();}})();
window.addEventListener('resize',finish,{once:true});window.addEventListener('keydown',e=>{if(e.key==='Escape')finish();},{once:true});
})();