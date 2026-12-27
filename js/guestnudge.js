"use strict";
/* ================= (v2.3.162, user request) remind guest players to log in =================
   A guest's heroes live only on this phone: removing the app or clearing its data loses them. So:
   - the start screen says so under "Playing as a guest", with a short line in amber;
   - in the game, a guest at level 5 or more gets a small card now and then (after 8 minutes of play, then at most once
     every 40 minutes, and also on reaching level 10, 20, 30... if 15 minutes have passed): "Log in now" saves, goes back
     to the start screen and opens the log-in form; "Later" closes it. Never during the tutorial, with a window open, or
     for a player who is logged in. */
const GNUDGE={key:'embervale.guestNudge',t0:Date.now(),lv:0,shown:false};
const gnuTH=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
function gnuLast(){try{return +localStorage.getItem(GNUDGE.key)||0;}catch(e){return 0;}}
function gnuMark(){try{localStorage.setItem(GNUDGE.key,String(Date.now()));}catch(e){}}
function gnuShow(){if(GNUDGE.shown)return;let c=document.getElementById('guestNudge');
  if(!c){c=document.createElement('div');c.id='guestNudge';c.setAttribute('role','dialog');c.setAttribute('aria-live','polite');document.body.appendChild(c);
    c.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;ev.stopPropagation();if(typeof sfx==='function')sfx('click');
      if(b.dataset.gn==='login'){try{sessionStorage.setItem('embervale.openLogin','1');}catch(e){}gnuHide();if(typeof switchCharacter==='function')switchCharacter();}else gnuHide();});}
  const nm=P&&P.name?esc(String(P.name).slice(0,16)):'';
  c.innerHTML=`<b>💾 ${gnuTH('Keep '+nm+' safe','เก็บ '+nm+' ไว้ให้ปลอดภัย')}</b>
<p>${gnuTH('You are playing as a guest, so your hero is saved on this device only. If the app is removed or its data is cleared, your hero is gone. Log in (it\'s free) and your hero is kept on the server, for any device.',
'คุณกำลังเล่นแบบผู้เยี่ยมชม ตัวละครจึงถูกบันทึกไว้ในเครื่องนี้เท่านั้น ถ้าลบแอปหรือล้างข้อมูล ตัวละครจะหายไป เข้าสู่ระบบ (ฟรี) แล้วตัวละครจะถูกเก็บไว้บนเซิร์ฟเวอร์ เล่นได้ทุกเครื่อง')}</p>
<div class="gnb"><button class="btn small primary" data-gn="login">${gnuTH('Log in now','เข้าสู่ระบบเลย')}</button><button class="btn small ghost" data-gn="later">${gnuTH('Later','ไว้ทีหลัง')}</button></div>`;
  c.hidden=false;GNUDGE.shown=true;gnuMark();}
function gnuHide(){const c=document.getElementById('guestNudge');if(c)c.hidden=true;GNUDGE.shown=false;}
function gnuTick(){try{
  if(typeof ACC!=='undefined'&&ACC.token){gnuHide();return;}
  if(!running||!P||P.lv<5||document.body.classList.contains('newbie')||panelKind||P.dead)return;
  const since=Date.now()-gnuLast(),lvUp=GNUDGE.lv&&P.lv>GNUDGE.lv&&P.lv%10===0;GNUDGE.lv=P.lv;
  if((Date.now()-GNUDGE.t0>=8*60e3&&since>=40*60e3)||(lvUp&&since>=15*60e3))gnuShow();}catch(e){}}
setInterval(()=>gnuTick(),5000);
// back on the start screen after "Log in now": open the log-in form
addEventListener('load',()=>{try{if(sessionStorage.getItem('embervale.openLogin')!=='1')return;sessionStorage.removeItem('embervale.openLogin');
  if(typeof ACC!=='undefined'&&ACC.token)return;
  // (v2.3.374) the sign-in gate (js/gate.js) now owns the form: open it, as the start screen's Log in button does
  if(typeof gateSet==='function'){if(typeof gtPass==='function')gtPass(false);gateSet(true);}else TC.formOpen=true;refreshTitle();setTimeout(()=>{const u=document.getElementById('acUser');if(u)u.focus();},300);}catch(e){}});
// the start screen: a short warning under "Playing as a guest"
{const _rtGNU=refreshTitle;refreshTitle=function(){_rtGNU.apply(this,arguments);try{const bar=document.getElementById('acBar');if(!bar)return;let w=document.getElementById('gnWarn');
  const guest=!(typeof ACC!=='undefined'&&ACC.token);
  if(!w){w=document.createElement('div');w.id='gnWarn';bar.after(w);}
  w.hidden=!guest;if(guest)w.textContent=gnuTH('⚠ Saved on this device only. Log in so you never lose your heroes.','⚠ บันทึกไว้ในเครื่องนี้เท่านั้น เข้าสู่ระบบเพื่อไม่ให้ตัวละครหาย');}catch(e){}};}
try{refreshTitle();}catch(e){}
{const st=document.createElement('style');st.textContent=`
#guestNudge{position:fixed;left:50%;top:max(70px,calc(env(safe-area-inset-top) + 64px));transform:translateX(-50%);z-index:30;width:min(340px,calc(100vw - 32px));box-sizing:border-box;
  padding:12px 14px;border-radius:14px;border:1px solid rgba(240,181,74,.55);background:linear-gradient(180deg,rgba(40,30,16,.97),rgba(22,17,10,.97));color:#f3e6c8;
  box-shadow:0 10px 30px rgba(0,0,0,.55);font:13px/1.45 var(--ui,sans-serif);animation:gnIn .3s ease-out}
#guestNudge[hidden]{display:none}
#guestNudge b{display:block;font-size:15px;color:#ffd77a;margin-bottom:4px}
#guestNudge p{margin:0 0 10px;color:#e0d2b0}
#guestNudge .gnb{display:flex;gap:8px;justify-content:flex-end}
#guestNudge [data-gn="login"]{background:linear-gradient(180deg,#f6c35a,#e8913a)!important;color:#1d1408!important;border-color:#f6c35a!important;font-weight:800}
@keyframes gnIn{from{opacity:0;transform:translate(-50%,-10px)}to{opacity:1;transform:translate(-50%,0)}}
#gnWarn{margin-top:6px;font-size:12px;line-height:1.4;color:#f0b54a}#gnWarn[hidden]{display:none}`;document.head.appendChild(st);}
