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
function maLeg(hx,hy,kx,ky,fx,fy,w,col){ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=maS(col,-80);ctx.lineWidth=w*1.45+.4;ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(kx,ky);ctx.lineTo(fx,fy);ctx.stroke();
  ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();ctx.strokeStyle=maC('#ffffff',.25);ctx.lineWidth=w*.35;ctx.beginPath();ctx.moveTo(hx+LX*w*.2,hy);ctx.lineTo(kx+LX*w*.2,ky);ctx.stroke();}
// a soft halo of light round a glowing eye or spot (a gradient, much cheaper than a blur)
function maGlow(x,y,r,col,a){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,maC(col,a??.55));g.addColorStop(1,maC(col,0));ctx.fillStyle=g;maE(x,y,r,r);ctx.fill();}
// a soft contact shade under the body
function maGround(r){const g=ctx.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(0,0,0,.32)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;maE(0,1,r,r*.38);ctx.fill();}

// size match (v2.3.373, user: "the new monsters look smaller"): each drawing measured against the old one it replaced
// (area of the visible picture at the same scale); the ones that came out smaller are scaled up to match
const MA_K={sproutling:1.1,hopper:1.15,hopperchief:1.25,mossbug:1.3,puffcap:1.26,dewdrop:1.3,thornling:1.06,greylupe:1.12,lupealpha:1,mushcap:1,barkling:1,webspinner:1.31,turnipsprite:1,mudpuddle:1,cropweevil:1,reedsnapper:1,grandscarecrow:1.03,pebblet:1,gustwisp:1.92,ridgeram:1.1,hornback:1.07,screebeetle:1.01,fluffwool:1.05,burrowmole:1.12,bumblewing:1.3,thistlehog:1.06,woolhorn:1.05,pinesprite:1,timberboar:1.18,hollowowl:1,ridgebruin:1.1,antlerking:1,glowworm:1.26,cavebat:1.12,shriekcap:1.03,stonecrab:1.08,crystalmite:1.39,gloomcap:1,gloomking:1,deepshade:1.57,cavetroll:1.16,dunejackal:1,scarab:1.34,scarabqueen:1.16,cactoid:1.12,wraith:1.2,miragewisp:1.66,gravehound:1.01,bonearcher:1.38,emberimp:1.38,ashgolem:1.43,warlord:1.35,rimestalker:1.01,iceimp:1.36,frostmatron:1.14,glacierbeetle:1.1,frostwisp:1.71,snowhulk:1.4,bogling:1.63,fenlurker:1.45,marshwisp:2.1,rotcap:1.09,miregolem:1.31,bogmantis:1.7,mirematriarch:1.29,sheafling:1,fieldvole:1.66,amberbeetle:1.46,harvestwisp:1.73,harvestmatron:1.03,applesprite:1.03,orchardbee:1.9,barkhound:1.49,cidertoad:1.18,gnarledelder:1,briarling:1.17,galemoth:2.4,hedgeboar:1.38,windsprite:2.33,bramblewarden:1.03,reedling:1.64,marshleech:1.6,firenewt:1.83,bogmussel:1.18,marshhag:1.29,mistwisp:1.8,reedfrog:1.58,valestag:1.43,lanternmoth:1.82,mistmother:1.31,mossnewt:1.92,brookotter:1.58,pebblecrab:1.35,glenpixie:2.44,glenkeeper:0.95,thornrat:1.75,mirebloom:1.58,bramblelupe:1.73,thornstonegolem:1.33,gnarlroot:0.85,cragling:1.75,cliffgoat:1.5,cragkestrel:2.0,stormwisp:1.77,skyclaw:0.94,claygolem:1.35,canyonvulture:1.62,redscorpion:1.47,quartzwraith:1.5,canyontyrant:0.93,ashcrawler:1.5,cinderlizard:1.5,emberhusker:1.52,ashwraith:1.5,ashcolossus:1.02,relicrat:1.61,ivycreeper:1.58,stonesentry:1.62,relicmimic:1.8,fallenpaladin:1.14,rustmite:1.6,slaghound:1.72,quarrygolem:1.37,lostminer:1.5,rustforeman:0.91,vineviper:1.26,howlerape:1.43,bloomtrap:1.4,jadetoad:1.67,orchidra:1.08,tidecrab:1.3,seagull:2.35,kelpling:1.7,tidepoolslime:1.47,reefmatriarch:1.15,shardling:1.22,prismmoth:1.9,geodetortoise:1.33,glasslynx:1.48,geodecolossus:1.1,grottoeel:1.06,pearlclam:1.24,driftwisp:2.1,coralguard:1.35,inkcrawler:1.19,sirenwisp:1.5,grottoeel2:1.75,rimedrake:1.77,frostyeti:1.35,tuskwalrus:1.39,frostbeak:1.64,hrimfang:1.3,abysscrab:1.25,drownedknight:1.55,abysswisp:1.95,leviathan:1.3,gloamstag:1.68,duskweaver:1.28,nightdryad:1.5,duskpanther:1.47,hollowking:1.4,saltwing:2.05,driftgolem:1.32,coralsiren:1.35,reefstalker:1.62,barnaclebrute:1.32,krakenmatron:1.1,moorlantern:1.5,barrowhound:1.65,bogwight:1.6,gallowsraven:1.85,barrowqueen:1.34,gravecrawler:1.42,bonewarden:2.0,barrowshade:1.55,cinderling:1.82,magmahound:1.86,obsidiangolem:1.31,flamewraith:1.55,salamander:1.75,pyretitan:1.3,cinderwyrm:1.4,souleater:1.88,barrowknight:1.72,tombweaver:1.25,paleregent:1.3,thunderhawk:1.9,stormelemental:1.35,skygriffin:1.47,peakgiant:1.49,voltaris:1.4,emberbat:1.95,lavaslug:1.85,basaltcrawler:1.75,magmaelemental:1.33,moltenknight:1.58,ashrevenant:1.5,hellimp:1.97,ignarok:1.35,starshard:1.5,voidstalker:1.85,meteorgolem:1.35,astralserpent:1.25,astrael:1.25,thornmother:1.45,dunetyrant:1.1,rimeheart:1.22}; // (v2.3.558) the small flyers raised to read at game size: bee, moths, gull, kestrel, tern, raven, wisps; (v2.3.559) the long low ones too: leech, deep eel, fen lurker, basalt crawler
// wrap a drawing: face the right way, keep the light on the screen's left, turn white when hit
function maLook(id,shR,draw){const K=MA_K[id]||1,fn=function(m,o){const {x,y,f}=o,F=f<0?-1:1;shadow(x,y,o.s*shR*K);
    const run=()=>{ctx.save();ctx.translate(x,y);ctx.scale(F*K,K);const LX0=LX;LX=-F;try{draw(m,o,o.s,o.t,!!o.mv);}finally{LX=LX0;ctx.restore();}};
    if(!o.flash||typeof mrCanvas!=='function')return run();
    // hit flash: the drawing turned white for a blink (as every monster does)
    const main=ctx,T=main.getTransform(),k=Math.max(.5,Math.min(3,Math.hypot(T.a,T.b)||1)),s=o.s,W=Math.ceil(s*7*K+90),H=Math.ceil(s*7*K+100),ox=W/2,oy=Math.round(H*.78),pw=Math.ceil(W*k),ph=Math.ceil(H*k);
    const c=mrCanvas('c',pw,ph),g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,pw,ph);g.setTransform(k,0,0,k,(ox-x)*k,(oy-y)*k);
    ctx=g;try{run();}finally{ctx=main;}g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,255,255,.88)';g.fillRect(0,0,pw,ph);g.globalCompositeOperation='source-over';
    main.drawImage(c,0,0,pw,ph,x-ox,y-oy,pw/k,ph/k);};
  fn._hand=1;fn._mr=1;MOB_LOOKS[id]=fn;} // _mr: lit and finished here already, js/mobrender.js leaves it as it is

// an ice crystal: a faceted prism with a light and a dark face, a shine, and a twinkle now and then
function maCrystal(x,y,h,w,a,t,seed){ctx.save();ctx.translate(x,y);ctx.rotate(a);
  ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(-w,-h*.75);ctx.lineTo(0,-h);ctx.lineTo(0,0);ctx.closePath();ctx.fillStyle='rgba(225,245,255,.92)';ctx.fill();
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h);ctx.lineTo(w,-h*.75);ctx.lineTo(w,0);ctx.closePath();ctx.fillStyle='rgba(120,190,235,.88)';ctx.fill();
  ctx.strokeStyle='#3a6a90';ctx.lineWidth=Math.max(.5,w*.18);ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(-w,-h*.75);ctx.lineTo(0,-h);ctx.lineTo(w,-h*.75);ctx.lineTo(w,0);ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(-w*.7,-h*.65,w*.3,h*.5);
  const tw=Math.max(0,Math.sin(t*1.6+seed*1.9))**10;if(tw>.05){ctx.strokeStyle=`rgba(255,255,255,${tw.toFixed(3)})`;ctx.lineWidth=Math.max(.5,w*.2);ctx.beginPath();ctx.moveTo(0,-h-w*1.4);ctx.lineTo(0,-h+w*1.4);ctx.moveTo(-w*1.4,-h);ctx.lineTo(w*1.4,-h);ctx.stroke();}ctx.restore();}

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
function maWolf(m,o,s,t,mv,alpha,v){v=v||{};const ph=m.ph||0,run=t*(mv?10:0),br=Math.sin(t*(mv?6:1.6)+ph),angry=alpha||!!m.aggroed;
  const coat=v.coat||(alpha?'#5e6472':'#8e949f'),saddle=v.saddle||(alpha?'#30343e':'#5a5f69'),belly=v.belly||(alpha?'#a29e94':'#e4ddcd'),dk=maS(coat,-38),edge=maS(coat,-90),bob=mv?Math.abs(Math.sin(run))*s*.07:0;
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
  const g2=ctx.createLinearGradient(0,-s*.85,0,-s*.55);g2.addColorStop(0,'rgba(10,12,20,0)');g2.addColorStop(1,'rgba(10,12,20,.25)');ctx.fillStyle=g2;ctx.fillRect(-s*1.4,-s*.85,s*2.6,s*.35);
  // undead: the hide torn open over the ribs, a sick green light inside
  if(v.undead){const hx0=-s*.05,hy0=-s*.98,tear=new Path2D();tear.moveTo(hx0-s*.42,hy0);for(let i=0;i<=8;i++){const a=Math.PI+i/8*Math.PI,r=(i%2?.9:1.05);tear.lineTo(hx0+Math.cos(a)*s*.42*r,hy0+Math.sin(a)*s*.2*r);}for(let i=0;i<=8;i++){const a=i/8*Math.PI,r=(i%2?.88:1.04);tear.lineTo(hx0+Math.cos(a)*s*.42*r,hy0+Math.sin(a)*s*.18*r);}tear.closePath();
    ctx.fillStyle='#120e12';ctx.fill(tear);ctx.save();ctx.clip(tear);maGlow(hx0,hy0,s*.4,'#60ff90',.35);ctx.lineCap='round';for(let i=0;i<5;i++){const x=hx0-s*.32+i*s*.16;ctx.strokeStyle='#3a3428';ctx.lineWidth=s*.08;ctx.beginPath();ctx.moveTo(x+s*.04,hy0-s*.24);ctx.quadraticCurveTo(x-s*.06,hy0,x+s*.03,hy0+s*.24);ctx.stroke();ctx.strokeStyle='#e8e0c8';ctx.lineWidth=s*.05;ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=s*.015;ctx.stroke();}ctx.restore();
    ctx.strokeStyle='#2a2228';ctx.lineWidth=s*.03;ctx.stroke(tear);ctx.fillStyle='rgba(90,20,30,.5)';for(const [x,y] of [[-.4,-.9],[.3,-1.05],[-.7,-1.1]]){maE(x*s,y*s,s*.05,s*.03);ctx.fill();}}
  ctx.restore();
  if(v.ice){for(let i=0;i<6;i++){const x=-s*.75+i*s*.24,y=-s*1.27-(i/5)*s*.06+(i>3?-s*.02:0);maCrystal(x,y+s*.04,s*(.22+(i%3)*.08+(i>1&&i<4?.08:0)),s*.07,-.35+i*.06,t,i+3);}}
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
  for(const k of [1,0]){ctx.save();ctx.translate(-s*.1-k*s*.14,-s*.3);ctx.rotate(-.12-k*.15+earB+(k?0:tw2));if(v.ear)ctx.scale(v.ear*.8,v.ear);const ear=new Path2D();ear.moveTo(-s*.14,s*.02);ear.quadraticCurveTo(-s*.1,-s*.3,-s*.01,-s*.48);ear.quadraticCurveTo(s*.1,-s*.28,s*.14,s*.02);ear.closePath();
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
  maEye(s*.11,-s*.21,s*.065,v.eye||(alpha?'#e02818':'#e0a020'),t,{seed:ph,noWhite:true,glow:angry||v.undead,every:5.1});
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

/* =============== Willowmere Farms =============== */

// Turnip Sprite: a turnip that pulled itself out of the field. A round white root flushing to purple at the shoulders,
// fine growth rings and root hairs, a thin tap-root tail, crumbs of soil still on it, and a top of broad ruffled leaves
// with pale veins that bounce as it hops on two root-feet.
maLook('turnipsprite',.85,(m,o,s,t,mv)=>{const ph=m.ph||0,c=mv?(t*8)%(Math.PI*2):0,air=mv?Math.max(0,Math.sin(c)):0,land=mv?Math.max(0,-Math.sin(c)):0,lift=air*s*.4,sq=1-land*.12;
  maGround(s*(.85-air*.25));
  // root feet
  for(const k of [-1,1]){ctx.strokeStyle='#b8a888';ctx.lineWidth=s*.1;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(k*s*.22,-s*.3-lift);ctx.quadraticCurveTo(k*s*.3,-s*.12-lift*.5,k*s*.38+(mv?Math.sin(c+k)*s*.08:0),-air*s*.15);ctx.stroke();}
  ctx.save();ctx.translate(0,-lift);ctx.scale(1/sq,sq);
  const by=-s*.95,bulb=new Path2D();bulb.moveTo(0,-s*.12);bulb.bezierCurveTo(s*.22,-s*.18,s*.95,-s*.45,s*.9,by-s*.05);bulb.bezierCurveTo(s*.86,by-s*.62,s*.3,by-s*.78,0,by-s*.76);
  bulb.bezierCurveTo(-s*.3,by-s*.78,-s*.86,by-s*.62,-s*.9,by-s*.05);bulb.bezierCurveTo(-s*.95,-s*.45,-s*.22,-s*.18,0,-s*.12);bulb.closePath();
  // tap root
  ctx.strokeStyle='#c8b898';ctx.lineWidth=s*.07;ctx.beginPath();ctx.moveTo(0,-s*.2);ctx.quadraticCurveTo(s*.05,-s*.02,-s*.08+Math.sin(t*3+ph)*s*.04,s*.12);ctx.stroke();
  ctx.lineWidth=s*.05;ctx.strokeStyle='#6a4a2c';ctx.stroke(bulb);ctx.save();ctx.clip(bulb);ctx.beginPath();ctx.rect(-s,-s*2,s*2,s*2);maFillLit(0,by,s*.95,'#f2ecf2','#ffffff','#b8acb8');
  // the purple shoulder, soft-edged
  let g=ctx.createLinearGradient(0,by-s*.8,0,by+s*.1);g.addColorStop(0,'#7a3a92');g.addColorStop(.45,'#a860b8');g.addColorStop(1,'rgba(200,140,210,0)');ctx.fillStyle=g;ctx.fillRect(-s,by-s*.9,s*2,s*1.1);
  ctx.strokeStyle='rgba(120,90,110,.25)';ctx.lineWidth=s*.02;for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(0,by+s*.15+i*s*.17,s*(.9-i*.17),s*.08,0,.15,Math.PI-.15);ctx.stroke();}
  const R=seeded(5);ctx.fillStyle='rgba(90,60,35,.75)';for(let i=0;i<9;i++){maE((R()-.5)*s*1.2,-s*.25-R()*s*.45,s*(.03+R()*.04),s*(.02+R()*.03));ctx.fill();}
  maShine(LX*s*.42,by-s*.35,s*.3,.6);ctx.restore();
  // root hairs
  ctx.strokeStyle='rgba(150,130,100,.8)';ctx.lineWidth=s*.02;for(const [a,b,dx] of [[-.6,-.4,-.18],[.62,-.38,.18],[-.35,-.22,-.12],[.4,-.2,.14]]){ctx.beginPath();ctx.moveTo(a*s,b*s);ctx.quadraticCurveTo(a*s+dx*s,b*s+s*.04,a*s+dx*s*1.5,b*s+s*.12);ctx.stroke();}
  // face
  const fy=by+s*.12;maEye(s*.08,fy,s*.14,'#3a2a3a',t,{seed:ph});maEye(s*.48,fy-s*.02,s*.12,'#3a2a3a',t,{seed:ph});
  ctx.fillStyle='rgba(240,120,150,.5)';maE(-s*.08,fy+s*.22,s*.11,s*.06);ctx.fill();maE(s*.62,fy+s*.2,s*.09,s*.05);ctx.fill();
  ctx.fillStyle='#5a2a3a';maE(s*.3,fy+s*.27,s*.06,m.aggroed?s*.07:s*.035);ctx.fill();
  // leaves: ruffled, with veins
  const lw=Math.sin(t*2.4+ph)*.12+(mv?Math.sin(c)*.25:0),top=by-s*.74;
  const leaf=(ang,len,w,col)=>{ctx.save();ctx.translate(0,top);ctx.rotate(ang+lw);ctx.beginPath();ctx.moveTo(0,0);
      for(let i=0;i<=8;i++){const k=i/8,r=w*Math.sin(Math.PI*Math.min(1,k*1.15))*(i%2?1:.82);ctx.lineTo(r,-len*k);}for(let i=8;i>=0;i--){const k=i/8,r=w*Math.sin(Math.PI*Math.min(1,k*1.15))*(i%2?.82:1);ctx.lineTo(-r,-len*k);}ctx.closePath();
      const lg=ctx.createLinearGradient(-w,0,w,0);lg.addColorStop(0,maS(col,LX<0?35:-35));lg.addColorStop(1,maS(col,LX<0?-35:35));ctx.fillStyle=lg;ctx.fill();ctx.strokeStyle=maS(col,-70);ctx.lineWidth=s*.025;ctx.stroke();
      ctx.strokeStyle='rgba(220,240,190,.6)';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-len*.9);ctx.stroke();ctx.lineWidth=s*.012;for(let i=1;i<5;i++){ctx.beginPath();ctx.moveTo(0,-len*i/5.5);ctx.lineTo(w*.6,-len*i/5.5-len*.07);ctx.moveTo(0,-len*i/5.5);ctx.lineTo(-w*.6,-len*i/5.5-len*.07);ctx.stroke();}
      ctx.restore();};
  leaf(-.85,s*1.15,s*.22,'#447e30');leaf(.8,s*1.1,s*.21,'#447e30');leaf(-.38,s*1.45,s*.25,'#5aa040');leaf(.35,s*1.35,s*.24,'#62a846');leaf(0,s*1.55,s*.22,'#6ab44c');
  ctx.fillStyle='#7a3a92';maE(0,top+s*.02,s*.14,s*.07);ctx.fill();
  ctx.restore();
  // soil crumbs fall when it lands
  if(mv&&land>.6){ctx.fillStyle='rgba(90,60,35,.8)';for(const k of [-1,1]){maE(k*s*.5,-s*.08,s*.05,s*.04);ctx.fill();}}});

// Mudpuddle: a heap of living mud. Wet and glossy, it slumps and spreads as it moves; bubbles swell, shine and pop on
// it; bits of straw, a pebble and a leaf are stuck in it; a darker wet stain spreads round it; two pale eyes peer out
// and a mouth gulps.
maLook('mudpuddle',1.2,(m,o,s,t,mv)=>{const ph=m.ph||0,w=Math.sin(t*(mv?7:2.2)+ph),w2=Math.sin(t*(mv?5:1.6)+ph+1);
  // the wet stain on the ground
  ctx.fillStyle='rgba(50,34,20,.35)';maE(-s*.05,s*.02,s*1.45,s*.4);ctx.fill();ctx.fillStyle='rgba(200,220,240,.12)';maE(-s*.35,-s*.02,s*.5,s*.08);ctx.fill();
  maGround(s*1.2);
  const H=s*(1.0+w*.06),Wd=s*(1.2-w*.06),body=new Path2D();body.moveTo(-Wd*1.1,0);body.bezierCurveTo(-Wd*1.15,-H*.4,-Wd*.85,-H*.85+w2*s*.05,-Wd*.3,-H*.95);
  body.bezierCurveTo(-Wd*.05,-H*1.05,Wd*.25,-H*.9,Wd*.45,-H*.95-w2*s*.04);body.bezierCurveTo(Wd*.95,-H*.85,Wd*1.15,-H*.4,Wd*1.12,0);
  body.bezierCurveTo(Wd*.85,s*.08,Wd*.5,-s*.02,Wd*.2,s*.06);body.bezierCurveTo(-Wd*.2,s*.0,-Wd*.6,s*.08,-Wd*1.1,0);body.closePath();
  ctx.lineWidth=s*.05;ctx.strokeStyle='#2a1a0c';ctx.stroke(body);ctx.save();ctx.clip(body);ctx.beginPath();ctx.rect(-s*1.6,-s*1.4,s*3.2,s*1.6);maFillLit(-s*.1,-s*.6,s*1.2,'#6e5034','#a8845a','#2e1e10');
  // lumps and folds
  for(const [a,b,r] of [[-.6,-.35,.35],[.15,-.55,.4],[.7,-.3,.3],[-.2,-.15,.3]]){const g=ctx.createRadialGradient(a*s+LX*r*s*.4,b*s-r*s*.4,0,a*s,b*s,r*s);g.addColorStop(0,'rgba(190,150,100,.35)');g.addColorStop(.6,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(20,10,0,.25)');ctx.fillStyle=g;maE(a*s,b*s,r*s,r*s*.8);ctx.fill();}
  // stuck in it: straw, a pebble, a leaf
  ctx.strokeStyle='#d8b860';ctx.lineWidth=s*.035;for(const [a,b,an] of [[-.85,-.45,-.5],[-.55,-.7,-.2],[.75,-.2,.4]]){ctx.beginPath();ctx.moveTo(a*s,b*s);ctx.lineTo(a*s+Math.cos(an)*s*.35,b*s+Math.sin(an)*s*.35);ctx.stroke();}
  maBody(-s*.4,-s*.18,s*.12,s*.09,'#8a8a88',{lw:s*.02});maLeaf(s*.55,-s*.35,s*.32,s*.11,2.6,'#a8902c');
  // wet gloss
  ctx.fillStyle='rgba(255,250,235,.55)';maE(LX*s*.4,-s*.75+w2*s*.03,s*.3,s*.06,LX*.25);ctx.fill();ctx.fillStyle='rgba(255,250,235,.35)';maE(LX*s*.65,-s*.5,s*.1,s*.04,LX*.6);ctx.fill();ctx.restore();
  // bubbles: swell, shine, pop
  for(let k=0;k<3;k++){const p=((t*.45+k*.37+ph*.1)%1),bx=s*(-.55+k*.5),bb=-H*(.8+.1*Math.sin(k*2))+s*.05;
    if(p<.8){const r=s*(.04+p*.13);ctx.beginPath();ctx.arc(bx,bb-r*.6,r,Math.PI,0);ctx.closePath();ctx.fillStyle='#7a5a3a';ctx.fill();ctx.strokeStyle='#3a2410';ctx.lineWidth=s*.02;ctx.stroke();ctx.fillStyle='rgba(255,250,235,.7)';maE(bx+LX*r*.35,bb-r*1.05,r*.25,r*.15);ctx.fill();}
    else{const q=(p-.8)/.2;ctx.strokeStyle=`rgba(60,40,20,${(1-q).toFixed(2)})`;ctx.lineWidth=s*.025;maE(bx,bb,s*(.12+q*.15),s*(.05+q*.04));ctx.stroke();ctx.fillStyle=`rgba(110,80,50,${(1-q).toFixed(2)})`;for(const d of [-1,1]){maE(bx+d*s*(.1+q*.2),bb-s*q*.3+q*q*s*.3,s*.03,s*.03);ctx.fill();}}}
  // eyes and mouth
  const ey=-H*.62;for(const [ex,r] of [[s*.1,s*.15],[s*.48,s*.13]]){ctx.fillStyle='rgba(30,18,8,.5)';maE(ex,ey+r*.2,r*1.3,r*1.1);ctx.fill();maEye(ex,ey,r,'#5a3a1a',t,{seed:ph,white:'#efe6d0',lid:'#2a1a0c'});}
  const gulp=m.aggroed?.6+.4*Math.sin(t*6):Math.max(0,Math.sin(t*1.3+ph))*.4;ctx.fillStyle='#1e1008';maE(s*.32,ey+s*.38,s*.16,s*.03+gulp*s*.08);ctx.fill();
  // a lump drips off it as it moves
  if(mv){const p=(t*1.5)%1;ctx.fillStyle='#5a3e26';maE(-Wd*1.0-p*s*.2,-s*.15+p*p*s*.18,s*.08*(1-p*.3),s*.06);ctx.fill();}});

// Crop Weevil: a grain weevil the size of a dog. Glossy amber wing-cases with rows of grooves and pits and a fine
// sheen, a rounded thorax, a long curved snout with tiny jaws at its tip, elbowed feelers with clubbed ends coming from
// the snout, six jointed legs with hooked feet, and a stolen ear of wheat it nibbles.
maLook('cropweevil',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,wk=t*(mv?13:0),col='#a8803a',dk='#4a3416';maGround(s*1.05);
  const leg=(hx,k,side)=>{const p=wk+k*2.1+(side>0?Math.PI:0),sw=mv?Math.sin(p)*s*.15:0,lift=mv?Math.max(0,Math.cos(p))*s*.12:0,dir=k-1,y0=side>0?s*.05:-s*.04;
    const kx=hx+dir*s*.28+sw*.4,ky=-s*.52-lift+y0,fx=hx+dir*s*.5+sw,fy=-lift+y0,c=side>0?'#6a4a20':'#3e2a12';maLeg(hx,-s*.42,kx,ky,fx,fy-s*.04,s*(side>0?.045:.038),c);
    ctx.strokeStyle=c;ctx.lineWidth=s*.035;ctx.beginPath();ctx.moveTo(fx,fy-s*.04);ctx.lineTo(fx+dir*s*.05+s*.04,fy);ctx.stroke();};
  for(let k=0;k<3;k++)leg(-s*.4+k*s*.4,k,-1);
  // wing-cases
  const ex=-s*.3,ey=-s*.78,el=new Path2D();el.ellipse(ex,ey,s*.82,s*.55,-.08,0,7);ctx.lineWidth=s*.05;ctx.strokeStyle='#2a1a08';ctx.stroke(el);ctx.save();ctx.clip(el);ctx.beginPath();ctx.rect(-s*1.3,-s*1.5,s*2,s*1.3);maFillLit(ex,ey,s*.8,col,'#f0d08a','#3a2408');
  ctx.strokeStyle='rgba(60,36,10,.55)';ctx.lineWidth=s*.022;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.ellipse(ex+s*.12,ey+i*s*.02,s*.95,s*(.12+Math.abs(i)*.11),-.08,Math.PI*.95,Math.PI*1.95+(i>0?.2:0));ctx.stroke();}
  const R=seeded(13);ctx.fillStyle='rgba(50,30,8,.45)';for(let i=0;i<38;i++){maE(ex+(R()-.5)*s*1.5,ey+(R()-.5)*s*.9,s*.018,s*.018);ctx.fill();}
  ctx.strokeStyle='rgba(30,18,4,.7)';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(ex-s*.85,ey+s*.05);ctx.quadraticCurveTo(ex,ey-s*.12,ex+s*.75,ey-s*.05);ctx.stroke();
  const sh=ctx.createLinearGradient(ex-s*.6,ey-s*.5,ex+s*.2,ey);sh.addColorStop(0,'rgba(255,255,240,0)');sh.addColorStop(.5,'rgba(255,255,240,.35)');sh.addColorStop(1,'rgba(255,255,240,0)');ctx.fillStyle=sh;maE(ex-s*.2,ey-s*.3,s*.6,s*.14,-.25);ctx.fill();ctx.restore();
  // thorax and head
  maBody(s*.52,-s*.75,s*.32,s*.33,maS(col,-25),{lite:'#d8b06a',dark:'#2a1a06'});ctx.fillStyle='rgba(40,24,6,.4)';for(let i=0;i<10;i++){maE(s*.52+(R()-.5)*s*.4,-s*.75+(R()-.5)*s*.4,s*.02,s*.02);ctx.fill();}
  const hx=s*.86,hy=-s*.72,nod=Math.sin(t*(m.aggroed?9:3)+ph)*.08;ctx.save();ctx.translate(hx,hy);ctx.rotate(nod);maBody(0,0,s*.2,s*.19,maS(col,-35));
  // the snout
  const sn=new Path2D();sn.moveTo(s*.05,-s*.12);sn.quadraticCurveTo(s*.5,-s*.12,s*.68,s*.28);sn.lineTo(s*.6,s*.32);sn.quadraticCurveTo(s*.42,s*.04,s*.05,s*.1);sn.closePath();
  ctx.fillStyle=maS(col,-30);ctx.fill(sn);ctx.strokeStyle='#2a1a08';ctx.lineWidth=s*.03;ctx.stroke(sn);ctx.strokeStyle='rgba(255,230,170,.5)';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(s*.12,-s*.08);ctx.quadraticCurveTo(s*.45,-s*.08,s*.6,s*.22);ctx.stroke();
  const jw=Math.abs(Math.sin(t*(m.aggroed?14:5)))*.4;ctx.strokeStyle='#1a1004';ctx.lineWidth=s*.025;for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(s*.64,s*.3);ctx.lineTo(s*.66+k*s*.05*jw,s*.38);ctx.stroke();}
  // a wheat ear it is eating
  ctx.save();ctx.translate(s*.66,s*.36);ctx.rotate(.5+Math.sin(t*2+ph)*.05);ctx.strokeStyle='#c8a050';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.5,s*.1);ctx.stroke();
  for(let i=0;i<5;i++)for(const k of [-1,1]){ctx.fillStyle=i%2?'#e8c870':'#d8b458';maE(s*(.12+i*.08),k*s*.04+s*.02,s*.05,s*.025,k*.5);ctx.fill();}ctx.restore();
  // elbowed, clubbed feelers
  const fe=Math.sin(t*4+ph)*.15;ctx.strokeStyle='#3a2810';ctx.lineWidth=s*.025;for(const k of [0,1]){ctx.beginPath();ctx.moveTo(s*.38,s*.0);ctx.lineTo(s*.42+k*s*.06,-s*.32+fe*s*.2);ctx.lineTo(s*.65+k*s*.06,-s*.42+fe*s*.15);ctx.stroke();ctx.fillStyle='#4a3414';maE(s*.68+k*s*.06,-s*.43+fe*s*.15,s*.05,s*.035,-.3);ctx.fill();}
  maEye(s*.05,-s*.04,s*.07,'#1a1008',t,{seed:ph,noWhite:true});ctx.restore();
  for(let k=0;k<3;k++)leg(-s*.32+k*s*.4,k,1);});

// Reed Snapper: a snapping turtle from the river reeds. A high shell of ridged plates with three knobbled keels, green
// with algae and moss, reeds and a little cattail growing from it; a heavy head with a hooked beak, wrinkled scaly skin,
// a yellow eye with a dark bar; thick clawed legs that plod, and a spiked tail. When it means to bite it stretches its
// neck and snaps.
maLook('reedsnapper',1.25,(m,o,s,t,mv)=>{const ph=m.ph||0,wk=t*(mv?6:0),skin='#6a7458',dk='#3a4230';maGround(s*1.3);
  const legC=(lx,p,c)=>{const sw=mv?Math.sin(wk+p)*s*.14:0,lift=mv?Math.max(0,Math.cos(wk+p))*s*.08:0,fx=lx+sw,fy=-lift;
    const L=new Path2D();L.moveTo(lx-s*.2,-s*.42);L.quadraticCurveTo(lx-s*.3,-s*.2,fx-s*.2,fy-s*.02);L.lineTo(fx+s*.24,fy-s*.02);L.quadraticCurveTo(lx+s*.28,-s*.2,lx+s*.2,-s*.42);L.closePath();
    ctx.lineWidth=s*.04;ctx.strokeStyle='#1e2414';ctx.stroke(L);ctx.save();ctx.clip(L);ctx.beginPath();ctx.rect(lx-s*.5,-s*.5,s,s*.6);maFillLit(lx,-s*.25,s*.3,c);
    ctx.strokeStyle='rgba(20,26,12,.45)';ctx.lineWidth=s*.015;for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(lx+sw*(i/4),-s*.36+i*s*.09,s*.2,.4,Math.PI-.4);ctx.stroke();}ctx.restore();
    ctx.fillStyle='#e0d8b8';ctx.strokeStyle='#4a4430';ctx.lineWidth=s*.012;for(let i=0;i<3;i++){const x0=fx-s*.06+i*s*.12;ctx.beginPath();ctx.moveTo(x0,fy-s*.03);ctx.quadraticCurveTo(x0+s*.08,fy-s*.02,x0+s*.1,fy+s*.04);ctx.lineTo(x0+s*.05,fy+s*.0);ctx.closePath();ctx.fill();ctx.stroke();}};
  legC(-s*.55,Math.PI,dk);legC(s*.6,0,dk);
  // tail with a row of spikes
  ctx.beginPath();ctx.moveTo(-s*.95,-s*.42);ctx.quadraticCurveTo(-s*1.4,-s*.4+Math.sin(t*2+ph)*s*.05,-s*1.6,-s*.15);ctx.quadraticCurveTo(-s*1.3,-s*.25,-s*.95,-s*.22);ctx.closePath();maFillLit(-s*1.25,-s*.3,s*.35,skin);
  ctx.fillStyle=dk;for(let i=0;i<3;i++){const x0=-s*(1.05+i*.16),y0=-s*(.4-i*.07);ctx.beginPath();ctx.moveTo(x0-s*.05,y0);ctx.lineTo(x0,y0-s*.1);ctx.lineTo(x0+s*.05,y0);ctx.fill();}
  // neck and head (stretches out to snap)
  const snapT=m.aggroed?((t*1.1+ph)%1.6):9,stretch=snapT<.35?Math.sin(snapT/.35*Math.PI):0,bite=snapT<.35?Math.abs(Math.sin(snapT/.35*Math.PI*2)):Math.max(0,Math.sin(t*.8+ph))*.15;
  const hx=s*(1.15+stretch*.45),hy=-s*.62+Math.sin(t*1.8+ph)*s*.03-stretch*s*.05;ctx.beginPath();ctx.moveTo(s*.6,-s*.75);ctx.quadraticCurveTo(hx-s*.25,hy-s*.25,hx-s*.1,hy-s*.2);ctx.lineTo(hx-s*.1,hy+s*.18);ctx.quadraticCurveTo(hx-s*.4,hy+s*.25,s*.6,-s*.3);ctx.closePath();maFillLit(hx-s*.4,hy,s*.4,skin);
  ctx.strokeStyle='rgba(40,46,28,.5)';ctx.lineWidth=s*.02;for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(s*.75+i*s*.1*(1+stretch*.5),hy+s*.02,s*.2,-1.2,1.2);ctx.stroke();}
  ctx.save();ctx.translate(hx,hy);const head=new Path2D();head.moveTo(-s*.18,-s*.2);head.quadraticCurveTo(s*.15,-s*.32,s*.35,-s*.12);head.quadraticCurveTo(s*.47,-s*.04,s*.42,s*.06);head.lineTo(s*.02,s*.04);head.quadraticCurveTo(-s*.15,s*.12,-s*.2,s*.0);head.closePath();
  // lower jaw
  ctx.save();ctx.rotate(bite*.5);ctx.beginPath();ctx.moveTo(-s*.15,s*.02);ctx.lineTo(s*.34,s*.06);ctx.quadraticCurveTo(s*.3,s*.2,s*.05,s*.2);ctx.quadraticCurveTo(-s*.15,s*.18,-s*.15,s*.02);ctx.closePath();maFillLit(s*.1,s*.12,s*.25,maS(skin,15));ctx.strokeStyle=dk;ctx.lineWidth=s*.025;ctx.stroke();ctx.restore();
  if(bite>.2){ctx.fillStyle='#8a3a3a';ctx.beginPath();ctx.moveTo(s*.02,s*.04);ctx.lineTo(s*.36,s*.06);ctx.lineTo(Math.cos(bite*.5)*s*.3,Math.sin(bite*.5)*s*.3);ctx.closePath();ctx.fill();}
  ctx.lineWidth=s*.035;ctx.strokeStyle='#22281a';ctx.stroke(head);ctx.save();ctx.clip(head);ctx.beginPath();ctx.rect(-s*.3,-s*.4,s*.8,s*.5);maFillLit(s*.05,-s*.1,s*.35,skin);
  ctx.fillStyle='rgba(30,36,20,.3)';const R=seeded(29);for(let i=0;i<14;i++){maE(-s*.15+R()*s*.45,-s*.25+R()*s*.25,s*.03,s*.025);ctx.fill();}ctx.restore();
  // hooked beak
  ctx.beginPath();ctx.moveTo(s*.22,-s*.18);ctx.quadraticCurveTo(s*.48,-s*.14,s*.47,s*.1);ctx.lineTo(s*.38,s*.04);ctx.quadraticCurveTo(s*.32,-s*.06,s*.2,-s*.05);ctx.closePath();const bg=ctx.createLinearGradient(s*.2,-s*.2,s*.47,s*.1);bg.addColorStop(0,'#5a5a44');bg.addColorStop(1,'#22261a');ctx.fillStyle=bg;ctx.fill();
  maEye(s*.08,-s*.12,s*.065,'#e0c030',t,{seed:ph,noWhite:true,slit:true});ctx.strokeStyle='rgba(20,20,10,.7)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(s*.02,-s*.12);ctx.lineTo(s*.14,-s*.12);ctx.stroke();
  ctx.restore();
  // the shell
  const sx=-s*.1,shell=new Path2D();shell.moveTo(-s*1.12,-s*.3);shell.bezierCurveTo(-s*1.15,-s*1.25,s*.95,-s*1.3,s*.95,-s*.3);shell.quadraticCurveTo(sx,-s*.12,-s*1.12,-s*.3);shell.closePath();
  ctx.lineWidth=s*.05;ctx.strokeStyle='#1e2a16';ctx.stroke(shell);ctx.save();ctx.clip(shell);ctx.beginPath();ctx.rect(-s*1.3,-s*1.4,s*2.4,s*1.2);maFillLit(sx,-s*.75,s*1.05,'#4a7a5a','#9ac08a','#1a3020');
  // plates: three rows, each with a raised knob on the keel
  ctx.strokeStyle='rgba(20,34,20,.75)';ctx.lineWidth=s*.03;for(const [a,b] of [[-.55,-.95],[0,-1.02],[.5,-.92]]){ctx.beginPath();ctx.moveTo(a*s-s*.28,b*s+s*.05);ctx.lineTo(a*s,b*s-s*.08);ctx.lineTo(a*s+s*.28,b*s+s*.05);ctx.lineTo(a*s+s*.25,b*s+s*.38);ctx.lineTo(a*s-s*.25,b*s+s*.38);ctx.closePath();ctx.stroke();
    maBody(a*s,b*s+s*.03,s*.09,s*.07,'#5a8a64',{lw:s*.02});}
  for(let i=0;i<7;i++){const x0=-s*1.0+i*s*.32;ctx.beginPath();ctx.moveTo(x0,-s*.3);ctx.lineTo(x0+s*.05,-s*.55);ctx.stroke();}
  ctx.strokeStyle='rgba(30,50,30,.5)';ctx.lineWidth=s*.012;for(let i=0;i<20;i++){const a=R()*Math.PI,r=s*(.3+R()*.6);ctx.beginPath();ctx.arc(sx,-s*.4,r,Math.PI+a*.3,Math.PI+a*.3+.25);ctx.stroke();}
  for(let i=0;i<14;i++){ctx.fillStyle=['rgba(120,160,70,.55)','rgba(90,130,50,.5)'][i%2];maE(-s*.9+R()*s*1.6,-s*(.6+R()*.5),s*(.06+R()*.08),s*(.04+R()*.04));ctx.fill();}
  ctx.fillStyle='rgba(255,255,255,.2)';maE(LX*s*.4,-s*1.0,s*.35,s*.1,-.3*LX);ctx.fill();ctx.restore();
  ctx.fillStyle='#c8b888';ctx.beginPath();ctx.moveTo(-s*1.12,-s*.3);ctx.quadraticCurveTo(sx,-s*.12,s*.95,-s*.3);ctx.quadraticCurveTo(sx,-s*.02,-s*1.12,-s*.3);ctx.fill();
  // reeds and a cattail growing from it
  for(const [a,b,h,lean] of [[-.4,-1.0,1.0,-.15],[-.1,-1.08,1.35,.08],[.25,-1.04,.95,.2],[-.65,-.9,.7,-.3]]){const sw=Math.sin(t*1.8+a*4+ph)*s*.08;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a*s,b*s);ctx.quadraticCurveTo(a*s+lean*s*.4+sw*.5,b*s-h*s*.5,a*s+lean*s*.8+sw,b*s-h*s);
    ctx.strokeStyle='#2e3e18';ctx.lineWidth=s*.11;ctx.stroke();ctx.strokeStyle='#8a9a3a';ctx.lineWidth=s*.07;ctx.stroke();ctx.strokeStyle='rgba(240,240,180,.55)';ctx.lineWidth=s*.02;ctx.stroke();}
  {const sw=Math.sin(t*1.8-.4+ph)*s*.08,cx=-s*.1+.08*s*.8+sw,cy=-s*1.08-s*1.35;ctx.fillStyle='#6a4a2a';ctx.beginPath();ctx.roundRect(cx-s*.06,cy+s*.06,s*.12,s*.3,s*.06);ctx.fill();ctx.strokeStyle='#3a2a14';ctx.lineWidth=s*.02;ctx.stroke();}
  legC(-s*.42,0,skin);legC(s*.72,Math.PI,skin);});

// Grand Scarecrow: the scarecrow of the old field, risen. A tall straw man hung on its weathered post: a patched
// purple coat with big stitches, a rope belt, straw bursting from its cuffs, collar and hem; a sack head with seams, a
// jagged stitched grin and two hollow eyes burning orange; a wide floppy hat with a red band and a torn brim, with
// a crow perched on it. It hops along on its post when it moves; straw drifts down from it.
maLook('grandscarecrow',.95,(m,o,s,t,mv)=>{const ph=m.ph||0,hop=mv?Math.abs(Math.sin(t*5)):0,sw=Math.sin(t*(mv?5:1.3)+ph)*.05,straw='#e0c060',coat='#6a4a8a';
  maGround(s*.9*(1-hop*.3));ctx.save();ctx.translate(0,-hop*s*.35);ctx.rotate(sw);
  // the post and crossbar, with wood grain
  const wood=(x,y,w,h)=>{ctx.beginPath();ctx.rect(x,y,w,h);maFillLit(x+w/2,y+h/2,Math.max(w,h)*.6,'#7a5a3a','#a88458','#3a2814');ctx.strokeStyle='#2a1c0c';ctx.lineWidth=s*.02;ctx.strokeRect(x,y,w,h);
    ctx.strokeStyle='rgba(40,25,10,.5)';ctx.lineWidth=s*.01;for(let i=1;i<3;i++){ctx.beginPath();if(h>w){ctx.moveTo(x+w*i/3,y);ctx.lineTo(x+w*i/3+s*.01,y+h);}else{ctx.moveTo(x,y+h*i/3);ctx.lineTo(x+w,y+h*i/3);}ctx.stroke();}};
  wood(-s*.07,-s*2.35,s*.14,s*2.35);wood(-s*1.15,-s*1.8,s*2.3,s*.13);
  // straw out of the sleeves
  const tuft=(x,y,dir,n,len)=>{for(let i=0;i<n;i++){const a=dir+(i-n/2)*.13+Math.sin(t*2.2+i+ph)*.06,l=len*(.7+((i*7)%5)/10);ctx.strokeStyle=i%3?straw:'#b89038';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);ctx.stroke();}};
  tuft(-s*1.08,-s*1.6,Math.PI,9,s*.35);tuft(s*1.08,-s*1.6,0,9,s*.35);
  // coat: arms along the bar, then the body
  for(const k of [-1,1]){const arm=new Path2D();arm.moveTo(k*s*.3,-s*1.92);arm.lineTo(k*s*1.08,-s*1.86);arm.lineTo(k*s*1.12,-s*1.42);arm.lineTo(k*s*.96,-s*1.47);arm.lineTo(k*s*.88,-s*1.38);arm.lineTo(k*s*.3,-s*1.48);arm.closePath();
    ctx.save();ctx.clip(arm);ctx.beginPath();ctx.rect(-s*1.3,-s*2.1,s*2.6,s*.8);maFillLit(k*s*.7,-s*1.7,s*.6,coat);ctx.fillStyle='rgba(20,10,30,.3)';ctx.fillRect(-s*1.3,-s*1.55,s*2.6,s*.2);ctx.restore();ctx.strokeStyle='#2a1a3a';ctx.lineWidth=s*.025;ctx.stroke(arm);}
  const body=new Path2D();body.moveTo(-s*.45,-s*1.95);body.lineTo(s*.45,-s*1.95);body.lineTo(s*.58,-s*.82);body.lineTo(s*.42,-s*.88);body.lineTo(s*.3,-s*.78);body.lineTo(s*.12,-s*.86);body.lineTo(-s*.05,-s*.76);body.lineTo(-s*.25,-s*.86);body.lineTo(-s*.42,-s*.78);body.lineTo(-s*.58,-s*.82);body.closePath();
  tuft(-s*.2,-s*.85,Math.PI/2,12,s*.38);tuft(s*.25,-s*.84,Math.PI/2,10,s*.34);
  ctx.save();ctx.clip(body);ctx.beginPath();ctx.rect(-s*.7,-s*2.1,s*1.4,s*1.4);maFillLit(0,-s*1.4,s*.8,coat);
  // patches with stitches
  for(const [x0,y0,w,h,c] of [[-s*.35,-s*1.55,s*.28,s*.25,'#8a6a3a'],[s*.12,-s*1.2,s*.3,s*.22,'#4a6a8a']]){ctx.fillStyle=c;ctx.fillRect(x0,y0,w,h);ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=s*.015;ctx.strokeRect(x0,y0,w,h);ctx.strokeStyle='#e8dcb8';ctx.lineWidth=s*.015;
    for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(x0+w*i/4.5,y0-s*.025);ctx.lineTo(x0+w*i/4.5+s*.02,y0+s*.025);ctx.stroke();ctx.beginPath();ctx.moveTo(x0+w*i/4.5,y0+h-s*.025);ctx.lineTo(x0+w*i/4.5+s*.02,y0+h+s*.025);ctx.stroke();}}
  ctx.fillStyle='rgba(0,0,0,.3)';for(let i=0;i<3;i++){maE(s*.02,-s*(1.75-i*.25),s*.035,s*.035);ctx.fill();}ctx.restore();ctx.strokeStyle='#2a1a3a';ctx.lineWidth=s*.03;ctx.stroke(body);
  // rope belt
  ctx.strokeStyle='#a88a50';ctx.lineWidth=s*.07;ctx.beginPath();ctx.moveTo(-s*.52,-s*1.08);ctx.lineTo(s*.52,-s*1.08);ctx.stroke();ctx.strokeStyle='#6a5028';ctx.lineWidth=s*.015;for(let i=0;i<10;i++){ctx.beginPath();ctx.moveTo(-s*.5+i*s*.1,-s*1.11);ctx.lineTo(-s*.46+i*s*.1,-s*1.05);ctx.stroke();}
  ctx.strokeStyle='#a88a50';ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(s*.15,-s*1.08);ctx.quadraticCurveTo(s*.2,-s*.9,s*.12+Math.sin(t*2+ph)*s*.03,-s*.78);ctx.stroke();
  // straw collar
  tuft(0,-s*1.98,-Math.PI/2-.9,7,s*.22);tuft(0,-s*1.98,-Math.PI/2+.9,7,s*.22);
  // the sack head
  const hy=-s*2.3,head=new Path2D();head.ellipse(0,hy,s*.45,s*.43,0,0,7);ctx.lineWidth=s*.03;ctx.strokeStyle='#4a3a22';ctx.stroke(head);ctx.save();ctx.clip(head);ctx.beginPath();ctx.rect(-s*.5,hy-s*.5,s,s);maFillLit(0,hy,s*.45,'#d8c8a0','#f4e8c8','#8a7a58');
  ctx.strokeStyle='rgba(120,100,60,.35)';ctx.lineWidth=s*.008;for(let i=-6;i<=6;i++){ctx.beginPath();ctx.moveTo(i*s*.07,hy-s*.5);ctx.lineTo(i*s*.07+s*.02,hy+s*.5);ctx.stroke();ctx.beginPath();ctx.moveTo(-s*.5,hy+i*s*.07);ctx.lineTo(s*.5,hy+i*s*.07);ctx.stroke();}
  ctx.strokeStyle='#5a4a2a';ctx.lineWidth=s*.02;ctx.setLineDash([s*.05,s*.04]);ctx.beginPath();ctx.moveTo(-s*.08,hy-s*.43);ctx.quadraticCurveTo(-s*.02,hy,-s*.1,hy+s*.43);ctx.stroke();ctx.setLineDash([]);ctx.restore();
  // hollow eyes with fire in them
  const fl=.75+.25*Math.sin(t*9+ph)*Math.sin(t*5.3);for(const ex of [s*-.05,s*.22]){const ey=hy-s*.06;ctx.fillStyle='#1a0e06';ctx.beginPath();ctx.moveTo(ex-s*.1,ey+s*.05);ctx.lineTo(ex,ey-s*.09);ctx.lineTo(ex+s*.1,ey+s*.05);ctx.closePath();ctx.fill();
    maGlow(ex,ey,s*.28,'#ff8a20',.45*fl);ctx.fillStyle=`rgba(255,${150+60*fl|0},40,1)`;ctx.beginPath();ctx.moveTo(ex-s*.045,ey+s*.03);ctx.quadraticCurveTo(ex,ey-s*.08*fl,ex+s*.045,ey+s*.03);ctx.closePath();ctx.fill();}
  // stitched grin
  const gy=hy+s*.17,open=m.aggroed?.5+.5*Math.sin(t*4):0;ctx.fillStyle='#1a0e06';ctx.beginPath();ctx.moveTo(-s*.25,gy);for(let i=0;i<=6;i++)ctx.lineTo(-s*.25+i*s*.085,gy+(i%2?s*(.05+.04*open):-s*.01));for(let i=6;i>=0;i--)ctx.lineTo(-s*.25+i*s*.085,gy+(i%2?-s*.0:s*(.02+.06*open)));ctx.closePath();ctx.fill();
  ctx.strokeStyle='#2a1a0c';ctx.lineWidth=s*.018;for(let i=0;i<7;i++){ctx.beginPath();ctx.moveTo(-s*.25+i*s*.085,gy-s*.05);ctx.lineTo(-s*.25+i*s*.085,gy+s*.08+open*s*.04);ctx.stroke();}
  // the hat, with a torn brim and a red band
  const hat=new Path2D();hat.moveTo(-s*.88,hy-s*.32);hat.quadraticCurveTo(-s*.5,hy-s*.45,-s*.38,hy-s*.42);hat.quadraticCurveTo(-s*.35,hy-s*1.0,s*.05,hy-s*1.08);hat.quadraticCurveTo(s*.38,hy-s*.95,s*.4,hy-s*.42);
  hat.quadraticCurveTo(s*.6,hy-s*.45,s*.92,hy-s*.28);hat.lineTo(s*.78,hy-s*.26);hat.lineTo(s*.7,hy-s*.2);hat.lineTo(s*.55,hy-s*.27);hat.quadraticCurveTo(0,hy-s*.22,-s*.7,hy-s*.25);hat.lineTo(-s*.78,hy-s*.2);hat.closePath();
  ctx.save();ctx.clip(hat);ctx.beginPath();ctx.rect(-s,hy-s*1.2,s*2,s);maFillLit(0,hy-s*.6,s*.7,'#5a4a3a','#8a7458','#22180e');ctx.fillStyle='#b83a2a';ctx.beginPath();ctx.moveTo(-s*.4,hy-s*.42);ctx.quadraticCurveTo(0,hy-s*.38,s*.4,hy-s*.42);ctx.lineTo(s*.39,hy-s*.56);ctx.quadraticCurveTo(0,hy-s*.52,-s*.39,hy-s*.56);ctx.closePath();ctx.fill();
  ctx.fillStyle='#1a120a';maE(s*.15,hy-s*.8,s*.05,s*.04);ctx.fill();ctx.restore();ctx.strokeStyle='#1a120a';ctx.lineWidth=s*.025;ctx.stroke(hat);tuft(-s*.6,hy-s*.28,2.2,5,s*.18);
  // the crow on the brim
  const cx=s*.62,cy=hy-s*.34,fl2=m.aggroed||mv?Math.sin(t*14):0,peck=((t*.7+ph)%3)<.2;ctx.save();ctx.translate(cx,cy);
  ctx.fillStyle='#16141c';maE(0,-s*.12,s*.14,s*.1,-.3);ctx.fill();maE(s*.12,-s*.22+(peck?s*.05:0),s*.08,s*.07);ctx.fill();
  ctx.beginPath();ctx.moveTo(-s*.1,-s*.1);ctx.lineTo(-s*.28,-s*.04);ctx.lineTo(-s*.12,-s*.03);ctx.fill();
  ctx.save();ctx.translate(-s*.02,-s*.15);ctx.rotate(-.4-fl2*.7);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-s*.12,-s*.18,-s*.22,-s*.06);ctx.quadraticCurveTo(-s*.12,0,0,0);ctx.fillStyle='#24222e';ctx.fill();ctx.restore();
  ctx.fillStyle='#c8a030';ctx.beginPath();ctx.moveTo(s*.18,-s*.23+(peck?s*.05:0));ctx.lineTo(s*.28,-s*.2+(peck?s*.07:0));ctx.lineTo(s*.18,-s*.19+(peck?s*.05:0));ctx.fill();
  ctx.fillStyle='#f0e040';maE(s*.14,-s*.24+(peck?s*.05:0),s*.018,s*.018);ctx.fill();ctx.strokeStyle='#c8a030';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(-s*.02,-s*.04);ctx.lineTo(-s*.02,s*.02);ctx.moveTo(s*.04,-s*.04);ctx.lineTo(s*.04,s*.02);ctx.stroke();ctx.restore();
  ctx.restore();
  // straw drifting down
  for(let i=0;i<3;i++){const p=((t*.35+i*.33+ph*.1)%1),x0=Math.sin(i*2.1+p*5)*s*.7+s*(i-1)*.4,y0=-s*1.6+p*s*1.6;ctx.strokeStyle=`rgba(224,192,96,${(1-p).toFixed(2)})`;ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+Math.cos(p*9+i)*s*.12,y0+Math.sin(p*9+i)*s*.05);ctx.stroke();}});

/* =============== Windwhistle Heights =============== */

// Pebblet: a little living stone. A chunk of grey granite cut into lit and shaded faces, flecked with mica that
// glints, cracked, patched with pale lichen and a cap of moss; two pebble feet that toddle, pebble fists, and eyes that
// glow from a crack.
maLook('pebblet',.95,(m,o,s,t,mv)=>{const ph=m.ph||0,step=mv?Math.sin(t*10):0,bob=Math.abs(step)*s*.06;maGround(s*.95);
  for(const k of [-1,1]){const l=mv?Math.max(0,step*k)*s*.12:0;maBody(k*s*.42,-s*.14-l,s*.26,s*.16,'#8a8478',{lw:s*.04});}
  ctx.save();ctx.translate(0,-bob);const by=-s*.9;
  // faces of the stone, each lit by which way it looks
  const P=[[-.95,.3],[-.82,-.45],[-.22,-.88],[.58,-.72],[1.0,.05],[.62,.66],[-.55,.66]].map(([a,b])=>[a*s,by+b*s]),C=[-.05*s,by-.02*s];
  const base='#a49c8e';for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],nx=(a[0]+b[0])/2-C[0],ny=(a[1]+b[1])/2-C[1],lit=(-nx*LX*-1*0+(-LX*nx)*.5-ny*.6)/(Math.hypot(nx,ny)||1);
    ctx.beginPath();ctx.moveTo(C[0]+(a[0]-C[0])*.45,C[1]+(a[1]-C[1])*.45);ctx.lineTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(C[0]+(b[0]-C[0])*.45,C[1]+(b[1]-C[1])*.45);ctx.closePath();
    ctx.fillStyle=maS(base,Math.round(lit*45));ctx.fill();ctx.strokeStyle=maS(base,Math.round(lit*45)-12);ctx.lineWidth=s*.015;ctx.stroke();}
  ctx.beginPath();P.forEach((p,i)=>{const q=[C[0]+(p[0]-C[0])*.45,C[1]+(p[1]-C[1])*.45];i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);});ctx.closePath();maFillLit(C[0],C[1],s*.45,base);
  ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.strokeStyle='#3e3a32';ctx.lineWidth=s*.05;ctx.lineJoin='round';ctx.stroke();
  // grain, mica glints, a crack
  const R=seeded(61);ctx.save();ctx.clip();for(let i=0;i<40;i++){ctx.fillStyle=R()<.5?'rgba(40,36,30,.35)':'rgba(255,255,250,.3)';maE((R()-.5)*s*1.8,by+(R()-.5)*s*1.3,s*.022,s*.018);ctx.fill();}
  for(let i=0;i<5;i++){const tw=Math.max(0,Math.sin(t*3+i*1.7+ph));if(tw>.7){const gx=(R()-.5)*s*1.4,gy=by+(R()-.6)*s*1.0,k=(tw-.7)/.3;ctx.strokeStyle=`rgba(255,255,255,${k.toFixed(2)})`;ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(gx-s*.06,gy);ctx.lineTo(gx+s*.06,gy);ctx.moveTo(gx,gy-s*.06);ctx.lineTo(gx,gy+s*.06);ctx.stroke();}else R(),R();}
  ctx.strokeStyle='#2a2620';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(s*.55,by-s*.62);ctx.lineTo(s*.42,by-s*.35);ctx.lineTo(s*.5,by-s*.15);ctx.lineTo(s*.38,by+s*.1);ctx.stroke();
  // lichen
  for(const [a,b,r] of [[-.6,.25,.14],[.55,.35,.1],[-.75,-.15,.08]]){ctx.fillStyle='rgba(200,206,120,.75)';for(let q=0;q<6;q++){maE(a*s+Math.cos(q)*r*s*.6,by+b*s+Math.sin(q)*r*s*.45,r*s*.45,r*s*.35);ctx.fill();}}
  ctx.restore();
  // moss cap
  for(let i=0;i<9;i++){const a=-.55+i*.14;ctx.fillStyle=['#5a8a3a','#6a9a44','#4a7a30'][i%3];maE(s*(a-.15),by-s*(.78-Math.abs(i-4)*.025)+Math.sin(i*2)*s*.03,s*.13,s*.09);ctx.fill();}
  // the eyes, in a crack
  ctx.fillStyle='#1a1610';ctx.beginPath();ctx.moveTo(-s*.08,by-s*.08);ctx.lineTo(s*.62,by-s*.14);ctx.lineTo(s*.6,by+s*.02);ctx.lineTo(-s*.06,by+s*.06);ctx.closePath();ctx.fill();
  for(const ex of [s*.12,s*.44]){if(((t+ph)%4.6)<.12)continue;maGlow(ex,by-s*.03,s*.18,'#ffc860',.45);ctx.fillStyle='#ffe0a0';maE(ex,by-s*.03,s*.06,s*.045);ctx.fill();}
  // pebble fists
  for(const k of [-1,1]){const sw=Math.sin(t*(mv?10:2)+k*1.5+ph)*s*.06;maBody(k*s*1.0+sw,by+s*.35,s*.18,s*.15,'#958d80',{lw:s*.035});}
  ctx.restore();});

// Gust Wisp: a little whirlwind with a mind of its own. Ribbons of air wind round and round it (you see the near side
// bright and the far side faint), dry leaves and seeds are caught spinning in it, a soft pale heart holds a face, streaks
// of wind trail behind, and the grass dust whirls under it.
maLook('gustwisp',.6,(m,o,s,t,mv)=>{const ph=m.ph||0,b=Math.sin(t*2.6+ph)*s*.18,cy=-s*1.55+b;
  // the dust whirl on the ground
  ctx.strokeStyle='rgba(220,210,180,.35)';ctx.lineWidth=s*.04;for(let k=0;k<2;k++){const a=t*5+k*3;maE(0,-s*.02,s*(.45+k*.2),s*(.12+k*.05));ctx.setLineDash([s*.2,s*.15]);ctx.lineDashOffset=-a*s*.3;ctx.stroke();}ctx.setLineDash([]);
  // the funnel: ribbons on a slanted ring, far half first and faint, then the heart, then the near half bright
  const ring=(near)=>{for(let k=0;k<4;k++){const ry=s*(.24+k*.05),rx=s*(.95-k*.18)+Math.sin(t*3+k)*s*.05,yy=cy+s*(k-1.5)*.32,spin=t*(3+k*.7)+k*1.3;
      ctx.lineCap='round';ctx.lineWidth=s*(.16-k*.025);for(let q=0;q<2;q++){const a0=spin+q*Math.PI,a1=a0+2.2;const mid=Math.sin((a0+a1)/2);if((mid>0)!==near)continue;
        ctx.strokeStyle=near?`rgba(245,252,255,${(.75-k*.1).toFixed(2)})`:`rgba(200,225,235,${(.3-k*.04).toFixed(2)})`;ctx.beginPath();ctx.ellipse(0,yy,rx,ry,-.12,a0,a1);ctx.stroke();}}};
  ring(false);
  let g=ctx.createRadialGradient(LX*s*.12,cy-s*.12,0,0,cy,s*.5);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.6,'rgba(216,238,240,.85)');g.addColorStop(1,'rgba(160,200,210,0)');ctx.fillStyle=g;maE(0,cy,s*.55,s*.52);ctx.fill();
  maEye(s*.0,cy-s*.04,s*.11,'#3a7a9a',t,{seed:ph});maEye(s*.3,cy-s*.05,s*.1,'#3a7a9a',t,{seed:ph});ctx.strokeStyle='#3a6a80';ctx.lineWidth=s*.04;ctx.beginPath();ctx.arc(s*.15,cy+s*.1,s*.07,.3,Math.PI-.3);ctx.stroke();
  // leaves and seeds caught in it
  for(let i=0;i<4;i++){const a=t*(4+i*.6)+i*1.6,rx=s*(.75-i*.08),yy=cy+s*(i-1.5)*.3,x0=Math.cos(a)*rx,y0=yy+Math.sin(a)*s*.2;if(Math.sin(a)<0)continue;
    if(i%2)maLeaf(x0,y0,s*.22,s*.08,a*2,i===1?'#c89a3a':'#9aa83a');else{ctx.strokeStyle='rgba(240,236,220,.9)';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+Math.cos(a*3)*s*.1,y0-s*.08);ctx.stroke();ctx.fillStyle='#8a6a40';maE(x0,y0,s*.025,s*.02);ctx.fill();}}
  ring(true);
  // streaks of wind trailing behind
  ctx.lineCap='round';for(let k=0;k<3;k++){const p=(t*1.5+k*.33+ph*.1)%1;ctx.strokeStyle=`rgba(255,255,255,${((1-p)*.55).toFixed(2)})`;ctx.lineWidth=s*.06;ctx.beginPath();
    const yy=cy+(k-1)*s*.38,x0=-s*(1+p*1.4);ctx.moveTo(x0,yy);ctx.quadraticCurveTo(x0-s*.3,yy-s*.12,x0-s*.6,yy+s*.02);ctx.stroke();}});

// Ridge Ram: a wild mountain ram. A thick coat of cream wool in curls, slim dark legs with split hooves, a long
// brown face with a pale muzzle, a golden eye with the bar-shaped pupil of a goat, ears out to the side, and great
// spiral horns with ridged rings. It trots; when it means to charge it lowers its head and paws the ground.
// Old Hornback: the old leader, larger, with massive scarred horns tipped with gold, a long beard and a bell on a collar.
function maRam(m,o,s,t,mv,lead,v){v=v||{};const ph=m.ph||0,run=t*(mv?10:0),angry=!!m.aggroed,paw=angry&&!mv?Math.max(0,Math.sin(t*7)):0,wool=v.wool||(lead?'#d6ccb6':'#ece4d2'),face=v.face||(lead?'#5a4434':'#6a5040'),edge='#4a3e30';
  maGround(s*1.2);const bob=mv?Math.abs(Math.sin(run))*s*.06:0;ctx.save();ctx.translate(0,-bob);
  const leg=(lx,p,c,front)=>{const sw=mv?Math.sin(run+p):0,lift=mv?Math.max(0,Math.cos(run+p))*s*.14:(front&&p===0?paw*s*.12:0),kx=lx+sw*s*.12+(front?0:-s*.06),ky=-s*.38-lift*.5,fx=lx+sw*s*.28+(front&&p===0?paw*s*.08:0),fy=bob-lift;
    ctx.lineCap='round';ctx.strokeStyle='#1e1812';ctx.lineWidth=s*.14;ctx.beginPath();ctx.moveTo(lx,-s*.7);ctx.lineTo(kx,ky);ctx.lineTo(fx,fy-s*.06);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.1;ctx.stroke();
    ctx.fillStyle='#2a221a';ctx.beginPath();ctx.moveTo(fx-s*.07,fy-s*.08);ctx.lineTo(fx+s*.08,fy-s*.08);ctx.lineTo(fx+s*.1,fy);ctx.lineTo(fx-s*.08,fy);ctx.closePath();ctx.fill();ctx.strokeStyle='#8a7a68';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(fx+s*.01,fy-s*.07);ctx.lineTo(fx+s*.01,fy);ctx.stroke();};
  leg(s*.5,Math.PI,'#3a3028',true);leg(-s*.6,0,'#3a3028',false);
  // the woolly body: a cloud of curls
  const lumps=[[-.62,-.98,.42],[-.2,-1.12,.45],[.25,-1.1,.44],[.62,-1.0,.38],[-.55,-.7,.38],[-.05,-.7,.42],[.45,-.72,.38],[-.88,-.88,.28]];
  for(const [a,b,r] of lumps){ctx.fillStyle=maS(wool,-90);maE(a*s,b*s,r*s+s*.03,r*s*.9+s*.03);ctx.fill();}
  for(const [a,b,r] of lumps)maBody(a*s,b*s,r*s,r*s*.9,wool,{line:false,lite:'#fffdf6',dark:maS(wool,-55)});
  const R=seeded(lead?83:71);ctx.lineCap='round';for(let i=0;i<46;i++){const [a,b,r]=lumps[i%lumps.length],q=R()*6.28,d=R()*.8,x0=a*s+Math.cos(q)*r*s*d,y0=b*s+Math.sin(q)*r*s*.85*d,rr=s*(.05+R()*.04);
    ctx.strokeStyle=y0<-s*1.0?'rgba(255,255,255,.55)':maC(maS(wool,-60),.55);ctx.lineWidth=s*.02;ctx.beginPath();ctx.arc(x0,y0,rr,R()*6,R()*6+3.6);ctx.stroke();}
  // tail
  maBody(-s*1.05,-s*1.0+Math.sin(t*4+ph)*s*.02,s*.13,s*.1,wool,{line:false});
  leg(-s*.45,Math.PI,face,false);leg(s*.62,0,face,true);
  // head
  const low=angry?s*.28:0,hx=s*.98,hy=-s*1.15+low+(mv?Math.sin(run*2)*s*.03:0),tilt=angry?.5:Math.sin(t*.6+ph)*.05;
  ctx.save();ctx.translate(hx,hy);ctx.rotate(tilt);
  // far horn
  const horn=(ox,oy,sc,col,dkc)=>{const c=[ox,oy],r0=s*.36*sc,turns=1.8,N=34,pts=[];for(let i=0;i<=N;i++){const th=i/N*turns*Math.PI,a=-Math.PI/2-th,r=r0*(1-th/(Math.PI*2.5)),w=s*(.17*sc)*(1-th/(turns*Math.PI)*.82);pts.push([c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r,a,w]);}
    ctx.beginPath();pts.forEach((p,i)=>{const x=p[0]+Math.cos(p[2])*p[3]/2,y=p[1]+Math.sin(p[2])*p[3]/2;i?ctx.lineTo(x,y):ctx.moveTo(x,y);});for(let i=N;i>=0;i--){const p=pts[i];ctx.lineTo(p[0]-Math.cos(p[2])*p[3]/2,p[1]-Math.sin(p[2])*p[3]/2);}ctx.closePath();
    const g=ctx.createLinearGradient(c[0]-r0,c[1]-r0,c[0]+r0,c[1]+r0);g.addColorStop(0,maS(col,40));g.addColorStop(1,dkc);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#3a3020';ctx.lineWidth=s*.025;ctx.stroke();
    ctx.strokeStyle='rgba(60,48,30,.55)';ctx.lineWidth=s*.014;for(let i=1;i<N;i+=1){const p=pts[i];ctx.beginPath();ctx.moveTo(p[0]+Math.cos(p[2])*p[3]*.48,p[1]+Math.sin(p[2])*p[3]*.48);ctx.lineTo(p[0]-Math.cos(p[2])*p[3]*.48,p[1]-Math.sin(p[2])*p[3]*.48);ctx.stroke();}
    if(lead){const p=pts[N];maBody(p[0],p[1],s*.07,s*.07,'#e8c25a',{lw:s*.02});ctx.strokeStyle='rgba(40,30,20,.7)';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(pts[8][0]-s*.05,pts[8][1]);ctx.lineTo(pts[10][0]+s*.04,pts[10][1]+s*.03);ctx.stroke();}};
  const hs=lead?1.35:1;horn(-s*.12,-s*.05,hs*.92,lead?'#a89878':'#b0a084','#5a4a34');
  // face: long, with a pale muzzle
  const fc=new Path2D();fc.moveTo(-s*.28,-s*.28);fc.quadraticCurveTo(s*.05,-s*.4,s*.28,-s*.12);fc.quadraticCurveTo(s*.5,s*.15,s*.48,s*.32);fc.quadraticCurveTo(s*.38,s*.45,s*.22,s*.38);fc.quadraticCurveTo(-s*.15,s*.25,-s*.3,s*.02);fc.closePath();
  ctx.lineWidth=s*.035;ctx.strokeStyle='#1e1610';ctx.stroke(fc);ctx.save();ctx.clip(fc);ctx.beginPath();ctx.rect(-s*.4,-s*.5,s,s);maFillLit(0,-s*.05,s*.45,face);ctx.fillStyle='rgba(235,220,200,.85)';maE(s*.4,s*.3,s*.16,s*.12,.5);ctx.fill();
  ctx.strokeStyle='rgba(30,20,12,.35)';ctx.lineWidth=s*.012;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(-s*.2+i*s*.08,-s*.25+i*s*.04);ctx.lineTo(-s*.1+i*s*.08,s*.1+i*s*.04);ctx.stroke();}ctx.restore();
  ctx.fillStyle='#2a1a14';maE(s*.44,s*.25,s*.03,s*.02,.6);ctx.fill();ctx.strokeStyle='#2a1a14';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(s*.42,s*.33);ctx.quadraticCurveTo(s*.36,s*.37,s*.3,s*.34);ctx.stroke();
  // ear
  ctx.save();ctx.translate(-s*.12,-s*.12);ctx.rotate(.4+Math.sin(t*2+ph)*.1);maBody(-s*.18,0,s*.2,s*.07,face,{lw:s*.02});ctx.fillStyle='#c8a090';maE(-s*.2,0,s*.12,s*.035);ctx.fill();ctx.restore();
  // the eye: gold, with a bar pupil
  {const ex=s*.1,ey=-s*.15;if(((t+ph)%5.3)<.12){ctx.strokeStyle='#1a120c';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(ex-s*.07,ey);ctx.lineTo(ex+s*.07,ey);ctx.stroke();}
   else{const g=ctx.createRadialGradient(ex-s*.02,ey-s*.02,0,ex,ey,s*.075);g.addColorStop(0,'#ffe890');g.addColorStop(1,'#b8861a');ctx.fillStyle=g;maE(ex,ey,s*.075,s*.065);ctx.fill();ctx.strokeStyle='#1a120c';ctx.lineWidth=s*.015;ctx.stroke();
     ctx.fillStyle='#0c0806';ctx.beginPath();ctx.roundRect(ex-s*.05,ey-s*.016,s*.1,s*.032,s*.016);ctx.fill();ctx.fillStyle='rgba(255,255,255,.85)';maE(ex+LX*s*.03,ey-s*.03,s*.016,s*.014);ctx.fill();}}
  if(lead){// beard and scars
    ctx.fillStyle='#b8ae98';ctx.beginPath();ctx.moveTo(s*.18,s*.32);ctx.quadraticCurveTo(s*.12,s*.7+Math.sin(t*2+ph)*s*.03,s*.24,s*.78);ctx.quadraticCurveTo(s*.32,s*.55,s*.32,s*.36);ctx.closePath();ctx.fill();ctx.strokeStyle='#7a7058';ctx.lineWidth=s*.015;ctx.stroke();
    ctx.strokeStyle='rgba(230,210,190,.8)';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(s*.2,-s*.3);ctx.lineTo(s*.32,s*.0);ctx.stroke();}
  // near horn
  horn(-s*.05,-s*.02,hs,v.horn||(lead?'#c8b48a':'#c8b89a'),'#6a5a40');
  if(v.daisies)for(let i=0;i<6;i++){const a=-2.6+i*.38,dx=Math.cos(a)*s*.36+s*.05,dy=Math.sin(a)*s*.22-s*.3;ctx.fillStyle='#fffdf4';for(let q=0;q<7;q++){maE(dx+Math.cos(q*.9)*s*.055,dy+Math.sin(q*.9)*s*.04,s*.04,s*.022,q*.9);ctx.fill();}ctx.fillStyle='#f2c43a';maE(dx,dy,s*.03,s*.025);ctx.fill();}
  ctx.restore();
  if(lead){ctx.strokeStyle='#7a3a2a';ctx.lineWidth=s*.08;ctx.beginPath();ctx.moveTo(s*.55,-s*1.15);ctx.quadraticCurveTo(s*.75,-s*.85,s*.9,-s*.95);ctx.stroke();
    const bx=s*.72,byy=-s*.82,swg=Math.sin(t*(mv?10:2))*.3;ctx.save();ctx.translate(bx,byy);ctx.rotate(swg);ctx.beginPath();ctx.moveTo(-s*.1,s*.18);ctx.quadraticCurveTo(-s*.1,-s*.02,0,-s*.02);ctx.quadraticCurveTo(s*.1,-s*.02,s*.1,s*.18);ctx.closePath();maFillLit(0,s*.08,s*.12,'#c8963a','#ffe08a','#6a4a10');ctx.strokeStyle='#4a3008';ctx.lineWidth=s*.015;ctx.stroke();ctx.fillStyle='#3a2408';maE(0,s*.2,s*.03,s*.03);ctx.fill();ctx.restore();}
  // dust kicked up as it paws
  if(paw>.6){ctx.fillStyle='rgba(190,170,130,.5)';for(let i=0;i<3;i++){maE(s*(.75+i*.12),-s*.05-i*s*.05,s*(.06+i*.03),s*(.04+i*.02));ctx.fill();}}
  ctx.restore();}
maLook('ridgeram',1.1,(m,o,s,t,mv)=>maRam(m,o,s,t,mv,false));
maLook('hornback',1.15,(m,o,s,t,mv)=>maRam(m,o,s,t,mv,true));

// Scree Beetle: a beetle whose back is a heap of loose slate. Overlapping plates of grey stone, each lit and cracked,
// with pebbles wedged between them and grit that trickles off as it walks; a dark armoured head with blunt jaws,
// six jointed legs, and small pale eyes.
maLook('screebeetle',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,wk=t*(mv?12:0);maGround(s*1.15);
  const leg=(hx,k,side)=>{const p=wk+k*2.1+(side>0?Math.PI:0),sw=mv?Math.sin(p)*s*.15:0,lift=mv?Math.max(0,Math.cos(p))*s*.1:0,dir=k-1,y0=side>0?s*.05:-s*.04;
    const kx=hx+dir*s*.3+sw*.4,ky=-s*.52-lift+y0,fx=hx+dir*s*.55+sw,fy=-lift+y0,c=side>0?'#4a463e':'#2e2a24';maLeg(hx,-s*.4,kx,ky,fx,fy-s*.04,s*(side>0?.06:.05),c);
    ctx.strokeStyle=c;ctx.lineWidth=s*.035;ctx.beginPath();ctx.moveTo(fx,fy-s*.04);ctx.lineTo(fx+dir*s*.05+s*.04,fy);ctx.stroke();};
  for(let k=0;k<3;k++)leg(-s*.42+k*s*.42,k,-1);
  maBody(-s*.05,-s*.45,s*.85,s*.18,'#2e2a24');
  // head and jaws
  const hx=s*.88,hy=-s*.52;const jw=Math.sin(t*(m.aggroed?10:3)+ph)*.15;ctx.fillStyle='#1e1a16';for(const k of [-1,1]){ctx.save();ctx.translate(hx+s*.22,hy+s*.05+k*s*.04);ctx.rotate(k*(.25+jw));ctx.beginPath();ctx.moveTo(0,-s*.05);ctx.quadraticCurveTo(s*.22,-s*.04,s*.24,k*s*.06);ctx.lineTo(0,s*.05);ctx.closePath();ctx.fill();ctx.restore();}
  maBody(hx,hy,s*.3,s*.25,'#4a463e',{lite:'#8a847a',dark:'#1a1814'});ctx.strokeStyle='#1a1814';ctx.lineWidth=s*.03;for(const k of [0,1]){ctx.beginPath();ctx.moveTo(hx+s*.15,hy-s*.15);ctx.quadraticCurveTo(hx+s*.45,hy-s*.5+k*s*.08,hx+s*.6+k*s*.05,hy-s*.42+Math.sin(t*3+k)*s*.05);ctx.stroke();}
  maEye(hx+s*.12,hy-s*.06,s*.065,'#e8dca0',t,{seed:ph,noWhite:true,glow:true});
  // the slate shell: a heap of plates, back rows first
  const R=seeded(37),plates=[];for(let row=0;row<4;row++){const n=5-row,yy=-s*(.62+row*.2);for(let i=0;i<n;i++){const xx=-s*.85+(i+.5)*(s*1.7/n)+(row%2)*s*.08-s*.1+row*s*.04;if(Math.abs(xx+s*.05)>s*(1.02-row*.2))continue;plates.push([xx,yy,s*(.36-row*.04),s*(.2-row*.02),(R()-.5)*.6]);}}
  for(const [px,py,w,h,a] of plates){ctx.save();ctx.translate(px,py);ctx.rotate(a);ctx.beginPath();ctx.moveTo(-w,h*.4);ctx.lineTo(-w*.8,-h);ctx.lineTo(w*.6,-h*.9);ctx.lineTo(w,h*.2);ctx.lineTo(w*.5,h);ctx.lineTo(-w*.6,h*.9);ctx.closePath();
    const tone=Math.round((R()-.5)*30);maFillLit(0,0,w,maS('#7a7468',tone),maS('#b8b2a4',tone),maS('#3a3630',tone));ctx.strokeStyle='#26221c';ctx.lineWidth=s*.03;ctx.stroke();
    ctx.strokeStyle='rgba(255,255,250,.35)';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(-w*.8,-h*.9);ctx.lineTo(w*.55,-h*.82);ctx.stroke();
    if(R()<.5){ctx.strokeStyle='rgba(30,26,20,.6)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(-w*.2,-h*.8);ctx.lineTo(0,0);ctx.lineTo(-w*.1,h*.6);ctx.stroke();}ctx.restore();}
  for(let i=0;i<5;i++){const px=-s*.7+R()*s*1.3,py=-s*(.55+R()*.65);maBody(px,py,s*.05,s*.04,R()<.5?'#a89a80':'#6a6458',{lw:s*.012});}
  // grit trickling off
  if(mv)for(let i=0;i<3;i++){const p=(t*2+i*.33)%1;ctx.fillStyle=`rgba(120,112,100,${(1-p).toFixed(2)})`;maE(-s*(.85+i*.05),-s*.5+p*s*.5,s*.025,s*.025);ctx.fill();}
  for(let k=0;k<3;k++)leg(-s*.35+k*s*.42,k,1);});


/* =============== Goldleaf Downs =============== */

// Fluffwool: a lamb that is mostly fluff. A round cloud of springy curls on four thin black legs, a black face peeking
// out with soft drooping ears, sleepy half-closed eyes, a pink nose; it chews, flicks an ear, and bleats now and then.
maLook('fluffwool',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,run=t*(mv?11:0),b=mv?Math.abs(Math.sin(run))*s*.12:Math.sin(t*2+ph)*s*.02,wool='#f4efe2';maGround(s*.95);
  const leg=(lx,p,c)=>{const sw=mv?Math.sin(run+p)*s*.12:0,lift=mv?Math.max(0,Math.cos(run+p))*s*.08:0;ctx.strokeStyle='#14100e';ctx.lineWidth=s*.13;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(lx,-s*.45-b);ctx.lineTo(lx+sw,-lift-s*.04);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.09;ctx.stroke();};
  leg(-s*.35,0,'#2a2422');leg(s*.32,Math.PI,'#2a2422');
  ctx.save();ctx.translate(0,-b);const lumps=[[-.55,-.72,.4],[-.15,-.98,.46],[.28,-.92,.44],[.55,-.66,.36],[0,-.58,.48],[-.45,-.48,.34],[.38,-.46,.34],[-.75,-.55,.26]];
  for(const [a,c,r] of lumps){ctx.fillStyle='#8a8070';maE(a*s,c*s,r*s+s*.03,r*s*.92+s*.03);ctx.fill();}
  for(const [a,c,r] of lumps)maBody(a*s,c*s,r*s,r*s*.92,wool,{line:false,lite:'#ffffff',dark:'#bcb2a0'});
  const R=seeded(17);for(let i=0;i<55;i++){const [a,c,r]=lumps[i%lumps.length],q=R()*6.28,d=R()*.85,x0=a*s+Math.cos(q)*r*s*d,y0=c*s+Math.sin(q)*r*s*.9*d;ctx.strokeStyle=y0<-s*.85?'rgba(255,255,255,.7)':'rgba(150,138,118,.5)';ctx.lineWidth=s*.022;ctx.beginPath();ctx.arc(x0,y0,s*(.045+R()*.035),R()*6,R()*6+3.8);ctx.stroke();}
  ctx.restore();leg(-s*.22,Math.PI,'#3a3230');leg(s*.45,0,'#3a3230');
  // the face
  const hx=s*.8,hy=-s*.78-b+Math.sin(t*1.5+ph)*s*.02;ctx.save();ctx.translate(hx,hy);
  const flick=((t+ph)%4.1)<.2?Math.sin(((t+ph)%4.1)/.2*Math.PI)*.5:0;for(const k of [1,0]){ctx.save();ctx.translate(-s*.12,-s*.1);ctx.rotate((k?2.5:.55)+(k?0:flick)+Math.sin(t*1.3+k)*.05);maBody(s*.2,0,s*.2,s*.08,k?'#1e1a18':'#2e2826',{lw:s*.02});ctx.fillStyle='#c88a8a';maE(s*.22,0,s*.12,s*.035);ctx.fill();ctx.restore();}
  const fc=new Path2D();fc.ellipse(s*.05,s*.02,s*.24,s*.28,-.3,0,7);ctx.lineWidth=s*.03;ctx.strokeStyle='#0c0a08';ctx.stroke(fc);ctx.save();ctx.clip(fc);ctx.beginPath();ctx.rect(-s*.3,-s*.4,s*.7,s*.8);maFillLit(0,0,s*.28,'#2e2826','#5a504a','#100c0a');ctx.restore();
  // a cap of wool on the head
  for(const [a,c,r] of [[-.12,-.22,.12],[.05,-.26,.11],[-.22,-.08,.1]])maBody(a*s,c*s,r*s,r*s*.9,wool,{line:false});
  const sleepy=.55+.45*Math.max(0,Math.sin(t*.4+ph));for(const [ex,ey] of [[s*.08,-s*.02],[s*.22,-s*.04]]){ctx.fillStyle='#f6f0e4';maE(ex,ey,s*.05,s*.04);ctx.fill();ctx.fillStyle='#3a2a1a';maE(ex+s*.01,ey+s*.005,s*.03,s*.03);ctx.fill();ctx.fillStyle='#2e2826';ctx.fillRect(ex-s*.06,ey-s*.06,s*.12,s*.06*sleepy+s*.005);}
  ctx.fillStyle='#e8909a';maE(s*.25,s*.15,s*.045,s*.03);ctx.fill();
  const baa=((t*.25+ph*.2)%3)<.08,chew=Math.sin(t*6)*s*.01;ctx.fillStyle='#14100e';maE(s*.2,s*.22+chew,s*.05,baa?s*.05:s*.012);ctx.fill();
  ctx.restore();
  if(((t*.25+ph*.2)%3)<.08){ctx.fillStyle='rgba(255,255,255,.75)';ctx.font=`bold ${Math.round(s*.32)}px sans-serif`;ctx.fillText('baa',hx+s*.25,hy-s*.35);}});

// Burrowmole: a mole pushing up out of its mound. Fresh dark earth with clods, pebbles and torn grass; a velvet
// coat in charcoal that shines where the light hits it, a pink star-shaped nose of wriggling feelers, eyes almost lost
// in the fur, whiskers, and great pink spade hands with long pale claws that dig; earth flies when it moves.
maLook('burrowmole',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,p=mv?Math.abs(Math.sin(t*8))*s*.15:Math.sin(t*2+ph)*s*.05,col='#4a3e38';maGround(s*1.1);
  // the mound
  const mound=new Path2D();mound.moveTo(-s*1.2,0);mound.quadraticCurveTo(-s*1.0,-s*.45,-s*.4,-s*.5);mound.quadraticCurveTo(s*.3,-s*.55,s*.8,-s*.38);mound.quadraticCurveTo(s*1.2,-s*.2,s*1.2,0);mound.quadraticCurveTo(0,s*.12,-s*1.2,0);mound.closePath();
  ctx.save();ctx.clip(mound);ctx.beginPath();ctx.rect(-s*1.3,-s*.6,s*2.6,s*.8);maFillLit(0,-s*.25,s*1.1,'#6a4a32','#9a7450','#2e1e12');const R=seeded(31);for(let i=0;i<30;i++){ctx.fillStyle=R()<.5?'rgba(40,26,14,.55)':'rgba(170,130,90,.4)';maE((R()-.5)*s*2.2,-R()*s*.45,s*(.04+R()*.06),s*(.03+R()*.04));ctx.fill();}ctx.restore();
  ctx.strokeStyle='#2a1a0e';ctx.lineWidth=s*.04;ctx.stroke(mound);
  // the mole, coming up
  const by=-s*.82-p,body=new Path2D();body.moveTo(-s*.55,-s*.35);body.bezierCurveTo(-s*.62,by-s*.5,s*.4,by-s*.62,s*.62,by+s*.05);body.quadraticCurveTo(s*.6,-s*.3,s*.5,-s*.38);body.closePath();
  ctx.lineWidth=s*.04;ctx.strokeStyle='#141010';ctx.stroke(body);ctx.save();ctx.clip(body);ctx.beginPath();ctx.rect(-s,-s*2,s*2,s*1.7);maFillLit(-s*.05,by,s*.75,col,'#9a8e88','#161210');
  ctx.strokeStyle='rgba(220,210,210,.25)';ctx.lineWidth=s*.02;for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(-s*.1,by+s*.1,s*(.25+i*.08),s*(.3+i*.08),-.4,3.6,4.6);ctx.stroke();}maStrands(0,by+s*.1,s*.5,s*.45,col,30,s*.08,9);ctx.restore();
  // clods on the edge of the hole
  for(const [a,r] of [[-.62,.12],[.55,.1],[-.2,.09],[.2,.11]])maBody(a*s,-s*.38,r*s,r*s*.8,'#5a3e28',{lw:s*.02});
  // the face: tiny eyes, whiskers, star nose
  const nx=s*.66,ny=by+s*.08;ctx.fillStyle='#0c0808';maE(s*.35,by-s*.12,s*.03,s*.02);ctx.fill();ctx.fillStyle='rgba(255,255,255,.6)';maE(s*.34,by-s*.13,s*.01,s*.008);ctx.fill();
  ctx.strokeStyle='rgba(240,230,220,.75)';ctx.lineWidth=s*.012;for(const k of [-1,0,1]){ctx.beginPath();ctx.moveTo(nx-s*.05,ny+s*.03);ctx.lineTo(nx+s*.3,ny+k*s*.12+s*.05);ctx.stroke();}
  for(let k=0;k<11;k++){const a=k/11*6.283,w=Math.sin(t*12+k*1.3)*.25,l=s*(.1+.02*Math.sin(t*9+k));ctx.strokeStyle='#ff8aa6';ctx.lineWidth=s*.035;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(nx,ny);ctx.lineTo(nx+Math.cos(a+w)*l*.75,ny+Math.sin(a+w)*l);ctx.stroke();}
  maBody(nx,ny,s*.05,s*.05,'#ff6a8a',{lw:s*.012});
  // spade hands with claws, digging
  for(const k of [0,1]){const dig=Math.sin(t*(mv?12:2.5)+k*Math.PI+ph)*.35,hx=s*(.25+k*.3)*(k?1:-1)+s*.12,hy=-s*.42-p*.5;ctx.save();ctx.translate(hx,hy);ctx.rotate(.3+dig);
    maBody(0,0,s*.2,s*.13,k?'#f0b8a8':'#d89a8c',{lw:s*.02});ctx.strokeStyle='#4a3a30';ctx.lineWidth=s*.065;ctx.lineCap='round';for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(s*.15,i*s*.045);ctx.lineTo(s*.34,i*s*.06+s*.04);ctx.stroke();}
    ctx.strokeStyle='#f0ead8';ctx.lineWidth=s*.04;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(s*.15,i*s*.045);ctx.lineTo(s*.34,i*s*.06+s*.04);ctx.stroke();}ctx.restore();}
  // earth flying
  if(mv)for(let i=0;i<4;i++){const q=(t*2.2+i*.25)%1;ctx.fillStyle=`rgba(90,62,40,${(1-q).toFixed(2)})`;maE(-s*.6-q*s*.6,-s*.3-Math.sin(q*Math.PI)*s*.6,s*.06,s*.05);ctx.fill();}});

// Bumblewing: a big fuzzy bumblebee. A furry body in soft golden and black bands with fuzz along every edge, glassy
// veined wings that blur as they beat, a dark head with large glossy compound eyes, feelers, legs hanging below with
// orange balls of pollen, a little stinger; it hovers, bobs and drifts, and pollen falls from it.
maLook('bumblewing',.6,(m,o,s,t,mv)=>{const ph=m.ph||0,cy=-s*1.6+Math.sin(t*5+ph)*s*.15,tilt=(mv?.15:0)+Math.sin(t*2.3+ph)*.05;ctx.save();ctx.translate(0,cy);ctx.rotate(tilt);
  // wings: a blur of three positions, then the near wing sharp
  const wing=(a,al,far)=>{ctx.save();ctx.translate(-s*.05,-s*.4);ctx.rotate(a);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-s*.35,-s*.25,-s*.45,-s*.85,-s*.05,-s*.95);ctx.bezierCurveTo(s*.25,-s*.9,s*.2,-s*.35,0,0);ctx.closePath();
    ctx.fillStyle=`rgba(225,240,255,${al})`;ctx.fill();if(al>.3){ctx.strokeStyle='rgba(60,60,70,.55)';ctx.lineWidth=s*.015;ctx.stroke();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-s*.12,-s*.7);ctx.moveTo(-s*.06,-s*.35);ctx.lineTo(s*.08,-s*.65);ctx.stroke();}ctx.restore();};
  const w=t*42;for(let i=0;i<3;i++)wing(-.9+Math.sin(w+i)*.5,.12,true);
  // legs with pollen
  ctx.strokeStyle='#1a1410';ctx.lineWidth=s*.04;ctx.lineCap='round';for(let i=0;i<3;i++){const dx=s*(.25-i*.25),sw=Math.sin(t*3+i)*s*.04;ctx.beginPath();ctx.moveTo(dx,s*.35);ctx.lineTo(dx-s*.08,s*.6+sw);ctx.lineTo(dx-s*.04,s*.78+sw);ctx.stroke();}
  maBody(-s*.3,s*.6,s*.09,s*.08,'#f0902a',{lw:s*.015});
  // abdomen: bands with fuzz
  const ab=new Path2D();ab.ellipse(-s*.35,s*.02,s*.62,s*.5,.1,0,7);ctx.save();ctx.clip(ab);ctx.beginPath();ctx.rect(-s*1.1,-s*.6,s*1.4,s*1.2);maFillLit(-s*.35,0,s*.6,'#f0c03a','#fff0a0','#8a6010');
  ctx.fillStyle='#1e1812';for(const k of [-.62,-.22]){ctx.beginPath();ctx.ellipse(-s*.35+k*s,s*.02,s*.13,s*.6,.1,0,7);ctx.fill();}ctx.fillStyle='#1e1812';ctx.fillRect(-s*1.1,-s*.6,s*.3,s*1.2);
  maStrands(-s*.35,0,s*.55,s*.45,'#c89a2a',40,s*.08,5);ctx.restore();maFur(-s*.35,s*.02,s*.62,s*.5,'#e8b830',16,s*.08,Math.PI*.9,Math.PI*2.1);
  ctx.fillStyle='#1e1812';ctx.beginPath();ctx.moveTo(-s*.95,0);ctx.lineTo(-s*1.12,s*.04);ctx.lineTo(-s*.95,s*.08);ctx.closePath();ctx.fill();
  // thorax: fuzzy black with a golden collar
  maBody(s*.32,-s*.05,s*.36,s*.36,'#2a221a',{lite:'#6a5a40',dark:'#0c0a08'});maFur(s*.32,-s*.05,s*.36,s*.36,'#3a3024',14,s*.08,Math.PI*1.0,Math.PI*2.0);ctx.fillStyle='rgba(240,192,58,.9)';maE(s*.38,-s*.3,s*.26,s*.09,-.1);ctx.fill();
  // head
  const hx=s*.72,hy=s*.02;maBody(hx,hy,s*.24,s*.23,'#1e1812',{lite:'#4a4038'});
  const g=ctx.createRadialGradient(hx+s*.08,hy-s*.06,0,hx+s*.06,hy-s*.02,s*.14);g.addColorStop(0,'#5a4a3a');g.addColorStop(1,'#0c0806');ctx.fillStyle=g;maE(hx+s*.07,hy-s*.03,s*.11,s*.14,.3);ctx.fill();ctx.fillStyle='rgba(255,255,255,.7)';maE(hx+s*.03,hy-s*.09,s*.035,s*.025);ctx.fill();
  ctx.strokeStyle='#1a1410';ctx.lineWidth=s*.03;for(const k of [0,1]){ctx.beginPath();ctx.moveTo(hx+s*.1,hy-s*.18);ctx.lineTo(hx+s*.18+k*s*.06,hy-s*.42);ctx.lineTo(hx+s*.32+k*s*.06,hy-s*.5+Math.sin(t*4+k)*s*.03);ctx.stroke();}
  // the near wing, sharp-edged, still beating
  wing(-.5+Math.sin(w)*.6,.45,false);ctx.restore();
  // pollen motes falling
  for(let i=0;i<3;i++){const q=(t*.5+i*.33+ph*.1)%1;ctx.fillStyle=`rgba(250,200,70,${((1-q)*.8).toFixed(2)})`;maE(Math.sin(i*3+q*4)*s*.3-s*.2,cy+s*.7+q*s*1.0,s*.04,s*.04);ctx.fill();}});

// Thistlehog: a hedgehog of the downs whose quills end in thistle flowers. A dome of fine quills, pale at the tips,
// with purple thistle heads standing among them; a soft cream face with a pointed snout, a shiny black nose that
// sniffs, beady eyes and round ears; short legs that patter. It bristles when it means to fight.
maLook('thistlehog',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,run=t*(mv?14:0),bob=mv?Math.abs(Math.sin(run))*s*.04:0,brist=m.aggroed?1.18:1+Math.sin(t*1.5+ph)*.02;maGround(s*1.1);
  for(const [lx,p] of [[-s*.45,0],[s*.35,Math.PI]]){const sw=mv?Math.sin(run+p)*s*.1:0;ctx.fillStyle='#3e2c24';maE(lx+sw,-s*.06,s*.1,s*.06);ctx.fill();}
  ctx.save();ctx.translate(0,-bob);
  // underbody
  maBody(s*.05,-s*.42,s*.85,s*.36,'#c8a890',{lite:'#f0dcc8'});
  // quills: back rows first, fanning over the dome
  const cx=-s*.1,cy=-s*.55,R=seeded(23);for(let layer=0;layer<3;layer++){const n=26-layer*5;for(let i=0;i<n;i++){const a=Math.PI*(1.02+.96*(i+R()*.5)/n),r=s*(.6-layer*.15)*brist,l=s*(.38-layer*.06)*brist*(.85+R()*.3),x0=cx+Math.cos(a)*r*.6,y0=cy+Math.sin(a)*r*.45,x1=cx+Math.cos(a)*(r+l)*1.15,y1=cy+Math.sin(a)*(r+l)*.95;
      const g=ctx.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,layer?'#5a3e6a':'#3a2a4a');g.addColorStop(.75,'#8a6a9a');g.addColorStop(1,'#f0e6f4');ctx.strokeStyle=g;ctx.lineWidth=s*(.065-layer*.01);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();}}
  maBody(cx,cy+s*.05,s*.62,s*.32,'#6a4e7a',{line:false,lite:'#9a7aaa',dark:'#3a2a4a'});
  for(let i=0;i<14;i++){const a=Math.PI*(1.1+.8*i/13),x0=cx+Math.cos(a)*s*.5,y0=cy+Math.sin(a)*s*.25;ctx.strokeStyle='rgba(240,230,244,.7)';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+Math.cos(a)*s*.2,y0+Math.sin(a)*s*.16);ctx.stroke();}
  // thistle heads among the quills
  for(const [a,rr] of [[1.2,.95],[1.42,1.0],[1.62,.98],[1.82,.9],[1.32,.7],[1.72,.72]]){const A=Math.PI*a,x0=cx+Math.cos(A)*s*rr*brist*1.0,y0=cy+Math.sin(A)*s*rr*brist*.82+Math.sin(t*2+a*5)*s*.02;
    maBody(x0,y0+s*.04,s*.08,s*.07,'#5a8a3a',{lw:s*.015});ctx.strokeStyle='#4a7a2a';ctx.lineWidth=s*.015;for(let q=0;q<4;q++){ctx.beginPath();ctx.moveTo(x0-s*.07+q*s*.045,y0+s*.08);ctx.lineTo(x0-s*.08+q*s*.05,y0+s*.0);ctx.stroke();}
    for(let q=0;q<9;q++){const b=-Math.PI/2+(q-4)*.2;ctx.strokeStyle=q%2?'#c87ae0':'#a858c8';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(x0,y0-s*.02);ctx.lineTo(x0+Math.cos(b)*s*.13,y0-s*.02+Math.sin(b)*s*.13);ctx.stroke();}}
  // face
  const hx=s*.62,hy=-s*.45,sn=Math.sin(t*9+ph)*s*.01;maBody(hx,hy,s*.3,s*.26,'#d8bca4',{lite:'#f6e6d4',dark:'#9a7a60'});
  ctx.beginPath();ctx.moveTo(hx+s*.1,hy-s*.15);ctx.quadraticCurveTo(hx+s*.45,hy-s*.05,hx+s*.55,hy+s*.08+sn);ctx.quadraticCurveTo(hx+s*.4,hy+s*.18,hx+s*.12,hy+s*.18);ctx.closePath();maFillLit(hx+s*.3,hy,s*.25,'#e0c6ae');
  maBody(hx+s*.55,hy+s*.06+sn,s*.06,s*.05,'#1a1210',{lite:'#6a5a50'});
  maBody(hx-s*.15,hy-s*.22,s*.08,s*.07,'#b89a84',{lw:s*.015});ctx.fillStyle='#e8a0a0';maE(hx-s*.14,hy-s*.22,s*.04,s*.035);ctx.fill();
  maEye(hx+s*.15,hy-s*.06,s*.055,'#1a1210',t,{seed:ph,noWhite:true});
  ctx.restore();for(const [lx,p] of [[-s*.3,Math.PI],[s*.55,0]]){const sw=mv?Math.sin(run+p)*s*.1:0;ctx.fillStyle='#6a5044';maE(lx+sw,-s*.05,s*.1,s*.06);ctx.fill();ctx.strokeStyle='#2a1c16';ctx.lineWidth=s*.012;for(let q=0;q<3;q++){ctx.beginPath();ctx.moveTo(lx+sw+s*(.03+q*.03),-s*.02);ctx.lineTo(lx+sw+s*(.06+q*.03),s*.0);ctx.stroke();}}});

// Old Woolhorn: the great ram of the downs, with a golden fleece, ridged pale horns, a long beard, a bell, and a crown
// of daisies.
maLook('woolhorn',1.15,(m,o,s,t,mv)=>maRam(m,o,s,t,mv,true,{wool:'#ffd04a',face:'#4a3a2a',horn:'#e8d8b0',daisies:true}));

/* =============== Pinewatch Ridge =============== */

// a hoofed leg: a muscled upper part, a slim lower part that folds as it lifts, and a split hoof (boars, stags)
function maHoof(lx,hy,len,ph,col,run,mv,w,hind,bob){const sw=mv?Math.sin(run+ph):0,lift=mv?Math.max(0,Math.cos(run+ph)):0,kx=lx+sw*len*.25+(hind?-len*.12:len*.03),ky=hy+len*.48-lift*len*.12,
    fx=lx+sw*len*.45,fy=(bob||0)-lift*len*.2;ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle=maS(col,-70);ctx.lineWidth=w*1.5;ctx.beginPath();ctx.moveTo(lx,hy);ctx.lineTo(kx,ky);ctx.stroke();ctx.lineWidth=w*.8;ctx.beginPath();ctx.moveTo(kx,ky);ctx.lineTo(fx,fy-len*.08);ctx.stroke();
  ctx.strokeStyle=col;ctx.lineWidth=w*1.2;ctx.beginPath();ctx.moveTo(lx,hy);ctx.lineTo(kx,ky);ctx.stroke();ctx.lineWidth=w*.55;ctx.beginPath();ctx.moveTo(kx,ky);ctx.lineTo(fx,fy-len*.08);ctx.stroke();
  ctx.fillStyle='#1a1410';ctx.beginPath();ctx.moveTo(fx-w*.4,fy-len*.1);ctx.lineTo(fx+w*.45,fy-len*.1);ctx.lineTo(fx+w*.6,fy);ctx.lineTo(fx-w*.45,fy);ctx.closePath();ctx.fill();ctx.strokeStyle='#6a5a4a';ctx.lineWidth=w*.08;ctx.beginPath();ctx.moveTo(fx+w*.08,fy-len*.09);ctx.lineTo(fx+w*.1,fy);ctx.stroke();}

// Pinecone Sprite: a pinecone come alive. Rows of woody scales, each lit at its lip and dark beneath, spiralling up
// its body; a tuft of green needles on top that sways, twig arms with tiny needles, root feet, and bright eyes peeking
// out between two scales. A drop of resin glints on it.
maLook('pinesprite',.85,(m,o,s,t,mv)=>{const ph=m.ph||0,b=mv?Math.abs(Math.sin(t*12))*s*.15:Math.sin(t*2+ph)*s*.02,cy=-s*.95-b,col='#8a5a32';maGround(s*.8);
  for(const k of [-1,1]){const sw=mv?Math.sin(t*12+(k>0?Math.PI:0))*s*.1:0;ctx.strokeStyle='#3a2414';ctx.lineWidth=s*.1;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(k*s*.2,cy+s*.55);ctx.lineTo(k*s*.25+sw,-s*.03);ctx.lineTo(k*s*.4+sw,0);ctx.stroke();}
  // arms
  for(const k of [-1,1]){const a=Math.sin(t*(mv?12:2.4)+k+ph)*.25;ctx.save();ctx.translate(k*s*.45,cy);ctx.rotate(k>0?-.3+a:Math.PI+.3-a);ctx.strokeStyle='#4a3020';ctx.lineWidth=s*.07;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.45,0);ctx.moveTo(s*.3,0);ctx.lineTo(s*.42,-s*.12);ctx.stroke();
    ctx.strokeStyle='#3a7a3a';ctx.lineWidth=s*.025;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(s*.45,0);ctx.lineTo(s*.45+Math.cos(-.8+i*.5)*s*.14,Math.sin(-.8+i*.5)*s*.14);ctx.stroke();}ctx.restore();}
  // the cone body
  const body=new Path2D();body.ellipse(0,cy,s*.56,s*.78,0,0,7);maBody(0,cy,s*.56,s*.78,'#5a3a20',{lite:'#8a6040',dark:'#241408'});
  ctx.save();ctx.clip(body);for(let r=0;r<7;r++){const yy=cy+s*.7-r*s*.22,n=r%2?4:5,wid=s*.56*Math.sqrt(Math.max(.1,1-Math.pow((yy-cy)/(s*.78),2)));
    for(let i=0;i<n;i++){const xx=-wid+(i+.5+(r%2)*.0)*(2*wid/n)+((r*13)%3-1)*s*.02,w=s*.17,h=s*.17;ctx.beginPath();ctx.moveTo(xx-w,yy);ctx.quadraticCurveTo(xx-w*.8,yy+h*.9,xx,yy+h);ctx.quadraticCurveTo(xx+w*.8,yy+h*.9,xx+w,yy);ctx.quadraticCurveTo(xx,yy-h*.25,xx-w,yy);ctx.closePath();
      const lit=-(xx/(wid||1))*LX*.5;const g=ctx.createLinearGradient(xx,yy-h*.2,xx,yy+h);g.addColorStop(0,'#3a2210');g.addColorStop(.55,maS(col,Math.round(lit*30)));g.addColorStop(1,maS('#c89060',Math.round(lit*30)));ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#2a1808';ctx.lineWidth=s*.015;ctx.stroke();
      ctx.strokeStyle='rgba(255,220,170,.5)';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(xx-w*.55,yy+h*.82);ctx.quadraticCurveTo(xx,yy+h*1.02,xx+w*.55,yy+h*.82);ctx.stroke();}}
  ctx.restore();ctx.lineWidth=s*.04;ctx.strokeStyle='#1e1006';ctx.stroke(body);
  // a drop of resin
  maShine(-s*.2,cy+s*.25,s*.08,.0);ctx.fillStyle='rgba(240,180,60,.85)';maE(-s*.28,cy+s*.3,s*.05,s*.07);ctx.fill();ctx.fillStyle='rgba(255,255,255,.8)';maE(-s*.3,cy+s*.27,s*.015,s*.02);ctx.fill();
  // eyes peeking out
  ctx.fillStyle='#120804';maE(s*.2,cy-s*.12,s*.32,s*.12);ctx.fill();maEye(s*.08,cy-s*.12,s*.08,'#3a2a10',t,{seed:ph,white:'#f6ecd0'});maEye(s*.32,cy-s*.13,s*.075,'#3a2a10',t,{seed:ph,white:'#f6ecd0'});
  // needle tuft
  const sw=Math.sin(t*2.2+ph)*.15+(mv?Math.sin(t*12)*.15:0);for(let k=-3;k<=3;k++){const a=-Math.PI/2+k*.22+sw;ctx.strokeStyle=k%2?'#2f6a3a':'#3e8a4a';ctx.lineWidth=s*.045;ctx.beginPath();ctx.moveTo(0,cy-s*.74);ctx.quadraticCurveTo(Math.cos(a)*s*.2,cy-s*.74+Math.sin(a)*s*.2,Math.cos(a)*s*.42,cy-s*.74+Math.sin(a)*s*.42);ctx.stroke();}});

// Timber Boar: a big wild boar of the pine woods. A heavy wedge of a body with a high shoulder, a coarse dark coat with
// a ridge of stiff bristles down its back that rises when it is angry, a long snout with a wet disc nose, curved ivory
// tusks, small fierce eyes, pointed ears, thin legs on split hooves and a tufted tail that flicks. It snorts.
maLook('timberboar',1.2,(m,o,s,t,mv)=>{const ph=m.ph||0,run=t*(mv?12:0),angry=!!m.aggroed,col='#4e3424',bob=mv?Math.abs(Math.sin(run))*s*.06:0;maGround(s*1.25);
  ctx.save();ctx.translate(0,-bob);
  maHoof(s*.48,-s*.6,s*.62,Math.PI,maS(col,-25),run,mv,s*.13,false,bob);maHoof(-s*.62,-s*.62,s*.62,0,maS(col,-25),run,mv,s*.15,true,bob);
  // tail
  const tw=Math.sin(t*(mv?12:4)+ph)*.4;ctx.save();ctx.translate(-s*1.0,-s*.95);ctx.rotate(.9+tw);ctx.strokeStyle='#2a1a10';ctx.lineWidth=s*.05;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-s*.1,s*.15,0,s*.3);ctx.stroke();ctx.fillStyle='#1e120a';maE(0,s*.33,s*.05,s*.08);ctx.fill();ctx.restore();
  // body: heavy shoulders, lower rump
  const body=new Path2D();body.moveTo(-s*1.02,-s*.95);body.bezierCurveTo(-s*.6,-s*1.15,s*.1,-s*1.35,s*.55,-s*1.28);body.bezierCurveTo(s*.95,-s*1.15,s*1.0,-s*.62,s*.6,-s*.5);body.bezierCurveTo(s*.2,-s*.42,-s*.4,-s*.48,-s*.75,-s*.55);body.bezierCurveTo(-s*1.12,-s*.62,-s*1.15,-s*.85,-s*1.02,-s*.95);body.closePath();
  ctx.lineWidth=s*.05;ctx.strokeStyle='#120a06';ctx.stroke(body);ctx.save();ctx.clip(body);ctx.beginPath();ctx.rect(-s*1.3,-s*1.5,s*2.5,s*1.1);maFillLit(-s*.05,-s*.95,s*1.1,col,'#8a6a50','#1a100a');
  ctx.fillStyle='rgba(120,90,60,.35)';maE(s*.1,-s*.55,s*.8,s*.15);ctx.fill();maStrands(0,-s*.9,s*.95,s*.35,col,70,s*.16,41);ctx.restore();
  // bristle ridge
  const up=angry?1.5:1;for(let i=0;i<16;i++){const k=i/15,x0=-s*.9+k*s*1.45,y0=-s*(1.0+Math.sin(k*Math.PI*.85)*.32)-s*.02,l=s*(.14+Math.sin(k*Math.PI)*.14)*up;ctx.strokeStyle=i%2?'#1a100a':'#3a281a';ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(x0,y0+s*.04);ctx.lineTo(x0-s*.05,y0-l);ctx.stroke();}
  ctx.restore();ctx.save();ctx.translate(0,-bob);
  maHoof(-s*.48,-s*.62,s*.62,Math.PI,col,run,mv,s*.16,true,bob);maHoof(s*.62,-s*.6,s*.62,0,col,run,mv,s*.13,false,bob);
  // head: a long wedge with a disc nose
  const low=angry?s*.12:0,hx=s*.85,hy=-s*.95+low;ctx.save();ctx.translate(hx,hy);ctx.rotate(angry?.25:.12+Math.sin(t*1.2+ph)*.04);
  const head=new Path2D();head.moveTo(-s*.2,-s*.3);head.quadraticCurveTo(s*.2,-s*.32,s*.62,-s*.08);head.lineTo(s*.7,s*.12);head.quadraticCurveTo(s*.4,s*.28,s*.0,s*.3);head.quadraticCurveTo(-s*.3,s*.2,-s*.2,-s*.3);head.closePath();
  ctx.lineWidth=s*.04;ctx.strokeStyle='#120a06';ctx.stroke(head);ctx.save();ctx.clip(head);ctx.beginPath();ctx.rect(-s*.4,-s*.4,s*1.2,s*.8);maFillLit(s*.15,-s*.05,s*.5,col,'#8a6a50','#1a100a');maStrands(s*.1,0,s*.3,s*.2,col,16,s*.1,43);ctx.restore();
  // snout disc
  maBody(s*.7,s*.03,s*.07,s*.12,'#6a4a40',{lite:'#a08070',lw:s*.02});ctx.fillStyle='#1a0e0a';for(const k of [-1,1]){maE(s*.71,s*.03+k*s*.045,s*.02,s*.025);ctx.fill();}
  // tusks
  for(const k of [0,1]){ctx.beginPath();ctx.moveTo(s*.42-k*s*.06,s*.16);ctx.quadraticCurveTo(s*.6-k*s*.05,s*.18,s*.58-k*s*.04,-s*.06);ctx.quadraticCurveTo(s*.52-k*s*.05,s*.1,s*.38-k*s*.06,s*.1);ctx.closePath();
    const g=ctx.createLinearGradient(s*.4,s*.16,s*.58,-s*.06);g.addColorStop(0,'#c8b898');g.addColorStop(1,'#fffaf0');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#5a4a3a';ctx.lineWidth=s*.012;ctx.stroke();}
  ctx.strokeStyle='#1a0e0a';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(s*.62,s*.16);ctx.quadraticCurveTo(s*.35,s*.22,s*.15,s*.18);ctx.stroke();
  // ear and eye
  ctx.save();ctx.translate(-s*.08,-s*.28);ctx.rotate(-.5+(angry?-.4:Math.sin(t*2.5+ph)*.15));ctx.beginPath();ctx.moveTo(-s*.08,0);ctx.lineTo(0,-s*.24);ctx.lineTo(s*.09,0);ctx.closePath();maFillLit(0,-s*.1,s*.15,col);ctx.strokeStyle='#120a06';ctx.lineWidth=s*.02;ctx.stroke();ctx.restore();
  maEye(s*.2,-s*.12,s*.045,angry?'#e04020':'#3a1a08',t,{seed:ph,noWhite:true,glow:angry});
  ctx.restore();
  // a snort of breath
  const sn=(t*.7+ph)%2.5;if(sn<.5||angry&&(t*2%1)<.4){const q=angry?(t*2%1)/.4:sn/.5;ctx.fillStyle=`rgba(240,240,240,${((1-q)*.4).toFixed(2)})`;for(let i=0;i<3;i++){maE(hx+s*(.8+q*.5)+i*s*.08,hy+s*.15+i*s*.05-q*s*.1,s*(.06+q*.1),s*(.05+q*.08));ctx.fill();}}
  ctx.restore();});

// Hollow Owl: a great tawny owl that hunts between the pines. A round body barred in brown and cream, a pale heart-shaped
// face with a dark rim, huge round orange eyes that blink slowly, tufted ears, a hooked yellow beak, broad wings of
// layered feathers with dark bars that beat slow and glide, and yellow feet with black talons hanging beneath.
maLook('hollowowl',.7,(m,o,s,t,mv)=>{const ph=m.ph||0,cy=-s*1.75-Math.abs(Math.sin(t*1.6+ph))*s*.18,fl=Math.sin(t*(mv?7:3.2)+ph),col='#8a6a42';ctx.save();ctx.translate(0,cy);
  // wings (far wing first)
  const wing=(far)=>{ctx.save();ctx.translate(far?s*.12:-s*.08,-s*.18);ctx.rotate(Math.PI+.35+fl*.6+(far?.2:0));ctx.scale(1,-1);const span=s*(far?1.15:1.35),dk=far?maS(col,-40):col;
    // primaries and secondaries hang back from the arm (toward +y in this frame)
    for(let i=7;i>=0;i--){const x0=span*(.25+i*.105),l=s*(.38+i*.07),a=.35+i*.07;ctx.save();ctx.translate(x0,0);ctx.rotate(a);ctx.beginPath();ctx.moveTo(-s*.06,0);ctx.quadraticCurveTo(-s*.09,l*.6,0,l);ctx.quadraticCurveTo(s*.09,l*.6,s*.06,0);ctx.closePath();
      ctx.fillStyle=maS(dk,-i*4);ctx.fill();ctx.strokeStyle='#2a1a0c';ctx.lineWidth=s*.014;ctx.stroke();ctx.strokeStyle='rgba(40,26,12,.55)';ctx.lineWidth=s*.035;for(let q=1;q<4;q++){ctx.beginPath();ctx.moveTo(-s*.06,l*q/4);ctx.lineTo(s*.06,l*q/4+s*.015);ctx.stroke();}ctx.restore();}
    // coverts along the arm
    ctx.beginPath();ctx.moveTo(0,-s*.1);ctx.quadraticCurveTo(span*.6,-s*.16,span*1.02,-s*.02);ctx.quadraticCurveTo(span*.6,s*.26,0,s*.18);ctx.closePath();maFillLit(span*.4,0,span*.5,far?maS(col,-30):maS(col,10));ctx.strokeStyle='#2a1a0c';ctx.lineWidth=s*.02;ctx.stroke();
    ctx.fillStyle='rgba(240,226,190,.6)';for(let i=0;i<7;i++){maE(span*(.12+i*.12),s*(.02+((i*3)%2)*.06),s*.03,s*.02);ctx.fill();}ctx.restore();};
  wing(true);
  // talons
  for(const k of [0,1]){ctx.strokeStyle='#d8a830';ctx.lineWidth=s*.06;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(s*(.0+k*.15),s*.45);ctx.lineTo(s*(.02+k*.15),s*.68);ctx.stroke();ctx.strokeStyle='#1a1410';ctx.lineWidth=s*.03;for(const d of [-1,0,1]){ctx.beginPath();ctx.moveTo(s*(.02+k*.15),s*.68);ctx.quadraticCurveTo(s*(.02+k*.15+d*.07),s*.76,s*(.02+k*.15+d*.06),s*.8);ctx.stroke();}}
  // body with barring
  const body=new Path2D();body.ellipse(s*.05,s*.05,s*.48,s*.55,.15,0,7);ctx.lineWidth=s*.04;ctx.strokeStyle='#2a1a0c';ctx.stroke(body);ctx.save();ctx.clip(body);ctx.beginPath();ctx.rect(-s*.6,-s*.6,s*1.2,s*1.3);maFillLit(0,0,s*.55,col,'#c8a878','#3a2814');
  ctx.fillStyle='rgba(240,226,196,.85)';maE(s*.2,s*.15,s*.3,s*.4,.15);ctx.fill();ctx.strokeStyle='rgba(90,60,30,.7)';ctx.lineWidth=s*.025;for(let i=0;i<6;i++){for(let q=0;q<3;q++){ctx.beginPath();ctx.moveTo(s*(.0+q*.13),s*(-.12+i*.11));ctx.quadraticCurveTo(s*(.06+q*.13),s*(-.08+i*.11),s*(.1+q*.13),s*(-.12+i*.11));ctx.stroke();}}ctx.restore();
  // head and face
  const hx=s*.22,hy=-s*.52,turn=Math.sin(t*.4+ph)*.12;ctx.save();ctx.translate(hx,hy);ctx.rotate(turn);
  for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(k*s*.15,-s*.28);ctx.lineTo(k*s*.3,-s*.55);ctx.lineTo(k*s*.33,-s*.2);ctx.closePath();ctx.fillStyle=maS(col,-25);ctx.fill();ctx.strokeStyle='#2a1a0c';ctx.lineWidth=s*.015;ctx.stroke();}
  maBody(0,0,s*.4,s*.36,col,{lite:'#b8946a'});
  const disc=new Path2D();disc.moveTo(0,-s*.12);disc.bezierCurveTo(-s*.12,-s*.32,-s*.38,-s*.2,-s*.34,s*.05);disc.bezierCurveTo(-s*.3,s*.25,-s*.08,s*.3,0,s*.22);disc.bezierCurveTo(s*.08,s*.3,s*.3,s*.25,s*.34,s*.05);disc.bezierCurveTo(s*.38,-s*.2,s*.12,-s*.32,0,-s*.12);disc.closePath();
  ctx.fillStyle='#ecdcbc';ctx.fill(disc);ctx.strokeStyle='#5a3a1a';ctx.lineWidth=s*.035;ctx.stroke(disc);ctx.strokeStyle='rgba(150,110,70,.4)';ctx.lineWidth=s*.012;for(let i=0;i<10;i++){const a=i/10*6.28;for(const ex of [-s*.15,s*.15]){ctx.beginPath();ctx.moveTo(ex+Math.cos(a)*s*.1,Math.sin(a)*s*.1);ctx.lineTo(ex+Math.cos(a)*s*.17,Math.sin(a)*s*.17);ctx.stroke();}}
  const slow=((t*.4+ph)%3)<.25;for(const ex of [-s*.15,s*.15]){if(slow){ctx.strokeStyle='#3a2410';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(ex-s*.09,0);ctx.quadraticCurveTo(ex,s*.04,ex+s*.09,0);ctx.stroke();continue;}
    const g=ctx.createRadialGradient(ex-s*.02,-s*.02,0,ex,0,s*.1);g.addColorStop(0,'#ffd060');g.addColorStop(1,'#e06810');ctx.fillStyle=g;maE(ex,0,s*.1,s*.1);ctx.fill();ctx.strokeStyle='#1a0e06';ctx.lineWidth=s*.02;ctx.stroke();
    ctx.fillStyle='#0a0604';maE(ex+s*.01,0,s*.055,s*.06);ctx.fill();ctx.fillStyle='rgba(255,255,255,.9)';maE(ex-s*.03,-s*.035,s*.022,s*.02);ctx.fill();}
  ctx.beginPath();ctx.moveTo(-s*.04,s*.06);ctx.lineTo(s*.04,s*.06);ctx.quadraticCurveTo(s*.03,s*.2,-s*.005,s*.2);ctx.closePath();ctx.fillStyle='#d8a030';ctx.fill();ctx.strokeStyle='#5a3a10';ctx.lineWidth=s*.012;ctx.stroke();ctx.restore();
  wing(false);ctx.restore();});

// Ridge Bruin: a great brown mountain bear up on its hind legs. Shaggy fur with a hump on the shoulders and a paler
// muzzle, round ears, small dark eyes, a wet nose, a mouth that opens in a roar with long teeth when it fights, and
// huge paws with curved claws raised to strike; it sways from foot to foot.
maLook('ridgebruin',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,st=mv?Math.sin(t*7):0,sway=Math.sin(t*(mv?7:1.4)+ph)*.05,angry=!!m.aggroed,col='#5a3e2a',edge='#1a100a';maGround(s*1.1);
  // hind legs
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.12:0;maBody(k*s*.38,-s*.38-l,s*.3,s*.42,k<0?maS(col,-25):col,{edge});ctx.fillStyle='#2a1a10';maE(k*s*.42+s*.06,-s*.04-l,s*.28,s*.1);ctx.fill();ctx.fillStyle='#d8ccb8';for(let i=0;i<3;i++){maE(k*s*.42+s*(.24+i*.02),-s*.04-l+(i-1)*s*.05,s*.04,s*.018);ctx.fill();}}
  ctx.save();ctx.rotate(sway);
  // the far arm
  const raise=angry?1:.3+Math.sin(t*1.5+ph)*.1;const arm=(k,far)=>{ctx.save();ctx.translate(far?-s*.05:s*.3,-s*1.55);ctx.rotate(-(far?.15+raise*.85:.3+raise*1.05)+Math.sin(t*(angry?6:2)+(far?1:0))*.12*raise);maBody(0,s*.35,s*.2,s*.42,far?maS(col,-30):col,{edge});
    maBody(0,s*.75,s*.22,s*.18,far?maS(col,-35):maS(col,-10),{edge});ctx.fillStyle='#e8e0d0';ctx.strokeStyle='#3a2a1a';ctx.lineWidth=s*.012;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*s*.07,s*.88);ctx.quadraticCurveTo(i*s*.08+s*.02,s*1.02,i*s*.07-s*.02,s*1.06);ctx.lineTo(i*s*.07+s*.03,s*.88);ctx.closePath();ctx.fill();ctx.stroke();}ctx.restore();};
  arm(-1,true);
  // body: shaggy, with a hump
  const body=new Path2D();body.moveTo(-s*.62,-s*.4);body.bezierCurveTo(-s*.8,-s*1.0,-s*.75,-s*1.7,-s*.3,-s*1.92);body.quadraticCurveTo(s*.1,-s*2.05,s*.45,-s*1.85);body.bezierCurveTo(s*.8,-s*1.5,s*.75,-s*.9,s*.6,-s*.4);body.quadraticCurveTo(0,-s*.25,-s*.62,-s*.4);body.closePath();
  ctx.lineWidth=s*.05;ctx.strokeStyle=edge;ctx.stroke(body);ctx.save();ctx.clip(body);ctx.beginPath();ctx.rect(-s,-s*2.2,s*2,s*2);maFillLit(-s*.05,-s*1.2,s*1.0,col,'#9a7a58','#1e120a');
  ctx.fillStyle='rgba(160,124,86,.55)';maE(s*.12,-s*.9,s*.35,s*.45);ctx.fill();maStrands(0,-s*1.2,s*.65,s*.75,col,80,s*.16,51);ctx.restore();
  maFur(0,-s*1.2,s*.7,s*.78,col,18,s*.14,Math.PI*.6,Math.PI*1.3);maFur(0,-s*1.2,s*.7,s*.78,col,18,s*.14,-Math.PI*.3,Math.PI*.4);
  // head
  const hx=s*.18,hy=-s*2.08,rr=angry?Math.abs(Math.sin(t*4)):0;ctx.save();ctx.translate(hx,hy);ctx.rotate(angry?-.15:Math.sin(t*.8+ph)*.05);
  for(const k of [-1,1]){maBody(k*s*.3,-s*.28,s*.12,s*.11,col,{edge});ctx.fillStyle='#3a2416';maE(k*s*.3,-s*.27,s*.06,s*.055);ctx.fill();}
  maBody(0,0,s*.4,s*.36,col,{edge,lite:'#9a7a58'});maStrands(0,0,s*.32,s*.28,col,20,s*.09,57);
  ctx.beginPath();ctx.moveTo(s*.05,-s*.05);ctx.quadraticCurveTo(s*.45,-s*.05,s*.5,s*.12);ctx.quadraticCurveTo(s*.4,s*.28,s*.1,s*.25);ctx.closePath();maFillLit(s*.3,s*.1,s*.25,'#a88a68');ctx.strokeStyle=edge;ctx.lineWidth=s*.025;ctx.stroke();
  ctx.fillStyle='#120a06';maE(s*.47,s*.06,s*.07,s*.05);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';maE(s*.45,s*.04,s*.02,s*.012);ctx.fill();
  // mouth
  ctx.fillStyle='#3a1416';ctx.beginPath();ctx.moveTo(s*.42,s*.2);ctx.quadraticCurveTo(s*.28,s*.24+rr*s*.15,s*.14,s*.2);ctx.quadraticCurveTo(s*.28,s*.28+rr*s*.2,s*.42,s*.2);ctx.fill();
  if(rr>.2){ctx.fillStyle='#f4ecd8';for(const x0 of [.38,.2]){ctx.beginPath();ctx.moveTo(x0*s-s*.02,s*.21);ctx.lineTo(x0*s,s*.21+rr*s*.08);ctx.lineTo(x0*s+s*.02,s*.21);ctx.fill();}}
  maEye(s*.08,-s*.1,s*.05,angry?'#c02010':'#1a0e06',t,{seed:ph,noWhite:true});maEye(s*.26,-s*.1,s*.045,angry?'#c02010':'#1a0e06',t,{seed:ph,noWhite:true});
  ctx.restore();arm(1,false);ctx.restore();});

// Elder Antlerking: the old king of the ridge, a great stag. A deep chest under a shaggy mane, a red-brown coat with
// a pale rump, long legs on dark hooves, a proud head with a pale muzzle and a dark eye, and a vast crown of antlers,
// branching tine on tine, hung with moss and with leaves still growing on it and a glow of old gold where they meet.
maLook('antlerking',1.25,(m,o,s,t,mv)=>{const ph=m.ph||0,run=t*(mv?8:0),angry=!!m.aggroed,col='#8a5a3a',bob=mv?Math.abs(Math.sin(run))*s*.05:0;maGround(s*1.3);
  ctx.save();ctx.translate(0,-bob);
  maHoof(s*.5,-s*.75,s*.78,Math.PI,maS(col,-30),run,mv,s*.13,false,bob);maHoof(-s*.62,-s*.78,s*.8,0,maS(col,-30),run,mv,s*.16,true,bob);
  // body
  const body=new Path2D();body.moveTo(-s*.95,-s*1.28);body.bezierCurveTo(-s*.5,-s*1.42,s*.2,-s*1.42,s*.6,-s*1.5);body.bezierCurveTo(s*1.02,-s*1.38,s*1.02,-s*.82,s*.62,-s*.66);body.bezierCurveTo(s*.2,-s*.6,-s*.3,-s*.7,-s*.7,-s*.72);body.bezierCurveTo(-s*1.12,-s*.78,-s*1.15,-s*1.12,-s*.95,-s*1.28);body.closePath();
  ctx.lineWidth=s*.04;ctx.strokeStyle='#1e120a';ctx.stroke(body);ctx.save();ctx.clip(body);ctx.beginPath();ctx.rect(-s*1.2,-s*1.6,s*2.3,s*.9);maFillLit(-s*.05,-s*1.15,s*1.05,col,'#c89a70','#2a160a');
  ctx.fillStyle='rgba(240,226,200,.85)';maE(-s*.95,-s*1.05,s*.2,s*.22);ctx.fill();ctx.fillStyle='rgba(60,34,18,.35)';maE(0,-s*.82,s*.9,s*.1);ctx.fill();maStrands(0,-s*1.1,s*.9,s*.25,col,50,s*.12,61);ctx.restore();
  maBody(-s*1.0,-s*1.12+Math.sin(t*3+ph)*s*.02,s*.09,s*.07,'#f4efe2',{lw:s*.015});
  maHoof(-s*.5,-s*.78,s*.8,Math.PI,col,run,mv,s*.16,true,bob);maHoof(s*.62,-s*.75,s*.78,0,col,run,mv,s*.13,false,bob);
  // neck and mane
  const hx=s*1.0,hy=-s*1.85+(angry?s*.25:0)+(mv?Math.sin(run*2)*s*.03:0);ctx.beginPath();ctx.moveTo(s*.25,-s*1.42);ctx.quadraticCurveTo(s*.65,-s*1.95,hx-s*.15,hy-s*.15);ctx.lineTo(hx+s*.1,hy+s*.25);ctx.quadraticCurveTo(s*1.0,-s*1.0,s*.8,-s*.8);ctx.closePath();maFillLit(s*.7,-s*1.4,s*.55,col);ctx.strokeStyle='#1e120a';ctx.lineWidth=s*.03;ctx.stroke();
  for(let i=0;i<14;i++){const k=i/13,x0=s*(.55+k*.4),y0=-s*(1.3+k*.5)+s*.35,l=s*(.25+Math.sin(k*Math.PI)*.12);ctx.beginPath();ctx.moveTo(x0-s*.06,y0-s*.1);ctx.quadraticCurveTo(x0+s*.02,y0+l*.5,x0-s*.04+Math.sin(t*1.5+i)*s*.02,y0+l);ctx.lineTo(x0+s*.06,y0-s*.05);ctx.closePath();ctx.fillStyle=i%2?'#4a2e1a':'#6a4428';ctx.fill();}
  ctx.save();ctx.translate(hx,hy);ctx.rotate(angry?.35:Math.sin(t*.5+ph)*.05);ctx.scale(1.2,1.2);
  // antlers: a branching crown, far side first
  const glow=.6+.4*Math.sin(t*1.8+ph);const branch=(x,y,a,len,w,d,far)=>{const x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len;ctx.strokeStyle=far?'#7a6a50':'#2a2014';ctx.lineWidth=w+s*.025;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo((x+x2)/2+Math.cos(a+1.57)*len*.1,(y+y2)/2+Math.sin(a+1.57)*len*.1,x2,y2);ctx.stroke();
      ctx.strokeStyle=far?'#8a7858':'#c8ac80';ctx.lineWidth=w;ctx.stroke();if(!far){ctx.strokeStyle='rgba(255,250,230,.6)';ctx.lineWidth=w*.3;ctx.stroke();}
      if(d>0){branch(x2,y2,a-.45,len*.72,w*.7,d-1,far);branch(x+(x2-x)*.55,y+(y2-y)*.55,a+.65,len*.6,w*.65,d-1,far);}
      else if(!far&&((x2*7+y2*3)|0)%3===0)maLeaf(x2,y2,s*.18,s*.06,a+.8,'#5aa83a');};
  branch(-s*.05,-s*.3,-1.9,s*.55,s*.09,3,true);branch(s*.05,-s*.32,-1.25,s*.6,s*.1,3,false);
  maGlow(s*.0,-s*.35,s*.35,'#ffcf5a',.35*glow);
  for(const [a,b] of [[-.2,-.85],[.25,-.8],[-.05,-1.05]]){ctx.strokeStyle='rgba(90,140,60,.8)';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(a*s,b*s);ctx.quadraticCurveTo(a*s+s*.03,b*s+s*.15+Math.sin(t*2+a*9)*s*.02,a*s-s*.02,b*s+s*.25);ctx.stroke();}
  // ear and head
  ctx.save();ctx.translate(-s*.15,-s*.15);ctx.rotate(-.8+Math.sin(t*2.2+ph)*.15);maBody(-s*.15,0,s*.18,s*.07,col,{lw:s*.02});ctx.fillStyle='#e8c8b0';maE(-s*.16,0,s*.1,s*.03);ctx.fill();ctx.restore();
  const head=new Path2D();head.moveTo(-s*.2,-s*.22);head.quadraticCurveTo(s*.2,-s*.3,s*.55,s*.0);head.quadraticCurveTo(s*.62,s*.12,s*.5,s*.18);head.quadraticCurveTo(s*.2,s*.22,-s*.15,s*.15);head.quadraticCurveTo(-s*.28,s*.0,-s*.2,-s*.22);head.closePath();
  ctx.lineWidth=s*.03;ctx.strokeStyle='#1e120a';ctx.stroke(head);ctx.save();ctx.clip(head);ctx.beginPath();ctx.rect(-s*.4,-s*.4,s*1.1,s*.7);maFillLit(s*.1,-s*.05,s*.45,col,'#c89a70','#2a160a');ctx.fillStyle='rgba(240,228,206,.9)';maE(s*.48,s*.1,s*.14,s*.1);ctx.fill();ctx.restore();
  ctx.fillStyle='#1a0e08';maE(s*.56,s*.04,s*.04,s*.03);ctx.fill();
  ctx.fillStyle='#2a1a10';ctx.beginPath();ctx.moveTo(s*.02,-s*.1);ctx.quadraticCurveTo(s*.12,-s*.18,s*.22,-s*.1);ctx.quadraticCurveTo(s*.12,-s*.04,s*.02,-s*.1);ctx.fill();maEye(s*.12,-s*.1,s*.045,angry?'#ffcf5a':'#2a1408',t,{seed:ph,noWhite:true,glow:angry});
  ctx.restore();ctx.restore();});

/* =============== Mossdeep Caverns =============== */

// Glowworm: a fat, soft larva of seven ringed segments, pale and see-through so its own light shows inside it, with a
// glowing lantern of a tail that pulses, little prolegs, mandibles that work, and feelers tipped with light. It crawls
// in a wave that runs from tail to head.
maLook('glowworm',.95,(m,o,s,t,mv)=>{const ph=m.ph||0,N=7,col='#9fe08a',pulse=.65+.35*Math.sin(t*2.4+ph),angry=!!m.aggroed;maGround(s*1.25);
  const seg=[];for(let i=0;i<N;i++){const u=i/(N-1),r=s*(.24+Math.sin(u*Math.PI*.85)*.14+(i===N-1?.02:0)),wave=mv?Math.max(0,Math.sin(t*7-i*.85))*s*.16:Math.sin(t*1.5-i*.6+ph)*s*.025;
    seg.push({x:-s*1.25+i*s*.37+(mv?Math.sin(t*7-i*.85)*s*.03:0),y:-r*.92-wave,r});}
  // the lantern's light on the ground and around
  maGlow(seg[0].x,-s*.05,s*1.1,'#d8ff7a',.32*pulse);
  for(let i=0;i<4;i++){const k=((t*.35+i*.27+ph*.1)%1),mx=seg[0].x+Math.sin(i*2.1+t)*s*.25,my=seg[0].y-k*s*1.2;ctx.globalAlpha=(1-k)*.8;maGlow(mx,my,s*.08,'#eaff9a',.9);ctx.globalAlpha=1;}
  // prolegs (under every segment but the lantern)
  for(let i=1;i<N;i++){const p=seg[i],l=mv?Math.max(0,Math.sin(t*7-i*.85))*s*.05:0;ctx.fillStyle='#3a6a2a';maE(p.x+s*.04,-s*.03-l,s*.07,s*.045);ctx.fill();ctx.fillStyle='#5a8a40';maE(p.x-s*.06,-s*.04-l,s*.06,s*.04);ctx.fill();}
  // segments, tail first so each overlaps the one behind
  for(let i=0;i<N-1;i++){const p=seg[i],u=i/(N-1);
    if(i===0){// the lantern: a bright translucent bulb
      maGlow(p.x,p.y,p.r*2.4,'#eaff9a',.55*pulse);const g=ctx.createRadialGradient(p.x+LX*p.r*.3,p.y-p.r*.3,p.r*.05,p.x,p.y,p.r*1.1);g.addColorStop(0,'#ffffe8');g.addColorStop(.45,`rgba(230,255,150,${.85*pulse+.15})`);g.addColorStop(1,'rgba(150,210,80,.9)');
      maE(p.x,p.y,p.r*1.05,p.r);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(80,130,40,.8)';ctx.lineWidth=s*.025;ctx.stroke();continue;}
    maBody(p.x,p.y,p.r*1.05,p.r,col,{lite:'#eaffd8',dark:'#3e7a36',edge:'#2a5a22',lw:s*.025});
    // light from the lantern glowing through the near segments
    if(i<3){ctx.globalAlpha=(.5-i*.15)*pulse;maGlow(p.x-p.r*.3,p.y+p.r*.1,p.r*1.1,'#f0ff9a',.9);ctx.globalAlpha=1;}
    // ring fold and breathing holes
    ctx.strokeStyle='rgba(40,90,30,.45)';ctx.lineWidth=s*.03;ctx.beginPath();ctx.ellipse(p.x+p.r*.72,p.y,p.r*.22,p.r*.88,0,-1.4,1.4);ctx.stroke();
    ctx.fillStyle='rgba(30,60,20,.55)';maE(p.x+p.r*.1,p.y+p.r*.35,s*.025,s*.02);ctx.fill();
    ctx.fillStyle='rgba(255,255,240,.45)';maE(p.x+LX*p.r*.35,p.y-p.r*.55,p.r*.28,p.r*.12,-.3);ctx.fill();
    // soft bristles on the back
    ctx.strokeStyle='rgba(220,255,200,.5)';ctx.lineWidth=s*.012;for(const a of [-1.9,-1.5,-1.15]){ctx.beginPath();ctx.moveTo(p.x+Math.cos(a)*p.r,p.y+Math.sin(a)*p.r);ctx.lineTo(p.x+Math.cos(a)*p.r*1.25,p.y+Math.sin(a)*p.r*1.25);ctx.stroke();}}
  // head
  const h=seg[N-1],hx=h.x+s*.05,hy=h.y+s*.02,hr=h.r*.95,chew=Math.sin(t*(angry?14:4)+ph);
  // mandibles
  for(const k of [-1,1]){ctx.save();ctx.translate(hx+hr*.85,hy+hr*.45+k*s*.03);ctx.rotate(k*(.35+chew*.25));ctx.beginPath();ctx.moveTo(0,-s*.03);ctx.quadraticCurveTo(s*.16,-s*.04,s*.2,s*.04*k+s*.02);ctx.quadraticCurveTo(s*.1,s*.02,0,s*.03);ctx.closePath();ctx.fillStyle='#5a3a1a';ctx.fill();ctx.strokeStyle='#2a1a0a';ctx.lineWidth=s*.015;ctx.stroke();ctx.restore();}
  // feelers tipped with light
  for(const k of [0,1]){const sw=Math.sin(t*3+k*1.7+ph)*s*.06,bx=hx+hr*(.2+k*.25),by=hy-hr*.85,tx=bx+s*(.18+k*.12)+sw,ty=by-s*.38+k*s*.04;
    ctx.strokeStyle=k?'#2a4a1a':'#1e3a14';ctx.lineWidth=s*.03;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx-s*.02,by-s*.25,tx,ty);ctx.stroke();maGlow(tx,ty,s*.1,'#eaff9a',.7*pulse);ctx.fillStyle='#f6ffd0';maE(tx,ty,s*.03,s*.03);ctx.fill();}
  maBody(hx,hy,hr*1.05,hr,'#7ab866',{lite:'#d8f8c0',dark:'#2e5a26',edge:'#1e4018',lw:s*.03});
  // head plate
  ctx.save();maE(hx,hy,hr*1.05,hr);ctx.clip();ctx.fillStyle='rgba(60,100,40,.55)';maE(hx-hr*.1,hy-hr*.75,hr*.95,hr*.55);ctx.fill();ctx.restore();
  maEye(hx+hr*.5,hy-hr*.15,s*.075,angry?'#c83a20':'#141a0e',t,{seed:ph,noWhite:true,glow:angry});maEye(hx+hr*.15,hy-hr*.22,s*.055,angry?'#c83a20':'#141a0e',t,{seed:ph,noWhite:true});
});

// Cave Bat: a leathery bat on the wing. Big veined ears, a pug nose-leaf, needle fangs, a soft furry body, and wings of
// thin skin stretched over long finger bones, scalloped between the fingertips, that beat hard and fold on the upstroke.
maLook('cavebat',.55,(m,o,s,t,mv)=>{const ph=m.ph||0,sp=mv?15:10,fl=Math.sin(t*sp+ph),bob=Math.sin(t*sp+ph-.8)*s*.12,col='#6a5a7a',angry=!!m.aggroed,by=-s*2.1+bob;
  ctx.save();ctx.translate(0,by);
  const wing=(k)=>{ctx.save();ctx.translate(k*s*.22,-s*.15);ctx.scale(k,1);ctx.rotate(-fl*.55-.05);ctx.scale(1,1-Math.max(0,-fl)*.35);
    const W=[s*.75,-s*.22],T=[[s*1.55,-s*.38],[s*1.6,s*.12],[s*1.2,s*.55],[s*.65,s*.62]],H=[s*.05,s*.42];
    const p=new Path2D();p.moveTo(0,0);p.lineTo(W[0],W[1]);p.lineTo(T[0][0],T[0][1]);let prev=T[0];for(let i=1;i<T.length;i++){const c=T[i],mx=(prev[0]+c[0])/2,my=(prev[1]+c[1])/2;p.quadraticCurveTo(mx-(mx-W[0])*.32,my-(my-W[1])*.32,c[0],c[1]);prev=c;}
    p.quadraticCurveTo(s*.35,s*.42,H[0],H[1]);p.closePath();
    const g=ctx.createLinearGradient(0,-s*.3,s*1.2,s*.6);g.addColorStop(0,'rgba(110,90,120,.96)');g.addColorStop(1,'rgba(60,44,72,.96)');ctx.fillStyle=g;ctx.fill(p);
    // light through the thin skin
    ctx.save();ctx.clip(p);ctx.fillStyle='rgba(200,140,170,.18)';maE(s*.95,s*.1,s*.4,s*.25);ctx.fill();ctx.strokeStyle='rgba(40,24,50,.4)';ctx.lineWidth=s*.012;
    for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(s*(.2+i*.2),-s*.1);ctx.quadraticCurveTo(s*(.25+i*.2),s*.15,s*(.15+i*.18),s*.45);ctx.stroke();}ctx.restore();
    ctx.strokeStyle='#2a1a34';ctx.lineWidth=s*.03;ctx.stroke(p);
    // bones: arm to the wrist, then the fingers
    ctx.lineCap='round';ctx.strokeStyle='#3a2a44';ctx.lineWidth=s*.07;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(W[0],W[1]);ctx.stroke();ctx.lineWidth=s*.035;for(const q of T.slice(0,3)){ctx.beginPath();ctx.moveTo(W[0],W[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();}
    ctx.strokeStyle='rgba(170,150,180,.5)';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(s*.05,-s*.03);ctx.lineTo(W[0],W[1]-s*.02);ctx.stroke();
    // thumb claw
    ctx.strokeStyle='#d8d0c0';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(W[0],W[1]);ctx.quadraticCurveTo(W[0]+s*.08,W[1]-s*.15,W[0]+s*.02,W[1]-s*.18);ctx.stroke();ctx.restore();};
  wing(-1);
  // feet tucked under, claws curled
  for(const k of [-1,1]){ctx.strokeStyle='#2a1a2a';ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(k*s*.1,s*.35);ctx.lineTo(k*s*.13,s*.55);ctx.stroke();ctx.strokeStyle='#d8d0c0';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(k*s*.13,s*.55);ctx.quadraticCurveTo(k*s*.2,s*.62,k*s*.12,s*.65);ctx.stroke();}
  // furry body
  maBody(0,s*.05,s*.32,s*.42,col,{lite:'#a898b0',dark:'#2e2438',lw:s*.03});maFur(0,s*.05,s*.32,s*.42,col,10,s*.07,-2.8,-.3);maStrands(0,s*.08,s*.26,s*.34,col,14,s*.06,5);
  ctx.fillStyle='rgba(200,180,200,.3)';maE(s*.05,s*.15,s*.16,s*.22);ctx.fill();
  wing(1);
  // head: ears, face, nose-leaf, mouth
  const hx=s*.08,hy=-s*.42;
  for(const k of [-1,1]){ctx.save();ctx.translate(hx+k*s*.16,hy-s*.12);ctx.rotate(k*.35+Math.sin(t*3+k+ph)*.06);ctx.beginPath();ctx.moveTo(-s*.1,0);ctx.quadraticCurveTo(-s*.12,-s*.35,s*.0,-s*.48);ctx.quadraticCurveTo(s*.12,-s*.3,s*.1,0);ctx.closePath();
    maFillLit(0,-s*.2,s*.25,col,'#a898b0','#2e2438');ctx.strokeStyle='#2a1a34';ctx.lineWidth=s*.025;ctx.stroke();ctx.fillStyle='rgba(220,140,160,.55)';ctx.beginPath();ctx.moveTo(-s*.05,-s*.03);ctx.quadraticCurveTo(-s*.06,-s*.25,0,-s*.36);ctx.quadraticCurveTo(s*.05,-s*.22,s*.05,-s*.03);ctx.fill();
    ctx.strokeStyle='rgba(120,60,80,.5)';ctx.lineWidth=s*.012;for(const q of [.1,.18,.26]){ctx.beginPath();ctx.moveTo(-s*.04,-s*q);ctx.lineTo(s*.04,-s*q-s*.02);ctx.stroke();}ctx.restore();}
  maBody(hx,hy,s*.27,s*.24,col,{lite:'#b8a8c0',dark:'#2e2438',lw:s*.03});maFur(hx,hy,s*.27,s*.24,col,8,s*.05,-2.6,-.5);
  maEye(hx-s*.06,hy-s*.03,s*.065,angry?'#ffcf3a':'#e8b830',t,{seed:ph,noWhite:true,glow:true});maEye(hx+s*.13,hy-s*.03,s*.065,angry?'#ffcf3a':'#e8b830',t,{seed:ph,noWhite:true,glow:true});
  ctx.fillStyle='#4a2a3a';ctx.beginPath();ctx.moveTo(hx+s*.03,hy+s*.02);ctx.lineTo(hx+s*.1,hy-s*.08);ctx.lineTo(hx+s*.12,hy+s*.04);ctx.closePath();ctx.fill();
  ctx.fillStyle='#b05a6a';maE(hx+s*.06,hy+s*.07,s*.06,s*.035);ctx.fill();ctx.fillStyle='#2a0e16';maE(hx+s*.04,hy+s*.07,s*.012,s*.012);ctx.fill();maE(hx+s*.08,hy+s*.07,s*.012,s*.012);ctx.fill();
  const mo=angry?s*.06:s*.025;ctx.fillStyle='#2a0a14';maE(hx+s*.05,hy+s*.14,s*.09,mo);ctx.fill();ctx.fillStyle='#f6f2e6';for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(hx+s*.05+k*s*.05,hy+s*.13-mo*.6);ctx.lineTo(hx+s*.05+k*s*.035,hy+s*.13+s*.07);ctx.lineTo(hx+s*.05+k*s*.02,hy+s*.13-mo*.6);ctx.fill();}
  ctx.restore();});

// Shriekcap: a tall pointed yellow toadstool with a pale stem, a gaping round mouth and wide eyes. Its cap is ribbed
// and drooping at the tip; it hops on root feet and, when it shrieks, throws its arms up and rings of sound burst out.
maLook('shriekcap',.95,(m,o,s,t,mv)=>{const ph=m.ph||0,yell=!!(m.lunge&&now-m.lunge<.5)||Math.sin(t*1.3+ph)>.82,hop=mv?Math.abs(Math.sin(t*8)):0,sq=mv?1-Math.abs(Math.cos(t*8))*.08:1+Math.sin(t*2.6+ph)*.02,shake=yell?Math.sin(t*60)*s*.02:0,col='#d8c050';
  maGround(s*.95*(1-hop*.2));ctx.save();ctx.translate(shake,-hop*s*.3);ctx.scale(1/sq,sq);
  // root feet
  for(const k of [-1,1]){ctx.strokeStyle='#8a7050';ctx.lineWidth=s*.09;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(k*s*.25,-s*.1);ctx.quadraticCurveTo(k*s*.42,-s*.02,k*s*.55,s*.0);ctx.stroke();ctx.strokeStyle='#c8b090';ctx.lineWidth=s*.04;ctx.stroke();}
  // stem
  const top=-s*1.05;ctx.beginPath();ctx.moveTo(-s*.4,-s*.06);ctx.bezierCurveTo(-s*.46,-s*.5,-s*.36,top+s*.2,-s*.3,top);ctx.lineTo(s*.3,top);ctx.bezierCurveTo(s*.36,top+s*.2,s*.46,-s*.5,s*.4,-s*.06);ctx.quadraticCurveTo(0,s*.04,-s*.4,-s*.06);ctx.closePath();
  maFillLit(0,-s*.55,s*.6,'#efe2c8','#fffaf0','#a89878');ctx.strokeStyle='#7a6a50';ctx.lineWidth=s*.04;ctx.stroke();ctx.save();ctx.clip();ctx.strokeStyle='rgba(140,120,90,.18)';ctx.lineWidth=s*.02;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*s*.13,top);ctx.quadraticCurveTo(i*s*.16,-s*.5,i*s*.15,0);ctx.stroke();}ctx.restore();
  // arms (up when it shrieks)
  for(const k of [-1,1]){ctx.save();ctx.translate(k*s*.4,-s*.6);ctx.rotate(k*(yell?2.4+Math.sin(t*30)*.15:.5+Math.sin(t*2+k)*.15));maBody(0,s*.16,s*.07,s*.18,'#e8dcc0',{lite:'#fffaf0',dark:'#a89878',lw:s*.02});ctx.restore();}
  // face
  const fx=s*.06,fy=-s*.72,eo=yell?1.25:1;for(const ex of [fx-s*.13,fx+s*.15]){maE(ex,fy,s*.085*eo,s*.11*eo);ctx.fillStyle='#fffdf4';ctx.fill();ctx.strokeStyle='#3a2a1a';ctx.lineWidth=s*.02;ctx.stroke();ctx.fillStyle='#1a1008';maE(ex+s*.02,fy+s*.01,s*.045,s*.055);ctx.fill();ctx.fillStyle='#fff';maE(ex,fy-s*.025,s*.018,s*.018);ctx.fill();}
  ctx.strokeStyle='#5a4a30';ctx.lineWidth=s*.022;for(const [ex,k] of [[fx-s*.13,-1],[fx+s*.15,1]]){ctx.beginPath();ctx.moveTo(ex-s*.08,fy-s*.15-(yell?s*.04:0));ctx.lineTo(ex+s*.08,fy-s*.16+k*(yell?-s*.01:s*.01));ctx.stroke();}
  const mh=yell?s*.2:s*.1;ctx.fillStyle='#3a1010';maE(fx+s*.01,fy+s*.3,s*.1+(yell?s*.03:0),mh);ctx.fill();ctx.strokeStyle='#2a0a0a';ctx.lineWidth=s*.02;ctx.stroke();ctx.fillStyle='#c84a4a';maE(fx+s*.01,fy+s*.3+mh*.5,s*.06,mh*.35);ctx.fill();
  ctx.fillStyle='rgba(230,130,110,.4)';maE(fx-s*.24,fy+s*.15,s*.07,s*.04);ctx.fill();maE(fx+s*.3,fy+s*.15,s*.07,s*.04);ctx.fill();
  // gills under the cap
  const cb=top+s*.05,q=Math.sin(t*3+ph)*s*.03+(yell?Math.sin(t*40)*s*.04:0);ctx.fillStyle='#8a7038';maE(0,cb,s*.85,s*.14);ctx.fill();ctx.strokeStyle='rgba(60,40,10,.6)';ctx.lineWidth=s*.015;for(let i=-6;i<=6;i++){ctx.beginPath();ctx.moveTo(i*s*.12,cb+s*.1);ctx.lineTo(i*s*.03,cb-s*.04);ctx.stroke();}
  // the cap: a tall drooping cone, ribbed, the rim waving
  const tipx=s*.25+q*2,tipy=-s*2.75+q;const cap=new Path2D();cap.moveTo(-s*.95,cb);
  for(let i=0;i<=8;i++){const u=i/8,x=-s*.95+u*s*1.9,y=cb+Math.sin(u*Math.PI*4)*s*.03+s*.02;cap.lineTo(x,y);}
  cap.bezierCurveTo(s*.75,cb-s*.4,s*.3,-s*1.9,tipx+s*.1,tipy+s*.18);cap.quadraticCurveTo(tipx+s*.2,tipy+s*.35,tipx+s*.28,tipy+s*.3);cap.quadraticCurveTo(tipx,tipy-s*.02,tipx-s*.05,tipy+s*.08);cap.bezierCurveTo(-s*.35,-s*1.9,-s*.75,cb-s*.4,-s*.95,cb);cap.closePath();
  ctx.save();ctx.clip(cap);ctx.beginPath();ctx.rect(-s*1.2,-s*3.2,s*2.6,s*3);maFillLit(-s*.1,-s*1.6,s*1.1,col,'#fff0a0','#7a5a10');
  ctx.strokeStyle='rgba(110,80,10,.5)';ctx.lineWidth=s*.04;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(i*s*.28,cb+s*.05);ctx.quadraticCurveTo(i*s*.13,-s*1.7,tipx,tipy+s*.1);ctx.stroke();}
  ctx.strokeStyle='rgba(255,250,200,.35)';ctx.lineWidth=s*.025;for(let i=-3;i<=2;i++){ctx.beginPath();ctx.moveTo(i*s*.28+s*.1,cb+s*.05);ctx.quadraticCurveTo(i*s*.13+s*.06,-s*1.7,tipx,tipy+s*.12);ctx.stroke();}
  ctx.fillStyle='rgba(255,255,230,.35)';maE(-s*.35,-s*1.5,s*.12,s*.5,.2);ctx.fill();ctx.restore();ctx.strokeStyle='#5a4008';ctx.lineWidth=s*.04;ctx.stroke(cap);
  // sound rings
  if(yell){const k=(t*2.5)%1;ctx.lineCap='round';for(let i=0;i<3;i++){const r=s*(.5+((k+i/3)%1)*1.3),a=1-((k+i/3)%1);ctx.strokeStyle=`rgba(255,244,190,${(a*.8).toFixed(3)})`;ctx.lineWidth=s*.06*a+s*.02;ctx.beginPath();ctx.arc(fx+s*.1,fy+s*.3,r,-.55,.55);ctx.stroke();}}
  ctx.restore();});

// Stone Crab: a crab whose shell has turned to rock: a broad lumpy carapace of grey stone with cracks, moss, a barnacle
// or two and a glint of crystal, two heavy claws that snap, eyes on stalks, and eight jointed walking legs. It blows
// bubbles now and then.
maLook('stonecrab',1.25,(m,o,s,t,mv)=>{const ph=m.ph||0,col='#8a8478',angry=!!m.aggroed,gait=t*(mv?11:0),br=Math.sin(t*1.4+ph)*s*.02,sh=-s*.72+br+(mv?Math.abs(Math.sin(gait))*-s*.04:0),R=seeded(31);maGround(s*1.5);
  const leg=(k,i)=>{const far=k<0,phase=gait+i*1.3+(far?Math.PI:0),lift=mv?Math.max(0,Math.sin(phase))*s*.14:0,sw=mv?Math.cos(phase)*s*.08:0,ox=s*(.15+i*.0),
      al=1.1-i*.2,be=1.25-i*.12,hx=k*s*(.62+i*.1)+s*.05,hy=sh+s*.02-i*s*.02,kx=hx+k*Math.cos(al)*s*.6+sw*.5,ky=hy-Math.sin(al)*s*.6-lift,fy=(far?-s*.1:s*.03)+(i-1.5)*s*.035-lift*.4,fx=kx+k*(fy-ky)/Math.tan(be)+sw;
    const c=far?'#5a564c':'#7a7468',d=far?'#2a2820':'#3a3630';ctx.lineCap='round';ctx.lineJoin='round';
    ctx.strokeStyle=d;ctx.lineWidth=s*.15-i*s*.01;ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(kx,ky);ctx.stroke();ctx.lineWidth=s*.1;ctx.beginPath();ctx.moveTo(kx,ky);ctx.lineTo(fx,fy);ctx.stroke();
    ctx.strokeStyle=c;ctx.lineWidth=s*.1-i*s*.01;ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(kx,ky);ctx.stroke();ctx.lineWidth=s*.06;ctx.beginPath();ctx.moveTo(kx,ky);ctx.lineTo(fx,fy);ctx.stroke();
    ctx.fillStyle=d;maE(kx,ky,s*.075,s*.075);ctx.fill();ctx.fillStyle=c;maE(kx,ky,s*.05,s*.05);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.22)';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(hx,hy-s*.03);ctx.lineTo(kx,ky-s*.03);ctx.stroke();
    ctx.fillStyle=d;ctx.beginPath();ctx.moveTo(fx-s*.035,fy-s*.02);ctx.lineTo(fx+k*s*.06,fy+s*.05);ctx.lineTo(fx+s*.035,fy-s*.02);ctx.fill();};
  for(let i=3;i>=0;i--)leg(-1,i);
  // claws: an arm from under the shell's front, then a heavy pincer; the far claw is smaller and darker
  const claw=(far)=>{const sn=Math.max(0,Math.sin(t*(angry?9:2.2)+ph+(far?1.4:0))),open=angry?.15+sn*.55:.08+sn*.2,big=far?.85:1.25,c=far?'#7a7468':'#a09888',bx=s*(far?.55:.75),by=sh+s*(far?-.05:.12);
    ctx.save();ctx.translate(bx,by);ctx.scale(big,big);const raise=angry?-.5+Math.sin(t*4+(far?1:0))*.2:-.15+Math.sin(t*1.5+ph+(far?1:0))*.08;ctx.rotate(raise);
    ctx.lineCap='round';ctx.strokeStyle='#3a3630';ctx.lineWidth=s*.2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.35,-s*.25);ctx.lineTo(s*.62,-s*.35);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.14;ctx.stroke();
    ctx.translate(s*.65,-s*.38);ctx.rotate(-.35);
    // palm and fixed finger
    const palm=new Path2D();palm.moveTo(-s*.08,-s*.18);palm.bezierCurveTo(s*.2,-s*.3,s*.45,-s*.2,s*.62,-s*.04);palm.quadraticCurveTo(s*.45,-s*.02,s*.3,s*.02);palm.bezierCurveTo(s*.32,s*.18,s*.1,s*.24,-s*.08,s*.16);palm.closePath();
    ctx.fillStyle='#2a2820';ctx.save();ctx.translate(-s*.02,s*.03);ctx.fill(palm);ctx.restore();ctx.save();ctx.clip(palm);ctx.beginPath();ctx.rect(-s*.2,-s*.4,s*.9,s*.7);maFillLit(s*.15,-s*.05,s*.35,c,maS(c,45),maS(c,-55));
    ctx.fillStyle='rgba(60,56,48,.5)';for(let i=0;i<5;i++){maE(s*(.0+i*.09),-s*(.08-(i%2)*.1),s*.025,s*.02);ctx.fill();}ctx.restore();ctx.strokeStyle='#2a2820';ctx.lineWidth=s*.03;ctx.stroke(palm);
    // the moving finger
    ctx.save();ctx.translate(s*.28,s*.06);ctx.rotate(open);ctx.beginPath();ctx.moveTo(0,-s*.04);ctx.bezierCurveTo(s*.15,s*.0,s*.3,s*.06,s*.38,s*.02);ctx.quadraticCurveTo(s*.2,s*.12,0,s*.07);ctx.closePath();maFillLit(s*.15,s*.02,s*.2,c,maS(c,40),maS(c,-55));ctx.strokeStyle='#2a2820';ctx.lineWidth=s*.025;ctx.stroke();
    ctx.fillStyle='#e8e0cc';for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(s*i*.08,-s*.015+s*i*.005);ctx.lineTo(s*(i*.08+.02),-s*.05);ctx.lineTo(s*(i*.08+.04),-s*.01+s*i*.005);ctx.fill();}ctx.restore();
    ctx.fillStyle='#e8e0cc';for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(s*(.3+i*.07),-s*.02);ctx.lineTo(s*(.32+i*.07),s*.03);ctx.lineTo(s*(.34+i*.07),-s*.025);ctx.fill();}
    ctx.restore();};
  claw(true);
  // eye stalks
  for(const k of [0,1]){const tw=Math.sin(t*2.3+k*2+ph)*.15+(angry?-.1:0),bx=s*(.6+k*.2),by=sh-s*.32;ctx.save();ctx.translate(bx,by);ctx.rotate(tw);ctx.strokeStyle='#3a3630';ctx.lineWidth=s*.08;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.04,-s*.3);ctx.stroke();ctx.strokeStyle='#8a8478';ctx.lineWidth=s*.05;ctx.stroke();
    maEye(s*.05,-s*.36,s*.075,angry?'#c83020':'#101010',t,{seed:ph+k,noWhite:true,glow:angry,every:5.1});ctx.restore();}
  // the stone shell
  const shell=new Path2D();shell.moveTo(-s*1.05,sh+s*.05);shell.bezierCurveTo(-s*1.15,sh-s*.4,-s*.6,sh-s*.62,s*.05,sh-s*.6);shell.bezierCurveTo(s*.7,sh-s*.6,s*1.05,sh-s*.4,s*1.02,sh-s*.02);
  for(let i=0;i<5;i++){const u=i/4;shell.lineTo(s*(1.0-u*.1),sh+s*(.02+u*.05)+(i%2)*s*.04);}
  shell.bezierCurveTo(s*.6,sh+s*.28,-s*.6,sh+s*.3,-s*1.05,sh+s*.05);shell.closePath();
  ctx.fillStyle='#2a2820';ctx.save();ctx.translate(0,s*.04);ctx.fill(shell);ctx.restore();
  ctx.save();ctx.clip(shell);ctx.beginPath();ctx.rect(-s*1.3,sh-s*.8,s*2.6,s*1.2);maFillLit(-s*.1,sh-s*.3,s*1.1,col,'#c8c2b4','#3a3630');
  // rock lumps, pits and cracks
  for(let i=0;i<22;i++){const x=(R()-.5)*s*2,y=sh-R()*s*.55+s*.05,r=s*(.04+R()*.09);ctx.fillStyle=R()<.5?'rgba(220,214,200,.35)':'rgba(40,36,30,.3)';maE(x,y,r,r*.7,R()*3);ctx.fill();}
  ctx.strokeStyle='rgba(30,28,22,.6)';ctx.lineWidth=s*.02;for(let i=0;i<4;i++){let x=(R()-.5)*s*1.6,y=sh-s*.45+R()*s*.2;ctx.beginPath();ctx.moveTo(x,y);for(let j=0;j<3;j++){x+=(R()-.3)*s*.2;y+=R()*s*.15;ctx.lineTo(x,y);}ctx.stroke();}
  // moss on top
  for(let i=0;i<9;i++){const x=-s*.7+i*s*.15+(R()-.5)*s*.08,y=sh-s*.55+Math.abs(x)*s*.0002+Math.pow(x/s,2)*s*.3;ctx.fillStyle=i%2?'rgba(90,130,60,.85)':'rgba(120,160,70,.8)';maE(x,y,s*(.08+R()*.05),s*.05);ctx.fill();}
  // the shell's front edge in shade
  ctx.fillStyle='rgba(30,28,22,.35)';ctx.beginPath();ctx.ellipse(0,sh+s*.22,s*1.1,s*.2,0,0,7);ctx.fill();ctx.restore();
  ctx.strokeStyle='#2a2820';ctx.lineWidth=s*.04;ctx.stroke(shell);
  // barnacles and a glinting crystal
  for(const [x,y] of [[-s*.55,sh-s*.35],[-s*.35,sh-s*.48]]){maBody(x,y,s*.07,s*.05,'#d8d0c0',{lw:s*.015});ctx.fillStyle='#3a3630';maE(x,y-s*.01,s*.025,s*.015);ctx.fill();}
  ctx.save();ctx.translate(s*.25,sh-s*.55);ctx.rotate(.2);ctx.beginPath();ctx.moveTo(-s*.06,0);ctx.lineTo(-s*.03,-s*.2);ctx.lineTo(s*.03,-s*.24);ctx.lineTo(s*.06,0);ctx.closePath();ctx.fillStyle='rgba(160,220,255,.9)';ctx.fill();ctx.strokeStyle='#3a6a8a';ctx.lineWidth=s*.015;ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.moveTo(-s*.04,-s*.02);ctx.lineTo(-s*.02,-s*.18);ctx.lineTo(0,-s*.18);ctx.lineTo(-s*.01,-s*.02);ctx.fill();
  const tw=Math.max(0,Math.sin(t*2+ph))**8;if(tw>.05){ctx.strokeStyle=`rgba(255,255,255,${tw})`;ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(0,-s*.34);ctx.lineTo(0,-s*.14);ctx.moveTo(-s*.1,-s*.24);ctx.lineTo(s*.1,-s*.24);ctx.stroke();}ctx.restore();
  // mouth parts and bubbles
  ctx.fillStyle='#4a4038';maE(s*.95,sh+s*.12,s*.1,s*.06);ctx.fill();
  for(let i=0;i<3;i++){const k=((t*.5+i*.33+ph*.1)%1);if(k>.6)continue;const bx=s*(1.05+k*.3)+Math.sin(k*9+i)*s*.05,by=sh+s*.05-k*s*.6,r=s*(.04+i*.015);ctx.strokeStyle=`rgba(220,240,255,${(.8*(1-k/.6)).toFixed(3)})`;ctx.lineWidth=s*.015;maE(bx,by,r,r);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.6)';maE(bx-r*.35,by-r*.35,r*.25,r*.25);ctx.fill();}
  for(let i=3;i>=0;i--)leg(1,i);
  claw(false);});

// Crystal Mite: a round armoured mite with a cluster of ice-blue crystals grown out of its back, each a faceted prism
// that catches the light and sparkles, eight short quick legs, feeler palps, and two beady eyes.
maLook('crystalmite',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,col='#5a6a80',angry=!!m.aggroed,gait=t*(mv?16:0),by=-s*.55+Math.sin(t*2+ph)*s*.015+(mv?Math.abs(Math.sin(gait))*-s*.03:0);maGround(s*1.15);
  maGlow(0,by-s*.8,s*1.3,'#a8e0ff',.18);
  const leg=(k,i)=>{const far=k<0,phase=gait+i*1.6+(far?Math.PI:0),lift=mv?Math.max(0,Math.sin(phase))*s*.12:0,sw=mv?Math.cos(phase)*s*.1:0,hx=s*(-.3+i*.2),hy=by+s*.22,fx=hx+s*(i-1.5)*.55+sw+(far?s*.1:0),fy=(far?-s*.07:s*.03)-lift,kx=hx+s*(i-1.5)*.38+(far?s*.06:0),ky=by-s*.02-lift+(far?-s*.04:0);
    const c=far?'#2e3848':'#4a5a70';ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#141a24';ctx.lineWidth=s*.1;ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(kx,ky);ctx.lineTo(fx,fy);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.06;ctx.stroke();
    ctx.fillStyle='#a8d8f0';maE(kx,ky,s*.03,s*.03);ctx.fill();};
  for(let i=0;i<4;i++)leg(-1,i);
  // body
  maBody(0,by,s*.62,s*.42,col,{lite:'#9ab0c8',dark:'#1e2836',lw:s*.035});
  ctx.save();maE(0,by,s*.62,s*.42);ctx.clip();ctx.strokeStyle='rgba(20,28,40,.5)';ctx.lineWidth=s*.02;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.ellipse(i*s*.22,by,s*.12,s*.45,0,-1.5,1.5);ctx.stroke();}ctx.fillStyle='rgba(180,220,255,.15)';maE(LX*s*.2,by-s*.2,s*.3,s*.12);ctx.fill();ctx.restore();
  // crystals: faceted prisms with a light and a dark face, translucent
  const CR=[[-.32,-.15,.55,-.5],[-.12,-.25,.85,-.2],[.08,-.22,1.0,.05],[.27,-.12,.7,.35],[-.48,-.02,.38,-.85],[.1,-.05,.5,.6]];
  for(const [x,y,h,a] of CR){ctx.save();ctx.translate(x*s,by+y*s);ctx.rotate(a*.55);const w=s*.1,H=h*s*.85;
    ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(-w,-H*.75);ctx.lineTo(0,-H);ctx.lineTo(0,0);ctx.closePath();ctx.fillStyle='rgba(200,236,255,.88)';ctx.fill();
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-H);ctx.lineTo(w,-H*.75);ctx.lineTo(w,0);ctx.closePath();ctx.fillStyle='rgba(110,170,220,.85)';ctx.fill();
    ctx.strokeStyle='#2a5a80';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(-w,-H*.75);ctx.lineTo(0,-H);ctx.lineTo(w,-H*.75);ctx.lineTo(w,0);ctx.stroke();ctx.strokeStyle='rgba(42,90,128,.5)';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-H);ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.moveTo(-w*.75,-H*.1);ctx.lineTo(-w*.75,-H*.65);ctx.lineTo(-w*.45,-H*.7);ctx.lineTo(-w*.45,-H*.1);ctx.fill();
    const tw=Math.max(0,Math.sin(t*1.7+x*9+ph))**10;if(tw>.05){ctx.strokeStyle=`rgba(255,255,255,${tw.toFixed(3)})`;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(0,-H-s*.12);ctx.lineTo(0,-H+s*.12);ctx.moveTo(-s*.12,-H);ctx.lineTo(s*.12,-H);ctx.stroke();maGlow(0,-H,s*.15,'#ffffff',tw*.8);}ctx.restore();}
  // head, palps, eyes
  const hx=s*.62,hy=by+s*.08;for(const k of [0,1]){const sw=Math.sin(t*(angry?12:4)+k*2)*s*.04;ctx.strokeStyle=k?'#4a5a70':'#2e3848';ctx.lineWidth=s*.05;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(hx+s*.1,hy+s*.05);ctx.quadraticCurveTo(hx+s*.25,hy-s*.02+sw,hx+s*.32,hy+s*.12+sw);ctx.stroke();}
  maBody(hx,hy,s*.2,s*.17,col,{lite:'#9ab0c8',dark:'#1e2836',lw:s*.03});
  maEye(hx+s*.08,hy-s*.05,s*.05,angry?'#40c0ff':'#0a0c10',t,{seed:ph,noWhite:true,glow:angry});maEye(hx-s*.04,hy-s*.06,s*.045,angry?'#40c0ff':'#0a0c10',t,{seed:ph,noWhite:true});
  for(let i=0;i<4;i++)leg(1,i);});

// Gloomcap (and its king): a heavy, drooping violet toadstool that sulks. Its gills glow from underneath and light its
// pale stem, its cap is blotched and sweats glowing drips that fall, spores drift off it, and its sleepy eyes snap open
// and glow when it hunts. The king wears a gold crown with gems, a velvet cape with an ermine collar, and carries a
// staff topped with a glowing spore-orb.
function maGloom(m,o,s,t,mv,king){const ph=m.ph||0,angry=!!m.aggroed,col=king?'#4a2a6a':'#6a4a8a',step=mv?Math.sin(t*7):0,bob=Math.abs(step)*s*.05+Math.sin(t*1.6+ph)*s*.02,R=seeded(king?77:55),pulse=.7+.3*Math.sin(t*2+ph);
  maGround(s*1.3);maGlow(0,-s*.05,s*1.6,'#c8a0ff',.18*pulse);
  // cape behind the stem (king)
  if(king){const sway=Math.sin(t*1.3+ph)*s*.05;ctx.beginPath();ctx.moveTo(-s*.42,-s*.95);ctx.bezierCurveTo(-s*.9,-s*.6,-s*1.1+sway,-s*.2,-s*1.05+sway,s*.02);ctx.lineTo(s*.2,s*.02);ctx.bezierCurveTo(s*.4,-s*.3,s*.45,-s*.7,s*.42,-s*.95);ctx.closePath();
    maFillLit(-s*.4,-s*.5,s*.8,'#8a1a3a','#c8406a','#3a0618');ctx.strokeStyle='#2a0410';ctx.lineWidth=s*.025;ctx.stroke();ctx.save();ctx.clip();ctx.strokeStyle='rgba(30,0,10,.35)';ctx.lineWidth=s*.04;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-s*(.3+i*.15),-s*.85);ctx.quadraticCurveTo(-s*(.5+i*.15)+sway,-s*.4,-s*(.45+i*.16)+sway,0);ctx.stroke();}ctx.restore();
    ctx.strokeStyle='#e8b030';ctx.lineWidth=s*.035;ctx.beginPath();ctx.moveTo(-s*1.05+sway,s*.0);ctx.lineTo(s*.2,s*.0);ctx.stroke();}
  // root feet
  for(const k of [-1,1]){const l=mv?Math.max(0,step*k)*s*.12:0;maBody(k*s*.35+(mv?step*k*s*.05:0),-s*.07-l,s*.2,s*.1,'#b8a8c8',{lite:'#e8dcf0',dark:'#5a4a6a',lw:s*.02});}
  // stem: pale, bulging at the base, lit violet from the gills above
  const top=-s*1.18-bob,sw=s*.42;ctx.beginPath();ctx.moveTo(-sw*1.1,-s*.1);ctx.bezierCurveTo(-sw*1.3,-s*.45,-sw*.85,top+s*.3,-sw*.8,top);ctx.lineTo(sw*.8,top);ctx.bezierCurveTo(sw*.85,top+s*.3,sw*1.3,-s*.45,sw*1.1,-s*.1);ctx.quadraticCurveTo(0,s*.04,-sw*1.1,-s*.1);ctx.closePath();
  maFillLit(0,-s*.5,s*.6,'#ddd0e8','#f8f0ff','#7a6a8a');ctx.strokeStyle='#4a3a5a';ctx.lineWidth=s*.035;ctx.stroke();
  ctx.save();ctx.clip();const lg=ctx.createLinearGradient(0,top,0,top+s*.5);lg.addColorStop(0,`rgba(200,150,255,${(.55*pulse).toFixed(3)})`);lg.addColorStop(1,'rgba(200,150,255,0)');ctx.fillStyle=lg;ctx.fillRect(-s,top,s*2,s*.5);
  ctx.strokeStyle='rgba(90,70,110,.18)';ctx.lineWidth=s*.02;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(i*s*.11,top);ctx.quadraticCurveTo(i*s*.14,-s*.5,i*s*.15,0);ctx.stroke();}ctx.restore();
  // a torn veil ring
  ctx.beginPath();ctx.moveTo(-sw*.85,top+s*.22);ctx.quadraticCurveTo(0,top+s*.34,sw*.85,top+s*.22);for(let i=0;i<=6;i++){const u=i/6;ctx.lineTo(sw*(.9-u*1.8),top+s*(.34+(i%2)*.06)+Math.sin(u*9)*s*.01);}ctx.closePath();ctx.fillStyle='rgba(236,226,246,.9)';ctx.fill();ctx.strokeStyle='#7a6a8a';ctx.lineWidth=s*.02;ctx.stroke();
  // face
  const fx=s*.05,fy=-s*.62-bob*.5;
  for(const ex of [fx-s*.15,fx+s*.16]){if(angry){maGlow(ex,fy,s*.18,'#d080ff',.55*pulse);ctx.fillStyle='#1a0a2a';ctx.beginPath();ctx.moveTo(ex-s*.1,fy-s*.03);ctx.quadraticCurveTo(ex,fy+s*.06,ex+s*.1,fy-s*.05);ctx.quadraticCurveTo(ex,fy-s*.08,ex-s*.1,fy-s*.03);ctx.fill();ctx.fillStyle='#e8b8ff';maE(ex+s*.01,fy-s*.015,s*.035,s*.022);ctx.fill();}
    else{ctx.strokeStyle='#2a1a3a';ctx.lineWidth=s*.03;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(ex-s*.09,fy-s*.01);ctx.quadraticCurveTo(ex,fy+s*.05,ex+s*.09,fy-s*.01);ctx.stroke();ctx.strokeStyle='rgba(90,60,120,.45)';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(ex-s*.07,fy+s*.07);ctx.quadraticCurveTo(ex,fy+s*.1,ex+s*.07,fy+s*.07);ctx.stroke();}}
  ctx.strokeStyle='#2a1a3a';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(fx-s*.12,fy+s*.3);ctx.quadraticCurveTo(fx,fy+s*.2,fx+s*.13,fy+s*.3);ctx.stroke();
  if(angry){ctx.fillStyle='#f4ecff';for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(fx+k*s*.07,fy+s*.235);ctx.lineTo(fx+k*s*.05,fy+s*.32);ctx.lineTo(fx+k*s*.03,fy+s*.225);ctx.fill();}}
  if(king){// a long drooping moustache of gill-fringe
    for(const k of [-1,1]){ctx.fillStyle='#8a7aa0';ctx.beginPath();ctx.moveTo(fx,fy+s*.16);ctx.quadraticCurveTo(fx+k*s*.2,fy+s*.1,fx+k*s*.3,fy+s*.32);ctx.quadraticCurveTo(fx+k*s*.18,fy+s*.22,fx,fy+s*.2);ctx.fill();}}
  // gills underneath, glowing
  const cb=top-s*.02,cw=s*1.35;maGlow(0,cb+s*.1,s*1.1,'#c8a0ff',.4*pulse);ctx.fillStyle='#3a2050';maE(0,cb,cw*.95,s*.2);ctx.fill();
  ctx.save();maE(0,cb,cw*.95,s*.2);ctx.clip();const gg=ctx.createRadialGradient(0,cb,s*.1,0,cb,cw);gg.addColorStop(0,`rgba(230,190,255,${pulse.toFixed(3)})`);gg.addColorStop(1,'rgba(150,90,220,.4)');ctx.fillStyle=gg;ctx.fillRect(-cw,cb-s*.3,cw*2,s*.6);
  ctx.strokeStyle='rgba(60,20,90,.55)';ctx.lineWidth=s*.015;for(let i=-14;i<=14;i++){ctx.beginPath();ctx.moveTo(i*s*.03,cb);ctx.lineTo(i*s*.095,cb+s*.2);ctx.stroke();}ctx.restore();
  // the cap: a heavy droop, lumpy rim
  const cap=new Path2D(),ht=s*1.25;cap.moveTo(-cw,cb+s*.05);cap.bezierCurveTo(-cw*1.1,cb-ht*.55,-cw*.6,cb-ht*1.02,0,cb-ht);cap.bezierCurveTo(cw*.6,cb-ht*1.02,cw*1.1,cb-ht*.55,cw,cb+s*.05);
  for(let i=0;i<=10;i++){const u=i/10;cap.lineTo(cw*(1-u*2),cb+s*(.06+Math.sin(u*Math.PI*5)*.035));}cap.closePath();
  ctx.save();ctx.clip(cap);ctx.beginPath();ctx.rect(-cw*1.2,cb-ht*1.2,cw*2.4,ht*1.4);maFillLit(-s*.2,cb-ht*.6,cw,col,maS(col,60),maS(col,-60));
  for(let i=0;i<14;i++){const a=R()*Math.PI,d=.3+R()*.6,x=-Math.cos(a)*cw*d,y=cb-Math.sin(a)*ht*d*.95,r=s*(.06+R()*.1);ctx.fillStyle=R()<.6?maC(maS(col,40),.45):maC(maS(col,-40),.4);maE(x,y,r,r*.75,R()*2);ctx.fill();}
  ctx.fillStyle='rgba(255,255,255,.2)';maE(-cw*.4,cb-ht*.72,cw*.3,ht*.12,-.4);ctx.fill();ctx.fillStyle='rgba(20,0,30,.3)';maE(0,cb+s*.02,cw,s*.15);ctx.fill();ctx.restore();
  ctx.strokeStyle='#1e0a2e';ctx.lineWidth=s*.04;ctx.stroke(cap);
  // glowing drips that swell and fall
  for(let i=0;i<5;i++){const x=cw*(-.8+i*.4)+s*.03,c=((t*.45+i*.37+ph*.2)%1),len=s*(.06+Math.min(c,.7)*.22),y0=cb+s*.06;
    ctx.fillStyle=maC('#c890ff',.85);ctx.beginPath();ctx.moveTo(x-s*.05,y0);ctx.quadraticCurveTo(x-s*.05,y0+len,x,y0+len+s*.04);ctx.quadraticCurveTo(x+s*.05,y0+len,x+s*.05,y0);ctx.fill();
    if(c>.7){const k=(c-.7)/.3,dy=y0+len+k*k*(-cb);if(dy<0){maGlow(x,dy,s*.1,'#d0a0ff',.6*(1-k));ctx.fillStyle=`rgba(220,180,255,${(1-k*.6).toFixed(3)})`;maE(x,dy,s*.035,s*.05);ctx.fill();}}}
  // drifting spores
  for(let i=0;i<5;i++){const k=((t*.18+i*.21+ph*.1)%1),sx=Math.sin(i*2.3+t*.6)*cw*.9,sy=cb-ht*.6-k*s*1.4;ctx.globalAlpha=Math.sin(k*Math.PI)*.8;maGlow(sx,sy,s*.08,'#e0c0ff',.9);ctx.globalAlpha=1;}
  // staff (king, held in the near hand)
  if(king){const sx=s*1.15,sa=Math.sin(t*1.2+ph)*.05+(angry?-.15:0);ctx.save();ctx.translate(sx,-s*.55-bob);ctx.rotate(sa);
    ctx.strokeStyle='#2a1a0a';ctx.lineWidth=s*.1;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,s*.55);ctx.lineTo(s*.05,-s*1.25);ctx.stroke();ctx.strokeStyle='#6a4a2a';ctx.lineWidth=s*.06;ctx.stroke();
    const oy=-s*1.42;maGlow(s*.05,oy,s*.55,'#c890ff',.6*pulse);ctx.strokeStyle='#e8b030';ctx.lineWidth=s*.03;for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(s*.05,-s*1.2);ctx.quadraticCurveTo(s*.05+k*s*.2,oy+s*.05,s*.05+k*s*.03,oy-s*.15);ctx.stroke();}
    const g=ctx.createRadialGradient(s*.0,oy-s*.05,s*.01,s*.05,oy,s*.14);g.addColorStop(0,'#ffffff');g.addColorStop(.4,'#e0b8ff');g.addColorStop(1,'#7a3ab8');ctx.fillStyle=g;maE(s*.05,oy,s*.14,s*.14);ctx.fill();ctx.restore();
    ctx.strokeStyle='#4a3a5a';ctx.lineWidth=s*.16;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(s*.4,-s*.62-bob);ctx.quadraticCurveTo(s*.8,-s*.35-bob,sx-s*.05,-s*.52-bob);ctx.stroke();ctx.strokeStyle='#ddd0e8';ctx.lineWidth=s*.11;ctx.stroke();maBody(sx-s*.02,-s*.55-bob,s*.12,s*.1,'#ddd0e8',{lw:s*.02});}
  if(king){// crown
    const cy2=cb-ht*.97,w=s*.5;ctx.save();ctx.translate(-s*.05,cy2);ctx.rotate(-.06);ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(-w*1.05,-w*.7);ctx.lineTo(-w*.55,-w*.32);ctx.lineTo(0,-w*1.0);ctx.lineTo(w*.55,-w*.32);ctx.lineTo(w*1.05,-w*.7);ctx.lineTo(w,0);ctx.quadraticCurveTo(0,w*.15,-w,0);ctx.closePath();
    const g=ctx.createLinearGradient(0,-w,0,w*.1);g.addColorStop(0,'#fff0a0');g.addColorStop(.5,'#e8b030');g.addColorStop(1,'#8a5a10');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#5a3a08';ctx.lineWidth=s*.03;ctx.stroke();
    ctx.strokeStyle='#fff0b0';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(-w*.95,-w*.12);ctx.quadraticCurveTo(0,w*.02,w*.95,-w*.12);ctx.stroke();
    for(const [gx,gy,gc] of [[0,-w*.35,'#d82a4a'],[-w*.55,-w*.15,'#3a8ae8'],[w*.55,-w*.15,'#3a8ae8']]){const r=s*.07,gr=ctx.createRadialGradient(gx-r*.3,gy-r*.3,0,gx,gy,r);gr.addColorStop(0,'#fff');gr.addColorStop(.3,gc);gr.addColorStop(1,maS(gc,-60));ctx.fillStyle=gr;maE(gx,gy,r,r);ctx.fill();}
    for(const px of [-w*1.05,0,w*1.05]){ctx.fillStyle='#fff0a0';maE(px,px?-w*.72:-w*1.02,s*.04,s*.04);ctx.fill();}
    const tw=Math.max(0,Math.sin(t*1.5+ph))**12;if(tw>.05){ctx.strokeStyle=`rgba(255,255,255,${tw.toFixed(3)})`;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(0,-w*1.3);ctx.lineTo(0,-w*.75);ctx.moveTo(-s*.15,-w*1.02);ctx.lineTo(s*.15,-w*1.02);ctx.stroke();}ctx.restore();
}}
maLook('gloomcap',1.0,(m,o,s,t,mv)=>maGloom(m,o,s,t,mv,false));
maLook('gloomking',1.0,(m,o,s,t,mv)=>maGloom(m,o,s,t,mv,true));

// Deepshade: a wraith of living shadow in a hooded, tattered cloak. The hood holds only darkness and two pale cold
// eyes; the ragged hem streams and frays into smoke; two long shadow hands with thin fingers drift out of the sleeves
// and reach for you when it hunts; a faint violet rim of light catches its edge.
maLook('deepshade',.6,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,col='#2a2a40',fy=-s*1.35+Math.sin(t*1.4+ph)*s*.12,lean=mv?.18:.05,flow=t*(mv?3.2:1.8)+ph;
  maGlow(0,-s*.05,s*1.1,'#000010',.25);
  ctx.save();ctx.translate(0,fy);ctx.rotate(lean);
  // smoke curling off the hem
  for(let i=0;i<6;i++){const k=((t*.4+i/6+ph*.1)%1),x=-s*.5+Math.sin(i*1.7)*s*.4-k*s*.6*(mv?1.4:.6),y=s*.75+k*s*.1-k*s*.5,r=s*(.12+k*.25);ctx.fillStyle=`rgba(30,28,50,${(.35*(1-k)).toFixed(3)})`;maE(x,y,r,r*.8);ctx.fill();}
  // far sleeve and hand
  const hand=(far)=>{const reach=angry?1:0,sw=Math.sin(t*2+ph+(far?1.5:0)),sx=far?-s*.05:s*.15,sy=-s*.15,hx=sx+s*(.45+reach*.45)+sw*s*.06,hy=sy+s*(.25-reach*.25)+sw*s*.05;
    ctx.fillStyle=far?'#16162a':'#20203a';ctx.beginPath();ctx.moveTo(sx-s*.12,sy-s*.12);ctx.quadraticCurveTo(hx-s*.2,hy-s*.25,hx-s*.05,hy-s*.1);ctx.lineTo(hx-s*.1,hy+s*.12);ctx.quadraticCurveTo(hx-s*.35,hy+s*.1,sx+s*.05,sy+s*.25);ctx.closePath();ctx.fill();
    ctx.strokeStyle=far?'rgba(60,50,100,.5)':'rgba(150,120,220,.45)';ctx.lineWidth=s*.02;ctx.stroke();
    ctx.strokeStyle=far?'#0c0c18':'#141424';ctx.lineCap='round';for(let f=0;f<4;f++){const a=-.5+f*.32+sw*.1+(angry?-.2:.2),l=s*(.22+(f===1||f===2?.06:0));ctx.lineWidth=s*.035;ctx.beginPath();ctx.moveTo(hx-s*.05,hy);const mx=hx-s*.05+Math.cos(a)*l*.55,my=hy+Math.sin(a)*l*.55;ctx.lineTo(mx,my);ctx.lineTo(mx+Math.cos(a+(angry?.6:.9))*l*.5,my+Math.sin(a+(angry?.6:.9))*l*.5);ctx.stroke();}
    if(angry&&!far)maGlow(hx+s*.1,hy,s*.3,'#8a6aff',.25);};
  hand(true);
  // the cloak: a hood narrowing to a streaming, ragged hem
  const cl=new Path2D();cl.moveTo(s*.05,-s*1.05);cl.bezierCurveTo(s*.45,-s*1.05,s*.55,-s*.55,s*.45,-s*.25);cl.bezierCurveTo(s*.4,s*.1,s*.45,s*.4,s*.35,s*.6);
  const N=7;for(let i=0;i<=N;i++){const u=i/N,x=s*.35-u*s*1.1-Math.sin(u*Math.PI)*s*.05,y=s*(.62+(i%2?.05:.3)+Math.sin(flow*2+i*1.7)*.08)+(i%2?0:u*s*.1);if(i%2)cl.lineTo(x,y);else cl.quadraticCurveTo(x+s*.08,y-s*.1,x,y);}
  cl.bezierCurveTo(-s*.75,s*.2,-s*.55,-s*.3,-s*.45,-s*.6);cl.bezierCurveTo(-s*.4,-s*.95,-s*.25,-s*1.08,s*.05,-s*1.05);cl.closePath();
  const g=ctx.createLinearGradient(0,-s*1.05,0,s*.8);g.addColorStop(0,'#34345a');g.addColorStop(.6,col);g.addColorStop(1,'rgba(20,20,36,.55)');ctx.fillStyle=g;ctx.fill(cl);
  ctx.save();ctx.clip(cl);ctx.strokeStyle='rgba(10,10,20,.5)';ctx.lineWidth=s*.05;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-s*.2+i*s*.15,-s*.5);ctx.quadraticCurveTo(-s*.25+i*s*.12+Math.sin(flow+i)*s*.05,s*.1,-s*.35+i*s*.15+Math.sin(flow*1.3+i)*s*.08,s*.9);ctx.stroke();}
  ctx.strokeStyle='rgba(140,120,220,.35)';ctx.lineWidth=s*.06;ctx.beginPath();ctx.moveTo(s*.1,-s*1.04);ctx.bezierCurveTo(s*.48,-s*1.02,s*.56,-s*.55,s*.46,-s*.25);ctx.stroke();ctx.restore();
  ctx.strokeStyle='rgba(100,90,170,.55)';ctx.lineWidth=s*.02;ctx.stroke(cl);
  // the hood's opening: pure dark, with two cold eyes
  const ho=new Path2D();ho.moveTo(s*.1,-s*.95);ho.bezierCurveTo(s*.42,-s*.9,s*.48,-s*.55,s*.32,-s*.38);ho.bezierCurveTo(s*.15,-s*.3,-s*.08,-s*.4,-s*.1,-s*.6);ho.bezierCurveTo(-s*.12,-s*.82,-s*.02,-s*.95,s*.1,-s*.95);ho.closePath();
  const hg=ctx.createRadialGradient(s*.2,-s*.62,s*.02,s*.18,-s*.62,s*.38);hg.addColorStop(0,'#000004');hg.addColorStop(.75,'#06060e');hg.addColorStop(1,'#1a1a30');ctx.fillStyle=hg;ctx.fill(ho);ctx.strokeStyle='#4a4a7a';ctx.lineWidth=s*.025;ctx.stroke(ho);
  const ec=angry?'#c8a8ff':'#d8e8ff',blink=((t+ph)%5.5)<.12;for(const [ex,er] of [[s*.12,s*.055],[s*.3,s*.05]]){maGlow(ex,-s*.65,s*.2,ec,angry?.7:.45);if(blink){ctx.strokeStyle=ec;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(ex-er,-s*.65);ctx.lineTo(ex+er,-s*.65);ctx.stroke();continue;}
    ctx.fillStyle=ec;ctx.beginPath();ctx.ellipse(ex,-s*.65,er,angry?er*.55:er*.8,angry?(ex<s*.2?.35:-.35):0,0,7);ctx.fill();ctx.fillStyle='#ffffff';maE(ex,-s*.66,er*.4,er*.35);ctx.fill();}
  hand(false);ctx.restore();});

// Cave Troll: a huge hunched troll with grey-green warty hide, moss and small mushrooms on its back, a heavy jaw with
// tusks, a long drooping nose, small mean yellow eyes, a hide loincloth, and a stone-studded club it drags or swings.
maLook('cavetroll',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,col='#6a7a5a',step=mv?Math.sin(t*5.5):0,br=Math.sin(t*1.3+ph),sway=step*s*.06,R=seeded(91);maGround(s*1.3);
  const hipY=-s*.9-Math.abs(step)*s*.05,chY=-s*1.9+br*s*.03-Math.abs(step)*s*.05;
  // far leg and far arm
  const legT=(k,far)=>{const sw=step*k*s*.22,lift=Math.max(0,step*k)*s*.12,hx=s*(far?-.15:.1),c=far?maS(col,-35):col;ctx.save();
    ctx.beginPath();ctx.moveTo(hx-s*.22,hipY);ctx.quadraticCurveTo(hx+sw*.5-s*.3,hipY+s*.45,hx+sw-s*.2,-s*.12-lift);ctx.lineTo(hx+sw+s*.2,-s*.12-lift);ctx.quadraticCurveTo(hx+sw*.5+s*.25,hipY+s*.4,hx+s*.22,hipY);ctx.closePath();maFillLit(hx,hipY+s*.4,s*.5,c);ctx.strokeStyle='#1e2618';ctx.lineWidth=s*.035;ctx.stroke();
    ctx.beginPath();ctx.moveTo(hx+sw-s*.25,-lift);ctx.quadraticCurveTo(hx+sw-s*.25,-s*.22-lift,hx+sw,-s*.2-lift);ctx.quadraticCurveTo(hx+sw+s*.35,-s*.2-lift,hx+sw+s*.38,-lift);ctx.closePath();maFillLit(hx+sw,-s*.1,s*.3,maS(c,-10));ctx.strokeStyle='#1e2618';ctx.stroke();
    ctx.fillStyle='#c8c0a0';for(let i=0;i<3;i++){maE(hx+sw+s*(.18+i*.08),-lift-s*.02,s*.04,s*.03);ctx.fill();}ctx.restore();};
  legT(-1,true);
  const arm=(far)=>{const k=far?1:-1,swing=angry?Math.sin(t*4+ph)*.5:step*k*.35,c=far?maS(col,-35):col,sx=far?-s*.1:s*.45,sy=chY+s*.25;ctx.save();ctx.translate(sx,sy);ctx.rotate(-.15+swing*.6);
    ctx.beginPath();ctx.moveTo(-s*.2,0);ctx.bezierCurveTo(-s*.28,s*.5,-s*.15,s*.85,-s*.1,s*1.1);ctx.lineTo(s*.2,s*1.1);ctx.bezierCurveTo(s*.25,s*.75,s*.28,s*.35,s*.2,-s*.05);ctx.closePath();maFillLit(0,s*.5,s*.5,c);ctx.strokeStyle='#1e2618';ctx.lineWidth=s*.035;ctx.stroke();
    maBody(s*.05,s*1.2,s*.22,s*.18,maS(c,-5),{lw:s*.03,edge:'#1e2618'});ctx.strokeStyle='#1e2618';ctx.lineWidth=s*.02;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-s*.08+i*s*.08,s*1.28);ctx.lineTo(-s*.08+i*s*.08,s*1.36);ctx.stroke();}
    if(!far){// the club
      ctx.save();ctx.translate(s*.05,s*1.2);ctx.rotate(angry?-1.9+Math.sin(t*4+ph)*.6:1.12+swing*.15);ctx.strokeStyle='#2a1a0a';ctx.lineWidth=s*.14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.05,-s*.15);ctx.lineTo(s*.05,s*.35);ctx.stroke();
      ctx.beginPath();ctx.moveTo(-s*.06,s*.3);ctx.bezierCurveTo(-s*.25,s*.6,-s*.25,s*1.05,s*.02,s*1.12);ctx.bezierCurveTo(s*.3,s*1.08,s*.32,s*.6,s*.14,s*.3);ctx.closePath();maFillLit(s*.03,s*.7,s*.4,'#7a5a3a','#b08a5a','#2a1a0a');ctx.strokeStyle='#1a0e04';ctx.lineWidth=s*.03;ctx.stroke();
      ctx.strokeStyle='rgba(30,16,6,.45)';ctx.lineWidth=s*.02;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-s*.08+i*s*.08,s*.45);ctx.quadraticCurveTo(-s*.1+i*s*.1,s*.8,-s*.04+i*s*.07,s*1.05);ctx.stroke();}
      for(const [x,y] of [[-.12,.62],[.15,.7],[-.05,.92],[.12,.98],[.0,.5]]){maBody(x*s,y*s,s*.055,s*.045,'#8a8a8a',{lw:s*.012});}ctx.restore();
      maBody(s*.05,s*1.2,s*.2,s*.16,col,{lw:s*.03,edge:'#1e2618'});}
    ctx.restore();};
  arm(true);
  // torso: a great hunched back
  const tor=new Path2D();tor.moveTo(-s*.55,hipY+s*.1);tor.bezierCurveTo(-s*.85,hipY-s*.4,-s*.8,chY-s*.3,-s*.2,chY-s*.45);tor.bezierCurveTo(s*.35,chY-s*.5,s*.75,chY-s*.15,s*.72,chY+s*.25);tor.bezierCurveTo(s*.72,hipY-s*.3,s*.55,hipY+s*.05,s*.3,hipY+s*.12);tor.quadraticCurveTo(-s*.1,hipY+s*.2,-s*.55,hipY+s*.1);tor.closePath();
  ctx.save();ctx.translate(sway*.3,0);ctx.lineWidth=s*.045;ctx.strokeStyle='#1e2618';ctx.stroke(tor);ctx.save();ctx.clip(tor);ctx.beginPath();ctx.rect(-s,chY-s*.6,s*2,s*1.8);maFillLit(-s*.1,chY+s*.2,s*.9,col,'#a8b890','#2a3420');
  ctx.fillStyle='rgba(200,200,160,.35)';maE(s*.35,hipY-s*.35,s*.32,s*.42);ctx.fill();ctx.strokeStyle='rgba(60,70,40,.35)';ctx.lineWidth=s*.02;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(s*.15,hipY-s*(.15+i*.18));ctx.quadraticCurveTo(s*.35,hipY-s*(.1+i*.18),s*.6,hipY-s*(.2+i*.18));ctx.stroke();}
  for(let i=0;i<16;i++){const x=(R()-.6)*s*1.3,y=chY-s*.3+R()*s*1.0,r=s*(.025+R()*.04);ctx.fillStyle=R()<.5?'rgba(40,50,30,.4)':'rgba(170,185,140,.4)';maE(x,y,r,r*.8);ctx.fill();}
  // moss on the back
  for(let i=0;i<10;i++){const u=i/9,x=-s*.7+u*s*.9,y=chY-s*.25+Math.pow(u-.55,2)*s*1.1-s*.1;ctx.fillStyle=i%2?'#4a6a2a':'#5a7a32';maE(x,y,s*(.1+R()*.06),s*.06,-.3+u*.6);ctx.fill();}ctx.restore();
  // little mushrooms growing on the shoulder
  for(const [x,y,r] of [[-.35,-.5,.1],[-.2,-.56,.07],[-.5,-.38,.06]]){ctx.fillStyle='#e8dcc0';ctx.fillRect(x*s-s*.015,chY+y*s,s*.03,s*.1);ctx.beginPath();ctx.ellipse(x*s,chY+y*s,r*s,r*s*.6,0,Math.PI,0);ctx.fillStyle='#c86a3a';ctx.fill();ctx.strokeStyle='#5a2a10';ctx.lineWidth=s*.012;ctx.stroke();ctx.fillStyle='#fff4e0';maE(x*s-r*s*.3,chY+y*s-r*s*.3,s*.015,s*.012);ctx.fill();}
  // hide loincloth
  ctx.beginPath();ctx.moveTo(-s*.5,hipY-s*.02);ctx.lineTo(s*.42,hipY-s*.05);ctx.lineTo(s*.38,hipY+s*.3);ctx.lineTo(s*.2,hipY+s*.22);ctx.lineTo(s*.05,hipY+s*.38);ctx.lineTo(-s*.15,hipY+s*.24);ctx.lineTo(-s*.35,hipY+s*.34);ctx.lineTo(-s*.5,hipY+s*.2);ctx.closePath();maFillLit(0,hipY+s*.15,s*.5,'#8a6a42','#b89a6a','#3a2810');ctx.strokeStyle='#2a1808';ctx.lineWidth=s*.025;ctx.stroke();
  ctx.strokeStyle='#4a3018';ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(-s*.52,hipY-s*.02);ctx.lineTo(s*.44,hipY-s*.06);ctx.stroke();ctx.restore();
  legT(1,false);
  // head: low and forward, sunk between the shoulders
  const hx=s*.65+sway*.4,hy=chY+s*.05+(angry?s*.05:0);ctx.save();ctx.translate(hx,hy);ctx.rotate(angry?.12:Math.sin(t*.6+ph)*.04);
  for(const k of [0]){ctx.beginPath();ctx.moveTo(-s*.1,-s*.18);ctx.lineTo(-s*.32,-s*.38);ctx.lineTo(-s*.12,-s*.05);ctx.closePath();maFillLit(-s*.2,-s*.2,s*.2,maS(col,-15));ctx.strokeStyle='#1e2618';ctx.lineWidth=s*.025;ctx.stroke();}
  const hd=new Path2D();hd.moveTo(-s*.2,-s*.25);hd.bezierCurveTo(s*.05,-s*.42,s*.35,-s*.32,s*.4,-s*.08);hd.bezierCurveTo(s*.45,s*.12,s*.38,s*.32,s*.18,s*.35);hd.bezierCurveTo(-s*.05,s*.38,-s*.25,s*.2,-s*.22,-s*.05);hd.closePath();
  ctx.lineWidth=s*.035;ctx.strokeStyle='#1e2618';ctx.stroke(hd);ctx.save();ctx.clip(hd);ctx.beginPath();ctx.rect(-s*.4,-s*.5,s*.9,s*.9);maFillLit(s*.05,-s*.05,s*.4,col,'#b0c098','#2a3420');ctx.fillStyle='rgba(40,50,30,.35)';maE(s*.15,-s*.2,s*.3,s*.08,-.1);ctx.fill();ctx.restore();
  // brow, eyes, nose
  ctx.fillStyle='#3a4a2a';ctx.beginPath();ctx.moveTo(s*.0,-s*.18);ctx.quadraticCurveTo(s*.2,-s*.24,s*.38,-s*.12);ctx.lineTo(s*.36,-s*.08);ctx.quadraticCurveTo(s*.2,-s*.16,s*.0,-s*.12);ctx.fill();
  maEye(s*.14,-s*.08,s*.05,angry?'#ff6a10':'#e8c030',t,{seed:ph,noWhite:true,glow:angry,lid:'#1e2618'});maEye(s*.3,-s*.06,s*.04,angry?'#ff6a10':'#e8c030',t,{seed:ph,noWhite:true,lid:'#1e2618'});
  ctx.beginPath();ctx.moveTo(s*.3,-s*.05);ctx.bezierCurveTo(s*.5,-s*.02,s*.58,s*.12,s*.5,s*.18);ctx.quadraticCurveTo(s*.42,s*.2,s*.36,s*.1);ctx.closePath();maFillLit(s*.45,s*.08,s*.15,maS(col,8));ctx.strokeStyle='#1e2618';ctx.lineWidth=s*.022;ctx.stroke();ctx.fillStyle='rgba(30,30,20,.5)';maE(s*.45,s*.15,s*.025,s*.015);ctx.fill();
  // underbite jaw with tusks
  const jo=angry?s*.06+Math.abs(Math.sin(t*6))*s*.03:s*.015;ctx.fillStyle='#2a1010';ctx.beginPath();ctx.moveTo(s*.05,s*.22);ctx.quadraticCurveTo(s*.25,s*.22+jo,s*.4,s*.22);ctx.quadraticCurveTo(s*.25,s*.26+jo*1.5,s*.05,s*.26);ctx.fill();
  for(const [x,h] of [[.12,.14],[.33,.11]]){ctx.beginPath();ctx.moveTo(x*s-s*.035,s*.26+jo);ctx.quadraticCurveTo(x*s-s*.03,s*(.26-h)+jo,x*s+s*.01,s*(.24-h)+jo);ctx.quadraticCurveTo(x*s+s*.02,s*(.26-h*.5)+jo,x*s+s*.035,s*.26+jo);ctx.closePath();ctx.fillStyle='#ece0c0';ctx.fill();ctx.strokeStyle='#6a5a3a';ctx.lineWidth=s*.012;ctx.stroke();}
  ctx.restore();
  arm(false);});

/* =============== Ashen Dunes =============== */

// Dune Jackal: a lean desert jackal, sandy coat with a dark saddle and a cream belly, very tall ears (reuses the wolf).
maLook('dunejackal',1.2,(m,o,s,t,mv)=>maWolf(m,o,s,t,mv,false,{coat:'#c89a5a',saddle:'#6a4a2a',belly:'#f0e0c0',ear:1.55,eye:'#e8b020'}));

// Dune Scarab (and its queen): a sacred-scarab beetle with domed wing-cases of shimmering blue-green that shift to
// violet at the edges, a ridged shield, a toothed digging head with a gold horn, and six spurred legs that scuttle.
// The queen is gilded: gold bands on her shell, a gold crown, and glassy wings open and buzzing over her back.
function maScarab(m,o,s,t,mv,queen,v){v=v||{};const ph=m.ph||0,angry=!!m.aggroed||queen,gait=t*(mv?15:0),by=-s*.36+Math.sin(t*2+ph)*s*.012+(mv?Math.abs(Math.sin(gait))*-s*.03:0),col=v.col||(queen?'#2a5a7a':'#3a6a8a');maGround(s*1.3);ctx.save();ctx.scale(1.3,1.3);
  const leg=(k,i)=>{const far=k<0,phase=gait+i*2.1+(far?Math.PI:0),lift=mv?Math.max(0,Math.sin(phase))*s*.1:0,sw=mv?Math.cos(phase)*s*.12:0,hx=s*(.15-i*.25),hy=by+s*.18,
      fx=hx+s*(i===0?.42:i===1?.05:-.45)+sw+(far?s*.08:0),fy=(far?-s*.06:s*.02)-lift,kx=(hx+fx)/2+s*(i===0?.1:i===2?-.1:0),ky=by+s*.02-lift*.5+(far?-s*.03:0);
    const c=far?'#0e1a24':'#1a2a38';ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#05080c';ctx.lineWidth=s*.1;ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(kx,ky);ctx.lineTo(fx,fy);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.065;ctx.stroke();
    ctx.strokeStyle='rgba(120,180,220,.35)';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(hx,hy-s*.02);ctx.lineTo(kx,ky-s*.02);ctx.stroke();
    // spurs on the shin
    ctx.strokeStyle='#05080c';ctx.lineWidth=s*.02;for(const u of [.35,.65]){const x=kx+(fx-kx)*u,y=ky+(fy-ky)*u;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+s*.05*(fx>kx?1:-1),y-s*.04);ctx.stroke();}};
  for(let i=0;i<3;i++)leg(-1,i);
  // queen's wings, open and buzzing behind
  if(queen){const bz=Math.sin(t*40)*.12;for(const k of [0,1]){ctx.save();ctx.translate(s*.05,by-s*.35);ctx.rotate(-2.75+k*.35+bz);const w=new Path2D();w.moveTo(0,0);w.bezierCurveTo(s*.3,-s*.25,s*1.2,-s*.2,s*1.3,s*.05);w.bezierCurveTo(s*1.1,s*.25,s*.3,s*.2,0,0);
    ctx.fillStyle='rgba(220,240,255,.35)';ctx.fill(w);ctx.strokeStyle='rgba(60,90,110,.6)';ctx.lineWidth=s*.015;ctx.stroke(w);ctx.strokeStyle='rgba(60,90,110,.4)';for(const q of [-.08,.02,.1]){ctx.beginPath();ctx.moveTo(s*.05,0);ctx.quadraticCurveTo(s*.6,q*s,s*1.2,q*s*.5);ctx.stroke();}
    ctx.fillStyle='rgba(255,255,255,.3)';maE(s*.6,-s*.06,s*.3,s*.04);ctx.fill();ctx.restore();}}
  // head and the toothed digging shield, horn
  const hx=s*.72,hy=by+s*.05;ctx.save();ctx.translate(hx,hy);ctx.rotate(angry?-.08:Math.sin(t*1.2+ph)*.05);
  for(const k of [0,1]){ctx.strokeStyle=k?'#2a1a08':'#1a1008';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(s*.15,s*.05+k*s*.02);ctx.quadraticCurveTo(s*.32,s*.0,s*.38+k*s*.03,s*.08);ctx.stroke();for(let j=0;j<3;j++){ctx.fillStyle='#c89a3a';maE(s*(.38+k*.03)+j*s*.025,s*(.08-j*.03),s*.025,s*.02,.5);ctx.fill();}}
  const hd=new Path2D();hd.moveTo(-s*.12,-s*.18);hd.quadraticCurveTo(s*.15,-s*.24,s*.3,-s*.08);for(let i=0;i<4;i++){hd.lineTo(s*(.34-i*.0),-s*(.06-i*.05));hd.lineTo(s*.3,-s*(.04-i*.05));}hd.quadraticCurveTo(s*.1,s*.2,-s*.12,s*.12);hd.closePath();
  ctx.fillStyle='#0a1620';ctx.fill(hd);ctx.save();ctx.clip(hd);maBody(s*.05,-s*.02,s*.3,s*.22,'#1e3a4e',{line:false,lite:'#6aa0c0'});ctx.restore();ctx.strokeStyle='#05080c';ctx.lineWidth=s*.025;ctx.stroke(hd);
  ctx.beginPath();ctx.moveTo(s*.06,-s*.18);ctx.quadraticCurveTo(s*.18,-s*.38,s*.1,-s*.55);ctx.quadraticCurveTo(s*.26,-s*.4,s*.18,-s*.16);ctx.closePath();const hg=ctx.createLinearGradient(s*.05,-s*.55,s*.2,-s*.15);if(v.ice){hg.addColorStop(0,'#ffffff');hg.addColorStop(.5,'#a8e0ff');hg.addColorStop(1,'#3a7aa8');}else{hg.addColorStop(0,'#fff0a0');hg.addColorStop(.5,'#e0a830');hg.addColorStop(1,'#7a5010');}ctx.fillStyle=hg;ctx.fill();ctx.strokeStyle='#5a3a08';ctx.lineWidth=s*.015;ctx.stroke();
  maEye(s*.16,-s*.02,s*.045,angry?'#ffb020':'#e8c040',t,{seed:ph,noWhite:true,glow:angry});
  ctx.restore();
  // shield (pronotum)
  const pr=new Path2D();pr.moveTo(s*.28,by-s*.32);pr.bezierCurveTo(s*.6,by-s*.38,s*.82,by-s*.2,s*.78,by+s*.05);pr.bezierCurveTo(s*.7,by+s*.22,s*.42,by+s*.22,s*.28,by+s*.12);pr.closePath();
  ctx.fillStyle='#05080c';ctx.fill(pr);ctx.save();ctx.clip(pr);ctx.beginPath();ctx.rect(0,by-s*.5,s,s*.8);maFillLit(s*.5,by-s*.1,s*.4,col,'#9ad0e8','#0a1620');ctx.restore();ctx.strokeStyle='#05080c';ctx.lineWidth=s*.025;ctx.stroke(pr);
  if(queen){ctx.save();ctx.translate(s*.6,by-s*.3);ctx.rotate(.25);const w=s*.16;ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(-w,-w*.8);ctx.lineTo(-w*.5,-w*.35);ctx.lineTo(0,-w*1.05);ctx.lineTo(w*.5,-w*.35);ctx.lineTo(w,-w*.8);ctx.lineTo(w,0);ctx.closePath();const g=ctx.createLinearGradient(0,-w,0,0);g.addColorStop(0,'#fff0a0');g.addColorStop(1,'#b07a10');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#5a3a08';ctx.lineWidth=s*.015;ctx.stroke();ctx.fillStyle='#d82a4a';maE(0,-w*.3,s*.03,s*.03);ctx.fill();ctx.restore();}
  // wing-cases: shimmering domes
  const el=new Path2D();el.moveTo(s*.3,by-s*.3);el.bezierCurveTo(s*.1,by-s*.62,-s*.75,by-s*.6,-s*.82,by-s*.05);el.bezierCurveTo(-s*.78,by+s*.22,-s*.3,by+s*.26,s*.3,by+s*.16);el.closePath();
  ctx.fillStyle='#05080c';ctx.save();ctx.translate(0,s*.03);ctx.fill(el);ctx.restore();ctx.save();ctx.clip(el);
  const ig=ctx.createLinearGradient(-s*.8,by-s*.5,s*.3,by+s*.2);if(v.ice){ig.addColorStop(0,'#7aa8c8');ig.addColorStop(.35,'#d8f0ff');ig.addColorStop(.7,'#a8d0e8');ig.addColorStop(1,'#4a7a9a');}else{ig.addColorStop(0,'#3a2a6a');ig.addColorStop(.3,col);ig.addColorStop(.6,queen?'#2a7a6a':'#3a8a7a');ig.addColorStop(1,'#1a2a4a');}ctx.fillStyle=ig;ctx.fillRect(-s,by-s*.7,s*1.4,s*1.0);
  const sh=ctx.createRadialGradient(-s*.2+LX*s*.15,by-s*.35,s*.02,-s*.2,by-s*.25,s*.7);sh.addColorStop(0,'rgba(220,250,255,.75)');sh.addColorStop(.35,'rgba(140,220,240,.25)');sh.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=sh;ctx.fillRect(-s,by-s*.7,s*1.4,s);
  ctx.fillStyle='rgba(0,10,20,.35)';maE(-s*.25,by+s*.15,s*.7,s*.15);ctx.fill();
  ctx.strokeStyle='rgba(5,10,20,.5)';ctx.lineWidth=s*.015;for(let i=1;i<5;i++){ctx.beginPath();ctx.moveTo(s*.28,by-s*.28+i*s*.08);ctx.quadraticCurveTo(-s*.2,by-s*.55+i*s*.13,-s*.8,by-s*.08+i*s*.03);ctx.stroke();}
  if(queen){ctx.strokeStyle='#e0b040';ctx.lineWidth=s*.035;for(const q of [.1,.32]){ctx.beginPath();ctx.moveTo(s*.28,by-s*.28+q*s);ctx.quadraticCurveTo(-s*.2,by-s*.6+q*s*1.4,-s*.8,by-s*.05+q*s*.4);ctx.stroke();}ctx.fillStyle='#e0b040';for(const [x,y] of [[-.35,-.3],[-.05,-.32],[-.55,-.15]]){maE(x*s,by+y*s,s*.04,s*.04);ctx.fill();}}
  ctx.restore();ctx.strokeStyle='#05080c';ctx.lineWidth=s*.03;ctx.stroke(el);
  if(v.ice){ctx.save();ctx.clip(el);ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=s*.012;for(let i=0;i<6;i++){const x=-s*.7+i*s*.17;ctx.beginPath();ctx.moveTo(x,by-s*.45);ctx.lineTo(x+s*.08,by-s*.2);ctx.lineTo(x-s*.03,by);ctx.stroke();}ctx.restore();
    for(const [x,h,a,k] of [[-.5,.4,-.5,1],[-.3,.55,-.2,2],[-.1,.48,.05,3],[.1,.32,.3,4],[-.65,.28,-.8,5]])maCrystal(x*s,by-s*.42+Math.abs(x+.2)*s*.15,h*s,s*.065,a,t,k);}
  // the seam between the wing-cases
  ctx.strokeStyle='rgba(5,10,20,.85)';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(s*.3,by-s*.29);ctx.quadraticCurveTo(-s*.2,by-s*.6,-s*.8,by-s*.08);ctx.stroke();
  for(let i=0;i<3;i++)leg(1,i);ctx.restore();}
maLook('scarab',1.05,(m,o,s,t,mv)=>maScarab(m,o,s,t,mv,false));
maLook('scarabqueen',1.05,(m,o,s,t,mv)=>maScarab(m,o,s,t,mv,true));

// Cactoid: a walking saguaro: a ribbed green trunk lit from the side, white tufts of spines along every rib (they
// bristle out when it is angry), two bent arms, a pink flower on top that opens and closes, a gentle face, and root
// feet that shuffle through a little drift of sand.
maLook('cactoid',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,col='#5d9b52',step=mv?Math.sin(t*6):0,sway=Math.sin(t*1.4+ph)*.04+step*.05,sp=angry?1.6:1;maGround(s*.95);
  // sand drift
  ctx.fillStyle='rgba(230,200,140,.7)';maE(0,-s*.02,s*.75,s*.12);ctx.fill();ctx.save();ctx.scale(1.15,1.15);
  for(const k of [-1,1]){const l=mv?Math.max(0,step*k)*s*.1:0;ctx.strokeStyle='#6a4a2a';ctx.lineWidth=s*.08;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(k*s*.2,-s*.12-l);ctx.quadraticCurveTo(k*s*.35,-s*.02-l,k*s*.48,-s*.02-l);ctx.stroke();}
  ctx.save();ctx.rotate(sway);
  const spines=(x,y,a)=>{ctx.strokeStyle='rgba(255,250,230,.9)';ctx.lineWidth=s*.012;for(const d of [-.5,0,.5]){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a+d)*s*.1*sp,y+Math.sin(a+d)*s*.1*sp);ctx.stroke();}ctx.fillStyle='#f4ecd8';maE(x,y,s*.02,s*.02);ctx.fill();};
  // ribbed column with a rounded top, filled with light and ribs
  const col2=(x0,y0,x1,y1,w,lit)=>{ctx.save();const a=Math.atan2(y1-y0,x1-x0),L=Math.hypot(x1-x0,y1-y0);ctx.translate(x0,y0);ctx.rotate(a);const p=new Path2D();p.moveTo(0,-w);p.lineTo(L,-w);p.arc(L,0,w,-Math.PI/2,Math.PI/2);p.lineTo(0,w);p.closePath();
    ctx.lineWidth=s*.035;ctx.strokeStyle='#1e3a1a';ctx.stroke(p);ctx.save();ctx.clip(p);const g=ctx.createLinearGradient(0,-w,0,w);g.addColorStop(0,'#2a5a26');g.addColorStop(.3,'#7ac070');g.addColorStop(.55,col);g.addColorStop(1,'#1e4a1a');ctx.fillStyle=g;ctx.fillRect(-w,-w,L+w*2,w*2);
    ctx.strokeStyle='rgba(20,50,20,.55)';ctx.lineWidth=s*.02;for(const q of [-.55,0,.55]){ctx.beginPath();ctx.moveTo(0,q*w);ctx.lineTo(L,q*w);ctx.arc(L,0,Math.abs(q)*w+.001,q<0?-Math.PI/2:Math.PI/2,0,q<0);ctx.stroke();}
    ctx.strokeStyle='rgba(200,255,190,.35)';ctx.lineWidth=s*.015;for(const q of [-.3,.25]){ctx.beginPath();ctx.moveTo(0,q*w);ctx.lineTo(L,q*w);ctx.stroke();}ctx.restore();
    for(let i=0;i<Math.floor(L/(s*.22));i++)for(const q of [-1,-.55,0,.55]){if(q===-1&&!lit)continue;spines(s*.12+i*s*.22+(q===0?s*.11:0),q*w*.92,q<0?-1.2:q>0?1.2:-.3);}ctx.restore();};
  // arms
  const ar=Math.sin(t*1.8+ph)*.08+(angry?.15:0);
  ctx.save();ctx.translate(-s*.38,-s*.95);ctx.rotate(ar);col2(0,0,-s*.38,0,s*.13,true);col2(-s*.36,s*.02,-s*.36,-s*.48,s*.13,true);ctx.restore();
  col2(0,-s*.05,0,-s*1.75,s*.38,true);
  ctx.save();ctx.translate(s*.36,-s*1.15);ctx.rotate(-ar);col2(0,0,s*.32,0,s*.12,true);col2(s*.3,s*.02,s*.3,-s*.42,s*.12,true);ctx.restore();
  // face
  const fy=-s*1.15;maEye(s*.0,fy,s*.08,'#2a1a10',t,{seed:ph});maEye(s*.2,fy,s*.075,'#2a1a10',t,{seed:ph});
  if(angry){ctx.strokeStyle='#1e3a1a';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(-s*.08,fy-s*.14);ctx.lineTo(s*.06,fy-s*.09);ctx.moveTo(s*.28,fy-s*.14);ctx.lineTo(s*.14,fy-s*.09);ctx.stroke();}
  ctx.fillStyle='rgba(240,120,120,.4)';maE(-s*.1,fy+s*.12,s*.06,s*.03);ctx.fill();maE(s*.3,fy+s*.12,s*.06,s*.03);ctx.fill();
  ctx.strokeStyle='#1e3a1a';ctx.lineWidth=s*.03;ctx.lineCap='round';ctx.beginPath();if(angry){ctx.moveTo(s*.02,fy+s*.2);ctx.quadraticCurveTo(s*.1,fy+s*.15,s*.18,fy+s*.2);}else{ctx.moveTo(s*.02,fy+s*.15);ctx.quadraticCurveTo(s*.1,fy+s*.22,s*.18,fy+s*.15);}ctx.stroke();
  // the flower on top
  const fo=.75+Math.sin(t*.8+ph)*.25;ctx.save();ctx.translate(s*.02,-s*2.1);ctx.scale(1.6,1.6);for(let i=0;i<7;i++){const a=i/7*6.283+t*.1;ctx.save();ctx.rotate(a);ctx.scale(fo,1);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*.1,-s*.08,s*.2,0);ctx.quadraticCurveTo(s*.1,s*.08,0,0);ctx.fillStyle=i%2?'#f08ab0':'#f8a8c8';ctx.fill();ctx.strokeStyle='#a03a6a';ctx.lineWidth=s*.01;ctx.stroke();ctx.restore();}
  ctx.fillStyle='#ffd84a';maE(0,0,s*.06,s*.06);ctx.fill();ctx.fillStyle='#c88a10';for(let i=0;i<5;i++){maE(Math.cos(i*1.26)*s*.03,Math.sin(i*1.26)*s*.03,s*.012,s*.012);ctx.fill();}ctx.restore();
  ctx.restore();ctx.restore();});

// Dust Wraith: a ghost of blown sand. Its body is bands of dust that swirl round and round, thinning into a little
// whirlwind where its legs should be; a ragged veil of sand streams off its head; two ember eyes burn in a hollow face;
// grains of sand circle it, and wispy arms of dust reach out when it hunts.
maLook('wraith',.6,(m,o,s,t,mv)=>{ctx.save();ctx.scale(1.3,1.3);const ph=m.ph||0,angry=!!m.aggroed,col='#d8c99a',fy=-s*1.3+Math.sin(t*1.7+ph)*s*.1,sp=t*(mv?5:3)+ph;
  // dust on the ground under the whirl
  ctx.fillStyle='rgba(200,180,130,.35)';maE(0,-s*.02,s*.6,s*.12);ctx.fill();
  ctx.save();ctx.translate(0,fy);ctx.rotate(mv?.15:0);
  // whirlwind tail: stacked ellipses narrowing down, each turning
  for(let i=7;i>=0;i--){const u=i/7,y=s*(.15+u*1.0),r=s*(.55-u*.42),off=Math.sin(sp*1.3-i*.7)*s*.08*(1+u);ctx.strokeStyle=`rgba(${i%2?'190,170,120':'230,214,170'},${(.75-u*.35).toFixed(3)})`;ctx.lineWidth=s*(.09-u*.04);ctx.beginPath();ctx.ellipse(off,y,r,r*.28,0,(sp*2+i)%6.28,(sp*2+i)%6.28+4.2);ctx.stroke();}
  // arms of dust
  for(const k of [-1,1]){const reach=angry&&k>0?1:0,sw=Math.sin(t*2.2+k+ph);ctx.strokeStyle=k>0?'rgba(220,200,150,.85)':'rgba(170,150,110,.7)';ctx.lineCap='round';
    for(let j=0;j<3;j++){ctx.lineWidth=s*(.12-j*.03);ctx.beginPath();ctx.moveTo(k*s*.3,-s*.1);ctx.quadraticCurveTo(k*s*(.6+reach*.3),-s*.1+sw*s*.1-j*s*.04,k*s*(.75+reach*.45)+j*k*s*.05,s*(.15-reach*.25)+sw*s*.08+j*s*.04);ctx.stroke();}}
  // body: a hooded swirl
  const b=new Path2D();b.moveTo(0,-s*.75);b.bezierCurveTo(s*.45,-s*.75,s*.55,-s*.3,s*.5,s*.05);b.quadraticCurveTo(s*.4,s*.3,s*.15,s*.35);b.quadraticCurveTo(0,s*.25,-s*.15,s*.35);b.quadraticCurveTo(-s*.45,s*.3,-s*.5,s*.05);b.bezierCurveTo(-s*.55,-s*.3,-s*.45,-s*.75,0,-s*.75);b.closePath();
  ctx.save();ctx.clip(b);ctx.beginPath();ctx.rect(-s*.7,-s*.9,s*1.4,s*1.4);maFillLit(0,-s*.25,s*.6,col,'#fff4d8','#8a7a50');
  ctx.lineCap='round';for(let i=0;i<7;i++){const y=-s*.6+i*s*.15,a=sp*1.5+i*.9;ctx.strokeStyle=i%2?'rgba(140,120,80,.35)':'rgba(255,248,220,.4)';ctx.lineWidth=s*.05;ctx.beginPath();ctx.ellipse(Math.sin(a)*s*.05,y,s*.55,s*.08,0,a%6.28,a%6.28+2.6);ctx.stroke();}ctx.restore();
  ctx.strokeStyle='rgba(120,100,60,.6)';ctx.lineWidth=s*.02;ctx.stroke(b);
  // a veil of sand streaming back off the head
  for(let i=0;i<4;i++){const w=Math.sin(sp*1.4+i)*s*.06;ctx.strokeStyle=`rgba(225,205,160,${(.6-i*.12).toFixed(3)})`;ctx.lineWidth=s*(.1-i*.015);ctx.beginPath();ctx.moveTo(-s*.1,-s*.7+i*s*.06);ctx.bezierCurveTo(-s*.5,-s*.8+w,-s*.8,-s*.5+w,-s*(1.0+i*.12),-s*.45+i*s*.1+w*1.5);ctx.stroke();}
  // hollow face with ember eyes
  ctx.fillStyle='rgba(60,40,20,.75)';maE(s*.15,-s*.38,s*.26,s*.2);ctx.fill();
  for(const ex of [s*.06,s*.26]){maGlow(ex,-s*.4,s*.18,'#ff7a20',angry?.75:.5);ctx.fillStyle=angry?'#ffd060':'#ff9040';maE(ex,-s*.4,s*.045,angry?s*.03:s*.045);ctx.fill();ctx.fillStyle='#fff8e0';maE(ex-s*.01,-s*.41,s*.015,s*.015);ctx.fill();}
  ctx.strokeStyle='rgba(40,24,10,.7)';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(s*.08,-s*.26);ctx.quadraticCurveTo(s*.16,angry?-s*.3:-s*.24,s*.24,-s*.26);ctx.stroke();
  ctx.restore();
  // grains of sand orbiting
  for(let i=0;i<12;i++){const a=sp*1.6+i*.52,r=s*(.6+(i%3)*.15),x=Math.cos(a)*r,y=fy+s*.1+Math.sin(a)*r*.3-(i%4)*s*.15,front=Math.sin(a)>0;ctx.fillStyle=front?'rgba(240,220,170,.9)':'rgba(170,150,100,.6)';maE(x,y,s*.025,s*.02);ctx.fill();}ctx.restore();});

// Mirage Wisp: a flicker of desert heat shaped like a flame-tear of pale gold light, hollow and glassy, with one calm
// eye in its heart. The air round it wobbles, and faint copies of it drift beside it like a mirage; sparks shed off it.
maLook('miragewisp',.55,(m,o,s,t,mv)=>{ctx.save();ctx.scale(1.3,1.3);const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.5+Math.sin(t*1.9+ph)*s*.14,fl=t*4+ph;
  const flame=(x,y,a,k)=>{ctx.save();ctx.translate(x,y);ctx.globalAlpha*=a;const p=new Path2D();const w1=Math.sin(fl*1.3)*s*.06,w2=Math.sin(fl*1.7+1)*s*.05;
    p.moveTo(0,s*.55);p.bezierCurveTo(s*.55,s*.5,s*.6,-s*.1,s*.25+w2,-s*.5);p.quadraticCurveTo(s*.1+w1,-s*.85,-s*.05+w1*2,-s*1.15);p.quadraticCurveTo(-s*.1,-s*.7,-s*.3+w2,-s*.45);p.bezierCurveTo(-s*.6,-s*.1,-s*.55,s*.5,0,s*.55);p.closePath();
    const g=ctx.createRadialGradient(0,s*.1,s*.05,0,-s*.1,s*.8);g.addColorStop(0,'rgba(255,255,230,.95)');g.addColorStop(.45,'rgba(250,220,140,.75)');g.addColorStop(1,'rgba(230,170,60,.25)');ctx.fillStyle=g;ctx.fill(p);
    ctx.strokeStyle='rgba(200,140,40,.6)';ctx.lineWidth=s*.025;ctx.stroke(p);
    if(k){ctx.save();ctx.clip(p);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=s*.04;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-s*.3+i*s*.2,s*.45);ctx.quadraticCurveTo(-s*.2+i*s*.15+Math.sin(fl+i)*s*.08,0,-s*.05+i*s*.05,-s*.6);ctx.stroke();}ctx.restore();}
    ctx.restore();};
  // heat shimmer rings and mirage copies
  maGlow(0,fy,s*1.3,'#ffe08a',.35);
  for(let i=0;i<3;i++){const k=((t*.6+i/3)%1);ctx.strokeStyle=`rgba(255,240,190,${(.35*(1-k)).toFixed(3)})`;ctx.lineWidth=s*.03;ctx.beginPath();ctx.ellipse(0,fy,s*(.5+k*.9),s*(.6+k*.9)*.9,0,0,7);ctx.stroke();}
  const dr=Math.sin(t*.9+ph);flame(-s*.75+dr*s*.15,fy+s*.1,.22,false);flame(s*.7-dr*s*.12,fy-s*.05,.18,false);
  flame(0,fy,1,true);
  // a gold band round it, like a halo turned on its side
  ctx.strokeStyle='rgba(220,160,50,.9)';ctx.lineWidth=s*.05;ctx.beginPath();ctx.ellipse(0,fy-s*.32,s*.42,s*.08,0,.2,Math.PI-.2);ctx.stroke();ctx.strokeStyle='rgba(255,240,180,.9)';ctx.lineWidth=s*.015;ctx.stroke();
  // the eye
  const ey=fy+s*.0,er=s*.15,open=angry?1:.85;maE(s*.04,ey,er,er*.7*open);ctx.fillStyle='#fffaf0';ctx.fill();ctx.strokeStyle='#8a5a10';ctx.lineWidth=s*.025;ctx.stroke();
  maEye(s*.04,ey,er*.75,angry?'#ff8a20':'#d89a20',t,{seed:ph,noWhite:true,glow:angry,slit:true});
  // sparks shed off it
  for(let i=0;i<5;i++){const k=((t*.5+i*.2+ph*.1)%1),x=Math.sin(i*2.5+t)*s*.4,y=fy-s*.5-k*s*.9;ctx.globalAlpha=1-k;maGlow(x,y,s*.07,'#fff0b0',.9);ctx.globalAlpha=1;}ctx.restore();});

/* =============== Cinder Crypt =============== */

// Grave Hound: a dead hound risen, dark mangy hide torn open over its ribs with a sick green light inside, glowing
// green eyes (reuses the wolf, undead).
maLook('gravehound',1.25,(m,o,s,t,mv)=>maWolf(m,o,s,t,mv,false,{coat:'#5a5a62',saddle:'#2a2a30',belly:'#8a8478',eye:'#60ff90',undead:true}));

// a bone: a shaft with a knob at each end, outlined, lit along one edge
function maBone(x1,y1,x2,y2,w,col){col=col||'#e8e2cf';ctx.lineCap='round';ctx.strokeStyle='#4a4234';ctx.lineWidth=w*1.5+.6;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  for(const [x,y] of [[x1,y1],[x2,y2]]){ctx.fillStyle='#4a4234';maE(x,y,w*1.05+.3,w*1.05+.3);ctx.fill();}
  ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();for(const [x,y] of [[x1,y1],[x2,y2]]){ctx.fillStyle=col;maE(x,y,w*.95,w*.95);ctx.fill();}
  ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=w*.3;ctx.beginPath();ctx.moveTo(x1+LX*w*.2,y1-w*.15);ctx.lineTo(x2+LX*w*.2,y2-w*.15);ctx.stroke();}

// Bone Archer: a skeleton bowman in a rotten hooded rag. Skull with cold blue sparks in its eye sockets and a jaw that
// chatters, a ribcage on a jointed spine, a quiver of arrows on its back, and a recurve bow; when it has you in its
// sights it nocks an arrow and draws the string right back to its cheek.
maLook('bonearcher',.85,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,bone='#e8e2cf',run=t*(mv?8:0),bob=mv?Math.abs(Math.sin(run))*s*.06:Math.sin(t*1.5+ph)*s*.015,draw=angry?.6+.4*Math.max(0,Math.sin(t*1.6+ph)):0;
  const hipY=-s*1.05-bob,shY=-s*1.85-bob;
  const legB=(k,far)=>{const sw=mv?Math.sin(run+(far?Math.PI:0)):0,lift=mv?Math.max(0,Math.cos(run+(far?Math.PI:0)))*s*.15:0,hx=far?-s*.05:s*.05,kx=hx+sw*s*.25+s*.08,ky=hipY+s*.5-lift,fx=hx+sw*s*.35,fy=-lift*.5;const w=s*(far?.07:.085),c=far?'#b8b29f':bone;
    maBone(hx,hipY,kx,ky,w,c);maBone(kx,ky,fx,fy-s*.05,w*.9,c);ctx.fillStyle=far?'#8a8472':'#d8d2bf';ctx.beginPath();ctx.moveTo(fx-s*.06,fy-s*.08);ctx.lineTo(fx+s*.2,fy-s*.02);ctx.lineTo(fx+s*.2,fy+s*.01);ctx.lineTo(fx-s*.07,fy+s*.0);ctx.closePath();ctx.fill();ctx.strokeStyle='#4a4234';ctx.lineWidth=s*.02;ctx.stroke();};
  // rag cloak behind
  const sway=Math.sin(t*1.6+ph)*s*.05+(mv?-s*.08:0);ctx.beginPath();ctx.moveTo(-s*.15,shY-s*.15);ctx.quadraticCurveTo(-s*.5,shY+s*.3,-s*.45+sway,hipY+s*.35);for(let i=0;i<5;i++)ctx.lineTo(-s*(.45-i*.1)+sway+(i%2)*s*.03,hipY+s*(.35+(i%2?-.12:.05)));ctx.quadraticCurveTo(-s*.05,shY+s*.4,s*.1,shY-s*.1);ctx.closePath();
  maFillLit(-s*.25,hipY-s*.3,s*.5,'#4a3a2a','#6a5a40','#1a120a');ctx.strokeStyle='#1a120a';ctx.lineWidth=s*.02;ctx.stroke();
  // quiver
  ctx.save();ctx.translate(-s*.22,shY+s*.25);ctx.rotate(-.35);ctx.fillStyle='#5a3a1a';ctx.fillRect(-s*.1,-s*.45,s*.2,s*.6);ctx.strokeStyle='#2a1808';ctx.lineWidth=s*.02;ctx.strokeRect(-s*.1,-s*.45,s*.2,s*.6);
  for(let i=0;i<3;i++){const x=-s*.06+i*s*.06;ctx.strokeStyle='#6a4a2a';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(x,-s*.45);ctx.lineTo(x,-s*.62);ctx.stroke();ctx.fillStyle=i%2?'#a83a2a':'#e8e0d0';ctx.beginPath();ctx.moveTo(x,-s*.58);ctx.lineTo(x-s*.04,-s*.72);ctx.lineTo(x+s*.04,-s*.72);ctx.closePath();ctx.fill();}ctx.restore();
  legB(-1,true);
  // bow arm (far) holding the bow out front
  const bx=s*(.75+draw*.15),by0=shY+s*.15;maBone(s*.02,shY+s*.05,s*.4,shY+s*.12,s*.06,'#c8c2af');maBone(s*.4,shY+s*.12,bx,by0,s*.055,'#c8c2af');
  // pelvis and spine
  ctx.fillStyle=bone;ctx.strokeStyle='#4a4234';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(-s*.18,hipY-s*.1);ctx.quadraticCurveTo(0,hipY-s*.2,s*.18,hipY-s*.1);ctx.lineTo(s*.12,hipY+s*.08);ctx.quadraticCurveTo(0,hipY+s*.02,-s*.12,hipY+s*.08);ctx.closePath();ctx.fill();ctx.stroke();
  for(let i=0;i<6;i++){const y=hipY-s*.18-i*s*.11;ctx.fillStyle=bone;ctx.beginPath();ctx.roundRect(-s*.05-i*s*.005,y-s*.04,s*.1,s*.075,s*.02);ctx.fill();ctx.stroke();}
  // ribcage
  for(let i=0;i<4;i++){const y=shY+s*.15+i*s*.11,w=s*(.24-i*.03);ctx.strokeStyle='#4a4234';ctx.lineWidth=s*.07;ctx.beginPath();ctx.moveTo(-s*.04,y);ctx.quadraticCurveTo(w*1.1,y-s*.06,w*.9,y+s*.1);ctx.stroke();ctx.strokeStyle=bone;ctx.lineWidth=s*.045;ctx.stroke();
    ctx.strokeStyle='rgba(90,84,70,.7)';ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(-s*.04,y);ctx.quadraticCurveTo(-w*.9,y-s*.05,-w*.7,y+s*.1);ctx.stroke();}
  // collarbone
  maBone(-s*.12,shY,s*.22,shY+s*.02,s*.04);
  legB(1,false);
  // skull
  const hx=s*.12,hy=shY-s*.38,jaw=Math.abs(Math.sin(t*(angry?14:3)+ph))*s*.04;ctx.save();ctx.translate(hx,hy);ctx.rotate(Math.sin(t*.8+ph)*.05);
  ctx.fillStyle='#4a4234';maE(s*.07,s*.2+jaw,s*.16,s*.08);ctx.fill();ctx.fillStyle=bone;maE(s*.07,s*.19+jaw,s*.14,s*.065);ctx.fill();ctx.fillStyle='#fffaea';for(let i=0;i<4;i++)ctx.fillRect(s*(.0+i*.045),s*.14+jaw,s*.03,s*.04);
  maBody(0,0,s*.27,s*.25,bone,{lite:'#fffaf0',dark:'#8a8470',edge:'#4a4234',lw:s*.025});ctx.fillStyle=bone;ctx.beginPath();ctx.roundRect(-s*.04,s*.05,s*.24,s*.12,s*.03);ctx.fill();ctx.strokeStyle='#4a4234';ctx.lineWidth=s*.02;ctx.stroke();
  ctx.fillStyle='#fffaea';for(let i=0;i<5;i++){ctx.fillRect(-s*.02+i*s*.045,s*.13,s*.03,s*.045);}ctx.strokeStyle='#4a4234';ctx.lineWidth=s*.01;for(let i=0;i<5;i++)ctx.strokeRect(-s*.02+i*s*.045,s*.13,s*.03,s*.045);
  ctx.strokeStyle='rgba(74,66,52,.5)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(-s*.15,-s*.15);ctx.lineTo(-s*.05,-s*.08);ctx.lineTo(-s*.08,s*.0);ctx.stroke();
  // hood over the skull
  ctx.beginPath();ctx.moveTo(-s*.32,s*.15);ctx.bezierCurveTo(-s*.42,-s*.3,-s*.1,-s*.42,s*.18,-s*.3);ctx.quadraticCurveTo(s*.1,-s*.2,-s*.05,-s*.18);ctx.quadraticCurveTo(-s*.2,-s*.1,-s*.18,s*.18);ctx.closePath();maFillLit(-s*.15,-s*.1,s*.3,'#4a3a2a','#7a6a50','#1a120a');ctx.strokeStyle='#1a120a';ctx.lineWidth=s*.02;ctx.stroke();
  // eye sockets with cold sparks, the nose hole
  for(const [ex,er] of [[s*.04,s*.075],[s*.19,s*.065]]){ctx.fillStyle='#120e0a';maE(ex,-s*.02,er,er*1.05);ctx.fill();maGlow(ex+s*.01,-s*.02,er*1.8,angry?'#ff6040':'#8ad0ff',angry?.6:.45);ctx.fillStyle=angry?'#ffc0a0':'#d0f0ff';maE(ex+s*.01,-s*.02,er*.3,er*.3);ctx.fill();}
  ctx.fillStyle='#120e0a';ctx.beginPath();ctx.moveTo(s*.11,s*.03);ctx.lineTo(s*.08,s*.09);ctx.lineTo(s*.14,s*.09);ctx.closePath();ctx.fill();ctx.restore();
  // the bow: a recurve stave, then the string to the draw hand
  const pull=s*(.08+draw*.5),hxD=bx-pull,top=[bx-s*.05,by0-s*.75],bot=[bx-s*.05,by0+s*.75];
  ctx.lineCap='round';ctx.strokeStyle='#1a0e04';ctx.lineWidth=s*.1;ctx.beginPath();ctx.moveTo(top[0]-s*.08,top[1]+s*.02);ctx.quadraticCurveTo(top[0],top[1]+s*.08,bx+s*.08,by0-s*.35);ctx.quadraticCurveTo(bx+s*.14,by0,bx+s*.08,by0+s*.35);ctx.quadraticCurveTo(bot[0],bot[1]-s*.08,bot[0]-s*.08,bot[1]-s*.02);ctx.stroke();
  ctx.strokeStyle='#6a4a2a';ctx.lineWidth=s*.065;ctx.stroke();ctx.strokeStyle='rgba(200,160,110,.45)';ctx.lineWidth=s*.02;ctx.stroke();ctx.fillStyle='#e8e2cf';maE(top[0]-s*.08,top[1]+s*.02,s*.04,s*.04);ctx.fill();maE(bot[0]-s*.08,bot[1]-s*.02,s*.04,s*.04);ctx.fill();
  ctx.fillStyle='#3a2410';ctx.fillRect(bx+s*.04,by0-s*.08,s*.1,s*.16);
  ctx.strokeStyle='rgba(240,236,220,.9)';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(top[0]-s*.08,top[1]+s*.02);ctx.lineTo(hxD,by0);ctx.lineTo(bot[0]-s*.08,bot[1]-s*.02);ctx.stroke();
  if(angry){ctx.strokeStyle='#5a3a1a';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(hxD,by0);ctx.lineTo(bx+s*.45,by0);ctx.stroke();ctx.fillStyle='#8a8a92';ctx.beginPath();ctx.moveTo(bx+s*.55,by0);ctx.lineTo(bx+s*.42,by0-s*.05);ctx.lineTo(bx+s*.42,by0+s*.05);ctx.closePath();ctx.fill();
    ctx.fillStyle='#a83a2a';ctx.beginPath();ctx.moveTo(hxD+s*.02,by0);ctx.lineTo(hxD+s*.14,by0-s*.06);ctx.lineTo(hxD+s*.18,by0);ctx.lineTo(hxD+s*.14,by0+s*.06);ctx.closePath();ctx.fill();}
  // draw arm (near): from the shoulder to the string
  const ex2=s*.1+(hxD-s*.1)*.45,ey2=shY+s*.32-draw*s*.15;maBone(s*.18,shY+s*.05,ex2,ey2,s*.065);maBone(ex2,ey2,hxD,by0,s*.06);ctx.fillStyle=bone;maE(hxD,by0,s*.06,s*.05);ctx.fill();ctx.strokeStyle='#4a4234';ctx.lineWidth=s*.015;ctx.stroke();});

// Ember Imp: a little fire devil on leathery wings. Charcoal skin split by glowing cracks of fire, curling horns, a wide
// grin of needle teeth, yellow eyes, a long tail with a flame for a tip, tiny claws, and a ball of fire in its hand
// when it means to throw one. Sparks trail off it.
maLook('emberimp',.6,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fl=Math.sin(t*(mv?16:11)+ph),cy=-s*2.0+Math.sin(t*(mv?16:11)+ph-.9)*s*.1,pulse=.7+.3*Math.sin(t*5+ph),col='#e06a2b';
  maGlow(0,-s*.05,s*.9,'#ff7a20',.25);
  // sparks
  for(let i=0;i<6;i++){const k=((t*.7+i/6+ph*.1)%1),x=-s*.2+Math.sin(i*2.7+t*2)*s*.4-k*s*(mv?.6:.1),y=cy+s*.3-k*s*1.3;ctx.globalAlpha=1-k;maGlow(x,y,s*.07,i%2?'#ffd060':'#ff7a20',.95);ctx.globalAlpha=1;}
  ctx.save();ctx.translate(0,cy);ctx.rotate(mv?.18:0);ctx.scale(1.45,1.45);
  const wing=(far)=>{ctx.save();ctx.translate(-s*.12,-s*.3);ctx.scale(far?.8:1,1);ctx.rotate(-2.55+fl*.6+(far?.3:0));const p=new Path2D();p.moveTo(0,0);p.lineTo(s*.55,-s*.18);p.lineTo(s*1.05,-s*.05);p.quadraticCurveTo(s*.85,s*.05,s*.8,s*.22);p.quadraticCurveTo(s*.6,s*.18,s*.5,s*.35);p.quadraticCurveTo(s*.35,s*.25,s*.2,s*.35);p.quadraticCurveTo(s*.1,s*.15,0,0);p.closePath();
    ctx.fillStyle=far?'#4a1408':'#7a2410';ctx.fill(p);ctx.save();ctx.clip(p);ctx.fillStyle='rgba(255,140,60,.25)';maE(s*.55,s*.1,s*.35,s*.15);ctx.fill();ctx.restore();ctx.strokeStyle='#1a0602';ctx.lineWidth=s*.025;ctx.stroke(p);
    ctx.strokeStyle='#2a0a04';ctx.lineWidth=s*.04;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.55,-s*.18);ctx.lineTo(s*1.05,-s*.05);ctx.moveTo(s*.55,-s*.18);ctx.lineTo(s*.8,s*.22);ctx.moveTo(s*.55,-s*.18);ctx.lineTo(s*.5,s*.35);ctx.stroke();ctx.restore();};
  wing(true);
  // tail with a flame tip
  const tw=Math.sin(t*3+ph);ctx.strokeStyle='#1a0a06';ctx.lineWidth=s*.08;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.2,s*.2);ctx.bezierCurveTo(-s*.6,s*.5,-s*.9,s*.1+tw*s*.15,-s*.85,-s*.2+tw*s*.1);ctx.stroke();ctx.strokeStyle='#3a1a10';ctx.lineWidth=s*.05;ctx.stroke();
  ctx.save();ctx.translate(-s*.85,-s*.22+tw*s*.1);maGlow(0,-s*.05,s*.25,'#ff9a30',.6*pulse);ctx.beginPath();ctx.moveTo(-s*.07,s*.04);ctx.quadraticCurveTo(-s*.1,-s*.12,s*.0,-s*.25-Math.sin(t*12)*s*.04);ctx.quadraticCurveTo(s*.1,-s*.12,s*.07,s*.04);ctx.closePath();ctx.fillStyle='#ffb040';ctx.fill();ctx.fillStyle='#fff0a0';maE(0,-s*.02,s*.03,s*.06);ctx.fill();ctx.restore();
  // legs dangling
  for(const k of [-1,1]){const sw=Math.sin(t*4+k+ph)*s*.04;ctx.strokeStyle=k<0?'#1a0a06':'#2a1008';ctx.lineWidth=s*.08;ctx.beginPath();ctx.moveTo(k*s*.1,s*.25);ctx.quadraticCurveTo(k*s*.15+sw,s*.45,k*s*.08+sw,s*.55);ctx.stroke();ctx.fillStyle='#120604';maE(k*s*.08+sw+s*.04,s*.57,s*.07,s*.035);ctx.fill();}
  // body: charcoal with cracks of fire
  const bd=new Path2D();bd.ellipse(0,s*.05,s*.3,s*.32,0,0,7);ctx.fillStyle='#1a0a06';ctx.fill(bd);ctx.save();ctx.clip(bd);maBody(0,s*.05,s*.3,s*.32,'#4a2214',{line:false,lite:'#7a3a20',dark:'#120604'});
  ctx.strokeStyle=`rgba(255,${Math.round(150+60*pulse)},60,.95)`;ctx.lineWidth=s*.03;ctx.lineJoin='round';for(const pth of [[[-.2,-.1],[-.05,.0],[-.12,.15],[.02,.28]],[[.1,-.2],[.15,-.05],[.05,.05]],[[.22,.05],[.12,.15],[.2,.25]]]){ctx.beginPath();pth.forEach(([x,y],i)=>i?ctx.lineTo(x*s,y*s):ctx.moveTo(x*s,y*s));ctx.stroke();}
  maGlow(s*.02,s*.12,s*.2,'#ffb040',.5*pulse);ctx.restore();ctx.strokeStyle='#120604';ctx.lineWidth=s*.025;ctx.stroke(bd);
  // far arm
  ctx.strokeStyle='#1a0a06';ctx.lineWidth=s*.07;ctx.beginPath();ctx.moveTo(-s*.18,-s*.05);ctx.quadraticCurveTo(-s*.35,s*.1,-s*.3,s*.25);ctx.stroke();
  wing(false);
  // head
  const hx=s*.1,hy=-s*.38;ctx.save();ctx.translate(hx,hy);ctx.rotate(Math.sin(t*1.5+ph)*.08);
  for(const k of [0,1]){ctx.save();ctx.translate(-s*.05+k*s*.2,-s*.2);ctx.beginPath();ctx.moveTo(-s*.06,s*.05);ctx.quadraticCurveTo(-s*.15,-s*.2,-s*.02,-s*.35);ctx.quadraticCurveTo(-s*.06,-s*.18,s*.06,s*.03);ctx.closePath();const g=ctx.createLinearGradient(0,s*.05,0,-s*.35);g.addColorStop(0,'#3a2a20');g.addColorStop(1,'#d8c8a8');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#120604';ctx.lineWidth=s*.015;ctx.stroke();ctx.restore();}
  ctx.beginPath();ctx.moveTo(-s*.2,-s*.02);ctx.lineTo(-s*.42,-s*.18);ctx.lineTo(-s*.22,s*.1);ctx.closePath();ctx.fillStyle='#3a1a10';ctx.fill();ctx.strokeStyle='#120604';ctx.lineWidth=s*.015;ctx.stroke();
  maBody(0,0,s*.26,s*.23,'#5a2a18',{lite:'#a8502a',dark:'#1a0806',edge:'#120604',lw:s*.025});
  ctx.strokeStyle=`rgba(255,${Math.round(150+60*pulse)},60,.9)`;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(-s*.15,-s*.12);ctx.lineTo(-s*.08,-s*.05);ctx.lineTo(-s*.12,s*.04);ctx.stroke();
  for(const [ex,er] of [[s*.04,s*.06],[s*.17,s*.055]]){maGlow(ex,-s*.04,er*2.2,'#ffd040',.5);ctx.fillStyle='#ffe060';ctx.beginPath();ctx.moveTo(ex-er,-s*.04+er*.2);ctx.quadraticCurveTo(ex,-s*.04-er*1.1,ex+er,-s*.04-er*.2);ctx.quadraticCurveTo(ex,-s*.04+er*.7,ex-er,-s*.04+er*.2);ctx.fill();ctx.fillStyle='#1a0602';maE(ex+er*.15,-s*.04,er*.22,er*.45);ctx.fill();}
  // grin
  ctx.fillStyle='#2a0602';ctx.beginPath();ctx.moveTo(-s*.06,s*.08);ctx.quadraticCurveTo(s*.1,s*.2+(angry?s*.04:0),s*.25,s*.05);ctx.quadraticCurveTo(s*.1,s*.12,-s*.06,s*.08);ctx.fill();ctx.fillStyle='#ffe8c0';for(let i=0;i<5;i++){const x=-s*.02+i*s*.055,y=s*.09+Math.sin(i/4*Math.PI)*s*.03;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+s*.02,y+s*.045);ctx.lineTo(x+s*.04,y);ctx.fill();}
  ctx.restore();
  // near arm, with a fireball when angry
  const ax=s*.32,ay=angry?-s*.2:s*.1;ctx.strokeStyle='#2a1008';ctx.lineWidth=s*.075;ctx.beginPath();ctx.moveTo(s*.15,-s*.05);ctx.quadraticCurveTo(s*.3,s*.05,ax,ay);ctx.stroke();ctx.fillStyle='#1a0a06';maE(ax,ay,s*.05,s*.05);ctx.fill();
  if(angry){const r=s*(.13+.03*Math.sin(t*14));maGlow(ax+s*.05,ay-s*.12,r*3,'#ff8a20',.7);const g=ctx.createRadialGradient(ax+s*.03,ay-s*.14,0,ax+s*.05,ay-s*.12,r);g.addColorStop(0,'#ffffe0');g.addColorStop(.5,'#ffc040');g.addColorStop(1,'rgba(255,90,20,.6)');ctx.fillStyle=g;maE(ax+s*.05,ay-s*.12,r,r);ctx.fill();}
  ctx.restore();});

// a chunk of charred rock with glowing seams of lava (for the ash golem)
function maRock(cx,cy,rx,ry,rot,seed,pulse,col){const R=seeded(seed),n=9,pts=[];for(let i=0;i<n;i++){const a=i/n*6.283,r=.82+R()*.25;pts.push([Math.cos(a)*rx*r,Math.sin(a)*ry*r]);}
  ctx.save();ctx.translate(cx,cy);ctx.rotate(rot||0);const p=new Path2D();p.moveTo(pts[0][0],pts[0][1]);for(const q of pts.slice(1))p.lineTo(q[0],q[1]);p.closePath();
  ctx.fillStyle='#120a06';ctx.save();ctx.translate(rx*.04,ry*.06);ctx.fill(p);ctx.restore();ctx.save();ctx.clip(p);ctx.beginPath();ctx.rect(-rx*1.3,-ry*1.3,rx*2.6,ry*2.6);maFillLit(0,0,Math.max(rx,ry),col||'#4a3a32','#8a7a6a','#140c08');
  ctx.fillStyle='rgba(200,190,180,.22)';maE(LX*rx*.3,-ry*.6,rx*.6,ry*.25);ctx.fill();
  ctx.lineJoin='round';const glow=`rgba(255,${Math.round(120+80*pulse)},40,.95)`;for(let j=0;j<2;j++){let x=(R()-.5)*rx,y=(R()-.5)*ry;ctx.beginPath();ctx.moveTo(x,y);for(let k=0;k<3;k++){x+=(R()-.5)*rx*.8;y+=(R()-.5)*ry*.8;ctx.lineTo(x,y);}
    ctx.strokeStyle=`rgba(255,100,20,${(.35*pulse).toFixed(3)})`;ctx.lineWidth=Math.max(rx,ry)*.16;ctx.stroke();ctx.strokeStyle=glow;ctx.lineWidth=Math.max(rx,ry)*.05;ctx.stroke();}ctx.restore();
  ctx.strokeStyle='#120a06';ctx.lineWidth=Math.max(rx,ry)*.07;ctx.stroke(p);ctx.restore();}

// Ash Golem: a walking heap of charred stone held together by fire. Every block is split by seams of glowing lava that
// pulse like a heartbeat, a molten core burns in its open chest, smoke and sparks rise off its shoulders, its small
// head glares from two slits of fire, and its huge stone fists swing as it lumbers.
maLook('ashgolem',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,step=mv?Math.sin(t*4.5):0,pulse=.6+.4*Math.sin(t*3+ph),bob=Math.abs(step)*s*.05,chY=-s*1.75-bob+Math.sin(t*1.2+ph)*s*.02;
  maGlow(0,-s*.05,s*1.4,'#ff6a20',.2*pulse);
  // smoke
  for(let i=0;i<5;i++){const k=((t*.3+i/5+ph*.1)%1),x=-s*.4+Math.sin(i*1.9+t*.5)*s*.3-k*s*.3,y=chY-s*.5-k*s*1.6,r=s*(.12+k*.35);ctx.fillStyle=`rgba(60,56,54,${(.4*(1-k)).toFixed(3)})`;maE(x,y,r,r*.85);ctx.fill();}
  const legG=(k,far)=>{const sw=step*k*s*.18,lift=Math.max(0,step*k)*s*.12,x=far?-s*.3:s*.15,c=far?'#2e2420':'#4a3a32';maRock(x+sw*.5,-s*.75-bob,s*.24,s*.3,.1,far?3:4,pulse,c);maRock(x+sw,-s*.25-lift,s*.24,s*.26,-.05,far?5:6,pulse,c);
    ctx.fillStyle='#120a06';maE(x+sw+s*.04,-s*.04-lift,s*.3,s*.08);ctx.fill();ctx.fillStyle=far?'#2a201c':'#3a2e28';maE(x+sw+s*.03,-s*.07-lift,s*.28,s*.07);ctx.fill();};
  const armG=(far)=>{const k=far?-1:1,sw=angry?Math.sin(t*3.5+ph+(far?Math.PI:0))*.55:step*(far?1:-1)*.35,c=far?'#2e2420':'#4a3a32';ctx.save();ctx.translate(far?-s*.5:s*.6,chY-s*.15);ctx.rotate(-.1+sw);
    maRock(0,0,s*.3,s*.26,0,far?7:8,pulse,c);maRock(s*.05,s*.42,s*.2,s*.26,.1,far?9:10,pulse,c);maRock(s*.08,s*.85,s*.34,s*.3,0,far?11:12,pulse,c);
    ctx.strokeStyle='rgba(18,10,6,.8)';ctx.lineWidth=s*.025;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-s*.12+i*s*.1,s*.95);ctx.lineTo(-s*.1+i*s*.1,s*1.1);ctx.stroke();}ctx.restore();};
  legG(-1,true);armG(true);
  // torso: two great slabs round a molten core
  maRock(-s*.15,chY+s*.6,s*.55,s*.4,0,13,pulse);
  maRock(0,chY,s*.72,s*.55,.05,14,pulse);
  // molten core in the chest, seen through a crack
  const cx=s*.15,cy=chY+s*.08;maGlow(cx,cy,s*.55,'#ff8a20',.6*pulse);ctx.beginPath();ctx.moveTo(cx-s*.18,cy-s*.2);ctx.lineTo(cx+s*.05,cy-s*.28);ctx.lineTo(cx+s*.2,cy-s*.05);ctx.lineTo(cx+s*.1,cy+s*.22);ctx.lineTo(cx-s*.12,cy+s*.18);ctx.lineTo(cx-s*.22,cy);ctx.closePath();
  const cg=ctx.createRadialGradient(cx,cy,0,cx,cy,s*.25);cg.addColorStop(0,'#fffbe0');cg.addColorStop(.35,'#ffd040');cg.addColorStop(.8,'#ff6a10');cg.addColorStop(1,'#8a1a04');ctx.fillStyle=cg;ctx.fill();ctx.strokeStyle='#120a06';ctx.lineWidth=s*.04;ctx.stroke();
  // ash dusting on the shoulders
  ctx.fillStyle='rgba(200,196,190,.45)';for(const [x,y,r] of [[-.35,-.45,.2],[.2,-.5,.25],[.55,-.35,.15]]){maE(x*s,chY+y*s,r*s,r*s*.3);ctx.fill();}
  legG(1,false);
  // head sunk between the shoulders
  const hx=s*.35,hy=chY-s*.62;maRock(hx,hy,s*.28,s*.24,0,15,pulse);
  for(const ex of [hx-s*.04,hx+s*.15]){maGlow(ex,hy-s*.02,s*.15,'#ffb020',.7);ctx.fillStyle=angry?'#fff0a0':'#ffc040';ctx.beginPath();ctx.moveTo(ex-s*.07,hy-s*.04);ctx.lineTo(ex+s*.07,angry?hy-s*.0:hy-s*.03);ctx.lineTo(ex+s*.06,hy+s*.01);ctx.lineTo(ex-s*.06,hy-s*.0);ctx.closePath();ctx.fill();}
  ctx.fillStyle='rgba(255,140,40,.8)';ctx.fillRect(hx-s*.05,hy+s*.1,s*.18,s*.025);
  armG(false);
  // sparks
  for(let i=0;i<5;i++){const k=((t*.6+i/5+ph*.1)%1),x=Math.sin(i*2.3+t)*s*.6,y=chY-s*.3-k*s*1.3;ctx.globalAlpha=1-k;maGlow(x,y,s*.06,'#ffc040',.95);ctx.globalAlpha=1;}});

// Ashen Warlord: a giant knight of ash and fire in black iron plate. Molten light leaks from every seam of the armour
// and from the T-slit of a horned great-helm; spiked pauldrons, a torn crimson cape, and a huge black greatsword with a
// glowing edge that rests on its shoulder and swings round when it fights. Embers rise off it all the time.
maLook('warlord',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,step=mv?Math.sin(t*4):0,pulse=.6+.4*Math.sin(t*2.6+ph),bob=Math.abs(step)*s*.04,br=Math.sin(t*1.3+ph)*s*.015,iron='#2a2628',edge='#0a0808';
  const hipY=-s*.95-bob,chY=-s*1.7-bob+br;maGlow(0,-s*.05,s*1.5,'#ff5a10',.22*pulse);
  const seam=(x1,y1,x2,y2)=>{ctx.strokeStyle=`rgba(255,90,20,${(.35*pulse).toFixed(3)})`;ctx.lineWidth=s*.06;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.strokeStyle=`rgba(255,${Math.round(150+80*pulse)},60,1)`;ctx.lineWidth=s*.018;ctx.stroke();};
  const plate=(path,cx,cy,r,col)=>{ctx.fillStyle=edge;ctx.fill(path);ctx.save();ctx.clip(path);ctx.beginPath();ctx.rect(cx-r*2,cy-r*2,r*4,r*4);maFillLit(cx,cy,r,col||iron,'#6a6266','#060404');ctx.restore();ctx.strokeStyle=edge;ctx.lineWidth=s*.03;ctx.stroke(path);};
  // cape
  const sway=Math.sin(t*1.1+ph)*s*.05-(mv?s*.1:0);const cp=new Path2D();cp.moveTo(-s*.35,chY-s*.3);cp.bezierCurveTo(-s*.75,chY,-s*.85+sway,hipY,-s*.95+sway,-s*.05);for(let i=0;i<6;i++)cp.lineTo(-s*(.95-i*.14)+sway*(1-i/6)+(i%2)*s*.03,-s*(.05+(i%2?.18:0)));cp.quadraticCurveTo(-s*.1,hipY,s*.05,chY-s*.3);cp.closePath();
  ctx.fillStyle='#2a0606';ctx.fill(cp);ctx.save();ctx.clip(cp);ctx.beginPath();ctx.rect(-s*1.2,chY-s*.5,s*1.4,s*2);maFillLit(-s*.4,chY+s*.4,s*.8,'#7a1410','#b02a1a','#200404');ctx.strokeStyle='rgba(20,0,0,.4)';ctx.lineWidth=s*.05;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-s*(.2+i*.15),chY-s*.2);ctx.quadraticCurveTo(-s*(.4+i*.15)+sway,chY+s*.6,-s*(.45+i*.15)+sway,0);ctx.stroke();}ctx.restore();ctx.strokeStyle='#1a0202';ctx.lineWidth=s*.02;ctx.stroke(cp);
  // legs in greaves
  const legW=(k,far)=>{const sw=step*k*s*.2,lift=Math.max(0,step*k)*s*.1,x=far?-s*.18:s*.12,c=far?'#1a1618':iron;ctx.save();
    const th=new Path2D();th.moveTo(x-s*.17,hipY);th.lineTo(x+s*.17,hipY);th.lineTo(x+sw*.5+s*.14,-s*.48-lift*.5);th.lineTo(x+sw*.5-s*.14,-s*.48-lift*.5);th.closePath();plate(th,x,hipY+s*.2,s*.3,c);
    const sh=new Path2D();sh.moveTo(x+sw*.5-s*.14,-s*.5-lift*.5);sh.lineTo(x+sw*.5+s*.15,-s*.5-lift*.5);sh.lineTo(x+sw+s*.13,-s*.08-lift);sh.lineTo(x+sw-s*.12,-s*.08-lift);sh.closePath();plate(sh,x+sw*.5,-s*.3,s*.25,c);
    const kn=new Path2D();kn.ellipse(x+sw*.5+s*.02,-s*.5-lift*.5,s*.12,s*.1,0,0,7);plate(kn,x+sw*.5,-s*.52,s*.12,c);seam(x+sw*.5-s*.08,-s*.48-lift*.5,x+sw*.5+s*.1,-s*.48-lift*.5);
    const ft=new Path2D();ft.moveTo(x+sw-s*.15,-s*.1-lift);ft.lineTo(x+sw+s*.25,-s*.06-lift);ft.lineTo(x+sw+s*.28,-lift);ft.lineTo(x+sw-s*.16,-lift);ft.closePath();plate(ft,x+sw,-s*.05,s*.2,c);ctx.restore();};
  legW(-1,true);
  // far arm (fist)
  const fa=angry?Math.sin(t*3+ph)*.3:step*.3;ctx.save();ctx.translate(-s*.4,chY-s*.1);ctx.rotate(.15+fa);const ua=new Path2D();ua.roundRect(-s*.13,0,s*.26,s*.55,s*.08);plate(ua,0,s*.25,s*.25,'#1a1618');const fs=new Path2D();fs.roundRect(-s*.15,s*.52,s*.3,s*.26,s*.08);plate(fs,0,s*.62,s*.18,'#1a1618');ctx.restore();
  // torso: breastplate and faulds
  const fa2=new Path2D();fa2.moveTo(-s*.42,hipY-s*.15);fa2.lineTo(s*.45,hipY-s*.15);fa2.lineTo(s*.5,hipY+s*.25);fa2.lineTo(-s*.48,hipY+s*.25);fa2.closePath();plate(fa2,0,hipY,s*.5);seam(-s*.44,hipY+s*.05,s*.48,hipY+s*.05);
  const bp=new Path2D();bp.moveTo(-s*.45,chY-s*.35);bp.quadraticCurveTo(s*.1,chY-s*.5,s*.55,chY-s*.3);bp.quadraticCurveTo(s*.7,chY+s*.2,s*.45,hipY-s*.12);bp.lineTo(-s*.4,hipY-s*.12);bp.quadraticCurveTo(-s*.6,chY+s*.2,-s*.45,chY-s*.35);bp.closePath();plate(bp,s*.05,chY,s*.6);
  seam(s*.05,chY-s*.42,s*.1,hipY-s*.15);seam(-s*.35,chY+s*.25,s*.55,chY+s*.2);
  maGlow(s*.1,chY+s*.05,s*.35,'#ff7a20',.35*pulse);
  // engraved crest: a flame in the middle of the chest
  ctx.fillStyle=`rgba(255,${Math.round(140+80*pulse)},50,.9)`;ctx.beginPath();ctx.moveTo(s*.12,chY+s*.15);ctx.quadraticCurveTo(s*-.02,chY,s*.1,chY-s*.2);ctx.quadraticCurveTo(s*.12,chY-s*.05,s*.2,chY-s*.1);ctx.quadraticCurveTo(s*.26,chY+s*.05,s*.12,chY+s*.15);ctx.fill();
  legW(1,false);
  // helm with horns and a burning T-slit
  const hx=s*.15,hy=chY-s*.6;ctx.save();ctx.translate(hx,hy);ctx.rotate(angry?.08:Math.sin(t*.7+ph)*.03);
  for(const k of [0,1]){ctx.save();ctx.translate(-s*.12+k*s*.24,-s*.15);ctx.scale(k?1:-1,1);ctx.beginPath();ctx.moveTo(-s*.02,s*.05);ctx.bezierCurveTo(s*.2,-s*.0,s*.35,-s*.15,s*.32,-s*.5);ctx.quadraticCurveTo(s*.22,-s*.2,s*.02,-s*.08);ctx.closePath();const g=ctx.createLinearGradient(0,0,s*.3,-s*.5);g.addColorStop(0,'#3a3030');g.addColorStop(1,'#d8c8b0');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=s*.02;ctx.stroke();ctx.restore();}
  const hm=new Path2D();hm.moveTo(-s*.25,s*.2);hm.lineTo(-s*.27,-s*.12);hm.quadraticCurveTo(-s*.2,-s*.35,s*.05,-s*.36);hm.quadraticCurveTo(s*.3,-s*.35,s*.32,-s*.1);hm.lineTo(s*.3,s*.2);hm.quadraticCurveTo(s*.03,s*.28,-s*.25,s*.2);hm.closePath();plate(hm,0,-s*.05,s*.32);
  ctx.strokeStyle='rgba(100,90,90,.6)';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(s*.04,-s*.35);ctx.lineTo(s*.06,s*.24);ctx.stroke();
  maGlow(s*.08,-s*.04,s*.3,'#ff8a20',angry?.8:.55);ctx.fillStyle=angry?'#fff4b0':'#ffb040';ctx.fillRect(-s*.15,-s*.08,s*.42,s*.05);ctx.fillRect(s*.04,-s*.08,s*.05,s*.22);ctx.restore();
  // pauldrons with spikes
  for(const [px,far] of [[-s*.38,true],[s*.48,false]]){if(!far)continue;}
  const pd=(px,py,c)=>{for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(px-s*.12+i*s*.12,py-s*.12);ctx.lineTo(px-s*.08+i*s*.12,py-s*.38+i%2*s*.08);ctx.lineTo(px-s*.04+i*s*.12,py-s*.12);ctx.closePath();ctx.fillStyle='#6a6266';ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=s*.015;ctx.stroke();}
    const p=new Path2D();p.ellipse(px,py,s*.3,s*.2,.15,Math.PI,0);p.lineTo(px+s*.3,py+s*.06);p.quadraticCurveTo(px,py+s*.15,px-s*.3,py+s*.02);p.closePath();plate(p,px,py,s*.3,c);seam(px-s*.25,py+s*.03,px+s*.28,py+s*.07);};
  pd(-s*.35,chY-s*.25,'#1e1a1c');
  // sword arm and the greatsword
  const sa=angry?-1.2+Math.sin(t*2.5+ph)*1.4:-2.5+Math.sin(t*1.2+ph)*.05;ctx.save();ctx.translate(s*.5,chY-s*.15);
  const ua2=new Path2D();ua2.roundRect(-s*.13,0,s*.26,s*.5,s*.08);ctx.save();ctx.rotate(angry?-.6+Math.sin(t*2.5+ph)*.6:.35);plate(ua2,0,s*.25,s*.25);ctx.translate(0,s*.5);
  ctx.rotate(angry?sa:-1.3+Math.sin(t*1.2+ph)*.05);
  // blade
  const L=s*2.0,bw=s*.13;const bl=new Path2D();bl.moveTo(-bw,-s*.25);bl.lineTo(-bw*.9,-L);bl.lineTo(0,-L-s*.25);bl.lineTo(bw*.9,-L);bl.lineTo(bw,-s*.25);bl.closePath();
  ctx.save();ctx.strokeStyle=`rgba(255,110,30,${(.5*pulse).toFixed(3)})`;ctx.lineWidth=s*.1;ctx.stroke(bl);ctx.restore();ctx.fillStyle='#141012';ctx.fill(bl);ctx.save();ctx.clip(bl);const bg=ctx.createLinearGradient(-bw,0,bw,0);bg.addColorStop(0,'#4a4246');bg.addColorStop(.5,'#1a1618');bg.addColorStop(1,'#060404');ctx.fillStyle=bg;ctx.fillRect(-bw,-L-s*.3,bw*2,L);ctx.restore();
  ctx.strokeStyle=`rgba(255,${Math.round(170+70*pulse)},70,1)`;ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(bw*.95,-s*.3);ctx.lineTo(bw*.85,-L);ctx.lineTo(0,-L-s*.25);ctx.stroke();ctx.strokeStyle='rgba(255,120,40,.6)';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(0,-s*.35);ctx.lineTo(0,-L+s*.1);ctx.stroke();
  // crossguard, grip, pommel
  ctx.fillStyle='#3a3234';ctx.strokeStyle=edge;ctx.lineWidth=s*.02;ctx.beginPath();ctx.roundRect(-s*.35,-s*.28,s*.7,s*.1,s*.04);ctx.fill();ctx.stroke();ctx.fillStyle='#4a1a10';ctx.fillRect(-s*.05,-s*.18,s*.1,s*.32);ctx.fillStyle='#ff8a20';maE(0,s*.18,s*.07,s*.07);ctx.fill();ctx.stroke();
  const gf=new Path2D();gf.roundRect(-s*.15,-s*.12,s*.3,s*.24,s*.08);plate(gf,0,0,s*.18);
  ctx.restore();ctx.restore();
  pd(s*.45,chY-s*.28,iron);
  // embers
  for(let i=0;i<7;i++){const k=((t*.45+i/7+ph*.1)%1),x=Math.sin(i*2.1+t*.7)*s*.8,y=chY+s*.4-k*s*2.2;ctx.globalAlpha=1-k;maGlow(x,y,s*.06,i%2?'#ffd060':'#ff6a20',.95);ctx.globalAlpha=1;}});

/* =============== Frostpeak Pass =============== */

// Rime Stalker: a lean pale hunter of the snow, frost-blue coat and a ridge of ice crystals along its spine (wolf body).
maLook('rimestalker',1.2,(m,o,s,t,mv)=>maWolf(m,o,s,t,mv,false,{coat:'#b8d0e4',saddle:'#6a8aa8',belly:'#f4faff',eye:'#40d8ff',ice:true}));

// Ice Imp: the Ember Imp's frosty cousin: blue-black skin split by cracks of cold light, frost-white horns, icy wings,
// a tail tipped with a cold blue flame, and an orb of ice in its hand when it attacks.
maLook('iceimp',.6,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fl=Math.sin(t*(mv?16:11)+ph),cy=-s*2.0+Math.sin(t*(mv?16:11)+ph-.9)*s*.1,pulse=.7+.3*Math.sin(t*5+ph),col='#9ad0f0';
  maGlow(0,-s*.05,s*.9,'#80d8ff',.25);
  // sparks
  for(let i=0;i<6;i++){const k=((t*.7+i/6+ph*.1)%1),x=-s*.2+Math.sin(i*2.7+t*2)*s*.4-k*s*(mv?.6:.1),y=cy+s*.3-k*s*1.3;ctx.globalAlpha=1-k;maGlow(x,y,s*.07,i%2?'#e8fbff':'#80d8ff',.95);ctx.globalAlpha=1;}
  ctx.save();ctx.translate(0,cy);ctx.rotate(mv?.18:0);ctx.scale(1.45,1.45);
  const wing=(far)=>{ctx.save();ctx.translate(-s*.12,-s*.3);ctx.scale(far?.8:1,1);ctx.rotate(-2.55+fl*.6+(far?.3:0));const p=new Path2D();p.moveTo(0,0);p.lineTo(s*.55,-s*.18);p.lineTo(s*1.05,-s*.05);p.quadraticCurveTo(s*.85,s*.05,s*.8,s*.22);p.quadraticCurveTo(s*.6,s*.18,s*.5,s*.35);p.quadraticCurveTo(s*.35,s*.25,s*.2,s*.35);p.quadraticCurveTo(s*.1,s*.15,0,0);p.closePath();
    ctx.fillStyle=far?'#1a3a5a':'#3a6a9a';ctx.fill(p);ctx.save();ctx.clip(p);ctx.fillStyle='rgba(170,225,255,.3)';maE(s*.55,s*.1,s*.35,s*.15);ctx.fill();ctx.restore();ctx.strokeStyle='#0a1a2a';ctx.lineWidth=s*.025;ctx.stroke(p);
    ctx.strokeStyle='#0e2238';ctx.lineWidth=s*.04;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.55,-s*.18);ctx.lineTo(s*1.05,-s*.05);ctx.moveTo(s*.55,-s*.18);ctx.lineTo(s*.8,s*.22);ctx.moveTo(s*.55,-s*.18);ctx.lineTo(s*.5,s*.35);ctx.stroke();ctx.restore();};
  wing(true);
  // tail with a flame tip
  const tw=Math.sin(t*3+ph);ctx.strokeStyle='#10243a';ctx.lineWidth=s*.08;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.2,s*.2);ctx.bezierCurveTo(-s*.6,s*.5,-s*.9,s*.1+tw*s*.15,-s*.85,-s*.2+tw*s*.1);ctx.stroke();ctx.strokeStyle='#24486a';ctx.lineWidth=s*.05;ctx.stroke();
  ctx.save();ctx.translate(-s*.85,-s*.22+tw*s*.1);maGlow(0,-s*.05,s*.25,'#9ae0ff',.6*pulse);ctx.beginPath();ctx.moveTo(-s*.07,s*.04);ctx.quadraticCurveTo(-s*.1,-s*.12,s*.0,-s*.25-Math.sin(t*12)*s*.04);ctx.quadraticCurveTo(s*.1,-s*.12,s*.07,s*.04);ctx.closePath();ctx.fillStyle='#b8ecff';ctx.fill();ctx.fillStyle='#ffffff';maE(0,-s*.02,s*.03,s*.06);ctx.fill();ctx.restore();
  // legs dangling
  for(const k of [-1,1]){const sw=Math.sin(t*4+k+ph)*s*.04;ctx.strokeStyle=k<0?'#10243a':'#1a3a58';ctx.lineWidth=s*.08;ctx.beginPath();ctx.moveTo(k*s*.1,s*.25);ctx.quadraticCurveTo(k*s*.15+sw,s*.45,k*s*.08+sw,s*.55);ctx.stroke();ctx.fillStyle='#081420';maE(k*s*.08+sw+s*.04,s*.57,s*.07,s*.035);ctx.fill();}
  // body: charcoal with cracks of fire
  const bd=new Path2D();bd.ellipse(0,s*.05,s*.3,s*.32,0,0,7);ctx.fillStyle='#10243a';ctx.fill(bd);ctx.save();ctx.clip(bd);maBody(0,s*.05,s*.3,s*.32,'#3a6a90',{line:false,lite:'#9ad0f0',dark:'#081420'});
  ctx.strokeStyle=`rgba(${Math.round(150+60*pulse)},235,255,.95)`;ctx.lineWidth=s*.03;ctx.lineJoin='round';for(const pth of [[[-.2,-.1],[-.05,.0],[-.12,.15],[.02,.28]],[[.1,-.2],[.15,-.05],[.05,.05]],[[.22,.05],[.12,.15],[.2,.25]]]){ctx.beginPath();pth.forEach(([x,y],i)=>i?ctx.lineTo(x*s,y*s):ctx.moveTo(x*s,y*s));ctx.stroke();}
  maGlow(s*.02,s*.12,s*.2,'#b8ecff',.5*pulse);ctx.restore();ctx.strokeStyle='#081420';ctx.lineWidth=s*.025;ctx.stroke(bd);
  // far arm
  ctx.strokeStyle='#10243a';ctx.lineWidth=s*.07;ctx.beginPath();ctx.moveTo(-s*.18,-s*.05);ctx.quadraticCurveTo(-s*.35,s*.1,-s*.3,s*.25);ctx.stroke();
  wing(false);
  // head
  const hx=s*.1,hy=-s*.38;ctx.save();ctx.translate(hx,hy);ctx.rotate(Math.sin(t*1.5+ph)*.08);
  for(const k of [0,1]){ctx.save();ctx.translate(-s*.05+k*s*.2,-s*.2);ctx.beginPath();ctx.moveTo(-s*.06,s*.05);ctx.quadraticCurveTo(-s*.15,-s*.2,-s*.02,-s*.35);ctx.quadraticCurveTo(-s*.06,-s*.18,s*.06,s*.03);ctx.closePath();const g=ctx.createLinearGradient(0,s*.05,0,-s*.35);g.addColorStop(0,'#2a4a6a');g.addColorStop(1,'#f0faff');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#081420';ctx.lineWidth=s*.015;ctx.stroke();ctx.restore();}
  ctx.beginPath();ctx.moveTo(-s*.2,-s*.02);ctx.lineTo(-s*.42,-s*.18);ctx.lineTo(-s*.22,s*.1);ctx.closePath();ctx.fillStyle='#24486a';ctx.fill();ctx.strokeStyle='#081420';ctx.lineWidth=s*.015;ctx.stroke();
  maBody(0,0,s*.26,s*.23,'#4a80aa',{lite:'#c8ecff',dark:'#0e2034',edge:'#081420',lw:s*.025});
  ctx.strokeStyle=`rgba(${Math.round(150+60*pulse)},235,255,.9)`;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(-s*.15,-s*.12);ctx.lineTo(-s*.08,-s*.05);ctx.lineTo(-s*.12,s*.04);ctx.stroke();
  for(const [ex,er] of [[s*.04,s*.06],[s*.17,s*.055]]){maGlow(ex,-s*.04,er*2.2,'#a0f0ff',.5);ctx.fillStyle='#e8ffff';ctx.beginPath();ctx.moveTo(ex-er,-s*.04+er*.2);ctx.quadraticCurveTo(ex,-s*.04-er*1.1,ex+er,-s*.04-er*.2);ctx.quadraticCurveTo(ex,-s*.04+er*.7,ex-er,-s*.04+er*.2);ctx.fill();ctx.fillStyle='#0a1a2a';maE(ex+er*.15,-s*.04,er*.22,er*.45);ctx.fill();}
  // grin
  ctx.fillStyle='#0a1a2a';ctx.beginPath();ctx.moveTo(-s*.06,s*.08);ctx.quadraticCurveTo(s*.1,s*.2+(angry?s*.04:0),s*.25,s*.05);ctx.quadraticCurveTo(s*.1,s*.12,-s*.06,s*.08);ctx.fill();ctx.fillStyle='#f4fbff';for(let i=0;i<5;i++){const x=-s*.02+i*s*.055,y=s*.09+Math.sin(i/4*Math.PI)*s*.03;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+s*.02,y+s*.045);ctx.lineTo(x+s*.04,y);ctx.fill();}
  ctx.restore();
  // near arm, with a fireball when angry
  const ax=s*.32,ay=angry?-s*.2:s*.1;ctx.strokeStyle='#1a3a58';ctx.lineWidth=s*.075;ctx.beginPath();ctx.moveTo(s*.15,-s*.05);ctx.quadraticCurveTo(s*.3,s*.05,ax,ay);ctx.stroke();ctx.fillStyle='#10243a';maE(ax,ay,s*.05,s*.05);ctx.fill();
  if(angry){const r=s*(.13+.03*Math.sin(t*14));maGlow(ax+s*.05,ay-s*.12,r*3,'#60c8ff',.7);const g=ctx.createRadialGradient(ax+s*.03,ay-s*.14,0,ax+s*.05,ay-s*.12,r);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#b8f0ff');g.addColorStop(1,'rgba(60,160,255,.6)');ctx.fillStyle=g;maE(ax+s*.05,ay-s*.12,r,r);ctx.fill();}
  ctx.restore();});

// Frost Matron: the mother of the pass, a huge white she-bear risen on her hind legs. Ice crystals have grown out of
// her shoulders and back, a crown of icicles rises from her brow, her eyes burn a cold blue, and her breath smokes.
maLook('frostmatron',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,st=mv?Math.sin(t*7):0,sway=Math.sin(t*(mv?7:1.4)+ph)*.05,angry=!!m.aggroed,col='#dff0fa',edge='#4a6a80';maGround(s*1.1);
  // hind legs
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.12:0;maBody(k*s*.38,-s*.38-l,s*.3,s*.42,k<0?maS(col,-25):col,{edge});ctx.fillStyle='#6a8aa0';maE(k*s*.42+s*.06,-s*.04-l,s*.28,s*.1);ctx.fill();ctx.fillStyle='#d8ccb8';for(let i=0;i<3;i++){maE(k*s*.42+s*(.24+i*.02),-s*.04-l+(i-1)*s*.05,s*.04,s*.018);ctx.fill();}}
  ctx.save();ctx.rotate(sway);
  // the far arm
  const raise=angry?1:.3+Math.sin(t*1.5+ph)*.1;const arm=(k,far)=>{ctx.save();ctx.translate(far?-s*.05:s*.3,-s*1.55);ctx.rotate(-(far?.15+raise*.85:.3+raise*1.05)+Math.sin(t*(angry?6:2)+(far?1:0))*.12*raise);maBody(0,s*.35,s*.2,s*.42,far?maS(col,-30):col,{edge});
    maBody(0,s*.75,s*.22,s*.18,far?maS(col,-35):maS(col,-10),{edge});ctx.fillStyle='#e8e0d0';ctx.strokeStyle='#3a2a1a';ctx.lineWidth=s*.012;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*s*.07,s*.88);ctx.quadraticCurveTo(i*s*.08+s*.02,s*1.02,i*s*.07-s*.02,s*1.06);ctx.lineTo(i*s*.07+s*.03,s*.88);ctx.closePath();ctx.fill();ctx.stroke();}ctx.restore();};
  arm(-1,true);
  // body: shaggy, with a hump
  const body=new Path2D();body.moveTo(-s*.62,-s*.4);body.bezierCurveTo(-s*.8,-s*1.0,-s*.75,-s*1.7,-s*.3,-s*1.92);body.quadraticCurveTo(s*.1,-s*2.05,s*.45,-s*1.85);body.bezierCurveTo(s*.8,-s*1.5,s*.75,-s*.9,s*.6,-s*.4);body.quadraticCurveTo(0,-s*.25,-s*.62,-s*.4);body.closePath();
  ctx.lineWidth=s*.05;ctx.strokeStyle=edge;ctx.stroke(body);ctx.save();ctx.clip(body);ctx.beginPath();ctx.rect(-s,-s*2.2,s*2,s*2);maFillLit(-s*.05,-s*1.2,s*1.0,col,'#ffffff','#7a9ab0');
  ctx.fillStyle='rgba(250,252,255,.6)';maE(s*.12,-s*.9,s*.35,s*.45);ctx.fill();maStrands(0,-s*1.2,s*.65,s*.75,col,80,s*.16,51);ctx.restore();
  maFur(0,-s*1.2,s*.7,s*.78,col,18,s*.14,Math.PI*.6,Math.PI*1.3);maFur(0,-s*1.2,s*.7,s*.78,col,18,s*.14,-Math.PI*.3,Math.PI*.4);
  // ice crystals grown out of her shoulders and back
  for(const [x,y,h,an,k] of [[-.55,-1.6,.7,-.7,1],[-.4,-1.82,.95,-.35,2],[-.15,-1.95,.6,-.1,3],[-.62,-1.3,.5,-1.0,4],[.4,-1.8,.5,.45,5],[-.28,-1.9,.45,-.55,6]])maCrystal(x*s,y*s,h*s,s*.1,an,t,k);
  // frosty breath
  for(let i=0;i<4;i++){const k=((t*.5+i/4)%1),x=s*.75+k*s*.7,y=-s*2.0-k*s*.25;ctx.fillStyle=`rgba(235,248,255,${(.5*(1-k)).toFixed(3)})`;maE(x,y,s*(.08+k*.25),s*(.06+k*.18));ctx.fill();}
  // head
  const hx=s*.18,hy=-s*2.08,rr=angry?Math.abs(Math.sin(t*4)):0;ctx.save();ctx.translate(hx,hy);ctx.rotate(angry?-.15:Math.sin(t*.8+ph)*.05);
  for(const k of [-1,1]){maBody(k*s*.3,-s*.28,s*.12,s*.11,col,{edge});ctx.fillStyle='#8aa8c0';maE(k*s*.3,-s*.27,s*.06,s*.055);ctx.fill();}
  maBody(0,0,s*.4,s*.36,col,{edge,lite:'#ffffff'});
  for(const [x,h,k] of [[-.18,.28,7],[-.06,.42,8],[.08,.5,9],[.2,.36,10],[.3,.24,11]])maCrystal(x*s,-s*.3+Math.abs(x-.06)*s*.2,h*s,s*.05,(x-.06)*1.3,t,k);maStrands(0,0,s*.32,s*.28,col,20,s*.09,57);
  ctx.beginPath();ctx.moveTo(s*.05,-s*.05);ctx.quadraticCurveTo(s*.45,-s*.05,s*.5,s*.12);ctx.quadraticCurveTo(s*.4,s*.28,s*.1,s*.25);ctx.closePath();maFillLit(s*.3,s*.1,s*.25,'#eef8fc');ctx.strokeStyle=edge;ctx.lineWidth=s*.025;ctx.stroke();
  ctx.fillStyle='#120a06';maE(s*.47,s*.06,s*.07,s*.05);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';maE(s*.45,s*.04,s*.02,s*.012);ctx.fill();
  // mouth
  ctx.fillStyle='#3a1416';ctx.beginPath();ctx.moveTo(s*.42,s*.2);ctx.quadraticCurveTo(s*.28,s*.24+rr*s*.15,s*.14,s*.2);ctx.quadraticCurveTo(s*.28,s*.28+rr*s*.2,s*.42,s*.2);ctx.fill();
  if(rr>.2){ctx.fillStyle='#f4ecd8';for(const x0 of [.38,.2]){ctx.beginPath();ctx.moveTo(x0*s-s*.02,s*.21);ctx.lineTo(x0*s,s*.21+rr*s*.08);ctx.lineTo(x0*s+s*.02,s*.21);ctx.fill();}}
  maEye(s*.08,-s*.1,s*.05,'#30c8ff',t,{seed:ph,noWhite:true,glow:true});maEye(s*.26,-s*.1,s*.045,'#30c8ff',t,{seed:ph,noWhite:true,glow:true});
  ctx.restore();arm(1,false);ctx.restore();});

// Glacier Beetle: a heavy beetle whose wing-cases are clear blue ice with crystals growing out of them (scarab body).
maLook('glacierbeetle',1.05,(m,o,s,t,mv)=>maScarab(m,o,s,t,mv,false,{col:'#5a88a8',ice:true}));

// Frost Wisp: a spirit of the cold, a glowing teardrop of icy light with a slowly turning snowflake of crystal in its
// heart, two small calm eyes, a trailing tail of frost mist, and shards of ice that circle it.
maLook('frostwisp',.55,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.6+Math.sin(t*1.8+ph)*s*.14,sp=t*(angry?1.6:.6)+ph;ctx.save();ctx.scale(1.25,1.25);
  maGlow(0,fy,s*1.2,'#bfe6ff',.4);
  // frost mist trailing behind
  for(let i=0;i<6;i++){const k=((t*.5+i/6+ph*.1)%1),x=-s*.2-k*s*(mv?1.2:.5),y=fy+s*.35+k*s*.3+Math.sin(k*6+i)*s*.08,r=s*(.08+k*.2);ctx.fillStyle=`rgba(225,245,255,${(.45*(1-k)).toFixed(3)})`;maE(x,y,r,r*.8);ctx.fill();}
  // orbiting shards (behind)
  const shard=(i,front)=>{const a=sp*1.4+i*2.094,x=Math.cos(a)*s*.75,y=fy+Math.sin(a)*s*.22,f=Math.sin(a)>0;if(f!==front)return;maCrystal(x,y+s*.1,s*.24,s*.05,Math.cos(a)*.4,t,i+20);};
  for(let i=0;i<3;i++)shard(i,false);
  // the teardrop body
  ctx.save();ctx.translate(0,fy);const w=Math.sin(t*3+ph)*s*.04;const p=new Path2D();p.moveTo(-s*.05+w,-s*.85);p.bezierCurveTo(s*.25,-s*.5,s*.5,-s*.15,s*.45,s*.15);p.bezierCurveTo(s*.4,s*.5,-s*.4,s*.5,-s*.45,s*.15);p.bezierCurveTo(-s*.5,-s*.15,-s*.25,-s*.5,-s*.05+w,-s*.85);p.closePath();
  const g=ctx.createRadialGradient(-s*.1,s*.0,s*.05,0,s*.05,s*.6);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.5,'rgba(200,236,255,.75)');g.addColorStop(1,'rgba(120,190,240,.35)');ctx.fillStyle=g;ctx.fill(p);ctx.strokeStyle='rgba(90,160,210,.7)';ctx.lineWidth=s*.025;ctx.stroke(p);
  ctx.save();ctx.clip(p);ctx.fillStyle='rgba(255,255,255,.5)';maE(-s*.2,-s*.25,s*.08,s*.22,.4);ctx.fill();ctx.restore();
  // snowflake heart
  ctx.save();ctx.translate(0,s*.12);ctx.rotate(sp);ctx.strokeStyle='rgba(110,180,230,.95)';ctx.lineWidth=s*.03;ctx.lineCap='round';
  for(let i=0;i<6;i++){ctx.save();ctx.rotate(i*Math.PI/3);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-s*.26);ctx.moveTo(0,-s*.12);ctx.lineTo(-s*.06,-s*.18);ctx.moveTo(0,-s*.12);ctx.lineTo(s*.06,-s*.18);ctx.moveTo(0,-s*.2);ctx.lineTo(-s*.04,-s*.24);ctx.moveTo(0,-s*.2);ctx.lineTo(s*.04,-s*.24);ctx.stroke();ctx.restore();}
  ctx.fillStyle='#ffffff';maE(0,0,s*.05,s*.05);ctx.fill();ctx.restore();
  // eyes
  for(const ex of [-s*.08,s*.14]){if(((t+ph)%4.6)<.12){ctx.strokeStyle='#2a5a8a';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(ex-s*.05,-s*.15);ctx.lineTo(ex+s*.05,-s*.15);ctx.stroke();continue;}
    ctx.fillStyle=angry?'#0a5aa8':'#1a3a6a';maE(ex,-s*.15,s*.045,angry?s*.035:s*.06);ctx.fill();ctx.fillStyle='#fff';maE(ex-s*.012,-s*.17,s*.015,s*.015);ctx.fill();}
  if(angry){ctx.strokeStyle='#1a3a6a';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(-s*.15,-s*.26);ctx.lineTo(-s*.02,-s*.22);ctx.moveTo(s*.21,-s*.26);ctx.lineTo(s*.08,-s*.22);ctx.stroke();}
  ctx.restore();
  for(let i=0;i<3;i++)shard(i,true);ctx.restore();});

// Snowhulk: a hulking living snowman of three packed balls of lumpy, sparkling snow shaded blue in the hollows. Coal
// eyes under coal brows, a carrot nose, a grin of coal pebbles, a knitted red scarf whose striped tails flap, a woolly
// cap with a bobble, and branch arms with twig fingers. Its bottom ball rolls as it moves, and snow flecks off it.
maLook('snowhulk',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,roll=mv?t*3:0,bob=mv?Math.abs(Math.sin(t*6))*s*.04:0,sway=Math.sin(t*1.3+ph)*.04+(mv?Math.sin(t*6)*.04:0),R=seeded(61);
  const ball=(x,y,r,seed,rot)=>{const g=ctx.createRadialGradient(x+LX*r*.35,y-r*.4,r*.1,x,y,r*1.1);g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#e8f2f8');g.addColorStop(1,'#8aa8c4');
    const p=new Path2D(),n=16,Rr=seeded(seed);for(let i=0;i<=n;i++){const a=i/n*6.283,rr=r*(.96+Rr()*.06);i?p.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):p.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}p.closePath();
    ctx.fillStyle=g;ctx.fill(p);ctx.strokeStyle='#6a88a8';ctx.lineWidth=s*.03;ctx.stroke(p);ctx.save();ctx.clip(p);
    const Rs=seeded(seed+5);for(let i=0;i<10;i++){const a=Rs()*6.283+(rot||0),d=Rs()*r*.8,px=x+Math.cos(a)*d,py=y+Math.sin(a)*d*.9;ctx.fillStyle=Rs()<.5?'rgba(150,180,210,.3)':'rgba(255,255,255,.6)';maE(px,py,r*(.08+Rs()*.1),r*(.05+Rs()*.06));ctx.fill();}
    for(let i=0;i<6;i++){const a=Rs()*6.283,d=Rs()*r*.8,tw=Math.max(0,Math.sin(t*2+i*1.7+seed))**8;if(tw>.1){ctx.fillStyle=`rgba(255,255,255,${tw.toFixed(3)})`;maE(x+Math.cos(a)*d,y+Math.sin(a)*d,s*.02,s*.02);ctx.fill();}}
    ctx.fillStyle='rgba(90,120,160,.25)';maE(x,y+r*.75,r*.9,r*.3);ctx.fill();ctx.restore();};
  maGround(s*1.0);ctx.save();ctx.translate(0,-bob);ctx.rotate(sway);
  ball(0,-s*.62,s*.66,1,roll);
  // far arm
  const arm=(far)=>{const k=far?-1:1,wave=angry?Math.sin(t*5+(far?1:0))*.4:Math.sin(t*1.4+ph+(far?1.5:0))*.12;ctx.save();ctx.translate(k*s*.42,-s*1.45);ctx.rotate(k*(-.4+wave)+(angry?-k*.5:0));ctx.strokeStyle=far?'#3a2414':'#5a3a20';ctx.lineWidth=s*.07;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(k*s*.4,-s*.05,k*s*.75,-s*.25);ctx.stroke();ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(k*s*.45,-s*.07);ctx.lineTo(k*s*.6,-s*.32);ctx.moveTo(k*s*.75,-s*.25);ctx.lineTo(k*s*.92,-s*.3);ctx.moveTo(k*s*.75,-s*.25);ctx.lineTo(k*s*.85,-s*.42);ctx.stroke();ctx.restore();};
  arm(true);
  ball(0,-s*1.45,s*.48,2);
  // coal buttons
  for(let i=0;i<3;i++){maBody(s*.12,-s*(1.25+i*.16),s*.045,s*.04,'#2a2a2e',{lw:s*.01});}
  // head
  const hx=s*.05,hy=-s*2.08;ball(hx,hy,s*.36,3);
  for(const [ex,er] of [[hx+s*.0,s*.055],[hx+s*.18,s*.05]]){maBody(ex,hy-s*.05,er,er,'#1a1a1e',{lw:s*.01,lite:'#5a5a64'});if(angry){ctx.fillStyle='#ff5a3a';maE(ex+s*.005,hy-s*.05,er*.35,er*.35);ctx.fill();}}
  ctx.strokeStyle='#1a1a1e';ctx.lineWidth=s*.04;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(hx-s*.07,hy-s*(angry?.17:.15));ctx.lineTo(hx+s*.06,hy-s*(angry?.11:.15));ctx.moveTo(hx+s*.25,hy-s*(angry?.16:.14));ctx.lineTo(hx+s*.12,hy-s*(angry?.1:.14));ctx.stroke();
  // carrot
  ctx.beginPath();ctx.moveTo(hx+s*.08,hy+s*.0);ctx.lineTo(hx+s*.48,hy+s*.06);ctx.lineTo(hx+s*.08,hy+s*.1);ctx.closePath();const cg=ctx.createLinearGradient(0,hy,0,hy+s*.1);cg.addColorStop(0,'#ffa040');cg.addColorStop(1,'#c85a10');ctx.fillStyle=cg;ctx.fill();ctx.strokeStyle='#7a3a08';ctx.lineWidth=s*.015;ctx.stroke();
  ctx.strokeStyle='rgba(120,60,10,.6)';ctx.lineWidth=s*.01;for(const u of [.3,.5,.7]){ctx.beginPath();ctx.moveTo(hx+s*(.08+u*.4),hy+s*(.01+u*.06));ctx.lineTo(hx+s*(.08+u*.4),hy+s*(.09-u*.03));ctx.stroke();}
  // coal grin
  for(let i=0;i<5;i++){const u=i/4,x=hx-s*.08+u*s*.28,y=hy+s*.17+Math.sin(u*Math.PI)*(angry?-s*.02:s*.05);maBody(x,y,s*.025,s*.025,'#1a1a1e',{lw:s*.006});}
  // woolly cap
  ctx.save();ctx.translate(hx-s*.02,hy-s*.22);ctx.rotate(-.15);ctx.beginPath();ctx.moveTo(-s*.34,s*.05);ctx.quadraticCurveTo(-s*.3,-s*.38,s*.02,-s*.4);ctx.quadraticCurveTo(s*.32,-s*.35,s*.34,s*.05);ctx.closePath();maFillLit(0,-s*.15,s*.35,'#3a6ab0','#7aa8e8','#1a3a70');ctx.strokeStyle='#10244a';ctx.lineWidth=s*.02;ctx.stroke();
  ctx.save();ctx.clip();ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=s*.06;ctx.beginPath();ctx.moveTo(-s*.34,-s*.15);ctx.quadraticCurveTo(0,-s*.22,s*.34,-s*.15);ctx.stroke();ctx.restore();
  ctx.fillStyle='#e8e0d0';ctx.beginPath();ctx.roundRect(-s*.37,-s*.02,s*.74,s*.12,s*.05);ctx.fill();ctx.strokeStyle='#8a8070';ctx.lineWidth=s*.015;ctx.stroke();ctx.strokeStyle='rgba(140,130,110,.5)';for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(-s*.32+i*s*.09,-s*.01);ctx.lineTo(-s*.32+i*s*.09,s*.09);ctx.stroke();}
  maBody(s*.02,-s*.45,s*.09,s*.09,'#f4f0e8',{lw:s*.012});ctx.restore();
  // scarf: a band round the neck and two striped tails flapping
  const fl=Math.sin(t*(mv?8:3)+ph);ctx.beginPath();ctx.moveTo(-s*.4,-s*1.86);ctx.quadraticCurveTo(0,-s*1.74,s*.4,-s*1.86);ctx.lineTo(s*.42,-s*1.72);ctx.quadraticCurveTo(0,-s*1.6,-s*.42,-s*1.72);ctx.closePath();maFillLit(0,-s*1.78,s*.4,'#c8302a','#f06a5a','#6a1010');ctx.strokeStyle='#4a0a0a';ctx.lineWidth=s*.02;ctx.stroke();
  for(const [x0,len,ph2] of [[-s*.25,s*.5,0],[-s*.12,s*.42,1]]){ctx.save();ctx.translate(x0,-s*1.72);ctx.rotate(.5+fl*.15+ph2*.15+(mv?.5:0));ctx.beginPath();ctx.moveTo(-s*.08,0);ctx.lineTo(s*.08,0);ctx.lineTo(s*.07,len);ctx.lineTo(-s*.07,len);ctx.closePath();maFillLit(0,len*.5,len*.5,'#c8302a','#f06a5a','#6a1010');ctx.strokeStyle='#4a0a0a';ctx.lineWidth=s*.015;ctx.stroke();
    ctx.fillStyle='#f4ecd8';for(const u of [.3,.6]){ctx.fillRect(-s*.075,len*u,s*.15,s*.05);}ctx.strokeStyle='#c8302a';ctx.lineWidth=s*.015;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-s*.06+i*s*.04,len);ctx.lineTo(-s*.06+i*s*.04,len+s*.07);ctx.stroke();}ctx.restore();}
  arm(false);ctx.restore();
  // snow flecking off
  for(let i=0;i<4;i++){const k=((t*.6+i/4+ph*.1)%1),x=Math.sin(i*2.1)*s*.6+(mv?-k*s*.5:0),y=-s*.5-k*s*.4+k*k*s*.6;ctx.fillStyle=`rgba(255,255,255,${(.9*(1-k)).toFixed(3)})`;maE(x,y,s*.03,s*.03);ctx.fill();}});

/* =============== Mirelight Fen =============== */

// Bogling: a squat bog toad of peat and pond water. Wet olive skin, glossy, mottled and warty, with a pale belly; a
// tuft of moss and specks of duckweed on its back, a lily pad on its head with a white water-lily in bloom; gold eyes
// on top that blink, a wide mouth, a throat that swells as it breathes; webbed hands and folded hind legs. It hops,
// squashing as it lands, and mud drips off it.
maLook('bogling',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,hop=mv?(t*5.5+ph)%(Math.PI*2):0,air=mv?Math.max(0,Math.sin(hop)):0,
    land=mv?Math.max(0,-Math.sin(hop)):0,sq=mv?land*.14-air*.08:Math.sin(t*2.2+ph)*.025,lift=air*s*.42;
  maGround(s*(1.0-air*.3));
  ctx.fillStyle='rgba(40,50,20,.28)';maE(0,1,s*.9,s*.2);ctx.fill(); // a wet stain where it sits
  ctx.save();ctx.translate(0,-lift);ctx.rotate(mv?(air-.3)*-.12:0);
  const bw=s*.8*(1+sq),bh=s*.62*(1-sq),SK='#5f6e32',SL='#a2b45e',SD='#232c10';
  // far hind leg (in the air its foot kicks back)
  const thigh=(far)=>{const c=far?maS(SK,-35):SK,kick=air*s*.35;ctx.save();if(far)ctx.translate(s*.06,-s*.02);
    // the shin and webbed foot
    ctx.beginPath();ctx.moveTo(-bw*.55,-bh*.2);ctx.quadraticCurveTo(-bw*.85-kick,-s*.02+air*s*.1,-bw*1.05-kick*1.3,air*s*.12);ctx.lineTo(-bw*.5-kick*.6,s*.01+air*s*.06);ctx.closePath();ctx.fillStyle=maS(c,-15);ctx.fill();ctx.strokeStyle=SD;ctx.lineWidth=s*.03;ctx.stroke();
    for(let i=0;i<3;i++){ctx.strokeStyle=SD;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(-bw*.9-kick*1.2,air*s*.1);ctx.lineTo(-bw*1.12-kick*1.3-i*s*.02,air*s*.12-s*.05+i*s*.05);ctx.stroke();}
    maBody(-bw*.5+(far?0:-s*.02),-bh*.35,s*.32,s*.22,c,{rot:-.35,edge:SD,lw:s*.03});ctx.restore();};
  thigh(true);
  // far eye, half hidden behind the head
  const ex=bw*.42,ey=-bh*1.22;maBody(ex-s*.2,ey+s*.02,s*.15,s*.14,maS(SK,-25),{edge:SD,lw:s*.025});
  // the body
  const p=new Path2D();p.moveTo(-bw*.98,-s*.04);p.bezierCurveTo(-bw*1.08,-bh*1.25,bw*.55,-bh*1.6,bw*1.02,-bh*.62);p.bezierCurveTo(bw*1.1,-bh*.12,bw*.72,0,0,0);p.quadraticCurveTo(-bw*.72,0,-bw*.98,-s*.04);
  const g=ctx.createRadialGradient(LX*bw*.35,-bh*1.0,s*.05,0,-bh*.5,bw*1.25);g.addColorStop(0,SL);g.addColorStop(.45,SK);g.addColorStop(1,SD);ctx.fillStyle=g;ctx.fill(p);
  ctx.save();ctx.clip(p);
  // pale belly and throat
  const bg=ctx.createLinearGradient(0,-bh*.55,0,0);bg.addColorStop(0,'rgba(214,206,140,0)');bg.addColorStop(1,'rgba(214,206,140,.75)');ctx.fillStyle=bg;maE(bw*.25,-bh*.05,bw*.85,bh*.5);ctx.fill();
  // mottling and warts
  const R=seeded(141);for(let i=0;i<14;i++){const x=(R()*1.7-.95)*bw,y=-R()*bh*1.25;if(y>-bh*.3)continue;ctx.fillStyle='rgba(30,40,12,.35)';maE(x,y,s*(.05+R()*.07),s*(.03+R()*.05),R()*3);ctx.fill();}
  for(let i=0;i<16;i++){const x=(R()*1.7-.95)*bw,y=-bh*(.35+R()*.9),r=s*(.022+R()*.03);ctx.fillStyle=maS(SK,-30);maE(x,y+r*.3,r,r*.8);ctx.fill();ctx.fillStyle=maC(SL,.9);maE(x+LX*r*.3,y-r*.2,r*.55,r*.45);ctx.fill();}
  // duckweed specks
  for(let i=0;i<9;i++){const x=(R()*1.3-.8)*bw,y=-bh*(.95+R()*.35);ctx.fillStyle='#8cd040';maE(x,y,s*.03,s*.022,R()*3);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';maE(x-s*.008,y-s*.008,s*.01,s*.008);ctx.fill();}
  // wet shine
  ctx.fillStyle='rgba(255,255,255,.28)';maE(LX*bw*.25-bw*.1,-bh*1.02,bw*.38,bh*.12,-.25*LX);ctx.fill();maShine(LX*bw*.1+bw*.2,-bh*1.15,s*.09,.7);
  ctx.restore();ctx.strokeStyle=SD;ctx.lineWidth=s*.045;ctx.stroke(p);
  // the throat swells and falls
  const th=Math.max(0,Math.sin(t*3.1+ph))**2;if(th>.05){maBody(bw*.6,-bh*.16,s*.18*(.6+th*.6),s*.13*(.6+th*.6),'#d8cc90',{edge:'#7a7040',lw:s*.02});maShine(bw*.56,-bh*.22,s*.05*th,.6);}
  // moss tuft on the back
  for(let i=0;i<9;i++){const a=-2.4+i*.12,x=-bw*.35+Math.cos(a)*s*.12,y=-bh*1.14+Math.sin(a)*s*.06,sw2=Math.sin(t*2+i)*s*.02;ctx.strokeStyle=i%2?'#5a8a2a':'#8aba4a';ctx.lineWidth=s*.035;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y+s*.06);ctx.quadraticCurveTo(x+sw2,y-s*.04,x-s*.04+sw2,y-s*.1);ctx.stroke();}
  // near hind leg, front arm and webbed hand
  thigh(false);
  ctx.save();ctx.translate(bw*.55,-bh*.32);ctx.rotate(mv?-air*.6:Math.sin(t*1.6+ph)*.05);ctx.beginPath();ctx.moveTo(-s*.07,0);ctx.quadraticCurveTo(s*.02,s*.18,s*.1,bh*.3);ctx.lineTo(s*.16,bh*.3);ctx.quadraticCurveTo(s*.1,s*.1,s*.07,-s*.03);ctx.closePath();maFillLit(s*.04,s*.1,s*.15,SK,SL,SD);ctx.strokeStyle=SD;ctx.lineWidth=s*.025;ctx.stroke();
  for(let i=0;i<3;i++){ctx.strokeStyle=SD;ctx.lineWidth=s*.022;ctx.beginPath();ctx.moveTo(s*.13,bh*.3);ctx.lineTo(s*(.06+i*.08),bh*.33+s*.02);ctx.stroke();ctx.fillStyle='#c8b870';maE(s*(.06+i*.08),bh*.33+s*.02,s*.018,s*.014);ctx.fill();}ctx.restore();
  // the near eye: a raised dome with a gold eye in it
  maBody(ex,ey,s*.2,s*.18,SK,{edge:SD,lw:s*.03,lite:SL});maEye(ex+s*.02,ey-s*.03,s*.12,'#d8a818',t,{seed:ph,every:3.7,lid:'#1e260c'});
  ctx.strokeStyle=SD;ctx.lineWidth=s*.035;ctx.beginPath();if(angry){ctx.moveTo(ex-s*.16,ey-s*.2);ctx.lineTo(ex+s*.17,ey-s*.08);}else{ctx.arc(ex,ey+s*.02,s*.19,-2.5,-.7);}ctx.stroke();
  // nostril and the wide mouth (it gapes when angry)
  ctx.fillStyle=SD;maE(bw*.97,-bh*.78,s*.025,s*.016,.3);ctx.fill();
  const gape=angry?(.5+.5*Math.sin(t*4))*s*.09:0;
  if(gape>s*.01){ctx.beginPath();ctx.moveTo(bw*1.0,-bh*.55);ctx.quadraticCurveTo(bw*.65,-bh*.45+gape,bw*.3,-bh*.52);ctx.quadraticCurveTo(bw*.65,-bh*.5,bw*1.0,-bh*.55);ctx.fillStyle='#8a2a2a';ctx.fill();}
  ctx.strokeStyle=SD;ctx.lineWidth=s*.04;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(bw*1.01,-bh*.56);ctx.quadraticCurveTo(bw*.7,-bh*.42,bw*.28,-bh*.54);ctx.stroke();
  ctx.strokeStyle=maC(SL,.6);ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(bw*.95,-bh*.49);ctx.quadraticCurveTo(bw*.7,-bh*.36,bw*.35,-bh*.46);ctx.stroke();
  // the lily pad and flower on its head
  ctx.save();ctx.translate(-bw*.32,-bh*1.24);ctx.rotate(Math.sin(t*1.8+ph)*.06+(mv?Math.sin(hop)*.1:0));
  ctx.beginPath();ctx.moveTo(0,0);ctx.ellipse(0,0,s*.42,s*.12,0,.25,Math.PI*2-.25+.25*0);ctx.closePath();maFillLit(0,0,s*.4,'#3f8a34','#8ad06a','#1a4a18');ctx.strokeStyle='#1a3a14';ctx.lineWidth=s*.025;ctx.stroke();
  ctx.strokeStyle='rgba(20,60,20,.55)';ctx.lineWidth=s*.012;for(let i=0;i<9;i++){const a=.4+i*.65;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*s*.38,Math.sin(a)*s*.1);ctx.stroke();}
  ctx.fillStyle='rgba(255,255,255,.35)';maE(LX*s*.15,-s*.03,s*.14,s*.035);ctx.fill();
  // water-lily: white petals flushing pink, a gold heart
  for(const [a,l,c] of [[-2.7,.16,'#f0d8e8'],[-.45,.16,'#f0d8e8'],[-2.2,.19,'#fff4fa'],[-.95,.19,'#fff4fa'],[-1.57,.21,'#ffffff'],[-1.9,.17,'#fbe8f2'],[-1.25,.17,'#fbe8f2']]){
    ctx.save();ctx.translate(-s*.05,-s*.02);ctx.rotate(a+1.57);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*.06,-l*s*.5,0,-l*s);ctx.quadraticCurveTo(-s*.06,-l*s*.5,0,0);const pg=ctx.createLinearGradient(0,0,0,-l*s);pg.addColorStop(0,'#e88ab8');pg.addColorStop(.6,c);pg.addColorStop(1,'#ffffff');ctx.fillStyle=pg;ctx.fill();ctx.strokeStyle='rgba(160,80,120,.5)';ctx.lineWidth=s*.01;ctx.stroke();ctx.restore();}
  maBody(-s*.05,-s*.06,s*.05,s*.035,'#f0c030',{line:false});ctx.restore();
  ctx.restore();
  // mud drips
  for(let i=0;i<3;i++){const k=((t*.7+i/3+ph*.2)%1),x=(i-1)*bw*.55,y=-lift-s*.05+k*(lift+s*.08);if(k<.85){ctx.fillStyle=`rgba(40,48,18,${(.8*(1-k)).toFixed(3)})`;maE(x,y,s*.03,s*.04+k*s*.02);ctx.fill();}}});

// Fen Lurker: a swamp crocodile lying low in the reeds. Rows of horny scutes down its back, a double crest on a long
// tail that waves as it walks, a pale scaly belly, sprawling legs with clawed feet that step in diagonal pairs; a long
// snout with jagged teeth showing even when closed, nostrils on the tip, a gold slit eye in a raised socket. Duckweed
// and a strand of weed cling to its back. When it hunts you its jaws gape and snap.
maLook('fenlurker',1.2,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*9:0,br=1+Math.sin(t*1.5+ph)*.02,C='#3f5a3a',CL='#7a9a62',CD='#142012',R=seeded(42);
  maGround(s*1.35);
  // a leg: hip, elbow out to the side, clawed foot; far legs are darker
  const leg=(hx,ph2,far,back)=>{const sw=mv?Math.sin(w+ph2):0,lift=mv?Math.max(0,Math.cos(w+ph2))*s*.1:0,fx=hx+sw*s*.2+(back?-s*.05:s*.05),fy=-lift,kx=hx+(back?s*.1:-s*.09)+sw*s*.06,ky=-s*.2-lift*.6,c=far?maS(C,-40):C,hy=-s*.3;
    maLeg(hx,hy,kx,ky,fx,fy,s*(far?.075:.09),c);ctx.strokeStyle=maS(c,-70);ctx.lineWidth=s*.025;ctx.lineCap='round';
    for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(fx,fy);ctx.lineTo(fx+s*(.04+i*.035)*(back?-1:1)*.9+s*.03,fy+s*.01);ctx.stroke();}
    ctx.fillStyle='#d8d0b0';for(let i=0;i<4;i++){maE(fx+s*(.04+i*.035)*(back?-1:1)*.9+s*.035,fy+s*.01,s*.012,s*.008);ctx.fill();}};
  leg(s*.48,Math.PI,true,false);leg(-s*.62,0,true,true);
  // the tail: a long taper that waves
  const tailPts=[];for(let i=0;i<=14;i++){const u=i/14,x=-s*.78-u*s*1.45,y=-s*.33+u*s*.24+Math.sin(u*3.2-t*(mv?9:1.6)+ph)*s*.07*u;tailPts.push([x,y,s*.21*(1-u*.88)]);}
  const tp=new Path2D();tailPts.forEach(([x,y,r],i)=>i?tp.lineTo(x,y-r):tp.moveTo(x,y-r));for(let i=tailPts.length-1;i>=0;i--){const [x,y,r]=tailPts[i];tp.lineTo(x,y+r*.6);}tp.closePath();
  ctx.fillStyle=(()=>{const g=ctx.createLinearGradient(0,-s*.55,0,-s*.05);g.addColorStop(0,CL);g.addColorStop(.5,C);g.addColorStop(1,'#8a8a62');return g;})();ctx.fill(tp);ctx.strokeStyle=CD;ctx.lineWidth=s*.035;ctx.stroke(tp);
  ctx.save();ctx.clip(tp);ctx.strokeStyle='rgba(15,25,12,.45)';ctx.lineWidth=s*.015;for(let i=1;i<14;i++){const [x,y,r]=tailPts[i];ctx.beginPath();ctx.moveTo(x,y-r);ctx.lineTo(x+s*.02,y+r*.6);ctx.stroke();}ctx.restore();
  // the tail crest: a double row of keeled plates, merging to one
  for(let i=1;i<14;i++){const [x,y,r]=tailPts[i],h=s*(.1-i*.005);ctx.beginPath();ctx.moveTo(x-s*.05,y-r+s*.01);ctx.lineTo(x-s*.01,y-r-h);ctx.lineTo(x+s*.04,y-r+s*.01);ctx.closePath();ctx.fillStyle=i%2?maS(C,-25):maS(C,-10);ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();}
  // the body
  ctx.save();ctx.translate(0,-s*.32);ctx.scale(1,br);ctx.translate(0,s*.32);
  const bp=new Path2D();bp.moveTo(-s*.86,-s*.48);bp.bezierCurveTo(-s*.5,-s*.66,s*.4,-s*.66,s*.8,-s*.5);bp.bezierCurveTo(s*.92,-s*.42,s*.92,-s*.2,s*.75,-s*.16);bp.bezierCurveTo(s*.3,-s*.1,-s*.5,-s*.1,-s*.86,-s*.2);bp.closePath();
  const bg=ctx.createLinearGradient(0,-s*.66,0,-s*.1);bg.addColorStop(0,CL);bg.addColorStop(.35,C);bg.addColorStop(.75,maS(C,-20));bg.addColorStop(.8,'#a8a47a');bg.addColorStop(1,'#7a7656');ctx.fillStyle=bg;ctx.fill(bp);
  ctx.save();ctx.clip(bp);
  // belly scales: a grid of pale squares
  ctx.strokeStyle='rgba(70,70,40,.5)';ctx.lineWidth=s*.012;for(let i=0;i<14;i++){const x=-s*.84+i*s*.12;ctx.beginPath();ctx.moveTo(x,-s*.27);ctx.lineTo(x+s*.01,-s*.1);ctx.stroke();}ctx.beginPath();ctx.moveTo(-s*.9,-s*.2);ctx.quadraticCurveTo(0,-s*.14,s*.85,-s*.2);ctx.stroke();
  // back scutes: rows of horny plates, each lit on top
  for(let row=0;row<3;row++)for(let i=0;i<11;i++){const x=-s*.78+i*s*.15+(row%2)*s*.07,yt=-s*.6+row*s*.09+Math.pow((x/s)/.9,2)*s*.07;if(x>s*.72)continue;
    ctx.fillStyle=maS(C,-30);ctx.beginPath();ctx.roundRect(x-s*.055,yt-s*.03,s*.11,s*.07,s*.02);ctx.fill();ctx.fillStyle=maC(CL,.55);ctx.beginPath();ctx.roundRect(x-s*.045,yt-s*.03,s*.09,s*.03,s*.015);ctx.fill();
    ctx.fillStyle=maS(C,-55);maE(x,yt+s*.005,s*.012,s*.02);ctx.fill();}
  // duckweed
  for(let i=0;i<14;i++){const x=(R()*1.5-.8)*s,y=-s*(.55+R()*.08);ctx.fillStyle=R()<.5?'#8cd040':'#a8e050';maE(x,y,s*.028,s*.02,R()*3);ctx.fill();}
  ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.045;ctx.stroke(bp);
  // dorsal keels along the spine
  for(let i=0;i<10;i++){const x=-s*.78+i*s*.16,y=-s*.6-Math.cos(x/s*1.6)*s*.04+s*.04;ctx.beginPath();ctx.moveTo(x-s*.05,y+s*.02);ctx.lineTo(x,y-s*.06);ctx.lineTo(x+s*.05,y+s*.02);ctx.closePath();ctx.fillStyle=maS(C,-15);ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();ctx.fillStyle=maC(CL,.6);maE(x-s*.012,y-s*.02,s*.01,s*.025);ctx.fill();}
  // a strand of pondweed draped over the back
  const sw2=Math.sin(t*2+ph)*s*.03;ctx.strokeStyle='#5a8a30';ctx.lineWidth=s*.03;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.25,-s*.63);ctx.quadraticCurveTo(-s*.45,-s*.5,-s*.42+sw2,-s*.22);ctx.stroke();
  for(let i=0;i<4;i++)maLeaf(-s*.3-i*s*.04+sw2*i*.3,-s*.55+i*s*.09,s*.09,s*.025,1.9+i*.2,'#6aa03a');
  ctx.restore();
  // head: neck, upper jaw, hinged lower jaw
  const gape=angry?Math.max(0,Math.sin(t*2.6+ph))**3*.42+.06:0,hx=s*.74,hy=-s*.36;
  ctx.save();ctx.translate(hx,hy);
  // lower jaw (opens)
  ctx.save();ctx.rotate(gape);const lj=new Path2D();lj.moveTo(-s*.05,s*.0);lj.lineTo(s*.95,s*.06);lj.quadraticCurveTo(s*1.0,s*.1,s*.92,s*.14);lj.quadraticCurveTo(s*.4,s*.2,-s*.05,s*.18);lj.closePath();
  if(gape>.08){ctx.fillStyle='#e8c8a0';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.92,s*.06);ctx.lineTo(s*.92,s*.0);ctx.lineTo(0,-s*.05);ctx.fill();}
  ctx.fillStyle=(()=>{const g=ctx.createLinearGradient(0,0,0,s*.2);g.addColorStop(0,C);g.addColorStop(1,'#a8a47a');return g;})();ctx.fill(lj);ctx.strokeStyle=CD;ctx.lineWidth=s*.035;ctx.stroke(lj);
  ctx.fillStyle='#f0ecd8';for(let i=0;i<9;i++){const x=s*(.1+i*.095),y=s*(.012+i*.005);ctx.beginPath();ctx.moveTo(x-s*.025,y);ctx.lineTo(x,y-s*(i===2?.09:.05));ctx.lineTo(x+s*.025,y);ctx.fill();}
  ctx.restore();
  // inside of the mouth when it gapes
  if(gape>.08){ctx.fillStyle='#7a2a24';ctx.beginPath();ctx.moveTo(-s*.02,s*.0);ctx.lineTo(s*.9,s*.02);ctx.lineTo(Math.cos(gape)*s*.9,Math.sin(gape)*s*.9);ctx.closePath();ctx.fill();}
  // upper jaw and skull
  const uj=new Path2D();uj.moveTo(-s*.12,-s*.24);uj.bezierCurveTo(s*.15,-s*.3,s*.3,-s*.22,s*.55,-s*.16);uj.quadraticCurveTo(s*.95,-s*.12,s*1.0,-s*.02);uj.quadraticCurveTo(s*1.0,s*.04,s*.92,s*.04);uj.lineTo(-s*.05,s*.03);uj.closePath();
  ctx.fillStyle=(()=>{const g=ctx.createLinearGradient(0,-s*.3,0,s*.04);g.addColorStop(0,CL);g.addColorStop(.6,C);g.addColorStop(1,maS(C,-25));return g;})();ctx.fill(uj);
  ctx.save();ctx.clip(uj);ctx.fillStyle='rgba(20,30,15,.3)';for(let i=0;i<16;i++){maE(s*(R()*.9),-s*(R()*.2),s*.03,s*.02,R()*3);ctx.fill();}ctx.restore();
  ctx.strokeStyle=CD;ctx.lineWidth=s*.04;ctx.stroke(uj);
  ctx.fillStyle='#f0ecd8';for(let i=0;i<10;i++){const x=s*(.05+i*.092),y=s*(.035-i*.001);if(gape<.08&&i%2)continue;ctx.beginPath();ctx.moveTo(x-s*.022,y-s*.01);ctx.lineTo(x+s*.005,y+s*(i===3||i===7?.08:.05));ctx.lineTo(x+s*.022,y-s*.01);ctx.fill();ctx.strokeStyle='rgba(80,70,50,.6)';ctx.lineWidth=s*.006;ctx.stroke();}
  // nostrils on a knob at the tip
  maBody(s*.9,-s*.08,s*.06,s*.04,C,{edge:CD,lw:s*.015});ctx.fillStyle=CD;maE(s*.92,-s*.1,s*.016,s*.01);ctx.fill();
  // the eye in a raised socket, a lid ridge over it
  maBody(s*.2,-s*.27,s*.1,s*.075,C,{edge:CD,lw:s*.02});maEye(s*.2,-s*.28,s*.055,'#d8b030',t,{seed:ph,slit:true,every:5.1,lid:'#142012'});
  ctx.strokeStyle=CD;ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(s*.1,-s*.33+(angry?-s*.0:0));ctx.quadraticCurveTo(s*.2,-s*(angry?.32:.37),s*.3,-s*(angry?.29:.33));ctx.stroke();
  ctx.restore();
  // near legs
  leg(-s*.55,Math.PI,false,true);leg(s*.55,0,false,false);});

// Marsh Wisp: a will-o'-the-wisp, the light that leads walkers into the mire. A flame of cold green fire that flickers
// and licks upward and streams behind it as it drifts, a white-hot heart, a pale hollow face in the flame, two tiny
// sparks that circle it, motes that rise and fade, and its glow on the ground below.
maLook('marshwisp',.7,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.45+Math.sin(t*1.9+ph)*s*.16,lean=mv?-.35:Math.sin(t*.9+ph)*.08,fl=k=>Math.sin(t*k+ph);
  // its light on the ground
  const gh=1-(fy+s*1.45)/(s*.6)*.2;let g=ctx.createRadialGradient(0,0,0,0,0,s*1.2);g.addColorStop(0,`rgba(190,255,160,${(.35*gh).toFixed(3)})`);g.addColorStop(1,'rgba(190,255,160,0)');ctx.fillStyle=g;maE(0,0,s*1.2,s*.32);ctx.fill();
  const op=ctx.globalCompositeOperation;ctx.globalCompositeOperation='lighter';
  maGlow(0,fy,s*1.5,'#b8f0a0',.3);maGlow(0,fy,s*.8,'#d8ffc0',.35);
  // rising motes, streaming behind when it moves
  for(let i=0;i<9;i++){const k=((t*.55+i/9+ph*.1)%1),x=Math.sin(i*2.7+t*.8)*s*.35+(mv?-k*s*1.0:-k*s*.1),y=fy-s*.2-k*s*1.0,r=s*(.05*(1-k)+.015);ctx.fillStyle=`rgba(200,255,170,${(.9*(1-k)).toFixed(3)})`;maE(x,y,r,r);ctx.fill();}
  // the flame: three tongues of fire, layered from the cool edge to the white heart
  const flame=(r,h,col,a,k0)=>{const tipx=lean*h+fl(7+k0)*r*.25,sw=fl(5.3+k0)*r*.15;ctx.beginPath();ctx.moveTo(-r,fy);
    ctx.bezierCurveTo(-r*1.05,fy-h*.35+sw,-r*.4+tipx*.4,fy-h*.6,tipx-r*.15,fy-h*.85);ctx.quadraticCurveTo(tipx+r*.1,fy-h*1.05+fl(9+k0)*r*.1,tipx,fy-h);
    ctx.quadraticCurveTo(tipx+r*.25,fy-h*.75,r*.35+tipx*.4+sw,fy-h*.6);ctx.quadraticCurveTo(r*.8,fy-h*.65+sw,r*.55+tipx*.3,fy-h*.85);ctx.bezierCurveTo(r*1.2,fy-h*.5,r*1.1,fy-h*.2,r,fy);
    ctx.bezierCurveTo(r,fy+r*1.2,-r,fy+r*1.2,-r,fy);ctx.closePath();const gg=ctx.createRadialGradient(0,fy+r*.2,r*.1,0,fy-h*.2,h);gg.addColorStop(0,maC(col,a));gg.addColorStop(1,maC(col,a*.15));ctx.fillStyle=gg;ctx.fill();};
  flame(s*.46,s*1.05,'#7ad860',.45,0);flame(s*.36,s*.8,'#b8f0a0',.55,1.3);flame(s*.24,s*.55,'#d0ffb0',.5,2.1);
  maGlow(0,fy+s*.08,s*.17,'#ffffff',.75);
  ctx.globalCompositeOperation=op;
  // the hollow face
  const ey=fy-s*.06,sl=angry?.25:0;ctx.fillStyle='rgba(30,70,40,.55)';
  for(const [ex,k] of [[-s*.04,-1],[s*.16,1]]){ctx.save();ctx.translate(ex,ey);ctx.rotate(k*sl);maE(0,0,s*.05,angry?s*.035:s*.07);ctx.fill();ctx.restore();}
  ctx.fillStyle='rgba(30,70,40,.45)';maE(s*.06,fy+s*.12,s*.04,s*.03+(angry?s*.03:0)+Math.max(0,fl(3))*s*.015);ctx.fill();
  // two sparks that circle it
  ctx.globalCompositeOperation='lighter';for(let i=0;i<2;i++){const a=t*2.4+i*Math.PI+ph,x=Math.cos(a)*s*.7,y=fy+Math.sin(a)*s*.25;maGlow(x,y,s*.16,'#d8ffb0',.6);ctx.fillStyle='#ffffff';maE(x,y,s*.03,s*.03);ctx.fill();}
  ctx.globalCompositeOperation=op;});

// Rotcap: a toadstool gone to rot. A broad cap slumped over at the rim, ochre gone olive and brown, with dark rotten
// patches, a fuzz of white mould and a torn bite out of its edge; slime gathers on the rim and drips. Tattered dark
// gills underneath; a grey, mottled, sagging stem in the ragged cup it grew from, a sour face, root-feet trailing
// pale threads of mould. Every few seconds it puffs out a cloud of poison spores.
maLook('rotcap',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*6):0,bob=Math.abs(st)*s*.05+Math.sin(t*1.5+ph)*s*.02,R=seeded(97);
  maGround(s*1.1);
  // mould threads on the ground and a sickly ooze
  ctx.fillStyle='rgba(90,100,40,.3)';maE(0,1,s*.85,s*.18);ctx.fill();
  ctx.strokeStyle='rgba(230,228,200,.45)';ctx.lineWidth=s*.012;for(let i=0;i<9;i++){const a=R()*Math.PI*2,l=s*(.5+R()*.5);ctx.beginPath();ctx.moveTo(Math.cos(a)*s*.25,Math.sin(a)*s*.06);ctx.quadraticCurveTo(Math.cos(a+.4)*l*.6,Math.sin(a+.4)*l*.15,Math.cos(a)*l,Math.sin(a)*l*.22);ctx.stroke();}
  // root-feet
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.12:0;maBody(k*s*.3+(mv?st*k*s*.05:0),-s*.07-l,s*.2,s*.1,'#a8a088',{edge:'#4a4030'});}
  // the stem: sagging, grey and mottled
  const top=-s*1.2-bob,sw=s*.42;ctx.save();ctx.translate(0,top);ctx.rotate(Math.sin(t*1.1+ph)*.03);ctx.translate(0,-top);
  const sp=new Path2D();sp.moveTo(-sw*1.05,-s*.2);sp.bezierCurveTo(-sw*1.25,-s*.6,-sw*.7,top+s*.25,-sw*.65,top);sp.lineTo(sw*.75,top);sp.bezierCurveTo(sw*.85,top+s*.3,sw*1.25,-s*.55,sw*1.05,-s*.2);sp.closePath();
  ctx.fillStyle=(()=>{const g=ctx.createLinearGradient(-sw,0,sw,0);g.addColorStop(LX<0?0:1,'#e0d8c0');g.addColorStop(.5,'#b8b098');g.addColorStop(LX<0?1:0,'#6a6450');return g;})();ctx.fill(sp);
  ctx.save();ctx.clip(sp);for(let i=0;i<16;i++){ctx.fillStyle=R()<.5?'rgba(90,80,50,.3)':'rgba(110,130,50,.28)';maE((R()-.5)*sw*2,top+R()*(s*1.1),s*(.04+R()*.08),s*(.06+R()*.1));ctx.fill();}
  ctx.strokeStyle='rgba(80,70,50,.25)';ctx.lineWidth=s*.02;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*sw*.35,top);ctx.quadraticCurveTo(i*sw*.45,-s*.6,i*sw*.42,-s*.15);ctx.stroke();}
  ctx.fillStyle='rgba(200,220,120,.18)';maE(LX*sw*.4,-s*.65,sw*.15,s*.3);ctx.fill();ctx.restore();ctx.strokeStyle='#4a4232';ctx.lineWidth=s*.045;ctx.stroke(sp);
  // the ragged cup at the foot of the stem
  ctx.beginPath();ctx.moveTo(-s*.55,-s*.08);for(let i=0;i<=8;i++){const x=-s*.55+i*s*.1375;ctx.lineTo(x,-s*(i%2?.2:.3));}ctx.lineTo(s*.55,-s*.08);ctx.quadraticCurveTo(0,s*.02,-s*.55,-s*.08);ctx.closePath();maFillLit(0,-s*.2,s*.5,'#8a8060','#c0b890','#3a3420');ctx.strokeStyle='#3a3020';ctx.lineWidth=s*.03;ctx.stroke();
  // the sour face
  const fy=-s*.72-bob*.5;
  for(const [ex,r,k] of [[s*.0,s*.11,0],[s*.3,s*.095,1.7]]){maEye(ex,fy,r,'#b8b030',t,{seed:ph+k,white:'#e8e4c0',lid:'#3a3020',every:5.2});
    // heavy drooping lids
    ctx.fillStyle='#9a9278';ctx.beginPath();ctx.moveTo(ex-r*1.15,fy-r*(angry?.05:.25));ctx.quadraticCurveTo(ex,fy-r*1.5,ex+r*1.15,fy-r*(angry?.55:.2));ctx.lineTo(ex+r*1.15,fy-r*1.3);ctx.lineTo(ex-r*1.15,fy-r*1.3);ctx.closePath();ctx.fill();
    ctx.strokeStyle='#3a3020';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(ex-r*1.15,fy-r*(angry?.05:.25));ctx.quadraticCurveTo(ex,fy-r*(angry?.0:-.05)-r*.3,ex+r*1.15,fy-r*(angry?.55:.2));ctx.stroke();}
  ctx.strokeStyle='#3a2a1a';ctx.lineWidth=s*.035;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(s*.02,fy+s*.27);ctx.quadraticCurveTo(s*.16,fy+s*(angry?.2:.22),s*.32,fy+s*.29);ctx.stroke();
  ctx.fillStyle='#e8e0c0';ctx.beginPath();ctx.moveTo(s*.2,fy+s*.235);ctx.lineTo(s*.235,fy+s*.3);ctx.lineTo(s*.26,fy+s*.24);ctx.fill();
  // the cap
  const cy=top+s*.08,cw=s*1.4,ch=s*.78;
  // gills underneath, dark and tattered
  ctx.beginPath();ctx.moveTo(-cw*.95,cy+s*.12);ctx.quadraticCurveTo(0,cy-s*.1,cw*.95,cy+s*.12);ctx.quadraticCurveTo(0,cy+s*.3,-cw*.95,cy+s*.12);ctx.fillStyle='#4a3a22';ctx.fill();
  ctx.strokeStyle='rgba(20,14,6,.7)';ctx.lineWidth=s*.015;for(let i=0;i<20;i++){const u=(i+.5)/20,x=-cw*.95+u*cw*1.9;ctx.beginPath();ctx.moveTo(x*.3,cy+s*.04);ctx.lineTo(x,cy+s*.13+Math.sin(u*Math.PI)*s*.1);ctx.stroke();}
  const capP=new Path2D();capP.moveTo(-cw,cy+s*.2);capP.bezierCurveTo(-cw*1.08,cy-ch*.55,-cw*.55,cy-ch*1.02,0,cy-ch);capP.bezierCurveTo(cw*.6,cy-ch*.98,cw*1.05,cy-ch*.5,cw*.98,cy+s*.22);
  // the rim sags in lobes, with a torn bite
  capP.quadraticCurveTo(cw*.82,cy+s*.08,cw*.68,cy+s*.16);capP.lineTo(cw*.56,cy+s*.02);capP.lineTo(cw*.48,cy+s*.1);capP.quadraticCurveTo(cw*.2,cy-s*.02,0,cy+s*.08);capP.quadraticCurveTo(-cw*.4,cy-s*.02,-cw*.6,cy+s*.14);capP.quadraticCurveTo(-cw*.82,cy+s*.06,-cw,cy+s*.2);capP.closePath();
  ctx.fillStyle=(()=>{const g=ctx.createRadialGradient(LX*cw*.35,cy-ch*.75,s*.05,0,cy-ch*.4,cw*1.2);g.addColorStop(0,'#d8c870');g.addColorStop(.45,'#9a8a3a');g.addColorStop(1,'#3a3010');return g;})();ctx.fill(capP);
  ctx.save();ctx.clip(capP);
  // rot: dark sodden patches with a brown halo, and white mould fuzz
  for(const [x,y,r] of [[-.45,-.55,.22],[.35,-.7,.16],[.75,-.25,.2],[-.85,-.1,.14],[.05,-.3,.12]]){const px=x*cw,py=cy+y*ch,rr=r*s;
    let gg=ctx.createRadialGradient(px,py,0,px,py,rr*1.6);gg.addColorStop(0,'rgba(40,28,8,.85)');gg.addColorStop(.55,'rgba(70,50,15,.55)');gg.addColorStop(1,'rgba(90,70,20,0)');ctx.fillStyle=gg;maE(px,py,rr*1.6,rr*1.2);ctx.fill();}
  for(let i=0;i<22;i++){const x=(R()*1.6-.8)*cw,y=cy-R()*ch*.9;ctx.fillStyle=`rgba(240,240,225,${(.3+R()*.45).toFixed(2)})`;maE(x,y,s*(.015+R()*.03),s*(.012+R()*.02));ctx.fill();}
  ctx.fillStyle='rgba(255,250,200,.22)';maE(LX*cw*.4,cy-ch*.72,cw*.3,ch*.14,-.4*LX);ctx.fill();
  ctx.fillStyle='rgba(30,20,5,.35)';maE(0,cy+s*.15,cw,s*.18);ctx.fill();
  ctx.restore();ctx.strokeStyle='#2a2208';ctx.lineWidth=s*.05;ctx.stroke(capP);
  // slime gathers on the rim and drips
  for(const [x,k0] of [[-cw*.78,0],[-cw*.1,.4],[cw*.62,.75],[cw*.9,.2]]){const k=((t*.5+k0+ph*.1)%1),y=cy+s*.14,len=k<.7?k/.7*s*.18:s*.18;
    ctx.fillStyle='rgba(150,170,60,.85)';ctx.beginPath();ctx.moveTo(x-s*.035,y);ctx.quadraticCurveTo(x-s*.03,y+len*.7,x,y+len);ctx.quadraticCurveTo(x+s*.03,y+len*.7,x+s*.035,y);ctx.fill();
    if(k>=.7){const f=(k-.7)/.3;ctx.globalAlpha=1-f;maE(x,y+len+f*(-y+0)*.9,s*.03,s*.04);ctx.fill();ctx.globalAlpha=1;}
    ctx.fillStyle='rgba(255,255,255,.5)';maE(x-s*.01,y+len*.5,s*.008,s*.02);ctx.fill();}
  ctx.restore();
  // the spore puff: a cloud of sickly spores, now and then (often when angry)
  const pc=(t*(angry?.7:.4)+ph)%1;if(pc<.55){const k=pc/.55;for(let i=0;i<10;i++){const a=i*.63+ph,d=k*s*(.6+(i%3)*.25),x=Math.cos(a)*d*1.3,y=top-s*.2+Math.sin(a)*d*.5-k*s*.5,r=s*(.08+k*.18);
    ctx.fillStyle=i%3?`rgba(170,190,80,${(.45*(1-k)).toFixed(3)})`:`rgba(150,100,170,${(.4*(1-k)).toFixed(3)})`;maE(x,y,r,r*.85);ctx.fill();}}});

// Mire Golem: the bog itself, risen. A hulk of packed black peat and mud in layers, with stones set in it, old roots
// poking out, moss and grass on its shoulders and reeds with cattails growing from them that sway; a heavy head sunk
// low between its shoulders with two green lights for eyes, a green glow pulsing through the cracks in its chest; long
// arms that end in stone fists, and pillar legs that tramp. Mud drips off it.
maLook('miregolem',1.2,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*4.5:0,st=Math.sin(w),bob=mv?Math.abs(Math.cos(w))*s*.05:Math.sin(t*1.2+ph)*s*.015,
    C='#4e5236',CL='#86905e',CD='#1a1e10',R=seeded(73),pulse=.55+.45*Math.sin(t*(angry?5:2)+ph);
  maGround(s*1.3);
  // a lump of peat: an irregular lit blob
  const lump=(x,y,rx,ry,seed,col)=>{const Rl=seeded(seed),p=new Path2D(),n=12;for(let i=0;i<=n;i++){const a=i/n*6.283,k=.9+Rl()*.18;const px=x+Math.cos(a)*rx*k,py=y+Math.sin(a)*ry*k;i?p.lineTo(px,py):p.moveTo(px,py);}p.closePath();
    const g=ctx.createRadialGradient(x+LX*rx*.4,y-ry*.45,rx*.05,x,y,Math.max(rx,ry)*1.25);g.addColorStop(0,maS(col,40));g.addColorStop(.5,col);g.addColorStop(1,maS(col,-55));ctx.fillStyle=g;ctx.fill(p);ctx.strokeStyle=CD;ctx.lineWidth=s*.035;ctx.stroke(p);return p;};
  const stone=(x,y,r)=>{maBody(x,y,r,r*.75,'#7a7a72',{edge:'#2a2a26',lw:s*.015,lite:'#c0c0b4'});};
  // legs: pillars of mud that tramp
  const legD=(k,far)=>{const lift=mv?Math.max(0,st*k)*s*.16:0,fx=k*s*.06+(mv?st*k*s*.16:0)+(far?s*.12:0),c=far?maS(C,-35):C;
    ctx.save();ctx.translate(fx,-lift);lump(0,-s*.35,s*.27,s*.38,11+(far?3:0),c);stone(-s*.08,-s*.4,s*.06);
    // splayed root toes
    ctx.strokeStyle='#3a2a18';ctx.lineWidth=s*.05;ctx.lineCap='round';for(const a of [-.4,0,.4]){ctx.beginPath();ctx.moveTo(a*s*.3,-s*.05);ctx.quadraticCurveTo(a*s*.5,s*.0,a*s*.65+s*.05,s*.02);ctx.stroke();}ctx.restore();};
  legD(-1,true);
  // far arm
  const arm=(far)=>{const sw=(mv?-st*(far?-1:1)*.35:Math.sin(t*1.1+ph+(far?1:0))*.06)+(angry?Math.sin(t*3+(far?1.4:0))*.12-.2:0),c=far?maS(C,-35):C;
    ctx.save();ctx.translate(far?-s*.66:s*.74,-s*1.9+bob);ctx.rotate(sw);
    lump(0,s*.4,s*.24,s*.52,far?21:22,c);lump(s*.04,s*.98,s*.21,s*.32,far?23:24,c);
    if(!far){stone(s*.08,s*.25,s*.07);ctx.strokeStyle='#4a3418';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(-s*.15,s*.55);ctx.quadraticCurveTo(-s*.32,s*.6,-s*.36,s*.48);ctx.stroke();}
    // the stone fist
    const fg=lump(s*.06,s*1.32,s*.28,s*.24,far?25:26,far?'#56564e':'#6e6e64');ctx.strokeStyle='rgba(20,20,16,.6)';ctx.lineWidth=s*.02;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(s*.06+i*s*.1,s*1.18);ctx.lineTo(s*.08+i*s*.09,s*1.34);ctx.stroke();}
    ctx.restore();};
  arm(true);
  // torso
  ctx.save();ctx.translate(0,bob);
  const tp=new Path2D();tp.moveTo(-s*.75,-s*.6);tp.bezierCurveTo(-s*.95,-s*1.4,-s*.8,-s*2.25,-s*.15,-s*2.35);tp.bezierCurveTo(s*.45,-s*2.42,s*.9,-s*2.1,s*.85,-s*1.5);tp.bezierCurveTo(s*.82,-s*1.0,s*.75,-s*.65,s*.5,-s*.55);tp.quadraticCurveTo(0,-s*.45,-s*.75,-s*.6);tp.closePath();
  ctx.fillStyle=(()=>{const g=ctx.createRadialGradient(LX*s*.4,-s*1.9,s*.1,0,-s*1.4,s*1.3);g.addColorStop(0,CL);g.addColorStop(.45,C);g.addColorStop(1,CD);return g;})();ctx.fill(tp);
  ctx.save();ctx.clip(tp);
  // layers of peat
  for(let i=0;i<9;i++){const y=-s*.7-i*s*.19;ctx.strokeStyle=i%2?'rgba(20,22,10,.35)':'rgba(140,140,90,.18)';ctx.lineWidth=s*(.03+(i%3)*.012);ctx.beginPath();ctx.moveTo(-s,y);for(let x=-s;x<=s;x+=s*.2)ctx.lineTo(x,y+Math.sin(x/s*5+i)*s*.035);ctx.stroke();}
  // mud sheen
  ctx.fillStyle='rgba(220,230,180,.14)';maE(LX*s*.35,-s*1.85,s*.3,s*.14,-.3*LX);ctx.fill();
  // the green glow in the cracks of its chest
  const cx=s*.2,cyy=-s*1.35;maGlow(cx,cyy,s*.55,'#9aff70',.35*pulse+.1);
  ctx.strokeStyle=`rgba(180,255,120,${(.55+.45*pulse).toFixed(3)})`;ctx.lineWidth=s*.035;ctx.lineCap='round';const Rc=seeded(5);
  for(let i=0;i<6;i++){let a=i*1.05+.3,x=cx,y=cyy;ctx.beginPath();ctx.moveTo(x,y);for(let j=0;j<3;j++){a+=(Rc()-.5)*.9;const l=s*(.1+Rc()*.1);x+=Math.cos(a)*l;y+=Math.sin(a)*l*.9;ctx.lineTo(x,y);}ctx.stroke();}
  maGlow(cx,cyy,s*.16,'#f0ffd0',.9*pulse);
  ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.05;ctx.stroke(tp);
  // stones and roots set in it
  for(const [x,y,r] of [[-s*.55,-s*1.0,.09],[s*.55,-s*.85,.07],[-s*.3,-s*.75,.06],[s*.6,-s*1.75,.06],[-s*.6,-s*1.6,.07]])stone(x,y,s*r);
  ctx.strokeStyle='#4a3418';ctx.lineWidth=s*.035;ctx.lineCap='round';for(const [x,y,a] of [[-s*.7,-s*1.25,2.6],[s*.75,-s*1.25,.4],[-s*.2,-s*.6,1.9]]){ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+Math.cos(a)*s*.2,y+Math.sin(a)*s*.05,x+Math.cos(a)*s*.32,y+Math.sin(a)*s*.2);ctx.stroke();ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*s*.18,y+Math.sin(a)*s*.08);ctx.lineTo(x+Math.cos(a)*s*.22,y+Math.sin(a)*s*.08+s*.1);ctx.stroke();ctx.lineWidth=s*.035;}
  // moss and grass over the shoulders
  ctx.beginPath();ctx.moveTo(-s*.78,-s*1.75);ctx.bezierCurveTo(-s*.65,-s*2.45,s*.55,-s*2.55,s*.85,-s*1.8);ctx.quadraticCurveTo(s*.4,-s*2.05,s*.05,-s*1.98);ctx.quadraticCurveTo(-s*.45,-s*2.0,-s*.78,-s*1.75);ctx.closePath();maFillLit(0,-s*2.15,s*.8,'#4a7a2a','#8ac04a','#1a3a10');
  ctx.save();ctx.clip();for(let i=0;i<30;i++){ctx.fillStyle=R()<.5?'rgba(150,210,80,.45)':'rgba(20,50,10,.35)';maE((R()*1.6-.8)*s,-s*(1.85+R()*.5),s*.04,s*.025);ctx.fill();}ctx.restore();
  for(let i=0;i<10;i++){const x=-s*.7+i*s*.16,y=-s*1.8-Math.sin((i/9)*Math.PI)*s*.35;ctx.strokeStyle='#3a6a1a';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+s*.02,y+s*.12,x-s*.02,y+s*.2+R()*s*.1);ctx.stroke();}
  // reeds and cattails from the shoulders, swaying
  for(const [x,h,k] of [[-s*.5,1.0,0],[-s*.38,.75,1],[s*.62,.9,2],[s*.5,.65,3],[-s*.62,.6,4]]){const sw=Math.sin(t*1.4+k+ph)*.08+(mv?Math.sin(w*2+k)*.05:0),by=-s*2.0-Math.sin((x/s+.8)/1.6*Math.PI)*s*.2;
    ctx.save();ctx.translate(x,by);ctx.rotate(sw+(x<0?-.12:.12));ctx.strokeStyle='#6a8a3a';ctx.lineWidth=s*.035;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h*s);ctx.stroke();
    if(k<3){maBody(0,-h*s+s*.12,s*.05,s*.15,'#6a4020',{edge:'#2a1a08',lw:s*.012});ctx.strokeStyle='#8a7a4a';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(0,-h*s-s*.03);ctx.lineTo(0,-h*s-s*.12);ctx.stroke();}
    else maLeaf(0,-h*s*.4,s*.45,s*.04,-1.4,'#7aa040');ctx.restore();}
  // the head, sunk low between the shoulders
  const hx=s*.18,hy=-s*2.18;lump(hx,hy,s*.36,s*.3,31,maS(C,-5));stone(hx+s*.18,hy-s*.2,s*.045);
  ctx.fillStyle='#3a6a20';ctx.beginPath();ctx.moveTo(hx-s*.34,hy-s*.12);ctx.quadraticCurveTo(hx,hy-s*.42,hx+s*.34,hy-s*.12);ctx.quadraticCurveTo(hx,hy-s*.22,hx-s*.34,hy-s*.12);ctx.fill();
  // brow ridge and eyes
  ctx.fillStyle='#2a2e18';maE(hx+s*.12,hy-s*.03,s*.24,s*.07,angry?.15:0);ctx.fill();
  for(const ex of [hx+s*.02,hx+s*.24]){maGlow(ex,hy+s*.02,s*.2,'#aaff70',.55*pulse+.25);ctx.fillStyle='#e8ffc0';maE(ex,hy+s*.02,s*.045,s*(angry?.025:.035));ctx.fill();}
  ctx.strokeStyle='rgba(10,12,6,.85)';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(hx+s*.0,hy+s*.16);ctx.lineTo(hx+s*.1,hy+s*.14);ctx.lineTo(hx+s*.18,hy+s*.18);ctx.lineTo(hx+s*.28,hy+s*.15);ctx.stroke();
  ctx.restore();
  legD(1,false);
  arm(false);
  // mud drips
  for(let i=0;i<4;i++){const k=((t*.6+i/4+ph*.13)%1),x=[-s*.3,s*.5,-s*.6,s*.2][i],y=-s*(.9-.05*i)+k*s*.85;ctx.fillStyle=`rgba(40,44,22,${(.85*(1-k*k)).toFixed(3)})`;maE(x,y,s*.035,s*.05);ctx.fill();}});

// Bog Mantis / Mire Matriarch: a praying mantis of the fen. A long thin neck-plate held up from the body, a triangular
// head that turns to watch you with big compound eyes (a dark pseudo-pupil in each), feelers, palps that work;
// raptorial forelegs folded in prayer with rows of spines, that shoot out and snatch when it hunts you; four thin
// walking legs with high knees; long green wing-cases veined like leaves over a ringed body; the whole insect rocks
// back and forth like a leaf in the wind.
// The Matriarch is the queen: heavier, dark moss-green with pale lights along her body, a crown of thorns on her head,
// leaf-flaps on her legs, and wings half-raised that flare wide when she is angry, showing great eye-spots.
function maMantis(m,o,s,t,mv,q){const ph=m.ph||0,angry=!!m.aggroed,C=q?'#3a6a2a':'#6aa04a',CL=q?'#7ab05a':'#bce48e',CD=q?'#0e2410':'#24401a',w=mv?t*(q?7:10):0,
    rock=Math.sin(t*1.3+ph)*.05+(mv?Math.sin(w*.5)*.03:0),sc=(t*(q?.45:.6)+ph)%1,strike=angry?Math.max(0,Math.sin(sc*Math.PI*2))**5:0,ay=-s*(q?.82:.78),th=q?1.35:1;
  maGround(s*(q?1.35:1.15));
  // a walking leg: high knee, thin shin, a little foot
  const leg=(hx,fx0,ph2,far,lift0)=>{const sw=mv?Math.sin(w+ph2):0,lift=mv?Math.max(0,Math.cos(w+ph2))*s*.12:0,fx=fx0+sw*s*.2+(far?s*.08:0),fy=-lift,kx=hx+(fx-hx)*.55,ky=ay-s*(.22+lift0),c=far?maS(C,-40):C;
    maLeg(hx,ay+s*.04,kx,ky,fx,fy,s*.045*th,c);ctx.strokeStyle=maS(c,-60);ctx.lineWidth=s*.025*th;ctx.beginPath();ctx.moveTo(fx,fy);ctx.lineTo(fx+(fx0>hx?s*.1:-s*.1),fy+s*.005);ctx.stroke();
    if(q&&!far){ctx.save();ctx.translate((hx+kx)/2,(ay+ky)/2);ctx.rotate(Math.atan2(ky-ay,kx-hx));maLeaf(-s*.05,0,s*.22,s*.06,0,maS(C,10));ctx.restore();}};
  // a raptorial foreleg: coxa down, a broad spined femur, the tibia folded back on it like a jack-knife
  const rap=(far)=>{const c=far?maS(C,-40):C,ex=strike*(far?.85:1),ax=s*.36,ay2=-s*1.36;
    const cx=ax+s*(.08+ex*.2),cy=ay2+s*(.3-ex*.15),fx=cx+s*(.1+ex*.45),fyy=cy-s*(.42-ex*.3),tx=fx+s*(.0+ex*.35),ty=fyy+s*(.3-ex*.2);
    ctx.lineCap='round';ctx.strokeStyle=maS(c,-70);ctx.lineWidth=s*.09*th;ctx.beginPath();ctx.moveTo(ax,ay2);ctx.lineTo(cx,cy);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.06*th;ctx.stroke();
    // femur: a broad blade with spines on its inner edge
    const a=Math.atan2(fyy-cy,fx-cx),L=Math.hypot(fx-cx,fyy-cy);ctx.save();ctx.translate(cx,cy);ctx.rotate(a);
    ctx.beginPath();ctx.moveTo(0,-s*.04*th);ctx.quadraticCurveTo(L*.45,-s*.09*th,L,-s*.025*th);ctx.lineTo(L,s*.025*th);ctx.quadraticCurveTo(L*.45,s*.06*th,0,s*.04*th);ctx.closePath();maFillLit(L*.5,0,L*.5,c,maS(c,45),maS(c,-50));ctx.strokeStyle=maS(c,-75);ctx.lineWidth=s*.018;ctx.stroke();
    ctx.fillStyle=far?maS('#e8e0b0',-40):'#e8e0b0';for(let i=0;i<5;i++){const x=L*(.2+i*.15);ctx.beginPath();ctx.moveTo(x-s*.015,s*.035*th);ctx.lineTo(x+s*.01,s*(.085+(i%2)*.03)*th);ctx.lineTo(x+s*.025,s*.03*th);ctx.fill();}
    if(!far){ctx.fillStyle='rgba(20,20,10,.7)';maE(L*.35,-s*.02,s*.022,s*.016);ctx.fill();ctx.fillStyle='#ffe890';maE(L*.35,-s*.02,s*.01,s*.008);ctx.fill();}ctx.restore();
    // tibia: folded back, a hooked tip
    ctx.strokeStyle=maS(c,-70);ctx.lineWidth=s*.05*th;ctx.beginPath();ctx.moveTo(fx,fyy);ctx.lineTo(tx,ty);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.032*th;ctx.stroke();
    ctx.strokeStyle=maS(c,-70);ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(tx,ty);ctx.quadraticCurveTo(tx+s*.06,ty+s*.02,tx+s*.05,ty-s*.04);ctx.stroke();};
  // far legs
  leg(-s*.02,s*.42,Math.PI,true,.1);leg(-s*.16,-s*.95,0,true,.18);
  // the Matriarch's wings, half-raised (spread when angry): a fan of hindwing with eye-spots under a raised wing-case
  const wingAng=q?-(.32+(angry?.45:0)+Math.sin(t*(angry?14:3)+ph)*(angry?.05:.02)):0;
  if(q){ctx.save();ctx.translate(-s*.05,ay-s*.12);ctx.rotate(wingAng*1.15);
    const hw=new Path2D();hw.moveTo(0,0);hw.bezierCurveTo(-s*.4,-s*.7,-s*1.3,-s*.6,-s*1.55,-s*.1);hw.bezierCurveTo(-s*1.2,s*.05,-s*.5,s*.08,0,0);
    ctx.fillStyle='rgba(200,225,170,.55)';ctx.fill(hw);ctx.strokeStyle='rgba(40,70,30,.7)';ctx.lineWidth=s*.015;ctx.stroke(hw);
    ctx.save();ctx.clip(hw);ctx.strokeStyle='rgba(60,90,40,.45)';ctx.lineWidth=s*.01;for(let i=0;i<9;i++){ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-s*.6,-s*(.5-i*.06),-s*1.6,-s*(.5-i*.09));ctx.stroke();}
    // the eye-spot
    const ex=-s*.95,ey=-s*.32,er=s*(.17+(angry?.03:0));maE(ex,ey,er,er*.8);ctx.fillStyle='#1a1408';ctx.fill();maE(ex,ey,er*.75,er*.6);ctx.fillStyle='#e0a020';ctx.fill();maE(ex,ey,er*.42,er*.34);ctx.fillStyle='#0a0804';ctx.fill();ctx.fillStyle='#fff';maE(ex+LX*er*.15,ey-er*.12,er*.12,er*.1);ctx.fill();
    ctx.restore();ctx.restore();}
  // the body: a long ringed abdomen, curving up a little at the end
  const ab=new Path2D(),aw=s*(q?.3:.2);ab.moveTo(s*.06,ay-aw*.4);ab.bezierCurveTo(-s*.3,ay-aw*1.3,-s*.85,ay-aw*1.2,-s*1.15,ay-aw*.9);ab.quadraticCurveTo(-s*1.25,ay-aw*.55,-s*1.12,ay-aw*.2);ab.bezierCurveTo(-s*.8,ay+aw*1.0,-s*.3,ay+aw*1.0,s*.06,ay+aw*.35);ab.closePath();
  ctx.save();ctx.translate(-s*.4,ay);ctx.scale(1,1+Math.sin(t*2.2+ph)*.04);ctx.translate(s*.4,-ay);
  ctx.fillStyle=(()=>{const g=ctx.createLinearGradient(0,ay-aw*1.2,0,ay+aw);g.addColorStop(0,CL);g.addColorStop(.45,C);g.addColorStop(1,maS(C,-45));return g;})();ctx.fill(ab);
  ctx.save();ctx.clip(ab);ctx.strokeStyle=maC(CD,.5);ctx.lineWidth=s*.015;for(let i=1;i<8;i++){const x=s*.06-i*s*.15;ctx.beginPath();ctx.moveTo(x,ay-aw*1.3);ctx.quadraticCurveTo(x+s*.05,ay,x,ay+aw*1.1);ctx.stroke();}
  if(q)for(let i=1;i<7;i++){const x=s*.02-i*s*.16,y=ay+aw*.35,pl=.5+.5*Math.sin(t*2.5-i*.7+ph);maGlow(x,y,s*.1,'#c8ff90',.5*pl+.15);ctx.fillStyle=`rgba(220,255,180,${(.5+.4*pl).toFixed(3)})`;maE(x,y,s*.025,s*.02);ctx.fill();}
  ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.03;ctx.stroke(ab);ctx.restore();
  // the wing-cases: long leaf-green, veined
  ctx.save();ctx.translate(-s*.02,ay-aw*.75);ctx.rotate(wingAng);const wl=s*(q?1.3:1.2),wp=new Path2D();wp.moveTo(0,0);wp.bezierCurveTo(-wl*.3,-aw*1.1,-wl*.8,-aw*.9,-wl,-aw*.15);wp.bezierCurveTo(-wl*.75,aw*.45,-wl*.3,aw*.4,0,aw*.25);wp.closePath();
  ctx.fillStyle=(()=>{const g=ctx.createLinearGradient(0,-aw,0,aw*.4);g.addColorStop(0,maC(CL,.95));g.addColorStop(.6,maC(C,.92));g.addColorStop(1,maC(maS(C,-30),.9));return g;})();ctx.fill(wp);
  ctx.save();ctx.clip(wp);ctx.strokeStyle=maC(CD,.55);ctx.lineWidth=s*.014;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-wl*.5,-aw*.45,-wl,-aw*.15);ctx.stroke();
  ctx.lineWidth=s*.008;for(let i=1;i<9;i++){const x=-wl*i/9;ctx.beginPath();ctx.moveTo(x,-aw*.38*(1-Math.abs(i/9-.45)));ctx.lineTo(x-wl*.08,-aw*.9);ctx.moveTo(x,-aw*.38*(1-Math.abs(i/9-.45)));ctx.lineTo(x-wl*.06,aw*.4);ctx.stroke();}
  ctx.fillStyle='rgba(255,255,230,.5)';maE(-wl*.28,-aw*.35,s*.04,s*.025);ctx.fill();ctx.fillStyle='rgba(255,255,255,.18)';maE(-wl*.45,-aw*.55,wl*.35,aw*.12,-.1);ctx.fill();ctx.restore();
  ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke(wp);ctx.restore();
  // near walking legs
  leg(-s*.16,-s*.85,Math.PI,false,.18);leg(-s*.02,s*.5,0,false,.1);
  // the upper body rocks and lunges
  ctx.save();ctx.translate(s*.02,ay);ctx.rotate(rock+strike*.3);ctx.translate(-s*.02,-ay);ctx.translate(0,ay+s*.78);
  rap(true);
  // the neck-plate (prothorax): long, thin, a keel along it
  ctx.lineCap='round';ctx.strokeStyle=CD;ctx.lineWidth=s*.13*th;ctx.beginPath();ctx.moveTo(s*.0,-s*.8);ctx.quadraticCurveTo(s*.22,-s*1.12,s*.4,-s*1.45);ctx.stroke();
  ctx.strokeStyle=C;ctx.lineWidth=s*.1*th;ctx.stroke();ctx.strokeStyle=maC(CL,.8);ctx.lineWidth=s*.035*th;ctx.beginPath();ctx.moveTo(s*.0+LX*s*.02,-s*.84);ctx.quadraticCurveTo(s*.2+LX*s*.03,-s*1.14,s*.37+LX*s*.03,-s*1.43);ctx.stroke();
  if(q){ctx.fillStyle=maC(C,.9);ctx.beginPath();ctx.ellipse(s*.12,-s*1.02,s*.16,s*.07,-1.0,0,7);ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();}
  // the head: a rounded triangle that turns to watch; big compound eyes
  const look=Math.sin(t*.6+ph)*.15+(angry?.1:0);ctx.save();ctx.translate(s*.44,-s*1.52);ctx.rotate(look);
  // feelers
  const fa=Math.sin(t*3+ph)*s*.05;ctx.strokeStyle=maS(C,-50);ctx.lineWidth=s*.014;for(const k of [0,1]){ctx.beginPath();ctx.moveTo(s*.02,-s*.1);ctx.quadraticCurveTo(s*(.25+k*.1),-s*(.55+k*.05)+fa,s*(.6+k*.12),-s*(.6-k*.1)+fa*(1+k));ctx.stroke();}
  if(q){for(let i=0;i<5;i++){const a=-2.4+i*.35,l=s*(.16+(i%2)*.08);ctx.beginPath();ctx.moveTo(Math.cos(a)*s*.08,-s*.08+Math.sin(a)*s*.06);ctx.lineTo(Math.cos(a)*(s*.08+l),-s*.08+Math.sin(a)*(s*.06+l));ctx.lineTo(Math.cos(a+.18)*s*.08,-s*.08+Math.sin(a+.18)*s*.06);ctx.closePath();maFillLit(0,-s*.2,s*.2,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();}}
  const hp=new Path2D();hp.moveTo(-s*.14,-s*.08);hp.quadraticCurveTo(0,-s*.2,s*.16,-s*.07);hp.quadraticCurveTo(s*.14,s*.1,s*.06,s*.18);hp.quadraticCurveTo(-s*.02,s*.12,-s*.14,-s*.08);hp.closePath();ctx.fillStyle=(()=>{const g=ctx.createLinearGradient(0,-s*.2,0,s*.2);g.addColorStop(0,CL);g.addColorStop(1,maS(C,-30));return g;})();ctx.fill(hp);ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke(hp);
  // palps
  const pa=Math.sin(t*6+ph)*s*.015;ctx.strokeStyle=maS(C,-30);ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(s*.04,s*.14);ctx.lineTo(s*.08,s*.2+pa);ctx.moveTo(s*.07,s*.12);ctx.lineTo(s*.13,s*.17-pa);ctx.stroke();
  // compound eyes
  for(const [x,y,r,near] of [[-s*.08,-s*.07,s*.085,false],[s*.1,-s*.06,s*.1,true]]){const eg=ctx.createRadialGradient(x+LX*r*.3,y-r*.3,r*.1,x,y,r);eg.addColorStop(0,q?'#e8f0a0':'#f0ffc0');eg.addColorStop(.6,q?'#9ab040':'#a8d860');eg.addColorStop(1,q?'#3a5010':'#4a7a20');ctx.fillStyle=eg;maE(x,y,r,r*1.15);ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
    if(near){ctx.save();maE(x,y,r,r*1.15);ctx.clip();ctx.strokeStyle='rgba(40,60,20,.18)';ctx.lineWidth=s*.005;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(x+i*r*.3,y-r*1.2);ctx.lineTo(x+i*r*.3+r*.2,y+r*1.2);ctx.stroke();ctx.beginPath();ctx.moveTo(x-r,y+i*r*.3);ctx.lineTo(x+r,y+i*r*.3-r*.1);ctx.stroke();}ctx.restore();}
    // the dark pseudo-pupil that seems to follow you
    ctx.fillStyle='rgba(15,25,8,.85)';maE(x+r*.25-look*r*.6,y+r*.05,r*.22,r*.28);ctx.fill();ctx.fillStyle='rgba(255,255,255,.85)';maE(x+LX*r*.4,y-r*.5,r*.18,r*.13);ctx.fill();}
  // three tiny simple eyes
  ctx.fillStyle=q?'#ffd870':'#f0f0a0';for(const [x,y] of [[0,-s*.13],[s*.035,-s*.12],[s*.015,-s*.155]]){maE(x,y,s*.012,s*.012);ctx.fill();}
  ctx.restore();
  rap(false);ctx.restore();}
maLook('bogmantis',1.0,(m,o,s,t,mv)=>maMantis(m,o,s,t,mv,false));
maLook('mirematriarch',1.15,(m,o,s,t,mv)=>maMantis(m,o,s,t,mv,true));

/* =============== Amberfield Hollow =============== */

// fill a saved shape with the same kind of light as maFillLit
function maFillP(p,cx,cy,r,col,lite,dark){const g=ctx.createRadialGradient(cx+LX*r*.4,cy-r*.45,r*.05,cx+LX*r*.15,cy-r*.1,r*1.3);g.addColorStop(0,lite||maS(col,50));g.addColorStop(.5,col);g.addColorStop(1,dark||maS(col,-60));ctx.fillStyle=g;ctx.fill(p);}

// straw: a bundle of stalks between two points, each stalk a lit stroke (shared by the Sheafling and the Matron)
function maStraw(x0,y0,x1,y1,w,n,col,seed,bend){const R=seeded(seed||3);ctx.lineCap='round';
  for(let i=0;i<n;i++){const u=(i+.5)/n-.5,ox=u*w,c=R(),cl=c<.3?maS(col,-45):c<.7?col:maS(col,40);ctx.strokeStyle=cl;ctx.lineWidth=Math.max(.6,w/n*1.6);
    ctx.beginPath();ctx.moveTo(x0+ox,y0);ctx.quadraticCurveTo((x0+x1)/2+ox*1.05+(bend||0),(y0+y1)/2,x1+ox*(.9+R()*.3),y1);ctx.stroke();}}
// a wheat ear: a stalk and a plump head of grains with whiskers
function maEar(x,y,len,ang,col,t,ph){ctx.save();ctx.translate(x,y);ctx.rotate(ang+Math.sin(t*1.7+ph)*.08);ctx.strokeStyle=maS(col,-20);ctx.lineWidth=Math.max(.6,len*.05);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-len*.55);ctx.stroke();
  for(let i=0;i<6;i++){const y2=-len*.55-i*len*.075;for(const k of [-1,1]){maBody(k*len*.045,y2,len*.05,len*.07,col,{rot:k*.35,lw:Math.max(.4,len*.012),line:true});}}
  ctx.strokeStyle=maC(maS(col,30),.8);ctx.lineWidth=Math.max(.4,len*.015);for(let i=0;i<6;i++){const y2=-len*.6-i*len*.075;for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(k*len*.06,y2);ctx.lineTo(k*len*.2,y2-len*.2);ctx.stroke();}}
  ctx.restore();}

// Sheafling: a sheaf of wheat that got up and walked out of the field. Golden stalks bound at the waist with a twine
// band, a fan of ripe ears on top that nods and sways, two dark seed eyes peering out of the straw, a cut-stalk base
// that splits into two straw legs; loose chaff drifts off it as it goes.
maLook('sheafling',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*9):0,bob=Math.abs(st)*s*.06,sway=Math.sin(t*1.6+ph)*.06+(mv?st*.05:0),C='#e8c060';
  maGround(s*.9);
  // straw legs
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.16:0;ctx.save();ctx.translate(k*s*.2+(mv?st*k*s*.08:0),-l);maStraw(0,-s*.55,k*s*.04,0,s*.22,7,maS(C,-15),k+4);
    ctx.strokeStyle='#8a6a2a';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(-s*.12,-s*.02);ctx.lineTo(s*.12,-s*.02);ctx.stroke();ctx.restore();}
  ctx.save();ctx.translate(0,-bob);ctx.rotate(sway);
  // the sheaf: wide at the foot, pinched at the band, fanning out at the top
  const P=new Path2D();P.moveTo(-s*.5,-s*.45);P.quadraticCurveTo(-s*.22,-s*.85,-s*.3,-s*1.05);P.quadraticCurveTo(-s*.7,-s*1.5,-s*.55,-s*1.75);P.lineTo(s*.55,-s*1.75);P.quadraticCurveTo(s*.7,-s*1.5,s*.3,-s*1.05);P.quadraticCurveTo(s*.22,-s*.85,s*.5,-s*.45);P.closePath();
  maFillP(P,0,-s*1.1,s*.7,C,'#fff0b0','#8a6420');ctx.save();ctx.clip(P);maStraw(0,-s*.4,0,-s*1.8,s*1.2,26,C,11,0);
  ctx.fillStyle='rgba(60,40,10,.25)';maE(LX<0?s*.45:-s*.45,-s*1.1,s*.3,s*.8);ctx.fill();ctx.restore();ctx.strokeStyle='#7a5418';ctx.lineWidth=s*.035;ctx.stroke(P);
  // cut ends of the stalks at the foot
  for(let i=0;i<9;i++){const x=-s*.45+i*s*.11;maE(x,-s*.45,s*.045,s*.025);ctx.fillStyle=i%2?'#c89a40':'#e8c870';ctx.fill();ctx.strokeStyle='#7a5418';ctx.lineWidth=s*.01;ctx.stroke();ctx.fillStyle='#6a4a18';maE(x,-s*.45,s*.015,s*.008);ctx.fill();}
  // the twine band
  ctx.beginPath();ctx.moveTo(-s*.33,-s*1.12);ctx.quadraticCurveTo(0,-s*1.02,s*.33,-s*1.12);ctx.lineTo(s*.31,-s*.98);ctx.quadraticCurveTo(0,-s*.88,-s*.31,-s*.98);ctx.closePath();maFillLit(0,-s*1.05,s*.3,'#a0703a','#d8a868','#5a3a14');ctx.strokeStyle='#4a2c10';ctx.lineWidth=s*.02;ctx.stroke();
  ctx.strokeStyle='rgba(60,36,10,.6)';ctx.lineWidth=s*.012;for(let i=0;i<7;i++){const x=-s*.27+i*s*.09;ctx.beginPath();ctx.moveTo(x,-s*1.1+Math.abs(x)*.25);ctx.lineTo(x+s*.04,-s*.96+Math.abs(x)*.25);ctx.stroke();}
  // a bow knot with trailing ends
  ctx.strokeStyle='#8a5a28';ctx.lineWidth=s*.035;ctx.beginPath();ctx.moveTo(s*.2,-s*.98);ctx.quadraticCurveTo(s*.32,-s*.8+Math.sin(t*3+ph)*s*.03,s*.26,-s*.7);ctx.moveTo(s*.22,-s*.98);ctx.quadraticCurveTo(s*.42,-s*.85,s*.4,-s*.74+Math.sin(t*3.3+ph)*s*.03);ctx.stroke();
  // ears on top
  for(let i=0;i<9;i++){const a=-.75+i*.19,x=-s*.48+i*s*.12;maEar(x,-s*1.7,s*.55+((i*7)%3)*s*.07,a*(1+(angry?.15:0)),'#e8b848',t,ph+i*.4);}
  // the face in the straw
  const fy=-s*1.38;ctx.fillStyle='rgba(60,36,8,.55)';maE(s*.12,fy+s*.01,s*.26,s*.13);ctx.fill();
  for(const ex of [s*.02,s*.22]){maBody(ex,fy,s*.055,angry?s*.04:s*.06,'#2a1a08',{line:false,lite:'#6a4a20'});ctx.fillStyle='#fff';maE(ex+LX*s*.015,fy-s*.02,s*.016,s*.016);ctx.fill();}
  if(angry){ctx.strokeStyle='#3a2008';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(-s*.06,fy-s*.1);ctx.lineTo(s*.08,fy-s*.05);ctx.moveTo(s*.3,fy-s*.1);ctx.lineTo(s*.16,fy-s*.05);ctx.stroke();}
  ctx.restore();
  // drifting chaff
  for(let i=0;i<5;i++){const k=((t*.45+i/5+ph*.1)%1),x=Math.sin(i*2.3+t)*s*.5-(mv?k*s*.8:0),y=-s*1.5+k*s*1.4;ctx.save();ctx.translate(x,y);ctx.rotate(t*3+i);ctx.fillStyle=`rgba(240,210,120,${(.9*(1-k)).toFixed(3)})`;maE(0,0,s*.04,s*.012);ctx.fill();ctx.restore();}});

// Field Vole: a plump little vole of the field margins. Soft brown fur with a grey-cream belly, a blunt nose that
// twitches, whiskers, small round ears half in the fur, a black bead eye with a shine, little pink paws, a short tail.
// It scurries in quick bursts, and sits up to nibble a grain of wheat when it is idle.
maLook('fieldvole',.95,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*16:0,st=Math.sin(run),sit=!mv&&((t*.25+ph)%1)<.45,C='#9a7858',CL='#d8b890',CD='#3a2a1a';
  maGround(s*.95);const up=sit?.4:0,bob=mv?Math.abs(st)*s*.06:Math.sin(t*3+ph)*s*.015;
  ctx.save();ctx.translate(0,-bob);
  // tail
  ctx.strokeStyle='#b89078';ctx.lineWidth=s*.06;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.7,-s*.25);ctx.quadraticCurveTo(-s*.95,-s*.2,-s*1.05,-s*.05+Math.sin(t*4+ph)*s*.03);ctx.stroke();
  // hind feet
  for(const [k,c] of [[1,maS('#e8a898',-25)],[0,'#e8a898']]){const f=mv?Math.sin(run+(k?Math.PI:0))*s*.12:0;maBody(-s*.35+f+k*s*.06,-s*.03,s*.14,s*.045,c,{edge:'#8a5040',lw:s*.015});}
  // body: a round loaf, sitting up a little when it nibbles
  ctx.save();ctx.translate(-s*.2,-s*.05);ctx.rotate(-up*.9);ctx.translate(s*.2,s*.05);
  const bx=0,by=-s*.42;maBody(bx,by,s*.62,s*.4,C,{lite:CL,dark:'#4a3420',edge:CD,lw:s*.035});
  ctx.save();maE(bx,by,s*.62,s*.4);ctx.clip();ctx.fillStyle='rgba(225,215,195,.75)';maE(bx+s*.1,by+s*.32,s*.55,s*.2);ctx.fill();maStrands(bx,by-s*.05,s*.55,s*.3,C,70,s*.09,23);ctx.restore();
  maFur(bx,by,s*.62,s*.4,C,22,s*.08,Math.PI*1.05,Math.PI*1.95);
  // head
  const hx=s*.48,hy=-s*.5;maBody(hx,hy,s*.34,s*.28,C,{lite:CL,dark:'#4a3420',edge:CD,lw:s*.03});
  ctx.save();maE(hx,hy,s*.34,s*.28);ctx.clip();maStrands(hx,hy,s*.3,s*.24,C,30,s*.06,29);ctx.fillStyle='rgba(225,215,195,.6)';maE(hx+s*.12,hy+s*.18,s*.22,s*.1);ctx.fill();ctx.restore();
  // ear
  maBody(hx-s*.1,hy-s*.24,s*.1,s*.09,'#b08868',{edge:CD,lw:s*.02});ctx.fillStyle='#e8a8a0';maE(hx-s*.09,hy-s*.23,s*.055,s*.05);ctx.fill();
  // nose and whiskers
  const tw=Math.sin(t*14+ph)*s*.01;maBody(hx+s*.33,hy+s*.04+tw,s*.05,s*.04,'#d87a80',{edge:'#6a3030',lw:s*.012});
  ctx.strokeStyle='rgba(250,250,240,.75)';ctx.lineWidth=s*.01;for(const a of [-.25,0,.25]){ctx.beginPath();ctx.moveTo(hx+s*.28,hy+s*.08);ctx.lineTo(hx+s*.62,hy+s*.08+a*s*.4+tw);ctx.stroke();}
  maEye(hx+s*.1,hy-s*.04,s*.075,'#120c08',t,{seed:ph,noWhite:true,every:3.3});
  if(angry){ctx.fillStyle='#f8f4e8';ctx.fillRect(hx+s*.26,hy+s*.1,s*.025,s*.05);ctx.fillRect(hx+s*.29,hy+s*.1,s*.025,s*.05);}
  // front paws: holding a grain when it sits
  if(sit){maBody(hx+s*.12,hy+s*.3,s*.06,s*.05,'#e8a898',{edge:'#8a5040',lw:s*.012});maBody(hx+s*.2,hy+s*.26,s*.07,s*.05,'#e8c060',{rot:.6,lw:s*.01});const nb=Math.sin(t*12)*s*.01;ctx.fillStyle='rgba(240,220,160,.8)';maE(hx+s*.26,hy+s*.2+nb,s*.012,s*.012);ctx.fill();}
  else for(const k of [0,1]){const f=mv?Math.sin(run+(k?0:Math.PI))*s*.1:0;maBody(s*.32+f+k*s*.06,-s*.04,s*.07,s*.04,k?'#e8a898':maS('#e8a898',-25),{edge:'#8a5040',lw:s*.012});}
  ctx.restore();ctx.restore();});

// Amber Beetle: a big beetle whose wing-cases are clear amber, like the resin of the old trees: honey-gold, deeper
// at the edges, with light shining through, a seam down the middle, rows of fine pits, a tiny leaf and a gnat caught
// inside forever. A dark glossy head and shield, clubbed feelers, mandibles, six jointed legs that walk in turn.
maLook('amberbeetle',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*12:0,C='#e0a030',CD='#4a2a08',dark='#2a1a10';
  maGround(s*1.05);const bob=mv?Math.abs(Math.sin(w))*s*.025:0;
  const leg=(hx,fx,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.08:0,f=fx+sw*s*.12,kx=(hx+f)/2+(fx>hx?s*.05:-s*.05),c=far?'#1a120a':'#3a2a18';maLeg(hx,-s*.26,kx,-s*.3-s*.04-l,f,-l,s*.05,c);ctx.strokeStyle=c;ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(f,-l);ctx.lineTo(f+(fx>hx?s*.06:-s*.06),-l+s*.01);ctx.stroke();};
  leg(s*.3,s*.6,0,true);leg(0,s*.05,Math.PI,true);leg(-s*.3,-s*.55,0,true);
  leg(s*.32,s*.66,Math.PI,false);leg(0,s*.08,0,false);leg(-s*.3,-s*.52,Math.PI,false);
  ctx.save();ctx.translate(0,-bob);
  // head and shield
  maBody(s*.62,-s*.42,s*.18,s*.15,dark,{lite:'#7a5a40',edge:'#000'});
  const mo=angry?Math.abs(Math.sin(t*6))*.3:.05;for(const k of [-1,1]){ctx.save();ctx.translate(s*.76,-s*.38);ctx.rotate(k*mo);ctx.fillStyle='#1a1008';ctx.beginPath();ctx.moveTo(0,-s*.03);ctx.quadraticCurveTo(s*.14,-s*.04+k*s*.02,s*.16,k*s*.05);ctx.lineTo(0,s*.03);ctx.fill();ctx.restore();}
  for(const k of [0,1]){const a=Math.sin(t*2+ph+k)*.1;ctx.save();ctx.translate(s*.7,-s*.52);ctx.rotate(-.6+a-k*.25);ctx.strokeStyle=k?'#1a1008':'#3a2a18';ctx.lineWidth=s*.022;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.22,-s*.05);ctx.lineTo(s*.3,-s*.15);ctx.stroke();maBody(s*.32,-s*.18,s*.04,s*.05,'#2a1a10',{rot:.5,lw:s*.01});ctx.restore();}
  ctx.fillStyle='#0a0604';maE(s*.68,-s*.47,s*.045,s*.04);ctx.fill();ctx.fillStyle='rgba(255,220,160,.8)';maE(s*.665+LX*s*.01,-s*.485,s*.014,s*.012);ctx.fill();
  maBody(s*.4,-s*.45,s*.22,s*.2,dark,{lite:'#8a6a4a',edge:'#000'});maShine(s*.36+LX*s*.06,-s*.55,s*.07,.7);
  // amber wing-cases
  const E=new Path2D();E.moveTo(s*.3,-s*.62);E.bezierCurveTo(-s*.1,-s*.85,-s*.7,-s*.75,-s*.78,-s*.4);E.bezierCurveTo(-s*.75,-s*.2,-s*.4,-s*.18,s*.3,-s*.24);E.closePath();
  const g=ctx.createRadialGradient(LX*s*.2-s*.15,-s*.62,s*.05,-s*.2,-s*.45,s*.7);g.addColorStop(0,'#fff0b0');g.addColorStop(.35,'#f0b838');g.addColorStop(.75,'#c07010');g.addColorStop(1,'#6a3006');ctx.fillStyle=g;ctx.fill(E);
  ctx.save();ctx.clip(E);
  // caught inside: a tiny leaf and a gnat, softened by the resin
  ctx.globalAlpha=.55;maLeaf(-s*.45,-s*.45,s*.2,s*.06,-.5,'#7a6a20');ctx.strokeStyle='#3a2008';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(-s*.05,-s*.38);ctx.lineTo(s*.02,-s*.42);ctx.stroke();ctx.fillStyle='#3a2008';maE(-s*.02,-s*.4,s*.03,s*.015,-.4);ctx.fill();ctx.fillStyle='rgba(220,220,200,.8)';maE(-s*.03,-s*.43,s*.03,s*.012,-.9);ctx.fill();ctx.globalAlpha=1;
  // rows of fine pits and the light coming through
  ctx.fillStyle='rgba(120,60,0,.35)';for(let r=0;r<3;r++)for(let i=0;i<9;i++){const x=s*.2-i*s*.11,y=-s*(.66-r*.12)+Math.pow((x/s+.2)/.6,2)*s*.08;maE(x,y,s*.012,s*.01);ctx.fill();}
  ctx.fillStyle='rgba(255,250,220,.55)';maE(-s*.25+LX*s*.1,-s*.66,s*.3,s*.06,-.08);ctx.fill();const sh=Math.max(0,Math.sin(t*.9+ph))**12;if(sh>.05){ctx.fillStyle=`rgba(255,255,255,${(.8*sh).toFixed(3)})`;maE(-s*.1+Math.sin(t)*s*.2,-s*.6,s*.05,s*.03);ctx.fill();}
  ctx.fillStyle='rgba(90,40,0,.3)';maE(-s*.2,-s*.18,s*.6,s*.1);ctx.fill();ctx.restore();
  ctx.strokeStyle='#5a2a04';ctx.lineWidth=s*.035;ctx.stroke(E);ctx.strokeStyle='rgba(90,40,4,.75)';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(s*.28,-s*.6);ctx.quadraticCurveTo(-s*.25,-s*.72,-s*.77,-s*.42);ctx.stroke();
  ctx.restore();});

// Harvest Wisp: a spirit of the last light of harvest evening. A glowing honey-gold orb, brighter at its heart, with a
// calm face that warms to anger; a little wreath of wheat ears turning round it; a long wisping tail of light and
// drifting golden motes and chaff, and its glow on the ground below.
maLook('harvestwisp',.7,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.5+Math.sin(t*1.6+ph)*s*.15,op=ctx.globalCompositeOperation;
  let g=ctx.createRadialGradient(0,0,0,0,0,s*1.1);g.addColorStop(0,'rgba(255,220,140,.35)');g.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g;maE(0,0,s*1.1,s*.3);ctx.fill();
  ctx.globalCompositeOperation='lighter';maGlow(0,fy,s*1.5,'#ffd890',.3);
  // the tail: a ribbon of light streaming behind and below
  for(let i=0;i<14;i++){const u=i/14,x=-u*s*(mv?1.5:.9)-Math.sin(t*2+u*4)*s*.1,y=fy+u*s*.5+Math.sin(t*3+u*5+ph)*s*.12,r=s*.38*(1-u);ctx.fillStyle=`rgba(255,210,120,${(.28*(1-u)).toFixed(3)})`;maE(x,y,r,r*.8);ctx.fill();}
  for(let i=0;i<8;i++){const k=((t*.5+i/8+ph*.1)%1),x=Math.sin(i*2.1+t*.7)*s*.5-k*s*(mv?1.2:.3),y=fy-s*.2-k*s*.8+Math.sin(i)*s*.2;ctx.fillStyle=`rgba(255,236,170,${(.9*(1-k)).toFixed(3)})`;maE(x,y,s*.04,s*.04);ctx.fill();}
  ctx.globalCompositeOperation=op;
  // wreath behind
  const ear=(i,front)=>{const a=t*.8+i*(Math.PI*2/6)+ph,f=Math.sin(a)>0;if(f!==front)return;ctx.save();ctx.globalAlpha=front?1:.6;maEar(Math.cos(a)*s*.5,fy+Math.sin(a)*s*.14+s*.42,s*.34,Math.cos(a)*.9,'#e8b040',t,i);ctx.restore();};
  for(let i=0;i<6;i++)ear(i,false);
  // the orb
  g=ctx.createRadialGradient(-s*.12,fy-s*.15,s*.05,0,fy,s*.5);g.addColorStop(0,'#ffffff');g.addColorStop(.35,'#fff2c0');g.addColorStop(.8,'#ffcc60');g.addColorStop(1,'rgba(240,160,40,.6)');ctx.fillStyle=g;maE(0,fy,s*.48,s*.46);ctx.fill();
  ctx.strokeStyle='rgba(200,120,20,.5)';ctx.lineWidth=s*.025;ctx.stroke();
  // face
  const ey=fy-s*.02;for(const ex of [s*.0,s*.2]){if(((t+ph)%4.8)<.12){ctx.strokeStyle='#8a4a10';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(ex-s*.05,ey);ctx.lineTo(ex+s*.05,ey);ctx.stroke();continue;}
    ctx.fillStyle='#7a3a08';if(angry){ctx.beginPath();ctx.moveTo(ex-s*.06,ey-s*.03+(ex?-s*.0:s*.0));ctx.lineTo(ex+s*.06,ey-s*.0);ctx.lineTo(ex,ey+s*.05);ctx.fill();}else{maE(ex,ey,s*.04,s*.06);ctx.fill();ctx.fillStyle='#fff';maE(ex-s*.012,ey-s*.025,s*.014,s*.014);ctx.fill();}}
  ctx.fillStyle='rgba(255,140,90,.35)';maE(-s*.08,fy+s*.1,s*.07,s*.04);ctx.fill();maE(s*.3,fy+s*.1,s*.06,s*.04);ctx.fill();
  ctx.strokeStyle='#7a3a08';ctx.lineWidth=s*.025;ctx.lineCap='round';ctx.beginPath();if(angry){ctx.moveTo(s*.04,fy+s*.16);ctx.quadraticCurveTo(s*.1,fy+s*.12,s*.16,fy+s*.16);}else{ctx.moveTo(s*.04,fy+s*.12);ctx.quadraticCurveTo(s*.1,fy+s*.17,s*.16,fy+s*.12);}ctx.stroke();
  for(let i=0;i<6;i++)ear(i,true);});

// Harvest Matron: the great corn-dolly of Amberfield, woven at the last harvest and woken by it. A tall plaited straw
// body with a bound waist and a wide skirt of standing sheaves; a woven head with a bonnet of wheat ears tied with
// red ribbons that stream in the wind, and two ember eyes; plaited arms, one holding an old iron sickle that swings
// when she fights; poppies tucked in her bonnet; chaff and grain fall from her as she moves.
maLook('harvestmatron',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*4):0,sway=Math.sin(t*1.1+ph)*.035+st*.03,C='#d8a040',CL='#ffe8a0',CD='#6a4210';
  maGround(s*1.2);
  ctx.save();ctx.rotate(sway);
  // a red ribbon behind (the long one)
  const fl=t*(mv?6:2.5)+ph;ctx.strokeStyle='#b8282a';ctx.lineWidth=s*.07;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.1,-s*2.55);ctx.bezierCurveTo(-s*.6,-s*2.5+Math.sin(fl)*s*.1,-s*.9,-s*2.2+Math.sin(fl+1)*s*.15,-s*1.25,-s*2.1+Math.sin(fl+2)*s*.2);ctx.stroke();
  // the skirt: a bell of bound straw flaring to a ragged hem that swishes as she walks
  const sk=new Path2D(),hem=[];for(let i=0;i<=16;i++){const u=i/16,x=-s*.92+u*s*1.84+(mv?st*s*.05*Math.sin(u*3):0),y=-s*.02+((i*7)%3)*s*.03-Math.sin(u*Math.PI)*s*.04;hem.push([x,y]);}
  sk.moveTo(-s*.4,-s*.95);sk.quadraticCurveTo(-s*.62,-s*.5,hem[0][0],hem[0][1]);for(const [x,y] of hem)sk.lineTo(x,y);sk.quadraticCurveTo(s*.62,-s*.5,s*.4,-s*.95);sk.closePath();
  maFillP(sk,0,-s*.55,s*.9,C,CL,CD);ctx.save();ctx.clip(sk);
  const Rk=seeded(91);ctx.lineCap='round';for(let i=0;i<60;i++){const u=Rk(),x0=-s*.4+u*s*.8,x1=-s*.95+u*s*1.9,c=Rk();ctx.strokeStyle=c<.3?maS(C,-45):c<.7?maS(C,8):maS(C,45);ctx.lineWidth=s*(.02+Rk()*.02);ctx.beginPath();ctx.moveTo(x0,-s*.95);ctx.quadraticCurveTo((x0+x1)/2+(u-.5)*s*.15,-s*.5,x1,s*.02);ctx.stroke();}
  ctx.fillStyle='rgba(60,30,0,.3)';maE(LX<0?s*.6:-s*.6,-s*.45,s*.35,s*.6);ctx.fill();
  // a second binding round the skirt, and poppies tucked into it
  ctx.strokeStyle='#8a5a28';ctx.lineWidth=s*.05;ctx.beginPath();ctx.moveTo(-s*.62,-s*.42);ctx.quadraticCurveTo(0,-s*.3,s*.62,-s*.42);ctx.stroke();
  ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.03;ctx.stroke(sk);
  for(const [x,y] of [[-s*.35,-s*.36],[s*.4,-s*.38]]){for(let i=0;i<4;i++){const a=i*1.57;maBody(x+Math.cos(a)*s*.045,y+Math.sin(a)*s*.045,s*.055,s*.05,'#e0302a',{lw:s*.008});}ctx.fillStyle='#1a0a08';maE(x,y,s*.028,s*.028);ctx.fill();}
  // waist binding
  ctx.beginPath();ctx.moveTo(-s*.42,-s*1.0);ctx.quadraticCurveTo(0,-s*.9,s*.42,-s*1.0);ctx.lineTo(s*.4,-s*.82);ctx.quadraticCurveTo(0,-s*.72,-s*.4,-s*.82);ctx.closePath();maFillLit(0,-s*.9,s*.4,'#9a2a24','#e05a48','#4a0e0a');ctx.strokeStyle='#3a0a08';ctx.lineWidth=s*.02;ctx.stroke();
  // the plaited body
  const B=new Path2D();B.moveTo(-s*.36,-s*.95);B.bezierCurveTo(-s*.5,-s*1.5,-s*.55,-s*2.0,-s*.3,-s*2.25);B.lineTo(s*.3,-s*2.25);B.bezierCurveTo(s*.55,-s*2.0,s*.5,-s*1.5,s*.36,-s*.95);B.closePath();
  maFillP(B,0,-s*1.6,s*.6,C,CL,CD);ctx.save();ctx.clip(B);
  // plaits: chevrons of braided straw
  for(let r=0;r<12;r++){const y=-s*.98-r*s*.11;for(const k of [-1,0,1]){const x=k*s*.25;ctx.fillStyle=(r+k+3)%2?maS(C,25):maS(C,-15);ctx.beginPath();ctx.moveTo(x-s*.12,y);ctx.lineTo(x,y-s*.08);ctx.lineTo(x+s*.12,y);ctx.lineTo(x,y-s*.03);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(100,60,10,.5)';ctx.lineWidth=s*.008;ctx.stroke();}}
  ctx.fillStyle='rgba(60,30,0,.28)';maE(LX<0?s*.4:-s*.4,-s*1.6,s*.25,s*.8);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.03;ctx.stroke(B);
  // arms: far one hangs, near one holds the sickle
  const arm=(far)=>{const k=far?-1:1,sw=angry?(far?Math.sin(t*3)*.2:-.9+Math.sin(t*4.5+ph)*.9):Math.sin(t*1.3+ph+(far?1:0))*.12-(far?0:.2);
    ctx.save();ctx.translate(k*s*.38,-s*2.1);ctx.rotate(-k*.25+sw*(far?1:-1)*.6);const c=far?maS(C,-35):C;maStraw(0,0,k*s*.1,s*.95,s*.18,6,c,far?61:62);
    ctx.strokeStyle='#9a2a24';ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(k*s*.0-s*.1,s*.3);ctx.lineTo(k*s*.02+s*.1,s*.32);ctx.stroke();
    // straw hand
    maStraw(k*s*.1,s*.95,k*s*.14,s*1.12,s*.16,5,c,far?63:64);
    if(!far){// the sickle: a wooden grip and a curved iron blade
      ctx.save();ctx.translate(k*s*.12,s*1.0);ctx.rotate(.3);ctx.strokeStyle='#5a3a1a';ctx.lineWidth=s*.07;ctx.beginPath();ctx.moveTo(0,s*.1);ctx.lineTo(0,-s*.22);ctx.stroke();
      ctx.beginPath();ctx.moveTo(-s*.02,-s*.2);ctx.bezierCurveTo(s*.1,-s*.75,s*.75,-s*.7,s*.72,-s*.3);ctx.bezierCurveTo(s*.6,-s*.55,s*.15,-s*.55,s*.04,-s*.18);ctx.closePath();
      const bg=ctx.createLinearGradient(0,-s*.7,0,-s*.2);bg.addColorStop(0,'#d8dce0');bg.addColorStop(.5,'#8a9096');bg.addColorStop(1,'#4a4e52');ctx.fillStyle=bg;ctx.fill();ctx.strokeStyle='#2a2c30';ctx.lineWidth=s*.02;ctx.stroke();
      ctx.fillStyle='rgba(140,70,30,.5)';maE(s*.2,-s*.55,s*.06,s*.025,-.6);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(s*.1,-s*.52);ctx.bezierCurveTo(s*.25,-s*.68,s*.6,-s*.65,s*.68,-s*.38);ctx.stroke();ctx.restore();}
    ctx.restore();};
  arm(true);
  // neck binding and head
  ctx.fillStyle='#b8282a';ctx.beginPath();ctx.roundRect(-s*.2,-s*2.34,s*.4,s*.12,s*.04);ctx.fill();
  const hx=s*.05,hy=-s*2.62;maBody(hx,hy,s*.32,s*.36,C,{lite:CL,dark:CD,edge:CD,lw:s*.03});
  ctx.save();maE(hx,hy,s*.32,s*.36);ctx.clip();ctx.strokeStyle='rgba(120,80,20,.45)';ctx.lineWidth=s*.012;for(let i=0;i<10;i++){ctx.beginPath();ctx.moveTo(hx-s*.32+i*s*.07,hy-s*.4);ctx.quadraticCurveTo(hx-s*.3+i*s*.07,hy,hx-s*.32+i*s*.07,hy+s*.4);ctx.stroke();}ctx.restore();
  // ember eyes and a stitched mouth
  const glow=.6+.4*Math.sin(t*(angry?6:2)+ph);for(const ex of [hx-s*.02,hx+s*.18]){ctx.fillStyle='#3a1a06';maE(ex,hy-s*.02,s*.06,s*.05);ctx.fill();maGlow(ex,hy-s*.02,s*.14,angry?'#ff5020':'#ffa040',.6*glow);ctx.fillStyle=angry?'#ffd0a0':'#ffe8b0';maE(ex,hy-s*.02,s*.025,s*.02);ctx.fill();}
  ctx.strokeStyle='#5a2a08';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(hx-s*.02,hy+s*.16);ctx.quadraticCurveTo(hx+s*.08,hy+s*(angry?.12:.19),hx+s*.2,hy+s*.16);ctx.stroke();for(let i=0;i<4;i++){const x=hx+i*s*.06;ctx.beginPath();ctx.moveTo(x,hy+s*.13);ctx.lineTo(x+s*.01,hy+s*.2);ctx.stroke();}
  // bonnet of wheat ears with a red ribbon and poppies
  for(let i=0;i<11;i++){const a=-1.25+i*.25;maEar(hx+Math.sin(a)*s*.3,hy-Math.cos(a)*s*.26,s*.5,a,'#e8b848',t,ph+i*.3);}
  ctx.strokeStyle='#c8302a';ctx.lineWidth=s*.06;ctx.beginPath();ctx.moveTo(hx-s*.33,hy-s*.12);ctx.quadraticCurveTo(hx,hy-s*.32,hx+s*.33,hy-s*.12);ctx.stroke();
  for(const [x,y] of [[hx-s*.22,hy-s*.25],[hx+s*.25,hy-s*.22]]){for(let i=0;i<4;i++){const a=i*1.57+t*.2;maBody(x+Math.cos(a)*s*.04,y+Math.sin(a)*s*.04,s*.05,s*.045,'#e0302a',{lw:s*.008});}ctx.fillStyle='#1a0a08';maE(x,y,s*.025,s*.025);ctx.fill();}
  // short ribbon ends at the chin
  ctx.strokeStyle='#b8282a';ctx.lineWidth=s*.045;for(const k of [0,1]){ctx.beginPath();ctx.moveTo(hx+s*.25,hy+s*.18);ctx.quadraticCurveTo(hx+s*.35,hy+s*.35,hx+s*(.3+k*.12),hy+s*.5+Math.sin(fl+k)*s*.05);ctx.stroke();}
  arm(false);
  ctx.restore();
  // falling grain and chaff
  for(let i=0;i<5;i++){const k=((t*.5+i/5+ph*.1)%1),x=Math.sin(i*1.9)*s*.7,y=-s*1.0+k*s*1.0;ctx.fillStyle=`rgba(240,200,110,${(.9*(1-k)).toFixed(3)})`;maE(x,y,s*.025,s*.015);ctx.fill();}});

/* =============== Old Orchard =============== */

// Apple Sprite: a windfall apple that came alive. A glossy red apple streaked with gold, freckled with pale dots, a
// dimple at the top with its stalk and a fresh leaf, a soft shine; a cheeky face, two leaf arms that wave and two
// twig legs; it bounces as it runs.
maLook('applesprite',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,b=mv?Math.abs(Math.sin(t*8)):0,lift=b*s*.3,sq=mv?(1-b)*.1:Math.sin(t*2+ph)*.025,R=seeded(115);
  maGround(s*(.9-b*.2));
  // twig legs
  for(const k of [-1,1]){const sw=mv?Math.sin(t*8+(k>0?0:Math.PI))*s*.1:0;ctx.strokeStyle='#5a3a1a';ctx.lineWidth=s*.07;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(k*s*.18,-lift-s*.3);ctx.lineTo(k*s*.2+sw,-lift*.4-s*.12);ctx.lineTo(k*s*.22+sw,-lift*.1);ctx.stroke();ctx.strokeStyle='#8a6a3a';ctx.lineWidth=s*.025;ctx.stroke();
    ctx.strokeStyle='#4a2a10';ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(k*s*.22+sw-s*.08,-lift*.1);ctx.lineTo(k*s*.22+sw+s*.1,-lift*.1);ctx.stroke();}
  ctx.save();ctx.translate(0,-lift-s*.2);ctx.scale(1+sq,1-sq);
  const ax=0,ay=-s*.62,rx=s*.62,ry=s*.6;
  // the apple: two lobes at the top, a little narrower at the base
  const A=new Path2D();A.moveTo(ax,ay-ry*.78);A.bezierCurveTo(ax+rx*.5,ay-ry*1.15,ax+rx*1.15,ay-ry*.7,ax+rx,ay+ry*.05);A.bezierCurveTo(ax+rx*.9,ay+ry*.85,ax+rx*.3,ay+ry*1.0,ax,ay+ry*.9);A.bezierCurveTo(ax-rx*.3,ay+ry*1.0,ax-rx*.9,ay+ry*.85,ax-rx,ay+ry*.05);A.bezierCurveTo(ax-rx*1.15,ay-ry*.7,ax-rx*.5,ay-ry*1.15,ax,ay-ry*.78);A.closePath();
  const g=ctx.createRadialGradient(ax+LX*rx*.35,ay-ry*.35,s*.05,ax,ay,rx*1.2);g.addColorStop(0,'#ff8a70');g.addColorStop(.4,'#d8342a');g.addColorStop(.85,'#8a1414');g.addColorStop(1,'#5a0a0a');ctx.fillStyle=g;ctx.fill(A);
  ctx.save();ctx.clip(A);
  // gold streaks
  ctx.strokeStyle='rgba(255,200,80,.35)';ctx.lineWidth=s*.04;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(ax+i*rx*.25,ay-ry*.8);ctx.quadraticCurveTo(ax+i*rx*.32,ay,ax+i*rx*.22,ay+ry);ctx.stroke();}
  ctx.fillStyle='rgba(255,240,200,.55)';for(let i=0;i<22;i++){maE(ax+(R()*2-1)*rx*.9,ay+(R()*2-1)*ry*.85,s*.012,s*.01);ctx.fill();}
  ctx.fillStyle='rgba(255,255,255,.3)';maE(ax+LX*rx*.4,ay-ry*.4,rx*.22,ry*.32,.4*LX);ctx.fill();maShine(ax+LX*rx*.45,ay-ry*.5,s*.1,.85);
  ctx.restore();ctx.strokeStyle='#4a0808';ctx.lineWidth=s*.04;ctx.stroke(A);
  // dimple, stalk and leaf
  ctx.fillStyle='rgba(80,10,10,.5)';maE(ax,ay-ry*.75,s*.1,s*.04);ctx.fill();
  const lf=Math.sin(t*2.2+ph)*.15;ctx.strokeStyle='#4a2a10';ctx.lineWidth=s*.05;ctx.beginPath();ctx.moveTo(ax,ay-ry*.75);ctx.quadraticCurveTo(ax+s*.02,ay-ry*1.0,ax+s*.08,ay-ry*1.15);ctx.stroke();
  maLeaf(ax+s*.04,ay-ry*1.0,s*.42,s*.13,-.5+lf,'#5aa03a');
  // leaf arms
  for(const k of [-1,1]){const wv=Math.sin(t*(mv?8:2.5)+ph+(k>0?0:1.5))*.35+(angry?-.5:0);maLeaf(ax+k*rx*.9,ay+ry*.1,s*.36,s*.1,(k>0?.1:Math.PI-.1)+k*wv,k>0?'#6ab040':'#4a8a2a');}
  // face
  const fy=ay+ry*.02;maEye(ax+s*.0,fy,s*.11,'#3a2010',t,{seed:ph});maEye(ax+s*.3,fy,s*.1,'#3a2010',t,{seed:ph});
  if(angry){ctx.strokeStyle='#3a0808';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(ax-s*.1,fy-s*.16);ctx.lineTo(ax+s*.08,fy-s*.1);ctx.moveTo(ax+s*.4,fy-s*.16);ctx.lineTo(ax+s*.22,fy-s*.1);ctx.stroke();}
  ctx.fillStyle='rgba(255,150,140,.45)';maE(ax-s*.1,fy+s*.15,s*.07,s*.04);ctx.fill();maE(ax+s*.42,fy+s*.15,s*.06,s*.04);ctx.fill();
  ctx.fillStyle='#4a0a0a';ctx.beginPath();if(angry){ctx.ellipse(ax+s*.16,fy+s*.22,s*.07,s*.04,0,0,7);}else{ctx.moveTo(ax+s*.06,fy+s*.18);ctx.quadraticCurveTo(ax+s*.16,fy+s*.3,ax+s*.26,fy+s*.18);ctx.closePath();}ctx.fill();
  ctx.restore();});

// Orchard Bee: a big honeybee of the orchard blossom. A fuzzy body: a golden-furred thorax, a banded abdomen of black
// and honey-gold stripes, fine hairs all over, a sting at the tip; big dark compound eyes, elbowed feelers, legs
// hanging with full yellow pollen baskets; wings that beat so fast they are a shimmering blur. It hovers and bobs, and
// darts when it moves.
maLook('orchardbee',.6,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.25+Math.sin(t*5+ph)*s*.08+Math.sin(t*1.3+ph)*s*.12,tilt=mv?.25:Math.sin(t*1.1+ph)*.08,beat=Math.sin(t*60);
  ctx.save();ctx.translate(0,fy);ctx.rotate(tilt);
  // far wings (blur)
  const wing=(far)=>{ctx.save();ctx.translate(-s*.05,-s*.28);ctx.rotate(-1.2+beat*.35+(far?-.25:0));const g=ctx.createLinearGradient(0,0,s*.7,0);g.addColorStop(0,'rgba(230,245,255,.55)');g.addColorStop(1,'rgba(230,245,255,.12)');ctx.fillStyle=g;maE(s*.35,0,s*.38,s*.17);ctx.fill();
    ctx.strokeStyle='rgba(120,140,160,.4)';ctx.lineWidth=s*.01;ctx.stroke();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.6,-s*.03);ctx.moveTo(s*.2,0);ctx.lineTo(s*.45,s*.1);ctx.stroke();ctx.restore();};
  wing(true);ctx.save();ctx.translate(-s*.08,-s*.26);ctx.rotate(-1.6-beat*.4);ctx.fillStyle='rgba(230,245,255,.25)';maE(s*.3,0,s*.36,s*.2);ctx.fill();ctx.restore();
  // hanging legs with pollen baskets
  ctx.strokeStyle='#2a1a0a';ctx.lineWidth=s*.035;ctx.lineCap='round';for(let i=0;i<3;i++){const x=s*(.1-i*.12),sw=Math.sin(t*3+i)*s*.02;ctx.beginPath();ctx.moveTo(x,s*.05);ctx.lineTo(x-s*.05+sw,s*.25);ctx.lineTo(x-s*.12+sw,s*.35);ctx.stroke();}
  maBody(-s*.2,s*.3,s*.07,s*.06,'#f0c030',{lw:s*.012});
  // abdomen: banded, fuzzy, with a sting
  ctx.save();ctx.translate(-s*.38,s*.05);ctx.rotate(.35+(angry?Math.sin(t*10)*.1:0));
  ctx.fillStyle='#2a1a0a';ctx.beginPath();ctx.moveTo(-s*.42,s*.0);ctx.lineTo(-s*.6,s*.03);ctx.lineTo(-s*.42,s*.06);ctx.fill();
  const AB=new Path2D();AB.ellipse(0,0,s*.45,s*.32,0,0,7);ctx.fillStyle='#e8b030';ctx.fill(AB);ctx.save();ctx.clip(AB);
  for(let i=0;i<4;i++){ctx.fillStyle='#2a1a0a';ctx.beginPath();ctx.ellipse(-s*.38+i*s*.2,0,s*.07,s*.4,0,0,7);ctx.fill();}
  const ag=ctx.createRadialGradient(LX*s*.15,-s*.15,s*.02,0,0,s*.5);ag.addColorStop(0,'rgba(255,255,220,.45)');ag.addColorStop(.5,'rgba(255,255,255,0)');ag.addColorStop(1,'rgba(0,0,0,.35)');ctx.fillStyle=ag;ctx.fillRect(-s*.5,-s*.4,s,s*.8);
  maStrands(0,0,s*.42,s*.3,'#c89020',60,s*.06,31);ctx.restore();ctx.strokeStyle='#1a0e04';ctx.lineWidth=s*.03;ctx.stroke(AB);
  maFur(0,0,s*.45,s*.32,'#e0b040',18,s*.06,Math.PI*1.1,Math.PI*1.9);ctx.restore();
  // thorax: a ball of golden fuzz
  maBody(s*.05,-s*.08,s*.28,s*.26,'#c89030',{lite:'#ffe090',edge:'#3a2208',lw:s*.025});maFur(s*.05,-s*.08,s*.28,s*.26,'#d8a040',22,s*.07,0,Math.PI*2);maStrands(s*.05,-s*.08,s*.24,s*.22,'#d8a040',30,s*.05,37);
  // head
  maBody(s*.36,-s*.02,s*.18,s*.19,'#2a1a0a',{lite:'#6a5030',edge:'#000',lw:s*.02});
  const eg=ctx.createRadialGradient(s*.36+LX*s*.03,-s*.09,s*.01,s*.37,-s*.04,s*.13);eg.addColorStop(0,'#6a6070');eg.addColorStop(.6,'#1a1418');eg.addColorStop(1,'#000');ctx.fillStyle=eg;maE(s*.37,-s*.05,s*.1,s*.14,.2);ctx.fill();ctx.fillStyle='rgba(255,255,255,.7)';maE(s*.34+LX*s*.02,-s*.12,s*.03,s*.02);ctx.fill();
  ctx.strokeStyle='#1a0e04';ctx.lineWidth=s*.025;for(const k of [0,1]){const a=Math.sin(t*4+ph+k)*.15;ctx.beginPath();ctx.moveTo(s*.42,-s*.15);ctx.lineTo(s*.5+k*s*.04,-s*.38+a*s*.1);ctx.lineTo(s*.66+k*s*.05,-s*.42+a*s*.2);ctx.stroke();}
  ctx.strokeStyle='#3a2208';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(s*.45,s*.1);ctx.lineTo(s*.5,s*.18);ctx.stroke();
  // near wing (blur)
  wing(false);
  ctx.restore();
  // shadow on the ground beneath
  ctx.fillStyle='rgba(0,0,0,.18)';maE(0,0,s*.45,s*.12);ctx.fill();});

// Barkhound: a hound grown from an orchard tree. A lean dog's shape in deep-grooved bark, knots at its joints, moss
// down its back, two branch ears with a bud of leaves, a muzzle of smoother heartwood with a dark nose, amber sap
// glowing in its eyes, a twig tail with a leaf at the tip that wags; it lopes, and bares wooden teeth when it hunts.
maLook('barkhound',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*10:0,br=Math.sin(t*1.8+ph),C='#6a4a2a',CL='#a8805a',CD='#2a1a0c',R=seeded(117);
  maGround(s*1.15);const bob=mv?Math.abs(Math.sin(run))*s*.06:0;
  const leg=(hx,p,far,back)=>{const sw=mv?Math.sin(run+p):0,l=mv?Math.max(0,Math.cos(run+p))*s*.14:0,fx=hx+sw*s*.25,c=far?maS(C,-40):C,kx=hx+(back?-s*.12:s*.04)+sw*s*.1,ky=-s*.35-l*.5;
    maLeg(hx,-s*.68+bob,kx,ky,fx,-l,s*.11,c);maBody(kx,ky,s*.07,s*.06,maS(c,-15),{lw:s*.012});maBody(fx+s*.05,-l-s*.03,s*.1,s*.05,maS(c,-20),{lw:s*.012});};
  leg(s*.5,Math.PI,true,false);leg(-s*.52,0,true,true);
  ctx.save();ctx.translate(0,-bob);
  // twig tail with a leaf
  const wag=Math.sin(t*(angry?3:mv?9:4)+ph)*.4;ctx.save();ctx.translate(-s*.7,-s*.8);ctx.rotate(-.8+wag);ctx.strokeStyle=CD;ctx.lineWidth=s*.08;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-s*.2,-s*.15,-s*.4,-s*.1);ctx.stroke();ctx.strokeStyle=C;ctx.lineWidth=s*.05;ctx.stroke();maLeaf(-s*.38,-s*.1,s*.25,s*.08,2.8,'#6aa03a');ctx.restore();
  // body: deep chest, tucked waist
  const B=new Path2D();B.moveTo(-s*.75,-s*.85);B.bezierCurveTo(-s*.4,-s*1.0,s*.3,-s*1.05,s*.6,-s*.98);B.bezierCurveTo(s*.85,-s*.9,s*.8,-s*.5,s*.55,-s*.48);B.bezierCurveTo(s*.2,-s*.45,-s*.1,-s*.62,-s*.4,-s*.6);B.bezierCurveTo(-s*.7,-s*.58,-s*.85,-s*.7,-s*.75,-s*.85);B.closePath();
  ctx.save();ctx.translate(0,-s*.75);ctx.scale(1,1+br*.02);ctx.translate(0,s*.75);
  maFillP(B,0,-s*.8,s*.8,C,CL,CD);ctx.save();ctx.clip(B);
  // bark grooves running along the body
  for(let i=0;i<9;i++){const y=-s*1.02+i*s*.06;ctx.strokeStyle=i%2?'rgba(30,18,6,.55)':'rgba(170,130,90,.3)';ctx.lineWidth=s*(.018+(i%3)*.008);ctx.beginPath();ctx.moveTo(-s*.9,y+R()*s*.02);for(let x=-s*.8;x<=s*.9;x+=s*.15)ctx.lineTo(x,y+Math.sin(x/s*6+i)*s*.02+R()*s*.015);ctx.stroke();}
  for(const [x,y] of [[-s*.3,-s*.75],[s*.35,-s*.7]]){maBody(x,y,s*.07,s*.05,'#4a3018',{lw:s*.012});ctx.strokeStyle='rgba(30,18,6,.6)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.ellipse(x,y,s*.11,s*.08,0,0,7);ctx.stroke();}
  ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.04;ctx.stroke(B);
  // moss along the spine
  ctx.beginPath();ctx.moveTo(-s*.7,-s*.88);ctx.bezierCurveTo(-s*.3,-s*1.06,s*.2,-s*1.08,s*.5,-s*1.0);ctx.quadraticCurveTo(s*.1,-s*.96,-s*.7,-s*.82);ctx.closePath();maFillLit(0,-s*1.0,s*.6,'#5a8a2a','#9ac85a','#2a4a10');
  for(let i=0;i<12;i++){const x=-s*.6+i*s*.1;ctx.fillStyle=i%2?'#8ac04a':'#4a7a20';maE(x,-s*.98-Math.sin(i)*s*.02,s*.04,s*.03);ctx.fill();}
  ctx.restore();
  // neck and head
  const hx=s*.78,hy=-s*1.12,look=angry?.12:Math.sin(t*.7+ph)*.06;ctx.save();ctx.translate(hx,hy);ctx.rotate(look);
  ctx.fillStyle=C;ctx.beginPath();ctx.moveTo(-s*.3,s*.2);ctx.lineTo(-s*.1,-s*.1);ctx.lineTo(s*.12,s*.1);ctx.lineTo(-s*.1,s*.4);ctx.closePath();ctx.fill();
  // branch ears with a bud of leaves
  for(const [k,c] of [[0,maS(C,-30)],[1,C]]){ctx.save();ctx.translate(-s*.08+k*s*.08,-s*.15);ctx.rotate(-.5-k*.2+Math.sin(t*2+ph+k)*.05);ctx.strokeStyle=CD;ctx.lineWidth=s*.08;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-s*.08,-s*.28);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.05;ctx.stroke();ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(-s*.05,-s*.17);ctx.lineTo(s*.06,-s*.27);ctx.stroke();if(k)maLeaf(s*.06,-s*.27,s*.16,s*.05,-.9,'#7ab040');ctx.restore();}
  maBody(0,0,s*.24,s*.2,C,{lite:CL,dark:CD,edge:CD,lw:s*.03});
  // muzzle of pale heartwood
  const jaw=angry?.15+Math.abs(Math.sin(t*5))*.15:0;ctx.save();ctx.translate(s*.12,s*.08);ctx.rotate(jaw);ctx.fillStyle='#8a6a48';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.32,s*.02);ctx.lineTo(s*.3,s*.08);ctx.lineTo(0,s*.1);ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();
  if(angry){ctx.fillStyle='#e8d8b0';for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(s*(.08+i*.06),0);ctx.lineTo(s*(.1+i*.06),-s*.05);ctx.lineTo(s*(.12+i*.06),0);ctx.fill();}}ctx.restore();
  ctx.beginPath();ctx.moveTo(s*.1,-s*.08);ctx.quadraticCurveTo(s*.3,-s*.1,s*.45,-s*.0);ctx.lineTo(s*.44,s*.08);ctx.lineTo(s*.12,s*.1);ctx.closePath();maFillLit(s*.28,-s*.02,s*.2,'#b89060','#e0c090','#6a4a28');ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();
  if(angry){ctx.fillStyle='#e8d8b0';for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(s*(.16+i*.06),s*.08);ctx.lineTo(s*(.18+i*.06),s*.14);ctx.lineTo(s*(.2+i*.06),s*.08);ctx.fill();}}
  ctx.strokeStyle='rgba(60,40,20,.45)';ctx.lineWidth=s*.008;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(s*.14,-s*.05+i*s*.04);ctx.lineTo(s*.42,-s*.03+i*s*.03);ctx.stroke();}
  maBody(s*.44,-s*.02,s*.05,s*.045,'#1a1008',{lite:'#5a4a3a',lw:s*.01});
  // amber sap eye
  maGlow(s*.06,-s*.06,s*.12,'#ffb030',.45);maEye(s*.06,-s*.06,s*.06,'#f0a020',t,{seed:ph,noWhite:true,slit:angry,every:5});
  ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(-s*.02,-s*(angry?.11:.13));ctx.lineTo(s*.14,-s*(angry?.07:.12));ctx.stroke();
  ctx.restore();ctx.restore();
  leg(-s*.5,Math.PI,false,true);leg(s*.52,0,false,false);});

// Cider Toad: a fat toad that sleeps in the windfalls under the trees and is half full of cider. Warm amber-brown,
// warty, a sticky shine on it, a cream belly that sags; big gold eyes with heavy lids; fizzing bubbles that rise
// from the glands behind its eyes and pop; a bit of apple peel stuck to it; it sits squat and lurches when it hops,
// and its throat swells and gulps.
maLook('cidertoad',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,hop=mv?(t*4+ph)%(Math.PI*2):0,air=mv?Math.max(0,Math.sin(hop)):0,lift=air*s*.3,sq=mv?(1-air)*.08:Math.sin(t*1.8+ph)*.03,C='#c88a3a',CL='#f0c070',CD='#4a2a08',R=seeded(118);
  maGround(s*(1.05-air*.2));
  ctx.save();ctx.translate(0,-lift);
  const bw=s*.85*(1+sq),bh=s*.75*(1-sq);
  // far hind leg
  maBody(-bw*.45+s*.05,-bh*.3,s*.3,s*.22,maS(C,-35),{rot:-.3,edge:CD,lw:s*.03});
  // body: a squat pear, highest at the head
  const P=new Path2D();P.moveTo(-bw,-s*.05);P.bezierCurveTo(-bw*1.15,-bh*1.1,bw*.3,-bh*1.45,bw*.95,-bh*.75);P.bezierCurveTo(bw*1.08,-bh*.35,bw*.8,0,bw*.2,0);P.quadraticCurveTo(-bw*.6,s*.03,-bw,-s*.05);P.closePath();
  maFillP(P,0,-bh*.6,bw*1.1,C,CL,CD);ctx.save();ctx.clip(P);
  const bg=ctx.createLinearGradient(0,-bh*.5,0,0);bg.addColorStop(0,'rgba(250,230,180,0)');bg.addColorStop(1,'rgba(250,230,180,.85)');ctx.fillStyle=bg;maE(bw*.2,-bh*.05,bw*.9,bh*.48);ctx.fill();
  for(let i=0;i<26;i++){const x=(R()*1.8-.95)*bw,y=-bh*(.3+R()*.9),r=s*(.025+R()*.045);ctx.fillStyle=maS(C,-35);maE(x,y+r*.25,r,r*.8);ctx.fill();ctx.fillStyle=maC(CL,.85);maE(x+LX*r*.3,y-r*.2,r*.55,r*.4);ctx.fill();}
  for(let i=0;i<8;i++){ctx.fillStyle='rgba(90,50,10,.35)';maE((R()*1.6-.9)*bw,-bh*(.5+R()*.6),s*.08,s*.05,R()*3);ctx.fill();}
  // a curl of red apple peel stuck to its back
  ctx.strokeStyle='#c8302a';ctx.lineWidth=s*.05;ctx.beginPath();ctx.moveTo(-bw*.5,-bh*1.0);ctx.bezierCurveTo(-bw*.3,-bh*1.15,-bw*.15,-bh*.95,-bw*.3,-bh*.88);ctx.stroke();ctx.strokeStyle='#f0e0b0';ctx.lineWidth=s*.02;ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.32)';maE(LX*bw*.25,-bh*1.0,bw*.35,bh*.1,-.2*LX);ctx.fill();maShine(LX*bw*.15+bw*.15,-bh*1.1,s*.08,.75);
  ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.045;ctx.stroke(P);
  // parotoid gland behind the eye
  maBody(bw*.15,-bh*1.05,s*.18,s*.1,maS(C,-10),{rot:-.2,edge:CD,lw:s*.02});
  // throat gulps
  const th=Math.max(0,Math.sin(t*2.4+ph))**3;if(th>.05)maBody(bw*.62,-bh*.18,s*.2*(.6+th*.5),s*.14*(.6+th*.5),'#f4e0b0',{edge:'#8a6a30',lw:s*.015});
  // near hind leg and front arm with splayed toes
  maBody(-bw*.52,-bh*.3,s*.3,s*.2,maS(C,-8),{rot:-.3,edge:CD,lw:s*.03});
  for(let i=0;i<3;i++){ctx.strokeStyle=CD;ctx.lineWidth=s*.035;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-bw*.6,-s*.04);ctx.lineTo(-bw*(.35-i*.12),s*.01);ctx.stroke();}
  ctx.save();ctx.translate(bw*.55,-bh*.35);ctx.rotate(mv?-air*.5:0);ctx.strokeStyle=CD;ctx.lineWidth=s*.13;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.08,bh*.34);ctx.stroke();ctx.strokeStyle=C;ctx.lineWidth=s*.09;ctx.stroke();
  for(let i=0;i<3;i++){ctx.strokeStyle=CD;ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(s*.08,bh*.34);ctx.lineTo(s*(.0+i*.1),bh*.35+s*.02);ctx.stroke();maBody(s*(.0+i*.1),bh*.35+s*.02,s*.025,s*.02,'#f0c880',{lw:s*.006});}ctx.restore();
  // eye with a heavy lid
  const ex=bw*.45,ey=-bh*1.12;maBody(ex,ey,s*.19,s*.17,C,{edge:CD,lw:s*.03,lite:CL});maEye(ex+s*.02,ey-s*.01,s*.12,'#e0a010',t,{seed:ph,lid:CD,every:4.9});
  ctx.fillStyle=maS(C,-10);ctx.beginPath();ctx.moveTo(ex-s*.16,ey-s*.02);ctx.quadraticCurveTo(ex,ey-s*(angry?.22:.24),ex+s*.18,ey-s*(angry?.08:.04));ctx.lineTo(ex+s*.18,ey-s*.2);ctx.lineTo(ex-s*.16,ey-s*.2);ctx.closePath();ctx.fill();
  ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(ex-s*.16,ey-s*.02);ctx.quadraticCurveTo(ex,ey-s*(angry?.12:.08),ex+s*.18,ey-s*(angry?.08:.04));ctx.stroke();
  // mouth
  ctx.strokeStyle=CD;ctx.lineWidth=s*.04;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(bw*.98,-bh*.6);ctx.quadraticCurveTo(bw*.7,-bh*.45,bw*.3,-bh*.55);ctx.stroke();
  ctx.restore();
  // cider fizz: bubbles rise from its back and pop
  for(let i=0;i<7;i++){const k=((t*.6+i/7+ph*.1)%1),x=bw*.1+Math.sin(i*2.3)*s*.35+Math.sin(t*3+i)*s*.04,y=-lift-bh*1.05-k*s*.9,r=s*(.03+(i%3)*.015)*(1+k*.5);
    if(k>.92){ctx.strokeStyle=`rgba(255,240,200,${((1-k)*8).toFixed(3)})`;ctx.lineWidth=s*.01;ctx.beginPath();for(let j=0;j<5;j++){const a=j*1.26;ctx.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);ctx.lineTo(x+Math.cos(a)*r*1.8,y+Math.sin(a)*r*1.8);}ctx.stroke();continue;}
    ctx.fillStyle='rgba(255,220,150,.25)';maE(x,y,r,r);ctx.fill();ctx.strokeStyle='rgba(255,240,200,.75)';ctx.lineWidth=s*.008;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.85)';maE(x-r*.35,y-r*.35,r*.3,r*.25);ctx.fill();}});

// Gnarled Elder: the oldest apple tree in the orchard, walking. A short, hugely thick trunk twisted with age, its bark
// in deep furrows and plates, split and hollowed, moss and a shelf fungus on it; a face in the wood (two hollows lit with
// green sap-light, a knot for a nose, a mouth that grinds); heavy branch arms with twig fingers; a broad crown of
// leaves heavy with red apples that sways; roots for feet that drag and plant; now and then an apple falls.
maLook('gnarledelder',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*3.5):0,sway=Math.sin(t*.9+ph)*.03+st*.03,C='#5a4a2a',CL='#9a8058',CD='#1e160a',R=seeded(119);
  maGround(s*1.3);
  // roots: spread on the ground, lifting in turn
  for(const [x,k,far] of [[-.55,-1,1],[.5,1,1],[-.25,-1,0],[.3,1,0]]){const l=mv?Math.max(0,st*k)*s*.12:0,c=far?maS(C,-35):C;ctx.strokeStyle=CD;ctx.lineCap='round';ctx.lineWidth=s*.16;ctx.beginPath();ctx.moveTo(x*s*.6,-s*.45);ctx.quadraticCurveTo(x*s*1.1,-s*.2-l,x*s*1.6+k*s*.1,-l*.3);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.11;ctx.stroke();ctx.strokeStyle=maC(CL,.35);ctx.lineWidth=s*.03;ctx.stroke();}
  ctx.save();ctx.rotate(sway);
  // far arm
  const arm=(far)=>{const k=far?-1:1,sw=angry?Math.sin(t*3+(far?1:0))*.3:Math.sin(t*1.1+ph+(far?1.4:0))*.08,c=far?maS(C,-35):C;ctx.save();ctx.translate(k*s*.5,-s*1.55);ctx.rotate(k*(.6+sw)+(angry?-k*.3:0));
    ctx.lineCap='round';ctx.strokeStyle=CD;ctx.lineWidth=s*.22;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(k*s*.35,s*.15,k*s*.55,s*.6);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.16;ctx.stroke();ctx.strokeStyle=maC(CL,.3);ctx.lineWidth=s*.04;ctx.stroke();
    ctx.strokeStyle=c;ctx.lineWidth=s*.06;for(const a of [-.5,0,.5]){ctx.beginPath();ctx.moveTo(k*s*.55,s*.6);ctx.lineTo(k*s*(.55+Math.sin(a)*.18),s*(.6+Math.cos(a)*.25));ctx.stroke();}
    if(!far)maLeaf(k*s*.4,s*.25,s*.25,s*.07,1.2,'#5a9a3a');ctx.restore();};
  arm(true);
  // trunk: thick, twisted, furrowed
  const T=new Path2D();T.moveTo(-s*.68,-s*.3);T.bezierCurveTo(-s*.5,-s*.9,-s*.75,-s*1.6,-s*.5,-s*2.3);T.lineTo(s*.5,-s*2.3);T.bezierCurveTo(s*.7,-s*1.6,s*.48,-s*.9,s*.66,-s*.3);T.quadraticCurveTo(0,-s*.15,-s*.68,-s*.3);T.closePath();
  maFillP(T,0,-s*1.3,s*.8,C,CL,CD);ctx.save();ctx.clip(T);
  for(let i=0;i<10;i++){const x=-s*.6+i*s*.13;ctx.strokeStyle=i%2?'rgba(20,14,4,.6)':'rgba(170,140,100,.28)';ctx.lineWidth=s*(.025+(i%3)*.012);ctx.beginPath();ctx.moveTo(x,-s*.2);for(let y=-s*.3;y>=-s*2.35;y-=s*.2)ctx.lineTo(x+Math.sin(y/s*2.2+i)*s*.06+(R()-.5)*s*.03,y);ctx.stroke();}
  // a hollow and a shelf fungus
  ctx.fillStyle='#120a04';maE(-s*.25,-s*.65,s*.1,s*.17);ctx.fill();ctx.strokeStyle=maC(CL,.5);ctx.lineWidth=s*.02;ctx.beginPath();ctx.ellipse(-s*.25,-s*.65,s*.12,s*.19,0,2.2,5.2);ctx.stroke();
  ctx.fillStyle='rgba(40,30,10,.3)';maE(LX<0?s*.45:-s*.45,-s*1.3,s*.2,s*1.0);ctx.fill();
  ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.04;ctx.stroke(T);
  for(let i=0;i<3;i++){const x=-s*.6,y=-s*(1.0+i*.12);ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x-s*.18,y-s*.03,x-s*.2+i*s*.02,y+s*.04);ctx.lineTo(x,y+s*.04);ctx.closePath();maFillLit(x-s*.1,y,s*.12,'#d8b880','#f8e8c0','#7a5a30');}
  // moss
  for(const [x,y,r] of [[s*.3,-s*.45,.2],[-s*.45,-s*1.9,.15],[s*.35,-s*2.15,.18]]){ctx.fillStyle='#4a7a2a';maE(x,y,s*r,s*r*.5);ctx.fill();for(let i=0;i<6;i++){ctx.fillStyle=i%2?'#8ac04a':'#3a6a1a';maE(x+(R()-.5)*s*r*1.6,y+(R()-.6)*s*r*.6,s*.03,s*.02);ctx.fill();}}
  // the face in the wood
  const fy=-s*1.55,glow=.55+.45*Math.sin(t*(angry?5:1.5)+ph);
  ctx.strokeStyle=CD;ctx.lineWidth=s*.05;ctx.beginPath();ctx.moveTo(-s*.15,fy-s*(angry?.12:.18));ctx.quadraticCurveTo(s*.05,fy-s*.22,s*.12,fy-s*(angry?.08:.16));ctx.moveTo(s*.42,fy-s*(angry?.12:.18));ctx.quadraticCurveTo(s*.3,fy-s*.22,s*.2,fy-s*(angry?.08:.16));ctx.stroke();
  for(const ex of [-s*.0,s*.3]){ctx.fillStyle='#0c0804';maE(ex,fy,s*.1,s*.075);ctx.fill();maGlow(ex,fy,s*.18,angry?'#e0ff60':'#a0ff80',.55*glow);ctx.fillStyle='#e8ffc0';maE(ex+s*.01,fy,s*.03,s*.025);ctx.fill();}
  maBody(s*.17,fy+s*.15,s*.08,s*.07,'#4a3818',{lw:s*.015});ctx.strokeStyle='rgba(20,12,4,.7)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.ellipse(s*.17,fy+s*.15,s*.04,s*.03,0,0,7);ctx.stroke();
  const mo=angry?s*.06+Math.abs(Math.sin(t*4))*s*.05:s*.025+Math.sin(t*1.2+ph)*s*.01;ctx.fillStyle='#0c0804';ctx.beginPath();ctx.moveTo(-s*.05,fy+s*.32);ctx.quadraticCurveTo(s*.15,fy+s*.28-mo*.3,s*.38,fy+s*.32);ctx.quadraticCurveTo(s*.15,fy+s*.32+mo*1.5,-s*.05,fy+s*.32);ctx.fill();
  // crown: clusters of leaves, apples among them, swaying
  const cs=Math.sin(t*1.2+ph)*s*.04;const crown=(pass)=>{const Rc=seeded(pass?77:76);for(let i=0;i<16;i++){const a=Rc()*Math.PI,d=Rc(),x=Math.cos(a)*s*1.35*d+cs*(1-d*.5),y=-s*2.45-Math.sin(a)*s*.95*d-(pass?s*.1:0),r=s*(.32+Rc()*.18);
      maBody(x,y,r,r*.8,pass?'#4a8a2a':'#2e5a1a',{lite:pass?'#8ac850':'#4a7a2a',edge:pass?'#1e3a10':'#14280a',lw:s*.03});
      if(pass){ctx.save();maE(x,y,r,r*.8);ctx.clip();for(let j=0;j<5;j++)maLeaf(x+(Rc()-.5)*r*1.5,y+(Rc()-.5)*r,s*.16,s*.05,Rc()*6.28,Rc()<.5?'#6ab040':'#3a7a20');ctx.restore();}}};
  crown(false);
  // branches into the crown
  ctx.strokeStyle=C;ctx.lineCap='round';for(const [x1,y1,w] of [[-s*.7,-s*2.7,.13],[s*.75,-s*2.75,.13],[0,-s*3.0,.12]]){ctx.lineWidth=s*w;ctx.beginPath();ctx.moveTo(x1*.2,-s*2.25);ctx.quadraticCurveTo(x1*.5,-s*2.4,x1+cs,y1);ctx.stroke();}
  crown(true);
  // apples
  const Ra=seeded(80);for(let i=0;i<10;i++){const a=Ra()*Math.PI,d=.3+Ra()*.7,x=Math.cos(a)*s*1.3*d+cs,y=-s*2.4-Math.sin(a)*s*.95*d+s*.15;maBody(x,y,s*.11,s*.1,'#d0302a',{lite:'#ff8a70',edge:'#5a0a0a',lw:s*.015});ctx.fillStyle='rgba(255,255,255,.7)';maE(x+LX*s*.04,y-s*.04,s*.025,s*.018);ctx.fill();ctx.strokeStyle='#3a2010';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(x,y-s*.1);ctx.lineTo(x+s*.02,y-s*.15);ctx.stroke();}
  arm(false);
  ctx.restore();
  // a falling apple now and then
  const fk=(t*.3+ph)%1;if(fk<.4){const k=fk/.4,x=s*.6+Math.sin(ph)*s*.3,y=-s*2.2+k*k*s*2.2;maBody(x,y,s*.1,s*.09,'#d0302a',{lite:'#ff8a70',edge:'#5a0a0a',lw:s*.015});}});

/* =============== Bramblewind Hills =============== */

// Briarling: a tumble of young bramble that rolled together and woke. A round knot of green canes with a reddish
// flush, hooked pale thorns, a ruff of serrated bramble leaves, clusters of blackberries (glossy, each drupelet lit)
// and red unripe ones, two pink five-petal flowers on top; dark eyes in the hollow, stubby root feet; it bounces.
maLook('briarling',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,b=mv?Math.abs(Math.sin(t*7)):0,lift=b*s*.25,sq=mv?(1-b)*.1:Math.sin(t*2.1+ph)*.03,R=seeded(80);
  maGround(s*(.9-b*.2));
  for(const k of [-1,1]){const sw=mv?Math.sin(t*7+(k>0?0:Math.PI))*s*.08:0;maBody(k*s*.22+sw,-s*.06-lift*.3,s*.16,s*.08,'#5a4a2a',{edge:'#2a1a0a',lw:s*.02});}
  ctx.save();ctx.translate(0,-lift-s*.62);ctx.scale(1+sq,1-sq);
  // leaf ruff behind
  for(let i=0;i<9;i++){const a=Math.PI*1.05+i*(Math.PI*.9/8),wv=Math.sin(t*2+i+ph)*.08;maLeaf(Math.cos(a)*s*.45,Math.sin(a)*s*.4,s*.38,s*.13,a+wv,i%2?'#4a7a2a':'#5a8a32');}
  // the knot of canes
  const g=ctx.createRadialGradient(LX*s*.18,-s*.2,s*.05,0,0,s*.62);g.addColorStop(0,'#8aaa4a');g.addColorStop(.6,'#4a6a24');g.addColorStop(1,'#1e3010');ctx.fillStyle=g;maE(0,0,s*.55,s*.52);ctx.fill();
  ctx.save();maE(0,0,s*.55,s*.52);ctx.clip();ctx.lineCap='round';
  for(let i=0;i<16;i++){const a=R()*6.28,r=s*(.3+R()*.4);ctx.strokeStyle=R()<.4?'#7a3a2a':R()<.5?'#3a5a1a':'#6a8a3a';ctx.lineWidth=s*(.05+R()*.03);ctx.beginPath();ctx.arc((R()-.5)*s*.4,(R()-.5)*s*.4,r,a,a+1.6+R());ctx.stroke();}
  ctx.fillStyle='rgba(10,20,4,.35)';maE(LX<0?s*.2:-s*.2,s*.15,s*.45,s*.35);ctx.fill();ctx.restore();ctx.strokeStyle='#1a2a0a';ctx.lineWidth=s*.035;maE(0,0,s*.55,s*.52);ctx.stroke();
  // thorns round the edge
  for(let i=0;i<16;i++){const a=i/16*6.283+.2,x=Math.cos(a)*s*.53,y=Math.sin(a)*s*.5;ctx.save();ctx.translate(x,y);ctx.rotate(a+.4);ctx.beginPath();ctx.moveTo(-s*.03,0);ctx.quadraticCurveTo(s*.08,-s*.01,s*.11,-s*.05);ctx.lineTo(s*.03,s*.02);ctx.closePath();ctx.fillStyle='#e8d8b0';ctx.fill();ctx.strokeStyle='#6a4a2a';ctx.lineWidth=s*.01;ctx.stroke();ctx.restore();}
  // berries
  const berry=(x,y,r,ripe)=>{for(let i=0;i<7;i++){const a=i/7*6.283,d=i?r*.55:0,bx=x+Math.cos(a)*d,by=y+Math.sin(a)*d;maBody(bx,by,r*.48,r*.48,ripe?'#2a1430':'#c8302a',{lite:ripe?'#8a6aa0':'#ff8a70',lw:r*.08,edge:ripe?'#0a0410':'#5a0a0a'});ctx.fillStyle='rgba(255,255,255,.8)';maE(bx+LX*r*.15,by-r*.18,r*.1,r*.08);ctx.fill();}};
  berry(-s*.32,s*.2,s*.12,true);berry(s*.38,s*.18,s*.1,true);berry(-s*.05,s*.38,s*.09,false);
  // flowers on top
  for(const [x,y,k] of [[-s*.15,-s*.5,0],[s*.22,-s*.45,1]]){ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*1.6+ph+k)*.15);for(let i=0;i<5;i++){ctx.save();ctx.rotate(i*1.2566);ctx.beginPath();ctx.ellipse(0,-s*.08,s*.06,s*.08,0,0,7);ctx.fillStyle=k?'#f8c0d8':'#f0a8c8';ctx.fill();ctx.strokeStyle='rgba(160,70,110,.5)';ctx.lineWidth=s*.008;ctx.stroke();ctx.restore();}
    maBody(0,0,s*.04,s*.04,'#f0d040',{lw:s*.008});ctx.restore();}
  // eyes in the hollow
  ctx.fillStyle='rgba(8,14,2,.75)';maE(s*.14,-s*.02,s*.28,s*.17);ctx.fill();
  for(const ex of [s*.04,s*.24]){maGlow(ex,-s*.02,s*.1,angry?'#ff6030':'#f0e060',.4);ctx.fillStyle=angry?'#ffb070':'#f8f0a0';maE(ex,-s*.02,s*.045,angry?s*.03:s*.05);ctx.fill();ctx.fillStyle='#1a1004';maE(ex+s*.01,-s*.02,s*.018,s*.03);ctx.fill();}
  ctx.restore();});

// Gale Moth: a big pale moth that rides the hill winds. Broad cream wings dusted with silver-blue scales, a dark eye-spot
// and a scalloped band on each fore wing, smaller hind wings, a fringe along the edges; a thick furred white body,
// feathered antennae, dark round eyes; it flutters in long beats and loops, trailing curls of wind.
maLook('galemoth',.7,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.6+Math.sin(t*2.2+ph)*s*.2,beat=Math.sin(t*(angry?14:9)+ph),open=.25+.75*(.5+.5*beat);
  // wind curls trailing
  ctx.strokeStyle='rgba(230,240,255,.45)';ctx.lineWidth=s*.04;ctx.lineCap='round';for(let i=0;i<3;i++){const k=((t*.5+i/3+ph*.1)%1),x=-s*.5-k*s*1.5,y=fy+s*.2+i*s*.12;ctx.globalAlpha=1-k;ctx.beginPath();ctx.arc(x,y,s*.15*(1+k),.3,4.5);ctx.stroke();}ctx.globalAlpha=1;
  ctx.fillStyle='rgba(0,0,0,.15)';maE(0,0,s*.5*open+s*.1,s*.12);ctx.fill();
  ctx.save();ctx.translate(0,fy);ctx.rotate(mv?.15:Math.sin(t*.8+ph)*.06);
  const wing=(far,hind)=>{ctx.save();ctx.scale(1,far?open*.7:open);const k=far?-1:1,c=far?'#b8c0cc':'#eef0f0';ctx.translate(hind?-s*.12:0,0);
    const W=new Path2D();if(!hind){W.moveTo(0,0);W.bezierCurveTo(-s*.1,-s*.6,s*.4,-s*1.05,s*.75,-s*.95);W.bezierCurveTo(s*.9,-s*.6,s*.5,-s*.2,0,0);}else{W.moveTo(0,0);W.bezierCurveTo(-s*.5,-s*.4,-s*.75,-s*.8,-s*.5,-s*.85);W.bezierCurveTo(-s*.15,-s*.75,-s*.05,-s*.3,0,0);}
    maFillP(W,hind?-s*.3:s*.35,-s*.5,s*.5,c,'#ffffff',far?'#7a8494':'#a8b4c4');ctx.save();ctx.clip(W);
    ctx.strokeStyle='rgba(90,110,140,.35)';ctx.lineWidth=s*.012;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo((hind?-1:1)*s*.25,-s*.4,(hind?-1:1)*s*(.2+i*.1),-s*(.95-i*.05));ctx.stroke();}
    if(!hind){ctx.strokeStyle='rgba(110,120,150,.6)';ctx.lineWidth=s*.04;ctx.beginPath();for(let i=0;i<5;i++){const x=s*(.15+i*.13),y=-s*(.62+Math.sin(i)*.04);i?ctx.quadraticCurveTo(x-s*.06,y+s*.07,x,y):ctx.moveTo(x,y);}ctx.stroke();
      const ex=s*.45,ey=-s*.72;maE(ex,ey,s*.11,s*.09);ctx.fillStyle='#3a3a4a';ctx.fill();maE(ex,ey,s*.07,s*.055);ctx.fillStyle=angry?'#e0603a':'#8aa8d0';ctx.fill();maE(ex,ey,s*.03,s*.025);ctx.fillStyle='#101018';ctx.fill();ctx.fillStyle='#fff';maE(ex-s*.015,ey-s*.015,s*.015,s*.012);ctx.fill();}
    else{maE(-s*.4,-s*.55,s*.06,s*.05);ctx.fillStyle='rgba(80,90,120,.5)';ctx.fill();}
    for(let i=0;i<30;i++){ctx.fillStyle=i%2?'rgba(200,215,240,.45)':'rgba(255,255,255,.5)';maE((hind?-1:1)*s*(.1+((i*37)%70)/100),-s*(.15+((i*53)%80)/100),s*.015,s*.015);ctx.fill();}
    ctx.restore();ctx.strokeStyle=far?'#6a7484':'#8a94a4';ctx.lineWidth=s*.02;ctx.stroke(W);ctx.restore();};
  wing(true,false);wing(true,true);
  // body
  maBody(-s*.12,s*.08,s*.32,s*.14,'#e8e4dc',{rot:.25,lite:'#ffffff',edge:'#8a8478'});maFur(-s*.12,s*.08,s*.32,s*.14,'#f0ece4',14,s*.05,Math.PI,Math.PI*2);
  ctx.strokeStyle='rgba(120,110,100,.45)';ctx.lineWidth=s*.012;for(let i=1;i<5;i++){const x=-s*.4+i*s*.1;ctx.beginPath();ctx.moveTo(x,s*.0);ctx.lineTo(x+s*.02,s*.2);ctx.stroke();}
  maBody(s*.17,-s*.02,s*.16,s*.14,'#f4f0e8',{lite:'#ffffff',edge:'#8a8478'});maFur(s*.17,-s*.02,s*.16,s*.14,'#ffffff',16,s*.06,0,Math.PI*2);
  maBody(s*.32,-s*.04,s*.09,s*.085,'#ece6da',{edge:'#8a8478'});ctx.fillStyle='#1a1418';maE(s*.36,-s*.05,s*.04,s*.045);ctx.fill();ctx.fillStyle='rgba(255,255,255,.8)';maE(s*.35,-s*.07,s*.012,s*.012);ctx.fill();
  // feathered antennae
  for(const k of [0,1]){const a=Math.sin(t*2+ph+k)*.08;ctx.save();ctx.translate(s*.34,-s*.12);ctx.rotate(-1.0-k*.35+a);ctx.strokeStyle=k?'#8a8070':'#5a5448';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*.2,-s*.05,s*.42,0);ctx.stroke();
    ctx.lineWidth=s*.008;for(let i=1;i<9;i++){const x=i*s*.045,y=-Math.sin(i/9*Math.PI)*s*.03;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+s*.02,y-s*.05);ctx.moveTo(x,y);ctx.lineTo(x+s*.02,y+s*.04);ctx.stroke();}ctx.restore();}
  wing(false,true);wing(false,false);
  ctx.restore();});

// Hedge Boar: a wild boar that sleeps in the hedgerows until the hedge grows into it. A heavy forequarters and a deep
// chest, coarse bristly brown hide darker along the ridge, a crest of hedge twigs, thorns and hawthorn leaves (with red
// haws) growing up its spine; a long snout with a wet pink disc, curved ivory tusks, a small fierce eye, tufted ears,
// thin legs on neat cloven trotters, a little tail that flicks. It snorts when it charges.
maLook('hedgeboar',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*(angry?13:9):0,bob=mv?Math.abs(Math.sin(run))*s*.05:0,br=Math.sin(t*1.7+ph),C='#8a5a3a',CL='#c8946a',CD='#2a160a',R=seeded(82);
  maGround(s*1.15);
  const leg=(hx,p,far,back)=>{const sw=mv?Math.sin(run+p):0,l=mv?Math.max(0,Math.cos(run+p))*s*.12:0,fx=hx+sw*s*.22,c=far?maS(C,-40):maS(C,-10),kx=hx+(back?-s*.06:s*.03)+sw*s*.08,ky=-s*.25-l*.4;
    maLeg(hx,-s*.55+bob,kx,ky,fx,-l-s*.05,s*.1,c);ctx.fillStyle='#2a1a10';ctx.beginPath();ctx.moveTo(fx-s*.06,-l-s*.06);ctx.lineTo(fx+s*.06,-l-s*.06);ctx.lineTo(fx+s*.07,-l);ctx.lineTo(fx-s*.07,-l);ctx.fill();ctx.strokeStyle='#5a4a3a';ctx.lineWidth=s*.01;ctx.beginPath();ctx.moveTo(fx,-l-s*.06);ctx.lineTo(fx,-l);ctx.stroke();};
  leg(s*.45,Math.PI,true,false);leg(-s*.5,0,true,true);
  ctx.save();ctx.translate(0,-bob);
  // tail
  ctx.strokeStyle=CD;ctx.lineWidth=s*.035;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.82,-s*.75);ctx.quadraticCurveTo(-s*.95,-s*.7+Math.sin(t*6+ph)*s*.05,-s*.92,-s*.55);ctx.stroke();ctx.fillStyle=CD;maE(-s*.92,-s*.55,s*.04,s*.05);ctx.fill();
  // body: heavy in front
  const B=new Path2D();B.moveTo(-s*.85,-s*.7);B.bezierCurveTo(-s*.8,-s*1.0,-s*.1,-s*1.05,s*.35,-s*1.18);B.bezierCurveTo(s*.7,-s*1.2,s*.85,-s*.9,s*.78,-s*.6);B.bezierCurveTo(s*.6,-s*.35,s*.1,-s*.38,-s*.3,-s*.4);B.bezierCurveTo(-s*.7,-s*.42,-s*.88,-s*.5,-s*.85,-s*.7);B.closePath();
  ctx.save();ctx.translate(0,-s*.75);ctx.scale(1,1+br*.025);ctx.translate(0,s*.75);
  maFillP(B,0,-s*.8,s*.9,C,CL,CD);ctx.save();ctx.clip(B);
  ctx.fillStyle='rgba(40,22,10,.5)';ctx.beginPath();ctx.moveTo(-s*.9,-s*.75);ctx.bezierCurveTo(-s*.4,-s*1.05,s*.3,-s*1.25,s*.8,-s*1.0);ctx.lineTo(s*.8,-s*1.3);ctx.lineTo(-s*.9,-s*1.3);ctx.fill();
  maStrands(0,-s*.75,s*.85,s*.35,C,140,s*.1,82);ctx.fillStyle='rgba(20,10,0,.25)';maE(0,-s*.42,s*.8,s*.12);ctx.fill();ctx.restore();
  ctx.strokeStyle=CD;ctx.lineWidth=s*.035;ctx.stroke(B);
  maFur(-s*.05,-s*.72,s*.82,s*.42,maS(C,-20),30,s*.09,Math.PI*1.05,Math.PI*1.9);
  // hedge growing along the spine
  for(let i=0;i<9;i++){const u=i/8,x=-s*.75+u*s*1.25,y=-s*(.9+Math.sin(u*Math.PI*.85)*.28),a=-1.57+(u-.5)*.6+Math.sin(t*1.5+i+ph)*.04;ctx.save();ctx.translate(x,y);ctx.rotate(a);
    ctx.strokeStyle='#4a3018';ctx.lineWidth=s*.035;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.28,0);ctx.stroke();ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(s*.12,0);ctx.lineTo(s*.2,-s*.08);ctx.moveTo(s*.18,0);ctx.lineTo(s*.25,s*.06);ctx.stroke();
    ctx.fillStyle='#e8d8b0';ctx.beginPath();ctx.moveTo(s*.08,-s*.015);ctx.lineTo(s*.1,-s*.07);ctx.lineTo(s*.12,-s*.015);ctx.fill();
    if(i%2)maLeaf(s*.2,-s*.08,s*.16,s*.06,-.5,'#4a8a2a');else maLeaf(s*.25,s*.06,s*.14,s*.05,.4,'#5a9a32');
    if(i===3||i===6){maBody(s*.28,0,s*.035,s*.035,'#c8201a',{lw:s*.006});maBody(s*.3,-s*.05,s*.03,s*.03,'#d8302a',{lw:s*.006});}ctx.restore();}
  ctx.restore();
  // head
  const hx=s*.7,hy=-s*.8,dip=angry?.15:mv?.05:Math.sin(t*.8+ph)*.04;ctx.save();ctx.translate(hx,hy);ctx.rotate(dip);
  const H=new Path2D();H.moveTo(-s*.15,-s*.32);H.bezierCurveTo(s*.1,-s*.35,s*.35,-s*.2,s*.55,-s*.05);H.lineTo(s*.58,s*.12);H.bezierCurveTo(s*.4,s*.2,s*.05,s*.25,-s*.15,s*.18);H.closePath();maFillP(H,s*.15,-s*.05,s*.4,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.03;ctx.stroke(H);
  ctx.save();ctx.clip(H);maStrands(s*.15,-s*.05,s*.35,s*.2,C,40,s*.06,83);ctx.restore();
  // ear
  ctx.beginPath();ctx.moveTo(-s*.05,-s*.28);ctx.lineTo(-s*.12,-s*.52+Math.sin(t*3+ph)*s*.02);ctx.lineTo(s*.08,-s*.3);ctx.closePath();maFillLit(-s*.03,-s*.38,s*.12,maS(C,-15),CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(-s*.12,-s*.52);ctx.lineTo(-s*.16,-s*.58);ctx.stroke();
  // snout disc, tusk, eye
  maBody(s*.57,s*.03,s*.06,s*.1,'#d89088',{edge:'#5a2a20',lw:s*.015,lite:'#f8c0b0'});ctx.fillStyle='#3a1a14';maE(s*.58,0,s*.015,s*.02);ctx.fill();maE(s*.58,s*.06,s*.015,s*.02);ctx.fill();
  ctx.beginPath();ctx.moveTo(s*.35,s*.12);ctx.quadraticCurveTo(s*.5,s*.1,s*.47,-s*.08);ctx.quadraticCurveTo(s*.46,s*.05,s*.33,s*.17);ctx.closePath();maFillLit(s*.42,s*.06,s*.1,'#f0e8d0','#ffffff','#a89878');ctx.strokeStyle='#6a5a40';ctx.lineWidth=s*.01;ctx.stroke();
  maEye(s*.15,-s*.13,s*.045,angry?'#c83a1a':'#3a1a0a',t,{seed:ph,lid:CD,every:4.4});ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(s*.08,-s*(angry?.2:.19));ctx.lineTo(s*.24,-s*(angry?.15:.19));ctx.stroke();
  ctx.restore();
  // snort when it charges
  if(angry&&mv){for(let i=0;i<3;i++){const k=((t*2+i/3)%1);ctx.fillStyle=`rgba(240,240,230,${(.5*(1-k)).toFixed(3)})`;maE(hx+s*.6+k*s*.3,hy+s*.05+i*s*.03,s*.05+k*s*.08,s*.04+k*s*.05);ctx.fill();}}
  ctx.restore();
  leg(-s*.48,Math.PI,false,true);leg(s*.48,0,false,false);});

// Windsprite: a little spirit of the hill wind. A pale green swirl of moving air that spirals in on itself, see-through,
// with streaks of light running round it; a small calm face at its heart; a leaf, a petal and a seed caught spinning
// in its currents; a wispy tail curling below where it touches the grass.
maLook('windsprite',.7,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.35+Math.sin(t*1.8+ph)*s*.12,sp=t*(angry?5:2.5),op=ctx.globalCompositeOperation;
  // grass bent beneath it
  ctx.strokeStyle='rgba(160,210,120,.5)';ctx.lineWidth=s*.025;for(let i=0;i<7;i++){const x=(i-3)*s*.12,bend=Math.sin(sp*2+i)*s*.06;ctx.beginPath();ctx.moveTo(x,0);ctx.quadraticCurveTo(x+bend,-s*.1,x+bend*2,-s*.2);ctx.stroke();}
  ctx.globalCompositeOperation='lighter';maGlow(0,fy,s*1.1,'#d8f0b0',.22);
  // the tail: a thinning spiral down to the ground
  for(let i=0;i<18;i++){const u=i/18,a=sp*1.5+u*9,r=s*(.32*(1-u)+.03),x=Math.cos(a)*r*.8-(mv?u*s*.4:0),y=fy+s*.25+u*(-fy-s*.3);ctx.fillStyle=`rgba(220,245,200,${(.35*(1-u)).toFixed(3)})`;maE(x,y,s*.07*(1-u*.6),s*.05*(1-u*.6));ctx.fill();}
  ctx.globalCompositeOperation=op;
  // swirling bands of air
  ctx.lineCap='round';for(let j=0;j<4;j++){ctx.strokeStyle=j%2?'rgba(236,255,220,.75)':'rgba(170,220,140,.6)';ctx.lineWidth=s*(.07-j*.01);ctx.beginPath();for(let i=0;i<=26;i++){const u=i/26,a=sp+j*1.57+u*5.2,r=s*(.55-u*.38)*(1+Math.sin(t*3+j)*.05);const x=Math.cos(a)*r,y=fy+Math.sin(a)*r*.75;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}
  // heart and face
  const g=ctx.createRadialGradient(-s*.05,fy-s*.05,s*.02,0,fy,s*.25);g.addColorStop(0,'rgba(255,255,250,.95)');g.addColorStop(1,'rgba(210,245,190,.15)');ctx.fillStyle=g;maE(0,fy,s*.25,s*.23);ctx.fill();
  for(const ex of [-s*.03,s*.11]){if(((t+ph)%4.1)<.12){ctx.strokeStyle='#4a7a3a';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(ex-s*.035,fy-s*.02);ctx.lineTo(ex+s*.035,fy-s*.02);ctx.stroke();continue;}ctx.fillStyle='#3a6a2a';maE(ex,fy-s*.02,s*.03,angry?s*.025:s*.045);ctx.fill();ctx.fillStyle='#fff';maE(ex-s*.01,fy-s*.035,s*.01,s*.01);ctx.fill();}
  if(angry){ctx.strokeStyle='#3a6a2a';ctx.lineWidth=s*.018;ctx.beginPath();ctx.moveTo(-s*.08,fy-s*.09);ctx.lineTo(s*.02,fy-s*.06);ctx.moveTo(s*.16,fy-s*.09);ctx.lineTo(s*.06,fy-s*.06);ctx.stroke();}
  ctx.strokeStyle='#3a6a2a';ctx.lineWidth=s*.018;ctx.beginPath();ctx.ellipse(s*.04,fy+s*.07,s*.03,angry?s*.03:s*.015,0,0,angry?7:Math.PI);ctx.stroke();
  // things caught in the wind
  const caught=[[0,'leaf','#7ab040'],[2.1,'petal','#f8d0e0'],[4.2,'seed','#f0f0e0']];for(const [a0,k,c] of caught){const a=sp*1.3+a0,x=Math.cos(a)*s*.5,y=fy+Math.sin(a)*s*.35;ctx.save();ctx.translate(x,y);ctx.rotate(a*2);
    if(k==='leaf')maLeaf(-s*.08,0,s*.17,s*.06,0,c);else if(k==='petal'){ctx.fillStyle=c;maE(0,0,s*.06,s*.035);ctx.fill();ctx.strokeStyle='rgba(180,100,130,.5)';ctx.lineWidth=s*.008;ctx.stroke();}
    else{ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=s*.008;for(let i=0;i<7;i++){const q=i/7*6.28;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(q)*s*.07,Math.sin(q)*s*.07);ctx.stroke();}ctx.fillStyle='#8a7a5a';maE(0,s*.02,s*.012,s*.02);ctx.fill();}ctx.restore();}});

// Bramble Warden: the old guardian of the hills, a giant woven out of bramble. Thick canes plaited into a hunched body
// and long arms, hooked thorns all over, wild roses in bloom and clusters of blackberries on it; a hollow head under a
// crown of thorns with two green lights inside; leaves rustling all over it, a cane fist that clenches; tendrils trail
// behind it and creep along the ground where it walks.
maLook('bramblewarden',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*4):0,sway=Math.sin(t*1.1+ph)*.03+st*.02,C='#4a6a2a',CL='#8aa84a',CD='#14220a',R=seeded(84),glow=.6+.4*Math.sin(t*(angry?5:1.8)+ph);
  maGround(s*1.2);
  // canes woven: a bundle of arcs inside a shape
  const weave=(p,cx,cy,rad,seed,col)=>{maFillP(p,cx,cy,rad,col,maS(col,40),CD);ctx.save();ctx.clip(p);const Rw=seeded(seed);ctx.lineCap='round';
    for(let i=0;i<26;i++){const x=cx+(Rw()-.5)*rad*2,y=cy+(Rw()-.5)*rad*2.4,r=rad*(.4+Rw()*.6),a=Rw()*6.28;ctx.strokeStyle=Rw()<.3?'#6a3a24':Rw()<.5?maS(col,-35):maS(col,20);ctx.lineWidth=s*(.05+Rw()*.035);ctx.beginPath();ctx.arc(x,y,r,a,a+1.2+Rw());ctx.stroke();
      ctx.strokeStyle=maC('#ffffff',.18);ctx.lineWidth=s*.012;ctx.beginPath();ctx.arc(x,y,r-s*.012,a+.2,a+.9);ctx.stroke();}
    ctx.fillStyle='rgba(6,12,2,.35)';maE(cx+(LX<0?rad*.6:-rad*.6),cy+rad*.4,rad*.7,rad*.9);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.035;ctx.stroke(p);};
  const thorns=(cx,cy,rx,ry,n,seed)=>{const Rt=seeded(seed);for(let i=0;i<n;i++){const a=Rt()*6.28,x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry;ctx.save();ctx.translate(x,y);ctx.rotate(a+.5);ctx.beginPath();ctx.moveTo(-s*.03,0);ctx.quadraticCurveTo(s*.07,-s*.01,s*.1,-s*.06);ctx.lineTo(s*.03,s*.02);ctx.closePath();ctx.fillStyle='#e8d8b0';ctx.fill();ctx.strokeStyle='#5a3a1a';ctx.lineWidth=s*.008;ctx.stroke();ctx.restore();}};
  const rose=(x,y,r)=>{for(let i=0;i<5;i++){const a=i*1.2566+.3;maBody(x+Math.cos(a)*r*.45,y+Math.sin(a)*r*.45,r*.5,r*.42,'#e85a7a',{lite:'#ffc0d0',edge:'#8a2040',lw:r*.06,rot:a});}maBody(x,y,r*.32,r*.3,'#d8406a',{edge:'#6a1030',lw:r*.05});ctx.fillStyle='#f0d040';maE(x,y,r*.12,r*.12);ctx.fill();};
  const berry=(x,y,r)=>{for(let i=0;i<7;i++){const a=i/7*6.283,d=i?r*.55:0;maBody(x+Math.cos(a)*d,y+Math.sin(a)*d,r*.48,r*.48,'#2a1430',{lite:'#8a6aa0',lw:r*.08,edge:'#0a0410'});}};
  // creeping tendrils on the ground
  ctx.strokeStyle='#3a5a1a';ctx.lineWidth=s*.04;ctx.lineCap='round';for(let i=0;i<4;i++){const a=i*1.6+.5;ctx.beginPath();ctx.moveTo(0,-s*.1);ctx.quadraticCurveTo(Math.cos(a)*s*.7,Math.sin(a)*s*.2-s*.05,Math.cos(a)*s*1.2+Math.sin(t+i)*s*.05,Math.sin(a)*s*.28);ctx.stroke();}
  // legs: thick bound canes
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.15:0,fx=k*s*.32+(mv?st*k*s*.12:0);const L=new Path2D();L.moveTo(fx-s*.2,-s*.9);L.lineTo(fx+s*.2,-s*.9);L.lineTo(fx+s*.22,-l);L.lineTo(fx-s*.24,-l);L.closePath();weave(L,fx,-s*.45,s*.25,40+k,k<0?maS(C,-30):C);}
  ctx.save();ctx.rotate(sway);
  const arm=(far)=>{const k=far?-1:1,sw=angry?Math.sin(t*3+(far?1:0))*.35:Math.sin(t*1.2+ph+(far?1.4:0))*.08;ctx.save();ctx.translate(k*s*.68,-s*2.0);ctx.rotate(k*.22+sw);
    const A=new Path2D();A.moveTo(-s*.15,0);A.quadraticCurveTo(-s*.2,s*.6,-s*.12,s*1.15);A.lineTo(s*.12,s*1.15);A.quadraticCurveTo(s*.2,s*.6,s*.15,0);A.closePath();weave(A,0,s*.6,s*.2,far?50:51,far?maS(C,-35):C);thorns(0,s*.6,s*.16,s*.6,8,far?52:53);
    // fist of curled canes
    const F=new Path2D();F.ellipse(0,s*1.3,s*.25,s*.22,0,0,7);weave(F,0,s*1.3,s*.25,far?54:55,far?maS(C,-35):C);ctx.strokeStyle='#2a3a14';ctx.lineWidth=s*.04;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.arc(i*s*.09,s*1.38,s*.06,0,Math.PI);ctx.stroke();}
    if(!far)rose(0,s*.3,s*.14);ctx.restore();};
  arm(true);
  // body: hunched, plaited canes
  const B=new Path2D();B.moveTo(-s*.6,-s*.85);B.bezierCurveTo(-s*.85,-s*1.5,-s*.75,-s*2.2,-s*.3,-s*2.35);B.bezierCurveTo(s*.2,-s*2.45,s*.8,-s*2.25,s*.75,-s*1.6);B.bezierCurveTo(s*.72,-s*1.1,s*.6,-s*.85,s*.55,-s*.8);B.closePath();weave(B,0,-s*1.6,s*.75,60,C);
  thorns(0,-s*1.55,s*.72,s*.75,22,61);
  for(const [x,y,r] of [[-s*.35,-s*1.25,.13],[s*.3,-s*1.9,.15],[-s*.5,-s*2.0,.1]])rose(x,y,s*r);
  for(const [x,y] of [[s*.4,-s*1.15],[-s*.15,-s*1.75],[s*.55,-s*1.5]])berry(x,y,s*.07);
  for(let i=0;i<10;i++){const a=R()*6.28;maLeaf(Math.cos(a)*s*.6,-s*1.55+Math.sin(a)*s*.7,s*.22,s*.08,a+Math.sin(t*2+i)*.1,i%2?'#5a8a2a':'#3a6a1a');}
  // head: a hollow cage of canes, a crown of thorns, lights inside
  const hx=s*.2,hy=-s*2.55;const H=new Path2D();H.ellipse(hx,hy,s*.33,s*.3,0,0,7);weave(H,hx,hy,s*.33,70,C);
  ctx.fillStyle='rgba(4,8,2,.85)';maE(hx+s*.08,hy+s*.02,s*.22,s*.13);ctx.fill();
  for(const ex of [hx-s*.02,hx+s*.18]){maGlow(ex,hy+s*.02,s*.16,'#b0ff60',.6*glow);ctx.fillStyle='#e8ffb0';maE(ex,hy+s*.02,s*.035,angry?s*.02:s*.03);ctx.fill();}
  for(let i=0;i<7;i++){const a=-2.6+i*.37,x=hx+Math.cos(a)*s*.3,y=hy+Math.sin(a)*s*.27;ctx.save();ctx.translate(x,y);ctx.rotate(a+1.57);ctx.beginPath();ctx.moveTo(-s*.04,0);ctx.lineTo(0,-s*(.18+(i%2)*.08));ctx.lineTo(s*.04,0);ctx.closePath();maFillLit(0,-s*.08,s*.1,'#5a3a1a','#a8805a','#2a1808');ctx.restore();}
  arm(false);
  ctx.restore();});

/* =============== Reedwater Marsh =============== */

// Reedling: a little reed spirit of the marsh shallows. A slender bundle of green-gold reed stems bound by a twist of
// grass, long blade leaves that bend in the wind, a brown velvet cattail for a head with a puff of seed at its tip,
// two round froggy eyes peeping from the stems, root legs that wade; it leaves rings on the water where it stands.
maLook('reedling',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*8):0,bob=Math.abs(st)*s*.05,sway=Math.sin(t*1.5+ph)*.08+(mv?st*.04:0),C='#a8b070';
  // water rings
  for(let i=0;i<2;i++){const k=((t*.4+i*.5+ph*.1)%1);ctx.strokeStyle=`rgba(200,230,240,${(.5*(1-k)).toFixed(3)})`;ctx.lineWidth=s*.02;maE(0,0,s*(.3+k*.7),s*(.08+k*.18));ctx.stroke();}
  maGround(s*.7);
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.15:0;ctx.strokeStyle='#6a5a2a';ctx.lineWidth=s*.05;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(k*s*.1,-s*.45-bob);ctx.quadraticCurveTo(k*s*.2,-s*.2-l,k*s*.18+(mv?st*k*s*.08:0),-l);ctx.stroke();
    for(const a of [-.6,0,.6]){ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(k*s*.18+(mv?st*k*s*.08:0),-l);ctx.lineTo(k*s*.18+(mv?st*k*s*.08:0)+Math.sin(a)*s*.1,-l+s*.02);ctx.stroke();}}
  ctx.save();ctx.translate(0,-bob-s*.4);ctx.rotate(sway);
  // blade leaves behind
  for(const [a,l,c] of [[-.5,1.0,'#6a8a3a'],[.45,.9,'#7a9a40'],[-.2,1.25,'#5a7a30']]){ctx.save();ctx.rotate(a+Math.sin(t*2+a*5+ph)*.06);ctx.beginPath();ctx.moveTo(-s*.04,0);ctx.quadraticCurveTo(-s*.06,-l*s*.6,s*.05,-l*s*1.1);ctx.quadraticCurveTo(s*.02,-l*s*.6,s*.05,0);ctx.closePath();const g=ctx.createLinearGradient(-s*.06,0,s*.06,0);g.addColorStop(0,maS(c,35));g.addColorStop(1,maS(c,-30));ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=maS(c,-60);ctx.lineWidth=s*.012;ctx.stroke();ctx.restore();}
  // the stems
  const B=new Path2D();B.moveTo(-s*.2,0);B.quadraticCurveTo(-s*.3,-s*.5,-s*.14,-s*.95);B.lineTo(s*.14,-s*.95);B.quadraticCurveTo(s*.3,-s*.5,s*.2,0);B.closePath();maFillP(B,0,-s*.5,s*.4,C,'#e8f0b0','#5a6a2a');
  ctx.save();ctx.clip(B);for(let i=0;i<7;i++){const x=-s*.2+i*s*.065;ctx.strokeStyle=i%2?'rgba(80,100,30,.5)':'rgba(240,250,200,.4)';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(x,0);ctx.quadraticCurveTo(x*1.4,-s*.5,x*.65,-s*.95);ctx.stroke();for(let j=1;j<4;j++){ctx.strokeStyle='rgba(80,90,30,.45)';ctx.lineWidth=s*.01;ctx.beginPath();ctx.moveTo(x*1.2-s*.03,-j*s*.25);ctx.lineTo(x*1.2+s*.03,-j*s*.25);ctx.stroke();}}
  ctx.fillStyle='rgba(30,40,10,.3)';maE(LX<0?s*.15:-s*.15,-s*.45,s*.1,s*.5);ctx.fill();ctx.restore();ctx.strokeStyle='#4a5a1a';ctx.lineWidth=s*.025;ctx.stroke(B);
  // grass binding
  ctx.strokeStyle='#5a7a2a';ctx.lineWidth=s*.035;ctx.beginPath();ctx.moveTo(-s*.25,-s*.28);ctx.quadraticCurveTo(0,-s*.2,s*.25,-s*.3);ctx.stroke();ctx.beginPath();ctx.moveTo(s*.22,-s*.28);ctx.quadraticCurveTo(s*.35,-s*.18,s*.32,-s*.08);ctx.stroke();
  // eyes
  const fy=-s*.62;for(const ex of [-s*.04,s*.14]){maBody(ex,fy,s*.09,s*.085,'#c0c888',{edge:'#4a5a1a',lw:s*.015});maEye(ex+s*.01,fy,s*.06,'#5a7a2a',t,{seed:ph,lid:'#3a4a14',every:3.9});}
  if(angry){ctx.strokeStyle='#3a4a14';ctx.lineWidth=s*.022;ctx.beginPath();ctx.moveTo(-s*.12,fy-s*.12);ctx.lineTo(s*.03,fy-s*.07);ctx.moveTo(s*.23,fy-s*.12);ctx.lineTo(s*.08,fy-s*.07);ctx.stroke();}
  ctx.strokeStyle='#3a4a14';ctx.lineWidth=s*.018;ctx.beginPath();ctx.moveTo(s*.0,fy+s*.13);ctx.quadraticCurveTo(s*.05,fy+s*(angry?.11:.16),s*.1,fy+s*.13);ctx.stroke();
  // the cattail head
  ctx.strokeStyle='#6a7a30';ctx.lineWidth=s*.035;ctx.beginPath();ctx.moveTo(0,-s*.95);ctx.lineTo(s*.02,-s*1.12);ctx.stroke();
  maBody(s*.02,-s*1.35,s*.11,s*.26,'#6a3a18',{lite:'#b07a4a',edge:'#2a1408',lw:s*.02});ctx.save();maE(s*.02,-s*1.35,s*.11,s*.26);ctx.clip();for(let i=0;i<20;i++){ctx.fillStyle=i%2?'rgba(40,20,5,.3)':'rgba(200,150,100,.25)';maE(s*.02+((i*37)%20-10)/100*s,-s*1.6+((i*53)%50)/100*s,s*.02,s*.02);ctx.fill();}ctx.restore();
  ctx.strokeStyle='#6a7a30';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(s*.02,-s*1.6);ctx.lineTo(s*.03,-s*1.75);ctx.stroke();ctx.fillStyle='rgba(250,245,230,.85)';maE(s*.03,-s*1.72,s*.05,s*.04);ctx.fill();
  ctx.restore();});

// Marsh Leech: a fat leech of the bog pools. A slick, ringed body, dark wine-red on top with two broken orange stripes
// and a pale belly, glistening with slime; a sucker at the tail; at the head a round mouth ringed with tiny teeth that
// opens and gropes; a row of eye-dots. It moves like a leech, looping: the back end reaches the front, then it stretches.
maLook('marshleech',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,cyc=mv?(t*2.2+ph)%1:0,loop=mv?Math.sin(cyc*Math.PI):0,breath=Math.sin(t*2+ph)*.05,C='#5a3a3a';
  maGround(s*1.0);
  // the body as a chain of rings along a curve that humps up when it loops
  const N=14,len=s*(1.7-loop*.55),pts=[];for(let i=0;i<=N;i++){const u=i/N,x=-len/2+u*len,y=-s*.2-Math.sin(u*Math.PI)*loop*s*.55-Math.sin(u*Math.PI*2+t*2)*s*.02,r=s*(.18+Math.sin(u*Math.PI)*.12)*(1+breath)*(1-loop*.15);pts.push([x,y,r]);}
  // slime trail
  ctx.fillStyle='rgba(200,210,190,.25)';maE(-s*.4,1,s*.9,s*.08);ctx.fill();
  const P=new Path2D();pts.forEach(([x,y,r],i)=>i?P.lineTo(x,y-r):P.moveTo(x,y-r));for(let i=N;i>=0;i--){const [x,y,r]=pts[i];P.lineTo(x,y+r*.75);}P.closePath();
  const g=ctx.createLinearGradient(0,-s*.8,0,0);g.addColorStop(0,'#8a5050');g.addColorStop(.35,C);g.addColorStop(.75,'#3a1e22');g.addColorStop(.85,'#b89888');g.addColorStop(1,'#7a5a50');ctx.fillStyle=g;ctx.fill(P);
  ctx.save();ctx.clip(P);
  for(let i=1;i<N;i++){const [x,y,r]=pts[i];ctx.strokeStyle='rgba(20,5,5,.45)';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(x,y-r);ctx.quadraticCurveTo(x+s*.03,y,x,y+r*.75);ctx.stroke();}
  for(const off of [-.45,-.15]){for(let i=1;i<N;i++){if(i%3===0)continue;const [x,y,r]=pts[i];ctx.fillStyle='#d88a3a';maE(x,y+r*off,s*.04,s*.022);ctx.fill();}}
  for(let i=0;i<N;i+=2){const [x,y,r]=pts[i];ctx.fillStyle='rgba(255,255,255,.35)';maE(x+LX*s*.02,y-r*.7,s*.05,s*.02);ctx.fill();}
  ctx.restore();ctx.strokeStyle='#1a0808';ctx.lineWidth=s*.03;ctx.stroke(P);
  // tail sucker
  const [tx,ty,tr]=pts[0];maBody(tx-s*.02,ty+tr*.3,s*.1,s*.12,'#6a4040',{edge:'#1a0808',lw:s*.015});
  // head: sucker mouth with teeth, eye-dots
  const [hx,hy,hr]=pts[N],grope=Math.sin(t*(angry?8:3)+ph)*.2,open=angry?.6+.4*Math.abs(Math.sin(t*6)):.3;ctx.save();ctx.translate(hx,hy);ctx.rotate(grope-(mv?loop*.3:0));
  maBody(s*.06,0,s*.14,hr*.9,'#6a4446',{edge:'#1a0808',lw:s*.02});
  ctx.fillStyle='#3a0a10';maE(s*.17,0,s*.05,hr*.65*open);ctx.fill();ctx.strokeStyle='#e0c0b0';ctx.lineWidth=s*.01;for(let i=0;i<8;i++){const a=i/8*6.28;ctx.beginPath();ctx.moveTo(s*.17+Math.cos(a)*s*.04,Math.sin(a)*hr*.6*open);ctx.lineTo(s*.17+Math.cos(a)*s*.02,Math.sin(a)*hr*.35*open);ctx.stroke();}
  ctx.fillStyle='#1a0408';for(let i=0;i<4;i++){maE(-s*.02+i*s*.035,-hr*.55,s*.01,s*.01);ctx.fill();}
  ctx.restore();});

// Fire Newt: a newt that lives in the warm springs of the marsh and glows like a coal. Damp orange skin with black
// spots, a wavy crest down its back that flickers at the edge like flame, a belly glowing ember-red that pulses as it
// breathes, a flat head with round black eyes, little splayed hands; the tip of its tail burns; embers and steam rise.
maLook('firenewt',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*12:0,br=.5+.5*Math.sin(t*(angry?5:2.2)+ph),C='#e0803a',CL='#ffc080',CD='#5a1a06',op=ctx.globalCompositeOperation;
  maGround(s*1.0);
  // body as a wavy spine (a newt wriggles from side to side as it walks)
  const N=16,pts=[];for(let i=0;i<=N;i++){const u=i/N,x=-s*1.05+u*s*1.85,y=-s*.22+(u<.25?Math.sin(u*4*Math.PI/2+t*3+ph)*s*.04:0)-Math.sin(u*Math.PI)*s*.04,r=u<.4?s*(.03+u/.4*.15):u<.8?s*.18:s*(.18-(u-.8)/.2*.05);pts.push([x,y+Math.sin(w-u*6)*s*.015,r]);}
  // far legs
  const leg=(hx,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.06:0,c=far?maS(C,-40):C;maLeg(hx,-s*.2,hx+s*.05+sw*s*.06,-s*.1-l,hx+sw*s*.15+s*.06,-l,s*.06,c);for(let i=0;i<4;i++){ctx.strokeStyle=c;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(hx+sw*s*.15+s*.06,-l);ctx.lineTo(hx+sw*s*.15+s*(.02+i*.035),-l+s*.015);ctx.stroke();}};
  leg(s*.42,Math.PI,true);leg(-s*.25,0,true);
  // the glow under it
  ctx.globalCompositeOperation='lighter';maGlow(s*.1,-s*.1,s*.7,'#ff7020',.25+.2*br);ctx.globalCompositeOperation=op;
  const P=new Path2D();pts.forEach(([x,y,r],i)=>i?P.lineTo(x,y-r):P.moveTo(x,y-r));for(let i=N;i>=0;i--){const [x,y,r]=pts[i];P.lineTo(x,y+r*.8);}P.closePath();
  const g=ctx.createLinearGradient(0,-s*.45,0,-s*.05);g.addColorStop(0,CL);g.addColorStop(.4,C);g.addColorStop(.7,'#b04010');g.addColorStop(.8,`rgb(255,${Math.round(110+60*br)},40)`);g.addColorStop(1,'#c03010');ctx.fillStyle=g;ctx.fill(P);
  ctx.save();ctx.clip(P);const R=seeded(112);for(let i=0;i<14;i++){const k=Math.floor(R()*N),[x,y,r]=pts[k];ctx.fillStyle='#2a0a04';maE(x+(R()-.5)*s*.08,y-r*(.2+R()*.5),s*(.03+R()*.03),s*(.02+R()*.02),R()*3);ctx.fill();}
  ctx.fillStyle='rgba(255,255,255,.35)';for(let i=3;i<N;i+=2){const [x,y,r]=pts[i];maE(x+LX*s*.03,y-r*.75,s*.05,s*.018);ctx.fill();}ctx.restore();
  ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(P);
  // crest along the back, flickering at the edge
  ctx.beginPath();for(let i=2;i<=12;i++){const [x,y,r]=pts[i],h=s*(.05+Math.sin(i/12*Math.PI)*.08)*(1+Math.sin(t*9+i*1.3)*.25);i===2?ctx.moveTo(x,y-r):0;ctx.lineTo(x+s*.03,y-r-h);ctx.lineTo(x+s*.08,y-r);}
  ctx.fillStyle='rgba(255,140,40,.85)';ctx.fill();ctx.strokeStyle='rgba(255,220,120,.9)';ctx.lineWidth=s*.012;ctx.stroke();
  // head
  const [hx,hy]=pts[N];maBody(hx+s*.05,hy-s*.02,s*.2,s*.13,C,{lite:CL,edge:CD,lw:s*.025});
  maEye(hx+s*.07,hy-s*.1,s*.055,'#0a0404',t,{seed:ph,noWhite:true,every:3.6});ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(hx+s*.1,hy+s*.04);ctx.quadraticCurveTo(hx+s*.18,hy+s*.06,hx+s*.24,hy+s*.01);ctx.stroke();
  // burning tail tip
  const [tx,ty]=pts[0];ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const k=((t*2+i/5+ph*.1)%1);ctx.fillStyle=`rgba(255,${Math.round(180-k*120)},40,${(.6*(1-k)).toFixed(3)})`;maE(tx-s*.02+Math.sin(t*7+i)*s*.03,ty-k*s*.35,s*.07*(1-k*.5),s*.1*(1-k*.4));ctx.fill();}maGlow(tx,ty,s*.18,'#ffb040',.7);ctx.globalCompositeOperation=op;
  // embers and a little steam
  for(let i=0;i<4;i++){const k=((t*.7+i/4+ph*.1)%1),x=Math.sin(i*2.7)*s*.5,y=-s*.35-k*s*.8;ctx.fillStyle=`rgba(255,${Math.round(200-k*100)},80,${(.9*(1-k)).toFixed(3)})`;maE(x,y,s*.02,s*.02);ctx.fill();}
  leg(-s*.2,Math.PI,false);leg(s*.46,0,false);});

// Bog Mussel: a giant freshwater mussel that creeps along the bottom of the marsh. A long ridged shell, blue-black at
// the hinge fading to olive-brown at the lip, with growth lines, a few barnacles and a trailing beard of weed; it
// gapes open now and then to show pearly nacre and a soft orange mantle with eye-stalks peeking out, and snaps shut
// when it bites; a fleshy foot pushes it along.
maLook('bogmussel',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,gap=angry?.18+.22*Math.max(0,Math.sin(t*4+ph)):((t*.25+ph)%1<.5?.12*Math.sin(((t*.25+ph)%1)/.5*Math.PI):0),push=mv?Math.max(0,Math.sin(t*4))*s*.06:0,R=seeded(113);
  maGround(s*1.05);
  ctx.save();ctx.translate(push,0);
  // the foot
  if(mv){ctx.fillStyle='#e0a080';ctx.beginPath();ctx.moveTo(s*.2,-s*.1);ctx.quadraticCurveTo(s*.8+push*2,-s*.05,s*.75+push*2,0);ctx.lineTo(s*.2,0);ctx.fill();ctx.strokeStyle='#8a4a30';ctx.lineWidth=s*.015;ctx.stroke();}
  const shell=(top)=>{const S=new Path2D();S.moveTo(-s*.75,-s*.25);S.bezierCurveTo(-s*.7,-s*.65,s*.2,-s*.62,s*.78,-s*.32);S.bezierCurveTo(s*.85,-s*.2,s*.6,-s*.1,s*.2,-s*.12);S.bezierCurveTo(-s*.3,-s*.12,-s*.75,-s*.1,-s*.75,-s*.25);S.closePath();
    const g=ctx.createLinearGradient(-s*.7,-s*.6,s*.5,-s*.1);g.addColorStop(0,top?'#2a3040':'#1a1e28');g.addColorStop(.5,top?'#4a5040':'#30342a');g.addColorStop(1,top?'#8a7a4a':'#5a5030');ctx.fillStyle=g;ctx.fill(S);
    ctx.save();ctx.clip(S);for(let i=1;i<8;i++){ctx.strokeStyle=i%2?'rgba(0,0,0,.3)':'rgba(220,210,170,.18)';ctx.lineWidth=s*.015;ctx.beginPath();ctx.ellipse(-s*.6,-s*.3,s*(.18*i),s*(.06*i),-.05,-.9,.9);ctx.stroke();}
    if(top){ctx.fillStyle='rgba(255,255,255,.28)';maE(-s*.1,-s*.5,s*.45,s*.06,-.08);ctx.fill();maShine(-s*.35+LX*s*.05,-s*.52,s*.07,.6);}ctx.restore();ctx.strokeStyle='#0a0c10';ctx.lineWidth=s*.03;ctx.stroke(S);return S;};
  // lower valve
  ctx.save();ctx.translate(0,-s*.22);ctx.scale(1,-.6);ctx.translate(0,s*.22);shell(false);ctx.restore();
  // opened: nacre and the soft mantle with eye-stalks
  if(gap>.02){ctx.save();ctx.translate(-s*.7,-s*.22);ctx.rotate(-gap);ctx.translate(s*.7,s*.22);
    const g=ctx.createLinearGradient(-s*.5,-s*.4,s*.6,-s*.1);g.addColorStop(0,'#e8f0f8');g.addColorStop(.3,'#d8c8f0');g.addColorStop(.6,'#c8e8e0');g.addColorStop(1,'#f0e0d0');ctx.fillStyle=g;maE(s*.05,-s*.23,s*.7,s*.09);ctx.fill();ctx.restore();
    ctx.fillStyle='#e09070';ctx.beginPath();ctx.moveTo(-s*.5,-s*.2);ctx.quadraticCurveTo(0,-s*.24-gap*s*.6,s*.65,-s*.2);ctx.quadraticCurveTo(0,-s*.16,-s*.5,-s*.2);ctx.fill();ctx.strokeStyle='rgba(120,50,30,.6)';ctx.lineWidth=s*.012;ctx.stroke();
    for(let i=0;i<5;i++){const x=-s*.3+i*s*.2,h=gap*s*(1.1+Math.sin(t*3+i)*.2);ctx.strokeStyle='#d08060';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(x,-s*.22);ctx.lineTo(x+Math.sin(t*2+i)*s*.03,-s*.22-h);ctx.stroke();maBody(x+Math.sin(t*2+i)*s*.03,-s*.22-h,s*.025,s*.025,'#1a2a40',{lite:'#6a9ad0',lw:s*.005});}}
  // upper valve (lifts open)
  ctx.save();ctx.translate(-s*.7,-s*.22);ctx.rotate(-gap);ctx.translate(s*.7,s*.22);shell(true);
  for(const [x,y] of [[-s*.3,-s*.47],[s*.1,-s*.5],[-s*.05,-s*.42]]){maBody(x,y,s*.05,s*.04,'#c8c0a8',{edge:'#5a5440',lw:s*.01});ctx.fillStyle='#3a3428';maE(x,y-s*.01,s*.015,s*.01);ctx.fill();}
  // beard of weed trailing from the hinge
  ctx.strokeStyle='#4a7a2a';ctx.lineWidth=s*.025;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-s*.6+i*s*.05,-s*.4);ctx.quadraticCurveTo(-s*.75,-s*.3+i*s*.03,-s*.9+Math.sin(t*1.5+i)*s*.05,-s*.1+i*s*.03);ctx.stroke();}
  ctx.restore();ctx.restore();});

// Marsh Hag: the old woman of the reeds who should not be followed. Hunched under a ragged shawl of moss and sackcloth
// stuck with reeds, a long crooked nose with a wart, a jutting chin, stringy grey-green hair with a dried fish-bone
// comb, pale eyes glowing teal under heavy brows; one long-nailed hand clutching a crooked staff of bog-oak hung with a
// glowing marsh-light lantern and a bundle of herbs; a fat toad squats on her shoulder and blinks; her hem drips.
maLook('marshhag',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*4.5):0,bob=mv?Math.abs(st)*s*.04:0,sway=Math.sin(t*1.1+ph)*.04+(mv?st*.04:0),glow=.6+.4*Math.sin(t*(angry?6:2.2)+ph),op=ctx.globalCompositeOperation,R=seeded(114);
  maGround(s*1.1);
  ctx.save();ctx.translate(0,-bob);ctx.rotate(sway);
  // the staff (behind her near hand) with its lantern
  const sx=s*.85,sy=-s*.0;ctx.save();ctx.translate(sx,sy);ctx.rotate(-.08+(angry?Math.sin(t*3)*.12:0));
  ctx.strokeStyle='#2a1a0a';ctx.lineWidth=s*.1;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-s*.05,-s*1.2,s*.05,-s*2.2);ctx.quadraticCurveTo(s*.2,-s*2.45,s*.38,-s*2.3);ctx.stroke();ctx.strokeStyle='#5a3a1a';ctx.lineWidth=s*.065;ctx.stroke();
  ctx.strokeStyle='rgba(200,160,110,.35)';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(-s*.02,-s*.2);ctx.quadraticCurveTo(-s*.06,-s*1.2,s*.03,-s*2.1);ctx.stroke();
  // herbs tied on
  ctx.strokeStyle='#6a8a3a';ctx.lineWidth=s*.02;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-s*.02,-s*1.75);ctx.lineTo(-s*.15+i*s*.05,-s*1.45+Math.sin(t+i)*s*.02);ctx.stroke();}ctx.strokeStyle='#8a2a1a';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(-s*.08,-s*1.76);ctx.lineTo(s*.06,-s*1.74);ctx.stroke();
  // the lantern swinging on a cord
  const lx=s*.38+Math.sin(t*1.8+ph)*s*.06,ly=-s*1.95;ctx.strokeStyle='#3a2a1a';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(s*.38,-s*2.3);ctx.lineTo(lx,ly-s*.12);ctx.stroke();
  ctx.globalCompositeOperation='lighter';maGlow(lx,ly,s*.75,'#70e0c0',.3*glow+.1);ctx.globalCompositeOperation=op;
  ctx.fillStyle='#2a2a20';ctx.beginPath();ctx.moveTo(lx-s*.1,ly-s*.1);ctx.lineTo(lx+s*.1,ly-s*.1);ctx.lineTo(lx+s*.12,ly+s*.14);ctx.lineTo(lx-s*.12,ly+s*.14);ctx.closePath();ctx.fill();
  ctx.fillStyle=`rgba(${Math.round(150+80*glow)},255,${Math.round(200+40*glow)},.9)`;ctx.beginPath();ctx.moveTo(lx-s*.07,ly-s*.06);ctx.lineTo(lx+s*.07,ly-s*.06);ctx.lineTo(lx+s*.085,ly+s*.1);ctx.lineTo(lx-s*.085,ly+s*.1);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#1a1a14';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(lx,ly-s*.08);ctx.lineTo(lx,ly+s*.12);ctx.stroke();ctx.restore();
  // the body: a hunched cone of shawl and skirts
  const B=new Path2D();B.moveTo(-s*.7,-s*.02);B.bezierCurveTo(-s*.75,-s*.9,-s*.55,-s*1.6,-s*.1,-s*1.75);B.bezierCurveTo(s*.35,-s*1.85,s*.65,-s*1.4,s*.55,-s*.9);B.bezierCurveTo(s*.6,-s*.5,s*.72,-s*.2,s*.65,-s*.02);
  for(let i=0;i<=10;i++){const x=s*.65-i*s*.135;B.lineTo(x,(i%2?s*.03:-s*.05)+Math.sin(t*2+i)*s*.01);}B.closePath();
  maFillP(B,0,-s*.9,s*.9,'#4a5a3a','#7a8a5a','#141c0e');ctx.save();ctx.clip(B);
  // patches, sackcloth weave and moss
  ctx.fillStyle='rgba(120,100,70,.55)';ctx.fillRect(-s*.45,-s*.75,s*.3,s*.25);ctx.strokeStyle='rgba(40,30,20,.6)';ctx.lineWidth=s*.012;ctx.setLineDash([s*.03,s*.02]);ctx.strokeRect(-s*.45,-s*.75,s*.3,s*.25);ctx.setLineDash([]);
  for(let i=0;i<16;i++){ctx.strokeStyle='rgba(20,28,12,.35)';ctx.lineWidth=s*.012;const x=-s*.7+i*s*.09;ctx.beginPath();ctx.moveTo(x,-s*1.6);ctx.quadraticCurveTo(x+s*.05,-s*.8,x-s*.02,0);ctx.stroke();}
  for(let i=0;i<20;i++){ctx.fillStyle=R()<.5?'rgba(110,160,60,.55)':'rgba(60,100,30,.5)';maE((R()-.5)*s*1.2,-s*(.9+R()*.8),s*.05,s*.03);ctx.fill();}
  ctx.fillStyle='rgba(5,10,2,.35)';maE(LX<0?s*.45:-s*.45,-s*.8,s*.3,s*.9);ctx.fill();ctx.restore();ctx.strokeStyle='#0e140a';ctx.lineWidth=s*.035;ctx.stroke(B);
  // reeds stuck in the shawl
  for(const [x,a] of [[-s*.4,-.4],[-s*.25,-.2]]){ctx.strokeStyle='#8a9a4a';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(x,-s*1.4);ctx.lineTo(x+Math.sin(a)*s*.5,-s*1.4-Math.cos(a)*s*.5);ctx.stroke();}
  // the drip at her hem
  for(let i=0;i<3;i++){const k=((t*.8+i/3+ph*.1)%1),x=-s*.5+i*s*.5;ctx.fillStyle=`rgba(120,160,120,${(.7*(1-k)).toFixed(3)})`;maE(x,-s*.0+k*s*.06,s*.02,s*.03);ctx.fill();}
  // head under the hood
  const hx=s*.3,hy=-s*1.62;
  // hair
  ctx.strokeStyle='#8a9a7a';ctx.lineWidth=s*.025;for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(hx-s*.15+i*s*.03,hy-s*.12);ctx.quadraticCurveTo(hx-s*.25+i*s*.02,hy+s*.15,hx-s*.25+i*s*.03+Math.sin(t*1.5+i)*s*.03,hy+s*.35);ctx.stroke();}
  // face
  const F=new Path2D();F.moveTo(hx-s*.1,hy-s*.15);F.quadraticCurveTo(hx+s*.12,hy-s*.2,hx+s*.18,hy-s*.05);F.lineTo(hx+s*.42,hy+s*.08);F.lineTo(hx+s*.2,hy+s*.06);F.quadraticCurveTo(hx+s*.25,hy+s*.2,hx+s*.22,hy+s*.28);F.quadraticCurveTo(hx+s*.05,hy+s*.24,hx-s*.08,hy+s*.12);F.closePath();
  maFillP(F,hx+s*.1,hy,s*.25,'#a8b088','#d8e0b8','#4a5a3a');ctx.strokeStyle='#2a3020';ctx.lineWidth=s*.02;ctx.stroke(F);
  maBody(hx+s*.33,hy+s*.04,s*.025,s*.022,'#7a8a5a',{lw:s*.006});
  ctx.strokeStyle='rgba(40,50,30,.6)';ctx.lineWidth=s*.012;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(hx+s*.0,hy+s*(.12+i*.04));ctx.quadraticCurveTo(hx+s*.08,hy+s*(.1+i*.04),hx+s*.15,hy+s*(.13+i*.04));ctx.stroke();}
  ctx.strokeStyle='#1a1e14';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(hx+s*.1,hy+s*.18);ctx.quadraticCurveTo(hx+s*.17,hy+s*(angry?.14:.2),hx+s*.2,hy+s*.17);ctx.stroke();
  if(angry){ctx.fillStyle='#e8e0b0';ctx.fillRect(hx+s*.13,hy+s*.17,s*.02,s*.03);}
  ctx.strokeStyle='#2a3020';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(hx+s*.0,hy-s*(angry?.06:.09));ctx.lineTo(hx+s*.16,hy-s*(angry?.02:.07));ctx.stroke();
  ctx.globalCompositeOperation='lighter';maGlow(hx+s*.09,hy-s*.02,s*.12,'#60f0d0',.5*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#d0fff0';maE(hx+s*.09,hy-s*.02,s*.03,s*.02);ctx.fill();
  // hood
  const Hd=new Path2D();Hd.moveTo(hx-s*.4,hy+s*.2);Hd.bezierCurveTo(hx-s*.45,hy-s*.35,hx+s*.0,hy-s*.42,hx+s*.22,hy-s*.15);Hd.quadraticCurveTo(hx+s*.0,hy-s*.25,hx-s*.12,hy-s*.12);Hd.quadraticCurveTo(hx-s*.2,hy+s*.05,hx-s*.15,hy+s*.25);Hd.closePath();maFillP(Hd,hx-s*.1,hy-s*.1,s*.35,'#3a4a2a','#6a7a4a','#101808');ctx.strokeStyle='#0e140a';ctx.lineWidth=s*.025;ctx.stroke(Hd);
  // the toad on her shoulder
  const tx=-s*.15,ty=-s*1.72,tb=Math.max(0,Math.sin(t*2.5+ph))**3;maBody(tx,ty,s*.2,s*.13,'#7a8a3a',{lite:'#b8c070',edge:'#2a300a',lw:s*.02});maBody(tx+s*.12,ty+s*.04,s*.07*(1+tb*.5),s*.05*(1+tb*.5),'#d8d090',{line:false});
  maBody(tx+s*.08,ty-s*.1,s*.06,s*.055,'#7a8a3a',{edge:'#2a300a',lw:s*.015});maEye(tx+s*.09,ty-s*.11,s*.04,'#d8a020',t,{seed:ph+2,lid:'#2a300a',every:3.1});
  // her hand on the staff
  ctx.save();ctx.translate(sx,sy);ctx.rotate(-.08+(angry?Math.sin(t*3)*.12:0));maBody(-s*.03,-s*1.15,s*.1,s*.09,'#a8b088',{edge:'#2a3020',lw:s*.015});ctx.strokeStyle='#2a3020';ctx.lineWidth=s*.02;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(s*.04,-s*1.2+i*s*.05);ctx.lineTo(s*.1,-s*1.18+i*s*.05);ctx.stroke();}ctx.restore();
  // the arm of shawl reaching to the staff
  ctx.beginPath();ctx.moveTo(s*.35,-s*1.35);ctx.quadraticCurveTo(s*.7,-s*1.3,s*.78,-s*1.15);ctx.lineTo(s*.72,-s*1.05);ctx.quadraticCurveTo(s*.55,-s*1.15,s*.35,-s*1.1);ctx.closePath();maFillLit(s*.55,-s*1.2,s*.25,'#4a5a3a','#7a8a5a','#141c0e');ctx.strokeStyle='#0e140a';ctx.lineWidth=s*.02;ctx.stroke();
  ctx.restore();});

/* =============== Mistfall Vale =============== */

// Mistwisp: a little knot of valley fog that has decided to be someone. Soft overlapping puffs of cool white mist, blue
// in the hollows, that roll and change shape; a sleepy face that drifts in the fog; tendrils trailing beneath, and
// beads of dew that gather and drip from it.
maLook('mistwisp',.75,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.3+Math.sin(t*1.4+ph)*s*.12;
  let g=ctx.createRadialGradient(0,0,0,0,0,s*.9);g.addColorStop(0,'rgba(200,220,235,.3)');g.addColorStop(1,'rgba(200,220,235,0)');ctx.fillStyle=g;maE(0,0,s*.9,s*.25);ctx.fill();
  // trailing tendrils
  for(let i=0;i<5;i++){const x0=(i-2)*s*.15,k=Math.sin(t*1.5+i+ph);ctx.strokeStyle=`rgba(220,232,245,${(.45-i%2*.15).toFixed(2)})`;ctx.lineWidth=s*(.08-Math.abs(i-2)*.015);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,fy+s*.25);ctx.quadraticCurveTo(x0+k*s*.15-(mv?s*.2:0),fy+s*.6,x0-k*s*.1-(mv?s*.45:0),fy+s*(.95+Math.abs(i-2)*.05));ctx.stroke();}
  // puffs, back to front
  const puffs=[[-.35,-.05,.3],[.3,-.08,.32],[0,-.25,.36],[-.2,.12,.3],[.25,.14,.28],[0,.05,.38]];
  puffs.forEach(([x,y,r],i)=>{const wob=Math.sin(t*1.7+i*1.3+ph)*s*.03,px=x*s+wob-(mv?y*s*.2:0),py=fy+y*s+Math.cos(t*1.3+i)*s*.02,rr=r*s*(1+Math.sin(t*2+i)*.04);
    const pg=ctx.createRadialGradient(px+LX*rr*.35,py-rr*.4,rr*.1,px,py,rr);pg.addColorStop(0,'rgba(255,255,255,.95)');pg.addColorStop(.55,'rgba(225,236,246,.85)');pg.addColorStop(1,'rgba(150,180,210,.55)');ctx.fillStyle=pg;maE(px,py,rr,rr*.9);ctx.fill();});
  // the face
  const ey=fy+s*.02,sleepy=!angry&&((t*.15+ph)%1)<.6;for(const ex of [-s*.06,s*.14]){ctx.strokeStyle='#5a7088';ctx.fillStyle='#4a6078';ctx.lineWidth=s*.025;ctx.lineCap='round';
    if(sleepy){ctx.beginPath();ctx.arc(ex,ey-s*.01,s*.04,.3,Math.PI-.3);ctx.stroke();}else{maE(ex,ey,s*.035,angry?s*.025:s*.05);ctx.fill();ctx.fillStyle='#fff';maE(ex-s*.01,ey-s*.02,s*.01,s*.01);ctx.fill();}}
  if(angry){ctx.strokeStyle='#4a6078';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(-s*.12,ey-s*.08);ctx.lineTo(-s*.01,ey-s*.05);ctx.moveTo(s*.2,ey-s*.08);ctx.lineTo(s*.09,ey-s*.05);ctx.stroke();}
  ctx.fillStyle='rgba(170,190,220,.45)';maE(-s*.14,ey+s*.08,s*.05,s*.025);ctx.fill();maE(s*.23,ey+s*.08,s*.05,s*.025);ctx.fill();
  ctx.strokeStyle='#5a7088';ctx.lineWidth=s*.018;ctx.beginPath();if(angry)ctx.arc(s*.04,ey+s*.14,s*.035,Math.PI+.4,-.4);else ctx.arc(s*.04,ey+s*.08,s*.03,.4,Math.PI-.4);ctx.stroke();
  // dew beads that gather and fall
  for(let i=0;i<4;i++){const k=((t*.5+i/4+ph*.1)%1),x=(i-1.5)*s*.2,y0=fy+s*.35;const y=k<.4?y0:y0+(k-.4)/.6*(-y0);const r=s*(k<.4?.015+k*.05:.035);
    ctx.fillStyle='rgba(200,230,255,.85)';maE(x,y,r,r*1.2);ctx.fill();ctx.fillStyle='rgba(255,255,255,.9)';maE(x-r*.3,y-r*.4,r*.35,r*.3);ctx.fill();}});

// Reedfrog: a slender green tree frog of the vale reeds. Smooth glossy skin, leaf-green above with a cream-gold stripe
// along its side and a pale belly, long folded legs with orange flanks, round sticky toe pads; big red-gold eyes with
// dark slit pupils; a throat sac that swells into a shining bubble when it calls. It leaps in long arcs.
maLook('reedfrog',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,hop=mv?(t*4.5+ph)%(Math.PI*2):0,air=mv?Math.max(0,Math.sin(hop)):0,lift=air*s*.55,C='#5aa070',CL='#a8e0a0',CD='#16381e',call=Math.max(0,Math.sin(t*1.3+ph))**6;
  maGround(s*(.85-air*.3));
  ctx.save();ctx.translate(0,-lift);ctx.rotate(mv?(air-.4)*-.25:0);
  // hind leg: thigh, shin folded back, long foot with toe pads (stretched out in the air)
  const hind=(far)=>{const c=far?maS(C,-35):C,ext=air;ctx.save();if(far)ctx.translate(s*.06,-s*.03);
    const hx=-s*.35,hy=-s*.3,kx=hx+s*(.25+ext*-.45),ky=-s*.12+ext*s*.1,ax=hx-s*(.15+ext*.55),ay=-s*.05+ext*s*.2,fx=ax+s*(.3-ext*.6),fy=ay+s*.03;
    maLeg(hx,hy,kx,ky,ax,ay,s*.11,c);ctx.strokeStyle=far?'#a8501a':'#e07a2a';ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(hx+s*.02,hy+s*.06);ctx.lineTo(kx,ky+s*.02);ctx.stroke();
    ctx.strokeStyle=c;ctx.lineWidth=s*.05;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(fx,fy);ctx.stroke();for(let i=0;i<3;i++){const tx=fx+s*(.02+i*.03),ty=fy+s*(-.04+i*.04);ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(fx,fy);ctx.lineTo(tx,ty);ctx.stroke();maBody(tx,ty,s*.022,s*.022,'#d8e8a0',{lw:s*.005});}ctx.restore();};
  hind(true);
  // front arm far
  const arm=(far)=>{const c=far?maS(C,-35):C,x=s*.28+(far?s*.06:0);maLeg(x,-s*.3,x+s*.08,-s*.15,x+s*.05,0,s*.06,c);for(let i=0;i<3;i++){const tx=x+s*(.0+i*.05),ty=s*.0;maBody(tx,ty,s*.022,s*.02,'#d8e8a0',{lw:s*.005});}};
  arm(true);
  // body
  const B=new Path2D();B.moveTo(-s*.5,-s*.25);B.bezierCurveTo(-s*.55,-s*.55,-s*.1,-s*.68,s*.25,-s*.62);B.bezierCurveTo(s*.5,-s*.6,s*.62,-s*.45,s*.6,-s*.32);B.bezierCurveTo(s*.55,-s*.18,s*.2,-s*.12,-s*.15,-s*.12);B.quadraticCurveTo(-s*.45,-s*.12,-s*.5,-s*.25);B.closePath();
  maFillP(B,0,-s*.4,s*.6,C,CL,CD);ctx.save();ctx.clip(B);
  const bg=ctx.createLinearGradient(0,-s*.3,0,-s*.1);bg.addColorStop(0,'rgba(240,240,200,0)');bg.addColorStop(1,'rgba(240,240,200,.9)');ctx.fillStyle=bg;ctx.fillRect(-s*.6,-s*.32,s*1.3,s*.25);
  ctx.strokeStyle='#f0e0a0';ctx.lineWidth=s*.035;ctx.beginPath();ctx.moveTo(-s*.45,-s*.3);ctx.quadraticCurveTo(0,-s*.42,s*.45,-s*.4);ctx.stroke();ctx.strokeStyle='rgba(20,50,20,.5)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(-s*.45,-s*.33);ctx.quadraticCurveTo(0,-s*.45,s*.45,-s*.43);ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.4)';maE(LX*s*.1-s*.05,-s*.58,s*.3,s*.04,-.05);ctx.fill();maShine(LX*s*.05+s*.1,-s*.6,s*.06,.8);ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(B);
  // throat sac when it calls
  if(call>.05){const r=s*.08+call*s*.16;const g2=ctx.createRadialGradient(s*.45-r*.3,-s*.2-r*.3,r*.1,s*.45,-s*.2,r);g2.addColorStop(0,'rgba(255,255,240,.95)');g2.addColorStop(1,'rgba(220,220,170,.75)');ctx.fillStyle=g2;maE(s*.45,-s*.18,r,r*.85);ctx.fill();ctx.strokeStyle='rgba(100,110,60,.6)';ctx.lineWidth=s*.01;ctx.stroke();}
  // mouth line
  ctx.strokeStyle=CD;ctx.lineWidth=s*.018;ctx.beginPath();ctx.moveTo(s*.6,-s*.36);ctx.quadraticCurveTo(s*.45,-s*.3,s*.3,-s*.34);ctx.stroke();ctx.fillStyle=CD;maE(s*.57,-s*.46,s*.012,s*.008);ctx.fill();
  // the big eye
  maBody(s*.36,-s*.58,s*.12,s*.11,C,{edge:CD,lw:s*.02,lite:CL});maEye(s*.37,-s*.6,s*.09,angry?'#e0301a':'#d8701a',t,{seed:ph,slit:false,noWhite:true,every:4.2});ctx.fillStyle='#0a0404';maE(s*.385,-s*.595,s*.055,s*.022);ctx.fill();
  hind(false);arm(false);
  ctx.restore();});

// Vale Stag: a red deer stag of the misty vale. A lean, deep-chested body on long slender legs with neat dark hooves,
// a warm fawn coat paling to cream on the belly and rump with a white tail patch, a darker shaggy mane at the throat;
// a proud head with big ears, a dark wet nose, a gentle dark eye; branching antlers with velvet tips and a strand of
// moss hanging from them. It stands alert, flicks an ear, and bounds when it runs.
maLook('valestag',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*10:0,bob=mv?Math.abs(Math.sin(run))*s*.08:0,br=Math.sin(t*1.6+ph),C='#b89470',CL='#e8d0a8',CD='#3a2414';
  maGround(s*1.1);
  const leg=(hx,p,far,back)=>{const sw=mv?Math.sin(run+p):0,l=mv?Math.max(0,Math.cos(run+p))*s*.2:0,c=far?maS(C,-40):C,fx=hx+sw*s*.35;
    const kx=hx+(back?-s*.1:s*.04)+sw*s*.15,ky=-s*.65-l*.4,ax=back?kx+s*.08:kx,ay=-s*.3-l*.6;
    ctx.lineCap='round';ctx.strokeStyle=maS(c,-60);ctx.lineWidth=s*.15;ctx.beginPath();ctx.moveTo(hx,-s*1.05+bob);ctx.lineTo(kx,ky);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.11;ctx.stroke();
    ctx.strokeStyle=maS(c,-60);ctx.lineWidth=s*.07;ctx.beginPath();ctx.moveTo(kx,ky);ctx.lineTo(ax,ay);ctx.lineTo(fx,-l-s*.04);ctx.stroke();ctx.strokeStyle=maS(c,-10);ctx.lineWidth=s*.045;ctx.stroke();
    ctx.fillStyle='#1a1008';ctx.beginPath();ctx.moveTo(fx-s*.04,-l-s*.06);ctx.lineTo(fx+s*.05,-l-s*.06);ctx.lineTo(fx+s*.06,-l);ctx.lineTo(fx-s*.04,-l);ctx.fill();};
  leg(s*.5,Math.PI,true,false);leg(-s*.55,0,true,true);
  ctx.save();ctx.translate(0,-bob);
  // tail with white patch
  ctx.fillStyle='#f4ecdc';maE(-s*.78,-s*1.1,s*.1,s*.15);ctx.fill();maBody(-s*.82,-s*1.15,s*.05,s*.09,'#4a3020',{lw:s*.01,rot:.3+Math.sin(t*4+ph)*.15});
  const B=new Path2D();B.moveTo(-s*.82,-s*1.15);B.bezierCurveTo(-s*.75,-s*1.4,s*.0,-s*1.35,s*.45,-s*1.38);B.bezierCurveTo(s*.75,-s*1.4,s*.8,-s*1.0,s*.65,-s*.85);B.bezierCurveTo(s*.4,-s*.75,s*.05,-s*.85,-s*.3,-s*.85);B.bezierCurveTo(-s*.65,-s*.85,-s*.85,-s*.95,-s*.82,-s*1.15);B.closePath();
  ctx.save();ctx.translate(0,-s*1.1);ctx.scale(1,1+br*.02);ctx.translate(0,s*1.1);
  maFillP(B,0,-s*1.1,s*.8,C,CL,CD);ctx.save();ctx.clip(B);
  const bg=ctx.createLinearGradient(0,-s*1.0,0,-s*.8);bg.addColorStop(0,'rgba(245,235,215,0)');bg.addColorStop(1,'rgba(245,235,215,.85)');ctx.fillStyle=bg;ctx.fillRect(-s,-s*1.0,s*2,s*.25);
  ctx.fillStyle='rgba(90,50,20,.3)';maE(0,-s*1.36,s*.8,s*.08);ctx.fill();maStrands(0,-s*1.1,s*.75,s*.2,C,70,s*.07,92);ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.03;ctx.stroke(B);ctx.restore();
  // neck and mane
  const N=new Path2D();N.moveTo(s*.4,-s*1.35);N.quadraticCurveTo(s*.55,-s*1.65,s*.7,-s*1.8);N.lineTo(s*.93,-s*1.68);N.quadraticCurveTo(s*.85,-s*1.4,s*.75,-s*1.0);N.closePath();maFillP(N,s*.65,-s*1.5,s*.45,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(N);
  maFur(s*.72,-s*1.35,s*.12,s*.3,'#8a6a48',10,s*.1,-.4,2.0);
  // head
  const hx=s*.86,hy=-s*1.82,look=angry?.25:mv?.1:Math.sin(t*.5+ph)*.08;ctx.save();ctx.translate(hx,hy);ctx.rotate(look);
  // antlers
  const ant=(far)=>{const c=far?'#6a5038':'#a08058',sw=far?-s*.1:0;ctx.save();ctx.scale(.78,.72);ctx.strokeStyle=CD;ctx.lineCap='round';const tines=[[0,0,-s*.1,-s*.35],[-s*.1,-s*.35,-s*.25,-s*.7],[-s*.25,-s*.7,-s*.35,-s*1.0],[-s*.06,-s*.2,s*.12,-s*.35],[-s*.15,-s*.5,s*.02,-s*.68],[-s*.28,-s*.82,-s*.1,-s*.98],[-s*.32,-s*.88,-s*.5,-s*1.05]];
    for(const w of [s*.06,s*.04]){ctx.strokeStyle=w>s*.05?CD:c;ctx.lineWidth=w;for(const [x0,y0,x1,y1] of tines){ctx.beginPath();ctx.moveTo(x0+sw,y0-s*.12);ctx.lineTo(x1+sw,y1-s*.12);ctx.stroke();}}
    if(!far){ctx.strokeStyle='#5a8a3a';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(-s*.25,-s*.82);ctx.quadraticCurveTo(-s*.32,-s*.6+Math.sin(t*1.4)*s*.03,-s*.28,-s*.45);ctx.stroke();for(let i=0;i<3;i++){ctx.fillStyle='#6aa040';maE(-s*.3,-s*.75+i*s*.1,s*.025,s*.015);ctx.fill();}}ctx.restore();};
  ant(true);
  // ears
  for(const [k,c] of [[0,maS(C,-30)],[1,C]]){const fl=((t*.4+ph+k)%3)<.15?.4:0;ctx.save();ctx.translate(-s*.05+k*s*.05,-s*.1);ctx.rotate(-1.0-k*.2-fl);maBody(s*.14,0,s*.15,s*.06,c,{edge:CD,lw:s*.012});ctx.fillStyle='rgba(240,220,200,.7)';maE(s*.15,s*.01,s*.1,s*.03);ctx.fill();ctx.restore();}
  const H=new Path2D();H.moveTo(-s*.12,-s*.12);H.quadraticCurveTo(s*.1,-s*.18,s*.35,s*.08);H.quadraticCurveTo(s*.4,s*.18,s*.3,s*.2);H.quadraticCurveTo(s*.05,s*.18,-s*.1,s*.1);H.closePath();maFillP(H,s*.1,0,s*.3,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke(H);
  ctx.fillStyle='#f0e4d0';maE(s*.25,s*.16,s*.08,s*.04,.4);ctx.fill();maBody(s*.35,s*.12,s*.045,s*.04,'#1a1008',{lite:'#6a5a4a',lw:s*.008});
  maEye(s*.05,-s*.03,s*.05,'#2a1408',t,{seed:ph,noWhite:true,every:4.6});ctx.strokeStyle='rgba(40,20,10,.5)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(s*.1,s*.02);ctx.lineTo(s*.22,s*.1);ctx.stroke();
  ant(false);ctx.restore();ctx.restore();
  leg(-s*.52,Math.PI,false,true);leg(s*.52,0,false,false);});

// Lantern Moth: a fat moth of the vale evenings whose belly glows like a lantern. Soft dusky brown wings marbled with
// grey and edged with ember-orange, a big round abdomen of warm light seen through rings of fur, a furry thorax,
// fern-like antennae, dark eyes catching the glow; a spill of sparks falls from it, and it pulses brighter when angry.
maLook('lanternmoth',.65,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.5+Math.sin(t*2.5+ph)*s*.15,beat=Math.sin(t*(angry?16:10)+ph),open=.35+.65*(.5+.5*beat),gl=.6+.4*Math.sin(t*(angry?7:2.5)+ph),op=ctx.globalCompositeOperation;
  ctx.globalCompositeOperation='lighter';let g=ctx.createRadialGradient(0,0,0,0,0,s*1.0);g.addColorStop(0,`rgba(255,200,100,${(.25*gl).toFixed(3)})`);g.addColorStop(1,'rgba(255,200,100,0)');ctx.fillStyle=g;maE(0,0,s*1.0,s*.28);ctx.fill();
  maGlow(-s*.2,fy+s*.15,s*1.0,'#ffc060',.3*gl);ctx.globalCompositeOperation=op;
  ctx.save();ctx.translate(0,fy);ctx.rotate(mv?.12:Math.sin(t*.9+ph)*.05);
  const wing=(far)=>{ctx.save();ctx.scale(1,far?open*.7:open);const c=far?'#4a3a30':'#7a6050';const W=new Path2D();W.moveTo(0,0);W.bezierCurveTo(-s*.25,-s*.55,s*.3,-s*.95,s*.65,-s*.8);W.bezierCurveTo(s*.75,-s*.45,s*.4,-s*.15,0,0);W.moveTo(-s*.05,0);W.bezierCurveTo(-s*.45,-s*.25,-s*.7,-s*.6,-s*.5,-s*.7);W.bezierCurveTo(-s*.25,-s*.65,-s*.1,-s*.3,-s*.05,0);
    maFillP(W,s*.1,-s*.45,s*.6,c,maS(c,40),maS(c,-40));ctx.save();ctx.clip(W);for(let i=0;i<14;i++){ctx.fillStyle=i%2?'rgba(200,190,170,.3)':'rgba(30,20,15,.35)';maE(s*(-.4+((i*37)%100)/100),-s*(.2+((i*53)%70)/100),s*.08,s*.04,i);ctx.fill();}
    ctx.strokeStyle='rgba(255,140,40,.85)';ctx.lineWidth=s*.05;ctx.stroke(W);ctx.restore();ctx.strokeStyle='#2a1a10';ctx.lineWidth=s*.015;ctx.stroke(W);
    if(!far){maE(s*.4,-s*.6,s*.07,s*.06);ctx.fillStyle='#2a1a10';ctx.fill();maE(s*.4,-s*.6,s*.04,s*.035);ctx.fillStyle='#e8a040';ctx.fill();}ctx.restore();};
  wing(true);
  // the lantern abdomen
  ctx.save();ctx.translate(-s*.25,s*.12);ctx.rotate(.4);
  g=ctx.createRadialGradient(-s*.05,0,s*.02,0,0,s*.3);g.addColorStop(0,'#fffbe0');g.addColorStop(.5,`rgb(255,${Math.round(200+30*gl)},90)`);g.addColorStop(1,'#c87020');ctx.fillStyle=g;maE(0,0,s*.32,s*.24);ctx.fill();
  ctx.strokeStyle='rgba(90,50,20,.55)';ctx.lineWidth=s*.025;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.ellipse(i*s*.1,0,s*.03,s*.23-Math.abs(i)*s*.04,0,0,7);ctx.stroke();}
  ctx.globalCompositeOperation='lighter';maGlow(0,0,s*.4,'#ffd080',.5*gl);ctx.globalCompositeOperation=op;ctx.strokeStyle='#5a3010';ctx.lineWidth=s*.015;maE(0,0,s*.32,s*.24);ctx.stroke();ctx.restore();
  // thorax and head
  maBody(s*.12,-s*.02,s*.18,s*.16,'#8a7058',{lite:'#c8b090',edge:'#2a1a10',lw:s*.02});maFur(s*.12,-s*.02,s*.18,s*.16,'#a08868',16,s*.06,0,Math.PI*2);
  maBody(s*.3,-s*.05,s*.1,s*.1,'#6a5040',{edge:'#2a1a10',lw:s*.015});ctx.fillStyle='#0a0604';maE(s*.35,-s*.06,s*.045,s*.05);ctx.fill();ctx.fillStyle=`rgba(255,200,120,${(.6+.4*gl).toFixed(2)})`;maE(s*.33,-s*.08,s*.015,s*.012);ctx.fill();
  for(const k of [0,1]){ctx.save();ctx.translate(s*.32,-s*.13);ctx.rotate(-1.1-k*.35+Math.sin(t*2+k+ph)*.08);ctx.strokeStyle=k?'#6a5040':'#3a2a20';ctx.lineWidth=s*.014;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.35,0);ctx.stroke();ctx.lineWidth=s*.008;for(let i=1;i<7;i++){ctx.beginPath();ctx.moveTo(i*s*.05,0);ctx.lineTo(i*s*.05+s*.02,-s*.05+i*s*.005);ctx.moveTo(i*s*.05,0);ctx.lineTo(i*s*.05+s*.02,s*.04-i*s*.004);ctx.stroke();}ctx.restore();}
  wing(false);
  ctx.restore();
  // falling sparks
  ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const k=((t*.8+i/5+ph*.1)%1),x=-s*.3+Math.sin(i*2.1+t)*s*.2,y=fy+s*.3+k*(-fy-s*.3);ctx.fillStyle=`rgba(255,${Math.round(220-k*80)},90,${(.9*(1-k)).toFixed(3)})`;maE(x,y,s*.025,s*.025);ctx.fill();}ctx.globalCompositeOperation=op;});

// Mother of Mists: the spirit of the vale's fog, tall and sorrowful. A veiled figure of mist: a hood and a long gown
// that thin into drifting fog at the hem, wide sleeves trailing streamers, pale hands cupping a small cold light; a
// pale face half hidden by the veil with eyes of soft blue light; a circlet of dewdrops that glints; wisps of fog
// orbit her slowly and the ground beneath her mists over. When angered her eyes blaze and the fog roils.
maLook('mistmother',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*.35+Math.sin(t*1.1+ph)*s*.08,glow=.6+.4*Math.sin(t*(angry?5:1.6)+ph),op=ctx.globalCompositeOperation;
  // mist pooling on the ground
  for(let i=0;i<7;i++){const a=i*.9+t*.15,x=Math.cos(a)*s*.9,r=s*(.35+Math.sin(t*.7+i)*.06);const g=ctx.createRadialGradient(x,0,0,x,0,r);g.addColorStop(0,'rgba(220,230,245,.45)');g.addColorStop(1,'rgba(220,230,245,0)');ctx.fillStyle=g;maE(x,-s*.02,r*1.4,r*.4);ctx.fill();}
  // orbiting wisps (behind)
  const wisp=(i,front)=>{const a=t*.5+i*2.094+ph,f=Math.sin(a)>0;if(f!==front)return;const x=Math.cos(a)*s*1.05,y=fy-s*1.4+Math.sin(a)*s*.25+Math.sin(t+i)*s*.2;ctx.globalCompositeOperation='lighter';maGlow(x,y,s*.25,'#c0d8f0',.35);ctx.globalCompositeOperation=op;
    for(let j=0;j<5;j++){const u=j/5;ctx.fillStyle=`rgba(230,240,250,${(.5*(1-u)).toFixed(3)})`;maE(x-Math.sin(a)*u*s*.4,y+Math.cos(a)*u*s*.1,s*.1*(1-u*.6),s*.08*(1-u*.6));ctx.fill();}};
  for(let i=0;i<3;i++)wisp(i,false);
  ctx.save();ctx.translate(0,fy);
  // the gown: tall, flaring, fading into fog at the hem
  const G=new Path2D();G.moveTo(-s*.25,-s*2.3);G.bezierCurveTo(-s*.5,-s*1.7,-s*.6,-s*.9,-s*.95,-s*.1);for(let i=0;i<=8;i++){const x=-s*.95+i*s*.24,y=-s*.1+Math.sin(t*1.5+i*1.3)*s*.1+(i%2)*s*.12;G.lineTo(x,y);}G.bezierCurveTo(s*.6,-s*.9,s*.5,-s*1.7,s*.25,-s*2.3);G.closePath();
  let g=ctx.createLinearGradient(0,-s*2.4,0,0);g.addColorStop(0,'rgba(200,215,235,.95)');g.addColorStop(.6,'rgba(170,190,220,.8)');g.addColorStop(1,'rgba(200,215,235,0)');ctx.fillStyle=g;ctx.fill(G);
  ctx.save();ctx.clip(G);ctx.strokeStyle='rgba(120,145,180,.45)';ctx.lineWidth=s*.03;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(i*s*.06,-s*2.2);ctx.bezierCurveTo(i*s*.12,-s*1.5,i*s*.22+Math.sin(t+i)*s*.05,-s*.8,i*s*.3+Math.sin(t*1.3+i)*s*.08,0);ctx.stroke();}
  ctx.fillStyle='rgba(255,255,255,.25)';maE(LX*s*.2,-s*1.6,s*.15,s*.6);ctx.fill();ctx.restore();
  // fog rising from the hem
  for(let i=0;i<6;i++){const k=((t*.3+i/6+ph*.1)%1),x=(i-2.5)*s*.3+Math.sin(t+i)*s*.05,y=-s*.15-k*s*.5;ctx.fillStyle=`rgba(230,238,250,${(.4*(1-k)).toFixed(3)})`;maE(x,y,s*.15*(1+k),s*.1*(1+k));ctx.fill();}
  // sleeves and hands cupping a light
  const sl=Math.sin(t*1.2+ph)*s*.05,hy=-s*1.45;for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(k*s*.28,-s*2.0);ctx.quadraticCurveTo(k*s*.65,-s*1.6,k*s*.15,hy+s*.05);ctx.quadraticCurveTo(k*s*.5,hy+s*.4+sl,k*s*.75,hy+s*.85+sl*2);ctx.quadraticCurveTo(k*s*.55,-s*1.55,k*s*.25,-s*1.85);ctx.closePath();
    ctx.fillStyle=k<0?'rgba(170,190,220,.85)':'rgba(200,215,235,.9)';ctx.fill();ctx.strokeStyle='rgba(110,135,170,.6)';ctx.lineWidth=s*.015;ctx.stroke();}
  ctx.globalCompositeOperation='lighter';maGlow(s*.05,hy-s*.05,s*.5,'#a8d8ff',.4*glow+.2);ctx.globalCompositeOperation=op;
  maBody(s*.05,hy-s*.05,s*.09,s*.09,'#e8f6ff',{line:false,lite:'#ffffff'});for(const k of [-1,1])maBody(s*.05+k*s*.1,hy,s*.07,s*.05,'#e8eef6',{edge:'#8aa0c0',lw:s*.01,rot:k*.5});
  // hood and face
  const fx=s*.05,ffy=-s*2.35;const Hd=new Path2D();Hd.moveTo(fx-s*.35,ffy+s*.35);Hd.bezierCurveTo(fx-s*.45,ffy-s*.35,fx+s*.4,ffy-s*.4,fx+s*.35,ffy+s*.35);Hd.quadraticCurveTo(fx,ffy+s*.25,fx-s*.35,ffy+s*.35);Hd.closePath();
  g=ctx.createLinearGradient(0,ffy-s*.4,0,ffy+s*.35);g.addColorStop(0,'rgba(215,228,245,.98)');g.addColorStop(1,'rgba(160,180,210,.9)');ctx.fillStyle=g;ctx.fill(Hd);ctx.strokeStyle='rgba(110,135,170,.7)';ctx.lineWidth=s*.02;ctx.stroke(Hd);
  ctx.fillStyle='rgba(40,55,80,.65)';maE(fx+s*.02,ffy+s*.05,s*.22,s*.25);ctx.fill();
  const face=ctx.createRadialGradient(fx,ffy,s*.02,fx,ffy+s*.05,s*.2);face.addColorStop(0,'#f4f8ff');face.addColorStop(1,'#a8b8d0');ctx.fillStyle=face;maE(fx+s*.03,ffy+s*.06,s*.15,s*.2);ctx.fill();
  for(const ex of [fx-s*.03,fx+s*.1]){ctx.globalCompositeOperation='lighter';maGlow(ex,ffy+s*.02,s*.1,angry?'#80c0ff':'#b0d8ff',.6*glow);ctx.globalCompositeOperation=op;ctx.fillStyle=angry?'#e0f4ff':'#5a7aa8';maE(ex,ffy+s*.02,s*.03,angry?s*.02:s*.012);ctx.fill();}
  ctx.strokeStyle='rgba(80,100,140,.7)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(fx,ffy+s*.17);ctx.quadraticCurveTo(fx+s*.04,ffy+s*(angry?.15:.19),fx+s*.08,ffy+s*.17);ctx.stroke();
  // the veil, drawn over the lower face
  ctx.fillStyle='rgba(225,235,248,.55)';ctx.beginPath();ctx.moveTo(fx-s*.14,ffy+s*.08);ctx.quadraticCurveTo(fx+s*.04,ffy+s*.05,fx+s*.2,ffy+s*.08);ctx.lineTo(fx+s*.25,ffy+s*.45);ctx.quadraticCurveTo(fx+s*.04,ffy+s*.5,fx-s*.18,ffy+s*.45);ctx.closePath();ctx.fill();
  // circlet of dewdrops
  for(let i=0;i<7;i++){const a=-2.5+i*.32,x=fx+Math.cos(a)*s*.24,y=ffy-s*.05+Math.sin(a)*s*.14;const tw=Math.max(0,Math.sin(t*2+i*1.4))**8;maBody(x,y,s*.03,s*.035,'#c8e4ff',{lite:'#ffffff',edge:'#6a8ab0',lw:s*.006});if(tw>.2){ctx.fillStyle=`rgba(255,255,255,${tw.toFixed(3)})`;ctx.fillRect(x-s*.06,y-s*.004,s*.12,s*.008);ctx.fillRect(x-s*.004,y-s*.06,s*.008,s*.12);}}
  ctx.restore();
  for(let i=0;i<3;i++)wisp(i,true);});

/* =============== Hollowbrook Glen =============== */

// Moss Newt: a small newt from the mossy stones of the brook. A soft green back that is actually growing moss (little
// tufts and a fern frond), a bright orange belly flecked black, a low wavy crest, a round head with gold eyes; it walks
// with a side-to-side wriggle, and a drop of water rolls off its back now and then.
maLook('mossnewt',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*12:0,C='#5a8a4a',CL='#a8d088',CD='#1a2a10',R=seeded(105);
  maGround(s*.95);
  const N=16,pts=[];for(let i=0;i<=N;i++){const u=i/N,x=-s*1.0+u*s*1.75,y=-s*.2-Math.sin(u*Math.PI)*s*.04,r=u<.4?s*(.025+u/.4*.14):u<.8?s*.165:s*(.165-(u-.8)/.2*.04);pts.push([x,y+Math.sin(w-u*6)*s*.015,r]);}
  const leg=(hx,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.06:0,c=far?maS(C,-40):C;maLeg(hx,-s*.18,hx+s*.05+sw*s*.06,-s*.1-l,hx+sw*s*.15+s*.06,-l,s*.055,c);for(let i=0;i<4;i++){ctx.strokeStyle=c;ctx.lineWidth=s*.018;ctx.beginPath();ctx.moveTo(hx+sw*s*.15+s*.06,-l);ctx.lineTo(hx+sw*s*.15+s*(.02+i*.035),-l+s*.015);ctx.stroke();}};
  leg(s*.4,Math.PI,true);leg(-s*.25,0,true);
  const P=new Path2D();pts.forEach(([x,y,r],i)=>i?P.lineTo(x,y-r):P.moveTo(x,y-r));for(let i=N;i>=0;i--){const [x,y,r]=pts[i];P.lineTo(x,y+r*.8);}P.closePath();
  const g=ctx.createLinearGradient(0,-s*.4,0,-s*.05);g.addColorStop(0,CL);g.addColorStop(.45,C);g.addColorStop(.7,'#3a5a2a');g.addColorStop(.78,'#f08a2a');g.addColorStop(1,'#c05a14');ctx.fillStyle=g;ctx.fill(P);
  ctx.save();ctx.clip(P);for(let i=0;i<10;i++){const k=2+Math.floor(R()*(N-3)),[x,y,r]=pts[k];ctx.fillStyle='#1a1008';maE(x,y+r*.55,s*.015,s*.012);ctx.fill();}
  for(let i=3;i<N;i++){const [x,y,r]=pts[i];ctx.fillStyle=i%2?'rgba(120,170,70,.7)':'rgba(40,70,20,.5)';maE(x,y-r*.6,s*.04,s*.025);ctx.fill();}ctx.fillStyle='rgba(255,255,255,.3)';for(let i=4;i<N;i+=3){const [x,y,r]=pts[i];maE(x+LX*s*.02,y-r*.8,s*.04,s*.014);ctx.fill();}ctx.restore();
  ctx.strokeStyle=CD;ctx.lineWidth=s*.022;ctx.stroke(P);
  // moss tufts and a fern frond on the back
  for(let i=4;i<13;i+=2){const [x,y,r]=pts[i];for(let j=0;j<4;j++){ctx.strokeStyle=j%2?'#7ab040':'#4a8a2a';ctx.lineWidth=s*.02;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x+(j-1.5)*s*.02,y-r);ctx.lineTo(x+(j-1.5)*s*.03+Math.sin(t*2+i+j)*s*.01,y-r-s*(.05+(j%2)*.03));ctx.stroke();}}
  {const [x,y,r]=pts[8];ctx.save();ctx.translate(x,y-r);ctx.rotate(-.9+Math.sin(t*1.5+ph)*.08);ctx.strokeStyle='#4a7a2a';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*.1,-s*.05,s*.25,0);ctx.stroke();for(let i=1;i<7;i++){const xx=i*s*.035;maLeaf(xx,-Math.sin(i/7*Math.PI)*s*.02,s*.06*(1-i/9),s*.02,-1.0,'#6aa040');maLeaf(xx,-Math.sin(i/7*Math.PI)*s*.02,s*.06*(1-i/9),s*.02,.6,'#5a9a3a');}ctx.restore();}
  // head
  const [hx,hy]=pts[N];maBody(hx+s*.05,hy-s*.02,s*.18,s*.12,C,{lite:CL,edge:CD,lw:s*.02});
  maEye(hx+s*.07,hy-s*.09,s*.05,'#d8a818',t,{seed:ph,noWhite:false,white:'#e8d080',every:3.4,lid:CD});ctx.strokeStyle=CD;ctx.lineWidth=s*.014;ctx.beginPath();ctx.moveTo(hx+s*.1,hy+s*.04);ctx.quadraticCurveTo(hx+s*.17,hy+s*(angry?.03:.06),hx+s*.22,hy+s*.01);ctx.stroke();
  // a drop of water rolling off
  const k=((t*.4+ph)%1);if(k<.5){const [x,y,r]=pts[Math.floor(6+k*8)];ctx.fillStyle='rgba(200,235,255,.85)';maE(x,y-r-s*.01+k*s*.05,s*.03,s*.035);ctx.fill();ctx.fillStyle='#fff';maE(x-s*.01,y-r-s*.02+k*s*.05,s*.01,s*.01);ctx.fill();}
  leg(-s*.2,Math.PI,false);leg(s*.44,0,false);});

// Brook Otter: a playful otter of the glen brook. A long sleek body in wet dark-brown fur that shines, a pale cream
// throat and chin, a broad flat face with a dark nose, long whiskers, small round ears, bright black eyes; short legs
// with webbed paws, and a thick tapering tail that sways; it lollops when it runs, and when idle it sits up on its
// tail and turns a pebble over in its paws.
maLook('brookotter',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*11:0,arch=mv?Math.sin(run)*.12:0,sit=!mv&&((t*.2+ph)%1)<.5,C='#6a4a2a',CL='#b08860',CD='#1a0e06';
  maGround(s*1.05);
  if(sit){// sitting up on its tail, turning a pebble
    ctx.strokeStyle=CD;ctx.lineWidth=s*.2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.1,-s*.1);ctx.quadraticCurveTo(-s*.6,-s*.05,-s*.85,-s*.05);ctx.stroke();ctx.strokeStyle=C;ctx.lineWidth=s*.15;ctx.stroke();
    maBody(-s*.05,-s*.06,s*.18,s*.06,maS(C,-15),{edge:CD,lw:s*.015});
    const B=new Path2D();B.moveTo(-s*.3,-s*.05);B.bezierCurveTo(-s*.45,-s*.6,-s*.25,-s*1.2,s*.05,-s*1.25);B.bezierCurveTo(s*.3,-s*1.2,s*.35,-s*.6,s*.2,-s*.05);B.closePath();maFillP(B,0,-s*.7,s*.6,C,CL,CD);ctx.save();ctx.clip(B);ctx.fillStyle='rgba(235,215,185,.85)';maE(s*.12,-s*.75,s*.15,s*.4);ctx.fill();maStrands(0,-s*.6,s*.3,s*.55,C,50,s*.06,106);ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.03;ctx.stroke(B);
    const pr=t*3;maBody(s*.22,-s*.75,s*.07,s*.06,'#8a9aa8',{rot:pr,lite:'#d0dce8',edge:'#3a4650',lw:s*.01});for(const k of [-1,1])maBody(s*.22+k*s*.07,-s*.72,s*.05,s*.04,maS(C,-10),{edge:CD,lw:s*.01});
    const hx=s*.08,hy=-s*1.35;maBody(hx,hy,s*.24,s*.2,C,{lite:CL,edge:CD,lw:s*.025});ctx.fillStyle='rgba(235,215,185,.9)';maE(hx+s*.1,hy+s*.08,s*.13,s*.08);ctx.fill();
    for(const k of [-1,1])maBody(hx+k*s*.18,hy-s*.13,s*.04,s*.035,maS(C,-10),{edge:CD,lw:s*.01});
    maBody(hx+s*.12,hy+s*.02,s*.04,s*.03,'#1a1008',{lw:s*.006});for(const ex of [hx-s*.06,hx+s*.12])maEye(ex,hy-s*.06,s*.035,'#0a0604',t,{seed:ph,noWhite:true,every:3.7});
    ctx.strokeStyle='rgba(240,240,230,.7)';ctx.lineWidth=s*.008;for(const k of [-1,1])for(const a of [-.2,0,.2]){ctx.beginPath();ctx.moveTo(hx+s*.12+k*s*.04,hy+s*.06);ctx.lineTo(hx+s*.12+k*s*.3,hy+s*.06+a*s*.3);ctx.stroke();}
    return;}
  // running / standing: a long arched body
  const leg=(hx,p,far)=>{const sw=mv?Math.sin(run+p):0,l=mv?Math.max(0,Math.cos(run+p))*s*.08:0,c=far?maS(C,-40):C;maLeg(hx,-s*.3,hx+sw*s*.06,-s*.15-l,hx+sw*s*.14,-l,s*.09,c);maBody(hx+sw*s*.14+s*.04,-l-s*.02,s*.07,s*.035,maS(c,-15),{lw:s*.008});};
  leg(s*.38,Math.PI,true);leg(-s*.42,0,true);
  // tail
  ctx.strokeStyle=CD;ctx.lineCap='round';const tw=Math.sin(t*(mv?8:2)+ph)*s*.06;ctx.lineWidth=s*.22;ctx.beginPath();ctx.moveTo(-s*.6,-s*.35);ctx.quadraticCurveTo(-s*.95,-s*.3+tw,-s*1.3,-s*.12+tw);ctx.stroke();ctx.strokeStyle=C;ctx.lineWidth=s*.17;ctx.stroke();ctx.lineWidth=s*.09;ctx.beginPath();ctx.moveTo(-s*1.2,-s*.15+tw);ctx.lineTo(-s*1.42,-s*.06+tw);ctx.stroke();
  ctx.save();ctx.translate(0,-s*.4);ctx.rotate(-arch*.3);ctx.translate(0,s*.4);
  const B=new Path2D();B.moveTo(-s*.75,-s*.35);B.bezierCurveTo(-s*.6,-s*(.7+arch),s*.3,-s*(.72+arch),s*.55,-s*.55);B.bezierCurveTo(s*.7,-s*.45,s*.6,-s*.2,s*.35,-s*.2);B.bezierCurveTo(0,-s*.18,-s*.5,-s*.2,-s*.75,-s*.35);B.closePath();
  maFillP(B,0,-s*.45,s*.75,C,CL,CD);ctx.save();ctx.clip(B);ctx.fillStyle='rgba(230,205,170,.6)';maE(s*.35,-s*.25,s*.3,s*.1);ctx.fill();maStrands(0,-s*.45,s*.7,s*.2,C,70,s*.06,107);
  ctx.fillStyle='rgba(255,255,255,.35)';maE(-s*.1+LX*s*.1,-s*.62-arch*s*.5,s*.45,s*.04,-.05);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.03;ctx.stroke(B);ctx.restore();
  // head
  const hx=s*.68,hy=-s*.55;maBody(hx,hy,s*.22,s*.17,C,{lite:CL,edge:CD,lw:s*.025});ctx.fillStyle='rgba(235,215,185,.9)';maE(hx+s*.1,hy+s*.08,s*.14,s*.07);ctx.fill();
  maBody(hx-s*.1,hy-s*.15,s*.045,s*.04,maS(C,-10),{edge:CD,lw:s*.01});maBody(hx+s*.21,hy-s*.01,s*.045,s*.035,'#1a1008',{lw:s*.006,lite:'#5a4a3a'});
  maEye(hx+s*.05,hy-s*.06,s*.04,'#0a0604',t,{seed:ph,noWhite:true,every:3.7});if(angry){ctx.fillStyle='#f4f0e0';ctx.beginPath();ctx.moveTo(hx+s*.12,hy+s*.08);ctx.lineTo(hx+s*.14,hy+s*.13);ctx.lineTo(hx+s*.16,hy+s*.08);ctx.fill();}
  ctx.strokeStyle='rgba(240,240,230,.7)';ctx.lineWidth=s*.008;for(const a of [-.25,0,.25]){ctx.beginPath();ctx.moveTo(hx+s*.16,hy+s*.04);ctx.lineTo(hx+s*.45,hy+s*.04+a*s*.3);ctx.stroke();}
  leg(-s*.38,Math.PI,false);leg(s*.42,0,false);});

// Pebble Crab: a river crab that has cemented the brook's pebbles onto its shell for armour. A broad shell crowded
// with smooth river stones of grey, slate, ochre and white quartz (each lit and shining wet), a little weed between
// them; blue-grey jointed legs that scuttle sideways, two big claws (one larger) that snap when it fights, eyes on
// stalks that swivel, bubbles at its mouth.
maLook('pebblecrab',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*14:0,bob=mv?Math.abs(Math.sin(w))*s*.03:0,C='#6a7a8a',CL='#a8b8c8',CD='#1a2028';
  maGround(s*1.1);
  const leg=(i,far)=>{const k=i<2?-1:1,j=i%2,hx=k*s*(.25+j*.15),sw=mv?Math.sin(w+i*1.6+(far?Math.PI:0)):0,l=mv?Math.max(0,Math.cos(w+i*1.6+(far?Math.PI:0)))*s*.06:0,fx=hx+k*s*(.26+j*.06)+sw*s*.06,c=far?maS(C,-40):C;
    maLeg(hx,-s*.35,hx+k*s*(.2+j*.04),-s*.42-l,fx,-l,s*.055,c);};
  for(let i=0;i<4;i++)leg(i,true);
  ctx.save();ctx.translate(0,-bob);
  // claws
  const claw=(big,far)=>{const k=1,sz=big?1:.7,sn=angry?Math.abs(Math.sin(t*(big?5:6)+ph)):.15+.1*Math.sin(t*1.3+ph),c=far?maS(C,-35):C;ctx.save();ctx.translate(s*(.35+(far?.1:0)),-s*.42);ctx.rotate(-.3+(angry?Math.sin(t*3)*.15:0));
    maLeg(0,0,s*.18,-s*.12,s*.38*sz,-s*.05,s*.07,c);ctx.translate(s*.42*sz,-s*.06);
    ctx.beginPath();ctx.moveTo(-s*.06,-s*.08*sz);ctx.bezierCurveTo(s*.15*sz,-s*.16*sz,s*.32*sz,-s*.1*sz,s*.35*sz,-s*.02);ctx.lineTo(s*.05,0);ctx.lineTo(-s*.06,s*.08*sz);ctx.closePath();maFillLit(s*.12,-s*.05,s*.18*sz,c,maS(c,45),maS(c,-50));ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();
    ctx.save();ctx.rotate(sn*.45);ctx.beginPath();ctx.moveTo(s*.02,s*.01);ctx.quadraticCurveTo(s*.2*sz,s*.06*sz,s*.3*sz,s*.02);ctx.lineTo(s*.04,s*.07*sz);ctx.closePath();maFillLit(s*.15,s*.03,s*.12*sz,c,maS(c,45),maS(c,-50));ctx.strokeStyle=CD;ctx.stroke();ctx.restore();
    ctx.fillStyle='#e8d8c0';for(let i=0;i<3;i++){maE(s*(.1+i*.07)*sz,-s*.01,s*.01,s*.01);ctx.fill();}ctx.restore();};
  claw(false,true);
  // shell body
  const B=new Path2D();B.moveTo(-s*.6,-s*.35);B.bezierCurveTo(-s*.62,-s*.75,s*.5,-s*.8,s*.55,-s*.38);B.quadraticCurveTo(0,-s*.22,-s*.6,-s*.35);B.closePath();maFillP(B,0,-s*.5,s*.6,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(B);
  // pebbles cemented on
  const R=seeded(107),cols=['#8a8a84','#5a6068','#b89a6a','#e8e4dc','#6a7a7a','#a8a090'];const pb=[[-.38,-.52,.13],[-.12,-.6,.15],[.16,-.6,.13],[.38,-.5,.11],[-.25,-.42,.1],[.05,-.45,.12],[.3,-.4,.08],[-.48,-.4,.07]];
  for(const [x,y,r] of pb){const c=cols[Math.floor(R()*cols.length)];maBody(x*s,y*s,r*s*(1.1+R()*.2),r*s*.8,c,{rot:R()*.6-.3,edge:maS(c,-70),lw:s*.012});maShine(x*s+LX*r*s*.35,y*s-r*s*.35,r*s*.3,.75);}
  ctx.strokeStyle='#4a8a3a';ctx.lineWidth=s*.015;for(let i=0;i<5;i++){const x=-s*.4+i*s*.2;ctx.beginPath();ctx.moveTo(x,-s*.55);ctx.quadraticCurveTo(x+s*.04,-s*.7+Math.sin(t*1.5+i)*s*.02,x+s*.02,-s*.76);ctx.stroke();}
  // eye stalks
  for(const [k,x] of [[0,s*.18],[1,s*.32]]){const sw=Math.sin(t*1.7+ph+k*2)*.25;ctx.save();ctx.translate(x,-s*.62);ctx.rotate(sw);ctx.strokeStyle=k?C:maS(C,-35);ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-s*.18);ctx.stroke();maBody(0,-s*.2,s*.045,s*.045,'#101418',{lite:'#6a7a8a',lw:s*.008});ctx.fillStyle='#fff';maE(-s*.012,-s*.215,s*.012,s*.01);ctx.fill();ctx.restore();}
  // bubbles at the mouth
  for(let i=0;i<3;i++){const k=((t*.6+i/3+ph*.1)%1);ctx.strokeStyle=`rgba(220,240,255,${(.8*(1-k)).toFixed(3)})`;ctx.lineWidth=s*.008;maE(s*.5+k*s*.1,-s*.4-k*s*.3,s*.03,s*.03);ctx.stroke();}
  claw(true,false);
  ctx.restore();
  for(let i=0;i<4;i++)leg(i,false);});

// Glen Pixie: a tiny fairy of the glen who sings travellers to sleep. A slip of a girl with a dress of foxglove petals,
// a cap of an upturned bluebell, gossamer dragonfly wings that shimmer with rainbow light and buzz, pointed ears,
// bright violet eyes; she floats and twirls a dandelion-clock wand that trails sleepy sparkles; a soft lilac glow.
maLook('glenpixie',.6,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.15+Math.sin(t*2.6+ph)*s*.12,beat=Math.sin(t*40),op=ctx.globalCompositeOperation;
  ctx.fillStyle='rgba(0,0,0,.15)';maE(0,0,s*.35,s*.09);ctx.fill();
  ctx.globalCompositeOperation='lighter';maGlow(0,fy,s*1.1,'#e8d8ff',.3);ctx.globalCompositeOperation=op;
  // sleepy sparkle trail
  for(let i=0;i<8;i++){const k=((t*.6+i/8+ph*.1)%1),x=s*.45-k*s*(mv?1.4:.6)+Math.sin(i*2+t)*s*.15,y=fy-s*.5+k*s*.9;const tw=1-k;ctx.fillStyle=`rgba(${i%2?'230,210,255':'255,240,200'},${(.9*tw).toFixed(3)})`;ctx.fillRect(x-s*.05*tw,y-s*.008,s*.1*tw,s*.016);ctx.fillRect(x-s*.008,y-s*.05*tw,s*.016,s*.1*tw);}
  ctx.save();ctx.translate(0,fy);ctx.rotate(mv?.15:Math.sin(t*.9+ph)*.08);
  // wings: two pairs, rainbow shimmer, buzzing
  const wingP=(a,l,w,far)=>{ctx.save();ctx.translate(-s*.05,-s*.35);ctx.rotate(a+beat*.15);const g=ctx.createLinearGradient(0,0,l,0);g.addColorStop(0,'rgba(220,240,255,.75)');g.addColorStop(.4,'rgba(230,200,255,.5)');g.addColorStop(.75,'rgba(200,255,230,.45)');g.addColorStop(1,'rgba(255,240,210,.3)');ctx.fillStyle=g;maE(l/2,0,l/2,w);ctx.fill();
    ctx.strokeStyle=far?'rgba(140,130,170,.4)':'rgba(140,130,170,.7)';ctx.lineWidth=s*.008;ctx.stroke();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(l*.95,0);for(let i=1;i<5;i++){ctx.moveTo(l*i/5,0);ctx.lineTo(l*i/5+l*.08,-w*.8);ctx.moveTo(l*i/5,0);ctx.lineTo(l*i/5+l*.08,w*.8);}ctx.stroke();ctx.restore();};
  wingP(-2.2,s*.75,s*.14,true);wingP(-2.8,s*.6,s*.12,true);
  // legs
  ctx.strokeStyle='#f0d8c8';ctx.lineWidth=s*.04;ctx.lineCap='round';const kk=Math.sin(t*2+ph)*.2;ctx.beginPath();ctx.moveTo(-s*.03,s*.05);ctx.lineTo(-s*.08,s*.3+kk*s*.05);ctx.moveTo(s*.05,s*.05);ctx.lineTo(s*.1,s*.28-kk*s*.05);ctx.stroke();
  // foxglove-petal dress
  for(const [a,c] of [[-.5,'#c868b0'],[.5,'#d878c0'],[0,'#e890d0']]){ctx.save();ctx.translate(0,-s*.12);ctx.rotate(a*.6+Math.sin(t*3+a)*.05);ctx.beginPath();ctx.moveTo(-s*.07,0);ctx.quadraticCurveTo(-s*.14,s*.15,-s*.04,s*.26);ctx.quadraticCurveTo(s*.04,s*.22,s*.1,s*.24);ctx.quadraticCurveTo(s*.14,s*.12,s*.07,0);ctx.closePath();maFillLit(0,s*.1,s*.15,c,maS(c,50),maS(c,-40));ctx.strokeStyle='#7a2a60';ctx.lineWidth=s*.01;ctx.stroke();ctx.fillStyle='rgba(120,30,80,.5)';for(let i=0;i<3;i++){maE(-s*.02+i*s*.02,s*.12+i*s*.03,s*.008,s*.008);ctx.fill();}ctx.restore();}
  // body and arms
  maBody(0,-s*.22,s*.08,s*.12,'#f4dcc8',{edge:'#a8786a',lw:s*.01});
  ctx.strokeStyle='#f0d8c8';ctx.lineWidth=s*.035;ctx.beginPath();ctx.moveTo(-s*.05,-s*.28);ctx.lineTo(-s*.15,-s*.12);ctx.stroke();
  // wand: a dandelion clock
  const wa=Math.sin(t*(angry?6:2)+ph)*.4;ctx.save();ctx.translate(s*.06,-s*.28);ctx.rotate(-.6+wa);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.12,0);ctx.stroke();ctx.strokeStyle='#8aa060';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(s*.12,0);ctx.lineTo(s*.38,0);ctx.stroke();
  ctx.globalCompositeOperation='lighter';maGlow(s*.45,0,s*.16,'#fff0d0',.6);ctx.globalCompositeOperation=op;ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=s*.006;for(let i=0;i<14;i++){const q=i/14*6.28;ctx.beginPath();ctx.moveTo(s*.45,0);ctx.lineTo(s*.45+Math.cos(q)*s*.08,Math.sin(q)*s*.08);ctx.stroke();}ctx.restore();
  // head with pointed ears, bluebell cap, hair
  const hy=-s*.45;ctx.fillStyle='#e8c070';maE(-s*.03,hy+s*.02,s*.13,s*.12);ctx.fill();for(let i=0;i<4;i++){ctx.strokeStyle='#d8a858';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(-s*.08,hy);ctx.quadraticCurveTo(-s*.2,hy+s*.08+i*s*.02,-s*.15-i*s*.02,hy+s*.18+Math.sin(t*2+i)*s*.02);ctx.stroke();}
  maBody(s*.01,hy,s*.1,s*.11,'#f8e0cc',{edge:'#a8786a',lw:s*.01});ctx.fillStyle='#f8e0cc';ctx.beginPath();ctx.moveTo(-s*.06,hy-s*.01);ctx.lineTo(-s*.16,hy-s*.08);ctx.lineTo(-s*.07,hy+s*.03);ctx.fill();
  maEye(s*.05,hy+s*.0,s*.032,'#8a50d0',t,{seed:ph,lid:'#5a3a50',every:3.2});ctx.fillStyle='rgba(255,140,160,.5)';maE(s*.06,hy+s*.06,s*.025,s*.014);ctx.fill();
  ctx.strokeStyle='#8a4a50';ctx.lineWidth=s*.01;ctx.beginPath();ctx.arc(s*.07,hy+s*.06,s*.02,angry?3.6:.4,angry?5.8:2.7);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-s*.13,hy-s*.04);ctx.quadraticCurveTo(-s*.08,hy-s*.22,s*.02,hy-s*.24);ctx.quadraticCurveTo(s*.14,hy-s*.2,s*.14,hy-s*.04);for(let i=0;i<5;i++)ctx.lineTo(s*.14-(i+1)*s*.054,hy-s*.04+(i%2?s*.03:0));ctx.closePath();maFillLit(0,hy-s*.12,s*.14,'#6a7ad8','#aab8ff','#2a3080');ctx.strokeStyle='#2a2a6a';ctx.lineWidth=s*.01;ctx.stroke();ctx.strokeStyle='#5a8a3a';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(-s*.03,hy-s*.23);ctx.quadraticCurveTo(-s*.02,hy-s*.32,s*.04,hy-s*.34);ctx.stroke();
  wingP(-2.0,s*.78,s*.15,false);wingP(-2.6,s*.62,s*.12,false);
  ctx.restore();});

// Glen Keeper: the guardian stone of Hollowbrook, woken. A great standing stone carved into a giant's shape, grey and
// lichen-spotted, wrapped in a thick cloak of moss and fern; spiral runes cut into its chest and arms that glow spring-
// green and pulse; a heavy brow over two green lights; antler-like branches growing from its head, hung with ivy and
// small white flowers; a sapling growing from its shoulder; a little rill of water runs from a crack and splashes.
maLook('glenkeeper',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*3.5):0,sway=Math.sin(t*1+ph)*.025+st*.025,C='#8a9088',CL='#c8ccc0',CD='#2a2e28',R=seeded(109),glow=.55+.45*Math.sin(t*(angry?5:1.6)+ph),op=ctx.globalCompositeOperation;
  maGround(s*1.25);
  const block=(p,cx,cy,r,col,seed)=>{maFillP(p,cx,cy,r,col,maS(col,40),maS(col,-55));ctx.save();ctx.clip(p);const Rb=seeded(seed);for(let i=0;i<40;i++){ctx.fillStyle=Rb()<.5?'rgba(0,0,0,.14)':'rgba(255,255,255,.12)';maE(cx+(Rb()-.5)*r*2,cy+(Rb()-.5)*r*2.4,s*.015,s*.015);ctx.fill();}
    for(let i=0;i<6;i++){ctx.fillStyle=Rb()<.5?'rgba(200,190,90,.5)':'rgba(180,200,170,.45)';maE(cx+(Rb()-.5)*r*1.6,cy+(Rb()-.5)*r*2,s*(.03+Rb()*.04),s*(.025+Rb()*.03));ctx.fill();}
    ctx.strokeStyle='rgba(20,22,18,.45)';ctx.lineWidth=s*.015;ctx.beginPath();let x=cx+(Rb()-.5)*r,y=cy-r;ctx.moveTo(x,y);for(let k=0;k<4;k++){x+=(Rb()-.5)*r*.4;y+=r*.4;ctx.lineTo(x,y);}ctx.stroke();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.035;ctx.stroke(p);};
  const rune=(x,y,r)=>{ctx.strokeStyle=`rgba(150,255,130,${(.5+.5*glow).toFixed(3)})`;ctx.lineWidth=s*.025;ctx.beginPath();for(let i=0;i<=30;i++){const a=i/30*Math.PI*4,rr=r*i/30;i?ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):ctx.moveTo(x,y);}ctx.stroke();ctx.globalCompositeOperation='lighter';maGlow(x,y,r*1.6,'#90ff70',.3*glow);ctx.globalCompositeOperation=op;};
  // legs: two stone pillars
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.14:0,fx=k*s*.3+(mv?st*k*s*.12:0);const L=new Path2D();L.moveTo(fx-s*.22,-s*.95);L.lineTo(fx+s*.2,-s*.95);L.lineTo(fx+s*.25,-l);L.lineTo(fx-s*.27,-l);L.closePath();block(L,fx,-s*.5,s*.25,k<0?maS(C,-30):C,30+k);}
  ctx.save();ctx.rotate(sway);
  const arm=(far)=>{const k=far?-1:1,sw=angry?Math.sin(t*3+(far?1:0))*.3:Math.sin(t*1.1+ph+(far?1.4:0))*.06,c=far?maS(C,-30):C;ctx.save();ctx.translate(k*s*.72,-s*2.05);ctx.rotate(k*.08+sw);
    const A=new Path2D();A.moveTo(-s*.2,0);A.lineTo(s*.2,0);A.lineTo(s*.17,s*.7);A.lineTo(-s*.17,s*.7);A.closePath();block(A,0,s*.35,s*.2,c,far?40:41);
    const F=new Path2D();F.moveTo(-s*.2,s*.72);F.lineTo(s*.2,s*.72);F.lineTo(s*.22,s*1.05);F.quadraticCurveTo(0,s*1.15,-s*.22,s*1.05);F.closePath();block(F,0,s*.9,s*.2,c,far?42:43);if(!far)rune(0,s*.35,s*.09);ctx.restore();};
  arm(true);
  // torso: a broad standing stone
  const B=new Path2D();B.moveTo(-s*.6,-s*.9);B.lineTo(-s*.75,-s*2.1);B.quadraticCurveTo(-s*.4,-s*2.45,s*.1,-s*2.42);B.quadraticCurveTo(s*.6,-s*2.4,s*.75,-s*2.05);B.lineTo(s*.58,-s*.9);B.quadraticCurveTo(0,-s*.8,-s*.6,-s*.9);B.closePath();block(B,0,-s*1.6,s*.7,C,50);
  rune(s*.05,-s*1.55,s*.22);for(const [x,y] of [[-s*.35,-s*1.15],[s*.4,-s*1.1]]){ctx.strokeStyle=`rgba(150,255,130,${(.4+.4*glow).toFixed(3)})`;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(x-s*.08,y);ctx.lineTo(x,y-s*.1);ctx.lineTo(x+s*.08,y);ctx.moveTo(x,y-s*.1);ctx.lineTo(x,y+s*.06);ctx.stroke();}
  // the little rill from a crack
  ctx.strokeStyle='rgba(180,220,255,.8)';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(-s*.45,-s*1.35);ctx.quadraticCurveTo(-s*.5,-s*1.1,-s*.48,-s*.92);ctx.stroke();for(let i=0;i<3;i++){const k=((t*1.5+i/3)%1);ctx.fillStyle=`rgba(200,235,255,${(.8*(1-k)).toFixed(3)})`;maE(-s*.48+(i-1)*k*s*.1,-s*.9+k*s*.1-Math.sin(k*Math.PI)*s*.06,s*.02,s*.02);ctx.fill();}
  // cloak of moss and fern over the shoulders
  ctx.beginPath();ctx.moveTo(-s*.8,-s*1.75);ctx.bezierCurveTo(-s*.65,-s*2.55,s*.6,-s*2.55,s*.8,-s*1.75);for(let i=0;i<=10;i++){const x=s*.8-i*s*.16,y=-s*(1.72+((i*7)%3)*.06)-Math.sin(i/10*Math.PI)*s*.25;ctx.lineTo(x,y);}ctx.closePath();maFillLit(0,-s*2.1,s*.8,'#4a7a2a','#8ac050','#1a3a10');
  for(let i=0;i<24;i++){ctx.fillStyle=R()<.5?'rgba(150,210,80,.5)':'rgba(20,50,10,.35)';maE((R()-.5)*s*1.4,-s*(1.9+R()*.45),s*.04,s*.025);ctx.fill();}
  // a sapling on its shoulder
  ctx.save();ctx.translate(-s*.55,-s*2.2);ctx.rotate(-.25+Math.sin(t*1.2+ph)*.05);ctx.strokeStyle='#5a3a1a';ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-s*.55);ctx.stroke();for(const [y,a] of [[-.25,-.8],[-.38,.8],[-.5,-.5],[-.55,.4]])maLeaf(0,y*s,s*.2,s*.07,a-1.57,'#6ab040');ctx.restore();
  // head
  const hx=s*.08,hy=-s*2.55;const H=new Path2D();H.moveTo(hx-s*.3,hy+s*.25);H.lineTo(hx-s*.34,hy-s*.15);H.quadraticCurveTo(hx,hy-s*.38,hx+s*.34,hy-s*.15);H.lineTo(hx+s*.3,hy+s*.25);H.closePath();block(H,hx,hy,s*.32,C,60);
  ctx.fillStyle='#4a5048';ctx.fillRect(hx-s*.3,hy-s*.1,s*.6,s*.07);for(const ex of [hx-s*.1,hx+s*.12]){ctx.fillStyle='#0c100a';maE(ex,hy+s*.02,s*.07,s*.045);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(ex,hy+s*.02,s*.15,'#a0ff80',.6*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#e8ffd0';maE(ex,hy+s*.02,s*.025,angry?s*.015:s*.02);ctx.fill();}
  ctx.strokeStyle='#1a1e18';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(hx-s*.12,hy+s*.17);ctx.lineTo(hx+s*.14,hy+s*.17);ctx.stroke();
  // antler branches with ivy and white flowers
  for(const k of [-1,1]){ctx.save();ctx.translate(hx+k*s*.22,hy-s*.25);ctx.scale(k,1);ctx.strokeStyle='#4a3420';ctx.lineCap='round';ctx.lineWidth=s*.06;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*.15,-s*.25,s*.3,-s*.55);ctx.moveTo(s*.12,-s*.2);ctx.lineTo(s*.35,-s*.25);ctx.moveTo(s*.24,-s*.42);ctx.lineTo(s*.12,-s*.65);ctx.stroke();
    ctx.strokeStyle='#6a4a2a';ctx.lineWidth=s*.03;ctx.stroke();for(const [x,y,a] of [[s*.15,-s*.25,.5],[s*.28,-s*.5,-.3],[s*.33,-s*.25,1.2]])maLeaf(x,y,s*.12,s*.05,a,'#3a7a2a');for(const [x,y] of [[s*.3,-s*.55],[s*.12,-s*.65],[s*.35,-s*.25]]){ctx.fillStyle='#ffffff';for(let i=0;i<5;i++){const a=i*1.2566;maE(x+Math.cos(a)*s*.025,y+Math.sin(a)*s*.025,s*.02,s*.016);ctx.fill();}ctx.fillStyle='#f0d040';maE(x,y,s*.012,s*.012);ctx.fill();}ctx.restore();}
  arm(false);
  ctx.restore();});

/* =============== Thornmere =============== */

// a thorn: a curved spike from (x,y) pointing at angle a
function maThorn(x,y,len,a,col){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();ctx.moveTo(0,-len*.22);ctx.quadraticCurveTo(len*.6,-len*.12,len,len*.12);ctx.quadraticCurveTo(len*.5,len*.05,0,len*.22);ctx.closePath();
  maFillLit(len*.3,0,len*.5,col,maS(col,55),maS(col,-55));ctx.strokeStyle=maS(col,-80);ctx.lineWidth=Math.max(.5,len*.06);ctx.stroke();ctx.restore();}

// Thornrat: a big brown bramble rat whose back fur has grown into a ridge of woody thorns. Coarse brown fur paling at
// the belly, a long scaly pink-grey tail, round ears with pink insides, a twitching whiskered nose, beady black eyes,
// orange gnawing teeth; it scurries low and quick, and sits up to sniff the air when it stops.
maLook('thornrat',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*14:0,C='#7a5a4a',CL='#b8988a',CD='#241610',sn=Math.sin(t*9+ph)*.5+.5,up=!mv&&((t*.25+ph)%1)<.35?1:0;
  maGround(s*.9);
  const leg=(hx,p,far,back)=>{const sw=mv?Math.sin(run+p):0,l=mv?Math.max(0,Math.cos(run+p))*s*.08:0,c=far?maS(C,-40):C;maLeg(hx,-s*.25,hx+(back?-s*.08:s*.04)+sw*s*.08,-s*.13-l,hx+sw*s*.18+s*.04,-l,s*.07,c);ctx.strokeStyle='#c89a90';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(hx+sw*s*.18+s*.02,-l);ctx.lineTo(hx+sw*s*.18+s*.12,-l);ctx.stroke();};
  // tail
  ctx.strokeStyle='#5a4040';ctx.lineCap='round';ctx.lineWidth=s*.07;const tw=Math.sin(t*(mv?9:2)+ph)*s*.1;ctx.beginPath();ctx.moveTo(-s*.55,-s*.3);ctx.bezierCurveTo(-s*.9,-s*.2+tw,-s*1.1,-s*.05,-s*1.35,-s*.12-tw);ctx.stroke();ctx.strokeStyle='#b08c88';ctx.lineWidth=s*.045;ctx.stroke();
  ctx.strokeStyle='rgba(80,50,50,.5)';ctx.lineWidth=s*.008;for(let i=1;i<9;i++){const u=i/9,x=-s*.55-u*s*.8,y=-s*.3+u*s*.18;ctx.beginPath();ctx.moveTo(x,y-s*.02);ctx.lineTo(x,y+s*.02);ctx.stroke();}
  leg(s*.32,Math.PI,true,false);leg(-s*.35,0,true,true);
  ctx.save();ctx.translate(-s*.3,-s*.2);ctx.rotate(-up*.45);ctx.translate(s*.3,s*.2);
  const B=new Path2D();B.moveTo(-s*.62,-s*.28);B.bezierCurveTo(-s*.6,-s*.68,s*.25,-s*.72,s*.48,-s*.5);B.bezierCurveTo(s*.6,-s*.38,s*.5,-s*.18,s*.3,-s*.17);B.bezierCurveTo(0,-s*.15,-s*.5,-s*.15,-s*.62,-s*.28);B.closePath();
  // thorns along the back (behind the outline)
  for(let i=0;i<6;i++){const u=i/5,x=-s*.45+u*s*.8,y=-s*.56-Math.sin(u*Math.PI)*s*.08;maThorn(x,y,s*(.14+Math.sin(u*Math.PI)*.08),-1.9+u*.35,i%2?'#8a6a4a':'#9a7a52');}
  maFillP(B,0,-s*.4,s*.6,C,CL,CD);ctx.save();ctx.clip(B);ctx.fillStyle='rgba(220,200,180,.55)';maE(s*.05,-s*.18,s*.5,s*.1);ctx.fill();maStrands(0,-s*.42,s*.6,s*.22,C,70,s*.07,95);ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(B);
  for(let i=0;i<3;i++)maThorn(-s*.3+i*s*.25,-s*.5+Math.sin(i)*s*.02,s*.1,-1.6+i*.2,'#8a6a4a');
  // head
  const hx=s*.55,hy=-s*.45;maBody(hx-s*.05,hy-s*.22,s*.09,s*.1,C,{edge:CD,lw:s*.015});ctx.fillStyle='#d8a0a0';maE(hx-s*.04,hy-s*.21,s*.05,s*.065);ctx.fill();
  ctx.beginPath();ctx.moveTo(hx-s*.2,hy-s*.12);ctx.quadraticCurveTo(hx,hy-s*.22,hx+s*.28,hy+s*.02);ctx.quadraticCurveTo(hx+s*.1,hy+s*.14,hx-s*.15,hy+s*.12);ctx.closePath();maFillLit(hx,hy,s*.22,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();
  maBody(hx+s*.29,hy+s*.02,s*.035,s*.03,'#c87878',{lw:s*.006});maBody(hx+s*.08,hy-s*.15,s*.08,s*.085,maS(C,10),{edge:CD,lw:s*.015});ctx.fillStyle='#d8a0a0';maE(hx+s*.09,hy-s*.14,s*.045,s*.055);ctx.fill();
  maEye(hx+s*.1,hy-s*.04,s*.035,'#0a0604',t,{seed:ph,noWhite:true,every:3.3});
  ctx.fillStyle='#e8a040';ctx.fillRect(hx+s*.2,hy+s*.06,s*.025,s*(angry?.07:.045));
  ctx.strokeStyle='rgba(30,20,10,.7)';ctx.lineWidth=s*.008;for(const a of [-.25,0,.25]){ctx.beginPath();ctx.moveTo(hx+s*.25,hy+s*.03);ctx.lineTo(hx+s*.5,hy+s*.03+a*s*.3+(sn-.5)*s*.03);ctx.stroke();}
  ctx.restore();
  leg(-s*.3,Math.PI,false,true);leg(s*.36,0,false,false);});

// Mire Bloom: a carnivorous flower of the thorny mire. A fat bulb of a head, deep rose-purple, spotted pale, with a
// fringe of teeth-like hairs along its lips that opens to show a wet red throat; dripping nectar; a thick twisting
// green stem with leaves that clench like hands; sickly spores drifting up. It sways and snaps.
maLook('mirebloom',.85,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,sw=Math.sin(t*1.8+ph)*s*.08+(mv?Math.sin(t*8)*s*.05:0),open=angry?.5+.5*Math.abs(Math.sin(t*4+ph)):.25+.15*Math.sin(t*1.2+ph),C='#9a4a6a',CL='#e090b0',CD='#2a0a18';
  maGround(s*.75);
  // roots and base leaves
  ctx.fillStyle='#3a2a1a';maE(0,-s*.03,s*.3,s*.08);ctx.fill();
  for(const [a,k] of [[-2.7,1],[-.45,1],[-2.3,.8],[-.8,.8]]){const cl=Math.sin(t*2+a)*.1+(angry?.2:0);ctx.save();ctx.translate(0,-s*.08);ctx.rotate(a+cl*(a<-1.5?-1:1));ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*.3*k,-s*.18,s*.6*k,-s*.02);ctx.quadraticCurveTo(s*.3*k,s*.1,0,0);ctx.closePath();maFillLit(s*.3,0,s*.3,k<1?'#3a6a2a':'#4a8a32','#8ac060','#12280a');ctx.strokeStyle='#12280a';ctx.lineWidth=s*.015;ctx.stroke();ctx.strokeStyle='rgba(20,50,10,.6)';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.55*k,-s*.03);ctx.stroke();for(let i=1;i<4;i++)maThorn(s*.15*i*k,-s*.08,s*.06,-1.2,'#2a4a1a');ctx.restore();}
  // stem
  const hx=sw,hy=-s*1.05;ctx.lineCap='round';ctx.strokeStyle='#14300a';ctx.lineWidth=s*.16;ctx.beginPath();ctx.moveTo(0,-s*.08);ctx.bezierCurveTo(-s*.15,-s*.4,s*.15+sw*.5,-s*.7,hx,hy+s*.15);ctx.stroke();ctx.strokeStyle='#4a7a2a';ctx.lineWidth=s*.11;ctx.stroke();ctx.strokeStyle='rgba(160,210,110,.5)';ctx.lineWidth=s*.03;ctx.stroke();
  for(let i=0;i<3;i++){const u=.25+i*.25;maThorn(-s*.06+u*sw,-s*(.2+u*.75),s*.07,i%2?-2.6:-.5,'#3a5a1a');}
  // head: lower jaw, throat, upper jaw
  ctx.save();ctx.translate(hx,hy);ctx.rotate(-.15+sw/s*.3);
  const jaw=(up)=>{const a=(up?-1:1)*open*.5;ctx.save();ctx.rotate(a);ctx.beginPath();ctx.moveTo(-s*.35,0);ctx.bezierCurveTo(-s*.4,(up?-1:1)*s*.45,s*.35,(up?-1:1)*s*.42,s*.45,0);ctx.closePath();
    maFillLit(0,(up?-1:1)*s*.15,s*.4,up?C:maS(C,-20),CL,CD);ctx.save();ctx.clip();const R=seeded(up?96:97);for(let i=0;i<9;i++){ctx.fillStyle='rgba(255,230,240,.75)';maE((R()-.5)*s*.6,(up?-1:1)*s*(.08+R()*.22),s*.035,s*.03);ctx.fill();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();
    ctx.strokeStyle='#f0e8d0';ctx.lineWidth=s*.014;for(let i=0;i<9;i++){const x=-s*.3+i*s*.085;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+s*.02,(up?1:-1)*s*.08);ctx.stroke();}ctx.restore();};
  ctx.fillStyle='#5a0a14';maE(s*.05,0,s*.36,s*.05+open*s*.18);ctx.fill();const tg=ctx.createRadialGradient(s*.05,0,0,s*.05,0,s*.3);tg.addColorStop(0,'#e03040');tg.addColorStop(1,'rgba(120,10,20,0)');ctx.fillStyle=tg;maE(s*.05,0,s*.3,s*.04+open*s*.15);ctx.fill();
  jaw(false);jaw(true);
  // nectar drips
  for(let i=0;i<2;i++){const k=((t*.5+i*.5+ph*.1)%1);ctx.fillStyle='rgba(230,240,120,.85)';maE(s*(.1+i*.15),s*.15+k*s*.6,s*.025,s*.035+k*s*.01);ctx.fill();}
  ctx.restore();
  // spores
  for(let i=0;i<5;i++){const k=((t*.25+i/5+ph*.1)%1),x=hx+Math.sin(t+i*2)*s*.3,y=hy-s*.3-k*s*.8;ctx.fillStyle=`rgba(210,230,140,${(.7*(1-k)).toFixed(3)})`;maE(x,y,s*.03,s*.03);ctx.fill();}});

// Bramble Lupe: a gaunt grey-brown wolf of the thorn thickets. Shaggy dark fur with burrs and bramble twigs snagged in
// its mane, a lean deep chest, long legs, a bushy tail; a narrow muzzle with a black nose, yellow eyes, ears laid back
// when angry; a few thorns grow through its shoulder fur. It lopes, and bares its teeth in a snarl.
maLook('bramblelupe',1.2,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*11:0,bob=mv?Math.abs(Math.sin(run))*s*.05:0,br=Math.sin(t*2+ph),C='#5a5048',CL='#9a8a78',CD='#16120e';
  maGround(s*1.1);
  const leg=(hx,p,far,back)=>{const sw=mv?Math.sin(run+p):0,l=mv?Math.max(0,Math.cos(run+p))*s*.14:0,c=far?maS(C,-40):C,fx=hx+sw*s*.3;
    const kx=hx+(back?-s*.12:s*.04)+sw*s*.12,ky=-s*.4-l*.5,ax=back?kx+s*.07:kx,ay=-s*.18-l*.7;ctx.lineCap='round';
    ctx.strokeStyle=maS(c,-60);ctx.lineWidth=s*.16;ctx.beginPath();ctx.moveTo(hx,-s*.72+bob);ctx.lineTo(kx,ky);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.12;ctx.stroke();
    ctx.strokeStyle=maS(c,-60);ctx.lineWidth=s*.08;ctx.beginPath();ctx.moveTo(kx,ky);ctx.lineTo(ax,ay);ctx.lineTo(fx,-l-s*.03);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.055;ctx.stroke();maBody(fx+s*.05,-l-s*.03,s*.08,s*.04,maS(c,-20),{edge:CD,lw:s*.01});};
  leg(s*.38,Math.PI,true,false);leg(-s*.45,0,true,true);
  ctx.save();ctx.translate(0,-bob);
  // bushy tail
  const tw=Math.sin(t*(mv?9:1.5)+ph)*.2-(angry?.3:0);ctx.save();ctx.translate(-s*.6,-s*.8);ctx.rotate(.5+tw);const T=new Path2D();T.moveTo(0,-s*.08);T.quadraticCurveTo(-s*.35,-s*.15,-s*.6,s*.05);T.quadraticCurveTo(-s*.3,s*.15,0,s*.08);T.closePath();maFillP(T,-s*.3,0,s*.3,maS(C,-10),CL,CD);maFur(-s*.3,0,s*.3,s*.1,C,14,s*.08,Math.PI*.6,Math.PI*1.9);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke(T);ctx.restore();
  const B=new Path2D();B.moveTo(-s*.68,-s*.78);B.bezierCurveTo(-s*.6,-s*1.02,s*.1,-s*.98,s*.42,-s*1.08);B.bezierCurveTo(s*.72,-s*1.12,s*.75,-s*.6,s*.45,-s*.52);B.bezierCurveTo(s*.1,-s*.48,-s*.1,-s*.62,-s*.4,-s*.6);B.quadraticCurveTo(-s*.68,-s*.6,-s*.68,-s*.78);B.closePath();
  ctx.save();ctx.translate(0,-s*.8);ctx.scale(1,1+br*.02);ctx.translate(0,s*.8);maFillP(B,0,-s*.8,s*.7,C,CL,CD);ctx.save();ctx.clip(B);maStrands(0,-s*.8,s*.7,s*.25,C,80,s*.08,98);ctx.fillStyle='rgba(20,15,10,.3)';maE(0,-s*1.0,s*.7,s*.07);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.03;ctx.stroke(B);ctx.restore();
  // ribs showing (gaunt)
  ctx.strokeStyle='rgba(20,15,10,.35)';ctx.lineWidth=s*.015;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(s*(.1+i*.1),-s*.55,s*.25,-2.1,-1.5);ctx.stroke();}
  // mane with burrs and twigs
  maFur(s*.48,-s*.95,s*.22,s*.25,'#3a322a',16,s*.14,-2.6,1.2);
  for(const [x,y] of [[s*.35,-s*1.05],[s*.55,-s*.75],[s*.3,-s*.85]]){ctx.fillStyle='#6a5a2a';maE(x,y,s*.035,s*.035);ctx.fill();ctx.strokeStyle='#3a2a10';ctx.lineWidth=s*.006;for(let i=0;i<6;i++){const a=i;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*s*.05,y+Math.sin(a)*s*.05);ctx.stroke();}}
  ctx.strokeStyle='#4a3020';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(s*.2,-s*1.08);ctx.lineTo(s*.05,-s*1.25);ctx.moveTo(s*.12,-s*1.16);ctx.lineTo(s*.2,-s*1.25);ctx.stroke();maLeaf(s*.05,-s*1.25,s*.08,s*.03,-2.2,'#4a6a2a');
  for(let i=0;i<3;i++)maThorn(s*(.1+i*.12),-s*1.05-i*s*.02,s*.1,-1.4-i*.15,'#5a4030');
  // head
  const hx=s*.72,hy=-s*1.18,ang=angry?.15:mv?.08:Math.sin(t*.6+ph)*.06;ctx.save();ctx.translate(hx,hy);ctx.rotate(ang);
  for(const [k,c] of [[0,maS(C,-30)],[1,C]]){ctx.save();ctx.translate(-s*.08+k*s*.07,-s*.1);ctx.rotate(angry?-2.4:-1.9+k*.15);ctx.beginPath();ctx.moveTo(0,-s*.05);ctx.lineTo(s*.22,0);ctx.lineTo(0,s*.06);ctx.closePath();maFillLit(s*.08,0,s*.1,c,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();ctx.restore();}
  const sn=angry?Math.abs(Math.sin(t*5))*.15+.08:0;
  ctx.beginPath();ctx.moveTo(-s*.18,-s*.12);ctx.quadraticCurveTo(s*.05,-s*.2,s*.4,-s*.02);ctx.lineTo(s*.42,s*.04);ctx.quadraticCurveTo(s*.1,s*.06,-s*.15,s*.12);ctx.closePath();maFillLit(s*.08,-s*.03,s*.25,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();
  ctx.save();ctx.translate(-s*.05,s*.08);ctx.rotate(sn);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.42,-s*.04);ctx.quadraticCurveTo(s*.3,s*.06,0,s*.07);ctx.closePath();maFillLit(s*.2,0,s*.2,maS(C,-15),CL,CD);ctx.stroke();ctx.restore();
  if(angry){ctx.fillStyle='#5a1010';ctx.beginPath();ctx.moveTo(s*.05,s*.07);ctx.lineTo(s*.4,s*.03);ctx.lineTo(s*.35,s*.08+sn*s*.4);ctx.closePath();ctx.fill();ctx.fillStyle='#f4ecd8';for(let i=0;i<5;i++){const x=s*(.1+i*.06);ctx.beginPath();ctx.moveTo(x,s*.055);ctx.lineTo(x+s*.015,s*.1);ctx.lineTo(x+s*.03,s*.05);ctx.fill();}}
  maBody(s*.42,s*.0,s*.04,s*.035,'#0a0806',{lite:'#4a4a4a',lw:s*.005});
  maEye(s*.08,-s*.08,s*.04,'#e8c040',t,{seed:ph,noWhite:true,every:4,lid:CD});if(angry){ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(s*.02,-s*.15);ctx.lineTo(s*.15,-s*.1);ctx.stroke();}
  ctx.restore();ctx.restore();
  leg(-s*.42,Math.PI,false,true);leg(s*.42,0,false,false);});

// Thornstone Golem: a squat golem of mossy grey fieldstone bound together by living brambles. Rough stones of
// differing greys stacked into shoulders, arms and fists; thick bramble vines wind through the joints, studded with
// thorns and a few red rosehips; a pale green light glows from the gaps and from two deep eye sockets.
maLook('thornstonegolem',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*4.5):0,sway=Math.sin(t*1.1+ph)*.02+st*.03,C='#6a6a5a',CD='#1e1e16',glow=.55+.45*Math.sin(t*(angry?5:1.8)+ph),op=ctx.globalCompositeOperation;
  maGround(s*1.1);
  const stone=(x,y,rx,ry,col,seed)=>{const R=seeded(seed);ctx.beginPath();for(let i=0;i<8;i++){const a=i/8*6.283,rr=1+(R()-.5)*.25;const px=x+Math.cos(a)*rx*rr,py=y+Math.sin(a)*ry*rr;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.closePath();maFillLit(x,y,Math.max(rx,ry),col,maS(col,45),maS(col,-55));ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke();
    ctx.save();ctx.clip();for(let i=0;i<10;i++){ctx.fillStyle=R()<.5?'rgba(0,0,0,.15)':'rgba(255,255,255,.12)';maE(x+(R()-.5)*rx*1.6,y+(R()-.5)*ry*1.6,s*.015,s*.015);ctx.fill();}ctx.fillStyle='rgba(110,150,60,.55)';maE(x-rx*.2,y-ry*.6,rx*.5,ry*.2);ctx.fill();ctx.restore();};
  const vine=(pts)=>{ctx.strokeStyle='#1e2e10';ctx.lineWidth=s*.06;ctx.lineCap='round';ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.strokeStyle='#4a6a2a';ctx.lineWidth=s*.035;ctx.stroke();
    for(let i=1;i<pts.length;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i];const a=Math.atan2(y1-y0,x1-x0);maThorn((x0+x1)/2,(y0+y1)/2,s*.07,a-1.4,'#3a2a1a');}};
  // legs
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.12:0,fx=k*s*.3+(mv?st*k*s*.1:0);stone(fx,-s*.42-l,s*.2,s*.26,k<0?maS(C,-30):C,10+k);stone(fx+s*.04,-s*.12-l,s*.24,s*.13,k<0?maS(C,-35):maS(C,-8),12+k);}
  ctx.save();ctx.rotate(sway);
  const arm=(far)=>{const k=far?-1:1,sw=angry?Math.sin(t*4+(far?1:0))*.35:Math.sin(t*1.2+ph+(far?1.3:0))*.06,c=far?maS(C,-30):C;ctx.save();ctx.translate(k*s*.62,-s*1.3);ctx.rotate(sw*k);stone(0,s*.12,s*.15,s*.17,c,20+k);stone(k*s*.02,s*.45,s*.13,s*.15,c,22+k);stone(k*s*.03,s*.75,s*.18,s*.16,maS(c,-10),24+k);vine([[0,-s*.05],[k*s*.08,s*.3],[0,s*.6]]);ctx.restore();};
  arm(true);
  // torso of stacked stones
  stone(0,-s*.85,s*.48,s*.3,C,30);stone(-s*.25,-s*1.25,s*.3,s*.22,maS(C,-10),31);stone(s*.25,-s*1.28,s*.32,s*.24,maS(C,8),32);
  // green light from the gaps
  ctx.globalCompositeOperation='lighter';for(const [x,y] of [[0,-s*1.1],[-s*.3,-s*.65],[s*.35,-s*.68]])maGlow(x,y,s*.15,'#a8ff7a',.45*glow);ctx.globalCompositeOperation=op;
  vine([[-s*.55,-s*1.35],[-s*.2,-s*1.05],[s*.15,-s*.95],[s*.5,-s*.6]]);vine([[s*.4,-s*1.45],[s*.1,-s*1.3],[-s*.3,-s*.6]]);
  for(const [x,y] of [[-s*.2,-s*1.05],[s*.12,-s*1.3],[s*.48,-s*.62]]){maBody(x,y,s*.04,s*.045,'#c83a2a',{lite:'#ff8a6a',lw:s*.006});}
  // head
  const hx=s*.06,hy=-s*1.62;stone(hx,hy,s*.22,s*.18,maS(C,5),40);
  for(const ex of [hx-s*.06,hx+s*.1]){ctx.fillStyle='#0a0c06';maE(ex,hy,s*.05,s*.04);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(ex,hy,s*.12,'#a8ff7a',.7*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#e0ffc8';maE(ex,hy,s*.02,angry?s*.012:s*.018);ctx.fill();}
  vine([[hx-s*.22,hy-s*.05],[hx,hy-s*.2],[hx+s*.22,hy-s*.1]]);
  arm(false);
  ctx.restore();});

// Old Gnarlroot: the ancient tree-lord of Thornmere. A massive gnarled trunk with deep fissured bark, a face grown into
// the wood (heavy knotted brows, deep hollows with amber light, a split mouth of a mouth), branch-arms ending in
// twiggy hands; a crown of twisted bare branches with a few tufts of dark leaves and hanging moss; roots spread and dig
// into the ground and shift as he walks; a bramble coils round his trunk; fungus shelves on his side; a bird's nest.
maLook('gnarlroot',1.3,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*3):0,sway=Math.sin(t*.9+ph)*.025+st*.02,C='#4a3a2a',CL='#8a7050',CD='#140c06',glow=.55+.45*Math.sin(t*(angry?5:1.5)+ph),op=ctx.globalCompositeOperation;
  maGround(s*1.4);
  // roots
  for(let i=0;i<7;i++){const k=i/6-.5,lift=mv?Math.max(0,Math.sin(t*3+i*1.3))*s*.08:0,x1=k*s*2.2;ctx.strokeStyle=CD;ctx.lineCap='round';ctx.lineWidth=s*(.16-Math.abs(k)*.1);ctx.beginPath();ctx.moveTo(k*s*.6,-s*.35);ctx.quadraticCurveTo(k*s*1.2,-s*.2-lift,x1,-lift*.3);ctx.stroke();ctx.strokeStyle=i%2?C:maS(C,15);ctx.lineWidth*=.7;ctx.stroke();}
  ctx.save();ctx.rotate(sway);
  const branch=(x,y,pts,w,col)=>{ctx.strokeStyle=CD;ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=w*1.35;ctx.beginPath();ctx.moveTo(x,y);for(const [px,py] of pts)ctx.lineTo(px,py);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();ctx.strokeStyle='rgba(200,170,120,.25)';ctx.lineWidth=w*.3;ctx.stroke();};
  const arm=(far)=>{const k=far?-1:1,sw=angry?Math.sin(t*3+(far?1:0))*.35:Math.sin(t*1+ph+(far?1.3:0))*.08,c=far?maS(C,-30):C;ctx.save();ctx.translate(k*s*.55,-s*1.75);ctx.rotate(k*sw);
    branch(0,0,[[k*s*.35,s*.15],[k*s*.6,s*.55],[k*s*.7,s*.85]],s*.14,c);for(const [a,l] of [[.3,.25],[0,.3],[-.3,.25],[.7,.2]]){ctx.save();ctx.translate(k*s*.7,s*.85);ctx.rotate(1.57-k*a);branch(0,0,[[l*s*.5,k*s*.03],[l*s,0]],s*.04,c);ctx.restore();}ctx.restore();};
  arm(true);
  // crown of branches
  const crown=[[-s*.25,[[-s*.5,-s*3.0],[-s*.8,-s*3.3]]],[0,[[s*.05,-s*3.1],[-s*.1,-s*3.5]]],[s*.25,[[s*.55,-s*2.95],[s*.85,-s*3.2]]],[s*.15,[[s*.3,-s*3.2],[s*.45,-s*3.5]]]];
  for(const [x,pts] of crown){branch(x,-s*2.5,pts,s*.1,maS(C,-10));const [ex,ey]=pts[1];for(let j=0;j<3;j++)branch(ex,ey,[[ex+(j-1)*s*.18,ey-s*.2]],s*.03,maS(C,-10));
    ctx.fillStyle='#2a4a1a';for(let j=0;j<5;j++){maE(ex+(j-2)*s*.07,ey-s*.15+Math.sin(j*2)*s*.06,s*.08,s*.05);ctx.fill();}ctx.fillStyle='rgba(120,170,60,.5)';maE(ex+s*.02,ey-s*.2,s*.08,s*.03);ctx.fill();}
  // hanging moss
  ctx.strokeStyle='rgba(120,140,80,.8)';ctx.lineWidth=s*.02;for(let i=0;i<5;i++){const x=-s*.6+i*s*.32,y=-s*3.0+Math.sin(i)*s*.1,l=s*(.3+(i%2)*.2);ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+Math.sin(t*1.2+i)*s*.06,y+l*.5,x,y+l);ctx.stroke();}
  // nest
  ctx.fillStyle='#6a4a2a';maE(s*.62,-s*3.05,s*.15,s*.07);ctx.fill();ctx.strokeStyle='#3a2a14';ctx.lineWidth=s*.012;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(s*(.48+i*.05),-s*3.1);ctx.lineTo(s*(.5+i*.05),-s*3.0);ctx.stroke();}for(const x of [.58,.66])maBody(s*x,-s*3.12,s*.035,s*.03,'#b0d0e0',{lw:s*.006});
  // trunk
  const T=new Path2D();T.moveTo(-s*.65,-s*.3);T.bezierCurveTo(-s*.5,-s*1.2,-s*.7,-s*2.1,-s*.45,-s*2.65);T.quadraticCurveTo(0,-s*2.85,s*.45,-s*2.65);T.bezierCurveTo(s*.7,-s*2.1,s*.5,-s*1.2,s*.65,-s*.3);T.quadraticCurveTo(0,-s*.15,-s*.65,-s*.3);T.closePath();
  maFillP(T,0,-s*1.5,s*1.2,C,CL,CD);ctx.save();ctx.clip(T);ctx.strokeStyle='rgba(15,8,4,.6)';ctx.lineWidth=s*.035;const R=seeded(99);for(let i=0;i<10;i++){let x=-s*.55+i*s*.12+(R()-.5)*s*.05,y=-s*.2;ctx.beginPath();ctx.moveTo(x,y);while(y>-s*2.8){y-=s*(.15+R()*.15);x+=(R()-.5)*s*.08;ctx.lineTo(x,y);}ctx.stroke();}
  ctx.strokeStyle='rgba(200,170,120,.25)';ctx.lineWidth=s*.015;for(let i=0;i<9;i++){const x=-s*.5+i*s*.12;ctx.beginPath();ctx.moveTo(x,-s*.4);ctx.lineTo(x+s*.02,-s*2.6);ctx.stroke();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.04;ctx.stroke(T);
  // fungus shelves
  for(const [x,y,r] of [[-s*.55,-s*1.1,.16],[-s*.5,-s*1.3,.12],[-s*.58,-s*.85,.1]]){ctx.beginPath();ctx.moveTo(x+s*.05,y);ctx.quadraticCurveTo(x-r*s,y-r*s*.5,x-r*s*1.1,y+s*.02);ctx.closePath();maFillLit(x-r*s*.5,y-s*.02,r*s,'#c8a060','#f0d8a0','#5a3a10');ctx.strokeStyle='#3a2a10';ctx.lineWidth=s*.01;ctx.stroke();}
  // face: brows, eye hollows, mouth
  const fy=-s*2.05;for(const ex of [-s*.15,s*.22]){ctx.fillStyle=CD;maE(ex,fy,s*.12,s*.09);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(ex,fy,s*.2,'#ffb040',.7*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#ffe0a0';maE(ex,fy+s*.01,s*.04,angry?s*.02:s*.035);ctx.fill();
    ctx.beginPath();ctx.moveTo(ex-s*.17,fy-s*.08+(angry?(ex>0?-s*.04:s*.04):0));ctx.quadraticCurveTo(ex,fy-s*.2,ex+s*.17,fy-s*.08+(angry?(ex>0?s*.04:-s*.04):0));ctx.lineTo(ex+s*.15,fy-s*.02);ctx.quadraticCurveTo(ex,fy-s*.12,ex-s*.15,fy-s*.02);ctx.closePath();maFillLit(ex,fy-s*.1,s*.15,maS(C,10),CL,CD);}
  ctx.fillStyle=maS(C,-5);ctx.beginPath();ctx.moveTo(s*.02,fy+s*.05);ctx.lineTo(s*.12,fy+s*.22);ctx.lineTo(-s*.02,fy+s*.2);ctx.closePath();ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  const mo=angry?.12+Math.abs(Math.sin(t*4))*.08:.05+.02*Math.sin(t+ph);ctx.fillStyle='#0a0604';ctx.beginPath();ctx.moveTo(-s*.2,fy+s*.38);ctx.quadraticCurveTo(s*.05,fy+s*.3,s*.3,fy+s*.38);ctx.quadraticCurveTo(s*.05,fy+s*(.38+mo*2),-s*.2,fy+s*.38);ctx.fill();if(angry){ctx.globalCompositeOperation='lighter';maGlow(s*.05,fy+s*.45,s*.2,'#ff9030',.35*glow);ctx.globalCompositeOperation=op;}
  // bramble coiling round the trunk
  ctx.strokeStyle='#1e2e10';ctx.lineWidth=s*.06;ctx.beginPath();for(let i=0;i<=24;i++){const u=i/24,y=-s*.3-u*s*1.2,x=Math.sin(u*Math.PI*3)*s*.6;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();ctx.strokeStyle='#4a6a2a';ctx.lineWidth=s*.035;ctx.stroke();
  for(let i=1;i<24;i+=3){const u=i/24,y=-s*.3-u*s*1.2,x=Math.sin(u*Math.PI*3)*s*.6;maThorn(x,y,s*.08,-1.6+Math.cos(u*Math.PI*3)*.8,'#3a2a14');}
  arm(false);
  ctx.restore();});

/* =============== Eaglecrest Crags =============== */

// Cragling: a small rock spirit of the crags. A heap of slate-grey shards and boulders with pale blue crystal veins,
// a round boulder of a head with two cold blue eyes and a crystal sprouting on top; stubby legs of stacked pebbles,
// little gravel bits trickling from it; it waddles, and the crystals pulse.
maLook('cragling',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*7):0,bob=mv?Math.abs(st)*s*.05:0,C='#8a8a9a',CD='#1e1e26',glow=.55+.45*Math.sin(t*(angry?6:2)+ph),op=ctx.globalCompositeOperation;
  maGround(s*.9);
  const rock=(x,y,rx,ry,col,seed,rot)=>{const R=seeded(seed);ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);ctx.beginPath();for(let i=0;i<7;i++){const a=i/7*6.283,rr=1+(R()-.5)*.3;const px=Math.cos(a)*rx*rr,py=Math.sin(a)*ry*rr;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.closePath();
    maFillLit(0,0,Math.max(rx,ry),col,maS(col,50),maS(col,-55));ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();ctx.save();ctx.clip();ctx.strokeStyle='rgba(255,255,255,.2)';ctx.lineWidth=s*.01;ctx.beginPath();ctx.moveTo(-rx*.6,-ry*.2);ctx.lineTo(rx*.3,-ry*.7);ctx.stroke();ctx.restore();ctx.restore();};
  const vein=(x,y,a,l)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.strokeStyle=`rgba(170,215,255,${(.6+.4*glow).toFixed(3)})`;ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(l*.5,l*.1);ctx.lineTo(l,-l*.05);ctx.stroke();ctx.restore();};
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.1:0;rock(k*s*.25,-s*.22-l,s*.12,s*.13,k<0?maS(C,-30):C,1+k);rock(k*s*.25+s*.04,-s*.07-l,s*.15,s*.08,k<0?maS(C,-35):maS(C,-10),3+k);}
  ctx.save();ctx.translate(0,-bob);
  rock(-s*.45,-s*.75,s*.18,s*.2,maS(C,-30),10,.3);
  rock(0,-s*.65,s*.5,s*.36,C,11);rock(-s*.25,-s*.88,s*.25,s*.2,maS(C,-8),12,.4);rock(s*.3,-s*.82,s*.22,s*.2,maS(C,6),13,-.3);
  vein(-s*.3,-s*.55,-.3,s*.35);vein(s*.05,-s*.45,-.8,s*.3);ctx.globalCompositeOperation='lighter';maGlow(-s*.1,-s*.6,s*.35,'#a8d8ff',.25*glow);ctx.globalCompositeOperation=op;
  rock(s*.52,-s*.72,s*.15,s*.18,C,14,.2);
  // head
  const hx=s*.1,hy=-s*1.22;rock(hx,hy,s*.28,s*.25,maS(C,8),20);
  maCrystal(hx-s*.05,hy-s*.18,s*.3,s*.06,-.15,t,1);maCrystal(hx+s*.08,hy-s*.16,s*.18,s*.04,.3,t,2);
  for(const ex of [hx,hx+s*.15]){ctx.fillStyle='#0a0c14';maE(ex,hy,s*.05,s*.045);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(ex,hy,s*.12,'#80c0ff',.7*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#e0f4ff';maE(ex,hy,s*.022,angry?s*.012:s*.022);ctx.fill();}
  ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(hx,hy+s*.12);ctx.lineTo(hx+s*.13,hy+s*(angry?.1:.13));ctx.stroke();
  ctx.restore();
  // trickling gravel
  for(let i=0;i<3;i++){const k=((t*.8+i/3+ph*.1)%1);ctx.fillStyle='#6a6a7a';maE(-s*.5+i*s*.1,-s*.5+k*s*.5,s*.025,s*.02);ctx.fill();}});

// Cliff Goat: a mountain goat of Eaglecrest. A thick shaggy coat of creamy white with longer fur hanging from the
// belly, a beard, sturdy legs with black split hooves, ridged horns that curl back from the brow; amber eyes with
// sideways pupils; it chews, stamps, and leaps.
maLook('cliffgoat',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*9:0,bob=mv?Math.abs(Math.sin(run))*s*.08:0,chew=Math.sin(t*6+ph),C='#d8d0c0',CL='#fffaf0',CD='#4a4234';
  maGround(s*1.0);
  const leg=(hx,p,far,back)=>{const sw=mv?Math.sin(run+p):0,l=mv?Math.max(0,Math.cos(run+p))*s*.14:0,c=far?maS(C,-45):maS(C,-10),fx=hx+sw*s*.25,kx=hx+(back?-s*.08:s*.03)+sw*s*.1,ky=-s*.38-l*.5;
    ctx.lineCap='round';ctx.strokeStyle=maS(c,-60);ctx.lineWidth=s*.17;ctx.beginPath();ctx.moveTo(hx,-s*.65+bob);ctx.lineTo(kx,ky);ctx.lineTo(fx,-l-s*.05);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.13;ctx.stroke();
    ctx.fillStyle='#14100a';ctx.beginPath();ctx.moveTo(fx-s*.05,-l-s*.08);ctx.lineTo(fx+s*.06,-l-s*.08);ctx.lineTo(fx+s*.07,-l);ctx.lineTo(fx-s*.05,-l);ctx.fill();ctx.strokeStyle='#4a4030';ctx.lineWidth=s*.01;ctx.beginPath();ctx.moveTo(fx+s*.01,-l-s*.07);ctx.lineTo(fx+s*.01,-l);ctx.stroke();};
  leg(s*.35,Math.PI,true,false);leg(-s*.38,0,true,true);
  ctx.save();ctx.translate(0,-bob);
  ctx.fillStyle='#e8e0d0';maE(-s*.6,-s*.95,s*.07,s*.1);ctx.fill();
  const B=new Path2D();B.moveTo(-s*.6,-s*.85);B.bezierCurveTo(-s*.65,-s*1.15,s*.2,-s*1.15,s*.45,-s*1.05);B.bezierCurveTo(s*.7,-s*.95,s*.65,-s*.6,s*.45,-s*.5);for(let i=0;i<=8;i++){const x=s*.45-i*s*.13,y=-s*(.42+((i*5)%3)*.03)+Math.sin(t*2+i)*s*.01;B.lineTo(x,y);}B.quadraticCurveTo(-s*.68,-s*.6,-s*.6,-s*.85);B.closePath();
  maFillP(B,0,-s*.8,s*.65,C,CL,CD);ctx.save();ctx.clip(B);maStrands(0,-s*.75,s*.6,s*.3,C,90,s*.09,101);ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(B);
  // head
  const hx=s*.6,hy=-s*1.2,look=angry?.35:Math.sin(t*.5+ph)*.06;ctx.save();ctx.translate(hx,hy);ctx.rotate(look);
  // horns
  const horn=(far)=>{ctx.save();ctx.translate(far?-s*.06:0,-s*.12);ctx.strokeStyle=far?'#6a5a40':'#8a7858';ctx.lineCap='round';ctx.lineWidth=s*.1;ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-s*.15,-s*.25,-s*.45,-s*.25,-s*.45,-s*.02);ctx.quadraticCurveTo(-s*.42,s*.12,-s*.3,s*.08);ctx.stroke();
    ctx.strokeStyle=far?'#8a7a5a':'#b8a888';ctx.lineWidth=s*.06;ctx.stroke();ctx.strokeStyle='rgba(60,50,30,.6)';ctx.lineWidth=s*.01;for(let i=0;i<6;i++){const a=-1.2-i*.45,r=s*.2;ctx.beginPath();ctx.arc(-s*.22,-s*.05,r,a-.12,a+.12);ctx.stroke();}ctx.restore();};
  horn(true);
  ctx.save();ctx.translate(-s*.1,-s*.05);ctx.rotate(-.5+Math.sin(t*.8+ph)*.15);maBody(-s*.12,0,s*.12,s*.04,maS(C,-10),{edge:CD,lw:s*.012});ctx.restore();
  ctx.beginPath();ctx.moveTo(-s*.15,-s*.12);ctx.quadraticCurveTo(s*.05,-s*.2,s*.28,s*.08);ctx.quadraticCurveTo(s*.3,s*.16,s*.2,s*.17);ctx.quadraticCurveTo(0,s*.12,-s*.15,s*.1);ctx.closePath();maFillLit(s*.05,0,s*.25,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();
  // beard
  ctx.fillStyle='#e8e0d0';ctx.beginPath();ctx.moveTo(s*.08,s*.12);ctx.quadraticCurveTo(s*.1,s*.35+chew*s*.01,s*.02,s*.42);ctx.quadraticCurveTo(s*0,s*.28,-s*.02,s*.12);ctx.fill();ctx.strokeStyle='rgba(120,110,90,.6)';ctx.lineWidth=s*.008;ctx.stroke();
  ctx.fillStyle='#4a3a2a';maE(s*.25,s*.08,s*.025,s*.015);ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(s*.27,s*.14+chew*s*.01);ctx.lineTo(s*.17,s*.14);ctx.stroke();
  maBody(s*.04,-s*.06,s*.045,s*.04,'#d8a030',{lw:s*.008});ctx.fillStyle='#0a0604';maE(s*.04,-s*.06,s*.035,s*.012);ctx.fill();ctx.fillStyle='#fff';maE(s*.03,-s*.075,s*.01,s*.008);ctx.fill();
  horn(false);ctx.restore();ctx.restore();
  leg(-s*.35,Math.PI,false,true);leg(s*.38,0,false,false);});

// Crag Kestrel: a falcon of the crag winds that hovers in place. Rufous back spotted black, blue-grey head and tail,
// cream breast streaked brown, a black "moustache" stripe, a hooked yellow-tipped beak, sharp dark eyes ringed yellow;
// long pointed wings that flutter fast while hovering; its tail fanned out, black-banded at the tip; yellow feet tucked.
maLook('cragkestrel',.6,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.6+Math.sin(t*1.5+ph)*s*.06,beat=Math.sin(t*(mv?14:18)+ph),C='#c8803a',CD='#2a160a';
  ctx.fillStyle='rgba(0,0,0,.18)';maE(0,0,s*.45,s*.1);ctx.fill();
  ctx.save();ctx.translate(0,fy);ctx.rotate(mv?.25:-.15);
  const wing=(far)=>{const a=beat*(far?.55:.7);ctx.save();ctx.translate(-s*.05,-s*.08);ctx.scale(1,far?.75:1);ctx.rotate(-.3-a);const c=far?maS(C,-40):C;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-s*.4,-s*.35,-s*1.15,-s*.2);ctx.quadraticCurveTo(-s*.7,-s*.02,-s*.2,s*.12);ctx.closePath();maFillLit(-s*.5,-s*.1,s*.5,c,maS(c,40),maS(c,-50));
    ctx.save();ctx.clip();ctx.fillStyle=far?'#1a1008':'#2a1a10';ctx.beginPath();ctx.moveTo(-s*.75,-s*.3);ctx.quadraticCurveTo(-s*1.0,-s*.25,-s*1.15,-s*.2);ctx.quadraticCurveTo(-s*.8,-s*.05,-s*.6,0);ctx.closePath();ctx.fill();for(let i=0;i<8;i++){maE(-s*(.15+i*.07),-s*(.05+(i%3)*.06),s*.025,s*.015);ctx.fill();}
    ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=s*.008;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(-s*(.6+i*.08),-s*.22+i*s*.01);ctx.lineTo(-s*(.55+i*.08),-s*.02+i*s*.02);ctx.stroke();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();ctx.restore();};
  wing(true);
  // fanned tail
  ctx.save();ctx.translate(-s*.35,s*.02);ctx.rotate(.25+Math.sin(t*3+ph)*.05);ctx.beginPath();ctx.moveTo(0,-s*.04);ctx.lineTo(-s*.5,-s*.15);ctx.quadraticCurveTo(-s*.58,s*.02,-s*.5,s*.15);ctx.lineTo(0,s*.05);ctx.closePath();maFillLit(-s*.25,0,s*.3,'#7a8a9a','#b8c8d8','#2a3440');ctx.save();ctx.clip();ctx.fillStyle='#14181e';ctx.fillRect(-s*.5,-s*.2,s*.08,s*.4);ctx.fillStyle='#e8e0d0';ctx.fillRect(-s*.56,-s*.2,s*.04,s*.4);ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();ctx.restore();
  // body
  const B=new Path2D();B.moveTo(-s*.4,0);B.bezierCurveTo(-s*.3,-s*.25,s*.15,-s*.28,s*.3,-s*.15);B.bezierCurveTo(s*.38,-s*.02,s*.25,s*.15,0,s*.15);B.quadraticCurveTo(-s*.3,s*.12,-s*.4,0);B.closePath();maFillP(B,0,0,s*.35,C,maS(C,40),maS(C,-50));
  ctx.save();ctx.clip(B);ctx.fillStyle='#f0e0c0';maE(s*.08,s*.08,s*.25,s*.1);ctx.fill();ctx.fillStyle='rgba(90,50,20,.55)';for(let i=0;i<8;i++){maE(s*(-.1+i*.05),s*(.05+(i%2)*.04),s*.012,s*.025);ctx.fill();}ctx.fillStyle='#1a1008';for(let i=0;i<6;i++){maE(-s*.2+i*s*.07,-s*.12,s*.018,s*.012);ctx.fill();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke(B);
  // feet tucked
  ctx.strokeStyle='#e8b030';ctx.lineWidth=s*.03;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(s*.02,s*.14);ctx.lineTo(-s*.04,s*.22);ctx.moveTo(s*.08,s*.14);ctx.lineTo(s*.03,s*.22);ctx.stroke();
  // head
  const hx=s*.32,hy=-s*.2;maBody(hx,hy,s*.14,s*.13,'#7a8a9a',{lite:'#c0ccd8',edge:CD,lw:s*.015});ctx.fillStyle='#f4ecd8';maE(hx+s*.05,hy+s*.07,s*.08,s*.05);ctx.fill();
  ctx.fillStyle='#14100a';ctx.beginPath();ctx.moveTo(hx+s*.02,hy);ctx.lineTo(hx+s*.05,hy+s*.12);ctx.lineTo(hx+s*.0,hy+s*.12);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(hx+s*.1,hy-s*.04);ctx.quadraticCurveTo(hx+s*.24,hy-s*.03,hx+s*.22,hy+s*.06);ctx.lineTo(hx+s*.12,hy+s*.03);ctx.closePath();maFillLit(hx+s*.15,hy,s*.08,'#3a3a44','#8a8a9a','#0a0a10');ctx.fillStyle='#e8c030';maE(hx+s*.11,hy-s*.01,s*.025,s*.025);ctx.fill();
  ctx.fillStyle='#f0c020';maE(hx+s*.04,hy-s*.04,s*.04,s*.04);ctx.fill();maEye(hx+s*.04,hy-s*.04,s*.03,'#1a0a04',t,{seed:ph,noWhite:true,every:5});if(angry){ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(hx-s*.02,hy-s*.1);ctx.lineTo(hx+s*.09,hy-s*.06);ctx.stroke();}
  wing(false);
  ctx.restore();});

// Storm Wisp: a crackling knot of thunderhead. A swirling dark-grey storm cloud with a pale blue-white core that
// flickers with lightning; angry little eyes of white light; wind streaks whirl round it; tiny forks of lightning
// leap out, and a patter of rain falls beneath.
maLook('stormwisp',.7,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.45+Math.sin(t*2+ph)*s*.1,fl=Math.sin(t*23+ph)>.6||Math.sin(t*7.3+ph)>.92?1:0,op=ctx.globalCompositeOperation;
  // rain
  ctx.strokeStyle='rgba(170,200,230,.6)';ctx.lineWidth=s*.012;for(let i=0;i<8;i++){const k=((t*1.8+i/8+ph*.1)%1),x=(i-3.5)*s*.09-k*s*.08,y=fy+s*.3+k*(-fy-s*.3);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-s*.03,y+s*.1);ctx.stroke();}
  ctx.globalCompositeOperation='lighter';maGlow(0,fy,s*.9,'#a8d8ff',.2+.35*fl);ctx.globalCompositeOperation=op;
  // wind streaks behind
  const streak=(front)=>{ctx.strokeStyle=front?'rgba(230,240,255,.6)':'rgba(180,200,230,.4)';ctx.lineWidth=s*.02;ctx.lineCap='round';for(let i=0;i<2;i++){const a0=t*3+i*Math.PI+ph;ctx.beginPath();for(let j=0;j<=12;j++){const a=a0+j*.15,sn=Math.sin(a);if((sn>0)!==front)continue;const x=Math.cos(a)*s*.6,y=fy+sn*s*.18-s*.05+i*s*.12;ctx.lineTo(x,y);}ctx.stroke();}};
  streak(false);
  // cloud puffs, dark
  const puffs=[[-.3,.05,.28],[.3,.02,.3],[0,-.2,.34],[-.15,.18,.25],[.2,.18,.25],[0,.04,.36]];
  puffs.forEach(([x,y,r],i)=>{const px=x*s+Math.sin(t*2+i)*s*.02,py=fy+y*s+Math.cos(t*1.6+i)*s*.02,rr=r*s;const g=ctx.createRadialGradient(px+LX*rr*.35,py-rr*.4,rr*.1,px,py,rr);g.addColorStop(0,fl?'#e8f0ff':'#a8b4c8');g.addColorStop(.6,'#5a6478');g.addColorStop(1,'#2a3040');ctx.fillStyle=g;maE(px,py,rr,rr*.88);ctx.fill();});
  // core glow
  ctx.globalCompositeOperation='lighter';maGlow(0,fy+s*.05,s*.3,'#c8e8ff',.4+.5*fl);ctx.globalCompositeOperation=op;
  // eyes
  for(const ex of [-s*.05,s*.14]){ctx.globalCompositeOperation='lighter';maGlow(ex,fy,s*.08,'#e0f4ff',.7);ctx.globalCompositeOperation=op;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(ex-s*.05,fy-s*(angry?.03:.01));ctx.lineTo(ex+s*.05,fy+s*(angry?.0:-.01));ctx.lineTo(ex+s*.03,fy+s*.03);ctx.lineTo(ex-s*.03,fy+s*.03);ctx.closePath();ctx.fill();}
  streak(true);
  // lightning forks
  if(fl||angry&&Math.sin(t*11)>.5){const R=seeded(Math.floor(t*8)+3);for(let k=0;k<2;k++){let x=(R()-.5)*s*.5,y=fy+s*.2;ctx.strokeStyle='#f0f8ff';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(x,y);for(let i=0;i<4;i++){x+=(R()-.5)*s*.25;y+=s*(.1+R()*.12);ctx.lineTo(x,y);}ctx.stroke();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(160,210,255,.6)';ctx.lineWidth=s*.07;ctx.stroke();ctx.globalCompositeOperation=op;}}});

// Skyclaw the Roc: the giant eagle that rules Eaglecrest. Huge broad wings of dark brown feathers with ragged
// fingered tips and paler bars, a golden-brown body, a proud white head and ruff, a massive hooked golden beak, fierce
// glowing amber eyes under a stern brow; great yellow talons with black claws hang below; a fanned white tail. It
// flies with slow heavy beats; storm wind streams off its wingtips; when angry it screams with its beak open.
maLook('skyclaw',1.3,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,beat=Math.sin(t*(angry?4.5:3)+ph),fy=-s*1.55-beat*s*.1,C='#6a4a30',CL='#b08a60',CD='#1a0e06',op=ctx.globalCompositeOperation;
  ctx.fillStyle='rgba(0,0,0,.22)';maE(0,0,s*1.4,s*.3);ctx.fill();
  ctx.save();ctx.translate(0,fy);
  const wing=(far)=>{const a=beat*(far?.45:.6);ctx.save();ctx.translate(-s*.1,-s*.2);if(far)ctx.scale(.85,.8);ctx.rotate(-.15-a);const c=far?maS(C,-35):C;
    const W=new Path2D();W.moveTo(s*.1,-s*.05);W.bezierCurveTo(-s*.4,-s*.6,-s*1.2,-s*.75,-s*1.9,-s*.5);for(let i=0;i<6;i++){const x=-s*1.9+i*s*.15,y=-s*.5+i*s*.08;W.lineTo(x-s*.25,y+s*.12);W.lineTo(x+s*.05,y+s*.06);}W.quadraticCurveTo(-s*.6,s*.15,s*.1,s*.2);W.closePath();
    maFillP(W,-s*.8,-s*.25,s*1.0,c,maS(c,40),maS(c,-50));ctx.save();ctx.clip(W);ctx.strokeStyle='rgba(220,190,140,.35)';ctx.lineWidth=s*.03;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-s*.2-i*s*.25,-s*.35+i*s*.02);ctx.lineTo(-s*.35-i*s*.25,s*.1);ctx.stroke();}
    ctx.strokeStyle='rgba(10,5,0,.45)';ctx.lineWidth=s*.012;for(let i=0;i<14;i++){const x=-s*.2-i*s*.12;ctx.beginPath();ctx.moveTo(x,-s*.3);ctx.lineTo(x-s*.12,s*.12);ctx.stroke();}ctx.fillStyle='rgba(255,230,180,.25)';maE(-s*.4,-s*.35,s*.4,s*.05,-.15);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(W);
    if(!far&&beat<-.3){ctx.strokeStyle='rgba(230,240,255,.5)';ctx.lineWidth=s*.02;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-s*1.8+i*s*.1,-s*.4+i*s*.08);ctx.lineTo(-s*2.4+i*s*.1,-s*.3+i*s*.08);ctx.stroke();}}ctx.restore();};
  wing(true);
  // tail
  ctx.save();ctx.translate(-s*.55,s*.1);ctx.rotate(.15);ctx.beginPath();ctx.moveTo(0,-s*.1);ctx.lineTo(-s*.6,-s*.25);for(let i=0;i<5;i++)ctx.lineTo(-s*(.65-((i%2)*.06)),-s*.25+i*s*.12);ctx.lineTo(0,s*.12);ctx.closePath();maFillLit(-s*.3,0,s*.4,'#f0e8d8','#ffffff','#8a7a60');ctx.strokeStyle='#4a3a20';ctx.lineWidth=s*.015;ctx.stroke();ctx.restore();
  // talons
  for(const k of [0,1]){const x=s*(.05+k*.15),sw=Math.sin(t*2+k)*.1+(angry?-.3:0);ctx.save();ctx.translate(x,s*.25);ctx.rotate(sw);ctx.strokeStyle=k?'#e8b030':'#b88820';ctx.lineWidth=s*.08;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,-s*.05);ctx.lineTo(0,s*.25);ctx.stroke();
    for(const a of [-.6,0,.6,2.6]){ctx.save();ctx.translate(0,s*.25);ctx.rotate(a+1.57);ctx.strokeStyle=k?'#e8b030':'#b88820';ctx.lineWidth=s*.05;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.12,0);ctx.stroke();ctx.fillStyle='#14100a';ctx.beginPath();ctx.moveTo(s*.11,-s*.025);ctx.quadraticCurveTo(s*.22,0,s*.18,s*.08);ctx.lineTo(s*.11,s*.025);ctx.fill();ctx.restore();}ctx.restore();}
  // body
  const B=new Path2D();B.moveTo(-s*.65,0);B.bezierCurveTo(-s*.5,-s*.45,s*.3,-s*.5,s*.55,-s*.25);B.bezierCurveTo(s*.65,0,s*.4,s*.3,0,s*.3);B.quadraticCurveTo(-s*.5,s*.25,-s*.65,0);B.closePath();maFillP(B,0,0,s*.6,'#9a6a3a',CL,CD);
  ctx.save();ctx.clip(B);ctx.strokeStyle='rgba(30,15,5,.4)';ctx.lineWidth=s*.015;for(let i=0;i<20;i++){const x=-s*.5+(i%7)*s*.15,y=-s*.25+Math.floor(i/7)*s*.18;ctx.beginPath();ctx.arc(x,y,s*.08,.3,2.8);ctx.stroke();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(B);
  // white head and ruff
  const hx=s*.62,hy=-s*.42;maFur(hx-s*.12,hy+s*.12,s*.25,s*.2,'#f0e8d8',16,s*.1,.5,3.6);maBody(hx,hy,s*.26,s*.24,'#f4ead8',{lite:'#ffffff',edge:'#6a5a40',lw:s*.02});
  ctx.strokeStyle='rgba(150,130,100,.5)';ctx.lineWidth=s*.01;for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(hx-s*.1+i*s*.04,hy+s*.05,s*.06,.5,2.5);ctx.stroke();}
  // beak
  const op2=angry?.12+Math.abs(Math.sin(t*6))*.1:0;ctx.save();ctx.translate(hx+s*.18,hy+s*.02);ctx.beginPath();ctx.moveTo(-s*.05,-s*.1);ctx.quadraticCurveTo(s*.25,-s*.12,s*.32,s*.08);ctx.quadraticCurveTo(s*.3,s*.16,s*.24,s*.12);ctx.quadraticCurveTo(s*.15,s*.04,-s*.02,s*.04);ctx.closePath();maFillLit(s*.1,-s*.02,s*.2,'#e8b030','#fff0a0','#7a5010');ctx.strokeStyle='#4a3008';ctx.lineWidth=s*.015;ctx.stroke();
  ctx.save();ctx.rotate(op2);ctx.beginPath();ctx.moveTo(-s*.02,s*.05);ctx.quadraticCurveTo(s*.12,s*.06,s*.2,s*.12);ctx.quadraticCurveTo(s*.08,s*.14,-s*.02,s*.1);ctx.closePath();maFillLit(s*.08,s*.08,s*.12,'#d8a020','#ffe080','#6a4008');ctx.stroke();ctx.restore();
  if(op2>0){ctx.fillStyle='#6a1010';ctx.beginPath();ctx.moveTo(0,s*.05);ctx.lineTo(s*.2,s*.1);ctx.lineTo(s*.15,s*.12+op2*s*.3);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#3a2008';maE(s*.06,-s*.04,s*.02,s*.012);ctx.fill();ctx.restore();
  // fierce eye under brow
  const ex=hx+s*.08,ey=hy-s*.06;ctx.globalCompositeOperation='lighter';maGlow(ex,ey,s*.12,'#ffc040',.45);ctx.globalCompositeOperation=op;ctx.fillStyle='#ffc840';maE(ex,ey,s*.05,s*.045);ctx.fill();ctx.fillStyle='#0a0604';maE(ex+s*.01,ey,s*.025,s*.03);ctx.fill();ctx.fillStyle='#fff';maE(ex,ey-s*.015,s*.01,s*.01);ctx.fill();
  ctx.fillStyle='#e8dcc8';ctx.beginPath();ctx.moveTo(ex-s*.1,ey-s*.03);ctx.quadraticCurveTo(ex,ey-s*.12,ex+s*.12,ey-s*.03-(angry?-s*.02:0));ctx.lineTo(ex+s*.1,ey-s*.06);ctx.quadraticCurveTo(ex,ey-s*.1,ex-s*.1,ey-s*.06);ctx.fill();ctx.strokeStyle='#6a5a40';ctx.lineWidth=s*.012;ctx.stroke();
  wing(false);
  ctx.restore();});

/* =============== Redrock Canyon =============== */

// a lumpy stone or clod: a lit polygon with speckles and a crack (seeded so it holds its shape)
function maStone(x,y,rx,ry,col,seed,edge,rot){const R=seeded(seed);ctx.save();ctx.translate(x,y);if(rot)ctx.rotate(rot);ctx.beginPath();
  for(let i=0;i<8;i++){const a=i/8*6.283,rr=1+(R()-.5)*.26;const px=Math.cos(a)*rx*rr,py=Math.sin(a)*ry*rr;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.closePath();
  maFillLit(0,0,Math.max(rx,ry),col,maS(col,45),maS(col,-55));ctx.save();ctx.clip();
  for(let i=0;i<12;i++){ctx.fillStyle=R()<.5?'rgba(0,0,0,.14)':'rgba(255,255,255,.12)';maE((R()-.5)*rx*1.7,(R()-.5)*ry*1.7,Math.max(.5,rx*.06),Math.max(.5,rx*.06));ctx.fill();}
  ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=Math.max(.5,rx*.05);ctx.beginPath();ctx.moveTo((R()-.5)*rx,-ry);ctx.lineTo((R()-.5)*rx*.6,0);ctx.lineTo((R()-.5)*rx,ry*.6);ctx.stroke();ctx.restore();
  ctx.strokeStyle=edge||maS(col,-85);ctx.lineWidth=Math.max(.6,Math.max(rx,ry)*.1);ctx.stroke();ctx.restore();}

// Clay Golem: a lumbering figure of wet red canyon clay, shaped by hand. Smooth, slumped forms with finger-grooves
// dragged through them, darker where wet and paler where the sun has cracked them dry; a round head with two holes
// pressed in for eyes that glow warm gold and a mouth-slit; clumps fall from its arms as it walks, and a few pebbles and
// a tuft of dry grass are stuck in it.
maLook('claygolem',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*4):0,sag=Math.sin(t*1.3+ph)*.02,C='#b85a3a',CL='#e8a078',CD='#3a140a',glow=.6+.4*Math.sin(t*(angry?5:1.7)+ph),op=ctx.globalCompositeOperation;
  maGround(s*1.0);
  const blob=(p,cx,cy,r,col)=>{maFillP(p,cx,cy,r,col,maS(col,45),maS(col,-50));ctx.save();ctx.clip(p);ctx.strokeStyle='rgba(60,20,10,.35)';ctx.lineWidth=s*.02;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(cx-r*.6+i*r*.3,cy-r);ctx.quadraticCurveTo(cx-r*.5+i*r*.32,cy,cx-r*.6+i*r*.3,cy+r);ctx.stroke();}
    ctx.strokeStyle='rgba(255,220,190,.35)';ctx.lineWidth=s*.008;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(cx+r*(.1+i*.1),cy-r*.4+i*r*.1);ctx.lineTo(cx+r*(.2+i*.1),cy-r*.3+i*r*.12);ctx.lineTo(cx+r*(.15+i*.1),cy-r*.2+i*r*.1);ctx.stroke();}
    ctx.fillStyle='rgba(255,230,200,.3)';maE(cx+LX*r*.3,cy-r*.5,r*.35,r*.1);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.03;ctx.stroke(p);};
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.12:0,x=k*s*.28+(mv?st*k*s*.08:0);const L=new Path2D();L.moveTo(x-s*.17,-s*.75);L.quadraticCurveTo(x-s*.22,-s*.3,x-s*.24,-l);L.lineTo(x+s*.22,-l);L.quadraticCurveTo(x+s*.2,-s*.4,x+s*.16,-s*.75);L.closePath();blob(L,x,-s*.4,s*.25,k<0?maS(C,-30):C);}
  ctx.save();ctx.translate(0,-s*.8);ctx.scale(1+sag,1-sag);ctx.translate(0,s*.8);
  const arm=(far)=>{const k=far?-1:1,sw=angry?Math.sin(t*3.5+(far?1:0))*.3:Math.sin(t*1.2+ph+(far?1.3:0))*.07,c=far?maS(C,-30):C;ctx.save();ctx.translate(k*s*.55,-s*1.35);ctx.rotate(k*.1+sw);
    const A=new Path2D();A.moveTo(-s*.15,0);A.quadraticCurveTo(-s*.2,s*.4,-s*.2,s*.65);A.quadraticCurveTo(0,s*.85,s*.2,s*.65);A.quadraticCurveTo(s*.2,s*.3,s*.15,0);A.closePath();blob(A,0,s*.35,s*.22,c);
    const dk=((t*.4+ph+(far?.5:0))%1);if(dk<.5){ctx.fillStyle=maS(c,-15);maE(0,s*.8+dk*s*.7,s*.05,s*.04);ctx.fill();}ctx.restore();};
  arm(true);
  const B=new Path2D();B.moveTo(-s*.5,-s*.75);B.bezierCurveTo(-s*.75,-s*1.2,-s*.6,-s*1.55,-s*.1,-s*1.6);B.bezierCurveTo(s*.55,-s*1.62,s*.75,-s*1.25,s*.5,-s*.75);B.quadraticCurveTo(0,-s*.6,-s*.5,-s*.75);B.closePath();blob(B,0,-s*1.15,s*.6,C);
  for(const [x,y,c] of [[-s*.25,-s*1.0,'#8a8a80'],[s*.3,-s*1.3,'#c8b8a0'],[s*.1,-s*.9,'#6a5a50']])maBody(x,y,s*.04,s*.035,c,{lw:s*.008});
  ctx.strokeStyle='#c8b060';ctx.lineWidth=s*.012;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-s*.35,-s*1.4);ctx.lineTo(-s*.42+i*s*.03,-s*1.55-Math.sin(t*2+i)*s*.02);ctx.stroke();}
  const hx=s*.06,hy=-s*1.82;const H=new Path2D();H.ellipse(hx,hy,s*.26,s*.24,0,0,7);blob(H,hx,hy,s*.26,maS(C,6));
  for(const ex of [hx-s*.07,hx+s*.11]){ctx.fillStyle='#2a0a04';maE(ex,hy-s*.02,s*.05,s*.055);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(ex,hy-s*.02,s*.12,'#ffc060',.6*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#ffe0a0';maE(ex,hy-s*.02,s*.02,angry?s*.012:s*.022);ctx.fill();}
  ctx.strokeStyle='#2a0a04';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(hx-s*.05,hy+s*.12);ctx.quadraticCurveTo(hx+s*.04,hy+s*(angry?.08:.14),hx+s*.13,hy+s*.11);ctx.stroke();
  ctx.strokeStyle='rgba(60,20,10,.4)';ctx.lineWidth=s*.015;for(const k of [-1,1]){ctx.beginPath();ctx.arc(hx+k*s*.1,hy-s*.08,s*.12,-2.4,-1.8);ctx.stroke();}
  arm(false);ctx.restore();});

// Canyon Vulture: a bald-headed carrion bird of the red rocks. Broad dark wings with ragged fingered primaries and a
// paler silvery band beneath, a ruff of fluffy grey-brown feathers round the neck, a bare wrinkled pinkish head with a
// pale hooked beak and a dark eye; it circles on still wings, tilting, and sometimes flaps heavily.
maLook('canyonvulture',.6,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fl=((t*.3+ph)%1)<.35||angry,beat=fl?Math.sin(t*6+ph):Math.sin(t*1+ph)*.15,tilt=Math.sin(t*.7+ph)*.12,fy=-s*1.45+Math.sin(t*1.1+ph)*s*.1,C='#3a2e28';
  ctx.fillStyle='rgba(0,0,0,.18)';maE(0,0,s*.7,s*.14);ctx.fill();
  ctx.save();ctx.translate(0,fy);ctx.rotate(tilt);
  const wing=(far)=>{const a=beat*(far?.45:.55);ctx.save();ctx.translate(-s*.05,-s*.05);if(far)ctx.scale(.85,.8);ctx.rotate((far?.95:.6)+a);const c=far?'#241c18':C;
    const W=new Path2D();W.moveTo(s*.1,0);W.quadraticCurveTo(-s*.5,-s*.45,-s*1.3,-s*.3);for(let i=0;i<5;i++){const x=-s*1.3+i*s*.12,y=-s*.3+i*s*.07;W.lineTo(x-s*.18,y+s*.1);W.lineTo(x+s*.04,y+s*.05);}W.quadraticCurveTo(-s*.4,s*.18,s*.1,s*.12);W.closePath();
    maFillP(W,-s*.6,-s*.1,s*.7,c,maS(c,40),maS(c,-40));ctx.save();ctx.clip(W);ctx.fillStyle='rgba(200,195,190,.35)';ctx.beginPath();ctx.moveTo(-s*.2,s*.08);ctx.quadraticCurveTo(-s*.7,-s*.05,-s*1.1,-s*.08);ctx.lineTo(-s*1.0,s*.02);ctx.quadraticCurveTo(-s*.6,s*.08,-s*.2,s*.14);ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=s*.01;for(let i=0;i<9;i++){ctx.beginPath();ctx.moveTo(-s*.15-i*s*.11,-s*.25);ctx.lineTo(-s*.25-i*s*.11,s*.12);ctx.stroke();}ctx.restore();ctx.strokeStyle='#100a08';ctx.lineWidth=s*.015;ctx.stroke(W);ctx.restore();};
  wing(true);
  // tail
  ctx.beginPath();ctx.moveTo(-s*.3,-s*.02);ctx.lineTo(-s*.7,-s*.08);ctx.lineTo(-s*.72,s*.05);ctx.lineTo(-s*.3,s*.08);ctx.closePath();maFillLit(-s*.5,0,s*.2,'#2a221e','#5a4a40','#0a0604');
  // body
  maBody(0,0,s*.38,s*.17,'#4a3c34',{lite:'#7a6a5a',edge:'#100a08',lw:s*.015});ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=s*.008;for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(-s*.2+i*s*.08,s*.02,s*.05,.4,2.6);ctx.stroke();}
  // ruff
  maFur(s*.3,-s*.05,s*.12,s*.1,'#a09080',14,s*.07,-1.8,2.2);maBody(s*.3,-s*.05,s*.11,s*.09,'#b8a898',{line:false});
  // bare head
  const hx=s*.5,hy=-s*.12;ctx.strokeStyle='#c88a7a';ctx.lineWidth=s*.07;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(s*.35,-s*.06);ctx.quadraticCurveTo(s*.45,-s*.15,hx,hy);ctx.stroke();
  maBody(hx,hy,s*.09,s*.075,'#d89a8a',{lite:'#f0c0b0',edge:'#5a2a20',lw:s*.012});ctx.strokeStyle='rgba(120,50,40,.5)';ctx.lineWidth=s*.006;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(hx-s*.02,hy+s*.01,s*.03+i*s*.015,1.2,2.4);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(hx+s*.06,hy-s*.03);ctx.quadraticCurveTo(hx+s*.2,hy-s*.03,hx+s*.19,hy+s*.06);ctx.lineTo(hx+s*.07,hy+s*.03);ctx.closePath();maFillLit(hx+s*.12,hy,s*.07,'#e8d8b0','#fff8e0','#6a5a30');ctx.strokeStyle='#3a2a10';ctx.lineWidth=s*.008;ctx.stroke();
  maEye(hx+s*.02,hy-s*.02,s*.02,angry?'#c02010':'#2a1008',t,{seed:ph,noWhite:true,every:4});
  wing(false);
  ctx.restore();});

// Red Scorpion: a big rust-red scorpion of the canyon floor. A segmented armoured body with plates edged darker and a
// paler underside, a long jointed tail arched over its back ending in a swollen amber stinger with a dripping drop of
// venom, two heavy pincers held forward, eight thin legs; small eyes on the head plate gleam. It scuttles, and the
// tail jabs when angry.
maLook('redscorpion',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*14:0,C='#c8703a',CL='#f0b080',CD='#2a1008',jab=angry?Math.max(0,Math.sin(t*3+ph))**4:0;
  maGround(s*1.0);
  const leg=(i,far)=>{const k=i-1.5,hx=k*s*.13,sw=mv?Math.sin(w+i*1.4+(far?Math.PI:0)):0,l=mv?Math.max(0,Math.cos(w+i*1.4+(far?Math.PI:0)))*s*.05:0,c=far?maS(C,-45):C;maLeg(hx,-s*.22,hx+k*s*.1-s*.05,-s*.32-l,hx+k*s*.18-s*.1+sw*s*.06+(far?s*.04:0),-l,s*.035,c);};
  for(let i=0;i<4;i++)leg(i,true);
  // tail: segments arching up and over
  const segs=7,tp=[];for(let i=0;i<=segs;i++){const u=i/segs,a=Math.PI*(.05+u*(1.0-jab*.25))+Math.sin(t*1.5+ph)*.05;tp.push([-s*.38-Math.sin(a)*s*.32+u*s*.12*jab,-s*.28-(1-Math.cos(a))*s*.4]);}
  ctx.strokeStyle=CD;ctx.lineWidth=s*.17;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();tp.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.strokeStyle=maS(C,-15);ctx.lineWidth=s*.13;ctx.stroke();
  for(let i=segs-1;i>=0;i--){const [x,y]=tp[i],r=s*(.1-i*.006);maBody(x,y,r,r*.85,i%2?C:maS(C,-8),{edge:CD,lw:s*.015,lite:CL});}
  const [sx,sy]=tp[segs];ctx.save();ctx.translate(sx,sy);ctx.rotate(.5+jab);maBody(0,0,s*.09,s*.08,'#e8b040',{lite:'#fff0a0',edge:CD,lw:s*.015});ctx.beginPath();ctx.moveTo(s*.06,-s*.03);ctx.quadraticCurveTo(s*.2,0,s*.22,s*.1);ctx.lineTo(s*.06,s*.04);ctx.closePath();ctx.fillStyle='#2a1008';ctx.fill();ctx.restore();
  const dk=((t*.5+ph)%1);ctx.fillStyle='rgba(170,230,80,.85)';maE(sx+s*.15,sy+s*.12+dk*s*.25,s*.02,s*.028);ctx.fill();
  // body: overlapping plates
  for(let i=0;i<5;i++){const x=-s*.3+i*s*.15,r=s*(.17-Math.abs(i-2.5)*.015);maBody(x,-s*.28,r,s*.14,i%2?C:maS(C,6),{edge:CD,lw:s*.015,lite:CL});ctx.strokeStyle='rgba(60,20,5,.5)';ctx.lineWidth=s*.01;ctx.beginPath();ctx.arc(x,-s*.28,r*.8,-2.4,-.7);ctx.stroke();}
  // pincers
  const claw=(far)=>{const c=far?maS(C,-40):C,sn=angry?Math.abs(Math.sin(t*5+(far?1:0))):.15;ctx.save();ctx.translate(s*.38+(far?s*.06:0),-s*.3);ctx.rotate(-.25);maLeg(0,0,s*.18,-s*.08,s*.3,0,s*.05,c);ctx.translate(s*.34,0);
    ctx.beginPath();ctx.moveTo(-s*.05,-s*.07);ctx.bezierCurveTo(s*.12,-s*.14,s*.26,-s*.08,s*.28,0);ctx.lineTo(s*.05,0);ctx.lineTo(-s*.05,s*.06);ctx.closePath();maFillLit(s*.1,-s*.03,s*.15,c,maS(c,45),maS(c,-55));ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
    ctx.save();ctx.rotate(sn*.4);ctx.beginPath();ctx.moveTo(s*.03,s*.01);ctx.quadraticCurveTo(s*.17,s*.05,s*.24,s*.02);ctx.lineTo(s*.04,s*.06);ctx.closePath();maFillLit(s*.12,s*.03,s*.1,c,maS(c,45),maS(c,-55));ctx.stroke();ctx.restore();ctx.restore();};
  claw(true);
  maBody(s*.33,-s*.3,s*.12,s*.1,maS(C,4),{edge:CD,lw:s*.015,lite:CL});for(const [x,y] of [[s*.36,-s*.37],[s*.4,-s*.36]]){ctx.fillStyle='#0a0404';maE(x,y,s*.018,s*.018);ctx.fill();ctx.fillStyle='#fff';maE(x-s*.005,y-s*.006,s*.005,s*.005);ctx.fill();}
  claw(false);
  for(let i=0;i<4;i++)leg(i,false);});

// Quartz Wraith: a ghost bound to the canyon's rose-quartz veins. A translucent pale-pink spirit with a cowled head
// and a tattered body that thins to wisps; shards of rose quartz orbit it and catch the light, and crystal grows from
// its shoulders; two deep red eyes; a faint chiming shimmer.
maLook('quartzwraith',.7,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.45+Math.sin(t*1.8+ph)*s*.1,op=ctx.globalCompositeOperation;
  ctx.fillStyle='rgba(120,40,40,.15)';maE(0,0,s*.5,s*.12);ctx.fill();
  ctx.globalCompositeOperation='lighter';maGlow(0,fy,s*1.0,'#ffd0c0',.25);ctx.globalCompositeOperation=op;
  const shard=(i,front)=>{const a=t*1.1+i*1.571+ph,f=Math.sin(a)>0;if(f!==front)return;const x=Math.cos(a)*s*.75,y=fy-s*.1+Math.sin(a)*s*.2+Math.sin(t*2+i)*s*.06;ctx.save();ctx.translate(x,y);ctx.rotate(t+i);ctx.beginPath();ctx.moveTo(0,-s*.12);ctx.lineTo(s*.05,0);ctx.lineTo(0,s*.08);ctx.lineTo(-s*.05,0);ctx.closePath();
    ctx.fillStyle=front?'rgba(255,200,200,.92)':'rgba(220,160,170,.75)';ctx.fill();ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.moveTo(0,-s*.12);ctx.lineTo(s*.05,0);ctx.lineTo(0,0);ctx.fill();ctx.strokeStyle='#8a4a5a';ctx.lineWidth=s*.008;ctx.stroke();ctx.restore();};
  for(let i=0;i<4;i++)shard(i,false);
  ctx.save();ctx.translate(0,fy);
  const Bd=new Path2D();Bd.moveTo(-s*.32,-s*.2);Bd.bezierCurveTo(-s*.45,-s*.7,s*.4,-s*.75,s*.35,-s*.2);for(let i=0;i<=6;i++){const x=s*.35-i*s*.11,y=s*(.55+(i%2)*.2)+Math.sin(t*3+i)*s*.06-(mv?i*s*.02:0);Bd.lineTo(x-(mv?s*.1:0),y);}Bd.closePath();
  const g=ctx.createLinearGradient(0,-s*.6,0,s*.7);g.addColorStop(0,'rgba(255,225,215,.95)');g.addColorStop(.6,'rgba(240,190,180,.7)');g.addColorStop(1,'rgba(240,190,180,0)');ctx.fillStyle=g;ctx.fill(Bd);ctx.strokeStyle='rgba(160,90,90,.5)';ctx.lineWidth=s*.015;ctx.stroke(Bd);
  maCrystal(-s*.25,-s*.32,s*.22,s*.045,-.6,t,1);maCrystal(s*.27,-s*.3,s*.18,s*.04,.6,t,2);
  ctx.fillStyle='rgba(90,30,40,.75)';maE(s*.03,-s*.33,s*.17,s*.15);ctx.fill();
  for(const ex of [-s*.03,s*.1]){ctx.globalCompositeOperation='lighter';maGlow(ex,-s*.33,s*.09,'#ff4a4a',.6);ctx.globalCompositeOperation=op;ctx.fillStyle='#ff9a8a';maE(ex,-s*.33,s*.028,angry?s*.014:s*.024);ctx.fill();}
  for(const k of [-1,1]){ctx.strokeStyle='rgba(240,200,190,.8)';ctx.lineWidth=s*.05;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(k*s*.28,-s*.1);ctx.quadraticCurveTo(k*s*.45,s*.1,k*s*.35+Math.sin(t*2+k)*s*.05,s*.3);ctx.stroke();}
  ctx.restore();
  for(let i=0;i<4;i++)shard(i,true);});

// Canyon Tyrant: the red-rock giant that rules Redrock Canyon. A towering hulk built of layered sandstone, banded in
// reds, ochres and cream like the canyon walls, with ledges and sheer faces; a crown of jagged rock spires on its head;
// deep-set eyes of molten gold under a ledge of a brow; huge mesa-shouldered arms ending in boulder fists; sand pours
// from its joints and a few hardy desert plants cling to it.
maLook('canyontyrant',1.25,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*3):0,sway=Math.sin(t*.9+ph)*.02+st*.025,CD='#2a0e04',glow=.6+.4*Math.sin(t*(angry?5:1.5)+ph),op=ctx.globalCompositeOperation,bands=['#9a4a2a','#c8683a','#e0a070','#b85a34','#f0d0a0','#a04a28','#d8884a'];
  maGround(s*1.3);
  const strata=(p,x0,y0,x1,y1,seed)=>{ctx.save();ctx.clip(p);const R=seeded(seed);const h=(y1-y0)/bands.length;bands.forEach((c,i)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x0,y0+i*h+(R()-.5)*h*.4);for(let j=1;j<=4;j++)ctx.lineTo(x0+(x1-x0)*j/4,y0+i*h+(R()-.5)*h*.5);ctx.lineTo(x1,y1);ctx.lineTo(x0,y1);ctx.closePath();ctx.fill();});
    const g=ctx.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(.6,'rgba(255,220,180,.12)');g.addColorStop(1,'rgba(0,0,0,.25)');ctx.fillStyle=g;ctx.fillRect(x0,y0,x1-x0,y1-y0);
    ctx.strokeStyle='rgba(40,10,0,.35)';ctx.lineWidth=s*.015;for(let i=0;i<6;i++){const x=x0+(x1-x0)*R();ctx.beginPath();ctx.moveTo(x,y0);ctx.lineTo(x+(R()-.5)*s*.1,y0+(y1-y0)*.6);ctx.stroke();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.035;ctx.stroke(p);};
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.12:0,x=k*s*.35+(mv?st*k*s*.1:0);const L=new Path2D();L.moveTo(x-s*.25,-s*1.0);L.lineTo(x+s*.25,-s*1.0);L.lineTo(x+s*.3,-l);L.lineTo(x-s*.3,-l);L.closePath();strata(L,x-s*.3,-s*1.0,x+s*.3,-l,70+k);}
  ctx.save();ctx.rotate(sway);
  const arm=(far)=>{const k=far?-1:1,sw=angry?Math.sin(t*3+(far?1:0))*.3:Math.sin(t*1+ph+(far?1.3:0))*.06;ctx.save();ctx.translate(k*s*.9,-s*2.2);ctx.rotate(k*.06+sw);
    const A=new Path2D();A.moveTo(-s*.28,-s*.1);A.lineTo(s*.28,-s*.12);A.lineTo(s*.22,s*.85);A.lineTo(-s*.22,s*.85);A.closePath();strata(A,-s*.3,-s*.12,s*.3,s*.85,far?80:81);
    maStone(0,s*1.05,s*.3,s*.26,far?'#7a3a20':'#9a4a2a',far?82:83,CD);if(far){ctx.fillStyle='rgba(0,0,0,.25)';maE(0,s*.4,s*.3,s*.6);ctx.fill();}ctx.restore();};
  arm(true);
  const B=new Path2D();B.moveTo(-s*.7,-s*.95);B.lineTo(-s*1.05,-s*2.3);B.lineTo(-s*.6,-s*2.55);B.lineTo(s*.65,-s*2.55);B.lineTo(s*1.05,-s*2.3);B.lineTo(s*.7,-s*.95);B.closePath();strata(B,-s*1.05,-s*2.55,s*1.05,-s*.95,90);
  // ledges and plants
  ctx.fillStyle='rgba(255,230,190,.35)';for(const [x,y,w] of [[-s*.6,-s*2.0,.4],[s*.1,-s*1.5,.5],[-s*.3,-s*1.15,.3]]){ctx.fillRect(x,y,w*s,s*.03);}
  for(const [x,y] of [[-s*.45,-s*2.02],[s*.45,-s*1.52]]){ctx.strokeStyle='#5a7a3a';ctx.lineWidth=s*.02;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(i-2)*s*.05,y-s*(.1+(i%2)*.05));ctx.stroke();}}
  // pouring sand
  for(let i=0;i<6;i++){const k=((t*.9+i/6+ph*.1)%1);ctx.fillStyle=`rgba(230,180,120,${(.8*(1-k)).toFixed(3)})`;maE(s*.75+Math.sin(i)*s*.05,-s*1.0+k*s*.9,s*.025,s*.03);ctx.fill();}
  // head with spires
  const hx=s*.1,hy=-s*2.85;const H=new Path2D();H.moveTo(hx-s*.38,hy+s*.35);H.lineTo(hx-s*.42,hy-s*.2);H.lineTo(hx+s*.42,hy-s*.22);H.lineTo(hx+s*.38,hy+s*.35);H.closePath();strata(H,hx-s*.42,hy-s*.22,hx+s*.42,hy+s*.35,95);
  for(const [x,h] of [[-s*.32,.4],[-s*.12,.6],[s*.1,.45],[s*.3,.55]]){ctx.beginPath();ctx.moveTo(hx+x-s*.09,hy-s*.18);ctx.lineTo(hx+x-s*.02,hy-s*.18-h*s);ctx.lineTo(hx+x+s*.09,hy-s*.18);ctx.closePath();maFillLit(hx+x,hy-s*.3,s*.15,'#b85a34','#e8a070',CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();}
  ctx.fillStyle='#6a2a14';ctx.fillRect(hx-s*.4,hy-s*.06,s*.8,s*.08);
  for(const ex of [hx-s*.15,hx+s*.18]){ctx.fillStyle='#140604';maE(ex,hy+s*.07,s*.09,s*.055);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(ex,hy+s*.07,s*.2,'#ffb040',.7*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#fff0b0';maE(ex,hy+s*.07,s*.035,angry?s*.02:s*.03);ctx.fill();}
  ctx.strokeStyle='#140604';ctx.lineWidth=s*.035;ctx.beginPath();ctx.moveTo(hx-s*.18,hy+s*.25);ctx.lineTo(hx+s*.2,hy+s*(angry?.22:.25));ctx.stroke();
  arm(false);
  ctx.restore();});

/* =============== Ashfall Barrens =============== */

// Ash Crawler: a pale grey beetle-crab that burrows in the volcanic ash. A domed carapace dusted with ash and pitted
// like pumice, glowing orange where cracks show the heat beneath, many stiff legs, short feelers, a low armoured head
// with small black eyes; ash puffs from under it as it crawls, and embers drift off its back.
maLook('ashcrawler',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*13:0,C='#9a8a8a',CL='#d8d0cc',CD='#1e1818',glow=.55+.45*Math.sin(t*(angry?6:2)+ph),op=ctx.globalCompositeOperation;
  maGround(s*1.0);
  if(mv)for(let i=0;i<3;i++){const k=((t*1.5+i/3)%1);ctx.fillStyle=`rgba(170,160,155,${(.5*(1-k)).toFixed(3)})`;maE(-s*.5-k*s*.4,-s*.05-k*s*.12,s*(.08+k*.15),s*(.05+k*.08));ctx.fill();}
  const leg=(i,far)=>{const k=i-2,hx=k*s*.15,sw=mv?Math.sin(w+i*1.3+(far?Math.PI:0)):0,l=mv?Math.max(0,Math.cos(w+i*1.3+(far?Math.PI:0)))*s*.05:0,c=far?maS(C,-45):maS(C,-15);
    maLeg(hx,-s*.2,hx+k*s*.06-s*.04+(far?s*.03:0),-s*.3-l,hx+k*s*.12-s*.06+sw*s*.07+(far?s*.05:0),-l,s*.04,c);};
  for(let i=0;i<5;i++)leg(i,true);
  const B=new Path2D();B.moveTo(-s*.58,-s*.18);B.bezierCurveTo(-s*.6,-s*.75,s*.45,-s*.8,s*.5,-s*.22);B.quadraticCurveTo(0,-s*.1,-s*.58,-s*.18);B.closePath();
  maFillP(B,0,-s*.4,s*.55,C,CL,CD);ctx.save();ctx.clip(B);const R=seeded(125);for(let i=0;i<30;i++){ctx.fillStyle='rgba(40,30,30,.3)';maE((R()-.5)*s*1.0,-s*(.15+R()*.55),s*.02,s*.016);ctx.fill();}
  ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(-s*.05,-s*.68);ctx.lineTo(-s*.03,-s*.15);ctx.stroke();
  ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,${Math.round(110+60*glow)},30,${(.6+.4*glow).toFixed(3)})`;ctx.lineWidth=s*.025;for(const pts of [[[-s*.4,-s*.4],[-s*.25,-s*.5],[-s*.2,-s*.35]],[[s*.15,-s*.55],[s*.25,-s*.4],[s*.35,-s*.45]],[[-s*.1,-s*.3],[s*.05,-s*.25]]]){ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();}
  maGlow(0,-s*.4,s*.4,'#ff7a20',.15*glow);ctx.globalCompositeOperation=op;
  ctx.fillStyle='rgba(230,225,220,.4)';maE(-s*.1+LX*s*.1,-s*.65,s*.3,s*.05);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(B);
  maBody(s*.5,-s*.22,s*.13,s*.1,maS(C,-15),{edge:CD,lw:s*.02,lite:CL});for(const [x,y] of [[s*.55,-s*.27],[s*.6,-s*.25]]){ctx.fillStyle='#050404';maE(x,y,s*.02,s*.02);ctx.fill();}
  ctx.strokeStyle=CD;ctx.lineWidth=s*.012;for(const k of [0,1]){ctx.beginPath();ctx.moveTo(s*.6,-s*.25);ctx.quadraticCurveTo(s*.75,-s*.4-k*s*.05+Math.sin(t*3+k)*s*.03,s*.85,-s*.35-k*s*.08);ctx.stroke();}
  for(let i=0;i<3;i++){const k=((t*.6+i/3+ph*.1)%1);ctx.fillStyle=`rgba(255,${Math.round(180-k*100)},60,${(.9*(1-k)).toFixed(3)})`;maE(-s*.1+i*s*.15+Math.sin(t+i)*s*.05,-s*.7-k*s*.6,s*.02,s*.02);ctx.fill();}
  for(let i=0;i<5;i++)leg(i,false);});

// Cinder Lizard: a long low lizard of the ash fields with lava in its veins. Charcoal-black scales with a cracked
// pattern that glows orange-red between them, a ridge of ember spines down its back that flicker like little flames,
// a fiery orange belly, a broad head with glowing amber eyes; a forked tongue flicks out; heat shimmer and smoke rise.
maLook('cinderlizard',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*11:0,C='#3a2420',CD='#0a0604',glow=.55+.45*Math.sin(t*(angry?7:2.2)+ph),op=ctx.globalCompositeOperation,R=seeded(126);
  maGround(s*1.05);
  const N=18,pts=[];for(let i=0;i<=N;i++){const u=i/N,x=-s*1.2+u*s*1.95,y=-s*.27-Math.sin(u*Math.PI)*s*.05,r=u<.45?s*(.04+u/.45*.2):u<.82?s*.24:s*(.24-(u-.82)/.18*.06);pts.push([x,y+Math.sin(w-u*6)*s*.02,r]);}
  const leg=(hx,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.06:0,c=far?'#1a100c':C;maLeg(hx,-s*.25,hx+s*.08+sw*s*.06,-s*.14-l,hx+sw*s*.16+s*.08,-l,s*.08,c);for(let i=0;i<4;i++){ctx.strokeStyle=c;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(hx+sw*s*.16+s*.08,-l);ctx.lineTo(hx+sw*s*.16+s*(.03+i*.04),-l+s*.015);ctx.stroke();}};
  leg(s*.45,Math.PI,true);leg(-s*.25,0,true);
  const P=new Path2D();pts.forEach(([x,y,r],i)=>i?P.lineTo(x,y-r):P.moveTo(x,y-r));for(let i=N;i>=0;i--){const [x,y,r]=pts[i];P.lineTo(x,y+r*.8);}P.closePath();
  const g=ctx.createLinearGradient(0,-s*.45,0,-s*.05);g.addColorStop(0,'#5a4038');g.addColorStop(.5,C);g.addColorStop(.72,'#1a100c');g.addColorStop(.8,'#e07a3a');g.addColorStop(1,'#a03a10');ctx.fillStyle=g;ctx.fill(P);
  ctx.save();ctx.clip(P);ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,${Math.round(90+70*glow)},20,${(.45+.4*glow).toFixed(3)})`;ctx.lineWidth=s*.015;
  for(let i=2;i<N;i++){const [x,y,r]=pts[i];ctx.beginPath();ctx.moveTo(x-s*.05,y-r*.6);ctx.lineTo(x,y-r*.2+R()*s*.03);ctx.lineTo(x+s*.05,y-r*.5);ctx.stroke();}ctx.globalCompositeOperation=op;
  ctx.fillStyle='rgba(255,255,255,.15)';for(let i=4;i<N;i+=3){const [x,y,r]=pts[i];maE(x,y-r*.8,s*.05,s*.015);ctx.fill();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.022;ctx.stroke(P);
  // ember spines
  for(let i=4;i<15;i++){const [x,y,r]=pts[i],h=s*(.08+Math.sin(i*1.7+t*6)*.025+(angry?.04:0));ctx.beginPath();ctx.moveTo(x-s*.035,y-r+s*.01);ctx.quadraticCurveTo(x,y-r-h*.6,x+s*.01,y-r-h);ctx.quadraticCurveTo(x+s*.02,y-r-h*.4,x+s*.035,y-r+s*.01);ctx.closePath();
    const sg=ctx.createLinearGradient(0,y-r-h,0,y-r);sg.addColorStop(0,'#fff0a0');sg.addColorStop(.4,'#ff9a30');sg.addColorStop(1,'#a02a08');ctx.fillStyle=sg;ctx.fill();}
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*.45,s*.6,'#ff6a20',.15*glow);ctx.globalCompositeOperation=op;
  // head
  const [hx,hy]=pts[N];maBody(hx+s*.06,hy-s*.01,s*.2,s*.13,C,{lite:'#6a5048',edge:CD,lw:s*.02});
  ctx.globalCompositeOperation='lighter';maGlow(hx+s*.08,hy-s*.09,s*.08,'#ff9a20',.7*glow);ctx.globalCompositeOperation=op;maEye(hx+s*.08,hy-s*.09,s*.045,'#ffb040',t,{seed:ph,noWhite:true,slit:true,every:3.8,lid:CD});
  ctx.strokeStyle='#ff8a30';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(hx+s*.12,hy+s*.05);ctx.lineTo(hx+s*.25,hy+s*.03);ctx.stroke();
  if(((t*.7+ph)%1)<.2){ctx.strokeStyle='#d83a3a';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(hx+s*.25,hy+s*.03);ctx.lineTo(hx+s*.42,hy+s*.02);ctx.lineTo(hx+s*.47,hy-s*.01);ctx.moveTo(hx+s*.42,hy+s*.02);ctx.lineTo(hx+s*.47,hy+s*.05);ctx.stroke();}
  // smoke
  for(let i=0;i<3;i++){const k=((t*.35+i/3+ph*.1)%1);ctx.fillStyle=`rgba(90,85,85,${(.35*(1-k)).toFixed(3)})`;maE(-s*.3+i*s*.3+Math.sin(t+i)*s*.08,-s*.5-k*s*.7,s*(.06+k*.1),s*(.05+k*.08));ctx.fill();}
  leg(-s*.2,Math.PI,false);leg(s*.5,0,false);});

// Ember Husker: a husk of a miner the barrens burned and filled with fire. A stooped figure in a charred leather apron
// and cracked coal-black skin over a body of glowing coals that shine through the cracks and the empty ribs; arms
// ending in red-hot iron gauntlets; a hood over a skull-like face with two fiery eyes; a dying lantern hangs from its
// belt; sparks rain from it and its fists flare when it swings.
maLook('emberhusker',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*5):0,glow=.55+.45*Math.sin(t*(angry?7:2)+ph),op=ctx.globalCompositeOperation,C='#3a2418',CD='#0a0402';
  maGround(s*1.0);
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*1.0,s*1.1,'#ff7a20',.18*glow+.05);ctx.globalCompositeOperation=op;
  const coal=(p)=>{ctx.save();ctx.clip(p);const R=seeded(127);ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,${Math.round(110+60*glow)},30,${(.55+.4*glow).toFixed(3)})`;ctx.lineWidth=s*.02;
    for(let i=0;i<10;i++){let x=(R()-.5)*s*1.2,y=-s*(.3+R()*1.4);ctx.beginPath();ctx.moveTo(x,y);for(let j=0;j<3;j++){x+=(R()-.5)*s*.2;y+=(R()-.5)*s*.2;ctx.lineTo(x,y);}ctx.stroke();}ctx.globalCompositeOperation=op;ctx.restore();};
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.1:0,x=k*s*.2+(mv?st*k*s*.1:0);const L=new Path2D();L.moveTo(x-s*.12,-s*.75);L.lineTo(x+s*.12,-s*.75);L.lineTo(x+s*.13,-s*.1-l);L.lineTo(x-s*.11,-s*.1-l);L.closePath();maFillP(L,x,-s*.4,s*.3,k<0?'#1e120c':C,'#6a4a3a',CD);coal(L);ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke(L);maBody(x+s*.05,-s*.06-l,s*.16,s*.07,'#2a1a10',{edge:CD,lw:s*.015});}
  ctx.save();ctx.translate(s*.05,-s*.75);ctx.rotate(.12+(mv?.05:0));ctx.translate(-s*.05,s*.75);
  const arm=(far)=>{const k=far?-1:1,sw=angry?Math.sin(t*4+(far?1:0))*.5:Math.sin(t*1.4+ph+(far?1.3:0))*.08+st*k*.2;ctx.save();ctx.translate(k*s*.4,-s*1.4);ctx.rotate(-k*.05+sw);
    const A=new Path2D();A.moveTo(-s*.08,0);A.lineTo(s*.08,0);A.lineTo(s*.07,s*.55);A.lineTo(-s*.07,s*.55);A.closePath();maFillP(A,0,s*.25,s*.2,far?'#1e120c':C,'#6a4a3a',CD);coal(A);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke(A);
    const fl=angry?.7+.3*Math.abs(Math.sin(t*4)):.5*glow;ctx.globalCompositeOperation='lighter';maGlow(0,s*.68,s*.25,'#ff7a20',.5*fl);ctx.globalCompositeOperation=op;
    maBody(0,s*.68,s*.14,s*.13,'#c8501a',{lite:'#ffd080',edge:'#3a1006',lw:s*.015});ctx.strokeStyle='rgba(60,15,5,.6)';ctx.lineWidth=s*.012;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(i*s*.05,s*.58);ctx.lineTo(i*s*.05,s*.8);ctx.stroke();}ctx.restore();};
  arm(true);
  // torso: coal body with ribs, apron over
  const B=new Path2D();B.moveTo(-s*.32,-s*.75);B.quadraticCurveTo(-s*.42,-s*1.3,-s*.3,-s*1.55);B.quadraticCurveTo(0,-s*1.65,s*.32,-s*1.55);B.quadraticCurveTo(s*.42,-s*1.3,s*.32,-s*.75);B.closePath();maFillP(B,0,-s*1.15,s*.45,C,'#6a4a3a',CD);
  ctx.save();ctx.clip(B);ctx.globalCompositeOperation='lighter';maGlow(0,-s*1.25,s*.3,'#ffa040',.7*glow);ctx.globalCompositeOperation=op;ctx.strokeStyle='#140804';ctx.lineWidth=s*.04;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-s*.25,-s*1.45+i*s*.1);ctx.quadraticCurveTo(0,-s*1.38+i*s*.1,s*.25,-s*1.45+i*s*.1);ctx.stroke();}ctx.restore();coal(B);ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(B);
  ctx.beginPath();ctx.moveTo(-s*.28,-s*1.1);ctx.lineTo(s*.28,-s*1.1);ctx.lineTo(s*.32,-s*.55);ctx.lineTo(-s*.32,-s*.55);ctx.closePath();maFillLit(0,-s*.85,s*.35,'#5a3a22','#8a6a48','#1a0c04');ctx.save();ctx.clip();ctx.fillStyle='rgba(0,0,0,.35)';const R2=seeded(8);for(let i=0;i<6;i++){maE((R2()-.5)*s*.5,-s*(.6+R2()*.45),s*.06,s*.04);ctx.fill();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  // lantern on the belt
  ctx.strokeStyle='#2a1a10';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(s*.25,-s*.9);ctx.lineTo(s*.3,-s*.75);ctx.stroke();ctx.fillStyle='#2a1a10';ctx.fillRect(s*.24,-s*.75,s*.12,s*.15);const lf=.3+.3*Math.abs(Math.sin(t*9+ph));ctx.fillStyle=`rgba(255,190,90,${(lf+.2).toFixed(2)})`;ctx.fillRect(s*.26,-s*.72,s*.08,s*.09);
  // hooded head
  const hx=s*.05,hy=-s*1.78;ctx.beginPath();ctx.moveTo(hx-s*.24,hy+s*.18);ctx.quadraticCurveTo(hx-s*.3,hy-s*.3,hx+s*.05,hy-s*.3);ctx.quadraticCurveTo(hx+s*.3,hy-s*.25,hx+s*.26,hy+s*.18);ctx.closePath();maFillLit(hx,hy-s*.05,s*.28,'#4a3020','#7a5a40','#140804');ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();
  ctx.fillStyle='#140804';maE(hx+s*.04,hy+s*.02,s*.17,s*.16);ctx.fill();maBody(hx+s*.05,hy+s*.03,s*.13,s*.13,'#2a1a14',{lite:'#5a4030',edge:CD,lw:s*.01});
  for(const ex of [hx,hx+s*.1]){ctx.globalCompositeOperation='lighter';maGlow(ex,hy,s*.09,'#ff9a30',.8*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#ffe080';maE(ex,hy,s*.022,angry?s*.012:s*.02);ctx.fill();}
  ctx.fillStyle='#ff7a20';for(let i=0;i<4;i++)ctx.fillRect(hx-s*.01+i*s*.035,hy+s*.1,s*.02,s*.03);
  arm(false);ctx.restore();
  for(let i=0;i<4;i++){const k=((t*.9+i/4+ph*.1)%1);ctx.fillStyle=`rgba(255,${Math.round(200-k*120)},60,${(.9*(1-k)).toFixed(3)})`;maE(-s*.2+i*s*.15+Math.sin(t*2+i)*s*.05,-s*1.0+k*s*.9,s*.018,s*.018);ctx.fill();}});

// Ash Wraith: a ghost of the people buried when the mountain fell. A grey-white figure made of drifting ash, its edges
// constantly flaking away into specks; a hollow-eyed face of soot with burning red eyes, a mouth open in a silent
// wail; ragged arms reaching; little glowing cinders tumble through its body and grey flakes swirl round it.
maLook('ashwraith',.7,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.45+Math.sin(t*1.6+ph)*s*.1,op=ctx.globalCompositeOperation,R=seeded(128);
  ctx.fillStyle='rgba(60,50,50,.2)';maE(0,0,s*.55,s*.13);ctx.fill();
  // swirling flakes behind
  for(let i=0;i<10;i++){const a=t*.9+i*.63+ph,x=Math.cos(a)*s*.8,y=fy+Math.sin(a*1.3)*s*.6;if(Math.sin(a)>0)continue;ctx.fillStyle='rgba(190,185,180,.55)';maE(x,y,s*.025,s*.015);ctx.fill();}
  ctx.save();ctx.translate(0,fy);
  const Bd=new Path2D();Bd.moveTo(-s*.3,-s*.25);Bd.bezierCurveTo(-s*.42,-s*.72,s*.38,-s*.78,s*.33,-s*.25);for(let i=0;i<=7;i++){const x=s*.33-i*s*.095,y=s*(.5+(i%2)*.22)+Math.sin(t*2.6+i)*s*.07;Bd.lineTo(x-(mv?s*.12:0),y);}Bd.closePath();
  const g=ctx.createLinearGradient(0,-s*.7,0,s*.7);g.addColorStop(0,'rgba(225,220,215,.95)');g.addColorStop(.55,'rgba(160,155,150,.75)');g.addColorStop(1,'rgba(120,115,110,0)');ctx.fillStyle=g;ctx.fill(Bd);
  ctx.save();ctx.clip(Bd);for(let i=0;i<5;i++){const k=((t*.5+i/5)%1);ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,${Math.round(150-k*60)},40,${(.8*(1-k)).toFixed(3)})`;maE(Math.sin(i*2.3+t)*s*.2,s*.5-k*s*.9,s*.022,s*.022);ctx.fill();ctx.globalCompositeOperation=op;}ctx.restore();
  // flaking edge
  for(let i=0;i<8;i++){const k=((t*.7+i/8)%1),a=-2.8+i*.35;ctx.fillStyle=`rgba(200,195,190,${(.7*(1-k)).toFixed(3)})`;maE(Math.cos(a)*s*.38-k*s*.25,-s*.35+Math.sin(a)*s*.3-k*s*.2,s*.03*(1-k*.5),s*.02);ctx.fill();}
  // arms
  for(const k of [-1,1]){const r=angry?Math.sin(t*3+k)*.2:0;ctx.strokeStyle='rgba(200,195,190,.85)';ctx.lineWidth=s*.06;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(k*s*.25,-s*.15);ctx.quadraticCurveTo(k*s*.45,s*(.05-r),k*s*.5+(k>0?s*.1:0),s*(.25-r));ctx.stroke();ctx.lineWidth=s*.015;for(let j=-1;j<=1;j++){ctx.beginPath();ctx.moveTo(k*s*.5+(k>0?s*.1:0),s*(.25-r));ctx.lineTo(k*s*.55+(k>0?s*.12:0)+j*s*.03,s*(.33-r));ctx.stroke();}}
  // face
  ctx.fillStyle='rgba(40,35,35,.75)';maE(s*.03,-s*.4,s*.17,s*.17);ctx.fill();
  for(const ex of [-s*.03,s*.1]){ctx.fillStyle='#0a0606';maE(ex,-s*.44,s*.04,s*.045);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(ex,-s*.44,s*.08,'#ff3a1a',.6);ctx.globalCompositeOperation=op;ctx.fillStyle='#ff8a5a';maE(ex,-s*.44,s*.018,s*.018);ctx.fill();}
  ctx.fillStyle='#0a0606';maE(s*.04,-s*.3,s*.035,s*(angry?.07:.045));ctx.fill();
  ctx.restore();
  for(let i=0;i<10;i++){const a=t*.9+i*.63+ph,x=Math.cos(a)*s*.8,y=fy+Math.sin(a*1.3)*s*.6;if(Math.sin(a)<=0)continue;ctx.fillStyle='rgba(220,215,210,.7)';maE(x,y,s*.025,s*.015);ctx.fill();}});

// Ash Colossus: a giant of black volcanic rock that walked out of the eruption. Plates of cooled basalt and pumice
// stacked into a huge body, the joints and cracks between them running with bright magma; a smouldering crater on its
// back that puffs smoke; a heavy head with a jutting jaw, eyes like vents of fire; boulder fists dripping molten rock;
// ash falls round it and the ground under its feet glows.
maLook('ashcolossus',1.25,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*3):0,sway=Math.sin(t*.9+ph)*.02+st*.025,C='#5a5252',CD='#100c0c',glow=.6+.4*Math.sin(t*(angry?5:1.6)+ph),op=ctx.globalCompositeOperation;
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*.05,s*1.3,'#ff6a20',.25*glow);ctx.globalCompositeOperation=op;maGround(s*1.3);
  const magma=(pts,w)=>{ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,${Math.round(110+70*glow)},30,${(.7+.3*glow).toFixed(3)})`;ctx.lineWidth=w||s*.035;ctx.lineJoin='round';ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.lineWidth=(w||s*.035)*2.5;ctx.strokeStyle=`rgba(255,90,20,${(.25*glow).toFixed(3)})`;ctx.stroke();ctx.globalCompositeOperation=op;};
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.12:0,x=k*s*.38+(mv?st*k*s*.1:0);maStone(x,-s*.65-l,s*.26,s*.35,k<0?maS(C,-30):C,130+k,CD);maStone(x+s*.05,-s*.15-l,s*.32,s*.16,k<0?maS(C,-35):maS(C,-10),132+k,CD);magma([[x-s*.25,-s*.32-l],[x+s*.25,-s*.3-l]]);}
  ctx.save();ctx.rotate(sway);
  const arm=(far)=>{const k=far?-1:1,sw=angry?Math.sin(t*3+(far?1:0))*.3:Math.sin(t*1+ph+(far?1.3:0))*.06,c=far?maS(C,-30):C;ctx.save();ctx.translate(k*s*.95,-s*2.15);ctx.rotate(k*.08+sw);
    maStone(0,s*.1,s*.3,s*.3,c,140+k,CD);maStone(0,s*.6,s*.24,s*.28,c,142+k,CD);magma([[-s*.2,s*.35],[s*.2,s*.33]]);maStone(0,s*1.05,s*.34,s*.28,maS(c,-12),144+k,CD);magma([[-s*.15,s*.95],[0,s*1.05],[s*.18,s*.98]],s*.025);
    const dk=((t*.6+ph+(far?.5:0))%1);ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,140,40,${(1-dk).toFixed(3)})`;maE(s*.05,s*1.3+dk*s*.6,s*.04,s*.05);ctx.fill();ctx.globalCompositeOperation=op;ctx.restore();};
  arm(true);
  maStone(0,-s*1.35,s*.75,s*.5,C,150,CD);maStone(-s*.4,-s*2.05,s*.5,s*.38,maS(C,-8),151,CD);maStone(s*.4,-s*2.08,s*.52,s*.4,maS(C,6),152,CD);
  magma([[-s*.7,-s*1.75],[-s*.2,-s*1.7],[s*.15,-s*1.82],[s*.7,-s*1.7]]);magma([[-s*.05,-s*2.4],[0,-s*1.9],[-s*.1,-s*1.5],[s*.05,-s*1.0]]);magma([[-s*.6,-s*1.2],[-s*.3,-s*1.3]],s*.025);
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*1.55,s*.4,'#ff9a30',.4*glow);ctx.globalCompositeOperation=op;
  // crater smoke behind the head
  for(let i=0;i<4;i++){const k=((t*.3+i/4+ph*.1)%1);ctx.fillStyle=`rgba(80,75,75,${(.5*(1-k)).toFixed(3)})`;maE(-s*.5+Math.sin(t+i)*s*.1-k*s*.3,-s*2.5-k*s*1.0,s*(.15+k*.2),s*(.12+k*.15));ctx.fill();}
  // head
  const hx=s*.15,hy=-s*2.75;maStone(hx,hy,s*.38,s*.32,maS(C,4),160,CD);maStone(hx+s*.05,hy+s*.3,s*.3,s*.12,maS(C,-15),161,CD);
  ctx.fillStyle='#2a2222';ctx.fillRect(hx-s*.34,hy-s*.1,s*.7,s*.08);
  for(const ex of [hx-s*.12,hx+s*.18]){ctx.fillStyle='#050303';maE(ex,hy,s*.08,s*.055);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(ex,hy,s*.2,'#ff8a20',.8*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#fff0a0';maE(ex,hy,s*.035,angry?s*.02:s*.03);ctx.fill();}
  magma([[hx-s*.15,hy+s*.22],[hx+s*.25,hy+s*.22]],s*(angry?.05:.03));
  arm(false);ctx.restore();
  // falling ash
  for(let i=0;i<8;i++){const k=((t*.25+i/8+ph*.1)%1);ctx.fillStyle=`rgba(170,165,160,${(.6*(1-k)).toFixed(3)})`;maE(-s*1.2+i*s*.35+Math.sin(t+i)*s*.1,-s*3.2+k*s*3.2,s*.025,s*.018);ctx.fill();}});

/* =============== Old Aurel Ruins =============== */

// Relic Rat: a grey-brown rat that nests in the ruins' old treasure rooms and steals shiny things. Sleek fur, a long
// pink tail, big thin ears, a twitching whiskered nose, bright black eyes, buck teeth; it carries a stolen gold coin
// in its mouth (dropped when angry, teeth bared), and a scrap of old cloth is snagged on its back.
maLook('relicrat',.95,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*15:0,C='#7a6a5a',CL='#b8a898',CD='#201810',sn=Math.sin(t*10+ph)*.5+.5,bob=mv?Math.abs(Math.sin(run))*s*.04:0;
  maGround(s*.85);
  const leg=(hx,p,far,back)=>{const sw=mv?Math.sin(run+p):0,l=mv?Math.max(0,Math.cos(run+p))*s*.07:0,c=far?maS(C,-40):C;maLeg(hx,-s*.22,hx+(back?-s*.07:s*.04)+sw*s*.07,-s*.11-l,hx+sw*s*.17+s*.04,-l,s*.065,c);ctx.strokeStyle='#d8a8a0';ctx.lineWidth=s*.022;ctx.beginPath();ctx.moveTo(hx+sw*s*.17+s*.02,-l);ctx.lineTo(hx+sw*s*.17+s*.1,-l);ctx.stroke();};
  ctx.strokeStyle='#8a6a68';ctx.lineCap='round';ctx.lineWidth=s*.06;const tw=Math.sin(t*(mv?10:2)+ph)*s*.1;ctx.beginPath();ctx.moveTo(-s*.5,-s*.28);ctx.bezierCurveTo(-s*.85,-s*.18+tw,-s*1.05,-s*.03,-s*1.3,-s*.1-tw);ctx.stroke();ctx.strokeStyle='#d8a8a0';ctx.lineWidth=s*.04;ctx.stroke();
  leg(s*.3,Math.PI,true,false);leg(-s*.32,0,true,true);
  ctx.save();ctx.translate(0,-bob);
  const B=new Path2D();B.moveTo(-s*.58,-s*.26);B.bezierCurveTo(-s*.58,-s*.62,s*.2,-s*.68,s*.45,-s*.45);B.bezierCurveTo(s*.55,-s*.33,s*.45,-s*.16,s*.28,-s*.15);B.bezierCurveTo(0,-s*.13,-s*.45,-s*.13,-s*.58,-s*.26);B.closePath();
  maFillP(B,0,-s*.38,s*.55,C,CL,CD);ctx.save();ctx.clip(B);ctx.fillStyle='rgba(225,210,195,.6)';maE(s*.05,-s*.17,s*.45,s*.08);ctx.fill();maStrands(0,-s*.4,s*.55,s*.2,C,60,s*.06,155);ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.022;ctx.stroke(B);
  ctx.save();ctx.translate(-s*.12,-s*.55);ctx.rotate(-.15);ctx.beginPath();ctx.moveTo(-s*.15,0);ctx.lineTo(s*.15,-s*.03);ctx.lineTo(s*.12,s*.12);ctx.lineTo(s*.02,s*.08);ctx.lineTo(-s*.08,s*.14);ctx.closePath();maFillLit(0,s*.05,s*.15,'#8a3a3a','#c86a5a','#3a1010');ctx.strokeStyle='#d8b050';ctx.lineWidth=s*.01;ctx.beginPath();ctx.moveTo(-s*.13,s*.02);ctx.lineTo(s*.13,-s*.01);ctx.stroke();ctx.restore();
  const hx=s*.52,hy=-s*.42;maBody(hx-s*.08,hy-s*.2,s*.11,s*.12,C,{edge:CD,lw:s*.014});ctx.fillStyle='#e0b0a8';maE(hx-s*.07,hy-s*.19,s*.07,s*.08);ctx.fill();
  ctx.beginPath();ctx.moveTo(hx-s*.2,hy-s*.12);ctx.quadraticCurveTo(hx,hy-s*.22,hx+s*.28,hy+s*.02);ctx.quadraticCurveTo(hx+s*.1,hy+s*.14,hx-s*.15,hy+s*.12);ctx.closePath();maFillLit(hx,hy,s*.22,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.018;ctx.stroke();
  maBody(hx+s*.29,hy+s*.02,s*.032,s*.028,'#d87878',{lw:s*.006});maBody(hx+s*.06,hy-s*.16,s*.09,s*.1,maS(C,10),{edge:CD,lw:s*.014});ctx.fillStyle='#e0b0a8';maE(hx+s*.07,hy-s*.15,s*.05,s*.065);ctx.fill();
  maEye(hx+s*.1,hy-s*.04,s*.035,'#0a0604',t,{seed:ph,noWhite:true,every:3.1});
  ctx.fillStyle='#f4ecd0';ctx.fillRect(hx+s*.19,hy+s*.06,s*.03,s*(angry?.07:.05));
  if(!angry){maBody(hx+s*.24,hy+s*.11,s*.07,s*.07,'#e8b830',{lite:'#fff0a0',edge:'#6a4a08',lw:s*.01});ctx.strokeStyle='#8a6a10';ctx.lineWidth=s*.008;maE(hx+s*.24,hy+s*.11,s*.045,s*.045);ctx.stroke();}
  ctx.strokeStyle='rgba(30,20,10,.7)';ctx.lineWidth=s*.007;for(const a of [-.25,0,.25]){ctx.beginPath();ctx.moveTo(hx+s*.25,hy+s*.03);ctx.lineTo(hx+s*.5,hy+s*.03+a*s*.3+(sn-.5)*s*.03);ctx.stroke();}
  ctx.restore();
  leg(-s*.28,Math.PI,false,true);leg(s*.34,0,false,false);});

// Ivy Creeper: a crawling knot of ruin-ivy that has come alive. A mound of overlapping glossy ivy leaves in deep greens,
// with paler veins, wrapped round an old broken stone it carries like a shell; long tendril runners reach out and pull
// it along; a pale flower opens on top with an eye-like golden centre; two glowing yellow-green eyes peer from the
// leaves; it lashes its tendrils when angry.
maLook('ivycreeper',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=Math.sin(t*(mv?6:1.8)+ph),R=seeded(156),glow=.6+.4*Math.sin(t*2+ph),op=ctx.globalCompositeOperation;
  maGround(s*1.1);
  const vine=(x0,y0,x1,y1,k,col)=>{ctx.strokeStyle='#1a3a10';ctx.lineWidth=s*.05;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo((x0+x1)/2,(y0+y1)/2-s*.25*k,x1,y1);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=s*.03;ctx.stroke();
    for(let i=1;i<4;i++){const u=i/4,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u-Math.sin(u*Math.PI)*s*.25*k*.9;maLeaf(x,y,s*.12,s*.06,-1.2-i*.3,i%2?'#3a7a2a':'#4a8a32');}};
  for(const [dx,k] of [[-1,1],[1,1.2]]){const reach=angry?Math.sin(t*4+dx)*s*.2:w*s*.1;vine(dx*s*.3,-s*.3,dx*s*(1.0)+reach,-s*.03,k,'#4a7a2a');}
  // broken stone carried in the middle
  maStone(s*.05,-s*.45,s*.35,s*.28,'#a8a296',157,'#2a2820',.1);ctx.strokeStyle='rgba(60,50,40,.6)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(-s*.15,-s*.55);ctx.lineTo(s*.2,-s*.52);ctx.moveTo(-s*.1,-s*.42);ctx.lineTo(s*.25,-s*.4);ctx.stroke();
  // mound of leaves
  for(let i=0;i<30;i++){const a=R()*Math.PI,r=R()*s*.55,x=Math.cos(a)*r*1.1,y=-s*.12-Math.sin(a)*r*1.05,ang=-Math.PI/2+(x/s)*1.4+(R()-.5)*.8+Math.sin(t*2+i)*.06;
    const c=['#2a5a1e','#3a7a2a','#4a8a32','#5a9a3a'][Math.floor(R()*4)];ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(1.5,1.5);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-s*.12,-s*.05,-s*.1,-s*.2,0,-s*.22);ctx.bezierCurveTo(s*.1,-s*.2,s*.12,-s*.05,0,0);ctx.closePath();
    maFillLit(0,-s*.11,s*.11,c,maS(c,55),maS(c,-45));ctx.strokeStyle='rgba(200,240,170,.45)';ctx.lineWidth=s*.008;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-s*.2);ctx.moveTo(0,-s*.1);ctx.lineTo(-s*.05,-s*.15);ctx.moveTo(0,-s*.1);ctx.lineTo(s*.05,-s*.15);ctx.stroke();ctx.strokeStyle='#14300c';ctx.lineWidth=s*.01;ctx.stroke();ctx.restore();
    if(i===18){// eyes peer from the leaves here
      for(const ex of [s*.18,s*.32]){ctx.fillStyle='#0a1404';maE(ex,-s*.5,s*.045,s*.04);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(ex,-s*.5,s*.09,'#c8ff60',.6*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#f0ffa0';maE(ex,-s*.5,s*.02,angry?s*.012:s*.02);ctx.fill();}}}
  // the flower
  const fx=-s*.05,fy=-s*1.08+Math.sin(t*1.5+ph)*s*.02;ctx.strokeStyle='#3a6a1a';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(-s*.05,-s*.75);ctx.quadraticCurveTo(-s*.1,-s*.9,fx,fy);ctx.stroke();
  const op2=.7+.3*Math.sin(t*.8+ph);for(let i=0;i<6;i++){const a=i/6*6.283+t*.1;ctx.save();ctx.translate(fx,fy);ctx.rotate(a);ctx.scale(op2,op2);ctx.beginPath();ctx.ellipse(s*.09,0,s*.09,s*.05,0,0,7);maFillLit(s*.09,0,s*.08,'#f4f0e0','#ffffff','#a8a080');ctx.strokeStyle='#8a8060';ctx.lineWidth=s*.006;ctx.stroke();ctx.restore();}
  maBody(fx,fy,s*.05,s*.05,'#e8c030',{lite:'#fff8a0',edge:'#6a5008',lw:s*.008});ctx.fillStyle='#3a2a04';maE(fx+s*.01,fy,s*.015,s*.025);ctx.fill();});

// Stone Sentry: a guardian statue of the old kingdom, still keeping its post. A tall knight carved in weathered pale
// limestone: a plumed great-helm with a slit visor glowing teal, a shield with the faded Aurel sun, a long spear; moss
// and lichen in the folds, chips knocked off the edges, a crack across the chest with teal light inside; it moves
// stiffly with a grinding of stone.
maLook('stonesentry',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*4):0,C='#a8a296',CL='#e0dcd0',CD='#2a2820',glow=.6+.4*Math.sin(t*(angry?6:1.8)+ph),op=ctx.globalCompositeOperation;
  maGround(s*.95);
  const carve=(p,cx,cy,r,col)=>{maFillP(p,cx,cy,r,col,maS(col,40),maS(col,-55));ctx.save();ctx.clip(p);const R=seeded(Math.round(cx*7+cy*3));for(let i=0;i<14;i++){ctx.fillStyle=R()<.5?'rgba(0,0,0,.12)':'rgba(255,255,255,.12)';maE(cx+(R()-.5)*r*2,cy+(R()-.5)*r*2,s*.012,s*.012);ctx.fill();}
    for(let i=0;i<3;i++){ctx.fillStyle=R()<.5?'rgba(110,140,60,.55)':'rgba(200,190,90,.45)';maE(cx+(R()-.5)*r*1.5,cy+(R()-.5)*r*1.6,s*(.025+R()*.03),s*.02);ctx.fill();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke(p);};
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.08:0,x=k*s*.14;const L=new Path2D();L.moveTo(x-s*.09,-s*.75);L.lineTo(x+s*.09,-s*.75);L.lineTo(x+s*.1,-s*.08-l);L.lineTo(x-s*.09,-s*.08-l);L.closePath();carve(L,x,-s*.4,s*.12,k<0?maS(C,-30):C);
    const F=new Path2D();F.moveTo(x-s*.1,-s*.1-l);F.lineTo(x+s*.15,-s*.1-l);F.lineTo(x+s*.16,-l);F.lineTo(x-s*.1,-l);F.closePath();carve(F,x,-s*.05-l,s*.1,k<0?maS(C,-35):maS(C,-10));}
  // spear (behind, in the far hand)
  const sp=angry?Math.sin(t*3)*.25:0;ctx.save();ctx.translate(-s*.32,-s*1.05);ctx.rotate(sp);ctx.strokeStyle='#4a4030';ctx.lineWidth=s*.045;ctx.beginPath();ctx.moveTo(0,s*1.0);ctx.lineTo(0,-s*1.0);ctx.stroke();ctx.strokeStyle='#8a7a5a';ctx.lineWidth=s*.025;ctx.stroke();
  ctx.beginPath();ctx.moveTo(-s*.06,-s*.95);ctx.lineTo(0,-s*1.25);ctx.lineTo(s*.06,-s*.95);ctx.closePath();maFillLit(0,-s*1.05,s*.1,'#9aa0a8','#e0e8f0','#3a4048');ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();ctx.restore();
  ctx.save();ctx.translate(-s*.32,-s*1.0);ctx.rotate(sp*.5);maBody(0,0,s*.07,s*.07,maS(C,-30),{edge:CD,lw:s*.015});ctx.restore();
  // torso with skirt of plates
  const B=new Path2D();B.moveTo(-s*.25,-s*.72);B.lineTo(-s*.32,-s*1.35);B.quadraticCurveTo(0,-s*1.48,s*.32,-s*1.35);B.lineTo(s*.25,-s*.72);B.closePath();carve(B,0,-s*1.05,s*.32,C);
  for(let i=0;i<4;i++){const x=-s*.24+i*s*.12;const T=new Path2D();T.moveTo(x,-s*.78);T.lineTo(x+s*.12,-s*.78);T.lineTo(x+s*.11,-s*.58);T.lineTo(x+s*.01,-s*.58);T.closePath();carve(T,x+s*.06,-s*.68,s*.07,maS(C,-8));}
  ctx.strokeStyle='#1a1810';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(-s*.2,-s*1.25);ctx.lineTo(-s*.05,-s*1.12);ctx.lineTo(-s*.1,-s*.98);ctx.lineTo(s*.05,-s*.88);ctx.stroke();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(100,255,220,${(.5+.4*glow).toFixed(3)})`;ctx.lineWidth=s*.012;ctx.stroke();ctx.globalCompositeOperation=op;
  // shield on the near arm
  ctx.save();ctx.translate(s*.3,-s*1.0);ctx.rotate(-.05+(angry?.15:0));const Sh=new Path2D();Sh.moveTo(-s*.2,-s*.28);Sh.lineTo(s*.2,-s*.28);Sh.lineTo(s*.2,s*.05);Sh.quadraticCurveTo(s*.15,s*.3,0,s*.38);Sh.quadraticCurveTo(-s*.15,s*.3,-s*.2,s*.05);Sh.closePath();carve(Sh,0,0,s*.24,maS(C,5));
  ctx.strokeStyle='rgba(200,170,90,.7)';ctx.lineWidth=s*.02;ctx.beginPath();ctx.arc(0,-s*.02,s*.08,0,7);ctx.stroke();for(let i=0;i<8;i++){const a=i/8*6.283;ctx.beginPath();ctx.moveTo(Math.cos(a)*s*.1,-s*.02+Math.sin(a)*s*.1);ctx.lineTo(Math.cos(a)*s*.15,-s*.02+Math.sin(a)*s*.15);ctx.stroke();}ctx.restore();
  // great-helm with plume
  const hx=s*.02,hy=-s*1.58;ctx.strokeStyle='#6a6458';ctx.lineWidth=s*.06;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(hx,hy-s*.18);ctx.quadraticCurveTo(hx-s*.2,hy-s*.35,hx-s*.35,hy-s*.15+Math.sin(t*1.5)*s*.01);ctx.stroke();ctx.strokeStyle=maS(C,-10);ctx.lineWidth=s*.04;ctx.stroke();
  const H=new Path2D();H.moveTo(hx-s*.16,hy+s*.16);H.lineTo(hx-s*.17,hy-s*.1);H.quadraticCurveTo(hx,hy-s*.24,hx+s*.17,hy-s*.1);H.lineTo(hx+s*.16,hy+s*.16);H.closePath();carve(H,hx,hy,s*.18,maS(C,8));
  ctx.fillStyle='#14120c';ctx.fillRect(hx-s*.13,hy-s*.03,s*.27,s*.05);ctx.globalCompositeOperation='lighter';maGlow(hx+s*.03,hy-s*.005,s*.16,'#4affd0',.55*glow);ctx.fillStyle=`rgba(140,255,230,${(.6+.4*glow).toFixed(3)})`;ctx.fillRect(hx-s*.05,hy-s*.02,s*.18,s*.025);ctx.globalCompositeOperation=op;
  ctx.strokeStyle='rgba(30,28,20,.6)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(hx+s*.02,hy+s*.03);ctx.lineTo(hx+s*.02,hy+s*.15);ctx.stroke();});

// Relic Mimic: a treasure chest that is really a monster. An iron-bound oak chest with brass corners and a big lock
// plate, worn and scratched; when it opens the lid is lined with rows of jagged teeth, a long purple tongue lolls out,
// a gleam of gold coins in its throat and one big yellow eye peeks out from the dark; it hops on stubby claws.
maLook('relicmimic',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,hop=mv?Math.abs(Math.sin(t*7+ph))*s*.28:0,open=angry?.4+.35*Math.abs(Math.sin(t*5)):(mv?.25*Math.abs(Math.sin(t*7)):Math.max(0,Math.sin(t*.8+ph))**6*.35),C='#8a5a2a',CD='#2a1408';
  maGround(s*(.9-hop/s*.4));
  ctx.save();ctx.translate(0,-hop);
  for(const k of [-1,1])for(const j of [0,1]){const x=k*s*.38+j*s*.05;ctx.strokeStyle='#3a2414';ctx.lineWidth=s*.06;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,-s*.12);ctx.lineTo(x+s*.04,s*.02);ctx.stroke();ctx.fillStyle='#e8e0c8';ctx.beginPath();ctx.moveTo(x+s*.04,s*.02);ctx.lineTo(x+s*.1,s*.03);ctx.lineTo(x+s*.04,-s*.02);ctx.fill();}
  const box=(x0,y0,x1,y1,seed)=>{ctx.beginPath();ctx.rect(x0,y0,x1-x0,y1-y0);maFillLit((x0+x1)/2,(y0+y1)/2,(x1-x0)*.5,C,'#c89058',CD);ctx.save();ctx.clip();ctx.strokeStyle='rgba(40,20,5,.4)';ctx.lineWidth=s*.012;for(let i=1;i<5;i++){ctx.beginPath();ctx.moveTo(x0,y0+(y1-y0)*i/5);ctx.lineTo(x1,y0+(y1-y0)*i/5+s*.01);ctx.stroke();}
    const R=seeded(seed);for(let i=0;i<6;i++){ctx.strokeStyle='rgba(255,230,190,.25)';ctx.beginPath();const x=x0+(x1-x0)*R(),y=y0+(y1-y0)*R();ctx.moveTo(x,y);ctx.lineTo(x+s*.08,y+s*.02);ctx.stroke();}ctx.restore();
    ctx.fillStyle='#5a5a60';ctx.fillRect(x0+s*.18,y0,s*.08,y1-y0);ctx.fillRect(x1-s*.26,y0,s*.08,y1-y0);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(x0+s*.18,y0,s*.02,y1-y0);ctx.fillRect(x1-s*.26,y0,s*.02,y1-y0);
    ctx.fillStyle='#c89a30';for(const [x,y] of [[x0,y0],[x1-s*.1,y0],[x0,y1-s*.1],[x1-s*.1,y1-s*.1]])ctx.fillRect(x,y,s*.1,s*.1);ctx.strokeStyle=CD;ctx.lineWidth=s*.022;ctx.strokeRect(x0,y0,x1-x0,y1-y0);};
  // inside: dark mouth, gold, eye, tongue
  ctx.fillStyle='#1a0606';ctx.fillRect(-s*.48,-s*.62,s*.96,s*.14);
  box(-s*.5,-s*.5,s*.5,-s*.1,158);
  // lid hinged at the back
  ctx.save();ctx.translate(-s*.5,-s*.5);ctx.rotate(-open*1.1);
  if(open>.05){ctx.fillStyle='#3a0a10';ctx.fillRect(0,-s*.08,s*1.0,s*.08);ctx.globalCompositeOperation='source-over';}
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-s*.12);ctx.quadraticCurveTo(s*.5,-s*.32,s*1.0,-s*.12);ctx.lineTo(s*1.0,0);ctx.closePath();maFillLit(s*.5,-s*.12,s*.5,maS(C,8),'#d8a068',CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.022;ctx.stroke();
  ctx.fillStyle='#5a5a60';ctx.fillRect(s*.18,-s*.22,s*.08,s*.22);ctx.fillRect(s*.74,-s*.22,s*.08,s*.22);
  ctx.fillStyle='#f0ecd8';for(let i=0;i<8;i++){const x=s*(.08+i*.115);ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+s*.05,s*(.08+(i%2)*.03));ctx.lineTo(x+s*.1,0);ctx.fill();}ctx.restore();
  if(open>.05){const my=-s*.5;ctx.fillStyle='#f0ecd8';for(let i=0;i<8;i++){const x=-s*.45+i*s*.115;ctx.beginPath();ctx.moveTo(x,my);ctx.lineTo(x+s*.05,my-s*(.07+(i%2)*.03));ctx.lineTo(x+s*.1,my);ctx.fill();}
    ctx.fillStyle='#e8c030';for(let i=0;i<4;i++){maE(-s*.25+i*s*.12,my-s*.03,s*.04,s*.02);ctx.fill();}
    maEye(s*.05,my-s*.12-open*s*.1,s*.07,'#f0c020',t,{seed:ph,noWhite:false,white:'#f8f0d0',slit:true,every:2.8});
    const tg=Math.sin(t*4+ph)*s*.05;ctx.strokeStyle='#5a1a4a';ctx.lineWidth=s*.09;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(s*.2,my);ctx.quadraticCurveTo(s*.55,my+s*.05+tg,s*.6,my+s*.3);ctx.stroke();ctx.strokeStyle='#a04a8a';ctx.lineWidth=s*.06;ctx.stroke();}
  // lock plate
  ctx.fillStyle='#c89a30';ctx.fillRect(-s*.06,-s*.5,s*.12,s*.14);ctx.strokeStyle='#5a3a08';ctx.lineWidth=s*.012;ctx.strokeRect(-s*.06,-s*.5,s*.12,s*.14);ctx.fillStyle='#1a0a04';maE(0,-s*.45,s*.018,s*.022);ctx.fill();ctx.fillRect(-s*.008,-s*.44,s*.016,s*.04);
  ctx.restore();});

// The Fallen Paladin: a holy knight of Aurel who died defending the city and rose again, cursed. Dented, tarnished
// plate armour gone blue-grey, with gold trim worn through; a torn white tabard with the faded golden sun, stained;
// a skull face behind a cracked open-faced helm with a broken halo of cold blue light above; a long notched sword
// trailing ghost-fire; a tattered purple cloak; blue soul-light leaks from the gaps in the armour.
maLook('fallenpaladin',1.2,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*3.5):0,C='#8a8aa0',CL='#d0d0e0',CD='#14141e',glow=.55+.45*Math.sin(t*(angry?5:1.6)+ph),op=ctx.globalCompositeOperation;
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*1.1,s*1.3,'#4a8aff',.12*glow+.05);ctx.globalCompositeOperation=op;maGround(s*1.05);
  const plate=(p,cx,cy,r,col)=>{maFillP(p,cx,cy,r,col,maS(col,55),maS(col,-55));ctx.save();ctx.clip(p);const R=seeded(Math.round(cx*5-cy*9));for(let i=0;i<4;i++){ctx.fillStyle='rgba(60,50,40,.3)';maE(cx+(R()-.5)*r*1.6,cy+(R()-.5)*r*1.6,s*.04,s*.03);ctx.fill();}ctx.fillStyle='rgba(255,255,255,.3)';maE(cx+LX*r*.3,cy-r*.4,r*.3,r*.1);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke(p);};
  // cloak
  ctx.beginPath();ctx.moveTo(-s*.3,-s*1.6);ctx.quadraticCurveTo(-s*.75,-s*.9,-s*.85-(mv?s*.15:0),-s*.1);for(let i=0;i<6;i++)ctx.lineTo(-s*.85+i*s*.12-(mv?s*.15:0)*(1-i/6),-s*(.1+(i%2)*.15)+Math.sin(t*2+i)*s*.04);ctx.quadraticCurveTo(-s*.2,-s*.9,s*.1,-s*1.6);ctx.closePath();maFillLit(-s*.4,-s*.8,s*.6,'#4a2a5a','#7a5a8a','#140818');ctx.strokeStyle='#140818';ctx.lineWidth=s*.015;ctx.stroke();
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.1:0,x=k*s*.16+(mv?st*k*s*.07:0);const L=new Path2D();L.moveTo(x-s*.1,-s*.8);L.lineTo(x+s*.1,-s*.8);L.lineTo(x+s*.09,-s*.08-l);L.lineTo(x-s*.09,-s*.08-l);L.closePath();plate(L,x,-s*.45,s*.12,k<0?maS(C,-35):C);
    maBody(x,-s*.42-l*.5,s*.08,s*.06,k<0?maS(C,-30):C,{edge:CD,lw:s*.015});const F=new Path2D();F.moveTo(x-s*.1,-s*.1-l);F.lineTo(x+s*.17,-s*.08-l);F.lineTo(x+s*.18,-l);F.lineTo(x-s*.1,-l);F.closePath();plate(F,x,-s*.05-l,s*.1,k<0?maS(C,-40):maS(C,-10));}
  const arm=(far)=>{const k=far?-1:1,sw=angry?Math.sin(t*3+(far?1:0))*.4:Math.sin(t*1.1+ph+(far?1.3:0))*.07;ctx.save();ctx.translate(k*s*.33,-s*1.45);ctx.rotate(-k*.1+sw);const c=far?maS(C,-35):C;
    const A=new Path2D();A.moveTo(-s*.08,0);A.lineTo(s*.08,0);A.lineTo(s*.07,s*.55);A.lineTo(-s*.07,s*.55);A.closePath();plate(A,0,s*.27,s*.1,c);maBody(0,-s*.02,s*.13,s*.1,c,{edge:CD,lw:s*.018,lite:CL});maBody(0,s*.6,s*.07,s*.07,maS(c,-20),{edge:CD,lw:s*.015});
    if(!far){// the sword, trailing ghost-fire
      ctx.save();ctx.translate(0,s*.6);ctx.rotate(-.9-(angry?Math.sin(t*3)*.5:0));ctx.fillStyle='#6a5020';ctx.fillRect(-s*.025,-s*.12,s*.05,s*.2);ctx.fillStyle='#c8a040';ctx.fillRect(-s*.12,-s*.04,s*.24,s*.05);
      ctx.beginPath();ctx.moveTo(-s*.04,0);ctx.lineTo(-s*.04,s*1.0);ctx.lineTo(0,s*1.12);ctx.lineTo(s*.04,s*1.0);ctx.lineTo(s*.04,s*.3);ctx.lineTo(s*.02,s*.35);ctx.lineTo(s*.04,s*.4);ctx.lineTo(s*.04,0);ctx.closePath();maFillLit(0,s*.5,s*.3,'#a8b0c0','#f0f4ff','#3a4050');ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
      ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const u=i/5,fl=Math.sin(t*9+i*1.7)*s*.03;ctx.fillStyle=`rgba(90,160,255,${(.35*(1-u)*glow+.1).toFixed(3)})`;maE(-s*.06-u*s*.1+fl,s*(.3+u*.7),s*.06,s*.08);ctx.fill();}ctx.globalCompositeOperation=op;ctx.restore();}
    ctx.restore();};
  arm(true);
  // torso: breastplate, tabard
  const B=new Path2D();B.moveTo(-s*.28,-s*.78);B.lineTo(-s*.35,-s*1.42);B.quadraticCurveTo(0,-s*1.55,s*.35,-s*1.42);B.lineTo(s*.28,-s*.78);B.closePath();plate(B,0,-s*1.1,s*.35,C);
  ctx.globalCompositeOperation='lighter';for(const [x,y] of [[-s*.27,-s*1.0],[s*.26,-s*.95],[0,-s*.8]])maGlow(x,y,s*.1,'#5aa0ff',.5*glow);ctx.globalCompositeOperation=op;
  const T=new Path2D();T.moveTo(-s*.15,-s*1.35);T.lineTo(s*.15,-s*1.35);T.lineTo(s*.17,-s*.6);T.lineTo(s*.08,-s*.52);T.lineTo(s*.02,-s*.62);T.lineTo(-s*.06,-s*.5);T.lineTo(-s*.17,-s*.6);T.closePath();maFillP(T,0,-s*1.0,s*.3,'#d8d0c0','#ffffff','#6a6050');
  ctx.save();ctx.clip(T);ctx.fillStyle='rgba(90,70,60,.35)';maE(-s*.05,-s*.7,s*.12,s*.08);ctx.fill();ctx.strokeStyle='rgba(200,160,60,.75)';ctx.lineWidth=s*.02;ctx.beginPath();ctx.arc(0,-s*1.08,s*.06,0,7);ctx.stroke();for(let i=0;i<8;i++){const a=i/8*6.283;ctx.beginPath();ctx.moveTo(Math.cos(a)*s*.08,-s*1.08+Math.sin(a)*s*.08);ctx.lineTo(Math.cos(a)*s*.12,-s*1.08+Math.sin(a)*s*.12);ctx.stroke();}ctx.restore();ctx.strokeStyle='#4a4030';ctx.lineWidth=s*.012;ctx.stroke(T);
  ctx.fillStyle='#8a7030';ctx.fillRect(-s*.3,-s*.82,s*.6,s*.06);
  // helm with skull and broken halo
  const hx=s*.03,hy=-s*1.7;ctx.save();ctx.translate(hx,hy-s*.32);ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(120,190,255,${(.5+.4*glow).toFixed(3)})`;ctx.lineWidth=s*.03;ctx.beginPath();ctx.ellipse(0,0,s*.2,s*.06,0,.3,2.6);ctx.stroke();ctx.beginPath();ctx.ellipse(0,0,s*.2,s*.06,0,3.1,5.6);ctx.stroke();ctx.globalCompositeOperation=op;ctx.restore();
  const H=new Path2D();H.moveTo(hx-s*.17,hy+s*.18);H.lineTo(hx-s*.19,hy-s*.08);H.quadraticCurveTo(hx,hy-s*.28,hx+s*.19,hy-s*.08);H.lineTo(hx+s*.17,hy+s*.18);H.closePath();plate(H,hx,hy,s*.2,maS(C,5));
  ctx.fillStyle='#0a0a12';maE(hx+s*.03,hy+s*.04,s*.12,s*.13);ctx.fill();maBody(hx+s*.03,hy+s*.03,s*.09,s*.1,'#d8d0b8',{lite:'#fff8e8',edge:'#4a4030',lw:s*.01});
  for(const ex of [hx-s*.0,hx+s*.07]){ctx.fillStyle='#0a0a12';maE(ex,hy+s*.01,s*.028,s*.03);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(ex,hy+s*.01,s*.07,'#6ab0ff',.8*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#d8f0ff';maE(ex,hy+s*.01,s*.01,s*.01);ctx.fill();}
  ctx.fillStyle='#f0ead8';for(let i=0;i<4;i++)ctx.fillRect(hx-s*.02+i*s*.025,hy+s*.09,s*.018,s*.03);ctx.strokeStyle='#14141e';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(hx+s*.17,hy-s*.12);ctx.lineTo(hx+s*.1,hy-s*.02);ctx.lineTo(hx+s*.13,hy+s*.05);ctx.stroke();
  arm(false);});

/* =============== Rustvein Quarry =============== */

// Rust Mite: a fat little mite that eats iron. A round body plated in flaking rust-orange shell with bright bare-metal
// scratches, flecks of rust drifting off it; six short legs, small mandibles that chew; beady black eyes; a nibbled
// nail sticks out of its mouth.
maLook('rustmite',.95,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*14:0,C='#b8643a',CD='#2a1006',chew=Math.sin(t*(angry?14:6)+ph);
  maGround(s*.85);
  const leg=(i,far)=>{const k=i-1,hx=k*s*.2,sw=mv?Math.sin(w+i*2+(far?Math.PI:0)):0,l=mv?Math.max(0,Math.cos(w+i*2+(far?Math.PI:0)))*s*.05:0,c=far?maS(C,-50):maS(C,-25);maLeg(hx,-s*.2,hx+k*s*.08+(far?s*.04:0),-s*.24-l,hx+k*s*.15+sw*s*.06+(far?s*.06:0),-l,s*.05,c);};
  for(let i=0;i<3;i++)leg(i,true);
  const B=new Path2D();B.moveTo(-s*.5,-s*.2);B.bezierCurveTo(-s*.55,-s*.75,s*.4,-s*.8,s*.45,-s*.22);B.quadraticCurveTo(0,-s*.08,-s*.5,-s*.2);B.closePath();maFillP(B,0,-s*.42,s*.5,C,'#e8a070',CD);
  ctx.save();ctx.clip(B);const R=seeded(185);for(let i=0;i<18;i++){const x=(R()-.5)*s*.9,y=-s*(.15+R()*.55);ctx.fillStyle=R()<.5?'rgba(90,30,10,.5)':'rgba(240,150,90,.5)';maE(x,y,s*(.03+R()*.04),s*.025,R()*3);ctx.fill();}
  ctx.strokeStyle='rgba(220,225,235,.8)';ctx.lineWidth=s*.012;for(let i=0;i<4;i++){const x=(R()-.5)*s*.7,y=-s*(.3+R()*.35);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+s*.12,y-s*.03);ctx.stroke();}
  ctx.strokeStyle='rgba(60,20,5,.55)';ctx.lineWidth=s*.015;for(let i=1;i<4;i++){ctx.beginPath();ctx.arc(-s*.05,-s*.1,s*.15*i,-2.6,-.4);ctx.stroke();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.022;ctx.stroke(B);
  maBody(s*.45,-s*.25,s*.15,s*.12,maS(C,-15),{edge:CD,lw:s*.018,lite:'#e8a070'});
  for(const k of [0,1]){ctx.save();ctx.translate(s*.57,-s*.2+k*s*.04);ctx.rotate((k?1:-1)*(.2+chew*.15));ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*.1,-s*.04,s*.13,s*.03);ctx.lineTo(s*.02,s*.03);ctx.closePath();maFillLit(s*.06,0,s*.05,'#5a2a10','#a0603a',CD);ctx.restore();}
  if(!angry){ctx.save();ctx.translate(s*.65,-s*.18);ctx.rotate(.3+chew*.05);ctx.fillStyle='#8a8a90';ctx.fillRect(0,-s*.012,s*.18,s*.024);ctx.fillStyle='#c8c8d0';ctx.fillRect(0,-s*.012,s*.18,s*.008);ctx.fillStyle='#6a6a70';ctx.fillRect(s*.16,-s*.03,s*.03,s*.06);ctx.restore();}
  for(const x of [s*.48,s*.53]){ctx.fillStyle='#050302';maE(x,-s*.31,s*.022,s*.022);ctx.fill();ctx.fillStyle='#fff';maE(x-s*.006,-s*.318,s*.006,s*.006);ctx.fill();}
  for(let i=0;i<3;i++){const k=((t*.5+i/3+ph*.1)%1);ctx.fillStyle=`rgba(200,110,50,${(.8*(1-k)).toFixed(3)})`;maE(-s*.3+i*s*.25,-s*.6-k*s*.3+k*k*s*.8,s*.02,s*.015);ctx.fill();}
  for(let i=0;i<3;i++)leg(i,false);});

// Slag Hound: a gaunt hound that prowls the slag heaps, its coat matted with cooled slag. Dark sooty fur crusted with
// grey-black clinker plates, glowing orange where the slag is still hot (a stripe down its back and along its ribs);
// a long narrow muzzle, burning orange eyes, ears pinned back; a stringy tail; smoke rises off it and it pants heat.
maLook('slaghound',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*11:0,bob=mv?Math.abs(Math.sin(run))*s*.05:0,C='#4a3c36',CL='#7a6a60',CD='#0e0a08',glow=.55+.45*Math.sin(t*(angry?7:2)+ph),op=ctx.globalCompositeOperation;
  maGround(s*1.05);
  const leg=(hx,p,far,back)=>{const sw=mv?Math.sin(run+p):0,l=mv?Math.max(0,Math.cos(run+p))*s*.13:0,c=far?maS(C,-30):C,fx=hx+sw*s*.28,kx=hx+(back?-s*.1:s*.04)+sw*s*.11,ky=-s*.38-l*.5,ax=back?kx+s*.06:kx,ay=-s*.17-l*.7;
    ctx.lineCap='round';ctx.strokeStyle=CD;ctx.lineWidth=s*.15;ctx.beginPath();ctx.moveTo(hx,-s*.68+bob);ctx.lineTo(kx,ky);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.11;ctx.stroke();
    ctx.strokeStyle=CD;ctx.lineWidth=s*.08;ctx.beginPath();ctx.moveTo(kx,ky);ctx.lineTo(ax,ay);ctx.lineTo(fx,-l-s*.03);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.055;ctx.stroke();maBody(fx+s*.05,-l-s*.03,s*.08,s*.04,maS(c,-15),{edge:CD,lw:s*.01});};
  leg(s*.38,Math.PI,true,false);leg(-s*.42,0,true,true);
  ctx.save();ctx.translate(0,-bob);
  ctx.strokeStyle=CD;ctx.lineWidth=s*.07;ctx.lineCap='round';const tw=Math.sin(t*(mv?9:1.5)+ph)*s*.12;ctx.beginPath();ctx.moveTo(-s*.6,-s*.82);ctx.quadraticCurveTo(-s*.9,-s*.75+tw,-s*1.1,-s*.5+tw);ctx.stroke();ctx.strokeStyle=C;ctx.lineWidth=s*.045;ctx.stroke();
  const B=new Path2D();B.moveTo(-s*.66,-s*.76);B.bezierCurveTo(-s*.6,-s*1.0,s*.1,-s*.95,s*.42,-s*1.02);B.bezierCurveTo(s*.7,-s*1.05,s*.72,-s*.6,s*.45,-s*.52);B.bezierCurveTo(s*.1,-s*.46,-s*.1,-s*.6,-s*.4,-s*.58);B.quadraticCurveTo(-s*.66,-s*.58,-s*.66,-s*.76);B.closePath();
  maFillP(B,0,-s*.78,s*.7,C,CL,CD);ctx.save();ctx.clip(B);maStrands(0,-s*.78,s*.7,s*.22,C,60,s*.07,186);
  const R=seeded(187);for(let i=0;i<10;i++){maStone((R()-.5)*s*1.1,-s*(.75+R()*.22),s*(.06+R()*.05),s*.045,'#3a3634',190+i,'#0e0a08',R()*2);}
  ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,${Math.round(110+60*glow)},30,${(.55+.4*glow).toFixed(3)})`;ctx.lineWidth=s*.035;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.55,-s*.92);ctx.quadraticCurveTo(0,-s*1.0,s*.4,-s*1.0);ctx.stroke();
  ctx.lineWidth=s*.022;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-s*.2+i*s*.13,-s*.88);ctx.quadraticCurveTo(-s*.15+i*s*.13,-s*.75,-s*.2+i*s*.13,-s*.62);ctx.stroke();}ctx.globalCompositeOperation=op;ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.028;ctx.stroke(B);
  const hx=s*.72,hy=-s*1.12,ang=angry?.12:mv?.06:Math.sin(t*.6+ph)*.05;ctx.save();ctx.translate(hx,hy);ctx.rotate(ang);
  for(const [k,c] of [[0,maS(C,-25)],[1,C]]){ctx.save();ctx.translate(-s*.08+k*s*.06,-s*.1);ctx.rotate(angry?-2.5:-2.1+k*.12);ctx.beginPath();ctx.moveTo(0,-s*.05);ctx.lineTo(s*.2,0);ctx.lineTo(0,s*.05);ctx.closePath();maFillLit(s*.08,0,s*.1,c,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();ctx.restore();}
  const pant=mv||angry?Math.abs(Math.sin(t*8))*.12:0;
  ctx.beginPath();ctx.moveTo(-s*.18,-s*.12);ctx.quadraticCurveTo(s*.05,-s*.18,s*.42,-s*.02);ctx.lineTo(s*.43,s*.03);ctx.quadraticCurveTo(s*.1,s*.05,-s*.15,s*.12);ctx.closePath();maFillLit(s*.08,-s*.03,s*.25,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();
  ctx.save();ctx.translate(-s*.05,s*.08);ctx.rotate(pant);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.4,-s*.04);ctx.quadraticCurveTo(s*.3,s*.05,0,s*.07);ctx.closePath();maFillLit(s*.2,0,s*.2,maS(C,-15),CL,CD);ctx.stroke();ctx.restore();
  if(pant>.02){ctx.globalCompositeOperation='lighter';maGlow(s*.25,s*.07,s*.12,'#ff7a20',.6*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#c84a3a';maE(s*.3,s*.1+pant*s*.3,s*.05,s*.025,.3);ctx.fill();}
  maBody(s*.43,0,s*.04,s*.035,'#0a0606',{lite:'#4a4040',lw:s*.005});
  ctx.globalCompositeOperation='lighter';maGlow(s*.08,-s*.08,s*.09,'#ff8a20',.8*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#ffd070';maE(s*.08,-s*.08,s*.028,angry?s*.015:s*.024);ctx.fill();
  ctx.restore();
  for(let i=0;i<3;i++){const k=((t*.35+i/3+ph*.1)%1);ctx.fillStyle=`rgba(70,65,65,${(.4*(1-k)).toFixed(3)})`;maE(-s*.3+i*s*.3,-s*1.0-k*s*.7,s*(.06+k*.1),s*(.05+k*.08));ctx.fill();}
  ctx.restore();
  leg(-s*.38,Math.PI,false,true);leg(s*.42,0,false,false);});

// Quarry Golem: a hulking golem cut from the quarry face itself. Blocky dressed granite in grey and buff, the tool
// marks of picks and drill-holes in its faces, iron bands and spikes holding the blocks together (rusting, streaking
// orange down the stone), a mining cart wheel for a shoulder guard; a glowing yellow eye slot; dust trickles from it.
maLook('quarrygolem',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*4):0,sway=Math.sin(t*1.1+ph)*.02+st*.03,C='#8a8478',CD='#1e1c18',glow=.55+.45*Math.sin(t*(angry?6:1.8)+ph),op=ctx.globalCompositeOperation;
  maGround(s*1.1);
  const block=(x,y,w,h,col,seed)=>{ctx.beginPath();ctx.moveTo(x-w/2+s*.03,y-h/2);ctx.lineTo(x+w/2,y-h/2+s*.02);ctx.lineTo(x+w/2-s*.02,y+h/2);ctx.lineTo(x-w/2,y+h/2-s*.02);ctx.closePath();maFillLit(x,y,Math.max(w,h)*.5,col,maS(col,40),maS(col,-55));
    ctx.save();ctx.clip();const R=seeded(seed);ctx.strokeStyle='rgba(30,28,20,.35)';ctx.lineWidth=s*.01;for(let i=0;i<5;i++){const yy=y-h/2+R()*h;ctx.beginPath();ctx.moveTo(x-w/2,yy);ctx.lineTo(x-w/2+w*.3,yy+s*.02);ctx.stroke();}
    for(let i=0;i<2;i++){ctx.fillStyle='rgba(20,18,14,.55)';maE(x+(R()-.5)*w*.6,y+(R()-.5)*h*.6,s*.018,s*.018);ctx.fill();}ctx.fillStyle='rgba(180,90,40,.35)';ctx.fillRect(x+(R()-.5)*w*.5,y-h/2,s*.025,h*.6);ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke();};
  const band=(x0,y0,x1,y1)=>{ctx.strokeStyle='#3a2a1e';ctx.lineWidth=s*.06;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.strokeStyle='#8a5a3a';ctx.lineWidth=s*.035;ctx.stroke();for(let i=0;i<=2;i++){const u=i/2;maBody(x0+(x1-x0)*u,y0+(y1-y0)*u,s*.025,s*.025,'#6a6a70',{lw:s*.006});}};
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.1:0,x=k*s*.28+(mv?st*k*s*.08:0);block(x,-s*.48-l,s*.4,s*.62,k<0?maS(C,-30):C,10+k);block(x+s*.03,-s*.1-l,s*.44,s*.2,k<0?maS(C,-35):maS(C,-12),12+k);}
  ctx.save();ctx.rotate(sway);
  const arm=(far)=>{const k=far?-1:1,sw=angry?Math.sin(t*3.5+(far?1:0))*.35:Math.sin(t*1.2+ph+(far?1.3:0))*.06,c=far?maS(C,-30):C;ctx.save();ctx.translate(k*s*.58,-s*1.4);ctx.rotate(k*.06+sw);block(0,s*.25,s*.34,s*.55,c,20+k);block(0,s*.72,s*.4,s*.36,maS(c,-10),22+k);band(-s*.14,s*.5,s*.14,s*.52);
    if(!far){ctx.save();ctx.translate(0,-s*.05);ctx.strokeStyle='#2a1a10';ctx.lineWidth=s*.04;ctx.beginPath();ctx.arc(0,0,s*.2,Math.PI,0);ctx.stroke();ctx.strokeStyle='#6a4a2a';ctx.lineWidth=s*.025;ctx.stroke();for(let i=0;i<5;i++){const a=Math.PI+i/4*Math.PI;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*s*.19,Math.sin(a)*s*.19);ctx.stroke();}maBody(0,0,s*.04,s*.04,'#5a5a60',{lw:s*.008});ctx.restore();}
    ctx.restore();};
  arm(true);
  block(0,-s*1.05,s*.95,s*.55,C,30);block(-s*.05,-s*1.5,s*.8,s*.4,maS(C,8),31);band(-s*.45,-s*1.28,s*.45,-s*1.3);band(-s*.3,-s*.8,s*.35,-s*.78);
  // dust trickle
  for(let i=0;i<3;i++){const k=((t*.7+i/3+ph*.1)%1);ctx.fillStyle=`rgba(200,195,180,${(.6*(1-k)).toFixed(3)})`;maE(-s*.4+i*s*.05,-s*.8+k*s*.7,s*.02,s*.02);ctx.fill();}
  const hx=s*.05,hy=-s*1.85;block(hx,hy,s*.42,s*.3,maS(C,4),40);ctx.fillStyle='#0c0a08';ctx.fillRect(hx-s*.15,hy-s*.04,s*.32,s*.07);ctx.globalCompositeOperation='lighter';maGlow(hx+s*.02,hy,s*.2,'#ffc040',.6*glow);ctx.fillStyle=`rgba(255,220,120,${(.6+.4*glow).toFixed(3)})`;ctx.fillRect(hx-s*.08,hy-s*.02,s*.2,s*.035);ctx.globalCompositeOperation=op;
  arm(false);ctx.restore();});

// Lost Miner: the ghost of a miner who never came out of the deep cuts. A pale grey-blue translucent figure in a
// miner's coat and dented helmet whose lamp still burns a weak yellow; a hollow sad face with dark eye sockets and a
// glint of light in them; it carries a ghostly pickaxe over its shoulder; its legs fade into a trail of dust; a cough
// of grey dust puffs from it now and then.
maLook('lostminer',.7,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.3+Math.sin(t*1.5+ph)*s*.08,op=ctx.globalCompositeOperation,lamp=.6+.4*Math.abs(Math.sin(t*(angry?12:3)+ph));
  ctx.fillStyle='rgba(40,40,60,.18)';maE(0,0,s*.5,s*.12);ctx.fill();
  ctx.save();ctx.translate(0,fy);
  // pickaxe
  const pk=angry?Math.sin(t*3)*.6:0;ctx.save();ctx.translate(-s*.15,-s*.35);ctx.rotate(-.9+pk);ctx.strokeStyle='rgba(170,150,120,.85)';ctx.lineWidth=s*.04;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,s*.3);ctx.lineTo(0,-s*.5);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-s*.3,-s*.4);ctx.quadraticCurveTo(0,-s*.6,s*.3,-s*.4);ctx.lineTo(s*.25,-s*.45);ctx.quadraticCurveTo(0,-s*.55,-s*.25,-s*.45);ctx.closePath();ctx.fillStyle='rgba(180,190,200,.85)';ctx.fill();ctx.strokeStyle='rgba(60,70,90,.7)';ctx.lineWidth=s*.01;ctx.stroke();ctx.restore();
  const Bd=new Path2D();Bd.moveTo(-s*.3,-s*.45);Bd.quadraticCurveTo(-s*.38,-s*.05,-s*.3,s*.2);for(let i=0;i<=6;i++){const x=-s*.3+i*s*.1,y=s*(.35+(i%2)*.18)+Math.sin(t*2.5+i)*s*.05;Bd.lineTo(x-(mv?s*.1:0),y);}Bd.quadraticCurveTo(s*.38,-s*.05,s*.3,-s*.45);Bd.closePath();
  const g=ctx.createLinearGradient(0,-s*.5,0,s*.6);g.addColorStop(0,'rgba(190,200,215,.92)');g.addColorStop(.6,'rgba(150,160,180,.65)');g.addColorStop(1,'rgba(150,160,180,0)');ctx.fillStyle=g;ctx.fill(Bd);ctx.strokeStyle='rgba(80,90,110,.5)';ctx.lineWidth=s*.012;ctx.stroke(Bd);
  ctx.save();ctx.clip(Bd);ctx.strokeStyle='rgba(80,90,110,.45)';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(0,-s*.45);ctx.lineTo(s*.02,s*.3);ctx.stroke();for(let i=0;i<3;i++){maE(s*.07,-s*.3+i*s*.12,s*.012,s*.012);ctx.fillStyle='rgba(80,90,110,.6)';ctx.fill();}ctx.fillStyle='rgba(120,100,80,.4)';ctx.fillRect(-s*.32,-s*.08,s*.64,s*.05);ctx.restore();
  // arm holding the pick
  ctx.strokeStyle='rgba(180,190,205,.9)';ctx.lineWidth=s*.07;ctx.beginPath();ctx.moveTo(s*.2,-s*.4);ctx.quadraticCurveTo(s*.05,-s*.25,-s*.12,-s*.4);ctx.stroke();
  // head and helmet
  const hx=s*.02,hy=-s*.62;maBody(hx,hy,s*.16,s*.17,'#c8d0dc',{lite:'#f0f4ff',edge:'#5a6478',lw:s*.012});
  ctx.fillStyle='rgba(20,24,36,.9)';for(const ex of [hx-s*.04,hx+s*.07]){maE(ex,hy+s*.0,s*.035,s*.045);ctx.fill();}ctx.fillStyle='rgba(255,240,180,.7)';for(const ex of [hx-s*.04,hx+s*.07]){maE(ex,hy+s*.005,s*.008,s*.008);ctx.fill();}
  ctx.strokeStyle='rgba(30,36,50,.8)';ctx.lineWidth=s*.012;ctx.beginPath();if(angry){ctx.moveTo(hx-s*.02,hy+s*.1);ctx.lineTo(hx+s*.07,hy+s*.1);}else ctx.arc(hx+s*.02,hy+s*.12,s*.04,Math.PI+.5,-.5);ctx.stroke();
  ctx.beginPath();ctx.moveTo(hx-s*.2,hy-s*.06);ctx.quadraticCurveTo(hx,hy-s*.3,hx+s*.2,hy-s*.06);ctx.lineTo(hx+s*.25,hy-s*.04);ctx.lineTo(hx-s*.22,hy-s*.04);ctx.closePath();maFillLit(hx,hy-s*.12,s*.2,'#c8a040','#f0d880','#5a4010');ctx.strokeStyle='#3a2a08';ctx.lineWidth=s*.012;ctx.stroke();
  ctx.fillStyle='#4a3a20';ctx.fillRect(hx+s*.04,hy-s*.2,s*.08,s*.06);ctx.globalCompositeOperation='lighter';maGlow(hx+s*.1,hy-s*.17,s*.25,'#ffe080',.55*lamp);ctx.globalCompositeOperation=op;ctx.fillStyle=`rgba(255,245,190,${lamp.toFixed(3)})`;maE(hx+s*.12,hy-s*.17,s*.03,s*.025);ctx.fill();
  ctx.restore();
  const k=((t*.3+ph)%1);if(k<.4){for(let i=0;i<3;i++){const u=k/.4;ctx.fillStyle=`rgba(170,170,165,${(.5*(1-u)).toFixed(3)})`;maE(s*.25+u*s*.3+i*s*.05,fy-s*.55-u*s*.1-i*s*.03,s*(.03+u*.06),s*(.025+u*.05));ctx.fill();}}});

// The Rustbound Foreman: the old quarry foreman, fused with his steam-digger when the deep cut collapsed. A hulking
// body of riveted iron plates gone orange with rust, streaked and flaking, a firebox belly that glows through a grate,
// a smoking chimney on his back; pistons for elbows hissing steam; a huge rusted pickaxe in one hand and a dragging
// chain in the other; a miner's helmet with a lamp on a head of iron with angry red gauge-eyes and a grille mouth.
maLook('rustforeman',1.25,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*3):0,sway=Math.sin(t*.9+ph)*.02+st*.025,C='#a0603a',CL='#d89a6a',CD='#1e0e06',glow=.55+.45*Math.sin(t*(angry?6:1.8)+ph),op=ctx.globalCompositeOperation;
  maGround(s*1.3);
  const plate=(p,cx,cy,r,col,seed)=>{maFillP(p,cx,cy,r,col,maS(col,45),maS(col,-55));ctx.save();ctx.clip(p);const R=seeded(seed);for(let i=0;i<8;i++){ctx.fillStyle=R()<.5?'rgba(90,30,10,.4)':'rgba(240,160,90,.35)';maE(cx+(R()-.5)*r*1.8,cy+(R()-.5)*r*1.8,s*(.03+R()*.05),s*.025,R()*3);ctx.fill();}
    ctx.strokeStyle='rgba(120,50,20,.45)';ctx.lineWidth=s*.02;for(let i=0;i<3;i++){const x=cx+(R()-.5)*r*1.4;ctx.beginPath();ctx.moveTo(x,cy-r*.6);ctx.lineTo(x+s*.01,cy+r*.5);ctx.stroke();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.03;ctx.stroke(p);};
  const rivets=(x0,y0,x1,y1,n)=>{for(let i=0;i<=n;i++){const u=i/n;maBody(x0+(x1-x0)*u,y0+(y1-y0)*u,s*.025,s*.025,'#6a4030',{lite:'#c8906a',lw:s*.006});}};
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.12:0,x=k*s*.38+(mv?st*k*s*.1:0);const L=new Path2D();L.moveTo(x-s*.22,-s*.95);L.lineTo(x+s*.22,-s*.95);L.lineTo(x+s*.25,-s*.15-l);L.lineTo(x-s*.25,-s*.15-l);L.closePath();plate(L,x,-s*.55,s*.25,k<0?maS(C,-35):C,200+k);rivets(x-s*.18,-s*.6-l*.5,x+s*.18,-s*.6-l*.5,3);
    const F=new Path2D();F.moveTo(x-s*.28,-s*.18-l);F.lineTo(x+s*.35,-s*.18-l);F.lineTo(x+s*.38,-l);F.lineTo(x-s*.28,-l);F.closePath();plate(F,x,-s*.1-l,s*.25,k<0?'#3a3a40':'#5a5a62',202+k);}
  ctx.save();ctx.rotate(sway);
  // chimney with smoke
  ctx.fillStyle='#2a2a30';ctx.fillRect(-s*.75,-s*3.0,s*.22,s*.75);ctx.fillStyle='#4a4a52';ctx.fillRect(-s*.8,-s*3.05,s*.32,s*.1);ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.strokeRect(-s*.75,-s*3.0,s*.22,s*.75);
  for(let i=0;i<5;i++){const k=((t*.35+i/5+ph*.1)%1);ctx.fillStyle=`rgba(60,55,55,${(.5*(1-k)).toFixed(3)})`;maE(-s*.64-k*s*.5+Math.sin(t+i)*s*.08,-s*3.1-k*s*1.0,s*(.12+k*.25),s*(.1+k*.18));ctx.fill();}
  const arm=(far)=>{const k=far?-1:1,sw=angry?Math.sin(t*3+(far?1:0))*.4:Math.sin(t*1+ph+(far?1.3:0))*.06,c=far?maS(C,-35):C;ctx.save();ctx.translate(k*s*.95,-s*2.25);ctx.rotate(k*.08+sw);
    const U=new Path2D();U.moveTo(-s*.18,-s*.05);U.lineTo(s*.18,-s*.05);U.lineTo(s*.15,s*.5);U.lineTo(-s*.15,s*.5);U.closePath();plate(U,0,s*.22,s*.2,c,210+k);
    ctx.fillStyle='#8a8a92';ctx.fillRect(-s*.05,s*.48,s*.1,s*.2);ctx.fillStyle='#c8c8d0';ctx.fillRect(-s*.05,s*.48,s*.03,s*.2);if(((t*.5+ph+(far?.5:0))%1)<.2){ctx.fillStyle='rgba(240,240,250,.6)';maE(s*.15,s*.6,s*.12,s*.06);ctx.fill();}
    const Lw=new Path2D();Lw.moveTo(-s*.16,s*.66);Lw.lineTo(s*.16,s*.66);Lw.lineTo(s*.19,s*1.1);Lw.lineTo(-s*.19,s*1.1);Lw.closePath();plate(Lw,0,s*.88,s*.2,c,212+k);rivets(-s*.13,s*.75,s*.13,s*.75,2);maBody(0,s*1.2,s*.22,s*.17,'#4a4a52',{edge:CD,lw:s*.02,lite:'#9a9aa8'});
    if(!far){// pickaxe
      ctx.save();ctx.translate(0,s*1.2);ctx.rotate(.55-(angry?Math.sin(t*3)*.6:0));ctx.strokeStyle='#3a2010';ctx.lineWidth=s*.1;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,s*.3);ctx.lineTo(0,-s*1.1);ctx.stroke();ctx.strokeStyle='#7a4a28';ctx.lineWidth=s*.065;ctx.stroke();
      ctx.beginPath();ctx.moveTo(-s*.65,-s*.85);ctx.quadraticCurveTo(0,-s*1.35,s*.6,-s*.95);ctx.lineTo(s*.55,-s*1.05);ctx.quadraticCurveTo(0,-s*1.22,-s*.6,-s*.98);ctx.closePath();maFillLit(0,-s*1.05,s*.5,'#8a5a3a','#d8a070',CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();ctx.restore();}
    else{ctx.strokeStyle='#3a3a40';ctx.lineWidth=s*.04;for(let i=0;i<6;i++){const y=s*1.3+i*s*.12,x=Math.sin(t*1.5+i*.6)*s*.05*i;ctx.beginPath();ctx.ellipse(x,y,s*.04,s*.065,i%2?0:1.57,0,7);ctx.stroke();}}
    ctx.restore();};
  arm(true);
  // body with firebox grate
  const B=new Path2D();B.moveTo(-s*.72,-s*.92);B.lineTo(-s*.95,-s*2.3);B.quadraticCurveTo(0,-s*2.6,s*.95,-s*2.3);B.lineTo(s*.72,-s*.92);B.quadraticCurveTo(0,-s*.8,-s*.72,-s*.92);B.closePath();plate(B,0,-s*1.6,s*.8,C,220);
  rivets(-s*.85,-s*2.15,s*.85,-s*2.15,8);rivets(-s*.72,-s*1.0,s*.72,-s*1.0,7);
  ctx.fillStyle='#1a0804';ctx.fillRect(-s*.35,-s*1.55,s*.7,s*.45);ctx.globalCompositeOperation='lighter';const fg=ctx.createRadialGradient(0,-s*1.32,0,0,-s*1.32,s*.4);fg.addColorStop(0,`rgba(255,220,120,${glow.toFixed(3)})`);fg.addColorStop(1,'rgba(255,80,20,0)');ctx.fillStyle=fg;ctx.fillRect(-s*.35,-s*1.55,s*.7,s*.45);maGlow(0,-s*1.32,s*.6,'#ff7a20',.25*glow);ctx.globalCompositeOperation=op;
  ctx.strokeStyle='#3a3a40';ctx.lineWidth=s*.04;for(let i=1;i<5;i++){ctx.beginPath();ctx.moveTo(-s*.35+i*s*.14,-s*1.55);ctx.lineTo(-s*.35+i*s*.14,-s*1.1);ctx.stroke();}ctx.strokeStyle=CD;ctx.lineWidth=s*.03;ctx.strokeRect(-s*.35,-s*1.55,s*.7,s*.45);
  // head with helmet and lamp
  const hx=s*.12,hy=-s*2.75;const H=new Path2D();H.moveTo(hx-s*.32,hy+s*.3);H.lineTo(hx-s*.34,hy-s*.1);H.lineTo(hx+s*.34,hy-s*.1);H.lineTo(hx+s*.32,hy+s*.3);H.closePath();plate(H,hx,hy,s*.33,maS(C,-10),230);
  for(const ex of [hx-s*.13,hx+s*.15]){maBody(ex,hy+s*.04,s*.085,s*.085,'#e8e0d0',{edge:CD,lw:s*.02});ctx.save();ctx.translate(ex,hy+s*.04);ctx.rotate(angry?.8+Math.sin(t*8)*.2:-.6+Math.sin(t*1.2+ex)*.2);ctx.strokeStyle='#c82a1a';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-s*.07);ctx.stroke();ctx.restore();ctx.globalCompositeOperation='lighter';maGlow(ex,hy+s*.04,s*.15,'#ff3a1a',(angry?.6:.25)*glow);ctx.globalCompositeOperation=op;}
  ctx.fillStyle='#1a0a04';ctx.fillRect(hx-s*.16,hy+s*.17,s*.34,s*.09);ctx.strokeStyle='#6a6a72';ctx.lineWidth=s*.02;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(hx-s*.13+i*s*.07,hy+s*.17);ctx.lineTo(hx-s*.13+i*s*.07,hy+s*.26);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(hx-s*.42,hy-s*.05);ctx.quadraticCurveTo(hx,hy-s*.55,hx+s*.42,hy-s*.05);ctx.lineTo(hx+s*.5,hy-s*.02);ctx.lineTo(hx-s*.46,hy-s*.02);ctx.closePath();maFillLit(hx,hy-s*.2,s*.4,'#c8a040','#f0d880','#5a4010');ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();
  ctx.fillStyle='#4a3a20';ctx.fillRect(hx+s*.05,hy-s*.38,s*.14,s*.1);const lamp=.7+.3*Math.sin(t*3+ph);ctx.globalCompositeOperation='lighter';maGlow(hx+s*.18,hy-s*.33,s*.4,'#ffe080',.5*lamp);ctx.globalCompositeOperation=op;ctx.fillStyle='#fff6c0';maE(hx+s*.2,hy-s*.33,s*.05,s*.04);ctx.fill();
  arm(false);ctx.restore();});

/* =============== Thornveil Jungle =============== */

// Vine Viper: a slim green tree-snake that hangs in the jungle vines and passes for one. A long body in leaf-green
// scales with a yellow-green belly, a pattern of darker diamond bands, a few real leaves sprouting along its back; a
// pointed head with gold eyes and slit pupils, a flicking red forked tongue; it rears into an S and sways, striking
// forward when angry.
maLook('vineviper',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=t*(mv?8:2.5)+ph,strike=angry?Math.max(0,Math.sin(t*2.5+ph))**8:0,C='#5aa83a',CL='#b8e880',CD='#14300a';
  maGround(s*1.0);
  const N=26,pts=[];for(let i=0;i<=N;i++){const u=i/N;let x,y;if(u<.62){const v=u/.62;x=-s*1.0+v*s*1.25;y=-s*.08-Math.sin(v*Math.PI*2-w)*s*.06*(mv?1.5:1);}else{const v=(u-.62)/.38;x=s*.25+Math.sin(v*Math.PI)*s*.22*(1-strike)-v*s*.05+strike*v*s*.55;y=-s*.08-v*s*.85*(1-strike*.35)+Math.sin(w*.7)*s*.04*v;}
    const r=s*(u<.1?.015+u*.5:u<.9?.065+Math.sin(u*Math.PI)*.025:.075);pts.push([x,y,r]);}
  // body as a thick stroke, then belly and pattern
  ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=CD;ctx.lineWidth=s*.19;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
  for(let i=1;i<=N;i++){const [x0,y0,r0]=pts[i-1],[x1,y1,r1]=pts[i];ctx.strokeStyle=i%4<2?C:maS(C,-18);ctx.lineWidth=(r0+r1)*1.9;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();}
  ctx.strokeStyle=CL;ctx.lineWidth=s*.035;ctx.beginPath();pts.forEach(([x,y,r],i)=>i?ctx.lineTo(x+r*.3,y+r*.5):ctx.moveTo(x,y));ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=s*.02;ctx.beginPath();pts.forEach(([x,y,r],i)=>i?ctx.lineTo(x-r*.3,y-r*.55):ctx.moveTo(x,y));ctx.stroke();
  for(let i=3;i<N;i+=3){const [x,y,r]=pts[i];ctx.fillStyle='rgba(20,60,10,.6)';ctx.beginPath();ctx.moveTo(x-r*.7,y);ctx.lineTo(x,y-r*.8);ctx.lineTo(x+r*.7,y);ctx.lineTo(x,y+r*.6);ctx.closePath();ctx.fill();}
  for(const i of [5,11,15]){const [x,y,r]=pts[i];maLeaf(x,y-r,s*.18,s*.07,-1.9+Math.sin(t*2+i)*.15,'#4a9a2a');}
  // head
  const [hx,hy]=pts[N],[px,py]=pts[N-2],a=Math.atan2(hy-py,hx-px);ctx.save();ctx.translate(hx,hy);ctx.rotate(a+.9);
  ctx.beginPath();ctx.moveTo(-s*.1,-s*.08);ctx.quadraticCurveTo(s*.12,-s*.12,s*.25,-s*.01);ctx.quadraticCurveTo(s*.12,s*.08,-s*.1,s*.08);ctx.closePath();maFillLit(s*.05,-s*.02,s*.15,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  maEye(s*.06,-s*.05,s*.035,'#e8c020',t,{seed:ph,noWhite:true,slit:true,every:6,lid:CD});
  if(((t*.8+ph)%1)<.3||angry){ctx.strokeStyle='#d82a2a';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(s*.25,0);ctx.lineTo(s*.38,0);ctx.lineTo(s*.43,-s*.03);ctx.moveTo(s*.38,0);ctx.lineTo(s*.43,s*.03);ctx.stroke();}
  ctx.restore();});

// Howler Ape: a big shaggy jungle ape that roars from the canopy. Long reddish-brown fur hanging from its arms and
// shoulders, a bare dark face with a heavy brow, a swollen throat sac that puffs out when it howls, long arms on
// knuckles, a pale chest; it knuckle-walks and beats its chest when angry.
maLook('howlerape',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*7:0,bob=mv?Math.abs(Math.sin(run))*s*.06:0,howl=angry?Math.abs(Math.sin(t*3)):Math.max(0,Math.sin(t*.7+ph))**8,C='#7a4a2a',CL='#b8805a',CD='#1e0e06';
  maGround(s*1.0);
  const leg=(hx,p,far)=>{const sw=mv?Math.sin(run+p):0,c=far?maS(C,-35):C;maLeg(hx,-s*.6,hx-s*.05+sw*s*.1,-s*.3,hx+sw*s*.15,-s*.02,s*.14,c);maBody(hx+sw*s*.15+s*.06,-s*.03,s*.12,s*.05,'#3a2418',{edge:CD,lw:s*.01});};
  const arm=(far)=>{const k=far?1:0,sw=mv?Math.sin(run+(far?0:Math.PI)):0,beat=angry?Math.sin(t*10+k*Math.PI)*.4:0,c=far?maS(C,-35):C;ctx.save();ctx.translate(s*.18-k*s*.12,-s*1.25+bob);ctx.rotate(.2+sw*.3+(angry?-1.2+beat:0));
    ctx.strokeStyle=CD;ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=s*.27;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.12,s*.55);ctx.lineTo(s*.12,s*1.1);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.22;ctx.stroke();ctx.strokeStyle=maS(c,25);ctx.lineWidth=s*.05;ctx.beginPath();ctx.moveTo(-s*.03,s*.05);ctx.lineTo(s*.07,s*.55);ctx.stroke();
    maFur(s*.03,s*.4,s*.1,s*.35,maS(c,-10),8,s*.12,-.2,1.6);maBody(s*.13,s*1.12,s*.1,s*.08,'#3a2418',{edge:CD,lw:s*.012});ctx.restore();};
  leg(-s*.2,Math.PI,true);arm(true);
  ctx.save();ctx.translate(0,-bob);
  const B=new Path2D();B.moveTo(-s*.45,-s*.55);B.bezierCurveTo(-s*.6,-s*1.1,-s*.3,-s*1.45,s*.1,-s*1.45);B.bezierCurveTo(s*.5,-s*1.42,s*.5,-s*.95,s*.35,-s*.6);B.quadraticCurveTo(0,-s*.45,-s*.45,-s*.55);B.closePath();
  maFillP(B,0,-s*1.0,s*.6,C,CL,CD);ctx.save();ctx.clip(B);ctx.fillStyle='rgba(220,190,150,.5)';maE(s*.15,-s*.95,s*.2,s*.28);ctx.fill();maStrands(0,-s*1.0,s*.55,s*.45,C,90,s*.1,161);ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(B);
  maFur(-s*.05,-s*.75,s*.45,s*.25,maS(C,-8),14,s*.12,.3,2.8);
  // head
  const hx=s*.22,hy=-s*1.55;maFur(hx-s*.05,hy,s*.2,s*.2,maS(C,-5),14,s*.08,-3,0);maBody(hx,hy,s*.22,s*.2,C,{lite:CL,edge:CD,lw:s*.02});
  // throat sac
  const sr=s*(.06+howl*.13);ctx.fillStyle='#5a3424';maE(hx+s*.05,hy+s*.2,sr,sr*.9);ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
  ctx.beginPath();ctx.ellipse(hx+s*.08,hy+s*.02,s*.14,s*.13,0,0,7);maFillLit(hx+s*.08,hy+s*.02,s*.14,'#3a2a24','#7a6058','#0a0604');
  ctx.fillStyle='#2a1a14';ctx.fillRect(hx-s*.05,hy-s*.08,s*.26,s*.05);for(const ex of [hx+s*.03,hx+s*.13]){maEye(ex,hy-s*.02,s*.03,'#6a3a10',t,{seed:ph+ex,every:4.4,lid:'#2a1a14'});}
  ctx.fillStyle='#0a0604';maE(hx+s*.17,hy+s*.06,s*.012,s*.01);ctx.fill();maE(hx+s*.13,hy+s*.06,s*.012,s*.01);ctx.fill();
  ctx.fillStyle='#1a0806';maE(hx+s*.12,hy+s*.13,s*.05+howl*s*.03,s*.015+howl*s*.06);ctx.fill();if(howl>.3){ctx.fillStyle='#f0e8d0';ctx.fillRect(hx+s*.09,hy+s*.1,s*.015,s*.03);ctx.fillRect(hx+s*.14,hy+s*.1,s*.015,s*.03);}
  ctx.restore();
  leg(s*.15,0,false);arm(false);});

// Bloomtrap: a jungle flytrap flower. A ring of five big fleshy hot-pink petals around a gaping throat lined with
// teeth-like spines, glistening with sticky nectar; golden stamens that lure prey; a thick stem in two coils, broad
// leaves with spiky edges at the base; it swivels to follow you and snaps its petals shut.
maLook('bloomtrap',.85,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,snap=angry?Math.abs(Math.sin(t*3.5+ph)):.15+.1*Math.sin(t*1.3+ph),sw=Math.sin(t*1.7+ph)*s*.06,C='#e85a8a',CD='#3a0a1a';
  maGround(s*.8);
  for(const [a,k] of [[-2.75,1.05],[-.4,1.05],[-2.3,.8],[-.85,.8]]){ctx.save();ctx.translate(0,-s*.06);ctx.rotate(a);ctx.beginPath();ctx.moveTo(0,0);for(let i=0;i<=6;i++){const u=i/6;ctx.lineTo(u*s*.7*k,-Math.sin(u*Math.PI)*s*.16-(i%2)*s*.03);}for(let i=6;i>=0;i--){const u=i/6;ctx.lineTo(u*s*.7*k,Math.sin(u*Math.PI)*s*.06);}ctx.closePath();
    maFillLit(s*.35,-s*.05,s*.35,k<1?'#2a6a2a':'#3a8a32','#8ad060','#0a2a0a');ctx.strokeStyle='#0a2a0a';ctx.lineWidth=s*.015;ctx.stroke();ctx.strokeStyle='rgba(180,240,140,.5)';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.65*k,-s*.02);ctx.stroke();ctx.restore();}
  const hx=sw,hy=-s*1.15;ctx.strokeStyle='#14300a';ctx.lineWidth=s*.13;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,-s*.06);ctx.bezierCurveTo(s*.3,-s*.35,-s*.3,-s*.65,hx,hy+s*.1);ctx.stroke();ctx.strokeStyle='#4a8a2a';ctx.lineWidth=s*.09;ctx.stroke();ctx.strokeStyle='rgba(180,230,120,.5)';ctx.lineWidth=s*.025;ctx.stroke();
  ctx.save();ctx.translate(hx,hy);ctx.rotate(.25+sw/s);
  // back petals
  const petal=(a,front)=>{const cl=snap*.9;ctx.save();ctx.rotate(a);ctx.scale(1,1-cl*.5);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-s*.2,-s*.12,-s*.18,-s*.5,0,-s*.55);ctx.bezierCurveTo(s*.18,-s*.5,s*.2,-s*.12,0,0);ctx.closePath();
    maFillLit(0,-s*.3,s*.28,front?C:maS(C,-25),'#ffb0d0','#6a1030');ctx.save();ctx.clip();ctx.strokeStyle='rgba(120,20,60,.35)';ctx.lineWidth=s*.012;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(0,-s*.05);ctx.quadraticCurveTo(i*s*.06,-s*.3,i*s*.05,-s*.5);ctx.stroke();}
    ctx.fillStyle='rgba(255,255,255,.35)';maE(-s*.05,-s*.4,s*.04,s*.1);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();ctx.restore();};
  for(const a of [2.2,-2.2,3.14])petal(a,false);
  // throat with teeth
  maBody(0,0,s*.22,s*.2,'#6a0a24',{line:false});const tg=ctx.createRadialGradient(0,0,0,0,0,s*.18);tg.addColorStop(0,'#200008');tg.addColorStop(1,'#a01a40');ctx.fillStyle=tg;maE(0,0,s*.18,s*.16);ctx.fill();
  ctx.fillStyle='#f8f0dc';for(let i=0;i<12;i++){const a=i/12*6.283;ctx.beginPath();ctx.moveTo(Math.cos(a)*s*.18,Math.sin(a)*s*.16);ctx.lineTo(Math.cos(a+.13)*s*.1,Math.sin(a+.13)*s*.09);ctx.lineTo(Math.cos(a+.26)*s*.18,Math.sin(a+.26)*s*.16);ctx.fill();}
  for(let i=0;i<5;i++){const a=i*1.26+t*.3;ctx.strokeStyle='#e8c030';ctx.lineWidth=s*.01;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*s*.1,Math.sin(a)*s*.08-s*.05);ctx.stroke();maBody(Math.cos(a)*s*.1,Math.sin(a)*s*.08-s*.05,s*.018,s*.018,'#ffd040',{lw:s*.004});}
  for(const a of [-.6,.6])petal(a,true);
  ctx.restore();
  for(let i=0;i<2;i++){const k=((t*.45+i*.5+ph*.1)%1);ctx.fillStyle='rgba(240,230,140,.8)';maE(hx+s*(.05+i*.1),hy+s*.2+k*s*.5,s*.02,s*.03);ctx.fill();}});

// Jade Toad: a fat jungle toad whose warty skin looks like carved jade. Glossy jade-green back with darker mottling and
// raised warts that catch the light like polished stone, a cream-yellow throat and belly, a golden eye with a dark
// horizontal pupil, a wide grumpy mouth; its throat pulses; it hops heavily, and a gold coin shines on its forehead.
maLook('jadetoad',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,hop=mv?Math.abs(Math.sin(t*6+ph))*s*.35:0,C='#3ab87a',CL='#a8f0c8',CD='#0a3a20',puff=.5+.5*Math.sin(t*(angry?8:2.5)+ph),R=seeded(163);
  maGround(s*(1.05-hop/s*.4));
  ctx.save();ctx.translate(0,-hop);
  const hind=(far)=>{const c=far?maS(C,-35):C,e=hop/(s*.35);ctx.save();if(far)ctx.translate(s*.06,-s*.03);maLeg(-s*.35,-s*.3,-s*.1-e*s*.2,-s*.15+e*s*.1,-s*.45-e*s*.3,-s*.02+e*s*.1,s*.13,c);maBody(-s*.38-e*s*.3,-s*.01+e*s*.1,s*.14,s*.04,maS(c,-10),{edge:CD,lw:s*.01});ctx.restore();};
  hind(true);
  const B=new Path2D();B.moveTo(-s*.62,-s*.25);B.bezierCurveTo(-s*.68,-s*.8,s*.25,-s*.85,s*.55,-s*.55);B.bezierCurveTo(s*.72,-s*.38,s*.6,-s*.15,s*.35,-s*.12);B.bezierCurveTo(0,-s*.08,-s*.5,-s*.1,-s*.62,-s*.25);B.closePath();
  maFillP(B,0,-s*.45,s*.65,C,CL,CD);ctx.save();ctx.clip(B);const bg=ctx.createLinearGradient(0,-s*.35,0,-s*.1);bg.addColorStop(0,'rgba(240,230,170,0)');bg.addColorStop(1,'rgba(240,230,170,.95)');ctx.fillStyle=bg;ctx.fillRect(-s*.7,-s*.36,s*1.4,s*.3);
  for(let i=0;i<10;i++){ctx.fillStyle='rgba(10,70,40,.4)';maE((R()-.5)*s*1.0,-s*(.4+R()*.35),s*(.06+R()*.06),s*.04,R()*3);ctx.fill();}
  for(let i=0;i<14;i++){const x=(R()-.5)*s*1.0,y=-s*(.38+R()*.38),r=s*(.025+R()*.025);maBody(x,y,r,r,maS(C,10),{lite:'#e0fff0',edge:'rgba(10,60,30,.6)',lw:s*.006});}
  ctx.fillStyle='rgba(255,255,255,.35)';maE(LX*s*.1-s*.05,-s*.72,s*.3,s*.04,-.05);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(B);
  // throat
  const tr=s*(.12+puff*.06);ctx.fillStyle='#f0e8b0';maE(s*.42,-s*.2,tr,tr*.75);ctx.fill();ctx.strokeStyle='rgba(120,110,50,.6)';ctx.lineWidth=s*.01;ctx.stroke();
  // mouth
  ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(s*.66,-s*.38);ctx.quadraticCurveTo(s*.5,-s*(angry?.26:.3),s*.28,-s*.33);ctx.stroke();
  // coin on the forehead
  maBody(s*.45,-s*.67,s*.06,s*.05,'#e8b830',{lite:'#fff0a0',edge:'#6a4a08',lw:s*.01});ctx.fillStyle='#6a4a08';ctx.fillRect(s*.435,-s*.68,s*.03,s*.02);
  // eye
  maBody(s*.38,-s*.62,s*.12,s*.11,C,{edge:CD,lw:s*.02,lite:CL});maBody(s*.39,-s*.64,s*.085,s*.08,'#e0a020',{lw:s*.008,lite:'#fff0a0'});ctx.fillStyle='#0a0602';maE(s*.4,-s*.64,s*.06,s*.022);ctx.fill();ctx.fillStyle='#fff';maE(s*.37,-s*.67,s*.015,s*.012);ctx.fill();
  if(((t+ph)%4.5)<.15){ctx.fillStyle=C;maE(s*.39,-s*.64,s*.09,s*.085);ctx.fill();}
  hind(false);
  for(const k of [0,1]){const x=s*(.3+k*.08);maLeg(x,-s*.25,x+s*.05,-s*.12,x+s*.02,0,s*.07,k?C:maS(C,-35));}
  ctx.restore();});

// Queen Orchidra: the orchid queen of Thornveil. A tall regal figure grown from a giant orchid: a crown of five huge
// orchid petals, white flushing to magenta with speckled throats, framing a pale lavender face with calm golden eyes;
// a gown of layered petals and leaves; long vine-arms ending in leaf-hands, and below, six thick creeping vine-legs she
// walks on like a spider; pollen sparkles drift round her, and thorned tendrils lash out when she is angered.
maLook('orchidra',1.25,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=t*(mv?5:1.2)+ph,C='#c85ac8',CD='#3a0a3a',glow=.6+.4*Math.sin(t*(angry?5:1.5)+ph),op=ctx.globalCompositeOperation;
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*1.6,s*1.6,'#ff8ae8',.15*glow);ctx.globalCompositeOperation=op;maGround(s*1.4);
  // vine legs
  const leg=(i,far)=>{const k=i-1,sgn=far?-1:1,lift=mv?Math.max(0,Math.sin(w*1.5+i*2+(far?Math.PI:0)))*s*.12:0,hx=k*s*.2,fx=hx+sgn*s*(.35+Math.abs(k)*.25)+k*s*.4,kx=(hx+fx)/2+k*s*.1,ky=-s*1.0-lift;
    ctx.strokeStyle='#0e2a08';ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=s*.13;ctx.beginPath();ctx.moveTo(hx,-s*.8);ctx.quadraticCurveTo(kx,ky,fx,-lift*.3);ctx.stroke();ctx.strokeStyle=far?'#2a5a1a':'#4a8a2a';ctx.lineWidth=s*.09;ctx.stroke();
    maLeaf((hx+fx)/2,ky*.65,s*.2,s*.08,-1.2-k*.3,far?'#2a5a1a':'#4a9a2a');};
  for(let i=0;i<3;i++)leg(i,true);
  // thorned tendrils when angry
  if(angry)for(const k of [-1,1]){const r=Math.sin(t*4+k)*s*.3;ctx.strokeStyle='#2a4a14';ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(k*s*.3,-s*1.0);ctx.quadraticCurveTo(k*s*1.0,-s*1.4+r,k*s*1.5,-s*.9-r);ctx.stroke();for(let j=1;j<5;j++)maThorn(k*s*(.3+j*.28),-s*(1.05+Math.sin(j)*.1),s*.08,k>0?-1:-2.2,'#3a2a14');}
  // gown of petals
  for(let i=0;i<7;i++){const a=-2.3+i*.27,len=s*(.8+(i%2)*.15);ctx.save();ctx.translate(0,-s*1.55);ctx.rotate(a+Math.PI/2+Math.sin(t*1.5+i)*.03);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-s*.2,len*.3,-s*.18,len*.85,0,len);ctx.bezierCurveTo(s*.18,len*.85,s*.2,len*.3,0,0);ctx.closePath();
    const c=i%2?'#e8a8e8':'#c870c8';maFillLit(0,len*.5,len*.5,c,'#fff0ff','#5a1a5a');ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();ctx.restore();}
  for(const [a,k] of [[-1.9,1],[-1.2,1]])maLeaf(0,-s*1.2,s*.55,s*.15,a*k+Math.PI,'#3a8a2a');
  // torso
  ctx.beginPath();ctx.moveTo(-s*.18,-s*1.55);ctx.quadraticCurveTo(-s*.24,-s*1.85,-s*.14,-s*2.05);ctx.lineTo(s*.16,-s*2.05);ctx.quadraticCurveTo(s*.26,-s*1.85,s*.18,-s*1.55);ctx.closePath();maFillLit(0,-s*1.8,s*.22,'#e0c0e8','#fff8ff','#6a4a7a');ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  for(let i=0;i<3;i++)maLeaf(-s*.12+i*s*.12,-s*1.6,s*.15,s*.05,-1.57+(i-1)*.4,'#5aa03a');
  // vine arms
  const arm=(far)=>{const k=far?-1:1,sw=angry?Math.sin(t*3+k)*.4:Math.sin(t*1.2+ph+k)*.1;ctx.save();ctx.translate(k*s*.18,-s*1.95);ctx.rotate(k*(.5+sw));ctx.strokeStyle='#14300a';ctx.lineWidth=s*.07;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(k*s*.2,s*.3,k*s*.1,s*.6);ctx.stroke();ctx.strokeStyle=far?'#3a6a1a':'#5a9a2a';ctx.lineWidth=s*.045;ctx.stroke();
    for(const a of [-.4,0,.4])maLeaf(k*s*.1,s*.6,s*.18,s*.06,1.57+a*k,far?'#3a6a1a':'#5a9a2a');ctx.restore();};
  arm(true);
  // crown of orchid petals and face
  const hx=s*.02,hy=-s*2.22;for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.6;ctx.save();ctx.translate(hx,hy);ctx.rotate(a+Math.PI/2+Math.sin(t+i)*.03);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-s*.28,-s*.15,-s*.3,-s*.6,0,-s*.7);ctx.bezierCurveTo(s*.3,-s*.6,s*.28,-s*.15,0,0);ctx.closePath();
    const g=ctx.createLinearGradient(0,0,0,-s*.7);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#f0b0e8');g.addColorStop(1,C);ctx.fillStyle=g;ctx.fill();ctx.save();ctx.clip();const R=seeded(164+i);ctx.fillStyle='rgba(150,30,120,.55)';for(let j=0;j<8;j++){maE((R()-.5)*s*.15,-s*(.08+R()*.25),s*.015,s*.012);ctx.fill();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();ctx.restore();}
  maBody(hx,hy,s*.21,s*.24,'#e8d0f0',{lite:'#ffffff',edge:'#6a4a7a',lw:s*.015});
  for(const ex of [hx-s*.04,hx+s*.08]){ctx.globalCompositeOperation='lighter';maGlow(ex,hy-s*.02,s*.08,'#ffd060',.5*glow);ctx.globalCompositeOperation=op;maEye(ex,hy-s*.02,s*.04,angry?'#ff4a2a':'#e0a020',t,{seed:ph+ex,every:5,lid:'#9a6aaa'});}
  ctx.strokeStyle='#8a3a7a';ctx.lineWidth=s*.012;ctx.beginPath();ctx.arc(hx+s*.02,hy+s*.08,s*.04,angry?3.6:.4,angry?5.8:2.7);ctx.stroke();ctx.fillStyle='rgba(255,140,200,.4)';maE(hx-s*.08,hy+s*.06,s*.03,s*.015);ctx.fill();maE(hx+s*.12,hy+s*.06,s*.03,s*.015);ctx.fill();
  arm(false);
  for(let i=0;i<3;i++)leg(i,false);
  for(let i=0;i<8;i++){const a=t*.5+i*.785,r=s*(1.0+Math.sin(t+i)*.2),x=Math.cos(a)*r,y=-s*1.8+Math.sin(a*1.3)*s*.8,tw=Math.max(0,Math.sin(t*3+i*2))**3;ctx.fillStyle=`rgba(255,230,150,${(.3+.6*tw).toFixed(3)})`;maE(x,y,s*.02,s*.02);ctx.fill();}});

/* =============== Tidewater Isle =============== */

// Shore Crab: a red-orange shore crab of the tide line. A wide smooth carapace, red above fading to cream at the rim,
// with a few barnacles and a strand of seaweed; two big claws (one bigger), eyes on stalks, eight pointed legs it
// scuttles sideways on; it blows bubbles and waves its claw.
maLook('tidecrab',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*15:0,bob=mv?Math.abs(Math.sin(w))*s*.03:0,C='#e06a4a',CL='#ffb090',CD='#3a1008';
  maGround(s*1.05);
  const leg=(i,far)=>{const k=i<2?-1:1,j=i%2,hx=k*s*(.22+j*.14),sw=mv?Math.sin(w+i*1.6+(far?Math.PI:0)):0,l=mv?Math.max(0,Math.cos(w+i*1.6+(far?Math.PI:0)))*s*.06:0,c=far?maS(C,-45):C,fx=hx+k*s*(.28+j*.06)+sw*s*.06;
    maLeg(hx,-s*.3,hx+k*s*(.22+j*.04),-s*.42-l,fx,-l,s*.055,c);ctx.fillStyle=CD;ctx.beginPath();ctx.moveTo(fx-s*.02,-l-s*.02);ctx.lineTo(fx,-l+s*.02);ctx.lineTo(fx+s*.02,-l-s*.02);ctx.fill();};
  for(let i=0;i<4;i++)leg(i,true);
  ctx.save();ctx.translate(0,-bob);
  const claw=(big,far)=>{const sz=big?1:.7,sn=angry?Math.abs(Math.sin(t*(big?5:6)+ph)):.2+.15*Math.sin(t*1.5+ph),wave=!angry&&big?Math.max(0,Math.sin(t*.8+ph))**4*.6:0,c=far?maS(C,-35):C;ctx.save();ctx.translate(s*(.32+(far?.1:0)),-s*.38);ctx.rotate(-.35-wave+(angry?Math.sin(t*3)*.15:0));
    maLeg(0,0,s*.16,-s*.12,s*.34*sz,-s*.04,s*.07,c);ctx.translate(s*.38*sz,-s*.05);
    ctx.beginPath();ctx.moveTo(-s*.06,-s*.09*sz);ctx.bezierCurveTo(s*.16*sz,-s*.18*sz,s*.34*sz,-s*.1*sz,s*.36*sz,-s*.02);ctx.lineTo(s*.05,0);ctx.lineTo(-s*.06,s*.09*sz);ctx.closePath();maFillLit(s*.12,-s*.05,s*.2*sz,c,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();
    ctx.save();ctx.rotate(sn*.5);ctx.beginPath();ctx.moveTo(s*.02,s*.01);ctx.quadraticCurveTo(s*.2*sz,s*.07*sz,s*.31*sz,s*.02);ctx.lineTo(s*.04,s*.08*sz);ctx.closePath();maFillLit(s*.15,s*.03,s*.13*sz,c,CL,CD);ctx.stroke();ctx.restore();
    ctx.fillStyle='#1a0804';ctx.beginPath();ctx.moveTo(s*.3*sz,-s*.04);ctx.lineTo(s*.36*sz,-s*.02);ctx.lineTo(s*.3*sz,0);ctx.fill();ctx.restore();};
  claw(false,true);
  const B=new Path2D();B.moveTo(-s*.58,-s*.32);B.bezierCurveTo(-s*.62,-s*.72,s*.52,-s*.75,s*.55,-s*.35);B.quadraticCurveTo(0,-s*.2,-s*.58,-s*.32);B.closePath();maFillP(B,0,-s*.5,s*.6,C,CL,CD);
  ctx.save();ctx.clip(B);const bg=ctx.createLinearGradient(0,-s*.45,0,-s*.25);bg.addColorStop(0,'rgba(250,230,200,0)');bg.addColorStop(1,'rgba(250,230,200,.8)');ctx.fillStyle=bg;ctx.fillRect(-s*.6,-s*.45,s*1.2,s*.25);
  ctx.strokeStyle='rgba(120,30,10,.4)';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(-s*.2,-s*.65);ctx.quadraticCurveTo(0,-s*.5,s*.2,-s*.65);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.35)';maE(LX*s*.1,-s*.64,s*.3,s*.04);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(B);
  for(const [x,y] of [[-s*.3,-s*.58],[-s*.18,-s*.64],[s*.1,-s*.66]]){maBody(x,y,s*.04,s*.035,'#e8e4d8',{edge:'#5a5448',lw:s*.008});ctx.fillStyle='#4a4438';maE(x,y-s*.01,s*.012,s*.01);ctx.fill();}
  ctx.strokeStyle='#3a7a3a';ctx.lineWidth=s*.025;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.4,-s*.6);ctx.quadraticCurveTo(-s*.55,-s*.5+Math.sin(t*2)*s*.03,-s*.6,-s*.35);ctx.stroke();
  for(const [k,x] of [[0,s*.18],[1,s*.32]]){const sw=Math.sin(t*1.6+ph+k*2)*.25;ctx.save();ctx.translate(x,-s*.65);ctx.rotate(sw);ctx.strokeStyle=k?C:maS(C,-35);ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-s*.17);ctx.stroke();maBody(0,-s*.19,s*.045,s*.045,'#101010',{lite:'#6a6a6a',lw:s*.008});ctx.fillStyle='#fff';maE(-s*.012,-s*.205,s*.012,s*.01);ctx.fill();ctx.restore();}
  for(let i=0;i<3;i++){const k=((t*.6+i/3+ph*.1)%1);ctx.strokeStyle=`rgba(220,240,255,${(.8*(1-k)).toFixed(3)})`;ctx.lineWidth=s*.008;maE(s*.5+k*s*.1,-s*.42-k*s*.3,s*.03,s*.03);ctx.stroke();}
  claw(true,false);
  ctx.restore();
  for(let i=0;i<4;i++)leg(i,false);});

// Sea Gull: a big bold herring gull. Clean white head and body, soft grey back and wings with black wingtips spotted
// white, a strong yellow bill with a red spot near the tip, a pale yellow eye ringed red, pink legs; it glides and
// flaps, tilting in the sea wind, and when angry it opens its bill wide to scream.
maLook('seagull',.6,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fl=((t*.35+ph)%1)<.45||mv,beat=fl?Math.sin(t*8+ph):Math.sin(t*1.2+ph)*.12,fy=-s*1.55+Math.sin(t*1.3+ph)*s*.1,tilt=Math.sin(t*.8+ph)*.1,scream=angry?Math.abs(Math.sin(t*5)):0,C='#c0c8d0';
  ctx.fillStyle='rgba(0,0,0,.18)';maE(0,0,s*.6,s*.13);ctx.fill();
  ctx.save();ctx.translate(0,fy);ctx.rotate(tilt);
  const wing=(far)=>{const a=beat*(far?.6:.7);ctx.save();ctx.translate(-s*.05,-s*.06);if(far)ctx.scale(.85,.8);ctx.rotate((far?.95:.55)+a);const c=far?maS(C,-30):C;
    const W=new Path2D();W.moveTo(s*.1,0);W.quadraticCurveTo(-s*.45,-s*.3,-s*1.2,-s*.12);W.quadraticCurveTo(-s*.6,s*.02,s*.1,s*.12);W.closePath();maFillP(W,-s*.5,-s*.05,s*.6,c,'#f0f4f8',maS(c,-45));
    ctx.save();ctx.clip(W);ctx.fillStyle='#14161a';ctx.beginPath();ctx.moveTo(-s*.8,-s*.25);ctx.lineTo(-s*1.25,-s*.12);ctx.lineTo(-s*.75,s*.05);ctx.closePath();ctx.fill();ctx.fillStyle='#fff';maE(-s*1.0,-s*.1,s*.03,s*.02);ctx.fill();maE(-s*.88,-s*.06,s*.025,s*.018);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.moveTo(s*.1,s*.1);ctx.quadraticCurveTo(-s*.4,s*.04,-s*.75,s*.03);ctx.lineTo(-s*.7,s*.07);ctx.quadraticCurveTo(-s*.35,s*.1,s*.1,s*.14);ctx.fill();ctx.restore();ctx.strokeStyle='#4a5058';ctx.lineWidth=s*.012;ctx.stroke(W);ctx.restore();};
  wing(true);
  ctx.beginPath();ctx.moveTo(-s*.3,-s*.02);ctx.lineTo(-s*.55,-s*.06);ctx.lineTo(-s*.55,s*.06);ctx.lineTo(-s*.3,s*.07);ctx.closePath();maFillLit(-s*.42,0,s*.15,'#ffffff','#ffffff','#a8b0b8');ctx.strokeStyle='#6a7078';ctx.lineWidth=s*.01;ctx.stroke();
  maBody(0,0,s*.36,s*.15,'#f8f8f6',{lite:'#ffffff',edge:'#6a7078',lw:s*.012});ctx.fillStyle='rgba(170,180,190,.7)';maE(-s*.08,-s*.08,s*.25,s*.06);ctx.fill();
  ctx.strokeStyle='#e8a0a0';ctx.lineWidth=s*.025;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.05,s*.13);ctx.lineTo(-s*.12,s*.2);ctx.moveTo(s*.02,s*.13);ctx.lineTo(-s*.04,s*.2);ctx.stroke();
  const hx=s*.36,hy=-s*.1;maBody(hx,hy,s*.12,s*.11,'#ffffff',{lite:'#ffffff',edge:'#6a7078',lw:s*.012});
  ctx.save();ctx.translate(hx+s*.1,hy+s*.02);ctx.beginPath();ctx.moveTo(0,-s*.03);ctx.lineTo(s*.2,-s*.02);ctx.quadraticCurveTo(s*.24,0,s*.2,s*.02);ctx.lineTo(0,s*.01);ctx.closePath();maFillLit(s*.1,0,s*.1,'#f0c030','#fff0a0','#7a5a10');ctx.strokeStyle='#6a4a08';ctx.lineWidth=s*.008;ctx.stroke();
  ctx.save();ctx.rotate(scream*.35);ctx.beginPath();ctx.moveTo(0,s*.01);ctx.lineTo(s*.17,s*.02);ctx.lineTo(0,s*.04);ctx.closePath();ctx.fillStyle='#e0b028';ctx.fill();ctx.fillStyle='#d83020';maE(s*.15,s*.025,s*.015,s*.01);ctx.fill();ctx.restore();ctx.restore();
  ctx.fillStyle='#d84030';maE(hx+s*.04,hy-s*.03,s*.025,s*.025);ctx.fill();ctx.fillStyle='#f0e8a0';maE(hx+s*.04,hy-s*.03,s*.018,s*.018);ctx.fill();ctx.fillStyle='#0a0a0a';maE(hx+s*.045,hy-s*.03,s*.008,s*.008);ctx.fill();
  wing(false);
  ctx.restore();});

// Kelpling: a little sprite of the kelp beds that crawled ashore. A body of bundled glistening brown-green kelp blades
// that hang and sway like hair, air-bladder bulbs on top, a tiny round face peering out with dark wet eyes; stubby root
// "holdfast" feet that grip the sand; it drips seawater and a little crab sometimes rides on it.
maLook('kelpling',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,st=mv?Math.sin(t*6):0,C='#4a8a5a',CD='#0a2a14',R=seeded(131);
  maGround(s*.85);
  for(const k of [-1,1]){const l=mv?Math.max(0,st*k)*s*.06:0,x=k*s*.15;ctx.strokeStyle='#5a4a2a';ctx.lineWidth=s*.05;ctx.lineCap='round';for(let j=-1;j<=1;j++){ctx.beginPath();ctx.moveTo(x,-s*.25-l);ctx.quadraticCurveTo(x+j*s*.06,-s*.1-l,x+j*s*.12,-l);ctx.stroke();}}
  // back blades
  const blade=(x,len,a,col)=>{const sw=Math.sin(t*2+x*9+ph)*.12+(mv?-.2:0);ctx.save();ctx.translate(x,-s*1.05);ctx.rotate(a+sw);ctx.beginPath();ctx.moveTo(-s*.04,0);ctx.bezierCurveTo(-s*.12,len*.4,-s*.06+Math.sin(t*3+x)*s*.04,len*.8,0,len);ctx.bezierCurveTo(s*.08,len*.8,s*.1,len*.4,s*.04,0);ctx.closePath();
    maFillLit(0,len*.5,len*.4,col,maS(col,60),maS(col,-50));ctx.save();ctx.clip();ctx.strokeStyle='rgba(20,50,20,.4)';ctx.lineWidth=s*.01;for(let i=1;i<5;i++){ctx.beginPath();ctx.moveTo(-s*.08,len*i/5);ctx.quadraticCurveTo(0,len*i/5-s*.03,s*.08,len*i/5);ctx.stroke();}ctx.fillStyle='rgba(255,255,255,.35)';maE(-s*.02,len*.3,s*.015,len*.2);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();ctx.restore();};
  for(let i=0;i<7;i++)blade(-s*.3+i*s*.1,s*(.75+R()*.2),(i-3)*.08,['#5a6a2a','#4a7a3a','#6a7a32'][i%3]);
  // body bundle with face
  maBody(0,-s*.6,s*.32,s*.42,'#4a7a3a',{lite:'#8ab868',edge:CD,lw:s*.02});
  ctx.save();ctx.beginPath();ctx.ellipse(0,-s*.6,s*.32,s*.42,0,0,7);ctx.clip();ctx.strokeStyle='rgba(20,50,20,.45)';ctx.lineWidth=s*.02;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(i*s*.09,-s*1.0);ctx.quadraticCurveTo(i*s*.1+Math.sin(t*2+i)*s*.02,-s*.6,i*s*.09,-s*.2);ctx.stroke();}ctx.restore();
  ctx.fillStyle='#2a4a24';maE(s*.08,-s*.62,s*.15,s*.13);ctx.fill();maBody(s*.08,-s*.62,s*.12,s*.11,'#8ab070',{lite:'#c8e0a8',edge:'#2a4a24',lw:s*.01});
  for(const ex of [s*.04,s*.13])maEye(ex,-s*.64,s*.028,'#0a1a10',t,{seed:ph+ex,noWhite:true,every:3.6});ctx.strokeStyle='#2a4a24';ctx.lineWidth=s*.012;ctx.beginPath();if(angry){ctx.moveTo(s*.05,-s*.55);ctx.lineTo(s*.12,-s*.55);}else ctx.arc(s*.085,-s*.57,s*.025,.3,2.8);ctx.stroke();
  // front blades and bladders
  for(const i of [0,2])blade(-s*.24+i*s*.24,s*.28,(i-1)*.35,'#6a8a3a');
  for(const [x,y] of [[-s*.15,-s*1.08],[s*.05,-s*1.12],[s*.2,-s*1.05]]){maBody(x,y+Math.sin(t*2+x*9)*s*.01,s*.07,s*.07,'#a8a050',{lite:'#f0f0a0',edge:'#4a4a10',lw:s*.01});}
  if(((t*.15+ph)%1)<.5){maBody(-s*.12,-s*1.2,s*.06,s*.04,'#e06a4a',{edge:'#3a1008',lw:s*.008});ctx.fillStyle='#000';maE(-s*.1,-s*1.24,s*.01,s*.01);ctx.fill();}
  for(let i=0;i<3;i++){const k=((t*.7+i/3+ph*.1)%1);ctx.fillStyle=`rgba(180,220,255,${(.8*(1-k)).toFixed(3)})`;maE(-s*.25+i*s*.25,-s*.2+k*s*.2,s*.02,s*.028);ctx.fill();}});

// Tide Pool Slime: a living tide pool. A clear sea-blue jelly dome that you can see into: little pebbles, a pink
// starfish, a scrap of seaweed and a tiny fish swim inside it; a bright wet highlight and ripples on its surface, a
// darker blue rim on the sand; two dark eyes; it wobbles, and sloshes as it moves.
maLook('tidepoolslime',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,sq=mv?Math.abs(Math.sin(t*6+ph))*.15:Math.sin(t*2+ph)*.04,hop=mv?Math.abs(Math.sin(t*6+ph))*s*.12:0,op=ctx.globalCompositeOperation;
  maGround(s*1.05);
  ctx.save();ctx.translate(0,-hop);ctx.scale(1+sq,1-sq);
  const B=new Path2D();B.moveTo(-s*.65,0);B.bezierCurveTo(-s*.7,-s*.55,-s*.35,-s*.85,0,-s*.85);B.bezierCurveTo(s*.4,-s*.85,s*.72,-s*.55,s*.65,0);B.quadraticCurveTo(0,s*.06,-s*.65,0);B.closePath();
  const g=ctx.createRadialGradient(-s*.2,-s*.6,s*.05,0,-s*.35,s*.8);g.addColorStop(0,'rgba(220,250,255,.9)');g.addColorStop(.5,'rgba(110,200,220,.75)');g.addColorStop(1,'rgba(40,110,150,.85)');ctx.fillStyle=g;ctx.fill(B);
  ctx.save();ctx.clip(B);
  // things inside
  for(const [x,y,c] of [[-s*.35,-s*.1,'#8a8a80'],[-s*.15,-s*.06,'#c8b898'],[s*.25,-s*.08,'#6a6a68'],[s*.4,-s*.12,'#a8a090']])maBody(x,y,s*.06,s*.04,c,{lw:s*.006});
  ctx.save();ctx.translate(s*.05,-s*.18);ctx.rotate(t*.2);ctx.fillStyle='#e87a8a';ctx.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283,r=i%2?s*.04:s*.11;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ctx.fill();ctx.strokeStyle='#8a3a4a';ctx.lineWidth=s*.008;ctx.stroke();ctx.restore();
  ctx.strokeStyle='#3a7a3a';ctx.lineWidth=s*.03;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.45,-s*.05);ctx.quadraticCurveTo(-s*.5+Math.sin(t*1.5)*s*.05,-s*.3,-s*.4,-s*.45);ctx.stroke();
  const fa=t*1.2+ph,fx=Math.cos(fa)*s*.3,fy2=-s*.4+Math.sin(fa*1.7)*s*.1,dir=-Math.sin(fa)>0?1:-1;ctx.save();ctx.translate(fx,fy2);ctx.scale(dir,1);ctx.fillStyle='#f0a030';maE(0,0,s*.06,s*.03);ctx.fill();ctx.beginPath();ctx.moveTo(-s*.05,0);ctx.lineTo(-s*.1,-s*.03);ctx.lineTo(-s*.1,s*.03);ctx.fill();ctx.fillStyle='#000';maE(s*.03,-s*.005,s*.008,s*.008);ctx.fill();ctx.restore();
  ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=s*.012;for(let i=0;i<3;i++){const k=((t*.4+i/3)%1);ctx.beginPath();ctx.ellipse(-s*.05,-s*.7,s*(.1+k*.4),s*(.03+k*.1),0,Math.PI+.3,-.3);ctx.stroke();}
  ctx.restore();
  ctx.strokeStyle='rgba(20,70,110,.8)';ctx.lineWidth=s*.025;ctx.stroke(B);
  ctx.fillStyle='rgba(255,255,255,.75)';maE(-s*.28,-s*.6,s*.14,s*.06,-.5);ctx.fill();maE(-s*.1,-s*.72,s*.04,s*.03);ctx.fill();
  for(const ex of [s*.15,s*.32]){ctx.fillStyle='#0a2a3a';maE(ex,-s*.5,s*.05,angry?s*.035:s*.06);ctx.fill();ctx.fillStyle='#fff';maE(ex-s*.015,-s*.52,s*.015,s*.015);ctx.fill();}
  ctx.restore();
  if(mv)for(let i=0;i<3;i++){const k=((t*2+i/3)%1);ctx.fillStyle=`rgba(170,220,240,${(.7*(1-k)).toFixed(3)})`;maE(-s*.6-k*s*.2,-s*.05-Math.sin(k*Math.PI)*s*.15,s*.03,s*.03);ctx.fill();}});

// Reef Matriarch: the great jellyfish queen of the reef. A huge glowing bell, sea-blue and translucent, with a pale
// inner glow and lacy frills at its rim; a crown of branching pink and gold coral grows on top; a serene stern face
// shows within the bell; long trailing tentacles and frilled oral arms hang below, rippling, studded with stinging
// lights; she floats and pulses, her lights flaring when angry.
maLook('reefmatriarch',1.2,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,pulse=Math.sin(t*(angry?3.5:1.8)+ph),fy=-s*1.75-Math.sin(t*1.6+ph)*s*.12,op=ctx.globalCompositeOperation,glow=.6+.4*pulse;
  ctx.fillStyle='rgba(20,60,80,.2)';maE(0,0,s*.9,s*.2);ctx.fill();
  ctx.globalCompositeOperation='lighter';maGlow(0,fy,s*1.8,'#7ad8f0',.18+.1*glow);ctx.globalCompositeOperation=op;
  ctx.save();ctx.translate(0,fy);
  // tentacles
  for(let i=0;i<9;i++){const x0=-s*.6+i*s*.15,len=s*(1.2+(i%3)*.25);ctx.strokeStyle=i%2?'rgba(120,200,230,.55)':'rgba(170,220,245,.45)';ctx.lineWidth=s*(.035-(i%2)*.012);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,s*.15);
    for(let j=1;j<=8;j++){const u=j/8;ctx.lineTo(x0+Math.sin(t*2+i+u*5)*s*.12*u-(mv?u*s*.3:0),s*.15+u*len);}ctx.stroke();
    ctx.globalCompositeOperation='lighter';for(let j=2;j<8;j+=2){const u=j/8;ctx.fillStyle=`rgba(150,240,255,${(.4+.5*glow*(angry?1:.6)).toFixed(3)})`;maE(x0+Math.sin(t*2+i+u*5)*s*.12*u-(mv?u*s*.3:0),s*.15+u*len,s*.02,s*.02);ctx.fill();}ctx.globalCompositeOperation=op;}
  // frilled oral arms
  for(const k of [-1,1]){ctx.fillStyle='rgba(230,170,220,.6)';ctx.beginPath();ctx.moveTo(k*s*.15,s*.1);for(let j=0;j<=10;j++){const u=j/10;ctx.lineTo(k*s*(.15+Math.sin(u*9+t*2)*.08),s*(.1+u*.9));}for(let j=10;j>=0;j--){const u=j/10;ctx.lineTo(k*s*(.05+Math.sin(u*9+t*2+1)*.06),s*(.1+u*.9));}ctx.closePath();ctx.fill();}
  // the bell
  const bw=s*(.85+pulse*.05),bh=s*(.75-pulse*.05);const B=new Path2D();B.moveTo(-bw,s*.15);B.bezierCurveTo(-bw*1.05,-bh*1.1,bw*1.05,-bh*1.1,bw,s*.15);for(let i=0;i<=12;i++){const x=bw-i*bw*2/12;B.lineTo(x,s*.15+(i%2?s*.08:0)+Math.sin(t*3+i)*s*.02);}B.closePath();
  const g=ctx.createRadialGradient(-bw*.3,-bh*.5,s*.05,0,-bh*.2,bw*1.1);g.addColorStop(0,'rgba(230,250,255,.95)');g.addColorStop(.45,'rgba(120,210,235,.8)');g.addColorStop(1,'rgba(40,120,170,.85)');ctx.fillStyle=g;ctx.fill(B);
  ctx.save();ctx.clip(B);ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=s*.015;for(let i=-4;i<=4;i++){ctx.beginPath();ctx.moveTo(i*bw*.22,s*.15);ctx.quadraticCurveTo(i*bw*.15,-bh*.4,0,-bh*.9);ctx.stroke();}
  ctx.globalCompositeOperation='lighter';maGlow(0,-bh*.25,bw*.6,'#c8f4ff',.35*glow);ctx.globalCompositeOperation=op;ctx.restore();ctx.strokeStyle='rgba(30,90,130,.75)';ctx.lineWidth=s*.02;ctx.stroke(B);
  // face inside the bell
  const fy2=-bh*.3;ctx.fillStyle='rgba(240,250,255,.7)';maE(s*.05,fy2,s*.28,s*.24);ctx.fill();
  for(const ex of [-s*.05,s*.15]){ctx.globalCompositeOperation='lighter';maGlow(ex,fy2-s*.02,s*.08,angry?'#4ad8ff':'#8ae8ff',.7*glow);ctx.globalCompositeOperation=op;ctx.fillStyle=angry?'#e0faff':'#2a7aa8';maE(ex,fy2-s*.02,s*.035,angry?s*.018:s*.028);ctx.fill();ctx.strokeStyle='#2a5a80';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(ex-s*.06,fy2-s*.09+(angry?(ex>0?-s*.02:s*.02):0));ctx.lineTo(ex+s*.06,fy2-s*.09-(angry?(ex>0?-s*.02:s*.02):0));ctx.stroke();}
  ctx.strokeStyle='#2a5a80';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(-s*.02,fy2+s*.1);ctx.quadraticCurveTo(s*.05,fy2+s*(angry?.07:.12),s*.12,fy2+s*.1);ctx.stroke();
  // coral crown
  const cy=-bh*.95;const coral=(x,h,col,a)=>{ctx.save();ctx.translate(x,cy);ctx.rotate(a);ctx.strokeStyle=maS(col,-40);ctx.lineCap='round';ctx.lineWidth=s*.07;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h);ctx.moveTo(0,-h*.45);ctx.lineTo(-h*.3,-h*.75);ctx.moveTo(0,-h*.6);ctx.lineTo(h*.3,-h*.9);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=s*.045;ctx.stroke();
    for(const [px,py] of [[0,-h],[-h*.3,-h*.75],[h*.3,-h*.9]])maBody(px,py,s*.04,s*.04,maS(col,30),{lw:s*.006});ctx.restore();};
  coral(-s*.35,s*.35,'#e87a9a',-.35);coral(-s*.12,s*.5,'#f0c040',-.1);coral(s*.12,s*.45,'#e87a9a',.1);coral(s*.35,s*.32,'#a8d8f0',.35);
  ctx.restore();});

/* =============== Crystal Steppe =============== */

// a coloured crystal: a lit left face, a darker right face, an edge, a highlight and now and then a twinkle
function maGem(x,y,h,w,a,col,t,seed){ctx.save();ctx.translate(x,y);ctx.rotate(a);
  ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(-w,-h*.72);ctx.lineTo(0,-h);ctx.lineTo(0,0);ctx.closePath();ctx.fillStyle=maS(col,55);ctx.fill();
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h);ctx.lineTo(w,-h*.72);ctx.lineTo(w,0);ctx.closePath();ctx.fillStyle=maS(col,-10);ctx.fill();
  ctx.strokeStyle=maS(col,-70);ctx.lineWidth=Math.max(.5,w*.16);ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(-w,-h*.72);ctx.lineTo(0,-h);ctx.lineTo(w,-h*.72);ctx.lineTo(w,0);ctx.moveTo(0,0);ctx.lineTo(0,-h);ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.moveTo(-w*.75,-h*.15);ctx.lineTo(-w*.75,-h*.65);ctx.lineTo(-w*.45,-h*.75);ctx.lineTo(-w*.45,-h*.2);ctx.closePath();ctx.fill();
  const tw=Math.max(0,Math.sin(t*1.6+seed*1.9))**10;if(tw>.05){ctx.strokeStyle=`rgba(255,255,255,${tw.toFixed(3)})`;ctx.lineWidth=Math.max(.5,w*.2);ctx.beginPath();ctx.moveTo(0,-h-w*1.4);ctx.lineTo(0,-h+w*1.4);ctx.moveTo(-w*1.4,-h);ctx.lineTo(w*1.4,-h);ctx.stroke();}ctx.restore();}

// Shardling: a little rock creature that broke off a crystal ridge and walked away. A round lumpy body of grey-violet
// stone with a cluster of amethyst crystals growing from its back, stubby stone feet and pebble hands, a cracked face
// with two glowing violet eyes; it hops along, its crystals chiming, and glows hotter when angry.
maLook('shardling',.8,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,hop=mv?Math.abs(Math.sin(t*8+ph))*s*.16:0,C='#7a7088',G='#a88ae0',glow=.55+.45*Math.sin(t*(angry?7:2)+ph),op=ctx.globalCompositeOperation;
  maGround(s*.85*(1-hop/s*.6));
  ctx.globalCompositeOperation='lighter';maGlow(-s*.05,-s*.95-hop,s*.6,'#c8a0ff',.15+.12*glow);ctx.globalCompositeOperation=op;
  ctx.save();ctx.translate(0,-hop);
  const foot=(x,far)=>{const sw=mv?Math.sin(t*8+ph+(far?Math.PI:0))*s*.06:0;maStone(x+sw,-s*.08,s*.14,s*.09,far?maS(C,-35):C,far?461:462);};
  const hand=(far)=>{const sw=angry?Math.sin(t*9+(far?3:0))*s*.08:Math.sin(t*2+ph+(far?3:0))*s*.03;maStone(s*(far?.28:.4),-s*.42+sw,s*.1,s*.09,far?maS(C,-35):C,far?463:464);};
  foot(-s*.2,true);hand(true);
  // crystals on the back
  for(const [x,h,w,a,k] of [[-s*.3,s*.55,s*.09,-.55,0],[-s*.12,s*.75,s*.11,-.2,1],[s*.08,s*.5,s*.08,.15,2],[-s*.42,s*.35,s*.07,-.9,3]])maGem(x,-s*.72,h,w,a,k%2?G:maS(G,-15),t,k+ph);
  // body
  maStone(0,-s*.5,s*.42,s*.38,C,465);
  ctx.strokeStyle='rgba(200,170,255,.5)';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(-s*.25,-s*.7);ctx.lineTo(-s*.1,-s*.5);ctx.lineTo(-s*.2,-s*.3);ctx.stroke();
  for(const [x,y,r] of [[-s*.28,-s*.38,s*.05],[s*.05,-s*.25,s*.04]])maGem(x,y,r*2,r*.6,-.3,G,t,x);
  // face
  ctx.fillStyle='rgba(20,12,30,.55)';maE(s*.2,-s*.55,s*.17,s*.1);ctx.fill();
  for(const ex of [s*.13,s*.28]){ctx.globalCompositeOperation='lighter';maGlow(ex,-s*.56,s*.09,'#d0a8ff',.6*glow);ctx.globalCompositeOperation=op;ctx.fillStyle=angry?'#ffe0ff':'#e8d0ff';maE(ex,-s*.56,s*.032,angry?s*.018:s*.03);ctx.fill();}
  if(angry){ctx.strokeStyle='#1e1428';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(s*.08,-s*.63);ctx.lineTo(s*.18,-s*.6);ctx.moveTo(s*.33,-s*.63);ctx.lineTo(s*.23,-s*.6);ctx.stroke();}
  ctx.strokeStyle='#1e1428';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(s*.15,-s*.44);ctx.lineTo(s*.2,-s*.46);ctx.lineTo(s*.26,-s*.44);ctx.stroke();
  foot(s*.18,false);hand(false);
  ctx.restore();
  if(mv&&hop<s*.03)for(let i=0;i<3;i++){ctx.fillStyle='rgba(200,180,240,.6)';maE(-s*.3-i*s*.08,-s*.04-i*s*.03,s*.025,s*.02);ctx.fill();}});

// Prism Moth: a big moth whose wings break the light into rainbows. A fuzzy pearl-white body with lavender bands,
// feathery antennae, dark round eyes; four broad wings of frosted glass, washed in shifting rainbow colours with white
// veins and a dark eye-spot on each forewing; a trail of prism sparkles; it flutters and drifts, and flashes when angry.
maLook('prismmoth',.6,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,beat=Math.sin(t*(mv||angry?14:6)+ph),fy=-s*.95+Math.sin(t*2+ph)*s*.1,hue=(t*40+ph*50)%360,op=ctx.globalCompositeOperation,C='#e8e0f4';
  ctx.fillStyle='rgba(0,0,0,.16)';maE(0,0,s*.55,s*.13);ctx.fill();
  for(let i=0;i<6;i++){const k=((t*.5+i/6+ph*.1)%1),x=-s*.3-k*s*.8,y=fy+s*.2+Math.sin(k*9+i)*s*.15,c=`hsla(${(hue+i*60)%360},90%,75%,${(.8*(1-k)).toFixed(3)})`;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x,y-s*.04);ctx.lineTo(x+s*.02,y);ctx.lineTo(x,y+s*.04);ctx.lineTo(x-s*.02,y);ctx.fill();}
  ctx.save();ctx.translate(0,fy);
  const wing=(fore,far)=>{const open=.3+.7*(.5+.5*beat)*(far?.9:1);ctx.save();ctx.translate(fore?s*.04:-s*.06,-s*.04);if(far)ctx.translate(-s*.08,-s*.02);ctx.scale(1,open);if(far)ctx.globalAlpha=.8;
    const W=new Path2D();if(fore){W.moveTo(s*.06,0);W.bezierCurveTo(s*.12,-s*.45,s*.0,-s*.85,-s*.3,-s*1.0);W.bezierCurveTo(-s*.5,-s*.95,-s*.62,-s*.7,-s*.55,-s*.5);W.quadraticCurveTo(-s*.3,-s*.25,-s*.08,0);}else{W.moveTo(-s*.02,0);W.bezierCurveTo(-s*.15,-s*.35,-s*.45,-s*.6,-s*.72,-s*.45);W.bezierCurveTo(-s*.85,-s*.3,-s*.7,-s*.05,-s*.45,s*.02);W.quadraticCurveTo(-s*.2,s*.05,-s*.02,0);}W.closePath();
    const g=ctx.createLinearGradient(0,0,-s*.5,-s*.9);for(let i=0;i<5;i++)g.addColorStop(i/4,`hsla(${(hue+i*70+(fore?0:120))%360},85%,${far?66:78}%,.92)`);ctx.fillStyle=g;ctx.fill(W);
    ctx.save();ctx.clip(W);ctx.fillStyle='rgba(255,255,255,.35)';maE(-s*.15,-s*.6,s*.12,s*.3,-.5);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=s*.012;
    for(let i=0;i<5;i++){const a=fore?-1.2-i*.22:-1.9-i*.3;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(Math.cos(a)*s*.35,Math.sin(a)*s*.5,Math.cos(a-.15)*s*(fore?1.05:.85),Math.sin(a-.15)*s*(fore?1.0:.6));ctx.stroke();}
    ctx.fillStyle='rgba(255,255,255,.65)';for(let i=0;i<8;i++){const a=(fore?-1.3:-2.0)-i*(fore?.14:.2);maE(Math.cos(a)*s*(fore?.85:.68),Math.sin(a)*s*(fore?.95:.5),s*.022,s*.016);ctx.fill();}
    if(fore){ctx.fillStyle='#3a2a5a';maE(-s*.25,-s*.6,s*.08,s*.07);ctx.fill();ctx.fillStyle='#f0e0ff';maE(-s*.25,-s*.6,s*.045,s*.04);ctx.fill();ctx.fillStyle='#3a2a5a';maE(-s*.24,-s*.6,s*.02,s*.02);ctx.fill();}ctx.restore();
    ctx.strokeStyle='rgba(90,70,140,.85)';ctx.lineWidth=s*.016;ctx.stroke(W);ctx.restore();};
  wing(false,true);wing(true,true);
  if(angry){ctx.globalCompositeOperation='lighter';maGlow(0,0,s*.9,`hsl(${hue},90%,70%)`,.2+.2*Math.abs(beat));ctx.globalCompositeOperation=op;}
  // body
  ctx.beginPath();ctx.ellipse(-s*.18,s*.02,s*.28,s*.09,.15,0,7);maFillLit(-s*.18,0,s*.28,C,'#ffffff','#7a6a9a');ctx.save();ctx.clip();ctx.strokeStyle='rgba(150,120,200,.6)';ctx.lineWidth=s*.03;for(let i=1;i<5;i++){ctx.beginPath();ctx.moveTo(-s*.04-i*s*.08,-s*.1);ctx.lineTo(-s*.06-i*s*.08,s*.12);ctx.stroke();}ctx.restore();
  maFur(s*.08,-s*.02,s*.13,s*.11,'#f4f0fa',16,s*.05,0,6.28);maBody(s*.08,-s*.02,s*.12,s*.1,'#f8f4ff',{lite:'#ffffff',edge:'#8a7aaa',lw:s*.01});
  // head
  maBody(s*.24,-s*.03,s*.08,s*.075,'#e0d8f0',{lite:'#ffffff',edge:'#6a5a8a',lw:s*.01});maBody(s*.28,-s*.04,s*.045,s*.05,'#1a1030',{lite:'#6a5a9a',lw:s*.006});ctx.fillStyle='#fff';maE(s*.27,-s*.06,s*.013,s*.012);ctx.fill();
  for(const k of [0,1]){const a=-1.1-k*.25+Math.sin(t*3+k)*.06;ctx.save();ctx.translate(s*.27,-s*.1);ctx.rotate(a);ctx.strokeStyle=k?'#5a4a7a':'#8a7aaa';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*.15,-s*.05,s*.32,s*.02);ctx.stroke();ctx.lineWidth=s*.007;for(let i=1;i<9;i++){const u=i/9,x=u*s*.32,y=-Math.sin(u*Math.PI)*s*.03;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-s*.02,y-s*.05*(1-u*.5));ctx.moveTo(x,y);ctx.lineTo(x-s*.02,y+s*.04*(1-u*.5));ctx.stroke();}ctx.restore();}
  for(const k of [0,1]){ctx.strokeStyle='#6a5a8a';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(s*.05-k*s*.1,s*.08);ctx.lineTo(s*.08-k*s*.1,s*.18);ctx.lineTo(s*.12-k*s*.1,s*.2);ctx.stroke();}
  wing(false,false);wing(true,false);
  ctx.restore();});

// Geode Tortoise: an old, slow tortoise whose shell is a split-open geode. A domed shell of rough brown-grey rock in
// plates, cracked open along the top to show a glittering hollow of violet amethyst crystals; a wrinkled grey-olive
// head with a hooked beak and a sleepy dark eye; thick elephant legs with blunt claws; it plods, and the crystals
// flare when it is angry.
maLook('geodetortoise',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*4:0,C='#7a6a58',SK='#7a7a5a',CD='#1e1810',G='#9a6ae0',glow=.55+.45*Math.sin(t*(angry?5:1.5)+ph),op=ctx.globalCompositeOperation,R=seeded(167);
  maGround(s*1.15);
  const leg=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.06:0,c=far?maS(SK,-35):SK;ctx.save();if(far)ctx.translate(s*.08,-s*.04);
    ctx.beginPath();ctx.moveTo(x-s*.12,-s*.35);ctx.quadraticCurveTo(x-s*.19,-s*.15,x-s*.15+sw*s*.06,-s*.03-l);ctx.quadraticCurveTo(x+sw*s*.06,s*.03-l,x+s*.15+sw*s*.06,-s*.03-l);ctx.quadraticCurveTo(x+s*.17,-s*.18,x+s*.12,-s*.35);ctx.closePath();maFillLit(x,-s*.2,s*.2,c,maS(c,40),maS(c,-50));ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
    ctx.strokeStyle='rgba(30,30,10,.4)';ctx.lineWidth=s*.01;for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(x-s*.11,-s*.08*i-s*.02);ctx.quadraticCurveTo(x,-s*.08*i+s*.01,x+s*.11,-s*.08*i-s*.02);ctx.stroke();}
    ctx.fillStyle='#d8d0b0';for(let i=-1;i<=1;i++){maE(x+sw*s*.06+i*s*.07,-s*.02-l,s*.025,s*.018);ctx.fill();}ctx.restore();};
  leg(-s*.45,Math.PI,true);leg(s*.35,0,true);
  // tail
  ctx.fillStyle=SK;ctx.beginPath();ctx.moveTo(-s*.75,-s*.3);ctx.lineTo(-s*.95,-s*.2);ctx.lineTo(-s*.72,-s*.22);ctx.fill();
  // head and neck
  const nod=Math.sin(t*(mv?4:1)+ph)*s*.03,hx=s*.98,hy=-s*.5+nod;ctx.beginPath();ctx.moveTo(s*.55,-s*.55);ctx.quadraticCurveTo(s*.75,-s*.6+nod,hx-s*.05,hy-s*.12);ctx.lineTo(hx-s*.05,hy+s*.12);ctx.quadraticCurveTo(s*.75,-s*.3,s*.55,-s*.28);ctx.closePath();maFillLit(s*.75,-s*.45,s*.2,SK,maS(SK,40),maS(SK,-50));ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  ctx.strokeStyle='rgba(30,30,10,.4)';ctx.lineWidth=s*.01;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(s*(.6+i*.08),-s*.55+nod*i/4);ctx.quadraticCurveTo(s*(.62+i*.08),-s*.42,s*(.6+i*.08),-s*.3);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(hx-s*.12,hy-s*.14);ctx.quadraticCurveTo(hx+s*.12,hy-s*.2,hx+s*.22,hy-s*.02);ctx.quadraticCurveTo(hx+s*.24,hy+s*.06,hx+s*.18,hy+s*.08);ctx.quadraticCurveTo(hx,hy+s*.16,hx-s*.12,hy+s*.12);ctx.closePath();maFillLit(hx,hy-s*.03,s*.18,SK,maS(SK,45),maS(SK,-50));ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(hx+s*.2,hy+s*.03);ctx.quadraticCurveTo(hx+s*.1,hy+s*.07,hx+s*.02,hy+s*.05);ctx.stroke();
  maEye(hx+s*.07,hy-s*.07,s*.035,'#2a1a08',t,{seed:ph,every:5.5,lid:SK,noWhite:true});ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.beginPath();ctx.arc(hx+s*.07,hy-s*.07,s*.05,3.5,5.9);ctx.stroke();
  // shell
  const S=new Path2D();S.moveTo(-s*.82,-s*.28);S.bezierCurveTo(-s*.85,-s*1.2,s*.7,-s*1.25,s*.68,-s*.3);S.quadraticCurveTo(0,-s*.18,-s*.82,-s*.28);S.closePath();
  maFillP(S,0,-s*.7,s*.85,C,'#b8a890',CD);ctx.save();ctx.clip(S);
  ctx.strokeStyle='rgba(30,20,10,.5)';ctx.lineWidth=s*.02;for(const x of [-s*.55,-s*.2,s*.15,s*.45]){ctx.beginPath();ctx.moveTo(x,-s*.25);ctx.lineTo(x+s*.05,-s*.55);ctx.stroke();}ctx.beginPath();ctx.moveTo(-s*.85,-s*.55);ctx.quadraticCurveTo(0,-s*.45,s*.7,-s*.55);ctx.stroke();
  for(let i=0;i<30;i++){ctx.fillStyle=R()<.5?'rgba(0,0,0,.15)':'rgba(255,255,255,.12)';maE((R()-.5)*s*1.5,-s*(.3+R()*.8),s*.025,s*.02);ctx.fill();}
  ctx.fillStyle='rgba(240,220,190,.3)';ctx.fillRect(-s*.9,-s*.34,s*1.6,s*.08);
  // the open geode
  const H=new Path2D();H.moveTo(-s*.45,-s*.82);const n=10;for(let i=0;i<=n;i++){const u=i/n;H.lineTo(-s*.45+u*s*.85,-s*(.85+Math.sin(u*Math.PI)*.22)+(i%2?s*.04:-s*.02));}for(let i=n;i>=0;i--){const u=i/n;H.lineTo(-s*.45+u*s*.85,-s*(.78-Math.sin(u*Math.PI)*.12)+(i%2?-s*.03:s*.02));}H.closePath();
  ctx.fillStyle='#e8e0d0';ctx.fill(H);ctx.strokeStyle='#d8d0c0';ctx.lineWidth=s*.05;ctx.stroke(H);ctx.fillStyle='#2a1440';ctx.fill(H);ctx.save();ctx.clip(H);
  ctx.globalCompositeOperation='lighter';maGlow(-s*.05,-s*.85,s*.4,'#c890ff',.4+.4*glow);ctx.globalCompositeOperation=op;
  for(let i=0;i<14;i++){const u=i/13,x=-s*.42+u*s*.8,top=i%2;maGem(x,top?-s*(.75-Math.sin(u*Math.PI)*.1):-s*(.85+Math.sin(u*Math.PI)*.2),s*(.1+R()*.08),s*.035,top?0:Math.PI,i%3?G:'#c8a8ff',t,i+ph);}
  ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke(H);
  ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(S);
  leg(-s*.38,0,false);leg(s*.42,Math.PI,false);});

// Glassfang Lynx: a pale steppe lynx whose fangs and claws are clear crystal. Thick frost-blue fur with faint grey
// spots, long black-tipped ear tufts, a full white cheek ruff, a stubby black-tipped tail; jagged glass shards growing
// along its spine; long legs and big paws; pale ice-blue eyes; it stalks low, then bounds, baring glass fangs when angry.
maLook('glasslynx',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*10:0,bob=mv?Math.abs(Math.sin(run))*s*.07:0,C='#b8d4e4',CL='#f4fbff',CD='#1a2a38',R=seeded(168);
  maGround(s*1.1);
  const leg=(hx,hy,p,front,far)=>{const sw=mv?Math.sin(run+p):Math.sin(t*.6+ph)*.03,c=far?maS(C,-40):C,fx=hx+sw*s*.25,fy=-(mv?Math.max(0,Math.cos(run+p))*s*.1:0);
    if(front){maLeg(hx,hy,hx-s*.02+sw*s*.08,-s*.3,fx,fy,s*.085,c);}else{maBody(hx+s*.02,hy+s*.06,s*.17,s*.2,c,{lite:far?c:CL,edge:CD,lw:s*.012});maLeg(hx+s*.08,hy+s*.12,hx-s*.1+sw*s*.1,-s*.22,fx,fy,s*.085,c);}
    maBody(fx+s*.05,fy-s*.04,s*.1,s*.06,far?maS(C,-30):'#e8f4fa',{edge:CD,lw:s*.01});ctx.fillStyle='rgba(220,250,255,.9)';for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(fx+s*(.1+i*.02),fy-s*.06+i*s*.02);ctx.lineTo(fx+s*(.17+i*.02),fy-s*.02+i*s*.01);ctx.lineTo(fx+s*(.1+i*.02),fy-s*.02+i*s*.02);ctx.fill();}};
  leg(-s*.45,-s*.66,Math.PI,false,true);leg(s*.38,-s*.62,0,true,true);
  ctx.save();ctx.translate(0,-bob);
  // tail
  const ta=angry?-.9+Math.sin(t*8)*.15:-.5+Math.sin(t*1.5+ph)*.1;ctx.save();ctx.translate(-s*.62,-s*.75);ctx.rotate(Math.PI+ta);maBody(s*.14,0,s*.16,s*.075,C,{lite:CL,edge:CD,lw:s*.012});ctx.fillStyle='#1a2028';maE(s*.27,0,s*.05,s*.065);ctx.fill();ctx.restore();
  // spine shards
  for(let i=0;i<6;i++){const x=-s*.45+i*s*.16;maGem(x,-s*.92+Math.sin(i*.6)*s*.02,s*(.12+Math.sin(i/5*Math.PI)*.12),s*.04,-.25+i*.04,'#a8e0f8',t,i+ph);}
  // body
  const B=new Path2D();B.moveTo(-s*.68,-s*.75);B.bezierCurveTo(-s*.7,-s*1.0,s*.3,-s*1.02,s*.5,-s*.85);B.bezierCurveTo(s*.62,-s*.72,s*.55,-s*.48,s*.35,-s*.46);B.bezierCurveTo(0,-s*.42,-s*.45,-s*.45,-s*.6,-s*.5);B.quadraticCurveTo(-s*.74,-s*.6,-s*.68,-s*.75);B.closePath();
  maFillP(B,0,-s*.7,s*.65,C,CL,maS(C,-45));ctx.save();ctx.clip(B);ctx.fillStyle='rgba(250,253,255,.8)';maE(0,-s*.45,s*.6,s*.1);ctx.fill();for(let i=0;i<14;i++){ctx.fillStyle='rgba(70,90,110,.35)';maE(-s*.55+R()*s*.95,-s*(.6+R()*.3),s*.025,s*.02);ctx.fill();}maStrands(0,-s*.7,s*.65,s*.25,C,70,s*.06,168);ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke(B);
  maFur(-s*.1,-s*.47,s*.45,s*.05,'#e8f4fa',10,s*.07,.2,2.9);
  // head
  const hx=s*.66,hy=-s*1.0+(angry?s*.06:0);
  for(const [ex,far] of [[-s*.06,1],[s*.08,0]]){ctx.save();ctx.translate(hx+ex,hy-s*.15);ctx.rotate(.15+Math.sin(t*1.3+ph+ex)*.05);ctx.beginPath();ctx.moveTo(-s*.08,0);ctx.lineTo(0,-s*.25);ctx.lineTo(s*.07,0);ctx.closePath();maFillLit(0,-s*.1,s*.12,far?maS(C,-30):C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
    ctx.fillStyle='#1a2028';ctx.beginPath();ctx.moveTo(-s*.015,-s*.22);ctx.lineTo(0,-s*.38);ctx.lineTo(s*.015,-s*.22);ctx.fill();ctx.fillStyle='rgba(240,200,210,.6)';ctx.beginPath();ctx.moveTo(-s*.04,-s*.02);ctx.lineTo(0,-s*.16);ctx.lineTo(s*.035,-s*.02);ctx.fill();ctx.restore();}
  maFur(hx-s*.02,hy+s*.06,s*.2,s*.15,'#f4fbff',16,s*.09,.3,3.4);maBody(hx,hy,s*.2,s*.17,C,{lite:CL,edge:CD,lw:s*.018});
  maBody(hx+s*.17,hy+s*.06,s*.09,s*.07,'#f4fbff',{edge:CD,lw:s*.012});ctx.fillStyle='#d88a9a';ctx.beginPath();ctx.moveTo(hx+s*.22,hy+s*.0);ctx.lineTo(hx+s*.27,hy+s*.01);ctx.lineTo(hx+s*.245,hy+s*.04);ctx.fill();
  ctx.strokeStyle='#1a2028';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(hx+s*.04,hy-s*.12);ctx.lineTo(hx+s*.05,hy-s*.06);ctx.moveTo(hx+s*.08,hy-s*.12);ctx.lineTo(hx+s*.08,hy-s*.06);ctx.stroke();
  maEye(hx+s*.1,hy-s*.03,s*.04,'#8ad8f0',t,{seed:ph,slit:true,every:5,lid:C});ctx.strokeStyle='#1a2028';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(hx+s*.13,hy-s*.01);ctx.lineTo(hx+s*.15,hy+s*.05);ctx.stroke();
  // jaw and glass fangs
  const op2=angry?Math.abs(Math.sin(t*6))*s*.05+s*.03:s*.005;ctx.fillStyle='#4a1a28';ctx.beginPath();ctx.moveTo(hx+s*.08,hy+s*.11);ctx.lineTo(hx+s*.25,hy+s*.09);ctx.lineTo(hx+s*.22,hy+s*.1+op2);ctx.lineTo(hx+s*.08,hy+s*.12+op2*.6);ctx.closePath();ctx.fill();
  for(const [x,dn] of [[hx+s*.2,1],[hx+s*.13,1],[hx+s*.18,-1]]){ctx.fillStyle='rgba(220,250,255,.95)';ctx.strokeStyle='#4a8aa8';ctx.lineWidth=s*.006;ctx.beginPath();const y0=dn>0?hy+s*.09:hy+s*.11+op2;ctx.moveTo(x-s*.015,y0);ctx.lineTo(x,y0+dn*s*(.07+(angry?.02:0)));ctx.lineTo(x+s*.015,y0);ctx.closePath();ctx.fill();ctx.stroke();}
  ctx.restore();
  leg(-s*.38,-s*.62,0,false,false);leg(s*.45,-s*.6,Math.PI,true,false);});

// Geode Colossus: the giant of the Geode Crater, a walking mountain of stone split by violet crystal. A massive hunched
// body of dark grey-violet rock slabs; its chest is a cracked-open geode with a pulsing amethyst heart; tall crystal
// spires burst from its shoulders and back; huge boulder fists on long arms, stumpy pillar legs; a small craggy head
// sunk between the shoulders with two burning violet eyes and a jagged jaw; it stomps and pounds its fists when angry.
maLook('geodecolossus',1.4,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*3.5:0,bob=mv?Math.abs(Math.sin(w))*s*.04:0,C='#5e5470',CD='#160e22',G='#a070f0',glow=.55+.45*Math.sin(t*(angry?5:1.6)+ph),pound=angry?Math.max(0,Math.sin(t*3+ph))**3:0,op=ctx.globalCompositeOperation;
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*1.2,s*1.5,'#b080ff',.12+.12*glow);ctx.globalCompositeOperation=op;maGround(s*1.3);
  const leg=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.08:0,c=far?maS(C,-30):C;maStone(x+sw*s*.08,-s*.3-l,s*.2,s*.3,c,far?691:692);maStone(x+sw*s*.1+s*.04,-s*.06-l,s*.26,s*.1,maS(c,-10),far?693:694);};
  leg(-s*.3,Math.PI,true);
  const arm=(far)=>{const k=far?1:0,sw=mv?Math.sin(w+(far?0:Math.PI))*.15:Math.sin(t*.8+ph+k)*.05,c=far?maS(C,-30):C;ctx.save();ctx.translate(s*(.6-k*.95),-s*1.6-bob);ctx.rotate(-.05+sw-pound*(1.2-k*.4));
    maStone(s*.02,s*.32,s*.24,s*.36,c,695+k,null,.15);maStone(s*.08,s*.78,s*.2,s*.3,c,697+k,null,-.1);maStone(s*.1,s*1.12,s*.32,s*.27,maS(c,-5),699+k);
    for(const [x,y] of [[-s*.08,s*.98],[s*.16,s*.92]])maGem(x,y,s*.18,s*.05,-.5,G,t,x+k);maGem(-s*.12,s*.15,s*.3,s*.07,-.9,G,t,5+k);ctx.restore();};
  arm(true);
  ctx.save();ctx.translate(0,-bob);
  // back and shoulder spires
  for(const [x,y,h,w2,a,k] of [[-s*.55,-s*1.65,s*.9,s*.12,-.35,0],[-s*.3,-s*1.9,s*1.15,s*.15,-.12,1],[-s*.05,-s*1.95,s*.7,s*.1,.05,2],[s*.3,-s*1.85,s*.85,s*.12,.25,3],[-s*.72,-s*1.3,s*.55,s*.09,-.7,4]])maGem(x,y,h,w2,a,k%2?G:maS(G,-15),t,k+ph);
  // body: stacked slabs
  const B=new Path2D();B.moveTo(-s*.75,-s*.55);B.bezierCurveTo(-s*1.0,-s*1.4,-s*.85,-s*1.95,-s*.2,-s*1.98);B.bezierCurveTo(s*.55,-s*2.0,s*.85,-s*1.75,s*.72,-s*1.0);B.quadraticCurveTo(s*.55,-s*.5,0,-s*.48);B.quadraticCurveTo(-s*.5,-s*.45,-s*.75,-s*.55);B.closePath();
  maFillP(B,0,-s*1.3,s*1.0,C,'#9a90aa',CD);ctx.save();ctx.clip(B);const R=seeded(169);
  ctx.strokeStyle='rgba(10,5,20,.55)';ctx.lineWidth=s*.03;for(const [x0,y0,x1,y1] of [[-s*.9,-s*1.2,s*.7,-s*1.35],[-s*.9,-s*.8,s*.7,-s*.9],[-s*.2,-s*2.1,-s*.3,-s*1.25],[s*.3,-s*1.35,s*.25,-s*.9],[-s*.45,-s*.85,-s*.5,-s*.4]]){ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo((x0+x1)/2+(R()-.5)*s*.1,(y0+y1)/2+(R()-.5)*s*.1);ctx.lineTo(x1,y1);ctx.stroke();}
  for(let i=0;i<40;i++){ctx.fillStyle=R()<.5?'rgba(0,0,0,.15)':'rgba(255,255,255,.1)';maE((R()-.5)*s*1.6,-s*(.5+R()*1.5),s*.03,s*.025);ctx.fill();}
  ctx.strokeStyle='rgba(180,140,255,.45)';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(-s*.6,-s*1.6);ctx.lineTo(-s*.4,-s*1.3);ctx.lineTo(-s*.55,-s*1.0);ctx.lineTo(-s*.35,-s*.7);ctx.stroke();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.03;ctx.stroke(B);
  // geode chest
  const hx0=s*.02,hy0=-s*1.25,H=new Path2D();for(let i=0;i<12;i++){const a=i/12*6.283,r=(i%2?.75:1)*s*.3;H.lineTo(hx0+Math.cos(a)*r*.85,hy0+Math.sin(a)*r);}H.closePath();
  ctx.strokeStyle='#d8d0e0';ctx.lineWidth=s*.07;ctx.stroke(H);ctx.fillStyle='#24103a';ctx.fill(H);ctx.save();ctx.clip(H);
  ctx.globalCompositeOperation='lighter';maGlow(hx0,hy0,s*.35,'#d0a0ff',.5+.45*glow);ctx.globalCompositeOperation=op;
  for(let i=0;i<10;i++){const a=i/10*6.283;maGem(hx0+Math.cos(a)*s*.27,hy0+Math.sin(a)*s*.3,s*.16,s*.045,a-Math.PI/2+Math.PI,i%2?G:'#d0b0ff',t,i+ph);}
  maGem(hx0,hy0+s*.1,s*.22,s*.07,0,'#e0c8ff',t,ph);ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke(H);
  // head
  const hx=s*.22,hy=-s*1.98;maStone(hx,hy,s*.32,s*.26,maS(C,8),701);ctx.fillStyle='rgba(10,5,20,.7)';ctx.beginPath();ctx.moveTo(hx-s*.06,hy-s*.06);ctx.lineTo(hx+s*.22,hy-s*.08);ctx.lineTo(hx+s*.2,hy+s*.02);ctx.lineTo(hx-s*.04,hy+s*.02);ctx.closePath();ctx.fill();
  for(const ex of [hx+s*.04,hx+s*.15]){ctx.globalCompositeOperation='lighter';maGlow(ex,hy-s*.03,s*.12,'#c890ff',.7*glow+.2);ctx.globalCompositeOperation=op;ctx.fillStyle=angry?'#fff0ff':'#e8d0ff';maE(ex,hy-s*.03,s*.035,angry?s*.018:s*.028);ctx.fill();}
  ctx.fillStyle='#3a3048';ctx.beginPath();ctx.moveTo(hx-s*.04,hy+s*.08);for(let i=0;i<=5;i++)ctx.lineTo(hx-s*.04+i*s*.05,hy+s*(i%2?.15:.08)+(angry?s*.03:0));ctx.lineTo(hx+s*.2,hy+s*.2);ctx.lineTo(hx-s*.02,hy+s*.18);ctx.closePath();ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
  maGem(hx-s*.1,hy-s*.15,s*.22,s*.05,-.5,G,t,7);maGem(hx+s*.08,hy-s*.17,s*.16,s*.04,.2,'#c8a8ff',t,8);
  ctx.restore();
  leg(s*.25,0,false);arm(false);
  if(pound>.85)for(let i=0;i<6;i++){const a=i/6*Math.PI;ctx.fillStyle='rgba(200,170,255,.5)';maGem(s*.6+Math.cos(a)*s*.5,-s*.02,s*.15*pound,s*.04,(a-Math.PI/2)*.5,G,t,i);}});

/* =============== Sunken Grotto =============== */

// Grotto Eel: a moray of the flooded caves. A long thick body in dark slate-blue with pale glowing spots, a frilled fin
// ribbon running down its back and belly, a heavy head with a gaping jaw full of needle teeth and small cold eyes; it
// rises out of a dark pool and sways, lunging and snapping when angry.
maLook('grottoeel',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=t*(mv?6:2)+ph,lunge=angry?Math.max(0,Math.sin(t*3+ph))**6:0,C='#3a5468',CL='#8ab0c8',CD='#0a1620',op=ctx.globalCompositeOperation,glow=.5+.5*Math.sin(t*2+ph);
  // dark water pool
  const pg=ctx.createRadialGradient(0,0,0,0,0,s*1.1);pg.addColorStop(0,'rgba(10,30,45,.75)');pg.addColorStop(.8,'rgba(20,60,80,.5)');pg.addColorStop(1,'rgba(20,60,80,0)');ctx.fillStyle=pg;maE(0,0,s*1.1,s*.32);ctx.fill();
  ctx.strokeStyle='rgba(160,220,240,.4)';ctx.lineWidth=s*.012;for(let i=0;i<2;i++){const k=((t*.5+i*.5)%1);maE(-s*.1,0,s*(.3+k*.6),s*(.08+k*.18));ctx.stroke();}
  const N=22,pts=[];for(let i=0;i<=N;i++){const u=i/N,x=-s*.5+u*s*.75+Math.sin(u*Math.PI*1.5-w)*s*.18*(1-u*.4)+lunge*u*u*s*.6,y=-u*s*1.45*(1-lunge*.25)+Math.sin(w*.8)*s*.05*u;pts.push([x,y,s*(.08+Math.sin(Math.min(1,u*1.3)*Math.PI*.5)*.06)]);}
  // fin ribbon
  ctx.fillStyle='rgba(90,130,160,.75)';ctx.beginPath();pts.forEach(([x,y,r],i)=>{const f=r+s*(.05+Math.sin(i*1.3+t*5)*.015);i?ctx.lineTo(x-f,y):ctx.moveTo(x-f,y);});for(let i=N;i>=0;i--){const [x,y]=pts[i];ctx.lineTo(x,y);}ctx.fill();
  ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=CD;ctx.lineWidth=s*.3;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
  for(let i=1;i<=N;i++){const [x0,y0,r0]=pts[i-1],[x1,y1,r1]=pts[i];ctx.strokeStyle=C;ctx.lineWidth=(r0+r1)*1.85;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();}
  ctx.strokeStyle='rgba(180,210,220,.6)';ctx.lineWidth=s*.05;ctx.beginPath();pts.forEach(([x,y,r],i)=>i?ctx.lineTo(x+r*.55,y+r*.2):ctx.moveTo(x,y));ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=s*.025;ctx.beginPath();pts.forEach(([x,y,r],i)=>i?ctx.lineTo(x-r*.45,y-r*.1):ctx.moveTo(x,y));ctx.stroke();
  ctx.globalCompositeOperation='lighter';const R=seeded(134);for(let i=2;i<N-1;i++){const [x,y,r]=pts[i];const dx=(R()-.5)*r*1.2;ctx.fillStyle=`rgba(150,240,255,${(.35+.35*glow).toFixed(3)})`;maE(x+dx,y+(R()-.5)*r,s*.02,s*.02);ctx.fill();}ctx.globalCompositeOperation=op;
  // head
  const [hx,hy]=pts[N],[px,py]=pts[N-2],a=Math.atan2(hy-py,hx-px)+1.25;const jaw=angry?.25+Math.abs(Math.sin(t*6))*.3:.12+Math.max(0,Math.sin(t*1.3+ph))*.12;ctx.save();ctx.translate(hx,hy);ctx.rotate(a);
  ctx.save();ctx.rotate(jaw);ctx.beginPath();ctx.moveTo(-s*.12,s*.02);ctx.quadraticCurveTo(s*.15,s*.1,s*.32,s*.02);ctx.lineTo(s*.3,-s*.01);ctx.lineTo(-s*.1,-s*.02);ctx.closePath();maFillLit(s*.1,s*.03,s*.18,maS(C,-10),CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  ctx.fillStyle='#f0f0e0';for(let i=0;i<5;i++){const x=s*(.05+i*.055);ctx.beginPath();ctx.moveTo(x,-s*.01);ctx.lineTo(x+s*.012,-s*.05);ctx.lineTo(x+s*.024,-s*.01);ctx.fill();}ctx.restore();
  ctx.fillStyle='#3a0a14';ctx.beginPath();ctx.moveTo(-s*.08,0);ctx.lineTo(s*.32,0);ctx.lineTo(Math.cos(jaw)*s*.3,Math.sin(jaw)*s*.3);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(-s*.15,s*.04);ctx.bezierCurveTo(-s*.15,-s*.16,s*.15,-s*.16,s*.35,-s*.02);ctx.lineTo(s*.33,s*.01);ctx.lineTo(-s*.12,s*.03);ctx.closePath();maFillLit(s*.08,-s*.05,s*.22,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  ctx.fillStyle='#f0f0e0';for(let i=0;i<5;i++){const x=s*(.07+i*.05);ctx.beginPath();ctx.moveTo(x,s*.005);ctx.lineTo(x+s*.012,s*.05);ctx.lineTo(x+s*.024,s*.005);ctx.fill();}
  maEye(s*.12,-s*.07,s*.03,'#c8e840',t,{seed:ph,every:7,noWhite:true,lid:C});ctx.fillStyle=CD;maE(s*.3,-s*.05,s*.012,s*.008);ctx.fill();
  ctx.restore();
  ctx.fillStyle='rgba(10,30,45,.6)';maE(pts[0][0],0,s*.22,s*.06);ctx.fill();});

// Pearl Clam: a giant clam of the grotto floor with a big pearl inside. Two heavy fluted shells, pearly white ribbed
// with lilac and sea-green, crusted with barnacles and a tuft of weed; between them a frilled pink-violet mantle with a
// row of little blue eyes; it gapes to show a softly glowing pearl, then slams shut; it hops when it moves.
maLook('pearlclam',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,hop=mv?Math.abs(Math.sin(t*5+ph))*s*.18:0,gape=angry?Math.abs(Math.sin(t*4+ph))**.5*.55:.18+.18*Math.max(0,Math.sin(t*.8+ph))**2,C='#e8e0f0',CD='#3a2a4a',op=ctx.globalCompositeOperation;
  maGround(s*1.0*(1-hop/s*.5));
  ctx.save();ctx.translate(-s*.55,-s*.18-hop);
  const shell=(top)=>{const rot=top?-gape:0;ctx.save();ctx.rotate(rot);const k=top?-1:1;const S=new Path2D();S.moveTo(0,0);const n=7;for(let i=0;i<=n;i++){const a=Math.PI-(i/n)*Math.PI,x=s*.55+Math.cos(a)*s*.58,y=k*(Math.sin(a)*s*(top?.42:.22))+(i%2?k*s*.05:0);S.lineTo(x,y);}S.lineTo(s*1.12,0);S.closePath();
    const g=ctx.createLinearGradient(0,k*s*.4,s*1.1,0);g.addColorStop(0,top?'#ffffff':'#d8d0e0');g.addColorStop(.4,top?'#e0d0f0':'#c0b8d0');g.addColorStop(.75,top?'#c0e0d8':'#a8c0b8');g.addColorStop(1,top?'#e8e0f0':'#b8b0c8');ctx.fillStyle=g;ctx.fill(S);
    ctx.save();ctx.clip(S);ctx.strokeStyle='rgba(90,70,110,.35)';ctx.lineWidth=s*.02;for(let i=1;i<7;i++){const a=Math.PI-(i/7)*Math.PI;ctx.beginPath();ctx.moveTo(s*.1,0);ctx.lineTo(s*.55+Math.cos(a)*s*.6,k*Math.sin(a)*s*.45);ctx.stroke();}
    for(let i=1;i<4;i++){ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.ellipse(s*.12,0,s*.2*i,s*(top?.14:.08)*i,0,top?Math.PI:0,top?2*Math.PI:Math.PI);ctx.stroke();}
    if(top){ctx.fillStyle='rgba(255,255,255,.5)';maE(s*.4,-s*.3,s*.2,s*.05,-.2);ctx.fill();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.022;ctx.stroke(S);
    if(top){for(const [x,y] of [[s*.25,-s*.28],[s*.4,-s*.34],[s*.15,-s*.18]]){maBody(x,y,s*.04,s*.035,'#d8d4c4',{edge:'#5a5448',lw:s*.008});ctx.fillStyle='#4a4438';maE(x,y-s*.01,s*.012,s*.01);ctx.fill();}
      ctx.strokeStyle='#3a7a4a';ctx.lineWidth=s*.025;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(s*.6,-s*.42);ctx.quadraticCurveTo(s*.7+Math.sin(t*2)*s*.05,-s*.62,s*.62,-s*.72);ctx.moveTo(s*.6,-s*.42);ctx.quadraticCurveTo(s*.5,-s*.6,s*.55+Math.sin(t*2.3)*s*.04,-s*.68);ctx.stroke();}
    ctx.restore();};
  shell(false);
  // inside: mantle, pearl, eyes
  if(gape>.05){ctx.save();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*1.12,0);ctx.lineTo(Math.cos(-gape)*s*1.12,Math.sin(-gape)*s*1.12);ctx.closePath();ctx.clip();
    const ig=ctx.createRadialGradient(s*.6,-s*.1,0,s*.6,-s*.1,s*.6);ig.addColorStop(0,'#5a2a4a');ig.addColorStop(1,'#2a1028');ctx.fillStyle=ig;ctx.fillRect(0,-s*1.2,s*1.2,s*1.2);
    const px=s*.62,py=-s*.08-gape*s*.15;ctx.globalCompositeOperation='lighter';maGlow(px,py,s*.35,'#ffe8f8',.4+.3*gape);ctx.globalCompositeOperation=op;maBody(px,py,s*.12,s*.12,'#f8f0f8',{lite:'#ffffff',edge:'#a898b0',lw:s*.008});ctx.fillStyle='rgba(200,230,255,.5)';maE(px+s*.04,py+s*.05,s*.05,s*.03);ctx.fill();
    ctx.restore();}
  ctx.fillStyle='#c86aa8';ctx.beginPath();ctx.moveTo(s*.1,0);for(let i=0;i<=12;i++){const u=i/12,x=s*.1+u*s*.95;ctx.lineTo(x,-s*.02-Math.sin(u*Math.PI*10+t*4)*s*.025-gape*u*s*.08);}ctx.lineTo(s*1.05,s*.03);ctx.lineTo(s*.1,s*.03);ctx.closePath();ctx.fill();ctx.strokeStyle='#5a1a4a';ctx.lineWidth=s*.01;ctx.stroke();
  for(let i=0;i<6;i++){const x=s*(.25+i*.14),y=-s*.03-gape*(x/s)*s*.08;ctx.fillStyle='#1a3a6a';maE(x,y,s*.018,s*.018);ctx.fill();ctx.fillStyle='#8ae0ff';maE(x-s*.004,y-s*.005,s*.008,s*.008);ctx.fill();}
  shell(true);
  ctx.restore();
  if(angry&&gape<.08)for(let i=0;i<4;i++){const a=-.3-i*.3;ctx.strokeStyle='rgba(220,240,255,.7)';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(s*.6+Math.cos(a)*s*.1,-s*.2+Math.sin(a)*s*.1);ctx.lineTo(s*.6+Math.cos(a)*s*.25,-s*.2+Math.sin(a)*s*.25);ctx.stroke();}});

// Drift Wisp: a lost little spirit of the drowned caves, half sea-ghost, half jellyfish. A softly glowing aqua bell
// head, see-through, with a bright pearl-white core; a long flowing veil-tail that ripples like a sea slug's frills;
// two small dark eyes and a faint "o" mouth; tiny bubbles rise off it; it bobs and drifts, and flickers when angry.
maLook('driftwisp',.6,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.55+Math.sin(t*1.8+ph)*s*.15,flick=angry?.6+.4*Math.abs(Math.sin(t*12)):1,op=ctx.globalCompositeOperation,glow=(.7+.3*Math.sin(t*2.5+ph))*flick;
  ctx.fillStyle='rgba(40,120,150,.15)';maE(0,0,s*.55,s*.13);ctx.fill();
  ctx.globalCompositeOperation='lighter';maGlow(0,fy,s*1.0,'#8ae8ff',.22*glow);ctx.globalCompositeOperation=op;
  ctx.save();ctx.translate(0,fy);
  // veil tail
  const N=14,lean=mv?.5:.15;ctx.beginPath();for(let i=0;i<=N;i++){const u=i/N,x=-s*.28+u*s*0-u*u*s*.6*lean*2+Math.sin(t*3+u*6+ph)*s*.08*u,y=s*.05+u*s*.95;ctx.lineTo(x-s*.18*(1-u)-Math.sin(u*14+t*5)*s*.03,y);}
  for(let i=N;i>=0;i--){const u=i/N,x=s*.28*(1-u)-u*u*s*.6*lean*2+Math.sin(t*3+u*6+ph)*s*.08*u-s*.05*u;ctx.lineTo(x+Math.sin(u*14+t*5+1)*s*.03,s*.05+u*s*.95);}ctx.closePath();
  const tg=ctx.createLinearGradient(0,0,0,s*1.0);tg.addColorStop(0,'rgba(150,230,245,.75)');tg.addColorStop(1,'rgba(150,230,245,0)');ctx.fillStyle=tg;ctx.fill();
  ctx.strokeStyle='rgba(220,250,255,.35)';ctx.lineWidth=s*.012;for(let k=-1;k<=1;k++){ctx.beginPath();for(let i=0;i<=N;i++){const u=i/N;const x=k*s*.12*(1-u)-u*u*s*.6*lean*2+Math.sin(t*3+u*6+ph)*s*.08*u;i?ctx.lineTo(x,s*.05+u*s*.85):ctx.moveTo(x,s*.05);}ctx.stroke();}
  // bell head
  const B=new Path2D();B.moveTo(-s*.42,s*.1);B.bezierCurveTo(-s*.5,-s*.55,s*.5,-s*.55,s*.42,s*.1);for(let i=0;i<=8;i++){const x=s*.42-i*s*.84/8;B.lineTo(x,s*.1+(i%2?s*.06:0)+Math.sin(t*4+i)*s*.015);}B.closePath();
  const g=ctx.createRadialGradient(-s*.12,-s*.2,s*.02,0,-s*.05,s*.55);g.addColorStop(0,`rgba(240,255,255,${(.95*flick).toFixed(3)})`);g.addColorStop(.5,`rgba(140,225,245,${(.8*flick).toFixed(3)})`);g.addColorStop(1,`rgba(50,150,190,${(.75*flick).toFixed(3)})`);ctx.fillStyle=g;ctx.fill(B);
  ctx.save();ctx.clip(B);ctx.globalCompositeOperation='lighter';maGlow(0,-s*.02,s*.2,'#ffffff',.55*glow);ctx.globalCompositeOperation=op;ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=s*.012;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*s*.15,s*.12);ctx.quadraticCurveTo(i*s*.1,-s*.2,0,-s*.36);ctx.stroke();}ctx.restore();
  ctx.strokeStyle='rgba(40,120,160,.7)';ctx.lineWidth=s*.015;ctx.stroke(B);
  ctx.fillStyle='rgba(255,255,255,.8)';maE(-s*.18,-s*.22,s*.08,s*.04,-.6);ctx.fill();
  for(const ex of [s*.05,s*.2]){ctx.fillStyle='#0a3a4a';maE(ex,-s*.1,s*.03,angry?s*.02:s*.038);ctx.fill();ctx.fillStyle='#fff';maE(ex-s*.01,-s*.12,s*.01,s*.01);ctx.fill();}
  ctx.strokeStyle='#0a3a4a';ctx.lineWidth=s*.012;ctx.beginPath();if(angry){ctx.moveTo(s*.08,s*.0);ctx.lineTo(s*.18,s*.0);}else ctx.ellipse(s*.13,s*.0,s*.02,s*.025,0,0,7);ctx.stroke();
  ctx.restore();
  for(let i=0;i<4;i++){const k=((t*.4+i/4+ph*.1)%1);ctx.strokeStyle=`rgba(200,245,255,${(.8*(1-k)).toFixed(3)})`;ctx.lineWidth=s*.01;maE(Math.sin(i*2.3)*s*.35,fy-s*.3-k*s*.8,s*(.025+i%2*.015),s*(.025+i%2*.015));ctx.stroke();}});

/* =============== Sunken Grotto B2 =============== */

// a thick tube body along points [x,y,r]: a dark outline, banded fill, a belly line and a shine line
function maTube(pts,col,dark,belly,band){ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=dark;ctx.lineWidth=pts.reduce((a,p)=>Math.max(a,p[2]),0)*2.3;
  for(let i=1;i<pts.length;i++){const [x0,y0,r0]=pts[i-1],[x1,y1,r1]=pts[i];ctx.lineWidth=(r0+r1)*1.15+1;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();}
  for(let i=1;i<pts.length;i++){const [x0,y0,r0]=pts[i-1],[x1,y1,r1]=pts[i];ctx.strokeStyle=band&&i%4<2?maS(col,-15):col;ctx.lineWidth=(r0+r1)*.95;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();}
  if(belly){ctx.strokeStyle=belly;for(let i=1;i<pts.length;i++){const [x0,y0,r0]=pts[i-1],[x1,y1,r1]=pts[i];ctx.lineWidth=(r0+r1)*.3;ctx.beginPath();ctx.moveTo(x0+r0*.2,y0+r0*.45);ctx.lineTo(x1+r1*.2,y1+r1*.45);ctx.stroke();}}
  ctx.strokeStyle='rgba(255,255,255,.3)';for(let i=1;i<pts.length;i++){const [x0,y0,r0]=pts[i-1],[x1,y1,r1]=pts[i];ctx.lineWidth=(r0+r1)*.12;ctx.beginPath();ctx.moveTo(x0-r0*.2,y0-r0*.5);ctx.lineTo(x1-r1*.2,y1-r1*.5);ctx.stroke();}}

// Coral Guard: a sentinel grown out of the living reef. A broad hunched body of pink brain coral with a maze-like
// grooved surface, branching red coral horns, shoulders tufted with swaying sea anemones, thick arms of knobbly coral
// ending in heavy fists, one arm carrying a big ribbed scallop shell as a shield; a dark hollow face with glowing teal
// eyes; barnacles and a small starfish cling to it; it stomps and raises its shield when angry.
maLook('coralguard',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*5:0,bob=mv?Math.abs(Math.sin(w))*s*.05:0,C='#f08a90',CL='#ffd0c8',CD='#4a1018',op=ctx.globalCompositeOperation,glow=.6+.4*Math.sin(t*(angry?6:2)+ph),R=seeded(137);
  maGround(s*1.0);
  const leg=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.07:0,c=far?maS(C,-35):C;maBody(x+sw*s*.04,-s*.32-l,s*.15,s*.24,c,{lite:CL,edge:CD,lw:s*.015});maBody(x+sw*s*.08+s*.05,-l-s*.06,s*.18,s*.08,maS(c,-10),{edge:CD,lw:s*.012});};
  leg(-s*.18,Math.PI,true);
  const carm=(far)=>{const sw=mv?Math.sin(w+(far?0:Math.PI))*.25:Math.sin(t*1.2+ph+(far?2:0))*.05,c=far?maS(C,-35):C;ctx.save();ctx.translate(far?-s*.35:s*.32,-s*1.2-bob);ctx.rotate((far?.25:-.25)+sw+(angry&&!far?-.5:0));ctx.strokeStyle=CD;ctx.lineCap='round';ctx.lineWidth=s*.22;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.04,s*.35);ctx.lineTo(s*.06,s*.62);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.17;ctx.stroke();
    for(let i=0;i<4;i++)maBody(s*(.01+i*.015),s*(.08+i*.15),s*.045,s*.035,maS(c,-15+i*5),{lw:s*.006});maStone(s*.07,s*.7,s*.15,s*.13,far?maS('#e07078',-30):'#e07078',far?139:138);
    if(!far){ctx.translate(s*.2,s*.55);ctx.rotate(.15);const SH=new Path2D();SH.moveTo(0,s*.3);for(let i=0;i<=8;i++){const a=Math.PI+i/8*Math.PI;SH.lineTo(Math.cos(a)*s*.27,Math.sin(a)*s*.33+(i%2?s*.03:0));}SH.closePath();
      maFillP(SH,0,-s*.1,s*.35,'#f0d8b8','#fff4e0','#6a4a2a');ctx.save();ctx.clip(SH);ctx.strokeStyle='rgba(120,80,40,.5)';ctx.lineWidth=s*.022;for(let i=1;i<8;i++){const a=Math.PI+i/8*Math.PI;ctx.beginPath();ctx.moveTo(0,s*.28);ctx.lineTo(Math.cos(a)*s*.27,Math.sin(a)*s*.33);ctx.stroke();}ctx.restore();ctx.strokeStyle='#4a2a14';ctx.lineWidth=s*.02;ctx.stroke(SH);
      ctx.fillStyle='#f0e0c8';ctx.fillRect(-s*.08,s*.26,s*.16,s*.07);ctx.strokeRect(-s*.08,s*.26,s*.16,s*.07);}
    ctx.restore();};
  carm(true);
  ctx.save();ctx.translate(0,-bob);
  // horns
  const horn=(x,y,a,h,col)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.strokeStyle=maS(col,-50);ctx.lineCap='round';ctx.lineWidth=s*.075;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h);ctx.moveTo(0,-h*.4);ctx.lineTo(-h*.35,-h*.7);ctx.moveTo(0,-h*.65);ctx.lineTo(h*.3,-h*.92);ctx.moveTo(-h*.2,-h*.55);ctx.lineTo(-h*.25,-h*.85);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=s*.05;ctx.stroke();for(const [px,py] of [[0,-h],[-h*.35,-h*.7],[h*.3,-h*.92]])maBody(px,py,s*.035,s*.035,maS(col,30),{lw:s*.006});ctx.restore();};
  horn(-s*.1,-s*1.6,-.45,s*.5,'#d84050');horn(s*.25,-s*1.65,.3,s*.45,'#e85060');
  // body: brain coral
  const B=new Path2D();B.moveTo(-s*.55,-s*.55);B.bezierCurveTo(-s*.75,-s*1.2,-s*.4,-s*1.75,s*.1,-s*1.72);B.bezierCurveTo(s*.6,-s*1.7,s*.65,-s*1.1,s*.48,-s*.6);B.quadraticCurveTo(0,-s*.45,-s*.55,-s*.55);B.closePath();
  maFillP(B,0,-s*1.1,s*.75,C,CL,maS(C,-50));ctx.save();ctx.clip(B);ctx.strokeStyle='rgba(120,30,40,.45)';ctx.lineWidth=s*.022;
  for(let j=0;j<9;j++){const y=-s*.6-j*s*.13;ctx.beginPath();for(let i=0;i<=16;i++){const x=-s*.7+i*s*.09;ctx.lineTo(x,y+Math.sin(i*1.3+j*2.1)*s*.04);}ctx.stroke();}
  ctx.strokeStyle='rgba(255,230,220,.4)';ctx.lineWidth=s*.012;for(let j=0;j<9;j++){const y=-s*.63-j*s*.13;ctx.beginPath();for(let i=0;i<=16;i++){const x=-s*.7+i*s*.09;ctx.lineTo(x,y+Math.sin(i*1.3+j*2.1)*s*.04);}ctx.stroke();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(B);
  // barnacles, starfish
  for(let i=0;i<5;i++){const x=-s*.45+R()*s*.5,y=-s*(.7+R()*.7);maBody(x,y,s*.04,s*.035,'#e8e4d8',{edge:'#5a5448',lw:s*.008});ctx.fillStyle='#4a4438';maE(x,y-s*.01,s*.012,s*.01);ctx.fill();}
  ctx.save();ctx.translate(-s*.3,-s*1.0);ctx.rotate(t*.1);ctx.fillStyle='#f0a040';ctx.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283,r=i%2?s*.035:s*.1;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ctx.fill();ctx.strokeStyle='#7a4010';ctx.lineWidth=s*.01;ctx.stroke();ctx.restore();
  // face
  ctx.fillStyle='#2a0810';maE(s*.2,-s*1.38,s*.18,s*.14);ctx.fill();
  for(const ex of [s*.14,s*.28]){ctx.globalCompositeOperation='lighter';maGlow(ex,-s*1.37,s*.09,'#4ae8d8',.6*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#c0fff4';maE(ex,-s*1.37,s*.03,angry?s*.017:s*.028);ctx.fill();}
  ctx.strokeStyle='#4ae8d8';ctx.globalAlpha=.6;ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(s*.14,-s*1.28);ctx.lineTo(s*.28,-s*1.28);ctx.stroke();ctx.globalAlpha=1;
  // anemones on the shoulders
  for(const [x,y,col] of [[-s*.35,-s*1.55,'#a86ae0'],[s*.42,-s*1.45,'#f0c040']]){maBody(x,y,s*.09,s*.06,maS(col,-20),{edge:maS(col,-60),lw:s*.008});ctx.strokeStyle=col;ctx.lineWidth=s*.02;ctx.lineCap='round';for(let i=0;i<9;i++){const a=-2.6+i*.27,sw=Math.sin(t*2.5+i+ph)*.2;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*s*.05,y-s*.03);ctx.quadraticCurveTo(x+Math.cos(a+sw)*s*.12,y-s*.1,x+Math.cos(a+sw*1.5)*s*.15,y-s*.15+Math.sin(a)*s*.02);ctx.stroke();}}
  ctx.restore();
  leg(s*.2,0,false);
  carm(false);});

// Ink Crawler: an octopus that crawls out of the deep pools on its arms. A soft bulbous mantle of deep indigo that
// shimmers with shifting purple and teal colour spots, a big golden eye with a W-shaped pupil, eight curling arms
// lined with pale suckers it walks on; it changes colour as it moves and puffs clouds of black ink when angry.
maLook('inkcrawler',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=t*(mv?7:2)+ph,C='#3a2a6a',CL='#8a6ac8',CD='#0a0618',bob=Math.sin(w*.5)*s*.03;
  maGround(s*1.05);
  if(angry)for(let i=0;i<4;i++){const k=((t*.8+i/4)%1),x=-s*.6-k*s*.6,y=-s*.4-k*s*.2+Math.sin(i*2)*s*.1,r=s*(.12+k*.25);ctx.fillStyle=`rgba(10,6,20,${(.7*(1-k)).toFixed(3)})`;maE(x,y,r,r*.85);ctx.fill();}
  const arm=(i,far)=>{const k=i/3,base=-s*.15+(k-.5)*s*.5,ph2=w+i*1.3+(far?1.5:0),reach=s*(.45+k*.15),c=far?maS(C,-30):C;const pts=[];for(let j=0;j<=10;j++){const u=j/10,x=base+(k-.4)*u*reach*1.4+Math.sin(ph2+u*3)*s*.06*u,y=-s*.35+u*s*.35-Math.max(0,Math.sin(ph2))*s*.06*Math.sin(u*Math.PI)-(u>.85?(u-.85)*s*.8*(Math.sin(ph2+u*4)*.5+.5):0);pts.push([x,y,s*(.07*(1-u*.8))]);}
    maTube(pts,c,CD,far?null:'#d8b8d8',false);if(!far)for(let j=2;j<9;j+=2){const [x,y,r]=pts[j];ctx.fillStyle='#f0d8e8';maE(x+r*.3,y+r*.6,r*.35,r*.3);ctx.fill();}};
  for(let i=0;i<4;i++)arm(i,true);
  ctx.save();ctx.translate(0,bob);
  // mantle
  const B=new Path2D();B.moveTo(-s*.3,-s*.35);B.bezierCurveTo(-s*.75,-s*.45,-s*.85,-s*1.05,-s*.45,-s*1.15);B.bezierCurveTo(-s*.1,-s*1.25,s*.3,-s*1.0,s*.3,-s*.6);B.quadraticCurveTo(s*.25,-s*.35,-s*.3,-s*.35);B.closePath();
  maFillP(B,-s*.2,-s*.8,s*.6,C,CL,CD);ctx.save();ctx.clip(B);const R=seeded(138);for(let i=0;i<22;i++){const x=-s*.7+R()*s*1.0,y=-s*(.4+R()*.8),pk=.5+.5*Math.sin(t*(angry?6:2)+i*1.7),hue=angry?(i%2?'rgba(200,40,80,':'rgba(240,120,40,'):(i%2?'rgba(170,110,240,':'rgba(60,200,200,');ctx.fillStyle=hue+(.15+.35*pk).toFixed(3)+')';maE(x,y,s*(.03+R()*.04)*(.6+pk*.5),s*(.03+R()*.03)*(.6+pk*.5));ctx.fill();}
  ctx.fillStyle='rgba(255,255,255,.3)';maE(-s*.45,-s*.98,s*.18,s*.06,-.5);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke(B);
  // head with eye and siphon
  maBody(s*.12,-s*.5,s*.25,s*.2,C,{lite:CL,edge:CD,lw:s*.02});
  maBody(s*.18,-s*.58,s*.11,s*.1,'#e0b030',{lite:'#fff0a0',edge:CD,lw:s*.015});ctx.fillStyle='#0a0602';ctx.beginPath();const ex=s*.18,ey=-s*.58;ctx.moveTo(ex-s*.07,ey-s*.02);ctx.lineTo(ex-s*.035,ey+s*.025);ctx.lineTo(ex,ey-s*.005);ctx.lineTo(ex+s*.035,ey+s*.025);ctx.lineTo(ex+s*.07,ey-s*.02);ctx.lineTo(ex+s*.035,ey+s*.005);ctx.lineTo(ex,ey-s*.02);ctx.lineTo(ex-s*.035,ey+s*.005);ctx.closePath();ctx.fill();
  ctx.fillStyle='#fff';maE(ex-s*.04,ey-s*.05,s*.02,s*.015);ctx.fill();if(((t+ph)%5)<.15){ctx.fillStyle=C;maE(ex,ey,s*.11,s*.1);ctx.fill();}
  ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(ex-s*.1,ey-s*.1);ctx.quadraticCurveTo(ex,ey-s*(angry?.08:.14),ex+s*.1,ey-s*.11);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-s*.05,-s*.45);ctx.quadraticCurveTo(-s*.15,-s*.42,-s*.22,-s*.48);ctx.lineWidth=s*.05;ctx.strokeStyle=maS(C,-20);ctx.stroke();
  ctx.restore();
  for(let i=0;i<4;i++)arm(i,false);});

// Siren Wisp: the drowned song of a siren, still singing in the grotto. A translucent lilac sea-spirit: a pale
// serene face with closed singing eyes and an open mouth, long hair of drifting sea-foam that streams and curls
// behind her, wisps of arms, and a fish-tail of mist with a fan fin, fading away; soft rings of song and little notes
// float out from her; she drifts and sways, and her eyes open, glowing, when angry.
maLook('sirenwisp',.7,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.0+Math.sin(t*1.5+ph)*s*.1,sway=Math.sin(t*1.1+ph)*.08,op=ctx.globalCompositeOperation,glow=.7+.3*Math.sin(t*2+ph),C='#d8b0f0';
  ctx.fillStyle='rgba(60,20,80,.15)';maE(0,0,s*.55,s*.13);ctx.fill();
  ctx.globalCompositeOperation='lighter';maGlow(0,fy,s*1.0,'#e0a8ff',.2*glow);ctx.globalCompositeOperation=op;
  // song rings and notes
  for(let i=0;i<3;i++){const k=((t*.5+i/3+ph*.1)%1);ctx.strokeStyle=`rgba(240,210,255,${(.6*(1-k)).toFixed(3)})`;ctx.lineWidth=s*.015;ctx.beginPath();ctx.arc(s*.2,fy-s*.05,s*(.2+k*.8),-.6,.6);ctx.stroke();}
  for(let i=0;i<2;i++){const k=((t*.35+i*.5+ph*.1)%1),x=s*(.4+k*.6),y=fy-s*.2-k*s*.6+Math.sin(k*8)*s*.05;ctx.fillStyle=`rgba(250,230,255,${(.9*(1-k)).toFixed(3)})`;maE(x,y,s*.04,s*.03,-.4);ctx.fill();ctx.fillRect(x+s*.03,y-s*.15,s*.012,s*.15);if(i)ctx.fillRect(x+s*.03,y-s*.15,s*.08,s*.02);}
  ctx.save();ctx.translate(0,fy);ctx.rotate(sway);
  // misty fish tail
  const tail=new Path2D();tail.moveTo(-s*.2,s*.0);tail.bezierCurveTo(-s*.3,s*.4,-s*.1+Math.sin(t*2)*s*.05,s*.75,-s*.25+Math.sin(t*2)*s*.1,s*1.05);tail.lineTo(-s*.5+Math.sin(t*2+1)*s*.1,s*1.25);tail.lineTo(-s*.15+Math.sin(t*2)*s*.1,s*1.12);tail.lineTo(s*.1+Math.sin(t*2-1)*s*.1,s*1.3);tail.lineTo(-s*.05+Math.sin(t*2)*s*.1,s*1.0);tail.bezierCurveTo(s*.15,s*.7,s*.2,s*.35,s*.15,s*.0);tail.closePath();
  const tg=ctx.createLinearGradient(0,0,0,s*1.3);tg.addColorStop(0,'rgba(216,176,240,.8)');tg.addColorStop(1,'rgba(160,200,240,.05)');ctx.fillStyle=tg;ctx.fill(tail);ctx.save();ctx.clip(tail);ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=s*.012;for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(0,s*(.15+i*.14),s*.15,.3,2.8);ctx.stroke();}ctx.restore();
  // hair of sea foam, streaming back
  for(let i=0;i<7;i++){const a=i/6,len=s*(.7+a*.3);ctx.strokeStyle=`rgba(${i%2?'240,225,255':'200,170,240'},${(.7-a*.2).toFixed(3)})`;ctx.lineWidth=s*(.09-a*.03);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(s*.05,-s*.5+a*s*.15);
    for(let j=1;j<=8;j++){const u=j/8;ctx.lineTo(s*.05-u*len,-s*.5+a*s*.2+u*s*(.2+a*.4)+Math.sin(t*2.5+u*5+i)*s*.06*u);}ctx.stroke();}
  for(let i=0;i<5;i++){const k=((t*.3+i/5)%1);ctx.fillStyle=`rgba(255,255,255,${(.6*(1-k)).toFixed(3)})`;maE(-s*.4-k*s*.5,-s*.3+Math.sin(i*3)*s*.2,s*.02,s*.02);ctx.fill();}
  // torso and arms
  ctx.beginPath();ctx.moveTo(-s*.18,-s*.3);ctx.quadraticCurveTo(-s*.25,-s*.05,-s*.2,s*.02);ctx.lineTo(s*.15,s*.02);ctx.quadraticCurveTo(s*.2,-s*.15,s*.12,-s*.3);ctx.closePath();ctx.fillStyle='rgba(230,205,250,.85)';ctx.fill();
  for(const k of [0,1]){ctx.strokeStyle=k?'rgba(240,220,255,.8)':'rgba(200,170,235,.6)';ctx.lineWidth=s*.05;ctx.beginPath();ctx.moveTo(s*(.05-k*.15),-s*.25);ctx.quadraticCurveTo(s*(.3-k*.2),-s*.05+Math.sin(t*1.5+k)*s*.05,s*(.35-k*.1),s*(.15-k*.1));ctx.stroke();}
  // face
  maBody(s*.12,-s*.48,s*.16,s*.19,'#f0e0ff',{lite:'#ffffff',edge:'rgba(120,80,160,.7)',lw:s*.012});
  ctx.fillStyle='rgba(255,170,220,.35)';maE(s*.04,-s*.42,s*.035,s*.02);ctx.fill();maE(s*.22,-s*.42,s*.035,s*.02);ctx.fill();
  for(const ex of [s*.06,s*.19]){if(angry){ctx.globalCompositeOperation='lighter';maGlow(ex,-s*.5,s*.07,'#ff8ae8',.7);ctx.globalCompositeOperation=op;ctx.fillStyle='#fff';maE(ex,-s*.5,s*.025,s*.02);ctx.fill();}else{ctx.strokeStyle='#6a3a8a';ctx.lineWidth=s*.014;ctx.beginPath();ctx.arc(ex,-s*.52,s*.03,.4,2.7);ctx.stroke();}}
  ctx.fillStyle='#6a2a6a';maE(s*.13,-s*.38,s*.03,s*(.025+.015*Math.abs(Math.sin(t*3))));ctx.fill();
  // a shell hairpin
  maBody(-s*.02,-s*.64,s*.05,s*.04,'#f8d0e0',{edge:'#8a4a6a',lw:s*.006});
  ctx.restore();});

// Deep Eel: a big abyssal eel from the bottom of the grotto, swimming through the air as if it were water. A long
// ribbon body almost black, with a line of glowing blue lights along each side and a fin frill top and bottom; a big
// head with huge pale glowing eyes, a lantern lure dangling from its brow, and a long jaw of glassy fangs; it weaves in
// slow S-curves, its lights pulsing, and gapes when angry.
maLook('grottoeel2',1.2,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=t*(mv?5:2)+ph,C='#1e3442',CD='#04080c',op=ctx.globalCompositeOperation,glow=.5+.5*Math.sin(t*2.5+ph),fy=-s*.9+Math.sin(t*1.2+ph)*s*.08,gape=angry?.3+Math.abs(Math.sin(t*5))*.3:.08+Math.max(0,Math.sin(t*.9+ph))**4*.25;
  ctx.fillStyle='rgba(0,10,20,.22)';maE(0,0,s*1.1,s*.2);ctx.fill();
  const N=26,pts=[];for(let i=0;i<=N;i++){const u=i/N,x=-s*1.15+u*s*1.55,y=fy+Math.sin(u*Math.PI*2.2-w)*s*.22*(1-u*.6);pts.push([x,y,s*(u<.15?.025+u*.45:.095+Math.sin(u*Math.PI)*.02)]);}
  // fins
  for(const k of [-1,1]){ctx.fillStyle='rgba(40,90,120,.65)';ctx.beginPath();pts.forEach(([x,y,r],i)=>{const f=k*(r+s*(.06+Math.sin(i*1.1+t*6)*.015))*(i<3||i>N-4?.3:1);i?ctx.lineTo(x,y+f):ctx.moveTo(x,y+f);});for(let i=N;i>=0;i--){const [x,y]=pts[i];ctx.lineTo(x,y);}ctx.fill();
    ctx.strokeStyle='rgba(120,200,230,.4)';ctx.lineWidth=s*.008;ctx.beginPath();pts.forEach(([x,y,r],i)=>{const f=k*(r+s*(.06+Math.sin(i*1.1+t*6)*.015))*(i<3||i>N-4?.3:1);i?ctx.lineTo(x,y+f):ctx.moveTo(x,y+f);});ctx.stroke();}
  maTube(pts,C,CD,'#3a5a6a',false);
  ctx.globalCompositeOperation='lighter';for(let i=2;i<N-2;i+=2){const [x,y,r]=pts[i],p=.4+.6*Math.max(0,Math.sin(t*3-i*.5+ph));ctx.fillStyle=`rgba(90,200,255,${(.35+.55*p*glow).toFixed(3)})`;maE(x,y+r*.15,s*.022,s*.018);ctx.fill();}ctx.globalCompositeOperation=op;
  // head
  const [hx,hy]=pts[N],[px,py]=pts[N-2],a=Math.atan2(hy-py,hx-px);ctx.save();ctx.translate(hx,hy);ctx.rotate(a);
  ctx.save();ctx.rotate(gape);ctx.beginPath();ctx.moveTo(-s*.1,s*.04);ctx.quadraticCurveTo(s*.2,s*.12,s*.42,s*.03);ctx.lineTo(s*.4,s*0);ctx.lineTo(-s*.08,s*0);ctx.closePath();maFillLit(s*.15,s*.05,s*.25,'#2a4454','#5a7a8a',CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
  for(let i=0;i<6;i++){const x=s*(.04+i*.06);ctx.fillStyle='rgba(220,245,255,.9)';ctx.beginPath();ctx.moveTo(x,s*.0);ctx.lineTo(x+s*.012,-s*(.05+(i%2)*.03));ctx.lineTo(x+s*.024,0);ctx.fill();}ctx.restore();
  ctx.fillStyle='#020406';ctx.beginPath();ctx.moveTo(-s*.06,0);ctx.lineTo(s*.42,0);ctx.lineTo(Math.cos(gape)*s*.4,Math.sin(gape)*s*.4);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(-s*.15,s*.08);ctx.bezierCurveTo(-s*.15,-s*.2,s*.2,-s*.2,s*.45,-s*.02);ctx.lineTo(s*.44,s*.01);ctx.lineTo(-s*.12,s*.04);ctx.closePath();maFillLit(s*.1,-s*.06,s*.28,C,'#4a6a7a',CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  for(let i=0;i<6;i++){const x=s*(.06+i*.06);ctx.fillStyle='rgba(220,245,255,.9)';ctx.beginPath();ctx.moveTo(x,s*.005);ctx.lineTo(x+s*.012,s*(.05+(i%2)*.03));ctx.lineTo(x+s*.024,s*.005);ctx.fill();}
  ctx.globalCompositeOperation='lighter';maGlow(s*.12,-s*.08,s*.12,'#a8e8ff',.5*glow+.2);ctx.globalCompositeOperation=op;maBody(s*.12,-s*.08,s*.055,s*.05,'#d0f4ff',{lite:'#ffffff',edge:'#2a5a7a',lw:s*.008});ctx.fillStyle=angry?'#ff3a3a':'#0a2a3a';maE(s*.13,-s*.08,s*.018,s*.03);ctx.fill();
  // lure
  const lx=s*.32+Math.sin(t*2)*s*.04,ly=-s*.42+Math.cos(t*2.3)*s*.03;ctx.strokeStyle='#3a5464';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(s*.05,-s*.14);ctx.quadraticCurveTo(s*.2,-s*.5,lx,ly);ctx.stroke();
  ctx.globalCompositeOperation='lighter';maGlow(lx,ly,s*.18,'#8ae8ff',.5+.4*glow);ctx.globalCompositeOperation=op;maBody(lx,ly,s*.035,s*.035,'#e8fcff',{lite:'#ffffff',lw:s*.004});
  ctx.restore();});

/* =============== Skyreach Glacier =============== */

// Rime Drakeling: a young ice dragon, all frost and sharp edges. A slim body in pale blue scales that darken along the
// back, a white belly of ridged plates, glassy ice-crystal horns and a row of ice spines; translucent wings of frosted
// ice-membrane with blue veins; a long tail tipped with an ice shard, sharp little claws; bright cyan eyes; it flies
// with quick wingbeats, frost puffing from its nose, and breathes a cone of frost when angry.
maLook('rimedrake',.75,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,beat=Math.sin(t*(mv?10:5)+ph),fy=-s*.85+Math.sin(t*1.6+ph)*s*.08-beat*s*.04,C='#7ac0e0',CL='#e8faff',CD='#0e2a3e',op=ctx.globalCompositeOperation;
  ctx.fillStyle='rgba(0,20,40,.18)';maE(0,0,s*.7,s*.15);ctx.fill();
  ctx.save();ctx.translate(0,fy);
  const wing=(far)=>{const a=beat*(far?.5:.6);ctx.save();ctx.translate(-s*.05,-s*.12);if(far)ctx.translate(-s*.08,-s*.04);ctx.rotate(-.25-a);
    const pts=[[0,0],[-s*.2,-s*.65],[-s*.55,-s*.85],[-s*.7,-s*.5],[-s*.85,-s*.25],[-s*.6,-s*.1],[-s*.3,s*.05]];const W=new Path2D();W.moveTo(0,0);W.lineTo(pts[1][0],pts[1][1]);W.lineTo(pts[2][0],pts[2][1]);for(let i=3;i<7;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i];W.quadraticCurveTo((x0+x1)/2+s*.06,(y0+y1)/2+s*.06,x1,y1);}W.closePath();
    const g=ctx.createLinearGradient(0,0,-s*.7,-s*.7);g.addColorStop(0,far?'rgba(120,180,220,.75)':'rgba(170,220,245,.8)');g.addColorStop(1,far?'rgba(200,235,255,.55)':'rgba(235,250,255,.7)');ctx.fillStyle=g;ctx.fill(W);
    ctx.strokeStyle=far?'#3a6a8a':'#4a8ab0';ctx.lineWidth=s*.035;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(pts[1][0],pts[1][1]);ctx.lineTo(pts[2][0],pts[2][1]);ctx.stroke();ctx.lineWidth=s*.015;for(const i of [3,4,5]){ctx.beginPath();ctx.moveTo(pts[1][0],pts[1][1]);ctx.lineTo(pts[i][0],pts[i][1]);ctx.stroke();}
    ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=s*.01;ctx.stroke(W);maGem(pts[2][0],pts[2][1],s*.12,s*.025,-.6,'#c8f0ff',t,3+(far?1:0));ctx.restore();};
  wing(true);
  // tail
  const tp=[];for(let i=0;i<=12;i++){const u=i/12;tp.push([-s*.3-u*s*.75,s*.02+u*s*.2+Math.sin(t*3+u*4+ph)*s*.08*u,s*(.09-u*.07)]);}maTube(tp,C,CD,CL,false);const [tx,ty]=tp[12];maGem(tx,ty,s*.18,s*.045,-1.9,'#b8ecff',t,5);
  // legs
  for(const [x,far] of [[-s*.2,1],[s*.18,1],[-s*.12,0],[s*.26,0]]){const c=far?maS(C,-30):C;maLeg(x,s*.02,x+s*.04,s*.14,x+s*.1,s*.2,s*.05,c);ctx.strokeStyle='#e0f8ff';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(x+s*.1,s*.2);ctx.lineTo(x+s*.15,s*.23);ctx.stroke();}
  // body
  ctx.beginPath();ctx.ellipse(0,0,s*.38,s*.17,-.1,0,7);maFillLit(0,0,s*.38,C,CL,CD);ctx.save();ctx.clip();ctx.fillStyle='rgba(240,250,255,.85)';maE(s*.02,s*.12,s*.35,s*.08);ctx.fill();ctx.strokeStyle='rgba(120,170,200,.6)';ctx.lineWidth=s*.01;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(i*s*.08,s*.06);ctx.lineTo(i*s*.08+s*.01,s*.18);ctx.stroke();}
  ctx.strokeStyle='rgba(20,60,90,.3)';ctx.lineWidth=s*.012;for(let i=0;i<8;i++){ctx.beginPath();ctx.arc(-s*.3+i*s*.08,-s*.05,s*.04,3.4,6);ctx.stroke();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.beginPath();ctx.ellipse(0,0,s*.38,s*.17,-.1,0,7);ctx.stroke();
  for(let i=0;i<5;i++)maGem(-s*.25+i*s*.1,-s*.14+i*s*.005,s*(.08+Math.sin(i/4*Math.PI)*.05),s*.022,-.3,'#c0ecff',t,i+ph);
  // neck and head
  ctx.strokeStyle=CD;ctx.lineWidth=s*.19;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(s*.25,-s*.05);ctx.quadraticCurveTo(s*.42,-s*.12,s*.5,-s*.3);ctx.stroke();ctx.strokeStyle=C;ctx.lineWidth=s*.15;ctx.stroke();ctx.strokeStyle=CL;ctx.lineWidth=s*.05;ctx.beginPath();ctx.moveTo(s*.3,s*.02);ctx.quadraticCurveTo(s*.47,-s*.06,s*.55,-s*.25);ctx.stroke();
  const hx=s*.56,hy=-s*.36;maGem(hx-s*.08,hy-s*.06,s*.22,s*.035,-1.1,'#d8f6ff',t,7);
  ctx.beginPath();ctx.moveTo(hx-s*.12,hy-s*.06);ctx.quadraticCurveTo(hx,hy-s*.14,hx+s*.12,hy-s*.06);ctx.lineTo(hx+s*.26,hy+s*.0);ctx.quadraticCurveTo(hx+s*.27,hy+s*.05,hx+s*.22,hy+s*.06);ctx.lineTo(hx,hy+s*.08);ctx.quadraticCurveTo(hx-s*.12,hy+s*.06,hx-s*.12,hy-s*.06);ctx.closePath();maFillLit(hx,hy-s*.03,s*.18,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
  maGem(hx-s*.05,hy-s*.08,s*.2,s*.03,-.9,'#e8fbff',t,8);
  ctx.globalCompositeOperation='lighter';maGlow(hx+s*.04,hy-s*.03,s*.07,'#6ae8ff',.6);ctx.globalCompositeOperation=op;maEye(hx+s*.04,hy-s*.03,s*.028,'#4ae0ff',t,{seed:ph,slit:true,every:5,lid:C});
  ctx.strokeStyle=CD;ctx.lineWidth=s*.01;ctx.beginPath();ctx.moveTo(hx+s*.24,hy+s*.04);ctx.lineTo(hx+s*.06,hy+s*.05);ctx.stroke();ctx.fillStyle=CD;maE(hx+s*.22,hy-s*.01,s*.01,s*.008);ctx.fill();
  // frost breath
  if(angry){for(let i=0;i<8;i++){const k=((t*1.5+i/8)%1),x=hx+s*.28+k*s*.8,y=hy+s*.04+Math.sin(i*2.3)*k*s*.2,r=s*(.04+k*.12);ctx.fillStyle=`rgba(220,245,255,${(.75*(1-k)).toFixed(3)})`;maE(x,y,r,r);ctx.fill();if(i%2){ctx.strokeStyle=`rgba(255,255,255,${(.8*(1-k)).toFixed(3)})`;ctx.lineWidth=s*.008;ctx.beginPath();ctx.moveTo(x-r*.6,y);ctx.lineTo(x+r*.6,y);ctx.moveTo(x,y-r*.6);ctx.lineTo(x,y+r*.6);ctx.stroke();}}}
  else{const k=((t*.6+ph)%1);ctx.fillStyle=`rgba(230,248,255,${(.6*(1-k)).toFixed(3)})`;maE(hx+s*.28+k*s*.15,hy-k*s*.06,s*(.02+k*.05),s*(.02+k*.04));ctx.fill();}
  wing(false);
  ctx.restore();});

// Frost Yeti: the great white ape of the glacier. A huge hunched body under a thick coat of shaggy white fur tinged
// blue in the shadows, with icicles and clumps of snow caught in it; enormous long arms ending in grey leathery hands;
// a bare slate-blue face with a heavy brow, small fierce eyes, a flat nose and a wide mouth with yellowed fangs; it
// lumbers on its knuckles, breath steaming, and roars and beats the snow with its fists when angry.
maLook('frostyeti',1.25,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*5:0,bob=mv?Math.abs(Math.sin(run))*s*.05:0,roar=angry?Math.abs(Math.sin(t*2.5)):0,C='#eef4f8',CS='#b8cce0',CD='#2a3a4e',FC='#6a8aa8';
  maGround(s*1.15);
  const leg=(x,p,far)=>{const sw=mv?Math.sin(run+p):0,c=far?CS:C;maBody(x,-s*.4,s*.2,s*.26,c,{lite:'#ffffff',edge:CD,lw:s*.015});maFur(x,-s*.32,s*.2,s*.22,c,10,s*.08,.3,2.8);maBody(x+sw*s*.06+s*.05,-s*.05,s*.17,s*.07,'#8a98a8',{edge:CD,lw:s*.012});};
  const arm=(far)=>{const k=far?1:0,sw=mv?Math.sin(run+(far?0:Math.PI))*.3:Math.sin(t*1.1+ph+k)*.05,pound=angry?Math.max(0,Math.sin(t*5+k*Math.PI))*.6:0,c=far?CS:C;ctx.save();ctx.translate(s*(.1-k*.35),-s*1.4+bob*-1);ctx.rotate(-.25+sw-pound);
    ctx.strokeStyle=CD;ctx.lineCap='round';ctx.lineWidth=s*.34;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.12,s*.55);ctx.lineTo(s*.18,s*1.15);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.3;ctx.stroke();
    maFur(s*.08,s*.5,s*.16,s*.45,c,14,s*.12,-.3,3.4);maStrands(s*.1,s*.55,s*.14,s*.45,c,40,s*.08,171+k);
    maBody(s*.2,s*1.2,s*.15,s*.12,'#6a7888',{lite:'#a8b8c8',edge:CD,lw:s*.015});ctx.strokeStyle='#3a4858';ctx.lineWidth=s*.012;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(s*(.12+i*.06),s*1.22);ctx.lineTo(s*(.12+i*.06),s*1.3);ctx.stroke();}
    for(const [x,y] of [[-s*.08,s*.35],[s*.0,s*.8]])maGem(x,y,s*.12,s*.025,Math.PI,'#c8ecff',t,x+k);ctx.restore();};
  leg(-s*.25,Math.PI,true);arm(true);
  ctx.save();ctx.translate(0,-bob);
  // body
  const B=new Path2D();B.moveTo(-s*.6,-s*.45);B.bezierCurveTo(-s*.85,-s*1.2,-s*.5,-s*1.85,s*.1,-s*1.85);B.bezierCurveTo(s*.6,-s*1.8,s*.7,-s*1.1,s*.5,-s*.5);B.quadraticCurveTo(0,-s*.35,-s*.6,-s*.45);B.closePath();
  maFillP(B,0,-s*1.15,s*.85,C,'#ffffff',CS);ctx.save();ctx.clip(B);const sg=ctx.createLinearGradient(-s*.8,0,s*.6,0);sg.addColorStop(0,'rgba(120,150,190,.45)');sg.addColorStop(.6,'rgba(120,150,190,0)');ctx.fillStyle=sg;ctx.fillRect(-s*.9,-s*1.9,s*1.6,s*1.6);maStrands(0,-s*1.15,s*.75,s*.7,C,140,s*.12,170);ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.022;ctx.stroke(B);
  maFur(-s*.05,-s*1.15,s*.7,s*.72,C,28,s*.13,1.6,4.8);maFur(0,-s*.5,s*.55,s*.12,C,12,s*.12,.2,2.9);
  for(const [x,y] of [[-s*.4,-s*.55],[-s*.1,-s*.48],[s*.25,-s*.5]])maGem(x,y,s*.14,s*.03,Math.PI,'#bfe8ff',t,x);
  ctx.fillStyle='rgba(255,255,255,.95)';for(const [x,y,r] of [[-s*.3,-s*1.75,s*.1],[s*.05,-s*1.83,s*.08],[-s*.5,-s*1.45,s*.07]]){maE(x,y,r,r*.6);ctx.fill();}
  ctx.restore();
  leg(s*.18,0,false);arm(false);
  ctx.save();ctx.translate(0,-bob);
  // head
  const hx=s*.32,hy=-s*1.72;maFur(hx,hy,s*.26,s*.24,C,20,s*.1,-3.4,.3);maBody(hx,hy,s*.26,s*.24,C,{lite:'#ffffff',edge:CD,lw:s*.02});
  ctx.beginPath();ctx.ellipse(hx+s*.1,hy+s*.04,s*.16,s*.15,0,0,7);maFillLit(hx+s*.1,hy+s*.04,s*.16,FC,'#a8c0d8','#1e2e40');ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
  ctx.fillStyle='#3a5068';ctx.fillRect(hx-s*.04,hy-s*.06,s*.3,s*.045);for(const ex of [hx+s*.05,hx+s*.17])maEye(ex,hy-s*.0,s*.03,'#c82a2a',t,{seed:ph+ex,every:4.8,lid:FC});
  ctx.fillStyle='#1e2e40';maE(hx+s*.2,hy+s*.06,s*.03,s*.018);ctx.fill();
  ctx.fillStyle='#1a0a10';ctx.beginPath();ctx.ellipse(hx+s*.14,hy+s*.13,s*(.07+roar*.02),s*(.015+roar*.06),0,0,7);ctx.fill();ctx.fillStyle='#e8dca0';for(const x of [hx+s*.09,hx+s*.18]){ctx.beginPath();ctx.moveTo(x-s*.012,hy+s*.11);ctx.lineTo(x,hy+s*.16+roar*s*.02);ctx.lineTo(x+s*.012,hy+s*.11);ctx.fill();}
  const k=((t*.7+ph)%1);ctx.fillStyle=`rgba(240,248,255,${(.6*(1-k)).toFixed(3)})`;maE(hx+s*.3+k*s*.2,hy+s*.1-k*s*.15,s*(.04+k*.08),s*(.03+k*.06));ctx.fill();
  ctx.restore();
  if(angry&&Math.sin(t*5)>.9)for(let i=0;i<5;i++){ctx.fillStyle='rgba(255,255,255,.8)';maE(s*.5+Math.cos(i)*s*.3,-s*.05-Math.abs(Math.sin(i*2))*s*.2,s*.04,s*.03);ctx.fill();}});

// Tusked Walrus: a huge old bull walrus of the ice floes. A massive wrinkled body of cinnamon-brown blubber in heavy
// folds, paler and pinker where the skin stretches, old scars on its hide; a broad whiskered muzzle with a bristling
// moustache, small dark eyes, and two long yellowed ivory tusks; flat front flippers it props itself on and rear
// flippers behind; it humps along the ice and rears up, swinging its tusks, when angry.
maLook('tuskwalrus',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,hump=mv?Math.max(0,Math.sin(t*4+ph))*s*.08:0,rear=angry?.15+.1*Math.sin(t*3):0,C='#9a6a52',CL='#e0b098',CD='#2a140c',R=seeded(172);
  maGround(s*1.2);
  // rear flippers
  for(const [k,far] of [[0,1],[1,0]]){ctx.save();ctx.translate(-s*.82,-s*.1);ctx.rotate(-.2+k*.25+Math.sin(t*2+k)*.08);ctx.beginPath();ctx.moveTo(0,-s*.06);ctx.quadraticCurveTo(-s*.2,-s*.14,-s*.34,-s*.05);ctx.lineTo(-s*.3,s*.03);ctx.quadraticCurveTo(-s*.15,s*.05,0,s*.05);ctx.closePath();maFillLit(-s*.15,0,s*.18,far?maS(C,-30):maS(C,-10),CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();ctx.restore();}
  ctx.save();ctx.translate(0,-hump);ctx.rotate(-rear);
  // body
  const B=new Path2D();B.moveTo(-s*.85,-s*.08);B.bezierCurveTo(-s*.95,-s*.55,-s*.5,-s*.95,s*.05,-s*.95);B.bezierCurveTo(s*.45,-s*.95,s*.65,-s*.7,s*.65,-s*.45);B.quadraticCurveTo(s*.55,-s*.05,s*.1,-s*.02);B.quadraticCurveTo(-s*.4,s*.02,-s*.85,-s*.08);B.closePath();
  maFillP(B,-s*.1,-s*.5,s*.85,C,CL,CD);ctx.save();ctx.clip(B);ctx.fillStyle='rgba(240,170,150,.35)';maE(s*.1,-s*.15,s*.6,s*.2);ctx.fill();
  ctx.strokeStyle='rgba(60,30,20,.4)';ctx.lineWidth=s*.02;for(let i=0;i<6;i++){const x=-s*.6+i*s*.2;ctx.beginPath();ctx.moveTo(x,-s*.9);ctx.quadraticCurveTo(x+s*.08,-s*.5,x-s*.02,-s*.05);ctx.stroke();}
  ctx.strokeStyle='rgba(255,220,200,.3)';ctx.lineWidth=s*.012;for(let i=0;i<6;i++){const x=-s*.57+i*s*.2;ctx.beginPath();ctx.moveTo(x,-s*.88);ctx.quadraticCurveTo(x+s*.08,-s*.5,x-s*.02,-s*.05);ctx.stroke();}
  ctx.strokeStyle='rgba(240,200,180,.7)';ctx.lineWidth=s*.012;for(let i=0;i<3;i++){const x=-s*.4+R()*s*.5,y=-s*(.5+R()*.3);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+s*.12,y+s*.06);ctx.stroke();}
  for(let i=0;i<30;i++){ctx.fillStyle='rgba(60,30,20,.2)';maE((R()-.5)*s*1.5,-s*(.2+R()*.7),s*.012,s*.012);ctx.fill();}ctx.fillStyle='rgba(255,255,255,.25)';maE(-s*.25,-s*.8,s*.3,s*.06,-.2);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(B);
  // head
  const hx=s*.55,hy=-s*.62;maBody(hx,hy,s*.28,s*.26,C,{lite:CL,edge:CD,lw:s*.02});ctx.save();ctx.beginPath();ctx.ellipse(hx,hy,s*.28,s*.26,0,0,7);ctx.clip();ctx.strokeStyle='rgba(60,30,20,.35)';ctx.lineWidth=s*.015;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(hx-s*.2,hy,s*(.15+i*.06),-1,1);ctx.stroke();}ctx.restore();
  // tusks
  for(const [dx,far] of [[-s*.02,1],[s*.1,0]]){const sw=angry?Math.sin(t*3)*.15:0;ctx.save();ctx.translate(hx+s*.12+dx,hy+s*.12);ctx.rotate(sw);ctx.beginPath();ctx.moveTo(-s*.035,0);ctx.quadraticCurveTo(-s*.05,s*.35,s*.0,s*.62);ctx.quadraticCurveTo(s*.025,s*.35,s*.035,0);ctx.closePath();
    const g=ctx.createLinearGradient(0,0,0,s*.6);g.addColorStop(0,far?'#b8a878':'#e8d8a8');g.addColorStop(1,far?'#d8d0b8':'#fffaf0');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#5a4a2a';ctx.lineWidth=s*.012;ctx.stroke();ctx.strokeStyle='rgba(120,100,60,.4)';ctx.lineWidth=s*.008;for(let i=1;i<5;i++){ctx.beginPath();ctx.moveTo(-s*.03,s*i*.1);ctx.lineTo(s*.03,s*i*.1+s*.01);ctx.stroke();}ctx.restore();}
  // muzzle with whiskers
  maBody(hx+s*.17,hy+s*.08,s*.17,s*.12,'#c89a80',{lite:'#f0d0b8',edge:CD,lw:s*.015});ctx.fillStyle='rgba(80,40,20,.6)';for(let i=0;i<18;i++){maE(hx+s*(.06+(i%6)*.045),hy+s*(.04+Math.floor(i/6)*.04),s*.008,s*.008);ctx.fill();}
  ctx.strokeStyle='#e8d8c0';ctx.lineWidth=s*.008;for(let i=0;i<9;i++){const y=hy+s*(.06+i*.018);ctx.beginPath();ctx.moveTo(hx+s*.2,y);ctx.lineTo(hx+s*(.36+Math.sin(i)*.03),y+s*(.02+i*.01));ctx.stroke();}
  ctx.fillStyle=CD;maE(hx+s*.25,hy-s*.02,s*.025,s*.015);ctx.fill();maEye(hx+s*.1,hy-s*.12,s*.028,'#1a0a04',t,{seed:ph,noWhite:true,every:4.6,lid:C});
  ctx.strokeStyle='rgba(60,30,20,.6)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.arc(hx+s*.1,hy-s*.12,s*.045,3.6,5.8);ctx.stroke();
  // front flipper
  ctx.save();ctx.translate(s*.25,-s*.2);ctx.rotate(.3-(mv?Math.sin(t*4+ph)*.25:0));ctx.beginPath();ctx.moveTo(-s*.08,-s*.1);ctx.quadraticCurveTo(s*.08,s*.05,s*.12,s*.2);ctx.lineTo(s*.3,s*.22);ctx.quadraticCurveTo(s*.2,s*.06,s*.08,-s*.12);ctx.closePath();maFillLit(s*.1,s*.05,s*.2,maS(C,-10),CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();ctx.restore();
  ctx.restore();});

// Frostbeak Penguin: a fierce fighting penguin of the glacier. A sleek blue-black back and head, a bright white belly
// with a gold wash at the throat, a long sharp beak sheathed in ice like a spear point, a crest of stiff frosted
// feathers swept back like a helmet plume, red eyes; orange feet; it waddles with flippers out, and charges, beak
// down, flippers flared, when angry. Now and then it slides on its belly.
maLook('frostbeak',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,slide=mv&&((t*.2+ph)%1)<.35,wad=mv&&!slide?Math.sin(t*9+ph):Math.sin(t*1.5+ph)*.2,C='#22303e',CD='#060a10',lean=angry?.35:slide?1.35:0;
  maGround(s*(slide?1.1:.75));
  ctx.save();if(slide){ctx.translate(0,-s*.25);ctx.rotate(lean);ctx.translate(0,s*.25);}else{ctx.rotate(wad*.08+lean*.4);}
  // feet
  if(!slide)for(const [x,k] of [[-s*.12,1],[s*.08,0]]){const l=Math.max(0,wad*(k?1:-1))*s*.04;ctx.fillStyle=k?'#c8601a':'#f08a2a';ctx.beginPath();ctx.moveTo(x,-l);ctx.lineTo(x+s*.18,-l);ctx.lineTo(x+s*.15,-s*.05-l);ctx.lineTo(x,-s*.06-l);ctx.closePath();ctx.fill();ctx.strokeStyle='#5a2a08';ctx.lineWidth=s*.01;ctx.stroke();}
  const flip=(far)=>{const a=far?.2:-.3,f=angry?Math.sin(t*10+(far?1:0))*.4-.6:wad*.25;ctx.save();ctx.translate(far?s*.05:-s*.05,-s*.95);ctx.rotate(a+f+(far?-.2:0));ctx.beginPath();ctx.moveTo(-s*.06,0);ctx.quadraticCurveTo(-s*.12,s*.35,-s*.04,s*.55);ctx.quadraticCurveTo(s*.04,s*.35,s*.06,0);ctx.closePath();maFillLit(0,s*.25,s*.2,far?maS(C,-20):C,'#5a7088',CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();ctx.restore();};
  flip(true);
  // body
  const B=new Path2D();B.moveTo(-s*.25,-s*.08);B.bezierCurveTo(-s*.42,-s*.6,-s*.32,-s*1.35,s*.0,-s*1.45);B.bezierCurveTo(s*.25,-s*1.45,s*.32,-s*1.1,s*.3,-s*.7);B.bezierCurveTo(s*.32,-s*.35,s*.22,-s*.08,s*.0,-s*.05);B.closePath();
  maFillP(B,0,-s*.75,s*.6,C,'#5a7088',CD);ctx.save();ctx.clip(B);
  const W=new Path2D();W.moveTo(-s*.05,-s*.05);W.bezierCurveTo(-s*.15,-s*.5,-s*.05,-s*1.0,s*.12,-s*1.15);W.bezierCurveTo(s*.3,-s*1.05,s*.38,-s*.6,s*.25,-s*.2);W.closePath();maFillP(W,s*.12,-s*.6,s*.45,'#f4f6f8','#ffffff','#9aa8b8');
  const gg=ctx.createLinearGradient(0,-s*1.15,0,-s*.8);gg.addColorStop(0,'rgba(250,200,60,.85)');gg.addColorStop(1,'rgba(250,200,60,0)');ctx.fillStyle=gg;ctx.fillRect(-s*.1,-s*1.2,s*.5,s*.4);ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke(B);
  // head crest
  for(let i=0;i<5;i++){const a=-2.2-i*.18+Math.sin(t*2+i)*.04;ctx.save();ctx.translate(-s*.02,-s*1.4);ctx.rotate(a);ctx.beginPath();ctx.moveTo(0,-s*.02);ctx.lineTo(s*(.3-i*.03),0);ctx.lineTo(0,s*.03);ctx.closePath();ctx.fillStyle=i%2?'#c8e8f8':'#8ab8d8';ctx.fill();ctx.strokeStyle='#2a4a6a';ctx.lineWidth=s*.006;ctx.stroke();ctx.restore();}
  // eye and beak
  ctx.fillStyle='#fff';maE(s*.12,-s*1.28,s*.045,s*.04);ctx.fill();maEye(s*.13,-s*1.28,s*.028,'#d82a2a',t,{seed:ph,noWhite:true,every:4.2,lid:C});
  if(angry){ctx.strokeStyle='#e0f0ff';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(s*.06,-s*1.36);ctx.lineTo(s*.19,-s*1.32);ctx.stroke();}
  ctx.save();ctx.translate(s*.22,-s*1.22);ctx.rotate(angry?.25:.08);ctx.beginPath();ctx.moveTo(0,-s*.05);ctx.lineTo(s*.42,-s*.0);ctx.lineTo(0,s*.04);ctx.closePath();const bg=ctx.createLinearGradient(0,0,s*.42,0);bg.addColorStop(0,'#3a3a3a');bg.addColorStop(.45,'#f0a030');bg.addColorStop(.55,'#b8e8ff');bg.addColorStop(1,'#f0fcff');ctx.fillStyle=bg;ctx.fill();ctx.strokeStyle='#2a3a4a';ctx.lineWidth=s*.01;ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=s*.008;ctx.beginPath();ctx.moveTo(s*.22,-s*.02);ctx.lineTo(s*.38,-s*.005);ctx.stroke();ctx.restore();
  flip(false);
  ctx.restore();
  if(slide)for(let i=0;i<4;i++){const k=((t*2+i/4)%1);ctx.fillStyle=`rgba(240,250,255,${(.7*(1-k)).toFixed(3)})`;maE(-s*.6-k*s*.4,-s*.05-Math.sin(k*Math.PI)*s*.1,s*.04,s*.03);ctx.fill();}});

// Hrimfang the Glacier Wyrm: the ancient serpent-dragon of the glacier. A colossal coiled body of frost-blue scales,
// pale and plated underneath, rising out of a cracked ice floe; a ridge of tall ice-crystal spines down its back; small
// clawed forelegs; a long horned head with a jagged crown of ice horns, a beard of icicles, glowing white-blue eyes and
// a jaw of icy fangs; cold mist pours off it; it sways and rears, and breathes a freezing gale when angry.
maLook('hrimfang',1.3,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=t*(mv?3:1)+ph,C='#5aa0d0',CL='#d8f4ff',CD='#0a2236',op=ctx.globalCompositeOperation,glow=.6+.4*Math.sin(t*(angry?5:1.5)+ph),breath=angry?Math.max(0,Math.sin(t*1.8+ph)):0;
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*1.2,s*1.6,'#8ad8ff',.12+.08*glow);ctx.globalCompositeOperation=op;maGround(s*1.5);
  // ice floe
  ctx.beginPath();ctx.moveTo(-s*1.3,0);ctx.lineTo(-s*1.1,-s*.18);ctx.lineTo(-s*.3,-s*.25);ctx.lineTo(s*.6,-s*.2);ctx.lineTo(s*1.2,-s*.08);ctx.lineTo(s*1.25,s*.05);ctx.lineTo(-s*1.2,s*.08);ctx.closePath();maFillLit(0,-s*.1,s*1.2,'#c8e4f4','#ffffff','#5a8aaa');ctx.strokeStyle='#3a6a8a';ctx.lineWidth=s*.015;ctx.stroke();
  ctx.strokeStyle='rgba(60,110,150,.5)';ctx.lineWidth=s*.01;ctx.beginPath();ctx.moveTo(-s*.5,-s*.22);ctx.lineTo(-s*.4,-s*.05);ctx.lineTo(-s*.55,s*.05);ctx.moveTo(s*.5,-s*.18);ctx.lineTo(s*.6,-s*.02);ctx.stroke();
  // the body: a coil on the floe that rises into the neck
  const N=34,pts=[];for(let i=0;i<=N;i++){const u=i/N;let x,y;if(u<.45){const a=Math.PI*.15+u/.45*Math.PI*1.7;x=-s*.2+Math.cos(a)*s*.85;y=-s*.35+Math.sin(a)*s*.15;}else{const v=(u-.45)/.55;x=-s*.2+Math.cos(Math.PI*1.85)*s*.85*(1-v)+v*s*.1+Math.sin(v*Math.PI*1.6-w*.6)*s*.4*Math.sin(v*Math.PI)+v*v*s*.25;y=-s*.35-v*s*1.7+Math.sin(w*.8)*s*.06*v;}
    pts.push([x,y,s*(u<.08?.08+u*1.5:u<.9?.2-Math.max(0,u-.5)*.12:.15)]);}
  // spines first (behind)
  for(let i=4;i<N-2;i+=2){const [x,y,r]=pts[i],[x2,y2]=pts[i+1],a=Math.atan2(y2-y,x2-x)-Math.PI/2;const h=s*(.18+Math.sin(i/N*Math.PI)*.22);ctx.save();ctx.translate(x,y);ctx.rotate(a+Math.PI/2);maGem(0,-r*.6,h,s*.045,-.15,'#b8e8ff',t,i+ph);ctx.restore();}
  maTube(pts,C,CD,CL,true);
  ctx.save();ctx.strokeStyle='rgba(20,60,100,.35)';ctx.lineWidth=s*.012;for(let i=3;i<N;i++){const [x,y,r]=pts[i];ctx.beginPath();ctx.arc(x,y,r*.7,3.6,5.2);ctx.stroke();}ctx.restore();
  // forelegs
  const [fx,fy]=pts[Math.floor(N*.72)];for(const [k,far] of [[0,1],[1,0]]){const sw=Math.sin(t*1.5+k*2)*s*.05,c=far?maS(C,-35):C;maLeg(fx-s*.05+k*s*.1,fy,fx+s*.18+k*s*.08,fy+s*.12+sw,fx+s*.3+k*s*.08,fy+s*.05+sw,s*.07,c);for(let j=0;j<3;j++){ctx.strokeStyle='#e8f8ff';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(fx+s*(.3+k*.08),fy+s*.05+sw);ctx.lineTo(fx+s*(.37+k*.08),fy+s*(.02+j*.04)+sw);ctx.stroke();}}
  // head
  const [hx,hy]=pts[N],[px,py]=pts[N-3],a=Math.atan2(hy-py,hx-px)+1.35;ctx.save();ctx.translate(hx,hy);ctx.rotate(a);
  for(const [x,y,h,an] of [[-s*.2,-s*.12,s*.5,-1.3],[-s*.08,-s*.17,s*.42,-.95],[-s*.28,-s*.05,s*.35,-1.7]])maGem(x,y,h,s*.05,an,'#d8f6ff',t,x);
  const jaw=.1+breath*.35;ctx.save();ctx.rotate(jaw);ctx.beginPath();ctx.moveTo(-s*.2,s*.06);ctx.quadraticCurveTo(s*.2,s*.14,s*.55,s*.04);ctx.lineTo(s*.52,0);ctx.lineTo(-s*.15,s*.0);ctx.closePath();maFillLit(s*.2,s*.06,s*.3,maS(C,-10),CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  for(let i=0;i<5;i++){const x=s*(.08+i*.08);ctx.fillStyle='#f0fcff';ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+s*.015,-s*.06);ctx.lineTo(x+s*.03,0);ctx.fill();}
  for(let i=0;i<5;i++){const x=-s*.05+i*s*.08,l=s*(.1+(i%2)*.06);ctx.fillStyle='rgba(220,245,255,.9)';ctx.beginPath();ctx.moveTo(x,s*.08);ctx.lineTo(x+s*.02,s*.08+l);ctx.lineTo(x+s*.04,s*.08);ctx.fill();}ctx.restore();
  ctx.fillStyle='#0a1a28';ctx.beginPath();ctx.moveTo(-s*.1,0);ctx.lineTo(s*.55,0);ctx.lineTo(Math.cos(jaw)*s*.52,Math.sin(jaw)*s*.52);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(-s*.25,s*.06);ctx.bezierCurveTo(-s*.28,-s*.22,s*.2,-s*.22,s*.6,-s*.04);ctx.lineTo(s*.58,s*.02);ctx.lineTo(-s*.15,s*.04);ctx.closePath();maFillLit(s*.15,-s*.08,s*.35,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.018;ctx.stroke();
  ctx.strokeStyle='rgba(20,60,100,.35)';ctx.lineWidth=s*.012;for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(-s*.05+i*s*.12,-s*.06,s*.05,3.5,5.6);ctx.stroke();}
  for(let i=0;i<5;i++){const x=s*(.12+i*.08);ctx.fillStyle='#f0fcff';ctx.beginPath();ctx.moveTo(x,s*.02);ctx.lineTo(x+s*.015,s*.08);ctx.lineTo(x+s*.03,s*.02);ctx.fill();}
  ctx.fillStyle=CD;maE(s*.5,-s*.06,s*.018,s*.01);ctx.fill();
  ctx.globalCompositeOperation='lighter';maGlow(s*.12,-s*.1,s*.14,'#aef0ff',.6*glow+.3);ctx.globalCompositeOperation=op;ctx.fillStyle='#f4fdff';ctx.beginPath();ctx.moveTo(s*.06,-s*.1);ctx.quadraticCurveTo(s*.12,-s*.15,s*.19,-s*.11);ctx.quadraticCurveTo(s*.12,-s*.07,s*.06,-s*.1);ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(s*.03,-s*.15);ctx.lineTo(s*.2,-s*.14+(angry?s*.03:0));ctx.stroke();
  // breath
  if(breath>.1){for(let i=0;i<12;i++){const k=((t*1.6+i/12)%1),x=s*.6+k*s*1.4,y=s*.05+Math.sin(i*2.1)*k*s*.35,r=s*(.06+k*.2);ctx.fillStyle=`rgba(220,245,255,${(.7*breath*(1-k)).toFixed(3)})`;maE(x,y,r,r*.8);ctx.fill();if(i%3==0){ctx.strokeStyle=`rgba(255,255,255,${(.9*breath*(1-k)).toFixed(3)})`;ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(x-r*.5,y);ctx.lineTo(x+r*.5,y);ctx.moveTo(x,y-r*.5);ctx.lineTo(x,y+r*.5);ctx.stroke();}}}
  else{const k=((t*.5+ph)%1);ctx.fillStyle=`rgba(230,248,255,${(.5*(1-k)).toFixed(3)})`;maE(s*.62+k*s*.2,-k*s*.1,s*(.04+k*.1),s*(.03+k*.08));ctx.fill();}
  ctx.restore();
  // cold mist
  for(let i=0;i<5;i++){const k=((t*.15+i/5)%1);ctx.fillStyle=`rgba(230,245,255,${(.25*Math.sin(k*Math.PI)).toFixed(3)})`;maE(-s*1.1+k*s*2.2,-s*.15-Math.sin(i)*s*.05,s*.35,s*.1);ctx.fill();}});

/* =============== Sunken Grotto B3 =============== */

// Abyss Crab: a huge spider crab from the lightless bottom of the grotto. A heart-shaped carapace of dark violet-black
// covered in spikes and crusted with pale barnacles, lit by rows of glowing cyan spots; very long jointed legs in
// banded purple; one great spiked claw and a smaller one; eyes on stalks that glow; it picks its way along on its
// stilt legs, and raises its claws, its lights flaring, when angry.
maLook('abysscrab',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*9:0,bob=mv?Math.abs(Math.sin(w))*s*.04:0,C='#4a3868',CL='#9a80c8',CD='#0c0618',op=ctx.globalCompositeOperation,glow=.5+.5*Math.sin(t*(angry?6:2)+ph),R=seeded(141);
  maGround(s*1.2);
  const leg=(i,far)=>{const k=i<2?-1:1,j=i%2,hx=k*s*(.12+j*.14),p=w+i*1.6+(far?Math.PI:0),l=mv?Math.max(0,Math.cos(p))*s*.08:0,sw=mv?Math.sin(p)*s*.06:0,c=far?maS(C,-40):C,kx=hx+k*s*(.4+j*.08),fx=hx+k*s*(.55+j*.1)+sw;
    maLeg(hx,-s*.55,kx,-s*.95-l,fx,-l,s*.05,c);ctx.strokeStyle=far?'rgba(200,170,240,.25)':'rgba(220,200,255,.45)';ctx.lineWidth=s*.02;for(const u of [.3,.6]){ctx.beginPath();ctx.moveTo(kx+(fx-kx)*u-s*.02,-s*.95+(s*.95)*u);ctx.lineTo(kx+(fx-kx)*u+s*.02,-s*.95+(s*.95)*u);ctx.stroke();}};
  for(let i=0;i<4;i++)leg(i,true);
  ctx.save();ctx.translate(0,-bob);
  const claw=(big,far)=>{const sz=big?1:.65,sn=angry?Math.abs(Math.sin(t*(big?4:5)+ph)):.15+.1*Math.sin(t*1.3+ph),c=far?maS(C,-35):C;ctx.save();ctx.translate(s*(.3+(far?.08:0)),-s*.6);ctx.rotate(-.5-(angry?.5+Math.sin(t*3)*.2:0));
    maLeg(0,0,s*.25,-s*.2,s*.5*sz,-s*.05,s*.07,c);ctx.translate(s*.55*sz,-s*.05);
    ctx.beginPath();ctx.moveTo(-s*.06,-s*.1*sz);ctx.bezierCurveTo(s*.2*sz,-s*.22*sz,s*.42*sz,-s*.12*sz,s*.46*sz,-s*.02);ctx.lineTo(s*.06,0);ctx.lineTo(-s*.06,s*.1*sz);ctx.closePath();maFillLit(s*.15,-s*.06,s*.25*sz,c,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();
    for(let i=0;i<4;i++){const x=s*(.05+i*.09)*sz;ctx.fillStyle=maS(c,30);ctx.beginPath();ctx.moveTo(x,-s*.12*sz);ctx.lineTo(x+s*.02,-s*.19*sz);ctx.lineTo(x+s*.04,-s*.12*sz);ctx.fill();}
    ctx.save();ctx.rotate(sn*.55);ctx.beginPath();ctx.moveTo(s*.03,s*.01);ctx.quadraticCurveTo(s*.25*sz,s*.08*sz,s*.4*sz,s*.02);ctx.lineTo(s*.05,s*.09*sz);ctx.closePath();maFillLit(s*.18,s*.04,s*.15*sz,c,CL,CD);ctx.stroke();ctx.restore();ctx.restore();};
  claw(false,true);
  // carapace
  const B=new Path2D();B.moveTo(-s*.5,-s*.55);B.bezierCurveTo(-s*.55,-s*.95,-s*.15,-s*1.1,s*.1,-s*1.0);B.bezierCurveTo(s*.35,-s*.95,s*.45,-s*.7,s*.35,-s*.5);B.quadraticCurveTo(0,-s*.38,-s*.5,-s*.55);B.closePath();
  for(let i=0;i<9;i++){const a=-2.9+i*.33,x=-s*.05+Math.cos(a)*s*.48,y=-s*.7+Math.sin(a)*s*.32;maGem(x,y,s*(.1+(i%2)*.06),s*.03,a+Math.PI/2,'#6a5090',t,i);}
  maFillP(B,0,-s*.75,s*.55,C,CL,CD);ctx.save();ctx.clip(B);ctx.strokeStyle='rgba(10,5,20,.5)';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(-s*.25,-s*1.0);ctx.quadraticCurveTo(-s*.1,-s*.7,-s*.2,-s*.45);ctx.moveTo(s*.1,-s*1.0);ctx.quadraticCurveTo(s*.05,-s*.7,s*.15,-s*.45);ctx.stroke();
  for(let i=0;i<7;i++){const x=-s*.4+R()*s*.65,y=-s*(.5+R()*.4);maBody(x,y,s*.035,s*.03,'#c8c0b8',{edge:'#4a4440',lw:s*.006});}
  ctx.globalCompositeOperation='lighter';for(let i=0;i<12;i++){const x=-s*.42+(i%6)*s*.14,y=-s*(.62+Math.floor(i/6)*.16)-Math.sin(i%6)*s*.03;ctx.fillStyle=`rgba(80,230,255,${(.3+.6*glow*(.5+.5*Math.sin(t*3+i))).toFixed(3)})`;maE(x,y,s*.02,s*.02);ctx.fill();}ctx.globalCompositeOperation=op;ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(B);
  // eyes on stalks
  for(const [k,x] of [[0,s*.15],[1,s*.28]]){const sw=Math.sin(t*1.5+ph+k*2)*.2;ctx.save();ctx.translate(x,-s*.92);ctx.rotate(sw+.2);ctx.strokeStyle=k?C:maS(C,-35);ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-s*.18);ctx.stroke();ctx.globalCompositeOperation='lighter';maGlow(0,-s*.2,s*.08,'#6ae8ff',.6*glow+.2);ctx.globalCompositeOperation=op;maBody(0,-s*.2,s*.04,s*.04,'#a8f4ff',{lite:'#ffffff',lw:s*.006});ctx.fillStyle='#04202a';maE(s*.01,-s*.2,s*.015,s*.02);ctx.fill();ctx.restore();}
  claw(true,false);
  ctx.restore();
  for(let i=0;i<4;i++)leg(i,false);});

// Drowned Knight: a knight who sank with his ship and still stands guard down here. Plate armour green with verdigris
// and rust, crusted with barnacles and little shells, strands of kelp hanging off the pauldrons, a torn sea-soaked
// cloak; a closed great-helm with a dented visor, behind which two drowned teal lights glow; a notched rusty sword and
// a round shield with a faded crest; water drips from him and bubbles rise; he trudges, and raises his sword when angry.
maLook('drownedknight',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*4.5:0,bob=mv?Math.abs(Math.sin(w))*s*.04:0,A='#5a8070',AL='#a8c8b0',AD='#102018',RU='#8a5a30',op=ctx.globalCompositeOperation,glow=.6+.4*Math.sin(t*2+ph),R=seeded(142);
  maGround(s*1.0);
  const crust=(x,y,r)=>{maBody(x,y,r,r*.85,'#d8d0c0',{edge:'#4a4438',lw:r*.2});ctx.fillStyle='#4a4438';maE(x,y-r*.2,r*.3,r*.25);ctx.fill();};
  const leg=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.06:0,c=far?maS(A,-35):A;maLeg(x,-s*.6,x+sw*s*.06,-s*.3-l,x+sw*s*.12,-l-s*.05,s*.13,c);maBody(x+sw*s*.06,-s*.32-l,s*.08,s*.07,maS(c,10),{edge:AD,lw:s*.01});maBody(x+sw*s*.12+s*.05,-l-s*.05,s*.13,s*.06,maS(c,-15),{edge:AD,lw:s*.01});};
  // cloak behind
  ctx.beginPath();ctx.moveTo(-s*.25,-s*1.4);ctx.quadraticCurveTo(-s*.6,-s*.8,-s*.55+Math.sin(t*1.3)*s*.04,-s*.2);for(let i=0;i<6;i++)ctx.lineTo(-s*.55+i*s*.08+Math.sin(t*1.3+i)*s*.03,-s*(.15+(i%2)*.12));ctx.lineTo(-s*.05,-s*1.3);ctx.closePath();maFillLit(-s*.35,-s*.8,s*.5,'#2a4a5a','#4a7a8a','#081418');ctx.strokeStyle='#081418';ctx.lineWidth=s*.015;ctx.stroke();
  leg(-s*.15,Math.PI,true);
  // shield on the far arm
  ctx.save();ctx.translate(s*.05,-s*1.05-bob);ctx.rotate(angry?-.2:0);maBody(s*.3,0,s*.3,s*.32,'#4a6a60',{lite:'#8aa898',edge:AD,lw:s*.02});ctx.strokeStyle=RU;ctx.lineWidth=s*.04;ctx.beginPath();ctx.arc(s*.3,0,s*.26,0,7);ctx.stroke();ctx.fillStyle='rgba(180,160,90,.55)';ctx.beginPath();ctx.moveTo(s*.3,-s*.15);ctx.lineTo(s*.42,s*.02);ctx.lineTo(s*.3,s*.16);ctx.lineTo(s*.18,s*.02);ctx.closePath();ctx.fill();crust(s*.2,s*.15,s*.035);crust(s*.42,-s*.12,s*.03);ctx.restore();
  ctx.save();ctx.translate(0,-bob);
  // body armour
  const B=new Path2D();B.moveTo(-s*.32,-s*.6);B.lineTo(-s*.38,-s*1.25);B.quadraticCurveTo(0,-s*1.48,s*.38,-s*1.25);B.lineTo(s*.3,-s*.6);B.quadraticCurveTo(0,-s*.52,-s*.32,-s*.6);B.closePath();
  maFillP(B,0,-s*.95,s*.5,A,AL,AD);ctx.save();ctx.clip(B);ctx.strokeStyle='rgba(10,30,20,.5)';ctx.lineWidth=s*.015;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-s*.4,-s*(.68+i*.12));ctx.quadraticCurveTo(0,-s*(.62+i*.12),s*.4,-s*(.68+i*.12));ctx.stroke();}
  for(let i=0;i<9;i++){ctx.fillStyle=`rgba(${R()<.5?'140,80,40':'90,170,140'},.45)`;maE((R()-.5)*s*.6,-s*(.65+R()*.6),s*(.04+R()*.05),s*(.03+R()*.03));ctx.fill();}ctx.fillStyle='rgba(255,255,255,.25)';maE(-s*.15,-s*1.15,s*.08,s*.18,.2);ctx.fill();ctx.restore();ctx.strokeStyle=AD;ctx.lineWidth=s*.02;ctx.stroke(B);
  ctx.fillStyle='#4a3a28';ctx.fillRect(-s*.33,-s*.68,s*.64,s*.07);ctx.fillStyle='#a88a40';ctx.fillRect(-s*.04,-s*.69,s*.08,s*.09);
  for(const [x,y,r] of [[-s*.2,-s*.9,s*.035],[s*.1,-s*1.05,s*.03],[-s*.05,-s*.78,s*.025],[s*.2,-s*.8,s*.03]])crust(x,y,r);
  // pauldrons with kelp
  for(const [x,far] of [[-s*.3,1],[s*.3,0]]){maBody(x,-s*1.25,s*.18,s*.13,far?maS(A,-25):A,{lite:AL,edge:AD,lw:s*.015});for(let i=0;i<3;i++){ctx.strokeStyle=i%2?'#3a6a2a':'#4a7a32';ctx.lineWidth=s*.025;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-s*.1+i*s*.08,-s*1.2);ctx.quadraticCurveTo(x-s*.12+i*s*.08+Math.sin(t*2+i)*s*.04,-s*1.0,x-s*.08+i*s*.08+Math.sin(t*2+i+1)*s*.05,-s*(.8+i*.05));ctx.stroke();}}
  // helm
  const hx=s*.06,hy=-s*1.55;ctx.beginPath();ctx.moveTo(hx-s*.2,hy+s*.18);ctx.lineTo(hx-s*.21,hy-s*.1);ctx.quadraticCurveTo(hx,hy-s*.3,hx+s*.22,hy-s*.1);ctx.lineTo(hx+s*.22,hy+s*.18);ctx.quadraticCurveTo(hx,hy+s*.24,hx-s*.2,hy+s*.18);ctx.closePath();maFillLit(hx,hy-s*.02,s*.25,A,AL,AD);ctx.strokeStyle=AD;ctx.lineWidth=s*.02;ctx.stroke();
  ctx.fillStyle='#061010';ctx.fillRect(hx-s*.05,hy-s*.06,s*.27,s*.05);ctx.fillRect(hx+s*.1,hy-s*.06,s*.04,s*.2);
  for(const ex of [hx+s*.02,hx+s*.16]){ctx.globalCompositeOperation='lighter';maGlow(ex,hy-s*.035,s*.08,'#4ae8c8',.7*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#c8fff0';maE(ex,hy-s*.035,s*.025,s*.012);ctx.fill();}
  ctx.strokeStyle='rgba(10,30,20,.6)';ctx.lineWidth=s*.012;for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(hx+s*.12,hy+s*.1,s*.015,0,7);ctx.stroke();}crust(hx-s*.12,hy-s*.12,s*.03);
  ctx.fillStyle='#8a3a2a';ctx.beginPath();ctx.moveTo(hx-s*.02,hy-s*.26);ctx.quadraticCurveTo(hx-s*.3,hy-s*.4,hx-s*.4+Math.sin(t*1.5)*s*.04,hy-s*.15);ctx.quadraticCurveTo(hx-s*.2,hy-s*.25,hx+s*.02,hy-s*.2);ctx.fill();
  ctx.restore();
  leg(s*.15,0,false);
  // sword arm
  const sw=mv?Math.sin(w)*.2:Math.sin(t*1.1+ph)*.05,raise=angry?Math.max(0,Math.sin(t*3+ph))*1.6:0;ctx.save();ctx.translate(s*.3,-s*1.2-bob);ctx.rotate(.2+sw-raise);maLeg(0,0,s*.08,s*.28,s*.2,s*.48,s*.1,A);
  ctx.save();ctx.translate(s*.22,s*.5);ctx.rotate(-1.35);ctx.fillStyle='#3a2a18';ctx.fillRect(-s*.15,-s*.025,s*.16,s*.05);ctx.fillStyle=RU;ctx.fillRect(-s*.02,-s*.12,s*.04,s*.24);
  ctx.beginPath();ctx.moveTo(s*.02,-s*.045);ctx.lineTo(s*.78,-s*.03);ctx.lineTo(s*.86,0);ctx.lineTo(s*.78,s*.03);for(let i=0;i<4;i++){ctx.lineTo(s*(.65-i*.15),s*.045-(i%2)*s*.02);}ctx.lineTo(s*.02,s*.045);ctx.closePath();
  const bg=ctx.createLinearGradient(0,-s*.05,0,s*.05);bg.addColorStop(0,'#b8c0b8');bg.addColorStop(.5,'#7a8a80');bg.addColorStop(1,'#4a5048');ctx.fillStyle=bg;ctx.fill();ctx.strokeStyle='#1a2018';ctx.lineWidth=s*.01;ctx.stroke();
  ctx.fillStyle='rgba(140,80,40,.6)';for(let i=0;i<5;i++){maE(s*(.15+i*.13),(i%2?1:-1)*s*.015,s*.04,s*.015);ctx.fill();}ctx.restore();
  maBody(s*.22,s*.5,s*.07,s*.06,maS(A,-10),{edge:AD,lw:s*.01});ctx.restore();
  for(let i=0;i<3;i++){const k=((t*.8+i/3+ph*.1)%1);ctx.fillStyle=`rgba(150,220,240,${(.8*(1-k)).toFixed(3)})`;maE(-s*.15+i*s*.15,-s*.6+k*s*.6,s*.018,s*.025);ctx.fill();}
  for(let i=0;i<3;i++){const k=((t*.4+i/3+ph*.1)%1);ctx.strokeStyle=`rgba(200,240,255,${(.7*(1-k)).toFixed(3)})`;ctx.lineWidth=s*.008;maE(s*.1+Math.sin(i*2)*s*.1,-s*1.8-k*s*.5,s*.025,s*.025);ctx.stroke();}});

// Abyss Wisp: a soul-light from the very bottom of the deep, where no sun reaches. A cold indigo flame with a black
// heart, inside it a single great glowing eye that watches you; long ragged tendrils of dark light trailing below like
// the arms of a deep-sea jelly; small bright motes orbiting it; it drifts, the eye following you, and flares when angry.
maLook('abysswisp',.65,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.0+Math.sin(t*1.7+ph)*s*.1,op=ctx.globalCompositeOperation,glow=(.6+.4*Math.sin(t*(angry?7:2)+ph))*(angry?1.3:1);
  ctx.fillStyle='rgba(20,10,50,.2)';maE(0,0,s*.55,s*.13);ctx.fill();
  ctx.globalCompositeOperation='lighter';maGlow(0,fy,s*.95,'#6a6aff',.18*glow);ctx.globalCompositeOperation=op;
  ctx.save();ctx.translate(0,fy);
  // tendrils
  for(let i=0;i<7;i++){const x0=-s*.25+i*s*.08,len=s*(.6+(i%3)*.2);ctx.strokeStyle=`rgba(${i%2?'90,90,200':'60,50,150'},.7)`;ctx.lineWidth=s*(.05-(i%3)*.012);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,s*.15);for(let j=1;j<=8;j++){const u=j/8;ctx.lineTo(x0+Math.sin(t*2.5+i*1.3+u*5)*s*.1*u-(mv?u*s*.25:0),s*.15+u*len);}ctx.stroke();
    ctx.globalCompositeOperation='lighter';const u=1;ctx.fillStyle=`rgba(150,170,255,${(.5*glow).toFixed(3)})`;maE(x0+Math.sin(t*2.5+i*1.3+5)*s*.1-(mv?s*.25:0),s*.15+len,s*.025,s*.025);ctx.fill();ctx.globalCompositeOperation=op;}
  // flame body
  const F=new Path2D();F.moveTo(-s*.38,s*.15);for(let i=0;i<=10;i++){const u=i/10,a=Math.PI+u*Math.PI,fl=Math.sin(t*6+i*1.7)*s*.04,tip=(i%2?1:.75);F.lineTo(Math.cos(a)*s*.38*(1-u*0)+(u>.3&&u<.7?0:0),Math.sin(a)*s*(.5+fl/s)*tip-s*.05-(i===5?s*.2:0));}F.lineTo(s*.38,s*.15);F.quadraticCurveTo(0,s*.3,-s*.38,s*.15);F.closePath();
  const g=ctx.createRadialGradient(0,-s*.05,s*.02,0,-s*.05,s*.55);g.addColorStop(0,'#05040e');g.addColorStop(.45,'#1a1450');g.addColorStop(.8,'rgba(90,90,220,.85)');g.addColorStop(1,'rgba(150,160,255,.6)');ctx.fillStyle=g;ctx.fill(F);ctx.strokeStyle=`rgba(170,180,255,${(.5+.3*glow).toFixed(3)})`;ctx.lineWidth=s*.02;ctx.stroke(F);
  // the eye
  const lx=Math.sin(t*.7+ph)*s*.04,ly=Math.cos(t*.5+ph)*s*.02;ctx.globalCompositeOperation='lighter';maGlow(s*.05,-s*.05,s*.25,'#a0a8ff',.5*glow);ctx.globalCompositeOperation=op;
  ctx.fillStyle='#e8ecff';ctx.beginPath();ctx.ellipse(s*.05,-s*.05,s*.17,s*(angry?.08:.11),0,0,7);ctx.fill();ctx.strokeStyle='#2a2a6a';ctx.lineWidth=s*.012;ctx.stroke();
  ctx.save();ctx.beginPath();ctx.ellipse(s*.05,-s*.05,s*.17,s*(angry?.08:.11),0,0,7);ctx.clip();const ig=ctx.createRadialGradient(s*.08+lx,-s*.05+ly,0,s*.08+lx,-s*.05+ly,s*.09);ig.addColorStop(0,'#ffffff');ig.addColorStop(.3,angry?'#ff6ad8':'#8ae0ff');ig.addColorStop(1,'#2a3aa8');ctx.fillStyle=ig;maE(s*.08+lx,-s*.05+ly,s*.09,s*.09);ctx.fill();ctx.fillStyle='#05040e';maE(s*.08+lx,-s*.05+ly,s*.025,s*.06);ctx.fill();ctx.fillStyle='#fff';maE(s*.05+lx,-s*.08+ly,s*.018,s*.014);ctx.fill();ctx.restore();
  if(((t+ph)%5)<.12){ctx.fillStyle='#1a1450';ctx.beginPath();ctx.ellipse(s*.05,-s*.05,s*.18,s*.12,0,0,7);ctx.fill();}
  ctx.restore();
  ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const a=t*1.2+i*1.256,x=Math.cos(a)*s*.6,y=fy+Math.sin(a)*s*.25;ctx.fillStyle=`rgba(200,210,255,${(.4+.4*Math.sin(t*3+i)).toFixed(3)})`;maE(x,y,s*.025,s*.025);ctx.fill();}ctx.globalCompositeOperation=op;});

// Tide Leviathan: the great sea serpent that sleeps in the deepest grotto. Huge arching coils of deep sea-blue
// scales, pale aqua and plated underneath, rising out of churning water with frilled dorsal fins along them; a massive
// dragon-like head with fan-shaped ear fins, long trailing barbels, a coral-and-pearl crown, barnacles along its jaw,
// glowing sea-green eyes and rows of fangs; foam and spray around it; it rears and sways, and roars when angry.
maLook('leviathan',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=t*(mv?2.5:1)+ph,C='#2a7aa8',CL='#a8e8f8',CD='#06182a',op=ctx.globalCompositeOperation,glow=.6+.4*Math.sin(t*(angry?5:1.5)+ph),roar=angry?Math.max(0,Math.sin(t*1.6+ph)):0;
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*1.0,s*1.5,'#4ac8e8',.1+.08*glow);ctx.globalCompositeOperation=op;
  // water
  const wv=(y,a,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-s*1.35,y);for(let i=0;i<=20;i++){const x=-s*1.35+i*s*.135;ctx.lineTo(x,y+Math.sin(i*.9+t*2*a)*s*.04);}ctx.ellipse(0,y,s*1.35,s*.32,0,0,Math.PI);ctx.closePath();ctx.fill();};
  ctx.fillStyle='rgba(20,80,120,.8)';ctx.beginPath();ctx.ellipse(0,-s*.05,s*1.35,s*.32,0,0,7);ctx.fill();wv(-s*.12,1,'rgba(30,100,150,.75)');
  // the coils: an arch out of the water at the back, then the neck rising at the front
  const arch=(x0,x1,h,r,far)=>{const pts=[];for(let i=0;i<=14;i++){const u=i/14;pts.push([x0+(x1-x0)*u,-s*.05-Math.sin(u*Math.PI)*h+Math.sin(w+u*3)*s*.03,r]);}
    for(let i=2;i<13;i+=2){const [x,y]=pts[i];ctx.save();ctx.translate(x,y-r*.8);ctx.rotate(-.3);ctx.fillStyle=far?'rgba(60,140,180,.8)':'rgba(90,180,210,.85)';ctx.beginPath();ctx.moveTo(-s*.08,s*.05);ctx.lineTo(-s*.02,-s*(.18+Math.sin(i)*.03));ctx.lineTo(s*.08,s*.05);ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.008;ctx.stroke();ctx.restore();}
    maTube(pts,far?maS(C,-25):C,CD,far?null:CL,true);};
  arch(-s*1.25,-s*.55,s*.55,s*.15,true);
  const N=26,pts=[];for(let i=0;i<=N;i++){const u=i/N;const x=-s*.35+u*s*.75+Math.sin(u*Math.PI*1.2-w*.7)*s*.25*Math.sin(u*Math.PI);const y=-s*.02-u*s*1.6*(1-roar*.08)+Math.sin(w)*s*.05*u;pts.push([x,y,s*(.26-u*.08)]);}
  for(let i=3;i<N-2;i+=2){const [x,y,r]=pts[i],[x2,y2]=pts[i+1];const a=Math.atan2(y2-y,x2-x);ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle='rgba(90,180,210,.85)';ctx.beginPath();ctx.moveTo(-s*.06,-r*.7);ctx.lineTo(s*.02,-r-s*.16-Math.sin(i+t*3)*s*.02);ctx.lineTo(s*.08,-r*.7);ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.008;ctx.stroke();ctx.restore();}
  maTube(pts,C,CD,CL,true);
  ctx.save();ctx.strokeStyle='rgba(5,30,50,.35)';ctx.lineWidth=s*.012;for(let i=2;i<N;i++){const [x,y,r]=pts[i];ctx.beginPath();ctx.arc(x-r*.2,y,r*.6,2.4,4.2);ctx.stroke();}ctx.restore();
  // head
  const [hx,hy]=pts[N],[px,py]=pts[N-3],a=Math.atan2(hy-py,hx-px)+1.4;ctx.save();ctx.translate(hx,hy);ctx.rotate(a);
  // ear fins
  for(const [k,far] of [[0,1],[1,0]]){ctx.save();ctx.translate(-s*.12+k*s*.05,-s*.08);ctx.rotate(-2.2+k*.3+Math.sin(t*2+k)*.1);ctx.beginPath();ctx.moveTo(0,0);for(let i=0;i<=5;i++){const aa=-.6+i*.24;ctx.lineTo(Math.cos(aa)*s*.38,Math.sin(aa)*s*.38);}ctx.closePath();ctx.fillStyle=far?'rgba(60,150,190,.8)':'rgba(120,210,235,.85)';ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.01;ctx.stroke();ctx.lineWidth=s*.006;for(let i=0;i<=5;i++){const aa=-.6+i*.24;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(aa)*s*.36,Math.sin(aa)*s*.36);ctx.stroke();}ctx.restore();}
  const jaw=.12+roar*.4;ctx.save();ctx.rotate(jaw);ctx.beginPath();ctx.moveTo(-s*.2,s*.08);ctx.quadraticCurveTo(s*.25,s*.16,s*.62,s*.05);ctx.lineTo(s*.6,0);ctx.lineTo(-s*.15,0);ctx.closePath();maFillLit(s*.2,s*.06,s*.35,'#4a9ac0',CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  for(let i=0;i<6;i++){const x=s*(.06+i*.09);ctx.fillStyle='#f4fcff';ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+s*.018,-s*.07);ctx.lineTo(x+s*.036,0);ctx.fill();}for(const x of [s*.1,s*.3])maBody(x,s*.1,s*.03,s*.025,'#d8d0c0',{edge:'#4a4438',lw:s*.006});ctx.restore();
  ctx.fillStyle='#041420';ctx.beginPath();ctx.moveTo(-s*.12,0);ctx.lineTo(s*.62,0);ctx.lineTo(Math.cos(jaw)*s*.6,Math.sin(jaw)*s*.6);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(-s*.28,s*.08);ctx.bezierCurveTo(-s*.3,-s*.28,s*.25,-s*.26,s*.68,-s*.05);ctx.lineTo(s*.66,s*.02);ctx.lineTo(-s*.18,s*.05);ctx.closePath();maFillLit(s*.15,-s*.1,s*.4,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();
  ctx.save();ctx.strokeStyle='rgba(5,30,50,.35)';ctx.lineWidth=s*.012;for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(-s*.1+i*s*.13,-s*.08,s*.05,3.5,5.6);ctx.stroke();}ctx.restore();
  for(let i=0;i<6;i++){const x=s*(.12+i*.085);ctx.fillStyle='#f4fcff';ctx.beginPath();ctx.moveTo(x,s*.02);ctx.lineTo(x+s*.018,s*.09);ctx.lineTo(x+s*.036,s*.02);ctx.fill();}
  ctx.fillStyle=CD;maE(s*.58,-s*.07,s*.02,s*.012);ctx.fill();
  ctx.globalCompositeOperation='lighter';maGlow(s*.18,-s*.13,s*.15,'#6affc8',.6*glow+.2);ctx.globalCompositeOperation=op;ctx.fillStyle='#d8fff0';ctx.beginPath();ctx.moveTo(s*.1,-s*.13);ctx.quadraticCurveTo(s*.18,-s*.19,s*.27,-s*.14);ctx.quadraticCurveTo(s*.18,-s*.09,s*.1,-s*.13);ctx.fill();ctx.fillStyle='#04201a';maE(s*.19,-s*.135,s*.012,s*.025);ctx.fill();
  ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(s*.06,-s*.2);ctx.lineTo(s*.3,-s*.17+(angry?s*.04:0));ctx.stroke();
  // barbels
  for(const [k,c] of [[0,'rgba(90,170,200,.9)'],[1,'rgba(150,220,240,.9)']]){ctx.strokeStyle=c;ctx.lineWidth=s*.02;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(s*.45,s*.03);for(let i=1;i<=8;i++){const u=i/8;ctx.lineTo(s*.45-u*s*.3+Math.sin(t*2+u*5+k)*s*.06*u,s*.03+u*s*(.4+k*.1));}ctx.stroke();}
  // crown of coral and pearls
  for(const [x,h,col,an] of [[-s*.15,s*.3,'#e87a9a',-.5],[-s*.02,s*.38,'#f0c040',-.25],[s*.12,s*.3,'#e87a9a',-.05]]){ctx.save();ctx.translate(x,-s*.18);ctx.rotate(an);ctx.strokeStyle=maS(col,-40);ctx.lineCap='round';ctx.lineWidth=s*.06;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h);ctx.moveTo(0,-h*.5);ctx.lineTo(-h*.3,-h*.8);ctx.moveTo(0,-h*.6);ctx.lineTo(h*.3,-h*.9);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=s*.04;ctx.stroke();maBody(0,-h,s*.04,s*.04,'#f8f4ff',{lite:'#ffffff',edge:'#8a8098',lw:s*.006});ctx.restore();}
  if(roar>.2){for(let i=0;i<6;i++){const k=((t*1.5+i/6)%1),x=s*.65+k*s*1.0,y=Math.sin(i*2.3)*k*s*.3;ctx.fillStyle=`rgba(200,240,255,${(.6*roar*(1-k)).toFixed(3)})`;maE(x,y,s*(.05+k*.15),s*(.04+k*.12));ctx.fill();}}
  ctx.restore();
  wv(-s*.03,1.3,'rgba(40,130,180,.8)');
  // foam
  for(const x of [-s*1.25,-s*.55,-s*.35,s*.4]){for(let i=0;i<4;i++){const k=((t*.8+i/4+x)%1);ctx.fillStyle=`rgba(240,252,255,${(.8*(1-k)).toFixed(3)})`;maE(x+(i-1.5)*s*.07,-s*.07-k*s*.12,s*(.04+k*.03),s*(.03+k*.02));ctx.fill();}}});

/* =============== Duskwood =============== */

// Gloam Stag: a stag of the twilight wood, its coat the colour of the sky after sunset. A slender deer with a deep
// violet-indigo coat dusted with tiny glinting stars, a pale lilac throat and belly, a white tail flash; great branching
// antlers of pale silver-lilac with small fireflies of light clinging to the tines; dark liquid eyes with a soft glow,
// a velvet muzzle; slim legs with dark hooves trailing mist; it bounds lightly, and lowers its antlers when angry.
maLook('gloamstag',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*8:0,bob=mv?Math.abs(Math.sin(run))*s*.1:0,C='#4a3a7a',CL='#a898d8',CD='#0e0820',op=ctx.globalCompositeOperation,R=seeded(175);
  maGround(s*1.05);
  const leg=(hx,p,front,far)=>{const sw=mv?Math.sin(run+p):Math.sin(t*.5+ph)*.03,c=far?maS(C,-35):C,fx=hx+sw*s*.3,fy=-(mv?Math.max(0,Math.cos(run+p))*s*.15:0);
    if(front)maLeg(hx,-s*.75,hx+s*.03+sw*s*.1,-s*.4+fy*.5,fx,fy,s*.055,c);else{maBody(hx,-s*.8,s*.16,s*.2,c,{lite:far?c:CL,edge:CD,lw:s*.01});maLeg(hx+s*.04,-s*.68,hx-s*.12+sw*s*.1,-s*.38+fy*.5,fx-s*.02,fy,s*.055,c);}
    ctx.fillStyle='#1a1018';ctx.beginPath();ctx.moveTo(fx-s*.04,fy);ctx.lineTo(fx+s*.05,fy);ctx.lineTo(fx+s*.03,fy-s*.06);ctx.lineTo(fx-s*.03,fy-s*.06);ctx.closePath();ctx.fill();
    if(mv){ctx.fillStyle='rgba(200,180,255,.25)';maE(fx-s*.1,fy-s*.03,s*.08,s*.03);ctx.fill();}};
  leg(-s*.42,Math.PI,false,true);leg(s*.38,0,true,true);
  ctx.save();ctx.translate(0,-bob);
  // tail
  ctx.save();ctx.translate(-s*.58,-s*.98);ctx.rotate(-.6+Math.sin(t*3+ph)*.15);maBody(-s*.05,0,s*.08,s*.05,'#f4f0ff',{edge:CD,lw:s*.01});ctx.restore();
  // body
  const B=new Path2D();B.moveTo(-s*.6,-s*.95);B.bezierCurveTo(-s*.62,-s*1.15,s*.25,-s*1.18,s*.45,-s*1.05);B.bezierCurveTo(s*.58,-s*.95,s*.52,-s*.72,s*.35,-s*.7);B.bezierCurveTo(0,-s*.66,-s*.4,-s*.66,-s*.55,-s*.72);B.quadraticCurveTo(-s*.66,-s*.8,-s*.6,-s*.95);B.closePath();
  maFillP(B,0,-s*.9,s*.6,C,CL,CD);ctx.save();ctx.clip(B);ctx.fillStyle='rgba(200,180,240,.5)';maE(0,-s*.68,s*.55,s*.08);ctx.fill();ctx.globalCompositeOperation='lighter';for(let i=0;i<16;i++){const x=-s*.55+R()*s*1.0,y=-s*(.8+R()*.3),tw=.3+.7*Math.max(0,Math.sin(t*2+i*2.3));ctx.fillStyle=`rgba(230,220,255,${(.6*tw).toFixed(3)})`;maE(x,y,s*.012,s*.012);ctx.fill();}ctx.globalCompositeOperation=op;maStrands(0,-s*.9,s*.6,s*.2,C,50,s*.05,175);ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.018;ctx.stroke(B);
  // neck and head
  const lower=angry?.5+Math.sin(t*4)*.08:Math.sin(t*.7+ph)*.05;ctx.save();ctx.translate(s*.4,-s*1.0);ctx.rotate(lower);
  ctx.beginPath();ctx.moveTo(-s*.12,s*.05);ctx.quadraticCurveTo(-s*.05,-s*.35,s*.05,-s*.5);ctx.lineTo(s*.2,-s*.45);ctx.quadraticCurveTo(s*.15,-s*.15,s*.12,s*.08);ctx.closePath();maFillLit(0,-s*.2,s*.3,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();ctx.fillStyle='rgba(220,210,250,.6)';maE(s*.1,-s*.15,s*.05,s*.15,-.2);ctx.fill();
  const hx=s*.14,hy=-s*.55;
  // antlers
  const antler=(k)=>{ctx.save();ctx.translate(hx-s*.04+k*s*.05,hy-s*.1);ctx.rotate(-.5+k*.25);ctx.strokeStyle=k?'#d8d0f0':'#a898c8';ctx.lineCap='round';ctx.lineWidth=s*.035;const T=[[0,0,0,-s*.55],[0,-s*.15,-s*.2,-s*.3],[0,-s*.3,s*.18,-s*.45],[0,-s*.42,-s*.15,-s*.62],[0,-s*.55,s*.08,-s*.72],[-s*.2,-s*.3,-s*.32,-s*.38],[s*.18,-s*.45,s*.3,-s*.48]];
    ctx.beginPath();for(const [a,b,c2,d] of T){ctx.moveTo(a,b);ctx.lineTo(c2,d);}ctx.stroke();ctx.lineWidth=s*.02;ctx.strokeStyle='rgba(255,255,255,.5)';ctx.stroke();
    ctx.globalCompositeOperation='lighter';for(let i=0;i<T.length;i++){const [,,c2,d]=T[i],tw=Math.max(0,Math.sin(t*2.5+i*1.7+k*3));maGlow(c2,d,s*.07,'#e0d0ff',.3+.5*tw);}ctx.globalCompositeOperation=op;ctx.restore();};
  antler(0);
  ctx.beginPath();ctx.moveTo(hx-s*.12,hy-s*.05);ctx.quadraticCurveTo(hx,hy-s*.14,hx+s*.12,hy-s*.06);ctx.lineTo(hx+s*.3,hy+s*.04);ctx.quadraticCurveTo(hx+s*.32,hy+s*.1,hx+s*.26,hy+s*.11);ctx.lineTo(hx+s*.05,hy+s*.12);ctx.quadraticCurveTo(hx-s*.12,hy+s*.1,hx-s*.12,hy-s*.05);ctx.closePath();maFillLit(hx+s*.05,hy,s*.2,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
  ctx.fillStyle='#d8c8f0';maE(hx+s*.25,hy+s*.08,s*.05,s*.035);ctx.fill();ctx.fillStyle='#1a1018';maE(hx+s*.29,hy+s*.05,s*.015,s*.012);ctx.fill();
  ctx.beginPath();ctx.moveTo(hx-s*.06,hy-s*.06);ctx.lineTo(hx-s*.22,hy-s*.16);ctx.lineTo(hx-s*.08,hy+s*.0);ctx.closePath();maFillLit(hx-s*.12,hy-s*.08,s*.08,C,CL,CD);ctx.stroke();
  ctx.globalCompositeOperation='lighter';maGlow(hx+s*.07,hy-s*.01,s*.06,'#c8b0ff',.5);ctx.globalCompositeOperation=op;maEye(hx+s*.07,hy-s*.01,s*.03,'#2a1a4a',t,{seed:ph,every:5,lid:C});
  antler(1);
  ctx.restore();
  ctx.restore();
  leg(-s*.35,0,false,false);leg(s*.45,Math.PI,true,false);});

// Dusk Weaver: a great spider of the twilight wood. A bulbous velvety abdomen of deep plum-black with a glowing
// violet rune pattern on its back, a smaller banded head-body with a cluster of eight shining violet eyes and curved
// fangs dripping venom; eight long jointed hairy legs; it hangs from a single silver thread down from the canopy or
// stalks along, and rears up showing its fangs when angry.
maLook('duskweaver',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*10:0,rear=angry?.25+.08*Math.sin(t*4):0,C='#3a2a54',CL='#8a70b8',CD='#08040e',op=ctx.globalCompositeOperation,glow=.55+.45*Math.sin(t*(angry?6:1.8)+ph);
  maGround(s*1.2);
  // silk thread up into the canopy
  ctx.strokeStyle='rgba(230,225,255,.5)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(-s*.4,-s*.75);ctx.lineTo(-s*.45,-s*3.0);ctx.stroke();
  const leg=(i,far)=>{const k=i<2?-1:1,j=i%2,hx=k*s*(.04+j*.08),p=w+i*1.7+(far?Math.PI:0),l=mv?Math.max(0,Math.cos(p))*s*.1:0,sw=mv?Math.sin(p)*s*.08:0,c=far?maS(C,-30):C,kx=hx+k*s*(.38+j*.15),ky=-s*(1.0+j*.1)-l,fx=hx+k*s*(.62+j*.22)+sw;
    ctx.lineCap='round';ctx.strokeStyle=CD;ctx.lineWidth=s*.08;ctx.beginPath();ctx.moveTo(hx,-s*.6);ctx.lineTo(kx,ky);ctx.lineTo(fx,-l);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.055;ctx.stroke();
    ctx.strokeStyle='rgba(170,140,220,.5)';ctx.lineWidth=s*.012;for(let u=.2;u<1;u+=.2){const x=kx+(fx-kx)*u,y=ky+(-l-ky)*u;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+k*s*.04,y-s*.03);ctx.stroke();}maBody(kx,ky,s*.04,s*.04,maS(c,10),{lw:s*.006});};
  for(let i=0;i<4;i++)leg(i,true);
  ctx.save();ctx.translate(0,-s*.6);ctx.rotate(-rear);ctx.translate(0,s*.6);
  // abdomen
  const ax=-s*.38,ay=-s*.85;maBody(ax,ay,s*.42,s*.36,C,{lite:CL,edge:CD,lw:s*.02});ctx.save();ctx.beginPath();ctx.ellipse(ax,ay,s*.42,s*.36,0,0,7);ctx.clip();maStrands(ax,ay,s*.42,s*.36,C,60,s*.05,176);
  ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(190,120,255,${(.4+.5*glow).toFixed(3)})`;ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(ax,ay-s*.28);ctx.lineTo(ax-s*.12,ay-s*.08);ctx.lineTo(ax,ay+s*.15);ctx.lineTo(ax+s*.12,ay-s*.08);ctx.closePath();ctx.moveTo(ax-s*.25,ay-s*.1);ctx.lineTo(ax-s*.12,ay-s*.08);ctx.moveTo(ax+s*.25,ay-s*.1);ctx.lineTo(ax+s*.12,ay-s*.08);ctx.moveTo(ax,ay+s*.15);ctx.lineTo(ax,ay+s*.28);ctx.stroke();maGlow(ax,ay-s*.05,s*.2,'#b070ff',.25*glow);ctx.globalCompositeOperation=op;ctx.restore();
  // cephalothorax and head
  maBody(s*.08,-s*.68,s*.24,s*.18,C,{lite:CL,edge:CD,lw:s*.018});ctx.strokeStyle='rgba(150,120,200,.5)';ctx.lineWidth=s*.012;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(s*.08,-s*.68,s*(.08+i*.05),3.6,5.8);ctx.stroke();}
  maBody(s*.3,-s*.66,s*.14,s*.13,maS(C,5),{lite:CL,edge:CD,lw:s*.015});
  ctx.globalCompositeOperation='lighter';maGlow(s*.36,-s*.7,s*.12,'#c080ff',.5*glow);ctx.globalCompositeOperation=op;
  for(const [x,y,r] of [[s*.36,-s*.72,s*.032],[s*.29,-s*.73,s*.03],[s*.4,-s*.66,s*.022],[s*.33,-s*.79,s*.02],[s*.25,-s*.78,s*.018],[s*.41,-s*.76,s*.018],[s*.22,-s*.68,s*.015],[s*.43,-s*.71,s*.015]]){ctx.fillStyle='#2a0a3a';maE(x,y,r,r);ctx.fill();ctx.fillStyle='#d8a8ff';maE(x-r*.3,y-r*.3,r*.4,r*.4);ctx.fill();}
  // fangs and palps
  const fo=angry?Math.abs(Math.sin(t*6))*.3:0;for(const [k,c] of [[0,maS(C,-20)],[1,C]]){ctx.save();ctx.translate(s*(.36+k*.05),-s*.58);ctx.rotate(.2+(k?fo:-fo));ctx.strokeStyle=c;ctx.lineWidth=s*.05;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.06,s*.08);ctx.stroke();ctx.fillStyle='#e8e0d0';ctx.beginPath();ctx.moveTo(s*.04,s*.08);ctx.quadraticCurveTo(s*.1,s*.14,s*.06,s*.2);ctx.lineTo(s*.07,s*.1);ctx.closePath();ctx.fill();ctx.restore();}
  if(((t*.5+ph)%1)<.5){ctx.fillStyle='rgba(140,240,100,.8)';maE(s*.44,-s*.4+((t*.5+ph)%1)*s*.2,s*.012,s*.018);ctx.fill();}
  for(const k of [0,1]){ctx.strokeStyle=k?C:maS(C,-25);ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(s*.38,-s*.62);ctx.quadraticCurveTo(s*(.52+k*.05),-s*.7,s*(.55+k*.06),-s*.52+Math.sin(t*3+k)*s*.03);ctx.stroke();}
  ctx.restore();
  for(let i=0;i<4;i++)leg(i,false);});

// Nightbloom Dryad: the spirit of a night-flowering tree. A slender figure of smooth dark bark with a glow of violet
// sap in its seams, long hair of hanging vines heavy with luminous lilac nightbloom flowers, a calm face of pale wood
// with glowing lilac eyes, branch-arms with leafy fingers, and instead of legs a skirt of roots that curls and drifts
// above the ground; petals and pollen lights fall from her; she floats, and her flowers blaze when angry.
maLook('nightdryad',.7,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*.25+Math.sin(t*1.4+ph)*s*.06,sway=Math.sin(t*1.1+ph)*.04,C='#4a3428',CL='#9a7a5a',CD='#140a06',op=ctx.globalCompositeOperation,glow=(.6+.4*Math.sin(t*2+ph))*(angry?1.4:1),R=seeded(177);
  maGround(s*.75);
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*1.2,s*1.0,'#b070ff',.12*glow);ctx.globalCompositeOperation=op;
  ctx.save();ctx.translate(0,fy);ctx.rotate(sway);
  // root skirt
  for(let i=0;i<9;i++){const x0=-s*.2+i*s*.05,len=s*(.45+(i%3)*.1);ctx.strokeStyle=i%2?maS(C,-15):C;ctx.lineWidth=s*(.06-(i%3)*.012);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,-s*.55);ctx.bezierCurveTo(x0+(i-4)*s*.04,-s*.3,x0+(i-4)*s*.08+Math.sin(t*1.5+i)*s*.05,-s*.15,x0+(i-4)*s*.1+Math.sin(t*1.5+i+1)*s*.06,-s*.55+len);ctx.stroke();}
  // vine hair behind
  const hx=s*.04,hy=-s*1.45;for(let i=0;i<6;i++){const x0=hx-s*.15+i*s*.03,len=s*(.7+(i%2)*.2);ctx.strokeStyle=i%2?'#2a5a2a':'#3a6a2a';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(x0,hy-s*.1);for(let j=1;j<=6;j++){const u=j/6;ctx.lineTo(x0-u*s*.2+Math.sin(t*1.5+u*4+i)*s*.04,hy-s*.1+u*len);}ctx.stroke();
    for(let j=2;j<=6;j+=2){const u=j/6,x=x0-u*s*.2+Math.sin(t*1.5+u*4+i)*s*.04,y=hy-s*.1+u*len;ctx.globalCompositeOperation='lighter';maGlow(x,y,s*.06,'#d090ff',.3*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#e0b8ff';for(let p=0;p<5;p++){const a=p*1.256;maE(x+Math.cos(a)*s*.02,y+Math.sin(a)*s*.02,s*.018,s*.012,a);ctx.fill();}ctx.fillStyle='#fff0a0';maE(x,y,s*.008,s*.008);ctx.fill();}}
  // body
  const B=new Path2D();B.moveTo(-s*.18,-s*.5);B.quadraticCurveTo(-s*.16,-s*.85,-s*.1,-s*1.05);B.quadraticCurveTo(-s*.15,-s*1.2,-s*.08,-s*1.3);B.lineTo(s*.12,-s*1.3);B.quadraticCurveTo(s*.16,-s*1.15,s*.1,-s*1.05);B.quadraticCurveTo(s*.18,-s*.8,s*.18,-s*.5);B.quadraticCurveTo(0,-s*.45,-s*.18,-s*.5);B.closePath();
  maFillP(B,0,-s*.9,s*.4,C,CL,CD);ctx.save();ctx.clip(B);ctx.strokeStyle='rgba(20,10,4,.5)';ctx.lineWidth=s*.012;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-s*.15+i*s*.07,-s*.5);ctx.quadraticCurveTo(-s*.12+i*s*.06,-s*.9,-s*.08+i*s*.04,-s*1.3);ctx.stroke();}
  ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(190,120,255,${(.3+.4*glow).toFixed(3)})`;ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(0,-s*.55);ctx.quadraticCurveTo(-s*.04,-s*.8,s*.02,-s*1.05);ctx.lineTo(-s*.05,-s*1.2);ctx.moveTo(s*.02,-s*.8);ctx.lineTo(s*.1,-s*.9);ctx.stroke();ctx.globalCompositeOperation=op;ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke(B);
  // arms
  const arm=(far)=>{const k=far?-1:1,sw=angry?Math.sin(t*3+k)*.4-.6:Math.sin(t*1.2+ph+k)*.12;ctx.save();ctx.translate(k*s*.08,-s*1.2);ctx.rotate(k*.35+sw*(far?.5:1));ctx.strokeStyle=CD;ctx.lineWidth=s*.06;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(k*s*.12,s*.25,k*s*.08,s*.5);ctx.stroke();ctx.strokeStyle=far?maS(C,-20):C;ctx.lineWidth=s*.04;ctx.stroke();
    ctx.lineWidth=s*.02;for(const a of [-.5,0,.5]){ctx.beginPath();ctx.moveTo(k*s*.08,s*.5);ctx.lineTo(k*s*.08+Math.sin(a)*s*.1,s*.5+Math.cos(a)*s*.12);ctx.stroke();maLeaf(k*s*.08+Math.sin(a)*s*.1,s*.5+Math.cos(a)*s*.12,s*.08,s*.03,1.57-a,'#4a8a3a');}ctx.restore();};
  arm(true);
  // head and face
  maBody(hx,hy,s*.17,s*.2,'#c8a888',{lite:'#f0dcc0',edge:'#4a3020',lw:s*.012});ctx.strokeStyle='rgba(90,60,30,.4)';ctx.lineWidth=s*.008;ctx.beginPath();ctx.moveTo(hx-s*.1,hy+s*.05);ctx.quadraticCurveTo(hx-s*.05,hy+s*.12,hx-s*.02,hy+s*.15);ctx.stroke();
  for(const ex of [hx+s*.0,hx+s*.09]){ctx.globalCompositeOperation='lighter';maGlow(ex,hy-s*.01,s*.06,'#d090ff',.6*glow);ctx.globalCompositeOperation=op;ctx.fillStyle=angry?'#ffffff':'#e8c8ff';maE(ex,hy-s*.01,s*.022,angry?s*.012:s*.018);ctx.fill();}
  ctx.strokeStyle='#5a3020';ctx.lineWidth=s*.01;ctx.beginPath();ctx.arc(hx+s*.05,hy+s*.06,s*.025,angry?3.6:.4,angry?5.8:2.7);ctx.stroke();
  // crown of flowers
  for(let i=0;i<7;i++){const a=-2.8+i*.38,x=hx+Math.cos(a)*s*.15,y=hy-s*.03+Math.sin(a)*s*.16,r=s*(.05+(i%2)*.015);ctx.globalCompositeOperation='lighter';maGlow(x,y,r*2,'#d090ff',.35*glow);ctx.globalCompositeOperation=op;
    for(let p=0;p<5;p++){const pa=p*1.256+t*.2;ctx.fillStyle=i%2?'#d8a8ff':'#b880f0';maE(x+Math.cos(pa)*r*.6,y+Math.sin(pa)*r*.6,r*.55,r*.35,pa);ctx.fill();}ctx.fillStyle='#fff0a0';maE(x,y,r*.25,r*.25);ctx.fill();}
  arm(false);
  ctx.restore();
  // falling petals
  for(let i=0;i<6;i++){const k=((t*.25+i/6+ph*.1)%1),x=-s*.4+R()*s*.8+Math.sin(k*8+i)*s*.08,y=-s*1.5+k*s*1.5;ctx.fillStyle=`rgba(220,180,255,${(.8*Math.sin(k*Math.PI)).toFixed(3)})`;maE(x,y,s*.02,s*.012,k*9);ctx.fill();}});

// Duskfang Panther: the hunter of the twilight wood, a shadow with eyes. A long, low, muscular big cat with a sleek
// coat of blue-black that shows faint violet rosettes in the light, a rim of purple sheen along its back; a broad head
// with small round ears, burning violet eyes, long white sabre fangs; a long whipping tail; wisps of shadow trail from
// it as it moves; it slinks, then sprints, and snarls with ears back when angry.
maLook('duskpanther',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*10:0,bob=mv?Math.abs(Math.sin(run))*s*.06:0,stretch=mv?Math.sin(run)*.06:0,C='#2a2238',CL='#7a6aa8',CD='#06040a',op=ctx.globalCompositeOperation,R=seeded(178);
  maGround(s*1.2);
  if(mv)for(let i=0;i<5;i++){const k=((t*1.5+i/5)%1);ctx.fillStyle=`rgba(60,30,90,${(.35*(1-k)).toFixed(3)})`;maE(-s*.6-k*s*.6,-s*.6+Math.sin(i*2)*s*.15,s*(.1+k*.12),s*(.06+k*.06));ctx.fill();}
  const leg=(hx,p,front,far)=>{const sw=mv?Math.sin(run+p):Math.sin(t*.5+ph)*.03,c=far?maS(C,-10):C,fx=hx+sw*s*.32,fy=-(mv?Math.max(0,Math.cos(run+p))*s*.12:0);
    if(front)maLeg(hx,-s*.55,hx-s*.02+sw*s*.1,-s*.28,fx,fy,s*.1,c);else{maBody(hx,-s*.6,s*.18,s*.2,c,{lite:far?c:CL,edge:CD,lw:s*.012});maLeg(hx+s*.05,-s*.5,hx-s*.1+sw*s*.1,-s*.24,fx,fy,s*.085,c);}
    maBody(fx+s*.05,fy-s*.04,s*.1,s*.05,maS(c,5),{edge:CD,lw:s*.01});};
  leg(-s*.55,Math.PI,false,true);leg(s*.4,0,true,true);
  ctx.save();ctx.translate(0,-bob);
  // tail
  const tp=[];for(let i=0;i<=12;i++){const u=i/12;tp.push([-s*.72-u*s*.6,-s*.68+u*s*.1-Math.sin(u*Math.PI)*s*.25+Math.sin(t*(angry?6:2)+u*4+ph)*s*.1*u,s*(.06-u*.025)]);}maTube(tp,C,CD,null,false);
  // body
  const B=new Path2D();B.moveTo(-s*.78,-s*.62);B.bezierCurveTo(-s*.8,-s*.92,s*.3,-s*(.95+stretch),s*.5,-s*.78);B.bezierCurveTo(s*.62,-s*.65,s*.55,-s*.45,s*.35,-s*.42);B.bezierCurveTo(0,-s*.38,-s*.5,-s*.38,-s*.68,-s*.45);B.quadraticCurveTo(-s*.82,-s*.52,-s*.78,-s*.62);B.closePath();
  maFillP(B,-s*.1,-s*.65,s*.7,C,CL,CD);ctx.save();ctx.clip(B);ctx.strokeStyle='rgba(150,110,220,.45)';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(-s*.75,-s*.78);ctx.bezierCurveTo(-s*.3,-s*.92,s*.2,-s*.92,s*.5,-s*.8);ctx.stroke();
  for(let i=0;i<14;i++){const x=-s*.7+R()*s*1.15,y=-s*(.5+R()*.35);ctx.strokeStyle='rgba(120,80,180,.3)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.arc(x,y,s*.035,0,5);ctx.stroke();}maStrands(0,-s*.65,s*.7,s*.25,C,50,s*.05,178);ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.018;ctx.stroke(B);
  // head
  const hx=s*.62,hy=-s*.78+(angry?s*.04:0);
  for(const [ex,far] of [[-s*.08,1],[s*.04,0]]){ctx.save();ctx.translate(hx+ex,hy-s*.15);ctx.rotate(angry?-.8:-.1);maBody(0,-s*.04,s*.06,s*.07,far?maS(C,-10):C,{edge:CD,lw:s*.01});ctx.fillStyle='#6a4a7a';maE(0,-s*.03,s*.03,s*.04);ctx.fill();ctx.restore();}
  maBody(hx,hy,s*.2,s*.16,C,{lite:CL,edge:CD,lw:s*.018});maBody(hx+s*.16,hy+s*.05,s*.1,s*.075,maS(C,8),{lite:CL,edge:CD,lw:s*.012});ctx.fillStyle='#1a1020';maE(hx+s*.24,hy+s*.01,s*.03,s*.02);ctx.fill();
  ctx.globalCompositeOperation='lighter';maGlow(hx+s*.1,hy-s*.04,s*.08,'#c060ff',.7);ctx.globalCompositeOperation=op;maEye(hx+s*.1,hy-s*.04,s*.032,'#d080ff',t,{seed:ph,slit:true,every:6,lid:C,noWhite:true});
  ctx.strokeStyle='rgba(160,120,220,.6)';ctx.lineWidth=s*.008;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(hx+s*.2,hy+s*(.05+i*.015));ctx.lineTo(hx+s*.34,hy+s*(.03+i*.03));ctx.stroke();}
  const snarl=angry?Math.abs(Math.sin(t*5))*s*.04+s*.02:0;ctx.fillStyle='#3a0a1a';ctx.beginPath();ctx.moveTo(hx+s*.08,hy+s*.11);ctx.lineTo(hx+s*.25,hy+s*.1);ctx.lineTo(hx+s*.22,hy+s*.12+snarl);ctx.lineTo(hx+s*.08,hy+s*.12+snarl*.6);ctx.closePath();ctx.fill();
  for(const [x,l] of [[hx+s*.19,s*.13],[hx+s*.12,s*.1]]){ctx.fillStyle='#f8f4ec';ctx.beginPath();ctx.moveTo(x-s*.015,hy+s*.1);ctx.quadraticCurveTo(x-s*.01,hy+s*.1+l*.7,x+s*.005,hy+s*.1+l);ctx.lineTo(x+s*.015,hy+s*.1);ctx.closePath();ctx.fill();ctx.strokeStyle='#4a4040';ctx.lineWidth=s*.005;ctx.stroke();}
  ctx.restore();
  leg(-s*.48,0,false,false);leg(s*.48,Math.PI,true,false);});

// The Hollow King: an old king who would not die, now only a crown, a robe and a hunger. A towering hooded figure in
// tattered royal robes of deep plum edged in tarnished gold, rags fading into shadow below; under the hood only darkness
// and two burning violet eyes; a crooked iron crown set with a red gem floats above the hood; skeletal hands, one
// gripping a tall black staff crowned with a caged soul-light, rusted chains hanging from his shoulders; wisps of
// captured souls circle him; he glides, and the soul-light flares and the souls shriek round him when angry.
maLook('hollowking',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*.15+Math.sin(t*1.2+ph)*s*.06,C='#4a3068',CL='#9a7ac0',CD='#0a0414',G='#b8963a',op=ctx.globalCompositeOperation,glow=(.6+.4*Math.sin(t*(angry?6:1.6)+ph))*(angry?1.3:1);
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*1.3,s*1.5,'#9a5aff',.1+.08*glow);ctx.globalCompositeOperation=op;maGround(s*1.1);
  // circling souls (behind)
  const soul=(i,front)=>{const a=t*(angry?1.6:.8)+i*2.094,z=Math.sin(a);if((z>0)!==front)return;const x=Math.cos(a)*s*.95,y=-s*1.3+Math.sin(a*2)*s*.3+fy;ctx.globalCompositeOperation='lighter';maGlow(x,y,s*.14,'#c8a0ff',.4*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='rgba(230,215,255,.7)';ctx.beginPath();ctx.arc(x,y,s*.06,Math.PI,0);ctx.quadraticCurveTo(x+s*.06,y+s*.08,x-Math.sin(a)*s*.15,y+s*.14);ctx.quadraticCurveTo(x-s*.04,y+s*.06,x-s*.06,y);ctx.fill();ctx.fillStyle='#2a1a4a';maE(x-s*.02,y-s*.01,s*.01,s*.014);ctx.fill();maE(x+s*.02,y-s*.01,s*.01,s*.014);ctx.fill();maE(x,y+s*.025,s*.012,s*.018*(angry?1.5:1));ctx.fill();};
  for(let i=0;i<3;i++)soul(i,false);
  ctx.save();ctx.translate(0,fy);
  // robe
  const B=new Path2D();B.moveTo(-s*.3,-s*1.85);B.bezierCurveTo(-s*.55,-s*1.5,-s*.7,-s*.8,-s*.75,-s*.25);for(let i=0;i<=10;i++){const x=-s*.75+i*s*.15,y=-s*(.2+(i%2)*.18)+Math.sin(t*2.5+i)*s*.04;B.lineTo(x,y);}B.bezierCurveTo(s*.65,-s*.8,s*.5,-s*1.5,s*.32,-s*1.85);B.closePath();
  maFillP(B,0,-s*1.1,s*.85,C,CL,CD);ctx.save();ctx.clip(B);const sg=ctx.createLinearGradient(0,-s*.9,0,-s*.15);sg.addColorStop(0,'rgba(10,4,20,0)');sg.addColorStop(1,'rgba(10,4,20,.85)');ctx.fillStyle=sg;ctx.fillRect(-s*.8,-s*.9,s*1.6,s*.8);
  ctx.strokeStyle='rgba(10,4,20,.5)';ctx.lineWidth=s*.025;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-s*.2+i*s*.1,-s*1.6);ctx.quadraticCurveTo(-s*.4+i*s*.2,-s*.9,-s*.6+i*s*.3,-s*.25);ctx.stroke();}
  ctx.strokeStyle=G;ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(s*.05,-s*1.6);ctx.quadraticCurveTo(s*.08,-s*1.0,s*.12,-s*.3);ctx.stroke();ctx.strokeStyle='rgba(255,230,150,.4)';ctx.lineWidth=s*.012;ctx.stroke();
  for(let i=0;i<4;i++){ctx.fillStyle='rgba(10,4,20,.9)';ctx.beginPath();const x=-s*.6+i*s*.35;ctx.moveTo(x,-s*.2);ctx.lineTo(x+s*.08,-s*.45);ctx.lineTo(x+s*.14,-s*.2);ctx.fill();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(B);
  // mantle with gold edging and chains
  const M=new Path2D();M.moveTo(-s*.42,-s*1.55);M.quadraticCurveTo(0,-s*1.95,s*.45,-s*1.55);M.lineTo(s*.5,-s*1.3);for(let i=0;i<=6;i++)M.lineTo(s*.5-i*s*.16,-s*(1.25+(i%2)*.1));M.closePath();maFillP(M,0,-s*1.55,s*.5,maS(C,-10),CL,CD);ctx.strokeStyle=G;ctx.lineWidth=s*.025;ctx.stroke(M);
  ctx.strokeStyle='#6a6070';ctx.lineWidth=s*.015;for(const [x0,x1] of [[-s*.35,s*.1],[s*.35,-s*.05]]){for(let i=0;i<8;i++){const u=i/8,x=x0+(x1-x0)*u,y=-s*1.35+Math.sin(u*Math.PI)*s*.3+Math.sin(t*2+i)*s*.01;ctx.beginPath();ctx.ellipse(x,y,s*.025,s*.015,u*2,0,7);ctx.stroke();}}
  // hood
  const H=new Path2D();H.moveTo(-s*.28,-s*1.6);H.bezierCurveTo(-s*.35,-s*2.1,-s*.1,-s*2.35,s*.15,-s*2.25);H.bezierCurveTo(s*.4,-s*2.15,s*.4,-s*1.85,s*.32,-s*1.6);H.quadraticCurveTo(0,-s*1.5,-s*.28,-s*1.6);H.closePath();maFillP(H,0,-s*1.9,s*.4,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke(H);
  ctx.fillStyle='#040108';ctx.beginPath();ctx.ellipse(s*.1,-s*1.82,s*.17,s*.2,.1,0,7);ctx.fill();ctx.strokeStyle=G;ctx.lineWidth=s*.02;ctx.beginPath();ctx.ellipse(s*.1,-s*1.82,s*.18,s*.21,.1,0,7);ctx.stroke();
  for(const ex of [s*.04,s*.18]){ctx.globalCompositeOperation='lighter';maGlow(ex,-s*1.85,s*.12,'#c060ff',.7*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#f4e0ff';ctx.beginPath();ctx.moveTo(ex-s*.04,-s*1.86+(angry?(ex<.1*s?-s*.015:s*.015):0));ctx.quadraticCurveTo(ex,-s*1.9,ex+s*.04,-s*1.86-(angry?(ex<.1*s?-s*.015:s*.015):0));ctx.quadraticCurveTo(ex,-s*1.82,ex-s*.04,-s*1.86);ctx.fill();}
  // floating crown
  const cy=-s*2.42+Math.sin(t*1.5+ph)*s*.03;ctx.save();ctx.translate(s*.1,cy);ctx.rotate(-.12);ctx.beginPath();ctx.moveTo(-s*.2,s*.06);for(let i=0;i<=4;i++){const x=-s*.2+i*s*.1;ctx.lineTo(x-s*.03,-s*.02);ctx.lineTo(x,-s*(.12+(i===2?.05:0)));ctx.lineTo(x+s*.03,-s*.02);}ctx.lineTo(s*.2,s*.06);ctx.closePath();maFillLit(0,0,s*.2,'#6a6474','#b8b0c0','#1a1820');ctx.strokeStyle='#1a1820';ctx.lineWidth=s*.012;ctx.stroke();
  ctx.globalCompositeOperation='lighter';maGlow(0,s*.01,s*.07,'#ff3a3a',.6);ctx.globalCompositeOperation=op;maBody(0,s*.01,s*.03,s*.03,'#d82a2a',{lite:'#ff9a9a',lw:s*.006});ctx.restore();
  // staff arm (far side) and the near hand
  ctx.save();ctx.translate(s*.5,-s*1.0);const sx=0,top=-s*1.4;ctx.strokeStyle='#1a1020';ctx.lineWidth=s*.06;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(sx,s*.75);ctx.lineTo(sx,top);ctx.stroke();ctx.strokeStyle='#3a2a4a';ctx.lineWidth=s*.035;ctx.stroke();
  ctx.strokeStyle='#6a6070';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(sx,top);ctx.quadraticCurveTo(sx-s*.15,top-s*.15,sx,top-s*.32);ctx.quadraticCurveTo(sx+s*.15,top-s*.15,sx,top);ctx.stroke();
  ctx.globalCompositeOperation='lighter';maGlow(sx,top-s*.15,s*.35,'#c8a0ff',.5*glow);ctx.globalCompositeOperation=op;maBody(sx,top-s*.15,s*.07,s*.07,'#f0e0ff',{lite:'#ffffff',edge:'#8a6ab8',lw:s*.008});
  ctx.fillStyle='#d8d0c8';for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(sx-s*.02+i*s*.012,-s*.05+i*s*.035,s*.04,s*.012,-.2,0,7);ctx.fill();}ctx.strokeStyle='#5a5048';ctx.lineWidth=s*.006;ctx.stroke();
  ctx.restore();
  ctx.strokeStyle='#2a1a3a';ctx.lineWidth=s*.12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(s*.32,-s*1.45);ctx.quadraticCurveTo(s*.45,-s*1.2,s*.48,-s*1.05);ctx.stroke();ctx.strokeStyle=C;ctx.lineWidth=s*.09;ctx.stroke();
  const reach=angry?Math.sin(t*4)*.2:0;ctx.save();ctx.translate(-s*.2,-s*1.3);ctx.rotate(.3+reach);ctx.strokeStyle='#2a1a3a';ctx.lineWidth=s*.12;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.05,s*.4);ctx.stroke();ctx.strokeStyle=maS(C,-15);ctx.lineWidth=s*.09;ctx.stroke();
  ctx.strokeStyle='#d8d0c8';ctx.lineWidth=s*.015;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(s*.05,s*.42);ctx.lineTo(s*(.0+i*.03),s*(.55+Math.sin(i)*.02));ctx.lineTo(s*(-.01+i*.035),s*.62);ctx.stroke();}ctx.restore();
  ctx.restore();
  for(let i=0;i<3;i++)soul(i,true);});

/* =============== Saltspray Coast =============== */

// Saltwing: a big sea tern of the spray. Long narrow swept-back wings, pearl-grey above with dark primaries, glittering
// with crusted salt crystals; a white body and long forked tail streamers; a jet-black cap, a sharp blood-orange bill and
// short red legs; it skims low over the waves with deep beats, and dives at you, screeching, when angry.
maLook('saltwing',.6,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,beat=Math.sin(t*(mv||angry?9:4)+ph),dive=angry?Math.max(0,Math.sin(t*2+ph))**3:0,fy=-s*.72+Math.sin(t*1.4+ph)*s*.08+dive*s*.25,C='#c8d4dc',op=ctx.globalCompositeOperation;
  ctx.fillStyle='rgba(0,0,0,.16)';maE(0,0,s*.6,s*.13);ctx.fill();
  ctx.save();ctx.translate(0,fy);ctx.rotate(dive*.35);
  const wing=(far)=>{const a=beat*(far?.55:.7);ctx.save();ctx.translate(-s*.02,-s*.05);if(far)ctx.scale(.85,.85);ctx.rotate((far?1.0:.6)+a);const c=far?maS(C,-30):C;
    const W=new Path2D();W.moveTo(s*.1,0);W.quadraticCurveTo(-s*.3,-s*.25,-s*1.3,-s*.18);W.quadraticCurveTo(-s*.7,-s*.02,s*.1,s*.1);W.closePath();maFillP(W,-s*.5,-s*.05,s*.6,c,'#f4f8fc',maS(c,-45));
    ctx.save();ctx.clip(W);ctx.fillStyle='#2a3038';ctx.beginPath();ctx.moveTo(-s*.85,-s*.25);ctx.lineTo(-s*1.35,-s*.18);ctx.lineTo(-s*.8,s*.0);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=s*.008;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-s*(.85+i*.1),-s*.2);ctx.lineTo(-s*(.8+i*.1),-s*.02);ctx.stroke();}
    ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillRect(-s*.75,s*.02,s*.8,s*.08);ctx.globalCompositeOperation='lighter';const R=seeded(59+(far?1:0));for(let i=0;i<10;i++){const tw=Math.max(0,Math.sin(t*3+i*1.9))**4;ctx.fillStyle=`rgba(255,255,255,${(.3+.7*tw).toFixed(3)})`;maE(-s*(.1+R()*.8),-s*(.02+R()*.12),s*.012,s*.012);ctx.fill();}ctx.globalCompositeOperation=op;ctx.restore();
    ctx.strokeStyle='#5a6470';ctx.lineWidth=s*.012;ctx.stroke(W);ctx.restore();};
  wing(true);
  // forked tail streamers
  for(const [k,c] of [[0,'#d8dde2'],[1,'#ffffff']]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-s*.28,-s*.02);ctx.quadraticCurveTo(-s*.5,-s*.02+k*s*.04,-s*.75,-s*.1+k*s*.14+Math.sin(t*3+k)*s*.02);ctx.lineTo(-s*.45,s*.04);ctx.closePath();ctx.fill();ctx.strokeStyle='#6a7078';ctx.lineWidth=s*.008;ctx.stroke();}
  maBody(0,0,s*.34,s*.13,'#fafcfd',{lite:'#ffffff',edge:'#6a7078',lw:s*.012});ctx.fillStyle='rgba(180,190,200,.6)';maE(-s*.06,-s*.07,s*.24,s*.05);ctx.fill();
  ctx.strokeStyle='#d83a2a';ctx.lineWidth=s*.022;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.04,s*.11);ctx.lineTo(-s*.1,s*.17);ctx.moveTo(s*.03,s*.11);ctx.lineTo(-s*.03,s*.17);ctx.stroke();
  const hx=s*.33,hy=-s*.08;maBody(hx,hy,s*.11,s*.095,'#ffffff',{lite:'#ffffff',edge:'#6a7078',lw:s*.012});ctx.save();ctx.beginPath();ctx.ellipse(hx,hy,s*.11,s*.095,0,0,7);ctx.clip();ctx.fillStyle='#14161a';maE(hx-s*.02,hy-s*.06,s*.13,s*.07,.2);ctx.fill();ctx.restore();ctx.fillStyle='#14161a';ctx.beginPath();ctx.moveTo(hx-s*.1,hy-s*.06);ctx.lineTo(hx-s*.2,hy-s*.03);ctx.lineTo(hx-s*.09,hy-s*.01);ctx.fill();
  const scream=angry?Math.abs(Math.sin(t*6))*.3:0;ctx.save();ctx.translate(hx+s*.09,hy+s*.01);ctx.beginPath();ctx.moveTo(0,-s*.025);ctx.lineTo(s*.24,-s*.005);ctx.lineTo(0,s*.01);ctx.closePath();maFillLit(s*.1,0,s*.1,'#f05a1a','#ffb080','#7a2a08');ctx.save();ctx.rotate(scream);ctx.beginPath();ctx.moveTo(0,s*.01);ctx.lineTo(s*.2,s*.01);ctx.lineTo(0,s*.03);ctx.closePath();ctx.fillStyle='#d04a10';ctx.fill();ctx.restore();ctx.restore();
  ctx.fillStyle='#0a0a0a';maE(hx+s*.04,hy-s*.01,s*.014,s*.014);ctx.fill();ctx.fillStyle='#fff';maE(hx+s*.035,hy-s*.016,s*.005,s*.005);ctx.fill();
  wing(false);
  ctx.restore();
  if(mv||dive>.5)for(let i=0;i<3;i++){const k=((t*1.5+i/3)%1);ctx.fillStyle=`rgba(220,240,255,${(.5*(1-k)).toFixed(3)})`;maE(-s*.3-k*s*.5,-s*.05-k*s*.1,s*.03,s*.02);ctx.fill();}});

// Driftwood Golem: a guardian the sea built out of its own wreckage. A body of bleached silver-grey driftwood logs and
// a ship's plank chest bound with frayed rope and kelp, a round porthole in its chest glowing with sea-green light;
// arms of twisted branches with root-claw hands, a hollow knot-log head with two green lights inside, shells and a
// starfish stuck on it and a torn fishing net draped over one shoulder; it creaks along and swings its arms when angry.
maLook('driftgolem',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*4:0,bob=mv?Math.abs(Math.sin(w))*s*.04:0,C='#b8a888',CL='#ece0c8',CD='#2a2014',op=ctx.globalCompositeOperation,glow=.6+.4*Math.sin(t*(angry?6:2)+ph),R=seeded(60);
  maGround(s*1.05);
  const log=(x0,y0,x1,y1,r,col,seed)=>{const a=Math.atan2(y1-y0,x1-x0),l=Math.hypot(x1-x0,y1-y0);ctx.save();ctx.translate(x0,y0);ctx.rotate(a);ctx.beginPath();ctx.moveTo(0,-r);ctx.lineTo(l,-r*.9);ctx.quadraticCurveTo(l+r*.4,0,l,r*.9);ctx.lineTo(0,r);ctx.quadraticCurveTo(-r*.4,0,0,-r);ctx.closePath();maFillLit(l/2,0,Math.max(l/2,r),col,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
    const Rr=seeded(seed);ctx.strokeStyle='rgba(60,45,25,.45)';ctx.lineWidth=s*.01;for(let i=0;i<3;i++){const y=(Rr()-.5)*r*1.2;ctx.beginPath();ctx.moveTo(l*.08,y);ctx.quadraticCurveTo(l*.5,y+(Rr()-.5)*r*.4,l*.92,y);ctx.stroke();}ctx.fillStyle='#e8dcc4';maE(l,0,r*.3,r*.85);ctx.fill();ctx.strokeStyle='rgba(120,100,70,.6)';ctx.beginPath();ctx.ellipse(l,0,r*.18,r*.5,0,0,7);ctx.stroke();ctx.restore();};
  const leg=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.06:0,c=far?maS(C,-30):C;log(x,-s*.7,x+sw*s*.1,-l-s*.05,s*.11,c,61+(far?1:0));maBody(x+sw*s*.1+s*.04,-l-s*.04,s*.15,s*.06,maS(c,-15),{edge:CD,lw:s*.01});};
  const arm=(far)=>{const k=far?1:0,sw=mv?Math.sin(w+(far?0:Math.PI))*.3:Math.sin(t*1.1+ph+k)*.06,swing=angry?Math.sin(t*4+k*Math.PI)*.7:0,c=far?maS(C,-30):C;ctx.save();ctx.translate(s*(.35-k*.6),-s*1.45-bob);ctx.rotate(-.1+sw+swing);log(0,0,s*.05,s*.5,s*.09,c,63+k);log(s*.05,s*.5,s*.12,s*.95,s*.075,c,65+k);
    ctx.strokeStyle=far?maS(CD,10):'#5a4a30';ctx.lineWidth=s*.035;ctx.lineCap='round';for(const a of [-.5,0,.5]){ctx.beginPath();ctx.moveTo(s*.12,s*.95);ctx.quadraticCurveTo(s*.12+Math.sin(a)*s*.12,s*1.05,s*.12+Math.sin(a)*s*.18,s*1.15);ctx.stroke();}ctx.restore();};
  leg(-s*.2,Math.PI,true);arm(true);
  ctx.save();ctx.translate(0,-bob);
  // body: plank chest
  const B=new Path2D();B.moveTo(-s*.42,-s*.65);B.lineTo(-s*.48,-s*1.55);B.lineTo(s*.42,-s*1.6);B.lineTo(s*.4,-s*.62);B.closePath();maFillP(B,0,-s*1.1,s*.6,'#8a7a5a',CL,CD);ctx.save();ctx.clip(B);
  for(let i=0;i<5;i++){const y=-s*(.65+i*.19);ctx.fillStyle=i%2?'rgba(255,240,210,.15)':'rgba(40,30,10,.12)';ctx.fillRect(-s*.5,y-s*.19,s*1.0,s*.19);ctx.strokeStyle='rgba(30,20,10,.6)';ctx.lineWidth=s*.015;ctx.beginPath();ctx.moveTo(-s*.5,y);ctx.lineTo(s*.5,y-s*.01);ctx.stroke();for(const x of [-s*.35,s*.3]){ctx.fillStyle='#3a3028';maE(x+(i%2)*s*.05,y-s*.1,s*.015,s*.015);ctx.fill();}}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.022;ctx.stroke(B);
  // porthole
  ctx.fillStyle='#6a5a3a';maE(s*.05,-s*1.1,s*.2,s*.2);ctx.fill();ctx.strokeStyle='#a88a4a';ctx.lineWidth=s*.04;ctx.stroke();ctx.fillStyle='#0a2a20';maE(s*.05,-s*1.1,s*.14,s*.14);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(s*.05,-s*1.1,s*.25,'#4affb0',.4+.4*glow);ctx.globalCompositeOperation=op;
  ctx.fillStyle=`rgba(180,255,220,${(.5+.4*glow).toFixed(3)})`;maE(s*.05,-s*1.1,s*.07,s*.07);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';maE(s*.0,-s*1.16,s*.04,s*.025,-.5);ctx.fill();for(let i=0;i<6;i++){const a=i*1.047;ctx.fillStyle='#d8c890';maE(s*.05+Math.cos(a)*s*.17,-s*1.1+Math.sin(a)*s*.17,s*.015,s*.015);ctx.fill();}
  // rope bindings and kelp
  ctx.strokeStyle='#c8a870';ctx.lineWidth=s*.03;for(const y of [-s*.8,-s*1.42]){ctx.beginPath();ctx.moveTo(-s*.48,y);ctx.quadraticCurveTo(0,y+s*.05,s*.44,y-s*.02);ctx.stroke();}ctx.strokeStyle='rgba(90,60,30,.6)';ctx.lineWidth=s*.008;for(const y of [-s*.8,-s*1.42])for(let i=0;i<12;i++){const x=-s*.45+i*s*.08;ctx.beginPath();ctx.moveTo(x,y-s*.015);ctx.lineTo(x+s*.02,y+s*.015);ctx.stroke();}
  for(let i=0;i<3;i++){ctx.strokeStyle=i%2?'#3a6a32':'#4a7a3a';ctx.lineWidth=s*.03;ctx.lineCap='round';const x=-s*.35+i*s*.32;ctx.beginPath();ctx.moveTo(x,-s*.8);ctx.quadraticCurveTo(x+Math.sin(t*2+i)*s*.05,-s*.65,x+Math.sin(t*2+i+1)*s*.05,-s*.5);ctx.stroke();}
  // net over the far shoulder
  ctx.strokeStyle='rgba(220,210,180,.7)';ctx.lineWidth=s*.008;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(-s*.45+i*s*.06,-s*1.6);ctx.lineTo(-s*.5+i*s*.05,-s*1.0+Math.sin(t+i)*s*.02);ctx.stroke();ctx.beginPath();ctx.moveTo(-s*.48,-s*(1.55-i*.1));ctx.lineTo(-s*.15,-s*(1.55-i*.1)+s*.02);ctx.stroke();}
  // shells and a starfish
  for(const [x,y,c] of [[s*.3,-s*.9,'#f0d8c0'],[-s*.25,-s*1.25,'#e8c8d8'],[s*.28,-s*1.45,'#f0e0c8']]){ctx.save();ctx.translate(x,y);ctx.beginPath();ctx.moveTo(0,s*.05);for(let i=0;i<=6;i++){const a=Math.PI+i/6*Math.PI;ctx.lineTo(Math.cos(a)*s*.06,Math.sin(a)*s*.06);}ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.strokeStyle='#6a4a3a';ctx.lineWidth=s*.008;ctx.stroke();ctx.restore();}
  ctx.save();ctx.translate(-s*.15,-s*.72);ctx.fillStyle='#e86a3a';ctx.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283,r=i%2?s*.03:s*.08;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ctx.fill();ctx.restore();
  // head: hollow log stump
  const hx=s*.08,hy=-s*1.82;ctx.beginPath();ctx.moveTo(hx-s*.22,hy+s*.22);ctx.lineTo(hx-s*.2,hy-s*.15);ctx.lineTo(hx-s*.1,hy-s*.2);ctx.lineTo(hx,hy-s*.13);ctx.lineTo(hx+s*.1,hy-s*.22);ctx.lineTo(hx+s*.22,hy-s*.12);ctx.lineTo(hx+s*.22,hy+s*.22);ctx.closePath();maFillLit(hx,hy,s*.25,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.018;ctx.stroke();
  ctx.strokeStyle='rgba(60,45,25,.5)';ctx.lineWidth=s*.01;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(hx-s*.15+i*s*.12,hy-s*.1);ctx.lineTo(hx-s*.14+i*s*.12,hy+s*.2);ctx.stroke();}
  ctx.fillStyle='#140e06';maE(hx+s*.06,hy+s*.02,s*.14,s*.1);ctx.fill();for(const ex of [hx+s*.01,hx+s*.12]){ctx.globalCompositeOperation='lighter';maGlow(ex,hy+s*.01,s*.08,'#4affb0',.7*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#c8ffe8';maE(ex,hy+s*.01,s*.025,angry?s*.013:s*.022);ctx.fill();}
  maLeaf(hx-s*.12,hy-s*.15,s*.15,s*.05,-2.2,'#5a8a3a');
  ctx.restore();
  leg(s*.2,0,false);arm(false);});

// Coral Siren: a siren of the reefs who lures sailors onto the rocks. A lovely sea-maiden with skin the pink of living
// coral, long flowing hair of red-and-orange coral fronds that sway like weed, a crown of branching coral and pearls,
// a shell bodice, and a long iridescent pink-and-teal fish tail with a fan fin; she floats in a ring of sea-spray and
// sings, holding a spiral conch; when angry her eyes flash teal and her song rings out in sharp waves.
maLook('coralsiren',.7,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*.5+Math.sin(t*1.6+ph)*s*.08,sway=Math.sin(t*1.2+ph)*.06,C='#f8a8b8',CL='#ffe8ec',CD='#5a1a2a',op=ctx.globalCompositeOperation;
  ctx.fillStyle='rgba(60,120,160,.25)';maE(0,0,s*.7,s*.16);ctx.fill();ctx.strokeStyle='rgba(220,245,255,.5)';ctx.lineWidth=s*.012;for(let i=0;i<2;i++){const k=((t*.5+i*.5)%1);maE(0,0,s*(.3+k*.5),s*(.07+k*.1));ctx.stroke();}
  for(let i=0;i<3;i++){const k=((t*.5+i/3+ph*.1)%1);ctx.strokeStyle=`rgba(255,220,240,${(.6*(1-k)).toFixed(3)})`;ctx.lineWidth=s*(angry?.025:.015);ctx.beginPath();ctx.arc(s*.25,fy-s*1.1,s*(.15+k*.75),-.7,.7);ctx.stroke();}
  for(let i=0;i<2;i++){const k=((t*.35+i*.5+ph*.1)%1),x=s*(.45+k*.55),y=fy-s*1.3-k*s*.5;ctx.fillStyle=`rgba(255,235,245,${(.9*(1-k)).toFixed(3)})`;maE(x,y,s*.04,s*.03,-.4);ctx.fill();ctx.fillRect(x+s*.03,y-s*.15,s*.012,s*.15);}
  ctx.save();ctx.translate(0,fy);ctx.rotate(sway);
  // hair behind
  for(let i=0;i<8;i++){const a=i/7,len=s*(.8+a*.4);ctx.strokeStyle=['#e84a4a','#f07a3a','#d83a5a','#f09a4a'][i%4];ctx.lineWidth=s*(.11-a*.03);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(s*.02,-s*1.6+a*s*.1);for(let j=1;j<=8;j++){const u=j/8;ctx.lineTo(s*.02-u*s*(.3+a*.15)+Math.sin(t*2+u*5+i)*s*.05*u,-s*1.6+a*s*.15+u*len);}ctx.stroke();
    for(let j=2;j<8;j+=3){const u=j/8;ctx.fillStyle='rgba(255,220,180,.7)';maE(s*.02-u*s*(.3+a*.15)+Math.sin(t*2+u*5+i)*s*.05*u,-s*1.6+a*s*.15+u*len,s*.015,s*.015);ctx.fill();}}
  // tail
  const T=new Path2D();T.moveTo(-s*.18,-s*.85);T.bezierCurveTo(-s*.25,-s*.5,-s*.1,-s*.2,-s*.25+Math.sin(t*2)*s*.05,s*.05);T.lineTo(-s*.15+Math.sin(t*2)*s*.05,s*.12);T.bezierCurveTo(s*.05,-s*.2,s*.2,-s*.5,s*.16,-s*.85);T.closePath();
  const tg=ctx.createLinearGradient(0,-s*.85,0,s*.1);tg.addColorStop(0,'#f8a8c0');tg.addColorStop(.5,'#c870c8');tg.addColorStop(1,'#4ab8c0');ctx.fillStyle=tg;ctx.fill(T);ctx.save();ctx.clip(T);ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=s*.01;for(let i=0;i<9;i++){ctx.beginPath();ctx.arc(-s*.03,-s*.8+i*s*.1,s*.08,.4,2.7);ctx.stroke();}ctx.fillStyle='rgba(255,255,255,.3)';maE(-s*.08,-s*.55,s*.04,s*.18,.2);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke(T);
  const fx=-s*.2+Math.sin(t*2)*s*.05,fyy=s*.08;ctx.save();ctx.translate(fx,fyy);ctx.rotate(-.5+Math.sin(t*2.5)*.15);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-s*.3,-s*.1,-s*.35,s*.1);ctx.quadraticCurveTo(-s*.15,s*.05,0,s*.05);ctx.quadraticCurveTo(-s*.1,s*.2,-s*.25,s*.32);ctx.quadraticCurveTo(s*.05,s*.25,s*.05,s*.02);ctx.closePath();const fg=ctx.createLinearGradient(0,0,-s*.3,s*.3);fg.addColorStop(0,'rgba(90,200,200,.9)');fg.addColorStop(1,'rgba(200,140,230,.7)');ctx.fillStyle=fg;ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.01;ctx.stroke();ctx.restore();
  // torso
  ctx.beginPath();ctx.moveTo(-s*.15,-s*.85);ctx.quadraticCurveTo(-s*.18,-s*1.15,-s*.12,-s*1.4);ctx.lineTo(s*.12,-s*1.4);ctx.quadraticCurveTo(s*.18,-s*1.15,s*.15,-s*.85);ctx.closePath();maFillLit(0,-s*1.1,s*.25,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
  for(const x of [-s*.06,s*.07]){ctx.save();ctx.translate(x,-s*1.2);ctx.beginPath();ctx.moveTo(0,s*.05);for(let i=0;i<=6;i++){const a=Math.PI+i/6*Math.PI;ctx.lineTo(Math.cos(a)*s*.065,Math.sin(a)*s*.07);}ctx.closePath();ctx.fillStyle='#f0e0e8';ctx.fill();ctx.strokeStyle='#8a5a6a';ctx.lineWidth=s*.008;ctx.stroke();ctx.restore();}
  // arm with conch
  ctx.strokeStyle=CD;ctx.lineWidth=s*.07;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(s*.1,-s*1.35);ctx.quadraticCurveTo(s*.3,-s*1.15,s*.3,-s*1.35);ctx.stroke();ctx.strokeStyle=C;ctx.lineWidth=s*.05;ctx.stroke();
  ctx.save();ctx.translate(s*.34,-s*1.42);ctx.rotate(-.6);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.22,-s*.06);ctx.quadraticCurveTo(s*.25,s*.05,s*.2,s*.08);ctx.quadraticCurveTo(s*.08,s*.1,0,0);ctx.fillStyle='#f8e0c8';ctx.fill();ctx.strokeStyle='#8a5a3a';ctx.lineWidth=s*.008;ctx.stroke();for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(s*(.05+i*.04),s*.02,s*.03,4,5.5);ctx.stroke();}ctx.fillStyle='#e89a8a';maE(s*.2,s*.01,s*.03,s*.05);ctx.fill();ctx.restore();
  // head
  const hx=s*.05,hy=-s*1.58;maBody(hx,hy,s*.15,s*.17,C,{lite:CL,edge:CD,lw:s*.012});
  for(let i=0;i<4;i++){ctx.strokeStyle=['#e84a4a','#f07a3a'][i%2];ctx.lineWidth=s*.05;ctx.beginPath();ctx.moveTo(hx-s*.12+i*s*.07,hy-s*.12);ctx.quadraticCurveTo(hx-s*.15+i*s*.05,hy-s*.2,hx-s*.2+i*s*.02,hy-s*.05);ctx.stroke();}
  for(const ex of [hx+s*.0,hx+s*.1]){if(angry){ctx.globalCompositeOperation='lighter';maGlow(ex,hy,s*.06,'#4af0f0',.8);ctx.globalCompositeOperation=op;ctx.fillStyle='#e0ffff';maE(ex,hy,s*.022,s*.016);ctx.fill();}else{ctx.strokeStyle='#5a1a3a';ctx.lineWidth=s*.012;ctx.beginPath();ctx.arc(ex,hy-s*.01,s*.025,.3,2.8);ctx.stroke();}}
  ctx.fillStyle='rgba(255,120,150,.4)';maE(hx-s*.05,hy+s*.06,s*.03,s*.015);ctx.fill();maE(hx+s*.13,hy+s*.06,s*.03,s*.015);ctx.fill();ctx.fillStyle='#8a2a4a';maE(hx+s*.06,hy+s*.09,s*.025,s*(.02+.015*Math.abs(Math.sin(t*3))));ctx.fill();
  // coral crown
  for(const [x,h,c,a] of [[hx-s*.1,s*.18,'#e84a5a',-.4],[hx,s*.24,'#f0a040',-.05],[hx+s*.1,s*.18,'#e84a5a',.3]]){ctx.save();ctx.translate(x,hy-s*.14);ctx.rotate(a);ctx.strokeStyle=c;ctx.lineWidth=s*.03;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h);ctx.moveTo(0,-h*.5);ctx.lineTo(-h*.3,-h*.75);ctx.moveTo(0,-h*.6);ctx.lineTo(h*.3,-h*.85);ctx.stroke();maBody(0,-h,s*.025,s*.025,'#f8f4ff',{lw:s*.004});ctx.restore();}
  ctx.restore();});

// Reef Stalker: a shark that learned to hunt out of the water. A powerful streamlined body of steel blue with darker
// tiger stripes and a snow-white belly, a tall hooked dorsal fin, gill slits, a long tail fin; it walks on four thick
// webbed fin-legs with hooked claws; a blunt snout, cold black eyes with a white rim, and a gaping crescent of jagged
// teeth; it prowls with its body swaying side to side, and lunges jaws-wide when angry.
maLook('reefstalker',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*8:0,sway=Math.sin(t*(mv?8:1.5)+ph)*s*.03,gape=angry?.15+Math.abs(Math.sin(t*4))*.35:.06,C='#4a7898',CL='#a8c8e0',CD='#0a1a28',R=seeded(62);
  maGround(s*1.2);
  const leg=(hx,p,front,far)=>{const sw=mv?Math.sin(run+p):0,c=far?maS(C,-35):C,fx=hx+sw*s*.2,fy=-(mv?Math.max(0,Math.cos(run+p))*s*.08:0);maLeg(hx,-s*.45,hx+(front?s*.05:-s*.08)+sw*s*.08,-s*.22,fx,fy,s*.1,c);
    ctx.fillStyle=far?maS('#5a8aa8',-35):'#6a9ab8';ctx.beginPath();ctx.moveTo(fx-s*.05,fy);ctx.lineTo(fx+s*.18,fy);ctx.lineTo(fx+s*.12,fy-s*.07);ctx.lineTo(fx-s*.04,fy-s*.06);ctx.closePath();ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.01;ctx.stroke();ctx.strokeStyle='#e8e8e0';ctx.lineWidth=s*.012;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(fx+s*(.1+i*.03),fy-s*.02);ctx.lineTo(fx+s*(.15+i*.03),fy+s*.01);ctx.stroke();}};
  leg(-s*.45,Math.PI,false,true);leg(s*.35,0,true,true);
  ctx.save();ctx.translate(0,sway);
  // tail fin
  const tw=Math.sin(t*(mv?8:2)+ph)*.25;ctx.save();ctx.translate(-s*.85,-s*.62);ctx.rotate(tw);ctx.beginPath();ctx.moveTo(s*.05,-s*.04);ctx.lineTo(-s*.3,-s*.4);ctx.quadraticCurveTo(-s*.2,-s*.1,-s*.18,0);ctx.quadraticCurveTo(-s*.2,s*.1,-s*.25,s*.28);ctx.lineTo(s*.05,s*.04);ctx.closePath();maFillLit(-s*.12,0,s*.25,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();ctx.restore();
  // dorsal fin
  ctx.beginPath();ctx.moveTo(-s*.25,-s*.88);ctx.quadraticCurveTo(-s*.1,-s*1.2,-s*.15,-s*1.38);ctx.quadraticCurveTo(s*.05,-s*1.1,s*.15,-s*.92);ctx.closePath();maFillLit(-s*.05,-s*1.0,s*.25,maS(C,-10),CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  // body
  const B=new Path2D();B.moveTo(-s*.9,-s*.62);B.bezierCurveTo(-s*.7,-s*.92,s*.2,-s*1.02,s*.6,-s*.82);B.quadraticCurveTo(s*.9,-s*.65,s*.85,-s*.55);B.quadraticCurveTo(s*.6,-s*.35,s*.2,-s*.35);B.quadraticCurveTo(-s*.5,-s*.38,-s*.9,-s*.62);B.closePath();
  maFillP(B,0,-s*.65,s*.85,C,CL,CD);ctx.save();ctx.clip(B);const bg=ctx.createLinearGradient(0,-s*.6,0,-s*.38);bg.addColorStop(0,'rgba(245,248,250,0)');bg.addColorStop(.35,'rgba(245,248,250,.95)');bg.addColorStop(1,'rgba(220,228,235,1)');ctx.fillStyle=bg;ctx.fillRect(-s*.9,-s*.6,s*1.9,s*.3);
  ctx.fillStyle='rgba(15,35,55,.4)';for(let i=0;i<7;i++){const x=-s*.6+i*s*.17;ctx.beginPath();ctx.moveTo(x,-s*.95);ctx.lineTo(x+s*.05,-s*.95);ctx.lineTo(x-s*.03,-s*.62);ctx.closePath();ctx.fill();}
  ctx.strokeStyle='rgba(10,30,50,.6)';ctx.lineWidth=s*.014;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(s*(.32+i*.04),-s*.8);ctx.quadraticCurveTo(s*(.3+i*.04),-s*.7,s*(.33+i*.04),-s*.6);ctx.stroke();}
  ctx.fillStyle='rgba(255,255,255,.3)';maE(-s*.1,-s*.88,s*.45,s*.04,-.05);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.022;ctx.stroke(B);
  // jaw
  ctx.save();ctx.translate(s*.62,-s*.5);ctx.rotate(gape);ctx.beginPath();ctx.moveTo(-s*.25,0);ctx.quadraticCurveTo(s*.05,s*.1,s*.22,-s*.02);ctx.lineTo(s*.2,-s*.04);ctx.lineTo(-s*.2,-s*.03);ctx.closePath();maFillLit(0,0,s*.2,'#dce4ea','#ffffff','#6a7a88');ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
  ctx.fillStyle='#ffffff';for(let i=0;i<7;i++){const x=-s*.15+i*s*.055;ctx.beginPath();ctx.moveTo(x,-s*.03);ctx.lineTo(x+s*.015,-s*.08);ctx.lineTo(x+s*.03,-s*.03);ctx.fill();}ctx.restore();
  if(gape>.1){ctx.fillStyle='#5a0a1a';ctx.beginPath();ctx.moveTo(s*.4,-s*.53);ctx.lineTo(s*.84,-s*.55);ctx.lineTo(s*.62+Math.cos(gape)*s*.2,-s*.5+Math.sin(gape)*s*.2);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#ffffff';for(let i=0;i<7;i++){const x=s*.42+i*s*.055;ctx.beginPath();ctx.moveTo(x,-s*.54);ctx.lineTo(x+s*.015,-s*.48);ctx.lineTo(x+s*.03,-s*.54);ctx.fill();}
  ctx.fillStyle='#050a10';maE(s*.6,-s*.72,s*.04,s*.04);ctx.fill();ctx.strokeStyle='#dfe8ef';ctx.lineWidth=s*.01;ctx.stroke();ctx.fillStyle='#fff';maE(s*.59,-s*.735,s*.01,s*.01);ctx.fill();
  ctx.fillStyle='rgba(10,20,30,.7)';maE(s*.8,-s*.66,s*.012,s*.008);ctx.fill();
  // pectoral fin
  ctx.beginPath();ctx.moveTo(s*.15,-s*.48);ctx.quadraticCurveTo(s*.0,-s*.3,-s*.12,-s*.2);ctx.quadraticCurveTo(s*.05,-s*.3,s*.3,-s*.45);ctx.closePath();maFillLit(s*.1,-s*.35,s*.15,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
  ctx.restore();
  leg(-s*.38,0,false,false);leg(s*.42,Math.PI,true,false);});

// Barnacle Brute: a hulking sea-giant that has slept so long on the seabed that the sea has grown over it. A huge
// hunched body of slate-grey hide armoured with grey shell plates and clusters of white volcano barnacles, mussel beds
// and draping kelp; one arm normal, the other swollen into a massive barnacle-crusted club of a fist; a small head
// sunk between the shoulders with a jutting jaw and small glowing sea-green eyes; it lumbers, dragging its great fist,
// and smashes the ground when angry.
maLook('barnaclebrute',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*3.5:0,bob=mv?Math.abs(Math.sin(w))*s*.04:0,smash=angry?Math.max(0,Math.sin(t*2.5+ph))**3:0,C='#6a7a7c',CL='#b8c8c8',CD='#141c1e',op=ctx.globalCompositeOperation,R=seeded(63);
  maGround(s*1.15);
  const barn=(x,y,r)=>{ctx.fillStyle='#e8e6dc';ctx.beginPath();ctx.moveTo(x-r,y+r*.5);ctx.lineTo(x-r*.45,y-r*.6);ctx.lineTo(x+r*.45,y-r*.6);ctx.lineTo(x+r,y+r*.5);ctx.closePath();ctx.fill();ctx.strokeStyle='#5a5848';ctx.lineWidth=r*.15;ctx.stroke();ctx.fillStyle='#3a3830';maE(x,y-r*.55,r*.35,r*.15);ctx.fill();ctx.strokeStyle='rgba(90,88,72,.5)';ctx.lineWidth=r*.08;for(const k of [-.5,0,.5]){ctx.beginPath();ctx.moveTo(x+k*r,y+r*.45);ctx.lineTo(x+k*r*.4,y-r*.5);ctx.stroke();}};
  const leg=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.07:0,c=far?maS(C,-30):C;maBody(x+sw*s*.06,-s*.32-l,s*.2,s*.3,c,{lite:CL,edge:CD,lw:s*.015});maBody(x+sw*s*.1+s*.05,-l-s*.06,s*.22,s*.08,maS(c,-15),{edge:CD,lw:s*.012});};
  leg(-s*.3,Math.PI,true);
  // the small far arm
  ctx.save();ctx.translate(-s*.45,-s*1.3-bob);ctx.rotate(.3+(mv?Math.sin(w)*.2:0));maLeg(0,0,-s*.05,s*.4,s*.05,s*.75,s*.13,maS(C,-30));maBody(s*.05,s*.8,s*.12,s*.1,maS(C,-35),{edge:CD,lw:s*.01});ctx.restore();
  ctx.save();ctx.translate(0,-bob);
  // body
  const B=new Path2D();B.moveTo(-s*.65,-s*.5);B.bezierCurveTo(-s*.95,-s*1.2,-s*.6,-s*1.85,s*.05,-s*1.85);B.bezierCurveTo(s*.55,-s*1.8,s*.75,-s*1.3,s*.6,-s*.55);B.quadraticCurveTo(0,-s*.4,-s*.65,-s*.5);B.closePath();
  maFillP(B,-s*.05,-s*1.15,s*.85,C,CL,CD);ctx.save();ctx.clip(B);
  for(let i=0;i<7;i++){const x=-s*.6+i*s*.2,y=-s*(1.2+Math.sin(i)*.2);ctx.beginPath();ctx.ellipse(x,y,s*.2,s*.3,.3,0,7);maFillLit(x,y,s*.25,maS(C,8),CL,CD);ctx.strokeStyle='rgba(20,28,30,.6)';ctx.lineWidth=s*.015;ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.2)';ctx.beginPath();ctx.arc(x,y,s*.12,3.5,5);ctx.stroke();}
  ctx.fillStyle='rgba(30,40,40,.3)';maE(0,-s*.6,s*.6,s*.15);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(B);
  for(let i=0;i<14;i++)barn(-s*.55+R()*s*1.0,-s*(.7+R()*1.05),s*(.04+R()*.04));
  for(let i=0;i<5;i++){const x=-s*.4+R()*s*.6,y=-s*(.8+R()*.6);ctx.fillStyle='#1a1e3a';maE(x,y,s*.05,s*.025,R()*3);ctx.fill();ctx.strokeStyle='#4a5a8a';ctx.lineWidth=s*.006;ctx.stroke();}
  for(let i=0;i<4;i++){ctx.strokeStyle=i%2?'#3a6a32':'#4a7a3a';ctx.lineWidth=s*.035;ctx.lineCap='round';const x=-s*.5+i*s*.3;ctx.beginPath();ctx.moveTo(x,-s*(1.6-i*.05));ctx.quadraticCurveTo(x-s*.08+Math.sin(t*1.5+i)*s*.05,-s*1.2,x-s*.05+Math.sin(t*1.5+i+1)*s*.06,-s*.8);ctx.stroke();}
  // head
  const hx=s*.32,hy=-s*1.62;maBody(hx,hy,s*.2,s*.17,maS(C,5),{lite:CL,edge:CD,lw:s*.02});ctx.fillStyle='#2a3436';ctx.fillRect(hx-s*.06,hy-s*.06,s*.24,s*.04);
  for(const ex of [hx+s*.02,hx+s*.13]){ctx.globalCompositeOperation='lighter';maGlow(ex,hy-s*.01,s*.07,'#5affc0',.6);ctx.globalCompositeOperation=op;ctx.fillStyle='#d0fff0';maE(ex,hy-s*.01,s*.02,s*.018);ctx.fill();}
  ctx.beginPath();ctx.moveTo(hx-s*.02,hy+s*.06);ctx.lineTo(hx+s*.22,hy+s*.04);ctx.lineTo(hx+s*.2,hy+s*.16);ctx.lineTo(hx,hy+s*.15);ctx.closePath();maFillLit(hx+s*.1,hy+s*.1,s*.12,maS(C,-5),CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();ctx.fillStyle='#e8e0c8';for(const x of [hx+s*.04,hx+s*.15]){ctx.beginPath();ctx.moveTo(x,hy+s*.06);ctx.lineTo(x+s*.015,hy-s*.0);ctx.lineTo(x+s*.03,hy+s*.06);ctx.fill();}
  barn(hx-s*.1,hy-s*.13,s*.04);
  ctx.restore();
  leg(s*.25,0,false);
  // the giant club fist
  const sw=mv?Math.sin(w)*.15:Math.sin(t*1+ph)*.04;ctx.save();ctx.translate(s*.45,-s*1.35-bob);ctx.rotate(-.1+sw-smash*1.3+(angry?.3:0));maLeg(0,0,s*.1,s*.4,s*.15,s*.7,s*.18,C);
  ctx.translate(s*.18,s*.9);maStone(0,0,s*.34,s*.3,maS(C,-5),631);ctx.save();const R2=seeded(64);for(let i=0;i<9;i++){const a=R2()*6.283,r=R2()*s*.22;barn(Math.cos(a)*r,Math.sin(a)*r*.8,s*(.04+R2()*.03));}ctx.restore();ctx.restore();
  if(smash>.85)for(let i=0;i<6;i++){const a=i/6*Math.PI;ctx.fillStyle='rgba(120,130,130,.6)';maE(s*.7+Math.cos(a)*s*.35,-s*.05-Math.sin(a)*s*.12,s*.05,s*.04);ctx.fill();}});

// Kraken Matron: the mother of krakens, who drags ships down off this coast. A vast bulbous mantle of deep plum-violet
// mottled with shifting rose and gold spots and crowned with a ridge of horn-like spines; two huge golden eyes with
// dark slit pupils under heavy lids; a dozen thick writhing tentacles pale-pink beneath with rows of suckers, curling
// and coiling, one wrapped around a broken ship's mast; she heaves up out of the surf, and lashes her arms when angry.
maLook('krakenmatron',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=t*(angry?3:1.4)+ph,C='#7a3a8a',CL='#d8a0e0',CD='#1a0820',op=ctx.globalCompositeOperation,R=seeded(64);
  ctx.fillStyle='rgba(30,90,130,.55)';ctx.beginPath();ctx.ellipse(0,-s*.02,s*1.5,s*.32,0,0,7);ctx.fill();ctx.strokeStyle='rgba(220,245,255,.5)';ctx.lineWidth=s*.015;for(let i=0;i<2;i++){const k=((t*.4+i*.5)%1);maE(0,-s*.02,s*(.8+k*.6),s*(.15+k*.15));ctx.stroke();}
  const arm=(i,n,far)=>{const k=i/(n-1),base=-s*.65+k*s*1.3,dir=(k-.5)*2,ph2=w+i*1.1+(far?2:0),reach=s*(.7+Math.abs(dir)*.5),c=far?maS(C,-30):C;const pts=[];
    for(let j=0;j<=14;j++){const u=j/14,curl=u>.6?(u-.6)*2.5:0;const x=base+dir*u*reach+Math.sin(ph2+u*3)*s*.12*u+Math.cos(ph2+curl*4)*curl*s*.15*Math.sign(dir||1);const y=-s*.4+u*s*.35-Math.sin(u*Math.PI)*s*(far?.55:.35)-Math.sin(ph2)*s*.15*u-curl*Math.sin(ph2*1.3)*s*.4;pts.push([x,y,s*(.15*(1-u*.85))]);}
    maTube(pts,c,CD,far?null:'#f0c8d8',false);if(!far)for(let j=2;j<13;j+=2){const [x,y,r]=pts[j];ctx.fillStyle='#f8e0e8';maE(x+r*.2,y+r*.55,r*.32,r*.26);ctx.fill();ctx.strokeStyle='rgba(120,40,80,.5)';ctx.lineWidth=r*.08;ctx.stroke();}};
  for(let i=0;i<5;i++)arm(i,5,true);
  // broken mast held in one arm
  ctx.save();ctx.translate(-s*1.05,-s*.9+Math.sin(w)*s*.05);ctx.rotate(-.35+Math.sin(w*.7)*.1);ctx.fillStyle='#6a4a28';ctx.fillRect(-s*.06,-s*.9,s*.12,s*1.3);ctx.strokeStyle='#2a1a08';ctx.lineWidth=s*.015;ctx.strokeRect(-s*.06,-s*.9,s*.12,s*1.3);ctx.fillStyle='#5a3a18';ctx.fillRect(-s*.4,-s*.7,s*.8,s*.06);
  ctx.fillStyle='rgba(230,220,190,.85)';ctx.beginPath();ctx.moveTo(-s*.38,-s*.64);ctx.lineTo(s*.35,-s*.64);ctx.lineTo(s*.2+Math.sin(t*2)*s*.04,-s*.1);ctx.lineTo(-s*.1,-s*.25);ctx.lineTo(-s*.3,-s*.05);ctx.closePath();ctx.fill();ctx.strokeStyle='#6a5a3a';ctx.lineWidth=s*.008;ctx.stroke();
  ctx.fillStyle='#e8e0d0';ctx.beginPath();ctx.moveTo(-s*.06,-s*.9);ctx.lineTo(-s*.02,-s*1.0);ctx.lineTo(s*.03,-s*.92);ctx.lineTo(s*.06,-s*.98);ctx.lineTo(s*.06,-s*.9);ctx.fill();ctx.restore();
  ctx.strokeStyle=C;ctx.lineWidth=s*.15;ctx.lineCap='round';ctx.beginPath();ctx.arc(-s*1.05,-s*.7,s*.14,-.5,4);ctx.stroke();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  // mantle
  const by=-s*1.45+Math.sin(w*.8)*s*.06;const B=new Path2D();B.moveTo(-s*.62,-s*.4);B.bezierCurveTo(-s*.9,-s*1.3,-s*.55,-s*2.4,s*0,by-s*.95);B.bezierCurveTo(s*.55,-s*2.4,s*.9,-s*1.3,s*.62,-s*.4);B.quadraticCurveTo(0,-s*.25,-s*.62,-s*.4);B.closePath();
  maFillP(B,0,-s*1.3,s*.9,C,CL,CD);ctx.save();ctx.clip(B);for(let i=0;i<26;i++){const x=(R()-.5)*s*1.5,y=-s*(.5+R()*1.6),pk=.5+.5*Math.sin(t*(angry?5:1.5)+i*1.9);ctx.fillStyle=(i%3?'rgba(240,120,170,':'rgba(250,200,90,')+(.15+.35*pk).toFixed(3)+')';maE(x,y,s*(.04+R()*.05),s*(.03+R()*.04));ctx.fill();}
  ctx.fillStyle='rgba(255,255,255,.3)';maE(-s*.3,-s*1.75,s*.2,s*.35,.3);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.03;ctx.stroke(B);
  for(let i=0;i<7;i++){const a=-2.6+i*.35,x=Math.cos(a)*s*.55,y=-s*1.7+Math.sin(a)*s*.6;ctx.save();ctx.translate(x,y);ctx.rotate(a+Math.PI/2);ctx.beginPath();ctx.moveTo(-s*.05,0);ctx.lineTo(0,-s*(.18+(i%2)*.08));ctx.lineTo(s*.05,0);ctx.closePath();maFillLit(0,-s*.08,s*.08,'#e8c8a8','#fff4e0','#5a3a2a');ctx.strokeStyle=CD;ctx.lineWidth=s*.01;ctx.stroke();ctx.restore();}
  // eyes
  for(const [ex,big] of [[-s*.22,.85],[s*.25,1]]){const ey=-s*.95,r=s*.17*big;maBody(ex,ey,r,r*.85,'#e8b830',{lite:'#fff4b0',edge:CD,lw:s*.02});ctx.fillStyle='#0a0602';maE(ex+r*.1,ey,r*.25,r*.75);ctx.fill();ctx.fillStyle='#fff';maE(ex-r*.25,ey-r*.35,r*.15,r*.12);ctx.fill();
    const lid=angry?.35:.15+Math.max(0,Math.sin(t*.5+ph))**20*.7;ctx.fillStyle=C;ctx.beginPath();ctx.ellipse(ex,ey,r*1.05,r*.9,0,Math.PI,Math.PI*2);ctx.lineTo(ex+r*1.05,ey-r*.9+lid*r*1.8);ctx.lineTo(ex-r*1.05,ey-r*.9+lid*r*1.8);ctx.closePath();ctx.save();ctx.beginPath();ctx.ellipse(ex,ey,r*1.02,r*.88,0,0,7);ctx.clip();ctx.fillStyle=maS(C,-10);ctx.fillRect(ex-r*1.1,ey-r,r*2.2,lid*r*1.8);ctx.restore();
    ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(ex-r,ey-r*.9+lid*r*1.8+(angry?(ex<0?-r*.2:r*.2):0));ctx.lineTo(ex+r,ey-r*.9+lid*r*1.8-(angry?(ex<0?-r*.2:r*.2):0));ctx.stroke();}
  for(let i=0;i<7;i++)arm(i,7,false);});

/* =============== Hollowmoor =============== */

// Will-o'-Lantern: a lost lantern that still walks the moor, carrying a soul. An old iron lantern, rusted, with a
// peaked hood and a ring at the top, its glass panes cracked; inside, a ghostly green-white flame with a small sad
// face; it floats with a trail of pale green mist and a broken length of chain swinging below; it bobs slowly,
// beckoning, and when angry the flame flares and the face screams.
maLook('moorlantern',.7,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.05+Math.sin(t*1.5+ph)*s*.12,sw=Math.sin(t*1.2+ph)*.12,op=ctx.globalCompositeOperation,fl=(.7+.3*Math.sin(t*9+ph)*Math.sin(t*5.3))*(angry?1.3:1),I='#3a3430',IL='#8a8078',ID='#0a0806';
  ctx.fillStyle='rgba(20,40,20,.2)';maE(0,0,s*.5,s*.12);ctx.fill();
  ctx.globalCompositeOperation='lighter';maGlow(0,fy,s*.95,'#9affa8',.22*fl);ctx.globalCompositeOperation=op;
  for(let i=0;i<5;i++){const k=((t*.4+i/5+ph*.1)%1);ctx.fillStyle=`rgba(180,255,190,${(.25*(1-k)).toFixed(3)})`;maE(-s*.2-k*s*.7,fy+s*.2+Math.sin(k*6+i)*s*.1,s*(.08+k*.1),s*(.05+k*.06));ctx.fill();}
  ctx.save();ctx.translate(0,fy-s*.45);ctx.rotate(sw);
  // ring and hanging hook
  ctx.strokeStyle=I;ctx.lineWidth=s*.035;ctx.beginPath();ctx.arc(0,-s*.12,s*.08,0,7);ctx.stroke();
  // roof
  ctx.beginPath();ctx.moveTo(-s*.25,s*.1);ctx.lineTo(0,-s*.06);ctx.lineTo(s*.25,s*.1);ctx.closePath();maFillLit(0,s*.03,s*.2,I,IL,ID);ctx.strokeStyle=ID;ctx.lineWidth=s*.012;ctx.stroke();ctx.fillStyle=I;ctx.fillRect(-s*.28,s*.08,s*.56,s*.06);
  // glass and flame
  const gx=-s*.2,gw=s*.4,gy=s*.14,gh=s*.55;ctx.fillStyle='rgba(40,70,50,.6)';ctx.fillRect(gx,gy,gw,gh);
  ctx.save();ctx.beginPath();ctx.rect(gx,gy,gw,gh);ctx.clip();ctx.globalCompositeOperation='lighter';maGlow(0,gy+gh*.55,s*.35,'#9affb0',.7*fl);ctx.globalCompositeOperation=op;
  const fh=gh*.75*(angry?1.15:1);ctx.beginPath();ctx.moveTo(-s*.12,gy+gh*.92);ctx.bezierCurveTo(-s*.16,gy+gh*.5,-s*.05+Math.sin(t*7)*s*.03,gy+gh*.4,Math.sin(t*6)*s*.04,gy+gh-fh);ctx.bezierCurveTo(s*.05+Math.sin(t*7)*s*.03,gy+gh*.4,s*.16,gy+gh*.5,s*.12,gy+gh*.92);ctx.closePath();
  const fg=ctx.createLinearGradient(0,gy+gh,0,gy);fg.addColorStop(0,'rgba(255,255,240,.95)');fg.addColorStop(.5,'rgba(170,255,180,.9)');fg.addColorStop(1,'rgba(90,220,120,.4)');ctx.fillStyle=fg;ctx.fill();
  const fx=0,fyy=gy+gh*.66;ctx.fillStyle='#1a4a2a';if(angry){maE(fx-s*.04,fyy-s*.03,s*.02,s*.025);ctx.fill();maE(fx+s*.04,fyy-s*.03,s*.02,s*.025);ctx.fill();maE(fx,fyy+s*.04,s*.03,s*.04);ctx.fill();}else{ctx.strokeStyle='#1a4a2a';ctx.lineWidth=s*.012;ctx.beginPath();ctx.arc(fx-s*.04,fyy-s*.04,s*.018,.3,2.8);ctx.moveTo(fx+s*.058,fyy-s*.04);ctx.arc(fx+s*.04,fyy-s*.04,s*.018,.3,2.8);ctx.stroke();ctx.beginPath();ctx.arc(fx,fyy+s*.05,s*.02,3.6,5.8);ctx.stroke();}
  ctx.restore();
  // frame bars and crack
  ctx.strokeStyle=I;ctx.lineWidth=s*.04;ctx.strokeRect(gx,gy,gw,gh);ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(0,gy);ctx.lineTo(0,gy+gh);ctx.stroke();ctx.strokeStyle=ID;ctx.lineWidth=s*.008;ctx.strokeRect(gx-s*.02,gy-s*.02,gw+s*.04,gh+s*.04);
  ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=s*.006;ctx.beginPath();ctx.moveTo(gx+s*.05,gy+s*.08);ctx.lineTo(gx+s*.12,gy+s*.2);ctx.lineTo(gx+s*.08,gy+s*.3);ctx.moveTo(gx+s*.12,gy+s*.2);ctx.lineTo(gx+s*.17,gy+s*.24);ctx.stroke();
  ctx.fillStyle='rgba(140,70,30,.55)';maE(gx+s*.02,gy+gh*.3,s*.03,s*.06);ctx.fill();maE(gx+gw-s*.02,gy+gh*.7,s*.025,s*.05);ctx.fill();
  // base
  ctx.beginPath();ctx.moveTo(-s*.26,gy+gh);ctx.lineTo(s*.26,gy+gh);ctx.lineTo(s*.2,gy+gh+s*.08);ctx.lineTo(-s*.2,gy+gh+s*.08);ctx.closePath();maFillLit(0,gy+gh,s*.2,I,IL,ID);ctx.stroke();
  // chain
  const cs=Math.sin(t*1.8+ph)*.3;ctx.save();ctx.translate(s*.05,gy+gh+s*.08);ctx.rotate(cs);ctx.strokeStyle='#5a5048';ctx.lineWidth=s*.012;for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(0,s*(.04+i*.07),s*(i%2?.015:.03),s*.04,0,0,7);ctx.stroke();}ctx.restore();
  ctx.restore();});

// Barrow Hound: a corpse-hound that hunts for the barrow dead. A gaunt black-grey wolfhound, so thin its ribs and spine
// show through ragged, peeling fur; jagged bone spurs along its back; a long skull-like head with torn ears, green
// grave-light burning in its eye sockets and leaking from its jaws; long claws; green mist steams off it; it lopes, head
// low, and howls green fire when angry.
maLook('barrowhound',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*10:0,bob=mv?Math.abs(Math.sin(run))*s*.06:0,C='#4a4a56',CL='#8a8a98',CD='#08080c',B2='#d8d0c0',op=ctx.globalCompositeOperation,glow=.6+.4*Math.sin(t*(angry?8:2)+ph),R=seeded(191);
  maGround(s*1.1);
  for(let i=0;i<4;i++){const k=((t*.6+i/4+ph*.1)%1);ctx.fillStyle=`rgba(120,220,130,${(.2*(1-k)).toFixed(3)})`;maE(-s*.3+i*s*.25,-s*.8-k*s*.5,s*(.08+k*.1),s*(.05+k*.06));ctx.fill();}
  const leg=(hx,p,front,far)=>{const sw=mv?Math.sin(run+p):Math.sin(t*.5+ph)*.03,c=far?maS(C,-30):C,fx=hx+sw*s*.3,fy=-(mv?Math.max(0,Math.cos(run+p))*s*.12:0);
    if(front)maLeg(hx,-s*.6,hx+s*.02+sw*s*.1,-s*.3,fx,fy,s*.065,c);else{maBody(hx,-s*.66,s*.13,s*.16,c,{lite:far?c:CL,edge:CD,lw:s*.01});maLeg(hx+s*.03,-s*.58,hx-s*.12+sw*s*.1,-s*.28,fx,fy,s*.065,c);}
    ctx.strokeStyle=B2;ctx.lineWidth=s*.012;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(fx+s*.02,fy-s*.02);ctx.lineTo(fx+s*(.08+i*.015),fy+s*(.0-i*.015));ctx.stroke();}};
  leg(-s*.42,Math.PI,false,true);leg(s*.35,0,true,true);
  ctx.save();ctx.translate(0,-bob);
  // ragged tail
  ctx.save();ctx.translate(-s*.6,-s*.8);ctx.rotate(-.3+Math.sin(t*(mv?8:2)+ph)*.15);ctx.strokeStyle=C;ctx.lineWidth=s*.06;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-s*.2,s*.05,-s*.35,s*.2);ctx.stroke();maFur(-s*.2,s*.08,s*.12,s*.06,C,8,s*.06,1.2,3.6);ctx.restore();
  // spine spurs
  for(let i=0;i<7;i++){const x=-s*.5+i*s*.15;ctx.fillStyle=B2;ctx.beginPath();ctx.moveTo(x-s*.03,-s*.86);ctx.lineTo(x-s*.06,-s*(1.0+Math.sin(i/6*Math.PI)*.1));ctx.lineTo(x+s*.03,-s*.86);ctx.closePath();ctx.fill();ctx.strokeStyle='#4a4438';ctx.lineWidth=s*.008;ctx.stroke();}
  // body: gaunt, with a tucked belly
  const B=new Path2D();B.moveTo(-s*.62,-s*.82);B.bezierCurveTo(-s*.6,-s*.96,s*.25,-s*.98,s*.42,-s*.88);B.bezierCurveTo(s*.55,-s*.78,s*.5,-s*.6,s*.32,-s*.55);B.quadraticCurveTo(s*.0,-s*.58,-s*.15,-s*.7);B.quadraticCurveTo(-s*.4,-s*.62,-s*.6,-s*.66);B.quadraticCurveTo(-s*.68,-s*.74,-s*.62,-s*.82);B.closePath();
  maFillP(B,0,-s*.8,s*.55,C,CL,CD);ctx.save();ctx.clip(B);ctx.strokeStyle='rgba(216,208,192,.55)';ctx.lineWidth=s*.018;for(let i=0;i<6;i++){const x=s*(-.05+i*.07);ctx.beginPath();ctx.moveTo(x,-s*.9);ctx.quadraticCurveTo(x+s*.05,-s*.72,x+s*.02,-s*.58);ctx.stroke();}
  for(let i=0;i<5;i++){ctx.fillStyle='rgba(20,20,26,.6)';maE(-s*.5+R()*s*.8,-s*(.7+R()*.2),s*.04,s*.025);ctx.fill();}maStrands(0,-s*.8,s*.55,s*.18,C,40,s*.05,191);ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.016;ctx.stroke(B);
  maFur(-s*.1,-s*.88,s*.45,s*.08,C,10,s*.06,3.4,6.0);
  // head: long skull-like
  const lower=angry?-.2+Math.sin(t*3)*.05:.15,hx=s*.48,hy=-s*.88;ctx.save();ctx.translate(hx,hy);ctx.rotate(lower);
  for(const [ex,far] of [[-s*.08,1],[s*.0,0]]){ctx.beginPath();ctx.moveTo(ex-s*.04,-s*.06);ctx.lineTo(ex-s*.08,-s*.22);ctx.lineTo(ex-s*.04,-s*.18);ctx.lineTo(ex-s*.02,-s*.24);ctx.lineTo(ex+s*.05,-s*.06);ctx.closePath();maFillLit(ex,-s*.12,s*.1,far?maS(C,-25):C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.01;ctx.stroke();}
  ctx.beginPath();ctx.moveTo(-s*.12,-s*.08);ctx.quadraticCurveTo(s*.0,-s*.14,s*.15,-s*.06);ctx.lineTo(s*.38,s*.0);ctx.quadraticCurveTo(s*.4,s*.05,s*.36,s*.06);ctx.lineTo(s*.1,s*.1);ctx.quadraticCurveTo(-s*.12,s*.1,-s*.12,-s*.08);ctx.closePath();maFillLit(s*.1,-s*.02,s*.25,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
  ctx.save();ctx.clip();ctx.fillStyle='rgba(216,208,192,.6)';maE(s*.2,-s*.04,s*.15,s*.03);ctx.fill();ctx.restore();
  ctx.fillStyle='#050805';maE(s*.08,-s*.04,s*.04,s*.035);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(s*.08,-s*.04,s*.09,'#6aff7a',.7*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#d0ffd8';maE(s*.09,-s*.04,s*.015,s*.015);ctx.fill();
  const jaw=angry?.15+Math.abs(Math.sin(t*5))*.25:.05;ctx.save();ctx.translate(s*.05,s*.08);ctx.rotate(jaw);ctx.fillStyle=maS(C,-10);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.28,-s*.01);ctx.lineTo(s*.25,s*.04);ctx.lineTo(0,s*.05);ctx.closePath();ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.01;ctx.stroke();ctx.fillStyle=B2;for(let i=0;i<4;i++){const x=s*(.08+i*.05);ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+s*.01,-s*.04);ctx.lineTo(x+s*.02,0);ctx.fill();}ctx.restore();
  if(jaw>.1){ctx.globalCompositeOperation='lighter';maGlow(s*.25,s*.1,s*.12,'#6aff7a',.6*glow);ctx.globalCompositeOperation=op;}
  if(angry){for(let i=0;i<5;i++){const k=((t*1.5+i/5)%1);ctx.fillStyle=`rgba(140,255,150,${(.5*(1-k)).toFixed(3)})`;maE(s*.4+k*s*.6,s*.08-k*s*.15+Math.sin(i*2)*s*.06*k,s*(.04+k*.08),s*(.03+k*.06));ctx.fill();}}
  ctx.restore();
  ctx.restore();
  leg(-s*.36,0,false,false);leg(s*.42,Math.PI,true,false);});

// Bog Wight: a corpse the moor would not keep down. A tall hunched figure of dark peat and bones wrapped in rotting moss
// and trailing bog-weed, a ragged hood of matted reeds over a grey-green skull face with burning green pinpoint eyes and
// a lipless grin; long bony arms with hooked black claws; mud drips from it and marsh-lights flicker round it; it
// shambles forward, swaying, and reaches out with its claws when angry.
maLook('bogwight',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*3.5:0,sway=Math.sin(t*(mv?3.5:1)+ph)*.06,C='#3e4a36',CL='#7a8a68',CD='#0a0e08',BN='#c8c0a8',op=ctx.globalCompositeOperation,glow=.6+.4*Math.sin(t*(angry?7:2)+ph),R=seeded(192);
  maGround(s*.95);
  const leg=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.05:0,c=far?maS(C,-30):C;maLeg(x,-s*.7,x+s*.05+sw*s*.06,-s*.35-l,x+sw*s*.12,-l,s*.075,c);ctx.strokeStyle=BN;ctx.lineWidth=s*.014;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(x+sw*s*.12,-l);ctx.lineTo(x+sw*s*.12+s*(.04+i*.03),-l+s*.01);ctx.stroke();}};
  const arm=(far)=>{const k=far?1:0,reach=angry?.9+Math.sin(t*3+k)*.2:Math.sin(t*1.2+ph+k)*.08,c=far?maS(C,-30):C;ctx.save();ctx.translate(s*(.22-k*.3),-s*1.4);ctx.rotate(.3-reach);
    ctx.strokeStyle=CD;ctx.lineCap='round';ctx.lineWidth=s*.1;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.05,s*.42);ctx.lineTo(s*.12,s*.8);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.07;ctx.stroke();ctx.strokeStyle=BN;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(s*.06,s*.45);ctx.lineTo(s*.11,s*.75);ctx.stroke();
    ctx.strokeStyle='#14100a';ctx.lineWidth=s*.022;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(s*.12,s*.8);ctx.quadraticCurveTo(s*(.1+i*.04),s*.95,s*(.06+i*.05),s*1.02);ctx.stroke();}
    for(let i=0;i<2;i++){ctx.strokeStyle='#4a6a2a';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(s*.02,s*.2+i*s*.25);ctx.quadraticCurveTo(-s*.05+Math.sin(t*2+i)*s*.03,s*.35+i*s*.25,-s*.03,s*.5+i*s*.25);ctx.stroke();}ctx.restore();};
  leg(-s*.12,Math.PI,true);arm(true);
  ctx.save();ctx.translate(0,-s*.7);ctx.rotate(sway);ctx.translate(0,s*.7);
  // body: a shroud of moss and peat
  const B=new Path2D();B.moveTo(-s*.25,-s*1.55);B.bezierCurveTo(-s*.5,-s*1.3,-s*.45,-s*.9,-s*.4,-s*.6);for(let i=0;i<=8;i++){const x=-s*.4+i*s*.1;B.lineTo(x,-s*(.55-(i%2)*.1)+Math.sin(t*2+i)*s*.02);}B.bezierCurveTo(s*.42,-s*1.0,s*.4,-s*1.35,s*.25,-s*1.55);B.closePath();
  maFillP(B,0,-s*1.1,s*.55,C,CL,CD);ctx.save();ctx.clip(B);for(let i=0;i<30;i++){ctx.fillStyle=R()<.5?'rgba(90,120,50,.5)':'rgba(30,24,14,.4)';maE((R()-.5)*s*.8,-s*(.6+R()*.95),s*(.04+R()*.05),s*(.03+R()*.03));ctx.fill();}
  ctx.strokeStyle='rgba(200,190,160,.6)';ctx.lineWidth=s*.02;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-s*.12,-s*(1.25-i*.1));ctx.quadraticCurveTo(s*.05,-s*(1.2-i*.1),s*.2,-s*(1.25-i*.1));ctx.stroke();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.018;ctx.stroke(B);
  for(let i=0;i<5;i++){const x=-s*.35+i*s*.17;ctx.strokeStyle=i%2?'#4a6a2a':'#5a7a32';ctx.lineWidth=s*.025;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,-s*.6);ctx.quadraticCurveTo(x+Math.sin(t*2+i)*s*.04,-s*.4,x+Math.sin(t*2+i+1)*s*.05,-s*.25);ctx.stroke();}
  // hood of reeds and skull face
  const hx=s*.12,hy=-s*1.62;ctx.beginPath();ctx.moveTo(hx-s*.28,hy+s*.18);ctx.bezierCurveTo(hx-s*.3,hy-s*.25,hx+s*.0,hy-s*.35,hx+s*.22,hy-s*.15);ctx.lineTo(hx+s*.25,hy+s*.18);ctx.closePath();maFillLit(hx-s*.05,hy-s*.05,s*.25,'#4a5a30','#8a9a58','#0e1408');ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  ctx.strokeStyle='rgba(140,160,80,.6)';ctx.lineWidth=s*.01;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(hx-s*.25+i*s*.07,hy-s*.15+Math.abs(i-2.5)*s*.04);ctx.lineTo(hx-s*.26+i*s*.07,hy+s*.18);ctx.stroke();}
  maBody(hx+s*.08,hy+s*.03,s*.14,s*.15,'#8a9480',{lite:'#c8d0b8',edge:'#1a2014',lw:s*.012});
  for(const ex of [hx+s*.03,hx+s*.15]){ctx.fillStyle='#040604';maE(ex,hy,s*.04,s*.045);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(ex,hy,s*.07,'#7aff6a',.7*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#e0ffd0';maE(ex,hy,s*.012,s*.012);ctx.fill();}
  ctx.fillStyle='#040604';ctx.beginPath();ctx.moveTo(hx+s*.08,hy+s*.06);ctx.lineTo(hx+s*.06,hy+s*.1);ctx.lineTo(hx+s*.1,hy+s*.1);ctx.fill();ctx.fillStyle='#1a1a10';ctx.fillRect(hx+s*.0,hy+s*.12,s*.17,s*.04);ctx.strokeStyle='#c8c0a8';ctx.lineWidth=s*.008;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(hx+s*(.01+i*.03),hy+s*.12);ctx.lineTo(hx+s*(.01+i*.03),hy+s*.16);ctx.stroke();}
  ctx.restore();
  leg(s*.12,0,false);arm(false);
  for(let i=0;i<3;i++){const k=((t*.7+i/3+ph*.1)%1);ctx.fillStyle=`rgba(50,40,20,${(.7*(1-k)).toFixed(3)})`;maE(-s*.2+i*s*.2,-s*.55+k*s*.5,s*.02,s*.03);ctx.fill();}
  ctx.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const a=t*.9+i*2.1,x=Math.cos(a)*s*.6,y=-s*1.0+Math.sin(a*1.3)*s*.3,tw=.4+.6*Math.max(0,Math.sin(t*3+i*2));maGlow(x,y,s*.07,'#9aff8a',.5*tw);}ctx.globalCompositeOperation=op;});

// Gallows Raven: a huge raven that waits on the moor gibbets. Ragged glossy black feathers with a blue-violet oily sheen,
// tattered wing edges, a heavy grey-black beak, shaggy throat hackles, a cold red eye; strong scaled grey feet with a
// frayed length of gallows rope tangled round one; it beats along on slow heavy wings, and caws, wings flared, when angry.
maLook('gallowsraven',.6,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,beat=Math.sin(t*(mv||angry?7:3.5)+ph),fy=-s*1.0+Math.sin(t*1.3+ph)*s*.1,caw=angry?Math.abs(Math.sin(t*5)):0,C='#1e1e28',CL='#5a5a78',CD='#020204';
  ctx.fillStyle='rgba(0,0,0,.2)';maE(0,0,s*.6,s*.13);ctx.fill();
  ctx.save();ctx.translate(0,fy);
  const wing=(far)=>{const a=beat*(far?.6:.75);ctx.save();ctx.translate(-s*.05,-s*.06);if(far)ctx.scale(.85,.85);ctx.rotate((far?.95:.55)+a);const c=far?maS(C,-5):C;
    const W=new Path2D();W.moveTo(s*.1,0);W.quadraticCurveTo(-s*.4,-s*.35,-s*1.1,-s*.2);for(let i=0;i<7;i++){const x=-s*1.1+i*s*.17,y=-s*.15+i*s*.035;W.lineTo(x+s*.05,y+s*.08);W.lineTo(x+s*.12,y+s*.03);}W.quadraticCurveTo(-s*.3,s*.15,s*.1,s*.12);W.closePath();maFillP(W,-s*.5,-s*.05,s*.6,c,CL,CD);
    ctx.save();ctx.clip(W);ctx.strokeStyle='rgba(120,110,200,.35)';ctx.lineWidth=s*.012;for(let i=0;i<7;i++){ctx.beginPath();ctx.moveTo(-s*.1-i*s*.14,-s*.02);ctx.lineTo(-s*.15-i*s*.14,s*.1);ctx.stroke();}ctx.fillStyle='rgba(140,130,230,.25)';maE(-s*.45,-s*.12,s*.4,s*.05,-.15);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke(W);ctx.restore();};
  wing(true);
  // tail
  ctx.beginPath();ctx.moveTo(-s*.25,-s*.04);ctx.lineTo(-s*.62,-s*.1);ctx.lineTo(-s*.58,s*.0);ctx.lineTo(-s*.65,s*.08);ctx.lineTo(-s*.25,s*.08);ctx.closePath();maFillLit(-s*.45,0,s*.2,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.01;ctx.stroke();
  // feet and rope
  for(const x of [-s*.02,s*.06]){ctx.strokeStyle='#4a4a50';ctx.lineWidth=s*.022;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,s*.1);ctx.lineTo(x-s*.04,s*.2);ctx.lineTo(x+s*.02,s*.23);ctx.moveTo(x-s*.04,s*.2);ctx.lineTo(x-s*.08,s*.23);ctx.stroke();}
  const rs=Math.sin(t*1.5+ph)*.25;ctx.save();ctx.translate(-s*.04,s*.2);ctx.rotate(rs);ctx.strokeStyle='#8a7048';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-s*.05,s*.2,s*.02,s*.42);ctx.stroke();ctx.strokeStyle='rgba(60,40,20,.6)';ctx.lineWidth=s*.008;for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(-s*.02,s*i*.05);ctx.lineTo(s*.015,s*(i*.05+.02));ctx.stroke();}ctx.strokeStyle='#8a7048';ctx.lineWidth=s*.012;for(const k of [-1,0,1]){ctx.beginPath();ctx.moveTo(s*.02,s*.42);ctx.lineTo(s*(.02+k*.03),s*.5);ctx.stroke();}ctx.restore();
  // body
  maBody(0,0,s*.34,s*.17,C,{lite:CL,edge:CD,lw:s*.012});maFur(s*.18,s*.02,s*.12,s*.12,C,10,s*.07,.4,2.6);
  // head
  const hx=s*.33,hy=-s*.1;maBody(hx,hy,s*.14,s*.12,C,{lite:CL,edge:CD,lw:s*.012});maFur(hx-s*.02,hy+s*.06,s*.1,s*.06,C,8,s*.06,.5,2.5);
  ctx.save();ctx.translate(hx+s*.1,hy+s*.0);ctx.beginPath();ctx.moveTo(0,-s*.05);ctx.quadraticCurveTo(s*.2,-s*.06,s*.3,s*.01);ctx.lineTo(0,s*.0);ctx.closePath();maFillLit(s*.12,-s*.02,s*.12,'#2a2a30','#6a6a78','#050506');ctx.strokeStyle=CD;ctx.lineWidth=s*.008;ctx.stroke();
  ctx.save();ctx.rotate(caw*.4);ctx.beginPath();ctx.moveTo(0,s*.005);ctx.lineTo(s*.25,s*.015);ctx.lineTo(0,s*.04);ctx.closePath();ctx.fillStyle='#1a1a20';ctx.fill();ctx.stroke();ctx.restore();ctx.restore();
  ctx.fillStyle='#000';maE(hx+s*.05,hy-s*.03,s*.028,s*.028);ctx.fill();ctx.fillStyle='#d82020';maE(hx+s*.05,hy-s*.03,s*.018,s*.018);ctx.fill();ctx.fillStyle='#200';maE(hx+s*.055,hy-s*.03,s*.008,s*.008);ctx.fill();
  wing(false);
  ctx.restore();});

// The Barrow Queen: the dead queen of the barrows, risen in her grave-clothes. A tall pale spectre in a long tattered
// gown of grey-lilac silk and lace that frays away into mist below; a sheer black funeral veil over long white hair, a
// tall black iron crown set with pale grave-stones; a gaunt grey face with sunken red eyes; skeletal hands, one raised
// holding a black sceptre topped with a skull, the other trailing a long veil; grave candles float round her, and
// ghost-lights rise from the ground; she glides, and the candles flare and her veil lifts in a cold wind when angry.
maLook('barrowqueen',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*.2+Math.sin(t*1.1+ph)*s*.06,C='#b8b0c8',CL='#f0ecf8',CD='#1a1424',op=ctx.globalCompositeOperation,glow=(.6+.4*Math.sin(t*(angry?6:1.4)+ph))*(angry?1.3:1),wind=angry?.5+.3*Math.sin(t*3):Math.sin(t*.8+ph)*.15;
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*1.3,s*1.4,'#c8b8ff',.1+.08*glow);ctx.globalCompositeOperation=op;maGround(s*1.05);
  for(let i=0;i<5;i++){const k=((t*.3+i/5+ph*.1)%1);ctx.globalCompositeOperation='lighter';maGlow(-s*.8+i*s*.4,-k*s*1.5,s*.1,'#b8c8ff',.4*Math.sin(k*Math.PI));ctx.globalCompositeOperation=op;}
  const candle=(i,front)=>{const a=t*.6+i*1.571,z=Math.sin(a);if((z>0)!==front)return;const x=Math.cos(a)*s*.95,y=-s*1.1+Math.sin(a*1.5+i)*s*.25+fy;ctx.fillStyle='#e8e0d0';ctx.fillRect(x-s*.03,y,s*.06,s*.18);ctx.strokeStyle='#6a6058';ctx.lineWidth=s*.006;ctx.strokeRect(x-s*.03,y,s*.06,s*.18);ctx.fillStyle='#e8e0d0';maE(x+s*.025,y+s*.06,s*.01,s*.03);ctx.fill();
    const fl=(.8+.2*Math.sin(t*9+i))*(angry?1.4:1);ctx.globalCompositeOperation='lighter';maGlow(x,y-s*.04,s*.12*fl,'#c8d8ff',.6);ctx.globalCompositeOperation=op;ctx.fillStyle='#f0f4ff';ctx.beginPath();ctx.moveTo(x-s*.018,y-s*.01);ctx.quadraticCurveTo(x,y-s*.1*fl,x+s*.018,y-s*.01);ctx.closePath();ctx.fill();};
  for(let i=0;i<4;i++)candle(i,false);
  ctx.save();ctx.translate(0,fy);
  // trailing veil behind
  ctx.fillStyle='rgba(30,24,40,.55)';ctx.beginPath();ctx.moveTo(-s*.05,-s*2.2);for(let i=0;i<=10;i++){const u=i/10;ctx.lineTo(-s*.1-u*s*(.8+wind*.6)+Math.sin(t*2+u*5)*s*.05,-s*2.2+u*s*(1.6-wind*.6));}for(let i=10;i>=0;i--){const u=i/10;ctx.lineTo(-s*.1-u*s*(.6+wind*.5)+Math.sin(t*2+u*5+1)*s*.05,-s*2.0+u*s*(1.8-wind*.6));}ctx.closePath();ctx.fill();
  // hair behind
  for(let i=0;i<7;i++){ctx.strokeStyle=i%2?'rgba(240,238,248,.9)':'rgba(210,205,225,.9)';ctx.lineWidth=s*.05;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.05+i*s*.03,-s*2.05);for(let j=1;j<=6;j++){const u=j/6;ctx.lineTo(-s*.08+i*s*.02-u*s*(.25+wind*.3)+Math.sin(t*1.5+u*4+i)*s*.03,-s*2.05+u*s*(1.0-wind*.2));}ctx.stroke();}
  // gown
  const B=new Path2D();B.moveTo(-s*.22,-s*1.65);B.bezierCurveTo(-s*.4,-s*1.2,-s*.65,-s*.6,-s*.75,-s*.15);for(let i=0;i<=12;i++){const x=-s*.75+i*s*.125;B.lineTo(x,-s*(.1+(i%2)*.15)+Math.sin(t*2.5+i)*s*.04);}B.bezierCurveTo(s*.6,-s*.6,s*.4,-s*1.2,s*.22,-s*1.65);B.closePath();
  const gg=ctx.createLinearGradient(0,-s*1.7,0,-s*.1);gg.addColorStop(0,'rgba(200,192,215,.97)');gg.addColorStop(.6,'rgba(160,150,185,.85)');gg.addColorStop(1,'rgba(160,150,190,.15)');ctx.fillStyle=gg;ctx.fill(B);
  ctx.save();ctx.clip(B);ctx.strokeStyle='rgba(60,50,80,.35)';ctx.lineWidth=s*.02;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(-s*.15+i*s*.06,-s*1.6);ctx.quadraticCurveTo(-s*.4+i*s*.16,-s*.9,-s*.65+i*s*.26,-s*.15);ctx.stroke();}
  ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=s*.008;for(let r=0;r<2;r++){const y=-s*(.75-r*.25);ctx.beginPath();for(let i=0;i<=24;i++){const x=-s*.6+i*s*.05;ctx.lineTo(x,y+(i%2)*s*.02);}ctx.stroke();for(let i=0;i<12;i++){ctx.beginPath();ctx.arc(-s*.58+i*s*.1,y+s*.02,s*.02,0,Math.PI);ctx.stroke();}}
  ctx.fillStyle='rgba(30,20,50,.6)';ctx.fillRect(-s*.25,-s*1.35,s*.5,s*.04);ctx.restore();ctx.strokeStyle='rgba(30,20,40,.7)';ctx.lineWidth=s*.015;ctx.stroke(B);
  // bodice and neck
  ctx.beginPath();ctx.moveTo(-s*.2,-s*1.35);ctx.quadraticCurveTo(-s*.24,-s*1.6,-s*.15,-s*1.75);ctx.lineTo(s*.15,-s*1.75);ctx.quadraticCurveTo(s*.24,-s*1.6,s*.2,-s*1.35);ctx.closePath();maFillLit(0,-s*1.55,s*.25,'#7a6a98','#c8b8e0','#20142c');ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
  ctx.fillStyle='#e8e4f0';ctx.beginPath();ctx.moveTo(-s*.15,-s*1.75);for(let i=0;i<=6;i++)ctx.lineTo(-s*.15+i*s*.05,-s*(1.8+(i%2)*.08));ctx.lineTo(s*.15,-s*1.75);ctx.closePath();ctx.fill();ctx.strokeStyle='#8a80a0';ctx.lineWidth=s*.006;ctx.stroke();
  // far arm trailing
  ctx.strokeStyle='#9a92a8';ctx.lineWidth=s*.035;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.15,-s*1.65);ctx.quadraticCurveTo(-s*.35,-s*1.3,-s*.4,-s*1.0);ctx.stroke();ctx.strokeStyle='rgba(200,195,215,.5)';ctx.lineWidth=s*.09;ctx.beginPath();ctx.moveTo(-s*.18,-s*1.6);ctx.quadraticCurveTo(-s*.4,-s*1.25,-s*.45-wind*s*.2,-s*.9);ctx.stroke();
  // head
  const hx=s*.05,hy=-s*2.0;maBody(hx,hy,s*.14,s*.17,'#a8a4b0',{lite:'#e0dce8',edge:'#2a2434',lw:s*.012});ctx.fillStyle='rgba(40,30,50,.45)';maE(hx-s*.04,hy+s*.06,s*.04,s*.05);ctx.fill();maE(hx+s*.1,hy+s*.06,s*.04,s*.05);ctx.fill();
  for(const ex of [hx-s*.02,hx+s*.09]){ctx.fillStyle='#140a14';maE(ex,hy-s*.01,s*.03,s*.025);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(ex,hy-s*.01,s*.07,'#ff3a4a',.7*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#ffd0d0';maE(ex,hy-s*.01,s*.01,s*.01);ctx.fill();}
  ctx.strokeStyle='#3a2a3a';ctx.lineWidth=s*.01;ctx.beginPath();ctx.moveTo(hx+s*.0,hy+s*.1);ctx.quadraticCurveTo(hx+s*.04,hy+s*(angry?.07:.12),hx+s*.08,hy+s*.1);ctx.stroke();
  // veil and crown
  ctx.fillStyle='rgba(20,14,28,.45)';ctx.beginPath();ctx.moveTo(hx-s*.2,hy-s*.12);ctx.quadraticCurveTo(hx,hy-s*.22,hx+s*.18,hy-s*.12);ctx.lineTo(hx+s*.2,hy+s*.02);ctx.quadraticCurveTo(hx+s*.0,hy+s*.06,hx-s*.22,hy+s*.25);ctx.closePath();ctx.fill();
  ctx.save();ctx.translate(hx,hy-s*.16);ctx.beginPath();ctx.moveTo(-s*.15,s*.04);ctx.lineTo(-s*.17,-s*.12);ctx.lineTo(-s*.1,-s*.05);ctx.lineTo(-s*.06,-s*.22);ctx.lineTo(0,-s*.07);ctx.lineTo(s*.06,-s*.24);ctx.lineTo(s*.1,-s*.06);ctx.lineTo(s*.17,-s*.14);ctx.lineTo(s*.15,s*.04);ctx.closePath();maFillLit(0,-s*.05,s*.18,'#2a2630','#6a6478','#050408');ctx.strokeStyle='#050408';ctx.lineWidth=s*.01;ctx.stroke();
  for(const [x,y] of [[-s*.06,-s*.12],[s*.06,-s*.14],[0,-s*.02]])maBody(x,y,s*.022,s*.028,'#c8d0e0',{lite:'#ffffff',edge:'#4a5060',lw:s*.004});ctx.restore();
  // near arm with the sceptre
  const ra=angry?-.7+Math.sin(t*3)*.15:-.2;ctx.save();ctx.translate(s*.18,-s*1.65);ctx.rotate(ra);ctx.strokeStyle='rgba(200,195,215,.55)';ctx.lineWidth=s*.09;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*.2,s*.15,s*.28,s*.38);ctx.stroke();ctx.strokeStyle='#9a92a8';ctx.lineWidth=s*.035;ctx.stroke();
  ctx.translate(s*.3,s*.42);ctx.rotate(-ra-.15);ctx.strokeStyle='#14101a';ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(0,s*.5);ctx.lineTo(0,-s*.75);ctx.stroke();ctx.strokeStyle='#4a4058';ctx.lineWidth=s*.015;ctx.stroke();
  maBody(0,-s*.83,s*.08,s*.085,'#e8e0d0',{lite:'#ffffff',edge:'#4a4438',lw:s*.008});ctx.fillStyle='#1a1410';maE(-s*.025,-s*.84,s*.02,s*.022);ctx.fill();maE(s*.03,-s*.84,s*.02,s*.022);ctx.fill();ctx.fillRect(-s*.03,-s*.78,s*.06,s*.015);
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*.84,s*.15,'#ff4a5a',.35*glow);ctx.globalCompositeOperation=op;
  ctx.strokeStyle='#d8d0c8';ctx.lineWidth=s*.012;for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(-s*.01+i*s*.01,-s*.02+i*s*.03,s*.035,s*.01,-.2,0,7);ctx.stroke();}ctx.restore();
  ctx.restore();
  for(let i=0;i<4;i++)candle(i,true);});

/* =============== Barrow Deeps B1 =============== */

// glowing cracks inside the current clip: jagged lines of hot light with a soft glow (used for lava and embers)
function maLavaCracks(x,y,rx,ry,n,seed,col,a){const R=seeded(seed),op=ctx.globalCompositeOperation;ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.lineJoin='round';
  for(let i=0;i<n;i++){let px=x+(R()-.5)*rx*2,py=y+(R()-.5)*ry*2;const pts=[[px,py]];for(let j=0;j<4;j++){px+=(R()-.5)*rx*.55;py+=(R()-.5)*ry*.55;pts.push([px,py]);}
    for(const [w,al] of [[rx*.09,.25*a],[rx*.035,.9*a]]){ctx.strokeStyle=maC(col,al);ctx.lineWidth=Math.max(.5,w);ctx.beginPath();pts.forEach(([u,v],k)=>k?ctx.lineTo(u,v):ctx.moveTo(u,v));ctx.stroke();}}
  ctx.globalCompositeOperation=op;}

// Grave Crawler: a big carrion beetle that burrows through the barrow graves. A domed glossy shell of black-brown with
// a pale bone-white death's-head pattern, ridged wing cases with a bronze sheen, a small armoured head with jagged
// clicking mandibles and long feathered feelers, six spiny legs; grave dirt and a bone or two clings to it; it scuttles
// fast, and rears up spreading its wing cases when angry.
maLook('gravecrawler',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*14:0,bob=mv?Math.abs(Math.sin(w))*s*.025:0,rear=angry?.18+.06*Math.sin(t*5):0,spread=angry?.35+.15*Math.sin(t*6):0,C='#3a2e24',CL='#9a8268',CD='#0a0604',BN='#e8e0cc';
  maGround(s*1.1);
  const leg=(i,far)=>{const k=i-1,hx=k*s*.22,p=w+i*2.1+(far?Math.PI:0),l=mv?Math.max(0,Math.cos(p))*s*.06:0,sw=mv?Math.sin(p)*s*.08:0,c=far?maS(C,-20):C,kx=hx+k*s*.18+(far?-s*.05:s*.05),fx=hx+k*s*.35+sw;
    ctx.lineCap='round';ctx.strokeStyle=CD;ctx.lineWidth=s*.065;ctx.beginPath();ctx.moveTo(hx,-s*.32);ctx.lineTo(kx,-s*.5-l);ctx.lineTo(fx,-l);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.04;ctx.stroke();
    ctx.strokeStyle=CD;ctx.lineWidth=s*.012;for(let u=.3;u<1;u+=.25){const x=kx+(fx-kx)*u,y=-s*.5-l+(s*.5)*u;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(k||1)*s*.04,y-s*.02);ctx.stroke();}};
  for(let i=0;i<3;i++)leg(i,true);
  ctx.save();ctx.translate(0,-bob);ctx.translate(s*.3,-s*.35);ctx.rotate(-rear);ctx.translate(-s*.3,s*.35);
  // wing cases
  const shell=(k)=>{ctx.save();ctx.translate(s*.2,-s*.58);ctx.rotate(-spread*k);ctx.translate(-s*.2,s*.58);const S=new Path2D();S.moveTo(s*.25,-s*.52);S.bezierCurveTo(s*.25,-s*.85,-s*.55,-s*.92,-s*.68,-s*.5);S.quadraticCurveTo(-s*.62,-s*.3,-s*.35,-s*.3);S.lineTo(s*.25,-s*.32);S.closePath();
    maFillP(S,-s*.2,-s*.6,s*.55,k?C:maS(C,-25),CL,CD);ctx.save();ctx.clip(S);ctx.strokeStyle='rgba(10,6,4,.5)';ctx.lineWidth=s*.015;for(let i=1;i<5;i++){ctx.beginPath();ctx.moveTo(s*.2,-s*(.35+i*.1));ctx.quadraticCurveTo(-s*.2,-s*(.4+i*.1),-s*.65,-s*(.35+i*.06));ctx.stroke();}
    const sh=ctx.createLinearGradient(-s*.4,-s*.8,s*.1,-s*.4);sh.addColorStop(0,'rgba(200,150,80,0)');sh.addColorStop(.5,'rgba(200,150,80,.3)');sh.addColorStop(1,'rgba(200,150,80,0)');ctx.fillStyle=sh;ctx.fillRect(-s*.7,-s*.9,s*1.0,s*.6);
    if(k){// death's head
      const dx=-s*.18,dy=-s*.62;ctx.fillStyle=BN;ctx.beginPath();ctx.ellipse(dx,dy,s*.15,s*.12,0,0,7);ctx.fill();ctx.fillRect(dx-s*.08,dy+s*.06,s*.16,s*.07);ctx.fillStyle=CD;maE(dx-s*.06,dy,s*.04,s*.04);ctx.fill();maE(dx+s*.06,dy,s*.04,s*.04);ctx.fill();ctx.beginPath();ctx.moveTo(dx,dy+s*.03);ctx.lineTo(dx-s*.02,dy+s*.07);ctx.lineTo(dx+s*.02,dy+s*.07);ctx.fill();for(let i=0;i<4;i++)ctx.fillRect(dx-s*.065+i*s*.04,dy+s*.1,s*.012,s*.04);}
    ctx.fillStyle='rgba(255,240,220,.35)';maE(-s*.25,-s*.8,s*.2,s*.035,-.1);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke(S);ctx.restore();};
  if(spread>0){ctx.fillStyle='rgba(200,180,150,.35)';ctx.beginPath();ctx.moveTo(s*.2,-s*.55);ctx.quadraticCurveTo(-s*.4,-s*1.3,-s*.9,-s*.9);ctx.quadraticCurveTo(-s*.4,-s*.7,s*.2,-s*.45);ctx.fill();}
  shell(0);
  // pronotum and head
  maBody(s*.32,-s*.45,s*.16,s*.15,maS(C,5),{lite:CL,edge:CD,lw:s*.018});maBody(s*.48,-s*.42,s*.1,s*.09,C,{lite:CL,edge:CD,lw:s*.015});
  maEye(s*.52,-s*.46,s*.025,'#c83a1a',t,{seed:ph,noWhite:true,every:9,lid:C});
  const cl=angry?Math.abs(Math.sin(t*9))*.4:Math.max(0,Math.sin(t*2+ph))**6*.3;for(const k of [-1,1]){ctx.save();ctx.translate(s*.56,-s*.4+k*s*.02);ctx.rotate(k*(.35+cl));ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*.12,-k*s*.03,s*.17,k*s*.04);ctx.lineTo(s*.12,k*s*.03);ctx.lineTo(s*.1,k*s*.06);ctx.quadraticCurveTo(s*.05,k*s*.03,0,k*s*.03);ctx.closePath();ctx.fillStyle=k>0?'#4a3424':'#2a1c12';ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.008;ctx.stroke();ctx.restore();}
  for(const k of [0,1]){ctx.strokeStyle=k?'#6a5240':'#3a2a1c';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(s*.5,-s*.5);ctx.quadraticCurveTo(s*(.65+k*.05),-s*(.75+k*.05)+Math.sin(t*3+k)*s*.03,s*(.8+k*.08),-s*(.72+k*.08));ctx.stroke();for(let i=0;i<4;i++){const x=s*(.72+k*.08)+i*s*.02,y=-s*(.73+k*.08)+i*s*.005;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-s*.01,y-s*.04);ctx.stroke();}}
  shell(1);
  // dirt and a bone stuck on it
  ctx.fillStyle='rgba(90,70,50,.7)';for(const [x,y,r] of [[-s*.5,-s*.38,s*.05],[-s*.3,-s*.33,s*.035],[s*.05,-s*.36,s*.04]]){maE(x,y,r,r*.6);ctx.fill();}
  ctx.save();ctx.translate(-s*.05,-s*.82);ctx.rotate(-.3);ctx.fillStyle=BN;ctx.fillRect(-s*.1,-s*.012,s*.2,s*.024);for(const x of [-s*.1,s*.1]){maE(x,-s*.015,s*.022,s*.02);ctx.fill();maE(x,s*.015,s*.022,s*.02);ctx.fill();}ctx.restore();
  ctx.restore();
  for(let i=0;i<3;i++)leg(i,false);});

// Bone Warden: a skeleton soldier set to guard the barrow forever. A full skeleton of old yellowed bone, the skull
// with a cracked dome, a jutting jaw and red pinpoint lights in its sockets; a rusted iron half-helm and a dented
// breastplate strapped over the ribs, a torn grave-sash; a tall bone-and-iron tower shield on one arm and a rusted
// glaive in the other; it marches with a rattle, jaw clacking, and levels its glaive when angry.
maLook('bonewarden',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*5:0,bob=mv?Math.abs(Math.sin(w))*s*.03:0,BN='#e8dcc0',BL='#fffaf0',BD='#3a3020',IR='#6a5a48',op=ctx.globalCompositeOperation,glow=.6+.4*Math.sin(t*(angry?7:2)+ph);
  maGround(s*.9);
  const bone=(x0,y0,x1,y1,wd,c)=>{ctx.lineCap='round';ctx.strokeStyle=BD;ctx.lineWidth=wd*1.6;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.strokeStyle=c||BN;ctx.lineWidth=wd;ctx.stroke();for(const [x,y] of [[x0,y0],[x1,y1]]){maBody(x,y,wd*.85,wd*.85,c||BN,{lite:BL,edge:BD,lw:wd*.25});}};
  const leg=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.06:0,c=far?maS(BN,-40):BN,kx=x+s*.04+sw*s*.06,fx=x+sw*s*.12;bone(x,-s*.72,kx,-s*.38-l,s*.06,c);bone(kx,-s*.38-l,fx,-s*.04-l,s*.05,c);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(fx-s*.03,-l);ctx.lineTo(fx+s*.13,-l);ctx.lineTo(fx+s*.1,-s*.05-l);ctx.lineTo(fx-s*.02,-s*.06-l);ctx.closePath();ctx.fill();ctx.strokeStyle=BD;ctx.lineWidth=s*.01;ctx.stroke();};
  leg(-s*.1,Math.PI,true);
  // shield arm (far)
  const sw0=mv?Math.sin(w)*.1:0;ctx.save();ctx.translate(-s*.08,-s*1.35-bob);ctx.rotate(.4+sw0);bone(0,0,s*.05,s*.32,s*.045,maS(BN,-40));ctx.restore();
  ctx.save();ctx.translate(s*.05,-s*1.0-bob);ctx.rotate(angry?-.05:.08);const SH=new Path2D();SH.moveTo(-s*.08,-s*.45);SH.lineTo(s*.32,-s*.45);SH.lineTo(s*.32,s*.25);SH.quadraticCurveTo(s*.12,s*.5,-s*.08,s*.25);SH.closePath();
  maFillP(SH,s*.12,-s*.1,s*.4,'#5a4a3a','#9a8670','#140e08');ctx.save();ctx.clip(SH);ctx.strokeStyle='rgba(20,14,8,.6)';ctx.lineWidth=s*.012;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-s*.1+i*s*.11,-s*.45);ctx.lineTo(-s*.1+i*s*.11,s*.5);ctx.stroke();}ctx.restore();
  ctx.strokeStyle=IR;ctx.lineWidth=s*.035;ctx.stroke(SH);ctx.strokeStyle='#2a2018';ctx.lineWidth=s*.008;ctx.stroke(SH);
  maBody(s*.12,-s*.08,s*.1,s*.11,BN,{lite:BL,edge:BD,lw:s*.01});ctx.fillStyle=BD;maE(s*.08,-s*.1,s*.025,s*.028);ctx.fill();maE(s*.16,-s*.1,s*.025,s*.028);ctx.fill();ctx.fillRect(s*.09,-s*.01,s*.06,s*.02);
  for(const [x,y] of [[-s*.04,-s*.38],[s*.28,-s*.38],[-s*.04,s*.2],[s*.28,s*.2]]){ctx.fillStyle='#8a7a68';maE(x,y,s*.018,s*.018);ctx.fill();}ctx.restore();
  ctx.save();ctx.translate(0,-bob);
  // spine, pelvis, ribs
  bone(0,-s*.75,0,-s*1.35,s*.04);maBody(0,-s*.75,s*.13,s*.07,BN,{lite:BL,edge:BD,lw:s*.012});
  for(let i=0;i<4;i++){const y=-s*(1.0+i*.09);ctx.strokeStyle=BD;ctx.lineWidth=s*.04;ctx.beginPath();ctx.ellipse(0,y,s*(.16-i*.01),s*.05,0,Math.PI*.1,Math.PI*.9,true);ctx.stroke();ctx.strokeStyle=BN;ctx.lineWidth=s*.025;ctx.stroke();}
  // breastplate and sash
  ctx.beginPath();ctx.moveTo(-s*.18,-s*1.38);ctx.lineTo(s*.2,-s*1.38);ctx.lineTo(s*.17,-s*1.12);ctx.quadraticCurveTo(0,-s*1.05,-s*.15,-s*1.12);ctx.closePath();maFillLit(0,-s*1.25,s*.2,IR,'#a89880','#1a140c');ctx.strokeStyle='#1a140c';ctx.lineWidth=s*.012;ctx.stroke();
  ctx.fillStyle='rgba(140,70,30,.55)';maE(s*.06,-s*1.2,s*.05,s*.03);ctx.fill();maE(-s*.08,-s*1.3,s*.035,s*.02);ctx.fill();
  ctx.fillStyle='#4a2a3a';ctx.beginPath();ctx.moveTo(-s*.18,-s*1.36);ctx.lineTo(-s*.12,-s*1.38);ctx.lineTo(s*.12,-s*.8);ctx.lineTo(s*.08,-s*.65+Math.sin(t*2)*s*.02);ctx.lineTo(s*.04,-s*.78);ctx.closePath();ctx.fill();
  // skull with half-helm
  const hx=s*.05,hy=-s*1.55,jaw=angry?Math.abs(Math.sin(t*8))*s*.04:Math.max(0,Math.sin(t*3+ph))**8*s*.03;
  bone(0,-s*1.35,s*.03,-s*1.45,s*.035);
  ctx.beginPath();ctx.moveTo(hx-s*.02,hy+s*.06);ctx.lineTo(hx+s*.15,hy+s*.06+jaw);ctx.lineTo(hx+s*.14,hy+s*.12+jaw);ctx.lineTo(hx,hy+s*.12+jaw*.5);ctx.closePath();maFillLit(hx+s*.06,hy+s*.09,s*.08,BN,BL,BD);ctx.strokeStyle=BD;ctx.lineWidth=s*.01;ctx.stroke();
  maBody(hx,hy-s*.02,s*.14,s*.13,BN,{lite:BL,edge:BD,lw:s*.012});ctx.fillStyle=BN;ctx.fillRect(hx-s*.02,hy+s*.02,s*.16,s*.06);
  ctx.fillStyle='#f0e8d0';for(let i=0;i<5;i++){ctx.fillRect(hx+s*(.01+i*.028),hy+s*.06,s*.02,s*.025);ctx.fillRect(hx+s*(.01+i*.028),hy+s*.08+jaw,s*.02,s*.02);}
  ctx.fillStyle='#120a06';maE(hx+s*.03,hy-s*.02,s*.035,s*.04);ctx.fill();maE(hx+s*.11,hy-s*.02,s*.03,s*.035);ctx.fill();ctx.beginPath();ctx.moveTo(hx+s*.13,hy+s*.02);ctx.lineTo(hx+s*.15,hy+s*.05);ctx.lineTo(hx+s*.12,hy+s*.05);ctx.fill();
  for(const ex of [hx+s*.03,hx+s*.11]){ctx.globalCompositeOperation='lighter';maGlow(ex,hy-s*.02,s*.06,'#ff3a2a',.7*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#ffc0a0';maE(ex,hy-s*.02,s*.01,s*.01);ctx.fill();}
  ctx.strokeStyle='rgba(60,40,20,.6)';ctx.lineWidth=s*.008;ctx.beginPath();ctx.moveTo(hx-s*.05,hy-s*.13);ctx.lineTo(hx-s*.02,hy-s*.07);ctx.lineTo(hx-s*.06,hy-s*.03);ctx.stroke();
  ctx.beginPath();ctx.moveTo(hx-s*.16,hy-s*.02);ctx.quadraticCurveTo(hx-s*.14,hy-s*.2,hx+s*.02,hy-s*.19);ctx.quadraticCurveTo(hx+s*.14,hy-s*.18,hx+s*.15,hy-s*.06);ctx.lineTo(hx+s*.02,hy-s*.08);ctx.lineTo(hx-s*.16,hy-s*.02);ctx.closePath();maFillLit(hx,hy-s*.12,s*.15,IR,'#a89880','#1a140c');ctx.strokeStyle='#1a140c';ctx.lineWidth=s*.01;ctx.stroke();
  ctx.fillStyle='rgba(140,70,30,.55)';maE(hx-s*.05,hy-s*.14,s*.04,s*.02);ctx.fill();
  ctx.restore();
  leg(s*.12,0,false);
  // glaive arm
  const lev=angry?1.0+Math.sin(t*3)*.1:0,sw=mv?Math.sin(w)*.15:Math.sin(t*1.1+ph)*.04;ctx.save();ctx.translate(s*.12,-s*1.33-bob);ctx.rotate(.15+sw-lev*.6);bone(0,0,s*.04,s*.3,s*.045);bone(s*.04,s*.3,s*.18,s*.48,s*.04);
  ctx.save();ctx.translate(s*.2,s*.5);ctx.rotate(-1.5+lev*.9);ctx.strokeStyle='#2a1c10';ctx.lineWidth=s*.05;ctx.lineCap='butt';ctx.beginPath();ctx.moveTo(-s*.5,0);ctx.lineTo(s*.9,0);ctx.stroke();ctx.strokeStyle='#6a4a2a';ctx.lineWidth=s*.03;ctx.stroke();
  ctx.beginPath();ctx.moveTo(s*.85,-s*.03);ctx.quadraticCurveTo(s*1.1,-s*.1,s*1.3,-s*.02);ctx.quadraticCurveTo(s*1.1,s*.08,s*.85,s*.04);ctx.closePath();maFillLit(s*1.05,0,s*.2,'#7a7468','#c8c0b0','#1a1810');ctx.strokeStyle='#1a1810';ctx.lineWidth=s*.01;ctx.stroke();ctx.fillStyle='rgba(140,70,30,.55)';maE(s*1.0,s*.01,s*.05,s*.02);ctx.fill();
  maBody(s*.2,0,s*.04,s*.04,BN,{edge:BD,lw:s*.008});ctx.restore();ctx.restore();});

// Barrow Shade: a shadow that slipped loose from a body in the barrow and hungers to wear another. A tall wisp of
// living darkness wrapped in a ragged shroud that frays into smoke, a cracked pale burial mask for a face with red
// lights burning behind the eye-holes, and long thin shadow arms ending in hooked claws; faint grave-dust drifts off
// it; it drifts without a sound, and reaches out with both arms, mask cracking wider, when angry.
maLook('barrowshade',.7,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*.3+Math.sin(t*1.4+ph)*s*.08,sway=Math.sin(t*1.1+ph)*.05,C='#2a2238',CD='#06040a',op=ctx.globalCompositeOperation,glow=(.6+.4*Math.sin(t*(angry?8:2)+ph))*(angry?1.3:1);
  ctx.fillStyle='rgba(10,6,20,.35)';maE(0,0,s*.6,s*.14);ctx.fill();
  ctx.save();ctx.translate(0,fy);ctx.rotate(sway);
  // smoke tail and shroud
  for(let i=0;i<6;i++){const k=((t*.4+i/6+ph*.1)%1);ctx.fillStyle=`rgba(30,24,44,${(.45*(1-k)).toFixed(3)})`;maE(-s*.1-k*s*.5+Math.sin(i*2)*s*.1,-s*.1+k*s*.2,s*(.12+k*.15),s*(.08+k*.08));ctx.fill();}
  const B=new Path2D();B.moveTo(-s*.15,-s*1.4);B.bezierCurveTo(-s*.45,-s*1.2,-s*.5,-s*.6,-s*.45,-s*.1);for(let i=0;i<=8;i++){const x=-s*.45+i*s*.11;B.lineTo(x+Math.sin(t*3+i)*s*.03,-s*(.05+(i%2)*.2)+Math.sin(t*2.5+i*1.3)*s*.05);}B.bezierCurveTo(s*.45,-s*.6,s*.35,-s*1.2,s*.15,-s*1.4);B.closePath();
  const g=ctx.createLinearGradient(0,-s*1.4,0,0);g.addColorStop(0,'rgba(42,34,56,.97)');g.addColorStop(.7,'rgba(30,24,44,.85)');g.addColorStop(1,'rgba(30,24,44,.1)');ctx.fillStyle=g;ctx.fill(B);
  ctx.save();ctx.clip(B);ctx.strokeStyle='rgba(90,80,120,.35)';ctx.lineWidth=s*.02;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-s*.1+i*s*.05,-s*1.3);ctx.quadraticCurveTo(-s*.3+i*s*.15,-s*.7,-s*.4+i*s*.2,-s*.1);ctx.stroke();}ctx.restore();ctx.strokeStyle='rgba(6,4,10,.8)';ctx.lineWidth=s*.015;ctx.stroke(B);
  // arms
  const arm=(far)=>{const k=far?1:0,reach=angry?.9+Math.sin(t*4+k)*.15:.2+Math.sin(t*1.3+ph+k)*.1;ctx.save();ctx.translate(s*(.1-k*.2),-s*1.15);ctx.rotate(1.2-reach*(far?.8:1));ctx.strokeStyle=far?'rgba(40,32,58,.9)':'rgba(70,58,96,.95)';ctx.lineWidth=s*.07;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*.25,s*.05,s*.5,s*.0);ctx.stroke();ctx.strokeStyle=far?'#3a3050':'#6a5a8a';ctx.lineWidth=s*.022;for(const a of [-.5,-.15,.2]){ctx.beginPath();ctx.moveTo(s*.5,0);ctx.quadraticCurveTo(s*.5+Math.cos(a)*s*.12,Math.sin(a)*s*.12,s*.52+Math.cos(a+.6)*s*.18,Math.sin(a+.6)*s*.15);ctx.stroke();}ctx.restore();};
  arm(true);
  // hood and mask
  const hx=s*.05,hy=-s*1.5;ctx.beginPath();ctx.moveTo(hx-s*.25,hy+s*.25);ctx.bezierCurveTo(hx-s*.3,hy-s*.15,hx-s*.05,hy-s*.32,hx+s*.15,hy-s*.22);ctx.quadraticCurveTo(hx+s*.28,hy-s*.05,hx+s*.24,hy+s*.25);ctx.closePath();ctx.fillStyle='#1e1828';ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
  ctx.fillStyle=CD;maE(hx+s*.04,hy+s*.02,s*.15,s*.18);ctx.fill();
  const M=new Path2D();M.moveTo(hx-s*.08,hy-s*.1);M.quadraticCurveTo(hx+s*.04,hy-s*.16,hx+s*.16,hy-s*.1);M.quadraticCurveTo(hx+s*.18,hy+s*.08,hx+s*.06,hy+s*.18);M.quadraticCurveTo(hx-s*.06,hy+s*.1,hx-s*.08,hy-s*.1);M.closePath();maFillP(M,hx+s*.04,hy,s*.15,'#d8d0c0','#fffaf0','#5a5040');ctx.strokeStyle='#3a3428';ctx.lineWidth=s*.008;ctx.stroke(M);
  ctx.strokeStyle='#2a2418';ctx.lineWidth=s*.008;ctx.beginPath();ctx.moveTo(hx+s*.1,hy-s*.13);ctx.lineTo(hx+s*.08,hy-s*.05);ctx.lineTo(hx+s*.12,hy+s*.02);ctx.lineTo(hx+s*.09,hy+s*.1);if(angry){ctx.moveTo(hx-s*.05,hy-s*.06);ctx.lineTo(hx+s*.0,hy+s*.04);ctx.lineTo(hx-s*.03,hy+s*.1);}ctx.stroke();
  for(const ex of [hx-s*.0,hx+s*.1]){ctx.fillStyle='#0a0408';ctx.beginPath();ctx.ellipse(ex,hy-s*.04,s*.03,s*.018,0,0,7);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(ex,hy-s*.04,s*.06,'#ff2a3a',.75*glow);ctx.globalCompositeOperation=op;}
  ctx.fillStyle='#0a0408';ctx.beginPath();ctx.ellipse(hx+s*.06,hy+s*.08,s*.03,s*(angry?.03:.012),0,0,7);ctx.fill();
  arm(false);
  ctx.restore();
  for(let i=0;i<4;i++){const k=((t*.3+i/4+ph*.1)%1);ctx.fillStyle=`rgba(160,150,170,${(.5*Math.sin(k*Math.PI)).toFixed(3)})`;maE(-s*.3+i*s*.2+Math.sin(k*6)*s*.05,fy-s*.4+k*s*.6,s*.012,s*.012);ctx.fill();}});

/* =============== Ashen Caldera =============== */

// Cinderling: a lump of lava that crawled out of the caldera and keeps itself warm. A rounded blob of black cooled
// crust cracked into plates, with molten orange-gold light glowing through every crack; a crown of small licking flames
// on top, two bright yellow eyes and a glowing mouth; embers rise and drips of lava fall from it; it hops and squashes,
// and flares hotter, its cracks widening, when angry.
maLook('cinderling',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,hop=mv?Math.abs(Math.sin(t*6+ph))*s*.2:0,sq=mv?Math.abs(Math.cos(t*6+ph))*.12:Math.sin(t*2+ph)*.03,op=ctx.globalCompositeOperation,heat=(.65+.35*Math.sin(t*(angry?7:2.2)+ph))*(angry?1.3:1);
  maGround(s*.95*(1-hop/s*.4));ctx.globalCompositeOperation='lighter';maGlow(0,-s*.1,s*.9,'#ff7a2a',.18*heat);ctx.globalCompositeOperation=op;
  ctx.save();ctx.translate(0,-hop);ctx.scale(1+sq,1-sq);
  // flames on top
  for(let i=0;i<5;i++){const x=-s*.3+i*s*.15,h=s*(.25+Math.sin(t*8+i*1.7)*.07+(i%2)*.08)*(angry?1.3:1);ctx.beginPath();ctx.moveTo(x-s*.08,-s*.8);ctx.quadraticCurveTo(x-s*.06,-s*.8-h*.6,x+Math.sin(t*6+i)*s*.03,-s*.8-h);ctx.quadraticCurveTo(x+s*.06,-s*.8-h*.6,x+s*.08,-s*.8);ctx.closePath();
    const fg=ctx.createLinearGradient(0,-s*.8,0,-s*.8-h);fg.addColorStop(0,'rgba(255,200,60,.95)');fg.addColorStop(.6,'rgba(255,110,30,.85)');fg.addColorStop(1,'rgba(220,40,20,.3)');ctx.fillStyle=fg;ctx.fill();}
  // body
  const B=new Path2D();B.moveTo(-s*.6,0);B.bezierCurveTo(-s*.68,-s*.55,-s*.38,-s*.9,0,-s*.9);B.bezierCurveTo(s*.4,-s*.9,s*.68,-s*.55,s*.6,0);B.quadraticCurveTo(0,s*.05,-s*.6,0);B.closePath();
  ctx.fillStyle='#ff8a2a';ctx.fill(B);ctx.save();ctx.clip(B);ctx.globalCompositeOperation='lighter';maGlow(0,-s*.4,s*.7,'#ffc040',.5*heat);ctx.globalCompositeOperation=op;
  const R=seeded(65),gap=s*(angry?.03:.018);for(let r=0;r<5;r++)for(let i=0;i<6;i++){const cx=-s*.62+i*s*.25+(r%2)*s*.12+(R()-.5)*s*.05,cy=-s*.08-r*s*.19+(R()-.5)*s*.04,rr=s*.15;ctx.beginPath();for(let j=0;j<6;j++){const b=j/6*6.283+.5+R()*.3;ctx.lineTo(cx+Math.cos(b)*(rr-gap)*(1+(R()-.5)*.25),cy+Math.sin(b)*(rr-gap)*.78);}ctx.closePath();maFillLit(cx,cy,rr,'#2a1e1a','#6a5048','#0a0604');}
  ctx.restore();ctx.strokeStyle='#1a0e08';ctx.lineWidth=s*.022;ctx.stroke(B);
  // face
  for(const ex of [s*.12,s*.32]){ctx.fillStyle='#1a0804';maE(ex,-s*.5,s*.07,s*.06);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(ex,-s*.5,s*.1,'#ffe060',.8*heat);ctx.globalCompositeOperation=op;ctx.fillStyle='#fff4b0';maE(ex,-s*.5,s*.035,angry?s*.02:s*.035);ctx.fill();}
  ctx.fillStyle='#1a0804';ctx.beginPath();ctx.ellipse(s*.23,-s*.32,s*.1,s*(angry?.06:.03),0,0,Math.PI);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(s*.23,-s*.3,s*.08,'#ff8a2a',.6*heat);ctx.globalCompositeOperation=op;
  ctx.restore();
  for(let i=0;i<5;i++){const k=((t*.6+i/5+ph*.1)%1);ctx.fillStyle=`rgba(255,${160+Math.round(k*60)},60,${(.9*(1-k)).toFixed(3)})`;maE(-s*.4+i*s*.2+Math.sin(k*6+i)*s*.08,-s*.9-hop-k*s*.8,s*.02,s*.02);ctx.fill();}
  if(((t*.5+ph)%1)<.4){const k=((t*.5+ph)%1)/.4;ctx.fillStyle='#ff9a30';maE(s*.45,-s*.15+k*s*.15,s*.025,s*.035);ctx.fill();}});

// Magma Hound: a wolf of the caldera made of black volcanic rock with molten blood. A lean hound body plated in jagged
// cooled basalt, glowing orange-red magma seams between the plates; a mane, hackles and tail of living flame; a long
// muzzle with fangs, eyes like hot coals; lava drips from its jaws and its pawprints smoke; it lopes, flames streaming,
// and its fire roars up when angry.
maLook('magmahound',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*10:0,bob=mv?Math.abs(Math.sin(run))*s*.06:0,C='#2e2422',CL='#7a6058',CD='#080404',op=ctx.globalCompositeOperation,heat=(.65+.35*Math.sin(t*(angry?7:2)+ph))*(angry?1.3:1);
  maGround(s*1.1);ctx.globalCompositeOperation='lighter';maGlow(0,-s*.6,s*1.0,'#ff5a1a',.12*heat);ctx.globalCompositeOperation=op;
  const flame=(x,y,h,a,wd)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();ctx.moveTo(-wd,0);ctx.quadraticCurveTo(-wd*.8,-h*.6,Math.sin(t*9+x*20)*wd*.5,-h);ctx.quadraticCurveTo(wd*.8,-h*.6,wd,0);ctx.closePath();const g=ctx.createLinearGradient(0,0,0,-h);g.addColorStop(0,'rgba(255,210,70,.95)');g.addColorStop(.5,'rgba(255,110,30,.85)');g.addColorStop(1,'rgba(200,30,10,.2)');ctx.fillStyle=g;ctx.fill();ctx.restore();};
  const leg=(hx,p,front,far)=>{const sw=mv?Math.sin(run+p):Math.sin(t*.5+ph)*.03,c=far?maS(C,-10):C,fx=hx+sw*s*.3,fy=-(mv?Math.max(0,Math.cos(run+p))*s*.12:0);
    if(front)maLeg(hx,-s*.55,hx+s*.02+sw*s*.1,-s*.28,fx,fy,s*.08,c);else{maBody(hx,-s*.6,s*.16,s*.18,c,{lite:far?c:CL,edge:CD,lw:s*.012});maLeg(hx+s*.04,-s*.52,hx-s*.12+sw*s*.1,-s*.26,fx,fy,s*.075,c);}
    maBody(fx+s*.05,fy-s*.04,s*.09,s*.05,c,{edge:CD,lw:s*.01});ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,120,40,${(.6*heat).toFixed(3)})`;ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(hx,-s*.5);ctx.lineTo(fx,fy-s*.05);ctx.stroke();ctx.globalCompositeOperation=op;};
  leg(-s*.42,Math.PI,false,true);leg(s*.35,0,true,true);
  ctx.save();ctx.translate(0,-bob);
  // flame tail
  for(let i=0;i<4;i++)flame(-s*.62,-s*.75,s*(.4+i*.06)*(angry?1.3:1),-1.0-i*.15+Math.sin(t*5+i)*.1+(mv?-.3:0),s*.06);
  // body
  const B=new Path2D();B.moveTo(-s*.62,-s*.78);B.bezierCurveTo(-s*.6,-s*.95,s*.25,-s*.98,s*.42,-s*.88);B.bezierCurveTo(s*.55,-s*.76,s*.5,-s*.58,s*.32,-s*.52);B.quadraticCurveTo(s*.0,-s*.5,-s*.2,-s*.6);B.quadraticCurveTo(-s*.45,-s*.55,-s*.6,-s*.6);B.quadraticCurveTo(-s*.68,-s*.7,-s*.62,-s*.78);B.closePath();
  ctx.fillStyle='#ff6a1a';ctx.fill(B);ctx.save();ctx.clip(B);const R=seeded(66);for(let i=0;i<14;i++){const cx=-s*.55+(i%7)*s*.15+R()*s*.05,cy=-s*(.62+Math.floor(i/7)*.18)-R()*s*.04,r=s*(.1+R()*.03);ctx.beginPath();for(let j=0;j<5;j++){const b=j/5*6.283+R()*.5;ctx.lineTo(cx+Math.cos(b)*r,cy+Math.sin(b)*r*.8);}ctx.closePath();maFillLit(cx,cy,r,C,CL,CD);}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.018;ctx.stroke(B);
  ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,140,40,${(.3*heat).toFixed(3)})`;ctx.lineWidth=s*.04;ctx.stroke(B);ctx.globalCompositeOperation=op;
  // hackles of flame
  for(let i=0;i<6;i++)flame(-s*.35+i*s*.14,-s*.88-Math.sin(i/5*Math.PI)*s*.04,s*(.18+Math.sin(i/5*Math.PI)*.12)*(angry?1.4:1),-.5,s*.05);
  // head
  const hx=s*.52,hy=-s*.88;for(let i=0;i<3;i++)flame(hx-s*.12+i*s*.05,hy-s*.1,s*(.2+i*.04)*(angry?1.3:1),-.7,s*.04);
  ctx.beginPath();ctx.moveTo(hx-s*.15,hy-s*.1);ctx.quadraticCurveTo(hx,hy-s*.18,hx+s*.15,hy-s*.08);ctx.lineTo(hx+s*.38,hy+s*.0);ctx.quadraticCurveTo(hx+s*.4,hy+s*.05,hx+s*.36,hy+s*.07);ctx.lineTo(hx+s*.1,hy+s*.12);ctx.quadraticCurveTo(hx-s*.15,hy+s*.1,hx-s*.15,hy-s*.1);ctx.closePath();maFillLit(hx+s*.1,hy-s*.02,s*.25,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
  ctx.beginPath();ctx.moveTo(hx-s*.05,hy-s*.12);ctx.lineTo(hx-s*.1,hy-s*.3);ctx.lineTo(hx+s*.04,hy-s*.12);ctx.closePath();maFillLit(hx-s*.05,hy-s*.18,s*.08,C,CL,CD);ctx.stroke();
  ctx.globalCompositeOperation='lighter';maGlow(hx+s*.1,hy-s*.05,s*.07,'#ffb030',.8*heat);ctx.globalCompositeOperation=op;ctx.fillStyle='#fff0a0';ctx.beginPath();ctx.moveTo(hx+s*.05,hy-s*.05);ctx.lineTo(hx+s*.15,hy-s*.07);ctx.lineTo(hx+s*.12,hy-s*.03);ctx.closePath();ctx.fill();
  const jaw=angry?.12+Math.abs(Math.sin(t*5))*.2:.05;ctx.save();ctx.translate(hx+s*.08,hy+s*.1);ctx.rotate(jaw);ctx.fillStyle=maS(C,5);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.28,-s*.02);ctx.lineTo(s*.25,s*.04);ctx.lineTo(0,s*.05);ctx.closePath();ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.01;ctx.stroke();ctx.fillStyle='#f8e8d0';for(let i=0;i<4;i++){const x=s*(.06+i*.05);ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+s*.01,-s*.04);ctx.lineTo(x+s*.02,0);ctx.fill();}ctx.restore();
  ctx.globalCompositeOperation='lighter';maGlow(hx+s*.25,hy+s*.1,s*.1,'#ff7a2a',(.3+jaw)*heat);ctx.globalCompositeOperation=op;
  const dk=((t*.8+ph)%1);ctx.fillStyle='#ff8a2a';maE(hx+s*.3,hy+s*.12+dk*s*.5,s*.02,s*.03);ctx.fill();
  ctx.restore();
  leg(-s*.36,0,false,false);leg(s*.42,Math.PI,true,false);
  if(mv)for(let i=0;i<3;i++){const k=((t*1.2+i/3)%1);ctx.fillStyle=`rgba(90,80,80,${(.4*(1-k)).toFixed(3)})`;maE(-s*.5-k*s*.4,-s*.05-k*s*.3,s*(.04+k*.08),s*(.03+k*.06));ctx.fill();}});

// Obsidian Golem: a guardian struck from volcanic glass. A heavy faceted body of glossy black obsidian, every flat
// face catching violet and blue reflections and sharp white glints, jagged shard spikes on shoulders and back, a seam of
// still-molten orange running down its chest; arms of stacked glass blocks ending in fists of shards; a blocky head with
// two cold violet eyes; it grinds forward, and smashes the ground, shards flying, when angry.
maLook('obsidiangolem',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*3.5:0,bob=mv?Math.abs(Math.sin(w))*s*.04:0,smash=angry?Math.max(0,Math.sin(t*2.5+ph))**3:0,C='#2a2434',CD='#040306',op=ctx.globalCompositeOperation,glow=.6+.4*Math.sin(t*(angry?6:1.8)+ph);
  maGround(s*1.15);
  const facet=(pts,base)=>{ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();const [x0,y0]=pts[0],[x1,y1]=pts[Math.floor(pts.length/2)];const g=ctx.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,maS(base,25));g.addColorStop(.45,base);g.addColorStop(.55,'#5a4a8a');g.addColorStop(1,maS(base,-15));ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(200,190,255,.45)';ctx.lineWidth=s*.01;ctx.stroke();};
  const block=(x,y,rx,ry,base)=>{facet([[x-rx,y-ry*.4],[x-rx*.4,y-ry],[x+rx*.5,y-ry*.85],[x+rx,y-ry*.2],[x+rx*.7,y+ry],[x-rx*.6,y+ry*.9]],base);ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.moveTo(x-rx*.6,y-ry*.5);ctx.lineTo(x-rx*.2,y-ry*.8);ctx.lineTo(x-rx*.3,y-ry*.4);ctx.closePath();ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();};
  const leg=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.07:0;block(x+sw*s*.06,-s*.32-l,s*.18,s*.28,far?'#16121e':C);block(x+sw*s*.1+s*.05,-s*.06-l,s*.22,s*.08,far?'#16121e':C);};
  const arm=(far)=>{const k=far?1:0,sw=mv?Math.sin(w+(far?0:Math.PI))*.15:Math.sin(t+ph+k)*.04,c=far?'#16121e':C;ctx.save();ctx.translate(s*(.45-k*.85),-s*1.45-bob);ctx.rotate(-.05+sw-smash*(1.2-k*.5));block(0,s*.3,s*.17,s*.3,c);block(s*.04,s*.75,s*.15,s*.26,c);block(s*.06,s*1.1,s*.25,s*.22,c);
    for(const [x,y,a] of [[-s*.12,s*1.0,-2.4],[s*.22,s*.98,-.7],[s*.05,s*.9,-1.6]])maGem(x,y,s*.15,s*.04,a,'#3a3050',t,x+k);ctx.restore();};
  leg(-s*.3,Math.PI,true);arm(true);
  ctx.save();ctx.translate(0,-bob);
  for(const [x,y,h,w2,a,k] of [[-s*.45,-s*1.6,s*.5,s*.1,-.5,0],[-s*.2,-s*1.75,s*.6,s*.11,-.2,1],[s*.25,-s*1.7,s*.45,s*.09,.3,2],[-s*.62,-s*1.25,s*.4,s*.08,-.9,3]])maGem(x,y,h,w2,a,'#3a3050',t,k+ph);
  // torso of big facets
  const T=[[-s*.65,-s*.6],[-s*.72,-s*1.3],[-s*.3,-s*1.75],[s*.3,-s*1.72],[s*.62,-s*1.25],[s*.55,-s*.6],[0,-s*.5]];facet(T,C);
  for(const F of [[[-s*.65,-s*.6],[-s*.72,-s*1.3],[-s*.2,-s*1.1]],[[-s*.3,-s*1.75],[s*.3,-s*1.72],[s*.05,-s*1.2]],[[s*.62,-s*1.25],[s*.55,-s*.6],[s*.15,-s*.9]],[[-s*.2,-s*1.1],[s*.05,-s*1.2],[s*.15,-s*.9],[0,-s*.5],[-s*.65,-s*.6]]])facet(F,F.length>3?'#201a2a':C);
  ctx.beginPath();T.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.moveTo(-s*.6,-s*1.25);ctx.lineTo(-s*.35,-s*1.6);ctx.lineTo(-s*.45,-s*1.25);ctx.closePath();ctx.fill();
  // molten seam
  ctx.save();ctx.beginPath();T.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.clip();ctx.globalCompositeOperation='lighter';ctx.lineJoin='round';for(const [wd,al] of [[s*.08,.3],[s*.025,.95]]){ctx.strokeStyle=`rgba(255,${wd>s*.05?110:170},40,${(al*glow).toFixed(3)})`;ctx.lineWidth=wd;ctx.beginPath();ctx.moveTo(s*.05,-s*1.6);ctx.lineTo(-s*.05,-s*1.35);ctx.lineTo(s*.08,-s*1.1);ctx.lineTo(-s*.03,-s*.85);ctx.lineTo(s*.05,-s*.6);ctx.stroke();}ctx.globalCompositeOperation=op;ctx.restore();
  // head
  const hx=s*.22,hy=-s*1.9;facet([[hx-s*.2,hy+s*.12],[hx-s*.18,hy-s*.12],[hx+s*.02,hy-s*.2],[hx+s*.22,hy-s*.12],[hx+s*.22,hy+s*.12],[hx,hy+s*.18]],C);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  ctx.fillStyle='#08060c';ctx.fillRect(hx-s*.08,hy-s*.04,s*.28,s*.06);
  for(const ex of [hx-s*.0,hx+s*.13]){ctx.globalCompositeOperation='lighter';maGlow(ex,hy-s*.01,s*.08,'#b080ff',.75*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#f0e0ff';maE(ex,hy-s*.01,s*.03,s*.012);ctx.fill();}
  ctx.restore();
  leg(s*.25,0,false);arm(false);
  if(smash>.85)for(let i=0;i<7;i++){const a=i/7*Math.PI;maGem(s*.62+Math.cos(a)*s*.45,-s*.02,s*.14*smash,s*.035,(a-Math.PI/2)*.6,'#3a3050',t,i);}});

// Flame Wraith: the burning ghost of someone lost to the caldera. A tall robed figure made of fire: a hood and flowing
// robe of flame in orange and gold with darker red folds, breaking into tongues of fire at the hem and streaming up off
// the shoulders; inside the hood only black smoke and two white-hot eyes; arms of flame with clawed burning hands; it
// floats in a heat shimmer, sparks swirling, and blazes white-hot when angry.
maLook('flamewraith',.7,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*.3+Math.sin(t*1.5+ph)*s*.08,op=ctx.globalCompositeOperation,heat=(.7+.3*Math.sin(t*(angry?8:2.5)+ph))*(angry?1.3:1);
  ctx.fillStyle='rgba(60,20,0,.25)';maE(0,0,s*.55,s*.13);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(0,fy-s*.9,s*1.1,'#ff6a1a',.2*heat);ctx.globalCompositeOperation=op;
  ctx.save();ctx.translate(0,fy);
  const tongue=(x,y,h,a,wd,c0,c1)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();ctx.moveTo(-wd,0);ctx.quadraticCurveTo(-wd*.8,-h*.6,Math.sin(t*9+x*30+y*7)*wd*.6,-h);ctx.quadraticCurveTo(wd*.8,-h*.6,wd,0);ctx.closePath();const g=ctx.createLinearGradient(0,0,0,-h);g.addColorStop(0,c0);g.addColorStop(1,c1);ctx.fillStyle=g;ctx.fill();ctx.restore();};
  // hem tongues
  for(let i=0;i<7;i++)tongue(-s*.38+i*s*.13,-s*.15,s*(.3+Math.sin(t*7+i*1.9)*.08),Math.PI+(i-3)*.08,s*.08,'rgba(255,120,30,.9)','rgba(200,40,10,0)');
  // robe
  const B=new Path2D();B.moveTo(-s*.18,-s*1.4);B.bezierCurveTo(-s*.4,-s*1.1,-s*.48,-s*.5,-s*.45,-s*.15);for(let i=0;i<=8;i++){const x=-s*.45+i*s*.11;B.lineTo(x,-s*(.15+(i%2)*.1)+Math.sin(t*6+i)*s*.03);}B.bezierCurveTo(s*.45,-s*.6,s*.38,-s*1.1,s*.18,-s*1.4);B.closePath();
  const g=ctx.createLinearGradient(0,-s*1.4,0,-s*.1);g.addColorStop(0,'#ffd060');g.addColorStop(.4,'#ff8a2a');g.addColorStop(1,'#c8301a');ctx.fillStyle=g;ctx.fill(B);
  ctx.save();ctx.clip(B);ctx.strokeStyle='rgba(150,20,10,.55)';ctx.lineWidth=s*.035;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-s*.1+i*s*.07,-s*1.3);ctx.quadraticCurveTo(-s*.25+i*s*.15+Math.sin(t*3+i)*s*.04,-s*.7,-s*.35+i*s*.22,-s*.15);ctx.stroke();}
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*.8,s*.4,'#ffe080',.35*heat);ctx.globalCompositeOperation=op;ctx.restore();
  // shoulder flames
  for(let i=0;i<5;i++)tongue(-s*.25+i*s*.12,-s*1.3,s*(.25+Math.sin(t*8+i*2.3)*.08)*(angry?1.3:1),(i-2)*.25,s*.06,'rgba(255,200,60,.9)','rgba(255,80,20,0)');
  // arms
  for(const [k,far] of [[1,1],[-1,0]]){const reach=angry?.8+Math.sin(t*4+k)*.2:.2+Math.sin(t*1.4+ph+k)*.1;ctx.save();ctx.translate(k*s*.18+s*.05,-s*1.2);ctx.rotate(-k*.2+(far?.6:1.2)-reach);ctx.strokeStyle=far?'rgba(220,80,20,.8)':'rgba(255,150,40,.95)';ctx.lineWidth=s*.08;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(s*.2,s*.05,s*.42,s*.0);ctx.stroke();
    ctx.strokeStyle=far?'rgba(255,160,60,.8)':'rgba(255,230,140,.95)';ctx.lineWidth=s*.02;for(const a of [-.5,0,.5]){ctx.beginPath();ctx.moveTo(s*.42,0);ctx.lineTo(s*.42+Math.cos(a)*s*.12,Math.sin(a)*s*.1);ctx.stroke();}ctx.restore();}
  // hood
  const hx=s*.03,hy=-s*1.55;tongue(hx-s*.02,hy-s*.15,s*.35*(angry?1.3:1),-.2,s*.12,'rgba(255,170,50,.95)','rgba(255,80,20,0)');
  ctx.beginPath();ctx.moveTo(hx-s*.22,hy+s*.2);ctx.bezierCurveTo(hx-s*.25,hy-s*.15,hx-s*.02,hy-s*.28,hx+s*.15,hy-s*.18);ctx.quadraticCurveTo(hx+s*.26,hy,hx+s*.22,hy+s*.2);ctx.closePath();const hg=ctx.createLinearGradient(0,hy-s*.25,0,hy+s*.2);hg.addColorStop(0,'#ffe080');hg.addColorStop(1,'#ff7a2a');ctx.fillStyle=hg;ctx.fill();
  ctx.fillStyle='#1a0804';maE(hx+s*.04,hy+s*.03,s*.13,s*.15);ctx.fill();
  for(const ex of [hx-s*.0,hx+s*.1]){ctx.globalCompositeOperation='lighter';maGlow(ex,hy+s*.0,s*.08,angry?'#ffffff':'#ffe060',.8*heat);ctx.globalCompositeOperation=op;ctx.fillStyle='#fffbe0';ctx.beginPath();ctx.ellipse(ex,hy,s*.03,s*(angry?.012:.02),angry?(ex<hx+s*.05?.3:-.3):0,0,7);ctx.fill();}
  ctx.restore();
  for(let i=0;i<8;i++){const a=t*1.5+i*.785,r=s*(.5+Math.sin(t+i)*.15),k=((t*.5+i/8)%1);ctx.fillStyle=`rgba(255,${180+Math.round(k*60)},80,${(.9*(1-k)).toFixed(3)})`;maE(Math.cos(a)*r,fy-s*.8+Math.sin(a)*r*.6-k*s*.4,s*.018,s*.018);ctx.fill();}});

// Ashen Salamander: a great fire-lizard that basks in the caldera's lava pools. A long heavy body with ash-grey skin
// cracked like cooling crust, rows of glowing ember-orange spots, a ridge of flickering flames along its spine, a
// pale-gold belly; a broad flat head with a wide lipless mouth, small hot-gold eyes and a flicking forked tongue; four
// splayed clawed legs and a long thick tail that ends in a flame; it waddles, tail swinging, and puffs smoke and fire
// from its jaws when angry.
maLook('salamander',1.05,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*8:0,sw=Math.sin(w)*.12,C='#6a5e58',CL='#b8a89c',CD='#140e0c',op=ctx.globalCompositeOperation,heat=(.65+.35*Math.sin(t*(angry?7:2)+ph))*(angry?1.3:1),R=seeded(69);
  maGround(s*1.3);
  const leg=(x,p,front,far)=>{const sw2=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.06:0,c=far?maS(C,-30):C,fx=x+sw2*s*.15+(front?s*.1:-s*.05);maLeg(x,-s*.3,x+(front?s*.12:-s*.12),-s*.22-l,fx,-l,s*.08,c);ctx.strokeStyle='#e8d8b0';ctx.lineWidth=s*.012;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(fx,-l);ctx.lineTo(fx+s*(-.04+i*.04),-l+s*.02);ctx.stroke();}};
  leg(-s*.4,Math.PI,false,true);leg(s*.35,0,true,true);
  // body + tail as a tube
  const N=24,pts=[];for(let i=0;i<=N;i++){const u=i/N;const x=-s*1.3+u*s*1.9;const y=-s*(.3+Math.sin(Math.min(1,u*1.6)*Math.PI*.5)*.05)+Math.sin(u*Math.PI*2-w*.5)*s*.04*(1-u)+(u<.35?Math.sin(w+u*5)*s*.04*(1-u/.35):0);pts.push([x,y,s*(u<.45?.04+u*.42:u<.85?.23-(u-.45)*.06:.2-(u-.85)*.6)]);}
  maTube(pts,C,CD,'#e8c890',false);
  ctx.globalCompositeOperation='lighter';for(let i=3;i<N-2;i++){const [x,y,r]=pts[i];if(i%2===0){ctx.fillStyle=`rgba(255,${120+Math.round(R()*60)},40,${(.6*heat).toFixed(3)})`;maE(x+(R()-.5)*r*.6,y-r*(.2+R()*.4),r*.22,r*.18);ctx.fill();}}ctx.globalCompositeOperation=op;
  ctx.strokeStyle='rgba(20,14,12,.35)';ctx.lineWidth=s*.01;for(let i=3;i<N-2;i+=2){const [x,y,r]=pts[i];ctx.beginPath();ctx.moveTo(x-r*.3,y-r*.8);ctx.lineTo(x+r*.1,y-r*.2);ctx.lineTo(x-r*.1,y+r*.3);ctx.stroke();}
  // spine flames
  for(let i=6;i<N-3;i+=2){const [x,y,r]=pts[i],h=s*(.12+Math.sin(t*8+i*1.3)*.04+(i%4?0:.05))*(angry?1.4:1);ctx.beginPath();ctx.moveTo(x-s*.05,y-r*.85);ctx.quadraticCurveTo(x-s*.04,y-r-h*.6,x+Math.sin(t*9+i)*s*.02,y-r-h);ctx.quadraticCurveTo(x+s*.04,y-r-h*.6,x+s*.05,y-r*.85);ctx.closePath();const g=ctx.createLinearGradient(0,y-r,0,y-r-h);g.addColorStop(0,'rgba(255,200,60,.95)');g.addColorStop(1,'rgba(230,60,20,.2)');ctx.fillStyle=g;ctx.fill();}
  // tail flame
  const [tx,ty]=pts[0];for(let i=0;i<3;i++){ctx.save();ctx.translate(tx,ty);ctx.rotate(-1.9+i*.25+Math.sin(t*6+i)*.15);ctx.beginPath();ctx.moveTo(-s*.05,0);ctx.quadraticCurveTo(-s*.04,-s*.15,0,-s*(.25+i*.04));ctx.quadraticCurveTo(s*.04,-s*.15,s*.05,0);ctx.closePath();ctx.fillStyle=i===1?'rgba(255,210,80,.9)':'rgba(255,120,30,.8)';ctx.fill();ctx.restore();}
  // head
  const [hx0,hy0]=pts[N],hx=hx0+s*.05,hy=hy0-s*.02;ctx.beginPath();ctx.moveTo(hx-s*.15,hy-s*.13);ctx.quadraticCurveTo(hx+s*.1,hy-s*.2,hx+s*.3,hy-s*.06);ctx.quadraticCurveTo(hx+s*.34,hy+s*.02,hx+s*.28,hy+s*.06);ctx.quadraticCurveTo(hx+s*.05,hy+s*.14,hx-s*.15,hy+s*.12);ctx.closePath();maFillLit(hx+s*.05,hy-s*.03,s*.25,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  const gp=angry?Math.abs(Math.sin(t*5))*s*.05:0;ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(hx+s*.3,hy+s*.02);ctx.quadraticCurveTo(hx+s*.12,hy+s*.06+gp,hx-s*.05,hy+s*.03);ctx.stroke();
  ctx.globalCompositeOperation='lighter';maGlow(hx+s*.06,hy-s*.08,s*.06,'#ffc040',.7*heat);ctx.globalCompositeOperation=op;maEye(hx+s*.06,hy-s*.08,s*.03,'#ffb020',t,{seed:ph,slit:true,noWhite:true,every:6,lid:C});
  if(((t*.9+ph)%1)<.3||angry){ctx.strokeStyle='#d83a3a';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(hx+s*.3,hy+s*.03);ctx.lineTo(hx+s*.42,hy+s*.04);ctx.lineTo(hx+s*.46,hy+s*.01);ctx.moveTo(hx+s*.42,hy+s*.04);ctx.lineTo(hx+s*.46,hy+s*.07);ctx.stroke();}
  if(angry){for(let i=0;i<6;i++){const k=((t*1.4+i/6)%1),x=hx+s*.35+k*s*.7,y=hy+s*.03-k*s*.15+Math.sin(i*2)*k*s*.1,r=s*(.04+k*.12);ctx.fillStyle=i%2?`rgba(255,${150+Math.round(k*80)},50,${(.8*(1-k)).toFixed(3)})`:`rgba(80,70,70,${(.5*(1-k)).toFixed(3)})`;maE(x,y,r,r*.8);ctx.fill();}}
  leg(-s*.32,0,false,false);leg(s*.42,Math.PI,true,false);});

// Pyre Titan: a giant built as a walking funeral pyre for the caldera's dead. A huge blocky body of fire-blackened
// stone and charred timber bound in glowing red-hot iron bands, embers shining through the cracks; its head is an iron
// brazier full of roaring fire, two white-hot eyes in the flames; massive arms of stone ending in fists wrapped in
// broken shackle chains; smoke and sparks pour off its shoulders; it stomps, and the fire in its head roars up when angry.
maLook('pyretitan',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*3:0,bob=mv?Math.abs(Math.sin(w))*s*.04:0,C='#3a2a24',CL='#7a6458',CD='#0a0604',IR='#4a3a34',op=ctx.globalCompositeOperation,heat=(.65+.35*Math.sin(t*(angry?7:2)+ph))*(angry?1.3:1);
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*2.0,s*1.0,'#ff7a2a',.2*heat);ctx.globalCompositeOperation=op;maGround(s*1.2);
  const slab=(x,y,rx,ry,seed,col)=>{maStone(x,y,rx,ry,col||C,seed,null,0);ctx.save();ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.clip();maLavaCracks(x,y,rx,ry,2,seed,'#ff8a2a',heat);ctx.restore();};
  const band=(x0,y0,x1,y1)=>{ctx.lineCap='butt';ctx.strokeStyle=CD;ctx.lineWidth=s*.07;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.strokeStyle='#8a3a1a';ctx.lineWidth=s*.05;ctx.stroke();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,110,40,${(.5*heat).toFixed(3)})`;ctx.lineWidth=s*.02;ctx.stroke();ctx.globalCompositeOperation=op;};
  const leg=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.08:0,c=far?maS(C,-30):C;slab(x+sw*s*.08,-s*.35-l,s*.22,s*.32,701+(far?1:0),c);slab(x+sw*s*.12+s*.05,-s*.07-l,s*.28,s*.1,703+(far?1:0),maS(c,-10));};
  const arm=(far)=>{const k=far?1:0,sw=mv?Math.sin(w+(far?0:Math.PI))*.15:Math.sin(t*.9+ph+k)*.04,c=far?maS(C,-30):C;ctx.save();ctx.translate(s*(.6-k*1.15),-s*1.7-bob);ctx.rotate(-.05+sw+(angry?-.3*Math.max(0,Math.sin(t*3+k*3)):0));slab(0,s*.35,s*.22,s*.38,705+k,c);slab(s*.05,s*.85,s*.2,s*.32,707+k,c);slab(s*.08,s*1.25,s*.3,s*.26,709+k,maS(c,-5));
    ctx.strokeStyle='#5a4a40';ctx.lineWidth=s*.03;for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(s*(.0+i*.06),s*(1.05+i*.08)+Math.sin(t*2+i)*s*.01,s*.035,s*.02,.5,0,7);ctx.stroke();}ctx.restore();};
  leg(-s*.35,Math.PI,true);arm(true);
  ctx.save();ctx.translate(0,-bob);
  // body: stacked blocks and timber
  const rows=[[-s*.7,s*1.35,-s*.75],[-s*.75,s*1.45,-s*1.15],[-s*.7,s*1.4,-s*1.55],[-s*.6,s*1.2,-s*1.9]];
  for(let r=0;r<rows.length;r++){const [x0,wd,y]=rows[r],n=3;for(let i=0;i<n;i++){const bw=wd/n;slab(x0+bw*(i+.5)+(r%2?s*.05:0),y,bw*.55,s*.23,711+r*3+i);}}
  ctx.lineCap='round';for(const [y,a] of [[-s*.95,.05],[-s*1.75,-.08]]){ctx.save();ctx.translate(0,y);ctx.rotate(a);ctx.strokeStyle=CD;ctx.lineWidth=s*.13;ctx.beginPath();ctx.moveTo(-s*.72,0);ctx.lineTo(s*.72,0);ctx.stroke();ctx.strokeStyle='#2a1a10';ctx.lineWidth=s*.1;ctx.stroke();ctx.strokeStyle='rgba(120,80,50,.6)';ctx.lineWidth=s*.012;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(-s*.68,i*s*.025);ctx.lineTo(s*.68,i*s*.025);ctx.stroke();}ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){ctx.fillStyle=`rgba(255,120,40,${(.6*heat).toFixed(3)})`;maE(-s*.6+i*s*.3,s*.0,s*.04,s*.02);ctx.fill();}ctx.globalCompositeOperation=op;ctx.restore();}
  band(-s*.4,-s*.6,-s*.35,-s*2.05);band(s*.4,-s*.6,s*.35,-s*2.05);
  // brazier head
  const hx=s*.05,hy=-s*2.2;ctx.save();ctx.translate(hx,hy);ctx.scale(1.35,1.35);ctx.translate(-hx,-hy);ctx.beginPath();ctx.moveTo(hx-s*.4,hy-s*.15);ctx.lineTo(hx+s*.4,hy-s*.15);ctx.lineTo(hx+s*.3,hy+s*.18);ctx.lineTo(hx-s*.3,hy+s*.18);ctx.closePath();maFillLit(hx,hy,s*.35,IR,'#8a7a70','#0a0604');ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke();
  ctx.strokeStyle='#2a1e18';ctx.lineWidth=s*.015;for(let i=1;i<6;i++){ctx.beginPath();ctx.moveTo(hx-s*.4+i*s*.133,hy-s*.15);ctx.lineTo(hx-s*.3+i*s*.1,hy+s*.18);ctx.stroke();}
  ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,120,40,${(.5*heat).toFixed(3)})`;for(let i=0;i<5;i++){ctx.fillRect(hx-s*.34+i*s*.135,hy-s*.1,s*.04,s*.22);}ctx.globalCompositeOperation=op;
  ctx.fillStyle='#1a0e0a';ctx.fillRect(hx-s*.44,hy-s*.2,s*.88,s*.07);
  // the fire
  for(let i=0;i<7;i++){const x=hx-s*.33+i*s*.11,h=s*(.45+Math.sin(t*7+i*1.9)*.12+(i%2)*.12)*(angry?1.4:1);ctx.beginPath();ctx.moveTo(x-s*.09,hy-s*.18);ctx.quadraticCurveTo(x-s*.07,hy-s*.18-h*.6,x+Math.sin(t*6+i)*s*.04,hy-s*.18-h);ctx.quadraticCurveTo(x+s*.07,hy-s*.18-h*.6,x+s*.09,hy-s*.18);ctx.closePath();
    const g=ctx.createLinearGradient(0,hy-s*.18,0,hy-s*.18-h);g.addColorStop(0,'rgba(255,240,150,.95)');g.addColorStop(.4,'rgba(255,150,40,.9)');g.addColorStop(1,'rgba(220,40,20,.1)');ctx.fillStyle=g;ctx.fill();}
  for(const ex of [hx-s*.05,hx+s*.15]){ctx.globalCompositeOperation='lighter';maGlow(ex,hy-s*.32,s*.1,'#ffffff',.8*heat);ctx.globalCompositeOperation=op;ctx.fillStyle='#fffde8';ctx.beginPath();ctx.ellipse(ex,hy-s*.32,s*.045,s*.02,ex<hx?.25:-.25,0,7);ctx.fill();}
  ctx.restore();ctx.restore();
  leg(s*.3,0,false);arm(false);
  for(let i=0;i<6;i++){const k=((t*.4+i/6+ph*.1)%1);ctx.fillStyle=`rgba(70,60,60,${(.18*(1-k)).toFixed(3)})`;maE(hx0(i),-s*2.6-bob-k*s*.8,s*(.1+k*.2),s*(.07+k*.12));ctx.fill();}
  function hx0(i){return -s*.3+(i%3)*s*.3+Math.sin(t+i)*s*.1;}
  for(let i=0;i<6;i++){const k=((t*.7+i/6)%1);ctx.fillStyle=`rgba(255,${160+Math.round(k*60)},60,${(.9*(1-k)).toFixed(3)})`;maE(-s*.6+i*s*.25+Math.sin(k*7+i)*s*.08,-s*1.9-k*s*1.0,s*.02,s*.02);ctx.fill();}});

// Cinder Wyrm: the great fire-dragon that nests in the heart of the caldera. A huge four-legged dragon with scales of
// scorched black-red, ember-orange glowing through the joints, a molten gold belly of ridged plates; vast ragged bat
// wings of dark red membrane veined with fire; a long neck and a horned, spiked head with a crown of back-swept horns,
// burning gold eyes and a mouth full of fire; a row of spines down its back and a long tail ending in a barbed blade;
// smoke rises from its nostrils; it stalks, wings half-raised, and breathes a torrent of fire when angry.
maLook('cinderwyrm',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*3:0,bob=mv?Math.abs(Math.sin(w))*s*.04:0,beat=Math.sin(t*(angry?3:1.2)+ph),breath=angry?Math.max(0,Math.sin(t*1.6+ph)):0,C='#5a1e16',CL='#b85a3a',CD='#0e0404',op=ctx.globalCompositeOperation,heat=(.65+.35*Math.sin(t*(angry?6:1.8)+ph))*(angry?1.3:1);
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*1.0,s*1.6,'#ff5a1a',.1+.06*heat);ctx.globalCompositeOperation=op;maGround(s*1.5);
  const leg=(x,p,front,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.08:0,c=far?maS(C,-30):C,fx=x+sw*s*.18;
    if(!front)maBody(x,-s*.62,s*.22,s*.25,c,{lite:far?c:CL,edge:CD,lw:s*.015});maLeg(x+(front?0:s*.04),-s*.55,x+(front?s*.06:-s*.14)+sw*s*.06,-s*.28-l,fx,-l,s*.11,c);
    maBody(fx+s*.06,-l-s*.04,s*.12,s*.06,maS(c,-10),{edge:CD,lw:s*.01});ctx.strokeStyle='#e8d8c0';ctx.lineWidth=s*.015;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(fx+s*(.1+i*.02),-l-s*.03);ctx.lineTo(fx+s*(.18+i*.02),-l+s*.01);ctx.stroke();}};
  const wing=(far)=>{const a=(far?.85:.75)+beat*(far?.25:.3);ctx.save();ctx.translate(s*(.05-(far?.15:0)),-s*1.1-bob);if(far)ctx.scale(.9,.9);ctx.rotate(-a);
    const P=[[0,0],[s*.15,-s*.85],[-s*.25,-s*1.55],[-s*.75,-s*1.2],[-s*1.15,-s*.95],[-s*1.25,-s*.4],[-s*.95,-s*.1],[-s*.55,s*.05]];const W=new Path2D();W.moveTo(0,0);W.lineTo(P[1][0],P[1][1]);W.lineTo(P[2][0],P[2][1]);for(let i=3;i<P.length;i++){const [x0,y0]=P[i-1],[x1,y1]=P[i];W.quadraticCurveTo((x0+x1)/2+s*.1,(y0+y1)/2+s*.1,x1,y1);}W.closePath();
    const g=ctx.createLinearGradient(0,0,-s*.8,-s*1.2);g.addColorStop(0,far?'#3a1008':'#6a1a0e');g.addColorStop(1,far?'#5a1a0e':'#a8301a');ctx.fillStyle=g;ctx.fill(W);
    ctx.save();ctx.clip(W);ctx.globalCompositeOperation='lighter';for(const i of [3,4,5,6]){ctx.strokeStyle=`rgba(255,110,40,${(.35*heat).toFixed(3)})`;ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(P[2][0],P[2][1]);ctx.quadraticCurveTo((P[2][0]+P[i][0])/2+s*.1,(P[2][1]+P[i][1])/2,P[i][0],P[i][1]);ctx.stroke();}ctx.globalCompositeOperation=op;ctx.restore();
    ctx.strokeStyle=CD;ctx.lineWidth=s*.07;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(P[1][0],P[1][1]);ctx.lineTo(P[2][0],P[2][1]);ctx.stroke();ctx.strokeStyle=far?'#3a1410':C;ctx.lineWidth=s*.05;ctx.stroke();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;for(const i of [3,4,5,6]){ctx.beginPath();ctx.moveTo(P[2][0],P[2][1]);ctx.quadraticCurveTo((P[2][0]+P[i][0])/2+s*.1,(P[2][1]+P[i][1])/2,P[i][0],P[i][1]);ctx.stroke();}
    ctx.fillStyle='#e8d8c0';ctx.beginPath();ctx.moveTo(P[2][0],P[2][1]);ctx.lineTo(P[2][0]-s*.05,P[2][1]-s*.12);ctx.lineTo(P[2][0]+s*.04,P[2][1]-s*.02);ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke(W);ctx.restore();};
  wing(true);wing(false);
  leg(-s*.55,Math.PI,false,true);leg(s*.45,0,true,true);
  ctx.save();ctx.translate(0,-bob);
  // tail
  const tp=[];for(let i=0;i<=16;i++){const u=i/16;tp.push([-s*.75-u*s*.95,-s*.75+u*s*.55+Math.sin(t*2+u*4+ph)*s*.1*u,s*(.2-u*.16)]);}maTube(tp,C,CD,'#d8a040',true);
  for(let i=2;i<15;i+=2){const [x,y,r]=tp[i];ctx.fillStyle='#2a0a06';ctx.beginPath();ctx.moveTo(x-s*.04,y-r*.8);ctx.lineTo(x-s*.02,y-r-s*.1);ctx.lineTo(x+s*.04,y-r*.8);ctx.fill();}
  const [tx,ty]=tp[16];ctx.save();ctx.translate(tx,ty);ctx.rotate(.4);ctx.beginPath();ctx.moveTo(s*.05,0);ctx.lineTo(-s*.25,-s*.12);ctx.lineTo(-s*.15,0);ctx.lineTo(-s*.25,s*.12);ctx.closePath();maFillLit(-s*.1,0,s*.15,'#3a1410',CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();ctx.restore();
  // body
  const B=new Path2D();B.moveTo(-s*.85,-s*.72);B.bezierCurveTo(-s*.85,-s*1.15,s*.3,-s*1.25,s*.55,-s*1.0);B.bezierCurveTo(s*.72,-s*.82,s*.65,-s*.52,s*.4,-s*.45);B.quadraticCurveTo(-s*.2,-s*.38,-s*.7,-s*.5);B.quadraticCurveTo(-s*.9,-s*.58,-s*.85,-s*.72);B.closePath();
  maFillP(B,-s*.1,-s*.8,s*.85,C,CL,CD);ctx.save();ctx.clip(B);const bg=ctx.createLinearGradient(0,-s*.62,0,-s*.42);bg.addColorStop(0,'rgba(230,170,60,0)');bg.addColorStop(.4,'rgba(230,170,60,.9)');bg.addColorStop(1,'rgba(200,120,40,1)');ctx.fillStyle=bg;ctx.fillRect(-s*.9,-s*.62,s*1.6,s*.25);
  ctx.strokeStyle='rgba(120,60,20,.6)';ctx.lineWidth=s*.012;for(let i=0;i<9;i++){ctx.beginPath();ctx.moveTo(-s*.7+i*s*.15,-s*.55);ctx.lineTo(-s*.72+i*s*.15,-s*.4);ctx.stroke();}
  ctx.strokeStyle='rgba(10,2,2,.35)';ctx.lineWidth=s*.012;for(let r=0;r<3;r++)for(let i=0;i<10;i++){ctx.beginPath();ctx.arc(-s*.75+i*s*.15+(r%2)*s*.07,-s*(.95-r*.12),s*.06,3.5,5.9);ctx.stroke();}
  maLavaCracks(-s*.1,-s*.85,s*.6,s*.15,4,71,'#ff7a2a',heat);ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.stroke(B);
  for(let i=0;i<8;i++){const x=-s*.7+i*s*.16,y=-s*(1.05+Math.sin(i/7*Math.PI)*.12);ctx.fillStyle='#2a0a06';ctx.beginPath();ctx.moveTo(x-s*.05,y+s*.05);ctx.lineTo(x-s*.03,y-s*(.12+Math.sin(i/7*Math.PI)*.08));ctx.lineTo(x+s*.05,y+s*.05);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,120,40,.4)';ctx.lineWidth=s*.008;ctx.stroke();}
  // neck and head
  const lift=angry?-.1+breath*.15:Math.sin(t*.8+ph)*.05;const np=[];for(let i=0;i<=10;i++){const u=i/10;np.push([s*.45+u*s*.45+Math.sin(u*Math.PI)*s*.08,-s*.85-u*s*.75-Math.sin(u*Math.PI*.8)*s*.1+lift*u*s,s*(.2-u*.07)]);}maTube(np,C,CD,'#d8a040',true);
  for(let i=1;i<10;i+=2){const [x,y,r]=np[i];ctx.fillStyle='#2a0a06';ctx.beginPath();ctx.moveTo(x-s*.04,y-r*.7);ctx.lineTo(x-s*.07,y-r-s*.08);ctx.lineTo(x+s*.02,y-r*.8);ctx.fill();}
  const [hx,hy]=np[10];ctx.save();ctx.translate(hx,hy);ctx.rotate(.15+breath*.1);
  for(const [x,y,a,l] of [[-s*.12,-s*.1,-2.6,s*.35],[-s*.05,-s*.12,-2.3,s*.3],[-s*.15,-s*.02,-2.9,s*.25]]){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();ctx.moveTo(0,-s*.035);ctx.quadraticCurveTo(l*.6,-s*.04,l,s*.02);ctx.quadraticCurveTo(l*.6,s*.01,0,s*.035);ctx.closePath();maFillLit(l*.4,0,l*.5,'#3a2a20','#a89070','#0a0604');ctx.strokeStyle=CD;ctx.lineWidth=s*.01;ctx.stroke();ctx.restore();}
  const jaw=.1+breath*.4;ctx.save();ctx.rotate(jaw);ctx.beginPath();ctx.moveTo(-s*.12,s*.06);ctx.quadraticCurveTo(s*.2,s*.12,s*.45,s*.04);ctx.lineTo(s*.42,0);ctx.lineTo(-s*.1,0);ctx.closePath();maFillLit(s*.15,s*.05,s*.25,'#4a1a10',CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();ctx.fillStyle='#f0e0c8';for(let i=0;i<5;i++){const x=s*(.06+i*.075);ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+s*.015,-s*.05);ctx.lineTo(x+s*.03,0);ctx.fill();}ctx.restore();
  ctx.fillStyle='#200404';ctx.beginPath();ctx.moveTo(-s*.08,0);ctx.lineTo(s*.45,0);ctx.lineTo(Math.cos(jaw)*s*.42,Math.sin(jaw)*s*.42);ctx.closePath();ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(s*.25,s*.05,s*.12,'#ff8a2a',(.3+breath)*heat);ctx.globalCompositeOperation=op;
  ctx.beginPath();ctx.moveTo(-s*.18,s*.05);ctx.bezierCurveTo(-s*.2,-s*.18,s*.2,-s*.2,s*.5,-s*.04);ctx.lineTo(s*.48,s*.02);ctx.lineTo(-s*.12,s*.04);ctx.closePath();maFillLit(s*.12,-s*.07,s*.3,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  ctx.fillStyle='#f0e0c8';for(let i=0;i<5;i++){const x=s*(.1+i*.07);ctx.beginPath();ctx.moveTo(x,s*.015);ctx.lineTo(x+s*.015,s*.07);ctx.lineTo(x+s*.03,s*.015);ctx.fill();}
  ctx.globalCompositeOperation='lighter';maGlow(s*.12,-s*.08,s*.1,'#ffc030',.8*heat);ctx.globalCompositeOperation=op;ctx.fillStyle='#fff0a0';ctx.beginPath();ctx.moveTo(s*.06,-s*.08);ctx.quadraticCurveTo(s*.12,-s*.12,s*.2,-s*.09);ctx.quadraticCurveTo(s*.12,-s*.05,s*.06,-s*.08);ctx.fill();ctx.fillStyle='#200404';maE(s*.13,-s*.085,s*.01,s*.02);ctx.fill();
  ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(s*.02,-s*.14);ctx.lineTo(s*.22,-s*.12+(angry?s*.03:0));ctx.stroke();ctx.fillStyle=CD;maE(s*.45,-s*.05,s*.015,s*.01);ctx.fill();
  if(breath>.1){for(let i=0;i<14;i++){const k=((t*2+i/14)%1),x=s*.5+k*s*1.5,y=s*.05+Math.sin(i*2.1)*k*s*.3,r=s*(.05+k*.2);ctx.fillStyle=k<.5?`rgba(255,${230-Math.round(k*200)},${Math.round(120-k*200)},${(.85*breath*(1-k)).toFixed(3)})`:`rgba(220,${Math.round(130-k*100)},30,${(.7*breath*(1-k)).toFixed(3)})`;maE(x,y,r,r*.8);ctx.fill();}}
  else{const k=((t*.6+ph)%1);ctx.fillStyle=`rgba(80,70,70,${(.45*(1-k)).toFixed(3)})`;maE(s*.48+k*s*.15,-s*.06-k*s*.25,s*(.03+k*.07),s*(.025+k*.06));ctx.fill();}
  ctx.restore();
  ctx.restore();
  leg(-s*.45,0,false,false);leg(s*.55,Math.PI,true,false);});

/* =============== shared: feathered wing and lightning =============== */

// a feathered bird wing: root at (x,y), pointing along angle a, length L; flight feathers trail toward the tail side.
// col = covert colour, fc = flight-feather colour, tip = feather-tip colour, fs = foreshortening (1 = flat to view)
function maFWing(x,y,L,a,col,fc,tip,dark,fs){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(fs||1,-1);
  const fe=(bx,by,len,th,w,c)=>{ctx.save();ctx.translate(bx,by);ctx.rotate(th);ctx.beginPath();ctx.moveTo(0,-w);ctx.quadraticCurveTo(len*.6,-w*1.1,len,0);ctx.quadraticCurveTo(len*.6,w*1.1,0,w);ctx.closePath();
    const g=ctx.createLinearGradient(0,0,len,0);g.addColorStop(0,c);g.addColorStop(.65,c);g.addColorStop(1,tip);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=dark;ctx.lineWidth=Math.max(.4,w*.18);ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=Math.max(.3,w*.1);ctx.beginPath();ctx.moveTo(w,0);ctx.lineTo(len*.9,0);ctx.stroke();ctx.restore();};
  for(let i=0;i<7;i++)fe(L*(.5+i*.07),L*.04,L*(.62-(6-i)*.035),.08+(6-i)*.15,L*.05,fc);
  for(let i=0;i<6;i++)fe(L*(.06+i*.08),L*.05,L*(.36-i*.01),1.35-i*.1,L*.05,fc);
  ctx.beginPath();ctx.moveTo(-L*.02,-L*.07);ctx.quadraticCurveTo(L*.45,-L*.13,L*.92,-L*.02);ctx.quadraticCurveTo(L*.7,L*.12,L*.5,L*.2);ctx.quadraticCurveTo(L*.25,L*.3,-L*.02,L*.24);ctx.closePath();
  maFillLit(L*.35,0,L*.4,col,maS(col,40),maS(col,-45));ctx.strokeStyle=dark;ctx.lineWidth=Math.max(.5,L*.012);ctx.stroke();
  ctx.strokeStyle=maC(maS(col,-50),.5);ctx.lineWidth=Math.max(.4,L*.008);for(let r=0;r<2;r++)for(let i=0;i<6;i++){const x0=L*(.08+i*.13+r*.05),y0=L*(.06+r*.08);ctx.beginPath();ctx.arc(x0,y0,L*.05,.3,2.8);ctx.stroke();}
  ctx.restore();}
// a jagged lightning bolt from (x0,y0) to (x1,y1)
function maBolt(x0,y0,x1,y1,seed,col,w,a){const R=seeded(seed),n=6,op=ctx.globalCompositeOperation,dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,pts=[[x0,y0]];
  for(let i=1;i<n;i++){const u=i/n,o=(R()-.5)*L*.3;pts.push([x0+dx*u+nx*o,y0+dy*u+ny*o]);}pts.push([x1,y1]);ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.lineJoin='round';
  for(const [lw,al,c] of [[w*4,.25,col],[w*1.6,.6,col],[w*.6,1,'#ffffff']]){ctx.strokeStyle=maC(c,al*(a??1));ctx.lineWidth=Math.max(.4,lw);ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();}ctx.globalCompositeOperation=op;}

/* =============== Barrow Deeps B2 =============== */

// Soul Eater: a ravenous spirit that drifts through the deep barrow swallowing the souls of the dead. A swollen round
// spectral body of bruised violet, darker at the edges and fading to smoke behind, split almost in half by a huge
// jagged mouth with rows of needle teeth and a glowing gullet; a cluster of six small lilac eyes above; little pale
// souls with wailing faces circle it and get dragged into the mouth; it drifts slowly, and gapes wide, pulling souls
// in, when angry.
maLook('souleater',.8,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*.75+Math.sin(t*1.6+ph)*s*.1,gape=angry?.6+.4*Math.abs(Math.sin(t*3)):.25+.12*Math.sin(t*1.3+ph),C='#5a3a6a',CL='#a880c0',CD='#140a1c',op=ctx.globalCompositeOperation,glow=.6+.4*Math.sin(t*(angry?6:2)+ph);
  ctx.fillStyle='rgba(20,10,30,.3)';maE(0,0,s*.6,s*.14);ctx.fill();
  ctx.save();ctx.translate(0,fy);
  // smoke tail
  for(let i=0;i<7;i++){const k=((t*.5+i/7+ph*.1)%1);ctx.fillStyle=`rgba(70,44,90,${(.5*(1-k)).toFixed(3)})`;maE(-s*.4-k*s*.6,Math.sin(i*1.7+t)*s*.1*k+k*s*.15,s*(.25-k*.12),s*(.18-k*.08));ctx.fill();}
  // body: upper and lower halves around the mouth
  const ry=s*.55,rx=s*.62,ma=gape*.5;
  const half=(up)=>{ctx.save();ctx.translate(s*.05,0);ctx.rotate(up?-ma*.5:ma*.5);const P=new Path2D();if(up){P.moveTo(rx*.9,0);P.bezierCurveTo(rx*.9,-ry*1.1,-rx*1.1,-ry*1.15,-rx*1.05,-ry*.1);P.quadraticCurveTo(-rx*.6,0,rx*.9,0);}else{P.moveTo(rx*.85,0);P.bezierCurveTo(rx*.8,ry*.9,-rx*1.0,ry*1.0,-rx*1.05,ry*.1);P.quadraticCurveTo(-rx*.6,0,rx*.85,0);}P.closePath();
    maFillP(P,-s*.1,up?-ry*.5:ry*.4,s*.6,up?C:maS(C,-15),CL,CD);ctx.save();ctx.clip(P);ctx.globalCompositeOperation='lighter';maGlow(-s*.1,up?-ry*.4:ry*.3,s*.5,'#9a6ac0',.25*glow);ctx.globalCompositeOperation=op;
    ctx.strokeStyle='rgba(20,10,30,.35)';ctx.lineWidth=s*.015;for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(-s*.3+i*s*.18,up?-ry*.7:ry*.6,s*.18,up?.3:3.4,up?2.8:5.9);ctx.stroke();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke(P);
    // teeth
    ctx.fillStyle='#f0e8f8';ctx.strokeStyle='#5a4a6a';ctx.lineWidth=s*.006;for(let i=0;i<8;i++){const x=rx*.8-i*s*.15,h=s*(.12-Math.abs(i-3)*.008);if(x<-rx*.8)break;ctx.beginPath();ctx.moveTo(x-s*.04,0);ctx.lineTo(x-s*.01,up?h:-h);ctx.lineTo(x+s*.02,0);ctx.closePath();ctx.fill();ctx.stroke();}
    ctx.restore();};
  // gullet
  ctx.fillStyle='#0a0410';ctx.beginPath();ctx.ellipse(s*.05,0,rx*.85,ry*(.08+gape*.5),0,0,7);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(-s*.05,0,s*.4,'#c070ff',(.4+gape*.5)*glow);ctx.globalCompositeOperation=op;
  half(false);half(true);
  // eyes on top
  const eyes=[[s*.15,-s*.42,s*.06],[s*.32,-s*.35,s*.05],[-s*.02,-s*.45,s*.045],[s*.22,-s*.52,s*.04],[s*.4,-s*.22,s*.035],[s*.05,-s*.56,s*.03]];
  ctx.save();ctx.translate(s*.05,0);ctx.rotate(-ma*.5);for(const [x,y,r] of eyes){ctx.globalCompositeOperation='lighter';maGlow(x,y,r*2,'#d0a0ff',.5*glow);ctx.globalCompositeOperation=op;maEye(x,y,r,'#e8c8ff',t,{seed:ph+x,noWhite:true,every:3+x*20,lid:C});}ctx.restore();
  ctx.restore();
  // souls circling and being sucked in
  for(let i=0;i<4;i++){const k=angry?((t*.6+i/4)%1):0,a=t*1.2+i*1.57,r=s*(.95-k*.9),x=s*.6*(angry?k:0)+Math.cos(a)*r*(angry?.5:1),y=fy+Math.sin(a)*r*.45,al=angry?.8*(1-k*k):.6+.2*Math.sin(t*3+i);
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.cos(a)*.3);ctx.fillStyle=`rgba(230,225,255,${(al*.5).toFixed(3)})`;ctx.beginPath();ctx.moveTo(-s*.05,0);ctx.quadraticCurveTo(-s*.2,s*.04,-s*.28,-s*.02);ctx.quadraticCurveTo(-s*.15,-s*.02,-s*.05,-s*.05);ctx.fill();
    ctx.fillStyle=`rgba(240,238,255,${al.toFixed(3)})`;maE(0,-s*.02,s*.06,s*.07);ctx.fill();ctx.fillStyle=`rgba(40,30,60,${al.toFixed(3)})`;maE(-s*.02,-s*.04,s*.012,s*.016);ctx.fill();maE(s*.02,-s*.04,s*.012,s*.016);ctx.fill();maE(0,s*.0,s*.012,s*.02);ctx.fill();ctx.restore();}});

// Barrow Knight: a knight buried in his armour who still guards the deep tombs. A tall figure in heavy dark-iron
// plate gone black with age, rust bleeding at the rivets and edges, a tattered grey-violet tabard and a ragged cloak;
// a horned great-helm with a narrow visor slit lit by cold blue ghost-fire; a huge notched greatsword held in both
// hands; wisps of grave-mist leak from the joints; he marches heavily, and raises the greatsword overhead when angry.
maLook('barrowknight',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*4.5:0,bob=mv?Math.abs(Math.sin(w))*s*.035:0,raise=angry?.5+.5*Math.sin(t*2.5+ph):0,C='#3a3a44',CL='#8a8a98',CD='#08080c',RU='rgba(140,70,30,.55)',op=ctx.globalCompositeOperation,glow=.6+.4*Math.sin(t*(angry?7:2)+ph);
  maGround(s*1.0);
  const plate=(P,cx,cy,r,c)=>{ctx.beginPath();P.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();maFillLit(cx,cy,r,c||C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();};
  const leg=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.06:0,c=far?maS(C,-25):C,kx=x+s*.05+sw*s*.06,fx=x+sw*s*.12;
    plate([[x-s*.1,-s*.85],[x+s*.12,-s*.85],[kx+s*.1,-s*.45-l],[kx-s*.09,-s*.45-l]],x,-s*.65,s*.15,c);maBody(kx+s*.01,-s*.45-l,s*.09,s*.07,c,{lite:CL,edge:CD,lw:s*.012});
    plate([[kx-s*.08,-s*.42-l],[kx+s*.09,-s*.42-l],[fx+s*.08,-s*.08-l],[fx-s*.07,-s*.08-l]],kx,-s*.25,s*.13,c);plate([[fx-s*.09,-s*.1-l],[fx+s*.1,-s*.12-l],[fx+s*.2,-l],[fx-s*.09,-l]],fx,-s*.05,s*.1,c);};
  // cloak behind
  ctx.save();ctx.translate(0,-bob);ctx.beginPath();ctx.moveTo(-s*.15,-s*1.62);ctx.quadraticCurveTo(-s*.5,-s*1.1,-s*.55+(mv?Math.sin(w)*s*.05:0),-s*.25);for(let i=0;i<6;i++)ctx.lineTo(-s*.55+i*s*.09,-s*(.25+(i%2)*.12)+Math.sin(t*2+i)*s*.02);ctx.quadraticCurveTo(-s*.1,-s*1.0,s*.05,-s*1.6);ctx.closePath();maFillLit(-s*.3,-s*.9,s*.5,'#3a3242','#6a6078','#0a080e');ctx.strokeStyle='#0a080e';ctx.lineWidth=s*.012;ctx.stroke();ctx.restore();
  leg(-s*.12,Math.PI,true);
  ctx.save();ctx.translate(0,-bob);
  // torso
  plate([[-s*.28,-s*1.62],[s*.3,-s*1.62],[s*.25,-s*1.0],[s*.18,-s*.85],[-s*.18,-s*.85],[-s*.25,-s*1.0]],-s*.0,-s*1.3,s*.35);
  ctx.strokeStyle='rgba(8,8,12,.6)';ctx.lineWidth=s*.012;for(const y of [-s*1.08,-s*.97]){ctx.beginPath();ctx.moveTo(-s*.24,y);ctx.quadraticCurveTo(0,y+s*.04,s*.24,y);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(s*.02,-s*1.6);ctx.lineTo(s*.04,-s*1.1);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.25)';maE(-s*.12,-s*1.45,s*.08,s*.12,-.2);ctx.fill();
  // tabard
  ctx.beginPath();ctx.moveTo(-s*.12,-s*1.0);ctx.lineTo(s*.16,-s*1.0);ctx.lineTo(s*.14,-s*.55+Math.sin(t*2)*s*.02);ctx.lineTo(s*.06,-s*.6);ctx.lineTo(s*.0,-s*.5);ctx.lineTo(-s*.06,-s*.6);ctx.lineTo(-s*.12,-s*.55);ctx.closePath();maFillLit(0,-s*.8,s*.2,'#5a4a68','#8a7a98','#1a1420');ctx.strokeStyle='#1a1420';ctx.lineWidth=s*.01;ctx.stroke();
  ctx.strokeStyle='rgba(200,190,220,.6)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(s*.02,-s*.95);ctx.lineTo(s*.02,-s*.68);ctx.moveTo(-s*.05,-s*.86);ctx.lineTo(s*.09,-s*.86);ctx.stroke();
  // rust
  ctx.fillStyle=RU;for(const [x,y,r] of [[s*.2,-s*1.3,s*.05],[-s*.2,-s*1.15,s*.04],[s*.1,-s*1.55,s*.03]]){maE(x,y,r,r*.6);ctx.fill();}
  ctx.fillStyle='#6a5a50';for(const [x,y] of [[-s*.22,-s*1.55],[s*.24,-s*1.55],[-s*.2,-s*1.05],[s*.22,-s*1.05]]){maE(x,y,s*.015,s*.015);ctx.fill();}
  // pauldron (far)
  maBody(-s*.24,-s*1.58,s*.16,s*.12,maS(C,-20),{lite:CL,edge:CD,lw:s*.015});
  // helm
  const hx=s*.03,hy=-s*1.82;
  for(const k of [-1,1]){ctx.save();ctx.translate(hx+k*s*.1,hy-s*.1);ctx.rotate(k*.5);ctx.beginPath();ctx.moveTo(-s*.03,0);ctx.quadraticCurveTo(k*s*.05,-s*.15,k*s*.15,-s*.28);ctx.quadraticCurveTo(k*s*.02,-s*.12,s*.04,0);ctx.closePath();maFillLit(0,-s*.1,s*.1,'#c8c0a8','#fffaf0','#3a3428');ctx.strokeStyle='#2a2418';ctx.lineWidth=s*.008;ctx.stroke();ctx.restore();}
  ctx.beginPath();ctx.moveTo(hx-s*.16,hy+s*.14);ctx.lineTo(hx-s*.17,hy-s*.08);ctx.quadraticCurveTo(hx,hy-s*.2,hx+s*.17,hy-s*.08);ctx.lineTo(hx+s*.18,hy+s*.12);ctx.quadraticCurveTo(hx,hy+s*.2,hx-s*.16,hy+s*.14);ctx.closePath();maFillLit(hx,hy,s*.18,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();
  ctx.fillStyle='#04040a';ctx.fillRect(hx-s*.05,hy-s*.02,s*.24,s*.035);ctx.beginPath();ctx.moveTo(hx+s*.08,hy+s*.02);ctx.lineTo(hx+s*.08,hy+s*.14);ctx.lineWidth=s*.02;ctx.strokeStyle='#04040a';ctx.stroke();
  ctx.globalCompositeOperation='lighter';maGlow(hx+s*.08,hy,s*.12,'#6ac0ff',.7*glow);ctx.fillStyle=`rgba(180,230,255,${(.9*glow).toFixed(3)})`;ctx.fillRect(hx-s*.02,hy-s*.01,s*.18,s*.015);ctx.globalCompositeOperation=op;
  ctx.fillStyle=RU;maE(hx-s*.1,hy+s*.06,s*.04,s*.025);ctx.fill();
  // mist
  for(let i=0;i<4;i++){const k=((t*.4+i/4+ph*.1)%1);ctx.fillStyle=`rgba(150,200,230,${(.25*Math.sin(k*Math.PI)).toFixed(3)})`;maE(-s*.15+i*s*.12+k*s*.1,-s*(.95+i*.15)-k*s*.3,s*(.04+k*.08),s*(.03+k*.05));ctx.fill();}
  ctx.restore();
  leg(s*.14,0,false);
  // arms and greatsword (both hands)
  ctx.save();ctx.translate(s*.18,-s*1.5-bob);const ang=-.35-raise*1.9+(mv?Math.sin(w)*.05:Math.sin(t*1.1+ph)*.03);
  ctx.save();ctx.rotate(.6-raise*1.2);plate([[-s*.07,0],[s*.08,0],[s*.07,s*.3],[-s*.06,s*.3]],0,s*.15,s*.12);ctx.restore();
  const hpx=Math.sin(-.6+raise*1.2)*-s*.0+s*.18-raise*s*.1,hpy=s*.28-raise*s*.45;
  ctx.save();ctx.translate(hpx,hpy);ctx.rotate(ang);
  ctx.fillStyle='#2a2018';ctx.fillRect(-s*.18,-s*.03,s*.3,s*.06);ctx.fillStyle='#5a5048';ctx.beginPath();ctx.ellipse(-s*.2,0,s*.04,s*.04,0,0,7);ctx.fill();
  ctx.beginPath();ctx.moveTo(s*.12,-s*.16);ctx.lineTo(s*.16,-s*.16);ctx.lineTo(s*.16,s*.16);ctx.lineTo(s*.12,s*.16);ctx.closePath();maFillLit(s*.14,0,s*.1,'#4a4450','#9a94a0','#0a080e');
  const B=new Path2D();B.moveTo(s*.16,-s*.06);B.lineTo(s*1.25,-s*.05);B.lineTo(s*1.38,0);B.lineTo(s*1.25,s*.05);for(let i=0;i<4;i++){B.lineTo(s*(1.05-i*.22),s*.06);B.lineTo(s*(1.0-i*.22),s*.035);B.lineTo(s*(.95-i*.22),s*.06);}B.lineTo(s*.16,s*.06);B.closePath();
  const bg=ctx.createLinearGradient(0,-s*.06,0,s*.06);bg.addColorStop(0,'#d8d8e0');bg.addColorStop(.5,'#7a7a88');bg.addColorStop(1,'#3a3a48');ctx.fillStyle=bg;ctx.fill(B);ctx.strokeStyle='#0a0a10';ctx.lineWidth=s*.012;ctx.stroke(B);
  ctx.strokeStyle='rgba(30,30,40,.6)';ctx.lineWidth=s*.01;ctx.beginPath();ctx.moveTo(s*.2,0);ctx.lineTo(s*1.2,0);ctx.stroke();ctx.fillStyle=RU;maE(s*.6,s*.02,s*.08,s*.025);ctx.fill();
  if(angry){ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(120,200,255,${(.35*glow).toFixed(3)})`;ctx.lineWidth=s*.05;ctx.stroke(B);ctx.globalCompositeOperation=op;}
  maBody(0,0,s*.07,s*.07,C,{lite:CL,edge:CD,lw:s*.012});maBody(-s*.1,s*.0,s*.065,s*.065,maS(C,-10),{lite:CL,edge:CD,lw:s*.012});ctx.restore();
  ctx.save();ctx.rotate(.3-raise*1.0);plate([[-s*.08,-s*.02],[s*.09,-s*.02],[s*.1,s*.32],[-s*.06,s*.32]],0,s*.15,s*.13);ctx.restore();
  maBody(0,0,s*.15,s*.12,C,{lite:CL,edge:CD,lw:s*.015});ctx.fillStyle='rgba(255,255,255,.3)';maE(-s*.03,-s*.05,s*.06,s*.03);ctx.fill();
  ctx.restore();});

// Tomb Weaver: a great spider that spins its webs across the barrow's burial niches. A heavy bulbous abdomen of dusky
// brown-red covered in coarse bristles, marked with a pale bone-white pattern like a grinning skull; a smaller armoured
// head-body with a cluster of eight glossy red eyes and curved black fangs dripping green venom; eight long jointed
// hairy legs with banded knees; a silk line trails from its spinnerets back up into the dark; it scuttles in rippling
// steps, and rears with its front legs raised, fangs spread, when angry.
maLook('tombweaver',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*11:0,bob=mv?Math.abs(Math.sin(w))*s*.02:Math.sin(t*1.5+ph)*s*.008,rear=angry?.12+.05*Math.sin(t*4):0,C='#4a3a3a',CL='#8a7068',CD='#0a0606',BN='#e8dcc8',op=ctx.globalCompositeOperation;
  maGround(s*1.2);
  const leg=(i,far)=>{const k=i-1.5,hx=s*.15+k*s*.08,hy=-s*.5,p=w+i*1.6+(far?Math.PI:0),l=mv?Math.max(0,Math.cos(p))*s*.07:0,sw=mv?Math.sin(p)*s*.1:0,dir=k<0?-1:1,spread=far?.75:1,
    up=angry&&i===3&&!far?1:0,kx=hx+dir*s*(.3+Math.abs(k)*.2)*spread,ky=-s*.95-Math.abs(k)*s*.05-up*s*.2,fx=hx+dir*s*(.6+Math.abs(k)*.4)*spread+sw+up*s*.1,fy=-l-up*s*.5+(up?Math.sin(t*6)*s*.05:0),c=far?maS(C,-25):C;
    const pts=[[hx,hy],[kx,ky],[(kx+fx)/2+dir*s*.05,(ky+fy)/2-s*.1],[fx,fy]];ctx.lineCap='round';ctx.lineJoin='round';
    ctx.strokeStyle=CD;ctx.lineWidth=s*.09;ctx.beginPath();pts.forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.06;ctx.stroke();
    ctx.strokeStyle=far?'#3a2a28':'#8a6a5a';ctx.lineWidth=s*.02;for(const [x,y] of pts.slice(1,3)){ctx.beginPath();ctx.arc(x,y,s*.025,0,7);ctx.stroke();}
    ctx.strokeStyle=CD;ctx.lineWidth=s*.008;for(let j=0;j<3;j++){const [x0,y0]=pts[j],[x1,y1]=pts[j+1];for(let u=.2;u<.9;u+=.2){const x=x0+(x1-x0)*u,y=y0+(y1-y0)*u;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+dir*s*.02,y-s*.035);ctx.stroke();}}};
  for(let i=0;i<4;i++)leg(i,true);
  // silk line
  ctx.strokeStyle='rgba(240,240,250,.55)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(-s*.95,-s*.55);ctx.quadraticCurveTo(-s*1.2,-s*1.2,-s*1.05+Math.sin(t)*s*.05,-s*2.0);ctx.stroke();
  ctx.save();ctx.translate(0,-bob);ctx.translate(s*.2,-s*.45);ctx.rotate(-rear);ctx.translate(-s*.2,s*.45);
  // abdomen
  const ax=-s*.5,ay=-s*.6;maBody(ax,ay,s*.5,s*.42,C,{lite:CL,edge:CD,lw:s*.02});ctx.save();ctx.beginPath();ctx.ellipse(ax,ay,s*.5,s*.42,0,0,7);ctx.clip();
  ctx.fillStyle=BN;ctx.globalAlpha=.85;const sx=ax-s*.05,sy=ay-s*.1;maE(sx,sy,s*.2,s*.17);ctx.fill();ctx.fillRect(sx-s*.1,sy+s*.08,s*.2,s*.1);ctx.fillStyle=C;maE(sx-s*.07,sy-s*.01,s*.055,s*.06);ctx.fill();maE(sx+s*.07,sy-s*.01,s*.055,s*.06);ctx.fill();ctx.beginPath();ctx.moveTo(sx,sy+s*.04);ctx.lineTo(sx-s*.025,sy+s*.1);ctx.lineTo(sx+s*.025,sy+s*.1);ctx.fill();for(let i=0;i<3;i++)ctx.fillRect(sx-s*.06+i*s*.05,sy+s*.13,s*.02,s*.05);
  ctx.fillStyle=BN;for(const [x,y] of [[ax+s*.25,ay-s*.05],[ax-s*.35,ay-s*.05],[ax+s*.18,ay+s*.15],[ax-s*.3,ay+s*.17]]){maE(x,y,s*.04,s*.025);ctx.fill();}ctx.globalAlpha=1;
  ctx.strokeStyle='rgba(20,10,10,.55)';ctx.lineWidth=s*.008;const R=seeded(200);for(let i=0;i<70;i++){const a=R()*6.283,r=Math.sqrt(R());const x=ax+Math.cos(a)*r*s*.5,y=ay+Math.sin(a)*r*s*.42;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-s*.02,y-s*.03);ctx.stroke();}
  ctx.fillStyle='rgba(255,240,230,.3)';maE(ax-s*.1,ay-s*.3,s*.25,s*.06,-.15);ctx.fill();ctx.restore();
  maFur(ax,ay,s*.5,s*.42,C,24,s*.06,-2.8,-.3);
  // head-body
  const cx=s*.18,cy=-s*.55;maBody(cx,cy,s*.27,s*.2,maS(C,8),{lite:CL,edge:CD,lw:s*.018});
  ctx.strokeStyle='rgba(10,6,6,.5)';ctx.lineWidth=s*.01;ctx.beginPath();ctx.moveTo(cx-s*.15,cy-s*.12);ctx.quadraticCurveTo(cx+s*.05,cy-s*.05,cx+s*.2,cy-s*.12);ctx.stroke();
  // fangs
  const fs=angry?.4+.3*Math.abs(Math.sin(t*6)):.1;for(const k of [0,1]){ctx.save();ctx.translate(cx+s*.3,cy+s*.06+k*s*.03);ctx.rotate(.4+fs*(k?.6:-.3));ctx.beginPath();ctx.moveTo(-s*.04,-s*.03);ctx.quadraticCurveTo(s*.1,-s*.04,s*.12,s*.12);ctx.quadraticCurveTo(s*.04,s*.04,-s*.04,s*.04);ctx.closePath();ctx.fillStyle=k?'#1a1010':'#2a1a1a';ctx.fill();ctx.restore();}
  maBody(cx+s*.3,cy+s*.04,s*.07,s*.07,maS(C,-5),{lite:CL,edge:CD,lw:s*.01});
  const vk=((t*.7+ph)%1);ctx.fillStyle=`rgba(120,220,80,${(.9*(1-vk)).toFixed(3)})`;maE(cx+s*.38,cy+s*.2+vk*s*.35,s*.018,s*.028);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(cx+s*.38,cy+s*.18,s*.04,'#80ff40',.4);ctx.globalCompositeOperation=op;
  // eyes
  for(const [x,y,r] of [[cx+s*.18,cy-s*.1,s*.045],[cx+s*.08,cy-s*.12,s*.04],[cx+s*.25,cy-s*.04,s*.03],[cx+s*.14,cy-s*.02,s*.028],[cx+s*.0,cy-s*.15,s*.025],[cx+s*.22,cy-s*.15,s*.022],[cx+s*.28,cy-s*.12,s*.02],[cx+s*.04,cy-s*.06,s*.02]]){ctx.fillStyle='#1a0404';maE(x,y,r,r);ctx.fill();const g=ctx.createRadialGradient(x-r*.3,y-r*.3,0,x,y,r);g.addColorStop(0,'#ff8a8a');g.addColorStop(.4,'#c81a1a');g.addColorStop(1,'#3a0404');ctx.fillStyle=g;maE(x,y,r*.85,r*.85);ctx.fill();ctx.fillStyle='rgba(255,255,255,.85)';maE(x-r*.3,y-r*.35,r*.25,r*.2);ctx.fill();}
  ctx.restore();
  for(let i=0;i<4;i++)leg(i,false);});

// The Pale Regent: the dead ruler of the barrow kingdom, still holding court as a towering ghost. A tall regal figure
// in layered robes of pale lavender and bone-white, trimmed with tarnished gold, flowing down into drifting mist with
// no feet; a high pointed crown of silver set with dim violet gems; a gaunt skull-like face with sunken cheeks, a long
// white beard of mist and burning red eyes; a high stiff collar and a heavy mantle; a long silver staff topped with a
// caged blue soul-orb; pale souls orbit him; he glides slowly, and raises the staff, orb flaring, when angry.
maLook('paleregent',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*.15+Math.sin(t*1.1+ph)*s*.05,cast=angry?.5+.5*Math.sin(t*2+ph):0,C='#d8d0e8',CL='#ffffff',CD='#4a4060',GO='#c8a850',op=ctx.globalCompositeOperation,glow=.6+.4*Math.sin(t*(angry?5:1.6)+ph);
  ctx.fillStyle='rgba(30,20,50,.3)';maE(0,0,s*.75,s*.16);ctx.fill();
  ctx.save();ctx.translate(0,fy);
  // mist hem
  for(let i=0;i<8;i++){const k=((t*.35+i/8+ph*.1)%1);ctx.fillStyle=`rgba(220,215,240,${(.35*(1-k)).toFixed(3)})`;maE(-s*.5+i*s*.14+Math.sin(t+i)*s*.05,-s*.05-k*s*.15,s*(.14+k*.1),s*(.06+k*.04));ctx.fill();}
  // mantle (back)
  ctx.beginPath();ctx.moveTo(-s*.25,-s*1.75);ctx.bezierCurveTo(-s*.6,-s*1.4,-s*.7,-s*.7,-s*.7,-s*.15);for(let i=0;i<6;i++)ctx.lineTo(-s*.7+i*s*.1,-s*(.15+(i%2)*.12)+Math.sin(t*1.5+i)*s*.03);ctx.lineTo(-s*.1,-s*1.6);ctx.closePath();maFillLit(-s*.4,-s*1.0,s*.7,'#6a5a88','#a898c8','#1a1428');ctx.strokeStyle='#1a1428';ctx.lineWidth=s*.012;ctx.stroke();
  // robe
  const B=new Path2D();B.moveTo(-s*.22,-s*1.65);B.quadraticCurveTo(-s*.45,-s*.9,-s*.5,-s*.15);for(let i=0;i<=8;i++){const x=-s*.5+i*s*.125;B.lineTo(x,-s*(.1+(i%2)*.1)+Math.sin(t*2+i*1.3)*s*.03);}B.quadraticCurveTo(s*.42,-s*.9,s*.25,-s*1.65);B.closePath();
  maFillP(B,0,-s*1.0,s*.8,C,CL,'#7a7090');ctx.save();ctx.clip(B);
  const mg=ctx.createLinearGradient(0,-s*.6,0,-s*.05);mg.addColorStop(0,'rgba(216,208,232,0)');mg.addColorStop(1,'rgba(240,236,255,.7)');ctx.fillStyle=mg;ctx.fillRect(-s*.6,-s*.6,s*1.2,s*.6);
  ctx.strokeStyle='rgba(90,80,120,.4)';ctx.lineWidth=s*.02;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(-s*.15+i*s*.06,-s*1.5);ctx.quadraticCurveTo(-s*.3+i*s*.12+Math.sin(t+i)*s*.03,-s*.9,-s*.45+i*s*.18,-s*.1);ctx.stroke();}
  ctx.fillStyle='#8a7aa8';ctx.beginPath();ctx.moveTo(-s*.06,-s*1.5);ctx.lineTo(s*.12,-s*1.5);ctx.lineTo(s*.2,-s*.12);ctx.lineTo(-s*.12,-s*.12);ctx.closePath();ctx.fill();
  ctx.strokeStyle=GO;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(-s*.06,-s*1.5);ctx.lineTo(-s*.12,-s*.12);ctx.moveTo(s*.12,-s*1.5);ctx.lineTo(s*.2,-s*.12);ctx.stroke();
  ctx.fillStyle=GO;for(let i=0;i<5;i++){const y=-s*(1.35-i*.25);maE(s*.03+i*s*.008,y,s*.03,s*.03);ctx.fill();}
  ctx.restore();ctx.strokeStyle='#5a5070';ctx.lineWidth=s*.015;ctx.stroke(B);
  // belt
  ctx.fillStyle='#6a5a3a';ctx.fillRect(-s*.28,-s*1.12,s*.55,s*.05);ctx.fillStyle=GO;maE(s*.03,-s*1.095,s*.05,s*.04);ctx.fill();
  // far arm (sleeve)
  ctx.save();ctx.translate(-s*.15,-s*1.5);ctx.rotate(.35);ctx.beginPath();ctx.moveTo(-s*.08,0);ctx.lineTo(s*.1,0);ctx.lineTo(s*.16,s*.55);ctx.lineTo(-s*.12,s*.55);ctx.closePath();maFillLit(0,s*.25,s*.25,'#b8b0c8','#e8e0f8','#4a4060');ctx.strokeStyle='#4a4060';ctx.lineWidth=s*.01;ctx.stroke();ctx.restore();
  // collar
  ctx.beginPath();ctx.moveTo(-s*.35,-s*1.55);ctx.lineTo(-s*.3,-s*2.05);ctx.quadraticCurveTo(s*.0,-s*1.85,s*.32,-s*2.0);ctx.lineTo(s*.32,-s*1.55);ctx.quadraticCurveTo(0,-s*1.68,-s*.35,-s*1.55);ctx.closePath();maFillLit(0,-s*1.8,s*.35,'#5a4a78','#9a88c0','#14101e');ctx.strokeStyle=GO;ctx.lineWidth=s*.02;ctx.stroke();
  // head
  const hx=s*.06,hy=-s*1.92;
  // mist beard
  ctx.beginPath();ctx.moveTo(hx-s*.08,hy+s*.08);ctx.quadraticCurveTo(hx+s*.02,hy+s*.55,hx+s*.0+Math.sin(t*1.5)*s*.04,hy+s*.65);ctx.quadraticCurveTo(hx+s*.12,hy+s*.4,hx+s*.18,hy+s*.08);ctx.closePath();const bg=ctx.createLinearGradient(0,hy,0,hy+s*.65);bg.addColorStop(0,'rgba(245,242,255,.95)');bg.addColorStop(1,'rgba(245,242,255,0)');ctx.fillStyle=bg;ctx.fill();
  ctx.beginPath();ctx.moveTo(hx-s*.13,hy-s*.05);ctx.quadraticCurveTo(hx-s*.13,hy-s*.2,hx+s*.03,hy-s*.2);ctx.quadraticCurveTo(hx+s*.18,hy-s*.2,hx+s*.18,hy-s*.03);ctx.quadraticCurveTo(hx+s*.17,hy+s*.1,hx+s*.07,hy+s*.13);ctx.quadraticCurveTo(hx-s*.12,hy+s*.1,hx-s*.13,hy-s*.05);ctx.closePath();maFillLit(hx+s*.02,hy-s*.05,s*.18,'#e8e4f0','#ffffff','#6a6080');ctx.strokeStyle='#5a5070';ctx.lineWidth=s*.01;ctx.stroke();
  ctx.fillStyle='rgba(90,80,110,.45)';maE(hx+s*.12,hy+s*.04,s*.035,s*.05);ctx.fill();maE(hx-s*.05,hy+s*.04,s*.03,s*.05);ctx.fill();
  ctx.fillStyle='#1a0a14';maE(hx+s*.0,hy-s*.04,s*.045,s*.035);ctx.fill();maE(hx+s*.1,hy-s*.04,s*.04,s*.032);ctx.fill();
  for(const ex of [hx+s*.0,hx+s*.1]){ctx.globalCompositeOperation='lighter';maGlow(ex,hy-s*.04,s*.08,'#ff2a3a',.8*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#ffd0d0';maE(ex+s*.005,hy-s*.04,s*.015,s*.012);ctx.fill();}
  ctx.strokeStyle='#4a4060';ctx.lineWidth=s*.01;ctx.beginPath();ctx.moveTo(hx-s*.04,hy-s*.1);ctx.lineTo(hx+s*.04,hy-s*.07);ctx.moveTo(hx+s*.07,hy-s*.07);ctx.lineTo(hx+s*.15,hy-s*.1);ctx.stroke();
  // crown
  const cy=hy-s*.17;ctx.beginPath();ctx.moveTo(hx-s*.14,cy+s*.04);for(let i=0;i<5;i++){const x=hx-s*.14+i*s*.08;ctx.lineTo(x+s*.04,cy-s*(i%2?.15:.28));ctx.lineTo(x+s*.08,cy);}ctx.lineTo(hx+s*.2,cy+s*.04);ctx.closePath();maFillLit(hx+s*.03,cy-s*.08,s*.18,'#c8c8d8','#ffffff','#4a4a5a');ctx.strokeStyle='#2a2a3a';ctx.lineWidth=s*.01;ctx.stroke();
  ctx.fillStyle='#8a6a3a';ctx.fillRect(hx-s*.14,cy-s*.01,s*.34,s*.05);for(let i=0;i<3;i++){ctx.globalCompositeOperation='lighter';maGlow(hx-s*.06+i*s*.12,cy+s*.015,s*.04,'#b070ff',.5*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#7a4aaa';maE(hx-s*.06+i*s*.12,cy+s*.015,s*.018,s*.018);ctx.fill();}
  // staff arm
  ctx.save();ctx.translate(s*.25,-s*1.55);ctx.rotate(-.1-cast*.5);ctx.beginPath();ctx.moveTo(-s*.08,0);ctx.lineTo(s*.1,0);ctx.lineTo(s*.2,s*.45);ctx.lineTo(-s*.04,s*.5);ctx.closePath();maFillLit(0,s*.25,s*.25,C,CL,'#6a6080');ctx.strokeStyle='#5a5070';ctx.lineWidth=s*.01;ctx.stroke();
  const px=s*.1,py=s*.5;ctx.restore();
  const sa=-.1-cast*.5,sx=s*.25+Math.cos(sa)*px-Math.sin(sa)*py,sy=-s*1.55+Math.sin(sa)*px+Math.cos(sa)*py,sy0=sy-cast*s*.4;
  ctx.strokeStyle='#3a3a48';ctx.lineWidth=s*.05;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(sx,sy0+s*1.3);ctx.lineTo(sx,sy0-s*1.25);ctx.stroke();ctx.strokeStyle='#b8b8c8';ctx.lineWidth=s*.032;ctx.stroke();
  maBody(sx,sy,s*.06,s*.06,'#e0dcea',{edge:'#4a4060',lw:s*.01});
  const ox=sx,oy=sy0-s*1.42;ctx.globalCompositeOperation='lighter';maGlow(ox,oy,s*(.35+cast*.25),'#6ab8ff',(.5+cast*.4)*glow);ctx.globalCompositeOperation=op;
  const og=ctx.createRadialGradient(ox-s*.03,oy-s*.04,0,ox,oy,s*.14);og.addColorStop(0,'#ffffff');og.addColorStop(.4,'#8ad0ff');og.addColorStop(1,'#2a5aa8');ctx.fillStyle=og;maE(ox,oy,s*.13,s*.13);ctx.fill();
  ctx.strokeStyle='#c8c8d8';ctx.lineWidth=s*.022;for(const a of [-1.2,-.4,.4,1.2]){ctx.beginPath();ctx.moveTo(ox,oy+s*.19);ctx.quadraticCurveTo(ox+Math.sin(a)*s*.25,oy,ox+Math.sin(a)*s*.03,oy-s*.2);ctx.stroke();}
  ctx.fillStyle='#c8c8d8';ctx.beginPath();ctx.moveTo(ox-s*.05,oy-s*.18);ctx.lineTo(ox,oy-s*.3);ctx.lineTo(ox+s*.05,oy-s*.18);ctx.fill();
  ctx.restore();
  // souls orbit
  for(let i=0;i<5;i++){const a=t*.8+i*1.256+ph,r=s*.95,x=Math.cos(a)*r,y=fy-s*1.0+Math.sin(a)*r*.35,front=Math.sin(a)>0,al=front?.75:.35;ctx.fillStyle=`rgba(230,228,255,${(al*.4).toFixed(3)})`;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x-Math.sin(a)*s*.2,y+s*.05,x-Math.sin(a)*s*.3,y);ctx.lineTo(x,y-s*.05);ctx.fill();ctx.fillStyle=`rgba(240,238,255,${al.toFixed(3)})`;maE(x,y-s*.02,s*.055,s*.065);ctx.fill();ctx.fillStyle=`rgba(40,30,60,${al.toFixed(3)})`;maE(x-s*.02,y-s*.035,s*.01,s*.014);ctx.fill();maE(x+s*.02,y-s*.035,s*.01,s*.014);ctx.fill();maE(x,y+s*.005,s*.01,s*.016);ctx.fill();}});

/* =============== Stormcrown Peaks =============== */

// Thunderhawk: a big storm hawk that rides the lightning over the peaks. A sleek white-breasted body with slate-blue
// back and long blue wings whose feather tips flicker with static, a barred fan tail, a fierce white head with a
// blue-grey cap, a hooked gold beak and burning yellow eyes, yellow talons tucked under; little sparks crackle along its
// wings; it beats steadily as it flies, and sparks burst along its wings and it screeches when angry.
maLook('thunderhawk',.8,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*.9+Math.sin(t*2+ph)*s*.08,fl=Math.sin(t*(angry?10:7)+ph),C='#e8eef8',BK='#4a6aa8',CD='#141c30',op=ctx.globalCompositeOperation;
  ctx.fillStyle='rgba(0,0,0,.18)';maE(0,0,s*.6,s*.12);ctx.fill();
  ctx.save();ctx.translate(0,fy);
  const wa=-2.25+fl*.6,fs=.75+.25*Math.abs(fl);
  maFWing(-s*.05,-s*.18,s*1.0,wa+.15,maS(BK,-25),maS(BK,-35),'#9ad0ff',CD,fs*.9);
  // tail
  for(let i=0;i<5;i++){ctx.save();ctx.translate(-s*.45,-s*.02);ctx.rotate(Math.PI+(i-2)*.12+Math.sin(t*2)*.05);ctx.beginPath();ctx.moveTo(0,-s*.04);ctx.quadraticCurveTo(s*.3,-s*.06,s*.42,0);ctx.quadraticCurveTo(s*.3,s*.06,0,s*.04);ctx.closePath();ctx.fillStyle=i%2?'#d8e0f0':'#b8c8e0';ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.008;ctx.stroke();ctx.strokeStyle='rgba(60,80,120,.6)';ctx.lineWidth=s*.02;for(const u of [.45,.75]){ctx.beginPath();ctx.moveTo(s*.42*u,-s*.04);ctx.lineTo(s*.42*u,s*.04);ctx.stroke();}ctx.restore();}
  // body
  const B=new Path2D();B.moveTo(-s*.5,-s*.02);B.bezierCurveTo(-s*.3,-s*.25,s*.2,-s*.3,s*.38,-s*.15);B.bezierCurveTo(s*.45,-s*.02,s*.25,s*.15,-s*.05,s*.12);B.quadraticCurveTo(-s*.35,s*.08,-s*.5,-s*.02);B.closePath();
  maFillP(B,0,-s*.05,s*.45,C,'#ffffff','#7a8aa8');ctx.save();ctx.clip(B);ctx.fillStyle=BK;ctx.beginPath();ctx.moveTo(-s*.55,-s*.05);ctx.bezierCurveTo(-s*.3,-s*.3,s*.2,-s*.32,s*.4,-s*.16);ctx.lineTo(s*.3,-s*.12);ctx.quadraticCurveTo(0,-s*.12,-s*.55,s*.0);ctx.fill();
  ctx.strokeStyle='rgba(90,110,150,.5)';ctx.lineWidth=s*.012;for(let i=0;i<7;i++){ctx.beginPath();ctx.arc(-s*.25+i*s*.08,s*.0+(i%2)*s*.03,s*.03,.2,2.9);ctx.stroke();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke(B);
  // talons
  for(const k of [0,1]){ctx.strokeStyle='#e8c040';ctx.lineWidth=s*.04;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.02+k*s*.06,s*.08);ctx.lineTo(-s*.12+k*s*.06,s*.2);ctx.stroke();ctx.strokeStyle='#2a2010';ctx.lineWidth=s*.012;ctx.beginPath();ctx.arc(-s*.15+k*s*.06,s*.21,s*.03,.5,3);ctx.stroke();}
  // head
  const hx=s*.42,hy=-s*.22;maBody(hx,hy,s*.14,s*.13,C,{lite:'#ffffff',edge:CD,lw:s*.012});ctx.fillStyle='#6a7a98';ctx.beginPath();ctx.ellipse(hx-s*.02,hy-s*.06,s*.12,s*.07,-.2,Math.PI,0);ctx.fill();
  ctx.beginPath();ctx.moveTo(hx+s*.1,hy-s*.05);ctx.quadraticCurveTo(hx+s*.25,hy-s*.06,hx+s*.28,hy+s*.06);ctx.quadraticCurveTo(hx+s*.22,hy+s*.02,hx+s*.12,hy+s*.05);ctx.closePath();maFillLit(hx+s*.18,hy,s*.1,'#f0c03a','#fff0a0','#6a4a0a');ctx.strokeStyle='#4a3008';ctx.lineWidth=s*.008;ctx.stroke();
  const scr=angry&&Math.sin(t*3)>.3;if(scr){ctx.fillStyle='#4a1010';ctx.beginPath();ctx.moveTo(hx+s*.12,hy+s*.03);ctx.lineTo(hx+s*.24,hy+s*.08);ctx.lineTo(hx+s*.12,hy+s*.08);ctx.fill();}
  ctx.strokeStyle='#2a2a3a';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(hx+s*.0,hy-s*.06);ctx.lineTo(hx+s*.12,hy-s*.04);ctx.stroke();
  ctx.globalCompositeOperation='lighter';maGlow(hx+s*.07,hy-s*.02,s*.06,'#ffd040',.5);ctx.globalCompositeOperation=op;maEye(hx+s*.07,hy-s*.02,s*.032,'#ffe060',t,{seed:ph,noWhite:true,every:5,lid:C});
  maFWing(-s*.02,-s*.2,s*1.05,wa,BK,maS(BK,-10),'#c8e8ff',CD,fs);
  // static sparks on wing
  const ex=-s*.02+Math.cos(wa)*s*1.0,ey=-s*.2+Math.sin(wa)*s*1.0;for(let i=0;i<(angry?3:1);i++){const k=Math.floor(t*8+i*3)%5;if(k<2)maBolt(ex+(i-1)*s*.1,ey,ex+(i-1)*s*.1+Math.sin(t*20+i)*s*.2,ey+s*.25,Math.floor(t*8)+i,'#8ad0ff',s*.015,.9);}
  ctx.restore();});

// Storm Elemental: a living thunderhead that crawled down off the summit. A heaving body of billowing storm cloud, dark
// slate-blue below and lit silver-white on its rounded tops, puffs constantly rolling; a face formed of light inside the
// cloud: two slanted glowing eyes and a jagged lightning mouth; two cloud arms with crackling hands; lightning flickers
// inside it and a curtain of rain falls beneath; it rumbles along, and lightning arcs down to the ground when angry.
maLook('stormelemental',.9,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*.55+Math.sin(t*1.4+ph)*s*.06,op=ctx.globalCompositeOperation,fl=(Math.sin(t*13+ph)>(angry?.3:.85))?1:0;
  ctx.fillStyle='rgba(20,30,60,.3)';maE(0,0,s*.8,s*.16);ctx.fill();
  // rain
  ctx.strokeStyle='rgba(170,200,240,.5)';ctx.lineWidth=s*.012;for(let i=0;i<16;i++){const x=-s*.6+i*s*.08,k=((t*2.2+i*.37)%1);ctx.beginPath();ctx.moveTo(x-k*s*.04,fy+s*.05+k*(-fy-s*.05));ctx.lineTo(x-k*s*.04-s*.02,fy+s*.15+k*(-fy-s*.05));ctx.stroke();}
  ctx.save();ctx.translate(0,fy);
  const puff=(x,y,r,i,lit)=>{const rr=r*(1+.05*Math.sin(t*2+i*1.7));const g=ctx.createRadialGradient(x+LX*rr*.3,y-rr*.5,rr*.1,x,y,rr*1.05);g.addColorStop(0,lit?'#f4f8ff':'#a8b8d8');g.addColorStop(.45,lit?'#9aaed0':'#6a80a8');g.addColorStop(1,'#283450');ctx.fillStyle=g;maE(x,y,rr,rr*.9);ctx.fill();};
  const P=[[-s*.55,-s*.05,s*.3],[s*.5,-s*.05,s*.3],[-s*.2,s*.02,s*.34],[s*.2,s*.02,s*.34],[-s*.65,-s*.35,s*.28],[s*.62,-s*.35,s*.28],[-s*.35,-s*.45,s*.4],[s*.32,-s*.48,s*.4],[0,-s*.25,s*.45],[-s*.05,-s*.78,s*.42],[s*.3,-s*.85,s*.28],[-s*.4,-s*.8,s*.26]];
  // arms
  const arm=(k)=>{const sw=angry?Math.sin(t*5+k*2)*.4:Math.sin(t*1.5+k*2+ph)*.15,ax=k*s*.75,ay=-s*.35;ctx.save();ctx.translate(ax,ay);ctx.rotate(k*(.6+sw));for(let i=0;i<4;i++)puff(k*s*.14*i,s*.12*i,s*(.2-i*.02),i+k*10,false);ctx.restore();
    const hx=ax+Math.cos(k>0?.6+sw:Math.PI-.6-sw)*s*.0+k*s*.25,hy=ay+s*.4;if(Math.sin(t*9+k*3)>.2)maBolt(hx,hy,hx+k*s*.12,hy+s*.18,Math.floor(t*9)+k,'#a8d8ff',s*.012,.9);};
  arm(-1);
  ctx.fillStyle='#283450';maE(0,-s*.05,s*.8,s*.25);ctx.fill();for(let i=0;i<P.length;i++)puff(P[i][0],P[i][1],P[i][2],i,P[i][1]<-s*.4);
  // inner lightning
  if(fl){ctx.save();ctx.beginPath();for(const [x,y,r] of P){ctx.moveTo(x+r,y);ctx.ellipse(x,y,r,r*.9,0,0,7);}ctx.clip();ctx.globalCompositeOperation='lighter';maGlow(-s*.2,-s*.3,s*.6,'#a8d0ff',.5);ctx.globalCompositeOperation=op;maBolt(-s*.4,-s*.6,-s*.1,-s*.05,Math.floor(t*13),'#c8e8ff',s*.015);ctx.restore();}
  // face
  const fx=s*.15,fy2=-s*.3,eg=.7+.3*Math.sin(t*3+ph);for(const k of [-1,1]){const ex=fx+k*s*.17;ctx.globalCompositeOperation='lighter';maGlow(ex,fy2,s*.1,'#ffe880',.7*eg);ctx.globalCompositeOperation=op;ctx.fillStyle='#fffbe0';ctx.beginPath();ctx.moveTo(ex-s*.1,fy2-k*s*.045-s*.02);ctx.lineTo(ex+s*.1,fy2+k*s*.045-s*.02);ctx.lineTo(ex+s*.07,fy2+s*.045);ctx.lineTo(ex-s*.07,fy2+s*.045);ctx.closePath();ctx.fill();}
  ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,240,150,${eg.toFixed(3)})`;ctx.lineWidth=s*.035;ctx.lineJoin='miter';ctx.beginPath();const mo=angry?s*.04:0;ctx.moveTo(fx-s*.2,fy2+s*.2);ctx.lineTo(fx-s*.1,fy2+s*.15-mo);ctx.lineTo(fx,fy2+s*.23+mo);ctx.lineTo(fx+s*.1,fy2+s*.15-mo);ctx.lineTo(fx+s*.2,fy2+s*.2);ctx.stroke();maGlow(fx,fy2+s*.13,s*.15,'#ffe880',.3*eg);ctx.globalCompositeOperation=op;
  arm(1);
  ctx.restore();
  if(angry&&Math.sin(t*4+ph)>.6){const x=Math.sin(t*7)*s*.4;maBolt(x,fy+s*.1,x+Math.sin(t*11)*s*.2,0,Math.floor(t*10),'#c8e8ff',s*.02);ctx.globalCompositeOperation='lighter';maGlow(x,0,s*.3,'#a8d0ff',.5);ctx.globalCompositeOperation=op;}});

// Sky Griffin: the proud beast of the high crags, half eagle and half lion. The front of a great eagle: a white-feathered
// head with a hooked golden beak, fierce amber eyes and a ruff of tawny feathers, feathered forelegs ending in yellow
// scaled talons; the back half of a tawny lion with heavy muscled haunches, padded paws and a long tail with a dark
// tuft; broad brown-and-gold wings held half-open on its back; it pads along, wings shifting, and rears and spreads its
// wings wide with a shriek when angry.
maLook('skygriffin',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*7:0,bob=mv?Math.abs(Math.sin(w))*s*.04:0,rear=angry?.12+.06*Math.sin(t*3):0,C='#c8a060',CL='#f0d8a0',CD='#2a1a08',FW='#f4f0e8',op=ctx.globalCompositeOperation,spread=angry?1:0,wb=Math.sin(t*(angry?5:1.2)+ph);
  maGround(s*1.2);
  const paw=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.08:0,c=far?maS(C,-30):C,fx=x+sw*s*.2;maBody(x,-s*.62,s*.2,s*.24,c,{lite:far?c:CL,edge:CD,lw:s*.015});maLeg(x+s*.04,-s*.55,x-s*.12+sw*s*.08,-s*.28-l,fx,-l,s*.09,c);maBody(fx+s*.04,-l-s*.04,s*.08,s*.05,c,{edge:CD,lw:s*.01});};
  const talon=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.1:0,up=angry&&!far?.25:0,fx=x+sw*s*.2+up*s*.4,fy=-l-up*s*.6,kx=x+s*.03+sw*s*.06+up*s*.2,ky=-s*.32-l-up*s*.5;
    ctx.lineCap='round';ctx.strokeStyle=CD;ctx.lineWidth=s*.17;ctx.beginPath();ctx.moveTo(x,-s*.65);ctx.lineTo(kx,ky);ctx.stroke();ctx.strokeStyle=far?'#b8b0a0':FW;ctx.lineWidth=s*.14;ctx.stroke();
    ctx.strokeStyle=CD;ctx.lineWidth=s*.085;ctx.beginPath();ctx.moveTo(kx,ky);ctx.lineTo(fx,fy-s*.04);ctx.stroke();ctx.strokeStyle=far?'#b8902a':'#e8c040';ctx.lineWidth=s*.06;ctx.stroke();
    ctx.strokeStyle='#1a1408';ctx.lineWidth=s*.02;for(const a of [-.3,.3,.9]){ctx.beginPath();ctx.moveTo(fx,fy-s*.03);ctx.quadraticCurveTo(fx+Math.cos(a)*s*.08,fy-s*.03+Math.sin(a)*s*.04,fx+Math.cos(a)*s*.1,fy+s*.01);ctx.stroke();}};
  maFWing(-s*.05,-s*1.15-bob,s*1.15,-2.1-spread*.4+wb*(angry?.35:.04),'#8a6a3a','#6a4a24','#3a2810',CD,.85);
  paw(-s*.6,Math.PI,true);talon(s*.35,0,true);
  ctx.save();ctx.translate(0,-bob);ctx.translate(-s*.4,-s*.7);ctx.rotate(-rear);ctx.translate(s*.4,s*.7);
  // tail
  ctx.strokeStyle=CD;ctx.lineWidth=s*.07;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.75,-s*.85);ctx.bezierCurveTo(-s*1.1,-s*.9,-s*1.15,-s*.5,-s*1.25+Math.sin(t*2+ph)*s*.08,-s*.3);ctx.stroke();ctx.strokeStyle=C;ctx.lineWidth=s*.05;ctx.stroke();
  ctx.fillStyle='#5a3a1a';maE(-s*1.27+Math.sin(t*2+ph)*s*.08,-s*.26,s*.07,s*.1,.3);ctx.fill();
  // lion body
  const B=new Path2D();B.moveTo(-s*.8,-s*.75);B.bezierCurveTo(-s*.85,-s*1.05,-s*.2,-s*1.12,s*.25,-s*1.05);B.lineTo(s*.35,-s*.6);B.quadraticCurveTo(-s*.2,-s*.5,-s*.6,-s*.55);B.quadraticCurveTo(-s*.85,-s*.6,-s*.8,-s*.75);B.closePath();maFillP(B,-s*.25,-s*.85,s*.6,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke(B);
  ctx.save();ctx.clip(B);ctx.fillStyle='rgba(255,240,210,.35)';maE(-s*.2,-s*.55,s*.5,s*.1);ctx.fill();ctx.restore();
  // feathered chest/neck
  const N=new Path2D();N.moveTo(s*.0,-s*1.05);N.bezierCurveTo(s*.2,-s*1.35,s*.45,-s*1.5,s*.6,-s*1.45);N.quadraticCurveTo(s*.62,-s*1.0,s*.48,-s*.62);N.quadraticCurveTo(s*.2,-s*.55,s*.0,-s*.7);N.closePath();maFillP(N,s*.3,-s*1.1,s*.45,'#e8dcc8','#ffffff','#6a5a40');ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke(N);
  ctx.save();ctx.clip(N);ctx.strokeStyle='rgba(120,100,70,.45)';ctx.lineWidth=s*.01;for(let r=0;r<6;r++)for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(s*(.08+i*.1+r*.03),-s*(.68+r*.13),s*.05,.3,2.8);ctx.stroke();}ctx.restore();
  // ruff of tawny feathers at the join
  for(let i=0;i<7;i++){maLeaf(s*(.02+i*.02),-s*(1.0-i*.06),s*.18,s*.05,2.5+i*.05,i%2?'#b08848':'#d0a868');}
  // head
  const hx=s*.62,hy=-s*1.52;maBody(hx,hy,s*.17,s*.15,FW,{lite:'#ffffff',edge:CD,lw:s*.012});
  for(let i=0;i<4;i++){maLeaf(hx-s*.1,hy-s*.06+i*s*.04,s*.18,s*.035,3.0+i*.1,'#f0ece0');}
  ctx.beginPath();ctx.moveTo(hx+s*.1,hy-s*.06);ctx.quadraticCurveTo(hx+s*.32,hy-s*.08,hx+s*.34,hy+s*.08);ctx.quadraticCurveTo(hx+s*.28,hy+s*.04,hx+s*.24,hy+s*.06);ctx.lineTo(hx+s*.12,hy+s*.06);ctx.closePath();maFillLit(hx+s*.22,hy,s*.12,'#e8b830','#fff0a0','#5a3a08');ctx.strokeStyle='#3a2408';ctx.lineWidth=s*.01;ctx.stroke();
  if(angry){ctx.fillStyle='#4a1010';ctx.beginPath();ctx.moveTo(hx+s*.13,hy+s*.05);ctx.lineTo(hx+s*.26,hy+s*.1);ctx.lineTo(hx+s*.13,hy+s*.1);ctx.fill();}
  ctx.strokeStyle='#3a3020';ctx.lineWidth=s*.022;ctx.beginPath();ctx.moveTo(hx+s*.0,hy-s*.08);ctx.lineTo(hx+s*.13,hy-s*.05);ctx.stroke();
  maEye(hx+s*.08,hy-s*.03,s*.035,'#e8a020',t,{seed:ph,noWhite:true,every:5,lid:FW});
  ctx.restore();
  paw(-s*.52,0,false);talon(s*.45,Math.PI,false);
  maFWing(s*.0,-s*1.12-bob,s*1.2,-2.0-spread*.5+wb*(angry?.35:.04),C,'#9a7038','#4a3218',CD,.85);});

// Peak Giant: a giant of the high peaks, as much mountain as man. A huge hunched body with grey stone-hard skin cracked
// and lichened like granite, snow lying on its shoulders and head, a mantle of shaggy white fur and a hide loincloth;
// a heavy brow over small ice-blue eyes, a broad nose and a frosted beard hung with icicles; an enormous club made of
// a pine trunk with a boulder lashed to the end; it stomps slowly, breath steaming, and lifts the club high to smash
// down when angry.
maLook('peakgiant',1.2,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*3:0,bob=mv?Math.abs(Math.sin(w))*s*.04:0,lift=angry?Math.max(0,Math.sin(t*2.2+ph)):0,C='#7a7e88',CL='#b8bcc8',CD='#1a1c22',FU='#e8e4dc',op=ctx.globalCompositeOperation;
  maGround(s*1.25);
  const skin=(x,y,rx,ry,c,seed)=>{maBody(x,y,rx,ry,c,{lite:CL,edge:CD,lw:s*.015});ctx.save();ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.clip();const R=seeded(seed);ctx.strokeStyle='rgba(30,30,40,.35)';ctx.lineWidth=s*.01;for(let i=0;i<4;i++){let px=x+(R()-.5)*rx*1.6,py=y+(R()-.5)*ry*1.6;ctx.beginPath();ctx.moveTo(px,py);for(let j=0;j<3;j++){px+=(R()-.5)*rx*.5;py+=(R()-.3)*ry*.4;ctx.lineTo(px,py);}ctx.stroke();}ctx.fillStyle='rgba(120,140,90,.35)';for(let i=0;i<3;i++){maE(x+(R()-.5)*rx*1.4,y+(R()-.5)*ry*1.4,rx*.15,ry*.1);ctx.fill();}ctx.restore();};
  const leg=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.08:0,c=far?maS(C,-25):C,fx=x+sw*s*.12;skin(x,-s*.68,s*.22,s*.25,c,800+(far?1:0));skin(fx+s*.02,-s*.3-l,s*.17,s*.25,c,802+(far?1:0));maBody(fx+s*.08,-l-s*.06,s*.2,s*.08,maS(c,-10),{edge:CD,lw:s*.012});
    ctx.fillStyle='#8a6a4a';ctx.fillRect(fx-s*.15,-s*.42-l,s*.32,s*.08);};
  const arm=(far)=>{const k=far?1:0,sw=mv?Math.sin(w+(far?0:Math.PI))*.15:Math.sin(t*.8+ph+k)*.04,c=far?maS(C,-25):C;ctx.save();ctx.translate(s*(.4-k*.85),-s*1.65-bob);ctx.rotate(.1+sw+(far?.15:-lift*2.2));skin(0,s*.3,s*.17,s*.32,c,804+k);skin(s*.03,s*.78,s*.15,s*.28,c,806+k);maBody(s*.05,s*1.08,s*.15,s*.13,c,{lite:CL,edge:CD,lw:s*.015});
    if(!far){// club
      ctx.save();ctx.translate(s*.05,s*1.08);ctx.rotate(-1.3+lift*.3);ctx.strokeStyle='#2a1a0e';ctx.lineWidth=s*.16;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.3,0);ctx.lineTo(s*1.2,0);ctx.stroke();ctx.strokeStyle='#6a4a2a';ctx.lineWidth=s*.12;ctx.stroke();ctx.strokeStyle='rgba(40,24,10,.6)';ctx.lineWidth=s*.012;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(-s*.25,i*s*.03);ctx.lineTo(s*1.15,i*s*.035);ctx.stroke();}
      maStone(s*1.3,0,s*.28,s*.24,'#6a6e78',811,null,.3);ctx.strokeStyle='#8a6a4a';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(s*1.05,-s*.08);ctx.lineTo(s*1.25,s*.2);ctx.moveTo(s*1.1,s*.1);ctx.lineTo(s*1.35,-s*.22);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.85)';maE(s*1.25,-s*.2,s*.15,s*.05);ctx.fill();ctx.restore();
      maBody(s*.02,s*1.06,s*.12,s*.1,c,{lite:CL,edge:CD,lw:s*.012});}
    ctx.restore();};
  leg(-s*.25,Math.PI,true);arm(true);
  ctx.save();ctx.translate(0,-bob);
  // torso
  skin(-s*.02,-s*1.3,s*.55,s*.55,C,810);skin(s*.05,-s*.95,s*.42,s*.3,maS(C,-8),812);
  // loincloth
  ctx.beginPath();ctx.moveTo(-s*.45,-s*.85);ctx.lineTo(s*.45,-s*.85);ctx.lineTo(s*.35,-s*.45);ctx.lineTo(s*.15,-s*.5);ctx.lineTo(s*.0,-s*.38);ctx.lineTo(-s*.2,-s*.5);ctx.lineTo(-s*.4,-s*.45);ctx.closePath();maFillLit(0,-s*.7,s*.4,'#8a6a4a','#c8a880','#2a1a0a');ctx.strokeStyle='#2a1a0a';ctx.lineWidth=s*.012;ctx.stroke();ctx.fillStyle='#5a3a1a';ctx.fillRect(-s*.47,-s*.9,s*.94,s*.07);
  // fur mantle
  ctx.beginPath();ctx.moveTo(-s*.6,-s*1.45);ctx.quadraticCurveTo(-s*.1,-s*1.95,s*.55,-s*1.55);ctx.quadraticCurveTo(s*.35,-s*1.3,s*.0,-s*1.35);ctx.quadraticCurveTo(-s*.4,-s*1.2,-s*.6,-s*1.45);ctx.closePath();maFillLit(0,-s*1.55,s*.5,FU,'#ffffff','#8a8478');maFur(0,-s*1.5,s*.55,s*.2,FU,22,s*.08,.2,2.9);
  // snow
  ctx.fillStyle='#ffffff';for(const [x,y,r] of [[-s*.35,-s*1.68,s*.16],[s*.3,-s*1.7,s*.14]]){maE(x,y,r,r*.35);ctx.fill();}
  // head
  const hx=s*.32,hy=-s*1.92;ctx.save();ctx.translate(hx,hy);ctx.scale(1.3,1.3);ctx.translate(-hx,-hy);skin(hx,hy,s*.22,s*.22,C,815);ctx.fillStyle='#ffffff';maE(hx-s*.02,hy-s*.19,s*.17,s*.06);ctx.fill();
  ctx.fillStyle=maS(C,-20);ctx.beginPath();ctx.ellipse(hx+s*.08,hy-s*.06,s*.17,s*.05,-.1,Math.PI,0);ctx.fill();
  for(const ex of [hx+s*.04,hx+s*.15]){ctx.fillStyle='#1a1c22';maE(ex,hy-s*.03,s*.03,s*.02);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(ex,hy-s*.03,s*.04,'#8ad0ff',.5);ctx.globalCompositeOperation=op;ctx.fillStyle='#c8f0ff';maE(ex+s*.005,hy-s*.03,s*.012,s*.01);ctx.fill();}
  ctx.strokeStyle='#2a2c34';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(hx-s*.02,hy-s*.08);ctx.lineTo(hx+s*.1,hy-s*.05-(angry?s*.02:0));ctx.lineTo(hx+s*.2,hy-s*.08);ctx.stroke();
  maBody(hx+s*.19,hy+s*.03,s*.06,s*.05,maS(C,5),{lite:CL,edge:CD,lw:s*.01});
  // beard
  ctx.beginPath();ctx.moveTo(hx-s*.12,hy+s*.06);ctx.quadraticCurveTo(hx-s*.05,hy+s*.4,hx+s*.08,hy+s*.42);ctx.quadraticCurveTo(hx+s*.22,hy+s*.3,hx+s*.22,hy+s*.08);ctx.quadraticCurveTo(hx+s*.1,hy+s*.12,hx-s*.12,hy+s*.06);ctx.closePath();maFillLit(hx+s*.05,hy+s*.2,s*.2,'#c8ccd8','#ffffff','#5a5e6a');ctx.strokeStyle='#4a4e5a';ctx.lineWidth=s*.01;ctx.stroke();
  ctx.strokeStyle='rgba(90,94,106,.5)';ctx.lineWidth=s*.008;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(hx-s*.06+i*s*.06,hy+s*.12);ctx.quadraticCurveTo(hx-s*.04+i*s*.05,hy+s*.25,hx+s*.0+i*s*.035,hy+s*.38);ctx.stroke();}
  ctx.fillStyle='rgba(210,240,255,.9)';for(let i=0;i<4;i++){const x=hx-s*.04+i*s*.06,y=hy+s*(.32+(i%2)*.06);ctx.beginPath();ctx.moveTo(x-s*.015,y);ctx.lineTo(x,y+s*.09);ctx.lineTo(x+s*.015,y);ctx.fill();}
  const mo=angry?s*.03:s*.01;ctx.fillStyle='#1a1c22';maE(hx+s*.14,hy+s*.11,s*.05,mo);ctx.fill();
  // breath
  for(let i=0;i<3;i++){const k=((t*.5+i/3+ph*.1)%1);ctx.fillStyle=`rgba(240,248,255,${(.45*(1-k)).toFixed(3)})`;maE(hx+s*.25+k*s*.35,hy+s*.1-k*s*.15,s*(.04+k*.1),s*(.03+k*.07));ctx.fill();}
  ctx.restore();ctx.restore();
  leg(s*.25,0,false);arm(false);});

// Voltaris the Tempest Roc: the colossal storm-bird that rules Stormcrown Peaks. A huge roc with deep storm-blue plumage
// shading to near-black, a pale grey-blue breast, vast long wings whose flight feathers are tipped with electric
// blue that crackles; a crest of jagged lightning-yellow plumes that spark; a great hooked gold beak, fierce glowing
// red eyes ringed in gold; huge talons of black and gold; lightning arcs between its wingtips and a storm glow follows
// it; it beats its wings heavily, and when angry it screams with lightning bursting around it.
maLook('voltaris',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.05+Math.sin(t*1.5+ph)*s*.1,fl=Math.sin(t*(angry?6:4)+ph),C='#3a5a9a',CD='#0a1020',BR='#a8b8d8',op=ctx.globalCompositeOperation;
  ctx.fillStyle='rgba(0,0,20,.22)';maE(0,0,s*.9,s*.18);ctx.fill();
  ctx.save();ctx.translate(0,fy);ctx.globalCompositeOperation='lighter';maGlow(0,-s*.1,s*1.3,'#6aa8ff',.12+(angry?.08:0));ctx.globalCompositeOperation=op;
  const wa=-2.25+fl*.6,fs=.7+.3*Math.abs(fl);
  maFWing(-s*.1,-s*.25,s*1.35,wa+.2,maS(C,-40),maS(C,-50),'#6ad0ff',CD,fs*.9);
  // tail
  for(let i=0;i<7;i++){ctx.save();ctx.translate(-s*.6,s*.0);ctx.rotate(Math.PI+(i-3)*.1+Math.sin(t*1.5)*.05);ctx.beginPath();ctx.moveTo(0,-s*.05);ctx.quadraticCurveTo(s*.4,-s*.08,s*.62,0);ctx.quadraticCurveTo(s*.4,s*.08,0,s*.05);ctx.closePath();const g=ctx.createLinearGradient(0,0,s*.62,0);g.addColorStop(0,i%2?'#2a4478':'#34508a');g.addColorStop(.8,'#1a2a50');g.addColorStop(1,'#6ad0ff');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.008;ctx.stroke();ctx.restore();}
  // body
  const B=new Path2D();B.moveTo(-s*.65,-s*.0);B.bezierCurveTo(-s*.45,-s*.38,s*.25,-s*.42,s*.5,-s*.22);B.bezierCurveTo(s*.6,-s*.02,s*.35,s*.22,-s*.05,s*.18);B.quadraticCurveTo(-s*.45,s*.12,-s*.65,s*.0);B.closePath();
  maFillP(B,-s*.05,-s*.12,s*.6,C,'#7a9ad8',CD);ctx.save();ctx.clip(B);ctx.fillStyle=BR;ctx.beginPath();ctx.moveTo(s*.55,-s*.2);ctx.quadraticCurveTo(s*.5,s*.15,-s*.1,s*.2);ctx.quadraticCurveTo(s*.1,s*.0,s*.35,-s*.15);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(10,16,32,.4)';ctx.lineWidth=s*.012;for(let r=0;r<3;r++)for(let i=0;i<8;i++){ctx.beginPath();ctx.arc(-s*.45+i*s*.12+r*s*.05,-s*(.2-r*.1),s*.045,.2,2.9);ctx.stroke();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke(B);
  // talons
  for(const k of [0,1]){const tx=-s*.05+k*s*.12,ty=s*.18;ctx.strokeStyle='#2a3a5a';ctx.lineWidth=s*.07;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(tx,ty-s*.05);ctx.lineTo(tx-s*.08,ty+s*.12);ctx.stroke();ctx.strokeStyle='#d8a830';ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(tx-s*.05,ty+s*.06);ctx.lineTo(tx-s*.09,ty+s*.14);ctx.stroke();ctx.strokeStyle='#0a0a10';ctx.lineWidth=s*.018;for(const a of [-.4,.4,1.2]){ctx.beginPath();ctx.moveTo(tx-s*.09,ty+s*.14);ctx.quadraticCurveTo(tx-s*.09+Math.cos(a)*s*.08,ty+s*.14+Math.sin(a)*s*.05,tx-s*.09+Math.cos(a)*s*.1,ty+s*.2);ctx.stroke();}}
  // head
  const hx=s*.55,hy=-s*.32;
  for(let i=0;i<6;i++){ctx.save();ctx.translate(hx-s*.05,hy-s*.1);ctx.rotate(-2.4-i*.15+Math.sin(t*4+i)*.06);ctx.beginPath();ctx.moveTo(0,-s*.025);ctx.lineTo(s*.12,-s*.04);ctx.lineTo(s*.16,s*.0);ctx.lineTo(s*.24+i*s*.015,-s*.03);ctx.lineTo(s*.2,s*.03);ctx.lineTo(0,s*.025);ctx.closePath();ctx.fillStyle=i%2?'#ffe040':'#f8c820';ctx.fill();ctx.strokeStyle='#6a4a08';ctx.lineWidth=s*.006;ctx.stroke();ctx.restore();}
  if(Math.sin(t*7+ph)>.4||angry){ctx.globalCompositeOperation='lighter';maGlow(hx-s*.2,hy-s*.3,s*.15,'#ffe060',.35);ctx.globalCompositeOperation=op;}
  maBody(hx,hy,s*.2,s*.18,C,{lite:'#7a9ad8',edge:CD,lw:s*.015});
  ctx.beginPath();ctx.moveTo(hx+s*.12,hy-s*.08);ctx.quadraticCurveTo(hx+s*.42,hy-s*.12,hx+s*.42,hy+s*.1);ctx.quadraticCurveTo(hx+s*.34,hy+s*.04,hx+s*.28,hy+s*.06);ctx.lineTo(hx+s*.14,hy+s*.07);ctx.closePath();maFillLit(hx+s*.27,hy,s*.15,'#e8b830','#fff0a0','#5a3a08');ctx.strokeStyle='#3a2408';ctx.lineWidth=s*.01;ctx.stroke();
  const scr=angry&&Math.sin(t*2.5)>0;if(scr){ctx.fillStyle='#3a0a0a';ctx.beginPath();ctx.moveTo(hx+s*.15,hy+s*.06);ctx.lineTo(hx+s*.34,hy+s*.14);ctx.lineTo(hx+s*.15,hy+s*.12);ctx.fill();}
  ctx.strokeStyle='#0a1020';ctx.lineWidth=s*.025;ctx.beginPath();ctx.moveTo(hx-s*.02,hy-s*.1);ctx.lineTo(hx+s*.16,hy-s*.06);ctx.stroke();
  ctx.fillStyle='#d8a830';maE(hx+s*.09,hy-s*.02,s*.05,s*.045);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(hx+s*.09,hy-s*.02,s*.1,'#ff3a2a',.7);ctx.globalCompositeOperation=op;maEye(hx+s*.09,hy-s*.02,s*.036,'#ff3a2a',t,{seed:ph,noWhite:true,every:6,lid:C});
  maFWing(-s*.05,-s*.28,s*1.45,wa,C,maS(C,-15),'#8ae0ff',CD,fs);
  // lightning
  const e1x=-s*.05+Math.cos(wa)*s*1.4,e1y=-s*.28+Math.sin(wa)*s*1.4;if(Math.floor(t*9)%3===0||angry)maBolt(e1x,e1y,e1x+Math.sin(t*13)*s*.3,e1y+s*.45,Math.floor(t*9),'#8ad0ff',s*.02);
  if(angry){for(let i=0;i<3;i++){if(Math.sin(t*6+i*2.1)>.3){const a=i*2.1+Math.floor(t*4);maBolt(Math.cos(a)*s*.3,-s*.1+Math.sin(a)*s*.2,Math.cos(a)*s*1.1,-s*.1+Math.sin(a)*s*.8,Math.floor(t*10)+i,'#a8e0ff',s*.022);}}}
  ctx.restore();});

/* =============== Molten Depths B1 =============== */

// Ember Bat: a bat of the molten tunnels that roosts above the lava. A compact body of soot-dark red-brown fur with a
// paler chest, big pointed ears glowing red where the heat shines through them, a snub nose and burning orange eyes;
// wide leathery wings stretched on long finger bones, the membrane dark with glowing ember-orange veins and
// smouldering ragged edges; embers trail behind it; it flaps fast and darts about, and swoops lower with a shriek,
// fangs bared, when angry.
maLook('emberbat',.75,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*(angry?.75:.9)+Math.sin(t*3+ph)*s*.12,fl=Math.sin(t*(angry?18:14)+ph),C='#5a2a22',CL='#a8684a',CD='#120606',op=ctx.globalCompositeOperation,heat=.7+.3*Math.sin(t*4+ph);
  ctx.fillStyle='rgba(30,10,0,.22)';maE(0,0,s*.55,s*.12);ctx.fill();
  ctx.save();ctx.translate(0,fy);ctx.globalCompositeOperation='lighter';maGlow(0,-s*.1,s*.9,'#ff6a1a',.15*heat);ctx.globalCompositeOperation=op;
  const wing=(far)=>{const up=.5+.5*fl,a=-1,sc=far?.85:1;ctx.save();ctx.translate(-s*.05-(far?s*.05:0),-s*.2);ctx.scale(sc,sc);
    const fingers=[[s*.22,-s*(.15+.45*up)],[-s*.2,-s*(.1+.9*up)+s*.1*(1-up)],[-s*.7,-s*.75*up+s*.3*(1-up)],[-s*1.0,-s*(-.1+.4*up)+s*.4*(1-up)]];
    const W=new Path2D();W.moveTo(0,0);W.lineTo(fingers[0][0],fingers[0][1]);for(let i=1;i<fingers.length;i++){const [x0,y0]=fingers[i-1],[x1,y1]=fingers[i];W.quadraticCurveTo((x0+x1)/2+s*.02,(y0+y1)/2+s*.12,x1,y1);}W.quadraticCurveTo(-s*.5,s*.1,-s*.2,s*.08);W.closePath();
    const g=ctx.createLinearGradient(0,0,-s*.6,-Math.sin(a)*s);g.addColorStop(0,far?'#2a1010':'#4a1a14');g.addColorStop(1,far?'#4a1a10':'#7a2a1a');ctx.fillStyle=g;ctx.fill(W);
    ctx.save();ctx.clip(W);ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,120,40,${(.55*heat).toFixed(3)})`;ctx.lineWidth=s*.012;for(const [x,y] of fingers.slice(1)){ctx.beginPath();ctx.moveTo(s*.05,-s*.02);ctx.quadraticCurveTo((x)*.5,y*.6,x*.8,y*.8+s*.08);ctx.stroke();}ctx.strokeStyle=`rgba(255,160,60,${(.8*heat).toFixed(3)})`;ctx.lineWidth=s*.03;ctx.stroke(W);ctx.globalCompositeOperation=op;ctx.restore();
    ctx.strokeStyle=CD;ctx.lineWidth=s*.035;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(fingers[0][0],fingers[0][1]);for(const [x,y] of fingers.slice(1)){ctx.moveTo(fingers[0][0],fingers[0][1]);ctx.lineTo(x,y);}ctx.stroke();ctx.strokeStyle=far?'#3a1a14':'#6a3a2a';ctx.lineWidth=s*.02;ctx.stroke();
    ctx.fillStyle='#d8c8b8';ctx.beginPath();ctx.moveTo(fingers[0][0],fingers[0][1]);ctx.lineTo(fingers[0][0]+s*.06,fingers[0][1]-s*.04);ctx.lineTo(fingers[0][0]+s*.02,fingers[0][1]+s*.02);ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.01;ctx.stroke(W);ctx.restore();};
  wing(true);
  // body
  maBody(-s*.05,-s*.15,s*.28,s*.22,C,{lite:CL,edge:CD,lw:s*.015});maFur(-s*.05,-s*.15,s*.28,s*.22,C,22,s*.06,-3.0,.2);
  ctx.fillStyle='rgba(200,140,110,.45)';maE(s*.08,-s*.08,s*.12,s*.12);ctx.fill();
  // feet
  ctx.strokeStyle=CD;ctx.lineWidth=s*.03;ctx.lineCap='round';for(const k of [0,1]){ctx.beginPath();ctx.moveTo(-s*.2+k*s*.08,s*.02);ctx.lineTo(-s*.28+k*s*.08,s*.12);ctx.stroke();}
  // head
  const hx=s*.22,hy=-s*.3;
  for(const k of [0,1]){ctx.save();ctx.translate(hx-s*.05+k*s*.08,hy-s*.1);ctx.rotate(-.35+k*.35);ctx.beginPath();ctx.moveTo(-s*.06,0);ctx.quadraticCurveTo(-s*.05,-s*.2,s*.0,-s*.3);ctx.quadraticCurveTo(s*.06,-s*.18,s*.06,0);ctx.closePath();maFillLit(0,-s*.12,s*.12,k?C:maS(C,-20),CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.01;ctx.stroke();
    ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,90,40,${(.5*heat).toFixed(3)})`;ctx.beginPath();ctx.moveTo(-s*.03,-s*.03);ctx.quadraticCurveTo(-s*.02,-s*.17,s*.0,-s*.24);ctx.quadraticCurveTo(s*.03,-s*.15,s*.03,-s*.03);ctx.fill();ctx.globalCompositeOperation=op;ctx.restore();}
  maBody(hx,hy,s*.15,s*.13,C,{lite:CL,edge:CD,lw:s*.012});maFur(hx,hy,s*.15,s*.13,C,10,s*.04,-3,-1.5);
  maBody(hx+s*.13,hy+s*.02,s*.05,s*.04,maS(C,-10),{edge:CD,lw:s*.008});ctx.fillStyle=CD;maE(hx+s*.16,hy+s*.01,s*.012,s*.01);ctx.fill();
  ctx.globalCompositeOperation='lighter';maGlow(hx+s*.06,hy-s*.03,s*.08,'#ffa020',.7*heat);ctx.globalCompositeOperation=op;maEye(hx+s*.06,hy-s*.03,s*.035,'#ffb020',t,{seed:ph,noWhite:true,every:4,lid:C});
  const mo=angry?s*.05:s*.015;ctx.fillStyle='#2a0606';ctx.beginPath();ctx.ellipse(hx+s*.1,hy+s*.07,s*.05,mo,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#f8f0e0';for(const x of [hx+s*.07,hx+s*.12]){ctx.beginPath();ctx.moveTo(x,hy+s*.07-mo*.6);ctx.lineTo(x+s*.01,hy+s*.07);ctx.lineTo(x+s*.02,hy+s*.07-mo*.6);ctx.fill();}
  wing(false);
  ctx.restore();
  for(let i=0;i<5;i++){const k=((t*.9+i/5+ph*.1)%1);ctx.fillStyle=`rgba(255,${150+Math.round(k*80)},60,${(.85*(1-k)).toFixed(3)})`;maE(-s*.3-k*s*.7+Math.sin(i*3)*s*.1,fy+s*.05+k*s*.3,s*.018,s*.018);ctx.fill();}});

// Lava Slug: a huge slug that grazes on cooling lava. A long fat body with a back of black volcanic crust broken into
// plates, molten orange light glowing between them; a soft glowing gold-orange foot and flanks of liquid lava, two
// long eyestalks tipped with glowing eyes and two short feelers; molten bubbles swell and pop on its back, and it
// leaves a glowing trail; it ripples forward, and spits a glob of lava, bubbles boiling, when angry.
maLook('lavaslug',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*6:t*1.5,rip=Math.sin(w)*s*.03,op=ctx.globalCompositeOperation,heat=(.7+.3*Math.sin(t*(angry?6:2)+ph))*(angry?1.25:1),R=seeded(73);
  // trail
  const tg=ctx.createLinearGradient(-s*1.6,0,-s*.6,0);tg.addColorStop(0,'rgba(255,120,40,0)');tg.addColorStop(1,`rgba(255,140,40,${(.5*heat).toFixed(3)})`);ctx.fillStyle=tg;maE(-s*1.05,s*.0,s*.6,s*.08);ctx.fill();
  maGround(s*1.2);ctx.globalCompositeOperation='lighter';maGlow(0,-s*.2,s*1.1,'#ff6a1a',.14*heat);ctx.globalCompositeOperation=op;
  const B=new Path2D();B.moveTo(-s*.95,0);B.quadraticCurveTo(-s*.95,-s*.25,-s*.6,-s*.38-rip);B.bezierCurveTo(-s*.2,-s*.6+rip,s*.35,-s*.62-rip,s*.6,-s*.45);B.quadraticCurveTo(s*.85,-s*.3,s*.88,-s*.08);B.quadraticCurveTo(s*.9,0,s*.8,0);B.closePath();
  const g=ctx.createLinearGradient(0,-s*.6,0,0);g.addColorStop(0,'#ff8a2a');g.addColorStop(.6,'#ffb040');g.addColorStop(1,'#ffe080');ctx.fillStyle=g;ctx.fill(B);
  ctx.save();ctx.clip(B);ctx.globalCompositeOperation='lighter';maGlow(0,-s*.2,s*.6,'#ffd060',.4*heat);ctx.globalCompositeOperation=op;
  const gap=s*(angry?.025:.014);for(let r=0;r<3;r++)for(let i=0;i<8;i++){const cx=-s*.85+i*s*.22+(r%2)*s*.11+(R()-.5)*s*.03,cy=-s*.56+r*s*.13+(R()-.5)*s*.02,rr=s*(.16-r*.02);if(cy>-s*.18)continue;ctx.beginPath();for(let j=0;j<6;j++){const b=j/6*6.283+R()*.4;ctx.lineTo(cx+Math.cos(b)*(rr-gap),cy+Math.sin(b)*(rr-gap)*.7);}ctx.closePath();maFillLit(cx,cy,rr,'#2a1e1a','#6a5048','#0a0604');}
  ctx.strokeStyle='rgba(160,60,10,.5)';ctx.lineWidth=s*.012;for(let i=0;i<8;i++){const x=-s*.8+i*s*.22+((t*(mv?.4:.1))%1)*s*.22;ctx.beginPath();ctx.moveTo(x,-s*.02);ctx.quadraticCurveTo(x+s*.04,-s*.1,x,-s*.18);ctx.stroke();}
  ctx.restore();ctx.strokeStyle='#3a1206';ctx.lineWidth=s*.02;ctx.stroke(B);
  // bubbles
  for(let i=0;i<3;i++){const k=((t*(angry?1.2:.45)+i/3+ph*.1)%1),x=-s*.5+i*s*.35,y=-s*.55+Math.abs(x)*.1,r=s*.07*Math.sin(k*Math.PI);if(k<.85){ctx.fillStyle='#ffb040';maE(x,y-r*.5,r,r*.8);ctx.fill();ctx.fillStyle='rgba(255,250,200,.8)';maE(x-r*.3,y-r*.8,r*.3,r*.2);ctx.fill();}else{ctx.fillStyle='rgba(255,180,60,.7)';for(let j=0;j<4;j++){const a=-Math.PI*.2-j*.8;maE(x+Math.cos(a)*s*.1,y+Math.sin(a)*s*.1-s*.05,s*.015,s*.015);ctx.fill();}}}
  // eyestalks and feelers
  for(const [k,len,far] of [[0,.42,1],[1,.48,0]]){const bx=s*(.6+k*.08),by=-s*.48,a=-1.0-k*.15+Math.sin(t*2+k*2+ph)*.12,ex=bx+Math.cos(a)*s*len,ey=by+Math.sin(a)*s*len;ctx.lineCap='round';ctx.strokeStyle='#3a1206';ctx.lineWidth=s*.065;ctx.beginPath();ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx+s*.12,by-s*.15,ex,ey);ctx.stroke();ctx.strokeStyle=far?'#c85a1a':'#ff8a2a';ctx.lineWidth=s*.045;ctx.stroke();
    ctx.globalCompositeOperation='lighter';maGlow(ex,ey,s*.08,'#ffe060',.6*heat);ctx.globalCompositeOperation=op;maBody(ex,ey,s*.05,s*.05,'#ffd060',{lite:'#ffffff',edge:'#5a2a06',lw:s*.01});ctx.fillStyle='#2a0a02';maE(ex+s*.015,ey,s*.018,s*.022);ctx.fill();}
  for(const k of [0,1]){ctx.strokeStyle=k?'#ff8a2a':'#c85a1a';ctx.lineWidth=s*.035;ctx.beginPath();ctx.moveTo(s*.82,-s*.15);ctx.quadraticCurveTo(s*.95,-s*.15-k*s*.03,s*1.02,-s*.05-k*s*.06+Math.sin(t*3+k)*s*.02);ctx.stroke();}
  if(angry){const k=((t*1.2+ph)%1);ctx.fillStyle='#ff9a30';maE(s*.95+k*s*.6,-s*.2-Math.sin(k*Math.PI)*s*.3,s*.05,s*.04);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(s*.95+k*s*.6,-s*.2-Math.sin(k*Math.PI)*s*.3,s*.1,'#ffb040',.5);ctx.globalCompositeOperation=op;}});

// Basalt Crawler: a giant centipede armoured in basalt. A long body of a dozen overlapping plates of black-grey
// columnar basalt, each edge glowing molten orange from the heat inside, a pair of jointed legs under every plate,
// rippling in a wave as it moves; a broad armoured head with curved fire-red forcipules, glowing yellow eyes and long
// whipping antennae; a forked tail; it flows along the ground, and rears its front up with jaws wide when angry.
maLook('basaltcrawler',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*12:t*1.2,C='#3a3236',CL='#8a7e84',CD='#080608',op=ctx.globalCompositeOperation,heat=.7+.3*Math.sin(t*(angry?6:2)+ph),N=11;
  maGround(s*1.4);
  const seg=[];for(let i=0;i<N;i++){const u=i/(N-1),x=-s*1.05+u*s*1.75,rear=angry?Math.max(0,(u-.65)/.35)**1.5*s*.45:0;seg.push([x,-s*.28-rear+Math.sin(w*.5-u*6)*s*.02*(mv?1:.3),s*(.19+Math.sin(u*Math.PI)*.07)]);}
  const legs=(far)=>{for(let i=1;i<N-1;i++){const [x,y]=seg[i],p=w-i*.9+(far?Math.PI:0),sw=Math.sin(p)*s*.08,l=Math.max(0,Math.cos(p))*s*.05*(mv?1:0),c=far?'#2a2226':'#5a4a50';ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=CD;ctx.lineWidth=s*.04;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+s*.06+sw*.5,y+s*.08-(far?s*.04:0));ctx.lineTo(x+s*.02+sw,-l);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.022;ctx.stroke();ctx.fillStyle=far?'#a04010':'#ff7a2a';maE(x+s*.06+sw*.5,y+s*.08-(far?s*.04:0),s*.012,s*.012);ctx.fill();}};
  legs(true);
  // tail forks
  for(const k of [-1,1]){ctx.strokeStyle=CD;ctx.lineWidth=s*.05;ctx.beginPath();ctx.moveTo(seg[0][0],seg[0][1]);ctx.quadraticCurveTo(seg[0][0]-s*.15,seg[0][1]+k*s*.05,seg[0][0]-s*.3,seg[0][1]-s*.08+k*s*.08+Math.sin(t*3+k)*s*.03);ctx.stroke();ctx.strokeStyle='#5a4a50';ctx.lineWidth=s*.03;ctx.stroke();}
  // plates back to front
  for(let i=0;i<N-1;i++){const [x,y,r]=seg[i];ctx.globalCompositeOperation='lighter';maGlow(x+r*.6,y,r*.9,'#ff6a1a',.35*heat);ctx.globalCompositeOperation=op;
    ctx.beginPath();ctx.moveTo(x-r*.9,y+r*.5);ctx.lineTo(x-r*.95,y-r*.4);ctx.lineTo(x-r*.5,y-r*1.0);ctx.lineTo(x+r*.6,y-r*1.0);ctx.lineTo(x+r*1.05,y-r*.4);ctx.lineTo(x+r*1.0,y+r*.5);ctx.closePath();maFillLit(x,y-r*.3,r*1.1,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,.15)';ctx.lineWidth=s*.008;ctx.beginPath();ctx.moveTo(x-r*.5,y-r*.95);ctx.lineTo(x-r*.45,y+r*.4);ctx.moveTo(x+r*.1,y-r*.98);ctx.lineTo(x+r*.12,y+r*.45);ctx.stroke();
    ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,${130+Math.round(heat*40)},40,${(.85*heat).toFixed(3)})`;ctx.lineWidth=s*.018;ctx.beginPath();ctx.moveTo(x+r*1.05,y-r*.4);ctx.lineTo(x+r*1.0,y+r*.5);ctx.stroke();ctx.globalCompositeOperation=op;}
  // head
  const [hx,hy,hr]=seg[N-1];maBody(hx,hy,hr*1.15,hr*.95,maS(C,8),{lite:CL,edge:CD,lw:s*.015});
  ctx.strokeStyle='rgba(8,6,8,.5)';ctx.lineWidth=s*.01;ctx.beginPath();ctx.moveTo(hx-hr*.5,hy-hr*.8);ctx.quadraticCurveTo(hx,hy-hr*.4,hx+hr*.6,hy-hr*.7);ctx.stroke();
  const jaw=angry?.5+.4*Math.abs(Math.sin(t*6)):.15+.05*Math.sin(t*2);for(const k of [0,1]){ctx.save();ctx.translate(hx+hr*.8,hy+hr*.3);ctx.rotate(k?jaw:-jaw*.6);ctx.beginPath();ctx.moveTo(0,-s*.03);ctx.quadraticCurveTo(s*.2,-s*.04,s*.24,s*.08);ctx.quadraticCurveTo(s*.14,s*.02,0,s*.03);ctx.closePath();maFillLit(s*.1,0,s*.12,k?'#c83a1a':'#8a2a10','#ff8a4a','#2a0604');ctx.strokeStyle=CD;ctx.lineWidth=s*.008;ctx.stroke();ctx.restore();}
  for(const [ex,ey] of [[hx+hr*.4,hy-hr*.3],[hx+hr*.65,hy-hr*.15]]){ctx.globalCompositeOperation='lighter';maGlow(ex,ey,s*.05,'#ffd040',.7*heat);ctx.globalCompositeOperation=op;ctx.fillStyle='#ffe880';maE(ex,ey,s*.022,s*.018);ctx.fill();}
  for(const k of [0,1]){ctx.strokeStyle=k?'#6a5a60':'#3a3236';ctx.lineWidth=s*.018;ctx.beginPath();ctx.moveTo(hx+hr*.5,hy-hr*.7);ctx.bezierCurveTo(hx+s*.3,hy-s*.5-k*s*.05,hx+s*.55,hy-s*.45+Math.sin(t*4+k*2)*s*.08,hx+s*(.7+k*.08),hy-s*.25+Math.sin(t*3+k)*s*.1);ctx.stroke();}
  legs(false);});

/* =============== Molten Depths B2 =============== */

// Magma Elemental: a living mass of molten rock that rises from the lava lakes. A hulking body of flowing liquid magma
// in glowing gold, orange and red, with slabs of cooled black crust drifting on its surface; a white-hot core blazing in
// its chest; a heavy brow of crust over two blazing hollow eyes and a molten maw; great arms that drip lava and end in
// crusted fists; it slides along on a pool of magma, and its fire flares and its arms swing when angry.
maLook('magmaelemental',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,bob=Math.sin(t*(mv?5:1.5)+ph)*s*.04,swing=angry?Math.sin(t*4+ph):Math.sin(t*1.2+ph)*.15,op=ctx.globalCompositeOperation,heat=(.7+.3*Math.sin(t*(angry?6:2)+ph))*(angry?1.25:1);
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*1.0,s*1.5,'#ff6a1a',.15*heat);ctx.globalCompositeOperation=op;
  // pool
  const pg=ctx.createRadialGradient(0,0,0,0,0,s*.9);pg.addColorStop(0,'#ffd060');pg.addColorStop(.5,'#ff7a2a');pg.addColorStop(1,'rgba(160,40,10,0)');ctx.fillStyle=pg;maE(0,0,s*.95,s*.22);ctx.fill();
  const lava=(P,cx,cy,r)=>{const g=ctx.createRadialGradient(cx+LX*r*.3,cy-r*.3,r*.05,cx,cy,r*1.2);g.addColorStop(0,'#fff0a0');g.addColorStop(.35,'#ffb040');g.addColorStop(.75,'#f05a1a');g.addColorStop(1,'#8a1a0a');ctx.fillStyle=g;ctx.fill(P);ctx.strokeStyle='#4a0e04';ctx.lineWidth=s*.015;ctx.stroke(P);};
  const crust=(x,y,rx,ry,seed,rot)=>{maStone(x,y,rx,ry,'#2e2422',seed,null,rot);};
  const arm=(far)=>{const k=far?1:0,a=(far?.3:-.1)+swing*(far?-.3:.4);ctx.save();ctx.translate(s*(.38-k*.78),-s*1.45+bob);ctx.rotate(a);const A=new Path2D();A.moveTo(-s*.15,0);A.quadraticCurveTo(-s*.22,s*.5,-s*.12,s*.85);A.lineTo(s*.14,s*.85);A.quadraticCurveTo(s*.2,s*.4,s*.15,0);A.closePath();ctx.globalAlpha=far?.8:1;lava(A,0,s*.4,s*.3);ctx.globalAlpha=1;
    crust(-s*.02,s*.25,s*.13,s*.1,751+k,.3);crust(s*.0,s*.95,s*.2,s*.17,753+k,0);crust(s*.06,s*.62,s*.08,s*.06,755+k,.5);
    const dk=((t*.8+k*.5+ph)%1);ctx.fillStyle='#ffa030';maE(s*.05,s*1.1+dk*s*.4,s*.03,s*.045);ctx.fill();ctx.restore();};
  arm(true);
  ctx.save();ctx.translate(0,bob);
  // body
  const B=new Path2D();B.moveTo(-s*.55,-s*.05);B.bezierCurveTo(-s*.7,-s*.6,-s*.6,-s*1.4,-s*.35,-s*1.65);B.bezierCurveTo(-s*.1,-s*1.85,s*.3,-s*1.85,s*.45,-s*1.6);B.bezierCurveTo(s*.62,-s*1.3,s*.65,-s*.5,s*.55,-s*.05);
  for(let i=0;i<=8;i++)B.lineTo(s*.55-i*s*.1375,-s*.02+Math.sin(t*3+i*1.4)*s*.03);B.closePath();lava(B,0,-s*1.0,s*.8);
  ctx.save();ctx.clip(B);ctx.globalCompositeOperation='lighter';maGlow(s*.05,-s*1.05,s*.35,'#ffffff',.6*heat);maGlow(s*.05,-s*1.05,s*.6,'#ffe060',.35*heat);ctx.globalCompositeOperation=op;
  ctx.strokeStyle='rgba(255,240,160,.5)';ctx.lineWidth=s*.02;for(let i=0;i<4;i++){const k=((t*.3+i/4)%1);ctx.beginPath();ctx.moveTo(-s*.5+i*s*.3,-s*1.6+k*s*1.5);ctx.quadraticCurveTo(-s*.4+i*s*.3,-s*1.4+k*s*1.5,-s*.5+i*s*.3,-s*1.2+k*s*1.5);ctx.stroke();}
  for(const [x,y,rx,ry,sd,r] of [[-s*.35,-s*1.35,s*.2,s*.14,760,.4],[s*.35,-s*1.25,s*.16,s*.12,761,-.3],[-s*.4,-s*.6,s*.18,s*.12,762,.2],[s*.32,-s*.55,s*.2,s*.13,763,-.2],[-s*.05,-s*.35,s*.15,s*.1,764,0],[s*.2,-s*1.6,s*.18,s*.08,765,.1]])crust(x,y+Math.sin(t*.8+sd)*s*.02,rx,ry,sd,r);
  ctx.restore();
  // head
  const hx=s*.08,hy=-s*1.82;ctx.save();ctx.translate(hx,hy+s*.1);ctx.scale(1.35,1.35);ctx.translate(-hx,-hy-s*.1);const H=new Path2D();H.moveTo(hx-s*.25,hy+s*.12);H.bezierCurveTo(hx-s*.3,hy-s*.2,hx+s*.3,hy-s*.25,hx+s*.28,hy+s*.12);H.quadraticCurveTo(hx,hy+s*.25,hx-s*.25,hy+s*.12);H.closePath();lava(H,hx,hy,s*.28);
  crust(hx+s*.02,hy-s*.1,s*.26,s*.08,770,-.05);
  for(const ex of [hx-s*.04,hx+s*.14]){ctx.fillStyle='#3a0a02';maE(ex,hy-s*.0,s*.06,s*.045);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(ex,hy,s*.1,'#ffffff',.8*heat);ctx.globalCompositeOperation=op;ctx.fillStyle='#fffbe0';maE(ex,hy,s*.035,angry?s*.018:s*.028);ctx.fill();}
  ctx.fillStyle='#3a0a02';ctx.beginPath();ctx.ellipse(hx+s*.06,hy+s*.13,s*.09,s*(angry?.05:.025),0,0,7);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(hx+s*.06,hy+s*.13,s*.08,'#ffe060',.6*heat);ctx.globalCompositeOperation=op;
  ctx.restore();ctx.restore();
  arm(false);
  for(let i=0;i<6;i++){const k=((t*.6+i/6+ph*.1)%1);ctx.fillStyle=`rgba(255,${160+Math.round(k*70)},60,${(.9*(1-k)).toFixed(3)})`;maE(-s*.5+i*s*.2+Math.sin(k*6+i)*s*.08,-s*1.8-k*s*.8,s*.02,s*.02);ctx.fill();}});

// Molten Knight: a fallen knight of the old forge-kingdom, its bones charred black inside armour half-melted by the
// lava. A charred skeleton in bronze-red plate that has run and sagged, every edge and seam glowing molten orange and
// dripping; a skull helm with its visor melted away, flames pouring from the skull and eye sockets; a ragged burnt cloak;
// a long blade of glowing red-hot iron wreathed in flame; it strides on, dripping, and swings its blazing sword when angry.
maLook('moltenknight',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*5:0,bob=mv?Math.abs(Math.sin(w))*s*.035:0,cut=angry?Math.sin(t*3+ph):0,C='#8a4a2a',CL='#d89060',CD='#1a0804',BN='#3a2a24',op=ctx.globalCompositeOperation,heat=(.7+.3*Math.sin(t*(angry?7:2)+ph))*(angry?1.25:1);
  maGround(s*1.0);
  const glowEdge=(wd)=>{ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,120,40,${(.6*heat).toFixed(3)})`;ctx.lineWidth=wd;ctx.stroke();ctx.globalCompositeOperation=op;};
  const plate=(P,cx,cy,r,c)=>{ctx.beginPath();P.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();maFillLit(cx,cy,r,c||C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();glowEdge(s*.012);};
  const bone=(x0,y0,x1,y1,wd)=>{ctx.lineCap='round';ctx.strokeStyle='#0a0404';ctx.lineWidth=wd*1.5;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.strokeStyle=BN;ctx.lineWidth=wd;ctx.stroke();};
  const leg=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.06:0,c=far?maS(C,-30):C,kx=x+s*.05+sw*s*.06,fx=x+sw*s*.12;
    plate([[x-s*.1,-s*.82],[x+s*.12,-s*.82],[kx+s*.08,-s*.5-l],[kx-s*.08,-s*.5-l]],x,-s*.66,s*.15,c);bone(kx,-s*.48-l,fx,-s*.12-l,s*.05);plate([[fx-s*.08,-s*.3-l],[fx+s*.09,-s*.32-l],[fx+s*.08,-s*.1-l],[fx-s*.07,-s*.12-l]],fx,-s*.2,s*.1,c);plate([[fx-s*.09,-s*.12-l],[fx+s*.1,-s*.12-l],[fx+s*.2,-l],[fx-s*.09,-l]],fx,-s*.05,s*.1,c);};
  // cloak
  ctx.save();ctx.translate(0,-bob);ctx.beginPath();ctx.moveTo(-s*.15,-s*1.55);ctx.quadraticCurveTo(-s*.45,-s*1.0,-s*.5+(mv?Math.sin(w)*s*.05:0),-s*.35);for(let i=0;i<6;i++)ctx.lineTo(-s*.5+i*s*.08,-s*(.35+(i%2)*.14)+Math.sin(t*2+i)*s*.02);ctx.quadraticCurveTo(-s*.1,-s*1.0,s*.05,-s*1.55);ctx.closePath();maFillLit(-s*.3,-s*.9,s*.5,'#3a2420','#6a4a3a','#0a0404');ctx.strokeStyle='#0a0404';ctx.lineWidth=s*.012;ctx.stroke();
  ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,110,40,${(.6*heat).toFixed(3)})`;ctx.lineWidth=s*.02;ctx.beginPath();for(let i=0;i<6;i++)ctx.lineTo(-s*.5+i*s*.08,-s*(.35+(i%2)*.14)+Math.sin(t*2+i)*s*.02);ctx.stroke();ctx.globalCompositeOperation=op;ctx.restore();
  leg(-s*.1,Math.PI,true);
  ctx.save();ctx.translate(0,-bob);
  // ribs visible through gap
  bone(0,-s*.8,0,-s*1.5,s*.045);
  plate([[-s*.27,-s*1.58],[s*.29,-s*1.58],[s*.24,-s*1.15],[s*.12,-s*1.08],[s*.1,-s*1.25],[-s*.08,-s*1.25],[-s*.12,-s*1.08],[-s*.24,-s*1.15]],0,-s*1.35,s*.32);
  plate([[-s*.2,-s*1.0],[s*.22,-s*1.0],[s*.18,-s*.75],[-s*.16,-s*.75]],0,-s*.88,s*.2);
  ctx.fillStyle='#120404';ctx.beginPath();ctx.moveTo(-s*.12,-s*1.08);ctx.lineTo(s*.12,-s*1.08);ctx.lineTo(s*.14,-s*1.0);ctx.lineTo(-s*.14,-s*1.0);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(0,-s*1.04,s*.15,'#ff6a1a',.6*heat);ctx.globalCompositeOperation=op;
  for(let i=0;i<2;i++){ctx.strokeStyle=BN;ctx.lineWidth=s*.02;ctx.beginPath();ctx.ellipse(0,-s*(1.04+i*0),s*.11,s*.02,0,0,Math.PI);ctx.stroke();}
  // melted drips
  for(const [x,y,sd] of [[s*.2,-s*1.15,0],[-s*.18,-s*1.13,1],[s*.1,-s*.75,2],[-s*.1,-s*.75,3]]){const k=((t*.5+sd*.27+ph)%1);ctx.fillStyle='#ff9a30';ctx.beginPath();ctx.moveTo(x-s*.02,y);ctx.quadraticCurveTo(x,y+s*.05+k*s*.06,x+s*.02,y);ctx.fill();if(k>.7){maE(x,y+s*.08+(k-.7)*s*.8,s*.015,s*.02);ctx.fill();}}
  // pauldron (far)
  maBody(-s*.24,-s*1.55,s*.14,s*.11,maS(C,-25),{lite:CL,edge:CD,lw:s*.015});
  // skull helm
  const hx=s*.05,hy=-s*1.78;
  for(let i=0;i<5;i++){const x=hx-s*.12+i*s*.06,h=s*(.25+Math.sin(t*8+i*1.9)*.07+(i%2)*.06)*(angry?1.3:1);ctx.beginPath();ctx.moveTo(x-s*.06,hy-s*.08);ctx.quadraticCurveTo(x-s*.05,hy-s*.08-h*.6,x+Math.sin(t*6+i)*s*.03,hy-s*.08-h);ctx.quadraticCurveTo(x+s*.05,hy-s*.08-h*.6,x+s*.06,hy-s*.08);ctx.closePath();const g=ctx.createLinearGradient(0,hy-s*.08,0,hy-s*.08-h);g.addColorStop(0,'rgba(255,220,80,.95)');g.addColorStop(.5,'rgba(255,120,30,.85)');g.addColorStop(1,'rgba(220,40,20,.1)');ctx.fillStyle=g;ctx.fill();}
  ctx.beginPath();ctx.moveTo(hx-s*.16,hy+s*.12);ctx.lineTo(hx-s*.17,hy-s*.06);ctx.quadraticCurveTo(hx,hy-s*.18,hx+s*.17,hy-s*.06);ctx.lineTo(hx+s*.14,hy+s*.0);ctx.quadraticCurveTo(hx+s*.1,hy+s*.08,hx+s*.14,hy+s*.14);ctx.quadraticCurveTo(hx,hy+s*.18,hx-s*.16,hy+s*.12);ctx.closePath();maFillLit(hx,hy,s*.18,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();glowEdge(s*.012);
  ctx.fillStyle='#2a1a14';maE(hx+s*.06,hy+s*.03,s*.1,s*.09);ctx.fill();
  ctx.fillStyle=BN;maE(hx+s*.07,hy+s*.02,s*.08,s*.07);ctx.fill();ctx.fillStyle='#0a0202';maE(hx+s*.04,hy+s*.0,s*.025,s*.028);ctx.fill();maE(hx+s*.11,hy+s*.0,s*.022,s*.025);ctx.fill();
  for(const ex of [hx+s*.04,hx+s*.11]){ctx.globalCompositeOperation='lighter';maGlow(ex,hy,s*.06,'#ffb020',.85*heat);ctx.globalCompositeOperation=op;ctx.fillStyle='#fff0a0';maE(ex,hy,s*.01,s*.012);ctx.fill();}
  ctx.fillStyle='#d8c8b0';for(let i=0;i<4;i++)ctx.fillRect(hx+s*(.03+i*.025),hy+s*.06,s*.015,s*.02);
  ctx.restore();
  leg(s*.13,0,false);
  // sword arm
  ctx.save();ctx.translate(s*.2,-s*1.48-bob);const ra=(angry?-.9+cut*1.1:.3)+(mv?Math.sin(w)*.1:Math.sin(t*1.1+ph)*.04);ctx.rotate(ra);
  plate([[-s*.07,0],[s*.08,0],[s*.07,s*.3],[-s*.06,s*.3]],0,s*.15,s*.12);bone(0,s*.3,s*.08,s*.55,s*.045);plate([[s*.0,s*.4],[s*.14,s*.4],[s*.14,s*.55],[s*.0,s*.55]],s*.07,s*.48,s*.08);
  ctx.save();ctx.translate(s*.08,s*.6);ctx.rotate(-ra-1.25+(angry?cut*.6:0));
  ctx.fillStyle='#2a1810';ctx.fillRect(-s*.15,-s*.025,s*.2,s*.05);ctx.fillStyle='#6a3a2a';ctx.fillRect(s*.03,-s*.12,s*.04,s*.24);
  const SB=new Path2D();SB.moveTo(s*.07,-s*.045);SB.lineTo(s*1.0,-s*.035);SB.lineTo(s*1.12,0);SB.lineTo(s*1.0,s*.035);SB.lineTo(s*.07,s*.045);SB.closePath();const sg=ctx.createLinearGradient(s*.07,0,s*1.1,0);sg.addColorStop(0,'#6a2a1a');sg.addColorStop(.4,'#ff6a2a');sg.addColorStop(1,'#ffe080');ctx.fillStyle=sg;ctx.fill(SB);ctx.strokeStyle='#2a0804';ctx.lineWidth=s*.01;ctx.stroke(SB);
  ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,140,40,${(.4*heat).toFixed(3)})`;ctx.lineWidth=s*.08;ctx.stroke(SB);ctx.globalCompositeOperation=op;
  for(let i=0;i<5;i++){const x=s*(.25+i*.18),h=s*(.12+Math.sin(t*9+i*2)*.04)*(angry?1.5:1);ctx.beginPath();ctx.moveTo(x-s*.04,-s*.03);ctx.quadraticCurveTo(x,-s*.03-h,x+s*.03+Math.sin(t*7+i)*s*.02,-s*.03-h*1.1);ctx.quadraticCurveTo(x+s*.02,-s*.03-h*.4,x+s*.04,-s*.03);ctx.closePath();ctx.fillStyle='rgba(255,170,50,.8)';ctx.fill();}
  ctx.restore();
  maBody(0,0,s*.13,s*.11,C,{lite:CL,edge:CD,lw:s*.015});ctx.restore();});

// Ash Revenant: the restless spirit of a miner burned in the depths, now made of ash. A hunched hooded figure of grey
// ash and cinders, its shroud flaking away into drifting flakes, faint embers smouldering in cracks across it; inside
// the hood a charred face with hollow cheeks and two pink-violet ember eyes; long thin charred arms with clawed fingers,
// one dragging a broken pickaxe; the ragged hem trails smoke; it drifts after you, and lunges with claws raised as its
// embers flare when angry.
maLook('ashrevenant',.75,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*.25+Math.sin(t*1.6+ph)*s*.08,lunge=angry?.5+.5*Math.sin(t*3+ph):0,C='#8a7a8a',CD='#1a161c',op=ctx.globalCompositeOperation,heat=(.6+.4*Math.sin(t*(angry?7:2)+ph))*(angry?1.3:1);
  ctx.fillStyle='rgba(20,15,20,.3)';maE(0,0,s*.55,s*.13);ctx.fill();
  ctx.save();ctx.translate(0,fy);ctx.rotate(lunge*.12);
  // smoke tail
  for(let i=0;i<6;i++){const k=((t*.4+i/6+ph*.1)%1);ctx.fillStyle=`rgba(90,84,92,${(.4*(1-k)).toFixed(3)})`;maE(-s*.2-k*s*.5,-s*.08+k*s*.1-Math.sin(i)*s*.05,s*(.12+k*.12),s*(.07+k*.06));ctx.fill();}
  // far arm
  const arm=(far)=>{const reach=angry?.6+lunge*.6:.15+Math.sin(t*1.2+ph+(far?1:0))*.08;ctx.save();ctx.translate(s*(.05-(far?.12:0)),-s*1.05);ctx.rotate(1.25-reach*(far?.7:1));ctx.lineCap='round';ctx.strokeStyle=CD;ctx.lineWidth=s*.075;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.25,s*.03);ctx.lineTo(s*.48,-s*.02);ctx.stroke();ctx.strokeStyle=far?'#5a5258':'#8a7e86';ctx.lineWidth=s*.05;ctx.stroke();
    ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,110,40,${(.6*heat).toFixed(3)})`;maE(s*.25,s*.03,s*.02,s*.015);ctx.fill();ctx.globalCompositeOperation=op;
    ctx.strokeStyle=far?'#4a4248':'#7a6e76';ctx.lineWidth=s*.024;for(const a of [-.6,-.15,.3]){ctx.beginPath();ctx.moveTo(s*.48,-s*.02);ctx.quadraticCurveTo(s*.48+Math.cos(a)*s*.12,-s*.02+Math.sin(a)*s*.1,s*.5+Math.cos(a+.7)*s*.17,-s*.02+Math.sin(a+.7)*s*.14);ctx.stroke();}
    if(far&&!angry){ctx.save();ctx.translate(s*.48,-s*.02);ctx.rotate(-.9);ctx.strokeStyle='#4a3020';ctx.lineWidth=s*.035;ctx.beginPath();ctx.moveTo(-s*.1,0);ctx.lineTo(s*.55,0);ctx.stroke();ctx.fillStyle='#5a5258';ctx.beginPath();ctx.moveTo(s*.5,-s*.03);ctx.quadraticCurveTo(s*.6,-s*.2,s*.52,-s*.32);ctx.lineTo(s*.56,-s*.03);ctx.quadraticCurveTo(s*.6,s*.12,s*.48,s*.18);ctx.closePath();ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.01;ctx.stroke();ctx.restore();}
    ctx.restore();};
  arm(true);
  // shroud
  const B=new Path2D();B.moveTo(-s*.1,-s*1.45);B.bezierCurveTo(-s*.42,-s*1.25,-s*.45,-s*.6,-s*.4,-s*.1);for(let i=0;i<=7;i++){const x=-s*.4+i*s*.11;B.lineTo(x+Math.sin(t*3+i)*s*.02,-s*(.05+(i%2)*.18)+Math.sin(t*2+i*1.3)*s*.04);}B.bezierCurveTo(s*.4,-s*.6,s*.35,-s*1.2,s*.15,-s*1.42);B.closePath();
  maFillP(B,0,-s*.85,s*.6,C,'#c8bcc8','#2a242c');ctx.save();ctx.clip(B);const mg=ctx.createLinearGradient(0,-s*.5,0,0);mg.addColorStop(0,'rgba(60,54,62,0)');mg.addColorStop(1,'rgba(60,54,62,.8)');ctx.fillStyle=mg;ctx.fillRect(-s*.5,-s*.5,s,s*.5);
  ctx.strokeStyle='rgba(40,34,42,.45)';ctx.lineWidth=s*.02;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-s*.08+i*s*.05,-s*1.35);ctx.quadraticCurveTo(-s*.25+i*s*.12,-s*.7,-s*.35+i*s*.17,-s*.1);ctx.stroke();}
  maLavaCracks(0,-s*.7,s*.3,s*.4,4,77,'#ff7a3a',heat*.8);
  ctx.fillStyle='rgba(220,212,220,.35)';const R=seeded(77);for(let i=0;i<30;i++){maE(-s*.4+R()*s*.8,-s*1.4+R()*s*1.3,s*.012,s*.008);ctx.fill();}ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke(B);
  // hood and face
  const hx=s*.08,hy=-s*1.45;ctx.beginPath();ctx.moveTo(hx-s*.24,hy+s*.22);ctx.bezierCurveTo(hx-s*.28,hy-s*.15,hx-s*.02,hy-s*.3,hx+s*.15,hy-s*.2);ctx.quadraticCurveTo(hx+s*.26,hy-s*.02,hx+s*.22,hy+s*.22);ctx.closePath();maFillLit(hx-s*.02,hy,s*.25,'#7a6a7a','#b8a8b8','#1a161c');ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
  ctx.fillStyle='#0e0a0e';maE(hx+s*.05,hy+s*.03,s*.14,s*.16);ctx.fill();
  ctx.fillStyle='#2a2226';ctx.beginPath();ctx.moveTo(hx-s*.03,hy-s*.06);ctx.quadraticCurveTo(hx+s*.08,hy-s*.12,hx+s*.15,hy-s*.03);ctx.quadraticCurveTo(hx+s*.16,hy+s*.12,hx+s*.07,hy+s*.16);ctx.quadraticCurveTo(hx-s*.02,hy+s*.1,hx-s*.03,hy-s*.06);ctx.fill();
  for(const ex of [hx+s*.02,hx+s*.11]){ctx.fillStyle='#050305';maE(ex,hy-s*.01,s*.03,s*.025);ctx.fill();ctx.globalCompositeOperation='lighter';maGlow(ex,hy-s*.01,s*.07,'#e070ff',.75*heat);ctx.globalCompositeOperation=op;ctx.fillStyle='#ffd8ff';maE(ex,hy-s*.01,s*.012,s*.01);ctx.fill();}
  ctx.fillStyle='#050305';ctx.beginPath();ctx.ellipse(hx+s*.07,hy+s*.09,s*.025,s*(angry?.035:.012),0,0,7);ctx.fill();
  arm(false);
  ctx.restore();
  // ash flakes drifting off
  for(let i=0;i<8;i++){const k=((t*.35+i/8+ph*.1)%1);ctx.fillStyle=i%3?`rgba(160,150,160,${(.7*(1-k)).toFixed(3)})`:`rgba(255,140,60,${(.8*(1-k)).toFixed(3)})`;ctx.save();ctx.translate(-s*.3+i*s*.09+Math.sin(k*5+i)*s*.1-k*s*.3,fy-s*(.3+(i%4)*.3)-k*s*.6);ctx.rotate(k*6+i);ctx.fillRect(-s*.015,-s*.008,s*.03,s*.016);ctx.restore();}});

/* =============== Molten Depths B3 =============== */

// Hellflame Imp: a spiteful little fire-devil of the deepest forge. A wiry red body with a pot belly and darker
// scaly limbs, small leathery bat wings, curling black horns, pointed ears, a wide toothy grin and slit gold eyes, a
// thin whip tail ending in an arrowhead, and a ball of fire it juggles from hand to hand; it hovers with quick wingbeats,
// cackling, and hurls the fireball, grin stretched, when angry.
maLook('hellimp',.75,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*.45+Math.sin(t*3+ph)*s*.1,fl=Math.sin(t*16+ph),C='#c82a2a',CL='#ff8a6a',CD='#2a0404',op=ctx.globalCompositeOperation;
  ctx.fillStyle='rgba(40,0,0,.22)';maE(0,0,s*.5,s*.12);ctx.fill();
  ctx.save();ctx.translate(0,fy);
  const wing=(far)=>{const up=.5+.5*fl;ctx.save();ctx.translate(-s*.12-(far?s*.06:0),-s*.85);if(far)ctx.scale(.85,.85);const F=[[-s*.15,-s*(.25+.35*up)],[-s*.5,-s*(.15+.45*up)+s*.15*(1-up)],[-s*.7,-s*(.0+.2*up)+s*.3*(1-up)],[-s*.55,s*.2*(1-up)+s*.05]];
    ctx.beginPath();ctx.moveTo(0,0);for(let i=0;i<F.length;i++){const [x,y]=F[i];if(i===0)ctx.lineTo(x,y);else{const [x0,y0]=F[i-1];ctx.quadraticCurveTo((x0+x)/2+s*.06,(y0+y)/2+s*.06,x,y);}}ctx.quadraticCurveTo(-s*.25,s*.1,0,s*.12);ctx.closePath();
    ctx.fillStyle=far?'#5a1010':'#8a1a1a';ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke();ctx.strokeStyle=CD;ctx.lineWidth=s*.025;ctx.beginPath();for(const [x,y] of F){ctx.moveTo(0,0);ctx.lineTo(x,y);}ctx.stroke();ctx.restore();};
  wing(true);
  // tail
  ctx.strokeStyle=CD;ctx.lineWidth=s*.05;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.2,-s*.35);ctx.bezierCurveTo(-s*.55,-s*.3,-s*.5,s*.05,-s*.75,-s*.05+Math.sin(t*4+ph)*s*.1);ctx.stroke();ctx.strokeStyle=maS(C,-25);ctx.lineWidth=s*.03;ctx.stroke();
  const tx=-s*.75,ty=-s*.05+Math.sin(t*4+ph)*s*.1;ctx.fillStyle=maS(C,-25);ctx.beginPath();ctx.moveTo(tx+s*.03,ty);ctx.lineTo(tx-s*.1,ty-s*.08);ctx.lineTo(tx-s*.07,ty);ctx.lineTo(tx-s*.1,ty+s*.08);ctx.closePath();ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.01;ctx.stroke();
  // legs
  for(const k of [0,1]){const sw=Math.sin(t*3+k*2)*.15;maLeg(-s*.05+k*s*.12,-s*.35,s*.0+k*s*.12+sw*s*.2,-s*.15,-s*.06+k*s*.12,s*.0,s*.07,k?C:maS(C,-25));}
  // body
  maBody(0,-s*.55,s*.25,s*.28,C,{lite:CL,edge:CD,lw:s*.018});ctx.fillStyle='rgba(255,170,120,.4)';maE(s*.06,-s*.48,s*.14,s*.17);ctx.fill();
  ctx.strokeStyle='rgba(60,0,0,.4)';ctx.lineWidth=s*.01;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(s*.06,-s*(.55-i*.08),s*.1,.3,2.8);ctx.stroke();}
  // fireball and arms
  const throwk=angry?((t*1.2+ph)%1):0,juggle=Math.sin(t*4+ph);let bx=s*.35+juggle*s*.08,by=-s*.95-Math.abs(juggle)*s*.15;if(angry){bx=s*.3+throwk*s*1.2;by=-s*1.05+throwk*s*.2-Math.sin(throwk*Math.PI)*s*.3;}
  const arm=(far)=>{const hx=far?s*.15:s*.22,hy=-s*.72,tx2=far?bx-s*.08:bx+s*.02,ty2=angry&&!far?-s*.9:by+s*.12;maLeg(hx-(far?s*.1:0),hy,(hx+tx2)/2+s*.05,(hy+ty2)/2+s*.05,tx2,ty2,s*.06,far?maS(C,-25):C);
    ctx.strokeStyle=CD;ctx.lineWidth=s*.015;for(const a of [-.8,-.3,.2]){ctx.beginPath();ctx.moveTo(tx2,ty2);ctx.lineTo(tx2+Math.cos(a)*s*.06,ty2+Math.sin(a)*s*.06);ctx.stroke();}};
  arm(true);
  // head
  const hx=s*.08,hy=-s*1.0;
  for(const k of [0,1]){ctx.save();ctx.translate(hx-s*.06+k*s*.12,hy-s*.12);ctx.rotate(-.4+k*.4);ctx.beginPath();ctx.moveTo(-s*.035,0);ctx.quadraticCurveTo(-s*.08,-s*.15,s*.02,-s*.25);ctx.quadraticCurveTo(-s*.02,-s*.12,s*.035,0);ctx.closePath();maFillLit(0,-s*.1,s*.1,'#2a1a1a','#8a7068','#000');ctx.restore();}
  maBody(hx,hy,s*.2,s*.18,C,{lite:CL,edge:CD,lw:s*.016});
  ctx.fillStyle=C;ctx.beginPath();ctx.moveTo(hx-s*.15,hy-s*.05);ctx.lineTo(hx-s*.32,hy-s*.12);ctx.lineTo(hx-s*.16,hy+s*.04);ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.01;ctx.stroke();
  for(const ex of [hx+s*.0,hx+s*.12]){ctx.globalCompositeOperation='lighter';maGlow(ex,hy-s*.03,s*.06,'#ffd040',.6);ctx.globalCompositeOperation=op;maEye(ex,hy-s*.03,s*.035,'#ffd040',t,{seed:ph+ex,slit:true,noWhite:true,every:4,lid:C});}
  ctx.strokeStyle=CD;ctx.lineWidth=s*.018;ctx.beginPath();ctx.moveTo(hx-s*.04,hy-s*.1);ctx.lineTo(hx+s*.04,hy-s*.07);ctx.moveTo(hx+s*.08,hy-s*.07);ctx.lineTo(hx+s*.17,hy-s*.1);ctx.stroke();
  const gr=angry?s*.06:s*.035;ctx.fillStyle='#2a0404';ctx.beginPath();ctx.moveTo(hx-s*.06,hy+s*.06);ctx.quadraticCurveTo(hx+s*.07,hy+s*.06+gr*2,hx+s*.19,hy+s*.04);ctx.quadraticCurveTo(hx+s*.07,hy+s*.08,hx-s*.06,hy+s*.06);ctx.fill();ctx.fillStyle='#fff0e0';for(let i=0;i<5;i++){const x=hx-s*.03+i*s*.045;ctx.beginPath();ctx.moveTo(x,hy+s*.065);ctx.lineTo(x+s*.012,hy+s*.065+gr*.7);ctx.lineTo(x+s*.024,hy+s*.065);ctx.fill();}
  // fireball
  ctx.globalCompositeOperation='lighter';maGlow(bx,by,s*.3,'#ff8a2a',.5);ctx.globalCompositeOperation=op;const fg=ctx.createRadialGradient(bx-s*.03,by-s*.03,0,bx,by,s*.12);fg.addColorStop(0,'#fffbe0');fg.addColorStop(.45,'#ffc040');fg.addColorStop(1,'#e8401a');ctx.fillStyle=fg;maE(bx,by,s*.11,s*.11);ctx.fill();
  for(let i=0;i<3;i++){ctx.fillStyle='rgba(255,150,40,.7)';ctx.beginPath();ctx.moveTo(bx-s*.08,by+s*.02);ctx.quadraticCurveTo(bx-s*.1+i*s*.08,by-s*.2-Math.sin(t*9+i)*s*.05,bx+s*.0+i*s*.03,by-s*.25);ctx.quadraticCurveTo(bx+s*.06,by-s*.1,bx+s*.08,by);ctx.fill();}
  arm(false);
  wing(false);
  ctx.restore();});

// Ignarok the Molten King: the colossal fire-giant who rules the molten depths from a throne of slag. A mountainous
// body of black volcanic rock in heavy plates split by rivers of molten gold and orange, a white-hot heart blazing in
// its chest, shoulders like crags trailing smoke; a head of cracked stone with a jutting jaw, burning red eyes and a
// beard of dripping lava, crowned with a heavy gold crown half-melted into its skull; a huge double-bladed axe of
// glowing iron; it stomps, the ground scorching, and raises the axe as its fires roar when angry.
maLook('ignarok',1.25,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*2.6:0,bob=mv?Math.abs(Math.sin(w))*s*.035:0,lift=angry?.5+.5*Math.sin(t*1.8+ph):0,C='#2e2220',CD='#060302',op=ctx.globalCompositeOperation,heat=(.7+.3*Math.sin(t*(angry?6:1.8)+ph))*(angry?1.25:1);
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*1.1,s*1.5,'#ff5a1a',.12*heat);ctx.globalCompositeOperation=op;
  const sg=ctx.createRadialGradient(0,0,0,0,0,s*1.1);sg.addColorStop(0,`rgba(255,120,40,${(.35*heat).toFixed(3)})`);sg.addColorStop(1,'rgba(255,80,20,0)');ctx.fillStyle=sg;maE(0,0,s*1.2,s*.25);ctx.fill();maGround(s*1.2);
  const rock=(x,y,rx,ry,seed,c,rot)=>{maStone(x,y,rx,ry,c||C,seed,null,rot||0);ctx.save();ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,7);ctx.clip();maLavaCracks(x,y,rx,ry,2,seed,'#ff9a2a',heat);ctx.restore();};
  const leg=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.06:0,c=far?'#1e1614':C,fx=x+sw*s*.08;rock(x,-s*.6,s*.22,s*.26,901+(far?1:0),c);rock(fx+s*.02,-s*.25-l,s*.2,s*.22,903+(far?1:0),c);rock(fx+s*.08,-s*.06-l,s*.27,s*.09,905+(far?1:0),maS(c,-10));};
  const arm=(far)=>{const k=far?1:0,sw=mv?Math.sin(w+(far?0:Math.PI))*.12:Math.sin(t*.8+ph+k)*.03,c=far?'#1e1614':C;ctx.save();ctx.translate(s*(.62-k*1.2),-s*1.6-bob);ctx.rotate(.05+sw-(far?0:lift*1.4));rock(0,s*.3,s*.22,s*.32,907+k,c);rock(s*.03,s*.78,s*.2,s*.28,909+k,c);rock(s*.05,s*1.12,s*.24,s*.2,911+k,maS(c,-5));
    if(!far){ctx.save();ctx.translate(s*.05,s*1.1);ctx.rotate(-1.1+lift*.3);ctx.strokeStyle='#120806';ctx.lineWidth=s*.12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.35,0);ctx.lineTo(s*1.35,0);ctx.stroke();ctx.strokeStyle='#4a2a1a';ctx.lineWidth=s*.08;ctx.stroke();ctx.strokeStyle='#c8902a';ctx.lineWidth=s*.09;for(const u of [.1,.7]){ctx.beginPath();ctx.moveTo(s*u,0);ctx.lineTo(s*(u+.05),0);ctx.stroke();}
      for(const k2 of [-1,1]){const A=new Path2D();A.moveTo(s*1.02,k2*s*.04);A.quadraticCurveTo(s*1.0,k2*s*.3,s*.82,k2*s*.62);A.quadraticCurveTo(s*1.2,k2*s*.9,s*1.58,k2*s*.62);A.quadraticCurveTo(s*1.4,k2*s*.3,s*1.38,k2*s*.04);A.closePath();const ag=ctx.createLinearGradient(s*1.2,0,s*1.2,k2*s*.8);ag.addColorStop(0,'#3a2a24');ag.addColorStop(.6,'#c8401a');ag.addColorStop(1,'#ffd060');ctx.fillStyle=ag;ctx.fill(A);ctx.strokeStyle='#120806';ctx.lineWidth=s*.015;ctx.stroke(A);
        ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(255,150,50,${(.5*heat).toFixed(3)})`;ctx.lineWidth=s*.05;ctx.beginPath();ctx.moveTo(s*.82,k2*s*.62);ctx.quadraticCurveTo(s*1.2,k2*s*.9,s*1.58,k2*s*.62);ctx.stroke();ctx.globalCompositeOperation=op;}
      maBody(s*1.2,0,s*.1,s*.1,'#c8902a',{lite:'#ffe080',edge:'#3a2408',lw:s*.012});ctx.restore();rock(s*.05,s*1.1,s*.16,s*.13,913,C);}
    ctx.restore();};
  leg(-s*.38,Math.PI,true);arm(true);
  ctx.save();ctx.translate(0,-bob);
  // torso
  rock(-s*.02,-s*1.3,s*.62,s*.55,915);
  ctx.save();ctx.beginPath();ctx.ellipse(-s*.02,-s*1.3,s*.62,s*.55,0,0,7);ctx.clip();ctx.globalCompositeOperation='lighter';maGlow(s*.08,-s*1.3,s*.3,'#ffffff',.6*heat);maGlow(s*.08,-s*1.3,s*.5,'#ffc040',.4*heat);ctx.globalCompositeOperation=op;
  for(const [x,y,rx,ry,sd] of [[-s*.35,-s*1.55,s*.25,s*.18,917],[s*.35,-s*1.55,s*.22,s*.16,918],[-s*.4,-s*1.0,s*.22,s*.2,919],[s*.38,-s*1.05,s*.2,s*.18,920],[s*.0,-s*.85,s*.22,s*.13,921]])maStone(x,y,rx,ry,C,sd,null,0);
  ctx.restore();
  rock(s*.0,-s*.75,s*.42,s*.18,923,maS(C,-8));
  // shoulders
  for(const [x,sd] of [[-s*.5,925],[s*.52,926]]){rock(x,-s*1.65,s*.25,s*.2,sd);for(let i=0;i<2;i++){const k=((t*.4+i/2+sd)%1);ctx.fillStyle=`rgba(60,50,50,${(.3*(1-k)).toFixed(3)})`;maE(x+k*s*.1,-s*1.85-k*s*.5,s*(.06+k*.12),s*(.05+k*.08));ctx.fill();}}
  // head
  const hx=s*.15,hy=-s*2.0;rock(hx,hy,s*.27,s*.25,930);
  ctx.fillStyle=CD;ctx.beginPath();ctx.moveTo(hx-s*.1,hy-s*.05);ctx.lineTo(hx+s*.28,hy-s*.02);ctx.lineTo(hx+s*.26,hy+s*.03);ctx.lineTo(hx-s*.08,hy+s*.02);ctx.closePath();ctx.fill();
  for(const ex of [hx+s*.02,hx+s*.18]){ctx.globalCompositeOperation='lighter';maGlow(ex,hy-s*.01,s*.1,'#ff2a1a',.85*heat);ctx.globalCompositeOperation=op;ctx.fillStyle='#ffe0c0';maE(ex,hy-s*.01,s*.035,s*.016);ctx.fill();}
  // jaw and lava beard
  rock(hx+s*.08,hy+s*.2,s*.22,s*.1,931,maS(C,-5));
  for(let i=0;i<5;i++){const x=hx-s*.06+i*s*.07,l=s*(.18+Math.sin(i*1.7)*.06+Math.sin(t*2+i)*.02);ctx.beginPath();ctx.moveTo(x-s*.03,hy+s*.25);ctx.quadraticCurveTo(x,hy+s*.25+l,x+s*.005,hy+s*.27+l);ctx.quadraticCurveTo(x+s*.02,hy+s*.25+l*.5,x+s*.03,hy+s*.25);ctx.closePath();const g=ctx.createLinearGradient(0,hy+s*.25,0,hy+s*.25+l);g.addColorStop(0,'#ffd060');g.addColorStop(1,'#e8401a');ctx.fillStyle=g;ctx.fill();}
  // crown
  const cy=hy-s*.2;ctx.beginPath();ctx.moveTo(hx-s*.24,cy+s*.06);for(let i=0;i<5;i++){const x=hx-s*.24+i*s*.1;ctx.lineTo(x+s*.05,cy-s*(i%2?.12:.22));ctx.lineTo(x+s*.1,cy);}ctx.lineTo(hx+s*.26,cy+s*.08);ctx.quadraticCurveTo(hx,cy+s*.13,hx-s*.24,cy+s*.06);ctx.closePath();maFillLit(hx,cy-s*.05,s*.25,'#e8b030','#fff0a0','#6a3a08');ctx.strokeStyle='#3a2004';ctx.lineWidth=s*.012;ctx.stroke();
  ctx.fillStyle='#e8b030';for(const x of [hx-s*.15,hx+s*.18]){ctx.beginPath();ctx.moveTo(x-s*.02,cy+s*.08);ctx.quadraticCurveTo(x,cy+s*.2,x+s*.01,cy+s*.22);ctx.quadraticCurveTo(x+s*.02,cy+s*.15,x+s*.03,cy+s*.08);ctx.fill();}
  for(let i=0;i<3;i++){ctx.fillStyle=['#e82a2a','#2a8ae8','#e82a2a'][i];maE(hx-s*.12+i*s*.13,cy+s*.04,s*.025,s*.025);ctx.fill();ctx.fillStyle='rgba(255,255,255,.7)';maE(hx-s*.13+i*s*.13,cy+s*.03,s*.008,s*.008);ctx.fill();}
  ctx.restore();
  leg(s*.35,0,false);arm(false);
  for(let i=0;i<8;i++){const k=((t*.5+i/8+ph*.1)%1);ctx.fillStyle=`rgba(255,${150+Math.round(k*80)},60,${(.9*(1-k)).toFixed(3)})`;maE(-s*.7+i*s*.2+Math.sin(k*7+i)*s*.1,-s*1.9-k*s*1.0,s*.022,s*.022);ctx.fill();}});

/* =============== Starfall Expanse =============== */

// Star Shard: a living splinter of a fallen star. A tall six-sided crystal of pale icy blue-violet, every facet a
// different shade, glowing with soft starlight from within, a bright core like a tiny star; a calm little face of two
// dark round eyes on its main facet; smaller crystal chips orbit it; it floats and slowly turns, twinkling, and spins
// faster, its core flaring and the chips spinning out, when angry.
maLook('starshard',.85,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*.5+Math.sin(t*1.8+ph)*s*.1,tw=Math.sin(t*(angry?5:1.2)+ph),op=ctx.globalCompositeOperation,glow=(.65+.35*Math.sin(t*(angry?7:2.2)+ph))*(angry?1.3:1);
  ctx.fillStyle='rgba(40,40,90,.22)';maE(0,0,s*.45,s*.1);ctx.fill();
  ctx.save();ctx.translate(0,fy);ctx.globalCompositeOperation='lighter';maGlow(0,-s*.55,s*.9,'#a8b8ff',.22*glow);ctx.globalCompositeOperation=op;
  const chips=(front)=>{for(let i=0;i<5;i++){const a=t*(angry?2.5:.9)+i*1.256+ph,r=s*(angry?.7:.55),x=Math.cos(a)*r,y=-s*.55+Math.sin(a)*r*.35,fr=Math.sin(a)>0;if(fr!==front)continue;ctx.save();ctx.translate(x,y);ctx.rotate(a*2);const c=s*.07;ctx.beginPath();ctx.moveTo(0,-c*1.5);ctx.lineTo(c*.7,0);ctx.lineTo(0,c*1.5);ctx.lineTo(-c*.7,0);ctx.closePath();ctx.fillStyle=fr?'#d8e0ff':'#8a98d8';ctx.fill();ctx.strokeStyle='#4a58a0';ctx.lineWidth=s*.008;ctx.stroke();ctx.restore();}};
  chips(false);
  // crystal: hexagonal prism with pointed ends, side view, turning
  const W=s*.3,top=-s*1.2,bot=s*.05,sh=-s*.85,sb=-s*.25,k=tw*.35;
  const xs=[-W,-W*.5+k*W*.3,W*.5+k*W*.3,W];
  const faces=[[0,1,'#8a98e0'],[1,2,'#c8d0ff'],[2,3,'#a0acf0']];
  for(const [a,b,c] of faces){ctx.beginPath();ctx.moveTo(xs[a],sh);ctx.lineTo(xs[b],sh);ctx.lineTo(xs[b],sb);ctx.lineTo(xs[a],sb);ctx.closePath();const g=ctx.createLinearGradient(xs[a],sh,xs[b],sb);g.addColorStop(0,maS(c,25));g.addColorStop(1,maS(c,-25));ctx.fillStyle=g;ctx.fill();
    ctx.beginPath();ctx.moveTo(xs[a],sh);ctx.lineTo(0+k*W*.2,top);ctx.lineTo(xs[b],sh);ctx.closePath();const g2=ctx.createLinearGradient(0,top,0,sh);g2.addColorStop(0,'#ffffff');g2.addColorStop(1,c);ctx.fillStyle=g2;ctx.fill();
    ctx.beginPath();ctx.moveTo(xs[a],sb);ctx.lineTo(0+k*W*.2,bot);ctx.lineTo(xs[b],sb);ctx.closePath();ctx.fillStyle=maS(c,-35);ctx.fill();}
  ctx.strokeStyle='rgba(60,70,140,.85)';ctx.lineWidth=s*.012;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(xs[0],sh);ctx.lineTo(k*W*.2,top);ctx.lineTo(xs[3],sh);ctx.lineTo(xs[3],sb);ctx.lineTo(k*W*.2,bot);ctx.lineTo(xs[0],sb);ctx.closePath();ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=s*.008;ctx.beginPath();for(const i of [1,2]){ctx.moveTo(xs[i],sh);ctx.lineTo(xs[i],sb);ctx.moveTo(xs[i],sh);ctx.lineTo(k*W*.2,top);ctx.moveTo(xs[i],sb);ctx.lineTo(k*W*.2,bot);}ctx.moveTo(xs[0],sh);ctx.lineTo(xs[3],sh);ctx.moveTo(xs[0],sb);ctx.lineTo(xs[3],sb);ctx.stroke();
  // core
  ctx.globalCompositeOperation='lighter';maGlow(k*W*.2,-s*.62,s*.3,'#e8f0ff',.6*glow);maGlow(k*W*.2,-s*.62,s*.12,'#ffffff',.9*glow);ctx.globalCompositeOperation=op;
  ctx.strokeStyle=`rgba(255,255,255,${(.8*glow).toFixed(3)})`;ctx.lineWidth=s*.012;const cx=k*W*.2,cyy=-s*.62;ctx.beginPath();ctx.moveTo(cx-s*.1,cyy);ctx.lineTo(cx+s*.1,cyy);ctx.moveTo(cx,cyy-s*.1);ctx.lineTo(cx,cyy+s*.1);ctx.stroke();
  // face
  const fx=(xs[1]+xs[2])/2;for(const ex of [fx-s*.07,fx+s*.07]){ctx.fillStyle='#2a2a5a';maE(ex,-s*.72,s*.035,angry?s*.02:s*.04);ctx.fill();ctx.fillStyle='#ffffff';maE(ex-s*.01,-s*.74,s*.01,s*.01);ctx.fill();}
  ctx.fillStyle='#2a2a5a';maE(fx,-s*.62,s*.02,s*.01);ctx.fill();
  chips(true);
  ctx.restore();
  for(let i=0;i<4;i++){const k2=((t*.7+i/4+ph*.1)%1);ctx.fillStyle=`rgba(255,255,255,${(Math.sin(k2*Math.PI)).toFixed(3)})`;const x=Math.sin(i*2.4)*s*.6,y=fy-s*(.3+i*.25);ctx.beginPath();ctx.moveTo(x,y-s*.04);ctx.lineTo(x+s*.01,y);ctx.lineTo(x,y+s*.04);ctx.lineTo(x-s*.01,y);ctx.fill();ctx.beginPath();ctx.moveTo(x-s*.04,y);ctx.lineTo(x,y+s*.01);ctx.lineTo(x+s*.04,y);ctx.lineTo(x,y-s*.01);ctx.fill();}});

// Void Stalker: a great cat made of the dark between the stars. A long lean panther body whose dark indigo hide is
// a window onto deep space: tiny stars, a faint violet nebula, all drifting slowly inside it; a ridge of jagged
// violet-black crystal spines along the back; long slender legs with silent paws; a narrow head with swept-back ears
// and two glowing violet eyes; a long tail that fades into wisps of void; it slinks low, and crouches with spines
// flaring and fangs bared when angry.
maLook('voidstalker',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,run=mv?t*8:0,bob=mv?Math.abs(Math.sin(run))*s*.05:0,crouch=angry?s*.08:0,C='#2a2050',CL='#6a58a8',CD='#06040e',op=ctx.globalCompositeOperation,glow=.6+.4*Math.sin(t*(angry?6:2)+ph);
  maGround(s*1.1);
  const leg=(hx,p,front,far)=>{const sw=mv?Math.sin(run+p):Math.sin(t*.5+ph)*.03,c=far?'#140e2a':C,fx=hx+sw*s*.28,fy=-(mv?Math.max(0,Math.cos(run+p))*s*.1:0);
    if(front)maLeg(hx,-s*.55+crouch,hx+s*.03+sw*s*.1,-s*.28+crouch*.5,fx,fy,s*.075,c);else{maBody(hx,-s*.58+crouch,s*.15,s*.2,c,{lite:far?c:CL,edge:CD,lw:s*.012});maLeg(hx+s*.03,-s*.5+crouch,hx-s*.13+sw*s*.1,-s*.27,fx,fy,s*.07,c);}
    maBody(fx+s*.04,fy-s*.035,s*.08,s*.04,c,{edge:CD,lw:s*.01});};
  leg(-s*.42,Math.PI,false,true);leg(s*.38,0,true,true);
  ctx.save();ctx.translate(0,-bob+crouch);
  // tail
  const tp=[];for(let i=0;i<=12;i++){const u=i/12;tp.push([-s*.6-u*s*.65,-s*.78+u*s*.1-Math.sin(u*2.5)*s*.25+Math.sin(t*2+u*4+ph)*s*.08*u,s*(.06-u*.03)]);}maTube(tp,C,CD,null,false);
  for(let i=0;i<5;i++){const k=((t*.6+i/5)%1);const [x,y]=tp[12];ctx.fillStyle=`rgba(90,70,160,${(.5*(1-k)).toFixed(3)})`;maE(x-k*s*.2,y-k*s*.1+Math.sin(i)*s*.05,s*(.04+k*.06),s*(.03+k*.04));ctx.fill();}
  // body
  const B=new Path2D();B.moveTo(-s*.65,-s*.78);B.bezierCurveTo(-s*.62,-s*.98,s*.1,-s*1.0,s*.38,-s*.92);B.bezierCurveTo(s*.52,-s*.84,s*.5,-s*.62,s*.33,-s*.56);B.quadraticCurveTo(s*.0,-s*.52,-s*.25,-s*.6);B.quadraticCurveTo(-s*.5,-s*.55,-s*.62,-s*.62);B.quadraticCurveTo(-s*.7,-s*.7,-s*.65,-s*.78);B.closePath();
  maFillP(B,-s*.1,-s*.8,s*.55,C,CL,CD);ctx.save();ctx.clip(B);ctx.globalCompositeOperation='lighter';maGlow(-s*.2+Math.sin(t*.3)*s*.1,-s*.75,s*.3,'#8a4ad8',.35);maGlow(s*.15,-s*.7,s*.2,'#3a6ad8',.3);
  const R=seeded(203);for(let i=0;i<26;i++){const x=-s*.7+((R()*s*1.25+t*s*.05)%(s*1.25)),y=-s*1.0+R()*s*.45,r=s*(.006+R()*.012);ctx.fillStyle=`rgba(255,255,255,${(.5+.5*Math.sin(t*3+i)).toFixed(3)})`;maE(x,y,r,r);ctx.fill();}ctx.globalCompositeOperation=op;ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.015;ctx.stroke(B);
  // spines
  for(let i=0;i<7;i++){const x=-s*.5+i*s*.13,y=-s*(.92+Math.sin(i/6*Math.PI)*.06),h=s*(.12+Math.sin(i/6*Math.PI)*.1)*(angry?1.5:1);ctx.beginPath();ctx.moveTo(x-s*.04,y+s*.04);ctx.lineTo(x-s*.04-h*.3,y-h);ctx.lineTo(x+s*.04,y+s*.04);ctx.closePath();const g=ctx.createLinearGradient(0,y,0,y-h);g.addColorStop(0,'#1a1430');g.addColorStop(1,'#a080ff');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=CD;ctx.lineWidth=s*.008;ctx.stroke();}
  // head
  const hx=s*.5,hy=-s*.92;ctx.beginPath();ctx.moveTo(hx-s*.12,hy-s*.08);ctx.quadraticCurveTo(hx+s*.05,hy-s*.16,hx+s*.18,hy-s*.06);ctx.lineTo(hx+s*.33,hy+s*.02);ctx.quadraticCurveTo(hx+s*.34,hy+s*.07,hx+s*.28,hy+s*.08);ctx.lineTo(hx+s*.06,hy+s*.12);ctx.quadraticCurveTo(hx-s*.14,hy+s*.1,hx-s*.12,hy-s*.08);ctx.closePath();maFillLit(hx+s*.08,hy,s*.22,C,CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke();
  for(const k of [0,1]){ctx.beginPath();ctx.moveTo(hx-s*.06+k*s*.06,hy-s*.1);ctx.lineTo(hx-s*.16+k*s*.05,hy-s*.3);ctx.lineTo(hx+s*.02+k*s*.06,hy-s*.12);ctx.closePath();maFillLit(hx-s*.06,hy-s*.18,s*.08,k?C:'#140e2a',CL,CD);ctx.stroke();}
  ctx.globalCompositeOperation='lighter';maGlow(hx+s*.12,hy-s*.03,s*.08,'#c080ff',.8*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#f0d8ff';ctx.beginPath();ctx.moveTo(hx+s*.06,hy-s*.03);ctx.lineTo(hx+s*.17,hy-s*.05);ctx.lineTo(hx+s*.14,hy-s*.01);ctx.closePath();ctx.fill();
  if(angry){ctx.fillStyle='#0a0414';ctx.beginPath();ctx.moveTo(hx+s*.12,hy+s*.07);ctx.lineTo(hx+s*.3,hy+s*.06);ctx.lineTo(hx+s*.26,hy+s*.13);ctx.closePath();ctx.fill();ctx.fillStyle='#e8e0ff';for(const x of [hx+s*.18,hx+s*.25]){ctx.beginPath();ctx.moveTo(x,hy+s*.065);ctx.lineTo(x+s*.01,hy+s*.11);ctx.lineTo(x+s*.02,hy+s*.065);ctx.fill();}}
  ctx.restore();
  leg(-s*.36,0,false,false);leg(s*.44,Math.PI,true,false);});

// Meteor Golem: a golem knocked together from a meteorite that struck the expanse. A heavy lumpy body of pitted
// iron-dark space rock in purple-grey, its surface glazed and scorched from the fall, cracks still glowing hot orange,
// violet star-crystals jutting from the shoulders and back; a small head sunk between the shoulders with two ember eyes;
// huge pitted fists; smoke still curls off it; it lumbers forward, and slams its fists together in a burst of sparks
// when angry.
maLook('meteorgolem',1.15,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*3.2:0,bob=mv?Math.abs(Math.sin(w))*s*.04:0,clap=angry?Math.max(0,Math.sin(t*2.5+ph))**4:0,C='#4a3e56',op=ctx.globalCompositeOperation,heat=(.65+.35*Math.sin(t*(angry?6:2)+ph))*(angry?1.25:1);
  maGround(s*1.2);
  const rock=(x,y,rx,ry,seed,c,rot)=>{maStone(x,y,rx,ry,c||C,seed,null,rot||0);ctx.save();ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,7);ctx.clip();const R=seeded(seed+50);for(let i=0;i<5;i++){const px=x+(R()-.5)*rx*1.5,py=y+(R()-.5)*ry*1.5,pr=Math.min(rx,ry)*(.08+R()*.1);ctx.fillStyle='rgba(10,6,14,.55)';maE(px,py,pr,pr*.8);ctx.fill();ctx.fillStyle='rgba(255,255,255,.18)';maE(px+pr*.3,py+pr*.3,pr*.6,pr*.4);ctx.fill();}maLavaCracks(x,y,rx,ry,1,seed,'#ff8a3a',heat);ctx.restore();};
  const leg=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.07:0,c=far?'#2e2636':C;rock(x+sw*s*.06,-s*.42-l,s*.2,s*.3,941+(far?1:0),c);rock(x+sw*s*.1+s*.05,-s*.08-l,s*.24,s*.1,943+(far?1:0),maS(c,-10));};
  const arm=(far)=>{const k=far?1:0,sw=mv?Math.sin(w+(far?0:Math.PI))*.15:Math.sin(t*.9+ph+k)*.04,c=far?'#2e2636':C;ctx.save();ctx.translate(s*(.48-k*.92),-s*1.4-bob);ctx.rotate(-.05+sw-clap*(far?-.7:.9));rock(0,s*.3,s*.18,s*.3,945+k,c);rock(s*.02,s*.72,s*.16,s*.24,947+k,c);rock(s*.04,s*1.0,s*.26,s*.22,949+k,maS(c,-5));ctx.restore();};
  leg(-s*.3,Math.PI,true);arm(true);
  ctx.save();ctx.translate(0,-bob);
  for(const [x,y,h,wd,a,sd] of [[-s*.42,-s*1.6,s*.38,s*.08,-.5,0],[-s*.2,-s*1.72,s*.32,s*.07,-.2,1],[s*.4,-s*1.62,s*.3,s*.07,.4,2],[-s*.6,-s*1.25,s*.28,s*.06,-1.0,3]])maGem(x,y,h,wd,a,'#8a5ad8',t,sd+ph);
  rock(-s*.02,-s*1.15,s*.62,s*.58,951);rock(s*.05,-s*.72,s*.42,s*.25,953,maS(C,-8));
  // scorched glaze
  ctx.save();ctx.beginPath();ctx.ellipse(-s*.02,-s*1.15,s*.62,s*.58,0,0,7);ctx.clip();const gz=ctx.createLinearGradient(s*.6,-s*1.6,-s*.3,-s*.8);gz.addColorStop(0,'rgba(255,190,120,.35)');gz.addColorStop(.4,'rgba(255,120,40,.12)');gz.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gz;ctx.fillRect(-s*.7,-s*1.8,s*1.4,s*1.3);ctx.restore();
  // head
  const hx=s*.2,hy=-s*1.72;rock(hx,hy,s*.2,s*.18,955,maS(C,5));ctx.fillStyle='#0a060e';ctx.fillRect(hx-s*.06,hy-s*.03,s*.24,s*.06);
  for(const ex of [hx+s*.0,hx+s*.12]){ctx.globalCompositeOperation='lighter';maGlow(ex,hy,s*.08,'#ff9a30',.8*heat);ctx.globalCompositeOperation=op;ctx.fillStyle='#ffe0a0';maE(ex,hy,s*.03,s*.016);ctx.fill();}
  // smoke
  for(let i=0;i<4;i++){const k=((t*.35+i/4+ph*.1)%1);ctx.fillStyle=`rgba(80,74,86,${(.3*(1-k)).toFixed(3)})`;maE(-s*.3+i*s*.2+Math.sin(t+i)*s*.05,-s*1.75-k*s*.7,s*(.06+k*.14),s*(.05+k*.1));ctx.fill();}
  ctx.restore();
  leg(s*.25,0,false);arm(false);
  if(clap>.8){for(let i=0;i<8;i++){const a=i/8*6.283+t;ctx.fillStyle='#ffd080';maE(s*.4+Math.cos(a)*s*.3,-s*.6+Math.sin(a)*s*.25,s*.02,s*.02);ctx.fill();}ctx.globalCompositeOperation='lighter';maGlow(s*.4,-s*.6,s*.35,'#ffb040',.5);ctx.globalCompositeOperation=op;}});

// Astral Serpent: a long sky-serpent that swims through the night air over the expanse. A sinuous body of deep
// blue scales that fade to glowing star-blue on the belly, with little stars twinkling within; long trailing fins like
// gauze down its back; a slender dragon-like head with swept-back horns of pale crystal, glowing white-blue eyes and a
// trailing whisker; its tail dissolves into stardust; it undulates through the air, and coils and rears to strike,
// fins flaring, when angry.
maLook('astralserpent',.85,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*.55+Math.sin(t*1.5+ph)*s*.08,sp=mv?4:2,C='#3a5ad0',CD='#0a1440',op=ctx.globalCompositeOperation,glow=.65+.35*Math.sin(t*(angry?6:2)+ph);
  ctx.fillStyle='rgba(20,30,80,.2)';maE(0,0,s*.7,s*.12);ctx.fill();
  ctx.save();ctx.translate(0,fy);ctx.globalCompositeOperation='lighter';maGlow(0,-s*.2,s*1.0,'#6a8af0',.15*glow);ctx.globalCompositeOperation=op;
  const N=26,pts=[];for(let i=0;i<=N;i++){const u=i/N,rear=angry?Math.max(0,(u-.7)/.3)*s*.35:0;const x=-s*1.1+u*s*1.7,y=Math.sin(u*7-t*sp+ph)*s*.16*(1-u*.5)-rear+(angry?Math.sin(u*Math.PI)*s*.1:0);pts.push([x,y*1.5,s*(u<.15?.03+u*.75:u<.9?.14+Math.sin(u*Math.PI)*.045:.17)]);}
  // dorsal fin
  ctx.beginPath();ctx.moveTo(pts[3][0],pts[3][1]-pts[3][2]);for(let i=3;i<N-2;i++){const [x,y,r]=pts[i];ctx.lineTo(x,y-r-s*(.08+Math.sin(i*.9+t*3)*.03)*(angry?1.5:1));}for(let i=N-3;i>=3;i--){const [x,y,r]=pts[i];ctx.lineTo(x,y-r*.6);}ctx.closePath();const fg=ctx.createLinearGradient(0,-s*.4,0,s*.1);fg.addColorStop(0,'rgba(180,210,255,.75)');fg.addColorStop(1,'rgba(90,120,230,.35)');ctx.fillStyle=fg;ctx.fill();ctx.strokeStyle='rgba(30,50,140,.6)';ctx.lineWidth=s*.008;ctx.stroke();
  maTube(pts,C,CD,'#a8d0ff',false);
  ctx.globalCompositeOperation='lighter';for(let i=2;i<N;i+=1){const [x,y,r]=pts[i];if((i*7)%3===0){ctx.fillStyle=`rgba(255,255,255,${(.5+.5*Math.sin(t*4+i)).toFixed(3)})`;maE(x,y-r*.2,s*.012,s*.012);ctx.fill();}}ctx.globalCompositeOperation=op;
  ctx.strokeStyle='rgba(10,20,64,.35)';ctx.lineWidth=s*.008;for(let i=3;i<N;i++){const [x,y,r]=pts[i];ctx.beginPath();ctx.arc(x,y-r*.3,r*.5,3.6,5.8);ctx.stroke();}
  // stardust tail
  for(let i=0;i<7;i++){const k=((t*.8+i/7)%1);const [x,y]=pts[0];ctx.fillStyle=`rgba(200,220,255,${(.8*(1-k)).toFixed(3)})`;maE(x-k*s*.4,y+Math.sin(i*2+t)*k*s*.15,s*.015,s*.015);ctx.fill();}
  // head
  const [hx0,hy0]=pts[N],hx=hx0+s*.02,hy=hy0;
  for(const [k,c] of [[0,'#a8b8e0'],[1,'#e8f0ff']]){ctx.save();ctx.translate(hx-s*.05+k*s*.04,hy-s*.08);ctx.rotate(-2.6+k*.15);ctx.beginPath();ctx.moveTo(0,-s*.02);ctx.quadraticCurveTo(s*.15,-s*.03,s*.28,s*.03);ctx.quadraticCurveTo(s*.15,s*.01,0,s*.025);ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.strokeStyle='#4a5a90';ctx.lineWidth=s*.006;ctx.stroke();ctx.restore();}
  const jaw=angry?.2+.2*Math.abs(Math.sin(t*5)):.05;ctx.save();ctx.translate(hx,hy+s*.03);ctx.rotate(jaw);ctx.beginPath();ctx.moveTo(-s*.05,0);ctx.lineTo(s*.3,s*.0);ctx.lineTo(s*.26,s*.05);ctx.lineTo(-s*.04,s*.06);ctx.closePath();maFillLit(s*.1,s*.03,s*.15,maS(C,-10),'#8ab0ff',CD);ctx.restore();
  ctx.beginPath();ctx.moveTo(hx-s*.1,hy+s*.04);ctx.bezierCurveTo(hx-s*.1,hy-s*.14,hx+s*.15,hy-s*.12,hx+s*.36,hy-s*.01);ctx.lineTo(hx+s*.34,hy+s*.03);ctx.lineTo(hx-s*.06,hy+s*.05);ctx.closePath();maFillLit(hx+s*.1,hy-s*.04,s*.2,C,'#8ab0ff',CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.01;ctx.stroke();
  ctx.globalCompositeOperation='lighter';maGlow(hx+s*.08,hy-s*.04,s*.07,'#c8e8ff',.8*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.ellipse(hx+s*.08,hy-s*.04,s*.03,s*.016,-.15,0,7);ctx.fill();
  ctx.strokeStyle='rgba(200,225,255,.8)';ctx.lineWidth=s*.008;ctx.beginPath();ctx.moveTo(hx+s*.3,hy+s*.02);ctx.bezierCurveTo(hx+s*.25,hy+s*.18,hx+s*.1,hy+s*.12+Math.sin(t*2)*s*.04,hx-s*.02,hy+s*.25+Math.sin(t*2.5)*s*.04);ctx.stroke();
  ctx.restore();});

// Astrael the Fallen Star: a being of starlight that fell from the heavens and now reigns over the crater fields.
// A tall serene figure in flowing robes of pale silver-violet light that dissolve into stardust below; six great wings
// of shining crystal shards fanned behind; a sharp-featured pale face with closed calm eyes that open to blazing gold
// when roused, framed by a radiant halo of golden spikes; one hand holds a small bright star; stars orbit it; it floats
// in a column of light, and spreads its wings with the star flaring and starlight raining when angry.
maLook('astrael',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*.35+Math.sin(t*1.1+ph)*s*.07,spread=angry?.5+.5*Math.sin(t*2+ph):.1+.05*Math.sin(t*1.3+ph),C='#e8e0ff',GO='#e8c050',op=ctx.globalCompositeOperation,glow=(.65+.35*Math.sin(t*(angry?5:1.6)+ph))*(angry?1.3:1);
  ctx.fillStyle='rgba(40,30,80,.25)';maE(0,0,s*.8,s*.16);ctx.fill();
  const cg=ctx.createLinearGradient(0,0,0,-s*2.2);cg.addColorStop(0,`rgba(255,250,220,${(.25*glow).toFixed(3)})`);cg.addColorStop(1,'rgba(255,250,220,0)');ctx.fillStyle=cg;ctx.beginPath();ctx.moveTo(-s*.4,0);ctx.lineTo(-s*.25,-s*2.2);ctx.lineTo(s*.25,-s*2.2);ctx.lineTo(s*.4,0);ctx.fill();
  ctx.save();ctx.translate(0,fy);
  // wings
  const wing=(k,i)=>{const side=k?1:-1,base=-Math.PI/2+side*(.55+i*.5+spread*(.15+i*.12)),a=base;const L=s*(1.35-i*.2);ctx.save();ctx.translate(k?s*.05:-s*.1,-s*1.4);ctx.rotate(a);ctx.globalAlpha=k?.75:.92;
    for(let j=0;j<5;j++){const u=j/4,len=L*(.55+u*.45),wd=s*.07;ctx.save();ctx.rotate((-.35+u*.5)*(k?-1:1));ctx.beginPath();ctx.moveTo(0,-wd*.4);ctx.lineTo(len*.85,-wd);ctx.lineTo(len,0);ctx.lineTo(len*.85,wd);ctx.lineTo(0,wd*.4);ctx.closePath();const g=ctx.createLinearGradient(0,0,len,0);g.addColorStop(0,'#d0c8f0');g.addColorStop(.7,'#f8f4ff');g.addColorStop(1,'#ffffff');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#8a80b8';ctx.lineWidth=s*.01;ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=s*.006;ctx.beginPath();ctx.moveTo(s*.05,0);ctx.lineTo(len*.9,0);ctx.stroke();ctx.restore();}
    ctx.globalAlpha=1;ctx.restore();};
  for(let i=0;i<3;i++)wing(1,i);
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*1.2,s*1.3,'#d8d0ff',.18*glow);ctx.globalCompositeOperation=op;
  for(let i=0;i<3;i++)wing(0,i);
  // halo
  const hx=s*.05,hy=-s*1.95;ctx.save();ctx.translate(hx-s*.05,hy-s*.02);ctx.rotate(t*.2);for(let i=0;i<12;i++){const a=i/12*6.283,l=s*(i%2?.38:.5);ctx.save();ctx.rotate(a);ctx.beginPath();ctx.moveTo(s*.2,-s*.025);ctx.lineTo(l,0);ctx.lineTo(s*.2,s*.025);ctx.closePath();ctx.fillStyle=GO;ctx.fill();ctx.restore();}ctx.restore();
  ctx.strokeStyle=GO;ctx.lineWidth=s*.03;ctx.beginPath();ctx.arc(hx-s*.05,hy-s*.02,s*.22,0,7);ctx.stroke();ctx.globalCompositeOperation='lighter';maGlow(hx-s*.05,hy-s*.02,s*.45,'#ffe080',.3*glow);ctx.globalCompositeOperation=op;
  // robe
  const B=new Path2D();B.moveTo(-s*.2,-s*1.6);B.quadraticCurveTo(-s*.42,-s*.9,-s*.42,-s*.15);for(let i=0;i<=8;i++){B.lineTo(-s*.42+i*s*.105,-s*(.1+(i%2)*.12)+Math.sin(t*2+i*1.3)*s*.04);}B.quadraticCurveTo(s*.4,-s*.9,s*.22,-s*1.6);B.closePath();
  maFillP(B,0,-s*1.0,s*.7,C,'#ffffff','#8a80b8');ctx.save();ctx.clip(B);const mg=ctx.createLinearGradient(0,-s*.6,0,0);mg.addColorStop(0,'rgba(232,224,255,0)');mg.addColorStop(1,'rgba(255,255,255,.75)');ctx.fillStyle=mg;ctx.fillRect(-s*.5,-s*.6,s,s*.6);
  ctx.strokeStyle='rgba(130,120,180,.4)';ctx.lineWidth=s*.02;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-s*.1+i*s*.05,-s*1.5);ctx.quadraticCurveTo(-s*.25+i*s*.12,-s*.8,-s*.35+i*s*.17,-s*.1);ctx.stroke();}
  ctx.strokeStyle=GO;ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(-s*.18,-s*1.45);ctx.quadraticCurveTo(s*.02,-s*1.3,s*.2,-s*1.45);ctx.stroke();ctx.fillStyle=GO;maE(s*.02,-s*1.33,s*.04,s*.05);ctx.fill();
  ctx.globalCompositeOperation='lighter';const R=seeded(206);for(let i=0;i<14;i++){ctx.fillStyle=`rgba(255,255,255,${(.4+.4*Math.sin(t*3+i)).toFixed(3)})`;maE(-s*.35+R()*s*.7,-s*1.4+R()*s*1.3,s*.01,s*.01);ctx.fill();}ctx.globalCompositeOperation=op;ctx.restore();ctx.strokeStyle='#8a80b8';ctx.lineWidth=s*.012;ctx.stroke(B);
  // stardust hem
  for(let i=0;i<8;i++){const k=((t*.5+i/8+ph*.1)%1);ctx.fillStyle=`rgba(240,236,255,${(.7*(1-k)).toFixed(3)})`;maE(-s*.4+i*s*.11+Math.sin(t+i)*s*.03,-s*.05+k*s*.25,s*.015,s*.015);ctx.fill();}
  // far arm
  ctx.save();ctx.translate(-s*.15,-s*1.5);ctx.rotate(.3);ctx.beginPath();ctx.moveTo(-s*.06,0);ctx.lineTo(s*.08,0);ctx.lineTo(s*.12,s*.5);ctx.lineTo(-s*.1,s*.5);ctx.closePath();maFillLit(0,s*.25,s*.2,'#c8c0e8','#ffffff','#6a6090');ctx.restore();
  // head
  ctx.beginPath();ctx.moveTo(hx-s*.13,hy-s*.02);ctx.quadraticCurveTo(hx-s*.12,hy-s*.19,hx+s*.03,hy-s*.19);ctx.quadraticCurveTo(hx+s*.16,hy-s*.18,hx+s*.16,hy-s*.03);ctx.quadraticCurveTo(hx+s*.15,hy+s*.1,hx+s*.06,hy+s*.15);ctx.quadraticCurveTo(hx-s*.1,hy+s*.12,hx-s*.13,hy-s*.02);ctx.closePath();maFillLit(hx+s*.02,hy-s*.04,s*.17,'#f4f0ff','#ffffff','#8a80b8');ctx.strokeStyle='#6a6090';ctx.lineWidth=s*.01;ctx.stroke();
  // hair of light
  ctx.fillStyle='rgba(255,250,230,.9)';ctx.beginPath();ctx.moveTo(hx-s*.13,hy-s*.05);ctx.quadraticCurveTo(hx-s*.05,hy-s*.25,hx+s*.12,hy-s*.15);ctx.quadraticCurveTo(hx-s*.02,hy-s*.12,hx-s*.06,hy+s*.05);ctx.quadraticCurveTo(hx-s*.2,hy+s*.35,hx-s*.25,hy+s*.4);ctx.quadraticCurveTo(hx-s*.2,hy+s*.1,hx-s*.13,hy-s*.05);ctx.fill();
  if(angry){for(const ex of [hx+s*.03,hx+s*.11]){ctx.globalCompositeOperation='lighter';maGlow(ex,hy-s*.03,s*.08,'#ffd040',.9*glow);ctx.globalCompositeOperation=op;ctx.fillStyle='#fff8c0';ctx.beginPath();ctx.ellipse(ex,hy-s*.03,s*.025,s*.013,0,0,7);ctx.fill();}}
  else{ctx.strokeStyle='#5a5080';ctx.lineWidth=s*.01;for(const ex of [hx+s*.03,hx+s*.11]){ctx.beginPath();ctx.arc(ex,hy-s*.04,s*.025,.3,2.8);ctx.stroke();}}
  ctx.strokeStyle='#8a80b8';ctx.lineWidth=s*.008;ctx.beginPath();ctx.moveTo(hx+s*.04,hy+s*.08);ctx.quadraticCurveTo(hx+s*.08,hy+s*.09,hx+s*.11,hy+s*.075);ctx.stroke();
  // near arm holding a star
  const ra=-.2-spread*1.0;ctx.save();ctx.translate(s*.2,-s*1.5);ctx.rotate(ra);ctx.beginPath();ctx.moveTo(-s*.06,0);ctx.lineTo(s*.08,0);ctx.lineTo(s*.14,s*.5);ctx.lineTo(-s*.06,s*.52);ctx.closePath();maFillLit(0,s*.25,s*.2,C,'#ffffff','#8a80b8');ctx.strokeStyle='#8a80b8';ctx.lineWidth=s*.01;ctx.stroke();ctx.restore();
  const sx=s*.2-Math.sin(ra)*s*.58,sy=-s*1.5+Math.cos(ra)*s*.58-s*.08,sr=s*(.1+(angry?.06:0));ctx.globalCompositeOperation='lighter';maGlow(sx,sy,sr*4,'#fff4c0',.6*glow);ctx.globalCompositeOperation=op;
  ctx.fillStyle='#ffffff';ctx.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283-Math.PI/2+t*.5,r=i%2?sr*.45:sr;ctx.lineTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r);}ctx.closePath();ctx.fill();ctx.strokeStyle='#ffe080';ctx.lineWidth=s*.01;ctx.stroke();
  ctx.restore();
  // orbiting stars
  for(let i=0;i<6;i++){const a=t*.7+i*1.047+ph,x=Math.cos(a)*s*1.0,y=fy-s*1.1+Math.sin(a)*s*.35,fr=Math.sin(a)>0,r=s*(fr?.05:.035);ctx.fillStyle=fr?'#ffffff':'rgba(220,215,255,.6)';ctx.beginPath();for(let j=0;j<8;j++){const b=j/8*6.283,rr=j%2?r*.4:r;ctx.lineTo(x+Math.cos(b)*rr,y+Math.sin(b)*rr);}ctx.closePath();ctx.fill();}
  if(angry){for(let i=0;i<8;i++){const k=((t*1.0+i/8)%1);ctx.fillStyle=`rgba(255,250,220,${(.9*(1-k)).toFixed(3)})`;maE(-s*.9+i*s*.25+Math.sin(i*3)*s*.05,-s*2.2+k*s*2.2,s*.015,s*.04);ctx.fill();}}});

/* =============== world bosses =============== */

// Thornmother: the monstrous mother-bloom at the heart of the woods. A colossal flower on a thick twisting stalk
// wrapped in thorny vines: a ring of huge rose-pink petals, veined and curling at the tips, around a green bulbous head
// that is all mouth, rows of thorn-teeth and two angry red eyes; broad serrated leaves at the base, a mound of knotted
// roots, and thorn-whips that writhe around it; pollen drifts from the petals; it sways, and lashes its vines with its
// maw gaping when angry.
maLook('thornmother',1.2,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,sway=Math.sin(t*1.2+ph)*.06+(angry?Math.sin(t*3)*.05:0),gape=angry?.6+.4*Math.abs(Math.sin(t*3)):.3+.1*Math.sin(t*1.5+ph),P='#e888b0',PL='#ffd0e0',PD='#7a2848',G='#3f7a2a',GL='#8ac860',GD='#0e2408',op=ctx.globalCompositeOperation;
  maGround(s*1.0);
  // vine whips (back)
  const whip=(i,far)=>{const a0=(i%2?-1:1)*(.6+i*.2),lash=angry?Math.sin(t*4+i*1.7):Math.sin(t*1.3+i*2)*.4;ctx.lineCap='round';const pts=[];const sg=i%2?-1:1;for(let j=0;j<=10;j++){const u=j/10;pts.push([sg*(s*.15+u*s*(.75+i*.05))+Math.sin(u*5+lash*1.5+i)*s*.12*u,-s*.12-Math.sin(u*Math.PI*.75)*s*(.75+i*.12)+Math.cos(u*6+lash+i)*s*.08*u]);}
    ctx.strokeStyle=GD;ctx.lineWidth=s*.07;ctx.beginPath();pts.forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.strokeStyle=far?'#2a5a1a':'#4a8a32';ctx.lineWidth=s*.045;ctx.stroke();
    ctx.fillStyle='#d8c890';for(let j=2;j<10;j+=2){const [x,y]=pts[j],[x1,y1]=pts[j+1],a=Math.atan2(y1-y,x1-x);ctx.save();ctx.translate(x,y);ctx.rotate(a-1.2);ctx.beginPath();ctx.moveTo(-s*.015,0);ctx.lineTo(0,-s*.06);ctx.lineTo(s*.015,0);ctx.fill();ctx.restore();}};
  for(const i of [1,3])whip(i,true);
  // roots
  for(let i=0;i<7;i++){const a=Math.PI+i/6*Math.PI;ctx.strokeStyle=GD;ctx.lineWidth=s*.08;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,-s*.08);ctx.quadraticCurveTo(Math.cos(a)*s*.35,-s*.12,Math.cos(a)*s*.7,s*.02+Math.sin(i)*s*.02);ctx.stroke();ctx.strokeStyle='#5a4a2a';ctx.lineWidth=s*.05;ctx.stroke();}
  maBody(0,-s*.1,s*.35,s*.14,'#4a3a22',{lite:'#8a7a52',edge:'#140e04',lw:s*.015});
  // leaves
  for(const [a,l,c] of [[-2.7,.6,'#3a7028'],[-.45,.6,'#4a8a32'],[-2.3,.45,'#5a9a3a'],[-.85,.48,'#4a8a32']]){maLeaf(0,-s*.18,s*l,s*.16,a+sway*.5,c);ctx.save();ctx.translate(0,-s*.18);ctx.rotate(a+sway*.5);ctx.strokeStyle='rgba(14,36,8,.6)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*l*.9,0);ctx.stroke();for(let k=1;k<6;k++){const x=s*l*k/6;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+s*.04,-s*.06);ctx.moveTo(x,0);ctx.lineTo(x+s*.04,s*.06);ctx.stroke();}ctx.restore();}
  ctx.save();ctx.translate(0,-s*.15);ctx.rotate(sway);
  // stalk
  ctx.strokeStyle=GD;ctx.lineWidth=s*.24;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-s*.12,-s*.3,s*.12,-s*.55,0,-s*.85);ctx.stroke();ctx.strokeStyle=G;ctx.lineWidth=s*.19;ctx.stroke();ctx.strokeStyle='rgba(140,200,96,.45)';ctx.lineWidth=s*.05;ctx.beginPath();ctx.moveTo(-s*.03,-s*.05);ctx.bezierCurveTo(-s*.15,-s*.3,s*.08,-s*.55,-s*.04,-s*.8);ctx.stroke();
  // vine spiral with thorns round the stalk
  ctx.strokeStyle='#2a5a1a';ctx.lineWidth=s*.035;ctx.beginPath();for(let j=0;j<=20;j++){const u=j/20,x=Math.sin(u*12)*s*.12+Math.sin(u*Math.PI*1.5)*s*.04,y=-u*s*.82;j?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();
  ctx.fillStyle='#d8c890';for(let j=1;j<20;j+=3){const u=j/20,x=Math.sin(u*12)*s*.12,y=-u*s*.82;ctx.beginPath();ctx.moveTo(x-s*.015,y);ctx.lineTo(x+(Math.cos(u*12)>0?s*.06:-s*.06),y-s*.03);ctx.lineTo(x+s*.015,y);ctx.fill();}
  // flower head
  const hx=0,hy=-s*1.25,pr=s*.62;
  for(let i=0;i<12;i++){const a=i/12*6.283+Math.sin(t*1.1+i)*.04,back=Math.sin(a)<-.2;if(!back)continue;}
  const petal=(i,n,r,rot,c,li,dk)=>{const a=i/n*6.283+rot+Math.sin(t*1.2+i*1.3+ph)*.05;ctx.save();ctx.translate(hx,hy);ctx.rotate(a);ctx.scale(1,.9);const Pp=new Path2D();Pp.moveTo(r*.25,0);Pp.bezierCurveTo(r*.4,-r*.32,r*.95,-r*.32,r*1.05,-r*.05);Pp.quadraticCurveTo(r*1.12,r*.02,r*1.02,r*.06);Pp.bezierCurveTo(r*.9,r*.3,r*.4,r*.3,r*.25,0);Pp.closePath();
    maFillP(Pp,r*.7,0,r*.5,c,li,dk);ctx.strokeStyle=dk;ctx.lineWidth=s*.012;ctx.stroke(Pp);ctx.strokeStyle=maC(dk,.35);ctx.lineWidth=s*.008;for(const k of [-1,0,1]){ctx.beginPath();ctx.moveTo(r*.3,0);ctx.quadraticCurveTo(r*.65,k*r*.12,r*.98,k*r*.08);ctx.stroke();}ctx.restore();};
  for(let i=0;i<10;i++)petal(i,10,pr,.3,'#c86890','#f0a0c0','#5a1838');
  for(let i=0;i<10;i++)petal(i,10,pr*.82,0,P,PL,PD);
  // head (maw)
  maBody(hx,hy,s*.36,s*.34,G,{lite:GL,edge:GD,lw:s*.02});
  ctx.fillStyle='rgba(20,50,10,.35)';for(let i=0;i<8;i++){const a=i/8*6.283;maE(hx+Math.cos(a)*s*.24,hy+Math.sin(a)*s*.22,s*.03,s*.02);ctx.fill();}
  const mh=s*(.06+gape*.14),my=hy+s*.1;ctx.fillStyle='#3a0a10';ctx.beginPath();ctx.ellipse(hx+s*.02,my,s*.24,mh,0,0,7);ctx.fill();ctx.fillStyle='rgba(200,40,60,.6)';maE(hx+s*.02,my+mh*.4,s*.12,mh*.35);ctx.fill();
  ctx.fillStyle='#f0e8c8';ctx.strokeStyle='#6a5a3a';ctx.lineWidth=s*.005;for(let i=0;i<9;i++){const x=hx-s*.18+i*s*.045,dy=Math.sqrt(Math.max(0,1-((x-hx-s*.02)/(s*.24))**2));ctx.beginPath();ctx.moveTo(x-s*.018,my-mh*dy);ctx.lineTo(x,my-mh*dy+s*.06);ctx.lineTo(x+s*.018,my-mh*dy);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(x-s*.018,my+mh*dy);ctx.lineTo(x+s*.005,my+mh*dy-s*.05);ctx.lineTo(x+s*.018,my+mh*dy);ctx.fill();ctx.stroke();}
  for(const k of [-1,1]){const ex=hx+k*s*.13+s*.02,ey=hy-s*.12;ctx.globalCompositeOperation='lighter';maGlow(ex,ey,s*.1,'#ff3a2a',.6);ctx.globalCompositeOperation=op;maEye(ex,ey,s*.055,'#e82a2a',t,{seed:ph+k,every:5,lid:G});ctx.strokeStyle=GD;ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(ex-s*.08*k*-1-s*.0,ey-s*.09+(k>0?0:0));ctx.moveTo(ex-k*s*.08,ey-s*.05);ctx.lineTo(ex+k*s*.07,ey-s*.11);ctx.stroke();}
  ctx.restore();
  for(const i of [0,2])whip(i,false);
  // pollen
  for(let i=0;i<8;i++){const k=((t*.3+i/8+ph*.1)%1);ctx.fillStyle=`rgba(255,240,140,${(.8*Math.sin(k*Math.PI)).toFixed(3)})`;maE(-s*.8+i*s*.22+Math.sin(k*5+i)*s*.1,-s*1.3-k*s*.8+Math.sin(i)*s*.2,s*.02,s*.02);ctx.fill();}});

// Dune Tyrant: the giant scorpion that rules the deep desert. A huge armoured scorpion in sun-bleached sandy chitin,
// darker banded plates down its back, the edges worn smooth by sandstorms; massive crushing pincers with serrated
// inner edges; eight jointed legs; a cluster of glossy red eyes on its head-shield; a long segmented tail arched high
// over its back ending in a swollen venom bulb with a hooked stinger that glows sickly green; sand streams off it as it
// moves; it scuttles, and when angry it snaps its claws and jabs the stinger, venom dripping.
maLook('dunetyrant',1.25,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*8:t*.8,C='#a8844a',CL='#e8d0a0',CD='#2a1a08',BD='#6a4a22',op=ctx.globalCompositeOperation,jab=angry?Math.max(0,Math.sin(t*2.2+ph))**3:0,snap=angry?Math.abs(Math.sin(t*5)):.15+.1*Math.sin(t*1.3+ph);
  maGround(s*1.3);
  const leg=(i,far)=>{const hx=-s*.35+i*s*.16,p=w+i*1.3+(far?Math.PI:0),sw=Math.sin(p)*s*.07*(mv?1:.2),l=Math.max(0,Math.cos(p))*s*.05*(mv?1:0),dir=i<2?-1:1,c=far?maS(C,-30):C,kx=hx+dir*s*.18+(far?-s*.04:0),ky=-s*.55,fx=hx+dir*s*.35+sw;
    ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=CD;ctx.lineWidth=s*.1;ctx.beginPath();ctx.moveTo(hx,-s*.32);ctx.lineTo(kx,ky-l);ctx.lineTo(fx,-l);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.07;ctx.stroke();ctx.strokeStyle=far?BD:'#c8a868';ctx.lineWidth=s*.02;ctx.beginPath();ctx.moveTo(kx-s*.02,ky-l-s*.01);ctx.lineTo((kx+fx)/2,(ky-l)/2-s*.01);ctx.stroke();maBody(kx,ky-l,s*.04,s*.04,c,{edge:CD,lw:s*.01});};
  for(let i=0;i<4;i++)leg(i,true);
  // far claw
  const claw=(far)=>{const k=far?1:0,c=far?maS(C,-30):C,ext=angry?.3+.2*Math.sin(t*3+k):Math.sin(t*1.2+ph+k)*.05;ctx.save();ctx.translate(s*.42-k*s*.08,-s*.4);ctx.rotate(-.25-ext*.4-k*.1);
    ctx.strokeStyle=CD;ctx.lineWidth=s*.12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.35,s*.05);ctx.lineTo(s*.55,-s*.15);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=s*.09;ctx.stroke();
    ctx.save();ctx.translate(s*.6,-s*.2);ctx.rotate(-.3);const H=new Path2D();H.moveTo(-s*.1,-s*.12);H.bezierCurveTo(s*.15,-s*.22,s*.45,-s*.12,s*.55,-s*.02);H.quadraticCurveTo(s*.3,-s*.02,s*.15,s*.02);H.quadraticCurveTo(s*.05,s*.14,-s*.1,s*.12);H.closePath();maFillP(H,s*.15,-s*.04,s*.3,c,far?c:CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.014;ctx.stroke(H);
    ctx.save();ctx.translate(s*.1,s*.04);ctx.rotate(snap*.45);const F=new Path2D();F.moveTo(0,-s*.02);F.quadraticCurveTo(s*.25,s*.08,s*.42,s*.02);F.quadraticCurveTo(s*.28,s*.12,0,s*.08);F.closePath();maFillP(F,s*.2,s*.04,s*.2,maS(c,-8),far?c:CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.012;ctx.stroke(F);ctx.restore();
    ctx.fillStyle=CD;for(let j=0;j<5;j++){ctx.beginPath();ctx.moveTo(s*(.18+j*.06),-s*.02);ctx.lineTo(s*(.2+j*.06),s*.02);ctx.lineTo(s*(.22+j*.06),-s*.02);ctx.fill();}ctx.restore();ctx.restore();};
  claw(true);
  // body plates
  const B=new Path2D();B.moveTo(-s*.78,-s*.42);B.bezierCurveTo(-s*.8,-s*.82,s*.2,-s*.86,s*.5,-s*.62);B.quadraticCurveTo(s*.62,-s*.42,s*.48,-s*.26);B.quadraticCurveTo(-s*.1,-s*.18,-s*.72,-s*.26);B.closePath();maFillP(B,-s*.1,-s*.5,s*.6,C,CL,CD);ctx.save();ctx.clip(B);
  ctx.strokeStyle='rgba(42,26,8,.55)';ctx.lineWidth=s*.02;for(let i=0;i<7;i++){const x=-s*.65+i*s*.15;ctx.beginPath();ctx.moveTo(x,-s*.86);ctx.quadraticCurveTo(x+s*.04,-s*.5,x,-s*.2);ctx.stroke();ctx.fillStyle='rgba(106,74,34,.35)';ctx.fillRect(x+s*.01,-s*.86,s*.05,s*.66);}
  ctx.fillStyle='rgba(255,245,220,.35)';maE(-s*.1,-s*.63,s*.45,s*.05);ctx.fill();ctx.restore();ctx.strokeStyle=CD;ctx.lineWidth=s*.02;ctx.stroke(B);
  // head shield
  ctx.beginPath();ctx.moveTo(s*.3,-s*.62);ctx.quadraticCurveTo(s*.6,-s*.65,s*.72,-s*.42);ctx.quadraticCurveTo(s*.6,-s*.28,s*.3,-s*.3);ctx.closePath();maFillLit(s*.5,-s*.48,s*.22,maS(C,5),CL,CD);ctx.strokeStyle=CD;ctx.lineWidth=s*.016;ctx.stroke();
  for(const [x,y,r] of [[s*.52,-s*.57,s*.03],[s*.58,-s*.55,s*.025],[s*.64,-s*.5,s*.02],[s*.46,-s*.58,s*.02],[s*.66,-s*.45,s*.016]]){const g=ctx.createRadialGradient(x-r*.3,y-r*.3,0,x,y,r);g.addColorStop(0,'#ff9a8a');g.addColorStop(.5,'#c81a1a');g.addColorStop(1,'#3a0404');ctx.fillStyle=g;maE(x,y,r,r);ctx.fill();ctx.fillStyle='rgba(255,255,255,.8)';maE(x-r*.3,y-r*.35,r*.25,r*.2);ctx.fill();}
  // tail
  const tp=[];const NT=7;for(let i=0;i<=NT;i++){const u=i/NT,a=Math.PI*(.05+u*1.05)-jab*u*.5+Math.sin(t*1.5+ph)*.04*u;tp.push([-s*.7-Math.sin(a)*s*.55*(1-u*.25)+jab*u*s*.6,-s*.45-(1-Math.cos(a))*s*.62-u*s*.15]);}
  for(let i=0;i<NT;i++){const [x0,y0]=tp[i],[x1,y1]=tp[i+1],r=s*(.15-i*.012);ctx.strokeStyle=CD;ctx.lineWidth=r*2.0;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.strokeStyle=C;ctx.lineWidth=r*1.75;ctx.stroke();maBody((x0+x1)/2,(y0+y1)/2,r,r*.95,i%2?C:maS(C,-8),{lite:CL,edge:CD,lw:s*.014});}
  const [sx,sy]=tp[NT],[px,py]=tp[NT-1],sa=Math.atan2(sy-py,sx-px);ctx.save();ctx.translate(sx,sy);ctx.rotate(sa);maBody(s*.06,0,s*.13,s*.1,'#c8a060',{lite:'#ffe8b0',edge:CD,lw:s*.015});
  ctx.beginPath();ctx.moveTo(s*.16,-s*.04);ctx.quadraticCurveTo(s*.32,-s*.02,s*.36,s*.12);ctx.quadraticCurveTo(s*.28,s*.04,s*.16,s*.04);ctx.closePath();ctx.fillStyle='#2a1a08';ctx.fill();ctx.restore();
  const tipx=sx+Math.cos(sa)*s*.34-Math.sin(sa)*s*.1,tipy=sy+Math.sin(sa)*s*.34+Math.cos(sa)*s*.1;ctx.globalCompositeOperation='lighter';maGlow(tipx,tipy,s*.12,'#8aff40',.6);maGlow(sx+Math.cos(sa)*s*.06,sy+Math.sin(sa)*s*.06,s*.15,'#8aff40',.2+jab*.4);ctx.globalCompositeOperation=op;
  const dk=((t*.7+ph)%1);if(angry||dk<.5){ctx.fillStyle='rgba(150,255,80,.85)';maE(tipx,tipy+dk*s*.3,s*.02,s*.03);ctx.fill();}
  ctx.restore&&0;
  for(let i=0;i<4;i++)leg(i,false);
  claw(false);
  if(mv)for(let i=0;i<5;i++){const k=((t*1.2+i/5)%1);ctx.fillStyle=`rgba(220,190,130,${(.45*(1-k)).toFixed(3)})`;maE(-s*.6-k*s*.5+i*s*.15,-s*.05-k*s*.25,s*(.04+k*.08),s*(.03+k*.05));ctx.fill();}});

// Rimeheart Colossus: an ancient giant of living glacier ice that guards the frozen wastes. A towering body of huge
// blocks of glacial ice, deep blue and translucent at the core and frosted white on every edge, packed snow in the
// joints; a great heart of pulsing pale-blue light inside its chest, shining through the ice; shoulders crowned with
// jagged icicle spires; a heavy block head with two cold glowing eyes and a frost-rimed brow; huge arms ending in
// fists of ice; a cold mist pours from it and snowflakes swirl round; it stomps slowly, and when angry the heart
// blazes and it raises both fists to smash.
maLook('rimeheart',1.25,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,w=mv?t*2.5:0,bob=mv?Math.abs(Math.sin(w))*s*.03:0,lift=angry?Math.max(0,Math.sin(t*1.8+ph)):0,op=ctx.globalCompositeOperation,pulse=(.6+.4*Math.sin(t*(angry?5:1.6)+ph))*(angry?1.3:1);
  ctx.globalCompositeOperation='lighter';maGlow(0,-s*1.2,s*1.4,'#8ad0ff',.1+.06*pulse);ctx.globalCompositeOperation=op;maGround(s*1.2);
  const ice=(pts,dark)=>{ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();let cx=0,cy=0;for(const [x,y] of pts){cx+=x;cy+=y;}cx/=pts.length;cy/=pts.length;let r=0;for(const [x,y] of pts)r=Math.max(r,Math.hypot(x-cx,y-cy));
    const g=ctx.createRadialGradient(cx+LX*r*.3,cy-r*.4,r*.05,cx,cy,r*1.1);g.addColorStop(0,dark?'#9ac8e8':'#e8f8ff');g.addColorStop(.45,dark?'#4a88b8':'#8fc8e8');g.addColorStop(1,dark?'#1a3a5a':'#3a78a8');ctx.fillStyle=g;ctx.fill();
    ctx.save();ctx.clip();ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=s*.01;const R=seeded(Math.round(cx*7+cy*13));for(let i=0;i<3;i++){const x0=cx+(R()-.5)*r,y0=cy+(R()-.5)*r;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+(R()-.5)*r*.8,y0+(R()-.5)*r*.8);ctx.stroke();}ctx.fillStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);ctx.lineTo(pts[1][0],pts[1][1]);ctx.lineTo((pts[1][0]+cx)/2,(pts[1][1]+cy)/2+s*.03);ctx.lineTo((pts[0][0]+cx)/2,(pts[0][1]+cy)/2+s*.03);ctx.fill();ctx.restore();
    ctx.strokeStyle='#e8f8ff';ctx.lineWidth=s*.02;ctx.stroke();ctx.strokeStyle='#1a3a5a';ctx.lineWidth=s*.008;ctx.stroke();};
  const blk=(x,y,rx,ry,dark,sk)=>{const k=sk||0;ice([[x-rx,y-ry*.7+k],[x-rx*.6,y-ry],[x+rx*.7,y-ry*.9],[x+rx,y-ry*.3],[x+rx*.85,y+ry],[x-rx*.8,y+ry*.9]],dark);};
  const leg=(x,p,far)=>{const sw=mv?Math.sin(w+p):0,l=mv?Math.max(0,Math.cos(w+p))*s*.06:0;blk(x+sw*s*.06,-s*.62,s*.22,s*.24,far);blk(x+sw*s*.1,-s*.26-l,s*.2,s*.22,far);blk(x+sw*s*.12+s*.06,-s*.06-l,s*.28,s*.08,far);};
  const arm=(far)=>{const k=far?1:0,sw=mv?Math.sin(w+(far?0:Math.PI))*.12:Math.sin(t*.8+ph+k)*.03;ctx.save();ctx.translate(s*(.62-k*1.2),-s*1.75-bob);ctx.rotate(.05+sw-lift*(2.6-k*.3));blk(0,s*.32,s*.2,s*.32,far);blk(s*.02,s*.82,s*.18,s*.28,far);blk(s*.04,s*1.2,s*.27,s*.22,far);
    ctx.fillStyle='rgba(255,255,255,.85)';maE(-s*.02,s*.58,s*.15,s*.04);ctx.fill();ctx.restore();};
  leg(-s*.38,Math.PI,true);arm(true);
  ctx.save();ctx.translate(0,-bob);
  // torso
  ice([[-s*.65,-s*1.95],[s*.62,-s*1.98],[s*.72,-s*1.35],[s*.5,-s*.85],[-s*.48,-s*.82],[-s*.72,-s*1.3]]);
  // heart
  const hx=s*.05,hy=-s*1.45,hr=s*.2*(1+.06*Math.sin(t*(angry?6:2)+ph));ctx.globalCompositeOperation='lighter';maGlow(hx,hy,s*.7,'#a8e0ff',.45*pulse);maGlow(hx,hy,s*.3,'#ffffff',.5*pulse);ctx.globalCompositeOperation=op;
  ctx.beginPath();ctx.moveTo(hx,hy+hr*.9);ctx.bezierCurveTo(hx-hr*1.3,hy+hr*.1,hx-hr*.9,hy-hr*.9,hx,hy-hr*.35);ctx.bezierCurveTo(hx+hr*.9,hy-hr*.9,hx+hr*1.3,hy+hr*.1,hx,hy+hr*.9);ctx.closePath();const hg=ctx.createRadialGradient(hx-hr*.2,hy-hr*.2,0,hx,hy,hr*1.1);hg.addColorStop(0,'#ffffff');hg.addColorStop(.5,'#b8ecff');hg.addColorStop(1,'#4ab0e8');ctx.fillStyle=hg;ctx.fill();ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=s*.012;ctx.stroke();
  ctx.strokeStyle='rgba(30,70,110,.4)';ctx.lineWidth=s*.012;ctx.beginPath();ctx.moveTo(-s*.6,-s*1.6);ctx.lineTo(-s*.3,-s*1.5);ctx.lineTo(-s*.2,-s*1.1);ctx.moveTo(s*.35,-s*1.9);ctx.lineTo(s*.3,-s*1.6);ctx.lineTo(s*.55,-s*1.3);ctx.stroke();
  blk(0,-s*.78,s*.48,s*.15,true);
  // snow in joints
  ctx.fillStyle='rgba(255,255,255,.9)';for(const [x,y,r] of [[-s*.45,-s*1.95,s*.2],[s*.45,-s*1.97,s*.18],[0,-s*.92,s*.3]]){maE(x,y,r,r*.25);ctx.fill();}
  // shoulder spires
  for(const [bx,sgn] of [[-s*.55,-1],[s*.55,1]])for(let i=0;i<4;i++){const h=s*(.3+((i*37)%4)*.08),x=bx+sgn*(i-1.5)*s*.09,a=sgn*(.15+i*.08);ctx.save();ctx.translate(x,-s*1.95);ctx.rotate(a);ctx.beginPath();ctx.moveTo(-s*.05,0);ctx.lineTo(0,-h);ctx.lineTo(s*.05,0);ctx.closePath();const g=ctx.createLinearGradient(-s*.05,0,s*.05,0);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#b8e0f8');g.addColorStop(1,'#5a98c8');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#2a5a88';ctx.lineWidth=s*.008;ctx.stroke();ctx.restore();}
  // head
  const ex0=s*.12,ey0=-s*2.2;ice([[ex0-s*.26,ey0-s*.1],[ex0-s*.18,ey0-s*.26],[ex0+s*.22,ey0-s*.25],[ex0+s*.3,ey0-s*.05],[ex0+s*.26,ey0+s*.2],[ex0-s*.22,ey0+s*.18]]);
  ctx.fillStyle='rgba(255,255,255,.95)';ctx.beginPath();ctx.moveTo(ex0-s*.2,ey0-s*.06);ctx.lineTo(ex0+s*.3,ey0-s*.08);ctx.lineTo(ex0+s*.28,ey0-s*.02);ctx.lineTo(ex0-s*.18,ey0-s*.0);ctx.fill();
  for(let i=0;i<5;i++){const x=ex0-s*.15+i*s*.1;ctx.beginPath();ctx.moveTo(x-s*.02,ey0-s*.01);ctx.lineTo(x,ey0+s*.05+(i%2)*s*.02);ctx.lineTo(x+s*.02,ey0-s*.01);ctx.fill();}
  ctx.fillStyle='#0a2a4a';ctx.fillRect(ex0-s*.1,ey0+s*.02,s*.32,s*.06);
  for(const ex of [ex0-s*.02,ex0+s*.15]){ctx.globalCompositeOperation='lighter';maGlow(ex,ey0+s*.05,s*.1,'#8ae0ff',.85*pulse);ctx.globalCompositeOperation=op;ctx.fillStyle='#e8fbff';maE(ex,ey0+s*.05,s*.035,s*.015);ctx.fill();}
  ctx.restore();
  leg(s*.35,0,false);arm(false);
  // mist and snowflakes
  for(let i=0;i<5;i++){const k=((t*.25+i/5+ph*.1)%1);ctx.fillStyle=`rgba(230,245,255,${(.3*(1-k)).toFixed(3)})`;maE(-s*.8+i*s*.4+k*s*.3,-s*.08-k*s*.15,s*(.15+k*.2),s*(.05+k*.04));ctx.fill();}
  ctx.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<10;i++){const a=t*.4+i*.628+ph,r=s*(1.0+Math.sin(i*1.7)*.3),x=Math.cos(a)*r,y=-s*1.3+Math.sin(a*1.3+i)*s*.9,f=s*.025;ctx.save();ctx.translate(x,y);ctx.rotate(t+i);ctx.fillRect(-f,-f*.15,f*2,f*.3);ctx.rotate(1.047);ctx.fillRect(-f,-f*.15,f*2,f*.3);ctx.rotate(1.047);ctx.fillRect(-f,-f*.15,f*2,f*.3);ctx.restore();}});
