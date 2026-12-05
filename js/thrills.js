"use strict";
/* ================= three things that make fights more fun (v2.3.80, user request) =================
   1. Perfect dodge. A monster about to hit YOU flashes red with a "!" over its head. Dodge right then (swipe the
      Attack button on a phone, a tap still attacks; Space on a keyboard) and the hit misses: "PERFECT!", a moment of
      slow motion and a sure critical counter-strike if it is close. A dodge is a quick roll (js/movement.js mvJump),
      ready again after 1.1 s, at once after a perfect one.
   2. Finishing blows. The monster your hit finishes goes out in your family's own way: the Warden flattens it, the
      Shade slices it in two, the Arcanist unmakes it into sparks, the Ranger pins it back, the Cleric lifts it into the
      light, the Forgehand knocks it out of the park. (The rare basic-attack finisher of js/fightstyle.js stays.)
   3. Party combos. Hit the same monster as a party member, taking turns within 2 s, and a combo chain builds on it:
      "PARTY COMBO x3", each step +6% damage (up to +30%), and once every 5 steps your hit is a TEAM BURST (+50% and a shockwave).
      Each player sees their own count; the bonus is on your own hits. The element combos of js/combos.js stay. */
const THR={th:()=>typeof LANG!=='undefined'&&LANG==='th'};
const thrT=(en,th)=>THR.th()?th:en;

/* ---------- 1. perfect dodge ---------- */
const DG={t0:-9,cd:0,hint:0,swipe:null,eat:0};
function dgWindow(m){return m&&m.d&&m.d.range?.6:.35;} // arrows take a moment to arrive
// how close this monster is to hitting you: 0 (not soon) to 1 (now)
function mobWindup(m){if(!P||P.dead||!m||m.dead||m.dying||!m.d||m.state!=='chase')return 0;const d=m.d;
  const reach=(d.range||0)+d.size+PR+4;if(Math.hypot(m.x-P.x,m.y-P.y)>reach+24)return 0;
  let left;
  if(typeof zoneHost==='function'&&!zoneHost()){if(typeof m.atkT!=='number')return 0;left=m.atkT;}
  else{if(!m.meAtk||now-m.meAtk>4)return 0;const iv=d.boss?1.3:1.6;let next=m.meAtk+iv;while(next<now-.1)next+=iv;left=next-now;}
  return left<.4&&left>-.05?Math.min(1,1-left/.4):0;}
function dgDir(){let best=null,bd=300;for(const m of mobs)if(!m.dead&&!m.dying&&m.state==='chase'){const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<bd){bd=d;best=m;}}
  if(best){const dx=P.x-best.x,dy=P.y-best.y,d=Math.hypot(dx,dy)||1;return {x:dx/d,y:dy/d};}
  return typeof MV!=='undefined'?MV.dir:{x:1,y:0};}
function dodge(dir){if(!P||P.dead||!running||typeof mvJump!=='function')return false;if(MV.jump||now<DG.cd)return false;
  if(typeof riding==='function'&&riding())return false;if(typeof ailHeld==='function'&&ailHeld())return false;
  if(P.casting&&typeof interruptCast==='function')interruptCast();
  const u=dir||dgDir(),n=Math.hypot(u.x,u.y)||1,L=62,r=mvReach(P.x,P.y,P.x+u.x/n*L,P.y+u.y/n*L);
  fx.push({k:'ring',x:P.x,y:P.y,r:20,col:'rgba(200,230,255,.9)',t0:now,dur:.25});
  mvJump(r.x,r.y,{dur:.2,arc:10,kind:'dash'});DG.t0=now;DG.cd=now+1.1;return true;}
function perfectDodge(m){DG.cd=now;DG.t0=-9;const big=m&&m.d&&m.d.boss;
  texts.push({x:P.x,y:P.y-64,txt:thrT('PERFECT!','หลบสมบูรณ์!'),col:'#9fe8ff',size:big?22:19,t0:now,dur:1});
  fx.push({k:'ring',x:P.x,y:P.y,r:44,col:'#bff0ff',t0:now,dur:.4});fx.push({k:'ring',x:P.x,y:P.y,r:70,col:'#7fd0ff',t0:now+.06,dur:.45});
  if(typeof hitStop==='function')hitStop(.18);if(typeof sfx==='function')try{sfx('ping');}catch(e){}
  buff('perfect',thrT('Perfect Dodge','หลบสมบูรณ์'),3,{crit:15});
  // a sure critical counter-strike on a monster in reach
  setTimeout(()=>{if(!P||P.dead||!m||m.dead||m.dying)return;if(Math.hypot(m.x-P.x,m.y-P.y)>m.d.size+PR+90)return;
    if(typeof sface==='function')P.face=sface(m.x-P.x,m.y-P.y);
    if(typeof fxF==='function')fxF({k:'crescent',x:m.x,y:m.y,ang:-2.2,r:30,col:'#bff0ff',dur:.25,h:m.d.size});
    dealPhys(m,1.5+S.agi*.005,{sure:true,critPlus:100});},140);}
{const _maDG=mobAttack;mobAttack=function(m){if(m)m.meAtk=now;
  if(P&&!P.dead&&now-DG.t0<=dgWindow(m)){perfectDodge(m);return;}
  return _maDG.apply(this,arguments);};}
// the warning: a red ring under the monster and a "!" over it
{const _dfxDG=drawFx;drawFx=function(){const r=_dfxDG.apply(this,arguments);if(!P||!Z||typeof mobs==='undefined')return r;let shown=false;
  for(const m of mobs){const w=mobWindup(m);if(!w)continue;shown=true;const s=m.d.size;
    at(m.x,m.y,()=>{ctx.save();ctx.strokeStyle=`rgba(255,70,50,${.35+.55*w})`;ctx.lineWidth=2+w*2;ctx.beginPath();ctx.ellipse(m.x,m.y,s*1.3+8*(1-w),s*.6+4*(1-w),0,0,7);ctx.stroke();
      const y=m.y-s*2-26-w*4;ctx.fillStyle=`rgba(200,30,20,${.6+.4*w})`;ctx.beginPath();ctx.arc(m.x,y,8+w*2,0,7);ctx.fill();
      ctx.fillStyle='#fff';ctx.font=`bold ${12+w*3|0}px sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('!',m.x,y+1);ctx.restore();});}
  if(shown)dgHint();return r;};}
// the first few times, say how to dodge
function dgHint(){if(DG.hint||now<4)return;DG.hint=1;let n=0;try{n=+localStorage.getItem('embervale.dodgeHint')||0;}catch(e){}if(n>=3)return;
  try{localStorage.setItem('embervale.dodgeHint',String(n+1));}catch(e){}
  const phone=document.body.classList.contains('touchui');
  texts.push({x:P.x,y:P.y-80,txt:phone?thrT('Swipe the Attack button to dodge!','ปัดปุ่มโจมตีเพื่อหลบ!'):thrT('Press Space to dodge!','กด Space เพื่อหลบ!'),col:'#ffe9a8',size:14,t0:now,dur:2.6});}
// phone: a swipe on the Attack button rolls that way (a tap still attacks)
document.addEventListener('pointerdown',ev=>{const b=ev.target.closest&&ev.target.closest('#atkBtn');if(!b)return;DG.swipe={id:ev.pointerId,x:ev.clientX,y:ev.clientY,done:false};},true);
document.addEventListener('pointermove',ev=>{const s=DG.swipe;if(!s||s.done||ev.pointerId!==s.id)return;const dx=ev.clientX-s.x,dy=ev.clientY-s.y;if(Math.hypot(dx,dy)<26)return;
  s.done=true;DG.eat=performance.now()+600;
  let dir=null;try{const hs=proj(P.x,P.y),w=unproj(hs.x+dx*4,hs.y+dy*4);dir={x:w.x-P.x,y:w.y-P.y};}catch(e){}
  dodge(dir);},true);
document.addEventListener('pointerup',ev=>{if(DG.swipe&&ev.pointerId===DG.swipe.id)DG.swipe=null;},true);
document.addEventListener('pointercancel',ev=>{if(DG.swipe&&ev.pointerId===DG.swipe.id)DG.swipe=null;},true);
document.addEventListener('click',ev=>{if(performance.now()<DG.eat&&ev.target.closest&&ev.target.closest('#atkBtn')){DG.eat=0;ev.preventDefault();ev.stopImmediatePropagation();}},true);
// keyboard: Space (can be changed in Settings > Keys)
if(typeof KEY_ACTIONS!=='undefined'&&!KEY_ACTIONS.some(a=>a[0]==='dodge')){KEY_ACTIONS.push(['dodge',' ','Dodge']);if(typeof rebuildKeys==='function')rebuildKeys();}
addEventListener('keydown',ev=>{if(ev.key!==' '||ev.repeat||ev.ctrlKey||ev.metaKey||ev.altKey)return;const t=ev.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='BUTTON'||t.isContentEditable))return;
  if(typeof JD!=='undefined'&&JD.run)return;if(!running||!P)return;ev.preventDefault();dodge();});

/* ---------- 2. finishing blows ---------- */
const FB={live:0,style:{warden:'slam',shade:'slice',arcanist:'unmake',ranger:'pin',cleric:'ascend',forgehand:'homerun'}};
function fbFamily(){const c=P&&CLASSES[P.cls];return c?(c.base||P.cls):'novice';}
function fbGhost(m){const g=Object.assign({},m);g.dead=false;g.dying=0;g.hitF=-9;g.lunge=0;g.kbT=0;g.moving=false;g.slowUntil=0;g.ailUntil=0;g.burstT=-9;return g;}
{const _kfFB=killFx;killFx=function(m){const r=_kfFB.apply(this,arguments);try{fbStart(m);}catch(e){}return r;};}
function fbStart(m){if(!m||!m.d||!P||FB.live>=6)return;const fam=fbFamily(),st=FB.style[fam]||'pow';
  const dx=m.x-P.x,dy=m.y-P.y,d=Math.hypot(dx,dy)||1;
  if(m.d.boss){texts.push({x:m.x,y:m.y-m.d.size*2-30,txt:thrT('FINISHED!','ปิดฉาก!'),col:'#ffd76a',size:22,t0:now,dur:1.3});
    fx.push({k:'ring',x:m.x,y:m.y,r:120,col:'#ffd76a',t0:now,dur:.6});return;}
  m.fbHide=true;FB.live++;setTimeout(()=>{FB.live=Math.max(0,FB.live-1);},900);
  fx.push({k:'fb',st,g:fbGhost(m),x:m.x,y:m.y,ux:dx/d,uy:dy/d,col:m.d.col||'#fff',t0:now,dur:st==='homerun'?.9:.7,seed:(Math.random()*1e6)|0});
  if(st==='homerun'){texts.push({x:m.x,y:m.y-m.d.size*2-18,txt:thrT('BONK!','โป๊ก!'),col:'#ffcf5a',size:20,t0:now,dur:.8});if(typeof sfx==='function')try{sfx('slam');}catch(e){}}
  if(st==='slam')shakeUntil=Math.max(shakeUntil,now+.12);
  if(st==='ascend'&&typeof fxF==='function')fxF({k:'beam',x:m.x,y:m.y,col:'#ffe9a0',w:40,dur:.8});
  if(st==='pin'&&typeof fxF==='function')fxF({k:'streak',x0:P.x,y0:P.y,x:m.x+dx/d*90,y:m.y+dy/d*90,col:'#e8ffd0',w:5,dur:.3});}
// the dying monster itself is hidden while its finisher plays
{const _dmFB=drawMob;drawMob=function(m){if(m&&m.fbHide&&(m.dying||m.dead))return;if(m&&m.fbHide&&!m.dying&&!m.dead)m.fbHide=false;return _dmFB.apply(this,arguments);};}
if(typeof FXK!=='undefined')FXK.fb=(f,a)=>{const g=f.g,s=g.d.size,draw=()=>{try{drawMob(g);}catch(e){}};const ease=1-(1-a)**3;
  ctx.save();
  if(f.st==='slam'){ // squashed flat, then a golden ring
    const k=Math.min(1,a*4);ctx.translate(g.x,g.y);ctx.scale(1+.5*k,1-.75*k);ctx.translate(-g.x,-g.y);ctx.globalAlpha*=1-Math.max(0,(a-.5)*2);draw();ctx.restore();
    ctx.save();ctx.strokeStyle=rgba('#ffd76a',.8*(1-a));ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(g.x,g.y,s+60*ease,(s+60*ease)*.5,0,0,7);ctx.stroke();}
  else if(f.st==='slice'){ // cut in two along a slanted line, the halves slide apart
    const off=18*ease,al=1-Math.max(0,(a-.45)/.55);ctx.globalAlpha*=al;
    for(const side of [-1,1]){ctx.save();ctx.beginPath();const cx=g.x,cy=g.y-s;
      ctx.moveTo(cx-200,cy+80);ctx.lineTo(cx+200,cy-80);if(side<0){ctx.lineTo(cx+200,cy-400);ctx.lineTo(cx-200,cy-400);}else{ctx.lineTo(cx+200,cy+400);ctx.lineTo(cx-200,cy+400);}
      ctx.closePath();ctx.clip();ctx.translate(side<0?off*.7:-off*.5,side<0?-off*.6:off*.25);draw();ctx.restore();}
    if(a<.35){ctx.strokeStyle=rgba('#f0d0ff',1-a/.35);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(g.x-s*2,g.y-s+s*.8);ctx.lineTo(g.x+s*2,g.y-s-s*.8);ctx.stroke();}}
  else if(f.st==='unmake'){ // shrinks into light, sparks drift up
    const k=1-ease;ctx.globalAlpha*=Math.max(0,1-a*1.6);ctx.translate(g.x,g.y-s);ctx.scale(k,k);ctx.translate(-g.x,-(g.y-s));draw();ctx.restore();ctx.save();
    const R=seeded(f.seed);for(let i=0;i<fxN(16);i++){const ang=R()*6.28,sp=20+R()*40,x=g.x+Math.cos(ang)*sp*ease,y=g.y-s-Math.sin(ang)*sp*.5*ease-40*a*R();
      ctx.fillStyle=rgba(i%2?'#b8d0ff':'#ffffff',(1-a)*.9);ctx.fillRect(x-1.5,y-1.5,3,3);}}
  else if(f.st==='pin'){ // knocked back along the shot, tipping over
    const d=60*ease;ctx.globalAlpha*=1-Math.max(0,(a-.55)/.45);ctx.translate(g.x+f.ux*d,g.y+f.uy*d*.6);ctx.rotate((f.ux>=0?1:-1)*1.2*ease);ctx.translate(-g.x,-g.y);draw();}
  else if(f.st==='ascend'){ // lifted up into the light, fading, a halo above
    ctx.globalAlpha*=1-a;ctx.translate(0,-70*ease);draw();ctx.restore();ctx.save();
    ctx.strokeStyle=rgba('#fff0b0',.9*(1-a));ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(g.x,g.y-s*2-14-70*ease,s*.7+4,(s*.7+4)*.35,0,0,7);ctx.stroke();}
  else if(f.st==='homerun'){ // launched in a high arc, spinning, ending as a twinkle
    const k=Math.min(1,a/.8),x=g.x+f.ux*220*k,y=g.y+f.uy*120*k-Math.sin(k*Math.PI)*160-k*60,sc=1-.85*k;
    if(a<.8){ctx.translate(x,y-s);ctx.rotate(k*12);ctx.scale(sc,sc);ctx.translate(-g.x,-(g.y-s));draw();}
    else{const t=(a-.8)/.2;ctx.fillStyle=rgba('#ffffff',1-t);ctx.translate(x,y-s);ctx.rotate(t*2);ctx.beginPath();for(let i=0;i<8;i++){const r=i%2?2:8*(1-t)+2,q=i*Math.PI/4;ctx.lineTo(Math.cos(q)*r,Math.sin(q)*r);}ctx.closePath();ctx.fill();}}
  else{ // everyone else: a pop backwards
    const d=30*ease;ctx.globalAlpha*=1-a;ctx.translate(f.ux*d,f.uy*d*.6-20*Math.sin(a*Math.PI));draw();}
  ctx.restore();};

/* ---------- 3. party combos ---------- */
const PCB={win:2,step:.06,max:.3,flash:new WeakMap()};
function pcMate(o){try{return !!(o&&o.peer&&typeof inParty==='function'&&inParty(o.peer));}catch(e){return false;}}
function pcBump(m,who){if(!m||m.dead)return 0;const fresh=m.pcT&&now-m.pcT<=PCB.win;
  if(fresh&&m.pcWho!==who)m.pcN=(m.pcN||1)+1;else if(!fresh){m.pcN=1;m.pcBurst=0;}
  m.pcWho=who;m.pcT=now;return m.pcN;}
function pcShow(m,n){if(n<2)return;const t=PCB.flash.get(m);if(t&&t.n===n&&now-t.t<.5)return;PCB.flash.set(m,{n,t:now});
  const hue=['#9fe0ff','#a8ffb0','#ffe27a','#ffb060','#ff7aa8'][Math.min(4,Math.floor((n-2)/2))];
  texts.push({x:m.x,y:m.y-(m.d?m.d.size*2:30)-34,txt:thrT(`PARTY COMBO x${n}`,`คอมโบปาร์ตี้ x${n}`),col:hue,size:15+Math.min(6,n),t0:now,dur:1});}
// a party member's hit on a monster (it arrives with their presence update)
{const _ohPC=otherHitFx;otherHitFx=function(o,m,dmg){const r=_ohPC.apply(this,arguments);
  try{if(m&&!m.dead&&dmg>0&&pcMate(o)){const n=pcBump(m,'mate:'+(o.peer||o.id));pcShow(m,n);}}catch(e){}return r;};}
// my hit: the chain's bonus, and every 5th step a team burst
{const _hmPC2=hurtMob;hurtMob=function(m,dmg,crit,kind){
  if(m&&!m.dead&&!m.pvp&&!m.arena&&!m.gw&&!m.brawl&&dmg>0){const was=m.pcN||0,n=pcBump(m,'me');
    if(n>=2&&n>was){dmg=Math.round(dmg*(1+Math.min(PCB.max,PCB.step*(n-1))));pcShow(m,n);
      if(Math.floor(n/5)>(m.pcBurst||0)){m.pcBurst=Math.floor(n/5);dmg=Math.round(dmg*1.5);texts.push({x:m.x,y:m.y-(m.d?m.d.size*2:30)-56,txt:thrT('TEAM BURST!','ระเบิดทีม!'),col:'#ffffff',size:22,t0:now,dur:1.2});
        fx.push({k:'ring',x:m.x,y:m.y,r:90,col:'#ffe27a',t0:now,dur:.5});fx.push({k:'ring',x:m.x,y:m.y,r:130,col:'#ff9ad0',t0:now+.08,dur:.55});
        shakeUntil=Math.max(shakeUntil,now+.2);if(typeof sfx==='function')try{sfx('crit');}catch(e){}}}}
  return _hmPC2.call(this,m,dmg,crit,kind);};}
