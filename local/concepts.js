'use strict';
(function(){
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const stroke='#c7c7c7',muted='#777',ink='#161616';
const label=(x,y,t,size=16,anchor='middle',color='#dedede')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+color+'" font-size="'+size+'">'+esc(t)+'</text>';
const rect=(x,y,w,h,fill=ink,line='#777',r=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+line+'"/>';
const path=(d,color=stroke,w=1.5,extra='')=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const circle=(x,y,r,fill=ink,line=stroke)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+line+'"/>';
const group=(x,y,body)=>'<g transform="translate('+x+' '+y+')">'+body+'</g>';
function icon(type){
if(type==='aircraft')return path('M-28-22L28 22M28-22L-28 22',stroke,4)+[[-32,-25],[32,-25],[-32,25],[32,25]].map(([x,y])=>circle(x,y,15)+path('M'+(x-9)+' '+y+'h18')).join('')+rect(-13,-10,26,20,'#aaa','#ddd',3);
if(type==='network')return circle(0,15,3,'#ddd')+path('M-12 6Q0-5 12 6M-23-5Q0-25 23-5M-34-17Q0-46 34-17');
if(type==='cloud')return path('M-29 17H26C45 17 45-7 28-10C24-29-3-33-13-17C-32-25-48-8-40 7Q-37 17-29 17Z',stroke,2);
if(type==='screen')return rect(-39,-26,78,52)+path('M-33-17H33M-12 26V34M12 26V34M-24 34H24M-28 0h9l6-8 8 15 8-10h20');
if(type==='memory')return rect(-30,-30,60,60,'#242424')+Array.from({length:6},(_,i)=>path('M'+(-22+i*9)+' -38v8M'+(-22+i*9)+' 30v8M-38 '+(-22+i*9)+'h8M30 '+(-22+i*9)+'h8')).join('')+rect(-19,-19,38,38,'#aaa','#ddd');
if(type==='record')return rect(-24,-29,48,58)+path('M-14-15H14M-14-4H14M-14 7H14M-14 18H4');
if(type==='camera')return rect(-31,-20,62,40)+circle(0,0,14)+circle(0,0,6)+path('M-20-20l6-7h19l6 7');
if(type==='shield')return path('M0-30L28-19V0Q25 22 0 34Q-25 22-28 0V-19Z',stroke,2)+path('M-10 1l7 8 15-17',stroke,2.5);
if(type==='power')return rect(-30,-16,60,32)+path('M30-8h5v16h-5M-15 0h30M0-10v20');
if(type==='module')return rect(-36,-26,72,52,'#252525')+rect(-20,-14,40,28,'#aaa','#ddd')+Array.from({length:7},(_,i)=>path('M'+(-27+i*9)+' 26v7')).join('');
if(type==='gps')return circle(0,0,27)+circle(0,0,14)+path('M-35 0h14M21 0h14M0-35v14M0 21v14')+circle(0,0,3,'#eee');
if(type==='map')return rect(-34,-26,68,52)+path('M-11-26v52M11-26v52M-34-3h68M-34 13h68',muted)+path('M-26 18l18-13 15 6 20-22',stroke,1.5);
return icon('record');
}
function frame(x,y,w,h,title,sub,type){
return rect(x,y,w,h)+group(x+w/2,y+64,icon(type))+label(x+w/2,y+h-43,title,18)+label(x+w/2,y+h-20,sub,13,'middle','#aaa');
}
function line(d){return path(d,muted,1.6)+path(d,'#eee',1.8,'class="concept-flow" stroke-dasharray="5 190"');}
function panel(x,y,w,h,title,items){
return rect(x,y,w,h)+label(x+20,y+30,title,18,'start')+path('M'+x+' '+(y+46)+'h'+w,'#555',1)+items.map((s,i)=>{const cw=w/items.length,xx=x+cw*i;return (i?path('M'+xx+' '+(y+46)+'v'+(h-46),'#444',1):'')+label(xx+cw/2,y+82,s,15);}).join('');
}
function memory(x,y,variant){
return group(x,y,Array.from({length:48},(_,i)=>{const b=((i*17+Math.floor(i/8)*5+variant*3)%19)>8;return rect((i%8)*13,Math.floor(i/8)*13,10,10,b?'#c8c8c8':'#252525',b?'#ddd':'#555',0);}).join(''));
}
const records={
vihanga:{title:'Aircraft, network and operator.',intro:'VIHANGA encompasses aircraft-side integration, network infrastructure and its own ground control station.',caption:'System concept. Local connectivity, cloud relay development and a separate camera stream are documented; reliable remote telemetry and end-to-end 5G field operation remain under validation.',draw:()=>frame(45,50,180,172,'Aircraft','Vehicle information','aircraft')+frame(255,50,180,172,'Network','Cellular access intended','network')+frame(465,50,180,172,'Cloud','Relay infrastructure','cloud')+frame(675,50,180,172,'Ground station','Operator workspace','screen')+line('M225 136H255')+line('M435 136H465')+line('M645 136H675')+panel(130,275,640,108,'Operator information',['Telemetry','Video','Connection state'])+line('M765 222V248H450V275')},
vyoma:{title:'One aircraft. Multiple onboard systems.',intro:'VYOMA brings flight electronics and navigation hardware together in a quadcopter integration project.',caption:'Illustrative component grouping, not a wiring diagram or flight validation record.',draw:()=>group(450,160,'<g transform="scale(2.05)">'+icon('aircraft')+'</g>')+frame(38,40,190,150,'GPS 1','Navigation hardware','gps')+frame(672,40,190,150,'GPS 2','Navigation hardware','gps')+frame(38,238,190,150,'Flight electronics','System integration','module')+frame(672,238,190,150,'Power system','Aircraft hardware','power')+line('M228 115H330')+line('M672 115H570')+line('M228 313H335V224')+line('M672 313H565V224')+label(450,263,'VYOMA',24)+label(450,290,'AIRCRAFT INTEGRATION',13,'middle','#aaa')},
sivrak:{title:'Identity begins in the silicon.',intro:'The underlying SRAM-PUF study evaluated device-derived cryptographic key reconstruction. SIVRAK extends that research toward hardware-rooted aircraft identity.',caption:'Illustrative research workflow, not raw SRAM captures or actual key material. Aircraft authentication remains a development objective.',draw:()=>frame(35,58,170,184,'STM32','Physical variation','memory')+rect(242,58,170,184)+memory(275,80,0)+label(327,199,'SRAM startup',17)+label(327,222,'Protected capture',13,'middle','#aaa')+rect(449,58,170,184)+memory(482,80,1)+label(534,199,'Reconstruction',17)+label(534,222,'Stable bits / correction',13,'middle','#aaa')+frame(656,58,209,184,'Derived key','Device identity research','shield')+line('M205 150H242')+line('M412 150H449')+line('M619 150H656')+panel(135,292,630,100,'Laboratory research scope',['Two devices','200 PEC captures','256-bit key'])},
vorlant:{title:'A visual navigation research concept.',intro:'VORLANT investigates onboard position estimation from visual observations and offline geographic references.',caption:'High-level research illustration only. It does not show a flight route, actual location, live matching results or validated navigation performance.',draw:()=>frame(55,48,240,170,'Visual observations','Onboard camera','camera')+frame(605,48,240,170,'Offline reference','Geographic imagery','map')+line('M175 218V254H340V275')+line('M725 218V254H560V275')+panel(245,275,410,105,'VORLANT research',['Position estimation','Evaluation'])+label(450,129,'Onboard research',20)+label(450,155,'No field results shown',13,'middle','#aaa')},
'5g':{title:'Cellular connectivity as a hardware research program.',intro:'The 5G communications module explores an embedded communications hardware component distinct from VIHANGA.',caption:'Conceptual component illustration. No manufactured custom module, network coverage or measured performance is represented.',draw:()=>frame(56,75,205,190,'Embedded host','Monitoring information','module')+rect(325,55,250,230)+group(450,140,'<g transform="scale(1.6)">'+icon('module')+'</g>')+label(450,238,'Cellular module',21)+label(450,261,'Hardware concept',13,'middle','#aaa')+frame(639,75,205,190,'Network access','Service dependent','network')+line('M261 170H325')+line('M575 170H639')+panel(160,320,580,100,'Development considerations',['Integration','Feasibility','Validation'])},
'counter-uav':{title:'From observations to an operator record.',intro:'The Counter-UAV project explores presentation and review of supplied airspace observations in a MATLAB interface demonstration.',caption:'Demonstration information flow only. No live detection, tracking performance, target identification or interception capability is represented.',draw:()=>frame(50,52,220,180,'Observation records','Demonstration data','record')+rect(330,38,520,255)+label(350,68,'OPERATOR WORKSPACE',17,'start')+path('M330 84H850','#555')+rect(350,103,240,168,'#191919','#555')+label(470,127,'Observation review',15)+[0,1,2].map(i=>rect(370,143+i*38,200,28,'#222','#555')+path('M385 '+(157+i*38)+'h65m15 0h60','#aaa')).join('')+rect(610,103,220,168,'#191919','#555')+group(720,173,icon('record'))+label(720,246,'Incident context',15)+line('M270 142H330')+panel(245,325,410,100,'Review',['Recorded context','Documentation'])+line('M590 293V325')}
};
function render(id){
 const item=records[id];if(!item)return '';
 const gid='concept-grid-'+id,tid='concept-title-'+id,did='concept-desc-'+id;
 return '<section class="section wrap influx-concept concept-section" id="concept"><div class="influx-intro"><h2>'+esc(item.title)+'</h2><p>'+esc(item.intro)+'</p></div><figure class="influx-figure"><div class="influx-graphic concept-graphic" tabindex="0" aria-label="Scrollable technical illustration"><svg viewBox="0 0 900 440" role="img" aria-labelledby="'+tid+' '+did+'"><title id="'+tid+'">'+esc(item.title)+'</title><desc id="'+did+'">'+esc(item.caption)+'</desc><defs><pattern id="'+gid+'" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#252525" stroke-width=".7"/></pattern></defs><rect width="900" height="440" fill="#101010"/><rect width="900" height="440" fill="url(#'+gid+')"/>'+item.draw()+'</svg></div><figcaption>'+esc(item.caption)+'</figcaption></figure></section>';
}
window.AcromConcepts={render,ids:Object.keys(records)};
})();