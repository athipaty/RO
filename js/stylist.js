"use strict";
/* ================= #4 the stylist: change your look after making your hero =================
   Lune the Stylist stands in Market Row in Hearthvale. Pick a hairstyle, hair colour, eye colour and skin
   tone with a live preview; it costs STYLE_COST gold and everyone online sees the new look at once. */
const STYLE_COST=300;
const STY={lk:null,raf:0};
const curLook=()=>{const L=lookOf(P.name,P.look);return {style:L.style,hair:L.hair,eye:L.eye,skin:L.skin,body:L.body|0};};
const sameLook=(a,b)=>a.style===b.style&&a.hair===b.hair&&a.eye===b.eye&&a.skin===b.skin&&(a.body|0)===(b.body|0);

PANELS.stylist=()=>{if(!STY.lk)STY.lk=curLook();const L=STY.lk,changed=!sameLook(L,curLook()),afford=P.gold>=STYLE_COST;
  const sw=(list,key,label)=>`<div class="swatches" role="radiogroup" aria-label="${label}">`+list.map((c,i)=>`<button class="${L[key]===c?'on':''}" role="radio" aria-checked="${L[key]===c}" aria-label="${label} ${i+1}" style="background:${c}" data-act="stycol" data-arg="${key}:${i}"></button>`).join('')+`</div>`;
  return `<h2>Lune the Stylist</h2><div class="say">"A new look for a new adventure? Sit down, sit down. ${STYLE_COST} gold and you'll walk out a new person."</div>`+
    `<div class="styl"><canvas id="styCv" width="200" height="200" aria-label="Preview of your new look" role="img"></canvas><div class="grow">`+
    `<div class="lkrow"><span>Build</span><div class="t-step"><button class="btn small ghost" data-act="stybuild" data-arg="-1" aria-label="Previous build">◀</button><b>${esc(BUILD_NAMES[L.body|0])}</b><button class="btn small ghost" data-act="stybuild" data-arg="1" aria-label="Next build">▶</button></div></div>`+
    `<div class="lkrow"><span>Hairstyle</span><div class="t-step"><button class="btn small ghost" data-act="stystyle" data-arg="-1" aria-label="Previous hairstyle">◀</button><b>${esc(STYLE_NAMES[L.style])}</b><button class="btn small ghost" data-act="stystyle" data-arg="1" aria-label="Next hairstyle">▶</button></div></div>`+
    `<div class="lkrow"><span>Hair colour</span>${sw(HAIRS,'hair','Hair colour')}</div><div class="lkrow"><span>Eyes</span>${sw(EYES,'eye','Eye colour')}</div><div class="lkrow"><span>Skin</span>${sw(SKINS,'skin','Skin tone')}</div>`+
    `</div></div><div class="tbtns"><button class="btn small" data-act="styreset" ${changed?'':'disabled'}>Back to my current look</button>`+
    `<button class="btn" data-act="stybuy" ${changed&&afford?'':'disabled'}>${changed?(afford?`Change my look · ${STYLE_COST} gold`:`Needs ${STYLE_COST} gold`):'Pick something new first'}</button></div>`;};
PANEL_ACTS.stystyle=d=>{STY.lk.style=(STY.lk.style+(+d)+STYLE_NAMES.length)%STYLE_NAMES.length;sfx('click');refreshPanel();};
PANEL_ACTS.stycol=arg=>{const [k,i]=arg.split(':'),list={hair:HAIRS,eye:EYES,skin:SKINS}[k];if(!list||!list[+i])return;STY.lk[k]=list[+i];sfx('click');refreshPanel();};
PANEL_ACTS.stybuild=d=>{STY.lk.body=((STY.lk.body|0)+(+d)+BUILD_NAMES.length)%BUILD_NAMES.length;sfx('click');refreshPanel();};
PANEL_ACTS.styreset=()=>{STY.lk=curLook();refreshPanel();};
PANEL_ACTS.stybuy=()=>{if(sameLook(STY.lk,curLook())||P.gold<STYLE_COST)return;P.gold-=STYLE_COST;P.look={...STY.lk};
  NET.lastSent='';NET.sendT=0;
  fx.push({k:'ring',x:P.x,y:P.y,r:34,col:'#ff9ad0',t0:now,dur:.6});sfx('jobup');addLog(`Lune works her magic. You look wonderful! (−${STYLE_COST} gold)`,'l-good');save();refreshPanel();};
PANEL_CLOSE.stylist=()=>{STY.lk=null;cancelAnimationFrame(STY.raf);};
// the preview turns slowly, like the one in the character creator
const _openSty=openPanel;
openPanel=function(kind,arg){const r=_openSty(kind,arg);if(kind==='stylist'){cancelAnimationFrame(STY.raf);const loop=()=>{if(panelKind!=='stylist')return;styDraw();STY.raf=requestAnimationFrame(loop);};loop();}return r;};
function styDraw(){const cv=document.getElementById('styCv');if(!cv||!STY.lk)return;const c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,200,200);c.setTransform(3.2,0,0,3.2,0,0);
  const main=ctx;ctx=c;const ph=Math.floor(now/1.6)%4,face=ph===1||ph===2?-1:1,back=ph>=2,cl=CLASSES[P.cls];
  // (v1.71.4) the preview wears the job's own extras too (falcon, aura, rune circle...), as in the game
  const jl=typeof JL!=='undefined'&&typeof JOB_LOOK!=='undefined'&&JOB_LOOK[P.cls];if(jl)JL.cur={look:JOB_LOOK[P.cls]};
  try{drawHuman(31,52,cl.col,STY.lk.hair,face,0,{look:{...lookFor(P.name),...STY.lk},outfit:baseOf(P.cls),cls:P.cls,back,hat:P.eq.head?P.eq.head.id:null,fc:P.eq.face?P.eq.face.id:null,mo:P.eq.mouth?P.eq.mouth.id:null,armor:P.eq.armor?P.eq.armor.id:null});}finally{ctx=main;if(jl)JL.cur=null;}}
// (v2.3.465, user request: tidier) the arrows stay put whatever the name, the labels line up, and the buy button is big
{const st=document.createElement('style'),K='#panel[data-kind="stylist"]';st.textContent=`
${K} .t-step{display:inline-flex;align-items:center;gap:6px}
${K} .t-step b{display:inline-block;min-width:7.5em;text-align:center}
${K} .lkrow{display:grid!important;grid-template-columns:64px 1fr;align-items:center;gap:8px;margin:6px 0}
${K} .lkrow>span{font-size:13px;line-height:1.45}
${K} .tbtns{display:flex;flex-direction:column-reverse;gap:8px;align-items:stretch}
${K} .tbtns .btn{width:100%;min-height:42px}
${K} .tbtns [data-act="stybuy"]:not(:disabled){font-size:15px;background:linear-gradient(180deg,#ffe08a,#e8b030 60%,#b07a18);color:#3a2208;border-color:#fff0b8;box-shadow:0 3px 0 #5a3a08,0 0 12px rgba(255,200,80,.5)}`;document.head.appendChild(st);}
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Change my look · (.+) gold$/,'เปลี่ยนลุค · $1 โกลด์'],[/^Needs (.+) gold$/,'ต้องใช้ $1 โกลด์']);
