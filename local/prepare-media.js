'use strict';
const fs=require('node:fs/promises'),path=require('node:path');
const dir=path.join(__dirname,'media');
const sources=[
 ['aerial-reference.jpg','https://upload.wikimedia.org/wikipedia/commons/c/cd/Orthophoto_vs_airphoto.jpg'],
 ['stm32-reference.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Embedded_World_2016%2C_Stm32_Nucleo.jpg/960px-Embedded_World_2016%2C_Stm32_Nucleo.jpg'],
 ['5g-reference.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Deutsche_Telekom_5G-Empf%C3%A4nger_SE_-_board_-_Quectel_RG520N-EU-1450.jpg/960px-Deutsche_Telekom_5G-Empf%C3%A4nger_SE_-_board_-_Quectel_RG520N-EU-1450.jpg']
];
async function main(){await fs.mkdir(dir,{recursive:true});for(const [name,url] of sources){const out=path.join(dir,name);try{const old=await fs.stat(out);if(old.size>1000){console.log(name+': already cached');continue;}}catch{}try{const r=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(25000),headers:{'User-Agent':'PersonalPortfolioReferenceMedia/1.0 (one-time local download)'}});if(!r.ok)throw Error('HTTP '+r.status);if(!/^image\/jpeg/i.test(r.headers.get('content-type')||''))throw Error('Unexpected content type');const bytes=Buffer.from(await r.arrayBuffer());if(bytes.length<1000||bytes.length>15000000||bytes[0]!==255||bytes[1]!==216)throw Error('Invalid JPEG');await fs.writeFile(out,bytes,{flag:'wx'});console.log(name+': saved');}catch(e){console.warn(name+': '+e.message+'; existing visual remains available.');}}}
main().catch(e=>{console.error(e);process.exitCode=1;});