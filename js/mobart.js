"use strict";
/* ================= monsters redrawn by hand, in detail (v2.3.367, user request: "redraw each monster in detail, take
   your time, I want it to look real and alive") =================
   Region by region, each monster gets a new, detailed drawing: a body with real volume (lit from the sun's side),
   eyes with an iris, a shine and a blink, fur, leaves, shells and joints drawn as such, and movement of its own
   (a rabbit's hop and twitching nose, a wolf's trot and breathing flanks, a spider's eight walking legs...).
   Batch 1: Greenmoss Meadow and Whispering Woods, the first two regions a new hero walks into.
   Every monster not yet redrawn still gets the light-and-material finish of js/mobrender.js. */

/* ---- the kit ---- */
// every drawing is made facing right with its feet at (0,0), y up negative, in units of the monster's size s; the light
// comes from the screen's upper left, which is local -x when facing right and +x when facing left (LX)
let LX=-1;
const maC=(c,a)=>{if(a===undefined||a>=1)return c;if(c[0]!=='#'){const v=c.match(/\d+/g);return `rgba(${v[0]},${v[1]},${v[2]},${a})`;}const n=parseInt(c.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`;};
const maS=(c,amt)=>typeof mlShade==='function'?mlShade(c,amt):c;
function maE(x,y,rx,ry,rot){ctx.beginPath();ctx.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),rot||0,0,7);}
// a lit body: light side, base colour, shade side, and a thin dark edge
function maBody(x,y,rx,ry,col,opt){opt=opt||{};const r=Math.max(rx,ry),g=ctx.createRadialGradient(x+LX*rx*.38,y-ry*.45,r*.05,x+LX*rx*.15,y-ry*.1,r*1.25);
  g.addColorStop(0,opt.lite||maS(col,55));g.addColorStop(.45,col);g.addColorStop(1,opt.dark||maS(col,-60));
  maE(x,y,rx,ry,opt.rot);ctx.fillStyle=g;ctx.fill();if(opt.line!==false){ctx.lineWidth=opt.lw||Math.max(.8,r*.06);ctx.strokeStyle=opt.edge||maS(col,-85);ctx.stroke();}}
// fill the current path with the same kind of light
function maFillLit(cx,cy,r,col,lite,dark){const g=ctx.createRadialGradient(cx+LX*r*.4,cy-r*.45,r*.05,cx+LX*r*.15,cy-r*.1,r*1.3);
  g.addColorStop(0,lite||maS(col,50));g.addColorStop(.5,col);g.addColorStop(1,dark||maS(col,-60));ctx.fillStyle=g;ctx.fill();}
// a shine spot on the lit side
function maShine(x,y,r,a){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(255,255,255,${a??.75})`);g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;maE(x,y,r,r*.8);ctx.fill();}
// an eye: white, a coloured iris with depth, the pupil, two catch-lights; it blinks now and then and can look about
function maEye(x,y,r,iris,t,opt){opt=opt||{};const blink=((t+(opt.seed||0))%(opt.every||4.3))<.13;
  if(blink){ctx.strokeStyle=opt.lid||'#2a1a14';ctx.lineWidth=Math.max(.8,r*.28);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-r*.9,y);ctx.quadraticCurveTo(x,y+r*.45,x+r*.9,y);ctx.stroke();return;}
  if(opt.glow)maGlow(x+r*.18,y+r*.08,r*2.4,iris,.5);
  if(!opt.noWhite){maE(x,y,r,r*(opt.tall||1.1));ctx.fillStyle=opt.white||'#fbfaf4';ctx.fill();ctx.lineWidth=Math.max(.6,r*.16);ctx.strokeStyle=opt.lid||'#2a1a14';ctx.stroke();}
  const look=Math.sin(t*.7+(opt.seed||0))*r*.12,ir=r*(opt.noWhite?1:.68),ix=x+r*.18+look,iy=y+r*.08,g=ctx.createRadialGradient(ix,iy-ir*.3,ir*.1,ix,iy,ir);
  g.addColorStop(0,maS(iris,50));g.addColorStop(.7,iris);g.addColorStop(1,maS(iris,-70));maE(ix,iy,ir,ir*(opt.slit?1.05:1));ctx.fillStyle=g;ctx.fill();
  ctx.fillStyle='#0c0808';if(opt.slit){maE(ix,iy,ir*.22,ir*.85);}else maE(ix,iy,ir*.48,ir*.5);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.95)';maE(ix+LX*ir*.38,iy-ir*.4,ir*.28,ir*.26);ctx.fill();ctx.fillStyle='rgba(255,255,255,.6)';maE(ix-LX*ir*.3,iy+ir*.35,ir*.13,ir*.12);ctx.fill();}
// fur: short strands along the edge of an ellipse (only the upper part), in a darker and a lighter tone
function maFur(x,y,rx,ry,col,n,len,a0,a1){for(let i=0;i<n;i++){const a=a0+(a1-a0)*(i+.5)/n,px=x+Math.cos(a)*rx*.96,py=y+Math.sin(a)*ry*.96,l=len*(.6+((i*37)%10)/22),w=len*.45,ta=a+.55;
    ctx.beginPath();ctx.moveTo(px-Math.cos(a+1.57)*w,py-Math.sin(a+1.57)*w);ctx.quadraticCurveTo(px+Math.cos(a)*l*.5,py+Math.sin(a)*l*.5,px+Math.cos(ta)*l,py+Math.sin(ta)*l);ctx.lineTo(px+Math.cos(a+1.57)*w,py+Math.sin(a+1.57)*w);ctx.closePath();
    ctx.fillStyle=i%3?maS(col,-8):maS(col,18);ctx.fill();}}
// strands of fur inside a shape (texture)
function maStrands(x,y,rx,ry,col,n,len,seed){const R=seeded(seed||7);ctx.lineCap='round';ctx.lineWidth=Math.max(.4,len*.13);
  for(let i=0;i<n;i++){const a=R()*6.283,d=Math.sqrt(R())*.9,px=x+Math.cos(a)*rx*d,py=y+Math.sin(a)*ry*d,an=2.3+(R()-.5)*.6;
    ctx.strokeStyle=R()<.55?maC(maS(col,-45),.26):maC(maS(col,45),.24);ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+Math.cos(an)*len*-LX*-1,py+Math.sin(an)*len);ctx.stroke();}}
// a leaf: a pointed oval with a midrib
function maLeaf(x,y,len,w,ang,col){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(len*.5,-w,len,0);ctx.quadraticCurveTo(len*.5,w,0,0);
  const g=ctx.createLinearGradient(0,-w,0,w);g.addColorStop(0,maS(col,40));g.addColorStop(1,maS(col,-40));ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=maS(col,-70);ctx.lineWidth=Math.max(.5,w*.15);ctx.stroke();
  ctx.strokeStyle=maC(maS(col,-55),.7);ctx.lineWidth=Math.max(.4,w*.1);ctx.beginPath();ctx.moveTo(len*.08,0);ctx.lineTo(len*.85,0);ctx.stroke();ctx.restore();}
// a jointed leg from hip to foot through a knee
function maLeg(hx,hy,kx,ky,fx,fy,w,col){ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=maS(col,-80);ctx.lineWidth=w+1.2;ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(kx,ky);ctx.lineTo(fx,fy);ctx.stroke();
  ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();ctx.strokeStyle=maC('#ffffff',.25);ctx.lineWidth=w*.35;ctx.beginPath();ctx.moveTo(hx+LX*w*.2,hy);ctx.lineTo(kx+LX*w*.2,ky);ctx.stroke();}
// a soft halo of light round a glowing eye or spot (a gradient, much cheaper than a blur)
function maGlow(x,y,r,col,a){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,maC(col,a??.55));g.addColorStop(1,maC(col,0));ctx.fillStyle=g;maE(x,y,r,r);ctx.fill();}
// a soft contact shade under the body
function maGround(r){const g=ctx.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(0,0,0,.32)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;maE(0,1,r,r*.38);ctx.fill();}

// wrap a drawing: face the right way, keep the light on the screen's left, turn white when hit
function maLook(id,shR,draw){const fn=function(m,o){const {x,y,f}=o,F=f<0?-1:1;shadow(x,y,o.s*shR);
    const run=()=>{ctx.save();ctx.translate(x,y);ctx.scale(F,1);const LX0=LX;LX=-F;try{draw(m,o,o.s,o.t,!!o.mv);}finally{LX=LX0;ctx.restore();}};
    if(!o.flash||typeof mrCanvas!=='function')return run();
    // hit flash: the drawing turned white for a blink (as every monster does)
    const main=ctx,T=main.getTransform(),k=Math.max(.5,Math.min(3,Math.hypot(T.a,T.b)||1)),s=o.s,W=Math.ceil(s*7+90),H=Math.ceil(s*7+100),ox=W/2,oy=Math.round(H*.78),pw=Math.ceil(W*k),ph=Math.ceil(H*k);
    const c=mrCanvas('c',pw,ph),g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,pw,ph);g.setTransform(k,0,0,k,(ox-x)*k,(oy-y)*k);
    ctx=g;try{run();}finally{ctx=main;}g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,255,255,.88)';g.fillRect(0,0,pw,ph);g.globalCompositeOperation='source-over';
    main.drawImage(c,0,0,pw,ph,x-ox,y-oy,pw/k,ph/k);};
  fn._hand=1;fn._mr=1;MOB_LOOKS[id]=fn;} // _mr: lit and finished here already, js/mobrender.js leaves it as it is

/* =============== Greenmoss Meadow =============== */

// Sproutling: a seedling spirit, a soft see-through green bean with a seed glowing in its heart, a sprout of two leaves
// on its head that sways, root-toes, and big dewy eyes. It squashes as it hops.
maLook('sproutling',.95,(m,o,s,t,mv)=>{const hop=mv?Math.abs(Math.sin(t*7)):0,sq=mv?1-Math.abs(Math.cos(t*7))*.12:1+Math.sin(t*2.2)*.03,lift=hop*s*.35;
  maGround(s*(1-hop*.25));ctx.save();ctx.translate(0,-lift);
  // root toes
  ctx.strokeStyle='#7a5a30';ctx.lineWidth=s*.09;ctx.lineCap='round';for(const k of [-.45,0,.45]){ctx.beginPath();ctx.moveTo(k*s*.8,-s*.12);ctx.quadraticCurveTo(k*s*1.05,-s*.02,k*s*1.15+s*.05,s*.02);ctx.stroke();}
  // body: translucent jelly
  const bw=s*.92/sq*1,bh=s*.98*sq,by=-bh;maE(0,by,bw,bh);let g=ctx.createRadialGradient(LX*s*.3,by-s*.35,s*.1,0,by,s*1.15);
  g.addColorStop(0,'rgba(214,252,170,.97)');g.addColorStop(.55,'rgba(118,206,92,.93)');g.addColorStop(1,'rgba(46,128,52,.96)');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#2c6a30';ctx.lineWidth=s*.07;ctx.stroke();
  // the seed inside, glowing a little
  ctx.save();ctx.globalAlpha=.55+.15*Math.sin(t*2);g=ctx.createRadialGradient(-s*.1,by+s*.3,0,-s*.1,by+s*.3,s*.42);g.addColorStop(0,'#fff3a8');g.addColorStop(.5,'#c8a040');g.addColorStop(1,'rgba(120,90,30,0)');ctx.fillStyle=g;maE(-s*.1,by+s*.3,s*.42,s*.32,.3);ctx.fill();ctx.restore();
  // bubbles
  ctx.fillStyle='rgba(255,255,255,.45)';for(const [bx,byy,r] of [[.4,.55,.07],[.5,.25,.05],[-.45,.65,.045]]){maE(bx*s,by+byy*s,r*s,r*s);ctx.fill();}
  maShine(LX*s*.42,by-s*.48,s*.32,.8);
  // cheeks and eyes
  ctx.fillStyle='rgba(255,140,150,.45)';maE(s*.02,by+s*.28,s*.16,s*.09);ctx.fill();maE(s*.68,by+s*.24,s*.13,s*.08);ctx.fill();
  maEye(s*.18,by+s*.02,s*.2,'#3a7a3a',t,{seed:m.ph||1});maEye(s*.62,by,s*.17,'#3a7a3a',t,{seed:m.ph||1});
  ctx.strokeStyle='#2a4a22';ctx.lineWidth=s*.06;ctx.beginPath();ctx.arc(s*.42,by+s*.32,s*.09,.2,Math.PI-.2);ctx.stroke();
  // the sprout
  const sw=Math.sin(t*2.6+(m.ph||0))*.18+(mv?Math.sin(t*7)*.15:0),tx=s*.05,ty=by-bh*.95;ctx.strokeStyle='#4a8a2a';ctx.lineWidth=s*.09;ctx.beginPath();ctx.moveTo(tx,ty+s*.05);ctx.quadraticCurveTo(tx+sw*s*.4,ty-s*.3,tx+sw*s*.6,ty-s*.5);ctx.stroke();
  maLeaf(tx+sw*s*.6,ty-s*.5,s*.75,s*.26,-2.4+sw,'#6cc04a');maLeaf(tx+sw*s*.6,ty-s*.5,s*.68,s*.24,-.55+sw,'#5ab03e');
  ctx.restore();});

// Hopper: a wild hare of the meadow, warm brown fur with a cream belly and a cotton tail, long ears lined pink (one
// flicks now and then), a twitching nose and whiskers; it bounds when it runs, hind legs stretched out behind.
function maHare(m,o,s,t,mv,chief){const ph=m.ph||0,run=mv?(t*8)%(Math.PI*2):0,air=mv?Math.max(0,Math.sin(run)):0,lift=air*s*.42;
  const fur=chief?'#7a5a3c':'#b08860',belly=chief?'#c9b08a':'#f1dfc0',dk=maS(fur,-55);maGround(s*(1.05-air*.3));ctx.save();ctx.translate(0,-lift);
  const stretch=mv?Math.sin(run):0;
  // hind leg (big foot), behind the body
  ctx.save();ctx.translate(-s*.55,-s*.42);ctx.rotate(mv?-.5+stretch*.9:.1);maBody(0,s*.22,s*.34,s*.48,dk,{rot:.2});maBody(s*.05,s*.62,s*.42,s*.13,maS(fur,-20));ctx.restore();
  // tail
  maBody(-s*1.02,-s*.78,s*.26,s*.24,'#f6f2ea',{edge:'#c8bca8'});
  // body
  maBody(-s*.15,-s*.72,s*.92,s*.62,fur,{rot:-.12});ctx.save();maE(-s*.15,-s*.72,s*.92,s*.62,-.12);ctx.clip();ctx.fillStyle=maC(belly,.95);maE(s*.12,-s*.38,s*.62,s*.34,-.1);ctx.fill();
  maStrands(-s*.2,-s*.8,s*.8,s*.5,fur,26,s*.18,7+(chief?3:0));ctx.restore();maFur(-s*.15,-s*.72,s*.9,s*.6,fur,8,s*.1,Math.PI*1.1,Math.PI*1.7);
  // front legs
  for(const k of [0,1]){const sw=mv?Math.sin(run+k*.8+Math.PI)*.6:0;ctx.save();ctx.translate(s*(.38+k*.14),-s*.32);ctx.rotate(sw);maBody(0,s*.16,s*.1,s*.22,k?fur:dk);maBody(s*.04,s*.34,s*.14,s*.07,maS(belly,-15));ctx.restore();}
  // head
  const hx=s*.62,hy=-s*1.18+Math.sin(t*2.1+ph)*s*.02;
  // ears (the far one darker); one flicks now and then
  const flick=((t+ph)%5.5)<.25?Math.sin(((t+ph)%5.5)/.25*Math.PI)*.5:0,earBack=mv?-.5:0;
  for(const k of [0,1]){ctx.save();ctx.translate(hx-s*(.12+k*.12),hy-s*.32);ctx.rotate(-.25-k*.18+earBack+(k?flick:0)+Math.sin(t*1.7+ph+k)*.05);
    if(chief&&k===0){ctx.beginPath();ctx.moveTo(-s*.15,0);ctx.quadraticCurveTo(-s*.22,-s*.7,-s*.02,-s*.95);ctx.lineTo(s*.06,-s*.78);ctx.lineTo(s*.02,-s*.7);ctx.lineTo(s*.12,-s*.58);ctx.quadraticCurveTo(s*.2,-s*.3,s*.15,0);ctx.closePath();}
    else{ctx.beginPath();ctx.moveTo(-s*.15,0);ctx.quadraticCurveTo(-s*.24,-s*.75,0,-s*1.12);ctx.quadraticCurveTo(s*.24,-s*.75,s*.15,0);ctx.closePath();}
    maFillLit(0,-s*.5,s*.5,k?fur:maS(fur,-25));ctx.strokeStyle=maS(fur,-80);ctx.lineWidth=s*.05;ctx.stroke();
    ctx.beginPath();ctx.moveTo(-s*.07,-s*.08);ctx.quadraticCurveTo(-s*.12,-s*.66,0,-s*.95);ctx.quadraticCurveTo(s*.11,-s*.66,s*.07,-s*.08);ctx.closePath();
    const eg=ctx.createLinearGradient(0,0,0,-s);eg.addColorStop(0,'#c87a80');eg.addColorStop(1,'#f4b6bc');ctx.fillStyle=eg;ctx.fill();ctx.restore();}
  maBody(hx,hy,s*.48,s*.42,fur,{rot:.15});ctx.save();maE(hx,hy,s*.48,s*.42,.15);ctx.clip();maStrands(hx,hy,s*.4,s*.36,fur,12,s*.12,23);
  ctx.fillStyle=maC(belly,.9);maE(hx+s*.3,hy+s*.18,s*.24,s*.17);ctx.fill();ctx.restore();
  // eye, nose, whiskers
  maEye(hx+s*.12,hy-s*.06,s*.13,chief?'#c0281c':'#3a2010',t,{seed:ph,noWhite:true,glow:chief});
  const tw=Math.sin(t*14+ph)*s*.015;ctx.fillStyle='#d87890';maE(hx+s*.47,hy+s*.08+tw,s*.06,s*.045);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=s*.025;for(const k of [-1,0,1]){ctx.beginPath();ctx.moveTo(hx+s*.44,hy+s*.14);ctx.lineTo(hx+s*.85,hy+s*.08+k*s*.1+tw);ctx.stroke();}
  if(chief){// war paint, a necklace of teeth, a leaf cape
    ctx.strokeStyle='#c8281c';ctx.lineWidth=s*.05;for(const k of [0,1]){ctx.beginPath();ctx.moveTo(hx-s*.1+k*s*.1,hy-s*.25);ctx.lineTo(hx+s*.0+k*s*.1,hy+s*.1);ctx.stroke();}
    ctx.strokeStyle='#5a3a1e';ctx.lineWidth=s*.04;ctx.beginPath();ctx.arc(hx-s*.05,hy+s*.05,s*.42,.6,2.2);ctx.stroke();
    for(let i=0;i<5;i++){const a=.7+i*.33,px=hx-s*.05+Math.cos(a)*s*.42,py=hy+s*.05+Math.sin(a)*s*.42;ctx.fillStyle='#f4ecd8';ctx.beginPath();ctx.moveTo(px-s*.04,py);ctx.lineTo(px,py+s*.16);ctx.lineTo(px+s*.04,py);ctx.closePath();ctx.fill();ctx.strokeStyle='#8a7a60';ctx.lineWidth=s*.02;ctx.stroke();}
    for(let i=0;i<5;i++)maLeaf(-s*.6+i*s*.2,-s*1.25+Math.abs(i-2)*s*.05,s*.45,s*.14,1.9+i*.12+Math.sin(t*2+i)*.06,i%2?'#4a7a2a':'#5a8a34');
    ctx.strokeStyle='rgba(60,20,10,.7)';ctx.lineWidth=s*.035;ctx.beginPath();ctx.moveTo(-s*.4,-s*1.0);ctx.lineTo(-s*.1,-s*.75);ctx.stroke();}
  ctx.restore();}
maLook('hopper',1.15,(m,o,s,t,mv)=>maHare(m,o,s,t,mv,false));
maLook('hopperchief',1.2,(m,o,s,t,mv)=>{maHare(m,o,s,t,mv,true);});

// Mossbug: a slow beetle whose domed shell has grown a garden of moss, tiny white flowers and a fern; six jointed legs
// walk in turn, antennae feel the air, jaws work.
maLook('mossbug',1.25,(m,o,s,t,mv)=>{const w=mv?t*11:0,ph=m.ph||0;maGround(s*1.15);
  const leg=(hx,side,k)=>{const p=w+k*2.1+(side>0?Math.PI:0),sw=mv?Math.sin(p)*s*.16:0,lift=mv?Math.max(0,Math.cos(p))*s*.12:0,dir=k-1,y0=side>0?s*.05:-s*.04;
    const kx=hx+dir*s*.3+sw*.4,ky=-s*.5-lift+y0,fx=hx+dir*s*.55+sw,fy=-lift+y0,c=side>0?'#3e3424':'#2a2216';maLeg(hx,-s*.38,kx,ky,fx-dir*s*.04,fy-s*.05,s*(side>0?.06:.05),c);
    ctx.strokeStyle=c;ctx.lineWidth=s*.035;ctx.beginPath();ctx.moveTo(fx-dir*s*.04,fy-s*.05);ctx.lineTo(fx+dir*s*.06,fy);ctx.stroke();
    ctx.strokeStyle=maC('#000000',.5);ctx.lineWidth=s*.012;for(let q=1;q<3;q++){const px=kx+(fx-kx)*q/3,py=ky+(fy-ky)*q/3;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px-dir*s*.05,py-s*.02);ctx.stroke();}};
  for(let k=0;k<3;k++)leg(-s*.45+k*s*.42,-1,k);
  // body underside and head
  maBody(-s*.05,-s*.48,s*.85,s*.2,'#3c3424');const hx=s*.86,hy=-s*.48;
  ctx.strokeStyle='#2a2216';ctx.lineWidth=s*.05;const fe=Math.sin(t*3+ph)*.25;for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(hx+s*.12,hy-s*.15);ctx.quadraticCurveTo(hx+s*.45,hy-s*.6+k*s*.08,hx+s*.72,hy-s*.55+k*s*.15+fe*s*.2);ctx.stroke();}
  maBody(hx,hy,s*.3,s*.26,'#4a4030');const jw=Math.sin(t*6+ph)*.15;ctx.fillStyle='#2a2216';for(const k of [-1,1]){ctx.save();ctx.translate(hx+s*.25,hy+s*.08+k*s*.06);ctx.rotate(k*(.4+jw));ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*.2,-k*s*.02,s*.2,k*s*.1);ctx.lineTo(s*.05,k*s*.05);ctx.closePath();ctx.fill();ctx.restore();}
  maEye(hx+s*.1,hy-s*.06,s*.09,'#e8c040',t,{seed:ph,noWhite:true,glow:true});
  // the shell: a dome, its seam, a gloss, moss growing over it
  const sx=-s*.12,sy=-s*.72;ctx.beginPath();ctx.moveTo(sx-s*1.0,sy+s*.32);ctx.bezierCurveTo(sx-s*1.0,sy-s*.62,sx+s*1.0,sy-s*.62,sx+s*1.0,sy+s*.32);ctx.quadraticCurveTo(sx,sy+s*.5,sx-s*1.0,sy+s*.32);ctx.closePath();
  maFillLit(sx,sy-s*.1,s*.9,'#4e6a2c','#9ac060','#24381a');ctx.strokeStyle='#1e2a12';ctx.lineWidth=s*.06;ctx.stroke();ctx.save();ctx.clip();
  ctx.strokeStyle='rgba(20,30,10,.7)';ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(sx+s*.05,sy-s*.45);ctx.quadraticCurveTo(sx+s*.1,sy,sx,sy+s*.45);ctx.stroke();
  const R=seeded(41);for(let i=0;i<26;i++){const a=R()*Math.PI,d=R(),px=sx+Math.cos(a+Math.PI)*s*.85*d,py=sy-Math.sin(a)*s*.45*d+s*.05;ctx.fillStyle=['#6a9a34','#7cb040','#5a8a2c','#8ac44c'][i%4];maE(px,py,s*(.09+R()*.08),s*(.06+R()*.05));ctx.fill();}
  ctx.restore();maShine(sx+LX*s*.45,sy-s*.3,s*.25,.35);
  for(let i=0;i<4;i++){const px=sx-s*.6+i*s*.38,py=sy-s*.36+Math.abs(i-1.5)*s*.07;ctx.fillStyle='#fff';for(let q=0;q<5;q++){maE(px+Math.cos(q*1.26)*s*.05,py+Math.sin(q*1.26)*s*.05,s*.04,s*.04);ctx.fill();}ctx.fillStyle='#f2c94c';maE(px,py,s*.03,s*.03);ctx.fill();}
  for(let i=0;i<3;i++)maLeaf(sx-s*.1,sy-s*.42,s*(.45-i*.06),s*.08,-1.9+i*.5+Math.sin(t*2+i)*.08,'#4a8a2a');
  for(let k=0;k<3;k++)leg(-s*.38+k*s*.42,1,k);});

// Puffcap: a fat little puffball, rosy and speckled, on two stubby feet; every few seconds it breathes out a puff of
// golden spores from the vent on its top.
maLook('puffcap',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,br=Math.sin(t*2+ph),puff=((t+ph)%3.4)/3.4,step=mv?Math.sin(t*12):0;maGround(s*.95);
  for(const k of [-1,1]){maBody(k*s*.32,-s*.1-Math.max(0,step*k)*s*.12,s*.2,s*.13,'#e8d8c8');}
  const rx=s*.9*(1+br*.03),ry=s*.82*(1-br*.03),cy=-s*.88;maBody(0,cy,rx,ry,'#e898b8',{lite:'#ffe0ec',dark:'#a04a72'});
  ctx.save();maE(0,cy,rx,ry);ctx.clip();const R=seeded(7);for(let i=0;i<22;i++){const a=R()*6.28,d=Math.sqrt(R())*.9;ctx.fillStyle=R()<.5?'rgba(255,240,245,.75)':'rgba(160,60,100,.35)';maE(Math.cos(a)*rx*d,cy+Math.sin(a)*ry*d,s*(.04+R()*.06),s*(.04+R()*.05));ctx.fill();}
  ctx.fillStyle='rgba(255,235,240,.9)';maE(s*.05,cy+s*.5,s*.55,s*.22);ctx.fill();ctx.restore();maShine(LX*s*.4,cy-s*.4,s*.28,.7);
  // the vent
  ctx.fillStyle='#8a3a62';maE(-s*.05,cy-ry*.9,s*.16,s*.07);ctx.fill();
  maEye(s*.18,cy+s*.05,s*.15,'#5a2a4a',t,{seed:ph});maEye(s*.55,cy+s*.02,s*.13,'#5a2a4a',t,{seed:ph});ctx.fillStyle='rgba(255,110,140,.5)';maE(s*.05,cy+s*.3,s*.12,s*.07);ctx.fill();maE(s*.68,cy+s*.26,s*.1,s*.06);ctx.fill();
  ctx.fillStyle='#6a2a4a';maE(s*.4,cy+s*.33,s*.07,s*.05);ctx.fill();
  if(puff<.45){const k=puff/.45;for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.22,d=k*s*(1.1+(i%3)*.3);ctx.fillStyle=`rgba(240,210,110,${(.75*(1-k)).toFixed(3)})`;maE(-s*.05+Math.cos(a)*d*.6,cy-ry+Math.sin(a)*d,s*.07+k*s*.1,s*.07+k*s*.1);ctx.fill();}}});

// Dewdrop: a living drop of morning water: clear blue with the sky caught in it, a bright caustic in its belly, a
// rim of light, a little ripple where it sits; it wobbles like water.
maLook('dewdrop',.85,(m,o,s,t,mv)=>{const ph=m.ph||0,wob=Math.sin(t*(mv?9:3)+ph),sx=1+wob*.05,sy=1-wob*.05;
  // ripple on the ground
  ctx.strokeStyle='rgba(200,235,255,.45)';ctx.lineWidth=s*.04;const rp=((t*.8+ph)%1);maE(0,0,s*(.7+rp*.6),s*(.25+rp*.2));ctx.globalAlpha=1-rp;ctx.stroke();ctx.globalAlpha=1;
  maGround(s*.8);ctx.save();ctx.scale(sx,sy);
  const path=()=>{ctx.beginPath();ctx.moveTo(0,-s*1.95);ctx.bezierCurveTo(s*.25,-s*1.5,s*.9,-s*1.0,s*.88,-s*.55);ctx.bezierCurveTo(s*.86,-s*.1,s*.45,0,0,0);ctx.bezierCurveTo(-s*.45,0,-s*.86,-s*.1,-s*.88,-s*.55);ctx.bezierCurveTo(-s*.9,-s*1.0,-s*.25,-s*1.5,0,-s*1.95);ctx.closePath();};
  path();let g=ctx.createLinearGradient(0,-s*1.9,0,0);g.addColorStop(0,'rgba(180,228,255,.85)');g.addColorStop(.6,'rgba(80,160,230,.82)');g.addColorStop(1,'rgba(40,110,200,.9)');ctx.fillStyle=g;ctx.fill();
  ctx.save();path();ctx.clip();
  // the sky in it (a band of light) and the caustic
  ctx.fillStyle='rgba(255,255,255,.25)';maE(LX*s*.3,-s*1.15,s*.5,s*.18,-.5*LX);ctx.fill();
  g=ctx.createRadialGradient(s*.1,-s*.35,0,s*.1,-s*.35,s*.55);g.addColorStop(0,'rgba(220,250,255,.8)');g.addColorStop(1,'rgba(220,250,255,0)');ctx.fillStyle=g;maE(s*.1,-s*.35,s*.55,s*.3);ctx.fill();ctx.restore();
  path();ctx.strokeStyle='rgba(30,80,160,.8)';ctx.lineWidth=s*.06;ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=s*.07;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(LX*s*.55,-s*1.05);ctx.quadraticCurveTo(LX*s*.72,-s*.7,LX*s*.6,-s*.42);ctx.stroke();
  maShine(LX*s*.28,-s*1.45,s*.16,.95);
  maEye(s*.02,-s*.72,s*.15,'#1a4a8a',t,{seed:ph});maEye(s*.42,-s*.72,s*.13,'#1a4a8a',t,{seed:ph});
  ctx.strokeStyle='#1a4a8a';ctx.lineWidth=s*.05;ctx.beginPath();ctx.arc(s*.22,-s*.5,s*.08,.3,Math.PI-.3);ctx.stroke();ctx.restore();});

/* =============== Whispering Woods =============== */

// Thornling: a living knot of bramble. Dark twisting vines wound into a ball, hooked thorns with pale tips all over it,
// two hungry amber eyes glowing from the shadow deep inside, a few red berries, and root-feet that scuttle.
maLook('thornling',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,bob=mv?Math.abs(Math.sin(t*10))*s*.1:Math.sin(t*1.8)*s*.03,cy=-s*.95-bob,R=seeded(97);maGround(s*1.05);
  // root feet
  for(let k=0;k<4;k++){const a=k/3,sw=mv?Math.sin(t*14+k*1.7)*s*.18:Math.sin(t*1.5+k)*s*.03,bx=(a-.5)*s*1.2;ctx.strokeStyle=k%2?'#3a2a18':'#4a3620';ctx.lineWidth=s*.11;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(bx*.7,cy+s*.6);ctx.quadraticCurveTo(bx+sw*.5,cy+s*.85,bx*1.15+sw,-Math.max(0,Math.cos(t*14+k*1.7))*(mv?s*.1:0));ctx.stroke();}
  // the dark heart of the knot
  maBody(0,cy,s*.98,s*.9,'#24401c',{lite:'#3e6a2c',dark:'#0e1a0a'});
  // vines winding round it, back ones first, darker
  const vine=(a0,a1,r,tilt,col,w)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();for(let i=0;i<=14;i++){const a=a0+(a1-a0)*i/14,rr=r*(1+.08*Math.sin(a*3+tilt*5));
      const px=Math.cos(a)*rr*s,py=cy+Math.sin(a)*rr*s*Math.cos(tilt)+Math.cos(a)*rr*s*Math.sin(tilt)*.5;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.stroke();};
  for(let i=0;i<5;i++)vine(R()*6,R()*6+3.5,.55+R()*.3,R()*2-1,'#1e3416',s*.14);
  // the eyes in the hollow
  ctx.fillStyle='#050803';maE(s*.38,cy-s*.08,s*.42,s*.26,-.1);ctx.fill();
  const glare=m.aggroed?1:.75+.25*Math.sin(t*3+ph);ctx.save();maGlow(s*.38,cy-s*.1,s*.45,'#ffb020',.35*glare);
  for(const [ex,ey] of [[s*.22,cy-s*.1],[s*.55,cy-s*.12]]){const bl=((t+ph)%3.9)<.12;ctx.fillStyle=`rgba(255,${190+40*glare|0},60,1)`;if(bl){ctx.fillRect(ex-s*.1,ey,s*.2,s*.03);continue;}
    ctx.beginPath();ctx.moveTo(ex-s*.11,ey+s*.03);ctx.quadraticCurveTo(ex,ey-s*.12,ex+s*.11,ey-s*.02);ctx.quadraticCurveTo(ex,ey+s*.07,ex-s*.11,ey+s*.03);ctx.fill();ctx.fillStyle='#200c00';maE(ex+s*.02,ey-s*.01,s*.025,s*.055);ctx.fill();}
  ctx.restore();
  // front vines, lit, with thorns along them
  for(let i=0;i<7;i++){const a0=R()*6.28,len=1.6+R()*1.8,r=.62+R()*.32,tilt=R()*2-1,col=['#3e6a2a','#4e8a3d','#5a9a44','#466e30'][i%4];
    if(Math.cos(a0+len/2)>.55&&Math.sin(a0+len/2)<.2&&Math.sin(a0+len/2)>-.6)continue; // keep the eyes clear
    vine(a0,a0+len,r,tilt,'#162a10',s*.15);vine(a0,a0+len,r,tilt,col,s*.1);ctx.strokeStyle=maC('#d8f0a0',.35);ctx.lineWidth=s*.03;vine(a0,a0+len*.6,r-.02,tilt,maC('#d8f0a0',.35),s*.03);}
  // thorns all over, pointing out
  for(let i=0;i<22;i++){const a=i/22*6.283+R()*.2,r=s*(.88+R()*.12),px=Math.cos(a)*r,py=cy+Math.sin(a)*r*.93,l=s*(.24+R()*.16),hook=(R()-.5)*.6;
    if(Math.sin(a)>.75)continue;ctx.beginPath();ctx.moveTo(px-Math.sin(a)*s*.07,py+Math.cos(a)*s*.07);ctx.quadraticCurveTo(px+Math.cos(a)*l*.6,py+Math.sin(a)*l*.6,px+Math.cos(a+hook)*l,py+Math.sin(a+hook)*l);ctx.lineTo(px+Math.sin(a)*s*.07,py-Math.cos(a)*s*.07);ctx.closePath();
    const g=ctx.createLinearGradient(px,py,px+Math.cos(a)*l,py+Math.sin(a)*l);g.addColorStop(0,'#3a5a24');g.addColorStop(.6,'#8a7a40');g.addColorStop(1,'#f0e2b8');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#1a2a10';ctx.lineWidth=s*.02;ctx.stroke();}
  // leaves and berries
  for(const [a,b,ang] of [[-.7,-.62,-2.4],[.75,-.55,-.7],[-.2,-.92,-1.7]])maLeaf(a*s,cy+b*s,s*.45,s*.15,ang+Math.sin(t*2+a*4)*.12,'#5aa040');
  for(const [a,b] of [[-.55,-.1],[-.42,-.02],[-.5,.1],[.1,.55]]){ctx.fillStyle='#b8202a';maE(a*s,cy+b*s,s*.1,s*.1);ctx.fill();ctx.strokeStyle='#5a0a10';ctx.lineWidth=s*.02;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.8)';maE(a*s+LX*s*.035,cy+b*s-s*.035,s*.03,s*.03);ctx.fill();}
  maShine(LX*s*.5,cy-s*.5,s*.4,.18);});

// Grey Lupe: a grey wolf of the woods. A real wolf's shape (deep chest, tucked belly, long legs with the hind hock bent
// back), a darker saddle over its back and a pale cream underside, a thick ruff, a bushy tail that sways, amber
// almond eyes, a wet black nose, ears that turn. It trots with its legs in diagonal pairs, its flanks rise and fall as
// it breathes, it pants with its tongue out after running, and bares its teeth when it hunts you.
// Greymane Alpha: bigger and darker, a heavy mane, an old scar across one red eye, fangs always bared.
function maWolf(m,o,s,t,mv,alpha){const ph=m.ph||0,run=t*(mv?10:0),br=Math.sin(t*(mv?6:1.6)+ph),angry=alpha||!!m.aggroed;
  const coat=alpha?'#5e6472':'#8e949f',saddle=alpha?'#30343e':'#5a5f69',belly=alpha?'#a29e94':'#e4ddcd',dk=maS(coat,-38),edge=maS(coat,-90),bob=mv?Math.abs(Math.sin(run))*s*.07:0;
  maGround(s*1.35);ctx.save();ctx.translate(0,-bob);
  // a tapered limb segment with round ends, lit on the sun's side
  const seg=(x1,y1,w1,x2,y2,w2,col)=>{const a=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(a),ny=Math.cos(a);const shape=(e)=>{ctx.beginPath();ctx.moveTo(x1+nx*(w1/2+e),y1+ny*(w1/2+e));ctx.lineTo(x2+nx*(w2/2+e),y2+ny*(w2/2+e));
      ctx.arc(x2,y2,w2/2+e,a+Math.PI/2,a-Math.PI/2,true);ctx.lineTo(x1-nx*(w1/2+e),y1-ny*(w1/2+e));ctx.arc(x1,y1,w1/2+e,a-Math.PI/2,a+Math.PI/2,true);ctx.closePath();};
    shape(s*.025);ctx.fillStyle=edge;ctx.fill();shape(0);const g=ctx.createLinearGradient(x1+LX*w1/2,y1,x1-LX*w1/2,y1);g.addColorStop(0,maS(col,28));g.addColorStop(1,maS(col,-30));ctx.fillStyle=g;ctx.fill();};
  const paw=(x,y,col)=>{maBody(x+s*.07,y-s*.045,s*.13,s*.065,maS(col,-10),{lw:s*.025,edge});ctx.strokeStyle=maC(edge,.6);ctx.lineWidth=s*.015;for(const k of [.08,.14]){ctx.beginPath();ctx.moveTo(x+k*s,y-s*.07);ctx.lineTo(x+k*s+s*.01,y-s*.01);ctx.stroke();}};
  // front leg from the elbow, hind leg from the stifle; they swing in diagonal pairs and fold as they lift
  const front=(ex,ph2,col)=>{const sw=mv?Math.sin(run+ph2):0,lift=mv?Math.max(0,Math.cos(run+ph2)):0,a1=Math.PI/2-sw*.45,a2=a1+lift*1.1,ey=-s*.7+bob,
      wx=ex+Math.cos(a1)*s*.46,wy=ey+Math.sin(a1)*s*.46,px=wx+Math.cos(a2)*s*.26,py=wy+Math.sin(a2)*s*.26;seg(ex,ey,s*.2,wx,wy,s*.1,col);seg(wx,wy,s*.1,px,py,s*.085,col);paw(px-s*.04,py+s*.02,col);};
  const hind=(kx,ph2,col)=>{const sw=mv?Math.sin(run+ph2):0,lift=mv?Math.max(0,Math.cos(run+ph2)):0,ky=-s*.78+bob,a1=Math.PI/2+.42-sw*.5,a2=Math.PI/2-.22-sw*.35-lift*.8,
      hx=kx+Math.cos(a1)*s*.46,hy=ky+Math.sin(a1)*s*.46,px=hx+Math.cos(a2)*s*.36,py=hy+Math.sin(a2)*s*.36;seg(kx,ky,s*.26,hx,hy,s*.1,col);seg(hx,hy,s*.1,px,py,s*.085,col);paw(px-s*.05,py+s*.02,col);};
  front(s*.48,Math.PI,dk);hind(-s*.6,0,dk);
  // the tail: bushy, low at rest, raised when it means to fight
  const tw=Math.sin(t*(mv?9:2.2)+ph)*.15;ctx.save();ctx.translate(-s*1.08,-s*1.12);ctx.rotate((angry?.15:.85)+tw+(mv?-.3:0));
  const tail=new Path2D();tail.moveTo(s*.05,-s*.13);tail.bezierCurveTo(-s*.3,-s*.28,-s*.7,-s*.16,-s*.95,s*.02);tail.bezierCurveTo(-s*.75,s*.2,-s*.35,s*.26,s*.05,s*.13);tail.closePath();
  ctx.fillStyle=edge;ctx.save();ctx.lineWidth=s*.06;ctx.strokeStyle=edge;ctx.stroke(tail);ctx.restore();ctx.save();ctx.clip(tail);ctx.beginPath();ctx.rect(-s*1.1,-s*.4,s*1.3,s*.8);maFillLit(-s*.4,-s*.05,s*.55,coat);
  ctx.fillStyle=maC(saddle,.9);maE(-s*.82,s*.0,s*.2,s*.2);ctx.fill();ctx.fillStyle=maC(saddle,.45);maE(-s*.3,-s*.16,s*.45,s*.1,-.15);ctx.fill();maStrands(-s*.45,0,s*.45,s*.13,coat,16,s*.13,5);ctx.restore();ctx.restore();
  // the body
  const body=new Path2D(),by=-s*.95;body.moveTo(-s*.85,-s*1.24);body.bezierCurveTo(-s*.4,-s*1.31,s*.1,-s*1.27,s*.55,-s*1.33);body.bezierCurveTo(s*.98,-s*1.25,s*1.08,-s*.74,s*.55,-s*.58);
  body.bezierCurveTo(s*.2,-s*.56,-s*.2,-s*.78,-s*.5,-s*.76);body.bezierCurveTo(-s*.92,-s*.66,-s*1.22,-s*.85,-s*1.14,-s*1.05);body.quadraticCurveTo(-s*1.08,-s*1.24,-s*.85,-s*1.24);body.closePath();
  ctx.save();ctx.translate(0,by);ctx.scale(1,1+br*.025);ctx.translate(0,-by);
  ctx.lineWidth=s*.05;ctx.strokeStyle=edge;ctx.stroke(body);ctx.save();ctx.clip(body);ctx.beginPath();ctx.rect(-s*1.4,-s*1.5,s*2.6,s*1.1);maFillLit(-s*.1,-s*.98,s*1.15,coat);
  ctx.fillStyle=maC(saddle,.82);ctx.beginPath();ctx.moveTo(-s*1.3,-s*1.4);ctx.lineTo(s*.65,-s*1.45);ctx.bezierCurveTo(s*.4,-s*1.12,-s*.3,-s*1.05,-s*1.3,-s*.98);ctx.closePath();ctx.fill();
  ctx.fillStyle=maC(belly,.9);ctx.beginPath();ctx.moveTo(s*1.1,-s*1.0);ctx.bezierCurveTo(s*.75,-s*.74,s*.2,-s*.72,-s*.55,-s*.82);ctx.lineTo(-s*.55,-s*.5);ctx.lineTo(s*1.1,-s*.5);ctx.closePath();ctx.fill();
  // the shoulder and the thigh, as muscle under the coat
  for(const [x0,y0,rx,ry] of [[s*.45,-s*.98,s*.3,s*.32],[-s*.72,-s*.98,s*.38,s*.32]]){const g=ctx.createRadialGradient(x0+LX*rx*.4,y0-ry*.4,0,x0,y0,rx*1.1);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(.7,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.14)');ctx.fillStyle=g;maE(x0,y0,rx,ry);ctx.fill();}
  maStrands(-s*.1,-s*.98,s*1.0,s*.32,coat,60,s*.15,11+(alpha?1:0));
  const g2=ctx.createLinearGradient(0,-s*.85,0,-s*.55);g2.addColorStop(0,'rgba(10,12,20,0)');g2.addColorStop(1,'rgba(10,12,20,.25)');ctx.fillStyle=g2;ctx.fillRect(-s*1.4,-s*.85,s*2.6,s*.35);ctx.restore();
  // shaggy fur hanging under the chest and on the back of the thigh
  maFur(s*.45,-s*.72,s*.32,s*.12,belly,7,s*.12,Math.PI*.2,Math.PI*.9);maFur(-s*.85,-s*.9,s*.32,s*.25,coat,6,s*.12,Math.PI*.55,Math.PI*1.1);
  ctx.restore();
  front(s*.62,0,coat);hind(-s*.48,Math.PI,coat);
  // neck and ruff
  const hx=s*1.12,hy=-s*1.5+(mv?Math.sin(run*2)*s*.03:0)+(angry&&!mv?s*.1:0);
  const neck=new Path2D();neck.moveTo(s*.3,-s*1.28);neck.quadraticCurveTo(s*.75,-s*1.62,hx-s*.1,hy-s*.28);neck.lineTo(hx+s*.05,hy+s*.25);neck.quadraticCurveTo(s*.95,-s*.8,s*.62,-s*.66);neck.closePath();
  ctx.save();ctx.clip(neck);ctx.beginPath();ctx.rect(0,-s*2.2,s*1.6,s*1.7);maFillLit(s*.75,-s*1.2,s*.5,coat);ctx.fillStyle=maC(saddle,.6);maE(s*.55,-s*1.5,s*.4,s*.18,-.5);ctx.fill();maStrands(s*.75,-s*1.15,s*.35,s*.35,coat,20,s*.12,9);ctx.restore();
  const rn=alpha?15:9;for(let i=0;i<rn;i++){const k=i/(rn-1),x0=s*(.62+k*.42)+(alpha?-s*.05:0),y0=-s*(1.38-k*.62),l=s*(alpha?.34:.2)*(.8+((i*7)%5)/12),a=2.2+k*.5,w=s*(alpha?.1:.07);
    ctx.beginPath();ctx.moveTo(x0-w,y0);ctx.quadraticCurveTo(x0+Math.cos(a)*l*.5+w,y0+Math.sin(a)*l*.5,x0+Math.cos(a)*l,y0+Math.sin(a)*l);ctx.lineTo(x0+w,y0+w*.5);ctx.closePath();
    ctx.fillStyle=i%2?(alpha?'#3a3e48':maS(coat,-14)):(alpha?'#4c525e':maS(belly,-22));ctx.fill();}
  if(alpha){ctx.save();ctx.translate(s*.6,-s*1.45);for(let i=0;i<9;i++){const a=-2.3+i*.22,l=s*(.35+((i*5)%4)*.06);ctx.beginPath();ctx.moveTo(Math.cos(a+1.4)*s*.1,Math.sin(a+1.4)*s*.1);ctx.quadraticCurveTo(Math.cos(a)*l*.6,Math.sin(a)*l*.6-s*.04,Math.cos(a)*l,Math.sin(a)*l);ctx.lineTo(Math.cos(a-1.4)*s*.1,Math.sin(a-1.4)*s*.1);ctx.closePath();ctx.fillStyle=i%2?'#2a2e36':'#3e4350';ctx.fill();}ctx.restore();}
  // the head
  const look=mv?0:Math.sin(t*.5+ph)*.06;ctx.save();ctx.translate(hx,hy);ctx.rotate(look+(angry?.1:0));
  const tw2=((t+ph)%4.7)<.2?Math.sin(((t+ph)%4.7)/.2*Math.PI)*.4:0,earB=angry?-.4:0;
  for(const k of [1,0]){ctx.save();ctx.translate(-s*.1-k*s*.14,-s*.3);ctx.rotate(-.12-k*.15+earB+(k?0:tw2));const ear=new Path2D();ear.moveTo(-s*.14,s*.02);ear.quadraticCurveTo(-s*.1,-s*.3,-s*.01,-s*.48);ear.quadraticCurveTo(s*.1,-s*.28,s*.14,s*.02);ear.closePath();
    ctx.lineWidth=s*.04;ctx.strokeStyle=edge;ctx.stroke(ear);ctx.save();ctx.clip(ear);ctx.beginPath();ctx.rect(-s*.2,-s*.5,s*.4,s*.55);maFillLit(0,-s*.2,s*.3,k?dk:coat);
    if(!k){ctx.fillStyle='#57443f';ctx.beginPath();ctx.moveTo(-s*.06,0);ctx.quadraticCurveTo(-s*.04,-s*.25,0,-s*.36);ctx.quadraticCurveTo(s*.05,-s*.22,s*.07,0);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(240,236,226,.7)';maE(-s*.02,-s*.05,s*.06,s*.12);ctx.fill();}ctx.restore();ctx.restore();}
  const head=new Path2D();head.moveTo(-s*.36,-s*.12);head.bezierCurveTo(-s*.32,-s*.42,s*.1,-s*.44,s*.24,-s*.22);head.bezierCurveTo(s*.42,-s*.16,s*.6,-s*.12,s*.72,-s*.06);head.quadraticCurveTo(s*.79,s*.03,s*.66,s*.08);
  head.lineTo(s*.25,s*.1);head.quadraticCurveTo(s*.1,s*.3,-s*.2,s*.26);head.quadraticCurveTo(-s*.44,s*.12,-s*.36,-s*.12);head.closePath();
  const jaw=angry?s*(.12+.03*Math.sin(t*9)):s*.04;
  // lower jaw and mouth first (under the head)
  ctx.fillStyle='#3a1a1c';ctx.beginPath();ctx.moveTo(s*.66,s*.07);ctx.lineTo(s*.2,s*.1);ctx.lineTo(s*.24,s*.12+jaw*.6);ctx.lineTo(s*.6,s*.08+jaw);ctx.closePath();ctx.fill();
  if(!angry&&m._pantT>now){ctx.fillStyle='#d8606a';ctx.beginPath();ctx.moveTo(s*.42,s*.1);ctx.quadraticCurveTo(s*.48,s*.34+Math.sin(t*12)*s*.03,s*.34,s*.36);ctx.quadraticCurveTo(s*.27,s*.26,s*.3,s*.1);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(120,30,40,.6)';ctx.lineWidth=s*.015;ctx.stroke();}
  ctx.fillStyle=maS(coat,10);ctx.beginPath();ctx.moveTo(s*.62,s*.08+jaw);ctx.quadraticCurveTo(s*.4,s*.14+jaw,s*.16,s*.14+jaw*.5);ctx.lineTo(s*.18,s*.22+jaw*.5);ctx.quadraticCurveTo(s*.45,s*.2+jaw,s*.62,s*.12+jaw);ctx.closePath();ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=s*.02;ctx.stroke();
  if(angry){ctx.fillStyle='#f4eee0';for(const [a,b,l] of [[.6,.07,.12],[.5,.08,.06],[.4,.09,.05],[.31,.095,.045]]){ctx.beginPath();ctx.moveTo(a*s-s*.025,b*s);ctx.lineTo(a*s,b*s+l*s);ctx.lineTo(a*s+s*.025,b*s);ctx.closePath();ctx.fill();}
    for(const a of [.53,.42]){ctx.beginPath();ctx.moveTo(a*s-s*.025,s*.08+jaw);ctx.lineTo(a*s,s*.08+jaw-s*.08);ctx.lineTo(a*s+s*.025,s*.08+jaw);ctx.closePath();ctx.fill();}}
  ctx.lineWidth=s*.04;ctx.strokeStyle=edge;ctx.stroke(head);ctx.save();ctx.clip(head);ctx.beginPath();ctx.rect(-s*.5,-s*.5,s*1.4,s*.9);maFillLit(0,-s*.15,s*.45,coat);
  ctx.fillStyle=maC(belly,.92);ctx.beginPath();ctx.moveTo(s*.0,s*.04);ctx.quadraticCurveTo(s*.4,-s*.03,s*.72,-s*.01);ctx.lineTo(s*.72,s*.3);ctx.lineTo(-s*.3,s*.35);ctx.closePath();ctx.fill();
  ctx.fillStyle=maC(belly,.7);maE(s*.12,-s*.3,s*.1,s*.05,-.3);ctx.fill();ctx.fillStyle=maC(saddle,.75);maE(-s*.1,-s*.33,s*.28,s*.12,-.15);ctx.fill();maE(s*.42,-s*.15,s*.25,s*.05,-.1);ctx.fill();
  maStrands(-s*.05,-s*.1,s*.3,s*.2,coat,12,s*.08,31);if(angry){ctx.strokeStyle='rgba(40,25,25,.55)';ctx.lineWidth=s*.022;for(const k of [0,1]){ctx.beginPath();ctx.moveTo(s*(.3+k*.08),-s*.2+k*s*.02);ctx.quadraticCurveTo(s*(.38+k*.08),-s*.12,s*(.46+k*.08),-s*.17);ctx.stroke();}}ctx.restore();
  ctx.strokeStyle='#1a1214';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(s*.68,s*.07);ctx.quadraticCurveTo(s*.45,s*.1,s*.2,s*.11);ctx.stroke();
  ctx.fillStyle='#14100e';ctx.beginPath();ctx.moveTo(s*.62,-s*.1);ctx.quadraticCurveTo(s*.78,-s*.13,s*.79,-s*.04);ctx.quadraticCurveTo(s*.74,s*.02,s*.64,-s*.01);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,.55)';maE(s*.7,-s*.1,s*.03,s*.015);ctx.fill();
  ctx.fillStyle='#2a2424';ctx.beginPath();ctx.moveTo(-s*.03,-s*.19);ctx.quadraticCurveTo(s*.1,-s*.32,s*.25,-s*.22);ctx.quadraticCurveTo(s*.1,-s*.11,-s*.03,-s*.19);ctx.fill();
  maEye(s*.11,-s*.21,s*.065,alpha?'#e02818':'#e0a020',t,{seed:ph,noWhite:true,glow:angry,every:5.1});
  if(alpha){ctx.strokeStyle='#e8d0c0';ctx.lineWidth=s*.03;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.02,-s*.42);ctx.lineTo(s*.2,-s*.02);ctx.stroke();ctx.strokeStyle='rgba(140,50,50,.55)';ctx.lineWidth=s*.012;ctx.stroke();}
  ctx.fillStyle='rgba(30,20,20,.5)';for(const [a,b] of [[.5,-.01],[.55,.01],[.45,.01]]){maE(a*s,b*s,s*.012,s*.012);ctx.fill();}
  ctx.restore();ctx.restore();
  if(mv)m._pantT=now+3;}
maLook('greylupe',1.25,(m,o,s,t,mv)=>maWolf(m,o,s,t,mv,false));
maLook('lupealpha',1.3,(m,o,s,t,mv)=>maWolf(m,o,s,t,mv,true));

// Mushcap: a toadstool that walks. A glossy red cap with raised white warts, pale gills underneath, a stout cream
// stem for a body with a little face, stubby arms and feet; the cap bobs as it waddles, and when it heals glittering
// spores drift up from it.
maLook('mushcap',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,step=mv?Math.sin(t*9):0,bob=Math.abs(step)*s*.06+Math.sin(t*2+ph)*s*.02;maGround(s*1.0);
  for(const k of [-1,1]){const l=mv?Math.max(0,step*k)*s*.15:0;maBody(k*s*.32+(mv?step*k*s*.05:0),-s*.08-l,s*.22,s*.12,'#d8c8a8');}
  // stem
  const sw=s*.55,top=-s*1.25-bob;ctx.beginPath();ctx.moveTo(-sw,-s*.12);ctx.bezierCurveTo(-sw*1.1,-s*.6,-sw*.85,top+s*.2,-sw*.75,top);ctx.lineTo(sw*.75,top);ctx.bezierCurveTo(sw*.85,top+s*.2,sw*1.1,-s*.6,sw,-s*.12);ctx.quadraticCurveTo(0,s*.02,-sw,-s*.12);ctx.closePath();
  maFillLit(0,-s*.7,s*.8,'#efe2c8','#fffaf0','#a89878');ctx.strokeStyle='#7a6a50';ctx.lineWidth=s*.05;ctx.stroke();ctx.save();ctx.clip();ctx.strokeStyle='rgba(140,120,90,.16)';ctx.lineWidth=s*.02;
  for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(i*s*.15,top);ctx.quadraticCurveTo(i*s*.18,-s*.6,i*s*.17,0);ctx.stroke();}ctx.restore();
  // a ring (skirt) round the stem
  ctx.beginPath();ctx.moveTo(-sw*.82,top+s*.28);ctx.quadraticCurveTo(0,top+s*.42,sw*.82,top+s*.28);ctx.lineTo(sw*.9,top+s*.4);ctx.quadraticCurveTo(0,top+s*.58,-sw*.9,top+s*.4);ctx.closePath();ctx.fillStyle='#f6ecd8';ctx.fill();ctx.strokeStyle='#9a8a6a';ctx.lineWidth=s*.03;ctx.stroke();
  // arms
  for(const k of [-1,1]){const a=Math.sin(t*(mv?9:2)+k+ph)*.3;ctx.save();ctx.translate(k*sw*.92,-s*.72-bob);ctx.rotate(k*(.5+a));maBody(0,s*.18,s*.11,s*.22,'#e6d8bc');ctx.restore();}
  // face
  const fy=-s*.7-bob;maEye(s*.02,fy,s*.12,'#4a2a1a',t,{seed:ph});maEye(s*.34,fy-s*.01,s*.11,'#4a2a1a',t,{seed:ph});
  ctx.fillStyle='rgba(230,120,110,.45)';maE(-s*.06,fy+s*.2,s*.1,s*.05);ctx.fill();maE(s*.44,fy+s*.19,s*.09,s*.05);ctx.fill();
  ctx.fillStyle='#5a2a1a';ctx.beginPath();ctx.ellipse(s*.2,fy+s*.22,s*.06,s*.04+(m.aggroed?s*.03:0),0,0,7);ctx.fill();
  // the cap: gills underneath, then the dome
  const cy=top+s*.05,cw=s*1.32,chh=s*.95,tilt=Math.sin(t*(mv?9:1.7)+ph)*.04;ctx.save();ctx.translate(0,cy);ctx.rotate(tilt);
  maE(0,0,cw*.96,s*.2);ctx.fillStyle='#d8c6a2';ctx.fill();ctx.strokeStyle='rgba(120,90,60,.6)';ctx.lineWidth=s*.02;for(let i=0;i<22;i++){const a=Math.PI*(i/21);ctx.beginPath();ctx.moveTo(Math.cos(a)*s*.3,Math.sin(a)*s*.05);ctx.lineTo(Math.cos(a)*cw*.94,Math.sin(a)*s*.19);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(-cw,s*.02);ctx.bezierCurveTo(-cw*1.02,-chh*.9,cw*1.02,-chh*.9,cw,s*.02);ctx.quadraticCurveTo(0,s*.18,-cw,s*.02);ctx.closePath();
  maFillLit(0,-chh*.45,s*1.1,'#c4523d','#ff9a80','#6a1a14');ctx.strokeStyle='#4a1410';ctx.lineWidth=s*.055;ctx.stroke();
  ctx.save();ctx.clip();ctx.fillStyle='rgba(60,10,10,.25)';maE(0,s*.02,cw,s*.16);ctx.fill();ctx.restore();
  // warts: little raised scales, lit
  const R=seeded(19);for(const [a,b,r] of [[-.55,-.45,.17],[0,-.62,.2],[.52,-.42,.16],[-.25,-.25,.12],[.28,-.22,.11],[-.82,-.15,.09],[.82,-.12,.09],[0,-.3,.08]]){const x0=a*s,y0=b*s;
    ctx.beginPath();for(let i=0;i<7;i++){const q=i/7*6.283,rr=r*s*(.8+R()*.3);ctx.lineTo(x0+Math.cos(q)*rr,y0+Math.sin(q)*rr*.75);}ctx.closePath();maFillLit(x0,y0,r*s,'#f4ecdc','#ffffff','#b8a890');}
  ctx.save();ctx.beginPath();ctx.moveTo(-cw,s*.02);ctx.bezierCurveTo(-cw*1.02,-chh*.9,cw*1.02,-chh*.9,cw,s*.02);ctx.closePath();ctx.clip();
  const sg=ctx.createRadialGradient(LX*s*.55,-chh*.5,0,LX*s*.55,-chh*.5,s*.45);sg.addColorStop(0,'rgba(255,255,255,.5)');sg.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=sg;maE(LX*s*.55,-chh*.5,s*.5,s*.2,-.45*LX);ctx.fill();ctx.restore();
  ctx.restore();
  // healing spores rise now and then
  const hc=((t*.6+ph)%2.2);if(hc<1.2)for(let i=0;i<5;i++){const k=(hc+i*.24)%1.2/1.2,px=Math.sin(i*2.3+t)*s*.7,py=cy-chh*.6-k*s*1.6;ctx.fillStyle=`rgba(190,255,170,${(.8*(1-k)).toFixed(3)})`;maE(px,py,s*.05,s*.05);ctx.fill();}});

// Barkling: a young tree that has pulled up its roots and walks. Deep-grooved bark with knots and moss, a face in the
// wood (two hollows with green light in them and a knot for a mouth), branch arms with twigs and leaves, a crown of
// leaves on top, and root-legs that lift and plant in turn. A little bracket fungus grows on its side.
maLook('barkling',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,step=mv?t*7:0,sw=Math.sin(t*(mv?7:1.4)+ph)*.06,bark='#7a5a38';maGround(s*1.15);
  // roots (legs)
  const roots=[[-.55,-1,0],[-.2,-1,2],[.2,1,1],[.55,1,3]];for(const [rx,side,k] of roots){const lift=mv?Math.max(0,Math.sin(step+k*Math.PI/2))*s*.16:0,fx=rx*s*1.25+(mv?Math.cos(step+k*Math.PI/2)*s*.1:0);
    ctx.beginPath();ctx.moveTo(rx*s*.8-s*.13,-s*.45);ctx.quadraticCurveTo(rx*s*1.05,-s*.15-lift,fx-s*.06,-lift);ctx.lineTo(fx+s*.22*side,-lift+s*.02);ctx.quadraticCurveTo(rx*s*1.0+s*.1,-s*.2-lift,rx*s*.8+s*.13,-s*.45);ctx.closePath();
    maFillLit(rx*s,-s*.25,s*.4,k<2?maS(bark,-25):bark);ctx.strokeStyle='#2e1e10';ctx.lineWidth=s*.04;ctx.stroke();}
  ctx.save();ctx.rotate(sw);
  // trunk
  const tw=s*.72,top=-s*2.1;ctx.beginPath();ctx.moveTo(-tw*1.05,-s*.35);ctx.bezierCurveTo(-tw*.85,-s*.9,-tw*1.0,-s*1.5,-tw*.82,top);ctx.quadraticCurveTo(0,top-s*.15,tw*.82,top);ctx.bezierCurveTo(tw*1.0,-s*1.5,tw*.85,-s*.9,tw*1.05,-s*.35);ctx.quadraticCurveTo(0,-s*.22,-tw*1.05,-s*.35);ctx.closePath();
  maFillLit(-s*.1,-s*1.3,s*1.2,bark,'#b08a5a','#3a2614');ctx.strokeStyle='#2a1a0c';ctx.lineWidth=s*.05;ctx.stroke();
  ctx.save();ctx.clip();const R=seeded(53);
  // grooves in the bark, each with a lit ridge beside it
  for(let i=0;i<9;i++){const x0=-tw+i*tw*2/8+(R()-.5)*s*.1;ctx.strokeStyle='rgba(30,18,8,.75)';ctx.lineWidth=s*(.05+R()*.04);ctx.beginPath();ctx.moveTo(x0,top);
    for(let y0=top;y0<0;y0+=s*.25)ctx.lineTo(x0+Math.sin(y0/s*2.3+i)*s*.06,y0);ctx.stroke();ctx.strokeStyle='rgba(220,180,130,.3)';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(x0-LX*s*.05,top);
    for(let y0=top;y0<0;y0+=s*.25)ctx.lineTo(x0-LX*s*.05+Math.sin(y0/s*2.3+i)*s*.06,y0);ctx.stroke();}
  // a knot, and moss on the shoulder
  ctx.fillStyle='#4a3018';maE(-s*.4,-s*.75,s*.13,s*.17);ctx.fill();ctx.strokeStyle='#8a6a42';ctx.lineWidth=s*.03;maE(-s*.4,-s*.75,s*.2,s*.25);ctx.stroke();
  for(let i=0;i<16;i++){ctx.fillStyle=['#5a8a34','#6a9a3a','#4a7a2c'][i%3];maE(-tw*.9+R()*s*.6,top+s*.15+R()*s*.5,s*(.06+R()*.07),s*(.05+R()*.05));ctx.fill();}ctx.restore();
  // the face in the wood
  const fy=-s*1.5;for(const ex of [s*.02,s*.38]){ctx.fillStyle='#1a0e06';maE(ex,fy,s*.13,s*.16);ctx.fill();ctx.strokeStyle='#5a4028';ctx.lineWidth=s*.04;ctx.stroke();
    const bl=((t+ph)%5)<.15;if(!bl){maGlow(ex+s*.02,fy,s*.22,'#9aff6a',.55);ctx.fillStyle=m.aggroed?'#e8ff8a':'#a8f07a';maE(ex+s*.02,fy+s*.01,s*.055,s*.07);ctx.fill();}}
  ctx.fillStyle='#1a0e06';maE(s*.22,fy+s*.42,s*.12,s*.07+(m.aggroed?s*.05:0));ctx.fill();ctx.strokeStyle='#6a4a2a';ctx.lineWidth=s*.04;ctx.stroke();
  // bracket fungus on the side
  for(const [b,w] of [[-.9,.28],[-.75,.22]]){ctx.beginPath();ctx.moveTo(-tw*.98,b*s);ctx.quadraticCurveTo(-tw*.98-w*s,b*s-s*.05,-tw*.98-w*s*.9,b*s+s*.08);ctx.quadraticCurveTo(-tw*.98-w*s*.4,b*s+s*.12,-tw*.95,b*s+s*.1);ctx.closePath();maFillLit(-tw-w*s*.4,b*s,w*s,'#d8b878');ctx.strokeStyle='#7a5a30';ctx.lineWidth=s*.025;ctx.stroke();}
  // arms: branches with twigs and leaves
  for(const k of [-1,1]){const a=Math.sin(t*(mv?7:1.6)+ph+k)*.18+(m.aggroed?-.3:0);ctx.save();ctx.translate(k*tw*.85,-s*1.45);ctx.scale(k,1);ctx.rotate(-.5+a);
    ctx.lineCap='round';ctx.strokeStyle='#2a1a0c';ctx.lineWidth=s*.24;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*.45,-s*.05,s*.8,-s*.3);ctx.stroke();ctx.strokeStyle=bark;ctx.lineWidth=s*.17;ctx.stroke();
    ctx.strokeStyle='#5a3e22';ctx.lineWidth=s*.08;for(const [px,py,ex,ey] of [[.8,-.3,1.15,-.55],[.8,-.3,1.1,-.15],[.5,-.12,.65,-.45]]){ctx.beginPath();ctx.moveTo(px*s,py*s);ctx.lineTo(ex*s,ey*s);ctx.stroke();}
    for(const [px,py,an] of [[1.15,-.55,-.9],[1.1,-.15,.1],[.65,-.45,-1.6],[1.0,-.4,-.4]])maLeaf(px*s,py*s,s*.42,s*.15,an+Math.sin(t*3+px*5)*.15,'#5aa040');ctx.restore();}
  // the crown
  const crown=[[-.55,-2.15,.45],[.5,-2.15,.45],[0,-2.4,.55],[-.3,-2.75,.4],[.35,-2.75,.4],[0,-3.0,.32]];for(const [a,b,r] of crown){const x0=a*s,y0=b*s+Math.sin(t*1.8+a*3)*s*.03;maBody(x0,y0,r*s,r*s*.85,'#4a8a34',{lite:'#9ad060',dark:'#1e4a1a',lw:s*.03,edge:'#1a3a14'});}
  const R2=seeded(77);for(let i=0;i<16;i++){const a=R2()*6.28,d=R2(),x0=Math.cos(a)*s*.6*d,y0=-s*2.5+Math.sin(a)*s*.45*d;maLeaf(x0,y0,s*.3,s*.1,R2()*6.28+Math.sin(t*2.4+i)*.1,R2()<.5?'#6ab84e':'#4e9a3a');}
  ctx.restore();});

// Webspinner: a big woods spider. A furred abdomen with a red hourglass, a glossy head and thorax, eight legs of
// three joints each that walk in turn (four touch the ground while four step), a cluster of red eyes that glint,
// fangs that work, feelers in front, and its thread of glowing silk going up into the trees.
maLook('webspinner',1.35,(m,o,s,t,mv)=>{const ph=m.ph||0,gait=t*(mv?13:0),br=Math.sin(t*1.6+ph),col='#5a4a6a';maGround(s*1.4);
  const ax=-s*.6,ay=-s*1.15+br*s*.02,cx=s*.32,cy=-s*.8;
  // the silk thread
  ctx.strokeStyle='rgba(235,240,255,.55)';ctx.lineWidth=s*.035;ctx.beginPath();ctx.moveTo(ax-s*.55,ay+s*.15);ctx.quadraticCurveTo(ax-s*.9,ay-s*1.2,ax-s*.7,ay-s*3.2);ctx.stroke();
  ctx.strokeStyle='rgba(200,230,255,.25)';ctx.lineWidth=s*.09;ctx.stroke();
  // legs: hip on the thorax, up to the knee, down to the foot
  // legs: from the thorax, up to a high knee, down to the foot; front pairs reach forward, back pairs reach back
  const REACH=[[1.5,.6],[.95,.5],[-.55,.48],[-1.25,.58]];
  const leg=(i,side)=>{const phase=gait+i*Math.PI/2+(side>0?Math.PI:0)+(i%2?Math.PI:0),swing=mv?Math.sin(phase)*s*.16:Math.sin(t*1.2+i)*s*.015,lift=mv?Math.max(0,Math.cos(phase))*s*.16:0;
    const [rx,kh]=REACH[i],far=side<0,hx=cx+(i-1.5)*s*.09,hy=cy+s*.04,fx=cx+rx*s*1.05+swing+(far?s*.1:0),fy=(far?-s*.1:s*.05)-lift,
      kx=hx+(fx-hx)*.5+(far?s*.05:0),ky=cy-s*(kh+.42)-lift*.6+(far?s*.06:0),jx=hx+(fx-hx)*.82,jy=fy-s*.42-lift*.3;
    const c=far?'#2a2034':'#3e3250';ctx.lineCap='round';ctx.lineJoin='round';
    ctx.strokeStyle='#100a16';ctx.lineWidth=s*.13;ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(kx,ky);ctx.lineTo(jx,jy);ctx.stroke();ctx.lineWidth=s*.08;ctx.beginPath();ctx.moveTo(jx,jy);ctx.lineTo(fx,fy);ctx.stroke();
    ctx.strokeStyle=c;ctx.lineWidth=s*.085;ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(kx,ky);ctx.lineTo(jx,jy);ctx.stroke();ctx.lineWidth=s*.045;ctx.beginPath();ctx.moveTo(jx,jy);ctx.lineTo(fx,fy);ctx.stroke();
    if(!far){ctx.strokeStyle='rgba(210,190,240,.35)';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(hx,hy-s*.03);ctx.lineTo(kx,ky-s*.025);ctx.lineTo(jx,jy-s*.02);ctx.stroke();}
    // bristles on the upper leg, a pale band at each joint
    ctx.strokeStyle=far?'rgba(20,12,28,.8)':'rgba(30,20,40,.9)';ctx.lineWidth=s*.014;for(let q=1;q<5;q++){const px=hx+(kx-hx)*q/5,py=hy+(ky-hy)*q/5;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px-s*.05,py-s*.06);ctx.stroke();}
    ctx.strokeStyle=far?'#4a3e5a':'#8a7a9e';ctx.lineWidth=s*.06;for(const [px,py,qx,qy] of [[kx,ky,jx,jy],[jx,jy,fx,fy]]){const a=Math.atan2(qy-py,qx-px);ctx.beginPath();ctx.moveTo(px+Math.cos(a)*s*.03,py+Math.sin(a)*s*.03);ctx.lineTo(px+Math.cos(a)*s*.07,py+Math.sin(a)*s*.07);ctx.stroke();}};
  for(let i=0;i<4;i++)leg(i,-1);
  // abdomen: furred, with the hourglass
  maBody(ax,ay,s*.78,s*.68,col,{rot:-.15,lite:'#8a7aa0',dark:'#1e1428'});ctx.save();maE(ax,ay,s*.78,s*.68,-.15);ctx.clip();maStrands(ax,ay,s*.7,s*.6,col,40,s*.13,3);
  ctx.strokeStyle='rgba(180,160,210,.3)';ctx.lineWidth=s*.03;for(let k=-2;k<=2;k++){ctx.beginPath();ctx.ellipse(ax+s*.3,ay,s*.6,s*.6,0,2.2+k*.15,4+k*.15);ctx.stroke();}ctx.restore();
  maFur(ax,ay,s*.78,s*.68,col,14,s*.14,Math.PI*1.0,Math.PI*1.9);
  ctx.save();ctx.translate(ax-s*.05,ay-s*.05);ctx.rotate(-.15);ctx.beginPath();ctx.moveTo(-s*.16,-s*.3);ctx.lineTo(s*.16,-s*.3);ctx.lineTo(s*.03,0);ctx.lineTo(s*.16,s*.3);ctx.lineTo(-s*.16,s*.3);ctx.lineTo(-s*.03,0);ctx.closePath();
  const hg=ctx.createLinearGradient(0,-s*.3,0,s*.3);hg.addColorStop(0,'#ff5a4a');hg.addColorStop(1,'#a01a20');ctx.fillStyle=hg;ctx.fill();ctx.restore();
  maShine(ax+LX*s*.35,ay-s*.35,s*.25,.35);
  // cephalothorax
  maBody(cx,cy,s*.48,s*.38,'#3a2e46',{lite:'#8a7a9a',dark:'#140e1a'});maShine(cx+LX*s*.18,cy-s*.18,s*.16,.6);
  // feelers and fangs
  const fw=Math.sin(t*5+ph)*.2;for(const k of [0,1]){ctx.strokeStyle=k?'#4a3e58':'#2a2034';ctx.lineWidth=s*.08;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx+s*.35,cy+s*.08);ctx.quadraticCurveTo(cx+s*.65,cy-s*.15+k*s*.1+fw*s*.2,cx+s*.78,cy+s*.2+k*s*.08);ctx.stroke();}
  const fg=m.aggroed?Math.sin(t*10)*.25:Math.sin(t*1.5)*.08;for(const k of [-1,1]){ctx.save();ctx.translate(cx+s*.4,cy+s*.2+k*s*.04);ctx.rotate(.6+k*.15+fg*k);ctx.beginPath();ctx.moveTo(-s*.05,0);ctx.quadraticCurveTo(s*.05,s*.25,-s*.06,s*.3);ctx.quadraticCurveTo(s*.0,s*.15,s*.06,0);ctx.closePath();
    ctx.fillStyle='#e8dcc8';ctx.fill();ctx.strokeStyle='#4a3a30';ctx.lineWidth=s*.02;ctx.stroke();ctx.restore();}
  // the eyes: two big, six small, glossy red
  ctx.save();maGlow(cx+s*.24,cy-s*.1,s*.32,'#ff3a3a',.4);for(const [a,b,r] of [[.2,-.12,.085],[.36,-.08,.08],[.08,-.2,.05],[.28,-.24,.05],[.44,-.2,.045],[.12,-.03,.04],[.46,.02,.04],[.0,-.1,.035]]){
    const g=ctx.createRadialGradient(cx+a*s+LX*r*s*.3,cy+b*s-r*s*.3,0,cx+a*s,cy+b*s,r*s);g.addColorStop(0,'#ff9a8a');g.addColorStop(.5,'#d01a20');g.addColorStop(1,'#3a0408');ctx.fillStyle=g;maE(cx+a*s,cy+b*s,r*s,r*s);ctx.fill();}ctx.restore();
  ctx.fillStyle='rgba(255,255,255,.85)';for(const [a,b,r] of [[.2,-.12,.085],[.36,-.08,.08]]){maE(cx+a*s+LX*r*s*.35,cy+b*s-r*s*.35,r*s*.3,r*s*.3);ctx.fill();}
  for(let i=0;i<4;i++)leg(i,1);});
