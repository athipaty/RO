"use strict";
/* ================= "Your app is ready" for people who signed up to test (v2.3.760, owner request) =================
   A player who left an email with Scout Nova (js/testernpc.js, js/testers.js) gets a card soon after entering the game, once
   the owner has put that email in the Play Console and marked it in the tester list ("✓ In Play Console"). Before that the
   join page would only say "not available", so the card waits. The server answers yes or no (POST /testers/ready).
   On Android: a button to the join page. Elsewhere: copy the link for the Android phone. Once per visit, and at most every
   12 hours; "Already installed" ends it, and so does opening the game from the Google Play app (same storage as Chrome). */
const TPOP={off:'sigilheart.tsapp',last:'sigilheart.tspop',asked:false,ready:false,t:0,shown:false,every:12*36e5};
const tpopGet=k=>{try{return localStorage.getItem(k)||'';}catch(e){return '';}},tpopSet=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
if(typeof WD_PLAY!=='undefined'&&WD_PLAY)tpopSet(TPOP.off,'1');
const tpopWant=()=>TN_LINK_ON&&tsShow()&&!tpopGet(TPOP.off)&&Date.now()-(+tpopGet(TPOP.last)||0)>=TPOP.every;
async function tpopAsk(){if(TPOP.asked)return;const email=tsDone();if(!email&&!(typeof ACC!=='undefined'&&ACC.token))return;TPOP.asked=true;
  try{const r=await api('POST','/testers/ready',email?{email}:{});TPOP.ready=!!(r&&r.ready);}catch(e){}}
function tpopHide(){const c=document.getElementById('testerPop');if(c)c.remove();}
function tpopShow(){tpopHide();TPOP.shown=true;tpopSet(TPOP.last,String(Date.now()));const and=devKind().os==='Android',mail=tsDone(),c=document.createElement('div');c.id='testerPop';c.setAttribute('role','dialog');c.setAttribute('aria-label',tsT('The Android app is ready','แอป Android พร้อมให้โหลดแล้ว'));
  const who=mail?`<b class="tpm">${esc(mail)}</b>`:tsT('the Gmail you signed up with','Gmail ที่สมัครไว้');
  c.innerHTML=`<button class="tpx" data-tp="later" aria-label="${tsT('Close','ปิด')}">✕</button><h4>📱 ${tsT('Your app is ready!','แอปของคุณพร้อมแล้ว!')}</h4>
<p>${tsT('Your email is on the test list. Thank you for helping!','อีเมลของคุณเข้ารายชื่อทดสอบแล้ว ขอบคุณที่ช่วยกันนะ!')}</p>
<ol>${and?'':`<li>${tsT('Open the link on your <b>Android phone</b>','เปิดลิงก์ใน<b>มือถือ Android</b>')}</li>`}<li>${tsT('Use','ใช้บัญชี')} ${who}</li><li>${tsT('Press <b>Become a tester</b>, then install from Google Play','กด <b>เป็นผู้ทดสอบ</b> แล้วติดตั้งจาก Google Play')}</li><li>${tsT('Keep it for 14 days. Same account, same hero','เก็บแอปไว้ให้ครบ 14 วัน ล็อกอินบัญชีเดิม ตัวละครเดิม')}</li></ol>
${and?`<a class="tpgo" data-tp="go" href="${TN_LINK}" target="_blank" rel="noopener">${tsT('Get the app','ไปโหลดแอปเลย')}</a>`:`<button class="tpgo" data-tp="copy">${tsT('Copy the link','คัดลอกลิงก์')}</button>`}
<div class="tpb"><button data-tp="have">${tsT('Already installed','ติดตั้งแล้ว')}</button><button data-tp="later">${tsT('Later','ไว้ทีหลัง')}</button></div>`;
  for(const k of ['pointerdown','click'])c.addEventListener(k,ev=>ev.stopPropagation());
  c.addEventListener('click',async ev=>{const b=ev.target.closest('[data-tp]');if(!b)return;if(typeof sfx==='function')sfx('click');const k=b.dataset.tp;
    if(k==='copy'){b.textContent=await tsClip(TN_LINK)?tsT('✓ Copied','✓ คัดลอกแล้ว'):TN_LINK;return;}
    if(k==='have')tpopSet(TPOP.off,'1');tpopHide();});
  document.body.appendChild(c);}
// a quiet moment only: in the game, alive, no window open and no other card or question on screen
const tpopCalm=()=>!!(running&&P&&!P.dead&&!panelKind&&!document.hidden)&&![...document.querySelectorAll('[role="dialog"],[role="alertdialog"],#fullAsk')].some(e=>e.id!=='panel'&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
function tpopTick(){try{if(TPOP.shown){if(!running)tpopHide();return;}if(!running||!P){TPOP.t=0;return;}if(!tpopWant())return;tpopAsk();TPOP.t=tpopCalm()?TPOP.t+1:0;if(TPOP.ready&&TPOP.t>=4)tpopShow();}catch(e){}}
setInterval(()=>tpopTick(),1000);

// the tester list: who is in the Play Console already (that is what lets the card show)
PANEL_ACTS.tsadded=async id=>{const l=TS.list||[],one=l.find(t=>String(t.id)===String(id)),ids=one?[one.id]:l.filter(t=>!t.added).map(t=>t.id),on=one?!one.added:true;if(!ids.length)return;
  try{await api('POST','/testers/added',{ids,on});for(const t of l)if(ids.includes(t.id))t.added=on;TS.err='';}catch(e){TS.err=String(e&&e.message||e);}refreshPanel();};
{const st=document.createElement('style');st.textContent=`
#testerPop{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:45;width:min(350px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;box-sizing:border-box;padding:16px;border-radius:16px;
  border:2px solid #e8c25a;background:linear-gradient(180deg,#1f5a3a,#12301f);color:#f4f0e6;box-shadow:0 12px 36px rgba(0,0,0,.6);font:14px/1.45 var(--ui,sans-serif);animation:tpIn .25s ease-out}
@keyframes tpIn{from{opacity:0;transform:translate(-50%,-46%)}to{opacity:1;transform:translate(-50%,-50%)}}
#testerPop~#fullAsk,#testerPop~#jypoll{visibility:hidden}
#testerPop h4{margin:0 30px 6px 0;font-size:18px;color:#ffe27a}#testerPop p{margin:0 0 8px}#testerPop ol{margin:0 0 12px;padding-left:20px}#testerPop li{margin:3px 0}#testerPop .tpm{color:#a6f0b0;overflow-wrap:anywhere}
#testerPop button,#testerPop .tpgo{font:inherit;cursor:pointer;touch-action:manipulation}
#testerPop .tpx{position:absolute;top:6px;right:6px;width:40px;height:40px;border:0;background:none;color:#d8e6da;font-size:17px}
#testerPop .tpgo{display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:100%;min-height:48px;padding:6px 12px;border:0;border-radius:12px;background:linear-gradient(180deg,#ffd76a,#eda23a);color:#2a1a06;font-weight:800;font-size:16px;text-decoration:none;overflow-wrap:anywhere}
#testerPop .tpb{display:flex;gap:8px;margin-top:8px}#testerPop .tpb button{flex:1;min-height:42px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:inherit}
.tsrow .tsst{display:block;width:max-content;margin-top:3px;font-size:11.5px}.tsrow .tsst.on{color:#a6f0b0}`;document.head.appendChild(st);}
