"use strict";
/* ================= every skill is acted out (v2.3.424, user request) =================
   "When the character uses a skill I see them walking freely while using it: it does not make sense. Design the acting
   of each in detail."
   Skills with a cast bar already stood still, but an instant skill (and any skill that enough DEX makes instant) went off
   while the hero kept walking, and nothing in the body showed it. Now, whenever a skill goes off (castNow):
     1. The hero plants their feet for a short moment (ACT_M[m].lock seconds): no walking by stick, keys or path. An
        auto-hunt chase or a click walk waits and then carries on. A dodge or blink skill locks only briefly.
     2. The whole body acts it out: a keyframed motion of the body (step, lean, hop or crouch, spin), the weapon (its
        hand and angle) and the free hand. There are 22 motions, from a two-handed overhead cleave to a prayer, a war
        cry or a kneeling shot, and every active skill is given the one that fits it (ACT_OF; unlisted skills go by
        their kind and family).
     3. Each motion draws its own accents in the skill's colour: the crescent of a slash, cracks and dust of a slam, the
        rings of a war cry, a halo and rising motes for a prayer, a sigil at the hand for a curse, smoke for a vanish,
        a flicked coin for the Coinbreaker...
   Other players see it too: a skill that reaches us through sharefx.js (sc) plays the same motion on that hero.
   Not while riding or sitting. Loaded last. */
const ACT_R={push:0,lean:0,hop:0,sx:1,hx:10,hy:-3,ang:.6,ox:-9.6,oy:-3};
const ACT_SEG=(p,a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));
const ACT_E3=k=>k*k*(3-2*k),ACT_EO=k=>1-(1-k)**3;
function actKeys(p,keys){const o={...ACT_R};let a=keys[0],b=keys[keys.length-1];
  for(let i=0;i<keys.length-1;i++)if(p>=keys[i][0]&&p<keys[i+1][0]){a=keys[i];b=keys[i+1];break;}
  if(p>=keys[keys.length-1][0])a=b;
  const k=a===b?1:(b[2]==='o'?ACT_EO:ACT_E3)(ACT_SEG(p,a[0],b[0]));
  for(const n in ACT_R){const va=a[1][n]??ACT_R[n],vb=b[1][n]??ACT_R[n];o[n]=va+(vb-va)*k;}return o;}
const A0={};
/* the motions. dur: seconds; lock: how long the feet stay planted; hit: the phase the blow lands (accents start there);
   smear: the blade leaves its white smear; bow: a ranger's bow is drawn and loosed (bowT) instead of the hands below.
   Pose values: push (px toward the facing side), lean (radians forward), hop (px up, negative = crouch), sx (1 normal,
   -1 turned round), hx/hy the weapon hand and ox/oy the free hand (px from the body's base, forward positive), ang the
   weapon's angle (0 up, PI/2 forward, PI down). */
const ACT_M={
  // a big diagonal cut: raise it behind the head, step in and bring it down through the target
  slash:{dur:.46,lock:.38,hit:.42,smear:1,keys:[[0,A0],[.28,{push:-4,lean:-.16,hop:1,hx:-2,hy:-18,ang:-1.7,ox:6,oy:-9}],
    [.42,{push:15,lean:.3,hx:16,hy:2,ang:2.7,ox:-8,oy:-4},'o'],[.7,{push:13,lean:.2,hx:15,hy:3,ang:2.6,ox:-9,oy:-3}],[1,A0]]},
  // two hands on the haft, a huge overhead cleave down to the ground
  cleave:{dur:.56,lock:.46,hit:.5,smear:1,keys:[[0,A0],[.32,{push:-5,lean:-.24,hop:2,hx:-1,hy:-24,ang:-2,ox:2,oy:-21}],
    [.5,{push:16,lean:.38,hop:-3,hx:17,hy:5,ang:2.9,ox:13,oy:3},'o'],[.78,{push:15,lean:.32,hop:-3,hx:17,hy:5,ang:2.9,ox:13,oy:3}],[1,A0]]},
  // a low lunge, the point driven straight in
  thrust:{dur:.42,lock:.34,hit:.42,keys:[[0,A0],[.26,{push:-5,lean:-.04,hop:-3,hx:2,hy:-6,ang:1.5,ox:6,oy:-7}],
    [.42,{push:19,lean:.28,hop:-3,hx:22,hy:-6,ang:1.57,ox:-11,oy:-2},'o'],[.7,{push:17,lean:.2,hop:-2,hx:20,hy:-6,ang:1.57,ox:-10,oy:-2}],[1,A0]]},
  // a flurry: cut, off-hand strike, rising cut, final cut
  combo:{dur:.6,lock:.5,hit:.26,smear:1,keys:[[0,A0],[.12,{push:2,lean:.08,hx:-1,hy:-14,ang:-1.2,ox:5,oy:-7}],
    [.26,{push:10,lean:.25,hx:16,hy:0,ang:2.4,ox:-6,oy:-4},'o'],[.4,{push:10,lean:.14,hx:12,hy:-2,ang:1.1,ox:17,oy:-11},'o'],
    [.56,{push:13,lean:.26,hx:6,hy:-18,ang:-.5,ox:-6,oy:-5},'o'],[.72,{push:16,lean:.32,hx:18,hy:-3,ang:1.9,ox:-8,oy:-4},'o'],[1,A0]]},
  // weapon held out, two full turns
  spin:{dur:.62,lock:.52,hit:.15,keys:[[0,A0],[.15,{push:0,hop:-2,lean:.05,hx:18,hy:-7,ang:1.57,ox:-15,oy:-7}],
    [.8,{push:0,hop:2,lean:.05,hx:18,hy:-7,ang:1.57,ox:-15,oy:-7}],[1,A0]],turns:2,spinA:.15,spinB:.8},
  // gather, jump, crash down: the ground cracks
  slam:{dur:.66,lock:.56,hit:.6,smear:1,shake:.16,keys:[[0,A0],[.24,{push:-2,hop:-5,lean:-.04,hx:3,hy:-26,ang:-.3,ox:-3,oy:-25}],
    [.44,{push:6,hop:15,lean:-.12,hx:1,hy:-28,ang:-.7,ox:-2,oy:-27}],[.6,{push:13,hop:-5,lean:.36,hx:18,hy:6,ang:2.95,ox:13,oy:3},'o'],
    [.82,{push:13,hop:-4,lean:.3,hx:18,hy:6,ang:2.95,ox:13,oy:3}],[1,A0]]},
  // a shoulder / shield shove
  bash:{dur:.42,lock:.34,hit:.42,shake:.08,keys:[[0,A0],[.26,{push:-6,lean:-.12,hop:-2,hx:2,hy:-4,ang:.4,ox:5,oy:-9}],
    [.42,{push:21,lean:.26,hx:13,hy:-6,ang:.9,ox:17,oy:-9},'o'],[.7,{push:19,lean:.16,hx:13,hy:-6,ang:.9,ox:16,oy:-9}],[1,A0]]},
  // a charge: low, leaning hard, speed lines
  charge:{dur:.5,lock:.4,hit:.5,shake:.1,keys:[[0,A0],[.2,{push:-4,lean:.1,hop:-4,hx:6,hy:-6,ang:1.2,ox:8,oy:-9}],
    [.5,{push:24,lean:.42,hop:-3,hx:16,hy:-6,ang:1.3,ox:16,oy:-8},'o'],[.75,{push:22,lean:.3,hop:-2,hx:15,hy:-6,ang:1.3,ox:15,oy:-8}],[1,A0]]},
  // a spell thrown from the staff: pull it to the chest, thrust it out, free hand pushing after it
  bolt:{dur:.44,lock:.34,hit:.44,keys:[[0,A0],[.24,{push:-3,lean:-.1,hx:4,hy:-16,ang:.2,ox:3,oy:-14}],
    [.44,{push:6,lean:.15,hx:18,hy:-12,ang:1.2,ox:17,oy:-10},'o'],[.72,{push:5,lean:.1,hx:17,hy:-12,ang:1.15,ox:16,oy:-10}],[1,A0]]},
  // calling it down from the sky: rise, staff and hand to the heavens
  skycall:{dur:.62,lock:.5,hit:.5,keys:[[0,A0],[.28,{hop:-2,lean:.04,hx:6,hy:-12,ang:.3,ox:-5,oy:-12}],
    [.5,{hop:6,lean:-.14,hx:6,hy:-30,ang:-.1,ox:-8,oy:-28},'o'],[.82,{hop:5,lean:-.12,hx:6,hy:-30,ang:-.1,ox:-8,oy:-28}],[1,A0]]},
  // a burst all round: crouch with the arms crossed in, then fling everything out
  nova:{dur:.54,lock:.44,hit:.5,shake:.08,keys:[[0,A0],[.34,{hop:-6,lean:.1,hx:3,hy:-9,ang:.2,ox:-2,oy:-9}],
    [.5,{hop:4,lean:-.07,hx:18,hy:-18,ang:1,ox:-18,oy:-18},'o'],[.8,{hop:2,hx:17,hy:-17,ang:1,ox:-17,oy:-17}],[1,A0]]},
  // a prayer: hands together at the chest, then raised; a halo, a column of light, motes
  pray:{dur:.64,lock:.5,hit:.5,keys:[[0,A0],[.3,{lean:.07,hop:-1,hx:2,hy:-12,ang:.05,ox:1,oy:-12}],
    [.6,{lean:-.08,hop:2,hx:7,hy:-28,ang:-.1,ox:-7,oy:-28}],[.86,{lean:-.08,hop:2,hx:7,hy:-28,ang:-.1,ox:-7,oy:-28}],[1,A0]]},
  // a war cry: gather, chest out, arms flung up and wide, the body shaking
  roar:{dur:.58,lock:.46,hit:.4,shake:.12,keys:[[0,A0],[.24,{hop:-4,lean:.12,hx:8,hy:-6,ang:.9,ox:-8,oy:-6}],
    [.4,{hop:2,lean:-.2,hx:14,hy:-21,ang:-.2,ox:-14,oy:-21},'o'],[.86,{hop:1,lean:-.18,hx:14,hy:-21,ang:-.2,ox:-14,oy:-21}],[1,A0]],shiver:1},
  // focus: the weapon held upright before the face, the free hand on it; a glint runs up the blade
  focus:{dur:.58,lock:.44,hit:.35,keys:[[0,A0],[.32,{hop:-1,lean:.03,hx:5,hy:-14,ang:0,ox:3,oy:-13}],[.86,{hop:-1,lean:.03,hx:5,hy:-14,ang:0,ox:3,oy:-13}],[1,A0]]},
  // a bowshot: plant, draw and loose (the bow's own draw); recoil step
  shoot:{dur:.44,lock:.34,hit:.3,bow:.34,keys:[[0,A0],[.25,{push:-1,lean:-.05}],[.4,{push:-5,lean:-.1},'o'],[1,A0]]},
  // a slow kneeling shot
  kneel:{dur:.56,lock:.44,hit:.32,bow:.4,keys:[[0,A0],[.2,{hop:-6,lean:-.04}],[.4,{hop:-6,push:-5,lean:-.1},'o'],[.8,{hop:-5,push:-3}],[1,A0]]},
  // shooting high into the sky
  skyshot:{dur:.5,lock:.4,hit:.32,bow:.36,keys:[[0,A0],[.25,{lean:-.42,hop:-2,push:-2}],[.4,{lean:-.48,hop:-2,push:-4},'o'],[.75,{lean:-.4,hop:-1}],[1,A0]]},
  // sending the falcon: the gloved hand thrown up and forward
  falcon:{dur:.5,lock:.38,hit:.46,keys:[[0,A0],[.28,{push:-2,lean:-.06,hx:4,hy:-6,ang:.4,ox:-2,oy:-14}],
    [.46,{push:5,lean:.14,hx:6,hy:-5,ang:.6,ox:17,oy:-25},'o'],[.78,{push:4,lean:.1,hx:6,hy:-5,ang:.6,ox:16,oy:-24}],[1,A0]]},
  // a curse: the free hand clawed out at the target, a sigil turning on it
  curse:{dur:.58,lock:.46,hit:.46,keys:[[0,A0],[.28,{push:-1,lean:-.06,hx:6,hy:-11,ang:.4,ox:9,oy:-15}],
    [.46,{push:4,lean:.13,hx:8,hy:-8,ang:.8,ox:19,oy:-12},'o'],[.86,{push:3,lean:.1,hx:8,hy:-8,ang:.8,ox:18,oy:-12}],[1,A0]]},
  // vanishing: drop low into smoke, pop up
  vanish:{dur:.44,lock:.2,hit:.28,keys:[[0,A0],[.28,{hop:-7,lean:.16,hx:7,hy:-3,ang:1.4,ox:-6,oy:-5}],[.55,{hop:3,lean:-.04}],[1,A0]]},
  // a leap: crouch, spring up, land
  leap:{dur:.5,lock:.3,hit:.78,shake:.06,keys:[[0,A0],[.18,{hop:-6,lean:.12}],[.48,{hop:16,lean:-.1,hx:6,hy:-24,ang:-.4,ox:-6,oy:-22}],[.78,{hop:-4,lean:.16},'o'],[1,A0]]},
  // the Coinbreaker: a coin flicked up from the free hand, then the blow
  coin:{dur:.6,lock:.48,hit:.52,smear:1,keys:[[0,A0],[.16,{hx:5,hy:-6,ang:.6,ox:7,oy:-17}],[.36,{push:-3,lean:-.14,hx:-2,hy:-18,ang:-1.6,ox:-4,oy:-10}],
    [.52,{push:16,lean:.3,hx:16,hy:2,ang:2.7,ox:-8,oy:-4},'o'],[.76,{push:14,lean:.2,hx:15,hy:3,ang:2.6,ox:-9,oy:-3}],[1,A0]]},
  // placed on the ground: kneel and press the weapon and the hand down
  plant:{dur:.58,lock:.46,hit:.36,keys:[[0,A0],[.34,{hop:-7,lean:.24,hx:14,hy:6,ang:2.3,ox:11,oy:6}],[.82,{hop:-7,lean:.22,hx:14,hy:6,ang:2.3,ox:11,oy:6}],[1,A0]]},
  // first aid: a bandage wound round the arm
  bandage:{dur:.7,lock:.5,hit:.6,keys:[[0,A0],[.22,{hop:-2,hx:4,hy:-9,ang:.9,ox:-2,oy:-8}],[.4,{hop:-2,hx:2,hy:-11,ang:.9,ox:3,oy:-10}],[.58,{hop:-2,hx:4,hy:-9,ang:.9,ox:-2,oy:-8}],[.8,{hop:-1,hx:3,hy:-10,ang:.9,ox:1,oy:-9}],[1,A0]]}};

/* every active skill and the motion that acts it out */
const ACT_OF={
  // everyone
  firstaid:'bandage',
  // Warden and its callings
  cleave:'slash',whirl:'spin',ironwill:'roar',endure:'focus',secondwind:'roar',sunder:'cleave',warcry:'roar',rendingblow:'slash',
  frenzy:'roar',earthshatter:'slam',shieldbash:'bash',bastion:'focus',shieldcharge:'charge',rampage:'spin',stalwart:'bash',
  runestrike:'slash',frostrune:'focus',runeward:'focus',stormbrand:'thrust',runeburst:'nova',elementalavatar:'skycall',worldrune:'slam',
  titanslam:'slam',fortress:'focus',cataclysm:'slam',bloodrage:'roar',execution:'cleave',aegisnova:'nova',ruinbreaker:'cleave',
  sacredbulwark:'focus',guardswap:'vanish',ironbody:'focus',runecleave:'cleave',hammerquake:'slam',
  // Arcanist and its callings
  emberbolt:'bolt',frostnova:'nova',arcstorm:'skycall',manashield:'focus',mindspike:'bolt',glaciallance:'bolt',cinderfall:'skycall',
  manasurge:'focus',shadowlance:'bolt',hexofsloth:'curse',soulsiphon:'curse',chainlightning:'bolt',frailty:'curse',timebolt:'bolt',
  haste:'focus',stasis:'curse',echobolt:'bolt',timestop:'nova',paradox:'bolt',moments:'skycall',thunderlance:'bolt',meteor:'skycall',
  lifedrain:'curse',voidrift:'skycall',tempest:'nova',unmaking:'skycall',emberwall:'plant',stoneward:'plant',hushfield:'plant',
  eventhorizon:'skycall',blink:'vanish',
  // Ranger and its callings
  twinshot:'shoot',arrowrain:'skyshot',hawkeye:'focus',aimedshot:'kneel',piercingshot:'shoot',trueaim:'focus',volley:'skyshot',
  venomarrow:'shoot',snareshot:'shoot',swiftstep:'vanish',deadlyarrow:'kneel',rapidfire:'shoot',falconstrike:'falcon',falcondive:'falcon',
  eaglecall:'falcon',raptorstorm:'falcon',talonstorm:'falcon',skydominion:'falcon',skyfall:'falcon',headshot:'kneel',arrowstorm:'skyshot',
  savagevolley:'skyshot',packhowl:'roar',killingshot:'kneel',stampede:'charge',thornsnare:'plant',horizonshot:'kneel',backflip:'leap',
  // Cleric and its callings
  smite:'bolt',mend:'pray',blessing:'pray',holystrike:'slash',renew:'pray',crusade:'slash',holyaegis:'pray',judgment:'nova',
  sanctuary:'pray',radiance:'skycall',divinegrace:'pray',exorcism:'curse',dawnbreaker:'nova',sacredward:'pray',starfall:'skycall',
  resurgence:'pray',retribution:'roar',solarjudgment:'cleave',constellation:'skycall',revive:'pray',purify:'pray',haven:'plant',
  lastbreath:'pray',palmstrike:'bash',chiburst:'nova',flurry:'combo',hundredpalms:'combo',lotusbloom:'pray',heavenfist:'bash',
  // Shade and its callings
  lethaledge:'thrust',twinfang:'combo',backstab:'thrust',smokestep:'vanish',venomedge:'thrust',mortalcut:'slash',shadowleap:'vanish',
  killingintent:'focus',fanofblades:'spin',toxicfang:'thrust',miasma:'curse',venomcoat:'focus',plagueburst:'curse',phantomedge:'thrust',
  mirage:'vanish',shadowdouble:'vanish',shadowwaltz:'combo',deathmark:'curse',reapersharvest:'spin',shadowexecute:'thrust',
  deathbloom:'curse',pestilence:'curse',blightnova:'nova',thousandcuts:'combo',eclipseveil:'vanish',shadowtempest:'spin',ambush:'thrust',
  shadowhop:'vanish',shadowswap:'vanish',
  // Forgehand and its callings
  hew:'cleave',widechop:'spin',anvildrop:'slam',forgefire:'focus',emberwave:'slash',temperedge:'focus',coinstrike:'coin',cartcrash:'charge',
  jackpot:'coin',bigdeal:'coin',moltencore:'slam',forgeheart:'focus',meteorhammer:'slam',goldrain:'coin',royalhaul:'roar',
  fortuneblade:'coin',hammerleap:'leap'};
function actMotionOf(id,cls){if(ACT_OF[id])return ACT_OF[id];const sk=SKILLS[id]||{},fam=typeof baseOf==='function'?baseOf(cls):cls;
  if(fam==='ranger')return sk.kind==='area'?'skyshot':sk.kind==='target'?'shoot':'focus';
  if(fam==='cleric')return sk.kind==='target'?'slash':'pray';
  if(fam==='arcanist')return sk.kind==='area'?'skycall':sk.kind==='target'?'bolt':'nova';
  if(sk.kind==='ground')return 'plant';
  return sk.kind==='target'?'slash':sk.kind==='area'?'slam':'focus';}
// the colour of the accents: the skill's own, else its element, else the job's cast colour
function actCol(id,cls){const sk=SKILLS[id]||{};return sk.col||(typeof castElCol==='function'&&castElCol(id))||(typeof castCol==='function'?castCol(cls):'#fff0b0');}
function actMake(id,cls){const m=actMotionOf(id,cls),M=ACT_M[m],o={id,m,t0:now,dur:M.dur,lock:M.lock,col:actCol(id,cls),seed:Math.random()*6};if(M.bow){o.bowT=now;o.bowDur=M.bow;}return o;}
function actPhase(p){const a=p&&p.act;if(!a||!ACT_M[a.m]||p.sitting||p._rider||p.riding||p.dead)return -1;const k=(now-a.t0)/a.dur;return k>=0&&k<1?k:-1;}
function actHold(){return !!(P&&P.act&&now<P.act.t0+P.act.lock&&!P.dead);}
function actPose(p){const k=actPhase(p);if(k<0)return null;const M=ACT_M[p.act.m],o=actKeys(k,M.keys);
  if(M.turns&&k>=M.spinA&&k<=M.spinB)o.sx=Math.cos(ACT_SEG(k,M.spinA,M.spinB)*Math.PI*2*M.turns);
  if(M.shiver&&k>M.hit&&k<.86)o.push+=Math.sin(now*70)*1.1;
  return o;}

/* ---- starting it: your own skills ---- */
if(typeof castNow==='function'){const _cnA=castNow;castNow=function(id){const r=_cnA.apply(this,arguments);
  try{if(P&&!P.dead&&SKILLS[id]&&!P.riding&&!P._rider){const t=P.target&&!P.target.dead?P.target:null;if(t&&Math.abs(t.x-P.x)>4)P.face=t.x<P.x?-1:1;
    P.act=actMake(id,P.cls);P._rel=null;P.moving=false;const M=ACT_M[P.act.m];if(M.bow){P.bowT=now;P.bowDur=M.bow;}}}catch(e){}
  return r;};}
/* other heroes' skills (sharefx.js) */
if(typeof scShow==='function'){const _ssA=scShow;scShow=function(o,e,sk){try{if(o&&e&&SKILLS[e.k]){o.act=actMake(e.k,o.cls);const m=Number.isInteger(e.m)&&e.m>=0&&typeof mobs!=='undefined'?mobs[e.m]:null;
    const ox=o.rx!==undefined?o.rx:o.x;if(m&&Math.abs(m.x-ox)>4){o.face=m.x<ox?-1:1;o.atkFace=o.face;o.atkFaceT=now;}}}catch(err){}return _ssA.apply(this,arguments);};}

/* ---- the body: the attack-pose machinery (render.js) plays the motion ---- */
{const _spA=swingPhase;swingPhase=function(p){const k=actPhase(p);return k>=0?k:_spA.apply(this,arguments);};}
if(typeof hitPose==='function'){const _hpA=hitPose;hitPose=function(p,phase,w){const o=actPose(p);if(!o)return _hpA.apply(this,arguments);
  // the weapon follows its hand: render.js holds it at (11 - lift*15 + reach, -3 - lift*9) from the body's base
  const lift=(-3-o.hy)/9;return {push:o.push,lean:o.lean,hop:o.hop,sx:o.sx,ang:o.ang,lift,reach:o.hx-11+lift*15,ghost:typeof hitIsMaster==='function'&&hitIsMaster(p.cls)&&Math.abs(o.push)>6};};}
function actSmear(p){const a=p&&p.act;return !a||actPhase(p)<0||!!ACT_M[a.m].smear;}
// both hands go where the motion puts them (a bow shot keeps the bow's own hands)
let ACT_DRAW=null;
{const _dpbA=drawPlayerBody;drawPlayerBody=function(p){const o=actPose(p);if(!o)return _dpbA.apply(this,arguments);
  const prev=ACT_DRAW;ACT_DRAW=o;try{return _dpbA.apply(this,arguments);}finally{ACT_DRAW=prev;}};}
{const _dhA=drawHuman;drawHuman=function(x,y,body,hair,face,walk,opt){const o=ACT_DRAW;
  if(!o||!opt||opt.hands||opt.sit||opt.ride)return _dhA.apply(this,arguments);ACT_DRAW=null;
  try{return _dhA.call(this,x,y,body,hair,face,0,{...opt,cast:false,rel:0,hands:[[o.hx,o.hy],[o.ox,o.oy]]});}finally{ACT_DRAW=o;}};}

/* ---- the accents, in the skill's colour ---- */
function actRGBA(c,a){let h=String(c||'#ffffff').replace('#','');if(h.length===3)h=h.split('').map(s=>s+s).join('');const n=parseInt(h.slice(0,6),16);
  return Number.isFinite(n)?`rgba(${n>>16&255},${n>>8&255},${n&255},${Math.max(0,Math.min(1,a)).toFixed(3)})`:`rgba(255,255,255,${a})`;}
function actWhere(p,o){const f=p.face<0?-1:1,by=p.y-9-o.hop;return {f,hx:p.x+f*(o.push+o.hx),hy:by+o.hy,ox:p.x+f*(o.push+o.ox),oy:by+o.oy,
  tx:p.x+f*(o.push+o.hx)+f*Math.sin(o.ang)*22,ty:by+o.hy-Math.cos(o.ang)*22,bx:p.x+f*o.push,by};}
function actGround(p){const k=actPhase(p);if(k<0)return;const a=p.act,M=ACT_M[a.m],c=a.col,x=p.x,y=p.y,f=p.face<0?-1:1,h=M.hit,e=k>=h?(k-h)/(1-h):0;
  ctx.save();ctx.lineCap='round';
  if(a.m==='slam'&&k>=h){ // cracks across the ground and a ring of dust
    const cx=x+f*28,al=1-e;ctx.strokeStyle=`rgba(40,26,16,${.7*al})`;ctx.lineWidth=2;ctx.beginPath();
    for(let i=0;i<7;i++){const an=a.seed+i*.9,L=(18+((i*37)%17))*(.6+.4*Math.min(1,e*4));let px=cx,py=y+2;ctx.moveTo(px,py);
      for(let s=1;s<=3;s++){px=cx+Math.cos(an+s*.25*(i%2?1:-1))*L*s/3;py=y+2+Math.sin(an)*L*s/3*.45;ctx.lineTo(px,py);}}ctx.stroke();
    ctx.strokeStyle=actRGBA(c,.75*al);ctx.lineWidth=3*al+1;ctx.beginPath();ctx.ellipse(cx,y+2,10+e*44,4+e*16,0,0,7);ctx.stroke();
    for(let i=0;i<8;i++){const an=i/8*Math.PI*2+a.seed,d=8+e*34;ctx.fillStyle=`rgba(170,140,100,${.5*al})`;ctx.beginPath();ctx.arc(cx+Math.cos(an)*d,y+Math.sin(an)*d*.4-e*10,3+e*4,0,7);ctx.fill();}}
  else if(a.m==='skycall'||a.m==='plant'||a.m==='focus'){ // a turning circle of runes on the ground
    const g=a.m==='plant'?Math.min(1,k/.34):Math.min(1,k/.3),out=k>.86?1-(k-.86)/.14:1,cx=a.m==='plant'?x+f*18:x,R=a.m==='focus'?17:a.m==='plant'?16:24;
    ctx.globalAlpha=.85*g*out;ctx.strokeStyle=c;ctx.lineWidth=1.6;ctx.shadowColor=c;ctx.shadowBlur=8;
    ctx.beginPath();ctx.ellipse(cx,y+1,R*g,R*g*.42,0,0,7);ctx.stroke();ctx.beginPath();ctx.ellipse(cx,y+1,R*g*.68,R*g*.29,0,0,7);ctx.stroke();
    ctx.beginPath();for(let i=0;i<6;i++){const an=now*1.6*(a.m==='focus'?-1:1)+i*Math.PI/3,px=cx+Math.cos(an)*R*g,py=y+1+Math.sin(an)*R*g*.42,qx=cx+Math.cos(an+2.1)*R*g,qy=y+1+Math.sin(an+2.1)*R*g*.42;ctx.moveTo(px,py);ctx.lineTo(qx,qy);}ctx.stroke();}
  else if((a.m==='leap'||a.m==='charge'||a.m==='vanish')&&k<.4){const al=1-k/.4;for(let i=0;i<4;i++){ctx.fillStyle=`rgba(170,150,120,${.45*al})`;ctx.beginPath();ctx.arc(x-f*(6+i*6+k*20),y-k*8-i,3+k*10,0,7);ctx.fill();}}
  else if(a.m==='leap'&&k>=h){const al=1-e;ctx.strokeStyle=`rgba(170,150,120,${.6*al})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+1,8+e*26,3+e*9,0,0,7);ctx.stroke();}
  else if(a.m==='nova'&&k>=h){const al=1-e;ctx.strokeStyle=actRGBA(c,.8*al);ctx.lineWidth=3*al+1;ctx.beginPath();ctx.ellipse(x,y,12+e*52,5+e*20,0,0,7);ctx.stroke();}
  ctx.restore();}
function actFront(p){const k=actPhase(p);if(k<0)return;const a=p.act,M=ACT_M[a.m],o=actPose(p);if(!o)return;const c=a.c=a.col,W=actWhere(p,o),f=W.f,h=M.hit,e=k>=h?(k-h)/(1-h):0,x=p.x,y=p.y;
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  if(M.shake&&p===P&&k>=h&&!a.shook){a.shook=1;if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+M.shake);}
  switch(a.m){
  case 'slash':case 'cleave':case 'coin':{ // a crescent of the skill's colour through the cut
    if(k>=h-.08&&k<h+.36){const al=1-ACT_SEG(k,h,h+.36),R=a.m==='cleave'?40:33,cx=W.bx+f*6,cy=W.by-10;
      ctx.save();ctx.translate(cx,cy);ctx.scale(f,1);ctx.shadowColor=c;ctx.shadowBlur=12;
      ctx.fillStyle=actRGBA(c,.55*al);ctx.beginPath();ctx.arc(0,0,R,-1.9,.95);ctx.arc(3,-2,R*.72,.95,-1.9,true);ctx.closePath();ctx.fill();
      ctx.fillStyle=`rgba(255,255,255,${.8*al})`;ctx.beginPath();ctx.arc(0,0,R+1,-.6,.95);ctx.arc(1,-1,R*.88,.95,-.6,true);ctx.closePath();ctx.fill();
      ctx.restore();}
    if(k>=h&&k<h+.25){const al=1-ACT_SEG(k,h,h+.25),sx=x+f*(o.push+26),sy=y-10;ctx.strokeStyle=`rgba(255,255,255,${al})`;ctx.lineWidth=2;ctx.beginPath();
      for(let i=0;i<6;i++){const an=a.seed+i*1.05,r0=3,r1=8+e*16;ctx.moveTo(sx+Math.cos(an)*r0,sy+Math.sin(an)*r0);ctx.lineTo(sx+Math.cos(an)*r1,sy+Math.sin(an)*r1);}ctx.stroke();}
    if(a.m==='coin'){ // the coin flicked up and caught spinning, then a burst of gold on the blow
      if(k>.12&&k<h){const t=ACT_SEG(k,.12,h),cx=W.ox+f*2,cy=W.oy-6-Math.sin(t*Math.PI)*24,s=Math.abs(Math.cos(now*28));
        ctx.fillStyle='#ffd34a';ctx.strokeStyle='#8a5a10';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(cx,cy,3.6*s+.6,3.6,0,0,7);ctx.fill();ctx.stroke();}
      if(k>=h&&k<h+.4){const t=ACT_SEG(k,h,h+.4);for(let i=0;i<8;i++){const an=-Math.PI/2+(i-3.5)*.35,d=6+t*30;ctx.globalAlpha=1-t;ctx.fillStyle=i%2?'#ffe27a':'#f0b030';
        ctx.beginPath();ctx.ellipse(x+f*(o.push+24)+Math.cos(an)*d*f,y-10+Math.sin(an)*d+t*t*30,2.6,2.6*Math.abs(Math.cos(now*20+i)),0,0,7);ctx.fill();}ctx.globalAlpha=1;}}
    break;}
  case 'thrust':case 'bash':case 'charge':{ // speed lines behind, a straight streak and an impact star in front
    if(k>.2&&k<h+.2){const al=k<h?ACT_SEG(k,.2,h):1-ACT_SEG(k,h,h+.2);ctx.strokeStyle=`rgba(255,255,255,${.6*al})`;ctx.lineWidth=1.4;ctx.beginPath();
      for(let i=0;i<5;i++){const ly=y-30+i*7+((i*13)%5),lx=x+f*(o.push-14-((i*7)%9));ctx.moveTo(lx,ly);ctx.lineTo(lx-f*(14+i%3*5),ly);}ctx.stroke();}
    if(k>=h&&k<h+.3){const al=1-ACT_SEG(k,h,h+.3),sx=a.m==='thrust'?W.tx+f*4:x+f*(o.push+18),sy=a.m==='thrust'?W.ty:y-16;
      if(a.m==='thrust'){ctx.strokeStyle=actRGBA(c,.9*al);ctx.lineWidth=3*al+1;ctx.shadowColor=c;ctx.shadowBlur=10;ctx.beginPath();ctx.moveTo(sx-f*26,sy);ctx.lineTo(sx+f*14*(1+e),sy);ctx.stroke();}
      ctx.fillStyle=actRGBA(c,.85*al);ctx.beginPath();const n=8,R=7+e*12;for(let i=0;i<n*2;i++){const an=i*Math.PI/n+a.seed,r=i%2?R*.4:R;ctx.lineTo(sx+Math.cos(an)*r,sy+Math.sin(an)*r);}ctx.closePath();ctx.fill();
      ctx.fillStyle=`rgba(255,255,255,${al})`;ctx.beginPath();ctx.arc(sx,sy,2.5+2*al,0,7);ctx.fill();}
    break;}
  case 'combo':{ // a slash mark at each blow
    for(const [t0,dir] of [[.26,1],[.4,0],[.56,-1],[.72,1]]){if(k<t0||k>t0+.22)continue;const al=1-ACT_SEG(k,t0,t0+.22),sx=x+f*(o.push+22),sy=y-18+(dir*4);
      ctx.strokeStyle=actRGBA(c,.9*al);ctx.lineWidth=3;ctx.shadowColor=c;ctx.shadowBlur=8;ctx.beginPath();
      if(dir===0){ctx.arc(sx,sy,4+ACT_SEG(k,t0,t0+.22)*9,0,7);}else{ctx.moveTo(sx-f*9,sy-9*dir);ctx.lineTo(sx+f*9,sy+9*dir);}ctx.stroke();ctx.shadowBlur=0;
      ctx.strokeStyle=`rgba(255,255,255,${al})`;ctx.lineWidth=1.2;ctx.stroke();}
    break;}
  case 'spin':{ // a ring of wind round the body, its bright edge chasing the blade
    if(k>=.12&&k<.92){const al=k<.2?ACT_SEG(k,.12,.2):k>.8?1-ACT_SEG(k,.8,.92):1,spin=ACT_SEG(k,M.spinA,M.spinB)*Math.PI*2*M.turns,cy=y-14;
      ctx.strokeStyle=actRGBA(c,.35*al);ctx.lineWidth=7;ctx.beginPath();ctx.ellipse(x,cy,30,11,0,0,7);ctx.stroke();
      ctx.strokeStyle=`rgba(255,255,255,${.85*al})`;ctx.lineWidth=2.4;ctx.shadowColor=c;ctx.shadowBlur=10;ctx.beginPath();ctx.ellipse(x,cy,30,11,0,spin*f-1.4,spin*f);ctx.stroke();
      ctx.shadowBlur=0;for(let i=0;i<5;i++){const an=spin*f-i*.5;ctx.fillStyle=actRGBA(c,.7*al*(1-i/5));ctx.beginPath();ctx.arc(x+Math.cos(an)*30,cy+Math.sin(an)*11,2.4-i*.3,0,7);ctx.fill();}}
    break;}
  case 'slam':{ // the weapon glows on the way up; a flash and flying stones on the crash
    if(k>.2&&k<h){ctx.globalAlpha=ACT_SEG(k,.2,h)*.8;const g=ctx.createRadialGradient(W.tx,W.ty,0,W.tx,W.ty,12);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.4,c);g.addColorStop(1,actRGBA(c,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(W.tx,W.ty,12,0,7);ctx.fill();ctx.globalAlpha=1;}
    if(k>=h&&k<h+.3){const t=ACT_SEG(k,h,h+.3);for(let i=0;i<7;i++){const an=-Math.PI*(.15+.7*i/6),d=8+t*30;ctx.fillStyle=`rgba(120,96,70,${1-t})`;ctx.beginPath();ctx.arc(x+f*(o.push+22)+Math.cos(an)*d,y+Math.sin(an)*d*1.2+t*t*24,2.2,0,7);ctx.fill();}
      ctx.fillStyle=`rgba(255,250,230,${.8*(1-t)})`;ctx.beginPath();ctx.ellipse(x+f*(o.push+22),y-2,8+t*16,4+t*6,0,0,7);ctx.fill();}
    break;}
  case 'bolt':{ // a sigil at the staff tip, a flash as it goes
    const tx=W.tx,ty=W.ty,g0=Math.min(1,k/.24);
    if(k<h+.15){ctx.globalAlpha=g0*(k<h?1:1-ACT_SEG(k,h,h+.15));ctx.strokeStyle=c;ctx.lineWidth=1.4;ctx.shadowColor=c;ctx.shadowBlur=8;ctx.beginPath();ctx.arc(tx,ty,5+k*8,0,7);ctx.stroke();
      ctx.beginPath();for(let i=0;i<3;i++){const an=now*6+i*2.094;ctx.moveTo(tx+Math.cos(an)*(5+k*8),ty+Math.sin(an)*(5+k*8));ctx.lineTo(tx+Math.cos(an+2.094)*(5+k*8),ty+Math.sin(an+2.094)*(5+k*8));}ctx.stroke();ctx.globalAlpha=1;}
    if(k>=h&&k<h+.3){const t=ACT_SEG(k,h,h+.3);const g=ctx.createRadialGradient(tx,ty,0,tx,ty,16);g.addColorStop(0,`rgba(255,255,255,${1-t})`);g.addColorStop(.4,actRGBA(c,.8*(1-t)));g.addColorStop(1,actRGBA(c,0));
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(tx,ty,16,0,7);ctx.fill();ctx.strokeStyle=actRGBA(c,.9*(1-t));ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(tx+f*6*t,ty,3+t*5,8+t*12,0,0,7);ctx.stroke();}
    break;}
  case 'skycall':{ // a beam from the staff to the sky, stars falling back into it
    if(k>.3){const al=(k<h?ACT_SEG(k,.3,h):1)*(k>.86?1-ACT_SEG(k,.86,1):1),tx=W.tx,ty=W.ty;const g=ctx.createLinearGradient(0,ty-160,0,ty);g.addColorStop(0,actRGBA(c,0));g.addColorStop(1,actRGBA(c,.7*al));
      ctx.fillStyle=g;ctx.fillRect(tx-3-2*al,ty-160,6+4*al,160);ctx.fillStyle=`rgba(255,255,255,${.85*al})`;ctx.fillRect(tx-1,ty-150,2,150);
      for(let i=0;i<5;i++){const t=(now*1.5+i/5)%1;ctx.fillStyle=i%2?'#ffffff':c;ctx.globalAlpha=al*(1-t);ctx.beginPath();ctx.arc(tx+Math.sin(i*2.3+now*3)*8,ty-150+t*140,1.6,0,7);ctx.fill();}ctx.globalAlpha=1;}
    break;}
  case 'nova':{ // light gathered between the crossed arms, then thrown out in rays
    if(k<h){const g0=ACT_SEG(k,.1,h);ctx.globalAlpha=g0;const cx=W.bx+f*3,cy=W.by-9,g=ctx.createRadialGradient(cx,cy,0,cx,cy,6+g0*8);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.5,c);g.addColorStop(1,actRGBA(c,0));
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,6+g0*8,0,7);ctx.fill();ctx.globalAlpha=1;}
    else if(e<.8){const al=1-e/.8;ctx.strokeStyle=actRGBA(c,.9*al);ctx.lineWidth=2;ctx.shadowColor=c;ctx.shadowBlur=8;ctx.beginPath();
      for(let i=0;i<12;i++){const an=i/12*Math.PI*2+a.seed,r0=10+e*30,r1=r0+10+e*14;ctx.moveTo(x+Math.cos(an)*r0,y-16+Math.sin(an)*r0*.7);ctx.lineTo(x+Math.cos(an)*r1,y-16+Math.sin(an)*r1*.7);}ctx.stroke();}
    break;}
  case 'pray':{ // a halo grows over the head, light pours down, motes rise round the body
    const g0=ACT_SEG(k,.2,.55),out=k>.86?1-ACT_SEG(k,.86,1):1,al=g0*out,hy=W.by-34+Math.sin(now*3);
    const cg=ctx.createLinearGradient(0,y-140,0,y);cg.addColorStop(0,actRGBA(c,0));cg.addColorStop(1,actRGBA(c,.1*al));ctx.fillStyle=cg;ctx.beginPath();ctx.moveTo(x-9,y-140);ctx.lineTo(x+9,y-140);ctx.lineTo(x+20,y);ctx.lineTo(x-20,y);ctx.closePath();ctx.fill();
    ctx.globalAlpha=al;ctx.strokeStyle='#fff3c0';ctx.lineWidth=2.2;ctx.shadowColor=c;ctx.shadowBlur=12;ctx.beginPath();ctx.ellipse(x,hy,7+g0*4,2.6,0,0,7);ctx.stroke();ctx.shadowBlur=0;
    for(let i=0;i<7;i++){const t=(now*.9+i/7)%1,mx=x+Math.sin(i*1.9+t*4)*15;ctx.globalAlpha=al*(1-t);ctx.fillStyle=i%2?'#fff6cf':c;ctx.beginPath();ctx.arc(mx,y-2-t*52,1.5,0,7);ctx.fill();
      if(i%3===0){ctx.fillRect(mx-.4,y-2-t*52-3,.8,6);ctx.fillRect(mx-3,y-2-t*52-.4,6,.8);}}
    ctx.globalAlpha=1;const g=ctx.createRadialGradient((W.hx+W.ox)/2,(W.hy+W.oy)/2,0,(W.hx+W.ox)/2,(W.hy+W.oy)/2,10);g.addColorStop(0,`rgba(255,252,230,${.9*al})`);g.addColorStop(1,'rgba(255,240,180,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc((W.hx+W.ox)/2,(W.hy+W.oy)/2,10,0,7);ctx.fill();
    break;}
  case 'roar':{ // rings rolling out from the mouth, strokes of force, a red-hot glow round the body
    if(k>=h-.05){for(let i=0;i<3;i++){const t=ACT_SEG(k,h+i*.1,h+i*.1+.4);if(t<=0||t>=1)continue;ctx.strokeStyle=actRGBA(c,.85*(1-t));ctx.lineWidth=2.4*(1-t)+.6;ctx.beginPath();ctx.ellipse(x+f*4,W.by-22,8+t*30,6+t*22,0,0,7);ctx.stroke();}
      const al=k<.86?1:1-ACT_SEG(k,.86,1);ctx.strokeStyle=`rgba(255,255,255,${.7*al})`;ctx.lineWidth=1.6;ctx.beginPath();
      for(let i=0;i<8;i++){const an=-Math.PI/2+(i-3.5)*.42,r0=20+Math.sin(now*30+i)*2,r1=r0+7;ctx.moveTo(x+Math.cos(an)*r0,W.by-18+Math.sin(an)*r0);ctx.lineTo(x+Math.cos(an)*r1,W.by-18+Math.sin(an)*r1);}ctx.stroke();
      ctx.globalAlpha=.25*al;const g=ctx.createRadialGradient(x,y-18,4,x,y-18,30);g.addColorStop(0,c);g.addColorStop(1,actRGBA(c,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y-18,30,0,7);ctx.fill();ctx.globalAlpha=1;}
    break;}
  case 'focus':{ // a glint runs up the weapon, a flicker of aura
    const t=ACT_SEG(k,.3,.75),al=k>.86?1-ACT_SEG(k,.86,1):Math.min(1,k/.3);
    ctx.globalAlpha=.35*al;const g=ctx.createRadialGradient(x,y-18,4,x,y-18,26);g.addColorStop(0,c);g.addColorStop(1,actRGBA(c,0));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y-18,22,30,0,0,7);ctx.fill();ctx.globalAlpha=1;
    if(t>0&&t<1){const gx=W.hx+(W.tx-W.hx)*t,gy=W.hy+(W.ty-W.hy)*t;ctx.fillStyle=`rgba(255,255,255,${al})`;ctx.shadowColor=c;ctx.shadowBlur=10;ctx.beginPath();
      for(let i=0;i<8;i++){const an=i*Math.PI/4,r=i%2?1.4:6;ctx.lineTo(gx+Math.cos(an)*r,gy+Math.sin(an)*r);}ctx.closePath();ctx.fill();}
    for(let i=0;i<4;i++){const tt=(now*1.2+i/4)%1;ctx.globalAlpha=al*(1-tt)*.8;ctx.fillStyle=c;ctx.beginPath();ctx.arc(x+Math.sin(i*2.6+now*2)*13,y-4-tt*40,1.3,0,7);ctx.fill();}ctx.globalAlpha=1;
    break;}
  case 'shoot':case 'kneel':case 'skyshot':{ // a glint on the arrow while it is drawn, a ring as it is loosed
    const up=a.m==='skyshot',rx=x+f*(up?14:20),ry=y-(up?34:22)+(a.m==='kneel'?6:0);
    if(k<h){const t=ACT_SEG(k,.05,h);ctx.globalAlpha=t;ctx.fillStyle='#ffffff';ctx.shadowColor=c;ctx.shadowBlur=10;ctx.beginPath();ctx.arc(rx,ry,1.5+t*2.5,0,7);ctx.fill();ctx.globalAlpha=1;}
    else if(e<.6){const t=e/.6;ctx.strokeStyle=actRGBA(c,.9*(1-t));ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(rx+f*t*8,ry-(up?t*10:0),3+t*4,7+t*9,up?-f*.9:0,0,7);ctx.stroke();
      if(up){ctx.strokeStyle=`rgba(255,255,255,${.8*(1-t)})`;ctx.lineWidth=1.4;ctx.beginPath();for(let i=0;i<3;i++){const sx=rx+f*(i*6+t*20),sy=ry-20-t*60-i*8;ctx.moveTo(sx,sy);ctx.lineTo(sx-f*4,sy+12);}ctx.stroke();}}
    break;}
  case 'falcon':{ // feathers off the glove and a sweep of wings
    if(k>.3){const t=ACT_SEG(k,.3,1);for(let i=0;i<5;i++){const fx0=W.ox+f*(4+i*5+t*20),fy0=W.oy-4+t*(8+i*6)+Math.sin(now*6+i)*3;ctx.save();ctx.translate(fx0,fy0);ctx.rotate(Math.sin(now*5+i)*.8);ctx.globalAlpha=1-t;
      ctx.fillStyle=i%2?'#e9dcc4':'#8a6a4a';ctx.beginPath();ctx.ellipse(0,0,1.4,4.2,0,0,7);ctx.fill();ctx.restore();}
      if(k>=h&&k<h+.3){const s=ACT_SEG(k,h,h+.3);ctx.strokeStyle=`rgba(255,255,255,${.8*(1-s)})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(W.ox+f*10,W.oy-6,10+s*16,f>0?-2.4:-.7,f>0?-.6:-2.4+1.7);ctx.stroke();}}
    break;}
  case 'curse':{ // a turning sigil on the clawed hand, wisps drifting to it
    const g0=ACT_SEG(k,.15,h),al=g0*(k>.86?1-ACT_SEG(k,.86,1):1),cx=W.ox+f*7,cy=W.oy-2,R=5+g0*6;
    ctx.globalAlpha=al;ctx.strokeStyle=c;ctx.lineWidth=1.3;ctx.shadowColor=c;ctx.shadowBlur=10;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();ctx.beginPath();
    for(let i=0;i<=5;i++){const an=now*-3+i*Math.PI*.8;ctx[i?'lineTo':'moveTo'](cx+Math.cos(an)*R,cy+Math.sin(an)*R);}ctx.stroke();ctx.shadowBlur=0;
    for(let i=0;i<5;i++){const t=(now*1.3+i/5)%1,an=i*1.3+a.seed;ctx.globalAlpha=al*t;ctx.fillStyle=c;ctx.beginPath();ctx.arc(cx+Math.cos(an)*(1-t)*24,cy+Math.sin(an)*(1-t)*18,1.4,0,7);ctx.fill();}ctx.globalAlpha=1;
    break;}
  case 'vanish':{ // a burst of smoke the hero drops into
    if(k>.15){const t=ACT_SEG(k,.15,1);for(let i=0;i<9;i++){const an=i/9*Math.PI*2+a.seed,d=6+t*22;ctx.fillStyle=`rgba(70,64,84,${.55*(1-t)})`;ctx.beginPath();ctx.arc(x+Math.cos(an)*d,y-10+Math.sin(an)*d*.6-t*8,5+t*7,0,7);ctx.fill();}
      ctx.strokeStyle=actRGBA(c,.7*(1-t));ctx.lineWidth=1.5;ctx.beginPath();for(let i=0;i<4;i++){const sx=x+(i-1.5)*8,sy=y-6-t*30-i*3;ctx.moveTo(sx,sy);ctx.quadraticCurveTo(sx+4,sy-6,sx,sy-12);}ctx.stroke();}
    break;}
  case 'leap':{ if(k>.2&&k<h){ctx.strokeStyle=`rgba(255,255,255,${.5*(1-ACT_SEG(k,.2,h))})`;ctx.lineWidth=1.2;ctx.beginPath();for(let i=-1;i<=1;i++){ctx.moveTo(x+i*6,y-4-o.hop);ctx.lineTo(x+i*6,y+8-o.hop);}ctx.stroke();} break;}
  case 'plant':{ // light running from the hand into the ground
    if(k>.3){const al=(k>.86?1-ACT_SEG(k,.86,1):1)*ACT_SEG(k,.3,.45);ctx.strokeStyle=actRGBA(c,.9*al);ctx.lineWidth=1.6;ctx.shadowColor=c;ctx.shadowBlur=8;ctx.beginPath();
      for(let i=0;i<5;i++){const an=Math.PI*(.1+.8*i/4),r=6+((now*20+i*5)%14);ctx.moveTo(x+f*18,y+1);ctx.lineTo(x+f*18+Math.cos(an)*r*1.6,y+1+Math.sin(an)*r*.4-1);}ctx.stroke();}
    break;}
  case 'bandage':{ // the white wrap goes round, a green cross floats up when it is done
    if(k<.8){ctx.strokeStyle='rgba(250,250,245,.95)';ctx.lineWidth=2.2;ctx.beginPath();ctx.arc((W.hx+W.ox)/2,(W.hy+W.oy)/2,4,now*10,now*10+3.6);ctx.stroke();}
    if(k>=h){const t=ACT_SEG(k,h,1);ctx.globalAlpha=1-t;ctx.fillStyle='#5fd06a';ctx.fillRect(x-2,W.by-34-t*14,4,11);ctx.fillRect(x-5.5,W.by-30.5-t*14,11,4);ctx.globalAlpha=1;}
    break;}}
  ctx.restore();}
{const _dpA=drawPlayer;drawPlayer=function(p){let k=-1;try{k=actPhase(p);if(k>=0)actGround(p);}catch(e){}
  const r=_dpA.apply(this,arguments);try{if(k>=0)actFront(p);}catch(e){}return r;};}
