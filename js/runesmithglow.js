"use strict";
/* ================= the Runesmith as a Runeglow Smith (v2.3.276, user approved) =================
   The Forgehand's next step (js/forgehandember.js), now carving magic runes in glowing teal: a heavy stone rune hammer
   across the back poking out past the head with glowing runes on its head, three rune stones floating slowly round the
   body, a charcoal leather apron with copper trim and a big glowing rune below the belt, a slate-blue work shirt with
   rolled sleeves, dark leather gloves and bracers with a glowing rune band, a belt with a copper buckle, a chisel and a
   pouch of rune stones, copper caps on the boots. The runes are original marks, not a real alphabet. The sooty v1.71.8
   look (js/outfits_masters2.js 'runesmith') stays in OUTFITS.forgehand as runesmith_v1. */
(function(){
if(typeof OUTFITS==='undefined'||!OUTFITS.forgehand||typeof outfitPart!=='function')return;
if(OUTFITS.forgehand.runesmith)OUTFITS.forgehand.runesmith_v1=OUTFITS.forgehand.runesmith;
const K={fam:'rune2',body:'#3e4e62',sleeve:'#3e4e62',roll:'#d8ccb4',handc:'#4a3424',apron:'#2e2a2a',apron2:'#1a1818',copper:'#c8783a',rune:'#4ae8d8',rune2:'#1a8a88',stone:'#7a7a86',stone2:'#55555e',iron:'#5a5a64',wood:'#6a4a2a',belt:'#2a1e16',pant:'#2e3440',boot:'#2a1e16',tall:1};
OUTFITS.forgehand.runesmith=K;
const rnGl=(fn,b=7)=>{ctx.save();ctx.shadowColor=K.rune;ctx.shadowBlur=b*(.7+.3*Math.sin(now*2.6));try{fn();}finally{ctx.restore();}};
// three original rune marks: an arrow-stave, a diamond-stave, a fork
const rnMark=(cx,cy,s,i,c,lw)=>{ctx.strokeStyle=c||K.rune;ctx.lineWidth=lw||1;ctx.beginPath();
  if(i%3===0){ctx.moveTo(cx,cy-s);ctx.lineTo(cx,cy+s);ctx.moveTo(cx-s*.6,cy-s*.3);ctx.lineTo(cx,cy-s);ctx.lineTo(cx+s*.6,cy-s*.3);}
  else if(i%3===1){ctx.moveTo(cx,cy-s);ctx.lineTo(cx,cy+s);ctx.moveTo(cx,cy-s*.5);ctx.lineTo(cx+s*.5,cy);ctx.lineTo(cx,cy+s*.5);ctx.lineTo(cx-s*.5,cy);ctx.closePath();}
  else{ctx.moveTo(cx,cy+s);ctx.lineTo(cx,cy-s*.1);ctx.lineTo(cx-s*.6,cy-s);ctx.moveTo(cx,cy-s*.1);ctx.lineTo(cx+s*.6,cy-s);}ctx.stroke();};
const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='rune2')return _op.apply(this,arguments);
 const {x,y,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // a heavy rune hammer across the back, its head etched with glowing runes, poking out past the shoulder
    ctx.save();ctx.translate(x-f*2,by-8);ctx.rotate(f*1.0);ctx.fillStyle=K.wood;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(-1.2,-18,2.4,27,1);fs();
    ctx.fillStyle=K.stone;ctx.beginPath();ctx.roundRect(-5.6,-24,11.2,7,1.4);fs();ctx.fillStyle=K.stone2;ctx.fillRect(-5,-18.8,10,1.2);
    rnGl(()=>{rnMark(-2.6,-20.6,2,0);rnMark(2.6,-20.6,2,1);},6);ctx.restore();
    // three rune stones floating round, glowing
    for(let i=0;i<3;i++){const an=now*.9+i*Math.PI*2/3,rx=x+Math.cos(an)*17,ry=by-12+Math.sin(an)*4;if(Math.sin(an)<-.2&&!bk)continue;
      ctx.fillStyle=K.stone;ctx.strokeStyle=OL;ctx.lineWidth=.9;ctx.beginPath();ctx.roundRect(rx-2.4,ry-3,4.8,6,1.6);fs();rnGl(()=>rnMark(rx,ry,1.8,i,K.rune,.9),6);}}
  else if(part==='leg'){const {fx,fy}=v;ctx.fillStyle=K.copper;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(fx-3,fy-2.6,6,1.6,.6);fs();}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // rolled sleeves, dark leather bracers with a glowing rune band
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.roll;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.26,-3.8,L*.16,7.6,1.6);fs();
    ctx.fillStyle=K.handc;ctx.beginPath();ctx.moveTo(L*.5,-4);ctx.lineTo(L*.9,-3.4);ctx.lineTo(L*.9,3.4);ctx.lineTo(L*.5,4);ctx.closePath();fs();
    rnGl(()=>{ctx.strokeStyle=K.rune;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(L*.68,-3.6);ctx.lineTo(L*.68,3.6);ctx.stroke();},6);ctx.restore();}
  else if(part==='torso'){
    if(!bk){
      // a charcoal leather apron, copper trim, a big glowing rune on it
      ctx.fillStyle=K.apron;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-3.4,by-12);ctx.lineTo(x+3.4,by-12);ctx.lineTo(x+5.4+sway*.15,by+7.6);ctx.quadraticCurveTo(x,by+9,x-5.4+sway*.15,by+7.6);ctx.closePath();fs();
      ctx.strokeStyle=K.copper;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x-2.8,by-11);ctx.lineTo(x-4.6+sway*.15,by+6.8);ctx.moveTo(x+2.8,by-11);ctx.lineTo(x+4.6+sway*.15,by+6.8);ctx.stroke();
      rnGl(()=>rnMark(x+sway*.15,by+3.6,2.8,1,K.rune,1.4),9);
      ctx.strokeStyle=K.apron2;ctx.lineWidth=1.4;for(const s of [-1,1]){ctx.beginPath();ctx.moveTo(x+s*3,by-12);ctx.lineTo(x+s*5.4,by-15);ctx.stroke();}}
    // a belt with a chisel and a pouch of rune stones
    ctx.fillStyle=K.belt;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x-8,by-2.8,16,2.6,1);fs();
    ctx.fillStyle=K.copper;ctx.beginPath();ctx.roundRect(x-1.4,by-3,2.8,3,.5);fs();
    const px=x+f*7.4;ctx.fillStyle='#4a3a2e';ctx.beginPath();ctx.ellipse(px,by+1.2,2.6,2.8,0,0,7);fs();rnGl(()=>{ctx.fillStyle=K.rune;ctx.beginPath();ctx.arc(px,by-1,1,0,7);ctx.fill();},5);
    const cx2=x-f*7.6;ctx.save();ctx.translate(cx2,by+1);ctx.rotate(-f*.2);ctx.fillStyle=K.wood;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(-.9,-2.4,1.8,4,.5);fs();ctx.fillStyle=K.iron;ctx.beginPath();ctx.moveTo(-.8,1.6);ctx.lineTo(.8,1.6);ctx.lineTo(0,5);ctx.closePath();fs();ctx.restore();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};
})();
