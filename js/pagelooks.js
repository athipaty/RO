"use strict";
/* ================= the other windows, as easy to read as the quest cards (v2.3.708, owner request) =================
   Every window was looked through. These still told things in long lines of words, in English on a Thai screen, or with a
   dot or a "?" where a picture belongs:
     Today, Guild Hall bounties and contracts, Royal decrees: picture, plain goal, place, progress, rewards as pictures
     Achievements: Thai names, a picture each, the closest one first, what it pays, titles you own on top
     Pet guide: the monster instead of a coloured dot; Sigil album: silhouettes instead of "?"
     Equipment: what goes in an empty slot; World map list: the place's own little picture
     Leftover dark blue boxes take the wood look of the window they are in; leftover English is Thai
   Looks and words only (uses the pieces of js/questcards.js). */
const pglCard=(pic,title,where,bar,rew,btn,cls='',tag='')=>`<div class="qcard plc ${cls}">${tag}<div class="qcin">${pic}<span class="qctx"><b class="qct">${title}</b>${where?`<span class="qcwh">${where}</span>`:''}${bar}${rew}</span></div>${btn}</div>`;
const pglPic=(a,cls='',b='')=>`<span class="qcpic ${cls}" aria-hidden="true"><img src="${a}" alt="">${b?`<img class="b" src="${b}" alt="">`:''}</span>`;
const pglSym=s=>`<span class="qcpic plsym" aria-hidden="true"><i>${s}</i></span>`;
const pglBar=(v,n)=>`<span class="qcbar" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${Math.min(v,n)}"><i style="width:${Math.round(Math.min(1,v/Math.max(1,n))*100)}%"></i><b>${fmt(Math.min(v,n))} / ${fmt(n)}</b></span>`;
// (v2.3.729, user request) the place is a button: it opens the map right there, a dungeon floor on the floors map
const pglAt=z=>ZONES[z]?`<button type="button" class="plmap" data-act="plmap" data-arg="${z}" title="${qcT('Show on the map','ดูบนแผนที่')}"><i aria-hidden="true">📍</i>${qcNm(ZONES[z].name)}<b aria-hidden="true">›</b></button>`:'';
PANEL_ACTS.plmap=z=>{if(typeof wm3Look==='function')wm3Look(z);};
function pglRew(r,more=''){return qcRewards(r).replace(/<\/span>$/,()=>more+'</span>');}
const pglDone=()=>`<span class="pldone">✓ ${qcT('Claimed','รับแล้ว')}</span>`;
// a bounty's or a decree's goal in plain words, and its picture
function pglGoal(x){const m=x.mob&&MOBS[x.mob]?qcNm(MOBS[x.mob].name):'';if(x.k==='any')return qcT(`Defeat ${fmt(x.n)} monsters of Lv ${x.minLv}+`,`ปราบมอนสเตอร์ Lv ${x.minLv} ขึ้นไป ${fmt(x.n)} ตัว`);
  if(x.k==='bring')return qcT(`Bring ${x.n} ${qcNm(ITEMS[x.item].name)}`,`หา ${qcNm(ITEMS[x.item].name)} ${x.n} ชิ้น`);
  if(x.k==='boss')return qcT(`Defeat the boss ${m}`,`ล้มบอส ${m}`)+(x.n>1?qcT(` ${x.n} times`,` ${x.n} ครั้ง`):'');return qcT(`Defeat ${x.n} ${m}`,`ปราบ ${m} ${x.n} ตัว`);}
const pglGoalPic=x=>x.k==='bring'?pglPic(itemIconURL(x.item),'item',x.mob&&MOBS[x.mob]?qcMob(x.mob):''):x.mob&&MOBS[x.mob]?pglPic(qcMob(x.mob),x.k==='boss'?'boss':''):pglSym('⚔');

/* ---- Guild Hall: bounties and hunting contracts ---- */
bRow=function(x,i){const r=bReward(x),done=bDone(x),z=x.mob?bMobZone(x.mob):null;
  const where=[x.k==='bring'&&x.mob&&MOBS[x.mob]?qcT('from ','จาก ')+qcNm(MOBS[x.mob].name)+'<br>':'',pglAt(z)+(z?` · Lv ${MOBS[x.mob].lv}`:'')].join('');
  return pglCard(pglGoalPic(x),pglGoal(x),where,pglBar(bHave(x),x.n),pglRew(r,`<span class="qcx">★ ${r.pts} ${qcT(r.pts>1?'points':'point','แต้ม')}</span>`),
    x.claimed?pglDone():`<button class="btn small plgo" data-act="bclaim" data-arg="${i}" ${done?'':'disabled'}>${qcT('Collect','รับรางวัล')}</button>`,`bty${x.claimed?' claimed':done?' ready':''}`,x.weekly?`<span class="qclucky">${qcT('This week','งานสัปดาห์นี้')}</span>`:'');};
function pglContracts(){const H=panel.querySelector('[data-act="qtake"],[data-act="qdrop"]');if(!H)return;
  for(const b of panel.querySelectorAll('[data-act="qtake"],[data-act="qdrop"]')){const row=b.closest('.row'),drop=b.dataset.act==='qdrop',o=drop?P.quest:contractOffers().find(o=>o.mob===b.dataset.arg);if(!row||!o||!MOBS[o.mob])continue;
    const z=bMobZone(o.mob),d=document.createElement('div');d.innerHTML=pglCard(pglPic(qcMob(o.mob)),pglGoal({k:'kill',mob:o.mob,n:o.need}),`${pglAt(z)} · Lv ${MOBS[o.mob].lv}`,drop?pglBar(o.have,o.need):'',pglRew(o),
      drop?`<button class="btn small" data-act="qdrop">${qcT('Abandon','ยกเลิก')}</button>`:`<button class="btn small qcgo" data-act="qtake" data-arg="${o.mob}">${qcT('Accept','รับงาน')}</button>`,'row'+(row.classList.contains('ptoff')?' ptoff':''));row.replaceWith(d.firstChild);}}

/* ---- the palace: decrees ---- */
{const _pp=PANELS.palace;PANELS.palace=function(){let h=_pp.apply(this,arguments);try{if(PAL.tab!=='decree')return h;const s=palState();let i=0;
  return h.replace(/<div class="palcard[^"]*">[\s\S]*?(?:<\/button>|done<\/span>)<\/div>/g,all=>{const x=s.d[i],k=i++;if(!x)return all;const r=palReward(x),z=x.mob&&x.k!=='any'?bMobZone(x.mob):null,ok=palDone(x);
    return pglCard(pglGoalPic(x),pglGoal(x),(x.k==='bring'&&x.mob&&MOBS[x.mob]?qcT('from ','จาก ')+qcNm(MOBS[x.mob].name)+'<br>':'')+pglAt(z),pglBar(palHave(x),x.n),pglRew({gold:r.gold,exp:r.exp},palSealChip(1)),x.claimed?pglDone():`<button class="btn small plgo" data-act="palclaim" data-arg="${k}" ${ok?'':'disabled'}>${qcT('Report','รายงาน')}</button>`,`palcard${x.claimed?' claimed':ok?' ready':''}`);});}catch(e){return h;}};}

/* ---- Today ---- */
{const _pt=PANELS.today;PANELS.today=function(){let h=_pt.apply(this,arguments);try{const w=wkState();
  for(const g of WK_GOALS){const r=wkReward(g);h=h.replace(`<div class="ds">${fmt(r.gold)} gold · ${fmt(r.exp)} EXP · ${ITEMS[r.pot].name} ×${r.n}</div></div><button class="btn small" data-act="tdwk" data-arg="${g.k}"`,()=>`${pglRew({gold:r.gold,exp:r.exp,items:[[r.pot,r.n]]})}</div><button class="btn small" data-act="tdwk" data-arg="${g.k}"`);
    if(w.got[g.k])h=h.replace(`<div class="ds">${fmt(r.gold)} gold · ${fmt(r.exp)} EXP · ${ITEMS[r.pot].name} ×${r.n}</div></div><span class="muted">`,()=>`${pglRew({gold:r.gold,exp:r.exp,items:[[r.pot,r.n]]})}</div><span class="muted">`);}
  h=h.replace(/<div class="ds">[^<]* gold · Glintstone ×2 · Ember Ore ×2 · [^<]*<\/div>/,()=>pglRew({gold:wkGrand().gold,items:[['glintstone',2],['emberore',2]]},`<span class="qcx">EXP +25% · ${qcT('2 h','2 ชม.')}</span>`));
  h=h.replace(new RegExp(`<div class="ds">${ITEMS.emberore.name} ×\\d+ · [^<]*</div>`),()=>`<span class="qcrew"><span><img src="${itemIconURL('emberore')}" alt="${esc(ITEMS.emberore.name)}">×${dcOre()}</span><span><img src="${itemIconURL('glintstone')}" alt="${esc(ITEMS.glintstone.name)}">×${dcOre()}</span><span><img src="${itemIconURL('gearbox')}" alt="Gear Box">${qcT(`${DCHEST.box*100}% chance`,`ลุ้น ${DCHEST.box*100}%`)}</span></span>`);
  {const b=bState();if(b&&b.w)h=h.replace(esc(bTitle(b.w)),()=>pglGoal(b.w));}
  // whose board it is: their face
  const face=(k,arg)=>{const j=h.indexOf(`data-act="tdway" data-arg="${arg}"`),a=h.lastIndexOf('<span class="tdic">',j);if(j>0&&a>=0){const b=h.indexOf('</span>',a);h=h.slice(0,a)+`<span class="tdic"><img src="${npcPicURL(k)}" alt="">`+h.slice(b);}};
  face('hollis','hollis');face('corvin','guild');
  }catch(e){}return h;};}

/* ---- achievements ---- */
const ACH_TH={kill1:['ก้าวแรก','ปราบมอนสเตอร์ตัวแรก'],kill100:['นักล่ามากฝีมือ','ปราบมอนสเตอร์ 100 ตัว'],kill1000:['ตำนานแห่งพงไพร','ปราบมอนสเตอร์ 1,000 ตัว'],sprout:['ขาบี้ต้นอ่อน','ปราบ Sproutling 50 ตัว'],lupe:['ผู้ทลายฝูง','ปราบ Grey Lupe 50 ตัว'],
  lv10:['ออกเดินทาง','ถึงเลเวลฐาน 10'],lv25:['ผ่านศึกมาแล้ว','ถึงเลเวลฐาน 25'],lv50:['วีรบุรุษแห่ง Sigilheart','ถึงเลเวลฐาน 50'],job:['เสียงเรียก','เลือกอาชีพที่หอกิลด์'],job2:['เชี่ยวชาญ','เปลี่ยนเป็นอาชีพขั้นสูง'],
  boss1:['ผู้ล้มยักษ์','ช่วยล้มบอส 1 ครั้ง'],boss10:['ฝันร้ายของบอส','ช่วยล้มบอส 10 ครั้ง'],sig:['โชคเข้าข้าง','เก็บซิกิลมอนสเตอร์ได้'],refine:['ภูมิใจช่างตีเหล็ก','ตีบวกอุปกรณ์ถึง +7'],craft10:['มือช่าง','ปรุงยาหรือตีของ 10 ครั้ง'],
  explore:['นักพเนจร','ไปให้ครบทุกดินแดน จนถึง Mossdeep B3'],rich:['กระเป๋าหนัก','มีโกลด์ในตัว 100,000'],tame:['เพื่อนสัตว์','จับสัตว์เลี้ยงได้'],duel:['เลือดแรก','ชนะดวล'],arena1:['ลงสังเวียน','ชนะอารีน่าจัดอันดับ'],arena10:['ขวัญใจคนดู','ชนะอารีน่าจัดอันดับ 10 ครั้ง'],
  guild:['ร่วมสาบาน','เข้าร่วมกิลด์'],keep:['ผู้พิทักษ์คริสตัล','อยู่ในกิลด์ที่ครอง Emberkeep'],friends:['เพื่อนดี','มีเพื่อนในรายชื่อ 5 คน'],
  crown1:['ผู้แทนพระองค์','ทำพระราชโองการสำเร็จ 1 ข้อ'],crown2:['พระหัตถ์แห่งราชบัลลังก์','ทำพระราชโองการครบทุกข้อในหนึ่งสัปดาห์'],crown3:['ยอดวีรชนแห่งราชบัลลังก์','ทำพระราชโองการครบทุกข้อ 4 สัปดาห์']};
const pglName=n=>{const x=ACH.find(a=>a[1]===n);return x&&ACH_TH[x[0]]?ACH_TH[x[0]][0]:n;};
const ACH_PIC={kill1:'m:sproutling',kill100:'m:hopper',kill1000:'m:thornling',sprout:'m:sproutling',lupe:'m:greylupe',boss1:'m:gloomking',boss10:'m:warlord',sig:'i:sigilbox',refine:'i:emberore',craft10:'i:red',tame:'i:tamecharm',explore:'i:waystone',job:'n:corvin',keep:'s:🏰',rich:'s:🪙',
  lv10:'s:10',lv25:'s:25',lv50:'s:50',job2:'s:✦',duel:'s:⚔',arena1:'s:🏆',arena10:'s:🏆',guild:'s:⚑',friends:'s:☺',crown1:'s:⚜',crown2:'s:⚜',crown3:'s:♛'};
function achPic(id){const s=ACH_PIC[id]||'s:★',k=s[0],v=s.slice(2);if(k==='m'&&MOBS[v])return pglPic(qcMob(v));if(k==='i'&&ITEMS[v])return pglPic(itemIconURL(v),'item');if(k==='n')return pglPic(npcPicURL(v));return pglSym(k==='s'?v:'★');}
PANELS.ach=function(){const a=achData(),th=qcTh(),L=ACH.map(x=>{let v=0;try{v=x[5](a)||0;}catch(e){}return {id:x[0],name:x[1],how:x[2],title:x[3],goal:x[4],gold:x[6],v:Math.min(v,x[4]),got:!!a.got[x[0]]};}),got=L.filter(x=>x.got),todo=L.filter(x=>!x.got).sort((p,q)=>q.v/q.goal-p.v/p.goal);
  const card=x=>{const t=th&&ACH_TH[x.id]||[x.name,x.how],ti=`<span class="qcx">${qcT('Title','ฉายา')}: <u translate="no">${esc(x.title)}</u></span>`;
    return `<div class="qcard plc ach${x.got?' got':''}"><div class="qcin">${achPic(x.id)}<span class="qctx"><b class="qct nm">${esc(t[0])}</b><span class="qcwh">${esc(t[1])}</span>${x.got?'':`<span class="abar qcbar" role="progressbar" aria-valuemin="0" aria-valuemax="${x.goal}" aria-valuenow="${x.v}" aria-label="${esc(t[0])}"><i style="width:${x.v/x.goal*100}%"></i><b>${fmt(x.v)} / ${fmt(x.goal)}</b></span>`}`+
      `<span class="qcrew">${!x.got&&x.gold?`<span class="qcg"><i class="qccoin" aria-hidden="true"></i>${fmt(x.gold)}</span>`:''}${ti}</span></span></div>`+
      (x.got?(a.title===x.id?`<span class="pldone">${qcT('Wearing','ใช้อยู่')}</span>`:`<button class="btn small" data-act="achwear" data-arg="${x.id}">${qcT('Wear','ใช้ฉายา')}</button>`):'')+`</div>`;};
  return `<h2>${qcT('Achievements','ความสำเร็จ')}</h2><div class="sub">${qcT(`${got.length} of ${L.length} done. Each one unlocks a title to wear under your name.`,`สำเร็จแล้ว ${got.length} จาก ${L.length} แต่ละข้อให้ฉายาไว้โชว์ใต้ชื่อ`)}</div>`+
    `<div class="plwear"><span>${qcT('Wearing','ฉายาตอนนี้')}: <b class="gold" translate="no">${a.title?esc(achTitle(a.title)):qcT('no title','ยังไม่ใช้')}</b></span>${a.title?`<button class="btn small" data-act="achwear" data-arg="">${qcT('Take it off','ถอด')}</button>`:''}</div>`+
    // titles you own, one tap to wear, without scrolling down to them (v2.3.712)
    (got.some(x=>x.id!==a.title)?`<div class="pltit" role="group" aria-label="${qcT('Titles you own','ฉายาที่มี')}">${got.filter(x=>x.id!==a.title).map(x=>`<button class="cxchip" translate="no" data-act="achwear" data-arg="${x.id}">${esc(x.title)}</button>`).join('')}</div>`:'')+
    (todo.length?`<h3>${qcT('Next up','ใกล้สำเร็จ')}</h3><div class="achlist qclist">${todo.map(card).join('')}</div>`:'')+(got.length?`<h3>${qcT('Done','สำเร็จแล้ว')}</h3><div class="achlist qclist">${got.map(card).join('')}</div>`:'');};

/* ---- pet guide, sigil album, equipment, world map list ---- */
{const _g=tmGuide;tmGuide=function(){let h=_g.apply(this,arguments),i=0;const ks=Object.keys(PETS);return h.replace(/<i style="background:[^"]*"><\/i>/g,()=>`<img class="plpet" src="${qcMob(ks[i++])}" alt="">`);};}
{const _pa=PANELS.album;PANELS.album=function(){let h=_pa.apply(this,arguments);
  // drawn a few at a time, the ones on screen first (js/panelfold.js)
  h=h.replace(/title="([^"]*)"><span class="albq">\?<\/span>/g,(all,n)=>{const id=albIds[n];return id?`title="${n}"><img class="albsil" src="${typeof QPIC!=='undefined'&&QPIC['m:'+id]?mobPicURL(id):PF_GIF+'#pfm:'+id}" alt="">`:all;});return h;};}
const albIds={};for(const id in MOBS)albIds[esc(MOBS[id].name)]=id;
{const _wn=worldNode;worldNode=function(id){const h=_wn.apply(this,arguments),i=typeof WA_IDS!=='undefined'?WA_IDS.indexOf(id):-1;if(i<0)return h;
  const p=land=>waCell(i,land).replace('background-position:','').split(' ').map(v=>parseFloat(v)*.55+'px').join(' ');
  return h.replace(/<span class="wsw"[^>]*><\/span>/,`<span class="plth" aria-hidden="true"><i style="background-position:${p(1)}"></i><i class="a" style="background-position:${p()}"></i></span>`);};}
function pglAfter(){if(!panel||panel.hidden)return;
  if(panelKind==='job'&&P)pglContracts();
  if(panelKind==='equip')for(const b of panel.querySelectorAll('.eqslot')){const i=b.querySelector(':scope>span.ico[style*="2a3240"]');if(!i||i.classList.contains('plslot'))continue;const p=TAB_ICON[b.dataset.slot==='acc2'?'accessory':b.dataset.slot];if(!p)continue;
      i.classList.add('plslot');i.style.background='';i.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;b.classList.add('plempty');}}
{const _rp=refreshPanel;refreshPanel=function(){const r=_rp.apply(this,arguments);try{pglAfter();}catch(e){}return r;};}

/* ---- leftover English ---- */
if(typeof TH!=='undefined')Object.assign(TH,{'Think of a friend and the charm pulls you to their side.':'นึกถึงเพื่อน แล้วเครื่องรางจะพาคุณไปหาเขา','No party members are online.':'ยังไม่มีเพื่อนในปาร์ตี้ออนไลน์',
  'Guilds belong to accounts, so they follow you to any device. Log in or sign up from the title screen to create or join one.':'กิลด์ผูกกับบัญชี เล่นเครื่องไหนก็ตามไปด้วย เข้าสู่ระบบหรือสมัครที่หน้าแรกเพื่อสร้างหรือเข้ากิลด์',
  'What happened?':'เกิดอะไรขึ้น?','Rude or abusive':'หยาบคาย คุกคาม','Spam':'สแปม','Cheating or bots':'โกงหรือใช้บอท','Bad name':'ชื่อไม่เหมาะสม','Something else':'เรื่องอื่น','Anything to add?':'อยากบอกอะไรเพิ่มไหม?','(optional)':'(ไม่ใส่ก็ได้)','Send report':'ส่งรายงาน','e.g. keeps insulting people in the meadow':'เช่น ด่าคนอื่นในทุ่งหญ้าไม่หยุด',
  'No skills learned yet. Learn them in the Skills window.':'ยังไม่ได้เรียนสกิล ไปเรียนได้ที่หน้าสกิล','Brew':'ปรุง','Row 1':'แถว 1','Row 2':'แถว 2','Row 3':'แถว 3','Party for the Cinder Crypt':'หาปาร์ตี้ไป Cinder Crypt',
  'Everyone nearby sees it over your head. You can also type /heart, /gg and so on in chat.':'คนใกล้ๆ จะเห็นเหนือหัวคุณ พิมพ์ /heart หรือ /gg ในแชทก็ได้',
  'Huh?':'หืม?','No':'ไม่','LOL':'ขำ','Love':'รัก','Surprise':'ตกใจ','Sing':'ร้องเพลง','Happy':'ดีใจ','Angry':'โกรธ','Oops':'อุ๊ย','Good game':'เล่นดีมาก','Sleepy':'ง่วง','Thanks':'ขอบคุณ','Amazing':'สุดยอด','Hello':'สวัสดี','Thumbs up':'เยี่ยม','Cool':'เท่','Idea!':'คิดออกแล้ว!','Help!':'ช่วยด้วย!','On fire':'ไฟลุก','Flower':'ดอกไม้','Sorry':'ขอโทษ','Sad':'เศร้า',
  'Put items on sale, then open your shop. You sit with a sign over your head; standing up closes it.':'เลือกของที่จะขาย แล้วกดเปิดร้าน ตัวละครจะนั่งขายพร้อมป้ายเหนือหัว ลุกขึ้นเมื่อไรร้านจะปิด','Shop sign':'ชื่อร้าน','For sale':'ของที่ขาย','Nothing on sale yet. Tap an item in your bag.':'ยังไม่มีของขาย แตะไอเทมในกระเป๋า',
  'You have no companion yet. Buy a':'ยังไม่มีสัตว์เลี้ยง ซื้อ','at the General Store, wear down a tameable monster, then use the charm on it.':'ที่ร้านค้าทั่วไป ตีมอนสเตอร์ที่จับได้ให้เลือดเหลือน้อย แล้วใช้กับมัน',
  'Receive a blessing (full HP and SP)':'รับพร (ฟื้น HP และ SP เต็ม)','Muted players':'ผู้เล่นที่ปิดเสียง','Nobody. Tap a player, then More, Mute, or type /mute Name.':'ไม่มี แตะผู้เล่น แล้วเลือก เพิ่มเติม > ปิดเสียง หรือพิมพ์ /mute ชื่อ'});
const pglBonus=s=>s.replace(/Max HP/g,'HP สูงสุด').replace(/Max SP|MAXSP/g,'SP สูงสุด').replace(/SP regen/g,'ฟื้น SP').replace(/Attack speed/g,'ความเร็วโจมตี').replace(/Crit damage/g,'ดาเมจคริติคอล').replace(/Damage taken/g,'ดาเมจที่โดน').replace(/\/s\b/g,'/วิ');
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^★ Achievement: (.+)! New title: “(.+)”(?: · \+([\d,]+) gold)?\. Wear it from \/ach\.$/,(m,a,t,g)=>`★ ความสำเร็จ: ${pglName(a)}! ได้ฉายา “${t}”${g?` · +${g} โกลด์`:''} ใส่ได้ที่หน้าความสำเร็จ`],[/^Title unlocked: (.+?)(?: · \+([\d,]+) gold)?$/,(m,t,g)=>`ได้ฉายา: ${t}${g?` · +${g} โกลด์`:''}`],[/^Every sigil you have held is kept here\..*fill all (\d+) for \+1 to every stat\. Pages done:$/,'ซิกิลทุกชิ้นที่เคยได้จะถูกจดไว้ที่นี่ เก็บครบหน้าไหนได้โบนัสถาวรของหน้านั้น ครบทั้ง $1 หน้า ได้ทุกสถานะ +1 ครบแล้ว:'],[/^(✓ )?Bonus: (.+)$/,(m,a,b)=>`${a||''}โบนัส: ${pglBonus(b)}`],[/^All pages: (.+)$/,(m,a)=>'ครบทุกหน้า: '+pglBonus(a)],[/^(Row (\d), s|S)lot (\d):$/,(m,a,r,n)=>`${r?`แถว ${r} `:''}ช่อง ${n}:`],
  [/^☆ puts an emote on your quick bar \(E\)\. (\d+)\/(\d+) chosen\.$/,'แตะ ☆ เพื่อใส่อีโมตในแถบด่วน (E) เลือกแล้ว $1/$2'],[/^The admins will see your report and (.*)'s last few chat lines\. (.*) is not told who reported them\.$/,'แอดมินจะเห็นรายงานและแชทล่าสุดของ $1 โดย $1 จะไม่รู้ว่าใครรายงาน']);

{const st=document.createElement('style');st.textContent=`
#panel .plc{margin:8px 0!important}#panel .qclist>.plc{margin:0!important}#panel .plc .qcin{cursor:default}#panel .plc.claimed{opacity:.6}
#panel .qcpic.plsym{display:grid;place-items:center}#panel .plsym i{font:800 30px/1 var(--ui,system-ui);color:#ffd76a;text-shadow:0 2px 0 rgba(0,0,0,.45)}
#panel .pldone{font-weight:700;font-size:13px;color:#b9ee94;white-space:nowrap;padding:0 4px}
#panel .plc .btn{min-height:40px}#panel .plc .plgo:not(:disabled),#panel [data-act="tdwk"]:not(:disabled),#panel [data-act="tdgift"],#panel [data-act="tdgrand"]:not(:disabled),#panel [data-act="bchest"]:not(:disabled){color:#16300a!important;background:linear-gradient(180deg,#c9f29a,#74bf48)!important;border-color:#eaffd0!important;box-shadow:0 2px 0 #2f5a1a!important;font-weight:800}
#panel .plc.ach .qcpic{width:58px;height:58px}#panel .ach .qcrew u{text-decoration:none}#panel .ach .qcrew .qcx{white-space:normal;height:auto;min-height:25px}
#panel .plwear{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 0;padding:8px 12px;min-height:40px;border-radius:12px;background:rgba(255,205,100,.12);border:1px solid rgba(255,208,110,.4);font-size:14px}
#panel[data-kind="today"] .row{padding-left:10px!important;padding-right:10px!important;gap:10px}#panel[data-kind="today"] .tdic{width:46px;height:46px;border-radius:12px;background:radial-gradient(circle at 50% 42%,rgba(255,226,160,.3),rgba(255,210,130,.06) 72%)}#panel[data-kind="today"] .tdic img{width:42px;height:42px;object-fit:contain}#panel[data-kind="today"] .tdbar{height:8px;border-radius:4px;background:rgba(0,0,0,.4);margin:5px 0}#panel[data-kind="today"] .qcrew{margin-top:3px}
#panel .plpet{flex:none;width:48px;height:48px;object-fit:contain}
#panel .albsil{width:38px;height:38px;object-fit:contain;filter:brightness(0) invert(.82) sepia(.55) opacity(.5)}#panel .albcell{opacity:1!important}#panel .albcell:not(.got)>span:last-child{color:#cdb48c}
#panel .eqslot .plslot{display:grid;place-items:center;border-radius:9px;background:rgba(255,226,170,.09)!important;border:1px dashed rgba(255,220,150,.35)}#panel .plslot svg{width:22px;height:22px;fill:none;stroke:#e2c48a;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#panel[data-kind="equip"] .eqslot .eqk{color:#e8cf9a!important;opacity:1!important;letter-spacing:0;font-size:12.5px!important}
#panel .plth{position:relative;flex:none;width:58px;height:50px;align-self:center}#panel .plth i{position:absolute;left:0;bottom:0;width:57px;height:34px;background-image:url(img/world.webp);background-size:${WA_SHEET[0]*.55}px ${WA_SHEET[1]*.55}px}#panel .plth i.a{left:-2px;bottom:12px;width:61px;height:55px}
#panel .wnode{align-items:center;background:linear-gradient(180deg,rgba(24,14,8,.55),rgba(16,9,5,.68))!important;border-radius:12px}#panel .wnode.unseen .plth{filter:grayscale(1) brightness(.6)}
#panel .emb{background:linear-gradient(180deg,rgba(24,14,8,.55),rgba(16,9,5,.68))!important;border-color:rgba(222,180,100,.32)!important;border-radius:12px}
#panel .advcard{background:linear-gradient(180deg,rgba(24,14,8,.55),rgba(16,9,5,.7))!important;border:1px solid rgba(222,180,100,.34)!important;border-radius:14px}
#panel[data-kind="vendsetup"] .tbtns.vopen{background:linear-gradient(180deg,rgba(40,23,13,0),rgba(40,23,13,.97) 14px)!important}#panel .tbtns.vopen .btn:disabled{background:rgba(255,225,170,.1)!important;color:#bda47c!important;border-color:rgba(255,215,140,.3)!important}#panel[data-kind="vendsetup"] #vTitle{background:rgba(16,9,5,.7)!important;border-color:rgba(222,180,100,.4)!important}
#panel .wbar{background:rgba(24,13,7,.96)!important;border-color:rgba(222,180,100,.4)!important}
html body.touchui #winTabs{background:linear-gradient(0deg,rgba(40,23,13,.98) 60%,rgba(40,23,13,0))!important}@media (orientation:landscape) and (max-height:520px){html body.touchui #winTabs{background:linear-gradient(90deg,rgba(40,23,13,.98) 60%,rgba(40,23,13,0))!important}}
/* narrow phones: the button gets its own line, the words and rewards the whole width */
@media (max-width:400px){#panel .plc:is(.bty,.palcard,.row):not(.ptoff){grid-template-columns:minmax(0,1fr)!important}#panel .plc:is(.bty,.palcard,.row)>:is(.btn,.pldone){justify-self:stretch;text-align:center;margin:0}}
`;document.head.appendChild(st);}
