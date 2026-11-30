'use strict';
/* Project-specific display widgets. All data are local; no connection to vehicles. */
(function(){
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>Array.from(r.querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={
 acrom:['Map preparation','Visual observations','Route planning','Navigation integration'],
 vihanga:['Vehicle connection','Telemetry','Video','Mission records'],
 'sram-puf':['Startup state','Enrollment','Reconstruction','Experimental results'],
 hrot:['Hardware identity','Credential handling','Verification','Security boundary'],
 'counter-uav':['Observation records','Airspace overview','Incident review','Evaluation'],
 '5g':['Requirements','Host interface','Network access','Evaluation']
};
const copy={
 acrom:[['Offline map','Georeferenced imagery','Local map storage'],['Camera video','Geographic reference','Position estimate'],['Destination','Map context','Proposed route'],['Position','Planning','Navigation interface']],
 vihanga:[['Vehicle data','Local / remote link','Ground station'],['Flight state','Telemetry messages','Operator display'],['Camera','Video stream','Video workspace'],['Mission record','Map workspace','Operator review']],
 'sram-puf':[['Power cycle','Early capture','Startup snapshot'],['Repeated samples','Stable positions','Enrollment record'],['Selected bits','Error correction','256-bit key'],['Two devices','200 captures','Controlled study']],
 hrot:[['Physical device','Trust anchor','Device identity'],['Credential material','Protected handling','Identity record'],['Device','Verification process','Verifier'],['Threat model','Scope','Evidence']],
 'counter-uav':[['Observation','Record','Review'],['Data sources','Common display','Operator'],['Recorded event','Context','Review'],['Data quality','Coverage','Validation']],
 '5g':[['Monitoring data','Link requirements','Module concept'],['Host platform','Data interface','Cellular module'],['Cellular service','Network access','Remote endpoint'],['Prototype','Measurements','Validation']]
};
const refs={
 acrom:{file:'aerial-reference.jpg',credit:'Aerial photograph and orthoimage — USGS, public domain. Reference material, not ACROM flight data.',url:'https://commons.wikimedia.org/wiki/File:Orthophoto_vs_airphoto.jpg'},
 'sram-puf':{file:'stm32-reference.jpg',credit:'STM32 Nucleo-F411RE reference photograph — Thomas Springer, CC0. Not the two laboratory units.',url:'https://commons.wikimedia.org/wiki/File:Embedded_World_2016,_Stm32_Nucleo.jpg'},
 '5g':{file:'5g-reference.jpg',credit:'Commercial 5G module reference — © Raimond Spekking / CC BY-SA 4.0 (via Wikimedia Commons). Not the project PCB.',url:'https://commons.wikimedia.org/wiki/File:Deutsche_Telekom_5G-Empf%C3%A4nger_SE_-_board_-_Quectel_RG520N-EU-1450.jpg'}
};
const originals={acrom:'acrom.jpg',vihanga:'vihanga.jpg','sram-puf':'sram-puf.jpg',hrot:'hrot.jpg',kingsley:'kingsley.jpg','counter-uav':'counter-uav.jpg','5g':'5g.jpg'};
const charts=[
 ['Board 1',4.9012],['Board 2',4.7963],['Between boards',50.41]
];
function flow(id,i){return '<div class="ex-flow">'+copy[id][i].map((s,j)=>'<div class="ex-flow-node"><span>'+String(j+1).padStart(2,'0')+'</span><strong>'+esc(s)+'</strong></div>').join('<span class="ex-flow-arrow" aria-hidden="true">→</span>')+'</div>';}
function memory(i){if(i===3)return '<div class="ex-chart"><h4>Mean Hamming distance</h4>'+charts.map(([n,v])=>'<div class="ex-chart-row"><span>'+esc(n)+'</span><div class="ex-track"><i style="width:'+v+'%"></i></div><b>'+v.toFixed(2)+'%</b></div>').join('')+'<p>Raw within-device and between-device observations from the two-board study.</p></div>';const a=Array.from({length:128},(_,n)=>{const v=((n*17+n%7*3+11)%23)<11;const active=i===1?n%4===0:i===2?n%7!==0:true;return '<i class="'+(v?'bit-one ':'')+(active?'':'bit-dim')+'"></i>';}).join('');return '<div class="ex-memory"><div class="ex-bits" aria-hidden="true">'+a+'</div><p>'+['Example startup bit pattern','Example selection of stable positions','Example reconstructed material'][i]+' — illustrative, not secret key data.</p></div>';}
function observation(i){const rows=[['01','Observation A','Recorded'],['02','Observation B','Recorded'],['03','Observation C','Reviewed']];return '<div class="ex-record"><div class="ex-record-head"><strong>'+['Observation records','Airspace overview','Incident history','Evaluation record'][i]+'</strong><span>Sample records</span></div>'+rows.map(([n,name,status])=>'<div class="ex-record-row"><span>'+n+'</span><b>'+name+'</b><span>'+status+'</span></div>').join('')+'<p>Demonstration records only; no live sensing or operational control.</p></div>';}
function vihanga(i){return '<div class="ex-operator"><div class="ex-record-head"><strong>'+labels.vihanga[i]+'</strong><span>Interface demonstration</span></div><div class="ex-operator-image"><img src="assets/vihanga.svg" alt="Illustrated ground station interface" loading="lazy"></div><div class="ex-operator-footer">'+[['Connection','MAVLink'],['Flight information','Telemetry'],['Video source','Separate stream'],['Mission information','Map and records']][i].map(x=>'<span>'+esc(x)+'</span>').join('')+'</div></div>';}
function acrom(i){return '<div class="ex-terrain"><img src="assets/terrain.jpg" alt="Illustrated aerial reference terrain"><div class="ex-terrain-caption"><span>'+labels.acrom[i]+'</span><span>Illustration</span></div></div>';}
function stage(p,i){if(!copy[p.id])return '';const id=p.id;let visual=id==='sram-puf'?memory(i):id==='counter-uav'?observation(i):id==='vihanga'?vihanga(i):id==='acrom'?acrom(i):'';return '<div class="ex-stage"><div class="ex-stage-title"><span>'+esc(labels[id][i])+'</span><span>'+String(i+1).padStart(2,'0')+' / 04</span></div>'+visual+flow(id,i)+'</div>';}
function extra(p){if(p.id==='sram-puf')return '<section class="light section wrap evidence-section"><div class="head-row"><h2>Experimental results</h2></div><div class="evidence-metrics"><div><b>200</b><span>Protected early captures</span></div><div><b>2</b><span>STM32F411RE devices</span></div><div><b>256</b><span>Derived key length (bits)</span></div><div><b>2</b><span>Maximum final observed bit error</span></div></div>'+memory(3)+'<p class="evidence-note">Results are limited to the tested boards and conditions. Publication accepted at HiPC 2026.</p></section>';return '';}
async function available(path,signal){try{const r=await fetch(path,{method:'HEAD',signal,cache:'no-store'});return r.ok&&String(r.headers.get('content-type')).startsWith('image/');}catch{return false;}}
function media(root,signal){for(const el of qa('[data-media-project]',root)){const id=el.dataset.mediaProject,ref=refs[id],original=originals[id];(async()=>{let chosen=null;if(original&&await available('media/'+original,signal))chosen={file:'media/'+original,credit:'Project photograph / screenshot',url:null};else if(ref&&await available('media/'+ref.file,signal))chosen={file:'media/'+ref.file,credit:ref.credit,url:ref.url};if(!chosen||signal.aborted||!el.isConnected)return;const picture=new Image();picture.alt=chosen.credit;picture.decoding='async';picture.onload=()=>{if(signal.aborted||!el.isConnected)return;el.replaceChildren(picture);const fig=el.closest('figure');if(fig){const note=q('figcaption',fig);if(note){note.textContent=chosen.credit;if(chosen.url){const a=document.createElement('a');a.href=chosen.url;a.textContent='Source';a.target='_blank';a.rel='noopener';note.append(' · ',a);if(id==='5g'){const l=document.createElement('a');l.href='https://creativecommons.org/licenses/by-sa/4.0/';l.textContent='License';l.target='_blank';l.rel='noopener';note.append(' · ',l);}}}}};picture.src=chosen.file;})();}}
window.PortfolioExhibits={stage,extra,media,labels};
})();