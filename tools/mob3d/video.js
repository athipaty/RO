const {player,newRoom,wait}=require(''+require('path').join(__dirname,'../../tests/')+'helpers');
(async()=>{const g=await player('Vid',newRoom()+'&lang=en',{server:'http://127.0.0.1:9'});await wait(1500);
const ids=(process.argv[3]).split(','),SC=2,out=process.argv[2];
const res=await g.ev(async(ids,SC)=>{const PW=230,PH=165,PER=2,FPS=30,DUR=10,N=DUR*FPS,rows=Math.ceil(ids.length/PER);
 const c=document.createElement('canvas');c.width=PER*2*PW*SC;c.height=rows*PH*SC;const gg=c.getContext('2d'),main=ctx,n0=now,res=[];
 const pn=performance.now;let fake=1e6;performance.now=()=>fake;const scratch=document.createElement('canvas').getContext('2d');
 const ms={};ids.forEach(id=>{for(const on of [0,1]){const m=spawnMob(id);mobs.push(m);m.idx=mobs.length-1;ms[id+on]=m;}});
 // path: a full circle (all directions) 0-6s, stand 6-7.2s, bite at 7.2s, then walk back the other way
 const R=48,CX=5000,CY=5000;const at=t=>{if(t<6){const a=t/6*6.283;return[CX+Math.cos(a)*R,CY+Math.sin(a)*R,1];}if(t<7.8)return[CX+R,CY,0];const a=-(t-7.8)/6*6.283*1.6;return[CX+Math.cos(a)*R,CY+Math.sin(a)*R,1];};
 for(let fr=0;fr<N;fr++){const t=fr/FPS;fake+=1000/FPS;now=n0+t;gg.setTransform(1,0,0,1,0,0);gg.fillStyle='#6d8a4e';gg.fillRect(0,0,c.width,c.height);
  ids.forEach((id,i)=>{for(const on of [0,1]){window.MOB3D_OFF=!on;window.ML_OLDWALK=!on;window.ML_PACEOFF=!on;window.M3D_PLAIN=false;const m=ms[id+on];ctx=gg;
    const px=((i%PER)*2+on)*PW,py=Math.floor(i/PER)*PH;const [x,y,mv]=at(t),lx=m._lx0??x,ly=m._ly0??y;m._lx0=x;m._ly0=y;
    m.x=x;m.y=y;m.moving=!!mv;const sx=(x-lx)-(y-ly);if(Math.abs(sx)>.01)m.face=sx>0?1:-1;
    if(t>=7.2&&t<7.25&&!m._bit){m._bit=1;m.lunge=now;}P.x=CX+R+40;P.y=CY+10;
    gg.save();gg.beginPath();gg.rect(px*SC,py*SC,PW*SC,PH*SC);gg.clip();
    gg.setTransform(SC,0,0,SC,(px+PW/2)*SC,(py+PH/2+20)*SC);
    // ground ring of the path
    gg.strokeStyle='rgba(40,60,20,.35)';gg.lineWidth=1;gg.beginPath();for(let k=0;k<=40;k++){const a=k/40*6.283,wx=Math.cos(a)*R,wy=Math.sin(a)*R,q={x:(wx-wy)*ISO,y:(wx+wy)*ISO/2};k?gg.lineTo(q.x,q.y):gg.moveTo(q.x,q.y);}gg.stroke();
    const wx=x-CX,wy=y-CY;gg.translate((wx-wy)*ISO,(wx+wy)*ISO/2);gg.translate(-m.x,-m.y);try{drawMob(m);}catch(e){}
    gg.restore();gg.setTransform(1,0,0,1,0,0);gg.fillStyle='rgba(0,0,0,.6)';gg.fillRect(px*SC,py*SC,PW*SC,15*SC);gg.fillStyle=on?'#9effa0':'#ffe08a';gg.font=`bold ${10*SC}px sans-serif`;
    gg.fillText((on?'NEW · ':'NOW · ')+m.d.name+(t>=6&&t<7.8?(t>=7.2?' · bite':' · stands'):''),px*SC+5,(py+11)*SC);}
    gg.fillStyle='#2a3a1a';gg.fillRect(((i%PER)*2+1)*PW*SC-SC,Math.floor(i/PER)*PH*SC,2*SC,PH*SC);});
  gg.fillStyle='#1a2410';for(let k=1;k<PER;k++)gg.fillRect(k*2*PW*SC-3*SC,0,6*SC,c.height);
  res.push(c.toDataURL('image/jpeg',.85));}
 performance.now=pn;window.MOB3D_OFF=window.ML_OLDWALK=window.ML_PACEOFF=false;ctx=main;now=n0;return res;},ids,SC);
const fs=require('fs');fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out);res.forEach((u,i)=>fs.writeFileSync(`${out}/f${String(i).padStart(4,'0')}.jpg`,Buffer.from(u.split(',')[1],'base64')));console.log(res.length,g.page.errors);await g.close();})();
