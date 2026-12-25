"use strict";
/* ================= every window measured on every screen (v2.3.710, owner request) =================
   All windows and tabs were photographed and measured on a phone (430 and 360 wide), sideways (844x390) and a computer.
     - the close button stays in its corner while a window scrolls (computers and the small windows on phones)
     - the list of kinds in shops, storage and the forge follows the scroll instead of leaving an empty strip
     - setting up a shop with two columns: the bag scrolls, the sign and the goods for sale stay
     - buttons on touch screens are at least 38 high; small round ones and switches catch taps around them
     - sideways: the bag starts right under one header line, the daily quests get the wider half, both advanced jobs fit
     - narrow phones: nothing runs over the edge, tabs show their whole names
     - the full screen question waits for a quiet moment in a town and is one small card, never over a fight
   Looks and places only. */
const lyTh=()=>typeof LANG!=='undefined'&&LANG==='th';

/* ---- the close button follows the scroll where it is not fixed already ---- */
function lyX(){const x=panel.querySelector(':scope>.x');if(!x)return;const t=panel.scrollTop,want=t>0&&getComputedStyle(x).position==='absolute'?`0 ${t}px`:'';if((x._ly||'')!==want){x._ly=want;x.style.translate=want;}x.classList.toggle('lyfloat',!!want);}
panel.addEventListener('scroll',lyX,{passive:true});

// bounties: what can be collected now comes first, then the rest (v2.3.712)
function lyBounty(){const f=panel.querySelector('.bty');if(!f)return;const top=[panel.querySelector('.bgift'),...panel.querySelectorAll('.bty.ready'),panel.querySelector('.bpts')].filter(e=>e&&e.parentNode===f.parentNode);
  const at=document.createComment('');f.before(at);at.after(...top);at.remove();}
function lyAfter(){if(!panel||panel.hidden)return;lyX();if(panelKind==='job')lyBounty();
  // on phones there is no Alt+C
  if(panelKind==='chatroom'&&document.body.classList.contains('touchui'))for(const p of panel.querySelectorAll('p.muted'))if(/Alt\+C/.test(p.textContent))p.textContent=lyTh()?'คุณยังไม่ได้อยู่ในห้องแชท แตะป้ายแชทเหนือหัวคนอื่นเพื่อเข้าร่วม หรือเปิดห้องของคุณเองจากเมนู → ห้อง':"You are not in a chat room. Tap a chat bubble over someone's head to join, or open your own from Menu → Room.";}
{const _rp=refreshPanel;refreshPanel=function(){const r=_rp.apply(this,arguments);try{lyAfter();}catch(e){}return r;};}

/* ---- the full screen question: in a town, no window open, nobody targeted; gone when you leave ---- */
const lyCalm=()=>!!(P&&running&&!P.dead&&!P.target&&panel.hidden&&ZONES[zoneId]&&ZONES[zoneId].safe);
{const _fa=pqFullAsk;let w=0;pqFullAsk=function(){clearInterval(w);if(lyCalm())return _fa.apply(this,arguments);
  w=setInterval(()=>{try{if(!lyCalm())return;clearInterval(w);_fa();}catch(e){}},2500);};
  setInterval(()=>{const e=document.getElementById('fullAsk');if(e&&e.classList.contains('show')&&!lyCalm())e.classList.remove('show');},700);}

if(typeof TH!=='undefined')for(const [k,v] of [['Nearest monster','มอนสเตอร์ใกล้สุด'],['Fold the status box','ย่อกล่องสถานะ'],['Screenshot','ถ่ายภาพหน้าจอ']])if(!TH[k])TH[k]=v;
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Hotbar (\d+)$/,'แถบลัด ช่อง $1']);

{const T='body.touchui #panel',L='@media (orientation:landscape) and (max-height:520px)',st=document.createElement('style');st.textContent=`
#panel .x{z-index:6}#panel .x.lyfloat{box-shadow:0 0 0 3px rgba(40,23,13,.75),0 4px 10px rgba(0,0,0,.5)!important}
#panel:not(.pftwo).shopwood .sside{position:sticky;top:6px;z-index:2}
@media (min-width:700px){#panel .vwrap .vcolB{max-height:calc(100vh - 230px);overflow-y:auto;overscroll-behavior:contain}}${L}{#panel .vwrap .vcolB{max-height:calc(100vh - 110px)}}
#panel[data-kind="vendsetup"] .tbtns.vopen{background:linear-gradient(180deg,rgba(40,23,13,0),#28170d 12px)!important}#panel[data-kind="vendsetup"] .tbtns.vopen .btn:disabled{background:#4a3220!important}
${T} .btn:not(.x):not(.hk):not(#x){min-height:38px!important}${T} .cxchip:not(#x){min-height:36px!important}${T} input:not([type=range]):not([type=checkbox]){min-height:40px;box-sizing:border-box}${T} input[type=range]{min-height:30px}
${T} :is(.tgl,.eqrm,.fav){position:relative}${T} .eqrm{position:absolute}${T} .fav{position:absolute}${T} :is(.tgl,.eqrm,.fav)::before{content:'';position:absolute;inset:-10px}
${T}[data-kind="stylist"] button:not(.btn):not(:has(*)):empty{width:28px;height:28px}${T} .castlv .hk{min-width:36px;min-height:34px}${T} .hotpick .hk{min-width:34px;min-height:34px}
#panel .rchead{row-gap:2px}@media (max-width:480px){#panel .rchead>b{flex:1 1 0}#panel .rchead>span{order:3;flex:1 0 100%}}
#panel .fcal{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}#panel .fcal>*{min-width:0;overflow:hidden}#panel .fcal .grow{min-width:0}#panel .fcal .grow *{white-space:normal;overflow-wrap:anywhere}
#panel .fct .fpz{white-space:normal!important}#panel .callq .qo{display:flex;align-items:baseline;gap:4px;width:100%;flex-wrap:nowrap}#panel .callq .qo>span:last-child{flex:1;min-width:0}
#panel .rbdv{grid-template-columns:minmax(0,1fr)!important;gap:4px}#panel .rbdv>div{gap:14px}#panel .rbdv>div>span:first-child{flex:none}#panel .rbdv>div>span:last-child{text-align:right}
html ${T}[data-kind="job"]:not(#x) .row:has(.trease) .ds{display:block!important;-webkit-line-clamp:none!important;overflow:visible!important;max-height:none!important;font-size:12px;line-height:1.4}
#panel .qcard.lucky:has(.qclucky){margin-top:14px}#panel .qclucky{top:-14px!important}
#panel .pltit{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;margin-bottom:4px}body:not(.touchui) #panel .pltit{flex-wrap:wrap}#panel .pltit>.cxchip{flex:none;white-space:nowrap}
${T}[data-kind="stylist"] .tbtns{position:sticky;bottom:-12px;z-index:3;margin:6px 0 0;padding:10px 0 12px;background:linear-gradient(180deg,rgba(40,23,13,0),#28170d 12px);display:flex;flex-flow:row nowrap;gap:8px}${T}[data-kind="stylist"] .tbtns .btn{flex:1 1 0;width:auto;min-width:0;margin:0;padding:6px;font-size:13px;line-height:1.3}
body:not(.touchui) #panel[data-kind="settings"]{padding-right:60px}
#panel .stile .tn{text-overflow:ellipsis;max-width:100%}
#panel #eqCv{background:radial-gradient(circle at 50% 60%,rgba(255,205,120,.2),rgba(24,14,8,.7) 72%)!important;border-color:rgba(222,180,100,.45)!important}
#zoneCard b{font-size:11px!important}#zoneCard .zck{font-size:11px!important}
@media (max-width:480px){#panel.shopwood.stowood .stabs{flex-wrap:wrap}#panel.shopwood.stowood .stabs>.btn{flex:1 1 0;white-space:nowrap}#panel.shopwood.stowood .stabs>.shopstat{order:-1!important;flex:1 0 100%!important;flex-direction:row;align-items:center;justify-content:space-between;margin:0 0 4px!important}#panel.shopwood.stowood .stabs .stocap{white-space:nowrap}}
@media (max-width:400px){#panel[data-kind="smith"] .stabs{gap:2px;padding:0 2px}#panel[data-kind="smith"] .stabs>.btn{min-width:0!important;padding-left:5px!important;padding-right:5px!important;flex:1 1 auto;letter-spacing:0;text-overflow:clip}#panel[data-kind="library"] .cxtabs{grid-template-columns:auto auto auto auto}#panel[data-kind="library"] .cxtabs .btn{padding-left:4px!important;padding-right:4px!important;text-overflow:clip}}
@media (min-width:1000px){body:not(.touchui) #panel[data-kind="library"] .pfr>:has(>.bxcard.unseen){display:grid;grid-template-columns:1fr 1fr;gap:8px}}
${L}{
${T}[data-kind="items"]>h2{float:left;margin:0 14px 0 0!important;padding-right:0;line-height:40px}${T}[data-kind="items"]>.ibar{padding-right:56px;min-height:48px;align-items:center}${T}[data-kind="items"]>.sboard{clear:both;margin-top:4px}
${T}.pftwo[data-kind="quests"]{grid-template-columns:minmax(0,1.45fr) minmax(0,1fr)!important}
${T}[data-kind="job"] .advlist{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}${T}[data-kind="job"] .advlist>.advcard{flex-direction:column;align-items:center;text-align:center;margin:0;padding:8px;gap:4px;justify-content:flex-start}${T}[data-kind="job"] .advlist .advtxt{width:100%;min-width:0}${T}[data-kind="job"] .advlist>.advcard :is(img,canvas){width:80px!important;height:92px!important}
${T}[data-kind="skills"] .skpright .snode>.ds{padding-right:40px}
${T}[data-kind="market"] h2,${T}[data-kind="market"] h2+*{padding-right:56px}
${T}.pftwo[data-kind="craft"] .pfl .stabs>.btn{flex:1 1 40%!important;white-space:nowrap;border-radius:10px!important;margin:0!important;text-overflow:clip;border-bottom:1px solid rgba(200,150,62,.7)!important}${T}.pftwo[data-kind="craft"] .pfl .stabs{margin-bottom:10px;gap:6px}
${T}[data-kind="stylist"] button:not(.btn):not(:has(*)):empty{width:26px;height:26px}
}
body.touchui #fullAsk{top:auto!important;bottom:auto!important;top:max(150px,22%)!important;padding:10px 12px;gap:4px 10px}body.touchui #fullAsk .fab .btn{min-height:38px}
${L}{body.touchui #fullAsk{top:64px!important;width:min(340px,calc(100vw - 420px));min-width:280px}}
`;document.head.appendChild(st);}
