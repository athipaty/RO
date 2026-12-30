"use strict";
/* ================= the gate arch and its news board (v2.3.98, user request) =================
   The road between Hearthvale and Aurelmark gets a proper city gate: a stone arch between the two gate towers on each
   side, with lanterns and a board on top: the city's name and a news line that scrolls across like a ticker.
   Beside each arch stands a notice board (tap it): every news post in full.
   News comes from the game server (GET /news, routes/embervale/news.js); only admins (EMBERVALE_ADMINS) can post, change
   or remove it, right from the board. Each post has English and Thai text: the game shows the one for its language.
   With no posts (or no server) the board shows the latest updates built into the game. */
const gnTh=()=>typeof LANG!=='undefined'&&LANG==='th';
const gnT=(en,th)=>gnTh()?th:en;
const GN_DEFAULT=[
  {id:'d0',title:'We are now Sigilheart!',titleTh:'เราเปลี่ยนชื่อเป็น Sigilheart แล้ว!',text:'Embervale has a new name: Sigilheart. Same world, same heroes, and your characters are all safe. See you soon on Google Play!',
    textTh:'Embervale เปลี่ยนชื่อใหม่เป็น Sigilheart โลกเดิม ฮีโร่เดิม ตัวละครของทุกคนยังอยู่ครบ เจอกันบน Google Play เร็วๆ นี้!',pin:true},
  {id:'d1',title:'New: Map Sets!',titleTh:'ใหม่: ชุดประจำแผนที่!',text:'Every map has its own gear set. Hunt its monsters for the map material, bring them to Brannoc, and he forges the pieces (Forge → Map Sets). Wear all 3 for a special power.',
    textTh:'ทุกแผนที่มีชุดอุปกรณ์ของตัวเอง ล่ามอนสเตอร์เพื่อเก็บวัตถุดิบ แล้วนำไปให้บรานน็อคตีให้ (ตีเหล็ก → ชุดประจำแผนที่) สวมครบ 3 ชิ้นรับพลังพิเศษ',pin:true},
  {id:'d2',title:'Tell us your ideas',titleTh:'บอกไอเดียของคุณ',text:'Wren the Listener stands on the town square in Hearthvale. Leave a note, reply to others, and help shape the game.',
    textTh:'เร็นผู้รับฟังยืนอยู่ที่ลานกลางเมือง Hearthvale ฝากข้อความ ตอบกลับคนอื่น และช่วยกันพัฒนาเกม'},
  {id:'d3',title:'Boss sigils have powers',titleTh:'การ์ดบอสมีพลังพิเศษ',text:'Every boss sigil now has its own special power. The Grand Library lists them all (Sigil Codex).',
    textTh:'การ์ดบอสทุกใบมีพลังพิเศษของตัวเอง ดูทั้งหมดได้ที่ห้องสมุดใหญ่ (สารานุกรมการ์ด)'},
  {id:'d4',title:'Leap over trees',titleTh:'กระโดดข้ามต้นไม้ได้',text:'Jumping skills now sail over trees. Dashes and blinks are still stopped by them.',
    textTh:'สกิลกระโดดข้ามต้นไม้ได้แล้ว ส่วนสกิลพุ่งและวาร์ปยังติดต้นไม้เหมือนเดิม'}];
const GN={news:null,admin:false,at:0,busy:false,err:'',edit:null,form:null,maxTitle:60,maxText:500};
// (v2.3.737, owner request) the game's updates write themselves on the board: WHATSNEW (js/data.js), newest first, four
// versions and a button for ten more. Its headline runs on the arch too. Computer-only lines stay off phones.
const gnUpdLines=e=>(gnTh()?e[1]:e[2]).filter(s=>!(document.body.classList.contains('touchui')&&/^(จอคอม|Computers):/.test(s)));
function gnUpdPost(){const e=WHATSNEW.find(e=>gnUpdLines(e).length);return e&&{id:'updates',upd:true,title:'New update: '+(e[2][0]||''),titleTh:'อัปเดตใหม่: '+(e[1][0]||'')};}
function gnUpdHtml(){const all=WHATSNEW.filter(e=>gnUpdLines(e).length),n=GN.upN||4;
  return `<div class="gnpost gnupd"><div class="gnhead"><b>🆕 ${gnT('Latest updates','อัปเดตล่าสุด')}</b></div>`+
    all.slice(0,n).map(e=>`<div class="gnver"><span>${gnT('Version','เวอร์ชัน')} ${esc(e[0])}${e[0]===VERSION?` <i>${gnT('now','ตอนนี้')}</i>`:''}</span><ul>${gnUpdLines(e).map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>`).join('')+
    (all.length>n?`<button class="btn small" data-act="gnmore">${gnT('Earlier updates','ดูอัปเดตก่อนหน้า')}</button>`:'')+`</div>`;}
function gnList(){const u=gnUpdPost(),l=GN.news&&GN.news.length?GN.news:GN_DEFAULT;return u?[u,...l]:l;}
const gnTitle=n=>gnTh()&&n.titleTh?n.titleTh:n.title;
const gnText=n=>gnTh()&&n.textTh?n.textTh:n.text;
async function gnLoad(force){if(GN.busy||(!force&&Date.now()-GN.at<300000))return;GN.busy=true;GN.at=Date.now();
  try{const j=await api('GET','/news');GN.news=j.news||[];GN.admin=!!j.admin;GN.maxTitle=j.maxTitle||60;GN.maxText=j.maxText||500;GN.err='';}
  catch(e){GN.err=String(e&&e.message||e);}finally{GN.busy=false;}
  if(typeof panelKind!=='undefined'&&panelKind==='news')refreshPanel();}

/* ---- where: the town ↔ capital gates ---- */
// the notice board stands on the grass just inside each gate, beside the north tower
const GN_SPOT={town:[3.4,12.3],capital:[50.2,23.9]};
const gnGate=b=>b&&b.kind==='gatetower'&&!b.up&&((zoneId==='town'&&b.x===0)||(zoneId==='capital'&&Z&&Z.D&&b.x===Z.D.w-2));
{const _gzGN=getZone;getZone=function(id){const z=_gzGN.apply(this,arguments);
  try{const s=GN_SPOT[id];if(s&&z&&z.npcs&&!z.npcs.some(n=>n.role==='news'))z.npcs.push({name:'Gate Notice Board',role:'news',col:'#8a5a32',hair:'#8a5a32',x:s[0]*TILE,y:s[1]*TILE,board:true});}catch(e){}
  return z;};}
if(typeof NPC_PANELS!=='undefined'&&!NPC_PANELS.includes('news'))NPC_PANELS.push('news');
{const _ezGN=typeof enterZone==='function'?enterZone:null;if(_ezGN)enterZone=function(id){const r=_ezGN.apply(this,arguments);try{if(id==='town'||id==='capital')gnLoad();}catch(e){}return r;};}

/* ---- the arch: drawn with the near (south) gate tower, live so the ticker moves ---- */
const GN_STONE='#e4dccb',GN_STONER='#c4baa6',GN_GOLD='#e8c25a',GN_OL='#3a2716';
// the roof of a gate tower (the same shape as js/capbldg.js cbGateTower draws)
function gnTowerRoof(b){const W=CB_WALL,P=TB_P,X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,x0=X0+6,x1=X1-6,y0=Y0+6,y1=Y1-6,H=104;
  const ap=P((x0+x1)/2,(y0+y1)/2,H+42),e=BLD_CACHE.map.get(b.x+','+b.y+','+b.name),c=ctx;
  // (v2.3.806) the roof is already in the tower's picture: copy just that part over the arch
  if(e&&e.c.width&&BLD_CACHE.zone===zoneId){const q=[P(x0-4,y1+4,H),P(x1+4,y1+4,H),P(x1+4,y0-4,H)];c.save();c.beginPath();c.moveTo(ap.x,ap.y-7);q.forEach((p,i)=>c.lineTo(p.x+(i-1)*1.2,p.y+(i===1?1.2:.6)));c.closePath();c.clip();c.drawImage(e.c,e.x,e.y,e.w,e.h);c.restore();return;}
  poly([P(x0-4,y1+4,H),P(x1+4,y1+4,H),ap],W.roof,TB_OL);poly([P(x1+4,y1+4,H),P(x1+4,y0-4,H),ap],shade(W.roof,-25),TB_OL);
  ctx.fillStyle=W.gold;ctx.beginPath();ctx.arc(ap.x,ap.y-3,3,0,7);ctx.fill();}
function gnArch(b){const P=TB_P,c=ctx,T=TILE,x0=b.x*T+10,x1=(b.x+b.w)*T-10,yN=(b.y-4)*T-4,yS=b.y*T+6,L=yS-yN,h0=84,h1=102;
  const R=(u,h)=>P(x1,yS-u,h),TOP=(x,u)=>P(x,yS-u,h1);
  // the beam: its outer face and its top (the rest is hidden by the towers)
  poly([R(0,h0),R(L,h0),R(L,h1),R(0,h1)],GN_STONER,GN_OL);poly([TOP(x0,0),TOP(x1,0),TOP(x1,L),TOP(x0,L)],GN_STONE,GN_OL);
  // the curved underside of the arch and its keystone
  c.fillStyle=GN_STONER;c.strokeStyle=GN_OL;c.lineWidth=1.4;c.beginPath();const a0=R(0,h0-14),a1=R(L,h0-14),mid=R(L/2,h0+2);
  c.moveTo(a0.x,a0.y);c.quadraticCurveTo(mid.x,mid.y-14,a1.x,a1.y);c.lineTo(R(L,h0).x,R(L,h0).y);c.lineTo(R(0,h0).x,R(0,h0).y);c.closePath();c.fill();c.stroke();
  c.globalAlpha=.3;for(let u=14;u<L;u+=14)tbSeg(R(u,h0),R(u,h1),'#8a8070',.8);c.globalAlpha=1;
  tbQuad((u,h)=>R(u,h),0,h1-4,L,h1,GN_GOLD,'#8a6a1a');
  poly([R(L/2-7,h0-6),R(L/2+7,h0-6),R(L/2+5,h1-2),R(L/2-5,h1-2)],'#d8cdb4',GN_OL);
  {const k=R(L/2,h0+6);c.fillStyle=GN_GOLD;c.beginPath();c.arc(k.x,k.y,3,0,7);c.fill();}
  // two lanterns hanging under the arch
  for(const u of [16,L-16]){const top=R(u,h0-8),sw=Math.sin(now*1.6+u)*1.5,p={x:top.x+sw,y:top.y+16};tbSeg(top,p,'#3a2a1a',1.2);
    c.fillStyle='#3a2a1a';c.beginPath();c.roundRect(p.x-4.5,p.y,9,12,2);c.fill();const fl=.75+.25*Math.sin(now*9+u);
    c.fillStyle=`rgba(255,${Math.round(190+40*fl)},90,${fl})`;c.beginPath();c.roundRect(p.x-3,p.y+2,6,8,1.5);c.fill();
    const gl=c.createRadialGradient(p.x,p.y+6,1,p.x,p.y+6,18);gl.addColorStop(0,'rgba(255,210,110,.35)');gl.addColorStop(1,'rgba(255,210,110,0)');c.fillStyle=gl;c.fillRect(p.x-18,p.y-12,36,36);}
  // (v2.3.111, user report) the far tower's roof goes back on top of the beam's end, which used to cover it
  try{gnTowerRoof(b);const nb=Z.buildings.find(o=>o.kind==='gatetower'&&o.up&&o.x===b.x);if(nb)gnTowerRoof(nb);}catch(e){}
  // the board on top: the city's name, and the news ticker under it
  const bh0=h1,bh1=h1+44,m=6;c.save();const o=P(x1+1,yS,0);c.transform(ISO,-ISO/2,0,1,o.x,o.y); // now (u, -h) on the outer face
  for(const u of [m+8,L-m-8]){c.fillStyle='#5a3a1c';c.fillRect(u-2,-bh0-4,4,4);}
  c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.roundRect(m+2,-bh1+2,L-2*m,bh1-bh0-2,5);c.fill();
  c.fillStyle='#6a4426';c.strokeStyle=GN_OL;c.lineWidth=1.4;c.beginPath();c.roundRect(m,-bh1,L-2*m,bh1-bh0-4,5);c.fill();c.stroke();
  c.fillStyle='#2a3a5a';c.beginPath();c.roundRect(m+3,-bh1+3,L-2*m-6,14,3);c.fill();
  c.fillStyle=GN_GOLD;c.font='800 9.5px "Alegreya Sans",sans-serif';c.textAlign='center';c.textBaseline='middle';
  const dest=zoneId==='town'?'Aurelmark':'Hearthvale';c.fillText((zoneId==='town'?'◂ ':'')+dest.toUpperCase()+(zoneId==='town'?'':' ▸'),L/2,-bh1+10.5);
  // the ticker: every headline in turn, scrolling right to left
  const tx0=m+3,tw=L-2*m-6,ty=-bh1+20;c.fillStyle='#14100c';c.beginPath();c.roundRect(tx0,ty,tw,17,3);c.fill();
  c.save();c.beginPath();c.rect(tx0+2,ty,tw-4,17);c.clip();c.font='700 10px "Alegreya Sans",sans-serif';c.textAlign='left';
  const msg='📰 '+gnList().map(gnTitle).join('   ✦   ')+'   ✦   ',w=Math.max(40,c.measureText(msg).width),off=(now*28)%w;
  for(let x=tx0+tw-off-w;x<tx0+tw;x+=w){c.fillStyle='#ffe27a';c.fillText(msg,x,ty+9);} c.restore();
  // a little flag on each end
  for(const [u,col] of [[m+4,'#a8283a'],[L-m-4,'#2a4a8a']]){c.strokeStyle='#5a3a1c';c.lineWidth=1.4;c.beginPath();c.moveTo(u,-bh1);c.lineTo(u,-bh1-16);c.stroke();
    const wv=Math.sin(now*4+u)*2;c.fillStyle=col;c.beginPath();c.moveTo(u,-bh1-16);c.quadraticCurveTo(u+6,-bh1-15+wv,u+11,-bh1-13);c.lineTo(u,-bh1-9);c.closePath();c.fill();}
  c.restore();}
if(typeof CAP_BLD!=='undefined'&&CAP_BLD.gatetower){const _lv=CAP_BLD.gatetower.live;CAP_BLD.gatetower.live=function(b){const r=_lv?_lv.apply(this,arguments):undefined;try{if(gnGate(b))gnArch(b);}catch(e){}return r;};}

/* ---- the notice board beside the arch ---- */
function gnBoard(n){const c=ctx,x=n.x,y=n.y;
  c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(x,y+2,22,6,0,0,7);c.fill();
  for(const dx of [-16,16]){c.fillStyle='#5a3a1c';c.fillRect(x+dx-2.5,y-44,5,46);}
  c.fillStyle='#8a5a32';c.strokeStyle=GN_OL;c.lineWidth=1.6;c.beginPath();c.roundRect(x-24,y-62,48,34,4);c.fill();c.stroke();
  c.fillStyle='#6a4426';c.beginPath();c.moveTo(x-28,y-62);c.lineTo(x,y-74);c.lineTo(x+28,y-62);c.closePath();c.fill();c.stroke();
  const papers=[[-19,-58,15,12,'#f4ead0',-.06],[-2,-59,14,16,'#fff8e0',.05],[13,-57,8,11,'#e8f0ff',-.08],[-17,-44,12,12,'#ffe8e0',.07],[-3,-42,19,11,'#f4ead0',-.03]];
  for(const [px,py,w,h,col,a] of papers){c.save();c.translate(x+px+w/2,y+py+h/2);c.rotate(a);c.fillStyle=col;c.fillRect(-w/2,-h/2,w,h);
    c.fillStyle='rgba(60,40,20,.45)';for(let k=3;k<h-2;k+=3)c.fillRect(-w/2+2,-h/2+k,w-4,1);c.fillStyle='#c83a3a';c.beginPath();c.arc(0,-h/2+1.5,1.4,0,7);c.fill();c.restore();}
  return y-74;}
{const _nbGN=npcBody;npcBody=function(n){return n&&n.board?gnBoard(n):_nbGN.apply(this,arguments);};}
{const _dnGN=drawNpc;drawNpc=function(n){if(!n||!n.board)return _dnGN.apply(this,arguments);
  const top=gnBoard(n),y=top-16+Math.sin(now*2)*1.5;ctx.save();ctx.font='800 11px "Alegreya Sans",sans-serif';const t=gnT('📰 News · tap to read','📰 ข่าวสาร · แตะเพื่ออ่าน'),w=ctx.measureText(t).width+16;
  ctx.fillStyle='#fffbea';ctx.strokeStyle='#8a5a32';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(n.x-w/2,y-10,w,20,8);ctx.fill();ctx.stroke();
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#4a2a10';ctx.fillText(t,n.x,y+.5);ctx.restore();};}

/* ---- the news window ---- */
const gnDate=s=>{try{return new Date(s).toLocaleDateString(gnTh()?'th-TH':'en-GB',{day:'numeric',month:'short',year:'numeric'});}catch(e){return '';}};
function gnPostHtml(n){if(n.upd)return gnUpdHtml();const own=GN.admin&&GN.news&&GN.news.some(x=>x.id===n.id);
  return `<div class="gnpost${n.pin?' pin':''}"><div class="gnhead">${n.pin?'📌 ':''}<b>${esc(gnTitle(n))}</b>${n.at?`<span class="muted"> · ${esc(gnDate(n.at))}</span>`:''}</div>`+
    (gnText(n)?`<div class="gntext">${esc(gnText(n)).replace(/\n/g,'<br>')}</div>`:'')+
    (own?`<div class="tbtns" style="justify-content:flex-start;margin-top:4px"><button class="btn small" data-act="gnedit" data-arg="${esc(n.id)}">${gnT('Edit','แก้ไข')}</button><button class="btn small" data-act="gndel" data-arg="${esc(n.id)}">${gnT('Remove','ลบ')}</button></div>`:'')+`</div>`;}
function gnFormHtml(){const f=GN.form||(GN.form={title:'',titleTh:'',text:'',textTh:'',pin:false});
  const inp=(k,ph,max)=>`<input class="gnIn" id="gn_${k}" data-k="${k}" maxlength="${max}" placeholder="${esc(ph)}" value="${esc(f[k])}">`,
    ta=(k,ph,max)=>`<textarea class="gnIn" id="gn_${k}" data-k="${k}" maxlength="${max}" rows="3" placeholder="${esc(ph)}">${esc(f[k])}</textarea>`;
  return `<div class="gnform"><h3>${GN.edit?gnT('Change this post','แก้ไขข่าวนี้'):gnT('Post news (admin)','ลงข่าว (แอดมิน)')}</h3>`+
    inp('title','Headline (English)',GN.maxTitle)+inp('titleTh','หัวข้อ (ภาษาไทย)',GN.maxTitle)+ta('text','Message (English)',GN.maxText)+ta('textTh','ข้อความ (ภาษาไทย)',GN.maxText)+
    `<label class="gnpin"><input type="checkbox" class="gnIn" id="gn_pin" data-k="pin" ${f.pin?'checked':''}> 📌 ${gnT('Pin to the top','ปักหมุดไว้บนสุด')}</label>`+
    `<div class="tbtns" style="justify-content:flex-start"><button class="btn small" data-act="gnsave" ${GN.busy?'disabled':''}>${GN.edit?gnT('Save','บันทึก'):gnT('Post','ลงข่าว')}</button>${GN.edit?`<button class="btn small" data-act="gncancel">${gnT('Cancel','ยกเลิก')}</button>`:''}</div>`+
    (GN.err?`<div class="ds" style="color:#ef7a6f">${esc(GN.err)}</div>`:'')+`</div>`;}
// in the window the updates come right after the launch post, above the testers' form
function gnShown(){const l=gnList().slice(),i=l.findIndex(n=>n.upd);if(i>1)l.splice(1,0,l.splice(i,1)[0]);return l;}
PANELS.news=()=>{if(!GN.at)gnLoad();
  let h=`<h2>${gnT('📰 Gate News','📰 ข่าวประตูเมือง')}</h2><div class="sub">${gnT('News and updates for every traveller between Hearthvale and Aurelmark.','ข่าวและอัปเดตสำหรับนักเดินทางทุกคนระหว่าง Hearthvale และ Aurelmark')}</div>`;
  if(GN.admin)h+=gnFormHtml();
  if(GN.busy&&!GN.news)h+=`<div class="muted">${gnT('Loading…','กำลังโหลด…')}</div>`;
  return h+`<div class="gnlist">${gnShown().map(gnPostHtml).join('')}</div>`;};
document.addEventListener('input',ev=>{const t=ev.target;if(t&&t.classList&&t.classList.contains('gnIn')&&GN.form)GN.form[t.dataset.k]=t.type==='checkbox'?t.checked:t.value;},true);
document.addEventListener('change',ev=>{const t=ev.target;if(t&&t.id==='gn_pin'&&GN.form)GN.form.pin=t.checked;},true);
document.addEventListener('keydown',ev=>{const t=ev.target;if(t&&t.classList&&t.classList.contains('gnIn')){if(ev.key==='Escape')t.blur();ev.stopPropagation();}});
PANEL_ACTS.gnedit=id=>{const n=(GN.news||[]).find(x=>x.id===id);if(!n)return;GN.edit=id;GN.form={title:n.title||'',titleTh:n.titleTh||'',text:n.text||'',textTh:n.textTh||'',pin:!!n.pin};GN.err='';refreshPanel();panel.scrollTop=0;};
PANEL_ACTS.gnmore=()=>{GN.upN=(GN.upN||4)+10;sfx('click');refreshPanel();};
PANEL_ACTS.gncancel=()=>{GN.edit=null;GN.form=null;GN.err='';refreshPanel();};
PANEL_ACTS.gnsave=async()=>{const f=GN.form;if(!f||GN.busy)return;if(!String(f.title).trim()){GN.err=gnT('Write a headline first.','เขียนหัวข้อก่อน');refreshPanel();return;}
  GN.busy=true;refreshPanel();
  try{const j=GN.edit?await api('PUT','/news/'+encodeURIComponent(GN.edit),f):await api('POST','/news',f);const p=j.post;
    GN.news=(GN.news||[]).filter(x=>x.id!==p.id);GN.news.push(p);GN.news.sort((a,b)=>(b.pin-a.pin)||(new Date(b.at)-new Date(a.at)));GN.edit=null;GN.form=null;GN.err='';sfx('click');}
  catch(e){GN.err=String(e&&e.message||e);}finally{GN.busy=false;}refreshPanel();};
PANEL_ACTS.gndel=async id=>{if(GN.busy||!confirm(gnT('Remove this news post?','ลบข่าวนี้?')))return;GN.busy=true;
  try{await api('DELETE','/news/'+encodeURIComponent(id));GN.news=(GN.news||[]).filter(x=>x.id!==id);if(GN.edit===id){GN.edit=null;GN.form=null;}}
  catch(e){GN.err=String(e&&e.message||e);}finally{GN.busy=false;}refreshPanel();};
// keep the cursor where it was while the window redraws
{const _rpGN=refreshPanel;refreshPanel=function(){const a=document.activeElement,id=a&&a.classList&&a.classList.contains('gnIn')?a.id:null,sel=id&&a.type!=='checkbox'?[a.selectionStart,a.selectionEnd]:null;
  const r=_rpGN.apply(this,arguments);if(id)try{const t=document.getElementById(id);if(t){t.focus();if(sel)t.setSelectionRange(sel[0],sel[1]);}}catch(e){}return r;};}
{const st=document.createElement('style');st.textContent='.gnpost.gnupd{border-color:rgba(120,200,255,.5);background:rgba(90,170,240,.08)}.gnver{margin-top:9px;font-size:14px;line-height:1.45}.gnver>span{font-weight:700;color:#9fd4ff}.gnver i{font-style:normal;font-size:12px;padding:1px 8px;border-radius:9px;background:#2f7d4a;color:#fff}.gnver ul{margin:3px 0 0;padding-left:20px}.gnupd .btn{margin-top:10px;min-height:40px}.gnpost{padding:8px 10px;margin:6px 0;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08)}.gnpost.pin{border-color:rgba(232,194,90,.55);background:rgba(232,194,90,.08)}.gnhead{font-size:14px}.gntext{font-size:13px;margin-top:3px;line-height:1.4}.gnform{display:flex;flex-direction:column;gap:6px;margin:6px 0 10px;padding:8px;border-radius:10px;background:rgba(255,255,255,.04)}.gnform h3{margin:0}.gnform input:not([type=checkbox]),.gnform textarea{width:100%;box-sizing:border-box;padding:6px 8px;border-radius:8px;border:1px solid rgba(255,255,255,.15);background:rgba(0,0,0,.25);color:inherit;font:inherit}.gnpin{font-size:13px}';document.head.appendChild(st);}
