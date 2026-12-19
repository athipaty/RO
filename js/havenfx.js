"use strict";
/* ================= Haven (แดนพักพิง) redrawn (v2.3.515, user request: "Improve effect แดนพักพิง") =================
   Casting: a soft beam of light comes down on the spot, a rune circle draws itself around it, eight big petals open
   like a lotus, a dome of light rises over the circle, and feathers and motes drift up. A warm chord with bells.
   While it lasts: a breathing glow on the ground, two rune rings turning opposite ways with leaf marks, a lotus sigil
   in the middle, a soft pulse every second (the heal tick), light motes rising, and a faint glass dome (brighter
   while its arrow veil of js/pvpward.js is up). Someone standing inside gets a little ring of light at their feet.
   Original drawing and sound, made for Sigilheart. Only the look changes: reach, heal and DEF stay the same. */
const HV={R:95,col:'#9fffc0',gold:'#ffe9a8'};
const hvA=(hex,al)=>typeof rgba==='function'?rgba(hex,Math.max(0,Math.min(1,al))):hex;
const hvN=n=>typeof fxN==='function'?fxN(n):n;

// one lotus petal pointing along angle an (screen space, ground squash applied by the caller)
function hvPetal(len,wid){ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(wid,-len*.45,0,-len);ctx.quadraticCurveTo(-wid,-len*.45,0,0);ctx.closePath();}
// a small leaf mark lying on the ground ellipse
function hvLeaf(x,y,an,s,col,al){ctx.save();ctx.translate(x,y);ctx.scale(1,.55);ctx.rotate(an);ctx.fillStyle=hvA(col,al);hvPetal(9*s,4*s);ctx.fill();ctx.restore();}
// a rune ring on the ground: dashed arcs and tick marks, turning
function hvRunes(x,y,r,rot,al,col){const rx=r*1.1,ry=r*.55;ctx.save();ctx.strokeStyle=hvA(col,al);ctx.lineWidth=1.6;
  for(let i=0;i<6;i++){const a0=rot+i*Math.PI/3,a1=a0+Math.PI/3*.62;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,a0,a1);ctx.stroke();}
  ctx.lineWidth=1.2;for(let i=0;i<12;i++){const a=rot*1.0+i*Math.PI/6+.25,cx=x+Math.cos(a)*rx,cy=y+Math.sin(a)*ry;
    ctx.beginPath();ctx.moveTo(cx-Math.cos(a)*5,cy-Math.sin(a)*2.8);ctx.lineTo(cx+Math.cos(a)*5,cy+Math.sin(a)*2.8);ctx.stroke();}
  ctx.restore();}
// the dome: an arch over the circle with a soft sheen
function hvDome(x,y,r,h,al,veil){if(al<=0)return;const rx=r*1.1,ry=r*.55;ctx.save();
  const g=ctx.createLinearGradient(x,y-h,x,y);g.addColorStop(0,hvA('#ffffff',.10*al*(veil?1.8:1)));g.addColorStop(.6,hvA(HV.col,.06*al*(veil?1.8:1)));g.addColorStop(1,hvA(HV.col,0));
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,rx,h,0,Math.PI,0);ctx.ellipse(x,y,rx,ry,0,0,Math.PI,false);ctx.closePath();ctx.fill();
  ctx.strokeStyle=hvA('#e8fff0',(veil?.55:.28)*al);ctx.lineWidth=veil?1.8:1.2;ctx.beginPath();ctx.ellipse(x,y,rx,h,0,Math.PI,0);ctx.stroke();
  // a sheen sliding over the dome
  const s=(now*.35)%1,sa=Math.PI+s*Math.PI;ctx.strokeStyle=hvA('#ffffff',(veil?.6:.35)*al*Math.sin(s*Math.PI));ctx.lineWidth=3;
  ctx.beginPath();ctx.ellipse(x,y,rx*.92,h*.92,0,Math.max(Math.PI,sa-.35),Math.min(Math.PI*2,sa+.35));ctx.stroke();
  // meridian lines
  ctx.strokeStyle=hvA('#e8fff0',.12*al*(veil?2:1));ctx.lineWidth=1;for(const k of [-.55,0,.55]){ctx.beginPath();ctx.ellipse(x,y,Math.abs(rx*k)||1,h,0,Math.PI,0);ctx.stroke();}
  ctx.restore();}

/* ---- the circle while it lasts (called by js/ground.js inside at(z.x,z.y)) ---- */
function hvDraw(z,fade){const x=z.x,y=z.y,R=HV.R,rx=R*1.1,ry=R*.55,br=.5+.5*Math.sin(now*2.2),rnd=seeded(Math.round(x*7+y*13)||1);
  const veil=typeof veilOn==='function'&&(()=>{try{return veilOn(z);}catch(e){return false;}})();
  ctx.save();ctx.globalAlpha=Math.max(0,fade);
  // breathing glow
  const g=ctx.createRadialGradient(x,y,2,x,y,rx);g.addColorStop(0,hvA('#f4fff6',.55+.12*br));g.addColorStop(.55,hvA(HV.col,.32+.08*br));g.addColorStop(1,hvA(HV.col,.12));
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fill();
  // rim: a bright line and a faint outer one
  ctx.strokeStyle=hvA('#ffffff',.85+.15*br);ctx.lineWidth=3.2;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.stroke();
  ctx.strokeStyle=hvA(HV.gold,.7);ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(x,y,rx+5,ry+2.8,0,0,7);ctx.stroke();
  // rune rings turning opposite ways
  hvRunes(x,y,R*.86,now*.35,.9,'#ffffff');hvRunes(x,y,R*.6,-now*.5,.85,HV.gold);
  // leaf marks swaying around the rim
  for(let i=0;i<8;i++){const a=i*Math.PI/4+now*.12,lx=x+Math.cos(a)*rx*.93,ly=y+Math.sin(a)*ry*.93;hvLeaf(lx,ly,a+Math.PI/2+Math.sin(now*2+i)*.25,1.2,'#5ad88a',.95);}
  // the lotus sigil in the middle
  ctx.save();ctx.translate(x,y);ctx.scale(1,.55);const ps=1+.06*br;
  for(let i=0;i<6;i++){ctx.save();ctx.rotate(i*Math.PI/3+now*.2);ctx.fillStyle=hvA('#f0fff4',.45+.15*br);ctx.strokeStyle=hvA(HV.gold,.9);ctx.lineWidth=1.2;hvPetal(26*ps,10*ps);ctx.fill();ctx.stroke();ctx.restore();}
  ctx.fillStyle=hvA('#ffffff',.6+.3*br);ctx.beginPath();ctx.arc(0,0,4,0,7);ctx.fill();ctx.restore();
  // heal pulse each second
  const p=(now%1);ctx.strokeStyle=hvA('#ffffff',.5*(1-p));ctx.lineWidth=2*(1-p)+.5;ctx.beginPath();ctx.ellipse(x,y,rx*(.15+p*.85),ry*(.15+p*.85),0,0,7);ctx.stroke();
  // motes and feathers rising
  for(let i=0;i<hvN(14);i++){const a=rnd()*6.28,d=Math.sqrt(rnd())*.9,sp=.35+rnd()*.35,q=(now*sp+rnd())%1,mx=x+Math.cos(a)*rx*d,my=y+Math.sin(a)*ry*d-q*60;
    const al=Math.sin(q*Math.PI);if(i%4===0){ctx.save();ctx.translate(mx+Math.sin(now*2+i)*4,my);ctx.rotate(Math.sin(now*1.5+i)*.6);ctx.fillStyle=hvA('#ffffff',.7*al);ctx.beginPath();ctx.ellipse(0,0,1.6,4.5,0,0,7);ctx.fill();ctx.restore();}
    else{ctx.fillStyle=hvA(i%3?'#e8fff0':HV.gold,.85*al);ctx.beginPath();ctx.arc(mx,my,1.3+((i*7)%3)*.4,0,7);ctx.fill();}}
  // thin light threads rising from the rim
  for(let i=0;i<6;i++){const a=i*Math.PI/3+now*.25,lx=x+Math.cos(a)*rx,ly=y+Math.sin(a)*ry,h=22+10*Math.sin(now*3+i);
    const lg=ctx.createLinearGradient(lx,ly,lx,ly-h);lg.addColorStop(0,hvA('#e8fff0',.45));lg.addColorStop(1,hvA('#e8fff0',0));ctx.strokeStyle=lg;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(lx,ly);ctx.lineTo(lx,ly-h);ctx.stroke();}
  // the dome
  hvDome(x,y,R,R*.95,.9,veil);
  ctx.restore();
  // a ring of light at the feet of anyone standing inside
  const feet=[];if(P&&!P.dead&&Math.hypot(P.x-x,P.y-y)<R)feet.push([P.x,P.y]);
  if(typeof NET!=='undefined'&&NET.others)for(const o of NET.others.values())if(o&&o.z===zoneId&&typeof o.rx==='number'&&Math.hypot(o.rx-x,o.ry-y)<R)feet.push([o.rx,o.ry]);
  for(const [fx0,fy0] of feet.slice(0,6)){const s=proj(fx0,fy0),c=proj(x,y),ox=x+(s.x-c.x),oy=y+(s.y-c.y);ctx.save();ctx.globalAlpha=Math.max(0,fade);
    ctx.strokeStyle=hvA('#f4fff0',.7+.25*br);ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(ox,oy,16,8,0,0,7);ctx.stroke();
    ctx.fillStyle=hvA(HV.col,.18);ctx.beginPath();ctx.ellipse(ox,oy,16,8,0,0,7);ctx.fill();
    for(let k=0;k<3;k++){const q=(now*.8+k/3)%1,a=k*2.1+now;ctx.fillStyle=hvA('#ffffff',.8*Math.sin(q*Math.PI));ctx.beginPath();ctx.arc(ox+Math.cos(a)*12,oy+Math.sin(a)*5-q*30,1.4,0,7);ctx.fill();}
    ctx.restore();}}

/* ---- the cast ---- */
const HV_DUR=1.9;
FXK.hvBloom=(f,a)=>{const x=f.x,y=f.y,R=HV.R,rx=R*1.1,ry=R*.55,T=a*HV_DUR,rnd=seeded(f.seed||977),out=T<HV_DUR-.4?1:(HV_DUR-T)/.4;
  // 1. the beam of light from the sky (0-0.7s)
  if(T<.75){const k=T<.22?T/.22:1-(T-.22)/.53,w=34*(T<.22?.5+T/.44:1-(T-.22)/.53*.7);
    const g=ctx.createLinearGradient(x,y-300,x,y);g.addColorStop(0,hvA('#ffffff',0));g.addColorStop(.5,hvA('#f4fff6',.45*k));g.addColorStop(1,hvA('#ffffff',.9*k));
    ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-w*.35,y-300);ctx.lineTo(x+w*.35,y-300);ctx.lineTo(x+w,y);ctx.lineTo(x-w,y);ctx.closePath();ctx.fill();
    ctx.fillStyle=hvA('#ffffff',.95*k);ctx.fillRect(x-1.5,y-300,3,300);}
  // 2. the touch-down flash and two shock rings (0.2s)
  if(T>.18&&T<.9){const q=(T-.18)/.72;ctx.fillStyle=hvA('#ffffff',.55*(1-q)*(1-q));ctx.beginPath();ctx.ellipse(x,y,rx*.5*(.4+q),ry*.5*(.4+q),0,0,7);ctx.fill();
    for(const [d,c] of [[0,'#ffffff'],[.12,HV.gold]]){const qq=Math.max(0,q-d)/(1-d);if(qq<=0)continue;ctx.strokeStyle=hvA(c,.9*(1-qq));ctx.lineWidth=4*(1-qq)+.5;ctx.beginPath();ctx.ellipse(x,y,rx*(.2+qq*.95),ry*(.2+qq*.95),0,0,7);ctx.stroke();}}
  // 3. the circle fills in and the rune ring draws itself (0.2-0.8s)
  const fill=Math.min(1,Math.max(0,(T-.2)/.5));
  if(fill>0){const g=ctx.createRadialGradient(x,y,2,x,y,rx*fill);g.addColorStop(0,hvA('#ffffff',.45*out));g.addColorStop(.6,hvA(HV.col,.28*out));g.addColorStop(1,hvA(HV.col,0));
    ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,rx*fill,ry*fill,0,0,7);ctx.fill();
    ctx.strokeStyle=hvA('#ffffff',.95*out);ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,-Math.PI/2,-Math.PI/2+Math.PI*2*fill);ctx.stroke();
    ctx.strokeStyle=hvA(HV.gold,.8*out);ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(x,y,rx*.6,ry*.6,0,Math.PI/2,Math.PI/2-Math.PI*2*fill,true);ctx.stroke();
    // twelve glyph points light up one after another
    for(let i=0;i<12;i++){const k=Math.min(1,Math.max(0,fill*12-i));if(k<=0)continue;const an=-Math.PI/2+i*Math.PI/6,gx=x+Math.cos(an)*rx,gy=y+Math.sin(an)*ry;
      ctx.fillStyle=hvA('#ffffff',out*k);ctx.beginPath();ctx.moveTo(gx,gy-5*k);ctx.lineTo(gx+3*k,gy);ctx.lineTo(gx,gy+5*k);ctx.lineTo(gx-3*k,gy);ctx.closePath();ctx.fill();
      ctx.fillStyle=hvA(HV.col,.35*out*k);ctx.beginPath();ctx.arc(gx,gy,8*k,0,7);ctx.fill();}}
  // 4. the lotus opens (0.3-1.2s) and settles into the sigil
  const op=Math.min(1,Math.max(0,(T-.3)/.6)),ease=1-Math.pow(1-op,3);
  if(op>0){ctx.save();ctx.translate(x,y);ctx.scale(1,.55);
    for(let ring=0;ring<2;ring++){const n=8,len=(ring?34:52)*(.3+ease*.7),wid=ring?12:18,lift=ring?0:Math.PI/8;
      for(let i=0;i<n;i++){ctx.save();ctx.rotate(i*Math.PI*2/n+lift+ease*.4*(ring?-1:1));
        const g=ctx.createLinearGradient(0,0,0,-len);g.addColorStop(0,hvA('#ffffff',.85*out));g.addColorStop(1,hvA(ring?'#ffd8e8':HV.col,.35*out));
        ctx.fillStyle=g;ctx.strokeStyle=hvA(ring?HV.gold:'#e8fff0',.8*out);ctx.lineWidth=1.3;hvPetal(len,wid*(.5+ease*.5));ctx.fill();ctx.stroke();ctx.restore();}}
    ctx.fillStyle=hvA('#ffffff',.95*out);ctx.beginPath();ctx.arc(0,0,6+3*Math.sin(T*8),0,7);ctx.fill();ctx.restore();}
  // 5. the dome rises (0.45-1.1s) and stays faint
  const dm=Math.min(1,Math.max(0,(T-.45)/.55));if(dm>0)hvDome(x,y,R,R*.95*(1-Math.pow(1-dm,2)),(dm<1?1.4:1.1)*out,true);
  // 6. feathers and motes drift up
  for(let i=0;i<hvN(22);i++){const st=.25+rnd()*.7,q=(T-st)/1.1,an=rnd()*6.28,d=Math.sqrt(rnd())*.95;if(q<0||q>1)continue;
    const mx=x+Math.cos(an)*rx*d+Math.sin(q*6+i)*6,my=y+Math.sin(an)*ry*d-q*(70+rnd()*50),al=Math.sin(q*Math.PI)*out;
    if(i%3===0){ctx.save();ctx.translate(mx,my);ctx.rotate(Math.sin(q*5+i)*.8);ctx.fillStyle=hvA('#ffffff',.85*al);ctx.beginPath();ctx.ellipse(0,0,2,6,0,0,7);ctx.fill();
      ctx.strokeStyle=hvA(HV.gold,.6*al);ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(0,6);ctx.stroke();ctx.restore();}
    else{ctx.fillStyle=hvA(i%2?'#e8fff0':HV.gold,al);ctx.beginPath();ctx.arc(mx,my,1.6,0,7);ctx.fill();}}};

function hvSound(){if(typeof fxSnd!=='function')return;
  fxSnd(t0=>{// light coming down: an airy sweep
    noise({ft:'bandpass',f:5200,f2:900,dur:.5,vol:.26,q:1.4,t:t0});
    tone({type:'sine',f:1760,f2:880,dur:.35,vol:.08,t:t0,send:true});
    // touch-down: a soft low bloom
    tone({type:'sine',f:130.8,dur:1.6,vol:.34,a:.04,t:t0+.2,lp:600});tone({type:'triangle',f:196,dur:1.4,vol:.12,a:.06,t:t0+.2,lp:1200});
    // the warm chord swelling (C major add 9)
    [[261.6,.15],[329.6,.12],[392,.11],[587.3,.08],[523.3,.08]].forEach(([f,v],i)=>tone({type:'triangle',f,dur:1.7,vol:v,a:.25,t:t0+.24+i*.04,send:true,lp:2600}));
    // bells as the petals open
    [1568,2093,2349,3136,2637,3520].forEach((f,i)=>{tone({type:'sine',f,dur:.6,vol:.075,t:t0+.42+i*.1,send:true});tone({type:'sine',f:f*2.01,dur:.25,vol:.02,t:t0+.42+i*.1});});
    // a shimmer as the dome rises
    noise({ft:'highpass',f:6000,f2:9000,dur:1,vol:.07,t:t0+.5});});}

// wire it in: the placing burst and sound of js/groundfx.js give way to these
if(typeof GF_ZONE!=='undefined')GF_ZONE.haven=(l,x,y)=>{fxF({k:'hvBloom',x,y,dur:HV_DUR,seed:(Math.random()*1e6)|0});hvSound();};
