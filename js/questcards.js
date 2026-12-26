"use strict";
/* ================= quests you can read at a glance (v2.3.707, owner request) =================
   Elder Hollis's dailies were a list of titles: what to do, where, and for what was one tap deeper. Now each one is a card:
   the monster (or the thing to bring) in a picture, what to do in plain words, where, the rewards as pictures, and one button:
   Accept, Show the way, or Collect. "Accept all" takes the rest at once; the Daily Chest's progress stands on top. A tap on the
   card itself still opens the story behind it. Story quests in the list get a picture and their goal too.
   Looks and taps only: goals, numbers and rewards are those of js/dailies.js and js/quests.js. */
const qcTh=()=>typeof LANG!=='undefined'&&LANG==='th',qcT=(en,th)=>qcTh()?th:en;
const qcNm=s=>`<span translate="no">${esc(s)}</span>`;
const qcRec=id=>P&&P.qs&&P.qs.dq&&P.qs.dq.list&&P.qs.dq.list[id]||null;
const qcMob=id=>typeof mobStickerURL==='function'?mobStickerURL(id):mobPicURL(id);
// what to do, in plain words
function qcTitle(id){const x=qcRec(id);return x?qcPlain(x):esc(QUESTS[id].name);}
function qcPlain(x){const m=qcNm(MOBS[x.mob].name);
  if(x.k==='boss')return qcT(`Defeat the boss ${m}`,`ล้มบอส ${m}`);
  if(x.k==='gather')return qcT(`Bring ${x.n} ${qcNm(ITEMS[x.item].name)}`,`หา ${qcNm(ITEMS[x.item].name)} ${x.n} ชิ้น`);
  const one=(mob,n)=>qcT(`Defeat ${n} ${qcNm(dqMobName(mob,n))}`,`ปราบ ${qcNm(MOBS[mob].name)} ${n} ตัว`);
  return x.k==='pair'?`${one(x.mob,x.n)}<br>${qcT(`and ${x.n2} ${qcNm(dqMobName(x.mob2,x.n2))}`,`และ ${qcNm(MOBS[x.mob2].name)} ${x.n2} ตัว`)}`:one(x.mob,x.n);}
// the same plain words as the quest's name (chat lines, the quest log, the pinned quest)
{const _db=dqBuild;dqBuild=function(id,x){const q=_db.apply(this,arguments);try{const d=document.createElement('i');d.innerHTML=qcPlain(x).replace('<br>',' ');q.name=qcT('Daily: ','ประจำวัน: ')+(x.lucky?'★ ':'')+d.textContent;}catch(e){}return q;};}
function qcPic(id){const x=qcRec(id);let a='',b='',cls='';
  if(x){if(x.k==='gather'){a=itemIconURL(x.item);b=qcMob(x.mob);cls=' item';}else{a=qcMob(x.mob);if(x.k==='pair'){b=qcMob(x.mob2);cls=' two';}else if(x.k==='boss')cls=' boss';}}
  else{const q=QUESTS[id],o=q.obj.find(o=>o.kill||o.item);a=o?(o.kill?qcMob(o.kill):itemIconURL(o.item)):npcPicURL((q.obj.find(o=>o.talk)||{}).talk||q.to);if(o&&!o.kill)cls=' item';}
  return `<span class="qcpic${cls}" aria-hidden="true"><img src="${a}" alt="">${b?`<img class="b" src="${b}" alt="">`:''}</span>`;}
function qcWhere(id){const x=qcRec(id),z=x&&dqZoneOf(x.mob);if(!z)return '';const from=x.k==='gather'?qcT(`from ${qcNm(MOBS[x.mob].name)}<br>`,`จาก ${qcNm(MOBS[x.mob].name)}<br>`):'';
  return `<span class="qcwh">${from}<i aria-hidden="true">📍</i>${qcNm(ZONES[z].name)} · Lv ${MOBS[x.mob].lv}</span>`;}
// the rewards as pictures; EXP only while it still counts (see rewardBits)
function qcRewards(r,words){const c=[];if(r.gold)c.push(`<span class="qcg" title="${qcT('Gold','โกลด์')}"><i class="qccoin" aria-hidden="true"></i>${fmt(r.gold)}${words?`<u> ${qcT('gold','โกลด์')}</u>`:''}</span>`);
  if(r.exp&&qExpUseful())c.push(`<span class="qcx" translate="no">EXP +${fmt(r.exp)}</span>`);if(r.jexp&&qJobUseful())c.push(`<span class="qcx">${qcT('Job','อาชีพ')} +${fmt(r.jexp)}</span>`);
  for(const [i,n] of r.items||[])c.push(`<span title="${esc(ITEMS[i].name)}"><img src="${itemIconURL(i)}" alt="${esc(ITEMS[i].name)}">×${n}</span>`);
  return `<span class="qcrew">${c.join('')}</span>`;}
function qcBars(id){return QUESTS[id].obj.map(o=>{const h=objHave(id,o),n=objNeed(o);return `<span class="qcbar"><i style="width:${Math.round(h/Math.max(1,n)*100)}%"></i><b>${h}/${n}</b></span>`;}).join('');}
// one card. mode: offer | busy | done | look (no button, the page behind a card and the quest log)
function qcCard(id,mode){const q=QUESTS[id],x=qcRec(id)||{},lucky=x.lucky?`<span class="qclucky">★ ${qcT('Double gold','โกลด์ 2 เท่า')}</span>`:'';
  const inn=`${qcPic(id)}<span class="qctx"><b class="qct">${qcTitle(id)}</b>${qcWhere(id)}${mode==='busy'?qcBars(id):''}${qcRewards(q.reward)}</span>`;
  if(mode==='look')return `<div class="qcard look${x.lucky?' lucky':''}">${lucky}<div class="qcin">${inn}</div></div>`;
  const cls=mode==='done'?'ready':mode==='busy'?'busy':'offer';
  // (the empty <i>: js/sheetfit.js pins a last row made only of buttons to the bottom; a card is not one)
  const btn=mode==='offer'?['qaccept',qcT('Accept','รับงาน')]:mode==='busy'?['qcway',qcT('Show the way','นำทาง')]:['qcfin',qcT('Collect','รับรางวัล')];
  return `<div class="qcard ${cls}${x.lucky?' lucky':''}">${lucky}<button type="button" class="tq qcin ${cls}" data-act="topen" data-arg="${mode}:${id}">${inn}</button><button type="button" class="btn qcgo" data-act="${btn[0]}" data-arg="${id}">${btn[1]}</button><i hidden></i></div>`;}
// the Daily Chest on top: five marks, what is in it
function qcChest(){if(typeof dcState!=='function')return '';const c=dcState(),done=Math.min(DCHEST.need,dcDone()),taken=c.day>=today()&&!c.ready,n=c.ready?DCHEST.need:done,o=dcOre();
  let pips='';for(let i=0;i<DCHEST.need;i++)pips+=`<i class="${i<n?'on':''}">${i<n?'✓':i+1}</i>`;
  return `<div class="qcchest"><img src="${itemIconURL('gearbox')}" alt=""><div><b>${taken?qcT('Daily Chest opened. See you tomorrow!','เปิดหีบของวันนี้แล้ว พรุ่งนี้มาใหม่'):c.ready?qcT('Your Daily Chest is ready!','หีบประจำวันพร้อมเปิดแล้ว!'):qcT(`Finish all ${DCHEST.need} for the Daily Chest`,`ทำครบ ${DCHEST.need} งาน รับหีบประจำวัน`)}</b><span class="qcrow"><span class="qcpips">${pips}</span>`+
    `<span class="qcrew"><span title="${esc(ITEMS.emberore.name)}"><img src="${itemIconURL('emberore')}" alt="${esc(ITEMS.emberore.name)}">×${o}</span><span title="${esc(ITEMS.glintstone.name)}"><img src="${itemIconURL('glintstone')}" alt="${esc(ITEMS.glintstone.name)}">×${o}</span><span title="Gear Box"><img src="${itemIconURL('gearbox')}" alt="Gear Box">${qcT(`${DCHEST.box*100}% chance`,`ลุ้น ${DCHEST.box*100}%`)}</span></span></span></div>`+
    (c.ready?`<button type="button" class="btn qcgo" data-act="dcopen">${qcT('Open','เปิด')}</button>`:'')+`</div>`;}
{const _pt=PANELS.talk;PANELS.talk=function(){let h=_pt.apply(this,arguments);if(!talk||!P)return h;try{
  // the page behind a card: the same card, large, instead of the lines of text
  if(talk.id){const q=QUESTS[talk.id];if(!q)return h;if(q.dq)h=h.replace(`<div class="sub">${q.name}</div>`,'').replace(/<div class="qbox">[\s\S]*?<div class="ds qrew">[\s\S]*?<\/div><\/div>/,()=>qcCard(talk.id,'look')).replace(/<div class="say talk">[\s\S]*?<\/div>/,()=>`<div class="say talk">“${esc((talk.mode==='offer'?q.offer:talk.mode==='done'?q.done:[q.wait]).join(' '))}”</div>`);
    else h=h.replace(/<div class="ds qrew">[\s\S]*?<\/div>/,()=>`<div class="ds qrew">${qcT('Rewards','รางวัล')}: ${qcRewards(q.reward,1)}</div>`);
    // the gold button is the one that says yes
    return h.replace(/<div class="tbtns">(<button class="btn" data-act="(?:qaccept|jspick)"[\s\S]*?<\/button>)(<button class="btn" data-act="tback">[\s\S]*?<\/button>)<\/div>/,(m,a,b)=>`<div class="tbtns">${b}${a.replace('class="btn"','class="btn primary"')}</div>`);}
  if(talk.qsay)h=h.replace(/<div class="say talk">[\s\S]*?<\/div>/,()=>`<div class="say talk">“${esc(talk.qsay)}”</div>`);
  const daily={done:[],offer:[],busy:[]};
  h=h.replace(/<button class="tq (ready|offer|busy)( tqmain)?" data-act="topen" data-arg="(done|offer|busy):([a-z0-9_]+)">([\s\S]*?)<\/button>/g,(all,cls,main,mode,id)=>{const q=QUESTS[id];if(!q)return all;
    if(q.dq){daily[mode].push(id);return '';}
    const o=q.obj[0],line=mode==='done'?qcT('Finished: collect your reward','เสร็จแล้ว รับรางวัลได้เลย'):o?objText(id,o).replace(/ 0\/(\d+)$/,' ×$1'):qcT('Talk to ','คุยกับ ')+npcName(q.to);
    return `<button class="tq qcstory ${cls}${main||''}" data-act="topen" data-arg="${mode}:${id}">${qcPic(id)}<span class="qctx"><b class="qct">${esc(q.name)}</b>${main?`<span class="tqtag">${qcT('Story','เนื้อเรื่อง')}</span>`:''}<span class="qcwh">${esc(line)}</span></span><b class="qcm">${cls==='ready'?'?':cls==='offer'?'!':'…'}</b></button>`;});
  const all=[...daily.done,...daily.offer,...daily.busy];
  h=h.replace(/<details class="tqd"[^>]*><summary>[\s\S]*?<\/summary><\/details>/,'');
  if(talk.npc!=='hollis'||P.cls==='novice'||!P.qs||!P.qs.dq)return h;
  const n=DCHEST.need,dn=Math.min(n,dcDone()); // quests kept from yesterday are listed too, but five fill the chest
  const head=`<div class="qchead"><h3>${qcT("Today's jobs",'งานวันนี้')} <span>${dn}/${n}</span></h3>${daily.offer.length>1?`<button type="button" class="btn small qcgo" data-act="qcall">${qcT(`Accept all ${daily.offer.length}`,`รับทั้งหมด ${daily.offer.length} งาน`)}</button>`:''}</div>`;
  const list=daily.done.map(id=>qcCard(id,'done')).join('')+daily.offer.map(id=>qcCard(id,'offer')).join('')+daily.busy.map(id=>qcCard(id,'busy')).join('');
  const body=qcChest()+(all.length?`<div class="qclist">${list}</div>`:`<div class="qcnone">${qcT('All done for today. New jobs tomorrow!','วันนี้ทำครบแล้ว พรุ่งนี้มีงานใหม่!')}</div>`);
  const sec=/class="tq /.test(h)&&typeof isNewbie==='function'&&isNewbie()?`<details class="tqd"><summary>${qcT("Today's jobs",'งานวันนี้')} <span class="wsn">${all.length}</span></summary>${body}</details>`:head+body;
  h=h.replace('<div class="tbtns"><button class="btn" data-act="close">Goodbye</button></div>','<div class="tbtns" hidden></div>'); // the ✕ is enough: a button down here covered the cards
  return h.replace('<div class="tlist">',()=>'<div class="tlist qctl">').replace('<div class="tbtns"',()=>`<div class="qcday">${sec}</div><div class="tbtns"`);
  }catch(e){return _pt.apply(this,arguments);}};}
// a daily's page shows its few words at once, with the button under them
{const _to=PANEL_ACTS.topen;PANEL_ACTS.topen=function(arg){const r=_to.apply(this,arguments),q=talk&&QUESTS[talk.id];if(q&&q.dq&&talk.mode==='offer'&&q.offer.length>1){talk.page=q.offer.length-1;refreshPanel();}return r;};}
PANEL_ACTS.qcall=()=>{if(!talk)return;const g=P.qs&&P.qs.dq;if(!g)return;for(const id of Object.keys(g.list))if(QUESTS[id]&&qAvailable(id)&&QUESTS[id].from===talk.npc)PANEL_ACTS.qaccept(id);talk.id=null;talk.page=0;refreshPanel();};
PANEL_ACTS.qcfin=id=>{if(!talk||!QUESTS[id]||!qReady(id))return;const d=QUESTS[id].done;PANEL_ACTS.qfinish(id);if(talk){talk.qsay=d[d.length-1];refreshPanel();}};
// pin it (the goal arrow follows the pinned quest) and step out of the window
PANEL_ACTS.qcway=id=>{if(!QUESTS[id]||!QS().active[id])return;if(typeof TODAY!=='undefined')TODAY.over=null;if(P.track!==id&&PANEL_ACTS.qtrack)PANEL_ACTS.qtrack(id);closePanel();
  const x=qcRec(id),z=x&&dqZoneOf(x.mob);if(z&&P.track===id)addLog(qcT(`The goal arrow now points to ${ZONES[z].name}.`,`ลูกศรชี้ทางไป ${ZONES[z].name} แล้ว`),'l-sys');};
// the quest log lists today's untaken ones with the same cards
{const _pq=PANELS.quests;PANELS.quests=function(){let h=_pq.apply(this,arguments);try{const g=P&&P.qs&&P.qs.dq;if(!g)return h;
  for(const id of Object.keys(g.list)){const q=QUESTS[id];if(!q)continue;
    if(QS().active[id]){const a=h.indexOf(`<div class="row qrow"><div class="grow"><div class="nm">${q.name}`),b=a<0?-1:h.indexOf('<div class="qbtns">',a),c=b<0?-1:h.indexOf('</div></div>',b);if(c<0)continue;
      const rd=qReady(id);h=h.slice(0,a)+`<div class="qcard log${rd?' ready':''}${qcRec(id).lucky?' lucky':''}"><div class="qcin">${qcPic(id)}<span class="qctx"><b class="qct">${qcTitle(id)}</b>${qcWhere(id)}${qcBars(id)}${rd?`<span class="qcwh qcok">${qcT('Finished: go back to ','เสร็จแล้ว กลับไปรับรางวัลที่ ')}<span>${esc(npcName(q.to))}</span></span>`:''}${qcRewards(q.reward)}</span></div>`+h.slice(b,c+6)+'</div>'+h.slice(c+12);continue;}
    if(!qAvailable(id))continue;const a=h.indexOf(`<div class="row qrow"><div class="grow"><div class="nm">${esc(q.name)}</div><div class="ds qobjs"><span class="qwait">`);if(a<0)continue;
    const e='</div></div></div>',b=h.indexOf(e,h.indexOf('qrew',a));if(b>0)h=h.slice(0,a)+qcCard(id,'look')+h.slice(b+e.length);}
  }catch(e){}return h;};}
{const st=document.createElement('style');st.textContent=`
#panel .qcday{margin-top:10px}#panel .tlist.qctl:empty{display:none}#panel .tlist.qctl~.qcday{margin-top:8px}
#panel:has(.qcday) .say.talk{min-height:0}
#panel .qchead{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:2px 0 8px}#panel .qchead h3{margin:0;border:0!important;padding:0!important;background:none!important;box-shadow:none!important}#panel .qchead h3 span{color:#ffe08a}#panel .qchead h3::after{display:none}
#panel .qchead .btn{min-height:38px;padding:4px 14px}
#panel .qcchest{display:flex;align-items:center;gap:10px;margin:0 0 10px;padding:9px 11px;border-radius:14px;background:linear-gradient(90deg,rgba(255,200,90,.2),rgba(255,200,90,.06));border:1px solid rgba(255,208,110,.5)}
#panel .qcchest>img{width:50px;height:50px;object-fit:contain;flex:none}#panel .qcchest>div{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}#panel .qcchest b{font-size:14px;line-height:1.3;color:#ffe9b0}
#panel .qcrow{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px}#panel .qcpips{display:flex;gap:4px}#panel .qcpips i{width:23px;height:23px;font-style:normal;border-radius:50%;display:grid;place-items:center;font:700 12px var(--ui,system-ui);background:rgba(0,0,0,.35);color:#cbb58c;border:1px solid rgba(255,220,150,.2)}#panel .qcpips i.on{background:linear-gradient(#ffe08a,#e0a83a);color:#3a2208;border-color:#fff0b8}
#panel .qclist{display:grid;gap:9px}
#panel .qcard{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;padding:9px 10px 9px 8px;border-radius:14px;background:linear-gradient(180deg,rgba(24,14,8,.62),rgba(16,9,5,.74));border:1px solid rgba(222,180,100,.38);box-shadow:0 2px 6px rgba(0,0,0,.3)}
#panel .qcard.look{grid-template-columns:minmax(0,1fr);margin:8px 0}
#panel .qcard.lucky{border-color:#ffd35c;background:linear-gradient(180deg,rgba(94,62,12,.6),rgba(30,18,6,.78))}
#panel .qcard.ready{border-color:#9be27a;box-shadow:0 0 0 1px rgba(155,226,122,.5),0 0 14px rgba(130,220,100,.3)}
#panel .qclucky{position:absolute;top:-8px;right:12px;padding:1px 9px;border-radius:9px;font:800 12px var(--ui,system-ui);background:linear-gradient(#ffe08a,#e8ae3a);color:#3a2208;box-shadow:0 1px 3px rgba(0,0,0,.5);z-index:1}
#panel .qcin,#panel .qcard button.tq.qcin{display:flex!important;align-items:center;gap:10px;width:100%;min-width:0;min-height:0!important;margin:0;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;color:inherit;font:inherit;text-align:left;cursor:pointer}
#panel .look .qcin{cursor:default}#panel .qcard button.qcin:focus-visible{outline:2px solid #ffe08a;outline-offset:3px;border-radius:10px}
#panel .qcpic{position:relative;flex:none;width:74px;height:74px;border-radius:12px;background:radial-gradient(circle at 50% 42%,rgba(255,226,160,.34),rgba(255,210,130,.07) 72%);display:block}
#panel .qcpic img{position:absolute;inset:3px;width:calc(100% - 6px);height:calc(100% - 6px);object-fit:contain}
#panel .qcpic.item img:first-child{inset:9px;width:calc(100% - 18px);height:calc(100% - 18px)}#panel .qcpic.item img.b{inset:auto -4px -4px auto;width:36px;height:36px}
#panel .qcpic.two img{inset:0 auto auto 0;width:50px;height:50px}#panel .qcpic.two img.b{inset:auto 0 0 auto}
#panel .qcpic.boss{background:radial-gradient(circle at 50% 42%,rgba(255,96,70,.5),rgba(255,80,60,.08) 74%)}
#panel .qctx{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:4px}
#panel .qctx b.qct{display:block;width:auto;height:auto;background:none;border-radius:0;color:#fff4dc;font-size:15.5px;font-weight:700;line-height:1.3;text-align:left}
#panel .plmap{display:inline-flex;align-items:center;min-height:44px;margin:-10px 0;padding:0 8px 0 0;background:none;border:0;box-shadow:none;font:inherit;color:#ffd98a;text-align:left;cursor:pointer}#panel .plmap span{text-decoration:underline;text-decoration-color:rgba(255,217,138,.45);text-underline-offset:3px}#panel .plmap b{margin-left:5px}
#panel .qcwh{font-size:13px;font-weight:500;line-height:1.35;color:#d9c7a4}#panel .qcwh i{font-style:normal;font-size:12px;margin-right:2px}
#panel .qcrew{display:flex;flex-wrap:wrap;gap:4px 5px}#panel .qcrew>span{display:inline-flex;align-items:center;gap:3px;height:25px;padding:0 7px 0 4px;border-radius:8px;background:rgba(255,235,195,.1);color:#ffe9b8;font:700 12.5px var(--ui,system-ui);white-space:nowrap}
#panel .qcrew img{width:21px;height:21px;object-fit:contain}#panel .qcrew .qcg{color:#ffdc6e;padding-left:6px}#panel .qcrew .qcg u{text-decoration:none;font-weight:500;color:#d9c08a;margin-left:1px}#panel .qcrew .qcx{padding:0 7px;color:#bfe6ff}
#panel .qccoin{width:14px;height:14px;border-radius:50%;background:radial-gradient(circle at 38% 34%,#fff2b0,#f0b93a 55%,#b87f1c);box-shadow:inset 0 0 0 1.5px #b87f1c}
#panel .qcbar{position:relative;display:block;width:100%;height:17px;border-radius:9px;overflow:hidden;background:rgba(0,0,0,.45);border:1px solid rgba(255,225,170,.22)}#panel .qcbar i{display:block;height:100%;background:linear-gradient(#a6e07a,#5fae3e)}
#panel .qcbar b{position:absolute;inset:0;display:grid;place-items:center;width:auto;height:auto;background:none;border-radius:0;font:700 12px var(--ui,system-ui);color:#fff;text-shadow:0 1px 2px #000}
#panel .btn.qcgo{min-height:44px;min-width:74px;padding:4px 11px!important;font-weight:800;font-size:14px;border-radius:12px;color:#2a1a04!important;background:linear-gradient(180deg,#ffe08a,#e0a83a)!important;border:1.5px solid #fff0b8!important;box-shadow:0 2px 0 #6a4a10!important}
#panel .qcard.busy .qcgo{color:#ffe9b8!important;background:rgba(255,225,160,.12)!important;border-color:rgba(255,215,140,.55)!important;box-shadow:none!important}
#panel .qcard.ready .qcgo{background:linear-gradient(180deg,#c9f29a,#74bf48)!important;border-color:#eaffd0!important;box-shadow:0 2px 0 #2f5a1a!important;color:#16300a!important}
#panel .qcnone{padding:16px;text-align:center;color:#e8d7a6;font-size:14px}
#panel .tq.qcstory{background:linear-gradient(180deg,rgba(24,14,8,.62),rgba(16,9,5,.74))!important;border-radius:14px!important;padding:8px 10px!important}#panel .tq.qcstory .qcpic{width:58px;height:58px}#panel .tq.qcstory .tqtag{margin:0}
#panel .tq.qcstory .qcm{width:26px;height:26px;font-size:16px}
#panel .qcard.log{align-items:start;margin:8px 0}#panel .qcard.log .qcin{cursor:default;align-items:flex-start}#panel .qcok{color:#b9ee94}
#panel:has(.qcard.look) .say.talk{min-height:0}
#panel[data-kind="talk"] .tbtns[hidden]{display:none!important}
@media (orientation:landscape) and (max-height:520px){#panel:has(.qcday) .say.talk{display:none}#panel .qclist{grid-template-columns:repeat(2,minmax(0,1fr))}#panel .qcday{margin-top:4px}}
@media (min-width:760px){#panel:not(.npcsheet) .qclist{grid-template-columns:repeat(auto-fit,minmax(340px,1fr))}}
`;document.head.appendChild(st);}
