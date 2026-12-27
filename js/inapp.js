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
  // (v2.3.746, owner request) one slim line: under the sign-in window while that is up, at the top of the page otherwise
  d.innerHTML=`<span class="iat">${can?(th?'เล่นเต็มจอและใช้ Google ได้ในเบราว์เซอร์':'Full screen and Google sign-in work in your browser'):
      (th?'เล่นเต็มจอ ใช้ Google: แตะ <b>•••</b> แล้วเลือก <b>เปิดในเบราว์เซอร์</b>':'Full screen, Google sign-in: tap <b>•••</b>, then <b>Open in browser</b>')}</span>`+
    (can?`<button type="button" class="btn small iago">${th?'เปิด':'Open'}</button>`:`<button type="button" class="btn small iacp">${th?'คัดลอกลิงก์':'Copy link'}</button>`)+
    `<button type="button" class="iax" aria-label="${th?'ปิด':'Close'}">✕</button>`;
  const gate=document.getElementById('gate');
  if(gate&&!gate.hidden){d.classList.add('ing');gate.appendChild(d);}else document.body.appendChild(d);
  const st=document.createElement('style');st.textContent=`#inappCard{position:fixed;left:50%;top:max(6px,env(safe-area-inset-top));transform:translateX(-50%);z-index:9000;
    width:min(400px,calc(100vw - 20px));box-sizing:border-box;padding:4px 4px 4px 14px;display:flex;align-items:center;gap:8px;border-radius:12px;background:rgba(20,24,33,.94);
    box-shadow:0 6px 20px rgba(0,0,0,.45);text-align:left;font-size:13px;line-height:1.35}
    #inappCard.ing{position:static;transform:none;width:min(400px,100%);box-shadow:none}#gate:has(#inappCard){flex-direction:column;align-items:center;gap:10px}
    @media (max-width:560px) and (max-height:700px){#title.gtOn:not(.gtNew):has(#inappCard) .t-brand h1.t-logoH img.t-logo{max-height:11vh}}
    #inappCard .iat{flex:1;min-width:0}#inappCard .iat b{color:#ffd27a}
    #inappCard .btn{flex:none;min-height:40px;white-space:nowrap;margin:0}#inappCard .iax{flex:none;width:40px;height:40px;border:0;background:none;color:inherit;font-size:15px;opacity:.7}`;
  document.head.appendChild(st);
  d.querySelector('.iax').addEventListener('click',()=>{d.remove();try{sessionStorage.setItem('embervale.inappNo','1');}catch(e){}});
  const go=d.querySelector('.iago');if(go)go.addEventListener('click',inappOpen);
  const cp=d.querySelector('.iacp');if(cp)cp.addEventListener('click',async()=>{let ok=false;try{await navigator.clipboard.writeText(location.origin+location.pathname);ok=true;}catch(e){}
    if(ok)cp.textContent=th?'คัดลอกแล้ว':'Copied';else{const t=d.querySelector('.iat');t.textContent=location.host;t.style.userSelect='text';}});}
// LINE can be asked to open the phone's browser straight away
if(INAPP.app==='LINE'&&!/[?&]openExternalBrowser=1/.test(location.search)){try{inappOpen();}catch(e){}}
setTimeout(()=>{try{inappCard();}catch(e){}},600);
