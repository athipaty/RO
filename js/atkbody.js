"use strict";
/* ================= attacks with the whole body (v2.3.563, user request: "improve the attack animation too") =================
   The weapon arcs and each calling's motion (js/hitstyle.js) stay; the body around them now works too:
     - a crouch while winding up, rising into the strike (the feet stay on the ground: the knees bend)
     - the front foot steps out and the back foot braces on the strike, so the hero plants instead of sliding
     - the body squashes a little winding up and stretches into the blow
     - a bright impact flash where the weapon lands (an archer's arrow and a mage's cast keep their own)
     - the Arcanist's wand flares at the tip as it thrusts
   Each family hits its own way: the Warden heavy and low, the Cleric jumps into it, the Arcanist light, the Shade
   quick and low, the Novice in between; archers brace their feet while drawing. Picture only: timing and damage unchanged. */
// [wind-up end, strike, crouch px, stance px, stretch, flash size, flash colour]
let ATKB_ON=true; // off = the attacks as before (used for comparisons)
const ATKB={
  novice:  [.3, .55,2,  3.5,1,   1,  '#fff4c8'],
  warden:  [.38,.58,3.2,5,  1.25,1.35,'#ffe0a0'],
  cleric:  [.3, .5, 2.6,3.5,1.1, 1.2,'#fff6b0'],
  arcanist:[.25,.45,1.2,2.2,.7,  .9, '#c9a8ff'],
  shade:   [.3, .55,3,  6,  1.1, 1,  '#e8d8ff'],
  ranger:  [.42,.42,1.4,3,  .4,  0,  '']};
const ATKB_SEG=(p,a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));
const atkbE=k=>k*k*(3-2*k);
// how the body moves at phase p: crouch, stance, squash (x, y), and how bright the flash is
function atkBody(fam,p){const A=ATKB[fam]||ATKB.novice,[w,s,C,S,K]=A;let crouch,stance,sx=1,sy=1;
  if(p<w){const k=atkbE(ATKB_SEG(p,0,w));crouch=C*k;stance=S*.35*k;sx=1-.03*K*k;sy=1-.035*K*k;}
  else if(p<s){const k=1-(1-ATKB_SEG(p,w,s))**3;crouch=C*(1-.7*k);stance=S*(.35+.65*k);sx=1-.03*K+.09*K*k;sy=1-.035*K+.0*k;}
  else{const k=atkbE(ATKB_SEG(p,s,Math.max(s+.5,1.1)));crouch=C*.3*(1-k);stance=S*(1-k);sx=1+.06*K*(1-k);sy=1-.035*K*(1-k);}
  const fl=p>=s&&p<s+.22?1-(p-s)/.22:0;return {crouch,stance,sx,sy,fl};}
// a four-pointed flash with a soft glow: where the blow lands
function atkFlash(x,y,r,col,a){ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);
  const g=ctx.createRadialGradient(0,0,0,0,0,r*1.6);g.addColorStop(0,col);g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r*1.6,0,7);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();for(let i=0;i<8;i++){const an=i*Math.PI/4+.4,rr=i%2?r*.22:r;ctx.lineTo(Math.cos(an)*rr,Math.sin(an)*rr*.8);}ctx.closePath();ctx.fill();ctx.restore();}
{const _dp=drawPlayer;drawPlayer=function(p,wid){
  if(!ATKB_ON||!p||p.dead||p.sitting||p._rider||typeof HW_ATK==="undefined")return _dp.apply(this,arguments);
  const w=wid&&typeof ITEMS!=='undefined'?ITEMS[wid]:null,bow=!!w&&w.wt==='bow',fam=typeof baseOf==='function'?baseOf(p.cls):p.cls;
  let ph=-1;if(bow){ph=typeof bowPhase==='function'?bowPhase(p):-1;}else if(typeof swingPhase==='function')ph=swingPhase(p);
  // a mage casting a spell from a distance (no melee lunge) keeps its own cast pose
  if(ph<0||(!bow&&w&&w.wt!=='wand'&&CLASSES[p.cls]&&CLASSES[p.cls].magic&&!p.lungeT))return _dp.apply(this,arguments);
  const B=atkBody(bow?'ranger':fam,ph),A=ATKB[bow?'ranger':fam]||ATKB.novice,f=p.face<0?-1:1,prev=HW_ATK;
  HW_ATK={crouch:B.crouch,stance:B.stance};let r;
  try{ctx.save();ctx.translate(p.x,p.y);ctx.scale(B.sx,B.sy);ctx.translate(-p.x,-p.y);r=_dp.apply(this,arguments);}finally{ctx.restore();HW_ATK=prev;}
  // the flash where the blow lands (and the wand's flare)
  if(B.fl>0&&A[5]&&!p.back){try{const isW=!!w&&w.wt==='wand';
    // the weapon tip at the moment of the blow: the hand (as js/render.js drawHeld places it) plus the weapon's length along its angle
    const hp=typeof hitPose==='function'?hitPose(p,A[1],w):null,o=hp||{push:12,ang:2.15,lift:0,reach:0},L=isW?17:16;
    const pu=o.push||0,ax=o.aim&&(p.lgX||p.lgY),px=ax?p.lgX*pu:f*pu,py=ax?p.lgY*pu:0,dv=typeof D8V!=='undefined'&&D8V&&D8V.dir?d8Tip(p,o,L,isW):null; // (v2.3.820) the step goes the way of the blow
    const hx=p.x+px+f*(11-(o.lift||0)*15+(o.reach||0)),hy=p.y-12+py-(o.lift||0)*9,tx=dv?p.x+px+dv[0]:hx+f*L*Math.sin(o.ang),ty=dv?p.y-9+py+dv[1]:hy-L*Math.cos(o.ang);
    atkFlash(tx,ty,(isW?7:9)*A[5]*(.6+.4*B.fl),A[6],B.fl);}catch(e){}}
  return r;};}
