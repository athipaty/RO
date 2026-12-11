"use strict";
/* ================= the Oracle as a Moonveil Oracle (v2.3.272, user approved) =================
   A seer of light in cloth only, in white, soft lavender and silver: a glowing seeing orb floating beside the head with a
   silver ring turning round it, a lavender over-robe open at the front with silver edges and stars, a glowing silver
   crescent moon below the belt, a long lavender veil behind to the ground dotted with silver stars, very wide sleeves with
   lavender linings and silver cuffs, a silver cord belt with two swinging gold star charms. The pale sky constellation
   robe (js/outfits_masters2.js, the user's v1.70.1 swap) stays in OUTFITS.cleric as oracle_v1. */
(function(){
if(typeof OUTFITS==='undefined'||!OUTFITS.cleric||typeof outfitPart!=='function')return;
if(OUTFITS.cleric.oracle)OUTFITS.cleric.oracle_v1=OUTFITS.cleric.oracle;
const K={fam:'orc2',robe:'#f8f6fc',body:'#f8f6fc',sleeve:'#f8f6fc',lav:'#b49ae6',lav2:'#7a5ec0',silver:'#dfe6f4',silver2:'#9aa6c0',orb:'#c8e8ff',gold:'#f0d890',pant:'#e8e4f2',boot:'#b8acd8'};
OUTFITS.cleric.oracle=K;
const orGl=(fn,b=8,c='#d8ecff')=>{ctx.save();ctx.shadowColor=c;ctx.shadowBlur=b*(.8+.2*Math.sin(now*2.2));try{fn();}finally{ctx.restore();}};
const orStar=(cx,cy,r,c)=>{ctx.fillStyle=c;ctx.beginPath();for(let i=0;i<8;i++){const rr=i%2?r*.38:r,an=i*Math.PI/4;ctx.lineTo(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr);}ctx.closePath();ctx.fill();};
const orMoon=(cx,cy,r)=>{ctx.fillStyle=K.silver;ctx.strokeStyle='#2a1c34';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(cx,cy,r,Math.PI*.3,Math.PI*1.7);ctx.arc(cx+r*.55,cy,r*.78,Math.PI*1.62,Math.PI*.38,true);ctx.closePath();ctx.fill();ctx.stroke();};
const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='orc2')return _op.apply(this,arguments);
 const {x,y,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // a long sheer lavender veil to the ground, silver stars on it
    const w=Math.sin(now*1.8)*1;ctx.globalAlpha=.92;ctx.fillStyle=K.lav;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x-8,by-15);ctx.lineTo(x+8,by-15);ctx.quadraticCurveTo(x+13-f*2,by,x+12-f*5+sway+w,y+2);ctx.quadraticCurveTo(x-f*5,y+4,x-12-f*5+sway+w,y+2);ctx.quadraticCurveTo(x-13-f*2,by,x-8,by-15);ctx.closePath();fs();ctx.globalAlpha=1;
    for(const [a,b] of [[-7,-1],[6,2],[-3,6],[8,8],[-9,9],[2,-6]])orStar(x+a-f*3+sway*.5,by+b,1.5,K.silver);
    // a seeing orb that floats beside the head, a silver ring turning round it
    const ox=x-f*17.5,oy=by-15+Math.sin(now*1.7)*1.6;
    orGl(()=>{ctx.fillStyle=K.orb;ctx.strokeStyle=K.silver2;ctx.lineWidth=1;ctx.beginPath();ctx.arc(ox,oy,3.6,0,7);ctx.fill();ctx.stroke();},10);
    ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(ox-1.2,oy-1.2,1,0,7);ctx.fill();
    ctx.strokeStyle=K.silver;ctx.lineWidth=.9;ctx.beginPath();ctx.ellipse(ox,oy,6,1.8,Math.sin(now*.9)*.4,0,7);ctx.stroke();}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // very wide sleeves, lavender lining, silver cuffs
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.robe;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(-2,-3.4);ctx.lineTo(L*.58,-3.8);ctx.lineTo(L*.86,-7);ctx.lineTo(L*.86,7);ctx.lineTo(L*.58,3.8);ctx.lineTo(-2,3.4);ctx.closePath();fs();
    ctx.fillStyle=K.lav;ctx.beginPath();ctx.moveTo(L*.8,-6.2);ctx.lineTo(L*.86,-7);ctx.lineTo(L*.86,7);ctx.lineTo(L*.8,6.2);ctx.closePath();ctx.fill();
    ctx.strokeStyle=K.silver2;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(L*.7,-5.4);ctx.lineTo(L*.7,5.4);ctx.stroke();ctx.restore();}
  else if(part==='torso'){
    if(!bk){
      // a lavender over-robe open at the front, a silver crescent moon below the sash
      for(const s of [-1,1]){ctx.fillStyle=K.lav;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x+s*2.2,by-12.6);ctx.lineTo(x+s*7.4,by-13.4);ctx.lineTo(x+s*8.4+sway*.2,by+8);ctx.lineTo(x+s*3.4+sway*.2,by+8);ctx.closePath();fs();
        ctx.strokeStyle=K.silver;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+s*2.4,by-12.4);ctx.lineTo(x+s*3.6+sway*.2,by+7.6);ctx.stroke();orStar(x+s*5.8+sway*.2,by+4.6,1.3,K.silver);}
      orGl(()=>orMoon(x+sway*.15,by+3.6,3),6);}
    // a silver cord belt with little star charms
    ctx.strokeStyle=OL;ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(x-8,by-1.6);ctx.lineTo(x+8,by-1.6);ctx.stroke();ctx.strokeStyle=K.silver;ctx.lineWidth=1.4;ctx.stroke();
    for(const d of [-1,1]){const cx=x+d*1.6+f*.4,cy=by+1+Math.sin(now*3+d)*.4;ctx.strokeStyle=K.silver2;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(x+d*1.2,by-1.4);ctx.lineTo(cx,cy-1);ctx.stroke();orStar(cx,cy,1.4,K.gold);}}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};
})();
