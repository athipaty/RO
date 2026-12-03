"use strict";
/* ================= Delete account and privacy (v2.2.0, Google Play) =================
   Settings ends with an Account part: a link to the privacy page and, when signed in, Delete account. That opens a small
   form (password again + type DELETE) that calls the server's POST /account/delete, which removes the account, every
   character, the shared storage, its market listings and its guild place. Afterwards the game forgets the login and
   goes back to the title screen without saving the deleted hero anywhere. privacy.html offers the same from the web. */
const DELA={open:false,busy:false,msg:'',bad:false};
if(typeof PANELS!=='undefined'&&PANELS.settings){const _psDA=PANELS.settings;PANELS.settings=function(){let h=_psDA.apply(this,arguments);
  h+=`<h3>Account</h3><div class="setlist">`+
    `<div class="setrow"><div class="grow"><div class="nm">Privacy</div><div class="ds">What the game keeps about you and how to delete it</div></div><a class="btn small ghost" href="privacy.html" target="_blank" rel="noopener">Open</a></div>`;
  if(ACC.token){
    h+=`<div class="setrow daRow"><div class="grow"><div class="nm">Delete account</div><div class="ds">Removes <b>${esc(ACC.username)}</b> for good: every character, the shared storage, market sales and guild place. It cannot be undone</div></div>`+
      (DELA.open?'':`<button class="btn small danger" data-act="daopen">Delete…</button>`)+`</div>`;
    if(DELA.open)h+=`<div class="daForm"><input type="password" id="daPass" placeholder="Password" autocomplete="current-password" aria-label="Password">`+
      `<input type="text" id="daWord" placeholder="Type DELETE" autocomplete="off" autocapitalize="characters" aria-label="Type DELETE to confirm">`+
      `<div class="daBtns"><button class="btn small ghost" data-act="daclose">Cancel</button><button class="btn small danger" data-act="dago" ${DELA.busy?'disabled':''}>Delete my account</button></div></div>`;
  }
  if(DELA.msg)h+=`<div class="daMsg ${DELA.bad?'bad':''}">${esc(DELA.msg)}</div>`;
  return h+`</div>`;};}
PANEL_ACTS.daopen=()=>{DELA.open=true;DELA.msg='';refreshPanel();setTimeout(()=>{const p=document.getElementById('daPass');if(p)p.focus();},50);};
PANEL_ACTS.daclose=()=>{DELA.open=false;DELA.msg='';refreshPanel();};
PANEL_ACTS.dago=async()=>{if(DELA.busy||!ACC.token)return;
  const pass=(document.getElementById('daPass')||{}).value||'',word=String((document.getElementById('daWord')||{}).value||'').trim().toUpperCase();
  if(word!=='DELETE'){DELA.msg='Type DELETE in the second box to confirm.';DELA.bad=true;refreshPanel();return;}
  DELA.busy=true;DELA.msg='Deleting…';DELA.bad=false;refreshPanel();
  try{await api('POST','/account/delete',{username:ACC.username,password:pass,confirm:'DELETE'});}
  catch(e){DELA.busy=false;DELA.msg=e.message||'Could not delete the account.';DELA.bad=true;refreshPanel();return;}
  daDone();};
// the account is gone: never save this hero again (not to the server, not as a guest) and start over at the title screen
function daDone(){DELA.busy=false;DELA.open=false;DELA.msg='';
  try{save=function(){};cloudSave=function(){};}catch(e){}
  try{localStorage.removeItem('embervale.account');}catch(e){}
  try{localStorage.setItem('embervale.deleted','1');}catch(e){}
  location.reload();}
// after the reload, say what happened on the title screen
addEventListener('DOMContentLoaded',()=>{try{if(localStorage.getItem('embervale.deleted')){localStorage.removeItem('embervale.deleted');
  setTimeout(()=>{try{acMsg('Your account was deleted.',true);}catch(e){}},300);}}catch(e){}});
{const st=document.createElement('style');st.textContent=`
.btn.danger{background:linear-gradient(#c8463a,#8e2a22);border-color:#e0705f;color:#fff}
.daForm{display:flex;flex-direction:column;gap:8px;padding:8px 10px 10px}
.daForm input{font:inherit;padding:8px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.25);background:rgba(0,0,0,.35);color:inherit}
.daBtns{display:flex;gap:8px;justify-content:flex-end}
.daMsg{padding:4px 10px 8px;font-size:13px;color:#cfe8d0}.daMsg.bad{color:#ff8a7a}`;document.head.appendChild(st);}
if(typeof TH!=='undefined')Object.assign(TH,{'Account':'บัญชี','Privacy':'ความเป็นส่วนตัว','What the game keeps about you and how to delete it':'ข้อมูลที่เกมเก็บเกี่ยวกับคุณ และวิธีลบ',
  'Open':'เปิด','Delete account':'ลบบัญชี','Delete…':'ลบ…','Password':'รหัสผ่าน','Type DELETE':'พิมพ์ DELETE','Cancel':'ยกเลิก','Delete my account':'ลบบัญชีของฉัน',
  'Type DELETE in the second box to confirm.':'พิมพ์ DELETE ในช่องที่สองเพื่อยืนยัน','Deleting…':'กำลังลบ…','Your account was deleted.':'ลบบัญชีของคุณแล้ว',
  'Could not delete the account.':'ลบบัญชีไม่สำเร็จ','Wrong username or password':'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง'});
