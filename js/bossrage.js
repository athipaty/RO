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


/* ---- (v2.3.433, user request) summons: an enraged boss calls monsters of its region to its side, when it enrages and
   again at 30% HP: fallen ones rise beside it, then the nearest that are not fighting rush to it (2 below Lv 30, 3 below
   Lv 60, 4 from Lv 60). Online the game server does it (event 'u', center-kitchen-backend sim.js); alone, the game. ---- */
function bossSummonFx(m,n){if(!m||!m.d)return;const th=typeof LANG!=='undefined'&&LANG==='th';
  fx.push({k:'ring',x:m.x,y:m.y,r:(m.d.size||20)+90,col:'#ff5a3a',t0:now,dur:.7});fx.push({k:'ring',x:m.x,y:m.y,r:(m.d.size||20)+50,col:'#ffcf5a',t0:now+.1,dur:.6});
  floatT(m.x,m.y-m.d.size-30,th?'เรียกสมุน!':'Summons!','#ff7a5a',15);
  if(P&&dist(m,P)<800){addLog(th?`${m.d.name} เรียกสมุน ${n} ตัวมาช่วย!`:`${m.d.name} summons ${n} of its minions!`,'l-bad');sfx('rare');}}
function bossSummon(m,n){const pool=mobs.filter(o=>o!==m&&o.d&&!o.d.boss&&!o.d.world&&!o.lead&&!o.world);
  const dead=pool.filter(o=>o.dead),idle=pool.filter(o=>!o.dead&&o.state!=='chase').sort((a,b)=>dist(a,m)-dist(b,m));let c=0;
  for(const o of [...dead,...idle]){if(c>=n)break;if(o.dead)spawnMob(o.d.id,o);
    for(let k=0;k<12;k++){const a=Math.random()*6.28,r=(m.d.size||20)+rnd(40,90),x=m.x+Math.cos(a)*r,y=m.y+Math.sin(a)*r;if(canStand(x,y,Math.min((o.d.size||12)*.6,11))){o.x=o.sx=x;o.y=o.sy=y;break;}}
    o.state='chase';o.aggroed=true;o.path=null;c++;}
  if(c){bossSummonFx(m,c);netEvent('u',m,null,{n:c});}return c;}
if(typeof updateMob==='function'){const _umRG=updateMob;updateMob=function(m){
  try{const d=m&&m.d;if(d&&!m.dead&&d.boss&&!m.world&&!d.world&&d.enrage){if(m.sum&&m.hp>=d.hp*.99)m.sum=0;
    if((m.sum||0)<2&&m.hp<d.hp*(m.sum?.3:d.enrage)){m.sum=(m.sum||0)+1;bossSummon(m,d.lv<30?2:d.lv<60?3:4);}}}catch(e){}
  return _umRG.apply(this,arguments);};}
{const _mseRG=mobSkillEvent;mobSkillEvent=function(m,e){if(e&&e.k==='u'){bossSummonFx(m,Math.max(1,Math.min(9,fin(e.n)||1)));return;}return _mseRG.apply(this,arguments);};}
