"use strict";
/* ================= hiding and finding (v2.3.62, user request) =================
   Smoke Step (Shade) now hides you: monsters lose you and stop chasing, other players cannot see or target you, and
   you can still walk, more slowly, while it drains SP each second (and SP does not regenerate). Attacking or using a skill brings you out, with a
   short burst of FLEE and CRIT (what Smoke Step used to give). Press it again to step out. Party members still see you,
   faintly.
   Hawk Eye (Ranger) now also sends out a pulse that reveals hidden players nearby: they come out and cannot hide
   again for 5 s. The hidden player's game is told with an "rv" message, like the duel messages.
   Other players learn I am hidden from my presence ("ck"; "hd" was taken: it means the game is in the background). */
const HIDE={on:false,until:0,l:0,noHideUntil:0};
// (v2.3.64) Night Veil (Umbral Dancer passive) makes hiding longer, cheaper and faster
const hideVeil=()=>(P&&P.skills&&P.skills.nightveil)||0;
const hideDur=l=>+(6+l*.9+hideVeil()*.4).toFixed(1),hideDrain=l=>+((2.5-l*.1)*(1-hideVeil()*.05)).toFixed(2),hideSpeed=l=>Math.min(100,Math.round(55+l*3+hideVeil()*2));
const hidden=()=>!!(HIDE.on&&P&&!P.dead);
const hideTh=()=>typeof LANG!=='undefined'&&LANG==='th';
const hideSync=()=>{if(typeof NET!=='undefined'){NET.lastSent='';NET.sendT=0;}};
function hideStart(l){if(!P||P.dead)return false;
  if(now<HIDE.noHideUntil){floatT(P.x,P.y-44,hideTh()?'ยังซ่อนไม่ได้':'Cannot hide yet','#c58cff',12);return false;}
  HIDE.on=true;HIDE.l=l;HIDE.until=now+hideDur(l);
  for(const m of mobs)if(m.state==='chase'&&!m.dead){m.state='idle';m.aggroed=false;}
  if(P.target&&P.target.pvp)P.target=null;
  fx.push({k:'ring',x:P.x,y:P.y,r:34,col:'#a8a0b8',t0:now,dur:.45});floatT(P.x,P.y-44,hideTh()?'ซ่อนตัว':'Hidden','#b8b0c8',13);
  S=computeStats();hideSync();return true;}
function hideEnd(why){if(!HIDE.on)return;HIDE.on=false;S=computeStats();hideSync();if(!P)return;
  if(why==='attack'){const l=HIDE.l;P.buffs.smokestep={name:'Smoke Step',until:now+3,b:{flee:20+l*6,crit:l}};S=computeStats();}
  if(why==='revealed'){HIDE.noHideUntil=now+5;floatT(P.x,P.y-48,hideTh()?'ถูกเปิดเผย!':'Revealed!','#ffcf5a',14);}
  else floatT(P.x,P.y-44,hideTh()?'ออกจากเงา':'Out of hiding','#b8b0c8',12);}

// the skill
{const sk=SKILLS.smokestep;sk.cd=3;sk.sp=l=>15;
  sk.desc=l=>hideTh()?`ซ่อนตัวในควันได้ ${hideDur(l)} วินาที: มอนสเตอร์และผู้เล่นอื่นมองไม่เห็นและเลือกเป้าคุณไม่ได้ ยังเดินได้ที่ความเร็ว ${hideSpeed(l)}% และใช้ SP ${hideDrain(l)} ต่อวินาที (SP ไม่ฟื้นระหว่างซ่อน) โจมตีหรือใช้สกิลจะออกจากการซ่อน พร้อม FLEE +${20+l*6} และ CRIT +${l} 3 วินาที กดอีกครั้งเพื่อออก`
    :`Hide in smoke for ${hideDur(l)}s: monsters and other players cannot see or target you. You can still walk at ${hideSpeed(l)}% speed, and it uses ${hideDrain(l)} SP a second (no SP regeneration while hidden). Attacking or using a skill brings you out with +${20+l*6} FLEE and +${l} CRIT for 3s. Press again to step out.`;
  sk.run=l=>hideStart(l);}
{const _usH=useSkill;useSkill=function(id){
  if(hidden()){if(id==='smokestep'){hideEnd('cancel');return;}hideEnd('attack');}
  return _usH.apply(this,arguments);};}
{const _baH=basicAttack;basicAttack=function(){if(hidden())hideEnd('attack');return _baH.apply(this,arguments);};}
// every frame: SP drains; it ends when time or SP runs out
{const _upH=update;update=function(dt){const sp0=P?P.sp:0;_upH(dt);if(!HIDE.on)return;
  if(!P||P.dead){hideEnd('cancel');return;}if(P.sp>sp0)P.sp=sp0; // no SP regeneration while hidden
  P.sp=Math.max(0,P.sp-hideDrain(HIDE.l)*dt);
  if(now>=HIDE.until||P.sp<=0)hideEnd('cancel');};}
// slower while hidden
{const _csH=computeStats;computeStats=function(){const s=_csH.apply(this,arguments);if(s&&hidden())s.speed=Math.round(s.speed*hideSpeed(HIDE.l)/100);return s;};}
// monsters do not see hidden heroes (mine, and others' from their presence)
{const _mtH=mobTargets;mobTargets=function(){return _mtH.apply(this,arguments).filter(t=>t===P?!hidden():!t.cloak);};}
// other players: my presence says I am hidden; theirs says if they are
function hideOut(){return hidden()?{ck:1}:{};}
function hideIn(o,s){o.cloak=s.ck===1&&!(o.rvUntil>now);}
// players cannot pick a hidden player as a target, and area skills pass them by
if(typeof pvpCands==='function'){const _pcH=pvpCands;pvpCands=function(){const out=_pcH.apply(this,arguments);
  return out.filter(e=>{const o=typeof pvpOther==='function'?pvpOther(e):null;if(o&&o.cloak){if(P&&P.target===e)P.target=null;return false;}return true;});};}
// drawing: a hidden player is not drawn (party members see them faintly); I see myself faintly
{const _doH=drawOther;drawOther=function(o){if(o&&o.cloak){if(!(typeof inParty==='function'&&inParty(o.peer)))return;
    ctx.save();ctx.globalAlpha*=.35;try{return _doH.apply(this,arguments);}finally{ctx.restore();}}return _doH.apply(this,arguments);};}
{const _dpH=drawPlayer;drawPlayer=function(p){if(p===P&&hidden()){ctx.save();ctx.globalAlpha*=.4;try{return _dpH.apply(this,arguments);}finally{ctx.restore();}}return _dpH.apply(this,arguments);};}

// ---- Hawk Eye: a pulse that reveals hidden players nearby ----
const revealR=l=>260+l*12;
{const sk=SKILLS.hawkeye,run=sk.run,d=sk.desc;
  sk.run=function(l){const r=run.apply(this,arguments);try{revealPulse(l);}catch(e){}return r;};
  sk.desc=function(l){return d.apply(this,arguments)+(hideTh()?` และเปิดเผยผู้เล่นที่ซ่อนตัวภายใน ${revealR(l)}px (ซ่อนอีกไม่ได้ 5 วินาที)`:` Also reveals hidden players within ${revealR(l)}px (they cannot hide again for 5s).`);};}
function revealPulse(l){if(!P)return 0;const R=revealR(l);let n=0;fx.push({k:'ring',x:P.x,y:P.y,r:R,col:'#e0c070',t0:now,dur:.6});
  if(typeof NET!=='undefined'&&NET.others)for(const o of NET.others.values()){if(o.z!==zoneId||!o.cloak||Math.hypot(o.rx-P.x,o.ry-P.y)>R)continue;
    o.cloak=false;o.rvUntil=now+5;dlSend(o.id,'rv');n++;floatT(o.rx,o.ry-48,hideTh()?'เจอแล้ว!':'Found!','#ffcf5a',13);}
  return n;}
// told that someone revealed me
{const _drH=duelRecv;duelRecv=function(o,arr,fresh){
  try{if(o&&Array.isArray(arr)&&P){for(const e of arr.slice(-10)){if(!e||typeof e!=='object'||e.k!=='rv')continue;const i=fin(e.i);if(i<=(o.rvSeen||0))continue;o.rvSeen=i;
      if(fresh||e.to!==NET.myId)continue;if(hidden()&&o.z===zoneId&&Math.hypot(o.x-P.x,o.y-P.y)<=revealR(10)+120)hideEnd('revealed');}}}catch(err){}
  return _drH.apply(this,arguments);};}
// auto-skills never hide you by themselves
if(typeof autoSkillList==='function'){const _aslH=autoSkillList;autoSkillList=function(){return _aslH.apply(this,arguments).filter(id=>id!=='smokestep');};}
