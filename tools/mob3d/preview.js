const {player,newRoom,wait}=require(''+require('path').join(__dirname,'../../tests/')+'helpers');
(async()=>{const g=await player('Dir',newRoom()+'&lang=en',{server:'http://127.0.0.1:9'});await wait(1500);
const ids=(process.argv[3]||'greylupe').split(','),SC=2;
const url=await g.ev(async(ids,SC)=>{const CW=130,CH=95,dirs=[['→',1,-1],['↘',1,0],['↓',1,1],['←',-1,1]];
 const c=document.createElement('canvas');c.width=(dirs.length*CW)*SC;c.height=ids.length*2*CH*SC;const gg=c.getContext('2d'),main=ctx,n0=now;
 gg.fillStyle='#6d8a4e';gg.fillRect(0,0,c.width,c.height);const pn=performance.now;let fake=1e6;performance.now=()=>fake;const BOSS={greylupe:'lupealpha',hopper:'hopperchief',ridgeram:'hornback'};
 ids.forEach((id,ri)=>{for(const on of [0,1])dirs.forEach(([lab,dx,dy],ci)=>{if(lab==='boss'&&(!on||!BOSS[id]))return;window.MOB3D_OFF=!on;
   const m=spawnMob(lab==='boss'?BOSS[id]:id);mobs.push(m);m.idx=mobs.length-1;ctx=gg;
   for(let i=0;i<30;i++){now=n0+i/30;fake+=1000/30;m.x=5000+(dx||0)*i*2;m.y=5000+(dy||0)*i*2;m.moving=true;m.face=(dx-dy)>=0?1:-1;
     gg.setTransform(SC,0,0,SC,(ci*CW+CW/2)*SC,((ri*2+on)*CH+CH-22)*SC);gg.save();gg.translate(-m.x,-m.y);
     if(i===29)drawMob(m);else{const sc=document.createElement('canvas').getContext('2d');sc.setTransform(gg.getTransform());ctx=sc;drawMob(m);ctx=gg;}gg.restore();}
   mobs.pop();
   gg.setTransform(1,0,0,1,0,0);gg.fillStyle='rgba(0,0,0,.55)';gg.fillRect(ci*CW*SC,(ri*2+on)*CH*SC,CW*SC,14*SC);gg.fillStyle='#ffe08a';gg.font=`bold ${9*SC}px sans-serif`;
   gg.fillText(lab==='boss'?'its boss':(on?'NEW ':'NOW ')+id.slice(0,10)+' '+lab,ci*CW*SC+4,((ri*2+on)*CH+11)*SC);});});
 performance.now=pn;window.MOB3D_OFF=false;ctx=main;now=n0;return c.toDataURL('image/png');},ids,SC);
require('fs').writeFileSync(process.argv[2],Buffer.from(url.split(',')[1],'base64'));console.log(g.page.errors);await g.close();})();
