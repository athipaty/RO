"use strict";
/* ================= "Testers wanted" on the news board (v2.3.121, user request) =================
   Google Play asks new developers to run a closed test with 12+ testers for 14 days before launch. Until the launch
   (LP_OUT in js/launchposter.js) a pinned post on the gate news board asks players with an Android phone to help, with a small sign-up
   box right in the post: the email of their Google account and a name. It goes privately to the game server
   (POST /testers, routes/embervale/testers.js); the feedback board is public, so emails never go there.
   Admins see "📋 Tester list" in the post: every email, a Copy all button for the Play Console, Remove, and
   Delete all (tap twice) to clear the list after the test. */
const TS={email:'',name:'',busy:false,msg:'',err:'',list:null,open:false,armAll:false};
const tsT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
const tsDone=()=>{try{return localStorage.getItem('sigilheart.tester')||'';}catch(e){return '';}};
const tsShow=()=>!(typeof leLive==='function'&&leLive());
const TS_POST={id:'testers',pin:true,title:'Testers wanted: the Android app',titleTh:'รับสมัครผู้ทดสอบแอป Android',
  text:'Help us get Sigilheart onto Google Play! Google asks for players to test the app for 14 days before launch. If you have an Android phone, leave the email of your Google account (Gmail) below. Only the game team sees it. We will send you a link to install the test version from Google Play. Please keep it installed for the 14 days and play now and then. Thank you!',
  textTh:'ช่วยพา Sigilheart ขึ้น Google Play กันนะ! Google ให้มีผู้เล่นทดสอบแอป 14 วันก่อนเปิดตัว ถ้าคุณมีมือถือ Android ฝากอีเมลบัญชี Google (Gmail) ไว้ด้านล่าง มีแค่ทีมงานที่เห็น แล้วเราจะส่งลิงก์ติดตั้งเวอร์ชันทดสอบจาก Google Play ให้ ขอให้ติดตั้งไว้ครบ 14 วันและเข้ามาเล่นบ้างนะ ขอบคุณมาก!'};
// second on the board, right after the launch post, until launch day
{const _glTS=gnList;gnList=function(){const l=_glTS.apply(this,arguments)||[];if(!tsShow())return l;
  const rest=l.filter(n=>n.id!=='testers');const i=rest.length&&rest[0].id==='launch'?1:0;return [...rest.slice(0,i),TS_POST,...rest.slice(i)];};}

function tsFormHtml(){const done=tsDone();let h='<div class="tsbox">';
  if(done&&!TS.open)h+=`<div class="tsok">✓ ${tsT('You are on the tester list','คุณอยู่ในรายชื่อผู้ทดสอบแล้ว')} (${esc(done)}). ${tsT('Thank you!','ขอบคุณ!')}</div>
    <button class="btn small" data-act="tsedit">${tsT('Change email','เปลี่ยนอีเมล')}</button>`;
  else{if(!TS.name&&typeof P!=='undefined'&&P&&P.name)TS.name=P.name;
    h+=`<input class="tsIn" id="tsEmail" type="email" inputmode="email" autocomplete="email" maxlength="254" placeholder="${tsT('you@gmail.com','อีเมล เช่น you@gmail.com')}" value="${esc(TS.email)}">
    <input class="tsIn" id="tsName" maxlength="24" placeholder="${tsT('Your hero name','ชื่อตัวละครของคุณ')}" value="${esc(TS.name)}">
    <button class="btn small primary" data-act="tssign" ${TS.busy?'disabled':''}>${TS.busy?tsT('Sending…','กำลังส่ง…'):tsT('🤖 Sign me up','🤖 สมัครเป็นผู้ทดสอบ')}</button>
    <div class="ds">${tsT('Use the Google account you use for the Play Store on your Android phone.','ใช้บัญชี Google เดียวกับที่ใช้ Play Store บนมือถือ Android')}</div>`;}
  if(TS.msg)h+=`<div class="tsok">${esc(TS.msg)}</div>`;if(TS.err)h+=`<div class="ds" style="color:#ef7a6f">${esc(TS.err)}</div>`;
  if(typeof GN!=='undefined'&&GN.admin){h+=`<div class="tsadmin"><button class="btn small" data-act="tslist">📋 ${tsT('Tester list','รายชื่อผู้ทดสอบ')}${TS.list?` (${TS.list.length})`:''}</button><button class="btn small" data-act="tsinvite">${TS.cp==='invite'?tsT('✓ Copied','✓ คัดลอกแล้ว'):tsT('✉ Copy the invitation','✉ คัดลอกข้อความเชิญ')}</button>`;
    if(TS.list){h+=TS.list.length?`<button class="btn small" data-act="tscopy">${tsT('Copy all emails','คัดลอกอีเมลทั้งหมด')}</button>${TS.list.some(t=>!t.added)?`<button class="btn small primary" data-act="tsadded">✓ ${tsT('All of these are in the Play Console','ใส่ใน Play Console ครบแล้ว')} (${TS.list.filter(t=>!t.added).length})</button><div class="ds">${tsT('Press after saving them there: the game then tells these players to get the app.','กดหลังบันทึกใน Play Console แล้ว เกมจะเด้งบอกคนเหล่านี้ให้ไปโหลดแอป')}</div>`:''}<button class="btn small" data-act="tsdelall">${TS.armAll?tsT(`Sure? Delete all ${TS.list.length}`,`แน่ใจ? ลบทั้งหมด ${TS.list.length}`):tsT('🗑 Delete all','🗑 ลบทั้งหมด')}</button><div class="tslist">`+
      TS.list.map(t=>`<div class="tsrow"><span class="grow">${esc(t.email)}<span class="muted"> · ${esc(t.name||t.user||'')}</span><button class="btn small tsst${t.added?' on':''}" data-act="tsadded" data-arg="${esc(t.id)}">${t.added?tsT('✓ In Play Console','✓ ใส่แล้ว'):tsT('Not in Play Console yet','ยังไม่ได้ใส่')}</button></span><button class="btn small tscp" data-act="tscopy1" data-arg="${esc(t.id)}">${TS.cp===t.id?tsT('✓ Copied','✓ คัดลอกแล้ว'):tsT('Copy','คัดลอก')}</button><button class="btn small" data-act="tsdel" data-arg="${esc(t.id)}">✕</button></div>`).join('')+'</div>'
      :`<div class="muted">${tsT('Nobody yet.','ยังไม่มีใคร')}</div>`;}
    h+='</div>';}
  return h+'</div>';}
{const _gpTS=gnPostHtml;gnPostHtml=function(n){const h=_gpTS.apply(this,arguments);if(!n||n.id!=='testers')return h;
  const i=h.lastIndexOf('</div>');return h.slice(0,i)+tsFormHtml()+h.slice(i);};}

document.addEventListener('input',ev=>{const t=ev.target;if(t&&t.id==='tsEmail')TS.email=t.value;if(t&&t.id==='tsName')TS.name=t.value;},true);
document.addEventListener('keydown',ev=>{const t=ev.target;if(t&&t.classList&&t.classList.contains('tsIn')){if(ev.key==='Enter'){ev.preventDefault();PANEL_ACTS.tssign();}else if(ev.key==='Escape')t.blur();ev.stopPropagation();}},true);
PANEL_ACTS.tssign=async()=>{if(TS.busy)return;const email=String(TS.email||'').trim();TS.msg='';TS.err='';
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){TS.err=tsT('Please type the email of your Google account.','กรุณาใส่อีเมลบัญชี Google ของคุณ');refreshPanel();return;}
  TS.busy=true;refreshPanel();
  try{await api('POST','/testers',{email,name:String(TS.name||'').trim()});try{localStorage.setItem('sigilheart.tester',email.toLowerCase());}catch(e){}
    TS.open=false;TS.msg=tsT('Thank you! The game will tell you here when your app is ready to install.','ขอบคุณ! เมื่อพร้อมติดตั้งแล้ว เกมจะเด้งบอกคุณตรงนี้');sfx('fanfare');
    addLog(tsT('You signed up to test the Android app. Thank you!','คุณสมัครทดสอบแอป Android แล้ว ขอบคุณ!'),'l-good');}
  catch(e){TS.err=String(e&&e.message||e);}finally{TS.busy=false;}refreshPanel();};
PANEL_ACTS.tsedit=()=>{TS.open=true;TS.email=tsDone();TS.msg='';refreshPanel();};
PANEL_ACTS.tslist=async()=>{try{const j=await api('GET','/testers');TS.list=j.testers||[];TS.err='';}catch(e){TS.err=String(e&&e.message||e);}refreshPanel();};
// (v2.3.755, owner request) one email at a time too; the button itself says it worked
async function tsClip(s){try{await navigator.clipboard.writeText(s);return true;}catch(e){}
  try{const a=document.createElement('textarea');a.value=s;a.style.cssText='position:fixed;left:0;top:0;opacity:0';document.body.appendChild(a);a.select();const ok=document.execCommand('copy');a.remove();return ok;}catch(e){return false;}}
async function tsCopied(s,id){TS.msg='';
  if(await tsClip(s)){TS.cp=id;setTimeout(()=>{if(TS.cp===id){TS.cp=null;if(typeof panelKind!=='undefined'&&(panelKind==='news'||panelKind==='testers'))refreshPanel();}},2500);}else TS.msg=s;refreshPanel();}
PANEL_ACTS.tscopy1=id=>{const t=(TS.list||[]).find(t=>String(t.id)===String(id));if(t)return tsCopied(t.email,t.id);};
// (v2.3.756, owner request) the message to send to people who are on the Play Console list
const tsInvite=()=>tsT(`The Sigilheart Android app is open for testing! 🎉
1. Open this link on your phone, with the Gmail you signed up with: ${TN_LINK}
2. Press "Become a tester"
3. Install it from Google Play and log in with the same game account

Please keep it installed for the full 14 days and play now and then. Thank you!`,`แอป Sigilheart บน Android เปิดให้ทดสอบแล้ว! 🎉
1. เปิดลิงก์นี้ในมือถือ ด้วย Gmail ที่สมัครไว้: ${TN_LINK}
2. กด "เป็นผู้ทดสอบ" (Become a tester)
3. ติดตั้งจาก Google Play แล้วล็อกอินด้วยบัญชีเกมเดิม

ขอให้ติดตั้งไว้ครบ 14 วัน และเข้ามาเล่นบ่อยๆ นะ ขอบคุณมาก!`);
PANEL_ACTS.tsinvite=()=>tsCopied(tsInvite(),'invite');
PANEL_ACTS.tscopy=async()=>{const s=(TS.list||[]).map(t=>t.email).join(', ');
  if(await tsClip(s))TS.msg=tsT(`Copied ${TS.list.length} emails. Paste them into the Play Console tester list.`,`คัดลอก ${TS.list.length} อีเมลแล้ว วางในรายชื่อผู้ทดสอบของ Play Console ได้เลย`);
  else TS.msg=s;refreshPanel();};
PANEL_ACTS.tsdelall=async()=>{if(!TS.armAll){TS.armAll=true;refreshPanel();setTimeout(()=>{if(TS.armAll){TS.armAll=false;if(typeof panelKind!=='undefined'&&(panelKind==='news'||panelKind==='testers'))refreshPanel();}},5000);return;}
  TS.armAll=false;try{const j=await api('DELETE','/testers');TS.list=[];TS.msg=tsT(`Deleted ${j.removed||0} emails.`,`ลบ ${j.removed||0} อีเมลแล้ว`);}catch(e){TS.err=String(e&&e.message||e);}refreshPanel();};
PANEL_ACTS.tsdel=async id=>{try{await api('DELETE','/testers/'+encodeURIComponent(id));TS.list=(TS.list||[]).filter(t=>t.id!==id);}catch(e){TS.err=String(e&&e.message||e);}refreshPanel();};
{const st=document.createElement('style');st.textContent=`
.tsbox{display:flex;flex-direction:column;gap:6px;margin-top:8px;padding:10px;border-radius:10px;background:rgba(120,200,120,.08);border:1px solid rgba(120,200,120,.3)}
.tsbox .tsIn{padding:8px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.3);color:inherit;font:inherit;min-width:0}
.tsbox .btn{align-self:flex-start}.tsok{color:#8fe39a;font-weight:700}
.tsadmin{display:flex;flex-direction:column;gap:6px;margin-top:6px;padding-top:8px;border-top:1px dashed rgba(255,255,255,.15)}
.tslist{max-height:220px;overflow:auto;display:flex;flex-direction:column;gap:3px}.tsrow{display:flex;align-items:center;gap:6px;font-size:12px}.tsrow .btn{align-self:center;flex:none;white-space:nowrap}.tsrow .grow{flex:1;min-width:0;overflow-wrap:anywhere}`;document.head.appendChild(st);}
