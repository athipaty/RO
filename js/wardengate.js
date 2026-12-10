"use strict";
/* ================= the Warden as a Gatewatch Warden (v2.3.255, user approved) =================
   Replaces the v2.0.3 travelling-swordsman look (WARDEN_LOOKS.warden in js/hero2.js, kept as warden_v2): a navy
   quilted gambeson, a rounded steel breastplate with a small bronze shield badge, a big rounded pauldron on the shield
   side and a small one on the sword side, a short navy half-cape off the shield shoulder, leather bracers with bronze
   straps, a belt with a bronze buckle and a hanging steel tasset, steel shin guards and boots. A step up from the
   Novice's linen, well below the Bulwark's plate. Drawn through outfitPart (js/outfits.js). */
if(typeof WARDEN_LOOKS!=='undefined'&&WARDEN_LOOKS.warden){WARDEN_LOOKS.warden_v2=WARDEN_LOOKS.warden;delete WARDEN_LOOKS.warden;}
const WARDEN_GATEWATCH={fam:'warden2',body:'#2f4a6e',sleeve:'#2f4a6e',quilt:'#25395a',steel:'#c4ccd6',steel2:'#8c96a4',bronze:'#c8903a',bronze2:'#8e5e22',leather:'#6a4428',belt:'#3e2818',cape:'#2f4a6e',cape2:'#1f3350',pant:'#3a3a44',boot:'#7a828e',tall:1};
if(typeof OUTFITS!=='undefined'){OUTFITS.warden=OUTFITS.warden||{};OUTFITS.warden.warden=WARDEN_GATEWATCH;}
if(typeof outfitPart==='function'){const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='warden2')return _op.apply(this,arguments);
 const {x,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){ // a short half-cape off the shield shoulder
    const s=-f;ctx.fillStyle=K.cape2;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x+s*2,by-15);ctx.quadraticCurveTo(x+s*12,by-12,x+s*12.5+sway*.4,by+4);ctx.lineTo(x+s*8+sway*.3,by+2.6);ctx.lineTo(x+s*5+sway*.2,by+5);ctx.quadraticCurveTo(x+s*3,by-4,x+s*2,by-15);ctx.closePath();fs();}
  else if(part==='leg'){const {fx,fy,k}=v,ky=(by+1+fy)/2;
    // a steel shin guard and a bronze knee rivet
    ctx.fillStyle=K.steel;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(fx-3,ky,6,fy-ky-2.6,1.6);fs();
    ctx.fillStyle=K.bronze;ctx.beginPath();ctx.arc(fx,ky+.6,1.5,0,7);fs();}
  else if(part==='arm'){const {sx,sy,hx,hy2,k}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // a leather bracer with two straps
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.leather;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.55,-3.2,L*.36,6.4,1.6);fs();
    ctx.strokeStyle=K.bronze;ctx.lineWidth=1;for(const d of [.64,.8]){ctx.beginPath();ctx.moveTo(L*d,-3);ctx.lineTo(L*d,3);ctx.stroke();}ctx.restore();
    // the big rounded pauldron on the shield side, a small one on the sword side
    const big=k===-f||bk,r=big?6.4:4.4,px=sx+(sx-x>0?1:-1)*(big?2.4:1.2),py=sy+(big?2.6:1.8);ctx.fillStyle=K.steel;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(px,py,r,r*.8,0,Math.PI*.95,Math.PI*2.05);ctx.closePath();fs();
    if(big){ctx.fillStyle=K.steel2;ctx.beginPath();ctx.ellipse(px,py+.4,r*.95,r*.42,0,0,Math.PI);fs();ctx.fillStyle=K.bronze;ctx.beginPath();ctx.arc(px,py-2,1.2,0,7);ctx.fill();}}
  else if(part==='torso'){
    // quilted gambeson below the breastplate
    ctx.fillStyle=K.body;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-8,by-2);ctx.lineTo(x+8,by-2);ctx.lineTo(x+8.8,by+5);ctx.quadraticCurveTo(x,by+6.4,x-8.8,by+5);ctx.closePath();fs();
    ctx.strokeStyle=K.quilt;ctx.lineWidth=1;for(const xx of [-4.4,0,4.4]){ctx.beginPath();ctx.moveTo(x+xx,by+.4);ctx.lineTo(x+xx,by+5);ctx.stroke();}
    if(!bk){
      // a rounded steel breastplate
      ctx.fillStyle=K.steel;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-6.6,by-13.6);ctx.quadraticCurveTo(x,by-11.4,x+6.6,by-13.6);ctx.lineTo(x+7,by-4.4);ctx.quadraticCurveTo(x,by-1.6,x-7,by-4.4);ctx.closePath();fs();
      ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-f*4.4,by-11);ctx.quadraticCurveTo(x-f*5,by-8,x-f*4.2,by-5.6);ctx.stroke();
      // the bronze Warden badge: a small shield shape
      ctx.fillStyle=K.bronze;ctx.strokeStyle=OL;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x+f*.6-2.4,by-8.6);ctx.lineTo(x+f*.6+2.4,by-8.6);ctx.lineTo(x+f*.6+2.4,by-6.4);ctx.quadraticCurveTo(x+f*.6,by-3.6,x+f*.6-2.4,by-6.4);ctx.closePath();fs();
      ctx.strokeStyle=K.bronze2;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x+f*.6,by-8);ctx.lineTo(x+f*.6,by-5.2);ctx.stroke();}
    else{ctx.fillStyle=K.steel2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(x-6.6,by-13.4,13.2,9,3);fs();}
    // belt, buckle, and a hanging steel tasset
    ctx.strokeStyle=OL;ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(x-8,by-1.8);ctx.lineTo(x+8,by-1.8);ctx.stroke();ctx.strokeStyle=K.belt;ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle=K.bronze;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(x-1.6,by-3.2,3.2,2.8,.6);fs();
    if(!bk){ctx.fillStyle=K.steel;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x+f*4.6-2.2,by-.4+sway*.05,4.4,5,1.2);fs();}}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};}
