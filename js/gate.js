"use strict";
/* ================= the login gate (v2.3.362, user request: "make the login page better on phone and desktop, the way
   classic online RPGs log in") =================
   Opening the game now starts like an online RPG: the backdrop, the logo, and one framed sign-in window in the middle:
   ID, Password, "Remember my ID", Log in, Create account, Google, and Play as a guest. Once you are in (or pick guest),
   the character select you know comes up. Log out takes you back here.
   - Signed in already (a saved login on this device): straight to your characters, no gate.
   - Guest: the gate shows once per visit; after "Play as a guest" it stays away until the tab is closed, so going back
     to the title from the game does not ask again.
   - The real form, Google button and message line are the same elements as before (moved into the window), so the
     login code, the browser's password manager and the tests keep working.
   - Phone: the window fills the width under a smaller logo, with big touch targets; phone held sideways: logo left,
     window right; desktop: a 420px window under the full logo. */
const GATE={on:false,KEY:'sh.gate.pass',USER:'sh.lastUser',REM:'sh.rememberId'};
const gtT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
const gtPassed=()=>{try{return sessionStorage.getItem(GATE.KEY)==='1';}catch(e){return false;}};
const gtPass=v=>{try{if(v)sessionStorage.setItem(GATE.KEY,'1');else sessionStorage.removeItem(GATE.KEY);}catch(e){}};
const gtRem=()=>{try{return localStorage.getItem(GATE.REM)!=='0';}catch(e){return true;}};

(()=>{const title=document.getElementById('title'),top=document.querySelector('#title .t-top'),form=document.getElementById('acIn');
  if(!title||!top||!form)return;
  const g=document.createElement('section');g.id='gate';g.hidden=true;g.setAttribute('aria-label',gtT('Sign in','เข้าสู่ระบบ'));
  g.innerHTML=`<div class="gtWin" role="group" aria-labelledby="gtHead">
    <div class="gtBar"><h2 id="gtHead">${gtT('Sign in','เข้าสู่ระบบ')}</h2></div>
    <div class="gtBody" id="gtBody">
      <label class="gtRem"><input type="checkbox" id="gtRem"><span>${gtT('Remember my ID','จำ ID ของฉัน')}</span></label>
      <div class="gtGuest"><div class="gtOr"><span>${gtT('or','หรือ')}</span></div>
        <button type="button" class="btn" id="gtGuest">${gtT('Play as a guest','เล่นแบบผู้เยี่ยมชม')}</button>
        <p class="gtHint">${gtT('A guest hero is saved on this device only. Log in to play it anywhere.','ตัวละครผู้เยี่ยมชมบันทึกไว้ในเครื่องนี้เท่านั้น เข้าสู่ระบบเพื่อเล่นได้ทุกที่')}</p></div>
    </div></div>`;
  top.after(g);
  // the real sign-in form goes into the window, with labels the way a classic login window has them
  const body=g.querySelector('#gtBody'),rem=g.querySelector('.gtRem');
  body.prepend(form);
  const lab=(inp,text)=>{const el=document.getElementById(inp);if(!el)return;const w=el.closest('.pwWrap')||el,l=document.createElement('label');
    l.className='gtF';l.htmlFor=inp;l.textContent=text;w.before(l);};
  lab('acUser',gtT('ID','ID'));lab('acPass',gtT('Password','รหัสผ่าน'));
  const row=form.querySelector('.t-row');if(row)row.before(rem);
  const login=document.getElementById('acLogin');if(login)login.classList.add('primary');
  const u=document.getElementById('acUser');
  if(u){u.setAttribute('enterkeyhint','next');u.autocapitalize='none';u.spellcheck=false;
}
  const pw=document.getElementById('acPass');if(pw)pw.setAttribute('enterkeyhint','go');
  if(u&&pw)u.addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();pw.focus();}});
  const cb=g.querySelector('#gtRem');cb.checked=gtRem();
  cb.addEventListener('change',()=>{try{localStorage.setItem(GATE.REM,cb.checked?'1':'0');if(!cb.checked)localStorage.removeItem(GATE.USER);}catch(e){}});
  g.querySelector('#gtGuest').addEventListener('click',()=>{if(typeof sfx==='function')sfx('click');if(typeof acMsg==='function')acMsg('');gtPass(true);gateSet(false);});
  // on the character screen, "Log in" (guest) opens the gate instead of a folded form
  document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('#acOpen');if(!b||ACC.token)return;
    ev.stopImmediatePropagation();ev.preventDefault();if(typeof sfx==='function')sfx('click');gtPass(false);gateSet(true);},true);
})();

// the remembered ID goes into an empty ID box each time the window opens
function gtFillId(){const u=document.getElementById('acUser');if(!u||u.value)return;
  try{const last=localStorage.getItem(GATE.USER);if(last&&gtRem())u.value=last;}catch(e){}}

// where the moving parts live: in the window while the gate is up, in the account box otherwise
function gtPlace(){const g=document.getElementById('gate'),acct=document.getElementById('acct');if(!g||!acct)return;
  const body=document.getElementById('gtBody'),form=document.getElementById('acIn'),msg=document.getElementById('acMsg'),gs=document.getElementById('acGoogle');
  if(GATE.on){if(gs&&gs.parentNode!==body)form.after(gs);if(msg&&msg.parentNode!==body)body.insertBefore(msg,body.querySelector('.gtGuest'));}
  else if(msg&&msg.parentNode!==acct){const imp=document.getElementById('acImport');(imp||acct.lastChild).after(msg);}}

function gateSet(on){const t=document.getElementById('title'),g=document.getElementById('gate');if(!t||!g)return;
  const was=GATE.on;GATE.on=!!on;g.hidden=!GATE.on;t.classList.toggle('gtOn',GATE.on);
  if(typeof TC!=='undefined')TC.formOpen=GATE.on;
  gtPlace();
  if(GATE.on)gtFillId();
  if(was!==GATE.on){if(GATE.on&&typeof acMsg==='function')acMsg('');
    t.classList.remove('gtIn');void t.offsetWidth;t.classList.add('gtIn');
    if(typeof refreshTitle==='function')refreshTitle();
    // the keyboard should not jump up on its own on a phone; on a desktop the cursor waits in the right box
    if(GATE.on&&matchMedia('(hover:hover) and (pointer:fine)').matches)setTimeout(()=>{const u=document.getElementById('acUser'),p=document.getElementById('acPass');
      ((u&&u.value&&p)?p:u)?.focus();},60);
    try{if(typeof tcPlaceArrows==='function')requestAnimationFrame(tcPlaceArrows);}catch(e){}}}

// signed in: remember the ID (if asked) and leave the gate; signed out: back to the gate
if(typeof setAccount==='function'){const _saGT=setAccount;setAccount=function(sess){const had=!!ACC.token;
  if(sess&&sess.username&&gtRem()){try{localStorage.setItem(GATE.USER,sess.username);}catch(e){}}
  const r=_saGT.apply(this,arguments);
  if(sess){if(!had)gtChime();gateSet(false);}else if(had){gtPass(false);gateSet(true);}
  return r;};}
if(typeof refreshTitle==='function'){const _rtGT=refreshTitle;refreshTitle=function(){
  if(typeof TC!=='undefined')TC.formOpen=GATE.on;
  const r=_rtGT.apply(this,arguments);
  try{gtPlace();const note=document.getElementById('acNote');if(note&&GATE.on)note.hidden=true;
    const f=document.getElementById('acIn');if(f&&GATE.on&&!ACC.token&&!(typeof GSI!=='undefined'&&GSI.cred))f.hidden=false;}catch(e){}
  return r;};}

if(typeof TH!=='undefined')Object.assign(TH,{'Sign in':'เข้าสู่ระบบ','Remember my ID':'จำ ID ของฉัน','Play as a guest':'เล่นแบบผู้เยี่ยมชม','ID':'ID'});

(()=>{const st=document.createElement('style');st.id='gateCss';st.textContent=`
#gate{position:relative;z-index:1;display:flex;justify-content:center;padding:6px 0 18px}
#title.gtOn .t-main{display:none!important}
#title.gtOn .t-shell{min-height:100%;justify-content:center;justify-content:safe center}/* safe: a window taller than the screen starts at the top and scrolls, instead of losing the logo */
#title.gtIn #gate .gtWin{animation:gtRise .45s cubic-bezier(.2,.9,.3,1) both}
/* the characters only fade in: a transform there would unpin the phone's Continue bar (position:fixed) while it runs */
#title.gtIn:not(.gtOn) .t-main{animation:gtFade .35s ease-out both}
@keyframes gtRise{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}
@keyframes gtFade{from{opacity:0}to{opacity:1}}
.gtWin{position:relative;width:min(400px,100%);box-sizing:border-box;border-radius:18px;overflow:hidden;
  background:linear-gradient(180deg,rgba(30,26,34,.86),rgba(16,14,20,.9));border:1px solid rgba(232,194,90,.18);
  box-shadow:0 24px 60px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.05);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.gtBar{padding:20px 22px 0;text-align:center}
.gtBar h2{margin:0;font-family:var(--display);font-weight:700;font-size:26px;line-height:1;color:#ffd76a;letter-spacing:.03em}
.gtBody{display:flex;flex-direction:column;gap:12px;padding:18px 22px 20px}
#title #gate #acIn{display:grid;grid-template-columns:86px minmax(0,1fr);align-items:center;gap:10px 12px}
#title #gate .gtF{font-family:var(--display);font-size:19px;color:#f1d28a;text-align:right;line-height:1}
#title #gate #acIn input{padding:12px 14px;font-size:16px;border-radius:10px;background:rgba(4,4,8,.75)!important;border:1px solid rgba(232,194,90,.22)!important;
  box-shadow:none}
#title #gate #acIn input:focus{border-color:#f0c35a!important;box-shadow:0 0 0 3px rgba(240,181,74,.2)}
#title #gate .pwWrap{min-width:0}
#title #gate .gtRem{grid-column:2;display:flex;align-items:center;gap:8px;font-size:14px;color:#cdbf9f;cursor:pointer;user-select:none;margin-top:-2px}
#title #gate .gtRem input{width:18px!important;height:18px;padding:0!important;margin:0;accent-color:#e0aa3e;box-shadow:none!important;flex:none}
#title #gate #acIn .t-row{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px}
#title #gate #acIn .t-row .btn{min-height:46px;font-size:16px;border-radius:10px}
#title #gate #acLogin.primary{font-weight:800;padding:10px 14px}
#title #gate #acGoogle{display:flex;flex-direction:column;align-items:center;gap:10px}
#title #gate #acGoogle .gsBtn{width:100%;display:flex;justify-content:center;min-height:0}
#title #gate .gtOr,#title #gate .gsOr{display:flex;align-items:center;gap:10px;width:100%;font-size:12.5px;color:#9c917b;text-transform:none;letter-spacing:.04em}
#title #gate .gtOr::before,#title #gate .gtOr::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,transparent,rgba(232,194,90,.35),transparent)}
#title #gate .gtGuest{display:flex;flex-direction:column;align-items:stretch;gap:10px;margin-top:2px}
#title #gate #gtGuest{min-height:46px;font-size:16px;border-radius:10px}
#title #gate .gtHint{margin:0;font-size:12.5px;line-height:1.45;color:#9c917b;text-align:center}
#title #gate #acMsg{margin:0;text-align:center;font-size:14px;color:#ff9a7a}#title #gate #acMsg.ok{color:#9fe0a0}
#title.gtOn .t-top{margin-bottom:0}
#title.gtOn .t-brand h1.t-logoH img.t-logo{width:min(440px,80vw)}
@media (max-width:560px){
  #title.gtOn .t-shell{padding:max(14px,env(safe-area-inset-top)) 14px max(18px,env(safe-area-inset-bottom));gap:10px}
  #title.gtOn .t-brand h1.t-logoH img.t-logo{width:min(260px,64vw);max-height:22vh;object-fit:contain}
  #title.gtOn .t-top{row-gap:2px!important}#title.gtOn .t-top .ver{display:none}
  #gate{padding:4px 0 6px}
  .gtBar{padding:16px 16px 0}
  .gtBody{padding:12px 16px 16px;gap:10px}
  #title #gate #acIn{grid-template-columns:1fr;gap:5px}
  #title #gate #acIn input{padding:11px 14px}
  #title #gate .gtF{text-align:left;font-size:17px;margin-top:2px}
  #title #gate .gtRem{grid-column:1;margin:4px 0 0}
  #title #gate #acIn .t-row{margin-top:8px}
  .gtBar h2{font-size:24px}}
@media (orientation:landscape) and (max-height:520px){
  #title.gtOn .t-shell{flex-direction:row!important;align-items:center;gap:20px;padding:10px max(16px,env(safe-area-inset-right)) 10px max(16px,env(safe-area-inset-left))}
  #title.gtOn .t-top{flex:1 1 0;flex-direction:column!important;flex-wrap:wrap!important;justify-content:center!important;align-items:center!important;gap:8px!important}
  #title.gtOn .t-top>.t-brand{flex:none!important;width:100%}
  #title.gtOn .t-brand h1.t-logoH img.t-logo{display:block!important;width:min(340px,40vw)!important;max-height:58vh;object-fit:contain}
  #title.gtOn .t-brand h1.t-logoH img.t-logo-w{display:none!important}
  #title.gtOn .t-top>.ver{flex:none!important;text-align:center!important}
  #gate{flex:1 1 0;padding:0;max-height:100%;overflow-y:auto}
  .gtBar{padding:10px 12px 0}.gtBar h2{font-size:20px}
  .gtBody{padding:10px 16px 12px;gap:8px}
  #title #gate #acIn{gap:6px 10px}#title #gate #acIn input{padding:8px 12px}
  #title #gate #acIn .t-row .btn,#title #gate #gtGuest{min-height:38px}
  #title #gate .gtHint{display:none}}
@media (prefers-reduced-motion:reduce){#title.gtIn #gate .gtWin,#title.gtIn:not(.gtOn) .t-main{animation:none}}`;
  document.head.appendChild(st);})();

/* ---- (v2.3.362, user request) sound on the login screen ----
   A calm theme of its own plays on the title (from your first tap or key: browsers only allow sound after one), a
   bright chime greets a successful login, and a ♪ button in the corner turns music and sound on or off (the same
   setting as in the game). The zone music takes over as soon as you step into the world. */
if(typeof SONGS!=='undefined'&&!SONGS.title){
  // composed for Sigilheart: a slow A minor theme, rising like a sunrise over the hills, then settling home
  const s=SONGS.title={bpm:72,spb:8,lead:'triangle',lp:2400,arp:true,lv:1.05,chords:'Am F C G Am F Dm E',
    mel:'A4 . . . E5 . . . | F5 . E5 . C5 . . . | E5 . . . G5 . . . | D5 . . . . . - - | C5 . . . A4 . . . | F4 . A4 . C5 . F5 . | D5 . C5 . A4 . F4 . | E4 . G#4 . B4 . . . | A4 . . . C5 . E5 . | F5 . . . A5 . G5 F5 | E5 . . . C5 . G4 . | B4 . . . D5 . . . | C5 . B4 . A4 . . . | A4 . C5 . F5 . . . | F5 . E5 . D5 . . . | E5 . . . . . - -'};
  s.chords='Am F C G Am F Dm E Am F C G Am F Dm E';
  const toks=s.mel.replace(/\|/g,' ').trim().split(/\s+/);s.len=toks.length;s.ch=s.chords.split(' ').map(chordNotes);
  s.notes=toks.map((t,i)=>{const n=noteNum(t);if(n===null)return null;let len=1;while(toks[i+len]==='.')len++;return {n,len};});}
const gtOnTitle=()=>{const t=document.getElementById('title');return !!t&&!t.hidden&&!(typeof running!=='undefined'&&running);};
function gtMusic(){if(!gtOnTitle()||typeof audioInit!=='function')return;audioInit();if(AU.ctx)musicPlay('title');}
['pointerdown','keydown'].forEach(k=>addEventListener(k,()=>{try{gtMusic();}catch(e){}},true));
// the welcome chime: a quick rising arpeggio, a bell underneath and a soft sparkle on top (sound effects volume)
function gtChime(){try{if(typeof audioInit!=='function')return;audioInit();if(!AU.ctx||!AU.sfx)return;const t=AU.ctx.currentTime+.02;
  [72,76,79,84].forEach((n,i)=>tone({type:'triangle',f:mf(n),dur:.5+i*.12,vol:.22,a:.008,t:t+i*.075,send:true}));
  [60,64,67].forEach(n=>tone({type:'sine',f:mf(n),dur:1.4,vol:.1,a:.02,t:t+.3,send:true}));
  tone({type:'sine',f:mf(88),dur:.9,vol:.07,a:.01,t:t+.3,send:true});
  noise({ft:'bandpass',f:6000,f2:9000,dur:.5,vol:.05,q:2,t:t+.28});}catch(e){}}
// the ♪ button on the title
(()=>{const top=document.querySelector('#title .t-top');if(!top)return;const b=document.createElement('button');b.type='button';b.id='gtSnd';
  const paint=()=>{const on=AU.music||AU.sfx;b.textContent=on?'♪':'×';b.classList.toggle('off',!on);
    const l=on?gtT('Music and sound: on','เพลงและเสียง: เปิด'):gtT('Music and sound: off','เพลงและเสียง: ปิด');b.title=l;b.setAttribute('aria-label',l);b.setAttribute('aria-pressed',String(on));};
  b.addEventListener('click',()=>{audioInit();const on=AU.music||AU.sfx;setAudio(!on,!on);paint();if(!on)gtMusic();});
  top.appendChild(b);paint();
  const st=document.createElement('style');st.textContent=`#gtSnd{position:fixed;z-index:6;top:max(12px,env(safe-area-inset-top));right:max(12px,env(safe-area-inset-right));
    width:40px;height:40px;border-radius:50%;border:1px solid rgba(232,194,90,.3);background:rgba(20,17,26,.7);color:#ffd76a;font-size:18px;line-height:1;cursor:pointer;
    -webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}#gtSnd.off{color:#8a8070}#gtSnd:hover{background:rgba(40,34,46,.85)}
    #title[hidden] #gtSnd{display:none}`;document.head.appendChild(st);})();
if(typeof TH!=='undefined')Object.assign(TH,{'Music and sound: on':'เพลงและเสียง: เปิด','Music and sound: off':'เพลงและเสียง: ปิด'});

// first look: a saved login goes straight to the characters; a guest sees the gate once per visit
// (v2.3.817) a guest with a hero saved here sees the hero, not an ID and password they never had ("Log in" is still there)
const gtGuestHome=()=>{try{return !localStorage.getItem(GATE.USER)&&guestSlots().length>0;}catch(e){return false;}};
gateSet(!ACC.token&&!gtPassed()&&!gtGuestHome());
