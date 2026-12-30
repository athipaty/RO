"use strict";
/* ================= windows that fit a computer screen (v2.3.678, owner request) =================
   Every window was one 438 px column in the middle of a big screen, scrolling for pages, while phones held sideways had
   a layout with room. On a computer (not touch, 1000 px or wider) each window now takes the width its content needs:
     two sides   what you pick on the left, the list on the right: the phones' own split (js/panelfold.js pfTwo)
     columns     windows made of sections (Settings, Quests, Today ...) flow into two columns
     boards      item boards and grids show more tiles to a row
   Short windows (a few lines and buttons) stay small. Phones and tablets are not touched by anything here. */
const DW_TWO=new Set(['library','worldmap','status','fuse','awaken','alchemy']);
const DW_COLS={settings:2,quests:2,today:2,festival:2,hotbar:2,news:2};
const DW_SIZE={library:1040,worldmap:1100,warp:1040,waystone:1040,status:820,fuse:940,awaken:760,alchemy:860,settings:900,quests:960,today:900,festival:880,hotbar:940,news:860,
  items:760,shop:760,smith:760,craft:900,equip:1080,job:860,palace:760,stables:760,stylist:720,gemcut:760,album:1080,ach:940,pet:880,buildguide:1000,market:900,guild:820,keep:640,arena:560,ranks:640,friends:600,vendsetup:900,vendview:760,myshop:760,trade:760,skills:960,storage:920,cart:920};
const DW_MQ=matchMedia('(min-width: 1000px)');
const deskWin=()=>DW_MQ.matches&&!document.body.classList.contains('touchui');
// a window of sections: each heading and what follows it stays together, and the sections fill the columns
function dwCols(){if(!DW_COLS[panelKind])return;const kids=[...panel.children].filter(e=>!e.matches('.x,.sheetgrip,#winTabs')),at=kids.findIndex(e=>e.tagName==='H3'||e.matches('.xmbox'));if(at<0)return;
  const box=document.createElement('div');box.className='dwcols';let sec=null;kids[at].before(box);
  for(const e of kids.slice(at)){if(!sec||e.tagName==='H3'||e.matches('.xmbox')||sec.dataset.end){sec=document.createElement('div');sec.className='dwsec';box.appendChild(sec);}sec.appendChild(e);if(e.matches('.xmbox'))sec.dataset.end=1;}
  if(box.children.length<2)box.classList.add('one');}
function dwApply(){const on=!!panelKind&&!panel.hidden&&deskWin(),w=on&&DW_SIZE[panelKind];panel.classList.toggle('dw',on);
  if(w)panel.style.setProperty('--dw',w+'px');else panel.style.removeProperty('--dw');if(on)dwCols();
  if(w&&(panelKind==='vendview'||panelKind==='myshop')&&panel.querySelectorAll('.vscard').length<2)panel.style.setProperty('--dw','440px');
  if(w&&['guild','cart','trade','market'].includes(panelKind)&&panel.scrollHeight<230)panel.style.setProperty('--dw','520px');} // nothing in it yet: a small box
{const _rp=refreshPanel;refreshPanel=function(){const top=panel.scrollTop,k=panel.dataset.kind,r=_rp.apply(this,arguments);try{dwApply();if(k===panelKind&&top&&!panel.scrollTop)panel.scrollTop=top;}catch(e){}return r;};}
{const _cp=closePanel;closePanel=function(){const r=_cp.apply(this,arguments);if(panel.hidden)panel.classList.remove('dw');return r;};}
DW_MQ.addEventListener('change',()=>{if(panelKind&&P)try{refreshPanel();}catch(e){}});
{const st=document.createElement('style');st.id='deskWinCss';const D='body:not(.touchui) #panel.dw',K=k=>`${D}[data-kind="${k}"]`;st.textContent=`
${D}{width:min(var(--dw,460px),calc(100vw - 48px))!important;max-width:none!important;max-height:min(84vh,800px)!important;padding:16px 20px 18px;box-sizing:border-box;font-size:14px;z-index:45} /* above the gift button, as the storage window was */
${D}.pftwo:not([hidden]){grid-template-rows:minmax(0,auto)}
${D}.pftwo:is([data-kind="library"],[data-kind="worldmap"]){height:min(84vh,760px)}${D}.pftwo:is([data-kind="library"],[data-kind="worldmap"]):not([hidden]){grid-template-rows:minmax(0,1fr)}
${D}.pftwo>:is(.pfl,.pfr){max-height:calc(min(84vh,760px) - 40px)}
${D}.pftwo>.pfr{margin-right:0!important;padding-top:44px}
${D} .sub{font-size:13px;line-height:1.5}${D} .row .ds{font-size:12.5px;line-height:1.45}${D} .say{font-size:13.5px}
${D} .dwcols{columns:2;column-gap:22px;margin-top:4px}${D} .dwcols.one{columns:1}${D} .dwsec{break-inside:avoid;margin-bottom:10px}${D} .dwsec>h3:first-child{margin-top:4px}
${K('quests')} .dwsec{break-inside:auto}${K('quests')} .dwsec>*{break-inside:avoid}${K('quests')} .dwsec>h3{break-after:avoid}
${K('ach')} .achlist{display:grid;grid-template-columns:1fr 1fr;gap:6px 14px}
${K('album')} .pfgrid2{display:grid;grid-template-columns:1fr 1fr;gap:10px 14px;align-items:start}${K('album')} .pfgrid2>.albpage{margin:0}
${K('buildguide')} .bgcard.bgtwo{display:grid;grid-template-columns:1fr 1fr;gap:0 24px;align-items:start}
${K('craft')} .crboard .sgrid>.row{margin:0}${K('craft')} .crboard .sgrid:has(>.row){display:grid;grid-template-columns:1fr 1fr;gap:8px;align-content:start}${K('craft')} .crboard .sgrid:has(>.row)>:not(.row){grid-column:1/-1}
${K('job')} .advlist{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:stretch}${K('job')} .advlist>.advcard{margin:0}
${K('awaken')}.pftwo:not([hidden]){grid-template-columns:1fr 1fr}
${K('equip')}:not([hidden]){display:grid!important;grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);gap:0 20px;align-items:start;grid-auto-rows:min-content}${K('equip')}>:is(h2,.sub,#winTabs){grid-column:1/-1}${K('equip')}>.eqgrid{grid-column:1;grid-row:3/span 6}${K('equip')}>:is(.sptw,.dv,.sgsum){grid-column:2}${K('equip')}>.dv{display:grid;grid-template-columns:1fr;font-size:13px}
/* maps: the picture beside what it says, as tall as the window */
${D}:is([data-kind="warp"],[data-kind="waystone"]) .wsmw{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:0 18px;align-items:start}
${D}:is([data-kind="warp"],[data-kind="waystone"]) .wsmscroll.big{max-height:min(50vh,470px)}
${K('worldmap')} .wsmscroll.big{height:min(62vh,590px);max-height:none}
/* gear slots: the slot's name was dark on dark */
${K('equip')} .eqslot{background:rgba(12,14,20,.55);border-color:rgba(214,176,92,.3);padding:9px 11px}${K('equip')} .eqslot .eqk{font-size:11.5px;color:#d9b76a;letter-spacing:.03em}${K('equip')} .eqslot .nm{font-size:14px}${K('equip')} .eqslot .ds{font-size:12.5px;color:#c9c3b6}
${K('equip')} .eqgrid{grid-template-columns:minmax(0,1fr) 190px minmax(0,1fr)}${K('equip')} #eqCv{width:190px;height:auto}
/* the smallest print, one step up */
${D} :is(.eqk,.jptag,.tn,.cnt,.wsmkey span,.fuseslot span,.albcell span,.bgtier,.bglegend,.where,.cxlbl,.wsw>span,.slv,.skpsec){font-size:12px}
${D} :is(.cmi>b,.skplv,.skpnm,.hbs>em,.bgjob small,.hbk){font-size:11.5px}${D} .skpsp{font-size:10.5px}${D} .awtile .nm{font-size:12px}
${D} :is(.sp-base,.sp-skills,.sp-gear,.sp-sigils,.sp-buffs,.spt2 th){font-size:12px}${K('pet')} small{font-size:12.5px}`;document.head.appendChild(st);}
