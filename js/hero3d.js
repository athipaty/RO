"use strict";
/* ================= heroes with light and volume (v2.3.745, owner request: "do all 30 jobs") =================
   The hero stays the same drawing, but every flat piece is filled as a rounded one: lit from the upper left, darker and
   cooler toward the lower right, with thinner outlines like the 3D monsters (js/mob3d.js). A stand-in for the drawing
   context notes how big each shape is and gives it its light when it is filled. Looks only.
   Phones that struggle (slowDevice) keep the plain drawing. window.__h3All = true/false pins it for everyone (tests, comparing). */
const H3V={off:false,OL:.62,n:0,ms:0,tone:new Map(),c:null};
const h3On=cls=>(typeof window.__h3All==='boolean'?window.__h3All:!H3V.off)&&!(typeof slowDevice==='function'&&slowDevice());
function h3Rgb(s){let m;if(typeof s!=='string')return null;if(s[0]==='#'){const h=s.length===4?s[1]+s[1]+s[2]+s[2]+s[3]+s[3]:s.length===7?s.slice(1):null;if(!h)return null;const n=parseInt(h,16);return [n>>16,n>>8&255,n&255];}
  m=/^rgb\((\d+)[, ]+(\d+)[, ]+(\d+)\)$/.exec(s);return m?[+m[1],+m[2],+m[3]]:null;}
// the four tones of a colour: glint, lit, itself, shade, deep shade
function h3Tone(s){let t=H3V.tone.get(s);if(t!==undefined)return t;const c=h3Rgb(s);t=null;
  if(c){const [r,g,b]=c,l=(r*.3+g*.59+b*.11)/255,up=k=>`rgb(${c.map((v,i)=>Math.round(Math.min(255,v+([255,248,226][i]-v)*k+v*k*.25))).join()})`,dn=(q)=>`rgb(${c.map((v,i)=>Math.round(v*q[i])).join()})`;
    const skin=r>g&&g>b&&r>150&&r-b>24&&r-b<112&&g-b<r-b-8; // skin turns warm in the shade, cloth and metal cool
    if(l>.13)t=skin?[up(l>.8?.18:.36),up(l>.8?.06:.14),s,dn([.93,.8,.76]),dn([.82,.62,.6])]:[up(.3+.16*(1-l)),up(.12),s,dn([.72,.69,.82]),dn([.5,.46,.64])];}
  if(H3V.tone.size>900)H3V.tone.clear();H3V.tone.set(s,t);return t;}
class H3Ctx{
  constructor(){this.c=null;this.x0=this.y0=1e9;this.x1=this.y1=-1e9;this.fx=1;this.st=[];}
  on(c){this.c=c;this.fx=1;this.st.length=0;return this;}
  _p(x,y){if(x<this.x0)this.x0=x;if(x>this.x1)this.x1=x;if(y<this.y0)this.y0=y;if(y>this.y1)this.y1=y;}
  beginPath(){this.head=null;this.x0=this.y0=1e9;this.x1=this.y1=-1e9;this.c.beginPath();}
  moveTo(x,y){this._p(x,y);this.c.moveTo(x,y);}
  lineTo(x,y){this._p(x,y);this.c.lineTo(x,y);}
  quadraticCurveTo(a,b,x,y){this._p((a+x)/2,(b+y)/2);this._p(x,y);this.c.quadraticCurveTo(a,b,x,y);}
  bezierCurveTo(a,b,d,e,x,y){this._p((a+d)/2,(b+e)/2);this._p(x,y);this.c.bezierCurveTo(a,b,d,e,x,y);}
  arcTo(a,b,x,y,r){this._p(a,b);this._p(x,y);this.c.arcTo(a,b,x,y,r);}
  arc(x,y,r,a,b,w){this._p(x-r,y-r);this._p(x+r,y+r);this.c.arc(x,y,r,a,b,w);}
  ellipse(x,y,p,q,o,a,b,w){const s=Math.abs(Math.sin(o)),k=Math.abs(Math.cos(o)),W=p*k+q*s,H=p*s+q*k;this._p(x-W,y-H);this._p(x+W,y+H);if(p===12.5&&q===12||p===12.8&&q===12.3)this.head=[x,y,p,q];this.c.ellipse(x,y,p,q,o,a,b,w);}
  rect(x,y,w,h){this._p(x,y);this._p(x+w,y+h);this.c.rect(x,y,w,h);}
  roundRect(x,y,w,h,r){this._p(x,y);this._p(x+w,y+h);this.c.roundRect(x,y,w,h,r);}
  save(){this.st.push(this.fx);this.c.save();}
  restore(){if(this.st.length)this.fx=this.st.pop();this.c.restore();}
  scale(a,b){if(a<0)this.fx=-this.fx;this.c.scale(a,b);}
  fill(a,b){const c=this.c;if(a&&typeof a==='object'){c.fill(a,b);return;}
    const s=c.fillStyle,w=this.x1-this.x0,h=this.y1-this.y0,t=w>3.4&&h>3.4&&c.globalAlpha>.6&&w<90?h3Tone(s):null;
    if(!t){a?c.fill(a):c.fill();return;}
    const f=this.fx,cx=(this.x0+this.x1)/2,cy=(this.y0+this.y1)/2;let g;
    if(this.head){const [hx,hy,p,q]=this.head;this.head=null; // the head throws a soft shadow on the chest and shoulders, painted just before it
      const k=c.createRadialGradient(hx+f*1.5,hy+q*.98,1,hx+f*1.5,hy+q*.98,8.5);k.addColorStop(0,'rgba(30,14,40,.3)');k.addColorStop(.55,'rgba(30,14,40,.15)');k.addColorStop(1,'rgba(24,12,44,0)');
      c.fillStyle=k;c.beginPath();c.ellipse(hx+f*1.5,hy+q*.98,8.5,5.6,0,0,7);c.fill();c.beginPath();c.ellipse(hx,hy,p,q,0,0,7);}

    if(w<h*1.9&&h<w*1.9){const r=Math.hypot(w,h)/2;g=c.createRadialGradient(cx-f*w*.2,cy-h*.24,r*.05,cx-f*w*.06,cy-h*.06,r*1.08);g.addColorStop(0,t[0]);g.addColorStop(.32,t[1]);g.addColorStop(.58,t[2]);g.addColorStop(.8,t[3]);g.addColorStop(.93,t[4]);g.addColorStop(1,t[3]);}
    else{const wide=w>h;g=wide?c.createLinearGradient(cx-f*h*.15,this.y0,cx+f*h*.15,this.y1):c.createLinearGradient(cx-f*w/2,cy-w*.2,cx+f*w/2,cy+w*.2);
      g.addColorStop(0,t[1]);g.addColorStop(.26,t[0]);g.addColorStop(.52,t[2]);g.addColorStop(.78,t[3]);g.addColorStop(.94,t[4]);g.addColorStop(1,t[3]);}
    c.fillStyle=g;a?c.fill(a):c.fill();c.fillStyle=s;H3V.n++;}
  // a wide dark line is the edge under a coloured one (tails, snakes): it stays
  stroke(p){const c=this.c,q=h3Rgb(c.strokeStyle);const w=c.lineWidth;if(w<2.4&&q&&q[0]+q[1]+q[2]<150){c.lineWidth=w*H3V.OL;p?c.stroke(p):c.stroke();c.lineWidth=w;}else p?c.stroke(p):c.stroke();}
}
{const pr=CanvasRenderingContext2D.prototype;for(const k of Object.getOwnPropertyNames(pr)){if(k in H3Ctx.prototype||k==='constructor')continue;const d=Object.getOwnPropertyDescriptor(pr,k);
  if(d.get)Object.defineProperty(H3Ctx.prototype,k,{get(){return this.c[k];},set(v){this.c[k]=v;}});
  else if(typeof d.value==='function')H3Ctx.prototype[k]=function(...a){return this.c[k](...a);};}}
function h3Draw(cls,fn){if(H3V.c||!h3On(cls))return fn();const main=ctx,v=H3V.v||(H3V.v=new H3Ctx());H3V.c=main;ctx=v.on(main);try{return fn();}finally{ctx=main;H3V.c=null;}}
// a crowd (more than 8 heroes on the screen, until 6 or fewer): only your own hero keeps the light, so big fights cost no more than before
const H3CROWD={f:-1,n:0,busy:false};
function h3Crowd(p){if(H3CROWD.f!==LD.f){H3CROWD.f=LD.f;H3CROWD.busy=H3CROWD.n>8||H3CROWD.busy&&H3CROWD.n>6;H3CROWD.n=0;}H3CROWD.n++;return H3CROWD.busy&&!(P&&(p===P||p&&p.name===P.name));}
{const _pb=drawPlayerBody;drawPlayerBody=function(p){if(ctx===CTX_MAIN&&h3Crowd(p))return _pb.apply(this,arguments);return h3Draw(p&&p.cls,()=>_pb.apply(this,arguments));};}
if(typeof drawStance==='function'){const _ds=drawStance;drawStance=function(cls){return h3Draw(cls,()=>_ds.apply(this,arguments));};}
