"use strict";
/* ================= launch day: the "Server" tab in the admin window (v2.3.130) =================
   Admins see how the game server is doing: players online (and the limit), today's peak, CPU, how late the server
   answers, memory, data sent, and how many players were told "the server is full" today. Charts show the last 6 or
   24 hours, one point a minute. It refreshes every 10 s while open. Data: socket "modStatus" (routes/embervale/monitor.js). */
const SRV={data:null,err:'',range:6,timer:null};
function srvFetch(){if(!MOD.sock||!MOD.sock.connected){SRV.err='The game server is not reachable right now.';refreshPanel();return;}
  MOD.sock.timeout(8000).emit('modStatus',{},(err,d)=>{SRV.err=err?'No answer from the server.':'';if(d)SRV.data=d;if(typeof panelKind!=='undefined'&&panelKind==='admin'&&MOD.tab==='server')refreshPanel();});}
function srvTick(){clearTimeout(SRV.timer);if(typeof panelKind!=='undefined'&&panelKind==='admin'&&MOD.tab==='server'&&!document.hidden){srvFetch();SRV.timer=setTimeout(srvTick,10000);}}
// a small line chart as SVG: v(point) for each minute, top = the highest value shown
function srvChart(pts,v,top,col,label,unit,warn){
  const W=300,H=70;if(!pts.length)return '';const t1=pts[pts.length-1].t,ps=pts.filter(p=>p.t>=t1-SRV.range*3600e3);if(!ps.length)return '';const t0=Math.min(ps[0].t,t1-60000); // fewer hours known yet: the chart starts at the first point
  const mx=Math.max(top,...ps.map(v)),x=t=>((t-t0)/(t1-t0||1)*W).toFixed(1),y=n=>(H-n/mx*(H-4)).toFixed(1);
  const line=ps.map(p=>x(p.t)+','+y(v(p))).join(' ');const last=v(ps[ps.length-1]),hi=Math.max(...ps.map(v));
  return `<div class="srvch"><div class="srvchh"><b>${label}</b><span class="muted">now ${last}${unit} · highest ${hi}${unit}</span></div>
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${label} over the last ${SRV.range} hours">
    ${warn!=null&&warn<mx?`<line x1="0" x2="${W}" y1="${y(warn)}" y2="${y(warn)}" stroke="#ef7a6f" stroke-dasharray="4 3" stroke-width="1"/>`:''}
    <polyline points="${line}" fill="none" stroke="${col}" stroke-width="1.8" vector-effect="non-scaling-stroke"/></svg></div>`;}
function srvHtml(){const d=SRV.data;let h='';
  if(SRV.err)h+=`<div class="ds" style="color:#ef7a6f">${esc(SRV.err)}</div>`;
  if(!d||!d.now)return h+`<div class="sub">Loading…</div>`;
  const n=d.now,pct=Math.round(n.players/d.max*100),tone=(v,a,b)=>v>=b?'bad':v>=a?'warn':'ok';
  const tile=(label,val,sub,cls)=>`<div class="srvt ${cls||''}"><span>${label}</span><b>${val}</b><em>${sub||''}</em></div>`;
  const tm=t=>new Date(t).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
  h+=`<div class="srvstate ${d.busy?'bad':tone(pct,60,85)}">${d.busy?'⛔ Full: new players are asked to try again in a minute':pct>=85?'⚠ Nearly full':pct>=60?'Busy':'✓ Running smoothly'}</div>`;
  h+=`<div class="srvtiles">`+
    tile('Players online',n.players,`of ${d.max} max (${pct}%)`,tone(pct,60,85))+
    tile('Peak today',d.peak,d.peakAt?'at '+tm(d.peakAt):'')+
    tile('Server CPU',n.cpu+'%','one core',tone(n.cpu,70,90))+
    tile('Answer delay',n.lagP99+' ms','worst 1% of moments',tone(n.lagP99,150,300))+
    tile('Memory',n.rssMB+' MB','of 2048 MB',tone(n.rssMB,1200,1700))+
    tile('Data sent',(n.outKBs/1024).toFixed(1)+' MB/s',Math.round(n.outMsgS).toLocaleString()+' messages/s')+
    tile('Turned away today',d.refusedToday,'server full',d.refusedToday?'warn':'')+
    tile('Running for',d.upMin>=120?Math.round(d.upMin/60)+jyT(' h',' ชม.'):d.upMin+jyT(' min',' นาที'),'since the last restart')+`</div>`;
  h+=`<div class="tbtns" style="justify-content:flex-start;margin:8px 0 4px">${[6,24].map(r=>`<button class="btn small ${SRV.range===r?'on':''}" data-act="srvrange" data-arg="${r}">Last ${r} h</button>`).join('')}</div>`;
  const pts=d.mins||[];
  h+=srvChart(pts,p=>p.p,10,'#7fc8ff','Players','',d.max)+srvChart(pts,p=>p.c,100,'#f2b443','CPU','%',85)+srvChart(pts,p=>p.l,200,'#c79bff','Answer delay','ms',300);
  h+=`<div class="ds muted">Limits from the load test: smooth up to about 750 players, playable to about 1,500. The server says "full" at ${d.max} players, or when it has answered late for 20 s. Refreshes every 10 s.</div>`;
  return h;}
{const _paSRV=PANELS.admin;PANELS.admin=function(){const srv=MOD.tab==='server';if(srv)MOD.tab='reports';let h=_paSRV.apply(this,arguments);if(srv)MOD.tab='server';
  const k=h.indexOf('data-act="modrefresh"');if(k<0)return h;const i=h.lastIndexOf('<button',k);
  h=h.slice(0,i)+`<button class="btn small ${srv?'on':''}" role="tab" aria-selected="${srv}" data-act="modtab" data-arg="server">📈 Server</button>`+h.slice(i);
  if(!srv)return h;
  h=h.replace('class="btn small on" role="tab" aria-selected="true" data-act="modtab" data-arg="reports"','class="btn small " role="tab" aria-selected="false" data-act="modtab" data-arg="reports"');
  const j=h.indexOf('</div>',h.indexOf('data-act="modrefresh"'));return h.slice(0,j+6)+srvHtml();};}
{const _mtSRV=PANEL_ACTS.modtab;PANEL_ACTS.modtab=function(k){_mtSRV.apply(this,arguments);if(k==='server'){srvTick();}};}
{const _mrSRV=PANEL_ACTS.modrefresh;PANEL_ACTS.modrefresh=function(){if(MOD.tab==='server'){srvFetch();return;}if(_mrSRV)return _mrSRV.apply(this,arguments);};}
PANEL_ACTS.srvrange=r=>{SRV.range=+r===24?24:6;refreshPanel();};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)srvTick();});
{const st=document.createElement('style');st.textContent=`
.srvstate{margin:6px 0;padding:8px 10px;border-radius:9px;font-weight:700;background:rgba(120,200,120,.12);color:#8fe39a}
.srvstate.warn{background:rgba(242,180,67,.13);color:#f2c46b}.srvstate.bad{background:rgba(239,122,111,.15);color:#ff9a8f}
.srvtiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px}
.srvt{display:flex;flex-direction:column;padding:8px 10px;border-radius:9px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);min-width:0}
.srvt span{font-size:11.5px;opacity:.75}.srvt b{font-size:20px;line-height:1.2}.srvt em{font-style:normal;font-size:11px;opacity:.6;overflow-wrap:anywhere}
.srvt.warn b{color:#f2c46b}.srvt.bad b{color:#ff9a8f}.srvt.ok b{color:#8fe39a}
.srvch{margin:8px 0;padding:6px 8px;border-radius:9px;background:rgba(0,0,0,.2)}.srvchh{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;margin-bottom:2px;flex-wrap:wrap}
.srvch svg{width:100%;height:70px;display:block}
#panel[data-kind="admin"] .tabs{flex-wrap:wrap}`;document.head.appendChild(st);}
if(typeof TH!=='undefined')Object.assign(TH,{'The server is full right now. You can keep playing on your own; we will connect you as soon as there is room.':'ตอนนี้เซิร์ฟเวอร์เต็ม เล่นคนเดียวต่อได้เลย แล้วเราจะเชื่อมต่อให้ทันทีที่มีที่ว่าง',
  '○ Server full · retrying':'○ เซิร์ฟเวอร์เต็ม · กำลังลองใหม่','You are connected now. Welcome!':'เชื่อมต่อแล้ว ยินดีต้อนรับ!'});
