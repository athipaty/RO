"use strict";
/* ================= refining as a show (v2.3.176, user request) =================
   Refining used to happen inside the smith's window: a tap, and the answer at once. Now the window closes and the
   strike plays out over your hero: the piece floats up in a ring of light, a hammer comes down three times with
   sparks, the light builds, and then it either bursts gold (+N!) or cracks grey and sinks a level (−1). The window
   opens again afterwards so the next refine is one tap away.
   The roll and the result are decided and saved the moment you tap, exactly as before: the show only reveals it,
   so closing the game halfway changes nothing. A second refine waits until the show is over. */
const RSHOW={on:null,others:new Map()}; // others (v2.3.312): other heroes' refines, seen and heard nearby (sharefx.js)
const RS_STRIKES=[.35,.85,1.35],RS_REVEAL=1.85,RS_END=3.1;
function rsBusy(){return !!(RSHOW.on&&now-RSHOW.on.t0<RS_END);}

doRefine=function(key){if(rsBusy())return;const g=findGear(key);if(!g){refineArm=null;refreshPanel();return;}const e=g.e,next=(e.r||0)+1;if(next>refineCap())return;
  const mat=refineMat(e.id),fee=refineFee(next),chance=refineOdds(next);
  if(!invFind(mat)||P.gold<fee){addLog(`You need ${ITEMS[mat].name} and ${fmt(fee)} gold.`,'l-bad');return;}
  if(chance<1&&refineArm!==key){refineArm=key;refreshPanel();return;} // risky: ask once more
  refineArm=null;takeItem(mat);P.gold-=fee;
  const ok=Math.random()<chance;
  // (v2.3.174) a failure slips the piece back one level; it never breaks
  e.r=ok?next:Math.max(0,next-2);
  S=computeStats();P.hp=Math.min(P.hp,S.maxhp);P.sp=Math.min(P.sp,S.maxsp);rebuildHotbar();save(true);
  sfx('rsRumble');RSHOW.on={t0:now,ok,e,id:e.id,next,name:itemName(e),panel:panelKind,done:false,struck:0};
  if(typeof rsShare==='function')rsShare(ok,e.id,next);
  if(typeof closePanel==='function')closePanel();};

// the reveal and the strikes happen on the game clock
{const _upRS=update;update=function(dt){const r=_upRS.apply(this,arguments);try{const s=RSHOW.on;if(s){const t=now-s.t0;
  while(s.struck<RS_STRIKES.length&&t>=RS_STRIKES[s.struck]){s.struck++;
    sfx('rsStrike'+s.struck); // (v2.3.180) style 1: heavy anvil strikes, louder each time
    fx.push({k:'spark',x:P.x,y:P.y-104,r:Math.random()*3,col:'#ffe9a8',t0:now,dur:.35});}
  if(!s.done&&t>=RS_REVEAL){s.done=true;sfx(s.ok?'rsWin':'rsLose');rsReveal(s);}
  if(t>=RS_END){RSHOW.on=null;
    // back to the smith's window, unless you walked off or opened something else
    if(!panelKind&&Z&&Z.npcs&&Z.npcs.some(n=>n.role==='smith'&&dist(P,n)<170)&&s.panel==='smith')try{openPanel('smith');}catch(e){}}}}catch(e){RSHOW.on=null;}return r;};}

function rsReveal(s){
  if(s.ok){fx.push({k:'ring',x:P.x,y:P.y,r:52,col:'#ffcf5a',t0:now,dur:.6},{k:'ring',x:P.x,y:P.y,r:80,col:'#fff2b0',t0:now+.12,dur:.7});
    floatT(P.x,P.y-150,`+${s.next}!`,'#ffcf5a',28);addLog(`Success! It is now ${itemName(s.e)}.`,'l-good');
    if(s.next>=7&&typeof announce==='function')announce('refine',`${s.next}:${s.e.id}`);}
  else{shakeUntil=now+.3;fx.push({k:'poof',x:P.x,y:P.y-104,col:'#9aa0aa',t0:now,dur:.7});
    floatT(P.x,P.y-150,'−1','#c8ccd6',26);addLog(`The refine failed. It slipped back to ${itemName(s.e)}.`,'l-bad');}
  if(typeof refreshPanel==='function')refreshPanel();}

// drawn over the hero: the piece in a ring of light, the hammer, then the burst or the crack
function rsDraw(){if(P&&RSHOW.on)rsDrawAt(RSHOW.on,P.x,P.y);for(const [o,s] of RSHOW.others)if(o.z===zoneId)rsDrawAt(s,o.rx!==undefined?o.rx:o.x,o.ry!==undefined?o.ry:o.y);}
function rsDrawAt(s,PX,PY){const t=now-s.t0;if(t<0||t>RS_END)return;
  at(PX,PY,()=>{const x=PX,y0=PY-104,c=ctx;c.save();
    const rise=Math.min(1,t/.3),pre=t<RS_REVEAL,post=t-RS_REVEAL,fade=post>0?Math.max(0,1-post/(RS_END-RS_REVEAL)):1;
    let y=y0-8*rise+(pre?0:(s.ok?-6*Math.min(1,post*3):10*Math.min(1,post*2)));
    c.globalAlpha=fade;
    // the ring of light: brighter with every strike
    const glow=pre?.25+.22*s.struck+.1*Math.sin(t*14):s.ok?.9:.25,col=pre?'255,214,120':s.ok?'255,226,140':'170,176,190';
    const R=36+(pre?2*s.struck:s.ok?10*Math.min(1,post*4):0);
    const gr=c.createRadialGradient(x,y,4,x,y,R+14);gr.addColorStop(0,`rgba(${col},${glow})`);gr.addColorStop(1,`rgba(${col},0)`);
    c.fillStyle=gr;c.beginPath();c.arc(x,y,R+14,0,7);c.fill();
    c.strokeStyle=`rgba(${col},${Math.min(1,glow+.25)})`;c.lineWidth=2;c.setLineDash([5,6]);c.lineDashOffset=-t*30;
    c.beginPath();c.ellipse(x,y,R,R*.92,0,0,7);c.stroke();c.setLineDash([]);
    // the piece itself (a little shake as each strike lands; grey and cracked after a failure)
    const last=RS_STRIKES.filter(v=>t>=v).pop(),hit=last!=null&&t-last<.12,dx=hit?(Math.random()-.5)*4:0;
    try{const ic=itemIconCanvas(s.id);c.save();if(!pre&&!s.ok)c.filter='grayscale(1) brightness(.75)';c.drawImage(ic,x-25+dx,y-25,50,50);c.restore();}catch(e){}
    if(!pre&&!s.ok){c.strokeStyle='rgba(30,30,36,.9)';c.lineWidth=1.6;c.beginPath();c.moveTo(x-4,y-22);c.lineTo(x+3,y-8);c.lineTo(x-5,y+3);c.lineTo(x+4,y+20);c.stroke();}
    // the hammer: lifts, then comes down on each strike
    if(pre){const k=s.struck<RS_STRIKES.length?RS_STRIKES[s.struck]:RS_REVEAL,ph=Math.max(0,Math.min(1,1-(k-t)/.4)),ang=-1.1+1.25*ph*ph;
      c.save();c.translate(x+42,y-2);c.rotate(ang);c.fillStyle='#7a5230';c.fillRect(-2.5,-4,5,38);c.fillStyle='#8d939e';c.fillRect(-12,-15,24,13);
      c.fillStyle='#c8ccd6';c.fillRect(-12,-15,24,4);c.restore();}
    // the burst on a success: rays of gold
    if(!pre&&s.ok&&post<.8){const a=post/.8;c.strokeStyle=`rgba(255,226,120,${1-a})`;c.lineWidth=3;c.lineCap='round';
      for(let k=0;k<12;k++){const an=k/12*Math.PI*2,r1=R+4+a*10,r2=R+14+a*34;c.beginPath();c.moveTo(x+Math.cos(an)*r1,y+Math.sin(an)*r1);c.lineTo(x+Math.cos(an)*r2,y+Math.sin(an)*r2);c.stroke();}}
    c.restore();});}
{const _dfRS=drawFx;drawFx=function(){const r=_dfRS.apply(this,arguments);try{rsDraw();}catch(e){}return r;};}
