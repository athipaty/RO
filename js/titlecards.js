"use strict";
/* ================= the title screen, simpler (v1.52.5) =================
   - Your heroes: one card. ‹ › on each side of the hero (or swipe, or the arrow keys) go through your slots; under the
     hero, their name, level and class, and a dot for each slot. An empty slot shows the new-hero screen. (The six slot
     buttons are still in the page for the code that uses them, just not shown.)
   - Account: one line on top. As a guest, "Playing as a guest" and a Log in button that opens the sign-in form; signed
     in, "Signed in as name" and Log out.
   - The story blurb under the name field is gone. */
const TC={formOpen:false};
const tcOpenSlots=()=>{const a=[];for(let n=0;n<SLOTS;n++)if(slotOpen(n))a.push(n);return a;};
function tcStep(d){const open=tcOpenSlots();if(open.length<2)return;const i=open.indexOf(CS.slot),n=open[(i+d+open.length)%open.length];
  sfx('click');setSlot(n);acMsg('');refreshTitle();}

/* ---- the hero card: arrows, name line and dots ---- */
(()=>{const cv=document.querySelector('#title .t-cv'),stage=document.querySelector('#title .t-stage');if(!cv||!stage)return;
  const mk=(id,d,label,path)=>{const b=document.createElement('button');b.type='button';b.id=id;b.className='tcArrow';b.setAttribute('aria-label',label);b.title=label;
    b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;b.addEventListener('click',ev=>{ev.stopPropagation();tcStep(d);});return b;};
  // (v1.52.6) the arrows sit at the card's left and right edges, level with the hero; delete goes to its top-right corner
  stage.append(mk('slotPrev',-1,'Previous character','M15 5l-7 7 7 7'),mk('slotNext',1,'Next character','M9 5l7 7-7 7'));
  const del=document.getElementById('slotDel');if(del)stage.appendChild(del);
  const info=document.createElement('div');info.id='slotInfo';info.innerHTML='<b id="slotName"></b><span id="slotDesc"></span><div id="slotDots" role="tablist" aria-label="Character slots"></div>';
  cv.after(info);
  // swipe across the hero to change slot
  let x0=null;stage.addEventListener('pointerdown',ev=>{if(ev.target.closest('input,button'))return;x0=ev.clientX;});
  stage.addEventListener('pointerup',ev=>{if(x0===null)return;const dx=ev.clientX-x0;x0=null;if(Math.abs(dx)>45)tcStep(dx<0?1:-1);});
  addEventListener('keydown',ev=>{const t=document.getElementById('title');if(!t||t.hidden||/INPUT|TEXTAREA/.test(ev.target.tagName))return;
    if(ev.key==='ArrowLeft'){ev.preventDefault();tcStep(-1);}else if(ev.key==='ArrowRight'){ev.preventDefault();tcStep(1);}});})();

/* ---- a new hero: the looks sit in the card right under the hero, so every change shows without scrolling ---- */
(()=>{const cr=document.getElementById('creator'),stage=document.querySelector('#title .t-stage');if(!cr||!stage)return;
  const name=stage.querySelector('.t-name');if(name)name.after(cr);else stage.appendChild(cr);cr.classList.add('tcCreator');})();

// the arrows level with the middle of the hero picture
function tcPlaceArrows(){const cv=document.querySelector('#title .t-cv'),stage=document.querySelector('#title .t-stage');if(!cv||!stage)return;
  const top=cv.offsetTop+cv.offsetHeight/2;for(const id of ['slotPrev','slotNext']){const b=document.getElementById(id);if(b)b.style.top=top+'px';}}
addEventListener('resize',()=>{try{tcPlaceArrows();}catch(e){}});

/* ---- the account line ---- */
(()=>{const acct=document.getElementById('acct');if(!acct)return;
  const bar=document.createElement('div');bar.id='acBar';
  bar.innerHTML='<span id="acWho"></span><button type="button" class="btn small" id="acOpen">Log in</button>';
  acct.prepend(bar);
  document.getElementById('acOpen').addEventListener('click',()=>{if(ACC.token){document.getElementById('acLogout').click();return;}TC.formOpen=!TC.formOpen;sfx('click');refreshTitle();if(TC.formOpen)setTimeout(()=>{const u=document.getElementById('acUser');if(u)u.focus();},50);});})();

{const _rtTC=refreshTitle;refreshTitle=function(){_rtTC.apply(this,arguments);
  const s=CS.sum[CS.slot],open=tcOpenSlots(),q=id=>document.getElementById(id);
  // hero card
  const nm=q('slotName'),ds=q('slotDesc'),dots=q('slotDots');
  if(nm){nm.textContent=s?String(s.name).slice(0,16):'New character';ds.textContent=s?slotDesc(s):`Empty slot ${open.indexOf(CS.slot)+1} of ${open.length}`;}
  if(dots){dots.innerHTML='';for(const n of open){const d=document.createElement('button');d.type='button';d.className='tcDot'+(n===CS.slot?' on':'')+(CS.sum[n]?'':' empty');
      d.setAttribute('role','tab');d.setAttribute('aria-selected',String(n===CS.slot));const who=CS.sum[n]?String(CS.sum[n].name).slice(0,16):'Empty slot';d.title=who;d.setAttribute('aria-label',who);
      d.addEventListener('click',()=>{if(CS.slot===n)return;sfx('click');setSlot(n);acMsg('');refreshTitle();});dots.appendChild(d);}}
  for(const id of ['slotPrev','slotNext']){const b=q(id);if(b)b.hidden=open.length<2;}
  {const t=q('title');if(t)t.classList.toggle('tcNew',!s);} // making a new hero: everything fits one screen (css)
  tcPlaceArrows();
  // account line
  const inAcct=!!ACC.token,who=q('acWho'),ob=q('acOpen');
  if(who)who.innerHTML=inAcct?`Signed in as <b>${esc(ACC.username)}</b>`:'Playing as a guest';
  if(ob){ob.textContent=inAcct?'Log out':TC.formOpen?'Close':'Log in';ob.classList.toggle('ghost',inAcct);}
  if(inAcct)TC.formOpen=false;
  const form=q('acIn'),note=q('acNote');if(form)form.hidden=inAcct||!TC.formOpen;if(note)note.hidden=inAcct||!TC.formOpen;};}

if(typeof TH!=='undefined')Object.assign(TH,{'New character':'ตัวละครใหม่','Previous character':'ตัวละครก่อนหน้า','Next character':'ตัวละครถัดไป',
  'Playing as a guest':'เล่นแบบผู้เยี่ยมชม','Log out':'ออกจากระบบ','Log in':'เข้าสู่ระบบ','Close':'ปิด','Empty slot':'ช่องว่าง','Character slots':'ช่องตัวละคร','Signed in as':'เข้าสู่ระบบในชื่อ'});
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Empty slot (\d+) of (\d+)$/,'ช่องว่าง $1 จาก $2']);
refreshTitle();

/* ---- (v2.3.153, user request) the colour rows ran off the right edge on phones ----
   Each row is now a neat grid of 9 a line (18 hair colours = two even lines). Eyes and skin show 9 each: three eye
   colours and one skin tone that sat very close to another are hidden here. Nothing is removed: a hero who already
   has a hidden colour (or gets one from "Surprise me") still sees it, picked. */
const TC_HIDE={swEye:['#2a9aa8','#c07a1a','#e070a8'],swSkin:['#e8c39a'],
  // (v2.3.161, user request) hair in one line of 9: the near-twins are hidden (light brown, green, navy, silver, cream, dark red, orange, teal, magenta)
  swHair:['#8a5a2b','#3f8a6a','#1f2a44','#a8adb8','#f6eccf','#8a2e1c','#e07a2a','#2fa0a0','#c43a6a']};
function tcTrimSwatches(){const cur={swEye:newLook&&newLook.eye,swSkin:newLook&&newLook.skin,swHair:newLook&&newLook.hair};
  for(const id in TC_HIDE){const el=document.getElementById(id);if(!el)continue;
    for(const b of el.children){const col=(id==='swEye'?EYES:id==='swHair'?HAIRS:SKINS)[+b.dataset.i];b.hidden=TC_HIDE[id].includes(col)&&col!==cur[id];}}}
{const _rcTC=refreshCreator;refreshCreator=function(){const r=_rcTC.apply(this,arguments);try{tcTrimSwatches();}catch(e){}return r;};}
try{tcTrimSwatches();}catch(e){}addEventListener('load',()=>{try{tcTrimSwatches();}catch(e){}});
(()=>{const st=document.createElement('style');st.textContent=
`#creator.tcCreator .sw{display:grid!important;grid-template-columns:repeat(9,minmax(0,1fr));gap:6px 5px;overflow:visible!important;justify-items:center;padding:3px 2px}
#creator.tcCreator .sw button{width:100%!important;max-width:26px;height:auto!important;aspect-ratio:1;flex:none}
#creator.tcCreator .sw button[hidden]{display:none}
#title .t-top{flex-wrap:wrap!important;justify-content:center!important;align-items:center!important;column-gap:14px!important;row-gap:8px!important}
#title .t-top>.t-brand{flex:0 0 100%}
#title .t-top>.ver{flex:0 0 100%;max-width:none!important;margin:0!important;text-align:center!important;white-space:normal!important;overflow:visible!important;line-height:1.4!important;overflow-wrap:anywhere}
#title .t-top>.aboutLink{margin:0!important;line-height:1.4!important;display:inline-flex!important;align-items:center;min-height:36px}
#title .t-top>#langBtn{margin:0!important;align-self:center}`;document.head.appendChild(st);})();

/* ---- (v2.3.155, user request) the hero card as a carousel ----
   The previous and next heroes peek in, small and dimmed, on each side of the one you picked (slot 1 shows slot 6 on the
   left and slot 2 on the right; it wraps round). The arrows are a little smaller and quieter, and changing hero slides
   them along: the new hero comes in from the side you moved to. The side pictures are drawn once per change, not every
   frame, so the front screen stays light. */

function tcSideDraw(cv,n){const g=cv.getContext('2d'),s=n==null?null:CS.sum[n];cv.dataset.slot=n==null?'':n;
  if(n==null){cv.hidden=true;return;}cv.hidden=false;
  if(s&&typeof drawPortrait==='function'){const lk={...lookFor(s.name),...(s.look||{})};const w=typeof WD!=='undefined'?WD:null,old=w&&w.stance;
    try{if(w)w.stance=s.ward||null;drawPortrait(g,CLASSES[s.cls]?s.cls:'novice',lk,1);}catch(e){}finally{if(w)w.stance=old;}
    cv.title=String(s.name).slice(0,16);cv.setAttribute('aria-label',cv.title);return;}
  // an empty slot: a soft ring with a plus
  cv.width=cv.height=240;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,240,240);
  g.strokeStyle='rgba(240,200,120,.55)';g.lineWidth=5;g.setLineDash([14,12]);g.beginPath();g.arc(120,120,70,0,7);g.stroke();g.setLineDash([]);
  g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(120,95);g.lineTo(120,145);g.moveTo(95,120);g.lineTo(145,120);g.stroke();
  cv.title=typeof LANG!=='undefined'&&LANG==='th'?'ช่องว่าง':'Empty slot';cv.setAttribute('aria-label',cv.title);}
(()=>{const stage=document.querySelector('#title .t-stage');if(!stage)return;
  for(const [id,d] of [['tcSideL',-1],['tcSideR',1]]){const c=document.createElement('canvas');c.id=id;c.className='tcSide';c.width=c.height=240;c.hidden=true;
    c.addEventListener('click',ev=>{ev.stopPropagation();tcStep(d);});stage.appendChild(c);}})();
function tcSides(){const open=tcOpenSlots(),i=open.indexOf(CS.slot),L=document.getElementById('tcSideL'),R=document.getElementById('tcSideR');if(!L||!R)return;
  const m=open.length;tcSideDraw(R,m>1?open[(i+1)%m]:null);tcSideDraw(L,m>2?open[(i-1+m)%m]:null);tcPlaceSides();}
function tcPlaceSides(){const cv=document.querySelector('#title .t-cv'),stage=document.querySelector('#title .t-stage');if(!cv||!stage)return;
  const w=cv.offsetWidth*.58,top=cv.offsetTop+cv.offsetHeight/2,cx=cv.offsetLeft+cv.offsetWidth/2,sw=stage.clientWidth;
  // tuck each one half behind the hero, but keep it inside the card
  const off=Math.min(cv.offsetWidth*.62,sw/2-w/2-4);
  for(const [id,s] of [['tcSideL',-1],['tcSideR',1]]){const c=document.getElementById(id);if(!c)continue;
    c.style.width=c.style.height=w+'px';c.style.top=(top-w/2)+'px';c.style.left=(cx+s*off-w/2)+'px';}}
addEventListener('resize',()=>{try{tcPlaceSides();}catch(e){}});
{const _rtS=refreshTitle;refreshTitle=function(){_rtS.apply(this,arguments);try{tcSides();}catch(e){}};}
// the slide: the new hero comes in from the side you moved towards, and the side ones follow
function tcSlide(d){if(!d||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cv=document.querySelector('#title .t-cv');if(!cv||!cv.animate)return;
  const o={duration:280,easing:'cubic-bezier(.2,.8,.25,1)'};
  cv.animate([{transform:`translateX(${d*55}%) scale(.62)`,opacity:.45,filter:'brightness(.65)'},{transform:'none',opacity:1,filter:'none'}],o);
  for(const id of ['tcSideL','tcSideR']){const c=document.getElementById(id);if(c&&!c.hidden)c.animate([{transform:`translateX(${d*60}%) scale(.8)`,opacity:0},{transform:'none',opacity:.5}],o);}
  for(const id of ['slotName','slotDesc']){const e=document.getElementById(id);if(e&&e.animate)e.animate([{transform:`translateX(${d*24}px)`,opacity:0},{transform:'none',opacity:1}],o);}}
{const _stS=tcStep;tcStep=function(d){const before=CS.slot;_stS.apply(this,arguments);if(CS.slot!==before)tcSlide(d);};}
// the dots slide too, in the direction of the slot you tapped
document.addEventListener('click',ev=>{const dot=ev.target.closest&&ev.target.closest('#slotDots .tcDot');if(!dot)return;
  const dots=[...document.querySelectorAll('#slotDots .tcDot')],on=dots.findIndex(x=>x.classList.contains('on')),to=dots.indexOf(dot);
  if(to!==on&&on>=0)setTimeout(()=>tcSlide(to>on?1:-1),0);},true);
(()=>{const st=document.createElement('style');st.textContent=
`#title .t-stage{position:relative}
#title .t-stage>.t-cv{z-index:1}
#title .tcSide{position:absolute;z-index:0;opacity:.5;filter:brightness(.7) saturate(.8);cursor:pointer;transition:opacity .2s}
#title .tcSide:hover{opacity:.75}
#title .tcSide[hidden]{display:none}
#title .t-stage>.tcArrow{width:34px!important;height:34px!important;z-index:2;background:rgba(14,10,8,.45)!important;border-color:rgba(240,181,74,.22)!important;color:rgba(240,200,112,.7)!important;box-shadow:none!important}
#title .t-stage>.tcArrow:hover{background:rgba(40,28,16,.7)!important;color:#f0c870!important}
#title .t-stage>.tcArrow svg{width:17px!important;height:17px!important;stroke-width:2.4!important}
#title .t-stage>#slotPrev{left:4px!important}#title .t-stage>#slotNext{right:4px!important}`;document.head.appendChild(st);})();
try{tcSides();}catch(e){}addEventListener('load',()=>{try{tcSides();}catch(e){}});

/* ---- (v2.3.156, user request) phone held sideways: all six heroes on the left, the inputs on the right ----
   The left card becomes a 3 x 2 grid of every slot (picture, name, level and class; an empty slot shows a +). The one you
   picked is outlined and shows your live preview, so the looks you change still show on it. The name field and the looks
   move to the top of the right card, above Log in and the start button. Turn the phone upright and all goes back. */
const TC_LAND=matchMedia('(orientation:landscape) and (max-height:520px)');
const TCL={on:false,marks:null};
function tcLandSet(){const t=document.getElementById('title'),stage=document.querySelector('#title .t-stage'),panel=document.querySelector('#title .t-panel');if(!t||!stage||!panel)return;
  const on=TC_LAND.matches;if(on===TCL.on)return;TCL.on=on;t.classList.toggle('tcLand',on);
  const name=stage.querySelector('.t-name')||panel.querySelector('.t-name'),cr=document.getElementById('creator');
  if(on){TCL.marks=[name,cr].map(el=>{if(!el)return null;const m=document.createComment('tcl');el.before(m);return m;});
    // (v2.3.163) Surprise me now lives on the Build row in both layouts (below)
    const box=document.createElement('div');box.id='tcLooks';box.className='t-sec';if(name)box.appendChild(name);if(cr)box.appendChild(cr);panel.prepend(box);}
  else{if(TCL.marks)[name,cr].forEach((el,i)=>{const m=TCL.marks[i];if(el&&m&&m.parentNode){m.replaceWith(el);}});TCL.marks=null;const b=document.getElementById('tcLooks');if(b)b.remove();}
  tcGrid();try{tcDelPlace();tcPlaceArrows();tcPlaceSides();}catch(e){}}
function tcGrid(){const stage=document.querySelector('#title .t-stage');if(!stage)return;let g=document.getElementById('tcGrid');
  if(!TCL.on){if(g)g.hidden=true;return;}
  if(!g){g=document.createElement('div');g.id='tcGrid';g.setAttribute('role','tablist');g.setAttribute('aria-label','Character slots');stage.appendChild(g);}
  g.hidden=false;g.innerHTML='';const lk=document.getElementById('tcLooks');if(lk)lk.hidden=!!CS.sum[CS.slot];
  for(const n of tcOpenSlots()){const s=CS.sum[n],b=document.createElement('button');b.type='button';b.className='tcTile'+(n===CS.slot?' on':'')+(s?'':' empty');
    b.setAttribute('role','tab');b.setAttribute('aria-selected',String(n===CS.slot));b.dataset.slot=n;
    const c=document.createElement('canvas');c.width=c.height=240;
    const nm=s?esc(String(s.name).slice(0,16)):(n===CS.slot?(typeof LANG!=='undefined'&&LANG==='th'?'ตัวละครใหม่':'New character'):(typeof LANG!=='undefined'&&LANG==='th'?'ช่องว่าง':'Empty slot'));
    const sub=s?esc(slotDesc(s)):'';b.innerHTML=`<b>${nm}</b>${sub?`<span>${sub}</span>`:''}`;b.prepend(c);
    if(n!==CS.slot){tcSideDraw(c,n);c.hidden=false;}
    b.addEventListener('click',()=>{if(CS.slot===n)return;sfx('click');setSlot(n);acMsg('');refreshTitle();});g.appendChild(b);}
  tcTileLive();tcDelPlace();}
// (v2.3.158) sideways: the delete button sits on the top-right corner of the picked hero's tile
function tcDelPlace(){const del=document.getElementById('slotDel');if(!del)return;
  if(!TCL.on){del.style.top=del.style.left=del.style.right='';return;}
  const t=document.querySelector('#tcGrid .tcTile.on');if(!t)return;const w=del.offsetWidth||26;
  del.style.right='auto';del.style.top=(t.offsetTop+5)+'px';del.style.left=(t.offsetLeft+t.offsetWidth-w-5)+'px';}
addEventListener('resize',()=>{try{tcDelPlace();}catch(e){}});
// the picked tile shows the live preview (copied from the hero canvas, which is redrawn 25 times a second anyway)
function tcTileLive(){if(!TCL.on)return;const c=document.querySelector('#tcGrid .tcTile.on canvas'),src=document.getElementById('lookCv');if(!c||!src||!src.width)return;
  const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.drawImage(src,0,0,c.width,c.height);}
{const _dlpL=drawLookPreview;drawLookPreview=function(){const r=_dlpL.apply(this,arguments);try{tcTileLive();}catch(e){}return r;};}
{const _rtL=refreshTitle;refreshTitle=function(){_rtL.apply(this,arguments);try{tcLandSet();tcGrid();}catch(e){}};}
// typing a name shows it on the picked tile
document.addEventListener('input',ev=>{if(!TCL.on||ev.target.id!=='nameIn')return;const b=document.querySelector('#tcGrid .tcTile.on b');if(b)b.textContent=ev.target.value.trim().slice(0,16)||(typeof LANG!=='undefined'&&LANG==='th'?'ตัวละครใหม่':'New character');});
(TC_LAND.addEventListener?TC_LAND.addEventListener('change',()=>{try{tcLandSet();}catch(e){}}):TC_LAND.addListener(()=>{try{tcLandSet();}catch(e){}}));
(()=>{const st=document.createElement('style');st.textContent=
`#tcGrid[hidden],#tcLooks[hidden]{display:none!important}
#title.tcLand .t-top{flex-wrap:nowrap!important;justify-content:flex-start!important;row-gap:0!important}
#title.tcLand .t-top>.t-brand{flex:none}
#title.tcLand .t-top>.ver{flex:1 1 auto;min-width:0;text-align:right!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis;font-size:10.5px}
#title.tcLand .t-top>.aboutLink{min-height:0;font-size:11px;white-space:nowrap}
#title.tcLand .t-top>#langBtn{padding:3px 10px;font-size:12px}
#title.tcLand .t-top{align-items:center!important;column-gap:12px!important}
#title.tcLand .t-brand{align-items:center!important;min-width:0}
#title.tcLand .t-brand::after{margin:0 0 0 2px!important;font-size:10px!important;letter-spacing:.2em!important;line-height:1!important;white-space:nowrap;align-self:center}
#title.tcLand .t-top>.ver{line-height:1!important;font-size:11px!important}
#title.tcLand .t-top>.aboutLink,#title.tcLand .t-top>#langBtn{flex:none;line-height:1!important}
@media (max-width:820px){#title.tcLand .t-brand::after{display:none}}
#title.tcLand .t-stage{justify-content:flex-start!important;overflow-y:auto}
#title.tcLand .t-stage>.t-cv,#title.tcLand #slotInfo,#title.tcLand .tcArrow,#title.tcLand .tcSide{display:none!important}
#title.tcLand .t-stage>#slotDel{width:26px;height:26px;z-index:4;box-shadow:0 2px 6px rgba(0,0,0,.5)}#title.tcLand .t-stage>#slotDel svg{width:14px;height:14px}
#tcGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;margin:auto 0}
.tcTile{display:flex;flex-direction:column;align-items:center;gap:1px;padding:4px 4px 6px;border-radius:12px;border:1px solid rgba(240,181,74,.16);
  background:rgba(255,255,255,.03);color:inherit;cursor:pointer;min-width:0;font:inherit}
.tcTile canvas{width:min(86px,100%);aspect-ratio:1;height:auto;opacity:.6;filter:brightness(.8)}
.tcTile b{font-size:12.5px;color:#f6e6c0;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tcTile span{font-size:10.5px;color:var(--muted);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tcTile.empty b{color:var(--muted);font-weight:600}
.tcTile:hover canvas{opacity:.85}
.tcTile.on{border-color:#f0b54a;background:rgba(240,181,74,.1);box-shadow:0 0 0 1px rgba(240,181,74,.35),0 0 14px rgba(240,181,74,.2)}
.tcTile.on canvas{opacity:1;filter:none}.tcTile.on b{color:#ffd77a}
#tcLooks{display:grid;gap:6px;padding-bottom:10px;border-bottom:1px solid rgba(240,181,74,.14)}
#tcLooks .t-name{display:grid;grid-template-columns:52px 1fr;align-items:center;gap:6px;width:100%;margin:0}
#tcLooks .t-name>span{font-size:13px;color:var(--muted)}
#tcLooks #nameIn{padding:6px 10px;font-size:15px}
#tcLooks #creator.tcCreator{margin:0}
`;document.head.appendChild(st);})();
try{tcLandSet();}catch(e){}addEventListener('load',()=>{try{tcLandSet();}catch(e){}});

// (v2.3.161) Surprise me only picks colours that are shown
(()=>{const rb=document.getElementById('lkRand');if(!rb)return;rb.addEventListener('click',()=>{if(!newLook)return;
  const pick=(arr,id,cur)=>TC_HIDE[id].includes(cur)?(a=>a[Math.floor(Math.random()*a.length)])(arr.filter(c=>!TC_HIDE[id].includes(c))):cur;
  const h=pick(HAIRS,'swHair',newLook.hair),e=pick(EYES,'swEye',newLook.eye),k=pick(SKINS,'swSkin',newLook.skin);
  if(h!==newLook.hair||e!==newLook.eye||k!==newLook.skin)setNewLook({...newLook,hair:h,eye:e,skin:k},true);});})();

/* ---- (v2.3.163, user request) Surprise me: on the Build row in both layouts, with its own look ----
   A dice and a purple-to-amber glow so it reads as the fun button; the dice rolls when tapped. */
(()=>{const rb=document.getElementById('lkRand'),row=document.querySelector('#creator .lkrow');if(!rb||!row)return;
  row.classList.add('tcRandRow');row.appendChild(rb);
  if(!rb.querySelector('.dice')){const lbl=rb.textContent.trim();rb.textContent='';const d=document.createElement('span');d.className='dice';d.setAttribute('aria-hidden','true');d.textContent='🎲';
    const t=document.createElement('span');t.className='txt';t.textContent=lbl;
    const sh=document.createElement('span');sh.className='txs';sh.setAttribute('aria-hidden','true');sh.textContent=typeof LANG!=='undefined'&&LANG==='th'?'สุ่ม':'Surprise!';
    rb.append(d,t,sh);rb.setAttribute('aria-label',lbl);}
  rb.addEventListener('click',()=>{rb.classList.remove('roll');void rb.offsetWidth;rb.classList.add('roll');});
  const st=document.createElement('style');st.textContent=
`#creator .lkrow,#title .t-name,#tcLooks .t-name{grid-template-columns:58px 1fr!important}
#creator .lkrow>span,#title .t-name>span{white-space:nowrap}
#creator .lkrow.tcRandRow{grid-template-columns:58px auto minmax(0,1fr)!important}
#creator .tcRandRow>#lkRand .txs{display:none}#creator .tcRandRow>#lkRand.short .txt{display:none}#creator .tcRandRow>#lkRand.short .txs{display:inline}#creator .tcRandRow>#lkRand.compact .txt,#creator .tcRandRow>#lkRand.compact .txs{display:none}#creator .tcRandRow>#lkRand.compact .dice{font-size:17px}
#tcTip{position:fixed;z-index:50;pointer-events:none;padding:5px 10px;border-radius:8px;background:rgba(18,13,8,.96);border:1px solid rgba(240,181,74,.5);color:#f6e6c0;font:600 12px var(--ui,sans-serif);white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.5);transform:translate(-50%,-100%)}#tcTip[hidden]{display:none}
#creator .tcRandRow>#lkRand{justify-self:stretch;width:auto;min-width:0;box-sizing:border-box;margin:0 0 0 4px!important;display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:7px 8px!important;min-height:34px!important;border-radius:999px!important;
  border:1px solid rgba(255,214,140,.65)!important;background:linear-gradient(135deg,#6b3fb8 0%,#b8457e 55%,#e8913a 100%)!important;color:#fff!important;
  font-weight:800!important;font-size:12.5px!important;white-space:nowrap;letter-spacing:.01em;text-shadow:0 1px 2px rgba(0,0,0,.35);
  box-shadow:0 0 0 1px rgba(0,0,0,.25),0 3px 10px rgba(184,69,126,.35);position:relative;overflow:hidden;min-height:0!important;line-height:1.2}
#creator .tcRandRow>#lkRand::after{content:'';position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.35) 50%,transparent 70%);
  transform:translateX(-120%);animation:tcShine 3.6s ease-in-out infinite}
#creator .tcRandRow>#lkRand:hover{filter:brightness(1.08)}
#creator .tcRandRow>#lkRand .dice{display:inline-block;font-size:14px;line-height:1}
#creator .tcRandRow>#lkRand.roll .dice{animation:tcRoll .5s cubic-bezier(.3,1.4,.5,1)}
@keyframes tcShine{0%,60%{transform:translateX(-120%)}100%{transform:translateX(120%)}}
@keyframes tcRoll{from{transform:rotate(-360deg) scale(1.4)}to{transform:none}}
@media (prefers-reduced-motion:reduce){#creator .tcRandRow>#lkRand::after{animation:none}}`;document.head.appendChild(st);})();
// (v2.3.163) on a narrow phone, if the words don't fit beside Build, the button keeps its look with the dice alone
function tcRandFit(){const rb=document.getElementById('lkRand');if(!rb||!rb.offsetParent)return;
  // the button fills the space beside Build: full words if they fit, else a short word, else the dice alone
  const cs=getComputedStyle(rb),avail=rb.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),gap=parseFloat(cs.columnGap)||5;
  const col=cs.flexDirection==='column';
  const over=()=>{let w=0,n=0,m=0;for(const e of rb.children){const r=e.getBoundingClientRect().width;if(r>0){w+=r;n++;m=Math.max(m,r);}}return (col?m:w+gap*Math.max(0,n-1))>avail+0.5;};rb.classList.remove('short','compact');if(over()){rb.classList.add('short');if(over()){rb.classList.remove('short');rb.classList.add('compact');}}}
// (v2.3.164) a tooltip on a computer when the words don't all show
(()=>{const rb=document.getElementById('lkRand');if(!rb)return;let tip=null;
  const show=ev=>{if((ev&&ev.type==='pointerenter'&&ev.pointerType!=='mouse')||!(rb.classList.contains('short')||rb.classList.contains('compact')))return;
    if(!tip){tip=document.createElement('div');tip.id='tcTip';document.body.appendChild(tip);}
    tip.textContent=typeof LANG!=='undefined'&&LANG==='th'?'สุ่มรูปลักษณ์ให้ (ผม ตา ผิว)':'Surprise me: a random look (hair, eyes, skin)';
    const r=rb.getBoundingClientRect();tip.style.left=Math.min(innerWidth-8-tip.offsetWidth/2,Math.max(8+tip.offsetWidth/2,r.left+r.width/2))+'px';tip.style.top=(r.top-6)+'px';tip.hidden=false;
    const w=tip.offsetWidth;tip.style.left=Math.min(innerWidth-8-w/2,Math.max(8+w/2,r.left+r.width/2))+'px';};
  const hide=()=>{if(tip)tip.hidden=true;};
  rb.addEventListener('pointerenter',show);rb.addEventListener('pointerleave',hide);rb.addEventListener('focus',ev=>{if(rb.matches(':focus-visible'))show(ev);});rb.addEventListener('blur',hide);rb.addEventListener('click',hide);})();
{const _rtF=refreshTitle;refreshTitle=function(){_rtF.apply(this,arguments);try{tcRandFit();}catch(e){}};}
addEventListener('resize',()=>{try{tcRandFit();}catch(e){}});addEventListener('load',()=>{try{tcRandFit();}catch(e){}});

/* ---- (v2.3.165, user request) bigger hero while you make one; Surprise me as a tall button beside Build and Hair ----
   - Build and Hair go in a box with Surprise me on their right, the full height of both rows: the dice on top, the words
     under it (so the words fit on narrow phones too).
   - Making a new hero, the preview is bigger upright; sideways it fills the whole left card and the six slots become a
     small strip under it (tap one to switch, as before). */
(()=>{const rb=document.getElementById('lkRand'),rows=[...document.querySelectorAll('#creator .lk>.lkrow')];if(!rb||rows.length<2)return;
  const box=document.createElement('div');box.className='tcBH tcRandRow';const left=document.createElement('div');left.className='tcBHrows';
  rows[0].before(box);left.append(rows[0],rows[1]);rows[0].classList.remove('tcRandRow');box.append(left,rb);
  const st=document.createElement('style');st.textContent=
`#creator .tcBH{display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:8px;align-items:stretch}
#creator .tcBHrows{display:grid;gap:5px;min-width:0}
#creator .tcBHrows>.lkrow{grid-template-columns:58px auto!important}
#creator .tcRandRow>#lkRand{flex-direction:column;justify-content:center;gap:3px!important;height:auto!important;min-height:64px!important;margin:0!important;border-radius:16px!important;padding:6px 8px!important;font-size:13px!important}
#creator .tcRandRow>#lkRand .dice{font-size:24px!important}
#creator .tcRandRow>#lkRand.compact .dice{font-size:28px!important}
#title.tcNew:not(.tcLand) .t-stage>.t-cv{width:min(230px,62%)!important}
#title.tcLandNew .t-stage{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:space-between!important;overflow:hidden!important}
#title.tcLandNew .t-stage>.t-cv{display:block!important;width:auto!important;height:auto!important;flex:1 1 auto;min-height:0;aspect-ratio:1;max-width:100%}
#title.tcLandNew .t-stage>.t-cv>canvas{width:100%;height:100%}
#title.tcLandNew #tcGrid{grid-template-columns:repeat(6,minmax(0,1fr));gap:5px;margin:4px 0 0;flex:none}
#title.tcLandNew .tcTile{padding:2px;border-radius:9px}
#title.tcLandNew .tcTile canvas{width:100%;max-width:44px}
#title.tcLandNew .tcTile b,#title.tcLandNew .tcTile span{display:none}
/* (v2.3.173, user request) on an upright phone a played hero and a new-hero slot share one layout above the hero's name:
   the page starts at the top (it was centred when short, so the arrows jumped as you stepped through the slots), the
   same small header, the same card padding and the same size of hero, so the arrows stay put under your thumb */
@media (max-width:760px) and (orientation:portrait){
#title:not(.tcLand) .t-shell{margin:0 auto!important}
#title:not(.tcLand) .t-mark{display:block!important;width:44px!important;height:44px!important;border-radius:11px!important}
#title:not(.tcLand) .t-top{padding-top:4px!important;margin-bottom:4px!important}
#title:not(.tcLand) .t-brand h1{font-size:clamp(30px,9vw,46px)!important}
#title:not(.tcLand) .t-stage{padding-top:8px!important;padding-bottom:8px!important}
#title:not(.tcLand) .t-stage>.t-cv{width:min(230px,62%)!important}
#title:not(.tcLand) #slotInfo{margin:2px 0!important}#title:not(.tcLand) #slotName{font-size:20px!important;line-height:1.25!important}
#title:not(.tcLand) #slotDesc{font-size:13px!important;line-height:1.35!important}#title:not(.tcLand) #slotDots{margin-top:4px!important}}`;document.head.appendChild(st);})();
function tcLandNew(){const t=document.getElementById('title');if(!t)return;t.classList.toggle('tcLandNew',!!(TCL.on&&!CS.sum[CS.slot]));}
{const _rtN=refreshTitle;refreshTitle=function(){_rtN.apply(this,arguments);try{tcLandNew();tcRandFit();tcDelPlace();}catch(e){}};}
if(TC_LAND.addEventListener)TC_LAND.addEventListener('change',()=>{try{tcLandNew();tcRandFit();}catch(e){}});
try{tcLandNew();tcRandFit();}catch(e){}
