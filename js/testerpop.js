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
    if(k==='have')tpopSet(TPOP.off,'1');tpopHide();if(k==='have'&&TPINV.on&&and)tpinvShow();});
  document.body.appendChild(c);}
// a quiet moment only: in the game, alive, no window open and no other card or question on screen
const tpopCalm=()=>!!(running&&P&&!P.dead&&!panelKind&&!document.hidden)&&![...document.querySelectorAll('[role="dialog"],[role="alertdialog"],#fullAsk')].some(e=>e.id!=='panel'&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
function tpopTick(){try{if(TPOP.shown){if(!running)tpopHide();return;}if(!running||!P){TPOP.t=0;return;}if(!tpopWant())return;tpopAsk();TPOP.t=tpopCalm()?TPOP.t+1:0;if(TPOP.ready&&TPOP.t>=4)tpopShow();}catch(e){}}
setInterval(()=>tpopTick(),1000);

/* ---- back in the browser although the app is installed (v2.3.769, owner request) ----
   A tester who said "Already installed", or who has opened the Play app on this phone, and now plays in the Android browser
   gets a card with a button that opens the app (an intent: link to com.sigilheart.game; without the app it goes to its Play page).
   Once per visit, at most every 12 hours. It never promises more speed: the app runs the same game in the same Chrome engine. */
const TPAPP={last:'sigilheart.tsopen',t:0,shown:false,url:'intent://ro-six-bay.vercel.app/#Intent;scheme=https;package=com.sigilheart.game;S.browser_fallback_url='+encodeURIComponent('https://play.google.com/store/apps/details?id=com.sigilheart.game')+';end'};
const tpappWant=()=>{const d=devKind();return tsShow()&&tpopGet(TPOP.off)==='1'&&d.os==='Android'&&!d.app&&!EDGE.app&&!(inStandalone()&&!isFull())&&Date.now()-(+tpopGet(TPAPP.last)||0)>=TPOP.every;};
function tpappShow(){tpopHide();TPAPP.shown=true;tpopSet(TPAPP.last,String(Date.now()));const c=document.createElement('div');c.id='testerPop';c.className='tpapp';c.setAttribute('role','dialog');c.setAttribute('aria-label',tsT('Play in the app','เล่นในแอปกัน'));
  const li=(i,b,s)=>`<li><i>${i}</i><span><b>${b}</b><small>${s}</small></span></li>`;
  c.innerHTML=`<button class="tpx" data-ta="web" aria-label="${tsT('Close','ปิด')}">✕</button><div class="tph"><img src="img/icon-192.png" alt=""><div><h4>${tsT('Play in the app!','เล่นในแอปกันเถอะ!')}</h4><p>${tsT('You are in the browser, but you already have the app','ตอนนี้เล่นในเบราว์เซอร์อยู่ แต่คุณมีแอปแล้วนะ')}</p></div></div>
<ul>${li('📱',tsT('The whole screen is the game','เต็มจอ เห็นเกมกว้างขึ้น'),tsT('No address bar in the way','ไม่มีแถบเว็บมาบัง'))}${li('👆',tsT('One tap from your home screen','แตะไอคอนเดียวเข้าเกมเลย'),tsT('No link or tab to look for','ไม่ต้องหาลิงก์หรือแท็บ'))}${li('💚',tsT('You help the test','ช่วยทดสอบได้จริง'),tsT('Playing in the app helps us open it to everyone','ยิ่งเล่นในแอป ยิ่งช่วยให้เปิดให้ทุกคนได้'))}</ul>
<a class="tpgo" data-ta="go" href="${TPAPP.url}">${tsT('Open the app','เปิดในแอป')}</a>
<div class="tps">${tsT('Same account, same hero','บัญชีเดิม ตัวละครเดิม ของอยู่ครบ')}</div><div class="tpb"><button data-ta="web">${tsT('Keep playing here','เล่นตรงนี้ต่อ')}</button></div>`;
  for(const k of ['pointerdown','click'])c.addEventListener(k,ev=>ev.stopPropagation());
  c.addEventListener('click',ev=>{const b=ev.target.closest('[data-ta]');if(!b)return;if(typeof sfx==='function')sfx('click');if(b.dataset.ta==='go'){try{save(true);}catch(e){}setTimeout(tpopHide,300);}else tpopHide();});
  document.body.appendChild(c);}
function tpappTick(){try{if(TPAPP.shown){if(!running&&document.querySelector('#testerPop.tpapp'))tpopHide();return;}if(!running||!P||!tpappWant()){TPAPP.t=0;return;}TPAPP.t=tpopCalm()?TPAPP.t+1:0;if(TPAPP.t>=4)tpappShow();}catch(e){}}
setInterval(()=>tpappTick(),1000);

/* ---- invited by an admin (v2.3.784, owner request; js/whodev.js wdInvite) ----
   The same two cards with a line on top saying the team sent it, at the next quiet moment, whatever the 12 hours say:
   the app is on this phone: open it; otherwise: get it, and "Already installed" goes on to the card that opens it. */
const TPINV={want:false,on:false,t:0};
function tpopInvited(){if(typeof WD_PLAY!=='undefined'&&WD_PLAY||!TN_LINK_ON||!tsShow())return;TPINV.want=true;TPINV.t=0;}
function tpinvShow(){const d=devKind();if(d.os==='Android'&&tpopGet(TPOP.off)==='1')tpappShow();else tpopShow();tpinvMark();}
function tpinvMark(){TPINV.want=false;TPINV.on=true;const c=document.getElementById('testerPop');if(!c||c.querySelector('.tpinv'))return;const p=document.createElement('p');p.className='tpinv';p.textContent='💌 '+tsT('An invitation from the Sigilheart team','คำเชิญจากทีมงาน Sigilheart');c.prepend(p);}
setInterval(()=>{try{if(!TPINV.want||!running||!P)return;if(document.getElementById('testerPop')){tpinvMark();return;} // one of the cards is up already: just say who sent it
  TPINV.t=tpopCalm()?TPINV.t+1:0;if(TPINV.t>=2)tpinvShow();}catch(e){}},1000);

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
#testerPop .tpinv{margin:0 34px 8px 0;color:#a6f0b0;font-weight:700;font-size:13px}#testerPop .tph{display:flex;gap:12px;align-items:center;margin:0 30px 10px 0}#testerPop .tph img{width:54px;height:54px;border-radius:13px;flex:none;box-shadow:0 3px 10px rgba(0,0,0,.45)}#testerPop .tph h4{margin:0}#testerPop .tph p{margin:2px 0 0;font-size:13.5px}
#testerPop ul{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:6px}#testerPop ul li{display:flex;gap:10px;align-items:center;margin:0;padding:7px 10px;border-radius:10px;background:rgba(0,0,0,.24)}#testerPop ul i{font-style:normal;font-size:20px;flex:none}#testerPop ul b,#testerPop ul small{display:block}#testerPop ul small{font-size:12.5px;color:#cfe3d3}
#testerPop .tps{margin-top:7px;text-align:center;font-size:13px;color:#cfe3d3}
.tsrow .tsst{display:block;width:max-content;margin-top:3px;font-size:11.5px}.tsrow .tsst.on{color:#a6f0b0}`;document.head.appendChild(st);}
