// (v2.3.320, user request) the banner card and the screen-edge glow are off: only the rings over the head, the pop on
//   the hero, the jolt and the buzz remain
// Sigilheart: ailment alerts (v2.3.318, user request: "make it look real and easy to realize — oh, I got stunned")
//   the moment a status lands on you, you notice it four ways at once:
//   - a short see-through banner under the top of the screen: big glyph, name and what it does to you
//   - a soft glow round the screen edge in the ailment's colour, held while it lasts (below the HUD, never over it)
//   - the badges above your head are rings that drain as it wears off (depth.js drawAilIcons)
//   - a pop on the hero, a little jolt of the screen for the ones that stop you moving, and a buzz on phones
//   when it ends, a quick "free" puff so you know you can act again
const AIL_TH={poison:['ติดพิษ','เสีย HP ต่อเนื่อง ไม่ฟื้น HP เอง'],stun:['มึนงง','ขยับ โจมตี หรือใช้สกิลไม่ได้'],sleep:['หลับ','ทำอะไรไม่ได้จนกว่าจะโดนตีหรือหมดเวลา'],
  freeze:['แช่แข็ง','ขยับ โจมตี หรือใช้สกิลไม่ได้'],silence:['ใบ้','ใช้สกิลไม่ได้'],blind:['ตาบอด','ตีโดนยากขึ้นมาก มองเห็นแคบ']};
const AIL_HOLD={stun:1,freeze:1,sleep:1};
const AILA={seen:{},start:{},fx:[],t:0};
(()=>{const st=document.createElement('style');st.textContent=`
#ailAlert{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 74px);transform:translate(-50%,-8px) scale(.92);opacity:0;pointer-events:none;z-index:60;
  display:flex;align-items:center;gap:10px;padding:8px 16px 8px 10px;border-radius:12px;background:var(--panel,rgba(14,18,26,.84));backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);
  border:1px solid var(--ac,#ffd24a);box-shadow:0 0 18px -4px var(--ac,#ffd24a);color:#eef;font:13px/1.25 system-ui,sans-serif;max-width:min(86vw,360px);transition:opacity .18s,transform .18s}
#ailAlert.on{opacity:1;transform:translate(-50%,0) scale(1)}
#ailAlert.pop{animation:ailPop .35s ease-out}
@keyframes ailPop{0%{transform:translate(-50%,0) scale(1.18)}60%{transform:translate(-50%,0) scale(.97)}100%{transform:translate(-50%,0) scale(1)}}
#ailAlert .ag{font-size:26px;width:34px;text-align:center;color:var(--ac);text-shadow:0 0 10px var(--ac)}
#ailAlert b{display:block;font-size:15px;color:var(--ac);letter-spacing:.3px}
#ailAlert span{opacity:.86}
#ailVeil{position:fixed;inset:0;pointer-events:none;opacity:0;transition:opacity .3s}`;document.head.appendChild(st);})();
function ailEls(){let a=document.getElementById('ailAlert');if(!a){a=document.createElement('div');a.id='ailAlert';a.setAttribute('role','status');a.setAttribute('aria-live','assertive');document.body.appendChild(a);}
  let v=document.getElementById('ailVeil');if(!v){v=document.createElement('div');v.id='ailVeil';const cv=document.getElementById('cv');
    if(cv&&cv.parentNode)cv.parentNode.insertBefore(v,cv.nextSibling);else document.body.appendChild(v);} // right after the game canvas: under the HUD and buttons
  return [a,v];}
function ailInfo(k){const d=AILS[k],th=typeof LANG!=='undefined'&&LANG==='th'&&AIL_TH[k];return {g:d.g,col:d.col,name:th?th[0]:d.name,desc:th?th[1]:d.desc};}
function ailPlace(a){a.style.top='';const vw=innerWidth,w=Math.min(a.offsetWidth||300,vw*.86),L=vw/2-w/2,R=vw/2+w/2;let top=8;
  const obs=typeof btObstacles==='function'?btObstacles():[];
  for(const r of obs){if(r.top>innerHeight*.35||r.bottom-r.top>innerHeight*.5)continue;if(r.right>L&&r.left<R)top=Math.max(top,r.bottom+8);}
  a.style.top=Math.min(top,innerHeight*.36)+'px';}
function ailBanner(k){const [a]=ailEls(),i=ailInfo(k);a.style.setProperty('--ac',i.col);
  a.innerHTML=`<div class="ag">${i.g}</div><div><b>${i.name}!</b><span>${i.desc}</span></div>`;
  ailPlace(a);a.classList.remove('pop');void a.offsetWidth;a.classList.add('on','pop');clearTimeout(AILA.t);AILA.t=setTimeout(()=>a.classList.remove('on'),1900);}
function ailVeil(){const [,v]=ailEls();if(!P||P.dead||!P.ail){v.style.opacity=0;return;}
  const list=Object.keys(AILS).filter(k=>ailOn(k)&&k!=='blind');if(!list.length){v.style.opacity=0;return;} // blind already darkens your view
  const k=list.find(x=>AIL_HOLD[x])||list[0],c=AILS[k].col,pulse=AIL_HOLD[k]?.75+.25*Math.sin(now*6):.55+.15*Math.sin(now*3);
  v.style.background=`radial-gradient(ellipse at center,transparent 58%,${c}22 78%,${c}66 100%)`;v.style.opacity=pulse.toFixed(2);}
function ailStart(k){AILA.start[k]=now; /* (v2.3.320, user request) no banner card: the rings over the head are enough */
  AILA.fx.push({k,t0:now,end:0});
  if(AIL_HOLD[k]&&typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.18);
  try{if(navigator.vibrate)navigator.vibrate(AIL_HOLD[k]?[60,40,60]:40);}catch(e){}}
function ailEnd(k){AILA.fx.push({k,t0:now,end:1});delete AILA.start[k];}
setInterval(()=>{try{if(typeof P==='undefined'||!P||typeof AILS==='undefined')return;
  const on={};if(!P.dead&&P.ail)for(const k in AILS)if(ailOn(k))on[k]=1;
  for(const k in on)if(!AILA.seen[k])ailStart(k);
  for(const k in AILA.seen)if(!on[k])ailEnd(k);
  AILA.seen=on;}catch(e){}},80);
// over the hero: onset ring burst, the draining timer ring with the glyph, and the "free" puff
{const _dpAA=drawPlayer;drawPlayer=function(p){const r=_dpAA.apply(this,arguments);
  if(p!==P||!P||typeof ctx==='undefined')return r;
  try{ctx.save();const x=P.x,y=P.y;
    AILA.fx=AILA.fx.filter(f=>now-f.t0<(f.end?.5:.6));
    for(const f of AILA.fx){const t=(now-f.t0)/(f.end?.5:.6),c=AILS[f.k].col;ctx.globalAlpha=(1-t)*.9;ctx.strokeStyle=c;ctx.lineWidth=f.end?2:3*(1-t)+1;
      if(f.end){for(let i=0;i<6;i++){const a=i/6*Math.PI*2+.3,d=10+t*22;ctx.fillStyle=c;ctx.beginPath();ctx.arc(x+Math.cos(a)*d,y-34+Math.sin(a)*d*.6,2.2*(1-t)+.5,0,7);ctx.fill();}}
      else{ctx.beginPath();ctx.ellipse(x,y-30,10+t*34,(10+t*34)*.7,0,0,7);ctx.stroke();ctx.beginPath();ctx.ellipse(x,y,8+t*26,(8+t*26)*.35,0,0,7);ctx.stroke();}}
    ctx.restore();}catch(e){try{ctx.restore();}catch(_){}}
  return r;};}
