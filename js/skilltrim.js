"use strict";
/* ================= fewer, fuller skills (v2.3.61, user request) =================
   Master jobs had 18-24 skills, and about one in four was a near-copy of another (two or three single-target attacks
   that differed only in numbers, the same "+DEF for 60s" at every tier). Each pair is now one skill: the kept skill
   takes the effect of the one merged into it, so nothing a build used is lost. Review list: the "Sigilheart skill trim"
   doc. Master jobs now have 15-18 skills.
     attacks      one button, both skills: when the merged skill's own cooldown is ready the button fires it (the bigger
                  one goes first), otherwise the kept one. The button cools down as fast as the quicker of the two.
     buffs        the kept buff also gives the merged one's effect, each on its own cooldown.
     passives     the kept passive also gives the merged one's bonus, at the kept passive's level.
   A merged skill only adds to jobs that had it before (Frailty only spreads Unmaking for a Voidcaller).
   Saved heroes: levels in removed skills come back as skill points, and their hotbar buttons move to the kept skill
   (skillTrimMigrate, once each load, does nothing the second time). */
const SKILL_TRIM={ // removed: kept
  lethaledge:'cleave',stalwart:'sunder',ironwill:'secondwind',shieldbash:'shieldcharge',bastion:'ironbody',
  flurry:'rendingblow',earthshatter:'rampage',stillmind:'bloodlust',retribution:'titanslam',lotusbloom:'fortress',
  heavenfist:'execution',bloodrage:'frenzy',
  swiftcast:'arcanefocus',mindspike:'emberbolt',timebolt:'glaciallance',manasurge:'haste',echobolt:'shadowlance',
  temporalflow:'stormmind',paradox:'lifedrain',voidpact:'eternity',unmaking:'frailty',
  aimedshot:'twinshot',doublenock:'owleye',deadlyarrow:'piercingshot',trueaim:'hawkeye',steadyhands:'predator',
  raptorstorm:'falconstrike',swiftstep:'eaglecall',snareshot:'thornsnare',killingshot:'headshot',perfectaim:'alphainstinct',
  stampede:'talonstorm',packhowl:'skydominion',
  renew:'mend',divineguard:'faith',palmstrike:'crusade',chiburst:'judgment',sacredbulwark:'holyaegis',innercalm:'insight',
  exorcism:'smite',hundredpalms:'solarjudgment',sacredward:'holyaegis',moments:'starfall',
  phantomedge:'backstab',umbralgrace:'shadowsense',shadowleap:'mortalcut',shadowwaltz:'fanofblades',venomarrow:'toxicfang',
  shadowexecute:'deathmark',thousandcuts:'deathmark',shadowtempest:'blightnova',
  runemastery:'luckycoin',runestrike:'runecleave',frostrune:'hammerquake',temperedge:'elementalavatar',runeburst:'worldrune',
  forgeheart:'forgefire'};
// buffs: both effects; snareshot: Thorn Snare already does it, nothing to add
const TRIM_BOTH=['ironwill','bastion','lotusbloom','bloodrage','manasurge','trueaim','swiftstep','packhowl','renew',
  'sacredbulwark','sacredward','temperedge','forgeheart'],TRIM_NONE=['snareshot'];
// which jobs had each removed skill (a merge only adds to those)
const TRIM_HAD={};for(const c in CLASSES){const s=CLASSES[c].skills;TRIM_HAD[c]=new Set(Array.isArray(s)?s:[]);}
const trimOk=id=>!!(P&&TRIM_HAD[P.cls]&&TRIM_HAD[P.cls].has(id)&&SKILLS[id]);
const trimFrom=kept=>Object.keys(SKILL_TRIM).filter(r=>SKILL_TRIM[r]===kept&&!TRIM_NONE.includes(r)&&SKILLS[r]);
const TRIM_CD={...Object.fromEntries(Object.keys(SKILLS).map(id=>[id,+SKILLS[id].cd||0]))}; // the cooldowns before the merge
const TRIM_RDY={}; // when each merged-in effect is ready again
const trimTh=()=>typeof LANG!=='undefined'&&LANG==='th';

// ---- 1. the trees, requirements, build guides and paths name the kept skill ----
{const sw=id=>SKILL_TRIM[id]||id,gone=id=>id in SKILL_TRIM;
  const fixList=a=>[...new Set(a.map(sw))];
  for(const c in CLASSES){const k=CLASSES[c];if(Array.isArray(k.skills))k.skills=fixList(k.skills);if(Array.isArray(k.own))k.own=fixList(k.own);}
  for(const T of [typeof JOB2!=='undefined'?JOB2:{},typeof JOB3!=='undefined'?JOB3:{}])for(const id in T)if(Array.isArray(T[id].skills))T[id].skills=fixList(T[id].skills);
  for(const T of [typeof BUILD_OF!=='undefined'?BUILD_OF:{},typeof BUILD2_OF!=='undefined'?BUILD2_OF:{},typeof BUILD3_OF!=='undefined'?BUILD3_OF:{}])
    for(const c in T)if(Array.isArray(T[c]))T[c]=fixList(T[c]);
  if(typeof SKILL_GRANT!=='undefined')for(const c in SKILL_GRANT)if(Array.isArray(SKILL_GRANT[c]))SKILL_GRANT[c]=SKILL_GRANT[c].filter(id=>!gone(id));
  if(typeof BUILDS!=='undefined')for(const b of BUILDS)if(Array.isArray(b.skills))b.skills=b.skills.map(s=>Array.isArray(s)?[sw(s[0]),...s.slice(1)]:sw(s));
  // a path just loses the removed skill (the kept one already sits on its own path)
  if(typeof JOB_PATHS!=='undefined')for(const c in JOB_PATHS){const j=JOB_PATHS[c];if(Array.isArray(j.core))j.core=j.core.filter(id=>!gone(id));
    for(const p of j.paths||[])if(Array.isArray(p.skills))p.skills=p.skills.filter(id=>!gone(id));}
  // Marksman lost Aimed Shot (now in the core Twin Shot): Hawk Eye (DEX and CRIT) moves over so it has a skill to cast
  if(typeof JOB_PATHS!=='undefined'&&JOB_PATHS.ranger){const ps=JOB_PATHS.ranger.paths||[],v=ps.find(p=>p.id==='volley'),mk=ps.find(p=>p.id==='marksman');
    if(v&&mk&&v.skills.includes('hawkeye')&&!mk.skills.some(id=>SKILLS[id]&&SKILLS[id].kind!=='passive')){v.skills=v.skills.filter(id=>id!=='hawkeye');mk.skills.push('hawkeye');}}
  // a build guide that now plans fewer first-job points fills them up with its own first-job skills (to 10)
  if(typeof BUILDS!=='undefined'&&typeof buildFirstLevels==='function'&&typeof buildPts==='function'&&typeof buildFirstReach==='function')
    for(const b of BUILDS){if(!b.route||!b.route[1]||!CLASSES[b.route[0]]||!Array.isArray(b.skills))continue;const first=new Set(CLASSES[b.route[0]].skills);
      const pts=()=>buildPts(buildFirstLevels(b.skills,buildFirstReach(b.skills,first),first));
      const pool=[...new Set([...b.skills.map(s=>Array.isArray(s)?s[0]:s),...first])].filter(id=>first.has(id)&&SKILLS[id]&&id!=='firstaid');
      for(const id of pool){if(pts()>=30)break;const at=b.skills.findIndex(s=>Array.isArray(s)&&s[0]===id);const ins=b.skills.findIndex(s=>Array.isArray(s)&&!first.has(s[0]));
        const step=[id,SKILLS[id].max||10];if(ins<0)b.skills.push(step);else b.skills.splice(Math.max(ins,at+1),0,step);}}
  // Eagle Call carries Swift Step's party buff now, so the Falconer family keeps a party skill
  if(SKILLS.eaglecall)SKILLS.eaglecall.party=true;
  // requirements: a removed skill needs nothing any more; a skill that needed a removed one needs the kept one instead
  for(const R of [SKILL_REQ,typeof CROSS_REQ!=='undefined'?CROSS_REQ:{}]){for(const id in SKILL_TRIM)delete R[id];
    for(const id in R){const r=R[id];if(!r)continue;for(const o of Object.keys(r))if(gone(o)){const n=SKILL_TRIM[o],lv=r[o];delete r[o];if(n!==id)r[n]=Math.max(r[n]||0,lv);}
      if(!Object.keys(r).length)delete R[id];}}}

// ---- 2. what a kept skill does now ----
const TRIM_ROTATE=false; // (v2.3.67) was true in v2.3.61-66: the button also fired the merged-in attack when its cooldown was ready
// the target a merged-in skill would use, from the kept skill's own call
function trimTarget(keptKind,a){let t=keptKind==='target'?a[0]:P.target;if(!t||t.dead)t=null;return t;}
function trimRunAs(id,l,a,keptKind){const sk=SKILLS[id],t=trimTarget(keptKind,a);
  if(sk.kind==='self')return sk.run(l);
  if(sk.kind==='target'){if(t)P.face=typeof sface==='function'?sface(t.x-P.x,t.y-P.y):P.face;return sk.run(l,t);}
  let x,y;if(keptKind==='area'){x=a[0];y=a[1];}else if(t){x=t.x;y=t.y;}else{x=P.x;y=P.y;}return sk.run(l,x,y);}
// can this merged-in skill go off now (its cooldown, its target, the SP it costs over the kept one's)?
function trimCanFire(id,kept,l,a){if(!trimOk(id)||(TRIM_RDY[id]||0)>now)return false;const sk=SKILLS[id],kk=SKILLS[kept].kind;
  if(sk.kind==='target'){const t=trimTarget(kk,a);if(!t)return false;if(kk!=='target'&&Math.hypot(t.x-P.x,t.y-P.y)>(sk.range||260))return false;}
  const extra=Math.max(0,(typeof sk.sp==='function'?sk.sp(l):+sk.sp||0)-(typeof SKILLS[kept].sp==='function'?SKILLS[kept].sp(l):+SKILLS[kept].sp||0));
  return (P.sp||0)>=extra;}
function trimPay(id,kept,l){const sk=SKILLS[id],extra=Math.max(0,(typeof sk.sp==='function'?sk.sp(l):+sk.sp||0)-(typeof SKILLS[kept].sp==='function'?SKILLS[kept].sp(l):+SKILLS[kept].sp||0));
  if(extra)P.sp=Math.max(0,P.sp-extra);if(!TRIM_BOTH.includes(id))TRIM_RDY[id]=now+(TRIM_CD[id]||0);} // (v2.3.424) a merged-in buff goes off with every press
{const byKept={};for(const r of Object.keys(SKILL_TRIM)){const k=SKILL_TRIM[r];if(TRIM_NONE.includes(r)||!SKILLS[r]||!SKILLS[k])continue;(byKept[k]=byKept[k]||[]).push(r);}
  for(const kept in byKept){const sk=SKILLS[kept],list=byKept[kept],orig=sk.run;
    if(sk.kind==='passive'||typeof orig!=='function')continue;
    // (v2.3.67, user request) one press, one damage: a merged-in attack no longer fires from the kept skill's button
    const both=list.filter(r=>TRIM_BOTH.includes(r)),rot=TRIM_ROTATE?list.filter(r=>!TRIM_BOTH.includes(r)&&SKILLS[r].kind!=='passive'):[];
    // the button cools down as fast as the quicker of the skills it fires
    if(rot.length)sk.cd=Math.min(TRIM_CD[kept]||sk.cd||0,...rot.map(r=>TRIM_CD[r]||0).filter(c=>c>0));
    sk.run=function(l,...a){
      // attacks: the biggest skill whose own cooldown is ready (the kept one counts too)
      if(rot.length){const order=[kept,...rot].sort((x,y)=>(TRIM_CD[y]||0)-(TRIM_CD[x]||0));
        for(const id of order){if(id===kept){if((TRIM_RDY[kept]||0)<=now){TRIM_RDY[kept]=now+(TRIM_CD[kept]||0);break;}continue;}
          if(trimCanFire(id,kept,l,a)){trimPay(id,kept,l);const r=trimRunAs(id,l,a,sk.kind);for(const b of both)if(trimCanFire(b,kept,l,a)){trimPay(b,kept,l);trimRunAs(b,l,a,sk.kind);}return r;}}}
      const r=orig.call(this,l,...a);
      for(const b of both)if(trimCanFire(b,kept,l,a)){trimPay(b,kept,l);try{trimRunAs(b,l,a,sk.kind);}catch(e){}try{trimFold(kept,b,l);}catch(e){}}
      return r;};}}
// passives: the merged one's bonus at the kept one's level
{const pairs=Object.keys(SKILL_TRIM).filter(r=>SKILLS[r]&&SKILLS[r].kind==='passive');
  const _pbT=passiveB;passiveB=function(){if(!P||!P.skills)return _pbT.apply(this,arguments);const lent=[];
    for(const r of pairs){const k=SKILL_TRIM[r];if(P.skills[k]&&!P.skills[r]&&trimOk(r)){P.skills[r]=P.skills[k];lent.push(r);}}
    try{return _pbT.apply(this,arguments);}finally{for(const r of lent)delete P.skills[r];}};}
/* (v2.3.424, user request: "AGI + twice in one skill, why not add them together?") a kept buff and the buff merged into
   it used to be two buffs: two icons, the merged one on its own cooldown and read as a Lv 1 skill of yours, and a
   description that listed the same stat twice ("+20 AGI ... Also (every 30s): +20 AGI and +30 FLEE"). Now the merged
   buff goes off with every press and is folded into the kept one: ONE buff, the stats added together, lasting the longer
   of the two, and ONE description that lists each stat once. */
function trimFold(kept,r,l){if(!P||!P.buffs)return;const a=P.buffs[kept],m=P.buffs[r];if(!m||!(m.until>now))return;
  if(!a||!(a.until>now)||(a.from||'')!==(m.from||'')){if(!m.lv)m.lv=l;return;} // nothing to fold into (Mend + Renew): it stays its own buff, at the right level
  const b={...(a.b||{})};for(const [k,v] of Object.entries(m.b||{}))if(typeof v==='number')b[k]=(typeof b[k]==='number'?b[k]:0)+v;else if(!(k in b))b[k]=v;
  a.b=b;a.until=Math.max(a.until,m.until);if(!a.lv)a.lv=l;delete P.buffs[r];if(typeof computeStats==='function')S=computeStats();}
// what a buff skill gives at a level, read by running it with buff() stopped at the call and everything it touched put back
const TRIM_CAP=new Map();
function trimCap(id,l){const key=id+':'+l,c=TRIM_CAP.get(key);if(c&&now-c.t<3)return c.v;const sk=SKILLS[id];if(!sk||!P)return null;
  let cap=null;const B=buff,keep={hp:P.hp,sp:P.sp,buffs:{...P.buffs},ail:P.ail?{...P.ail}:P.ail,x:P.x,y:P.y},n0=typeof fx!=='undefined'?fx.length:0,t0=typeof texts!=='undefined'?texts.length:0;
  const mute={};for(const f of ['sfx','floatT','addLog','supportCast','healP','cureAll'])if(typeof window[f]==='function'){mute[f]=window[f];window[f]=()=>{};}
  try{buff=(i,n,d,bb)=>{if(i!==id)return; /* a buff of another skill (one merged into it): not its own */cap={dur:d,b:{...(bb||{})}};throw TRIM_CAP;};sk.run(l);}catch(e){}
  finally{buff=B;for(const f in mute)window[f]=mute[f];Object.assign(P,{hp:keep.hp,sp:keep.sp,buffs:keep.buffs,ail:keep.ail,x:keep.x,y:keep.y});
    if(typeof fx!=='undefined')fx.length=Math.min(fx.length,n0);if(typeof texts!=='undefined')texts.length=Math.min(texts.length,t0);}
  TRIM_CAP.set(key,{t:now,v:cap});if(TRIM_CAP.size>200)TRIM_CAP.clear();return cap;}
// one stat, said the way the skill texts say it
function trimStat(k,v,th){const s=v<0?'−':'+',n=Math.abs(v),U={str:'STR',agi:'AGI',vit:'VIT',int:'INT',dex:'DEX',luk:'LUK',atk:'ATK',matk:'MATK',def:'DEF',hit:'HIT',flee:'FLEE',crit:'CRIT'};
  if(U[k])return th?`${U[k]} ${s}${n}`:`${s}${n} ${U[k]}`;
  const T={regen:[`${s}${n} HP regen per second`,`ฟื้นฟู HP ${s}${n} ต่อวินาที`],hppct:[`${s}${n}% Max HP`,`HP สูงสุด ${s}${n}%`],dmgred:[`${n}% less damage taken`,`รับความเสียหายน้อยลง ${n}%`],
    aspd:[`${s}${n}% attack speed`,`ความเร็วโจมตี ${s}${n}%`],cast:[`spells cast ${n}% faster`,`ร่ายเวทเร็วขึ้น ${n}%`],atkpct:[`${s}${n}% ATK`,`ATK ${s}${n}%`],
    matkpct:[`${s}${n}% MATK`,`MATK ${s}${n}%`],falc:['the falcon joins every normal attack','เหยี่ยวร่วมทุกการโจมตีปกติ'],maxsp:[`${s}${n} Max SP`,`SP สูงสุด ${s}${n}`],maxhp:[`${s}${n} Max HP`,`HP สูงสุด ${s}${n}`]};
  return T[k]?T[k][th?1:0]:null;}
function trimList(items,th){if(items.length<2)return items.join('');return items.slice(0,-1).join(', ')+(th?' และ ':' and ')+items[items.length-1];}
function trimStats(b,th){const out=[];for(const [k,v] of Object.entries(b||{}))if(typeof v==='number'&&v){const t=trimStat(k,v,th);if(t)out.push(t);}return out;}
// the kept skill's own words with the stat sentence swapped for the combined one, and the merged skill's extras kept
function trimJoinDesc(kept,list,l,sNow){const K=trimCap(kept,l),Ms=list.map(r=>trimCap(r,l));if(!K||Ms.some(m=>!m))return null;const th=trimTh();
  const C={...K.b};for(const M of Ms)for(const [k,v] of Object.entries(M.b))if(typeof v==='number')C[k]=(typeof C[k]==='number'?C[k]:0)+v;
  const items=trimStats(C,th);if(!items.length||items.length!==Object.values(C).filter(v=>typeof v==='number'&&v).length)return null; // a stat with no words: keep the old text
  const dur=Math.max(K.dur||0,...Ms.map(M=>M.dur||0)),stat=th?`${dur} วินาที: ${trimList(items,th)}`:`For ${dur}s: ${trimList(items,th)}.`;
  // the kept skill's own words without its stat sentence (a heal before it, a barrier or an arrow after it)
  const kd=SKILLS[kept],own=kd&&kd.__trimDesc0?kd.__trimDesc0(l):sNow;let rest=own;
  const partyRe=th?/\s*สมาชิกปาร์ตี้ในระยะ \d+px ได้ด้วย\.?/:/\s*Party members within \d+px get it too\.?/;
  const kP=!!(kd&&kd.party&&/px/.test(own)),rad=((own.match(/(\d+)px/)||[])[1])||'260';
  rest=rest.replace(partyRe,'');
  if(th)rest=rest.replace(/\d+ วินาที: [^]*?(?= สมาชิกปาร์ตี้|$)/,'').replace(/\s*และ DEF \+\d+ นาน \d+ วินาที/,'');
  else rest=rest.replace(/For \d+s: [^.]*\.\s*/,'').replace(/,? and [+−-]\d+ DEF for \d+s\.?/,'.');
  rest=rest.replace(/^[,.\s]+|[,\s]+$/g,'');
  // a merged skill's heal (Lotus Bloom) is kept too
  const heals=[];for(const r of list){const rs=SKILLS[r];let rd='';try{rd=typeof rs.desc==='function'?rs.desc(l):rs.desc||'';}catch(e){}
    const h=rd.match(th?/^ฟื้นฟู \d+% ของ HP สูงสุด/:/^Heal \d+% of max HP/);if(h)heals.push(h[0]);}
  // party members: who gets what
  const mP=list.filter(r=>SKILLS[r]&&SKILLS[r].party);let party='';
  if(kP&&mP.length===list.length)party=th?` สมาชิกปาร์ตี้ในระยะ ${rad}px ได้ด้วย`:` Party members within ${rad}px get it too.`;
  else if(kP||mP.length){const pb={};const add=b=>{for(const [k,v] of Object.entries(b))if(typeof v==='number')pb[k]=(pb[k]||0)+v;};if(kP)add(K.b);list.forEach((r,i)=>{if(SKILLS[r]&&SKILLS[r].party)add(Ms[i].b);});
    const it=trimStats(pb,th);if(it.length)party=th?` สมาชิกปาร์ตี้ในระยะ ${rad}px ได้ ${trimList(it,th)}`:` Party members within ${rad}px get ${trimList(it,th)}.`;}
  const sp=own.search(th?/\d+ วินาที:|DEF \+\d+ นาน/:/For \d+s:|[+−-]\d+ DEF for \d+s/),lead=!!rest&&sp>0;let out; // the kept text came before its stats (a heal, the forge fire)
  if(lead)out=(th?rest+(/^ฟื้นฟู/.test(rest)?' และ ':' '):rest.replace(/\.$/,'')+'. ')+stat;else out=stat+(rest?' '+rest:'');
  if(heals.length)out+=th?` และ${heals.join(' และ')}`:` ${heals.map(h=>h+'.').join(' ')}`;
  return out+party;}
// the description says what was merged in
for(const kept of new Set(Object.values(SKILL_TRIM))){const sk=SKILLS[kept];if(!sk||typeof sk.desc!=='function')continue;const d=sk.desc;sk.__trimDesc0=d;
  sk.desc=function(l){let s=d.apply(this,arguments);try{const both=trimFrom(kept).filter(r=>TRIM_BOTH.includes(r)&&(!P||trimOk(r))),joined=both.length?trimJoinDesc(kept,both,l,s):null;if(joined)s=joined;
    for(const r of trimFrom(kept)){if(P&&!trimOk(r))continue;if(joined&&both.includes(r))continue;const rs=SKILLS[r],rd=typeof rs.desc==='function'?rs.desc(l):rs.desc||'',th=trimTh();
      if(rs.kind==='passive')s+=th?` และ: ${rd}`:` Also: ${rd}`;
      else if(TRIM_BOTH.includes(r))s+=th?` และ: ${rd}`:` Also: ${rd}`;
      else if(TRIM_ROTATE)s+=th?` ยังใช้ ${rs.name} เมื่อพร้อม (${TRIM_CD[r]} วิ): ${rd}`:` Fires ${rs.name} instead when it is ready (every ${TRIM_CD[r]}s): ${rd}`;}}catch(e){}
    return s;};}

// ---- 3. saved heroes: points back, buttons moved ----
function skillTrimMigrate(){if(!P||!P.skills)return 0;let back=0;const sk=P.skills;
  for(const r in SKILL_TRIM)if(sk[r]){back+=sk[r];delete sk[r];}
  if(P.useLv)for(const r in SKILL_TRIM)delete P.useLv[r];
  const fixRow=row=>{if(!Array.isArray(row))return row;const has=new Set(row.map(e=>typeof e==='string'?e:e&&e.s).filter(Boolean));
    return row.map(e=>{const id=typeof e==='string'?e:e&&e.s;if(!id||!(id in SKILL_TRIM))return e;const n=SKILL_TRIM[id];if(has.has(n))return typeof e==='string'?null:null;has.add(n);return typeof e==='string'?n:{...e,s:n};});};
  let moved=false;const fix=o=>{if(!o)return;for(const k of ['bar','hot']){if(Array.isArray(o[k])){const f=fixRow(o[k]);if(JSON.stringify(f)!==JSON.stringify(o[k])){o[k]=f;moved=true;}}}
    if(Array.isArray(o.bars)){const f=o.bars.map(fixRow);if(JSON.stringify(f)!==JSON.stringify(o.bars)){o.bars=f;moved=true;}}};
  fix(P);
  if(P.loadouts&&Array.isArray(P.loadouts.slots))for(const s of P.loadouts.slots){if(!s)continue;fix(s);if(s.skills)for(const r in SKILL_TRIM)if(s.skills[r])delete s.skills[r];}
  if(back)P.skillPts=(P.skillPts||0)+back;
  if(back||moved){addLog(trimTh()?`สกิลที่คล้ายกันถูกรวมเป็นสกิลเดียว${back?` ได้แต้มสกิลคืน ${back} แต้ม`:''}`:`Similar skills were merged into one${back?`: ${back} skill points came back to spend`:''}.`,'l-rare');
    if(typeof rebuildHotbar==='function')rebuildHotbar();if(typeof save==='function')save(true);}
  return back;}
{const _swT=startWith;startWith=function(){const r=_swT.apply(this,arguments);try{skillTrimMigrate();}catch(e){}return r;};}
