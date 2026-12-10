"use strict";
/* ================= the Aegis Lord as a Sunwall Paladin (v2.3.258, user approved) =================
   The Bulwark's master, grown out of the Bastion Knight (js/bulwarkbastion.js) in white, gold and royal blue: a gold
   sun halo of long rays behind the head that turns slowly and glows, winged gold pauldrons over two white plates with a
   sky gem, a white breastplate with a gold sun and a sky gem, a royal blue tabard edged in gold over a layered white
   plate skirt, a long white cape lined in royal blue with a gold hem, gold gauntlets, white greaves with glowing gold
   sun knee discs. The v2.0.8 gold plate stays in WARDEN_LOOKS as aegislord_v2. Drawn through outfitPart. */
if(typeof WARDEN_LOOKS!=='undefined'&&WARDEN_LOOKS.aegislord){WARDEN_LOOKS.aegislord_v2=WARDEN_LOOKS.aegislord;delete WARDEN_LOOKS.aegislord;}
const AEGIS_SUNWALL={fam:'aegis2',body:'#f4f2ec',sleeve:'#e4e0d6',white:'#f6f4ee',white2:'#cfc8b8',gold:'#f2cf6a',gold2:'#c8962e',blue:'#22408a',blue2:'#18306a',gem:'#6ac8ff',belt:'#18306a',pant:'#2a3a6a',boot:'#c8962e',tall:1};
if(typeof OUTFITS!=='undefined'){OUTFITS.warden=OUTFITS.warden||{};OUTFITS.warden.aegislord=AEGIS_SUNWALL;}
const agGlow=(fn,b=7)=>{ctx.save();ctx.shadowColor='#ffd76a';ctx.shadowBlur=b*(.85+.15*Math.sin(now*2.4));try{fn();}finally{ctx.restore();}};
const agSun=(cx,cy,r)=>{agGlow(()=>{ctx.fillStyle=AEGIS_SUNWALL.gold;ctx.strokeStyle='#2a1e10';ctx.lineWidth=.9;ctx.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,rr=i%2?r*.62:r;ctx.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);}ctx.closePath();ctx.fill();ctx.stroke();},5);
  ctx.fillStyle=AEGIS_SUNWALL.gem;ctx.strokeStyle=AEGIS_SUNWALL.gold2;ctx.lineWidth=.8;ctx.beginPath();ctx.arc(cx,cy,r*.42,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(cx-r*.14,cy-r*.14,r*.13,0,7);ctx.fill();};
if(typeof outfitPart==='function'){const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='aegis2')return _op.apply(this,arguments);
 const {x,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // the sunburst halo behind the shoulders: long gold rays
    agGlow(()=>{const cx=x,cy=by-20,t=now*.25;ctx.fillStyle='rgba(242,207,106,.9)';ctx.strokeStyle=OL;ctx.lineWidth=1;
      for(let i=0;i<12;i++){const a=t+i*Math.PI/6,r1=13,r2=i%2?23:28,w=.09;ctx.beginPath();ctx.moveTo(cx+Math.cos(a-w)*r1,cy+Math.sin(a-w)*r1*.9);ctx.lineTo(cx+Math.cos(a)*r2,cy+Math.sin(a)*r2*.9);ctx.lineTo(cx+Math.cos(a+w)*r1,cy+Math.sin(a+w)*r1*.9);ctx.closePath();ctx.fill();ctx.stroke();}},9);
    // a long white cape, royal blue lining showing at the edges, gold hem
    const hem=by+7.6+Math.sin(now*1.8)*.5;for(const [w,c] of [[15.4,K.blue],[13.6,K.white]]){ctx.fillStyle=c;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-8,by-15);ctx.lineTo(x+8,by-15);ctx.quadraticCurveTo(x+w-f*2+sway,by-4,x+w-f*3+sway,hem);ctx.quadraticCurveTo(x+sway*.6,hem+2,x-w-f*3+sway,hem);ctx.quadraticCurveTo(x-w-f*2+sway,by-4,x-8,by-15);ctx.closePath();fs();}
    ctx.strokeStyle=K.gold;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x+13-f*3+sway,hem-1);ctx.quadraticCurveTo(x+sway*.6,hem+1,x-13-f*3+sway,hem-1);ctx.stroke();}
  else if(part==='leg'){const {fx,fy}=v,ky=(by+1+fy)/2;
    ctx.fillStyle=K.white;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(fx-3.6,ky-1,7.2,fy-ky-1.6,1.8);fs();
    ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(fx-3,fy-4.6);ctx.lineTo(fx+3,fy-4.6);ctx.stroke();
    agGlow(()=>{ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.arc(fx,ky,2.4,0,7);fs();},4);}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy),o=sx-x>0?1:-1;
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.white;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.5,-3.4,L*.4,6.8,1.8);fs();
    ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(L*.55,-3);ctx.lineTo(L*.55,3);ctx.stroke();ctx.restore();
    ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(hx,hy2-1.8,3.7,2.7,0,0,7);fs();
    // three-layer pauldrons: white plates under a gold top plate that flares up like a wing
    const px=sx+o*2.8,py=sy+2;
    for(const [dy,r,c] of [[4.4,6.8,K.white2],[2.6,7.2,K.white]]){ctx.fillStyle=c;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(px,py+dy,r,r*.68,0,Math.PI*.95,Math.PI*2.05);ctx.closePath();fs();}
    agGlow(()=>{ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(px-o*6.6,py+2);ctx.quadraticCurveTo(px-o*5,py-5,px+o*2,py-5.4);ctx.quadraticCurveTo(px+o*8,py-6.6,px+o*11,py-10.4);ctx.quadraticCurveTo(px+o*10.4,py-3,px+o*7.4,py+2.2);ctx.closePath();fs();},5);
    ctx.strokeStyle=K.gold2;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(px-o*3,py-1.6);ctx.quadraticCurveTo(px+o*3,py-3.4,px+o*8.4,py-6.4);ctx.stroke();
    ctx.fillStyle=K.gem;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.arc(px,py-1.4,1.3,0,7);fs();}
  else if(part==='torso'){
    for(const [dy,c] of [[1.4,K.white2],[-.8,K.white]]){ctx.fillStyle=c;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-8.8,by+dy-1);ctx.lineTo(x+8.8,by+dy-1);ctx.lineTo(x+9.6,by+dy+3.6);ctx.quadraticCurveTo(x,by+dy+4.8,x-9.6,by+dy+3.6);ctx.closePath();fs();
      ctx.strokeStyle=K.gold;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x-9.2,by+dy+3);ctx.quadraticCurveTo(x,by+dy+4.2,x+9.2,by+dy+3);ctx.stroke();}
    if(!bk){
      ctx.fillStyle=K.white;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-7.4,by-14);ctx.quadraticCurveTo(x,by-11.6,x+7.4,by-14);ctx.lineTo(x+7.8,by-3.8);ctx.quadraticCurveTo(x,by-1.2,x-7.8,by-3.8);ctx.closePath();fs();
      // royal blue tabard with a gold edge
      ctx.fillStyle=K.blue;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-3.8,by-1);ctx.lineTo(x+3.8,by-1);ctx.lineTo(x+3.6+sway*.15,by+7);ctx.lineTo(x+sway*.15,by+5.6);ctx.lineTo(x-3.6+sway*.15,by+7);ctx.closePath();fs();
      ctx.strokeStyle=K.gold;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x-2.8,by);ctx.lineTo(x-2.7+sway*.15,by+5.6);ctx.moveTo(x+2.8,by);ctx.lineTo(x+2.7+sway*.15,by+5.6);ctx.stroke();
      // the gold sun on the chest with a sky gem
      agSun(x+f*.4,by-6.6,3.4);}
    else{ctx.fillStyle=K.white2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(x-7,by-13.6,14,10,3);fs();}
    ctx.strokeStyle=OL;ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(x-8.4,by-1.8);ctx.lineTo(x+8.4,by-1.8);ctx.stroke();ctx.strokeStyle=K.belt;ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(x-1.8,by-3.3,3.6,3,.6);fs();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};}
