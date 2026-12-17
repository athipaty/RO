"use strict";
/* ================= nicer ground cracks (v2.3.489, owner request: "the cracks don't look nice, make them prettier") =================
   Every skill that splits the ground drew its cracks the same way: a star of thick lines of one width straight out
   from the middle. Now they are drawn like real cracks in the ground: thin hairlines that wander, fork and taper to
   a point, lying flat on the ground in perspective, dark inside with a pale lit lip on one side, a small crater of
   broken earth in the middle and a few pebbles kicked up. Cracks of lava or power keep a thin glowing seam deep
   inside, flickering. Only the look: what a skill hits and for how much is not touched.
   All original artwork, drawn in code. */
// one crack along screen points: w wide at the start, to a point at the end; frac = how much of it has opened
function crkPath(pts,w,al,glow,frac,gk){gk=gk==null?1:gk;if(pts.length<2||al<=0)return;frac=frac==null?1:Math.max(0,Math.min(1,frac));
  const n=pts.length-1,end=frac*n,P=[];for(let i=0;i<=n&&i<=end+1;i++){if(i<=end)P.push(pts[i]);else{const t=end-(i-1),a=pts[i-1],b=pts[i];P.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);}}
  if(P.length<2)return;const m=P.length-1,L=[],R=[];
  for(let i=0;i<=m;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(m,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l*.6,ww=w*Math.pow(1-i/m*.94,1.15)*(i%2?.82:1)/2;
    L.push([P[i][0]+nx*ww,P[i][1]+ny*ww]);R.push([P[i][0]-nx*ww,P[i][1]-ny*ww]);}
  const shape=(dx,dy)=>{ctx.beginPath();L.forEach((q,i)=>i?ctx.lineTo(q[0]+dx,q[1]+dy):ctx.moveTo(q[0]+dx,q[1]+dy));for(let i=m;i>=0;i--)ctx.lineTo(R[i][0]+dx,R[i][1]+dy);ctx.closePath();};
  // the lit lip of broken ground just below the crack, then the dark gap
  shape(0,1.2);ctx.fillStyle=rgba('#f4e2c0',.3*al);ctx.fill();
  shape(0,0);ctx.fillStyle=rgba('#1c0f07',.88*al);ctx.fill();
  if(glow){const op=ctx.globalCompositeOperation;ctx.globalCompositeOperation='lighter';ctx.strokeStyle=rgba(glow,al*.85*gk);ctx.lineCap='round';ctx.lineJoin='round';
    for(let i=0;i<m;i++){ctx.lineWidth=Math.max(.5,w*.36*(1-i/m));ctx.beginPath();ctx.moveTo(P[i][0],P[i][1]);ctx.lineTo(P[i+1][0],P[i+1][1]);ctx.stroke();}
    if(!window.LITE){ctx.strokeStyle=rgba(glow,al*.18*gk);for(let i=0;i<m;i++){ctx.lineWidth=w*1.6*(1-i/m)+1;ctx.beginPath();ctx.moveTo(P[i][0],P[i][1]);ctx.lineTo(P[i+1][0],P[i+1][1]);ctx.stroke();}}
    ctx.globalCompositeOperation=op;}}
// a wandering crack from (x,y) heading an, len long, in steps; returns its points (squashed flat on the ground)
function crkWalk(x,y,an,len,steps,r,sq){const pts=[[x,y]];let px=x,py=y,a=an;for(let s=0;s<steps;s++){a+=(r()-.5)*.7;const d=len/steps*(.75+r()*.5);px+=Math.cos(a)*d;py+=Math.sin(a)*d*(sq||.46);pts.push([px,py]);}return pts;}
// a burst of cracks round a point: R the reach, k how far they have opened (0..1+), al the fade, glow a seam colour
function crkStar(x,y,R,k,seed,al,glow,o){o=o||{};if(al<=0||R<=0)return;const r=seeded(seed||7),n=o.n||(window.LITE?6:8),w=o.w||Math.min(6,2.2+R/34),op=Math.min(1,k*1.25);
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  // the crater: a dent of broken earth in the middle
  if(!o.noCrater){const cr=Math.min(26,R*.16)*Math.min(1,k*2.4);if(cr>1){ctx.fillStyle=rgba('#2a1a0e',.45*al);ctx.beginPath();ctx.ellipse(x,y,cr,cr*.46,0,0,7);ctx.fill();
    ctx.fillStyle=rgba('#f2dfba',.22*al);ctx.beginPath();ctx.ellipse(x,y+cr*.16,cr*.9,cr*.32,0,.1,Math.PI-.1);ctx.fill();
    if(glow){const g=ctx.createRadialGradient(x,y,0,x,y,cr);g.addColorStop(0,rgba(glow,.55*al));g.addColorStop(1,rgba(glow,0));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,cr,cr*.46,0,0,7);ctx.fill();}}}
  for(let i=0;i<n;i++){const an=(o.a0!=null?o.a0+(o.span||6.283)*(i+.5)/n:i/n*6.283)+(r()-.5)*.55,len=R*(.55+r()*.5),st=R*.06,sx=x+Math.cos(an)*st,sy=y+Math.sin(an)*st*.46;
    const pts=crkWalk(sx,sy,an,len,6,r),fr=op*(.85+r()*.3);
    crkPath(pts,w*(.75+r()*.5),al,glow?glow:null,fr);
    // forks off the main crack
    for(let b=0;b<2;b++){const at=2+Math.floor(r()*3),p=pts[at],ba=an+(r()<.5?-1:1)*(.45+r()*.45);if(fr*6<at+.5||r()<.3)continue;
      crkPath(crkWalk(p[0],p[1],ba,len*(.25+r()*.2),3,r),w*.5,al,glow?glow:null,Math.min(1,(fr*6-at)/2.5));}}
  // pebbles thrown up as it splits
  if(!o.noPebbles&&k<1.1){const t=Math.min(1,k*1.4);for(let i=0;i<(window.LITE?3:6);i++){const a=r()*6.283,v=R*(.2+r()*.35),px=x+Math.cos(a)*v*t,py=y+Math.sin(a)*v*t*.46-Math.sin(t*Math.PI)*(10+r()*12),s=1.4+r()*1.8;
    ctx.fillStyle=rgba(o.rock||'#5a4636',al*(1-t*.6));ctx.beginPath();ctx.moveTo(px-s,py);ctx.lineTo(px,py-s*.9);ctx.lineTo(px+s,py+.2);ctx.lineTo(px+.2,py+s*.8);ctx.closePath();ctx.fill();}}
  ctx.restore();}

// ---- every crack-drawing skill now uses the above ----
if(typeof rv2Cracks==='function')rv2Cracks=function(x,y,R,k,seed,al,glow){crkStar(x,y,R,k,seed,al,glow||null);};
if(typeof fg2Cracks==='function')fg2Cracks=function(x,y,R,k,seed,al,glow){crkStar(x,y,R,k,seed,al,glow||'#ffa030');};
if(typeof bw2Cracks==='function')bw2Cracks=function(x,y,R,k,seed,col,w){const m=/rgba?\(([^)]*)\)/.exec(String(col||''));const a=m&&m[1].split(',').length>3?+m[1].split(',')[3]:1;crkStar(x,y,R,k,seed,isNaN(a)?1:a,null,{noPebbles:true});};
if(FXK.quake)FXK.quake=(f,a)=>{const al=a<.75?1:(1-a)/.25,k=Math.min(1.2,a*3);
  crkStar(f.x,f.y,f.r||80,k,f.seed||7,al,f.glow||null,{rock:f.col&&f.col!=='#5a2a10'?f.col:null});
  const rnd2=seeded((f.seed||7)+5);for(let i=0;i<fxN(6);i++){const ang=rnd2()*6.28,d=(f.r||80)*(.3+a*.8),px=f.x+Math.cos(ang)*d,py=f.y+Math.sin(ang)*d*.46-a*14;
    ctx.fillStyle=rgba(f.dust||'#d8c8a0',.45*(1-a));ctx.beginPath();ctx.arc(px,py,4+a*9,0,7);ctx.fill();}};
if(FXK.rsCracks)FXK.rsCracks=(f,a)=>{if(f.ox==null){f.ox=f.x;f.oy=f.y;}if(f.a0==null)f.a0=0;if(f.span==null)f.span=6.3;const r=seeded(f.seed||331),al=a<.15?a/.15:a>.6?(1-a)/.4:1,R=f.r||90;
  for(let i=0;i<fxN(7);i++){let an=(f.span>=6.2?i/7*6.283:f.a0+f.span*(i+.5)/7),x=f.ox,y=f.oy;const pts=[fxAt(f,x,y)];for(let j=0;j<5;j++){an+=(r()-.5)*.6;const d=R*(.15+r()*.08);x+=Math.cos(an)*d;y+=Math.sin(an)*d;const q=fxAt(f,x,y);pts.push([q.x,q.y]);}
    pts[0]=[pts[0].x,pts[0].y];crkPath(pts,3.6,al,'#ffb050',Math.min(1,a*4));}};
// Cataclysm's long rift across the ground: one deep fissure that tapers at both ends, forks and a hot seam
if(FXK.wbRift){FXK.wbRift=(f,a)=>{const R=f.r||140,r=seeded(f.seed||479),tear=Math.min(1,a/.25),al=a>.75?(1-a)/.25:1;
  const pts=[];let x=f.x,y=f.y;const half=[[x,y]];for(const s of [1,-1]){let px=x,py=y,an=s>0?0:Math.PI;const side=[];for(let i=1;i<=6;i++){an+=(r()-.5)*.5;px+=Math.cos(an)*R/6;py+=Math.sin(an)*R/6*.5;side.push([px,py]);}if(s>0)pts.push(side);else pts.push(side);}
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  const ww=Math.min(10,6+R/60);for(const side of pts)crkPath([[x,y],...side],ww,al,'#ffa050',tear);
  if(a>.2){const bk=Math.min(1,(a-.2)/.2);for(const side of pts)for(const at of [2,4]){const p=side[at],an=Math.atan2(p[1]-y,p[0]-x)+(r()<.5?-1:1)*(.6+r()*.4);crkPath(crkWalk(p[0],p[1],an,R*.3,3,r),ww*.45,al,'#ff9a4a',bk);}}
  if(tear<1||a<.45){const g=ctx.createRadialGradient(x,y,0,x,y,R*.5);g.addColorStop(0,rgba('#ffb060',.35*al*(1-Math.max(0,a-.2)/.25)));g.addColorStop(1,'rgba(255,160,80,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,R*.5,R*.23,0,0,7);ctx.fill();}
  // stones thrown up out of the rift
  if(a>.28){const k=(a-.28)/.72;for(let i=0;i<fxN(10);i++){const side=pts[i%2],p=side[Math.floor(r()*6)],vx=(r()-.5)*60,vy=-(50+r()*60),t=k*1.1,px=p[0]+vx*t,py=p[1]+vy*t+150*t*t;if(py>p[1]+4)continue;
    const s=2+r()*2.4;ctx.fillStyle=rgba(i%4===0?'#ff9a4a':'#6a5040',al);ctx.save();ctx.translate(px,py);ctx.rotate(k*6+i);ctx.beginPath();ctx.moveTo(-s,0);ctx.lineTo(0,-s);ctx.lineTo(s,.3);ctx.lineTo(0,s*.8);ctx.closePath();ctx.fill();ctx.restore();}}
  ctx.restore();};}

/* ---- (v2.3.489, owner request: "effects drawn as straight boxy lines don't look nice, make them slender") ----
   Beams of light, trails and lightning were drawn as plain rectangles and lines of one width with square ends.
   Now: a beam is a slender shaft, thin high up and swelling toward the ground with a soft round foot; a trail is a
   comet, a hair-thin tail growing to a round bright head; lightning tapers from thick to a thread and forks; and
   lines drawn by effects end round, not square. Only the look. */
const FXR={on:0};
{const P2=CanvasRenderingContext2D.prototype,_fr=P2.fillRect;
  P2.fillRect=function(x,y,w,h){if(FXR.on&&w<0){x+=w;w=-w;}if(FXR.on&&h<0){y+=h;h=-h;}
    if(!FXR.on||!(h>=40&&w>=3&&w<=90&&h>=w*2.2))return _fr.call(this,x,y,w,h);
    // a slender shaft: a fine point at the top, full width near the ground, a soft round foot
    const cx=x+w/2,t=w*.09,b=y+h,mid=y+h*.55;this.beginPath();this.moveTo(cx-t,y);this.bezierCurveTo(cx-w*.22,mid-h*.15,cx-w*.5,mid,cx-w*.5,b-w*.2);
    this.quadraticCurveTo(cx-w*.5,b,cx,b+w*.12);this.quadraticCurveTo(cx+w*.5,b,cx+w*.5,b-w*.2);this.bezierCurveTo(cx+w*.5,mid,cx+w*.22,mid-h*.15,cx+t,y);this.closePath();this.fill();};}
if(typeof drawFx==='function'){const _d=drawFx;drawFx=function(){FXR.on=1;const c=ctx,lc=c.lineCap,lj=c.lineJoin;c.lineCap='round';c.lineJoin='round';try{return _d.apply(this,arguments);}finally{FXR.on=0;c.lineCap=lc;c.lineJoin=lj;}};}
// a tapered stroke along points: w0 wide at the start, w1 at the end
function fxTaper(pts,w0,w1,style){ctx.strokeStyle=style;ctx.lineCap='round';for(let i=0;i<pts.length-1;i++){const k=i/(pts.length-1);ctx.lineWidth=Math.max(.4,w0+(w1-w0)*k);ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[i+1].x,pts[i+1].y);ctx.stroke();}}
FXK.streak=(f,a)=>{const p=proj(f.x0,f.y0-16),q=proj(f.x,f.y-16),W=(f.w||6)*(1-a*.5),s=a*.6,sx=p.x+(q.x-p.x)*s,sy=p.y+(q.y-p.y)*s,dx=q.x-sx,dy=q.y-sy,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;
  const body=(w,col,al)=>{const r=w/2;ctx.fillStyle=rgba(col,al*(1-a));ctx.beginPath();ctx.moveTo(sx,sy);ctx.quadraticCurveTo(sx+dx*.6+nx*r*.55,sy+dy*.6+ny*r*.55,q.x+nx*r,q.y+ny*r);
    ctx.arc(q.x,q.y,r,Math.atan2(ny,nx),Math.atan2(ny,nx)-Math.PI,true);ctx.quadraticCurveTo(sx+dx*.6-nx*r*.55,sy+dy*.6-ny*r*.55,sx,sy);ctx.closePath();ctx.fill();};
  body(W*1.25,f.col,.5);body(W*.42,'#ffffff',1);};
FXK.chain=(f,a)=>{const pts=f.pts.map(p=>proj(p.x,p.y-(p.h||16))),path=[];
  for(let i=0;i<pts.length-1;i++){const p=pts[i],q=pts[i+1];if(!i)path.push({x:p.x,y:p.y});for(let s=1;s<6;s++){const k=s/6;path.push({x:p.x+(q.x-p.x)*k+(Math.random()-.5)*14,y:p.y+(q.y-p.y)*k+(Math.random()-.5)*14});}path.push({x:q.x,y:q.y});}
  const al=1-a;fxTaper(path,7,2.2,rgba(f.col,.45*al));fxTaper(path,2.6,.7,rgba('#ffffff',al));
  // a couple of thin forks off the bolt
  for(let b=0;b<2;b++){const i=2+Math.floor(Math.random()*Math.max(1,path.length-4)),o=path[i];if(!o)continue;const fk=[o];let x=o.x,y=o.y;const an=Math.random()*6.283;for(let s=0;s<3;s++){x+=Math.cos(an)*9+(Math.random()-.5)*8;y+=Math.sin(an)*9+(Math.random()-.5)*8;fk.push({x,y});}
    fxTaper(fk,1.6,.4,rgba('#ffffff',.8*al));}};
// (v2.3.490, owner request) ฟันหนัก (Cleave / Hew): its split along the swing is a fine tapered crack too, hot at first, then cooling
if(FXK.hvSplit)FXK.hvSplit=(f,a)=>{const C=HVFX[f.kind]||HVFX.cleave,r=seeded(f.seed||9),L=(f.len||56),open=Math.min(1,a*5),ux=f.ux,uy=f.uy*.6,n=Math.hypot(ux,uy)||1,dx=ux/n,dy=uy/n;
  const hot=1-Math.min(1,a*1.6),al=a<.7?1:(1-a)/.3,an=Math.atan2(dy,dx);
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  const fwd=crkWalk(f.x,f.y,an,L,6,r,1),back=crkWalk(f.x,f.y,an+Math.PI,L*.35,3,r,1);
  crkPath(fwd,5.2,al,hot>0?C.glow:null,open,hot);crkPath(back,3.6,al,hot>0?C.glow:null,open,hot);
  if(a>.08)for(const at of [2,4]){const p=fwd[at];crkPath(crkWalk(p[0],p[1],an+(r()<.5?-1:1)*(.6+r()*.4),L*.25,3,r),2.2,al,null,Math.min(1,(a-.08)*6));}
  ctx.restore();};
if(typeof sp2Fissures==='function')sp2Fissures=function(x,y,R,k,seed,al){crkStar(x,y,R,k,seed,al,'#ffd060',{n:7});};
