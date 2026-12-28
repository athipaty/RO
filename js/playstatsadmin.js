"use strict";
/* ================= Admin -> "Players" tab (v2.3.699, owner request) =================
   What js/playstats.js collects from everyone, read from the socket "modPlay" (routes/embervale/playday.js, admins only):
   who comes back after 1, 7 and 30 days, the level where players stop, what gets used, and how well the game runs. */
const PSA={data:null,err:'',days:7,loading:false};
const PSA_F={party:'Played in a party',auto:'Auto-battle',war:'Guild war',inguild:'Is in a guild',pet:'Has a pet',friends:'Has friends on the list',boss:'Helped defeat a boss',craft:'Crafted or brewed',tame:'Tamed a pet',daily:'Finished a daily quest',
  duel:'Duel',arena:'Arena',chat:'Said something in chat',refine:'Refined gear',awaken:'Awakened gear',fuse:'Fused sigils',trade:'Traded with a player',shopopen:'Opened a shop',shopsold:'Sold from a shop',shopbuy:'Bought from a player shop',mkpost:'Listed on the Market Board',mkbuy:'Bought on the Market Board'};
const PSA_UNIT={party:'min',auto:'min',war:'s'},PSA_STATE=new Set(['inguild','pet','friends']);
function psaFetch(){if(!MOD.sock||!MOD.sock.connected){PSA.err='The game server is not reachable right now.';refreshPanel();return;}
  PSA.loading=true;const days=PSA.days;MOD.sock.timeout(20000).emit('modPlay',{days},(err,d)=>{if(days!==PSA.days)return;PSA.loading=false;PSA.err=err?'No answer from the server.':d&&d.err?'The report failed: '+d.err:'';if(d&&!d.err)PSA.data=d;
    if(panelKind==='admin'&&MOD.tab==='plays')refreshPanel();});}
const psaPc=(c,of)=>of?Math.round(c/of*100)+'%':'–';
function psaHtml(){const d=PSA.data;let h='';
  if(PSA.err)h+=`<div class="ds" style="color:#ef7a6f">${esc(PSA.err)}</div>`;
  h+=`<div class="tbtns" style="justify-content:flex-start;margin:6px 0">${[1,7,14,30].map(n=>`<button class="btn small ${PSA.days===n?'on':''}" data-act="psadays" data-arg="${n}">${n===1?'Today':'Last '+n+' days'}</button>`).join('')}</div>`;
  if(!d)return h+`<div class="sub">${PSA.loading?'Loading…':'No report yet.'}</div>`;
  if(!d.total)return h+`<div class="sub">Nothing yet. Players are counted from game v2.3.699 on, after one minute of play.</div>`;
  const tile=(l,v,s,c)=>`<div class="srvt ${c||''}"><span>${l}</span><b>${v}</b><em>${s||''}</em></div>`,sp=d.speed||{};
  const bk=(x,who)=>tile(`Back after ${x.n} day${x.n>1?'s':''}`,psaPc(x.c,x.of),x.of?`${x.c} of ${x.of} ${who}`:'too early to tell');
  h+=`<div class="srvtiles">`+tile('Players',d.n,d.days===1?'today':'in the last '+d.days+' days')+tile('Typical play a day',jyaMin(d.playMed),'median')+tile('Frame rate',sp.n?sp.fps:'–',sp.n?sp.lo+'% of the time under 20':'',sp.lo>10?'warn':'')+`</div>`;
  h+=`<h3 class="jyah">Do new players come back?</h3><div class="srvtiles">${d.back.map(x=>bk(x,'new players')).join('')}</div>`;
  if(d.oldBack.some(x=>x.of))h+=`<h3 class="jyah">Players from before v2.3.699 <span class="muted">(still here after we first counted them)</span></h3><div class="srvtiles">${d.oldBack.map(x=>bk(x,'players')).join('')}</div>`;
  h+=`<h3 class="jyah">Players each day <span class="muted">(new ones in brackets)</span></h3>`+psaBars(d.daily.slice(-14).map(x=>({l:x.d.slice(5),c:x.n,t:x.fresh?`(${x.fresh})`:''})));
  h+=`<h3 class="jyah">Where players stop <span class="muted">(${d.gone} not seen for 7 days or more, by their level)</span></h3>`+(d.gone?psaBars(d.stop.filter(x=>x.of).map(x=>({l:x.k,c:x.c,t:jyT(`of ${x.of}`,`จาก ${x.of}`)}))):'<div class="ds muted">Nobody yet: this needs a week of play.</div>');
  h+=`<h3 class="jyah">What gets used <span class="muted">(players, and how much on a day they used it)</span></h3>`+psaBars(d.feats.map(x=>({l:PSA_F[x.k]||x.k,c:x.c,t:psaPc(x.c,d.n)+(x.c&&!PSA_STATE.has(x.k)?' · '+(PSA_UNIT[x.k]==='s'?jyaMin(x.per):x.per+(PSA_UNIT[x.k]?jyT(' min',' นาที'):'×')):'')})));
  h+=`<div class="jyacols"><div><h3 class="jyah">Windows opened</h3>${psaBars(d.wins.map(x=>({l:jyaWin(x.k),c:x.c,t:psaPc(x.c,d.n)})))}</div><div><h3 class="jyah">Jobs</h3>${psaBars(d.cls.map(x=>({l:CLASSES[x.k]&&CLASSES[x.k].name||x.k,c:x.c,t:''})))}</div></div>`;
  const tb=(t,l)=>`<h3 class="jyah">${t}</h3>`+(l.length?`<div class="psat"><b></b><b>Player days</b><b>Frames</b><b>Under 20</b><b>Low picture</b>${l.map(x=>`<span>${esc(x.k)}</span><span>${x.n}</span><span>${x.fps}</span><span class="${x.lo>10?'bad':''}">${x.lo}%</span><span>${x.q3}%</span>`).join('')}</div>`:'<div class="ds muted">Nothing yet.</div>');
  h+=tb('Speed by game version',d.byVer)+tb('Speed by device',d.byDev);
  h+=`<div class="ds muted">One row per device and day, kept 90 days. A person on two devices counts twice. No names, accounts or chat. Players can turn it off in Settings.${d.capped?' <b>Only the newest rows were read.</b>':''}</div>`;
  return h;}
function psaBars(l){if(!l.length)return '<div class="ds muted">Nothing yet.</div>';const mx=Math.max(1,...l.map(x=>x.c));
  return `<div class="jyabars psab">`+l.map(x=>`<div class="jyab"><span class="jyal">${esc(x.l)}</span><span class="jyat"><i style="width:${(x.c/mx*100).toFixed(1)}%"></i></span><b>${x.c} <em>${esc(x.t||'')}</em></b></div>`).join('')+`</div>`;}
{const _paPS=PANELS.admin;PANELS.admin=function(){const on=MOD.tab==='plays';if(on)MOD.tab='reports';let h;try{h=_paPS.apply(this,arguments);}finally{if(on)MOD.tab='plays';}
  const k=h.indexOf('data-act="modrefresh"');if(k<0)return h;const i=h.lastIndexOf('<button',k);
  h=h.slice(0,i)+`<button class="btn small ${on?'on':''}" role="tab" aria-selected="${on}" data-act="modtab" data-arg="plays">📊 Players</button>`+h.slice(i);
  if(!on)return h;
  h=h.replace('class="btn small on" role="tab" aria-selected="true" data-act="modtab" data-arg="reports"','class="btn small " role="tab" aria-selected="false" data-act="modtab" data-arg="reports"');
  const j=h.indexOf('</div>',h.indexOf('data-act="modrefresh"'));return h.slice(0,j+6)+`<div class="jya">${psaHtml()}</div>`;};}
{const _mtPS=PANEL_ACTS.modtab;PANEL_ACTS.modtab=function(k){_mtPS.apply(this,arguments);if(k==='plays')psaFetch();};}
{const _mrPS=PANEL_ACTS.modrefresh;PANEL_ACTS.modrefresh=function(){if(MOD.tab==='plays')return psaFetch();if(_mrPS)return _mrPS.apply(this,arguments);};}
PANEL_ACTS.psadays=n=>{PSA.days=[1,7,14,30].includes(+n)?+n:7;PSA.data=null;psaFetch();refreshPanel();};
{const st=document.createElement('style');st.textContent=`
.psab .jyab b{min-width:92px}.psat{display:grid;grid-template-columns:minmax(0,1.5fr) repeat(4,auto);gap:3px 9px;font-size:12.5px;align-items:center}.psat span{white-space:nowrap}.psat b{font-size:11px;opacity:.65;font-weight:600}.psat span:not(:nth-child(5n+1)),.psat b{text-align:right}.psat .bad{color:#ef9a8f}`;document.head.appendChild(st);}
