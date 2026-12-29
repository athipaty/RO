"use strict";
/* ================= the other windows, second look (v2.3.709, owner request) =================
   Every window and every tab inside was photographed again. What was still hard to read or looked out of place:
     How to play: a wall of text -> one line per subject with a picture, tap to open
     Ember Arena, Emberkeep: a paragraph -> four short facts with pictures
     Build guide: English on a Thai screen, the same skill listed again and again, dark names on wood
     Skills: the detail card was a dark blue box with unlabelled keys
     Guild Hall: the two advanced jobs side by side, so the tabs under them are in sight
     Empty windows (cart, charm, guild, friends, trade): what the window is for and what to do next
     Dark blue buttons and boxes left in wood windows
   Looks and words only. */
const pl2Th=()=>typeof LANG!=='undefined'&&LANG==='th';
const pl2Facts=l=>`<div class="pl2facts">${l.map(([i,a,b])=>`<div><i aria-hidden="true">${i}</i><span><b>${a}</b>${b?`<small>${b}</small>`:''}</span></div>`).join('')}</div>`;

/* ---- the arena and the keep: facts, not a paragraph ---- */
{const _pa=PANELS.arena;PANELS.arena=()=>{const h=_pa(),cap=typeof BRW!=='undefined'?BRW.cap:20;
  return h.replace(/<div class="sub">An open fight[^<]*<\/div>/,()=>`<div data-noi18n>${pl2Facts([['⚔️',qcT('Walk in and fight','เดินเข้าไปสู้ได้เลย'),qcT(`No queue, up to ${cap} fighters`,`ไม่ต้องรอคิว สูงสุด ${cap} คน`)],['💫',qcT('Fall and get up again','ล้มแล้วลุกสู้ต่อ'),qcT('At 1 HP you fall, then stand up at full HP','เหลือ 1 HP จะล้มครู่หนึ่ง แล้วลุกพร้อม HP เต็ม')],
    ['🛡️',qcT('Nothing to lose','ไม่เสียอะไรเลย'),qcT('Nobody dies or loses EXP','ไม่มีใครตายหรือเสีย EXP')],['✋',qcT('Fight by hand','ต้องสู้เอง'),qcT('Auto mode is off in here','โหมดออโต้ปิดในอารีน่า')]])}</div>`);};}
{const _pk=PANELS.keep;PANELS.keep=()=>{const h=_pk(),m=Math.round(GW.len/60);
  return h.replace(/<div class="sub">Every evening at 20:00[^<]*<\/div>/,()=>`<div data-noi18n>${pl2Facts([['🕗',qcT('Every evening at 20:00','ทุกคืน 20:00 (เวลาไทย)'),qcT(`${m} minutes (Thailand time)`,`นาน ${m} นาที`)],['💎',qcT('Take the Ember Crystal','ยึด Ember Crystal'),qcT(`Stand alone in the golden ring for ${GW.capture} seconds. Rivals in the ring stop you`,`ยืนในวงแหวนทองกิลด์เดียวครบ ${GW.capture} วินาที ถ้ามีกิลด์อื่นในวงจะยึดไม่ได้`)],
    ['⭐',qcT('Hold it for points','ถือไว้เก็บแต้ม'),qcT('A point every second. Most points wins','ได้แต้มทุกวินาที แต้มมากสุดชนะ')],['👑',qcT('The winner owns Emberkeep','ผู้ชนะครอง Emberkeep'),qcT('Members get +10% EXP until the next war','สมาชิกได้ EXP +10% จนถึงสงครามครั้งถัดไป')]])}</div>`);};}

/* ---- the build guide ---- */
const PL2_BUILD={axe:['STR ดาบสองมือ','ตีหนักทีละครั้งด้วยดาบสองมือ ยิ่งเพิ่ม STR ยิ่งแรง'],duel:['AGI คริติคอล','ฟันเร็วและติดคริติคอลบ่อย ตีเร็วขึ้นและมีโอกาสตีสองครั้ง'],wall:['VIT แทงก์','ล้มยากที่สุด คอยรับบอสให้ปาร์ตี้ สกิลป้องกันแรงขึ้นตาม VIT'],
  nuke:['INT เวทแรง','เวทใหญ่ที่สุดในเกม กวาดมอนสเตอร์ได้ทั้งฝูง'],quick:['DEX ร่ายเร็ว','ร่ายเวทแทบไม่ต้องรอ ยิ่งเพิ่ม DEX ยิ่งร่ายไว'],battle:['INT/VIT โล่มานา','จอมเวทสายอึด ใช้ SP รับดาเมจแทน สาปศัตรู และดูดเลือดคืน'],
  archer:['DEX ธนู','ยิงไกลแรงสม่ำเสมอ ยิ่งเพิ่ม DEX ยิ่งแรง'],sniper:['LUK คริติคอล','ยิงน้อยนัดแต่คริติคอลแรงมาก แรงขึ้นตาม LUK'],skirmish:['AGI ยิงเร็ว','ยิงเร็วและเคลื่อนที่ตลอด สกิลแรงขึ้นตาม AGI'],falcon:['DEX/AGI เหยี่ยวคู่ใจ','เหยี่ยวช่วยโจมตีไปกับลูกธนูและโฉบใส่ทั้งฝูง แรงขึ้นตาม AGI'],
  duskblade:['AGI/LUK คริติคอล','ตีเร็วกว่าใคร สะสมคริติคอลแล้วปิดฉากด้วยท่าสังหาร'],venomist:['AGI/DEX พิษ','ฟันทีเดียวแล้วปล่อยให้พิษทำงาน ขั้นสูงวางพิษได้ทั้งฝูง'],mirage:['AGI หลบหลีก','โดนตียาก และมีร่างเงาช่วยสู้เหมือนมีสองคน'],
  priest:['STR/INT กระบอง','สู้แนวหน้าด้วยกระบอง สกิลศักดิ์สิทธิ์แรงขึ้นตาม INT และแรงพิเศษกับธาตุมืด'],guard:['VIT แทงก์ศักดิ์สิทธิ์','กำแพงที่รักษาตัวเองได้ ลดดาเมจที่โดนและฮีลแรงขึ้น'],healer:['INT ฮีลเลอร์','ดูแลให้ทั้งปาร์ตี้รอด มีทั้งสกิลรักษาเพื่อนและเวทโจมตี'],
  rune:['STR/INT อัศวินรูน','ฟันทุกครั้งมีธาตุ สกิลรูนแรงขึ้นตาม INT'],time:['INT/DEX คุมเวลา','ร่ายเร็วและยิงเวทซ้ำ คุมจังหวะการต่อสู้แล้วปิดฉาก'],monk:['STR/AGI นักหมัด','ต่อยประชิดด้วยหมัดและพลังชี่ แรงขึ้นตาม STR และ AGI ฟื้นตัวเองได้'],
  emberforge:['STR/VIT ช่างไฟ','ตีหนักและยืนอึด สกิลไฟเผาทั้งฝูง แล้วปิดฉากด้วย Molten Core และ Meteor Hammer'],fortune:['STR/LUK โกลด์และคริติคอล','เปลี่ยนโกลด์และโชคเป็นดาเมจ ตีแรงทั้งตัวเดียวและทั้งฝูง']};
{const _pb=PANELS.buildguide;PANELS.buildguide=function(){let h=_pb.apply(this,arguments);if(!pl2Th())return h;
  for(const b of BUILDS){const t=PL2_BUILD[b.id];if(t)h=h.replace(`· ${esc(b.tag)}</span>`,()=>`· ${t[0]}</span>`).replace(`<div class="ds">${esc(b.desc)}</div>`,()=>`<div class="ds">${t[1]}</div>`);}return h;};}
// one line of skills per job: a skill already listed with the same or a higher goal is not repeated
function pl2Skills(){for(const box of panel.querySelectorAll('.bgcard .bgskills')){const best=new Map();for(const s of box.querySelectorAll(':scope>.bgsk')){const im=s.querySelector('img'),k=s.title+(im?im.src.length:''),n=+((s.querySelector('b')||{}).textContent||'0').split('/').pop();
    if(best.has(k)&&best.get(k)>=n)s.hidden=true;else best.set(k,n);}
  const kids=[...box.children];kids.forEach((e,i)=>{if(!e.classList.contains('bgtier'))return;let any=false;for(let j=i+1;j<kids.length&&!kids[j].classList.contains('bgtier');j++)if(!kids[j].hidden)any=true;e.hidden=!any;});
  let last='';for(const e of kids)if(e.classList.contains('bgtier')&&!e.hidden){if(e.textContent===last)e.hidden=true;last=e.textContent;}}}

/* ---- how to play: everything open, as before; tap a subject to fold it (v2.3.712: no tap needed to read) ---- */
const PL2_HELP={'Moving and fighting':'⚔️','Keyboard':'⌨️','Auto-hunt':'🔄','Healing':'❤️','Levels, stats and skills':'📈','Quests':'❗','The world':'🌍','Travel':'🧭','Dungeons and the island':'🕳️','Gear, forging and refining':'🔨','Map Sets':'🥾','Sigils':'✨','Party and voice':'🎙️','Duels, arena and guilds':'🏆','World bosses':'🐉','Boss Marks':'🏅','The screen':'📱','Saving':'💾'};
const PL2={shut:new Set()};
function pl2Help(){const es=helpEntries(),l=[...panel.querySelectorAll('.helpph .hph')];
  l.forEach((e,i)=>{e.dataset.ic=PL2_HELP[es[i]&&es[i][0]]||'•';e.dataset.pl2=''+i;});
  let n=0;for(const h of panel.querySelectorAll('h3')){const s=h.nextElementSibling;if(!s||!s.classList.contains('sub'))continue;h.dataset.pl2='s'+n++;h.classList.add('pl2h');}
  for(const e of panel.querySelectorAll('[data-pl2]')){const on=!PL2.shut.has(e.dataset.pl2);e.classList.toggle('open',on);const hd=e.classList.contains('pl2h')?e:e.querySelector('b');hd.setAttribute('role','button');hd.tabIndex=0;hd.setAttribute('aria-expanded',on);if(e.classList.contains('pl2h'))e.nextElementSibling.hidden=!on;}}
const pl2Tap=ev=>{if(panelKind!=='help'||ev.type==='keydown'&&ev.key!=='Enter'&&ev.key!==' ')return;const hd=ev.target.closest('.hph>b,.pl2h');if(!hd)return;const e=hd.closest('[data-pl2]');if(!e)return;ev.preventDefault();sfx('click');const k=e.dataset.pl2;if(!PL2.shut.delete(k))PL2.shut.add(k);pl2Help();};
panel.addEventListener('click',pl2Tap);panel.addEventListener('keydown',pl2Tap);

/* ---- windows with nothing in them yet ---- */
const PL2_NONE={cart:()=>hasCart()?null:['🛒',qcT('Carry more loot','ขนของได้มากขึ้น'),qcT('A cart follows you and holds what your bag cannot','รถเข็นเดินตามคุณ และเก็บของที่กระเป๋าใส่ไม่ไหว'),['pl2smith',qcT('Show the way to the smith','นำทางไปหาช่างตีเหล็ก')]],
  kinship:()=>panel.querySelector('.row')?null:['💞',qcT('Jump to a party member','วาร์ปไปหาเพื่อนในปาร์ตี้'),qcT('Join a party first, then use the charm','เข้าปาร์ตี้ก่อน แล้วค่อยใช้เครื่องราง')],
  guild:()=>ACC.token?null:['🛡️',qcT('With a guild you can','มีกิลด์แล้วทำอะไรได้'),qcT('Chat together, fight the guild war every evening at 20:00 and win +10% EXP','คุยแชทกิลด์ ลงสงครามกิลด์ทุกคืน 20:00 และลุ้น EXP +10%')],
  trade:()=>typeof TR!=='undefined'&&TR.with||panel.querySelector('button:not(.x),input')?null:['🤝',qcT('Trade with someone nearby','แลกของกับคนใกล้ๆ'),qcT('Tap a player, then Trade','แตะผู้เล่น แล้วเลือกแลกเปลี่ยน')]};
PANEL_ACTS.pl2smith=()=>tdShowWay({zone:'town',npc:'Brannoc the Smith',text:qcT('Brannoc the Smith','ช่างตีเหล็กแบรนน็อค')});
function pl2None(){const f=PL2_NONE[panelKind];if(!f||panel.querySelector('.pl2none'))return;const x=f();if(!x)return;
  panel.insertAdjacentHTML('beforeend',`<div class="pl2none" data-noi18n><i aria-hidden="true">${x[0]}</i><b>${x[1]}</b><span>${x[2]}</span>${x[3]?`<button class="btn small" data-act="${x[3][0]}">${x[3][1]}</button>`:''}</div>`);}

/* ---- the skill's card: say what the keys are ---- */
function pl2Skill(){for(const p of panel.querySelectorAll('.hotpick'))if(!p.querySelector('.pl2k'))p.insertAdjacentHTML('afterbegin',`<span class="pl2k" data-noi18n>${qcT('Put on key','ใส่ช่อง')}</span>`);}

function pl2After(){if(!panel||panel.hidden||!P)return;if(panelKind==='help')pl2Help();else if(panelKind==='buildguide')pl2Skills();else if(panelKind==='skills')pl2Skill();else pl2None();
  if(panelKind==='palace')for(const i of panel.querySelectorAll('.palico'))if(i.textContent==='✦'&&ITEMS.sigilbox)i.innerHTML=`<img src="${itemIconURL('sigilbox')}" alt="">`;
  // "Pine ชุด" reads backwards in Thai
  if(pl2Th()){for(const b of panel.querySelectorAll('.rchead>b')){const m=b.textContent.match(/^(.+) ชุด$/);if(m)b.textContent='ชุด '+m[1];}}}
// a window opens at its top, wherever the last one was scrolled to
{const _op=openPanel;openPanel=function(k){const was=panel.hidden?null:panelKind,r=_op.apply(this,arguments);try{if(k!==was&&panelKind===k&&!panel.querySelector('.wsmap'))panel.scrollTop=0;}catch(e){}return r;};}
{const _rp=refreshPanel;refreshPanel=function(){const r=_rp.apply(this,arguments);try{pl2After();}catch(e){}return r;};}

if(typeof TH!=='undefined'){for(const a of ACH)if(ACH_TH[a[0]]&&!TH[a[1]])TH[a[1]]=ACH_TH[a[0]][0];}
const PL2_TYPE={Weapon:'อาวุธ',Armor:'เกราะ',Head:'หัว',Accessory:'เครื่องประดับ',Shoes:'รองเท้า',Face:'ใบหน้า',Mouth:'ปาก'};
const PL2_RACE={Beast:'สัตว์ป่า',Insect:'แมลง',Plant:'พืช',Spirit:'วิญญาณ',Undead:'อันเดด',Fiend:'ปีศาจ',Construct:'สิ่งประดิษฐ์'},PL2_AW={'Attack speed':'ความเร็วโจมตี','Double attack':'ตีสองครั้ง','Crit damage':'ดาเมจคริติคอล','CRIT':'โอกาสคริติคอล','Cast time':'ร่ายเร็วขึ้น','Damage taken':'โดนตีเบาลง','Max HP %':'HP สูงสุด %','Max SP %':'SP สูงสุด %','Healing':'การรักษา'};
if(typeof TH!=='undefined')for(const [k,v] of [['Blossom Festival','เทศกาลดอกไม้บาน'],['Splash Days','เทศกาลสาดน้ำ'],['Harvest Moon','จันทร์เก็บเกี่ยว'],['Lantern Nights','คืนโคมไฟ']])if(!TH[k])TH[k]=v;
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^(Weapon|Armor|Head|Accessory|Shoes|Face|Mouth) · Lv (\d+)$/,(m,a,b)=>`${PL2_TYPE[a]} · Lv ${b}`],[/^((?=.*(?:critical damage| vs )).*)$/,m=>m.replace(/critical damage/g,'ดาเมจคริติคอล').replace(/ vs (Beast|Insect|Plant|Spirit|Undead|Fiend|Construct)/g,(x,r)=>' ต่อ'+PL2_RACE[r])],
  [/^Awaken for: (.+)$/,(m,a)=>'ปลุกพลังเพื่อ: '+a.split(', ').map(x=>PL2_AW[x]||x).join(', ')],[/^At Lv (\d+):$/,'⬆ เลเวล $1:'],[/^Cast Lv (\d+)$/,'ร่ายที่เลเวล $1']);

{const W='linear-gradient(180deg,rgba(24,14,8,.55),rgba(16,9,5,.7))',B='linear-gradient(180deg,#7a4d2a,#54331b)';const st=document.createElement('style');st.textContent=`
#panel .pl2facts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}#panel .pl2facts>div{display:flex;gap:9px;align-items:flex-start;padding:9px 10px;border-radius:12px;background:${W};border:1px solid rgba(222,180,100,.32)}
#panel .pl2facts i{flex:none;font:24px/1.1 system-ui;font-style:normal}#panel .pl2facts b{display:block;font-size:14px;line-height:1.3;color:#ffe6b0}#panel .pl2facts small{display:block;margin-top:2px;font-size:12.5px;line-height:1.4;color:#e2cfa8}
#panel .pl2none{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;margin:26px auto;max-width:300px}#panel .pl2none i{font:54px/1.1 system-ui;font-style:normal;filter:drop-shadow(0 4px 6px rgba(0,0,0,.45))}#panel .pl2none b{font-size:17px;color:#ffe08a}#panel .pl2none span{font-size:14px;line-height:1.45;color:#e2cfa8}#panel .pl2none .btn{margin-top:6px;min-height:44px}
#panel .helpph{gap:6px}#panel .hph{padding:0;border-radius:12px;background:${W};border-color:rgba(222,180,100,.32)}#panel .hph>b{display:flex;align-items:center;gap:10px;min-height:46px;margin:0;padding:0 12px;font-size:15px;cursor:pointer}#panel .hph>b::before{content:'';flex:none}#panel .hph[data-ic]{position:relative}
#panel .hph[data-ic]>b{padding-left:46px}#panel .hph[data-ic]::before{content:attr(data-ic);position:absolute;left:12px;top:11px;font:20px/1.2 system-ui;pointer-events:none}#panel .hph[data-ic]>b::before{display:none}
#panel .hph>b::after,#panel h3.pl2h::after{content:'▾'!important;margin-left:auto;flex:none;font-size:14px;color:#e2c48a;background:none!important;height:auto!important;width:auto!important}#panel .hph.open>b::after,#panel h3.pl2h.open::after{content:'▴'!important}
#panel .hph>span{display:none;padding:0 14px 12px;font-size:14px;line-height:1.6}#panel .hph.open>span{display:block}
#panel h3.pl2h{display:flex;align-items:center;min-height:46px;margin:6px 0;padding:0 14px;border:1px solid rgba(222,180,100,.32);border-radius:12px;background:${W};font:700 15px/1.3 var(--ui,system-ui);color:#ffd77a;cursor:pointer}#panel h3.pl2h+.sub{padding:0 14px 8px;font-size:14px;line-height:1.6;color:#e8e2d4}
#panel .bgsk[hidden],#panel .bgtier[hidden]{display:none!important}#panel .bghead{flex-wrap:nowrap;align-items:flex-start}#panel .bghead>.btn{flex:none;margin-left:auto;white-space:nowrap}#panel .bgjob>span{color:#ffe6b0!important;font-weight:700}
#panel .skpright.sktin{z-index:1!important}#panel .skpright{background:linear-gradient(180deg,#2c1a0e,#20120a)!important}#panel .skpright .snode{background:none!important}#panel .skpright{border-color:rgba(222,180,100,.38)!important}#panel .skpright .snode{border:0!important}#panel .skpnext{margin:8px 0 0;padding:8px 10px;border-radius:10px;background:rgba(140,210,90,.1);border:1px solid rgba(160,220,110,.3)}#panel .skpnext .muted{color:#bdf08c;font-weight:700}
#panel .skpic{background-color:rgba(30,18,10,.8)}#panel .skpic:not(.has):not(.max){background:rgba(30,18,10,.72)}#panel .skpic.has{background:linear-gradient(180deg,#4d3410,#2a1a0c 70%)}#panel .skpic.max{background:linear-gradient(180deg,#24452a,#2a1a0c 70%)}
#panel .hotpick{align-items:center}#panel .pl2k{font-size:12.5px;color:#e2cfa8;margin-right:4px}
@media (max-width:599px){#panel .advlist{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}#panel .advlist .advtxt{min-width:0;width:100%}#panel .advlist>.advcard{flex-direction:column;align-items:center;text-align:center;margin:0;padding:8px 8px 10px;gap:4px;justify-content:flex-start}#panel .advlist>.advcard:only-child{grid-column:1/-1}#panel .advlist>.advcard :is(img,canvas){width:88px!important;height:100px!important;object-fit:contain}}
#panel .hotpick .hk,#panel .castlv .hk{background:rgba(255,225,170,.12)!important;border-color:rgba(255,215,140,.45)!important;color:#ffe9c0!important}#panel .hk.on{background:linear-gradient(180deg,#ffe08a,#e0a83a)!important;color:#2a1a04!important}
html body #panel[data-kind="heal"]:not(#x) .btn[data-act="heal"]:not(:disabled){width:100%;min-height:46px;color:#2a1a04!important;background:linear-gradient(180deg,#ffe08a,#e0a83a)!important;border-color:#fff0b8!important}
#panel .cms{margin-bottom:10px}
#panel .palico,#panel .palkeep{background:${W}!important}#panel .palico img{width:34px;height:34px;object-fit:contain}#panel .palseal{background:rgba(255,205,100,.14)!important}
#panel .bxcard.unseen .bxpic{filter:brightness(0) invert(.82) sepia(.55) opacity(.4)!important}
body.touchui #panel.npcsheet .btn:not(.primary):not(.qcgo):not(.plgo):not(.on){background:${B}!important;border-color:#c9974e!important;color:#ffe9c0!important;box-shadow:0 2px 0 #2a170a!important}body.touchui #panel.npcsheet .btn:disabled{border-color:rgba(201,151,78,.4)!important;color:#cdb48c!important}
body.touchui #panel.npcsheet .tbtns .btn:last-child:not(:disabled):not(.bad){color:#2a1a04!important;background:linear-gradient(180deg,#ffe08a,#e0a83a)!important;border-color:#fff0b8!important}
body.touchui #panel.npcsheet .x{background:radial-gradient(circle at 35% 30%,#7a4d2a,#2e1a0d 72%)!important;box-shadow:0 4px 10px rgba(0,0,0,.45)!important}
@media (max-width:360px){#panel .pl2facts{grid-template-columns:1fr}}
`;document.head.appendChild(st);}
