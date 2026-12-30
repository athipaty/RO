"use strict";
/* ================= straight back to your hero (v2.3.817, owner request) =================
   The new-player report: 5 of 17 who had played opened the game again and closed it on the first page. A phone drops a page
   that waits behind another app, so coming back meant the first page (for a guest even the ID and password window).
   Now: opened again within an hour on this device, you go on where you were. With only one hero there is nothing to choose,
   so then it is 3 days (one new player came back after 22 and 30 hours, saw the first page and left both times).
   Not when: you left through the menu; another tab still has the game open, or another device took the hero over
   (it would be thrown out); the last try did not last 20 seconds (a game that breaks on the way in must not do so for ever).
   Also (js/gate.js): a guest with a hero saved here sees the heroes, not the sign-in window. */
const BK={KEY:'sh.back',MS:3600e3,ONE:72*3600e3,play:0,off:false,want:null};
const bkClear=()=>{try{localStorage.removeItem(BK.KEY);}catch(e){}};
function bkMark(){if(BK.off||!running||!P||CS.stale||cloudSave.refused||BK.play<20)return;
  try{localStorage.setItem(BK.KEY,JSON.stringify({t:Date.now(),slot:CS.slot,u:ACC.token?ACC.username:'',sid:CS.sid||''}));}catch(e){}}
setInterval(()=>{if(running&&P&&!document.hidden&&++BK.play%5===0)bkMark();},1000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)bkMark();});addEventListener('pagehide',bkMark);
{const _sc=switchCharacter;switchCharacter=function(){BK.off=true;bkClear();return _sc.apply(this,arguments);};}
{const _cs=csStale;csStale=function(){BK.off=true;bkClear();return _cs.apply(this,arguments);};}
// one tab holds this for as long as it plays; the browser lets go of it when the tab is gone
{const _sw=startWith;startWith=function(){const r=_sw.apply(this,arguments);try{if(running&&!BK.held&&navigator.locks){BK.held=true;navigator.locks.request('sh.play',{ifAvailable:true},()=>new Promise(()=>{})).catch(()=>{});}}catch(e){}return r;};}
const bkElsewhere=async()=>{try{return !!navigator.locks&&(await navigator.locks.query()).held.some(l=>l.name==='sh.play');}catch(e){return false;}};
async function bkGo(m){const stay=()=>{BK.want=null;if(!running)ewHide();};
  try{if(await bkElsewhere())return stay();
    if(ACC.token){for(let i=0;i<50&&ACC.token&&!ACC.loaded&&!running;i++)await new Promise(r=>setTimeout(r,200));if(!ACC.token||!ACC.loaded||running)return stay();
      if(m.sid&&!CS.legacy){const r=await api('GET','/character/live?slot='+m.slot);if(r&&typeof r.sid==='string'&&r.sid!==m.sid)return stay();}}
    if(running||(ACC.token?ACC.username:'')!==m.u||!slotOpen(m.slot)||!CS.sum[m.slot]||Date.now()-m.t>=BK.MS&&CS.sum.filter(Boolean).length>1)return stay();
    if(CS.slot!==m.slot){setSlot(m.slot);refreshTitle();}
    BK.want=null;await playSlot();
    // no tap has happened yet: sound starts with the first one
    if(running)for(const k of ['pointerup','keydown'])addEventListener(k,()=>{try{audioInit();}catch(e){}},{once:true,capture:true});
  }catch(e){stay();}}
(()=>{let m=null;try{m=JSON.parse(localStorage.getItem(BK.KEY)||'null');}catch(e){}bkClear();
  if(!m||!(Date.now()-m.t<BK.ONE)||m.t>Date.now()+6e4||(ACC.token?ACC.username:'')!==m.u)return;
  BK.want=m;ewShow();const go=()=>{if(document.hidden){document.addEventListener('visibilitychange',go,{once:true});return;}bkGo(m);};
  if(document.readyState==='complete')go();else addEventListener('load',go);})();
