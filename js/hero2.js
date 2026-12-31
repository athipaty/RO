"use strict";
/* ================= hero art v2 (the default since v1.15.0; ?hero2=0 brings back the classic art on this device, ?hero2=1 the new) =================
   Same drawing contract as drawHuman (render.js): (x, y ground, body colour, hair, facing, walk phase, opt) and it
   returns `by`, the belt line that armour, mantles and weapons are placed from. The head keeps the old size and
   place (hy = by-20, radius 12.5) so hats, face and mouth gear and job looks still fit.
   New: a torso with shoulders, sleeved arms that swing when walking, longer legs with trousers and boots, a real
   outfit for every first job (and townsfolk), a breathing bob when standing, hair and capes that sway, and two new
   hairstyles (6 Braid, 7 Short). */
/* HERO2_HI: set while a big portrait is drawn (portrait.js): extra detail that only shows at large size */
let HERO2_HI=false;
let HERO_DOWN=false; // (v2.3.702, js/herofall.js) a fallen hero: eyes shut, no smile
const HERO2_STYLE_NAMES=['Spiky','Long','Ponytail','Twin tails','Bob','Curly','Braid','Short','Top bun','Mohawk','Side sweep','Wavy'];
const HERO2_DRESS={
  npc:{pant:'#4a3a2e',boot:'#3a2a20',trim:'#e8d8b0',belt:'#6b4423'},
  novice:{pant:'#5a4632',boot:'#4a3020',trim:'#efe2c0',belt:'#6b4423'},
  warden:{pant:'#474d58',boot:'#6a707c',trim:'#c9d0da',belt:'#5a3a22'},
  arcanist:{pant:'#3a2a48',boot:'#3a2a40',trim:'#e8c25a',belt:'#e8c25a'},
  ranger:{pant:'#5a4a30',boot:'#5a3a22',trim:'#8a5a2b',belt:'#6b4423'},
  cleric:{pant:'#7a6a50',boot:'#7a6a50',trim:'#e8c25a',belt:'#c8a050'}};
/* (v2.3.314) how each job family's outfit moves while walking: sk the side-to-side sway of the hem, lag how far it trails the
   step (cloth follows the legs a beat late, heavy robes later), drag how much it streams back, tw a small twist of the
   body with each step, lift a slight bounce of the hem. Novice: a light tunic flip. Warden: stiff armour that only
   swings a little and turns with the heavy stomp. Arcanist: long robes that swish wide and late. Ranger: a quick coat
   flick. Cleric: a heavy vestment that sways slowly and late. */
const HERO2_CLOTH={
  npc:{sk:.04,lag:.6,drag:.01,tw:.012,lift:0},
  novice:{sk:.075,lag:.6,drag:.015,tw:.016,lift:.012},
  warden:{sk:.03,lag:.35,drag:.008,tw:.026,lift:0},
  arcanist:{sk:.1,lag:1.1,drag:.03,tw:.01,lift:.018},
  ranger:{sk:.08,lag:.7,drag:.025,tw:.022,lift:.01},
  cleric:{sk:.085,lag:1.3,drag:.02,tw:.008,lift:.012},
  shade:{sk:.07,lag:.8,drag:.03,tw:.02,lift:.01}};
const HERO2_SCARF={novice:'#c8402a',cleric:'#e8c25a',shade:'#8a1a2a'};
// (v2.3.716) the look worn: with window.FIT3_OFF the one before js/coolfit1.js, for comparing
function fitLook(K){return K&&K.fam==='fit3'&&window.FIT3_OFF?K.old||null:K;}
function hero2Shade(hex,a){if(typeof mlShade==='function')return mlShade(hex,a);return hex;}
// the Warden's full outfit (v1.22 preview): big shoulder guards, a crest, a long tabard, gauntlets and greaves
var WARDEN_V2=true;
// the Warden family's outfits: the advanced callings grow out of the Warden's (pz: shoulder-guard size)
const WARDEN_LOOKS={
  /* (v2.0.3, the user's design) the first-job Warden: a travelling swordsman in brown leather, a white shoulder capelet and short
     cape, gloves and bracers, a belt with hanging leather flaps, shorts (a dress with a chest guard on Slender and Lithe builds)
     and tall armoured boots. The old silver-plate look stays below as warden_plate. */
  warden:{kit:'sword',shirt:'#7a5232',sleeve:'#6a4428',pant:'#6a4428',boot:'#5a3a22',glove:'#5a3a22',leather:'#8a5a32',belt:'#4a2e1a',metal:'#b8bec8',cape:'#ece6d6',trim:'#8a5a32',steel:'#b8bec8',steel2:'#8e96a3'},
  warden_plate:{kit:'knight',steel:'#c3cad4',steel2:'#8e96a3',cloth:'#a8281e',trim:'#e8b84a',crest:'#e8b84a',pz:.7,thin:1,boot:'#8e96a3',sleeve:'#8e96a3'},
  /* (v2.0.8, user request) the Aegis Lord grows out of the Bulwark: the same crusader plate, thicker (thick: plates
     scaled up, a fourth shoulder plate), a gold cross, gold edges that glow, the white holy cape */
  aegislord:{kit:'fort',thick:1.25,steel:'#f2cf6a',steel2:'#c8962e',cloth:'#22408a',trim:'#fff2b0',boot:'#c8962e',sleeve:'#22408a',pant:'#2a3a6a',cape:true,capeStyle:'holy',capeCol:'#ffffff',cross:'#22408a',glow:1}, /* (v2.0.8) gold plate and royal blue, so it reads apart from the Bulwark's white-silver and red at a glance */
  /* (v2.0.6, user request) Bulwark = the holy defender: white-silver plate, a red cross on the breastplate, a long red cape */
  bulwark:{kit:'fort',steel:'#eef1f6',steel2:'#b4bcc8',cloth:'#a3242a',trim:'#e8c25a',boot:'#b4bcc8',sleeve:'#dfe4ec',pant:'#6a7280',cape:true,capeStyle:'holy',capeCol:'#f2efe6',cross:'#c8202a'},
  /* (v2.0.6, user request) Warbringer = the knight: steel plate, a crimson tabard and crest, a long cape; the barbarian look
     it wore since v1.68.0 is kept as warbringer_bers */
  /* (v2.0.8, user request) the Ranger family, the same way: the Ranger is a classic archer (the Warden's adventurer cut in
     green, with a quiver), the Falconer a hunter (leather vest, feathered capelet, a perch pad for the falcon), the
     Sharpshooter a leather-armoured marksman (the knight's shape in leather, a green split cape) and the Deadeye its
     black-and-gold master. The Skywarden keeps its own look. */
  /* (v2.0.9, the user's description) the Ranger is the archer: a green feathered hat, a fitted green tunic with leather
     details, short pants, leather gloves, brown boots and a quiver of arrows on the back (no capelet or cape) */
  ranger:{kit:'sword',archer:1,shirt:'#4a7a3a',sleeve:'#4a7a3a',pant:'#6a5236',boot:'#7a4e2a',glove:'#7a5432',leather:'#7a5432',belt:'#4a2e1a',metal:'#c8a868',cape:'#3f7a46',trim:'#c8a868'}, /* (v2.0.13, user request) no hat */
  /* (v2.0.10, the user's description) the Falconer is the hunter: a white cropped jacket with long, slightly flared
     sleeves over a brown crop top, long brown fingerless gloves, a brown miniskirt over shorts, brown socks, brown
     adventurer shoes and a quiver of arrows */
  /* (v2.0.13, user request) the Skywarden now grows out of the Falconer's hunter outfit: the same cropped jacket, gloves and
     skirt or shorts, in white with gold edges, gold bands on the gloves and a white feather cape tipped in sky blue.
     (v2.0.10 the green-capped look below in this comment was replaced.) The Skywarden, the hunter's master: a green pointed cap with a small feather, a
     fitted sleeveless green top with a high neck (bare shoulders), long brown arm guards to the elbows, a leather belt
     with pouches, a short layered green skirt, brown thigh-high stockings, brown boots and a quiver. Hair stays the
     player's own. */
  /* (v2.0.15, user request: not the knight's thick plate) the Skywarden is an upgraded Falconer: its cropped jacket and
     skirt or shorts in white and gold, a fitted leather chest piece with gold edges, small curved shoulder guards, a long white
     feather cape split at the back (sky-blue tips), leather thigh guards and tall boots with gold cuffs.
     (v2.0.14 had: fitted brown leather armour with gold decorations, a
     reinforced chest and elegant shoulder guards, a long white cape split at the back with a gold edge, a layered skirt with
     thigh guards and tall armoured boots; the quiver, the sky falcon and the aura stay */
  skywarden:{kit:'sword',hunter:1,master:1,shirt:'#5a3a22',sleeve:'#ffffff',pant:'#4a3020',boot:'#5a3a22',glove:'#4a3020',leather:'#7a5434',belt:'#3a2416',metal:'#e8c25a',jacket:'#ffffff',jtrim:'#e8c25a',cape:'#ffffff',featherTip:'#5aa8e0',trim:'#e8c25a'},
  falconer:{kit:'sword',hunter:1,shirt:'#6a4428',sleeve:'#f4f1ea',pant:'#6a4428',boot:'#5a3a22',glove:'#6a4428',leather:'#7a5432',belt:'#4a2e1a',metal:'#c8a868',jacket:'#f4f1ea',cape:'#8a6a44',trim:'#c8a868'},
  /* (v2.0.12) light archers now, not the knight's shape: the Sharpshooter a marksman in a teal cloak and a leather vest; the
     Deadeye its dark master, the hood up and a mask over the lower face */
  sharpshooter:{kit:'sword',marksman:1,shirt:'#3f6a3a',sleeve:'#3f6a3a',pant:'#4a3a28',boot:'#5a3a22',glove:'#5a3a22',leather:'#6a4428',belt:'#3a2416',metal:'#d8b060',cape:'#2f5a4a',trim:'#d8b060'},
  deadeye:{kit:'sword',marksman:1,hoodUp:1,mask:'#1c1e24',shirt:'#2a2e34',sleeve:'#2a2e34',pant:'#1e2026',boot:'#16181c',glove:'#16181c',leather:'#3a2a20',belt:'#16181c',metal:'#e8c25a',cape:'#1c1e24',trim:'#e8c25a'},
  /* (v2.0.16, the user's description, the male look on every build) the Arcanist is the classic mage: a brown capelet
     over a white cape, a simple brown shirt, a brown leather belt, red trousers and brown shoes */
  /* (v2.0.17, the user's descriptions, the male looks) Stormcaller = the wizard: a dark-blue robe with long sleeves and gold
     cuffs, a layered shoulder mantle with gold trim, a belt with a charm, a long flowing robe, dark boots (the pointed hat
     comes from js/joblooks.js); Tempest Sage = the high wizard: a purple robe with a dark-blue front panel, glowing gold trim */
  stormcaller:{kit:'wiz',robe:'#2a3a8a',sleeve:'#2a3a8a',capelet:'#22306e',under:'#3a4ab0',trim:'#e8d080',metal:'#e8d080',boot:'#1a1a2a',pant:'#1a1a2a',layered:1},
  tempestsage:{kit:'wiz',robe:'#5a2e8a',sleeve:'#5a2e8a',capelet:'#3e1e66',under:'#22306e',trim:'#f0c040',metal:'#f0c040',boot:'#1a1a2a',pant:'#1a1a2a',layered:1,panel:'#22306e',glow:1},
  arcanist:{kit:'sword',mage:1,male:1,low:1,shirt:'#6a4428',sleeve:'#6a4428',pant:'#a8322a',boot:'#5a3a22',leather:'#6b4423',belt:'#4a2e1a',metal:'#c8a868',cape:'#f2eee4',capelet:'#8a6038',trim:'#c8a868'},
  /* (v2.0.7, user request) the Ravager is the knight too: darker steel, a blood-red tabard, the same split cape */
  ravager:{kit:'knight',steel:'#9aa2ae',steel2:'#646c78',cloth:'#7a1418',trim:'#c8a050',crest:'#9a1a1e',pz:.8,boot:'#646c78',sleeve:'#646c78',cape:true,capeStyle:'split'},
  /* (v2.0.7) the master: a black-and-gold war knight, bigger pauldrons, a gold crest, gold edges with a faint glow */
  warbringer:{kit:'knight',steel:'#4a505c',steel2:'#2c3038',cloth:'#8a1a20',trim:'#f0c040',crest:'#f0c040',pz:1.1,glow:1,boot:'#2c3038',sleeve:'#2c3038',cape:true,capeStyle:'split'},
  warbringer_bers:{kit:'bers', // (v1.68.0) swapped: the Warbringer wears the barbarian look, the Ravager the black iron (js/outfits_warden.js)
   leather:'#5a3a26',fur:'#6e4e32',iron:'#5c616a',cloth:'#7a1a12',trim:'#c8b890',boot:'#3a2a1c',pant:'#4a3426'},
  runeguard:{kit:'rune',coat:'#22365e',steel:'#c4d4e6',trim:'#7fd3ff',boot:'#1e2236',sleeve:'#22365e',pant:'#2a2e48'},
  // (v1.68.0) the Warden masters have their own outfits (js/outfits_warden.js)
  runelord:{kit:'rune',coat:'#141a3a',steel:'#e8f4ff',trim:'#bfefff',boot:'#0e1228',sleeve:'#141a3a',pant:'#1a1e3a'}};
// (v2.3.357) the step follows the way the hero really walks on screen (js/herowalk.js sets HW_CUR while a hero is drawn):
// u is how far a foot or hand is forward; going right it moves right, going down the screen it moves down, going up it moves up
/* (v2.3.561, user request: the walk did not look natural) WALK2: real steps. The body is highest as the legs pass and
   lowest as a foot lands (it was the other way round), the stride is longer, the foot lifts as it swings forward (not
   as it trails), the knee bends forward and the arms swing wider. js/herowalk.js adds the lean, the landing squash and
   easing into and out of the walk. Picture only: the walking speed is unchanged. */
let WALK2=true,HW_AMP=1;
/* (v2.3.562, user request: "each job walking different") each job family walks its own way on top of WALK2, set by
   js/herowalk.js while a hero is drawn (HW_GAIT): leg = stride, bob = bounce, arm = arm swing, lift = foot lift,
   lean = lean into the walk, crouch = how low the body sits while walking, squash = how hard each foot lands.
   Advanced jobs walk like their family. Picture only. */
let WALK_JOB=true,HW_GAIT=null,HW_ATK=null; /* HW_ATK (v2.3.563, js/atkbody.js): while attacking, crouch = how low the body sinks, stance = how far the feet spread */
const HERO2_GAIT={
  novice:  {leg:1,   bob:1.2, arm:1.05,lift:1.15,lean:1,  crouch:0,  squash:1.3}, // a little bouncy and eager
  warden:  {leg:.85, bob:1.35,arm:.7,  lift:.8,  lean:.6, crouch:0,  squash:1.9}, // heavy and solid, a stomp on landing
  arcanist:{leg:.72, bob:.3,  arm:.4,  lift:.55, lean:.3, crouch:0,  squash:.25}, // smooth and gliding, arms close
  ranger:  {leg:1.25,bob:.9,  arm:1.15,lift:1.5, lean:1.7,crouch:0,  squash:.8},  // light and quick, long strides
  cleric:  {leg:.9,  bob:.65, arm:.7,  lift:.85, lean:0,  crouch:0,  squash:.6},  // calm and upright
  shade:   {leg:1.05,bob:.4,  arm:.55, lift:.75, lean:1.4,crouch:2.4,squash:.35}}; // low and sneaky
let HW_CUR=null,HW_TURN=null; /* (v2.3.359) HW_TURN: while a hero turns round, the facing as a number between -1 and 1 (js/herowalk.js) */function hwStep(u){const h=HW_CUR;return h?[u*h.x,u*h.y*.85]:null;}
// (v2.3.513, user request) the legs astride a mount, one down each side: the thighs spread out over the mount's back,
// the shins hang down its flanks, the boots point the way it faces (the far one a shade darker)
function h2RideLegs(x,y,f,pant,boot){const OL='#2a1c14',fs=()=>{ctx.fill();ctx.stroke();};ctx.lineWidth=1.5;ctx.strokeStyle=OL;
  for(const k of [-f,f]){const far=k===-f,pc=far?shade(pant,-16):pant,bc=far?shade(boot,-16):boot;ctx.fillStyle=pc;
    ctx.beginPath();ctx.ellipse(x+k*5.4,y-2.2,5.2,3.3,k*.55,0,7);fs();
    ctx.save();ctx.translate(x+k*9,y-1.4);ctx.rotate(-k*.1);ctx.beginPath();ctx.roundRect(-2.5,0,5,10,2.4);fs();ctx.restore();
    ctx.fillStyle=bc;ctx.beginPath();ctx.ellipse(x+k*10+f*1.3,y+9.4,3.5,2.3,0,0,7);fs();}}
function drawHuman2(x,y,body,hair,face,walk,opt={}){
  const L=opt.look||{style:0,eye:'#5a3a22',skin:'#f6d6b8',seed:0};hair=L.hair||hair;
  const SHO=opt.shoes&&typeof ITEMS!=='undefined'&&ITEMS[opt.shoes]&&ITEMS[opt.shoes].type==='shoes'?ITEMS[opt.shoes]:null; // (v1.53.0) worn shoes colour the boots
  const f=HW_TURN!==null&&!opt.ride&&!opt.sit?HW_TURN:face<0?-1:1,sf=f<0?-1:1,out=HERO2_DRESS[opt.outfit]?opt.outfit:'npc',D=HERO2_DRESS[out],OL='#2a1c14',st=L.style|0,bk=!!opt.back,sd=L.seed||0;
  const WV=(out==='warden'||out==='ranger'||out==='arcanist')&&WARDEN_V2?WARDEN_LOOKS[opt.cls]||(window.FIT3_OFF&&opt.cls==='warbringer'&&WARDEN_LOOKS.warbringer_v2)||null:null,wv2=!!WV,KN=wv2&&WV.kit==='knight',SW=wv2&&WV.kit==='sword',SWF=SW&&!WV.male&&((L.body|0)===2||(L.body|0)===4),FORT=wv2&&WV.kit==='fort',BERS=wv2&&WV.kit==='bers',RUNE=wv2&&WV.kit==='rune',WZ=wv2&&WV.kit==='wiz',GOLD=WV?WV.trim:'',STEEL=WV?WV.steel:'',STEEL2=WV?WV.steel2:'',RED=WV?WV.cloth:'';
  const glow=(fn)=>{if(WV&&WV.glow){ctx.save();ctx.shadowColor=WV.trim;ctx.shadowBlur=6;fn();ctx.restore();}else fn();};
  const G=(WALK2&&WALK_JOB&&walk&&HW_GAIT)||opt.gait||{leg:1,bob:1,arm:1}, /* (v2.3.563) the job's own walk wins over the older family gait (js/hitstyle.js WALK_GAIT), which hid it */GC=(walk&&G.crouch?G.crouch*HW_AMP:0)+(HW_ATK&&!opt.sit&&!opt.ride?HW_ATK.crouch:0),wk=walk?Math.sin(walk*12):0,bob=walk?(WALK2?(1-Math.abs(wk))*2.2*HW_AMP:Math.abs(wk)*1.4)*G.bob:0,br=walk||opt.sit?0:Math.sin(now*2.2+sd),sit=opt.sit?7:0;
  /* (v2.3.358) scarves and capes stream back from the way the hero really walks: walking down or up the screen they
     trail up or down behind instead of blowing out sideways */
  const TR=walk&&HW_CUR?{x:.25+.75*Math.abs(HW_CUR.x),y:-HW_CUR.y}:{x:1,y:0},fb=f*TR.x;
  /* breathing: the whole body rises and settles a little (feet stay on the ground), the head follows a beat later */
  const breath=opt.sit?Math.sin(now*2.2+sd)*.3:br*.5;
  const by=y-9-bob+GC+(opt.sit&&opt.sitPose&&opt.sitPose.hip!==undefined?opt.sitPose.hip+1:sit)-breath,hy=by-20-Math.sin(now*2.2+sd-.6)*.2,robe=(out==='arcanist'||out==='cleric')&&!(WV&&WV.kit==='sword')&&!(WARDEN_V2&&typeof OUTFITS!=='undefined'&&OUTFITS[out]&&OUTFITS[out][opt.cls]&&OUTFITS[out][opt.cls].legs),bw=BUILD_W[L.body|0]||1;LAST_HY=hy;
  // the Arcanist family's outfits are drawn by js/outfits.js (outfitPart); V hands it what it needs
  const AK=WARDEN_V2&&typeof OUTFITS!=='undefined'&&OUTFITS[out]?fitLook(OUTFITS[out][opt.cls])||null:null;
  const top=AK?(AK.robe||AK.body):SW?WV.shirt:WZ?WV.robe:out==='cleric'?'#f4efe2':body,dark=hero2Shade(top,-38),lite=hero2Shade(top,30);
  if(!HERO2_HI)shadow(x,y,12);ctx.lineJoin='round';ctx.lineCap='round';ctx.lineWidth=1.5;ctx.strokeStyle=OL;
  const fs=()=>{ctx.fill();ctx.stroke();};
  const sway=Math.sin(now*3+sd)*1.2+wk*1.5;
  // ---- back layer: long hair, tails, braid, cape, hood, quiver ----
  /* (v2.0.0) a scarf for novices and first jobs, in the job's colour: wrapped at the shoulders, two tails fluttering behind */
  const SCF=HERO2_SCARF[opt.cls]||null;
  const scarfTails=()=>{if(!SCF||opt.sit)return;const fl=walk?1.6:.7;ctx.fillStyle=SCF;ctx.strokeStyle=OL;ctx.lineWidth=1.3;
    for(const [k,len,ph] of [[0,17,0],[2.2,12.5,1.3]]){const top=[],bot=[];
      for(let i=0;i<=6;i++){const t=i/6,px=x-fb*(3+t*len)+sway*t*1.2,py=by-8+k+t*(walk?4:8)+t*len*TR.y*.28+Math.sin(now*7*fl+t*4+ph)*1.6*t*fl,w=(4.4-t*1.8);top.push([px,py-w/2]);bot.push([px,py+w/2]);}
      ctx.beginPath();ctx.moveTo(top[0][0],top[0][1]);for(const q of top.slice(1))ctx.lineTo(q[0],q[1]);const e=top[6],e2=bot[6];ctx.lineTo(e[0]+fb*1.2,(e[1]+e2[1])/2);
      for(const q of bot.slice().reverse())ctx.lineTo(q[0],q[1]);ctx.closePath();fs();}};
  const scarfWrap=()=>{if(!SCF)return;ctx.fillStyle=SCF;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.roundRect(x-7.5*bw,by-10.2,15*bw,5,2.4);fs();
    ctx.strokeStyle=hero2Shade(SCF,-40);ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x-5*bw,by-7.6);ctx.lineTo(x+5*bw,by-8);ctx.stroke();
    ctx.fillStyle=hero2Shade(SCF,30);ctx.beginPath();ctx.ellipse(x+f*4.5,by-7.4,2,1.5,0,0,7);ctx.fill();};
  const archerQuiver=()=>{ctx.save();ctx.translate(x-f*8.5,by-7);ctx.rotate(-f*.55+sway*.02);ctx.strokeStyle=OL;ctx.lineWidth=1.2;
    for(const [k,c] of [[-2.2,'#c84a3a'],[0,'#f2ead6'],[2.2,'#c84a3a']]){ctx.strokeStyle='#8a6a44';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(k,-14);ctx.lineTo(k,-19);ctx.stroke();
      ctx.fillStyle=c;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(k,-23);ctx.lineTo(k-1.7,-19.5);ctx.lineTo(k,-18.4);ctx.lineTo(k+1.7,-19.5);ctx.closePath();ctx.fill();ctx.stroke();}
    ctx.fillStyle=WV.leather;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(-3.8,-15,7.6,19,2.6);ctx.fill();ctx.stroke();
    ctx.fillStyle=WV.belt;ctx.fillRect(-3.8,-13,7.6,1.8);ctx.fillRect(-3.8,1,7.6,1.6);ctx.restore();};
  const swCape=()=>{if(!SW||opt.sit||WV.archer||(WV.hunter&&!WV.master)||WV.sniper||WV.marksman)return;const run=walk?Math.abs(wk):0,blow=walk?3.5+run*2:0,hem=(WV.master?by+1.5:by+4)-run*1.5,cl=x-11-fb*(2+blow)+sway*.8,cr=x+11-fb*(2+blow)+sway*.8,fq=walk?10:3.2,am=walk?1.3:.45;ctx.fillStyle=WV.cape;ctx.strokeStyle=OL;ctx.lineWidth=1.3;
    ctx.beginPath();ctx.moveTo(x-8*bw,by-15);ctx.lineTo(x+8*bw,by-15);ctx.quadraticCurveTo(x+11-f*1.5,by-6,cr,hem);
    for(let i=1;i<6;i++){const u=i/6;ctx.lineTo(cr+(cl-cr)*u+Math.cos(now*fq+i*1.3)*am*.6,hem+(WV.master&&i===3?-4:(i%2?1.6:0))+Math.sin(now*fq+i*1.3)*am);}ctx.lineTo(cl,hem);ctx.quadraticCurveTo(x-11-f*1.5,by-6,x-8*bw,by-15);ctx.closePath();fs();
    ctx.strokeStyle=WV.trim;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(cl+1,hem-1.2);ctx.lineTo(cr-1,hem-1.2);ctx.stroke();
    if(WV.featherTip){ctx.strokeStyle=OL;ctx.lineWidth=.8;for(let i=0;i<7;i++){const u=i/6;if(WV.master&&i===3)continue;const px=cr+(cl-cr)*u+Math.cos(now*fq+i*1.3)*am*.6,py=hem+.6+Math.sin(now*fq+i*1.3)*am;
      ctx.fillStyle='#ffffff';ctx.beginPath();ctx.ellipse(px,py+1.6,1.9,3.4,(u-.5)*.5,0,7);ctx.fill();ctx.stroke();ctx.fillStyle=WV.featherTip;ctx.beginPath();ctx.ellipse(px,py+3.4,1.4,1.6,(u-.5)*.5,0,7);ctx.fill();}}};
  const coatBack=()=>{if(!SW||!WV.marksman||opt.sit)return;const run=walk?Math.abs(wk):0,blow=walk?2.5+run*2:0,C=WV.cape;ctx.fillStyle=hero2Shade(C,-18);ctx.strokeStyle=OL;ctx.lineWidth=1.2;
    for(const k of [-1,1]){const tx=x+k*6-fb*blow+Math.sin(now*(walk?9:2.6)+k)*(walk?1:.3);ctx.beginPath();ctx.moveTo(x+k*.6,by-12);ctx.lineTo(x+k*9*bw,by-12);ctx.lineTo(tx+k*4,by+1+8-run);ctx.lineTo(tx-k*1.4,by+1+6.6-run);ctx.lineTo(x+k*.6,by-2);ctx.closePath();fs();}
    if(!WV.hoodUp){ctx.fillStyle=C;ctx.beginPath();ctx.ellipse(x-f*1,by-14.5,11*bw,5,0,0,7);fs();ctx.strokeStyle=hero2Shade(C,-35);ctx.lineWidth=.9;ctx.beginPath();ctx.ellipse(x-f*1,by-14.5,7.4*bw,2.8,0,Math.PI*.1,Math.PI*.9);ctx.stroke();}};
  const backLayer=()=>{scarfTails();swCape();coatBack();if(WV&&(WV.archer||WV.hunter||WV.sniper||WV.marksman))archerQuiver();else if(WV&&out==='ranger'&&typeof outfitQuiver==='function')outfitQuiver(x,by,f,WV.belt||'#4a3220',WV.trim||'#c84a3a',OL,fs);ctx.lineWidth=1.5;ctx.strokeStyle=OL;ctx.fillStyle=hair;
    if(st===1){ctx.beginPath();ctx.roundRect(x-12.5,hy-4,25,25,8);fs();}
    if(st===11){ctx.beginPath();ctx.roundRect(x-13,hy-4,26,27,9);fs();for(const k of [-1,1])for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(x+k*12.5,hy+5+i*7+Math.sin(now*3+i+k)*.6,3.6,0,7);fs();}} // (v1.52.5) Wavy
    if(st===4){ctx.beginPath();ctx.roundRect(x-13.5,hy-6,27,17,8);fs();}
    if(st===2){ctx.beginPath();ctx.ellipse(bk?x:x-f*13,hy+(bk?7:3)+Math.sin(now*4+sd)*.8,4.5,10,f*.35+sway*.04,0,7);fs();}
    if(st===3)for(const k of [-1,1]){ctx.beginPath();ctx.ellipse(x+k*14,hy+5+Math.sin(now*4+k)*.8,4.5,10.5,k*-.25+sway*.03,0,7);fs();}
    if(st===6&&bk){for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(x+Math.sin(now*3+i)*.6,hy+9+i*4.2,3.6-i*.3,2.8,0,0,7);fs();}}
    /* (v2.0.6) two different capes: the crusader's (capeStyle 'holy') is white with a red lining and a red cross, heavy and
       slow; the knight's ('split') is crimson with a split, ragged hem that flutters fast and streams back while walking */
    if((KN||FORT)&&WV.cape&&WV.capeStyle==='holy'&&!opt.sit){const run=walk?Math.abs(wk):0,sw2=sway*.55,blow=walk?2+run:0,cl=x-15.5-fb*(2.5+blow)+sw2,cr=x+15.5-fb*(2.5+blow)+sw2,hem=by+5.5+Math.sin(now*(walk?5:1.8))*.5;
      const body=(off,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x-9*bw,by-15);ctx.lineTo(x+9*bw,by-15);ctx.quadraticCurveTo(x+14-f*2,by-2,cr+off,hem);
        ctx.quadraticCurveTo(x+sw2*.5-f*2,hem+3.2,cl-off,hem);ctx.quadraticCurveTo(x-14-f*2,by-2,x-9*bw,by-15);ctx.closePath();fs();};
      ctx.strokeStyle=OL;ctx.lineWidth=1.4;body(1.2,WV.cloth);body(-.6,WV.capeCol||'#f2efe6');
      glow(()=>{ctx.strokeStyle=GOLD;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(cl+1.5,hem-1);ctx.quadraticCurveTo(x+sw2*.5-f*2,hem+1.8,cr-1.5,hem-1);ctx.stroke();});
      const cx=x-f*2+sw2*.6,cy=by-3;ctx.fillStyle=WV.cross||WV.cloth;ctx.strokeStyle=OL;ctx.lineWidth=.9;ctx.beginPath();ctx.rect(cx-1.2,cy-4.5,2.4,8);ctx.rect(cx-3.6,cy-2.2,7.2,2.4);ctx.fill();
      ctx.strokeStyle='rgba(0,0,0,.14)';ctx.lineWidth=1;for(const k of [-6,6]){ctx.beginPath();ctx.moveTo(x+k,by-10);ctx.lineTo(x+k*1.3-f*3+sw2,by+3.5);ctx.stroke();}ctx.lineWidth=1.5;ctx.strokeStyle=OL;}
    else if((KN||FORT)&&WV.cape&&WV.capeStyle==='split'&&!opt.sit){const run=walk?Math.abs(wk):0,blow=walk?4+run*3:0,fq=walk?11:4,am=walk?1.8:.7,cl=x-16-fb*(3+blow)+sway*1.4,cr=x+16-fb*(3+blow)+sway*1.4,lift=run*2;
      const tip=(k,ph)=>(WV.capeLong?y+1.5:by+6.5)-lift+Math.sin(now*fq+ph)*am,notch=x-fb*(3+blow)+sway*1.4;
      ctx.fillStyle=RED;ctx.strokeStyle=OL;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x-9*bw,by-15);ctx.lineTo(x+9*bw,by-15);ctx.quadraticCurveTo(x+14-f*2,by-2,cr,tip(1,0));
      ctx.lineTo(cr-3.5,tip(1,1)-1.6);ctx.lineTo(cr-6.5,tip(1,2)+.8);ctx.lineTo(notch+1.5,(WV.capeLong?by+5:by+1)-lift*.5+Math.sin(now*fq+3)*am*.5);ctx.lineTo(notch-1.5,(WV.capeLong?by+5:by+1)-lift*.5+Math.sin(now*fq+3.4)*am*.5);
      ctx.lineTo(cl+6.5,tip(-1,4)+.8);ctx.lineTo(cl+3.5,tip(-1,5)-1.6);ctx.lineTo(cl,tip(-1,6));ctx.quadraticCurveTo(x-14-f*2,by-2,x-9*bw,by-15);ctx.closePath();fs();
      ctx.strokeStyle=hero2Shade(RED,-45);ctx.lineWidth=1;for(const k of [-7,-2.5,2.5,7]){ctx.beginPath();ctx.moveTo(x+k*.8,by-11);ctx.lineTo(x+k*1.25-fb*(3+blow*.8)+sway*1.3,by+3-lift);ctx.stroke();}
      glow(()=>{ctx.strokeStyle=GOLD;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-9*bw,by-14.4);ctx.lineTo(x+9*bw,by-14.4);ctx.stroke();});ctx.lineWidth=1.5;ctx.strokeStyle=OL;}
    else if((KN||FORT)&&WV.cape){const cl=x-16-f*3+sway*1.3,cr=x+16-f*3+sway*1.3;ctx.fillStyle=RED; /* (v1.67.1) first jobs wear nothing behind */ctx.beginPath();ctx.moveTo(x-9*bw,by-15);ctx.lineTo(x+9*bw,by-15);ctx.quadraticCurveTo(x+14-f*2,by-2,cr,y+1.5);
      if(WV.ragged){for(let i=1;i<8;i++){const u=i/8,xx=cr+(cl-cr)*u;ctx.lineTo(xx,y+(i%2?-3.5:2.2)+Math.sin(now*5+i)*.5);}ctx.lineTo(cl,y+1.5);}
      else{ctx.lineTo(cr-6,y+.2);ctx.lineTo(x+(cr-x)*.35,y+2);ctx.lineTo(x+(cl-x)*.35,y+2);ctx.lineTo(cl+6,y+.2);ctx.lineTo(cl,y+1.5);}ctx.quadraticCurveTo(x-14-f*2,by-2,x-9*bw,by-15);ctx.closePath();fs();
      if(!WV.ragged)glow(()=>{ctx.strokeStyle=GOLD;ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(x+12.5-f*2,by-4);ctx.quadraticCurveTo(x+14.5-f*2,by+3,cr-.6,y);ctx.moveTo(x-12.5-f*2,by-4);ctx.quadraticCurveTo(x-14.5-f*2,by+3,cl+.6,y);ctx.stroke();});
      ctx.strokeStyle='rgba(0,0,0,.22)';ctx.lineWidth=1;for(const k of [-5,0,5]){ctx.beginPath();ctx.moveTo(x+k,by-10);ctx.lineTo(x+k*1.3-f*4+sway*1.2,y-1);ctx.stroke();}ctx.lineWidth=1.5;ctx.strokeStyle=OL;}
    else if(BERS){ // a fur cloak hanging from the shoulders, ragged at the bottom
      ctx.fillStyle=WV.fur;ctx.beginPath();ctx.moveTo(x-9,by-15);ctx.lineTo(x+9,by-15);ctx.quadraticCurveTo(x+12-f*2,by-6,x+10-f*3+sway,by+4);
      for(let i=1;i<7;i++){const u=i/7;ctx.lineTo(x+10-f*3+sway-u*20,by+4+(i%2?3.5:-.5)+Math.sin(now*4+i)*.5);}ctx.lineTo(x-10-f*3+sway,by+4);ctx.quadraticCurveTo(x-12-f*2,by-6,x-9,by-15);ctx.closePath();fs();
      ctx.strokeStyle='rgba(0,0,0,.22)';ctx.lineWidth=.8;for(const k of [-6,-2,2,6]){ctx.beginPath();ctx.moveTo(x+k,by-12);ctx.lineTo(x+k*1.1-f*2+sway*.8,by+3);ctx.stroke();}ctx.lineWidth=1.5;ctx.strokeStyle=OL;}
    else if(RUNE){ // two long coat tails behind the legs, a glowing hem
      for(const k of [-1,1]){const tx=x+k*11-f*2+sway*1.2;ctx.fillStyle=WV.coat;ctx.beginPath();ctx.moveTo(x+k*2,by-2);ctx.lineTo(x+k*8,by-3);ctx.quadraticCurveTo(x+k*12,by+6,tx,y-6);ctx.lineTo(x+k*4+sway*.6,y-8);ctx.closePath();fs();
        glow(()=>{ctx.strokeStyle=GOLD;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x+k*8,by-2.6);ctx.quadraticCurveTo(x+k*11.6,by+6,tx,y-6.6);ctx.lineTo(x+k*4+sway*.6,y-8.4);ctx.stroke();});ctx.strokeStyle=OL;ctx.lineWidth=1.5;}}
    else if(wv2){}
    else if(out==='warden'&&!AK){ctx.fillStyle='#9a2e24';ctx.beginPath();ctx.moveTo(x-8*bw,by-14);ctx.lineTo(x+8*bw,by-14);ctx.quadraticCurveTo(x+11-f*3,by-2,x+10-f*4+sway,y-1);
      ctx.lineTo(x-10-f*4+sway,y-1);ctx.quadraticCurveTo(x-11-f*3,by-2,x-8*bw,by-14);ctx.closePath();fs();
      ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=1;for(const k of [-4,0,4]){ctx.beginPath();ctx.moveTo(x+k,by-10);ctx.lineTo(x+k*1.2-f*3+sway,y-3);ctx.stroke();}ctx.lineWidth=1.5;ctx.strokeStyle=OL;}
    if(out==='ranger'&&!AK){ctx.save();ctx.translate(x-f*7,by-9);ctx.rotate(f*.4);ctx.fillStyle='#6b4423';ctx.beginPath();ctx.roundRect(-3.5,-13,7,18,2.5);fs();
      ctx.fillStyle='#e8e0d0';for(const k of [-2,0,2]){ctx.beginPath();ctx.moveTo(k,-13);ctx.lineTo(k-1.6,-18);ctx.lineTo(k+1.6,-18);ctx.closePath();ctx.fill();}
      ctx.fillStyle='#c84a3a';for(const k of [-2,0,2])ctx.fillRect(k-1,-14.5,2,1.6);ctx.restore();
      ctx.fillStyle='#3f7a46';ctx.beginPath();ctx.ellipse(x-f*3,by-15,8,4.5,0,0,7);fs();}
    if(AK)outfitPart(AK,'back',{x,y,by,f,bk,sway,bw,OL,fs,hy});
    else if(out==='arcanist'){ctx.fillStyle=dark;ctx.beginPath();ctx.ellipse(x-f*2,by-15.5,8.5,4,0,0,7);fs();}
    if(out==='shade'&&!AK){ctx.fillStyle='#2e2a3c';ctx.beginPath();ctx.moveTo(x-f*2,by-15);ctx.lineTo(x-f*9,by-14);ctx.quadraticCurveTo(x-f*13+sway*.6,by-4,x-f*11+sway,by+5);
      ctx.lineTo(x-f*8+sway,by+2);ctx.lineTo(x-f*6+sway,by+6);ctx.lineTo(x-f*3,by-2);ctx.closePath();fs();}};
  if(!bk)backLayer();
  // ---- legs: trousers and boots; a stride while walking (robes show only the boots under the hem) ----
  const hip=by+1;
  if(!opt.sit){for(const k of (walk&&HW_CUR&&Math.abs(HW_CUR.y)>.3?(wk*f*HW_CUR.y>0?[-1,1]:[1,-1]):bk?[-sf,sf]:[sf,-sf])) /* (v2.0.5) the far leg first, so it passes behind the near one; (v2.3.358) walking up or down the screen the lower foot is the nearer one, so it is drawn last */{const s=k*wk*(WALK2?4.8*HW_AMP:3.4)*G.leg+k*(opt.stance||0)+(HW_ATK?k*HW_ATK.stance*(k*f>0?1:.55):0),lift=walk?(WALK2?Math.max(0,k*f*Math.cos(walk*12))*3.4*HW_AMP*(G.lift||1):Math.max(0,-k*wk)*1.6):0,hv=walk?hwStep(s*f):null,fx=x+k*3.6+(hv?hv[0]:s),fy=y-1.5-lift+(hv?hv[1]:0);
      /* (v2.3.561) the knee bends forward, more while the foot is up */const FV=HW_CUR?[HW_CUR.x,HW_CUR.y*.85]:[f,0],bend=walk&&WALK2?(.8+lift*.75+GC*.7):HW_ATK?.4+GC*.9:0,knx=(x+k*3.6+fx)/2+FV[0]*bend,kny=(hip-2+fy-2.5)/2+FV[1]*bend-bend*.3;
      if(!robe){ctx.strokeStyle=OL;ctx.lineWidth=6.2;ctx.beginPath();ctx.moveTo(x+k*3.6,hip-2);if(bend)ctx.lineTo(knx,kny);ctx.lineTo(fx,fy-2.5);ctx.stroke();
        ctx.strokeStyle=(WV&&WV.pant)||(AK&&AK.pant)||D.pant;ctx.lineWidth=FORT?4.6:3.6;ctx.beginPath();ctx.moveTo(x+k*3.6,hip-2);if(bend)ctx.lineTo(knx,kny);ctx.lineTo(fx,fy-2.5);ctx.stroke();}
      ctx.lineWidth=1.5;ctx.strokeStyle=OL;ctx.fillStyle=(SHO?SHO.col:WV?WV.boot:AK&&AK.boot?AK.boot:D.boot);ctx.beginPath();ctx.roundRect(fx-3,fy-(SW&&!WV.low&&(!WV.hunter||WV.master)||RUNE||(AK&&AK.tall)||(SHO&&SHO.tall)?7:5),6,SW&&!WV.low&&(!WV.hunter||WV.master)||RUNE||(AK&&AK.tall)||(SHO&&SHO.tall)?7:5,2);fs();
      if(SW&&WV.master){ctx.fillStyle=WV.metal;ctx.strokeStyle=OL;ctx.lineWidth=.9;ctx.beginPath();ctx.roundRect(fx-3.2,fy-7.4,6.4,1.8,.7);fs();const kx=(x+k*3.6+fx)/2,ky=(hip-2+fy-2.5)/2;ctx.fillStyle=WV.leather;ctx.beginPath();ctx.ellipse(kx,ky-1.4,2.6,3.2,0,0,7);fs();}
      if(SW&&!WV.hunter&&!WV.sniper&&!WV.low){ctx.fillStyle=WV.metal;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(fx-3.3,fy-7.6,6.6,2.2,.8);fs();}
      if(AK)outfitPart(AK,'leg',{x,y,by,hip,f,bk,sway,OL,fs,fx,fy,k,skin:L.skin});
      ctx.beginPath();ctx.ellipse(fx+f*1.3,fy-.6,3.9,2.4,0,0,7);fs();
      ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(fx-2.6,fy-4.6,5.2,1.3);
      if(BERS){ctx.fillStyle=WV.fur;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();for(let i=0;i<=6;i++){const u=i/6;ctx.lineTo(fx-3.6+u*7.2,fy-5.2-(i%2?1.6:0));}ctx.lineTo(fx+3.4,fy-3.6);ctx.lineTo(fx-3.4,fy-3.6);ctx.closePath();fs();}
      if(RUNE){const kx=(x+k*3.6+fx)/2,ky=(hip-2+fy-2.5)/2;ctx.fillStyle=STEEL;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(kx,ky,2.2,1.8,0,0,7);fs();}
      if(FORT){ctx.fillStyle=STEEL;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(fx-3.4,fy-10,6.8,7,1.6);fs();ctx.strokeStyle=GOLD;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(fx-3,fy-9.2);ctx.lineTo(fx+3,fy-9.2);ctx.stroke();}
      if(KN){ctx.fillStyle=STEEL;ctx.strokeStyle=OL;ctx.lineWidth=1.1;const kx=(x+k*3.6+fx)/2,ky=(hip-2+fy-2.5)/2;ctx.beginPath();ctx.roundRect(fx-2.6,fy-8.5,5.2,5,1.4);fs();
        ctx.beginPath();ctx.ellipse(kx,ky,2.7,2.2,0,0,7);fs();ctx.fillStyle=GOLD;ctx.beginPath();ctx.arc(kx,ky,.8,0,7);ctx.fill();}}}
  else if(opt.sitPose&&typeof drawSitFront==='function'&&!window.SIT_OLD){} // (v2.3.641) the legs come in front of the body, below
  else if(opt.sitPose&&typeof drawSitLegs==='function')drawSitLegs(x,y,f,opt.sitPose,robe?top:(WV&&WV.pant)||(AK&&AK.pant)||D.pant,(SHO?SHO.col:WV?WV.boot:AK&&AK.boot?AK.boot:D.boot));
  else if(opt.ride){ // v1.39.0 astride a mount (v2.3.513: a leg down each side)
    ctx.lineWidth=1.5;ctx.strokeStyle=OL;const pant=robe?top:(WV&&WV.pant)||(AK&&AK.pant)||D.pant,boot=(SHO?SHO.col:WV?WV.boot:AK&&AK.boot?AK.boot:D.boot);
    // (v2.3.513, user request) one leg down each side of the saddle, not both on the same side: the thighs spread
    // out over the mount's back, the shins hang down its flanks, the boots point the way the mount faces
    if(typeof M3!=='undefined'&&M3.legs)M3.rc={pant,boot}; // a 3D mount puts them on after its saddle (js/mount3d.js)
    else h2RideLegs(x,y,f,pant,boot);}
  else{ctx.lineWidth=1.5;ctx.strokeStyle=OL;ctx.fillStyle=robe?top:D.pant;
    for(const k of [-1,1]){ctx.beginPath();ctx.ellipse(x+k*7,y-2.5,6.5,3.6,k*.18,0,7);fs();}
    ctx.fillStyle=SHO?SHO.col:D.boot;for(const k of [-1,1]){ctx.beginPath();ctx.ellipse(x+k*2.5,y,3.4,2.4,0,0,7);fs();}}
  // ---- arms: shoulder to hand, swinging against the legs; up while casting; on the knees when sitting ----
  const hand=k=>{if(opt.hands){const h=opt.hands[k===sf?0:1];return [x+f*h[0],by+h[1]];}if(opt.ride)return [x+f*(9+(k===sf?1.5:-1))*bw,y-10];if(opt.sit)return [x+k*10*bw,y-4];if(opt.cast){const fam=opt.outfit,wb=Math.sin(now*9+k)*1.2; /* (v2.3.318) casting poses: the mage lifts the staff hand high and the free hand open; the cleric raises both hands */
      if(fam==='arcanist'){const rl=opt.rel||0;return k===sf?(rl?[x+f*(11+7*rl)*bw,by-20+6*rl]:[x+f*11*bw,by-20+wb]):[x-f*15*bw,by-21+Math.sin(now*5)*1.5+(rl?8*rl:0)];}
      if(fam==='cleric')return [x+k*13*bw,by-23+wb];
      return [x+k*11.5*bw,by-17+wb];}
    {const sw=walk?-k*wk*(WALK2?3.8*HW_AMP:2.6)*G.arm:0,hv=walk?hwStep(sw*f):null;return [x+k*9.6*bw+(hv?hv[0]:sw),by-3+(walk?Math.abs(wk)*-.6:0)+br*.3+(hv?hv[1]:0)];}};
  const sleeve=AK?(AK.sleeve==='skin'?L.skin:AK.sleeve):BERS?L.skin:WV?(WV.sleeve==='skin'?L.skin:WV.sleeve):out==='warden'?'#c9d0da':out==='cleric'?'#f4efe2':top;
  const arm=k=>{const sx=x+k*8*bw,sy=by-12,[hx,hy2]=hand(k);
    ctx.strokeStyle=OL;ctx.lineWidth=6.4;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(hx,hy2-1.5);ctx.stroke();
    ctx.strokeStyle=sleeve;ctx.lineWidth=3.8;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(hx,hy2-1.5);ctx.stroke();
    if(AK)outfitPart(AK,'arm',{x,y,by,f,bk,sway,OL,fs,sx,sy,hx,hy2,sleeve,k});
    else if(out==='arcanist'||out==='cleric'){ctx.fillStyle=sleeve;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(hx-3.4,hy2-4.5);ctx.lineTo(hx+3.4,hy2-4.5);ctx.lineTo(hx+4.2,hy2-.5);ctx.lineTo(hx-4.2,hy2-.5);ctx.closePath();fs();
      ctx.strokeStyle=D.trim;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(hx-4,hy2-1);ctx.lineTo(hx+4,hy2-1);ctx.stroke();}
    else if(FORT){ctx.fillStyle=STEEL;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(hx,hy2-2,4.2,3,0,0,7);fs();ctx.strokeStyle=GOLD;ctx.lineWidth=.9;ctx.beginPath();ctx.ellipse(hx,hy2-2,3,2,0,Math.PI,0);ctx.stroke();}
    else if(BERS){const ang=Math.atan2(hy2-sy,hx-sx);ctx.save();ctx.translate(sx+(hx-sx)*.66,sy+(hy2-sy)*.66);ctx.rotate(ang);ctx.fillStyle='#d8c8a0';ctx.strokeStyle=OL;ctx.lineWidth=.9;
        for(const o of [-2.2,0,2.2]){ctx.beginPath();ctx.roundRect(o-1,-2.6,2,5.2,.6);fs();}ctx.restore();}
    else if(RUNE){const mx=sx+(hx-sx)*.64,my=sy+(hy2-sy)*.64,ang=Math.atan2(hy2-sy,hx-sx);ctx.save();ctx.translate(mx,my);ctx.rotate(ang);ctx.fillStyle=STEEL;ctx.strokeStyle=OL;ctx.lineWidth=1;
        ctx.beginPath();ctx.roundRect(-3,-2.6,6,5.2,1.4);fs();glow(()=>{ctx.fillStyle=GOLD;ctx.fillRect(-2,-.5,4,1);});ctx.restore();}
    else if(SW&&WV.sniper){const gx=sx+(hx-sx)*.45,gy=sy+(hy2-sy)*.45,ang=Math.atan2(hy2-sy,hx-sx);
        ctx.strokeStyle=OL;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(hx,hy2-1.5);ctx.stroke();ctx.strokeStyle=WV.glove;ctx.lineWidth=3.8;ctx.stroke();
        ctx.save();ctx.translate(gx,gy);ctx.rotate(ang);ctx.fillStyle=WV.metal;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(-.6,-2.6,1.8,5.2,.6);ctx.fill();ctx.stroke();ctx.restore();}
    else if(SW&&WV.hunter){const gx=sx+(hx-sx)*.5,gy=sy+(hy2-sy)*.5,ang=Math.atan2(hy2-sy,hx-sx);
        ctx.strokeStyle=OL;ctx.lineWidth=5.6;ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(hx,hy2-1.5);ctx.stroke();ctx.strokeStyle=WV.glove;ctx.lineWidth=3.4;ctx.stroke();
        ctx.save();ctx.translate(gx,gy);ctx.rotate(ang);if(WV.master){ctx.fillStyle=WV.featherTip;ctx.beginPath();ctx.arc(2.6,0,1.1,0,7);ctx.fill();}ctx.fillStyle=WV.jtrim||WV.jacket;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-1.6,-2.6);ctx.lineTo(1.4,-3.6);ctx.lineTo(1.4,3.6);ctx.lineTo(-1.6,2.6);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
    else if(SW&&WV.mage){}
    else if(SW){const mx=sx+(hx-sx)*.7,my=sy+(hy2-sy)*.7,ang=Math.atan2(hy2-sy,hx-sx);ctx.save();ctx.translate(mx,my);ctx.rotate(ang);ctx.fillStyle=WV.leather;ctx.strokeStyle=OL;ctx.lineWidth=1.1;
        ctx.beginPath();ctx.roundRect(-3,-2.8,6,5.6,1.4);fs();ctx.fillStyle=WV.metal;ctx.fillRect(-1,-2.6,1.8,5.2);ctx.restore();}
    else if(KN){const mx=sx+(hx-sx)*.62,my=sy+(hy2-sy)*.62,ang=Math.atan2(hy2-sy,hx-sx);ctx.save();ctx.translate(mx,my);ctx.rotate(ang);ctx.fillStyle=STEEL;ctx.strokeStyle=OL;ctx.lineWidth=1.1;
        ctx.beginPath();ctx.roundRect(-3.2,-3,6.4,6,1.6);fs();ctx.strokeStyle=GOLD;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(-3,-2.2);ctx.lineTo(-3,2.2);ctx.stroke();ctx.restore();
      ctx.fillStyle=STEEL;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(hx,hy2-1.8,3.4,2.2,0,0,7);fs();}
    else{ctx.fillStyle=out==='warden'?'#8a909c':D.trim;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(hx,hy2-2.2,2.8,1.6,0,0,7);fs();}
    ctx.lineWidth=1.5;ctx.strokeStyle=OL;ctx.fillStyle=AK&&AK.handc?AK.handc:SW&&WV.glove?WV.glove:L.skin;ctx.beginPath();ctx.arc(hx,hy2,2.7,0,7);fs();};
  /* the arm on the side the hero faces is behind the body, the other in front (casting, sitting, start-screen stances
     and the back view keep the old order) */
  /* (v2.3.319, user request) casting is done with the RIGHT hand, like most people: seen from the front the right arm is on
     the screen's left, so facing right the staff arm comes in front, facing left it is the far arm behind the body */
  const leadBehind=!opt.sit&&!opt.cast&&!opt.hands&&!bk,backArm=leadBehind?sf:(opt.cast&&!bk&&!opt.hands?-1:-sf);
  arm(backArm);
  // ---- torso: shoulders, waist and hips (robes flare down to the boots) ----
  ctx.save();if(bw!==1){ctx.translate(x,0);ctx.scale(bw,1);ctx.translate(-x,0);}
  /* (v2.3.314, user request) the clothes move with the walk: the whole outfit below the shoulders sways from step to step
     a beat behind the legs and drags back a little, each job family its own way (HERO2_CLOTH) */
  if(walk&&!opt.sit&&!opt.ride){const C=HERO2_CLOTH[opt.outfit]||HERO2_CLOTH[out]||HERO2_CLOTH.npc,ph=walk*12,sw=Math.sin(ph-C.lag),ay=by-15;
    ctx.translate(x,ay);ctx.transform(1,0,C.sk*sw-f*C.drag,1+C.lift*Math.abs(Math.sin(ph-C.lag*.5)),0,0);ctx.rotate(C.tw*Math.sin(ph));ctx.translate(-x,-ay);}
  ctx.lineWidth=1.5;ctx.strokeStyle=OL;ctx.fillStyle=top;
  ctx.beginPath();ctx.moveTo(x-6,by-15.5);ctx.quadraticCurveTo(x-9.8,by-15,x-9.4,by-11);
  if(robe){ctx.lineTo(x-7.4,by-3);ctx.lineTo(x-10.5,y-2.5);ctx.quadraticCurveTo(x,y+.5,x+10.5,y-2.5);ctx.lineTo(x+7.4,by-3);}
  else{ctx.lineTo(x-7.4,by-2);ctx.lineTo(x-7.8,hip+1);ctx.lineTo(x+7.8,hip+1);ctx.lineTo(x+7.4,by-2);}
  ctx.lineTo(x+9.4,by-11);ctx.quadraticCurveTo(x+9.8,by-15,x+6,by-15.5);ctx.closePath();fs();
  // soft shading: the side away from the light is a little darker, a highlight on the chest
  ctx.fillStyle='rgba(0,0,0,.12)';ctx.beginPath();ctx.moveTo(x+f*4,by-15);ctx.quadraticCurveTo(x+f*9.6,by-14,x+f*9.2,by-11);ctx.lineTo(x+f*7.2,robe?y-3:hip);ctx.lineTo(x+f*4.8,robe?y-2:hip);ctx.closePath();ctx.fill();
  if(!bk){ctx.fillStyle='rgba(255,255,255,.16)';ctx.beginPath();ctx.ellipse(x-f*3.5,by-11,2.6,3.6,0,0,7);ctx.fill();}
  if(HERO2_HI){ctx.strokeStyle='rgba(0,0,0,.16)';ctx.lineWidth=.5;for(const [a,b,c2,d] of [[-5,-9,-3.5,-4],[5,-8,3.8,-3.5],[-2,-6,-1,-2.5]]){ctx.beginPath();ctx.moveTo(x+a,by+b);ctx.quadraticCurveTo(x+(a+c2)/2+1,by+(b+d)/2,x+c2,by+d);ctx.stroke();}
    if(robe){for(const k of [-6,-2,2,6]){ctx.beginPath();ctx.moveTo(x+k*.8,by);ctx.quadraticCurveTo(x+k*1.2,y-6,x+k*1.5,y-3);ctx.stroke();}}
    ctx.lineWidth=1.5;ctx.strokeStyle=OL;}
  // ---- outfit details ----
  const belt=(col,yy)=>{ctx.fillStyle=col;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(x-7.6,yy-1.6,15.2,3.2,1);fs();
    if(!bk){ctx.fillStyle='#e8c25a';ctx.beginPath();ctx.roundRect(x-1.8,yy-2,3.6,4,.8);fs();}};
  if(bk&&AK&&AK.fam==='fit3')outfitPart(AK,'torso',{x,y,by,hip,f,bk,sway,bw,OL,fs,top,dark,lite,skin:L.skin}); // (v2.3.716) the new outfits have a back to them
  else if(bk){ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(x-7.5,by-3,15,3);}
  else if(SW&&WV.sniper){const shorts=()=>{ctx.fillStyle=WV.pant;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-7.6,by-2);ctx.lineTo(x+7.6,by-2);ctx.lineTo(x+8.2,hip+2.6);ctx.lineTo(x+.8,hip+2.6);ctx.lineTo(x,hip);ctx.lineTo(x-.8,hip+2.6);ctx.lineTo(x-8.2,hip+2.6);ctx.closePath();fs();};
    const sk=WV.skirt,sk2=hero2Shade(sk,30);ctx.strokeStyle=OL;ctx.lineWidth=1.3;if(!SWF)shorts();else{
    ctx.fillStyle=sk;ctx.beginPath();ctx.moveTo(x-7.4,by-1.6);ctx.lineTo(x+7.4,by-1.6);ctx.lineTo(x+10.6,hip+4.6);ctx.quadraticCurveTo(x,hip+6.4,x-10.6,hip+4.6);ctx.closePath();fs();
    ctx.fillStyle=sk2;ctx.beginPath();ctx.moveTo(x-7.4,by-1.6);ctx.lineTo(x+7.4,by-1.6);ctx.lineTo(x+9,hip+1.6);ctx.quadraticCurveTo(x,hip+3.2,x-9,hip+1.6);ctx.closePath();fs();}
    ctx.fillStyle=WV.belt;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(x-7.8,by-3,15.6,2.8,1);fs();
    ctx.fillStyle=WV.metal;ctx.beginPath();ctx.roundRect(x-1.6,by-3.3,3.2,3.4,.7);fs();
    for(const k of [-1,1]){ctx.fillStyle=WV.leather;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x+k*5.4-2,by-1.6,4,4.2,1.2);fs();ctx.strokeStyle=hero2Shade(WV.leather,-40);ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(x+k*5.4-2,by);ctx.lineTo(x+k*5.4+2,by);ctx.stroke();}
    ctx.strokeStyle=hero2Shade(WV.shirt,-35);ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x-6.4,by-12);ctx.quadraticCurveTo(x,by-10.4,x+6.4,by-12);ctx.stroke();}
  else if(SW&&WV.hunter){const shorts=()=>{ctx.fillStyle=WV.pant;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-7.6,by-2);ctx.lineTo(x+7.6,by-2);ctx.lineTo(x+8.2,hip+2.6);ctx.lineTo(x+.8,hip+2.6);ctx.lineTo(x,hip);ctx.lineTo(x-.8,hip+2.6);ctx.lineTo(x-8.2,hip+2.6);ctx.closePath();fs();};
    if(SWF){ctx.fillStyle=L.skin;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(x-6.6,by-7.2,13.2,5.4,1.5);ctx.fill();
    ctx.fillStyle='rgba(120,60,40,.35)';ctx.beginPath();ctx.ellipse(x,by-4.2,.7,.9,0,0,7);ctx.fill();}
    if(!SWF)shorts();else{ctx.fillStyle=WV.pant;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-7.4,by-2);ctx.lineTo(x+7.4,by-2);ctx.lineTo(x+9.4,hip+3.6);ctx.quadraticCurveTo(x,hip+5.2,x-9.4,hip+3.6);ctx.closePath();fs();
    ctx.strokeStyle=hero2Shade(WV.pant,-40);ctx.lineWidth=.8;for(const k of [-4,0,4]){ctx.beginPath();ctx.moveTo(x+k*.8,by-1);ctx.lineTo(x+k*1.1,hip+3.4);ctx.stroke();}}
    ctx.fillStyle=WV.belt;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x-7.6,by-2.8,15.2,2.2,.8);fs();
    for(const k of [-1,1]){ctx.fillStyle=WV.jacket;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x+k*2.6,by-15.4);ctx.lineTo(x+k*9.6*bw,by-15);ctx.lineTo(x+k*9.8*bw,by-5.2);
      ctx.quadraticCurveTo(x+k*7,by-4.6,x+k*4.4,by-6.6);ctx.lineTo(x+k*2.6,by-11);ctx.closePath();fs();ctx.strokeStyle=hero2Shade(WV.jacket,-30);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+k*9.6*bw,by-6.4);ctx.lineTo(x+k*5.2,by-6.8);ctx.stroke();ctx.strokeStyle=OL;ctx.lineWidth=1.2;}
    if(WV.jtrim)glow(()=>{ctx.strokeStyle=WV.jtrim;ctx.lineWidth=1.1;for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(x+k*2.6,by-15.2);ctx.lineTo(x+k*4.4,by-6.6);ctx.quadraticCurveTo(x+k*7,by-4.6,x+k*9.8*bw,by-5.2);ctx.stroke();}});
    if(WV.master){const SA=WV.featherTip;ctx.fillStyle=SA;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(x-8,by-3.6,16,3,1.2);fs();
      const tq=walk?8:2.4,ta=walk?1.4:.5;ctx.beginPath();ctx.moveTo(x-f*5,by-2.6);ctx.quadraticCurveTo(x-f*8,by+2+Math.sin(now*tq)*ta,x-f*10.5+Math.sin(now*tq+1)*ta,by+6);ctx.lineTo(x-f*8.4,by+6.6);ctx.quadraticCurveTo(x-f*6.6,by+2,x-f*3.4,by-1.4);ctx.closePath();fs();
      ctx.fillStyle=WV.metal;ctx.beginPath();ctx.arc(x-f*4.4,by-2.1,1.3,0,7);ctx.fill();}
    if(WV.master){ctx.fillStyle=WV.leather;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-5,by-13);ctx.lineTo(x+5,by-13);ctx.quadraticCurveTo(x+6.4,by-8,x+4.6,by-5.4);ctx.quadraticCurveTo(x,by-4,x-4.6,by-5.4);ctx.quadraticCurveTo(x-6.4,by-8,x-5,by-13);ctx.closePath();fs();
      glow(()=>{ctx.strokeStyle=WV.metal;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-4.2,by-6.4);ctx.quadraticCurveTo(x,by-5,x+4.2,by-6.4);ctx.moveTo(x,by-12);ctx.lineTo(x,by-6);ctx.moveTo(x-2,by-9);ctx.lineTo(x,by-7.4);ctx.lineTo(x+2,by-9);ctx.stroke();});}
    ctx.strokeStyle=hero2Shade(WV.jacket,-25);ctx.lineWidth=.8;for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(x+k*3,by-15);ctx.lineTo(x+k*4.4,by-12.2);ctx.stroke();}}
  else if(SW){
    if(SWF){ctx.fillStyle=WV.shirt;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-7.6,by-1);ctx.lineTo(x+7.6,by-1);ctx.lineTo(x+10.4,hip+5.5);ctx.quadraticCurveTo(x,hip+7.5,x-10.4,hip+5.5);ctx.closePath();fs();
      ctx.fillStyle=WV.leather;ctx.beginPath();ctx.roundRect(x-6.2,by-13.5,12.4,8,3);fs();ctx.strokeStyle=hero2Shade(WV.leather,-45);ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x,by-13);ctx.lineTo(x,by-6);ctx.stroke();
      ctx.fillStyle=WV.metal;ctx.beginPath();ctx.arc(x,by-9.5,1.3,0,7);ctx.fill();}
    else{ctx.strokeStyle=hero2Shade(WV.shirt,-40);ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x-1.5,by-14);ctx.lineTo(x,by-11);ctx.lineTo(x+1.5,by-14);ctx.stroke();}
    if(WV.archer){ctx.strokeStyle=WV.metal;ctx.lineWidth=.7;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(x-1.4,by-10.6+i*1.8);ctx.lineTo(x+1.4,by-9.8+i*1.8);ctx.stroke();}
      ctx.strokeStyle=OL;ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(x-f*7,by-13.5);ctx.lineTo(x+f*6.6,by-3.2);ctx.stroke();ctx.strokeStyle=WV.leather;ctx.lineWidth=2;ctx.stroke();
      ctx.fillStyle=WV.metal;ctx.beginPath();ctx.arc(x+f*1,by-8.2,.9,0,7);ctx.fill();}
    if(WV.marksman){const C=WV.cape,C2=hero2Shade(C,-30);
      for(const k of [-1,1]){const sw2=walk?-k*wk*.6:0;ctx.fillStyle=C;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x+k*2.2,by-15);ctx.lineTo(x+k*9*bw,by-14.6);ctx.lineTo(x+k*10.4*bw+sw2,hip+6);ctx.lineTo(x+k*3.4+sw2,hip+6.6);ctx.lineTo(x+k*3,by-4);ctx.closePath();fs();
        ctx.strokeStyle=WV.trim;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x+k*3,by-14);ctx.lineTo(x+k*3.4+sw2,hip+6);ctx.stroke();ctx.strokeStyle=C2;ctx.beginPath();ctx.moveTo(x+k*6.6,by-6);ctx.lineTo(x+k*7.2+sw2,hip+5.6);ctx.stroke();}
      ctx.strokeStyle=OL;ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(x+f*7,by-14);ctx.lineTo(x-f*6.4,by-2.6);ctx.stroke();ctx.strokeStyle=WV.leather;ctx.lineWidth=2.2;ctx.stroke();
      for(let i=0;i<4;i++){const u=.18+i*.2,px=x+f*7+(-f*13.4)*u,py=by-14+11.4*u;ctx.strokeStyle='#d8c8a0';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+f*.6,py-3);ctx.stroke();ctx.fillStyle='#c84a3a';ctx.beginPath();ctx.moveTo(px+f*.6,py-4.6);ctx.lineTo(px+f*.6-1.2,py-2.8);ctx.lineTo(px+f*.6+1.2,py-2.8);ctx.closePath();ctx.fill();}}
    if(false){for(const k of [-1,1]){ctx.fillStyle=WV.leather;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x+k*1.6,by-15);ctx.lineTo(x+k*8.4*bw,by-14.6);ctx.lineTo(x+k*8.2*bw,by-2);ctx.lineTo(x+k*2.2,by-2);ctx.closePath();fs();
      ctx.fillStyle=WV.metal;for(const yy of [-11,-7.5,-4]){ctx.beginPath();ctx.arc(x+k*2.8,by+yy,.6,0,7);ctx.fill();}}}
    if(WV.mage){ctx.fillStyle=WV.pant;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-7.6,by-2);ctx.lineTo(x+7.6,by-2);ctx.lineTo(x+8.4,hip+3.4);ctx.lineTo(x+1,hip+3.4);ctx.lineTo(x,hip+.6);ctx.lineTo(x-1,hip+3.4);ctx.lineTo(x-8.4,hip+3.4);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.strokeStyle=hero2Shade(WV.pant,-35);ctx.lineWidth=.8;for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(x+k*5,by);ctx.lineTo(x+k*5.6,hip+3);ctx.stroke();}}
    // the belt and the leather flaps hanging over the hips
    ctx.strokeStyle=OL;ctx.lineWidth=1.1;for(const k of (WV.marksman||WV.mage?[]:[-1,0,1])){const fx0=x+k*5.2-2.6,rot=walk?-k*wk*.2+(k?0:wk*.06):Math.sin(now*2.2+k*1.7)*.035;ctx.save();ctx.translate(fx0+2.6,by-.5);ctx.rotate(rot);ctx.translate(-(fx0+2.6),-(by-.5));
      ctx.fillStyle=k?WV.leather:hero2Shade(WV.leather,-15);ctx.beginPath();ctx.moveTo(fx0,by-.5);ctx.lineTo(fx0+5.2,by-.5);ctx.lineTo(fx0+5,hip+(SWF?3.5:5));ctx.quadraticCurveTo(fx0+2.6,hip+(SWF?5:6.5),fx0+.2,hip+(SWF?3.5:5));ctx.closePath();fs();
      ctx.fillStyle=WV.metal;ctx.beginPath();ctx.arc(fx0+2.6,hip+1.5,.6,0,7);ctx.fill();ctx.restore();}
    ctx.fillStyle=WV.belt;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(x-7.8,by-3,15.6,3.2,1);fs();
    ctx.fillStyle=WV.metal;ctx.beginPath();ctx.roundRect(x-2,by-3.4,4,4,.8);fs();ctx.fillStyle=WV.belt;ctx.fillRect(x-.9,by-2.3,1.8,1.8);}
  else if(FORT){
    // a skirt of big steel plates down to the knees
    const TH=WV.thick||1;ctx.strokeStyle=OL;ctx.lineWidth=1.2;for(const [a0,a1,c] of [[-9.6*TH,-4,STEEL2],[4,9.6*TH,STEEL2],[-4.6,4.6,STEEL]]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x+a0*.82,by-1.5);ctx.lineTo(x+a1*.82,by-1.5);ctx.lineTo(x+a1,hip+1.2);ctx.lineTo(x+a0,hip+1.2);ctx.closePath();fs();
      ctx.strokeStyle=GOLD;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+a0+.5,hip+.4);ctx.lineTo(x+a1-.5,hip+.4);ctx.stroke();ctx.strokeStyle=OL;ctx.lineWidth=1.2;}
    // a barrel breastplate wider than the body, ribbed, with a gold boss
    ctx.fillStyle=STEEL;ctx.beginPath();ctx.ellipse(x,by-8.4,9.8*TH,7.4*(1+(TH-1)*.6),0,0,7);fs();
    ctx.strokeStyle='rgba(60,70,90,.45)';ctx.lineWidth=1;for(const yy of [-6,-3.2]){ctx.beginPath();ctx.ellipse(x,by+yy-2,9,3,0,Math.PI*.12,Math.PI*.88);ctx.stroke();}
    ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.ellipse(x-f*4,by-9,2,3.4,f*.25,0,7);ctx.fill();
    ctx.fillStyle=GOLD;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,by-3.6,1.9,0,7);fs();
    if(WV.cross&&!bk){ctx.fillStyle=WV.cross;ctx.strokeStyle=OL;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x-1.2,by-8.8);ctx.lineTo(x+1.2,by-8.8);ctx.lineTo(x+1.2,by-6.6);ctx.lineTo(x+3.4,by-6.6);ctx.lineTo(x+3.4,by-4.6);ctx.lineTo(x+1.2,by-4.6);ctx.lineTo(x+1.2,by-1.6);ctx.lineTo(x-1.2,by-1.6);ctx.lineTo(x-1.2,by-4.6);ctx.lineTo(x-3.4,by-4.6);ctx.lineTo(x-3.4,by-6.6);ctx.lineTo(x-1.2,by-6.6);ctx.closePath();fs();}
    ctx.fillStyle=RED;ctx.beginPath();ctx.roundRect(x-7.8,by-2.4,15.6,2.6,1);fs();
    // square shoulder slabs stacked three high
    const PT=1+(TH-1)*.45;for(const k of [-1,1])for(let i=0;i<(PT>1?4:3);i++){ctx.save();ctx.translate(x+k*(12.4+(PT-1)*6+i*.9),by-15-(PT-1)*3+i*2.7*PT);ctx.rotate(k*(.12+i*.06));ctx.fillStyle=i%2?STEEL2:STEEL;ctx.strokeStyle=OL;ctx.lineWidth=1.2;
      ctx.beginPath();ctx.roundRect(-5.4*PT,-1.9*PT,10.8*PT,3.8*PT,1.2);fs();if(i===0||PT>1){glow(()=>{ctx.strokeStyle=GOLD;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-4.8*PT,-1.2*PT);ctx.lineTo(4.8*PT,-1.2*PT);ctx.stroke();});}ctx.restore();}
    ctx.lineWidth=1.5;ctx.strokeStyle=OL;}
  else if(BERS){
    // leather harness: a vest, crossed straps with studs
    ctx.fillStyle=WV.leather;ctx.beginPath();ctx.moveTo(x-7.4,by-14.5);ctx.lineTo(x+7.4,by-14.5);ctx.lineTo(x+7.6,hip+1);ctx.lineTo(x-7.6,hip+1);ctx.closePath();fs();
    ctx.fillStyle=L.skin;ctx.beginPath();ctx.moveTo(x-3,by-14.5);ctx.lineTo(x+3,by-14.5);ctx.lineTo(x,by-7);ctx.closePath();ctx.fill();
    ctx.strokeStyle='#2a1a10';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-7,by-14);ctx.lineTo(x+6.6,by-2);ctx.moveTo(x+7,by-14);ctx.lineTo(x-6.6,by-2);ctx.stroke();
    ctx.fillStyle='#c8ccd4';for(const [a,b] of [[-3.6,-11],[3.6,-11],[0,-8],[-3.4,-5],[3.4,-5]]){ctx.beginPath();ctx.arc(x+a,by+b,.75,0,7);ctx.fill();}
    // a ragged cloth kilt below a wide studded belt
    for(let i=0;i<5;i++){const u=-6+i*3,sw2=sway*.2*(i%2?1:-1);ctx.fillStyle=i%2?RED:'#5a140e';ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+u-1.6,by);ctx.lineTo(x+u+1.6,by);ctx.lineTo(x+u+1.2+sw2,hip+1.4+(i%2?.6:0));ctx.lineTo(x+u+sw2,hip+.4+(i%2?.6:0));ctx.lineTo(x+u-1.2+sw2,hip+1.4+(i%2?.6:0));ctx.closePath();fs();}
    ctx.fillStyle='#3a2416';ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(x-8,by-3.4,16,4,1.2);fs();
    ctx.fillStyle='#c8ccd4';for(const a of [-6,-3,3,6]){ctx.beginPath();ctx.arc(x+a,by-1.4,.7,0,7);ctx.fill();}
    ctx.fillStyle=WV.iron;ctx.beginPath();ctx.arc(x,by-1.4,2.4,0,7);fs();ctx.fillStyle='#e0d8c8';ctx.beginPath();ctx.arc(x,by-1.4,.9,0,7);ctx.fill();
    // lopsided shoulders: a big spiked iron guard on one side, a fur pelt over the other
    {const k=-f;ctx.save();ctx.translate(x+k*10.8,by-12.4);ctx.rotate(k*.4);ctx.fillStyle=WV.iron;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(0,0,7,4.8,0,0,7);fs();
      ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.ellipse(-k*2,-1.6,2.4,1,0,0,7);ctx.fill();
      ctx.fillStyle='#e8e0d0';ctx.strokeStyle=OL;ctx.lineWidth=1;for(const [sx2,h,lean] of [[-4,6,-.6],[0,9,0],[4,6,.6]]){ctx.beginPath();ctx.moveTo(sx2-1.8,-3.6);ctx.lineTo(sx2+lean*3+k*.8,-3.6-h);ctx.lineTo(sx2+1.8,-3.6);ctx.closePath();fs();}ctx.restore();}
    {const k=f;ctx.fillStyle=WV.fur;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x-k*2,by-16);for(let i=0;i<=8;i++){const u=i/8,ang=-1.2+u*2.4;ctx.lineTo(x+k*(7+Math.cos(ang)*6.5)+(i%2?k*1.6:0),by-11+Math.sin(ang)*6+(i%2?1:0));}ctx.lineTo(x+k*3,by-6);ctx.closePath();fs();
      ctx.fillStyle='rgba(255,230,190,.22)';ctx.beginPath();ctx.ellipse(x+k*8,by-14,3,1.2,0,0,7);ctx.fill();}
    ctx.lineWidth=1.5;ctx.strokeStyle=OL;}
  else if(RUNE){
    // a fitted blue battle coat with front panels to the knees, a glowing hem
    ctx.fillStyle=WV.coat;ctx.beginPath();ctx.moveTo(x-7.8,by-14.8);ctx.lineTo(x+7.8,by-14.8);ctx.lineTo(x+8,hip+1);ctx.lineTo(x-8,hip+1);ctx.closePath();fs();
    for(const k of [-1,1]){ctx.fillStyle=WV.coat;ctx.beginPath();ctx.moveTo(x+k*2.4,hip);ctx.lineTo(x+k*8,hip);ctx.lineTo(x+k*8.6+sway*.3,y-8.6);ctx.lineTo(x+k*3.2+sway*.3,y-7.6);ctx.closePath();fs();
      glow(()=>{ctx.strokeStyle=GOLD;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+k*8.6+sway*.3,y-3.8);ctx.lineTo(x+k*3.2+sway*.3,y-2.8);ctx.lineTo(x+k*2.4,hip+.4);ctx.stroke();});ctx.strokeStyle=OL;}
    // a narrow V breastplate with a glowing rune line, and a glowing sash
    ctx.fillStyle=STEEL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x-5,by-14.6);ctx.lineTo(x+5,by-14.6);ctx.lineTo(x,by-3.2);ctx.closePath();fs();
    glow(()=>{ctx.strokeStyle=GOLD;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x,by-12.6);ctx.lineTo(x,by-5.4);ctx.moveTo(x-1.6,by-9.6);ctx.lineTo(x,by-8);ctx.lineTo(x+1.6,by-9.6);ctx.stroke();
      ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-f*7.4,by-13.6);ctx.lineTo(x+f*7.6,by-.6);ctx.stroke();});
    ctx.fillStyle='#1a2440';ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(x-7.8,by-2.2,15.6,2.6,1);fs();
    // a tall pointed collar, and blade-shaped shoulder guards sweeping up and out
    for(const k of [-1,1]){ctx.fillStyle=WV.coat;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x+k*3,by-15.4);ctx.lineTo(x+k*8.4,by-23);ctx.lineTo(x+k*7.4,by-14.6);ctx.closePath();fs();
      ctx.fillStyle=STEEL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x+k*6,by-15);ctx.quadraticCurveTo(x+k*12,by-17.5,x+k*17.5,by-21);ctx.quadraticCurveTo(x+k*15,by-14,x+k*11.6,by-9.6);ctx.quadraticCurveTo(x+k*8.2,by-11,x+k*6,by-15);ctx.closePath();fs();
      glow(()=>{ctx.strokeStyle=GOLD;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x+k*7.6,by-15.6);ctx.quadraticCurveTo(x+k*12.4,by-17.6,x+k*17,by-20.6);ctx.stroke();});ctx.strokeStyle=OL;}
    ctx.lineWidth=1.5;ctx.strokeStyle=OL;}
  else if(KN){
    // breastplate with a soft shine and a gold ember crest
    ctx.fillStyle=STEEL;ctx.beginPath();ctx.moveTo(x-7.2,by-14.5);ctx.lineTo(x+7.2,by-14.5);ctx.lineTo(x+6.6,by-4.5);ctx.quadraticCurveTo(x,by-1.8,x-6.6,by-4.5);ctx.closePath();fs();
    ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(x-f*3,by-11,1.6,3.4,f*.2,0,7);ctx.fill();
    ctx.fillStyle=GOLD;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,by-12.6);ctx.quadraticCurveTo(x+2.8,by-9.6,x+1.6,by-7.2);ctx.quadraticCurveTo(x,by-6,x-1.6,by-7.2);ctx.quadraticCurveTo(x-2.8,by-9.6,x,by-12.6);ctx.closePath();fs();
    ctx.fillStyle=RED;ctx.beginPath();ctx.ellipse(x,by-8.4,.9,1.4,0,0,7);ctx.fill();
    // the red tabard with a gold border, to the boot tops (v1.69.2: the boots show)
    ctx.fillStyle=RED;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-4.6,by-3);ctx.lineTo(x+4.6,by-3);ctx.lineTo(x+4+sway*.25,by+1.6);ctx.lineTo(x,by+2.8);ctx.lineTo(x-4+sway*.25,by+1.6);ctx.closePath();fs();
    glow(()=>{ctx.strokeStyle=GOLD;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x-3.4,by-1.6);ctx.lineTo(x-3+sway*.25,by+1);ctx.lineTo(x,by+2);ctx.lineTo(x+3+sway*.25,by+1);ctx.lineTo(x+3.4,by-1.6);ctx.stroke();});
    // Bulwark: steel plates over the hips beside the tabard
    if(WV.skirt){ctx.fillStyle=STEEL;ctx.strokeStyle=OL;ctx.lineWidth=1.1;for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(x+k*4.8,by-1.8);ctx.lineTo(x+k*8.4,by-1);ctx.lineTo(x+k*8.8,hip+4.2);ctx.lineTo(x+k*5,hip+4.8);ctx.closePath();fs();
      ctx.strokeStyle=GOLD;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x+k*8.6,hip+3.4);ctx.lineTo(x+k*5.1,hip+4);ctx.stroke();ctx.strokeStyle=OL;}}
    ctx.fillStyle=WV.crest;ctx.strokeStyle=OL;ctx.lineWidth=.9;ctx.save();if(WV.glow){ctx.shadowColor=WV.trim;ctx.shadowBlur=7;}ctx.translate(x+sway*.12,by+.4);ctx.scale(.7,.7);ctx.beginPath();ctx.moveTo(0,-3.2);ctx.quadraticCurveTo(2.4,-.6,1.4,1.6);ctx.quadraticCurveTo(0,2.6,-1.4,1.6);ctx.quadraticCurveTo(-2.4,-.6,0,-3.2);ctx.closePath();fs();
    ctx.fillStyle='#ffe9a0';ctx.beginPath();ctx.ellipse(0,.6,.7,1.1,0,0,7);ctx.fill();ctx.restore();
    belt('#4a2e1a',by-2.4);
    // steel neck guard
    if(WV.fur){ctx.fillStyle='#6a4a30';ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();for(let i=0;i<=10;i++){const u=i/10,xx=x-10+u*20,yy=by-15.5+Math.sin(u*Math.PI)*-1.5+(i%2?1.6:0);ctx.lineTo(xx,yy);}
      ctx.lineTo(x+8,by-13);ctx.quadraticCurveTo(x,by-11.5,x-8,by-13);ctx.closePath();fs();ctx.fillStyle='rgba(255,230,190,.25)';ctx.beginPath();ctx.ellipse(x-3,by-15,3,1,0,0,7);ctx.fill();}
    else{ctx.fillStyle=STEEL2;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(x-4.4,by-17.2,8.8,3.4,1.6);fs();}
    // big two-layer shoulder guards with red trim and rivets
    for(const k of [-1,1]){const pz=WV.pz||1,px=x+k*(pz<1?9.6:10.6+(pz-1)*7),py=pz<1?by-11.2:by-12-(pz-1)*3; /* (v1.68.0) the Warden's slimmer guards (pz<1) */ctx.save();ctx.translate(px,py);ctx.rotate(k*.38);ctx.scale(pz,pz);
      ctx.fillStyle=STEEL2;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(k*1,3.4,6.6,3.6,0,0,7);fs();
      ctx.fillStyle=STEEL;ctx.beginPath();ctx.moveTo(-6.8,1.4);ctx.quadraticCurveTo(-6.6,-4.6,0,-5.2);ctx.quadraticCurveTo(6.6,-4.6,6.8,1.4);ctx.quadraticCurveTo(0,3.4,-6.8,1.4);ctx.closePath();fs();
      glow(()=>{ctx.strokeStyle=GOLD;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-6.2,1);ctx.quadraticCurveTo(0,2.8,6.2,1);ctx.stroke();
        if(WV.glow){ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-3,-2.6);ctx.lineTo(-1,-.6);ctx.lineTo(1,-2.6);ctx.lineTo(3,-.6);ctx.stroke();}});
      ctx.fillStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.ellipse(-k*1.8,-2.6,2.2,1,k*-.3,0,7);ctx.fill();
      if(WV.spikes){ctx.fillStyle='#d8d0c0';ctx.strokeStyle=OL;ctx.lineWidth=1;for(const [sx2,h] of [[-3.6,4.6],[0,6.8],[3.6,4.6]]){ctx.beginPath();ctx.moveTo(sx2-1.5,-4.2);ctx.lineTo(sx2+k*.6,-4.2-h);ctx.lineTo(sx2+1.5,-4.2);ctx.closePath();fs();}}
      else{ctx.fillStyle=WV.glow?'#2a4a7a':RED;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-1.4,-5);ctx.lineTo(0,-7.6);ctx.lineTo(1.4,-5);ctx.closePath();fs();}ctx.restore();}
    ctx.lineWidth=1.5;ctx.strokeStyle=OL;}
  else if(out==='warden'&&!AK){ctx.fillStyle='#b9c0ca';ctx.beginPath();ctx.moveTo(x-6.5,by-14);ctx.lineTo(x+6.5,by-14);ctx.lineTo(x+6,by-5);ctx.quadraticCurveTo(x,by-2.5,x-6,by-5);ctx.closePath();fs();
    ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,by-13);ctx.lineTo(x,by-4);ctx.stroke();
    ctx.fillStyle='#6a707c';for(const [a,b] of [[-4.5,-12],[4.5,-12],[-4,-6.5],[4,-6.5]]){ctx.beginPath();ctx.arc(x+a,by+b,.8,0,7);ctx.fill();}
    belt(D.belt,by-1);ctx.fillStyle='#9a2e24';ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-3.5,by+.5);ctx.lineTo(x+3.5,by+.5);ctx.lineTo(x+2.5,hip+1);ctx.lineTo(x-2.5,hip+1);ctx.closePath();fs();
    ctx.fillStyle='#d8dde6';ctx.lineWidth=1.5;for(const k of [-1,1]){ctx.beginPath();ctx.ellipse(x+k*8.4,by-13,4.6,3.6,k*.35,0,7);fs();}}
  else if(AK)outfitPart(AK,'torso',{x,y,by,hip,f,bk,sway,bw,OL,fs,top,dark,lite,skin:L.skin});
  else if(out==='arcanist'){ctx.strokeStyle=D.trim;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-10,y-3.2);ctx.quadraticCurveTo(x,y-.2,x+10,y-3.2);ctx.stroke();
    ctx.fillStyle=lite;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-4.5,by-15.5);ctx.lineTo(x,by-11);ctx.lineTo(x+4.5,by-15.5);ctx.closePath();fs();
    ctx.strokeStyle=D.trim;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(x-7,by-3);ctx.quadraticCurveTo(x,by-1,x+7.4,by-3);ctx.stroke();
    ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x+f*3,by-2);ctx.lineTo(x+f*4,by+6+sway*.5);ctx.moveTo(x+f*4.6,by-2);ctx.lineTo(x+f*6,by+5+sway*.5);ctx.stroke();
    ctx.fillStyle='#fff6c0';ctx.save();ctx.translate(x,by-8);ctx.beginPath();for(let i=0;i<10;i++){const r=i%2?1:2.6,a=-Math.PI/2+i*Math.PI/5;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ctx.fill();ctx.restore();}
  else if(out==='cleric'){ctx.fillStyle=body;ctx.strokeStyle=OL;ctx.lineWidth=1.1;for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(x+k*2,by-15);ctx.lineTo(x+k*5,by-15);ctx.lineTo(x+k*5.6,y-3);ctx.lineTo(x+k*2.6,y-2.5);ctx.closePath();fs();
      ctx.fillStyle=D.trim;ctx.fillRect(x+k*4.1-1.6,y-5.5,3.2,1.6);ctx.fillStyle=body;}
    ctx.fillStyle='#c8463a';ctx.fillRect(x-1,by-12,2,7);ctx.fillRect(x-3,by-10,6,2);
    ctx.strokeStyle=D.trim;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-10,y-3.2);ctx.quadraticCurveTo(x,y-.2,x+10,y-3.2);ctx.stroke();
    ctx.strokeStyle=D.belt;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x-7,by-2.5);ctx.quadraticCurveTo(x,by-1,x+7,by-2.5);ctx.moveTo(x-f*3,by-2);ctx.lineTo(x-f*3.6,by+5);ctx.stroke();}
  else if(out==='ranger'){ctx.fillStyle='#7a5432';ctx.strokeStyle=OL;ctx.lineWidth=1.2;for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(x+k*1.6,by-14);ctx.lineTo(x+k*7.6,by-12.5);ctx.lineTo(x+k*7.4,by-2);ctx.lineTo(x+k*1.8,by-2);ctx.closePath();fs();}
    ctx.strokeStyle='#e8d0a0';ctx.lineWidth=.8;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(x-1.8,by-12+i*3);ctx.lineTo(x+1.8,by-10.5+i*3);ctx.stroke();}
    ctx.strokeStyle='#5a3a22';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(x-f*7,by-14);ctx.lineTo(x+f*6,by-1);ctx.stroke();
    belt(D.belt,by-1);ctx.fillStyle='#8a909c';ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x+f*5-1,by-.5,2,6,.8);fs();}
  else if(out==='shade'){ctx.strokeStyle='#2a2436';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(x-6.5,by-14);ctx.lineTo(x+6,by-3);ctx.moveTo(x+6.5,by-14);ctx.lineTo(x-6,by-3);ctx.stroke();
    ctx.strokeStyle=D.trim;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x-6.5,by-14);ctx.lineTo(x+6,by-3);ctx.stroke();
    belt(D.belt,by-1);
    // the second dagger in its sheath on the hip
    ctx.save();ctx.translate(x-f*6.5,by+1);ctx.rotate(-f*.5);ctx.fillStyle='#2e2a38';ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(-1.6,0,3.2,9,1.2);fs();
    ctx.fillStyle='#9a8ad8';ctx.beginPath();ctx.roundRect(-2.6,-1.4,5.2,1.6,.6);fs();ctx.fillStyle='#2e2a38';ctx.beginPath();ctx.roundRect(-1,-5,2,3.8,.8);fs();ctx.restore();
    // scarf round the neck, its tail streaming behind
    ctx.fillStyle='#6a5a9a';ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(x-6.5,by-17,13,4.2,2);fs();
    if(!bk){ctx.beginPath();ctx.moveTo(x-f*4,by-15);ctx.quadraticCurveTo(x-f*10,by-14+sway*.4,x-f*14+sway,by-9);ctx.lineTo(x-f*12+sway,by-7);ctx.quadraticCurveTo(x-f*8,by-11,x-f*2,by-13);ctx.closePath();fs();}}
  else{ // novice and townsfolk: tunic with a collar, belt and a pouch
    ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.moveTo(x-4,by-15.5);ctx.lineTo(x,by-11.5);ctx.lineTo(x+4,by-15.5);ctx.closePath();ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x,by-11.5);ctx.lineTo(x,by-4);ctx.stroke();
    belt(D.belt,by-1.5);ctx.fillStyle='#8a5a2b';ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(x+f*4.2-2.2,by-.5,4.4,4,1.2);fs();}
  /* (v1.71.10) a hero in its job's own outfit shows that outfit: worn body armour still counts (its stats), it is just not
     drawn over the design */
  if(opt.armor&&!AK&&!WV)drawArmor(x,by-1,f,bk,opt.armor,OL);
  ctx.restore();
  const JBSIT=opt.sit&&opt.sitPose&&!opt.ride&&!bk&&typeof drawSitFront==='function'&&!window.SIT_OLD; // (v2.3.648) sitting: the outfit piece goes over the crossed legs, cut off just under the belt
  if(typeof jobBody==='function'&&!JBSIT)jobBody(opt.cls,x,y,by,f,bk); // (v2.3.644) each job's signature outfit piece (js/jobbody.js)
  if(opt.sit&&opt.sitPose&&!opt.ride&&!bk&&typeof drawSitFront==='function'&&!window.SIT_OLD)drawSitFront(x,y,f,opt.sitPose,robe?top:(WV&&WV.pant)||(AK&&AK.pant)||D.pant,(SHO?SHO.col:WV?WV.boot:AK&&AK.boot?AK.boot:D.boot));
  if(JBSIT&&typeof jobBody==='function'){ctx.save();ctx.beginPath();ctx.rect(x-60,by-60,120,68.5);ctx.clip();jobBody(opt.cls,x,y,by,f,bk);ctx.restore();}
  arm(-backArm);
  if(SW&&WV.master){for(const k of [-1,1]){ctx.save();ctx.translate(x+k*9.4*bw,by-11);ctx.rotate(k*.35);ctx.fillStyle=WV.leather;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(0,0,4.6,3,0,Math.PI,0);ctx.lineTo(4.6,.8);ctx.quadraticCurveTo(0,2.2,-4.6,.8);ctx.closePath();fs();
    glow(()=>{ctx.strokeStyle=WV.metal;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(0,0,4.6,3,0,Math.PI,0);ctx.stroke();});ctx.restore();}}
  if(WZ&&WV.panel&&!bk){ctx.fillStyle=WV.panel;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x-3,by-1);ctx.lineTo(x+3,by-1);ctx.lineTo(x+4.4,y-2.4);ctx.lineTo(x-4.4,y-2.4);ctx.closePath();ctx.fill();ctx.stroke();
    glow(()=>{ctx.strokeStyle=WV.trim;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x-2.6,by);ctx.lineTo(x-3.8,y-3);ctx.moveTo(x+2.6,by);ctx.lineTo(x+3.8,y-3);ctx.stroke();ctx.fillStyle=WV.trim;ctx.beginPath();ctx.moveTo(x,by+1.5);ctx.lineTo(x+1.4,by+3.4);ctx.lineTo(x,by+5.3);ctx.lineTo(x-1.4,by+3.4);ctx.closePath();ctx.fill();});}
  if(WZ&&WV.layered){const R2=13.6*bw,H2=by-1.6;ctx.fillStyle=WV.under;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-7,by-11);ctx.quadraticCurveTo(x-R2,by-11,x-R2,H2-1);
    for(let i=1;i<8;i++){const u=i/8;ctx.lineTo(x-R2+u*2*R2,H2+(i%2?1.8:0)+Math.sin(u*Math.PI)*1.2+(walk?Math.sin(now*9+i)*.5:0));}ctx.lineTo(x+R2,H2-1);ctx.quadraticCurveTo(x+R2,by-11,x+7,by-11);ctx.closePath();ctx.fill();ctx.stroke();
    glow(()=>{ctx.strokeStyle=WV.trim;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-R2+1,H2-.4);ctx.quadraticCurveTo(x,H2+2.8,x+R2-1,H2-.4);ctx.stroke();});}
  if((SW||WZ)&&!WV.archer&&!WV.hunter&&!WV.sniper&&!WV.marksman){const T0=by-11,H0=by-4.2+(walk?Math.abs(wk)*.7:0),R=12.6*bw,rp=walk?.6:.15;ctx.fillStyle=WV.capelet||WV.cape;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-6,T0);ctx.quadraticCurveTo(x-R,T0,x-R,H0-1);
    for(let i=1;i<8;i++){const u=i/8;ctx.lineTo(x-R+u*2*R,H0+(i%2?1.6:0)+Math.sin(u*Math.PI)*1.2+Math.sin(now*(walk?9:2.5)+i)*rp);}ctx.lineTo(x+R,H0-1);ctx.quadraticCurveTo(x+R,T0,x+6,T0);ctx.closePath();fs();
    ctx.strokeStyle=WV.trim;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x-R+1,H0-.6);ctx.quadraticCurveTo(x,H0+2.6,x+R-1,H0-.6);ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(x-f*6,H0-3.4,3,1.1,0,0,7);ctx.fill();
    /* (v2.0.8) the Falconer: a row of feathers along the capelet's hem, and a leather perch pad on the far shoulder */
    if(WV.feather){ctx.strokeStyle=WV.feather;ctx.lineWidth=1;for(let i=0;i<7;i++){const u=i/6,fx2=x-R+3.5+u*(2*R-7),fy2=H0-1.2+Math.sin(u*Math.PI)*1.1;
        ctx.beginPath();ctx.moveTo(fx2-1.6,fy2-2.2);ctx.lineTo(fx2,fy2);ctx.lineTo(fx2+1.6,fy2-2.2);ctx.stroke();}}
    if(WV.pad){const px=x-f*(R-.5),py=T0+2.6;ctx.fillStyle=WV.pad;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(px,py,5,3.2,-f*.4,0,7);fs();
      ctx.strokeStyle=WV.trim;ctx.lineWidth=.9;ctx.beginPath();ctx.ellipse(px,py,3.4,1.9,-f*.4,0,7);ctx.stroke();}
    if(!bk){ctx.fillStyle=WV.metal;ctx.strokeStyle=OL;ctx.lineWidth=.9;ctx.beginPath();ctx.arc(x+f*2,H0-1,1.7,0,7);fs();}}
  // ---- head (same size and place as before so hats and face gear still fit) ----
  ctx.lineWidth=1.5;ctx.strokeStyle=OL;ctx.fillStyle=L.skin;ctx.beginPath();ctx.roundRect(x-2.6,by-18.5,5.2,4,1.5);fs();scarfWrap();
  if(bk){backLayer();ctx.fillStyle=hair;ctx.strokeStyle=OL;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x,hy,12.8,12.3,0,0,7);fs();
    ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=1.2;for(const k of [-7,-2.5,2.5,7]){ctx.beginPath();ctx.moveTo(x+k*.5,hy-10);ctx.quadraticCurveTo(x+k*1.15,hy,x+k,hy+10);ctx.stroke();}
    ctx.strokeStyle=OL;ctx.lineWidth=1.5;if(st===2){ctx.fillStyle=hair;ctx.beginPath();ctx.ellipse(x,hy+10+Math.sin(now*4+sd)*.8,4.5,9.5,0,0,7);fs();}}
  else{ctx.fillStyle=L.skin;ctx.beginPath();ctx.ellipse(x,hy,12.5,12,0,0,7);fs();}
  if(!bk){const ex=x+f*2.6,ey=hy+2.5,blink=typeof HA!=='undefined'&&HA.eyes?HA.eyes<0:((now+sd)%4.2)<.12;
    for(const k of [-1,1]){const cx=ex+k*4.8,far=k===-sf,w=far?2:2.5;
      if(HERO_DOWN){ctx.strokeStyle=OL;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(cx,ey-1,2.6,Math.PI*.12,Math.PI*.88);ctx.stroke();continue;}
      if(opt.sit||blink){ctx.strokeStyle=OL;ctx.lineWidth=1.4;ctx.beginPath();if(opt.sit)ctx.arc(cx,ey+1,2.3,Math.PI*1.15,Math.PI*1.85);else{ctx.moveTo(cx-w,ey);ctx.lineTo(cx+w,ey);}ctx.stroke();continue;}
      ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(cx,ey,w+.6,4,0,0,7);ctx.fill();
      ctx.fillStyle=L.eye;ctx.beginPath();ctx.ellipse(cx+f*.4,ey+.5,w,3.6,0,0,7);ctx.fill();
      ctx.fillStyle='#14100c';ctx.beginPath();ctx.ellipse(cx+f*.5,ey+1,w*.5,1.9,0,0,7);ctx.fill();
      ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(cx-.6,ey-1.2,1.1,0,7);ctx.fill();ctx.beginPath();ctx.arc(cx+1,ey+2,.5,0,7);ctx.fill();
      ctx.strokeStyle=OL;ctx.lineWidth=(L.body|0)===1||(L.body|0)===3?2.3:1.6;ctx.beginPath();ctx.moveTo(cx-w-.8,ey-3.4);ctx.quadraticCurveTo(cx,ey-4.8,cx+w+.8,ey-3.4);ctx.stroke();
      if(HERO2_HI){ctx.strokeStyle=OL;ctx.lineWidth=.7;const o=k===sf?1:-1;ctx.beginPath();ctx.moveTo(cx+o*(w+.5),ey-3.1);ctx.lineTo(cx+o*(w+1.7),ey-4.3);ctx.moveTo(cx+o*(w+.2),ey-2);ctx.lineTo(cx+o*(w+1.4),ey-2.6);ctx.stroke();
        ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(cx+f*.6,ey+2.1,w*.55,.55,0,0,7);ctx.fill();}
      if((L.body|0)===2||(L.body|0)===4){const o=k===sf?1:-1;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(cx+o*(w+.4),ey-2.6);ctx.lineTo(cx+o*(w+2),ey-4);ctx.moveTo(cx+o*(w+.6),ey-1.4);ctx.lineTo(cx+o*(w+2.3),ey-2.2);ctx.stroke();}}
    ctx.fillStyle='rgba(240,120,120,.35)';for(const k of [-1,1]){ctx.beginPath();ctx.ellipse(ex+k*6.5,hy+6.5,2.2,1.2,0,0,7);ctx.fill();}
    ctx.strokeStyle='#7a3a2a';ctx.lineWidth=1.1;ctx.beginPath();if(HERO_DOWN)ctx.arc(ex,hy+8.6,1.4,Math.PI+.35,-.35);else ctx.arc(ex,hy+7,1.4,.2,Math.PI-.2);ctx.stroke();
    // fringe: zig-zag bangs swept to the facing side (Short: a neat, even fringe)
    ctx.fillStyle=hair;ctx.strokeStyle=OL;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x-13,hy+2);
    if(st===7){ctx.lineTo(x-12,hy-4);ctx.quadraticCurveTo(x+f*2,hy-6.5,x+12,hy-4);}
    else{const sw=f*1.5;for(let i=0;i<5;i++){const px=x-13+i*5.2;ctx.lineTo(px+2.6+sw,hy-(i%2?2:5)+(st===4?1:0));ctx.lineTo(px+5.2,hy-6.5);}}
    ctx.lineTo(x+13,hy+2);ctx.arc(x,hy-1,13.2,0.15,Math.PI-0.15,true);ctx.closePath();fs();}
  if(st===0)for(let i=-2;i<=2;i++){const px=x+i*5;ctx.beginPath();ctx.moveTo(px-3.5,hy-11+Math.abs(i));ctx.lineTo(px+f*2+i*1.5,hy-18-(i%2?0:2)+Math.abs(i)*1.5);ctx.lineTo(px+3.5,hy-11+Math.abs(i));ctx.closePath();fs();}
  if(st===5)for(let i=-1;i<=1;i++){ctx.beginPath();ctx.arc(x+i*6,hy-12+Math.abs(i)*2,4.5,0,7);fs();}
  // (v1.52.5) Top bun, Mohawk, Side sweep
  if(st===8){ctx.beginPath();ctx.arc(x-f*1,hy-15.5,5.8,0,7);fs();ctx.fillStyle='#e04a6a';ctx.beginPath();ctx.ellipse(x-f*1,hy-10.6,4,1.4,0,0,7);fs();ctx.fillStyle=hair;}
  if(st===9)for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(x+i*4-2.6,hy-11.5);ctx.lineTo(x+i*4+f*1.5,hy-22+Math.abs(i)*3);ctx.lineTo(x+i*4+2.6,hy-11.5);ctx.closePath();fs();}
  if(st===10&&!bk){ctx.beginPath();ctx.moveTo(x-f*13.4,hy-4);ctx.quadraticCurveTo(x+f*3,hy-11,x+f*13.6,hy+7);ctx.lineTo(x+f*9,hy+3.5);ctx.quadraticCurveTo(x-f*1,hy-3,x-f*13,hy+1);ctx.closePath();fs();}
  if(!bk&&(st===1||st===3||st===4||st===11))for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(x+k*12.5,hy-3);ctx.quadraticCurveTo(x+k*14,hy+4,x+k*11,hy+(st===4?9:11));ctx.lineTo(x+k*10.5,hy);ctx.closePath();fs();}
  // Braid: one plait over the shoulder on the side away from the viewer's facing
  if(st===6&&!bk){const bx=x-f*10;for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(bx+f*i*.6+Math.sin(now*3+i)*.4,hy+4+i*4.2,3.6-i*.3,2.8,0,0,7);fs();}
    ctx.fillStyle='#e04a6a';ctx.beginPath();ctx.arc(bx+f*2.4,hy+20,1.8,0,7);fs();ctx.fillStyle=hair;}
  if(st===7&&!bk){ctx.beginPath();ctx.moveTo(x+f*12.5,hy-3);ctx.quadraticCurveTo(x+f*13.4,hy+2,x+f*11.6,hy+4);ctx.lineTo(x+f*10.8,hy-1);ctx.closePath();fs();}
  if(st===2||st===3){ctx.fillStyle='#e04a6a';for(const k of st===3?[-1,1]:[bk?0:-f]){ctx.beginPath();ctx.arc(x+k*12,hy+(bk&&st===2?2:-5),2.2,0,7);fs();}}
  if(HERO2_HI){ctx.save();ctx.beginPath();ctx.ellipse(x,hy-1,13.2,13,0,Math.PI,0);ctx.clip();
    ctx.strokeStyle='rgba(0,0,0,.22)';ctx.lineWidth=.55;for(let i=-4;i<=4;i++){ctx.beginPath();ctx.moveTo(x+i*2.6,hy-13.5);ctx.quadraticCurveTo(x+i*3.2+f*1.5,hy-8,x+i*3.1+f*.8,hy-3);ctx.stroke();}
    ctx.strokeStyle='rgba(255,255,255,.42)';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x-f*1.5,hy+3,12.2,Math.PI*1.18,Math.PI*1.52);ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(x-f*1.5,hy+3,10.4,Math.PI*1.22,Math.PI*1.45);ctx.stroke();ctx.restore();}
  else{ctx.fillStyle='rgba(255,255,255,.22)';ctx.beginPath();ctx.ellipse(x-f*4,hy-9,4,1.5,-f*.3,0,7);ctx.fill();}
  if(!bk&&(opt.fc||opt.mo)&&typeof drawFaceGear==='function')drawFaceGear(opt.fc,opt.mo,x,hy+0,sf);
  if(SW&&WV.master&&!opt.hat){const cx2=x-f*10.5,cy2=hy-6;ctx.save();ctx.translate(cx2,cy2);ctx.rotate(-f*.7+Math.sin(now*2.6)*.05);ctx.strokeStyle=OL;ctx.lineWidth=.9;
    ctx.fillStyle='#ffffff';ctx.beginPath();ctx.ellipse(0,-5,2.2,5.4,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle=WV.featherTip;ctx.beginPath();ctx.ellipse(0,-8.4,1.6,2,0,0,7);ctx.fill();
    ctx.strokeStyle=WV.metal;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(0,-1);ctx.lineTo(0,-9.6);ctx.stroke();ctx.fillStyle=WV.metal;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(0,0,2.4,1.5,0,0,7);ctx.fill();ctx.stroke();ctx.restore();}
  if(WV&&WV.mask&&!bk){ctx.save();ctx.beginPath();ctx.ellipse(x,hy,12.5,12,0,0,7);ctx.clip();ctx.fillStyle=WV.mask;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-14,hy+6.4);ctx.quadraticCurveTo(x+f*2,hy+5,x+14,hy+6.4);ctx.lineTo(x+14,hy+14);ctx.lineTo(x-14,hy+14);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
  if(WV&&WV.hoodUp&&!opt.hat){ctx.fillStyle=WV.cape;ctx.strokeStyle=OL;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x,hy-1.5,15.2,15,0,0,7);if(!bk)ctx.ellipse(x+f*1.2,hy+2.8,10.8,10.6,0,0,7);ctx.fill('evenodd');ctx.stroke();
    ctx.beginPath();ctx.moveTo(x-f*8,hy-12);ctx.quadraticCurveTo(x-f*17,hy-15+Math.sin(now*3)*.5,x-f*20,hy-8+Math.sin(now*3)*.6);ctx.quadraticCurveTo(x-f*14,hy-7,x-f*12,hy-4);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle=WV.trim;ctx.lineWidth=1;if(!bk){ctx.beginPath();ctx.ellipse(x+f*1.2,hy+2.8,11.6,11.4,0,Math.PI*1.08,Math.PI*1.92);ctx.stroke();}}
  if(WV&&WV.hat&&!opt.hat){const tilt=-f*.12;ctx.save();ctx.translate(x,hy-6);ctx.rotate(tilt);ctx.strokeStyle=OL;ctx.lineWidth=1.4;
    /* the feather first, sweeping back */ctx.fillStyle=WV.hatFeather;ctx.beginPath();ctx.moveTo(-f*3,-3);ctx.quadraticCurveTo(-f*12,-14+Math.sin(now*3)*.6,-f*19,-12+Math.sin(now*3)*.8);ctx.quadraticCurveTo(-f*12,-9,-f*2,-1);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle=WV.hat;ctx.beginPath();ctx.moveTo(-14,1.5);ctx.quadraticCurveTo(-12,-8,-f*1,-11);ctx.quadraticCurveTo(-f*8,-14,-f*15,-16);ctx.quadraticCurveTo(f*6,-12,14,1.5);ctx.quadraticCurveTo(0,4.5,-14,1.5);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle=WV.hatBand||WV.leather;ctx.beginPath();ctx.moveTo(-13.2,.2);ctx.quadraticCurveTo(0,3.4,13.2,.2);ctx.lineTo(12.6,-2.2);ctx.quadraticCurveTo(0,.8,-12.6,-2.2);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.22)';ctx.beginPath();ctx.ellipse(-f*3,-7,4,1.4,-f*.3,0,7);ctx.fill();ctx.restore();}
  if(!opt.hat&&typeof jobHead==='function')jobHead(opt.cls,x,hy,f,bk); // (v2.3.642) the calling's own headpiece (js/jobhead.js)
  if(opt.hat&&!(typeof hat2==='function'&&hat2(opt.hat,x,hy,f,bk,walk,G,sd)))hero2Hat(opt.hat,x,hy,sf,bk,walk,G,sd,!!opt.sit); // (v2.3.650) refitted hats first (js/hatfit2.js)
  return by;
}
/* (v2.3.315, user request) worn head gear that looks alive and fits the four ways a hero faces:
   - facing you (down-left / down-right): turned a little toward the side the hero faces
   - from behind (up-left / up-right): turned the other way and shaded, so you see the back of it rather than its front
   - walking: it settles a beat after the head (a small bounce), tips with each step and leans into the walk
   - standing: a slow, slight sway
   Works for every hat, whichever file draws it (drawHat and its wrappers). */
const HAT_BACK={c:null};
function hero2Hat(id,x,hy,f,bk,walk,G,sd,sit){
  const g=G||{bob:1},ph=walk?walk*12:0;
  const dy=walk?-Math.abs(Math.sin(ph-.9))*1.1*(g.bob||1)+.5:Math.sin(now*2.2+sd-1.1)*.25;
  const rot=(walk?Math.sin(ph-.5)*.07+(bk?f:-f)*.05:Math.sin(now*1.6+sd)*.02)+(bk?f*.04:-f*.05);
  const dx=(bk?-f*.7:f*.9)+(walk?Math.sin(ph-.5)*.5:0);
  const draw=()=>{ctx.translate(x+dx,hy+dy);ctx.rotate(rot);ctx.scale(1.35*(bk?.97:.98),1.35);ctx.translate(-x,-hy);drawHat(id,x,hy,bk?-f:f);};
  if(!bk||sit){ctx.save();draw();ctx.restore();return;}
  // from behind: draw it on its own little canvas, darken it there (only where the hat is), then put it on the hero
  try{const T=ctx.getTransform(),sc=Math.max(1,Math.hypot(T.a,T.b)),W=80,H=80,pw=Math.ceil(W*sc),phh=Math.ceil(H*sc);
    let c=HAT_BACK.c;if(!c){c=HAT_BACK.c=document.createElement('canvas');}if(c.width<pw||c.height<phh){c.width=Math.max(c.width,pw);c.height=Math.max(c.height,phh);}
    const g2=c.getContext('2d');g2.setTransform(1,0,0,1,0,0);g2.clearRect(0,0,c.width,c.height);
    const oc=ctx;ctx=g2;try{g2.setTransform(sc,0,0,sc,(W/2-x)*sc,(H*.7-hy)*sc);g2.save();draw();g2.restore();
      g2.setTransform(1,0,0,1,0,0);g2.globalCompositeOperation='source-atop';g2.fillStyle='rgba(28,20,40,.14)';g2.fillRect(0,0,pw,phh);
      const gr=g2.createLinearGradient(0,0,0,phh);gr.addColorStop(0,'rgba(255,255,255,.08)');gr.addColorStop(1,'rgba(0,0,0,.08)');g2.fillStyle=gr;g2.fillRect(0,0,pw,phh);g2.globalCompositeOperation='source-over';}
    finally{ctx=oc;}
    ctx.drawImage(c,0,0,pw,phh,x-W/2,hy-H*.7,W,H);}
  catch(e){ctx.save();draw();ctx.restore();}}
/* preview switch: loaded right after render.js so job looks (joblooks.js) and other wrappers sit on top of it.
   On by default (v1.15.0). ?hero2=0 / ?hero2=1 in the address is remembered on this device; only how this screen draws heroes changes. */
const HERO2_ON=(()=>{try{const m=/[?&]hero2=([01])/.exec(location.search);if(m)localStorage.setItem('embervale.hero2',m[1]);return localStorage.getItem('embervale.hero2')!=='0';}catch(e){return true;}})();
/* drawHuman becomes a switch between the classic and the new art, so wrappers loaded later (job looks) apply to
   both: the new art is used when the preview is on, or while a big portrait is drawn (HERO2_HI) */
const drawHumanClassic=drawHuman;
drawHuman=function(){return (HERO2_ON||HERO2_HI?drawHuman2:drawHumanClassic).apply(this,arguments);};

