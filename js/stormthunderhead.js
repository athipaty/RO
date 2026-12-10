"use strict";
/* ================= the Stormcaller as a Thunderhead Mage (v2.3.260, user approved) =================
   The storm itself, so it no longer looks like the indigo Arcanist: a storm-grey robe with a glowing zigzag lightning
   hem, a puffy white-and-grey stormcloud mantle round the shoulders, the Arcanist's crystal grown into a charged sky-blue
   storm gem with three sparks circling it, a dark front panel with a glowing gold bolt, copper bracers wound with wire
   where a small spark jumps now and then, two long tattered storm streamers behind, a belt with a copper clasp.
   The v2.0.17 blue robe stays in WARDEN_LOOKS as stormcaller_v2. */
if(typeof WARDEN_LOOKS!=='undefined'&&WARDEN_LOOKS.stormcaller){WARDEN_LOOKS.stormcaller_v2=WARDEN_LOOKS.stormcaller;delete WARDEN_LOOKS.stormcaller;}
const STORM_THUNDERHEAD={fam:'storm2',robe:'#3e4a62',body:'#3e4a62',sleeve:'#3e4a62',slate2:'#2c3548',cloud:'#e4eaf2',cloud2:'#a8b4c4',bolt:'#ffe14a',bolt2:'#c89a10',cyan:'#9fe0ff',copper:'#c87a3a',copper2:'#8a4e22',belt:'#2a2030',pant:'#1e2230',boot:'#1e2230',tall:1};
if(typeof OUTFITS!=='undefined'){OUTFITS.arcanist=OUTFITS.arcanist||{};OUTFITS.arcanist.stormcaller=STORM_THUNDERHEAD;}
const scGl=(fn,c,b=7)=>{ctx.save();ctx.shadowColor=c||STORM_THUNDERHEAD.cyan;ctx.shadowBlur=b*(.75+.25*Math.sin(now*7));try{fn();}finally{ctx.restore();}};
const scZig=(x0,y0,x1,n,a)=>{ctx.beginPath();for(let i=0;i<=n;i++){ctx.lineTo(x0+(x1-x0)*i/n,y0+(i%2?a:-a));}ctx.stroke();};
if(typeof outfitPart==='function'){const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='storm2')return _op.apply(this,arguments);
 const {x,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){ // two long tattered storm streamers whipping in the wind, with a spark running down
    for(const s of [-1,1]){const w=Math.sin(now*4+s)*1.6;ctx.fillStyle=s===f?K.slate2:K.robe;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x+s*3,by-14);ctx.lineTo(x+s*8,by-14);
      ctx.quadraticCurveTo(x+s*13-f*3+sway+w,by-4,x+s*15-f*5+sway+w*1.6,by+6);ctx.lineTo(x+s*12-f*4+sway+w,by+3.6);ctx.lineTo(x+s*10.4-f*4+sway+w,by+7);ctx.quadraticCurveTo(x+s*7-f*2+sway*.5,by-3,x+s*3,by-14);ctx.closePath();fs();}}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // fitted sleeves, copper bracers wound with wire; a tiny spark jumps between the coils
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.copper;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.52,-3.3,L*.36,6.6,1.6);fs();
    ctx.strokeStyle=K.copper2;ctx.lineWidth=.8;for(const d of [.58,.66,.74,.82]){ctx.beginPath();ctx.moveTo(L*d,-3);ctx.lineTo(L*d+.8,3);ctx.stroke();}
    if(Math.sin(now*9+sx)>.3)scGl(()=>{ctx.strokeStyle=K.cyan;ctx.lineWidth=.9;scZig(L*.56,-4.4,L*.86,3,.9);});ctx.restore();}
  else if(part==='torso'){
    // a zigzag lightning hem on the robe
    scGl(()=>{ctx.strokeStyle=K.bolt;ctx.lineWidth=1.1;scZig(x-9.4,by+5.6,x+9.4,14,.8);},K.bolt,4);
    if(!bk){
      // a dark front panel with a gold bolt running down it
      ctx.fillStyle=K.slate2;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-2.4,by-12);ctx.lineTo(x+2.4,by-12);ctx.lineTo(x+3,by+5.4);ctx.lineTo(x-3,by+5.4);ctx.closePath();fs();
      scGl(()=>{ctx.fillStyle=K.bolt;ctx.strokeStyle=K.bolt2;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(x+.8,by-1);ctx.lineTo(x-1.4,by+2.4);ctx.lineTo(x+.2,by+2.4);ctx.lineTo(x-.8,by+5);ctx.lineTo(x+1.6,by+1.4);ctx.lineTo(x,by+1.4);ctx.closePath();ctx.fill();ctx.stroke();},K.bolt,5);
      // the crystal of the Arcanist, now a charged storm gem with a ring of sparks
      scGl(()=>{ctx.fillStyle=K.cyan;ctx.strokeStyle=K.bolt;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,by-9.6);ctx.lineTo(x+2,by-6.6);ctx.lineTo(x,by-3.6);ctx.lineTo(x-2,by-6.6);ctx.closePath();ctx.fill();ctx.stroke();},K.cyan,8);
      ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(x-.5,by-7.2,.6,0,7);ctx.fill();
      for(let i=0;i<3;i++){const a=now*5+i*2.1;ctx.fillStyle=K.bolt;ctx.beginPath();ctx.arc(x+Math.cos(a)*3.6,by-6.6+Math.sin(a)*2.4,.55,0,7);ctx.fill();}}
    // the storm-cloud mantle: puffy grey-white clouds round the shoulders
    for(const s of [-1,1]){ctx.fillStyle=K.cloud2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;for(const [a,b,r] of [[10.4,-11,3],[7.6,-9.4,3.2],[5,-12,3]]){ctx.beginPath();ctx.arc(x+s*a,by+b+.6,r,0,7);fs();}
      ctx.fillStyle=K.cloud;for(const [a,b,r] of [[10.4,-11.6,2.6],[7.6,-10,2.8],[5,-12.6,2.6]]){ctx.beginPath();ctx.arc(x+s*a,by+b,r,0,7);ctx.fill();}}
    // belt with a copper clasp
    ctx.strokeStyle=OL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-8,by-1.6);ctx.lineTo(x+8,by-1.6);ctx.stroke();ctx.strokeStyle=K.belt;ctx.lineWidth=1.8;ctx.stroke();
    ctx.fillStyle=K.copper;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(x-1.6,by-3,3.2,2.8,.6);fs();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};}
