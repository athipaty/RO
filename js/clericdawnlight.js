"use strict";
/* ================= the Cleric as a Dawnlight Acolyte (v2.3.270, user approved) =================
   A young healer in cloth only, no armour: a white robe with a sky-blue scapular down the front edged in gold and a
   glowing gold sun on it below the belt, wide bell sleeves with sky-blue linings and gold cuffs, a gold rope belt, a herb
   pouch at the hip with green leaves peeking out, a short sky-blue half-cape behind with a gold hem and a gold sun on the
   back. The family's gold scarf stays. The robe-coat with the lantern (js/outfits_masters2.js, the user's v1.70.1 swap)
   stays in OUTFITS.cleric as cleric_v1. */
(function(){
if(typeof OUTFITS==='undefined'||!OUTFITS.cleric||typeof outfitPart!=='function')return;
if(OUTFITS.cleric.cleric)OUTFITS.cleric.cleric_v1=OUTFITS.cleric.cleric;
const K={fam:'cler2',robe:'#f8f4ea',body:'#f8f4ea',sleeve:'#f8f4ea',cream2:'#e4dcc8',sky:'#6ab4e8',sky2:'#3a80c0',gold:'#e8c25a',gold2:'#b08a2a',herb:'#5aa84a',herb2:'#3a7a30',pouch:'#a87a4a',pouch2:'#7a5432',belt:'#c8a868',pant:'#e4dcc8',boot:'#b89a70'};
OUTFITS.cleric.cleric=K;
const clGl=(fn,b=7)=>{ctx.save();ctx.shadowColor='#fff0a0';ctx.shadowBlur=b*(.8+.2*Math.sin(now*2.4));try{fn();}finally{ctx.restore();}};
const clSun=(cx,cy,r)=>{ctx.fillStyle=K.gold;ctx.strokeStyle='#2a1c14';ctx.lineWidth=.8;ctx.beginPath();for(let i=0;i<16;i++){const rr=i%2?r*.6:r,an=i*Math.PI/8+now*.3;ctx.lineTo(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr);}ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#fff6d0';ctx.beginPath();ctx.arc(cx,cy,r*.38,0,7);ctx.fill();};
const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='cler2')return _op.apply(this,arguments);
 const {x,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){ // a short sky-blue half-cape with a gold hem, a gold sun on the back
    ctx.fillStyle=K.sky2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-9,by-15);ctx.lineTo(x+9,by-15);ctx.quadraticCurveTo(x+11-f*1.5+sway*.5,by-6,x+10-f*2+sway*.6,by-1);ctx.lineTo(x-10-f*2+sway*.6,by-1);ctx.quadraticCurveTo(x-11-f*1.5+sway*.5,by-6,x-9,by-15);ctx.closePath();fs();
    ctx.strokeStyle=K.gold;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-9.6-f*2+sway*.6,by-2);ctx.lineTo(x+9.6-f*2+sway*.6,by-2);ctx.stroke();
    if(bk)clSun(x,by-7,3.4);}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // bell sleeves with sky-blue lining and gold cuffs
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.robe;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(-2,-3.4);ctx.lineTo(L*.62,-3.8);ctx.lineTo(L*.84,-5.6);ctx.lineTo(L*.84,5.6);ctx.lineTo(L*.62,3.8);ctx.lineTo(-2,3.4);ctx.closePath();fs();
    ctx.fillStyle=K.sky;ctx.beginPath();ctx.moveTo(L*.8,-5);ctx.lineTo(L*.84,-5.6);ctx.lineTo(L*.84,5.6);ctx.lineTo(L*.8,5);ctx.closePath();ctx.fill();
    ctx.strokeStyle=K.gold;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(L*.72,-4.6);ctx.lineTo(L*.72,4.6);ctx.stroke();ctx.restore();
}
  else if(part==='torso'){
    if(!bk){
      // a sky-blue scapular down the front, gold edges, a glowing gold sun on it
      ctx.fillStyle=K.sky;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x-3.4,by-13);ctx.lineTo(x+3.4,by-13);ctx.lineTo(x+3.8+sway*.15,by+6.6);ctx.lineTo(x+sway*.15,by+8);ctx.lineTo(x-3.8+sway*.15,by+6.6);ctx.closePath();fs();
      ctx.strokeStyle=K.gold;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x-2.8,by-12);ctx.lineTo(x-3.1+sway*.15,by+6);ctx.moveTo(x+2.8,by-12);ctx.lineTo(x+3.1+sway*.15,by+6);ctx.stroke();
      
      // a little leaf mark lower down
      }
    // a gold rope belt
    ctx.strokeStyle=OL;ctx.lineWidth=2.8;ctx.beginPath();ctx.moveTo(x-8,by-1.4);ctx.lineTo(x+8,by-1.4);ctx.stroke();ctx.strokeStyle=K.belt;ctx.lineWidth=1.6;ctx.stroke();
    ctx.strokeStyle=K.gold2;ctx.lineWidth=.6;for(let i=-7;i<8;i+=2){ctx.beginPath();ctx.moveTo(x+i-.6,by-2.2);ctx.lineTo(x+i+.6,by-.6);ctx.stroke();}
    // a herb pouch at the hip with green leaves peeking out
    const bx=x-f*8.6,byy=by+1.4+sway*.1;
    for(const a of [-.5,.1,.6]){ctx.save();ctx.translate(bx+a*2,byy-2.6);ctx.rotate(a);ctx.fillStyle=a>0?K.herb:K.herb2;ctx.strokeStyle=OL;ctx.lineWidth=.6;ctx.beginPath();ctx.ellipse(0,-1.2,.9,1.7,0,0,7);fs();ctx.restore();}
    ctx.fillStyle=K.pouch;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(bx-2.6,byy-2.2,5.2,4.8,1.6);fs();
    ctx.fillStyle=K.pouch2;ctx.beginPath();ctx.moveTo(bx-3.2,byy-2.4);ctx.lineTo(bx+3.2,byy-2.4);ctx.lineTo(bx,byy+.6);ctx.closePath();ctx.fill();
    ctx.fillStyle=K.gold;ctx.beginPath();ctx.arc(bx,byy+.4,.9,0,7);ctx.fill();
    if(!bk)clGl(()=>clSun(x+sway*.15,by+3,3.4),7);}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};
})();
