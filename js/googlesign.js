"use strict";
/* ================= Sign in with Google, optional (v2.3.190, user request; v2.3.191 shown without opening Log in) =================
   Username + password accounts work as before; Google is one more way in.
   - The server says whether it is turned on (GET /google-config gives the client ID, or null), so nothing shows until
     the server has EMBERVALE_GOOGLE_CLIENT_ID set.
   - Title screen, logged out: Google's own button under the login form. A known Google account logs straight in; a new
     one is asked to choose a username (the same rules as other accounts), then the account is made.
   - Title screen, logged in with a password account that is not linked yet: "Connect Google", so next time one tap is
     enough. The server answers /characters with google:true once linked.
   - Settings > Delete account: a Google account confirms with Google instead of a password.
   - Inside Messenger, LINE and other in-app browsers Google refuses to sign in, so the button is replaced by a note
     (inapp.js already offers to open the game in the real browser).
   The game only passes Google's credential to our server, which checks it with Google. Only the Google account's id is
   kept: no email, no name, no picture. */
const GSI={cid:null,ready:false,cred:null,busy:false};
const gsT=(en,th)=>(typeof LANG!=='undefined'&&LANG==='th')?th:en;
const gsBlocked=()=>typeof INAPP!=='undefined'&&!!INAPP.app;
// remember from the server whether this account is linked to Google
if(typeof api==='function'){const _apiGS=api;api=async function(method,path){const j=await _apiGS.apply(this,arguments);
  if(method==='GET'&&path==='/characters'&&j&&typeof j==='object')ACC.google=!!j.google;return j;};}
if(typeof setAccount==='function'){const _saGS=setAccount;setAccount=function(sess){ACC.google=sess&&sess.google?true:undefined;
  if(!sess){GSI.cred=null;try{window.google&&google.accounts&&google.accounts.id.disableAutoSelect();}catch(e){}}
  return _saGS.apply(this,arguments);};}
if(typeof refreshTitle==='function'){const _rtGS=refreshTitle;refreshTitle=function(){const r=_rtGS.apply(this,arguments);gsTitle();return r;};}
function gsEls(){
  if(document.getElementById('acGoogle'))return;
  const form=document.getElementById('acIn'),out=document.getElementById('acOut');if(!form||!out)return;
  const box=document.createElement('div');box.id='acGoogle';box.hidden=true;
  box.innerHTML=`<div class="gsOr"><span>${gsT('or','หรือ')}</span></div><div class="gsBtn" id="gsBtnIn"></div>`+
    `<p class="gsNote" id="gsInapp" hidden>${gsT('Sign in with Google works in Chrome or Safari. Open the game in your browser to use it.','การเข้าสู่ระบบด้วย Google ใช้ได้ใน Chrome หรือ Safari เปิดเกมในเบราว์เซอร์เพื่อใช้งาน')}</p>`+
    `<form id="gsName" hidden><p class="gsNote">${gsT('New here! Choose a username for your account (3-16 letters, numbers or _).','ยินดีต้อนรับ! ตั้งชื่อผู้ใช้สำหรับบัญชีของคุณ (3-16 ตัว ภาษาอังกฤษ ตัวเลข หรือ _)')}</p>`+
    `<input id="gsUser" maxlength="16" placeholder="${gsT('Username','ชื่อผู้ใช้')}" autocomplete="username" aria-label="${gsT('Username','ชื่อผู้ใช้')}">`+
    `<div class="t-row"><button class="btn small" type="submit" id="gsMake">${gsT('Create account','สร้างบัญชี')}</button><button class="btn small ghost" type="button" id="gsBack">${gsT('Cancel','ยกเลิก')}</button></div></form>`;
  form.after(box);
  const link=document.createElement('div');link.id='acGLink';link.hidden=true;
  link.innerHTML=`<p class="gsNote">${gsT('Connect Google to sign in with one tap next time.','เชื่อมต่อ Google เพื่อเข้าเกมได้ในแตะเดียวครั้งหน้า')}</p><div class="gsBtn" id="gsBtnLink"></div>`;
  out.after(link);
  document.getElementById('gsName').addEventListener('submit',ev=>{ev.preventDefault();gsMakeAccount();});
  document.getElementById('gsBack').addEventListener('click',()=>{GSI.cred=null;gsRefresh();acMsg('');});}

// show or hide the Google parts of the title screen
function gsTitle(){
  const box=document.getElementById('acGoogle'),link=document.getElementById('acGLink'),form=document.getElementById('acIn');if(!box||!link||!form)return;
  const on=!!GSI.cid,inAcct=!!ACC.token,naming=!!GSI.cred&&!inAcct;
  if(naming)form.hidden=true; // refreshTitle (and titlecards' Log in toggle) decide the form otherwise
  box.hidden=!on||inAcct; // shown even while the Log in form is folded away (titlecards), so it is easy to find
  link.hidden=!on||!inAcct||!ACC.loaded||ACC.google!==false||gsBlocked()||!GSI.ready;
  document.getElementById('gsName').hidden=!naming;box.querySelector('.gsOr').hidden=naming||form.hidden;
  document.getElementById('gsBtnIn').hidden=naming||gsBlocked();
  document.getElementById('gsInapp').hidden=naming||!gsBlocked();
  if(on&&GSI.ready){if(!box.hidden)gsRender('gsBtnIn','continue_with');if(!link.hidden)gsRender('gsBtnLink','signin_with');}}
const gsRefresh=()=>{if(typeof refreshTitle==='function')refreshTitle();else gsTitle();};
function gsRender(id,text){const el=document.getElementById(id);if(!el||el.dataset.done||!GSI.ready)return;
  const w=Math.max(200,Math.min(400,Math.round(el.getBoundingClientRect().width)||260));
  try{google.accounts.id.renderButton(el,{type:'standard',theme:'filled_black',size:'large',shape:'pill',text,logo_alignment:'left',width:w,locale:gsT('en','th')});el.dataset.done='1';}catch(e){}}

// Google hands back a credential: log in, link, or (from Settings) delete
async function gsCredential(resp){
  const credential=resp&&resp.credential;if(!credential||GSI.busy)return;
  if(typeof DELA!=='undefined'&&DELA.open&&ACC.token&&running){gsDelete(credential);return;}
  GSI.busy=true;
  try{
    if(ACC.token){acMsg(gsT('Connecting Google…','กำลังเชื่อมต่อ Google…'),true);
      await api('POST','/google/link',{credential});ACC.google=true;acMsg(gsT('Google is connected. Next time just tap "Continue with Google".','เชื่อมต่อ Google แล้ว ครั้งหน้าแตะ "ดำเนินการต่อด้วย Google" ได้เลย'),true);}
    else{acMsg(gsT('Signing in with Google…','กำลังเข้าสู่ระบบด้วย Google…'),true);
      const r=await api('POST','/google',{credential});
      if(r.needName){GSI.cred=credential;acMsg('');gsRefresh();setTimeout(()=>{const u=document.getElementById('gsUser');if(u)u.focus();},50);}
      else{setAccount(r);acMsg(gsT('Welcome back!','ยินดีต้อนรับกลับ!'),true);await loadCloud();}}
  }catch(e){acMsg(e.message);}
  GSI.busy=false;gsRefresh();}

async function gsMakeAccount(){
  const username=(document.getElementById('gsUser').value||'').trim().toLowerCase();
  if(!/^[a-z0-9_]{3,16}$/.test(username)){acMsg(gsT('Username: 3-16 letters, numbers or _','ชื่อผู้ใช้: 3-16 ตัว ภาษาอังกฤษ ตัวเลข หรือ _'));return;}
  if(!GSI.cred||GSI.busy)return;GSI.busy=true;acMsg(gsT('Creating your account…','กำลังสร้างบัญชี…'),true);
  try{const r=await api('POST','/google',{credential:GSI.cred,username});GSI.cred=null;setAccount({...r,google:true});
    acMsg(gsT('Account created!','สร้างบัญชีแล้ว!'),true);await loadCloud();
    if(typeof guestSlots==='function'&&guestSlots().length)acMsg(gsT('Account created! You can move your guest characters into it below.','สร้างบัญชีแล้ว! ย้ายตัวละครแขกเข้าบัญชีได้ด้านล่าง'),true);}
  catch(e){if(e.status===401)GSI.cred=null;acMsg(e.status===401?gsT('Google sign-in expired. Please tap the Google button again.','การเข้าสู่ระบบด้วย Google หมดเวลา แตะปุ่ม Google อีกครั้ง'):e.message);}
  GSI.busy=false;gsRefresh();}

// Settings > Delete account, for an account linked to Google
async function gsDelete(credential){
  const word=String((document.getElementById('daWord')||{}).value||'').trim().toUpperCase();
  if(word!=='DELETE'){DELA.msg='Type DELETE in the second box to confirm.';DELA.bad=true;refreshPanel();return;}
  DELA.busy=true;DELA.msg='Deleting…';DELA.bad=false;refreshPanel();
  try{await api('POST','/google/delete',{credential,confirm:'DELETE'});}
  catch(e){DELA.busy=false;DELA.msg=e.message||'Could not delete the account.';DELA.bad=true;refreshPanel();return;}
  daDone();}
if(typeof PANELS!=='undefined'&&PANELS.settings){const _psGS=PANELS.settings;PANELS.settings=function(){let h=_psGS.apply(this,arguments);
  if(ACC.token&&ACC.google&&GSI.ready&&typeof DELA!=='undefined'&&DELA.open&&!gsBlocked()){
    h=h.replace('<div class="daBtns">',`<div class="gsNote">${gsT('Or type DELETE above, then confirm with Google:','หรือพิมพ์ DELETE ด้านบน แล้วยืนยันด้วย Google:')}</div><div class="gsBtn" id="gsBtnDel"></div><div class="daBtns">`);
    setTimeout(()=>gsRender('gsBtnDel','continue_with'),0);}
  return h;};}

// start: ask the server, then load Google's script only when it is turned on
async function gsStart(){gsEls();
  try{const r=await api('GET','/google-config');GSI.cid=r&&typeof r.clientId==='string'&&r.clientId?r.clientId:null;}catch(e){GSI.cid=null;}
  if(!GSI.cid||gsBlocked())return gsRefresh();
  const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;
  s.onload=()=>{try{google.accounts.id.initialize({client_id:GSI.cid,callback:gsCredential,auto_select:false,cancel_on_tap_outside:true,ux_mode:'popup',itp_support:true});GSI.ready=true;}catch(e){}gsRefresh();
    // the title screen asked the server about the account before this file ran, so ask once more whether it is linked
    if(ACC.token&&ACC.google===undefined)api('GET','/characters').then(gsRefresh,()=>{});};
  s.onerror=gsRefresh;
  document.head.appendChild(s);gsRefresh();}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',()=>setTimeout(gsStart,0));else setTimeout(gsStart,0);

{const st=document.createElement('style');st.textContent=`
#acGoogle,#acGLink{margin-top:8px}
.gsOr{display:flex;align-items:center;gap:10px;margin:6px 0 8px;font-size:12px;opacity:.7}
.gsOr::before,.gsOr::after{content:'';flex:1;height:1px;background:rgba(255,255,255,.25)}
.gsBtn{min-height:44px;display:flex;justify-content:center;color-scheme:normal}
.gsNote{font-size:12.5px;opacity:.85;margin:4px 0 6px}
#gsName input{width:100%;margin-bottom:6px}
.daForm .gsBtn{justify-content:flex-start}`;document.head.appendChild(st);}
if(typeof TH!=='undefined')Object.assign(TH,{'This account uses Google sign-in. Tap "Sign in with Google".':'บัญชีนี้ใช้การเข้าสู่ระบบด้วย Google แตะปุ่ม Google',
  'Google sign-in failed or expired. Please try again.':'เข้าสู่ระบบด้วย Google ไม่สำเร็จหรือหมดเวลา ลองอีกครั้ง','Google sign-in failed. Please try again.':'เข้าสู่ระบบด้วย Google ไม่สำเร็จ ลองอีกครั้ง',
  'Google sign-in is not available right now.':'ตอนนี้ยังใช้การเข้าสู่ระบบด้วย Google ไม่ได้','This Google account is already used by another game account.':'บัญชี Google นี้ถูกใช้กับบัญชีเกมอื่นแล้ว',
  'No game account uses this Google account.':'ไม่มีบัญชีเกมที่ใช้บัญชี Google นี้','That username is taken':'ชื่อผู้ใช้นี้มีคนใช้แล้ว','Username must be 3-16 letters, numbers or _':'ชื่อผู้ใช้ต้องมี 3-16 ตัว ภาษาอังกฤษ ตัวเลข หรือ _'});
