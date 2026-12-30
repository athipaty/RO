"use strict";
/* ================= item pictures, the finish (v2.3.813, owner: "make all item icons prettier") =================
   Every item picture is drawn through a canvas that paints as an artist would: each shape gets light from the upper left
   and a cool shade lower right instead of one flat colour, a soft bright edge on the lit side, thinner outlines, and very
   dark items are lifted so they show on the dark bag. Glows are one round, soft light behind the item (they used to be cut
   off square). Then the picture is fitted to its box and gets a small shadow. Sigils keep their own look (sigilpics.js).
   window.ICONSHINE_OFF brings the old pictures back. Looks only; each picture is made once and kept (js/icons.js). */
const ISH={S:3,M:9,cs:[],depth:0,on:false};
const ishCol=new Map();
function ishRGB(s){let v=ishCol.get(s);if(v!==undefined)return v;v=null;if(typeof s==='string'){if(s[0]==='#'&&s.length===7){const n=parseInt(s.slice(1),16);v=[n>>16,n>>8&255,n&255,1];}else{const m=s.match(/[\d.]+/g);if(m&&m.length>=3)v=[+m[0],+m[1],+m[2],m[3]===undefined?1:+m[3]];}}
  if(ishCol.size>4000)ishCol.clear();ishCol.set(s,v);return v;}
const ishLum=c=>c[0]*.3+c[1]*.59+c[2]*.11;
const ishMix=(c,t,k)=>'rgb('+Math.round(c[0]+(t[0]-c[0])*k)+','+Math.round(c[1]+(t[1]-c[1])*k)+','+Math.round(c[2]+(t[2]-c[2])*k)+')';
// the colours of one shape: lit, own, shaded
function ishTones(c){const L=ishLum(c);if(L<52){const b=[c[0]+(96-c[0])*.2,c[1]+(92-c[1])*.2,c[2]+(128-c[2])*.24];return [ishMix(b,[190,190,230],.34),ishMix(b,b,0),ishMix(b,[8,6,18],.4)];}
  const a=(c[0]+c[1]+c[2])/3,k=L>205?1:1.12,s=c.map((v,i)=>i<3?Math.max(0,Math.min(255,a+(v-a)*k)):v);
  return [ishMix(s,[255,250,226],L>205?.7:.42),ishMix(s,s,0),ishMix(s,L>175?[120,128,180]:[38,18,62],L>175?.36:.34)];}
// a drawing surface with the finish built in
function ishHook(o){if(o._ish)return o;o._ish=true;const P0=CanvasRenderingContext2D.prototype;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  const pt=(x,y)=>{if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;},box=(x,y,w,h)=>{pt(x,y);pt(x+w,y+h);};
  o.beginPath=function(){x0=y0=1e9;x1=y1=-1e9;P0.beginPath.call(o);};
  o.moveTo=function(x,y){pt(x,y);P0.moveTo.call(o,x,y);};o.lineTo=function(x,y){pt(x,y);P0.lineTo.call(o,x,y);};
  o.quadraticCurveTo=function(a,b,x,y){pt((a+x)/2,(b+y)/2);pt(x,y);P0.quadraticCurveTo.call(o,a,b,x,y);};
  o.bezierCurveTo=function(a,b,c,d,x,y){pt((a+x)/2,(b+y)/2);pt((c+x)/2,(d+y)/2);pt(x,y);P0.bezierCurveTo.call(o,a,b,c,d,x,y);};
  o.arc=function(x,y,r){box(x-r,y-r,r*2,r*2);P0.arc.apply(o,arguments);};
  o.ellipse=function(x,y,a,b,t){const c=Math.abs(Math.cos(t||0)),s=Math.abs(Math.sin(t||0)),w=a*c+b*s,h=a*s+b*c;box(x-w,y-h,w*2,h*2);P0.ellipse.apply(o,arguments);};
  o.rect=function(x,y,w,h){box(x,y,w,h);P0.rect.call(o,x,y,w,h);};o.roundRect=function(x,y,w,h){box(x,y,w,h);P0.roundRect.apply(o,arguments);};
  // a shape's box on the canvas, whatever way it is turned
  const dev=(m,X0,Y0,X1,Y1)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const [x,y] of [[X0,Y0],[X1,Y0],[X0,Y1],[X1,Y1]]){const u=m.a*x+m.c*y+m.e,v=m.b*x+m.d*y+m.f;if(u<a)a=u;if(u>c)c=u;if(v<b)b=v;if(v>d)d=v;}return [a,b,c,d];};
  const grad=(q,c)=>{const t=ishTones(c),w=q[2]-q[0],h=q[3]-q[1],g=P0.createLinearGradient.call(o,q[0]+w*.14,q[1]+h*.04,q[0]+w*.86,q[1]+h*.96);g.addColorStop(0,t[0]);g.addColorStop(.46,t[1]);g.addColorStop(1,t[2]);return g;};
  o.createRadialGradient=function(a,b,c,d,e,r){const g=P0.createRadialGradient.apply(o,arguments);if(r>=8){g._r=r;const add=g.addColorStop;g.addColorStop=function(k,s){if(k===0)g._c=s;if(k===1){const v=ishRGB(ishNorm(s));g._end=!v||v[3]<.06;}return add.call(g,k,s);};}return g;};
  const glow=f=>{if(f&&typeof f==='object'&&f._end&&f._c){o._glow=f._c;return true;}return false;};
  o.fill=function(){const f=o.fillStyle;if(arguments.length||o.globalCompositeOperation!=='source-over')return P0.fill.apply(o,arguments);if(glow(f))return;const c=ishRGB(f);
    if(!c||c[3]<1||x1<x0)return P0.fill.call(o);const m=o.getTransform(),q=dev(m,x0,y0,x1,y1),u=ISH.S,w=(q[2]-q[0])/u,h=(q[3]-q[1])/u;if(Math.min(w,h)<2.2)return P0.fill.call(o);
    o.save();o.setTransform(1,0,0,1,0,0);o.fillStyle=grad(q,c);P0.fill.call(o);
    if(Math.min(w,h)>6.5){P0.clip.call(o);const L=ishLum(c),e=P0.createLinearGradient.call(o,q[0],q[1],q[2],q[3]);e.addColorStop(0,'rgba(255,255,244,'+(L<52?.34:.62)+')');e.addColorStop(.42,'rgba(255,255,244,0)');e.addColorStop(.6,'rgba(30,14,54,0)');e.addColorStop(1,'rgba(30,14,54,.34)');
      o.strokeStyle=e;o.lineWidth=Math.min(3.6,1.6+Math.min(w,h)*.09)*u;o.lineJoin='round';o.setLineDash([]);P0.stroke.call(o);}
    o.restore();};
  o.fillRect=function(x,y,w,h){const f=o.fillStyle;if(o.globalCompositeOperation!=='source-over')return P0.fillRect.call(o,x,y,w,h);if(glow(f))return;const c=ishRGB(f);if(!c||c[3]<1||Math.min(Math.abs(w),Math.abs(h))<3)return P0.fillRect.call(o,x,y,w,h);
    const m=o.getTransform();o.save();P0.beginPath.call(o);P0.rect.call(o,x,y,w,h);o.setTransform(1,0,0,1,0,0);o.fillStyle=grad(dev(m,Math.max(0,x),Math.max(0,y),Math.min(32,x+w),Math.min(32,y+h)),c);P0.fill.call(o);o.restore();};
  o.stroke=function(){const c=ishRGB(o.strokeStyle);if(arguments.length||!c||c[3]<1||ishLum(c)>=46)return P0.stroke.apply(o,arguments);const w=o.lineWidth;o.lineWidth=w<=1.9?w*.84:w-.35;P0.stroke.call(o);o.lineWidth=w;};
  return o;}
const ishNorm=(()=>{const c=document.createElement('canvas').getContext('2d');return s=>{c.fillStyle='#000';c.fillStyle=s;return c.fillStyle;};})();
function ishDraw(g,id,prev,self,args){const it=ITEMS[id];if(!it||window.ICONSHINE_OFF||it.type==='sigil')return false;
  return ishPaint(g,o=>{const a=Array.prototype.slice.call(args);a[0]=o;prev.apply(self,a);},it);}
// paint(o) draws flat on the 32 grid; the result, lit, fitted and shadowed, goes to g's 32x32 box (also js/uiicons.js)
function ishPaint(g,paint,it){
  const S=ISH.S,M=ISH.M,N=(32+M*2)*S,L=ISH.depth;if(L>2)return false;const c=ISH.cs[L]||(ISH.cs[L]=document.createElement('canvas'));if(c.width!==N)c.width=c.height=N;
  const o=ishHook(c.getContext('2d',{willReadFrequently:true}));o.setTransform(1,0,0,1,0,0);o.globalAlpha=1;o.globalCompositeOperation='source-over';o.filter='none';o.shadowBlur=0;o.shadowColor='transparent';o.clearRect(0,0,N,N);o._glow=null;o.setTransform(S,0,0,S,M*S,M*S);
  const off=window.ICONFIT_OFF;o.save();ISH.depth++;try{window.ICONFIT_OFF=true;paint(o);}catch(e){return false;}finally{ISH.depth--;window.ICONFIT_OFF=off;o.restore();}
  const d=o.getImageData(0,0,N,N).data;let x0=1e9,y0=1e9,x1=-1,y1=-1;for(let y=0;y<N;y+=2)for(let x=0,i=y*N*4+3;x<N;x+=2,i+=8)if(d[i]>70){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
  if(x1<0)return false;x0=Math.max(0,x0-3);y0=Math.max(0,y0-3);x1=Math.min(N,x1+4);y1=Math.min(N,y1+4);
  const w=(x1-x0)/S,h=(y1-y0)/S,k=it.type==='head'?Math.min(30/w,30/h,1):Math.min(29.4/w,29.4/h,1.6),X=16-w*k/2,Y=(it.type==='head'?16:15.7)-h*k/2;
  let gl=o._glow&&ishRGB(ishNorm(o._glow));if(gl&&ishLum(gl)>205&&it.col)gl=ishRGB(ishNorm(it.col))||gl;
  g.save();if(gl){const q=g.createRadialGradient(16,16,2,16,16,16);const s=gl.slice(0,3).join(',');q.addColorStop(0,`rgba(${s},.5)`);q.addColorStop(.55,`rgba(${s},.26)`);q.addColorStop(1,`rgba(${s},0)`);g.fillStyle=q;g.beginPath();g.arc(16,16,16,0,7);g.fill();}
  g.beginPath();g.rect(0,0,32,32);g.clip();g.imageSmoothingQuality='high';
  if(!L){const T=g.getTransform(),u=Math.hypot(T.a,T.b);g.shadowColor='rgba(30,14,10,.4)';g.shadowBlur=.9*u;g.shadowOffsetY=.6*u;}
  g.drawImage(c,x0,y0,x1-x0,y1-y0,X,Y,w*k,h*k);g.restore();return true;}
// last in line: after every module that adds pictures (some do so on load)
addEventListener('load',()=>setTimeout(()=>{try{const prev=drawItemIcon;drawItemIcon=function(g,id){if(ishDraw(g,id,prev,this,arguments))return;return prev.apply(this,arguments);};ISH.on=true;
  for(const k in ICON_CACHE)delete ICON_CACHE[k];for(const k in ICON_CANVAS)delete ICON_CANVAS[k];}catch(e){}},0));
