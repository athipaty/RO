"use strict";
/* ================= the Deadeye as a Gilded Sniper (v2.3.268, user approved) =================
   The Sharpshooter's master, grown out of the Longsight Marksman (js/sharplongsight.js) in black and gold: a floating
   gold reticle beside the head that turns slowly and glows, a long black duster with three gold-edged tails and a gold
   reticle stitched on the back, a gold sun-flare pauldron on the draw arm, a teal waistcoat with gold buttons and gold
   lapels, a bandolier of gold-tipped arrows, a black quiver with gold bands and gold-fletched arrows, a small gold reticle
   badge, gold cuffs, tall black boots with a gold band. The master's circle turns gold. The hooded, masked v2.0.12 look
   stays in WARDEN_LOOKS as deadeye_v2. */
if(typeof WARDEN_LOOKS!=='undefined'&&WARDEN_LOOKS.deadeye){WARDEN_LOOKS.deadeye_v2=WARDEN_LOOKS.deadeye;delete WARDEN_LOOKS.deadeye;}
const DEADEYE_GILDED={fam:'dead2',body:'#16201e',sleeve:'#16201e',coat:'#16201e',coat2:'#0c1412',teal:'#1f4a40',gold:'#ffd86a',gold2:'#b8902a',leather:'#3a2a1a',leather2:'#24180e',shirt:'#e8e0cc',fletch:'#ffe08a',belt:'#0c0c0e',pant:'#1a1c20',boot:'#1a1410',tall:1};
if(typeof OUTFITS!=='undefined'){OUTFITS.ranger=OUTFITS.ranger||{};OUTFITS.ranger.deadeye=DEADEYE_GILDED;}
// the master's aura and circle in gold; js/masterlook.js sets them later in the load order, so this runs once the page has loaded
const deGold=()=>{if(typeof JOB_LOOK!=='undefined'&&JOB_LOOK.deadeye){JOB_LOOK.deadeye.aura='#ffd86a';JOB_LOOK.deadeye.b=(JOB_LOOK.deadeye.b||[]).map(x=>x[0]==='sigil'?['sigil',{...x[1],c:'#ffd86a',t:'#fff4c8'}]:x);}};if(typeof addEventListener==='function')addEventListener('load',deGold);
const deGl=(fn,b=7)=>{ctx.save();ctx.shadowColor=DEADEYE_GILDED.gold;ctx.shadowBlur=b*(.8+.2*Math.sin(now*2.4));try{fn();}finally{ctx.restore();}};
const deReticle=(cx,cy,r,a)=>{ctx.save();ctx.translate(cx,cy);ctx.rotate(a);ctx.strokeStyle=DEADEYE_GILDED.gold;ctx.lineWidth=1.1;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.stroke();
  ctx.beginPath();for(let i=0;i<4;i++){const q=i*Math.PI/2;ctx.moveTo(Math.cos(q)*r*.45,Math.sin(q)*r*.45);ctx.lineTo(Math.cos(q)*r*1.35,Math.sin(q)*r*1.35);}ctx.stroke();ctx.fillStyle=DEADEYE_GILDED.gold;ctx.beginPath();ctx.arc(0,0,r*.16,0,7);ctx.fill();ctx.restore();};
if(typeof outfitPart==='function'){const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='dead2')return _op.apply(this,arguments);
 const {x,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // the floating gold reticle beside the head, turning slowly, as if always aiming
    deGl(()=>deReticle(x+f*15,by-26+Math.sin(now*1.6)*1.2,4.2,now*.8),8);
    // a long black duster, three tails edged in gold, a gold reticle stitched on the back
    for(const s of [-1,0,1]){const w=Math.sin(now*2.2+s)*.8,len=s?8:10;ctx.fillStyle=s?K.coat2:K.coat;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x+s*5-3.6,by-15);ctx.lineTo(x+s*5+3.6,by-15);ctx.quadraticCurveTo(x+s*7.6-f*1.5+sway*.6,by-3,x+s*9-f*2.6+sway+w,by+len);ctx.lineTo(x+s*3-f*1.8+sway*.6+w*.5,by+len-1.4);ctx.quadraticCurveTo(x+s*3-f,by-3,x+s*5-3.6,by-15);ctx.closePath();fs();
      ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+s*9-f*2.6+sway+w,by+len);ctx.lineTo(x+s*3-f*1.8+sway*.6+w*.5,by+len-1.4);ctx.stroke();}
    if(bk)deReticle(x,by-6,3.2,0);
    // a black quiver, gold bands, gold-fletched arrows
    ctx.save();ctx.translate(x-f*7.5,by-9);ctx.rotate(-f*.45+sway*.02);ctx.fillStyle=K.coat2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(-2.8,-12,5.6,17,2);fs();
    ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-2.6,-9);ctx.lineTo(2.6,-9);ctx.moveTo(-2.6,2);ctx.lineTo(2.6,2);ctx.stroke();
    for(const dx of [-1.4,.4,2]){ctx.strokeStyle='#5a4a3a';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(dx,-12);ctx.lineTo(dx,-17.4);ctx.stroke();ctx.fillStyle=K.fletch;ctx.strokeStyle=OL;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(dx,-20);ctx.lineTo(dx+1.3,-16.8);ctx.lineTo(dx,-17.6);ctx.lineTo(dx-1.3,-16.8);ctx.closePath();fs();}
    ctx.restore();}
  else if(part==='leg'){const {fx,fy}=v;
    ctx.fillStyle=K.leather2;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(fx-3.4,fy-8,6.8,5.4,1.2);fs();ctx.strokeStyle=K.gold;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(fx-3.2,fy-7.2);ctx.lineTo(fx+3.2,fy-7.2);ctx.stroke();}
  else if(part==='arm'){const {sx,sy,hx,hy2,k}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy),draw=k===f;
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.strokeStyle=K.gold;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(L*.62,-3.4);ctx.lineTo(L*.62,3.4);ctx.stroke();
    ctx.fillStyle=K.leather2;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.66,-3.1,L*.24,6.2,1.4);fs();ctx.restore();
    if(draw&&!bk){const o=sx-x>0?1:-1,px=sx+o*2.6,py=sy+2;
      // a gold sun-flare pauldron on the draw arm
      deGl(()=>{ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();for(let i=0;i<=6;i++){const a=Math.PI+i*Math.PI/6,rr=i%2?6:7.6;ctx.lineTo(px+Math.cos(a)*rr,py+Math.sin(a)*rr*.8);}ctx.closePath();fs();},5);
      ctx.fillStyle=K.coat;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(px,py,4.4,3.4,0,Math.PI,0);ctx.closePath();fs();}}
  else if(part==='torso'){
    if(!bk){
      // the coat open over a cream shirt, a teal waistcoat with gold buttons, gold lapels
      ctx.fillStyle=K.teal;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-4,by-12.6);ctx.lineTo(x+4,by-12.6);ctx.lineTo(x+4.6,by-1.4);ctx.lineTo(x-4.6,by-1.4);ctx.closePath();fs();
      ctx.fillStyle=K.gold;for(const yy of [-9,-6.2,-3.4]){ctx.beginPath();ctx.arc(x+f*1.6,by+yy,.75,0,7);ctx.fill();}
      for(const s of [-1,1]){ctx.fillStyle=K.coat;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x+s*4,by-13.6);ctx.lineTo(x+s*8,by-13.6);ctx.lineTo(x+s*8.6,by+5.8);ctx.lineTo(x+s*4.6,by+5.8);ctx.lineTo(x+s*4.6,by-1.4);ctx.lineTo(x+s*2.6,by-7);ctx.closePath();fs();
        ctx.strokeStyle=K.gold;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x+s*2.8,by-7);ctx.lineTo(x+s*4.6,by-1.4);ctx.lineTo(x+s*4.6,by+5.6);ctx.stroke();}
      // a gold reticle badge on the coat
      deGl(()=>deReticle(x-f*6.4,by+2,1.8,0),4);
      // the bandolier, gold-tipped arrows
      ctx.strokeStyle=OL;ctx.lineWidth=3.6;ctx.beginPath();ctx.moveTo(x-f*7.4,by-13.4);ctx.lineTo(x+f*7,by-1.6);ctx.stroke();ctx.strokeStyle=K.leather;ctx.lineWidth=2.2;ctx.stroke();
      for(let i=0;i<3;i++){const t=.5+i*.16,ax=x-f*7.4+f*14.4*t,ay=by-13.4+11.8*t;ctx.save();ctx.translate(ax,ay);ctx.rotate(f*-.75);ctx.strokeStyle='#5a4a3a';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(0,-3.4);ctx.lineTo(0,3.4);ctx.stroke();
        ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(0,-5.6);ctx.lineTo(1.5,-2.6);ctx.lineTo(-1.5,-2.6);ctx.closePath();fs();ctx.restore();}}
    ctx.strokeStyle=OL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-8,by-1.6);ctx.lineTo(x+8,by-1.6);ctx.stroke();ctx.strokeStyle=K.belt;ctx.lineWidth=1.8;ctx.stroke();
    ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(x-1.6,by-3,3.2,2.8,.5);fs();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};}
