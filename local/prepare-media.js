'use strict';
const fs=require('node:fs/promises'),path=require('node:path'),crypto=require('node:crypto');
const dir=path.join(__dirname,'media');
const sources=[
  {
    "file": "urban-aerial-reference.jpg",
    "title": "Aerial view of Chicago looking northeast.jpg",
    "credit": "Aerial photography reference — Christopher Ziemnowicz (CZmarlin), public domain. Not ACROM flight data.",
    "license": "https://creativecommons.org/publicdomain/mark/1.0/",
    "url": "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Chicago_looking_northeast.jpg"
  },
  {
    "file": "gcs-reference.jpg",
    "title": "\"Wing GCS\" Portable Ground Control Station for UAVs (drones) from Worthington Sharpe.jpg",
    "credit": "Ground station reference — Samworthington, CC BY-SA 4.0. Not the VIHANGA interface.",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "url": "https://commons.wikimedia.org/wiki/File:%22Wing_GCS%22_Portable_Ground_Control_Station_for_UAVs_(drones)_from_Worthington_Sharpe.jpg"
  },
  {
    "file": "stm32-reference.jpg",
    "title": "Embedded World 2016, Stm32 Nucleo.jpg",
    "credit": "STM32 Nucleo-F411RE reference — Ordercrazy, CC0. Not the two laboratory boards.",
    "license": "https://creativecommons.org/publicdomain/zero/1.0/",
    "url": "https://commons.wikimedia.org/wiki/File:Embedded_World_2016%2C_Stm32_Nucleo.jpg"
  },
  {
    "file": "silicon-reference.jpg",
    "title": "Silicon die.jpg",
    "credit": "Silicon die reference — Le hollandais volant, CC BY 4.0. Not project hardware.",
    "license": "https://creativecommons.org/licenses/by/4.0/",
    "url": "https://commons.wikimedia.org/wiki/File:Silicon_die.jpg"
  },
  {
    "file": "drone-reference.jpg",
    "title": "Quadcopter camera drone in flight.jpg",
    "credit": "Civilian drone reference — Josh Sorenson, CC0. Not a detection result.",
    "license": "https://creativecommons.org/publicdomain/zero/1.0/",
    "url": "https://commons.wikimedia.org/wiki/File:Quadcopter_camera_drone_in_flight.jpg"
  },
  {
    "file": "5g-reference.jpg",
    "title": "Deutsche Telekom 5G-Empfänger SE - board - Quectel RG520N-EU-1450.jpg",
    "credit": "Commercial 5G module reference — © Raimond Spekking, CC BY-SA 4.0. Not the project PCB.",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "url": "https://commons.wikimedia.org/wiki/File:Deutsche_Telekom_5G-Empf%C3%A4nger_SE_-_board_-_Quectel_RG520N-EU-1450.jpg"
  }
];

function urls(title){const name=title.replace(/ /g,'_'),hash=crypto.createHash('md5').update(name).digest('hex'),p=hash[0]+'/'+hash.slice(0,2)+'/'+encodeURIComponent(name);return ['https://upload.wikimedia.org/wikipedia/commons/thumb/'+p+'/1280px-'+encodeURIComponent(name),'https://upload.wikimedia.org/wikipedia/commons/'+p];}
async function get(url){const r=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(20000),headers:{'User-Agent':'PersonalPortfolioReferenceMedia/2.0 (local educational portfolio)'}});if(!r.ok)throw Error('HTTP '+r.status);if(!/^image\/jpeg/i.test(r.headers.get('content-type')||''))throw Error('Unexpected content type');const len=Number(r.headers.get('content-length')||0);if(len>16000000)throw Error('Image too large');const bytes=Buffer.from(await r.arrayBuffer());if(bytes.length<1000||bytes.length>16000000||bytes[0]!==255||bytes[1]!==216)throw Error('Invalid JPEG');return bytes;}
async function main(){await fs.mkdir(dir,{recursive:true});let count=0;for(const item of sources){const out=path.join(dir,item.file);try{const existing=await fs.readFile(out);if(existing.length>1000&&existing[0]===255&&existing[1]===216){console.log(item.file+': cached');count++;continue;}}catch{}let ok=false,last;for(const url of urls(item.title)){try{const bytes=await get(url);await fs.writeFile(out,bytes);console.log(item.file+': saved');count++;ok=true;break;}catch(e){last=e;}}if(!ok)console.warn(item.file+': '+last?.message+'; text-only fallback retained.');}console.log(count+'/'+sources.length+' reference photographs available.');}
main().catch(e=>{console.error(e);process.exitCode=1;});