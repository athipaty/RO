"use strict";
/* ================= boss sigil powers in the buff row (v2.3.748, player feedback) =================
   "The buffs from the cards don't show, and I can't tell if the stacks add anything." The powers of js/bosscards.js
   worked, but Soul Harvest's souls and Glen Stride never showed, and the others showed as a plain star.
   Now each has its sigil's picture, stacks show as "x7", and a tap tells what it gives right now:
   Soul Harvest (souls held and the damage they add), Bark Guard (stacks), Pack Howl, Mist Veil, Glen Stride, War Cry,
   and, while you are being hit, how far War Cry has got ("7/10"). Shown only: no number of any power is changed here. */
const SGB={bc_howl:'lupealpha',bc_mist:'mistmother',bc_bark:'bramblewarden',bc_warcry:'warlord',bcx_soul:'hollowking',bcx_stride:'glenkeeper',bcx_rage:'warlord',bcx_gate:'gatewarden'};
const sgbSouls=()=>bcK('hollowking')&&BCS.n.soul>0&&now-(BCS.t.soul||0)<8?BCS.n.soul:0;
const sgbGate=n=>Math.round(30*n*bcK('gatewarden'))/10; // % less damage with n monsters near
const sgbRage=()=>bcK('warlord')&&BCS.n.rage>0&&!(P.buffs.bc_warcry&&P.buffs.bc_warcry.until>now)&&now-(BCS.t.rage||-99)<12?BCS.n.rage:0;
if(typeof hurtPlayer==='function'){const _hpSGB=hurtPlayer;hurtPlayer=function(){const n=BCS.n.rage,r=_hpSGB.apply(this,arguments);if(BCS.n.rage!==n)BCS.t.rage=now;return r;};}
{const _blSGB=buffList;buffList=function(){const out=_blSGB.apply(this,arguments);if(!P||P.dead)return out;
  try{const nm=id=>BC[id][BCT()?1:0];
    for(const b of out)if(b.id==='bc_bark')b.n=BCS.n.bark;
    const so=sgbSouls();if(so)out.push({id:'bcx_soul',name:nm('hollowking'),s:Math.max(1,Math.ceil(8-(now-BCS.t.soul))),n:so});
    if(bcK('glenkeeper')&&BCS.t.stride>now)out.push({id:'bcx_stride',name:nm('glenkeeper'),s:Math.ceil(BCS.t.stride-now)});
    const ra=sgbRage();if(ra)out.push({id:'bcx_rage',name:nm('warlord'),s:9,txt:ra+'/10'});
    const ga=bcGateN();if(ga)out.push({id:'bcx_gate',name:nm('gatewarden'),s:9,txt:`−${sgbGate(ga)}%`,n:ga});
  }catch(e){}return out;};}
{const _biSGB=buffIcon;buffIcon=function(id){const b=SGB[id];if(!b)return _biSGB.apply(this,arguments);if(BUFF_ICON[id])return BUFF_ICON[id];
  let u='';try{u=itemIconURL(b+'_sig');}catch(e){}if(u)BUFF_ICON[id]=u;return u;};}
// the card you get by tapping one
if(typeof btInfo==='function'){const _inSGB=btInfo;btInfo=function(id){const b=SGB[id];if(!b||!P)return _inSGB.apply(this,arguments);const th=BCT(),r=BC[b],k=bcK(b);
  const o={img:buffIcon(id),glyph:'★',name:r[th?1:0],sub:(th?'จากซิกิล ':'From ')+ITEMS[b+'_sig'].name,desc:r[th?3:2]};
  if(id==='bcx_soul'){const n=sgbSouls();if(!n)return null;return {...o,stats:[th?`วิญญาณ ${n}/10`:`Souls ${n}/10`,th?`ความเสียหาย +${Math.round(2*n*k)}%`:`Damage +${Math.round(2*n*k)}%`],left:8-(now-BCS.t.soul),dur:8};}
  if(id==='bcx_stride'){const l=BCS.t.stride-now;if(!(l>0))return null;return {...o,stats:[th?`ความเร็วเดิน +${Math.round(30*k)}%`:`Move speed +${Math.round(30*k)}%`],left:l,dur:3};}
  if(id==='bcx_rage'){const n=sgbRage();if(!n)return null;return {...o,stats:[th?`โดนตีแล้ว ${n}/10`:`Hits taken ${n}/10`],left:12-(now-BCS.t.rage),dur:12};}
  if(id==='bcx_gate'){const n=bcGateN();if(!n)return null;return {...o,stats:[th?`มอนสเตอร์ใกล้ตัว ${n}/5`:`Monsters near ${n}/5`,th?`ความเสียหายที่ได้รับ −${sgbGate(n)}%`:`Damage taken −${sgbGate(n)}%`,...(bcK('gatewarden')>1?[th?`ของคุณแรง ${bcK('gatewarden')} เท่า`:`Yours is ${bcK('gatewarden')}x this strong`]:[])]};}
  const i=_inSGB.apply(this,arguments);return i&&{...i,...o};};}
// Hold the Gate at work (v2.3.805): a small iron gate drops beside you, on the side of whoever hit you, and fades
if(typeof FXK!=='undefined')FXK.bcGate=(f,a)=>{const c=ctx,W=13,H=34,dn=Math.min(1,a/.16),al=a<.55?1:(1-a)/.45;
  c.save();c.translate(f.x+f.d*30,f.y+4);c.scale(.94,.94);c.globalAlpha=.92*al;c.lineCap='round';c.lineJoin='round';
  const bars=()=>{c.beginPath();for(let i=-2;i<=2;i++){c.moveTo(i*5.6,-H*1.04+(1-dn)*-16);c.lineTo(i*5.6,(1-dn)*-26);}for(const y of [-10,-20,-30]){c.moveTo(-W,y-(1-dn)*20);c.lineTo(W,y-(1-dn)*20);}c.stroke();};
  c.strokeStyle='#2a1a14';c.lineWidth=4.6;bars();c.strokeStyle='#8a8590';c.lineWidth=2.6;bars();c.strokeStyle='rgba(255,240,215,.55)';c.lineWidth=.8;bars();
  c.fillStyle='#2a1a14';c.beginPath();c.roundRect(-W-4,-H-7,W*2+8,8,3);c.fill();c.fillStyle='#e0a548';c.beginPath();c.roundRect(-W-2.8,-H-5.8,W*2+5.6,5.6,2);c.fill();c.fillStyle='#ffe2a0';c.fillRect(-W-1.6,-H-5,W*2+3.2,1.4);
  if(a>.14&&a<.5){const k=(a-.14)/.36;c.globalAlpha=(1-k)*.8;c.strokeStyle='#ffcf7a';c.lineWidth=2;c.beginPath();c.ellipse(0,0,W+k*16,4+k*6,0,0,7);c.stroke();}
  c.restore();};
