"use strict";
/* ================= zoom on the map of the world (v2.3.714, owner request) =================
   The map (Waystation, Waystone, World map) opens a bit further out, and players choose for themselves: two fingers, the
   + and − buttons, or on a computer the mouse wheel; a mouse can also drag the map. The choice is remembered on the device.
   Names and levels keep a readable size when the tiles get small.
   (v2.3.724, owner request) "Floors below" zooms the same way with its own remembered zoom; it opens with every floor in view.
   js/waymap2.js centres the map with mzZ(). Looks only. */
const MZ={z:0,fz:0,fkey:'sigil.floorZoom',key:'sigil.mapZoom',max:1.6,eat:0,p:null,d:null};
const mzBox=()=>panel&&!panel.hidden?panel.querySelector('.wsmscroll.big'):null;
function mzZ(){if(!MZ.z){let v=0;try{v=+localStorage.getItem(MZ.key)||0;}catch(e){}MZ.z=v>=.2&&v<=MZ.max?v:document.body.classList.contains('touchui')?.75:.9;}return MZ.z;}
const mzF=sc=>sc.classList.contains('waf'),mzOf=sc=>mzF(sc)?mzFz(sc):mzZ();
// the floors: as close as shows them all (never so small that the names crowd), until the player picks a zoom
const mzTall=sc=>Math.min(parseFloat(getComputedStyle(sc).maxHeight)||400,innerHeight<=520?innerHeight-100:9999); // a phone held sideways: the box ends above the edge of the screen
function mzFit(sc){const m=sc.querySelector('.wafm');return Math.min((sc.clientWidth||340)/parseFloat(m.style.width),mzTall(sc)/parseFloat(m.style.height));}
const mzOpen=sc=>Math.min(1,Math.max(innerHeight<=520?.62:.54,mzFit(sc)));
function mzFz(sc){if(!MZ.fz){let v=0;try{v=+localStorage.getItem(MZ.fkey)||0;}catch(e){}MZ.fz=v>=.2&&v<=MZ.max?v:-1;}return MZ.fz>0?MZ.fz:mzOpen(sc);}
// as far out as the whole world in view
function mzMin(sc){if(mzF(sc))return Math.min(.75,Math.max(.3,mzFit(sc)));const b=waBox();return Math.min(.75,Math.max(.3,Math.min((sc.clientWidth||340)/b.w,(sc.clientHeight||300)/b.h)));}
function mzPut(){const sc=mzBox(),m=sc&&sc.querySelector('.wsm,.wafm');if(!m)return;const f=mzF(sc),lo=sc.clientWidth?mzMin(sc):.3;let z=mzOf(sc);if(z<lo){z=lo;if(f)MZ.fz=lo;else MZ.z=lo;}
  if(f){sc.style.setProperty('--waz',z);sc.style.height=Math.round(Math.min(mzTall(sc),parseFloat(m.style.height)*mzOpen(sc)+2))+'px';} // the box keeps its height while zooming

  m.style.zoom=z;m.style.setProperty('--mzk',(Math.min(12.5,Math.max(10,7+5.3*z))/12/z).toFixed(3));m.classList.toggle('mzfar',z<.5);
  const w=sc.closest('.wsmwrap');if(!w)return;let b=w.querySelector('.mzbtn');
  if(!b){b=document.createElement('div');b.className='mzbtn';const th=typeof LANG!=='undefined'&&LANG==='th';
    b.innerHTML=`<button type="button" data-mz="1" aria-label="${th?'ซูมเข้า':'Zoom in'}">+</button><button type="button" data-mz="-1" aria-label="${th?'ซูมออก':'Zoom out'}">−</button>`;w.appendChild(b);}
  b.children[0].disabled=z>=MZ.max-.01;b.children[1].disabled=z<=lo+.01;}
// zoom to z, the point (x,y) of the box staying under the finger
function mzTo(z,x,y){const sc=mzBox();if(!sc)return;const f=mzF(sc),z0=mzOf(sc);z=Math.min(MZ.max,Math.max(mzMin(sc),z));if(Math.abs(z-z0)<.002)return;
  if(x==null){x=sc.clientWidth/2;y=sc.clientHeight/2;}const l=(sc.scrollLeft+x)*z/z0-x,t=(sc.scrollTop+y)*z/z0-y;if(f)MZ.fz=z;else MZ.z=z;mzPut();sc.scrollLeft=l;sc.scrollTop=t;WSZ.pos=[sc.scrollLeft,sc.scrollTop];
  clearTimeout(MZ.s);MZ.s=setTimeout(()=>{try{localStorage.setItem(f?MZ.fkey:MZ.key,z.toFixed(3));}catch(e){}},300);}
{const _rp=refreshPanel;refreshPanel=function(){const r=_rp.apply(this,arguments);try{mzPut();const sc=mzBox(),w=sc&&sc.clientWidth;if(sc&&mzF(sc))requestAnimationFrame(()=>{try{const b=mzBox();if(b&&b.clientWidth!==w)mzPut();}catch(e){}}); /* the window gets its final width a moment after it opens */}catch(e){}return r;};}
panel.addEventListener('click',ev=>{const b=ev.target.closest('[data-mz]');
  if(b){ev.stopPropagation();sfx('click');const sc=mzBox();if(sc)mzTo(mzOf(sc)*(b.dataset.mz==='1'?1.25:.8));return;}
  if(performance.now()<MZ.eat&&ev.target.closest('.wsmscroll')){ev.stopPropagation();ev.preventDefault();}},true); // the end of a pinch or a drag is not a tap
// two fingers
const mzT=ev=>{const [a,b]=ev.touches,r=mzBox().getBoundingClientRect();return {d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)||1,x:(a.clientX+b.clientX)/2-r.left,y:(a.clientY+b.clientY)/2-r.top};};
panel.addEventListener('touchstart',ev=>{const sc=mzBox();if(!sc||ev.touches.length!==2||!sc.contains(ev.target))return;ev.preventDefault();ev.stopPropagation();const q=mzT(ev);MZ.p={...q,z:mzOf(sc)};},{passive:false,capture:true});
panel.addEventListener('touchmove',ev=>{if(!MZ.p)return;const sc=mzBox();if(!sc||ev.touches.length<2)return;ev.preventDefault();ev.stopPropagation();const q=mzT(ev);
  mzTo(MZ.p.z*q.d/MZ.p.d,q.x,q.y);sc.scrollLeft-=q.x-MZ.p.x;sc.scrollTop-=q.y-MZ.p.y;MZ.p.x=q.x;MZ.p.y=q.y;MZ.eat=performance.now()+350;},{passive:false,capture:true});
for(const k of ['touchend','touchcancel'])panel.addEventListener(k,ev=>{if(MZ.p&&ev.touches.length<2){MZ.p=null;MZ.eat=performance.now()+350;}},true);
panel.addEventListener('gesturestart',ev=>{if(mzBox())ev.preventDefault();}); // iPhone's own page zoom
// a mouse: the wheel zooms where it points, holding the button drags
panel.addEventListener('wheel',ev=>{const sc=mzBox();if(!sc||!sc.contains(ev.target))return;ev.preventDefault();const r=sc.getBoundingClientRect(),dy=Math.max(-120,Math.min(120,ev.deltaMode?ev.deltaY*30:ev.deltaY));mzTo(mzOf(sc)*Math.exp(-dy*.0016),ev.clientX-r.left,ev.clientY-r.top);},{passive:false});
panel.addEventListener('pointerdown',ev=>{const sc=mzBox();if(!sc||ev.pointerType!=='mouse'||ev.button||!sc.contains(ev.target))return;MZ.d={x:ev.clientX,y:ev.clientY,l:sc.scrollLeft,t:sc.scrollTop,on:false};});
addEventListener('pointermove',ev=>{const d=MZ.d,sc=d&&mzBox();if(!sc)return;if(!(ev.buttons&1)){MZ.d=null;return;}const dx=ev.clientX-d.x,dy=ev.clientY-d.y;if(!d.on&&Math.hypot(dx,dy)<6)return;d.on=true;sc.classList.add('mzdrag');sc.scrollLeft=d.l-dx;sc.scrollTop=d.t-dy;});
addEventListener('pointerup',()=>{const d=MZ.d;MZ.d=null;if(d&&d.on){MZ.eat=performance.now()+120;const sc=mzBox();if(sc)sc.classList.remove('mzdrag');}},true);
// the way in to a place not visited yet, in Thai too
if(typeof TH!=='undefined'){Object.assign(TH,{'to get here.':'เพื่อมาที่นี่','Walk there along the roads from a place you know.':'เดินไปตามถนนจากที่ที่คุณเคยไป'});
  if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^🚶 Walk out of the (north|east|south|west) gate of$/,(m,d)=>'🚶 เดินออกทางประตู'+{north:'เหนือ',east:'ตะวันออก',south:'ใต้',west:'ตะวันตก'}[d]+'ของ'],[/^🚶 Walk there along the roads from a place you know\.$/,()=>'🚶 เดินไปตามถนนจากที่ที่คุณเคยไป']);}
{const st=document.createElement('style');st.textContent=`
#panel .wsmscroll.big>.wsm{margin:auto}#panel .wsmscroll.big:not(.waf){display:flex}#panel .wsmscroll.big>.wsm{flex:none}
body:not(.touchui) #panel .wsmscroll.big{cursor:grab}#panel .wsmscroll.mzdrag,#panel .wsmscroll.mzdrag *{cursor:grabbing!important;user-select:none}
#panel .mzbtn{position:absolute;right:8px;bottom:14px;z-index:6;display:flex;flex-direction:column;border-radius:21px;overflow:hidden;border:1px solid rgba(232,194,90,.6);background:rgba(16,26,38,.86)}
#panel .mzbtn button{width:42px;height:42px;padding:0;border:0;background:none;color:#ffe08a;font:800 22px/1 var(--ui,system-ui);cursor:pointer}
#panel .mzbtn button+button{border-top:1px solid rgba(232,194,90,.35)}#panel .mzbtn button:active{background:rgba(232,194,90,.3)}#panel .mzbtn button:disabled{opacity:.35}
/* the floors: the buttons sit in the sky, off the lowest floors */
#panel .wafwrap .mzbtn{flex-direction:row-reverse;top:9px;bottom:auto}#panel .wafwrap .mzbtn button{height:40px}#panel .wafwrap .mzbtn button+button{border-top:0;border-right:1px solid rgba(232,194,90,.35)}
#panel .wafm .wsmt>b{font-size:calc(11.5px*var(--mzk,1))}
#panel .wsm .waname,#panel .wafm .waname{font-size:calc(12px*var(--mzk,1))!important;line-height:1.08!important}
#panel .mzfar .wsmt:not(.sel):not(.here) .waname{display:none}
`;document.head.appendChild(st);}
