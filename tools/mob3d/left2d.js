const {player,newRoom,wait}=require(''+require('path').join(__dirname,'../../tests/')+'helpers');
(async()=>{const g=await player('L',newRoom()+'&lang=en',{server:'http://127.0.0.1:9'});await wait(1200);
console.log(await g.ev(()=>{const by={};for(const id in MOBS){const d=MOBS[id];if(d.boss||d.world||MOB3D[id]||(typeof BOSS3D!=='undefined'&&BOSS3D[id]))continue;(by[d.shape||'?']=by[d.shape||'?']||[]).push(id+'('+d.lv+')');}
 return Object.entries(by).map(([k,v])=>k+' '+v.length+': '+v.join(' ')).join('\n');}));await g.close();})();
