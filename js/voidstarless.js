"use strict";
/* ================= the Voidcaller as a Starless Weaver (v2.3.264, user approved: no hoop, violet) =================
   The Hexweaver's master, who now weaves the void: a night-black starfield cloak and skirt full of twinkling stars, the
   cloak's hem breaking into fragments that drift down and fade, a violet void gem in silver with a pulsing black heart,
   a black bodice laced in violet thread, a high torn cowl collar edged in violet, long torn sleeves of starfield with
   violet thread at the wrists, a silver belt with glowing thread ends. The master's void ring and circle turn violet to
   match. The v1.70 white robe stays in OUTFITS.arcanist as voidcaller_v1. */
const VOID_STARLESS={fam:'void2',robe:'#1c1430',body:'#1c1430',sleeve:'#1c1430',night2:'#120c20',thread:'#c58cff',teal:'#b070ff',teal2:'#7a3ac8',star:'#f4eeff',hole:'#05030a',silver:'#c8c0d8',belt:'#0e0a18',pant:'#0e0a18',boot:'#120c20',tall:1};
if(typeof OUTFITS!=='undefined'){OUTFITS.arcanist=OUTFITS.arcanist||{};if(OUTFITS.arcanist.voidcaller)OUTFITS.arcanist.voidcaller_v1=OUTFITS.arcanist.voidcaller;OUTFITS.arcanist.voidcaller=VOID_STARLESS;}
// the master's ring and circle in violet; js/masterlook.js sets them later in the load order, so this runs once the page has loaded
const vcViolet=()=>{if(typeof JOB_LOOK!=='undefined'&&JOB_LOOK.voidcaller){JOB_LOOK.voidcaller.aura='#b070ff';JOB_LOOK.voidcaller.s=[['voidring',{c:'#b070ff',t:'#efe0ff'}]];JOB_LOOK.voidcaller.b=(JOB_LOOK.voidcaller.b||[]).map(x=>x[0]==='sigil'?['sigil',{...x[1],c:'#b070ff',t:'#efe0ff'}]:x);}};if(typeof addEventListener==='function')addEventListener('load',vcViolet);
const vcGl=(fn,c,b=7)=>{ctx.save();ctx.shadowColor=c||VOID_STARLESS.teal;ctx.shadowBlur=b*(.8+.2*Math.sin(now*2.4));try{fn();}finally{ctx.restore();}};
const vcStars=(x0,y0,w,h,n,seed)=>{for(let i=0;i<n;i++){const a=Math.sin(seed+i*12.9898)*43758.5453,r=a-Math.floor(a),b=Math.sin(seed+i*78.233)*12345.678,q=b-Math.floor(b),tw=.5+.5*Math.sin(now*3+i*1.7);
  ctx.fillStyle=`rgba(244,238,255,${.35+.6*tw})`;ctx.beginPath();ctx.arc(x0+r*w,y0+q*h,.45+.35*tw,0,7);ctx.fill();}};
if(typeof outfitPart==='function'){const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='void2')return _op.apply(this,arguments);
 const {x,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // a long starfield cloak dissolving into floating fragments at the hem
    const hem=by+6;ctx.fillStyle=K.night2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-8,by-15);ctx.lineTo(x+8,by-15);ctx.quadraticCurveTo(x+13-f*2+sway,by-4,x+13.4-f*3+sway,hem);
    for(let i=0;i<=6;i++){const xx=x+13.4-f*3+sway-26.8*i/6,yy=hem+(i%2?-3.4:0);ctx.lineTo(xx,yy);}ctx.quadraticCurveTo(x-13-f*2+sway,by-4,x-8,by-15);ctx.closePath();fs();
    ctx.save();ctx.clip();vcStars(x-14,by-15,28,22,14,3.1);ctx.restore();
    for(let i=0;i<5;i++){const p=(now*.5+i/5)%1,fx=x-11+i*5.4-f*3+sway,fy=hem+1+p*7;ctx.fillStyle=`rgba(28,20,48,${1-p})`;ctx.strokeStyle=`rgba(176,112,255,${.8*(1-p)})`;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(fx,fy-1.4);ctx.lineTo(fx+1.4,fy);ctx.lineTo(fx,fy+1.4);ctx.lineTo(fx-1.4,fy);ctx.closePath();ctx.fill();ctx.stroke();}}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // long sleeves torn into points, a teal thread ring at the wrist
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.robe;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-2,-3.4);ctx.lineTo(L*.6,-3.8);ctx.lineTo(L*.86,-5.2);ctx.lineTo(L*.74,-1.6);ctx.lineTo(L*.9,0);ctx.lineTo(L*.74,1.6);ctx.lineTo(L*.86,5.2);ctx.lineTo(L*.6,3.8);ctx.lineTo(-2,3.4);ctx.closePath();fs();
    ctx.save();ctx.clip();vcStars(-2,-5,L,10,4,sx);ctx.restore();
    vcGl(()=>{ctx.strokeStyle=K.teal;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(L*.62,-3.8);ctx.lineTo(L*.62,3.8);ctx.stroke();});ctx.restore();}
  else if(part==='torso'){
    // a starfield skirt
    ctx.save();ctx.beginPath();ctx.rect(x-10,by-1,20,8);ctx.clip();vcStars(x-9,by-1,18,7,8,7.7);ctx.restore();
    vcGl(()=>{ctx.strokeStyle=K.teal;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-9.2,by+5.4);ctx.quadraticCurveTo(x,by+6.6,x+9.2,by+5.4);ctx.stroke();},K.teal,4);
    if(!bk){
      // a black bodice laced in violet thread, a teal void gem with a black heart
      ctx.fillStyle=K.night2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-5.6,by-12.6);ctx.quadraticCurveTo(x,by-10.6,x+5.6,by-12.6);ctx.lineTo(x+6.4,by-1.4);ctx.lineTo(x-6.4,by-1.4);ctx.closePath();fs();
      vcGl(()=>{ctx.strokeStyle=K.thread;ctx.lineWidth=.9;for(let i=0;i<2;i++){const yy=by-5+i*2.2;ctx.beginPath();ctx.moveTo(x-1.6,yy);ctx.lineTo(x+1.6,yy+1.4);ctx.moveTo(x+1.6,yy);ctx.lineTo(x-1.6,yy+1.4);ctx.stroke();}},K.thread,5);
      vcGl(()=>{ctx.fillStyle=K.teal;ctx.strokeStyle=K.silver;ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,by-8.4,2.8,0,7);ctx.fill();ctx.stroke();},K.teal,9);
      ctx.fillStyle=K.hole;ctx.beginPath();ctx.arc(x,by-8.4,1.4+.2*Math.sin(now*3),0,7);ctx.fill();}
    // a high cowl collar of torn points
    for(const s of [-1,1]){ctx.fillStyle=K.night2;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x+s*3,by-15);ctx.lineTo(x+s*11,by-14.4);ctx.lineTo(x+s*10,by-10.4);ctx.lineTo(x+s*8.4,by-12);ctx.lineTo(x+s*7,by-9);ctx.lineTo(x+s*5.4,by-11.4);ctx.lineTo(x+s*3.8,by-10);ctx.closePath();fs();
      ctx.strokeStyle=K.teal2;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x+s*10,by-10.4);ctx.lineTo(x+s*8.4,by-12);ctx.lineTo(x+s*7,by-9);ctx.stroke();}
    // a silver belt with hanging thread ends
    ctx.strokeStyle=OL;ctx.lineWidth=2.8;ctx.beginPath();ctx.moveTo(x-8,by-1.6);ctx.lineTo(x+8,by-1.6);ctx.stroke();ctx.strokeStyle=K.silver;ctx.lineWidth=1.4;ctx.stroke();
    vcGl(()=>{ctx.strokeStyle=K.thread;ctx.lineWidth=.8;for(const dx of [-4,4.6]){ctx.beginPath();ctx.moveTo(x+dx,by-1);ctx.quadraticCurveTo(x+dx+sway*.3,by+2,x+dx+sway*.5-.6,by+4.4);ctx.stroke();}},K.thread,4);}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};}
