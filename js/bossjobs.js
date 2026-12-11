"use strict";
/* ================= bosses fight with job skills (v2.3.302, user request) =================
   Every boss now belongs to a job family that suits it (Warden, Arcanist, Ranger, Cleric, Shade, Forgehand) and knows
   three skills from that family's tree, named after the players' own (Whirlwind, Meteor, Arrow Rain, Judgment...).
   When a boss casts (the game server's event 'q', or the game running the monsters), the seed that travels with the
   event decides what comes: its own signature skill, one of its job skills, or now and then both back to back. Every
   game reads the same seed, so everyone sees the same skill and the same circles; the server needs no change.
   Boss effects are stronger too:
     - warning circles in the skill's colour that fill from the rim inward, so you can see exactly when they land
       (the signature skills use them as well)
     - a turning rune under the boss while it winds up, a flash on its body and the skill's name in the job's colour
     - impacts with a flash and cracks in the ground; the big ones shake the screen if they catch you
   As before, everything is shown before it lands and only hurts your own hero. Healing and moving the boss are left
   out on purpose: the boss's health and place belong to the game server. */
const BJ_FAM={
  warden:{name:'Warden',th:'วอร์เดน',col:'#ffb35a',g:'⚔',arts:['whirl','shieldcharge','titanslam']},
  arcanist:{name:'Arcanist',th:'อาร์คานิสต์',col:'#a98cff',g:'✦',arts:['frostnova','meteor','glaciallance']},
  ranger:{name:'Ranger',th:'เรนเจอร์',col:'#8fe07a',g:'➶',arts:['arrowrain','piercingshot','thornsnare']},
  cleric:{name:'Cleric',th:'คเลริก',col:'#ffe27a',g:'✚',arts:['judgment','radiance','starfall']},
  shade:{name:'Shade',th:'เชด',col:'#c08cff',g:'☾',arts:['shadowlance','fanofblades','miasma']},
  forgehand:{name:'Forgehand',th:'ฟอร์จแฮนด์',col:'#ff8a3a',g:'⚒',arts:['anvildrop','hammerquake','runestrike']}};
const BJ_BOSS={
  warden:['hopperchief','hornback','warlord','antlerking','rimeheart','woolhorn','canyontyrant'],
  arcanist:['frostmatron','cinderwyrm','ignarok','hrimfang','voltaris','astrael','mistmother'],
  ranger:['lupealpha','grandscarecrow','dunetyrant','scarabqueen','glenkeeper','skyclaw'],
  cleric:['fallenpaladin','paleregent','orchidra','harvestmatron'],
  shade:['gloomking','mirematriarch','hollowking','krakenmatron','leviathan','marshhag','barrowqueen','reefmatriarch'],
  forgehand:['geodecolossus','bramblewarden','thornmother','gnarlroot','gnarledelder','rustforeman','ashcolossus']};
const BJ_OF={};for(const f in BJ_BOSS)for(const id of BJ_BOSS[f])BJ_OF[id]=f;
const BJ_LIST=Object.keys(BJ_FAM);
// a boss not in the list (a later region) gets a family from its name, the same in every game
function bjFamily(d){if(!d)return null;if(BJ_OF[d.id])return BJ_OF[d.id];let h=0;for(const c of String(d.id))h=(h*31+c.charCodeAt(0))>>>0;return BJ_LIST[h%BJ_LIST.length];}
const BJ={col:null,casts:0};
const bjBig=m=>m&&m.d&&m.d.world?1.3:1;
const bjShake=k=>{shakeUntil=Math.max(shakeUntil,now+(k||.25));};
// an impact: a flash and ground cracks in the skill's colour when a circle lands (shown to everyone near, hit or not)
function bjImpact(x,y,r,col,at,big){if(typeof fxF!=='function')return;const t0=now+Math.max(0,at);
  fxF({k:'flare',x,y,col,r:Math.max(40,r*.9),dur:.45,h:6,t0});fxF({k:'quake',x,y,r:r*1.05,col:'#2a1a10',glow:col,seed:(x*7+y*3)|0,dur:big?.8:.55,t0});}

/* ---- the job skills: run(m,x,y,rng) with x,y the spot under the player the boss picked ---- */
const BJ_ARTS={
  // Warden
  whirl:{name:'Whirlwind',desc:'spins with its weapon out: everyone close is cut and thrown back',
    run:m=>{const r=150*bjBig(m);bsMark(m,m.x,m.y,r,1,m=>{bsHurt(m,1.4);bsShove(m,110);});
      if(typeof fxF==='function')for(let i=0;i<4;i++)fxF({k:'crescent',x:m.x,y:m.y,o:m,ang:i*1.6,r:r*.7,col:'#ffd8a0',dur:.3,h:m.d.size,t0:now+1+i*.07});}},
  shieldcharge:{name:'Shield Charge',desc:'charges at you behind its shield: a line of blows that stun',
    run:(m,x,y)=>line(m,x,y,4,50).forEach(([a,b],i)=>bsMark(m,a,b,58,.8+i*.14,m=>{bsHurt(m,1.3);bsShove(m,80);bsCurse('stun',.8,m);}))},
  titanslam:{name:'Titan Slam',desc:'leaps and slams down where you stand: a huge blow that stuns',
    run:(m,x,y)=>{const r=115*bjBig(m);bsMark(m,x,y,r,1.5,m=>{bsHurt(m,2);bsCurse('stun',1.2,m);bjShake(.35);});}},
  // Arcanist
  frostnova:{name:'Frost Nova',desc:'a burst of frost around it freezes everyone close',
    run:m=>{const r=170*bjBig(m);bsMark(m,m.x,m.y,r,1.1,m=>{bsHurt(m,1);bsCurse('freeze',1.6,m);});
      if(typeof fxF==='function')fxF({k:'icicles',x:m.x,y:m.y,r,col:'#bfe8ff',seed:5,dur:1,t0:now+1.1});}},
  meteor:{name:'Meteor',desc:'calls a meteor down on you; it leaves the ground burning',
    run:(m,x,y)=>{const r=110*bjBig(m),w=1.7;bsMark(m,x,y,r,w,m=>{bsHurt(m,2.2);bjShake(.4);});
      if(typeof fxF==='function')fxF({k:'meteor',x,y,col:'#ff8a3a',size:16,dur:1,t0:now+w-.55});
      setTimeout(()=>{if(mobs.includes(m)&&!m.dead)bsZone(m,x,y,r*.7,3,'#ff7a3a',m=>bsHurt(m,.35));},w*1000);}},
  glaciallance:{name:'Glacial Lance',desc:'a lance of ice runs through you and beyond; it freezes',
    run:(m,x,y)=>line(m,x,y,5,140).forEach(([a,b],i)=>bsMark(m,a,b,52,.85+i*.09,m=>{bsHurt(m,1.2);bsCurse('freeze',1.4,m);}))},
  // Ranger
  arrowrain:{name:'Arrow Rain',desc:'a rain of arrows falls all around you',
    run:(m,x,y,rng)=>{for(let i=0;i<8;i++){const [a,b]=i?around(rng,x,y,170*bjBig(m)):[x,y];bsMark(m,a,b,48,1+i*.08,m=>bsHurt(m,.9));}}},
  piercingshot:{name:'Piercing Shot',desc:'one arrow flies straight through you and far behind',
    run:(m,x,y)=>{line(m,x,y,6,200).forEach(([a,b],i)=>bsMark(m,a,b,40,.75+i*.04,m=>bsHurt(m,1.5)));
      if(typeof fxF==='function'){const dx=x-m.x,dy=y-m.y,d=Math.hypot(dx,dy)||1,L=d+200;fxF({k:'streak',x0:m.x,y0:m.y,x:m.x+dx/d*L,y:m.y+dy/d*L,col:'#e8ffd0',w:5,dur:.3,t0:now+.75});}}},
  thornsnare:{name:'Thorn Snare',desc:'thorns spring up under you: they hold you fast and hurt while you stand in them',
    run:(m,x,y)=>{bsMark(m,x,y,75,.9,m=>{bsHurt(m,.8);bsSlow(.3,3);});
      setTimeout(()=>{if(mobs.includes(m)&&!m.dead)bsZone(m,x,y,75,4,'#7fbf5a',m=>{bsHurt(m,.25);bsSlow(.4,1.2);});},900);}},
  // Cleric
  judgment:{name:'Judgment',desc:'pillars of light fall in a cross on you; each silences',
    run:(m,x,y)=>{const D=95;[[0,0],[D,0],[-D,0],[0,D],[0,-D]].forEach(([dx,dy],i)=>{bsMark(m,x+dx,y+dy,55,i?1.35:1,m=>{bsHurt(m,1.2);bsCurse('silence',2,m);});
      if(typeof fxF==='function')fxF({k:'beam',x:x+dx,y:y+dy,col:'#fff0a0',w:30,dur:.5,t0:now+(i?1.35:1)});});}},
  radiance:{name:'Radiance',desc:'a blinding ring of light around it; everyone close is blinded',
    run:m=>{const r=220*bjBig(m);bsMark(m,m.x,m.y,r,1.1,m=>{bsHurt(m,.9);bsCurse('blind',3,m);});
      if(typeof fxF==='function')fxF({k:'dome',x:m.x,y:m.y,o:m,col:'#fff2b0',r:m.d.size*1.4,dur:1.1});}},
  starfall:{name:'Starfall',desc:'stars fall around you, one after another',
    run:(m,x,y,rng)=>{for(let i=0;i<6;i++){const [a,b]=i?around(rng,x,y,150*bjBig(m)):[x,y];const w=1+i*.18;bsMark(m,a,b,55,w,m=>bsHurt(m,1.1));
      if(typeof fxF==='function')fxF({k:'meteor',x:a,y:b,col:'#fff0b0',size:7,dur:.8,t0:now+w-.44});}}},
  // Shade
  shadowlance:{name:'Shadow Lance',desc:'a fast lance of shadow through you: little warning',
    run:(m,x,y)=>line(m,x,y,6,150).forEach(([a,b],i)=>bsMark(m,a,b,44,.65+i*.05,m=>bsHurt(m,1.4)))},
  fanofblades:{name:'Fan of Blades',desc:'throws a ring of knives: two rings close to it, then wider; they poison',
    run:m=>{const r=120*bjBig(m);bsMark(m,m.x,m.y,r,.8,m=>{bsHurt(m,1);bsCurse('poison',4,m);});bsMark(m,m.x,m.y,r*1.9,1.5,m=>{bsHurt(m,.8);bsCurse('poison',4,m);});
      if(typeof fxF==='function')for(let i=0;i<6;i++)fxF({k:'claws',x:m.x,y:m.y,o:m,ang:i*1.05,r:r*.8,col:'#d8b8ff',dur:.3,h:m.d.size,t0:now+.8});}},
  miasma:{name:'Miasma',desc:'three clouds of poison gather around you',
    run:(m,x,y,rng)=>{for(let i=0;i<3;i++){const [a,b]=i?around(rng,x,y,130):[x,y];bsZone(m,a,b,75,5,'#8ad86a',m=>{bsHurt(m,.2);bsCurse('poison',5,m);});}}},
  // Forgehand
  anvildrop:{name:'Anvil Drop',desc:'an anvil falls where you stand: a crushing, stunning blow',
    run:(m,x,y)=>{bsMark(m,x,y,80,1.3,m=>{bsHurt(m,2);bsCurse('stun',1.5,m);bjShake(.3);});
      if(typeof fxF==='function')fxF({k:'meteor',x,y,col:'#9aa0aa',size:13,dur:.9,t0:now+1.3-.5});}},
  hammerquake:{name:'Hammer Quake',desc:'pounds the ground: shockwaves roll out toward you',
    run:(m,x,y)=>line(m,x,y,4,90).forEach(([a,b],i)=>{const r=55+i*12;bsMark(m,a,b,r,.9+i*.22,m=>{bsHurt(m,1.2);bsSlow(.5,2);});})},
  runestrike:{name:'Rune Strike',desc:'three runes light up around you and burst one by one; each stuns',
    run:(m,x,y,rng)=>{for(let i=0;i<3;i++){const [a,b]=i?around(rng,x,y,120):[x,y],w=1+i*.35;bsMark(m,a,b,62,w,m=>{bsHurt(m,1.2);bsCurse('stun',.7,m);});
      if(typeof fxF==='function')fxF({k:'rune',x:a,y:b,col:'#ffb060',g:'ᚱ',r:40,dur:w});}}}};

/* ---- warning circles that fill up (every boss skill uses them) ---- */
FXK.bwarn=(f,a)=>{const col=f.col||'#ff6a3a',rx=f.r*1.1,ry=f.r*.55;
  ctx.fillStyle=rgba(col,.1+.12*a);ctx.beginPath();ctx.ellipse(f.x,f.y,rx,ry,0,0,7);ctx.fill();
  // the fill closes in from the rim: when it reaches the middle, it lands
  const k=Math.max(0,1-a);ctx.fillStyle=rgba(col,.22+.2*a);ctx.beginPath();ctx.ellipse(f.x,f.y,rx,ry,0,0,7);
  if(k>0.02)ctx.ellipse(f.x,f.y,rx*k,ry*k,0,7,0,true);ctx.fill('evenodd');
  ctx.lineWidth=2.2;ctx.strokeStyle=rgba(col,.9);ctx.setLineDash([10,7]);ctx.lineDashOffset=-now*30;ctx.beginPath();ctx.ellipse(f.x,f.y,rx,ry,0,0,7);ctx.stroke();ctx.setLineDash([]);
  if(a>.75){ctx.strokeStyle=rgba('#ffffff',(a-.75)*3);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,rx*.96,ry*.96,0,0,7);ctx.stroke();}};
{const _bsMarkBJ=bsMark;bsMark=function(m,x,y,r,wait,hit){const col=BJ.col||'#ff6a3a';
  HZ.push({t:'mark',m,x,y,r,at:now+wait,hit});fxF({k:'bwarn',x,y,r,col,dur:wait});
  bjImpact(x,y,r,col,wait,r>=100);};}

/* ---- the boss winds up: a rune under it, a flash on its body, the name in the job's colour ---- */
function bjWindup(m,name,col,glyph){if(!m||!m.d)return;BJ.casts++;
  floatT(m.x,m.y-m.d.size-40,(typeof thText==='function'?thText(name):name)+'!',col,16); // translated before the '!' (it did not match with it)
  if(typeof fxF==='function'){fxF({k:'rune',x:m.x,y:m.y,o:m,col,g:glyph||'✦',r:m.d.size*1.6+18,dur:1.1});fxF({k:'flare',x:m.x,y:m.y,o:m,col,r:m.d.size*2,dur:.5,h:m.d.size});}}
function bjCastArt(m,id,x,y,seed){const A=BJ_ARTS[id],F=BJ_FAM[bjFamily(m.d)];if(!A||!m||m.dead||!F)return;
  bjWindup(m,A.name,F.col,F.g);if(P&&Math.hypot(P.x-m.x,P.y-m.y)<700)sfx('cast');
  const n0=HZ.length;BJ.col=F.col;try{A.run(m,x,y,bsRng(seed));}catch(e){}finally{BJ.col=null;}
  let end=now+.6;for(let i=n0;i<HZ.length;i++){const h=HZ[i];if(h.m===m&&h.t==='mark')end=Math.max(end,h.at);}
  if(typeof bossCastBar==='function')bossCastBar(m,A.name,end-now);}

/* ---- the seed decides: signature, job skill, or both ---- */
// bossSigOnly: the boss's own signature skill alone (as before this file), kept for the bestiary and the tests
let bossSigOnly=bossSigCast;
{const _bscBJ=bossSigCast;bossSigCast=function(m,x,y,seed){if(!m||!m.d||m.dead)return;
  const fam=bjFamily(m.d),F=BJ_FAM[fam],hasSig=!!BOSS_SIG[m.d.id];if(!F)return _bscBJ.apply(this,arguments);
  const rng=bsRng((fin(seed)*7+13)>>>0),pick=rng(),art=F.arts[Math.floor(rng()*F.arts.length)%F.arts.length],both=rng()<.25;
  const sig=()=>{BJ.col=null;_bscBJ.call(this,m,x,y,seed);};
  if(!hasSig||pick<.55){bjCastArt(m,art,x,y,seed);
    if(both&&hasSig)setTimeout(()=>{if(mobs.includes(m)&&!m.dead)sig();},1800);}
  else{sig();if(both)setTimeout(()=>{if(mobs.includes(m)&&!m.dead)bjCastArt(m,art,x,y,seed^0x5bd1);},1800);}};}

/* ---- the bestiary lists the boss's job skills ---- */
if(typeof refreshPanel==='function'){const _rpBJ=refreshPanel;refreshPanel=function(){_rpBJ.apply(this,arguments);
  if(panelKind!=='mob'||!panel||panel.querySelector('.bjob'))return;const d=MOBS[panelArg];if(!d||!(d.boss||d.world))return;const F=BJ_FAM[bjFamily(d)];if(!F)return;
  const th=typeof LANG!=='undefined'&&LANG==='th',div=document.createElement('div');div.className='mskills bjob';
  div.innerHTML=`<h3>${th?'สกิลอาชีพของบอส':'Job skills'} <span class="muted">(${th?F.th:F.name})</span></h3>`+
    F.arts.map(id=>{const A=BJ_ARTS[id];return `<div class="sub"><b style="color:${F.col}">${esc(A.name)}</b>: ${esc(A.desc[0].toUpperCase()+A.desc.slice(1))}.</div>`;}).join('');
  const s=panel.querySelector('.bsig');if(s)s.after(div);else panel.appendChild(div);};}
if(typeof TH!=='undefined')for(const [k,v] of [['Job skills','สกิลอาชีพของบอส'],['Titan Slam','ไททันสแลม'],['Anvil Drop','ทั่งถล่ม'],['Hammer Quake','ค้อนสะเทือน'],['Fan of Blades','พัดใบมีด'],['Miasma','ไอพิษ'],
  ['Thorn Snare','กับดักหนาม'],['Piercing Shot','ลูกศรทะลวง'],['Glacial Lance','หอกน้ำแข็ง'],['Judgment','พิพากษา'],['Radiance','แสงเจิดจ้า'],['Starfall','ดาวตก'],['Shadow Lance','หอกเงา'],['Rune Strike','รูนสไตรค์'],['Shield Charge','ชาร์จโล่'],['Meteor','อุกกาบาต']])if(!TH[k])TH[k]=v;
