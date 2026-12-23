"use strict";
/* ================= guild war: merit points, the stars of the war, the double-points finish (v2.3.673, owner request) =================
   The server counts everything (routes/embervale/warstats.js there); this file shows it.
     Merit      points for what you do in the war yourself: knocking a rival down, standing in the ring, tower monsters, the
                Gate Warden, healing guild mates. When the war ends they turn into War Medals, win or lose, to spend at the
                Keep Herald. P.gwMedals = medals held, P.gwRes = the last results already paid.
     Stars      a card after the war: most knock-outs, most healing, longest in the ring, and your own points.
     The rush   in the last 3 minutes the crystal scores double: other music, a warm edge round the screen in the tower.
   An older server sends none of this and nothing of it shows. */
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('gwMedals','gwRes');
const WMR={me:0,rush:false,known:false,card:null};
const WMR_SHOP=[['emberore',1,5],['glintstone',1,5],['gearbox',1,30],['sigilbox',1,45]]; // item, how many, price in medals
function wmTh(){return typeof LANG!=='undefined'&&LANG==='th';}
const wmL=(en,th)=>wmTh()?th:en;
const wmTower=()=>zoneId==='keep'||!!(Z&&Z.D.tower);
const wmInt=(v,m=1e7)=>clamp(Math.floor(fin(v)),0,m);
const wmStar=x=>x&&typeof x==='object'?{name:clean(x.name,16),guild:clean(x.guild,20),emblem:embOk(x.emblem),n:wmInt(x.n,1e9)}:null;

function wmRush(on,left){if(on===WMR.rush)return;WMR.rush=on;if(!running||!P)return;
  if(on){const m=Math.max(1,Math.round((left||180)/60));addLog(wmL(`⚔ The last ${m} minutes: the crystal scores double!`,`⚔ ${m} นาทีสุดท้าย แต้มคริสตัล x2!`),'l-rare');if(wmTower()){showBanner(wmL('Double points!','แต้ม x2!'),wmL('The last minutes of the war','ช่วงสุดท้ายของวอร์'));sfx('rare');}}
  if(wmTower()&&typeof musicPlay==='function')musicPlay(on?'boss':Z.D.music||zoneId);wmEdge();}
{const _mp=musicPlay;musicPlay=function(id){return _mp.call(this,WMR.rush&&GW.war&&wmTower()?'boss':id);};}
function wmEdge(){let e=document.getElementById('gwEdge');const on=WMR.rush&&!!GW.war&&wmTower();if(!e){if(!on)return;e=document.createElement('div');e.id='gwEdge';e.setAttribute('aria-hidden','true');document.body.appendChild(e);}e.classList.toggle('on',on);}

{const _ga=guildwarAttach;guildwarAttach=function(sock){const r=_ga.apply(this,arguments);
  const take=m=>{const w=m&&typeof m==='object'?m:null;if(!w||w.me===undefined)return;WMR.known=true;WMR.me=wmInt(w.me);wmRush(!!w.rush,fin(w.left));gwBar();};
  sock.on('gwState',take);sock.on('gwInfo',m=>{if(m&&m.war)take(m.war);else if(m)wmRush(false);});
  sock.on('gwAnnounce',m=>{if(!m)return;if(m.k==='start')WMR.me=0;if(m.k==='rush')wmRush(true,fin(m.left));if(m.k==='end')wmRush(false);});
  sock.on('gwResult',m=>{try{wmResult(m,sock);}catch(e){}});return r;};}
// the server tells me what I earned; each war is paid once, then the server may forget it
function wmResult(m,sock){if(!m||typeof m!=='object'||!P||!running)return;const id=clean(m.id,60);if(!id)return;const seen=Array.isArray(P.gwRes)?P.gwRes:[];
  if(!seen.includes(id)){const n=wmInt(m.medals,40);P.gwRes=[...seen,id].slice(-5);P.gwMedals=wmInt(P.gwMedals)+n;
    addLog(wmL(`⚔ Your merit in the war: ${fmt(wmInt(m.pts))} points, ${n} War Medals.`,`⚔ ผลงานของคุณในวอร์: ${fmt(wmInt(m.pts))} แต้ม ได้เหรียญสงคราม ${n} เหรียญ`),'l-rare');save(true);wmCard(m,n);}
  if(sock)sock.emit('gwGot',{id});}
// knocked down, or healed by a guild mate: tell the server (it checks both)
if(typeof gwKnockout==='function'){const _ko=gwKnockout;gwKnockout=function(){if(!(typeof pvpDowned==='function'&&pvpDowned())&&WMR.known&&GW.sock&&GW.sock.connected)GW.sock.emit('gwKo',{});return _ko.apply(this,arguments);};}
{const _sr=supportRecv;supportRecv=function(o){const h=P?P.hp:0,r=_sr.apply(this,arguments);
  if(P&&WMR.known&&GW.war&&o&&o.peer&&P.hp>h+1&&wmTower()&&GW.sock&&GW.sock.connected)GW.sock.emit('gwHealed',{by:o.peer,n:Math.round(P.hp-h)});return r;};}

/* ---- the war bar: my points, and x2 ---- */
{const _gb=gwBar;gwBar=function(){_gb();wmEdge();const el=document.getElementById('gwBar');if(!el||el.hidden||!WMR.known)return;const t=el.querySelector('.t');if(!t)return;
  if(WMR.rush)t.insertAdjacentHTML('beforeend',' <b class="gwx2">x2</b>');if(GD.g)t.insertAdjacentHTML('beforeend',` · <span class="gwme">★ ${fmt(WMR.me)}</span>`);};}

/* ---- the card after the war ---- */
function wmClose(){if(WMR.card){WMR.card.remove();WMR.card=null;}}
function wmCard(m,medals){wmClose();const s=m.stars||{},own=m.owner&&typeof m.owner==='object'?{name:clean(m.owner.name,20),emblem:embOk(m.owner.emblem)}:null,p=m.parts||{},hp=n=>n>=10000?Math.round(n/1000)+'k':fmt(n);
  const cols=[['ring',wmL('Crystal guard','ผู้พิทักษ์คริสตัล'),'◆',n=>`${Math.floor(n/60)}:${String(n%60).padStart(2,'0')} ${wmL('in the ring','ในวง')}`],['ko',wmL('Top fighter','นักสู้ยอดเยี่ยม'),'⚔',n=>`${fmt(n)} ${wmL(n===1?'knock-out':'knock-outs','น็อค')}`],['heal',wmL('Top healer','ฮีลยอดเยี่ยม'),'✚',n=>`${hp(n)} HP`]].map(([k,t,g,f])=>[t,g,wmStar(s[k]),f]);
  const bits=[['ring',wmL('Ring','ยืนวง')],['ko',wmL('Knock-outs','น็อค')],['mob',wmL('Monsters','มอนสเตอร์')],['warden',wmL('Gate Warden','บอส')],['heal',wmL('Healing','ฮีล')]].filter(([k])=>wmInt(p[k])).map(([k,l])=>`${l} ${fmt(wmInt(p[k]))}`).join(' · ');
  const el=document.createElement('div');el.id='gwCard';el.setAttribute('role','dialog');el.setAttribute('aria-label',wmL('Stars of the war','ดาวเด่นของวอร์'));
  el.innerHTML=`<div class="wmc"><div class="wmh">${wmL('Stars of the war','ดาวเด่นของวอร์')}</div>${own?`<div class="wmo"><canvas width="56" height="56"></canvas><span><b>${esc(own.name)}</b>${wmL('holds Emberkeep','ครอง Emberkeep')}</span></div>`:`<div class="wmo"><span>${wmL('Nobody claimed Emberkeep','ยังไม่มีกิลได้ครอง Emberkeep')}</span></div>`}
    <div class="wms">${cols.map(([t,g,x,f],i)=>`<div class="wmp${x?'':' none'}${x&&x.name===P.name?' me':''}" style="--i:${i}"><i>${g}</i><em>${t}</em>${x?`<b>${esc(x.name)}</b><span>${esc(x.guild)}</span><u>${f(x.n)}</u>`:`<b>—</b><span>${wmL('nobody this time','รอบนี้ยังไม่มี')}</span>`}</div>`).join('')}</div>
    <div class="wmy"><div><em>${wmL('Your merit','ผลงานของคุณ')}</em><b>${fmt(wmInt(m.pts))}</b></div><div class="wmm">+${medals} ${wmL('War Medals','เหรียญสงคราม')}${m.won?` <small>${wmL('(winner +5)','(ทีมชนะ +5)')}</small>`:''}</div>${bits?`<p>${bits}</p>`:''}</div>
    <button class="btn" type="button">${wmL('Close','ปิด')}</button></div>`;
  document.body.appendChild(el);WMR.card=el;const c=el.querySelector('canvas');if(c&&own)drawEmblem(c.getContext('2d'),own.emblem,28,28,48);
  el.addEventListener('pointerdown',e=>e.stopPropagation());el.addEventListener('click',e=>{e.stopPropagation();if(e.target===el||e.target.closest('button'))wmClose();});sfx(m.won?'fanfare':'rare');}
addEventListener('keydown',e=>{if(WMR.card&&(e.key==='Escape'||e.key==='Enter')){e.preventDefault();e.stopPropagation();wmClose();}},true);

/* ---- the herald: how merit works, my points, the medal shop ---- */
PANEL_ACTS.gwbuy=id=>{const s=WMR_SHOP.find(x=>x[0]===id);if(!s||P.dead||wmInt(P.gwMedals)<s[2])return;P.gwMedals-=s[2];giveItem(s[0],s[1]);sfx('ping');addLog(wmL(`${ITEMS[id].name} for ${s[2]} War Medals.`,`แลก ${ITEMS[id].name} ด้วยเหรียญสงคราม ${s[2]} เหรียญ`),'l-loot');refreshPanel();save(true);};
{const _pk=PANELS.keep;PANELS.keep=()=>{let h=_pk();const have=wmInt(P.gwMedals);if(!WMR.known&&!have)return h;
  h+=`<h3>${wmL('War Medals','เหรียญสงคราม')} · ${fmt(have)}</h3><div class="sub">${wmL('Everything you do in the war earns merit: 10 for a knock-out, 1 per 3 seconds in the ring, 1 per tower monster, 30 for the Gate Warden, and up to 100 for healing guild mates. After the war it turns into medals, win or lose.','ทุกอย่างที่ทำในวอร์ได้แต้มผลงาน: น็อคศัตรู 10, ยืนในวงทุก 3 วินาทีได้ 1, มอนในหอคอยตัวละ 1, บอสประตู 30 และฮีลเพื่อนร่วมกิลได้สูงสุด 100 จบวอร์แล้วเปลี่ยนเป็นเหรียญ แพ้ก็ได้')}</div>`+
    WMR_SHOP.map(([id,n,c])=>`<div class="row"><div class="grow"><div class="nm">${esc(ITEMS[id].name)}${n>1?' ×'+n:''}</div><div class="ds">${c} ${wmL('medals','เหรียญ')}</div></div><button class="btn small" data-act="gwbuy" data-arg="${id}" ${have<c?'disabled':''}>${wmL('Trade','แลก')}</button></div>`).join('');return h;};}
{const st=document.createElement('style');st.textContent=`#gwBar .gwx2{color:#1a0c06;background:#ffc44a;border-radius:5px;padding:0 5px;font-weight:800}#gwBar .gwme{color:#ffe08a;font-weight:700}
#gwEdge{position:fixed;inset:0;z-index:3;pointer-events:none;opacity:0;transition:opacity .8s;box-shadow:inset 0 0 90px rgba(255,110,40,.42)}#gwEdge.on{opacity:1;animation:gwEdge 2.4s ease-in-out infinite}@keyframes gwEdge{50%{opacity:.55}}
#gwCard{position:fixed;inset:0;z-index:99990;display:flex;align-items:center;justify-content:center;padding:12px;background:rgba(8,6,12,.72);animation:wmIn .25s ease-out}@keyframes wmIn{from{opacity:0}}
#gwCard .wmc{width:min(520px,100%);max-height:100%;overflow:auto;box-sizing:border-box;padding:16px 18px;border-radius:18px;text-align:center;color:#f4ead6;background:linear-gradient(170deg,#3a2430,#1c1620 60%);border:1.5px solid #c9a24a;box-shadow:0 14px 40px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,236,190,.2)}
#gwCard .wmh{font:800 23px/1.2 var(--display,inherit);color:#ffd76a}#gwCard .wmo{display:flex;align-items:center;justify-content:center;gap:8px;margin:6px 0 12px;font-size:13.5px;color:#d8ccb8}#gwCard .wmo canvas{width:28px;height:28px}#gwCard .wmo b{color:#fff;margin-right:5px}
#gwCard .wms{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#gwCard .wmp{min-width:0;padding:10px 6px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,215,106,.3);animation:wmUp .4s ease-out calc(.12s*var(--i) + .1s) both}@keyframes wmUp{from{opacity:0;transform:translateY(12px)}}
#gwCard .wmp:nth-child(2){background:rgba(255,190,80,.13)}#gwCard .wmp.me{border-color:#ffd76a;box-shadow:0 0 14px rgba(255,205,90,.35)}#gwCard .wmp.none{opacity:.55}
#gwCard .wmp>*{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#gwCard .wmp i{font-style:normal;font-size:22px;line-height:1.2;color:#ffd76a}#gwCard em{font-style:normal;font-size:12px;color:#d9b76a}#gwCard .wmp b{font-size:15px;margin-top:3px}#gwCard .wmp span{font-size:12px;color:#b8ac9c}#gwCard .wmp u,#gwCard .wmp.none span{white-space:normal;line-height:1.25}#gwCard .wmp u{text-decoration:none;font-size:12.5px;font-weight:700;margin-top:4px}
#gwCard .wmy{margin:12px 0;padding:10px 12px;border-radius:12px;background:rgba(0,0,0,.28);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 12px;text-align:left}#gwCard .wmy b{font-size:22px;margin-left:8px}#gwCard .wmm{color:#ffd76a;font-weight:700;font-size:15px}#gwCard .wmm small{font-size:12px;font-weight:500;color:#d8ccb8}#gwCard .wmy p{flex-basis:100%;margin:2px 0 0;font-size:12px;color:#c8bcac}
@media (max-height:430px){#gwCard .wmc{padding:9px 14px}#gwCard .wmh{font-size:18px}#gwCard .wmo{margin:2px 0 6px}#gwCard .wmp{padding:5px 6px}#gwCard .wmp i{display:none}#gwCard .wmy{margin:7px 0;padding:6px 12px}}
@media (prefers-reduced-motion:reduce){#gwEdge.on,#gwCard,#gwCard .wmp{animation:none}}`;document.head.appendChild(st);}
