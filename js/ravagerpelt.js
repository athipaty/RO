"use strict";
/* ================= the Ravager as a Wolfpelt Berserker (v2.3.257, user approved) =================
   The wild opposite of the Bulwark: one huge spiked iron pauldron on the weapon arm (the Warden's sits on the shield
   side), a grey wolf pelt draped over the other shoulder with two fangs, a studded leather jerkin with a crimson war sash
   and claw-mark war paint, bare arms with cloth wraps, studded iron bracers and leather gloves, a war kilt of leather
   strips over crimson, a chain belt with an iron ring, a short torn crimson cloth behind, wrapped legs and iron-capped
   boots. The v2.0.6 steel look stays in WARDEN_LOOKS as ravager_v2. Drawn through outfitPart (js/outfits.js). */
if(typeof WARDEN_LOOKS!=='undefined'&&WARDEN_LOOKS.ravager){WARDEN_LOOKS.ravager_v2=WARDEN_LOOKS.ravager;delete WARDEN_LOOKS.ravager;}
const RAVAGER_WOLFPELT={fam:'rav2',body:'#6a4428',sleeve:'skin',leather:'#6a4428',leather2:'#4a2e1a',fur:'#8a8478',fur2:'#5e5a52',iron:'#7a808c',iron2:'#4e535e',stud:'#d8b060',crim:'#a01c22',crim2:'#6e1218',wrap:'#d8cdb8',belt:'#3a2416',pant:'#4a3424',boot:'#3a2a1e',tall:1};
if(typeof OUTFITS!=='undefined'){OUTFITS.warden=OUTFITS.warden||{};OUTFITS.warden.ravager=RAVAGER_WOLFPELT;}
if(typeof outfitPart==='function'){const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='rav2')return _op.apply(this,arguments);
 const {x,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){ // a short torn crimson war cloth hanging from the belt at the back
    ctx.fillStyle=K.crim2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-7,by-2);ctx.lineTo(x+7,by-2);ctx.lineTo(x+8-f*2+sway,by+6);ctx.lineTo(x+4-f*2+sway,by+4.4);ctx.lineTo(x+1-f*2+sway,by+7);ctx.lineTo(x-3-f*2+sway,by+4.6);ctx.lineTo(x-8-f*2+sway,by+6.4);ctx.closePath();fs();}
  else if(part==='leg'){const {fx,fy}=v,ky=(by+1+fy)/2;
    // leg wraps and an iron-capped boot cuff
    ctx.strokeStyle=K.wrap;ctx.lineWidth=1.2;for(const d of [0,2.2]){ctx.beginPath();ctx.moveTo(fx-2.8,ky+d);ctx.lineTo(fx+2.8,ky+d+1.2);ctx.stroke();}
    ctx.fillStyle=K.iron;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(fx-3.4,fy-5.6,6.8,2.6,1);fs();}
  else if(part==='arm'){const {sx,sy,hx,hy2,k}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy),o=sx-x>0?1:-1,weapon=k===f&&!bk;
    // bare arms: cloth wraps on the upper arm, a studded iron bracer, a leather glove
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.strokeStyle=K.wrap;ctx.lineWidth=1.3;for(const d of [.2,.3]){ctx.beginPath();ctx.moveTo(L*d-.8,-2.6);ctx.lineTo(L*d+.8,2.6);ctx.stroke();}
    ctx.fillStyle=K.iron;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.52,-3.4,L*.36,6.8,1.4);fs();
    ctx.fillStyle=K.stud;for(const d of [.6,.78]){ctx.beginPath();ctx.arc(L*d,0,.8,0,7);ctx.fill();}ctx.restore();
    ctx.fillStyle=K.leather2;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(hx,hy2-1.8,3.5,2.5,0,0,7);fs();
    // one heavy spiked iron pauldron on the weapon arm, chained across
    if(weapon){const px=sx+o*2.8,py=sy+2.2;ctx.fillStyle=K.iron;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(px,py,7.2,5.6,0,Math.PI*.95,Math.PI*2.05);ctx.closePath();fs();
      ctx.fillStyle=K.iron2;ctx.beginPath();ctx.ellipse(px,py+.4,6.8,2.6,0,0,Math.PI);fs();
      ctx.fillStyle='#e8dcc4';ctx.strokeStyle=OL;ctx.lineWidth=1;for(const [dx,h] of [[-2.6,4.6],[1.6,6],[5.2,4.2]]){ctx.beginPath();ctx.moveTo(px+o*dx-1.6,py-4);ctx.lineTo(px+o*dx+o*1.2,py-4-h);ctx.lineTo(px+o*dx+1.6,py-4.2);ctx.closePath();fs();}
      ctx.fillStyle=K.stud;for(const dx of [-3.4,0,3.4]){ctx.beginPath();ctx.arc(px+o*dx,py-1.6,.8,0,7);ctx.fill();}}}
  else if(part==='torso'){
    // leather war kilt in strips, crimson underneath
    ctx.fillStyle=K.crim;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x-8.4,by-1.4);ctx.lineTo(x+8.4,by-1.4);ctx.lineTo(x+8.8,by+4);ctx.quadraticCurveTo(x,by+5,x-8.8,by+4);ctx.closePath();fs();
    for(const xx of [-6.4,-2.2,2.2,6.4]){ctx.fillStyle=K.leather;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x+xx-1.8,by-.8,3.6,5.6+(Math.abs(xx)<3?.8:0),1);fs();ctx.fillStyle=K.stud;ctx.beginPath();ctx.arc(x+xx,by+3.4,.7,0,7);ctx.fill();}
    if(!bk){
      // studded leather jerkin
      ctx.fillStyle=K.leather;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-7.2,by-14);ctx.quadraticCurveTo(x,by-11.4,x+7.2,by-14);ctx.lineTo(x+7.6,by-3.4);ctx.quadraticCurveTo(x,by-1.6,x-7.6,by-3.4);ctx.closePath();fs();
      ctx.fillStyle=K.stud;for(const [dx,dy] of [[-4.6,-6],[4.6,-6],[-5,-9.4],[5,-9.4]]){ctx.beginPath();ctx.arc(x+dx,by+dy,.9,0,7);ctx.fill();}
      // a crimson war sash across the chest
      ctx.strokeStyle=OL;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x-f*6.8,by-13);ctx.lineTo(x+f*6.6,by-3);ctx.stroke();ctx.strokeStyle=K.crim;ctx.lineWidth=2.6;ctx.stroke();
      // three claw marks of red war paint on the jerkin
      ctx.strokeStyle=K.crim2;ctx.lineWidth=1;for(const d of [-1.4,0,1.4]){ctx.beginPath();ctx.moveTo(x-f*4+d,by-9.6);ctx.lineTo(x-f*2.8+d,by-6);ctx.stroke();}}
    else{ctx.fillStyle=K.leather2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(x-7,by-13.6,14,10,3);fs();}
    // the grey wolf pelt draped down the off shoulder, tufted edge
    {const o=-f;ctx.fillStyle=K.fur;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x+o*2,by-15.4);ctx.quadraticCurveTo(x+o*9,by-16,x+o*11.4,by-11);
      const e=[[11.6,-7],[10,-8],[9.6,-4.6],[7.6,-6.4],[6.6,-3.4],[5,-5.6],[3.4,-4.4],[2.6,-7.4]];for(const [a,b] of e)ctx.lineTo(x+o*a,by+b);ctx.quadraticCurveTo(x+o*1.6,by-11,x+o*2,by-15.4);ctx.closePath();fs();
      ctx.strokeStyle=K.fur2;ctx.lineWidth=1;for(const [a,b] of [[8.6,-10.6],[6,-8.4],[4.2,-10]]){ctx.beginPath();ctx.moveTo(x+o*a,by+b);ctx.lineTo(x+o*(a-.8),by+b+2.2);ctx.stroke();}
      ctx.fillStyle='#e8dcc4';ctx.strokeStyle=OL;ctx.lineWidth=.9;for(const a of [5.2,7.4]){ctx.beginPath();ctx.moveTo(x+o*a-1,by-5.2);ctx.lineTo(x+o*a,by-2.6);ctx.lineTo(x+o*a+1,by-5.2);ctx.closePath();fs();}}
    // a chain belt with an iron ring buckle
    ctx.strokeStyle=OL;ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(x-8.4,by-1.8);ctx.lineTo(x+8.4,by-1.8);ctx.stroke();ctx.strokeStyle=K.belt;ctx.lineWidth=2;ctx.stroke();
    ctx.strokeStyle=K.iron;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(x+f*1,by-1.8,1.8,0,7);ctx.stroke();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};}
