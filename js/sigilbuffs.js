"use strict";
/* ================= boss sigil powers in the buff row (v2.3.748, player feedback) =================
   "The buffs from the cards don't show, and I can't tell if the stacks add anything." The powers of js/bosscards.js
   worked, but Soul Harvest's souls and Glen Stride never showed, and the others showed as a plain star.
   Now each has its sigil's picture, stacks show as "x7", and a tap tells what it gives right now:
   Soul Harvest (souls held and the damage they add), Bark Guard (stacks), Pack Howl, Mist Veil, Glen Stride, War Cry,
   and, while you are being hit, how far War Cry has got ("7/10"). Shown only: no number of any power is changed here. */
const SGB={bc_howl:'lupealpha',bc_mist:'mistmother',bc_bark:'bramblewarden',bc_warcry:'warlord',bcx_soul:'hollowking',bcx_stride:'glenkeeper',bcx_rage:'warlord'};
const sgbSouls=()=>bcK('hollowking')&&BCS.n.soul>0&&now-(BCS.t.soul||0)<8?BCS.n.soul:0;
const sgbRage=()=>bcK('warlord')&&BCS.n.rage>0&&!(P.buffs.bc_warcry&&P.buffs.bc_warcry.until>now)&&now-(BCS.t.rage||-99)<12?BCS.n.rage:0;
if(typeof hurtPlayer==='function'){const _hpSGB=hurtPlayer;hurtPlayer=function(){const n=BCS.n.rage,r=_hpSGB.apply(this,arguments);if(BCS.n.rage!==n)BCS.t.rage=now;return r;};}
{const _blSGB=buffList;buffList=function(){const out=_blSGB.apply(this,arguments);if(!P||P.dead)return out;
  try{const nm=id=>BC[id][BCT()?1:0];
    for(const b of out)if(b.id==='bc_bark')b.n=BCS.n.bark;
    const so=sgbSouls();if(so)out.push({id:'bcx_soul',name:nm('hollowking'),s:Math.max(1,Math.ceil(8-(now-BCS.t.soul))),n:so});
    if(bcK('glenkeeper')&&BCS.t.stride>now)out.push({id:'bcx_stride',name:nm('glenkeeper'),s:Math.ceil(BCS.t.stride-now)});
    const ra=sgbRage();if(ra)out.push({id:'bcx_rage',name:nm('warlord'),s:9,txt:ra+'/10'});
  }catch(e){}return out;};}
{const _biSGB=buffIcon;buffIcon=function(id){const b=SGB[id];if(!b)return _biSGB.apply(this,arguments);if(BUFF_ICON[id])return BUFF_ICON[id];
  let u='';try{u=itemIconURL(b+'_sig');}catch(e){}if(u)BUFF_ICON[id]=u;return u;};}
// the card you get by tapping one
if(typeof btInfo==='function'){const _inSGB=btInfo;btInfo=function(id){const b=SGB[id];if(!b||!P)return _inSGB.apply(this,arguments);const th=BCT(),r=BC[b],k=bcK(b);
  const o={img:buffIcon(id),glyph:'★',name:r[th?1:0],sub:(th?'จากซิกิล ':'From ')+ITEMS[b+'_sig'].name,desc:r[th?3:2]};
  if(id==='bcx_soul'){const n=sgbSouls();if(!n)return null;return {...o,stats:[th?`วิญญาณ ${n}/10`:`Souls ${n}/10`,th?`ความเสียหาย +${Math.round(2*n*k)}%`:`Damage +${Math.round(2*n*k)}%`],left:8-(now-BCS.t.soul),dur:8};}
  if(id==='bcx_stride'){const l=BCS.t.stride-now;if(!(l>0))return null;return {...o,stats:[th?`ความเร็วเดิน +${Math.round(30*k)}%`:`Move speed +${Math.round(30*k)}%`],left:l,dur:3};}
  if(id==='bcx_rage'){const n=sgbRage();if(!n)return null;return {...o,stats:[th?`โดนตีแล้ว ${n}/10`:`Hits taken ${n}/10`],left:12-(now-BCS.t.rage),dur:12};}
  const i=_inSGB.apply(this,arguments);return i&&{...i,...o};};}
