"use strict";
/* ================= opened inside Messenger, Facebook, LINE, Instagram, TikTok... (v2.3.189, user request) =================
   A link tapped in a chat app opens in that app's own small browser: a bar over the game, no full screen, no Add to
   Home Screen, and logins and saves can be lost when it closes. Spot those browsers and offer to open the game in the
   phone's real browser:
   - LINE opens links in the phone's browser by itself when the address has openExternalBrowser=1, so we just go there
   - Android: an intent:// link hands the page to Chrome (or the phone's default browser if Chrome is missing)
   - iPhone: no app lets a page leave by itself, so the card shows the two taps to do it (••• then Open in browser),
     with a Copy link button for Safari */
const INAPP=(()=>{const ua=navigator.userAgent||'';
  const app=/\bLine\//i.test(ua)?'LINE':/FBAN|FBAV|FB_IAB|FBIOS|FB4A|MESSENGER/i.test(ua)?(/Messenger/i.test(ua)?'Messenger':'Facebook'):
    /Instagram/i.test(ua)?'Instagram':/musical_ly|TikTok|BytedanceWebview/i.test(ua)?'TikTok':/Twitter/i.test(ua)?'X':/MicroMessenger/i.test(ua)?'WeChat':/KAKAOTALK/i.test(ua)?'KakaoTalk':null;
  return {app,ios:/iPhone|iPad|iPod/i.test(ua),android:/Android/i.test(ua)};})();
function inappUrl(jy){const u=new URL(location.href);
  if(jy)u.searchParams.set('jy',jy);
  if(INAPP.app==='LINE'){u.searchParams.set('openExternalBrowser','1');return u.toString();}
  if(INAPP.android)return `intent://${u.host}${u.pathname}${u.search}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(u.toString())};end`;
  return null;}
// (v2.3.667) the new-player report counts this as one person, not two: the id goes along (js/journey.js)
function inappOpen(){let jy='';try{if(INAPP.app==='LINE'||INAPP.android)jy=JY.hand?JY.hand():'';}catch(e){}
  const t=inappUrl(jy);if(t)location.href=t;}
function inappCard(){if(!INAPP.app||document.getElementById('inappCard'))return;
  try{if(sessionStorage.getItem('embervale.inappNo')==='1')return;}catch(e){}
  const th=typeof LANG!=='undefined'&&LANG==='th',d=document.createElement('div');d.id='inappCard';d.className='frame';d.setAttribute('role','dialog');
  const can=INAPP.app==='LINE'||INAPP.android;
  d.innerHTML=`<button type="button" class="iax" aria-label="${th?'ปิด':'Close'}">✕</button>`+
    `<b>${th?`เปิดในเบราว์เซอร์เพื่อเล่นเต็มจอ`:`Play full screen in your browser`}</b>`+
    `<p>${th?`ตอนนี้เกมเปิดอยู่ในหน้าต่างของ ${INAPP.app} ซึ่งเล่นเต็มจอไม่ได้ และอาจไม่จำการเข้าสู่ระบบ`:`You opened the game inside ${INAPP.app}. It can't go full screen there, and it may forget your login.`}</p>`+
    (can?`<button type="button" class="btn primary iago">${th?'เปิดในเบราว์เซอร์':'Open in browser'}</button>`:
      `<ol><li>${th?'แตะ <b>•••</b> ที่มุมขวา (บนหรือล่าง)':'Tap <b>•••</b> in the corner (top or bottom)'}</li><li>${th?'เลือก <b>เปิดในเบราว์เซอร์</b> หรือ <b>เปิดใน Safari</b>':'Choose <b>Open in browser</b> or <b>Open in Safari</b>'}</li></ol>`+
      `<button type="button" class="btn iacp">${th?'คัดลอกลิงก์':'Copy link'}</button>`);
  document.body.appendChild(d);
  const st=document.createElement('style');st.textContent=`#inappCard{position:fixed;left:50%;top:calc(max(10px,env(safe-area-inset-top)) + 8px);transform:translateX(-50%);z-index:9000;
    width:min(360px,calc(100vw - 24px));box-sizing:border-box;padding:14px 16px;background:#141821;box-shadow:0 10px 40px rgba(0,0,0,.6);text-align:left;font-size:14px;line-height:1.45}
    #inappCard b{display:block;font-size:16px;margin:0 22px 4px 0;color:#ffd27a}#inappCard p{margin:0 0 10px;opacity:.9}
    #inappCard ol{margin:0 0 10px;padding-left:20px}#inappCard ol b{display:inline;font-size:inherit;margin:0;color:inherit}
    #inappCard .iago,#inappCard .iacp{width:100%;min-height:42px}#inappCard .iax{position:absolute;top:6px;right:6px;width:34px;height:34px;border:0;background:none;color:inherit;font-size:16px;opacity:.7}`;
  document.head.appendChild(st);
  d.querySelector('.iax').addEventListener('click',()=>{d.remove();try{sessionStorage.setItem('embervale.inappNo','1');}catch(e){}});
  const go=d.querySelector('.iago');if(go)go.addEventListener('click',inappOpen);
  const cp=d.querySelector('.iacp');if(cp)cp.addEventListener('click',async()=>{let ok=false;try{await navigator.clipboard.writeText(location.origin+location.pathname);ok=true;}catch(e){}
    cp.textContent=ok?(th?'คัดลอกแล้ว วางใน Safari ได้เลย':'Copied: paste it into Safari'):(location.origin+location.pathname);});}
// LINE can be asked to open the phone's browser straight away
if(INAPP.app==='LINE'&&!/[?&]openExternalBrowser=1/.test(location.search)){try{inappOpen();}catch(e){}}
setTimeout(()=>{try{inappCard();}catch(e){}},600);
