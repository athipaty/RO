"use strict";
/* ================= enraged bosses: a rage move each (v2.3.429, user request) =================
   Once a boss is enraged (below 60% of its HP, js/bosstough.js), half of its casts become its family's rage move: a big
   attack that standing still cannot survive and stats cannot ignore, each asking for a different kind of movement.
     Warden     Fault Line       six cracks run out from the boss, then six more between them: stand between the cracks
     Arcanist   Cataclysm        the whole ground around the boss explodes except two green safe circles: get into one
     Ranger     Hunter's Volley  five volleys land one after another where you are standing: keep moving
     Cleric     Halo of Judgment a ring of light lands everywhere but close to the boss: run in to it
     Shade      Eclipse Hunt     six shadows strike where you stand, faster than the volleys, and blind: keep moving
     Forgehand  Forge Collapse   the ground around the boss caves in, then the ring outside it: out, then back in
   It travels on the same event as the other boss skills (the server's 'q'): the seed places the cracks and the safe
   circles alike in every game, and each game hurts only its own hero. Everything is shown before it lands. */
const RAGE={
  warden:{k:1.6,n:'12 cracks',thn:'รอยแยก 12 เส้น',ail:'stun 0.8 s',thail:'มึน 0.8 วิ',name:'Fault Line',th:'รอยแยกปฐพี',thd:'รอยแยก 6 เส้นพุ่งออกจากบอส แล้วอีก 6 เส้นระหว่างนั้น: ยืนระหว่างรอยแยก',desc:'six cracks run out from it, then six more between them: stand between the cracks'},
  arcanist:{k:2.4,n:'1 blast',thn:'ระเบิด 1 ครั้ง',name:'Cataclysm',th:'มหาวิบัติ',thd:'พื้นรอบบอสระเบิดทั้งหมด ยกเว้นวงกลมสีเขียว 2 วง: เข้าไปยืนในวงเขียว',desc:'the whole ground around it explodes except two green safe circles: get into one'},
  ranger:{k:1.1,n:'5 volleys',thn:'5 ชุด',name:"Hunter's Volley",th:'ห่าธนูนักล่า',thd:'ลูกธนู 5 ชุดตกตามจุดที่คุณยืนทีละชุด: เดินไปเรื่อยๆ',desc:'five volleys land one after another where you stand: keep moving'},
  cleric:{k:2.2,n:'1 ring',thn:'วงแหวน 1 ครั้ง',name:'Halo of Judgment',th:'วงแหวนพิพากษา',thd:'วงแหวนแสงตกทุกที่ ยกเว้นใกล้ตัวบอส: วิ่งเข้าไปหาบอส',desc:'a ring of light lands everywhere but close to it: run in'},
  shade:{k:.9,n:'6 strikes',thn:'6 ครั้ง',ail:'blind 2 s',thail:'ตาบอด 2 วิ',name:'Eclipse Hunt',th:'สุริยคราสล่า',thd:'เงา 6 ครั้งโจมตีจุดที่คุณยืนทีละครั้งและทำให้ตาบอด: เดินไปเรื่อยๆ',desc:'six shadows strike where you stand, one after another, and blind: keep moving'},
  forgehand:{k:1.9,n:'2 blasts',thn:'ระเบิด 2 ครั้ง',name:'Forge Collapse',th:'เตาหลอมถล่ม',thd:'พื้นรอบบอสถล่ม แล้ววงแหวนรอบนอก: ออกไปก่อน แล้วกลับเข้ามา',desc:'the ground around it caves in, then the ring outside it: get out, then back in'}};
const RAGE_SHARE=.5; // of an enraged boss's casts
const RG=[]; // pending rings, safe-circle blasts and chasing strikes

// the warnings: a ring (red between two edges) and a safe circle (green)
FXK.rring=(f,a)=>{const col=f.col||'#ff6a3a',o=f.r1,i=f.r0;ctx.fillStyle=rgba(col,.12+.22*a);ctx.beginPath();ctx.ellipse(f.x,f.y,o*1.1,o*.55,0,0,7);ctx.ellipse(f.x,f.y,i*1.1,i*.55,0,7,0,true);ctx.fill('evenodd');
  ctx.lineWidth=2.4;ctx.strokeStyle=rgba(col,.9);ctx.setLineDash([12,8]);ctx.lineDashOffset=-now*30;for(const r of [o,i]){ctx.beginPath();ctx.ellipse(f.x,f.y,r*1.1,r*.55,0,0,7);ctx.stroke();}ctx.setLineDash([]);
  if(a>.75){ctx.strokeStyle=rgba('#ffffff',(a-.75)*3);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,o*1.08,o*.54,0,0,7);ctx.stroke();}};
FXK.rsafe=(f,a)=>{const r=f.r,p=.5+.5*Math.sin(now*9);ctx.fillStyle=rgba('#7af0a0',.28+.12*p);ctx.beginPath();ctx.ellipse(f.x,f.y,r*1.1,r*.55,0,0,7);ctx.fill();
  ctx.lineWidth=3;ctx.strokeStyle=rgba('#d8ffe4',.95);ctx.beginPath();ctx.ellipse(f.x,f.y,r*1.1,r*.55,0,0,7);ctx.stroke();
  ctx.fillStyle='#eafff0';ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.fillText(typeof LANG!=='undefined'&&LANG==='th'?'ปลอดภัย':'SAFE',f.x,f.y+4);};

const rgIn=(x,y,r)=>P&&!P.dead&&Math.hypot(P.x-x,P.y-y)<r+PR;
function rgRing(m,x,y,r0,r1,wait,k,col){RG.push({t:'ring',m,x,y,r0,r1,at:now+wait,k});fxF({k:'rring',x,y,r0,r1,col,dur:wait});
  if(typeof bjImpact==='function')for(let i=0;i<8;i++){const q=i*Math.PI/4,rr=(r0+r1)/2;bjImpact(x+Math.cos(q)*rr,y+Math.sin(q)*rr,70,col,wait,true);}}
function rgSafe(m,x,y,R,safes,wait,k,col){RG.push({t:'safe',m,x,y,R,safes,at:now+wait,k});fxF({k:'bwarn',x,y,r:R,col,dur:wait});
  for(const [a,b,r] of safes)fxF({k:'rsafe',x:a,y:b,r,dur:wait});}
// a strike that lands where your hero stands when it is placed (each game places its own)
function rgChase(m,delay,r,wait,k,col,blind){RG.push({t:'chase',m,place:now+delay,r,wait,k,col,blind});}

function rgTick(){for(let i=RG.length-1;i>=0;i--){const h=RG[i];if(!mobs.includes(h.m)||h.m.dead){RG.splice(i,1);continue;}
  if(h.t==='chase'){if(now<h.place)continue;RG.splice(i,1);if(!P||P.dead)continue;const m=h.m,blind=h.blind,k=h.k;
    BJ.col=h.col;try{bsMark(m,P.x,P.y,h.r,h.wait,m=>{bsHurt(m,k);if(blind)bsCurse('blind',2,m);});}finally{BJ.col=null;}continue;}
  if(now<h.at)continue;RG.splice(i,1);const d=P?Math.hypot(P.x-h.x,P.y-h.y):1e9;
  if(P&&d<900){sfx('slam');bjShake(.3);}
  let hit=false;
  if(h.t==='ring')hit=d>=h.r0-PR&&d<h.r1+PR;
  else if(h.t==='safe')hit=d<h.R+PR&&!h.safes.some(([a,b,r])=>Math.hypot(P.x-a,P.y-b)<r);
  if(hit&&P&&!P.dead){try{bsHurt(h.m,h.k);}catch(e){}}}}
{const _upRG=update;update=function(){const r=_upRG.apply(this,arguments);if(RG.length)try{rgTick();}catch(e){}return r;};}

// the moves: run(m,x,y,rng) with x,y the spot under the player the boss picked
const RAGE_RUN={
  warden:(m,x,y,rng,col)=>{const a0=rng()*Math.PI*2,s0=m.d.size+24;
    for(const [off,wait] of [[0,1.4],[Math.PI/6,2.5]])for(let j=0;j<6;j++){const q=a0+off+j*Math.PI/3;
      for(let i=0;i<7;i++){const d=s0+i*54;bsMark(m,m.x+Math.cos(q)*d,m.y+Math.sin(q)*d,40,wait+i*.06,m=>{bsHurt(m,RAGE.warden.k);bsCurse('stun',.8,m);});}}},
  arcanist:(m,x,y,rng,col)=>{const R=430,a=rng()*Math.PI*2,b=a+Math.PI*(.6+rng()*.8),safes=[];
    for(const q of [a,b]){const d=150+rng()*150;let sx=m.x+Math.cos(q)*d,sy=m.y+Math.sin(q)*d;
      try{if(blockedT(Math.floor(sx/TILE),Math.floor(sy/TILE))){sx=m.x+Math.cos(q)*120;sy=m.y+Math.sin(q)*120;}}catch(e){}safes.push([sx,sy,58]);}
    rgSafe(m,m.x,m.y,R,safes,2.4,RAGE.arcanist.k,col);},
  ranger:(m,x,y,rng,col)=>{for(let i=0;i<5;i++)rgChase(m,.2+i*.6,62,1,RAGE.ranger.k,col);},
  cleric:(m,x,y,rng,col)=>{rgRing(m,m.x,m.y,m.d.size+95,440,2.2,RAGE.cleric.k,col);},
  shade:(m,x,y,rng,col)=>{for(let i=0;i<6;i++)rgChase(m,.15+i*.45,56,.85,RAGE.shade.k,col,true);},
  forgehand:(m,x,y,rng,col)=>{const r=230;BJ.col=col;try{bsMark(m,m.x,m.y,r,1.6,m=>bsHurt(m,RAGE.forgehand.k));}finally{BJ.col=null;}
    rgRing(m,m.x,m.y,r,450,3.1,RAGE.forgehand.k,col);}};

function rageCast(m,seed){if(!m||!m.d||m.dead)return false;const fam=typeof bjFamily==='function'?bjFamily(m.d):null,R=RAGE[fam],run=RAGE_RUN[fam];if(!R||!run)return false;
  const F=BJ_FAM[fam],col=F?F.col:'#ff5a3a';bjWindup(m,R.name,'#ff4a3a',F?F.g:'✦');if(P&&Math.hypot(P.x-m.x,P.y-m.y)<900)sfx('cast');
  const n0=HZ.length;BJ.col=col;try{run(m,m.x,m.y,bsRng((fin(seed)*31+7)>>>0),col);}catch(e){}finally{BJ.col=null;}
  let end=now+.6;for(let i=n0;i<HZ.length;i++){const h=HZ[i];if(h.m===m&&h.t==='mark')end=Math.max(end,h.at);}for(const h of RG)if(h.m===m)end=Math.max(end,h.at||h.place+h.wait||0);
  if(typeof bossCastBar==='function')bossCastBar(m,R.name,end-now);
  if(P&&Math.hypot(P.x-m.x,P.y-m.y)<700)addLog(typeof LANG!=='undefined'&&LANG==='th'?`${m.d.name}: ${R.th}! ${R.thd}`:`${m.d.name}: ${R.name}! ${R.desc[0].toUpperCase()+R.desc.slice(1)}.`,'l-bad');
  return true;}
// enraged: the seed decides whether this cast is the rage move
{const _bscRG=bossSigCast;bossSigCast=function(m,x,y,seed){
  if(m&&m.d&&!m.dead&&typeof bossEnraged==='function'&&bossEnraged(m)&&bsRng((fin(seed)*17+3)>>>0)()<RAGE_SHARE&&rageCast(m,seed))return;
  return _bscRG.apply(this,arguments);};}

// the bestiary: the rage move under the job skills
if(typeof refreshPanel==='function'){const _rpRG=refreshPanel;refreshPanel=function(){_rpRG.apply(this,arguments);
  if(panelKind!=='mob'||!panel||panel.querySelector('.brage'))return;const d=MOBS[panelArg];if(!d||!(d.boss||d.world))return;const R=RAGE[bjFamily(d)];if(!R)return;
  const th=typeof LANG!=='undefined'&&LANG==='th',div=document.createElement('div');div.className='sub brage';
  div.innerHTML=`<b style="color:#ff6a4a">${th?'เมื่อคลั่ง':'Enraged'}: ${esc(th?R.th:R.name)}</b>: ${esc(th?R.thd:R.desc[0].toUpperCase()+R.desc.slice(1)+'.')}`;
  const box=panel.querySelector('.bjob')||panel.querySelector('.bsig');if(box)box.appendChild(div);else panel.appendChild(div);};}
if(typeof TH!=='undefined')for(const k in RAGE)if(!TH[RAGE[k].name])TH[RAGE[k].name]=RAGE[k].th;

/* ---- (user request) nothing hidden: every boss's numbers against your hero, exactly as the game works them out ----
   A boss hit on you: (its base ATK x the skill's multiplier x 0.9-1.1, minus your DEF x 0.6) x 3, then your damage cut.
   The info window's ATK is already x3, so in its numbers: shown ATK x multiplier x 0.9-1.1, minus DEF x 1.8. Since
   v2.3.431 your element resistance, damage cut and cards, sets and shields are counted or listed too (bnProtect). */
// in the order the game applies them: the hit, the Woolhorn card on big hits, x3, your element resistance against the
// boss's element (sigils), your damage cut. Effects that depend on the moment (standing still, low HP, shields, a dodge
// roll) are listed on their own lines instead (bnProtect).
const bnRes=d=>{try{const el=(d&&d.el)||'neutral';return Math.min(90,(typeof SFX!=='undefined'&&SFX['res_'+el])||0);}catch(e){return 0;}};
const bnCard=id=>{try{return typeof bcK==='function'?bcK(id):0;}catch(e){return 0;}};
function bnOne(d,raw){let x=Math.max(1,Math.round(raw));const wool=bnCard('woolhorn');if(wool&&S&&x*HP_K>S.maxhp*.15)x=Math.max(1,Math.round(x*(1-.3*Math.min(1.5,wool))));
  x=Math.max(1,Math.round(x*HP_K));const res=bnRes(d);if(res)x=Math.max(1,Math.round(x*(1-res/100)));const cut=(S&&S.dmgred)||0;if(cut)x=Math.max(1,Math.round(x*(1-cut/100)));return x;}
function bnHit(d,k,lo,hi){return [bnOne(d,d.atk*k*lo-S.def*.6),bnOne(d,d.atk*k*hi-S.def*.6)];}
// what else stands between a hit and your HP right now, with its exact numbers
function bnProtect(d,T){const L=[],K=bnCard,row=(a,b)=>L.push(`<div><span>${a}</span><span>${b}</span></div>`);
  const res=bnRes(d);row(T(`Your ${(d.el||'neutral')} resistance`,`ต้านธาตุ ${(d.el||'neutral')}`),`${res}%`);
  if(K('hornback'))row(T('Standing still 1 s+ (Hornback card)','ยืนนิ่ง 1 วิขึ้นไป (การ์ด Hornback)'),`−${Math.round(12*K('hornback'))}%`);
  if(K('paleregent'))row(T(`Within ${100+(d.size|0)} px of it (Pale Regent card)`,`อยู่ใกล้ในระยะ ${100+(d.size|0)} (การ์ด Pale Regent)`),`−${Math.round(10*K('paleregent'))}%`);
  if(K('woolhorn'))row(T(`Hits over 15% of your max HP (Woolhorn card, counted above)`,`ดาเมจเกิน 15% ของ HP สูงสุด (การ์ด Woolhorn รวมแล้ว)`),`−${Math.round(30*Math.min(1.5,K('woolhorn')))}%`);
  if(K('hopperchief'))row(T('Hop clear (Hopper Chief card)','กระโดดหลบ (การ์ด Hopper Chief)'),`${Math.round(10*K('hopperchief'))}% · ${T('once per 4 s','ทุก 4 วิ')}`);
  if(K('scarabqueen'))row(T('Shell block (Scarab Queen card)','กระดองกัน (การ์ด Scarab Queen)'),`${T('1 hit every','1 ครั้งทุก')} ${Math.round(10/Math.min(1.5,K('scarabqueen'))*10)/10} s`);
  if(K('fallenpaladin'))row(T('Last Oath: a killing blow leaves you at 1 HP (Fallen Paladin card)','คำสาบานสุดท้าย: เหลือ 1 HP (การ์ด Fallen Paladin)'),`${T('every','ทุก')} ${Math.round(120/Math.min(1.5,K('fallenpaladin')))} s`);
  try{if(typeof rcHas==='function'){
    if(rcHas('dunes',3))row(T('Mirage (Dunes set): dodge and stun it','ภาพลวง (ชุด Dunes): หลบและทำให้มึน'),'12%');
    if(rcHas('ruins',3))row(T('Ward (Ruins set): blocks 1 hit','ผนึก (ชุด Ruins): กัน 1 ครั้ง'),T('every 15 s','ทุก 15 วิ'));
    if(rcHas('quarry',3))row(T('Below 30% HP (Quarry set)','HP ต่ำกว่า 30% (ชุด Quarry)'),'−25%');
    if(rcHas('frost',3))row(T('Rime Shield below 50% HP (Frost set)','โล่น้ำแข็งเมื่อ HP ต่ำกว่า 50% (ชุด Frost)'),`${fmt(Math.round(S.maxhp*.15))} HP · 8 s · ${T('every','ทุก')} 20 s`);}}catch(e){}
  const ms=P.buffs&&P.buffs.manashield;if(ms&&ms.until>now&&ms.b&&ms.b.msh)row(T('Mana Shield: part of each hit taken from SP','มานาชิลด์: หักจาก SP'),`${ms.b.msh}%`);
  const ag=P.buffs&&P.buffs.aegisprayer;if(ag&&ag.until>now&&ag.pool>0)row(T('Aegis left','เกราะที่เหลือ'),`${fmt(Math.round(ag.pool*HP_K))} HP · ${ag.hits} ${T('hits','ครั้ง')}`);
  return L.join('');}
const bnRange=([a,b])=>a===b?fmt(a):`${fmt(a)}–${fmt(b)}`;
// the multipliers a skill passes to bsHurt, read from the skill itself so the window can never disagree with the fight
function bnKs(fn){const out=[];try{const src=String(fn);let r;const re=/bsHurt\(m,([0-9.]+)\)/g;while((r=re.exec(src)))out.push(+r[1]);}catch(e){}return [...new Set(out)].sort((a,b)=>a-b);}
function bossNumbersHtml(d){if(!d||!S||!P)return '';const th=typeof LANG!=='undefined'&&LANG==='th',T=(en,t)=>th?t:en;
  const k=(d.lv|0)<BOSS_TOUGH.minLv?'low':d.mini?'mini':'boss',hc=mobHitChance(d),luck=Math.round(softCap(1+S.luk*.1,10,25)*10)/10;
  const lowRes=d.world?0:BOSS_TOUGH.critRes[k],cap=d.world?100:BOSS_TOUGH.critCap[k],floor=d.world?5:BOSS_TOUGH.hitFloor[k];
  const yourHit=clamp(80+S.hit-d.flee,5,100),crit=Math.round(mobCritChance(d,S.crit)*10)/10;
  const row=(a,b)=>`<div><span>${a}</span><span>${b}</span></div>`;let h=`<h3>${T('Numbers against you','ตัวเลขที่ใช้กับคุณ')}</h3><div class="sub muted">${T(`Worked out with your DEF ${S.def}, ${(d.el||'neutral')} resistance ${bnRes(d)}% and damage cut ${S.dmgred||0}%: hit = (shown ATK × multiplier × 0.9–1.1 − DEF × 1.8) × (1 − resistance) × (1 − cut).`,`คิดจาก DEF ${S.def} ต้านธาตุ ${bnRes(d)}% และลดดาเมจ ${S.dmgred||0}% ของคุณ: ดาเมจ = (ATK ที่แสดง × ตัวคูณ × 0.9–1.1 − DEF × 1.8) × (1 − ต้านธาตุ) × (1 − ลดดาเมจ)`)}</div><div class="dv">`;
  h+=row(T('Its blow (×1)','ตีปกติ (×1)'),bnRange(bnHit(d,1,.85,1.1)));
  h+=row(T('Blows land','โอกาสตีโดนคุณ'),`${hc}% (${T('floor','ขั้นต่ำ')} ${floor}%)`)+row(T('Lucky dodge first','หลบโชคดีก่อน'),`${luck}%`);
  h+=row(T('Time between blows','เวลาระหว่างการตี'),d.enrage?`1.3 s · ${T('enraged','คลั่ง')} 0.9 s`:'1.3 s');
  if(d.enrage)h+=row(T('Enrages below','คลั่งเมื่อ HP ต่ำกว่า'),`${Math.round(d.enrage*100)}% = ${fmt(Math.round(d.hp*d.enrage))} HP`);
  h+=row(T('Ground Slam (×1.5, stun 1 s)','กระแทกพื้น (×1.5 มึน 1 วิ)'),bnRange(bnHit(d,1.5,1,1)));
  h+=row(T('Ground Mark (×1.3)','รอยพื้น (×1.3)'),bnRange(bnHit(d,1.3,.9,1.1)));
  const sg=BOSS_SIG[d.id];if(sg)for(const q of bnKs(sg.run))h+=row(`${esc(th&&typeof thText==='function'?thText(sg.name):sg.name)} (×${q})`,bnRange(bnHit(d,q,.9,1.1)));
  const F=BJ_FAM[bjFamily(d)];if(F)for(const id of F.arts){const A=BJ_ARTS[id];if(!A)continue;const ks=bnKs(A.run);for(const q of ks)h+=row(`${esc(th&&typeof thText==='function'?thText(A.name):A.name)} (×${q})`,bnRange(bnHit(d,q,.9,1.1)));}
  const R=RAGE[bjFamily(d)];if(R&&d.enrage)h+=row(`${T('Enraged','คลั่ง')}: ${esc(th?R.th:R.name)} (×${R.k}, ${th?R.thn:R.n}${R.ail?', '+(th?R.thail:R.ail):''})`,`${bnRange(bnHit(d,R.k,.9,1.1))} ${T('each','ต่อครั้ง')}`);
  h+=bnProtect(d,T);
  h+=row(T('Your hit chance','โอกาสโจมตีโดน'),`${yourHit}%`);
  h+=row(T('Your crit chance','โอกาสคริติคอล'),d.world?`${crit}%`:`${crit}% (${S.crit} − ${lowRes}, ${T('max','สูงสุด')} ${cap}%)`);
  h+=row(T('Your crit damage','ดาเมจคริติคอล'),`×${(1.5+(S.critdmg||0)/100).toFixed(2)} (${T('ignores its DEF','ไม่หัก DEF')})`);
  return h+'</div>';}
if(typeof refreshPanel==='function'){const _rpBN=refreshPanel;refreshPanel=function(){_rpBN.apply(this,arguments);
  if(panelKind!=='mob'||!panel||panel.querySelector('.bnums'))return;const d=MOBS[panelArg];if(!d||!(d.boss||d.world))return;
  const div=document.createElement('div');div.className='mskills bnums';try{div.innerHTML=bossNumbersHtml(d);}catch(e){return;}
  const after=panel.querySelector('.bjob')||panel.querySelector('.bsig');if(after)after.after(div);else panel.appendChild(div);};}
