/* Forge drops, redrawn (look only: timing, damage and sounds are unchanged).
   - Anvil Drop: a shaded steel anvil (lit top face, rounded waist, horn, hardy hole, rim light) that falls with a slight
     tilt, motion-blur ghosts and a target ring, glows hot at the base, squashes on impact, bounces, wobbles, then sinks
     into the ground instead of fading out as a flat grey block.
   - Meteor Hammer: a white-hot hammer with a bevelled head, glowing rune bands, a wrapped wooden handle, a tapered fiery
     tail with embers, a spin on the way down, a squash on impact, then it cools and sinks into the crater.
   FGD_ON=false brings back the old drawing. */
let FGD_ON=true;
const FGD_OLD={drop:FXK.fgDrop,ham:FXK.fmHammer};

// ---- the anvil: origin at the middle of its foot, horn to the right; heat 0..1 glows the lower part ----
function fgdAnvil(x,y,s,al,o){o=o||{};const sx=s*(o.sx||1),sy=s*(o.sy||1);ctx.save();ctx.translate(x,y);if(o.ang)ctx.rotate(o.ang);ctx.scale(sx,sy);ctx.globalAlpha*=al;
  const ol='rgba(30,32,40,.55)';ctx.lineJoin='round';ctx.lineWidth=.8/s;ctx.strokeStyle=ol;
  // foot
  let g=ctx.createLinearGradient(0,-6,0,0);g.addColorStop(0,'#6a707c');g.addColorStop(1,'#2e3138');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(-14,0);ctx.lineTo(14,0);ctx.lineTo(10,-5);ctx.lineTo(-10,-5);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(200,206,216,.35)';ctx.fillRect(-9.5,-5,19,.9);
  // waist (rounded: dark at the sides, lit in the middle)
  g=ctx.createLinearGradient(-8,0,8,0);g.addColorStop(0,'#33363e');g.addColorStop(.35,'#8a909c');g.addColorStop(.55,'#a8aeb8');g.addColorStop(1,'#3a3d46');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(-9,-5);ctx.quadraticCurveTo(-5.5,-8.5,-7,-12.5);ctx.lineTo(7,-12.5);ctx.quadraticCurveTo(5.5,-8.5,9,-5);ctx.closePath();ctx.fill();ctx.stroke();
  // body + horn (front face)
  g=ctx.createLinearGradient(0,-20,0,-12);g.addColorStop(0,'#9ca2ae');g.addColorStop(.45,'#6c727e');g.addColorStop(1,'#41454e');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(-21,-18.5);ctx.lineTo(12,-18.5);ctx.bezierCurveTo(19,-18.5,25,-17,30,-14.2);ctx.bezierCurveTo(24,-13.6,17,-13,11,-12);ctx.lineTo(-18,-12);ctx.lineTo(-21,-14.5);ctx.closePath();ctx.fill();ctx.stroke();
  // underside shade of the horn and heel
  ctx.fillStyle='rgba(20,22,28,.35)';ctx.beginPath();ctx.moveTo(11,-12);ctx.bezierCurveTo(17,-13,24,-13.6,30,-14.2);ctx.bezierCurveTo(24,-14.4,17,-14.2,11,-13.6);ctx.closePath();ctx.fill();
  ctx.fillRect(-18,-13.4,29,1.4);
  // top face (seen a little from above), with a hardy hole and a moving glint
  g=ctx.createLinearGradient(0,-22,0,-18.5);g.addColorStop(0,'#eef2f8');g.addColorStop(1,'#b4bac6');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(-21,-18.5);ctx.lineTo(-19,-21.5);ctx.lineTo(13,-21.5);ctx.bezierCurveTo(20,-21.2,26,-18.5,30,-14.2);ctx.bezierCurveTo(25,-17,19,-18.5,12,-18.5);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(40,42,50,.7)';ctx.fillRect(-15,-20.8,3,1.6);ctx.beginPath();ctx.arc(-9,-20,.8,0,7);ctx.fill();
  if(o.glint!=null){const gx=-22+o.glint*54;ctx.save();ctx.beginPath();ctx.moveTo(-21,-18.5);ctx.lineTo(-19,-21.5);ctx.lineTo(13,-21.5);ctx.bezierCurveTo(20,-21.2,26,-18.5,30,-14.2);ctx.lineTo(12,-18.5);ctx.closePath();ctx.clip();
    g=ctx.createLinearGradient(gx-5,0,gx+5,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(gx-6,-23,12,10);ctx.restore();}
  // bevel and rim light
  ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=.7/s;ctx.beginPath();ctx.moveTo(-20.5,-18.3);ctx.lineTo(12,-18.3);ctx.bezierCurveTo(19,-18.3,25,-16.8,29.4,-14.3);ctx.stroke();
  ctx.strokeStyle='rgba(255,214,150,.6)';ctx.lineWidth=.9/s;ctx.beginPath();ctx.moveTo(29.6,-14.6);ctx.bezierCurveTo(24,-13.8,17,-13.2,11.5,-12.3);ctx.moveTo(8.6,-5.4);ctx.quadraticCurveTo(5.6,-8.5,7,-12.2);ctx.stroke();
  // heat: the lower part glows from orange to white
  const h=o.heat||0;if(h>.02){ctx.save();ctx.globalCompositeOperation='lighter';g=ctx.createLinearGradient(0,0,0,-20);g.addColorStop(0,'rgba(255,220,150,'+(.9*h)+')');g.addColorStop(.35,'rgba(255,120,40,'+(.65*h)+')');g.addColorStop(1,'rgba(255,80,20,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-14,0);ctx.lineTo(14,0);ctx.lineTo(9,-5);ctx.quadraticCurveTo(5.5,-8.5,7,-12.5);ctx.lineTo(11,-12);ctx.bezierCurveTo(17,-13,24,-13.6,30,-14.2);ctx.lineTo(12,-18.5);ctx.lineTo(-21,-18.5);ctx.lineTo(-21,-14.5);ctx.lineTo(-18,-12);ctx.lineTo(-7,-12.5);ctx.quadraticCurveTo(-5.5,-8.5,-9,-5);ctx.closePath();ctx.fill();ctx.restore();}
  ctx.restore();}

const FGD_S=1.35;
FXK.fgDrop=(f,a)=>{if(!FGD_ON)return FGD_OLD.drop(f,a);const hit=.28,T=f.dur||.9,lite=!!window.LITE;
  if(a<hit){const k=a/hit,e=k*k,y=f.y-240*(1-e),ang=-.32*(1-e)+Math.sin(k*9)*.04*(1-k);
    // target ring closing in + shadow growing
    ctx.strokeStyle=rgba('#ffb060',.25+.5*k);ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(f.x,f.y,44-26*k,(44-26*k)*.42,0,0,7);ctx.stroke();
    const sr=8+k*26;let g=ctx.createRadialGradient(f.x,f.y,1,f.x,f.y,sr);g.addColorStop(0,rgba('#000000',.2+k*.35));g.addColorStop(1,rgba('#000000',0));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y,sr,sr*.45,0,0,7);ctx.fill();
    // speed lines: taper upward from the anvil
    ctx.lineCap='round';for(const [dx,l,w] of [[-16,.8,1.4],[-6,1,2],[5,.9,1.6],[16,.7,1.2],[24,.55,1]]){const y0=y-30,y1=y0-70*k*l;g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,rgba('#f4f6fa',.55));g.addColorStop(1,rgba('#f4f6fa',0));
      ctx.strokeStyle=g;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(f.x+dx,y0);ctx.lineTo(f.x+dx,y1);ctx.stroke();}ctx.lineCap='butt';
    // motion-blur ghosts above it
    if(!lite)for(let i=3;i>=1;i--){const kk=Math.max(0,k-i*.07),yy=f.y-240*(1-kk*kk);fgdAnvil(f.x,yy,FGD_S,.12/i+.04,{ang,sy:1+.12*k});}
    fgdAnvil(f.x,y,FGD_S,1,{ang,sy:1+.1*k,sx:1-.04*k,heat:e*.45,glint:k});return;}
  const t=(a-hit)/(1-hit),ts=t*(T*(1-hit));
  // squash -> stretch -> settle, a small hop and a wobble
  let sy=1,b=0;if(ts<.05)sy=1-.26*(ts/.05);else if(ts<.13)sy=.74+.36*((ts-.05)/.08);else if(ts<.24)sy=1.1-.1*((ts-.13)/.11);
  const sxx=1+(1-sy)*.9;if(ts>.07&&ts<.25)b=Math.sin((ts-.07)/.18*Math.PI)*7;const ang=ts>.2?Math.sin((ts-.2)*26)*.07*Math.max(0,1-(ts-.2)/.3):0;
  const heat=Math.max(0,1-ts/.42),sink=t>.55?(t-.55)/.45*22:0,al=t<.75?1:Math.max(0,(1-t)/.25*.7+.3*(1-t)/.25);
  // a dark dent under it
  let g=ctx.createRadialGradient(f.x,f.y,2,f.x,f.y,30);g.addColorStop(0,rgba('#1a120c',.5*(1-t*.6)));g.addColorStop(1,rgba('#1a120c',0));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y+1,30,12,0,0,7);ctx.fill();
  ctx.save();if(sink>0){ctx.beginPath();ctx.rect(f.x-120,f.y-300,240,300+1);ctx.clip();}
  fgdAnvil(f.x,f.y-b+sink,FGD_S,al,{sy,sx:sxx,ang,heat,glint:ts<.3?.3+ts*2:null});ctx.restore();
  if(sink>0){ctx.strokeStyle=rgba('#2a1c12',.6*al);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x+4,f.y,26,6,0,Math.PI*.05,Math.PI*.95);ctx.stroke();}
  // impact flash: a soft burst and short rays
  if(ts<.2){const fl=1-ts/.2;g=ctx.createRadialGradient(f.x,f.y-6,2,f.x,f.y-6,30+ts*240);g.addColorStop(0,rgba('#fffbe8',.95*fl));g.addColorStop(.4,rgba('#ffd080',.5*fl));g.addColorStop(1,rgba('#ff9040',0));
    ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y-6,30+ts*240,(30+ts*240)*.5,0,0,7);ctx.fill();
    ctx.strokeStyle=rgba('#fff6d8',fl);ctx.lineCap='round';ctx.lineWidth=2.4*fl+.4;ctx.beginPath();for(let i=0;i<7;i++){const an=Math.PI+i/6*Math.PI,r0=18+ts*120,r1=r0+16*fl;
      ctx.moveTo(f.x+Math.cos(an)*r0,f.y-6+Math.sin(an)*r0*.6);ctx.lineTo(f.x+Math.cos(an)*r1,f.y-6+Math.sin(an)*r1*.6);}ctx.stroke();ctx.lineCap='butt';}};

// ---- Meteor Hammer ----
function fgdHammer(x,y,ang,al,o){o=o||{};ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(1.25*(o.sx||1),1.25*(o.sy||1));ctx.globalAlpha*=al;const hot=o.hot==null?1:o.hot;
  if(!window.LITE&&hot>.1){ctx.shadowColor='rgba(154,232,255,'+(.9*hot)+')';ctx.shadowBlur=20*hot;}
  // handle: turned wood with a leather wrap and an iron cap
  let g=ctx.createLinearGradient(-3.5,0,3.5,0);g.addColorStop(0,'#6a4224');g.addColorStop(.45,'#d8a868');g.addColorStop(1,'#704626');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(-2.6,-8);ctx.lineTo(-3.4,-48);ctx.lineTo(3.4,-48);ctx.lineTo(2.6,-8);ctx.closePath();ctx.fill();ctx.shadowBlur=0;
  ctx.strokeStyle='rgba(60,36,18,.6)';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(-.6,-12);ctx.lineTo(-1,-44);ctx.stroke();
  ctx.fillStyle='#4a2e1c';for(let i=0;i<4;i++){ctx.save();ctx.translate(0,-38+i*3.2);ctx.rotate(.25);ctx.fillRect(-4,-1,8,1.8);ctx.restore();}
  g=ctx.createLinearGradient(-4,0,4,0);g.addColorStop(0,'#3a3d46');g.addColorStop(.5,'#b8bec8');g.addColorStop(1,'#3a3d46');ctx.fillStyle=g;ctx.fillRect(-4,-51,8,3.4);
  // head: bevelled block, white-hot in the middle cooling to steel at the edges, glowing rune bands near the faces
  const col=(c1,c2)=>hot>.5?c1:c2;
  g=ctx.createLinearGradient(0,-11,0,11);g.addColorStop(0,col('#ffffff','#e4e8ee'));g.addColorStop(.45,col('#fff6dc','#a8aeb8'));g.addColorStop(.8,col('#ffc070','#6a707c'));g.addColorStop(1,col('#ff8a3a','#41454e'));ctx.fillStyle=g;
  if(!window.LITE&&hot>.1){ctx.shadowColor='rgba(255,170,90,'+(.8*hot)+')';ctx.shadowBlur=16*hot;}
  ctx.beginPath();ctx.moveTo(-18,-11);ctx.lineTo(18,-11);ctx.lineTo(21,-8);ctx.lineTo(21,8);ctx.lineTo(18,11);ctx.lineTo(-18,11);ctx.lineTo(-21,8);ctx.lineTo(-21,-8);ctx.closePath();ctx.fill();ctx.shadowBlur=0;
  ctx.strokeStyle=hot>.5?'rgba(220,120,50,.55)':'rgba(30,32,40,.55)';ctx.lineWidth=.8;ctx.stroke();
  // faces (striking ends) a shade darker, with a bright bevel
  ctx.fillStyle=hot>.5?'rgba(255,190,120,.45)':'rgba(40,44,52,.35)';ctx.fillRect(-21,-8,3,16);ctx.fillRect(18,-8,3,16);
  ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-17.5,-10.2);ctx.lineTo(17.5,-10.2);ctx.stroke();
  // rune bands
  const rb=.55+.45*hot;ctx.fillStyle='rgba(154,232,255,'+rb+')';ctx.fillRect(-15,-11,3.2,22);ctx.fillRect(11.8,-11,3.2,22);
  ctx.fillStyle='rgba(235,252,255,'+rb+')';ctx.fillRect(-14.2,-11,1,22);ctx.fillRect(12.6,-11,1,22);
  // a hot shimmer across the head
  if(hot>.3&&o.glint!=null){const gx=-22+o.glint*44;g=ctx.createLinearGradient(gx-4,0,gx+4,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(Math.max(-21,gx-4),-11,8,22);}
  ctx.restore();}

FXK.fmHammer=(f,a)=>{if(!FGD_ON)return FGD_OLD.ham(f,a);const h=f.h||14,hit=.12,T=f.dur||1,top={x:f.x+90,y:f.y-260},lite=!!window.LITE,hy=f.y-h*.6;
  if(a<hit){const k=a/hit,e=k*k,x=top.x+(f.x-top.x)*e,y=top.y+(hy-top.y)*e,ang=-1.5+k*1.2,dx=f.x-top.x,dy=hy-top.y,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L;
    // a tapered fiery tail: wide and white at the hammer, thin and orange far behind
    const e0=Math.max(0,k-.45)**2,tx=top.x+dx*e0,ty=top.y+dy*e0;
    let g=ctx.createLinearGradient(tx,ty,x,y);g.addColorStop(0,rgba('#ff6a2a',0));g.addColorStop(.6,rgba('#ffb060',.7));g.addColorStop(1,rgba('#fffaf0',.95));ctx.fillStyle=g;
    ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(x+nx*13,y+ny*13);ctx.quadraticCurveTo(x+dx/L*10,y+dy/L*10,x-nx*13,y-ny*13);ctx.closePath();ctx.fill();
    g=ctx.createLinearGradient(tx,ty,x,y);g.addColorStop(0,rgba('#9ae8ff',0));g.addColorStop(1,rgba('#e8faff',.9));ctx.fillStyle=g;
    ctx.beginPath();ctx.moveTo(tx+(x-tx)*.3,ty+(y-ty)*.3);ctx.lineTo(x+nx*5,y+ny*5);ctx.lineTo(x-nx*5,y-ny*5);ctx.closePath();ctx.fill();
    // embers peeling off the tail
    const rnd2=seeded(f.seed||812);for(let i=0;i<fxN(14);i++){const p=rnd2(),q=k-p*.5;if(q<0)continue;const qq=q*q,px=top.x+dx*qq+nx*(rnd2()-.5)*26+(k-q)*20,py=top.y+dy*qq+ny*(rnd2()-.5)*26+(k-q)*(k-q)*80;
      ctx.fillStyle=rgba(i%3?'#ffc060':'#fff4d0',Math.max(0,1-(k-q)*2.4));ctx.beginPath();ctx.arc(px,py,1+rnd2()*1.6,0,7);ctx.fill();}
    // the target glow on the ground
    g=ctx.createRadialGradient(f.x,f.y,1,f.x,f.y,20+k*20);g.addColorStop(0,rgba('#ffe8c0',.25+.4*k));g.addColorStop(1,rgba('#ff8a3a',0));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y,20+k*20,(20+k*20)*.42,0,0,7);ctx.fill();
    if(!lite)for(let i=2;i>=1;i--){const kk=Math.max(0,k-i*.12),ee=kk*kk;fgdHammer(top.x+dx*ee,top.y+dy*ee,-1.5+kk*1.2,.18/i,{hot:1});}
    fgdHammer(x,y,ang,1,{hot:1,sy:1+.12*k,glint:k});return;}
  const k=(a-hit)/(1-hit),ts=k*T*(1-hit),al=1-k,rnd2=seeded(f.seed||811);
  // the hammer: squashes into the ground, rocks, cools from white to steel and sinks into the crater
  if(k<.55){let sy=1;if(ts<.04)sy=1-.24*(ts/.04);else if(ts<.12)sy=.76+.3*((ts-.04)/.08);else if(ts<.2)sy=1.06-.06*((ts-.12)/.08);
    const sxx=1+(1-sy)*.8,rock=ts>.1?Math.sin((ts-.1)*22)*.08*Math.max(0,1-(ts-.1)/.3):0,sink=k>.25?(k-.25)/.3*26:0,hot=Math.max(0,1-k/.45);
    ctx.save();ctx.beginPath();ctx.rect(f.x-160,f.y-400,320,400+h*.2);ctx.clip();fgdHammer(f.x,hy+sink,-.3+rock,k<.4?1:(.55-k)/.15,{hot,sx:sxx,sy,glint:ts<.2?ts*5:null});ctx.restore();}
  if(k<.18){const fl=1-k/.18;let g=ctx.createRadialGradient(f.x,f.y-h*.5,2,f.x,f.y-h*.5,16+k*200);g.addColorStop(0,rgba('#ffffff',.95*fl));g.addColorStop(.5,rgba('#e8faff',.6*fl));g.addColorStop(1,rgba('#9ae8ff',0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,f.y-h*.5,16+k*200,0,7);ctx.fill();}
  ctx.strokeStyle=rgba('#ff9a4a',.95*al);ctx.lineWidth=5*al;ctx.beginPath();ctx.ellipse(f.x,f.y,16+k*80,(16+k*80)*.42,0,0,7);ctx.stroke();
  ctx.strokeStyle=rgba('#e8faff',.9*al);ctx.lineWidth=3*al;ctx.beginPath();ctx.ellipse(f.x,f.y,10+k*55,(10+k*55)*.42,0,0,7);ctx.stroke();
  ctx.lineCap='round';for(let i=0;i<fxN(18);i++){const an=-Math.PI*rnd2(),sp=60+rnd2()*120,x=f.x+Math.cos(an)*sp*k,y=f.y-h*.5+Math.sin(an)*sp*k*.8+k*k*90;ctx.strokeStyle=rgba(i%2?'#ffd27a':'#e8faff',al);ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-Math.cos(an)*8,y-Math.sin(an)*8+4*k);ctx.stroke();}ctx.lineCap='butt';
  const g=ctx.createRadialGradient(f.x,f.y,2,f.x,f.y,60);g.addColorStop(0,rgba('#ffd0a0',.6*al));g.addColorStop(1,rgba('#ff8a3a',0));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y,60,26,0,0,7);ctx.fill();};

// ---- Forge Fire: lower, softer flames (about half the old height), layered colour that fades at the tips, curling, flickering ----
const FGD_OLDF={fl:FXK.fgFlames,forge:FXK.fg2Forge};
function fgdFlame(x,y,h,w,ph,al){if(h<1||al<=0)return;const sw=Math.sin(ph)*w*.55,sw2=Math.sin(ph*1.7+1)*w*.3;
  const lay=(hh,ww,c0,c1,c2,aa)=>{const g=ctx.createLinearGradient(0,y,0,y-hh);g.addColorStop(0,rgba(c0,aa));g.addColorStop(.55,rgba(c1,aa*.85));g.addColorStop(1,rgba(c2,0));ctx.fillStyle=g;
    ctx.beginPath();ctx.moveTo(x-ww,y);ctx.bezierCurveTo(x-ww*1.05,y-hh*.35,x-ww*.4+sw2,y-hh*.7,x+sw,y-hh);ctx.bezierCurveTo(x+ww*.4+sw2,y-hh*.7,x+ww*1.05,y-hh*.35,x+ww,y);
    ctx.quadraticCurveTo(x,y+ww*.35,x-ww,y);ctx.fill();};
  lay(h,w,'#ff5a14','#ff7a22','#c02a08',.85*al);lay(h*.72,w*.66,'#ffb040','#ffcc5a','#ff8a2a',.9*al);lay(h*.4,w*.34,'#fffbe0','#ffeaa0','#ffd070',.95*al);
  // a small flicker breaking off the tip
  const fk=(ph*.37)%1;if(fk<.5){const fy=y-h-fk*h*.5,fs=w*.28*(1-fk*2);ctx.fillStyle=rgba('#ffb040',.7*al*(1-fk*2));ctx.beginPath();ctx.ellipse(x+sw*1.2,fy,fs,fs*1.5,0,0,7);ctx.fill();}}
FXK.fgFlames=(f,a)=>{if(!FGD_ON)return FGD_OLDF.fl(f,a);const al=Math.sin(Math.PI*a),n=fxN(8);
  for(let i=0;i<n;i++){const an=i/n*6.283+a*2,x=f.x+Math.cos(an)*30,y=f.y+Math.sin(an)*10,fr=Math.abs(Math.cos(an))<.8,hh=(15+5*Math.sin(a*25+i*1.7))*al*(fr?.45:1);
    fgdFlame(x,y,hh,5.5,now*11+i*2.1,(fr?.5:.9)*al);}};
FXK.fg2Forge=(f,a)=>{if(!FGD_ON)return FGD_OLDF.forge(f,a);const al=a<.12?a/.12:a>.65?(1-a)/.35:1;fg2Sigil(f.x,f.y,70,now*.9,.85*al,'#ffa040');fg2Glow(f.x,f.y-4,64,.24*al,'#ff7a1a');
  const rise=Math.sin(Math.min(1,a*2.5)*Math.PI*.5)*(1-a*.35);
  for(let i=0;i<12;i++){const an=i/12*6.283,fr=Math.abs(Math.cos(an))<.8,x=f.x+Math.cos(an)*38,y=f.y+Math.sin(an)*13,h=(fr?7+((i*17)%4):20+((i*17)%8))*rise*(1+.12*Math.sin(now*13+i*1.9));
    fgdFlame(x,y,h,fr?5:6.5,now*9+i*1.3,(fr?.5:.9)*al);}
  // embers drifting up from the ring
  const r=seeded(f.seed||933);for(let i=0;i<fxN(10);i++){const an=r()*6.283,q=(a*1.8+r())%1,x=f.x+Math.cos(an)*(30+r()*12)+Math.sin(now*4+i)*3,y=f.y+Math.sin(an)*12-q*(26+r()*14);
    ctx.fillStyle=rgba(i%3?'#ffb040':'#fff0b0',al*(1-q));ctx.beginPath();ctx.arc(x,y,1+r()*.9,0,7);ctx.fill();}
  fg2Ring(f.x,f.y,a/.5,150,'#ffb060',6);};

// ---- Hammer Quake: a heavy rune maul (iron head with bevels and bands, a carved rune that glows, wrapped haft) ----
// It falls tilted with blur, squashes into the ground, the rune flares, then it sinks. The old cracks, rings and debris stay.
const FGD_OLDQ=FXK.rs2Quake;
function fgdMaul(x,y,s,al,o){o=o||{};ctx.save();ctx.translate(x,y);if(o.ang)ctx.rotate(o.ang);ctx.scale(s*(o.sx||1),s*(o.sy||1));ctx.globalAlpha*=al;const glow=o.glow||0;
  ctx.lineJoin='round';
  // haft: wood with grain, a leather wrap near the top and an iron pommel
  let g=ctx.createLinearGradient(-3,0,3,0);g.addColorStop(0,'#4a2a14');g.addColorStop(.45,'#a8743c');g.addColorStop(1,'#4e2c16');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(-2.4,-12);ctx.lineTo(-3,-76);ctx.lineTo(3,-76);ctx.lineTo(2.4,-12);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(40,22,10,.5)';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(-.5,-16);ctx.lineTo(-.9,-70);ctx.moveTo(1,-20);ctx.lineTo(1.2,-60);ctx.stroke();
  ctx.fillStyle='#3a2216';for(let i=0;i<5;i++){ctx.save();ctx.translate(0,-66+i*3.2);ctx.rotate(.28);ctx.fillRect(-3.6,-.9,7.2,1.7);ctx.restore();}
  g=ctx.createLinearGradient(-4.5,0,4.5,0);g.addColorStop(0,'#2e3138');g.addColorStop(.5,'#aab0ba');g.addColorStop(1,'#2e3138');ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(-4.5,-82,9,6,2);ctx.fill();
  // collar where the haft meets the head
  ctx.fillStyle=g;ctx.fillRect(-5,-18,10,4);
  // head: dark iron, lit on top, darker underneath, bevelled corners
  g=ctx.createLinearGradient(0,-15,0,13);g.addColorStop(0,'#b8bec8');g.addColorStop(.18,'#7c828e');g.addColorStop(.6,'#4c505a');g.addColorStop(1,'#26282e');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(-22,-14);ctx.lineTo(22,-14);ctx.lineTo(27,-9);ctx.lineTo(27,7);ctx.lineTo(22,12);ctx.lineTo(-22,12);ctx.lineTo(-27,7);ctx.lineTo(-27,-9);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(20,20,26,.6)';ctx.lineWidth=1;ctx.stroke();
  // striking faces
  g=ctx.createLinearGradient(-27,0,-22,0);g.addColorStop(0,'#3a3d46');g.addColorStop(1,'#6a707c');ctx.fillStyle=g;ctx.fillRect(-27,-9,4,16);
  g=ctx.createLinearGradient(22,0,27,0);g.addColorStop(0,'#6a707c');g.addColorStop(1,'#9aa0aa');ctx.fillStyle=g;ctx.fillRect(23,-9,4,16);
  // iron bands with rivets
  ctx.fillStyle='rgba(30,32,38,.55)';ctx.fillRect(-18,-14,3,26);ctx.fillRect(15,-14,3,26);
  ctx.fillStyle='rgba(220,226,236,.7)';for(const bx of [-16.5,16.5])for(const by of [-10,8]){ctx.beginPath();ctx.arc(bx,by,.9,0,7);ctx.fill();}
  // top bevel highlight and a warm rim on the right
  ctx.strokeStyle='rgba(255,255,255,.65)';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(-21.5,-13.2);ctx.lineTo(21.5,-13.2);ctx.stroke();
  ctx.strokeStyle='rgba(255,200,130,.55)';ctx.beginPath();ctx.moveTo(26.4,-8.5);ctx.lineTo(26.4,6.5);ctx.stroke();
  // the carved rune: a dark groove that glows amber, brighter on impact
  ctx.font='700 15px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillStyle='rgba(20,14,10,.7)';ctx.fillText('ᚦ',.6,-.4);
  if(!window.LITE){ctx.shadowColor='rgba(255,150,50,'+(.6+.4*glow)+')';ctx.shadowBlur=6+14*glow;}
  ctx.fillStyle=glow>.5?'#fff0c0':'#ffb040';ctx.fillText('ᚦ',0,-1);ctx.shadowBlur=0;
  if(glow>.05){ctx.save();ctx.globalCompositeOperation='lighter';g=ctx.createRadialGradient(0,-1,1,0,-1,22);g.addColorStop(0,'rgba(255,190,90,'+(.6*glow)+')');g.addColorStop(1,'rgba(255,120,40,0)');ctx.fillStyle=g;ctx.fillRect(-27,-14,54,26);ctx.restore();}
  ctx.restore();}
FXK.rs2Quake=(f,a)=>{if(!FGD_ON)return FGD_OLDQ(f,a);const fall=.18,T=f.dur||1.3,S=1.5,lite=!!window.LITE;
  // everything but the hammer comes from the old effect (sigil, flash, glow, cracks, debris, rings)
  const oh=fg2Hammer;fg2Hammer=()=>{};try{FGD_OLDQ(f,a);}finally{fg2Hammer=oh;}
  if(a<fall){const q=a/fall,e=q*q,y=f.y-(1-e)*190,ang=.35*(1-e);
    const sr=10+q*34;let g=ctx.createRadialGradient(f.x,f.y,1,f.x,f.y,sr);g.addColorStop(0,rgba('#000000',.15+q*.35));g.addColorStop(1,rgba('#000000',0));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y,sr,sr*.42,0,0,7);ctx.fill();
    ctx.lineCap='round';for(const [dx,l,w] of [[-30,.7,1.4],[-14,1,2],[14,.9,1.8],[30,.6,1.2]]){const y0=y-24,y1=y0-80*q*l;g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,rgba('#ffe2b0',.5));g.addColorStop(1,rgba('#ffe2b0',0));
      ctx.strokeStyle=g;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(f.x+dx,y0);ctx.lineTo(f.x+dx,y1);ctx.stroke();}ctx.lineCap='butt';
    if(!lite)for(let i=3;i>=1;i--){const qq=Math.max(0,q-i*.08);fgdMaul(f.x,f.y-(1-qq*qq)*190,S,.1/i+.04,{ang:.35*(1-qq*qq),sy:1+.1*q});}
    fgdMaul(f.x,y,S,.6+.4*q,{ang,sy:1+.1*q,glow:.3*q});return;}
  const k=(a-fall)/(1-fall),ts=k*T*(1-fall);
  let sy=1;if(ts<.05)sy=1-.24*(ts/.05);else if(ts<.13)sy=.76+.32*((ts-.05)/.08);else if(ts<.22)sy=1.08-.08*((ts-.13)/.09);
  const sxx=1+(1-sy)*.8,rock=ts>.12?Math.sin((ts-.12)*24)*.06*Math.max(0,1-(ts-.12)/.3):0,glow=Math.max(0,1-ts/.5),sink=k>.12?(k-.12)/.2*30:0,al=k<.16?1:Math.max(0,(.32-k)/.16);
  if(al>0){ctx.save();ctx.beginPath();ctx.rect(f.x-200,f.y-400,400,400+4);ctx.clip();fgdMaul(f.x,f.y+4+sink,S,al,{sx:sxx,sy,ang:rock,glow});ctx.restore();}};

// ---- Cart Crash (Goldlord path): a proper merchant cart instead of a flat brown box ----
// Planked wood with grain and light, iron brackets and rivets, a heaped load of gold that glints, spoked wheels with iron
// tyres and motion blur, a rattle and lean as it rolls, a jolt (squash, nose up) when it hits, and coins spilling off the back.
const FGD_OLDC=FXK.cbCart;
function fgdWheel(wx,wy,R,sp,al){ctx.save();ctx.translate(wx,wy);
  ctx.fillStyle='rgba(30,20,10,.35)';ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.fill();
  // spokes, blurred into a disc when fast
  ctx.strokeStyle='#8a6034';ctx.lineWidth=1.3;ctx.beginPath();for(let s=0;s<6;s++){const an=sp+s*1.047;ctx.moveTo(0,0);ctx.lineTo(Math.cos(an)*(R-1.5),Math.sin(an)*(R-1.5));}ctx.stroke();
  if(!window.LITE){ctx.strokeStyle='rgba(200,160,110,.3)';ctx.lineWidth=R*.9;ctx.beginPath();ctx.arc(0,0,R*.5,sp,sp+2.2);ctx.stroke();}
  // felloe + iron tyre with a highlight
  ctx.strokeStyle='#6a4420';ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(0,0,R-1.6,0,7);ctx.stroke();
  ctx.strokeStyle='#3a3d46';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.stroke();
  ctx.strokeStyle='rgba(220,226,236,.7)';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(0,0,R+.2,-2.6,-1.4);ctx.stroke();
  const g=ctx.createRadialGradient(-.6,-.6,.3,0,0,2.6);g.addColorStop(0,'#e8ecf2');g.addColorStop(1,'#4a4e58');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,2.4,0,7);ctx.fill();ctx.restore();}
function fgdCart(x,y,dir,o){o=o||{};const sp=o.spin||0;ctx.save();ctx.translate(x,y);ctx.scale(dir*1.25,1.25);
  // ground shadow
  let g=ctx.createRadialGradient(0,0,2,0,0,30);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,30,7,0,0,7);ctx.fill();
  ctx.translate(0,-o.bob||0);ctx.rotate(o.tilt||0);ctx.scale(o.sx||1,o.sy||1);
  // back wheel (far side, darker)
  ctx.globalAlpha*=.8;fgdWheel(-11,-8,7,sp+.5);fgdWheel(15,-8,7,sp+1.1);ctx.globalAlpha/=.8;
  // shafts to the front
  ctx.strokeStyle='#5a3a1c';ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(22,-16);ctx.lineTo(38,-12);ctx.stroke();ctx.strokeStyle='#b88a54';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(22,-16.8);ctx.lineTo(37,-12.9);ctx.stroke();ctx.lineCap='butt';
  // the gold load: a heaped mound with glints, a sack and a little chest on top
  g=ctx.createLinearGradient(0,-40,0,-24);g.addColorStop(0,'#fff2a0');g.addColorStop(.5,'#ffd040');g.addColorStop(1,'#c88a18');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(-22,-25);ctx.quadraticCurveTo(-16,-36,-6,-34);ctx.quadraticCurveTo(2,-42,10,-35);ctx.quadraticCurveTo(19,-34,23,-25);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(150,96,20,.6)';ctx.lineWidth=.6;for(const [cx,cy] of [[-14,-29],[-7,-32],[0,-36],[6,-31],[13,-30],[-2,-28],[17,-27],[9,-27]]){ctx.beginPath();ctx.ellipse(cx,cy,2.4,1.3,0,0,7);ctx.stroke();}
  g=ctx.createLinearGradient(-20,0,-10,0);g.addColorStop(0,'#8a6a3a');g.addColorStop(1,'#c8a870');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-21,-26);ctx.quadraticCurveTo(-23,-38,-16,-40);ctx.quadraticCurveTo(-10,-38,-12,-26);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#5a3a1c';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(-19,-37);ctx.lineTo(-13.5,-37.5);ctx.stroke();ctx.fillStyle='#ffd040';ctx.font='700 6px sans-serif';ctx.textAlign='center';ctx.fillText('$',-16.5,-30);
  g=ctx.createLinearGradient(0,-42,0,-33);g.addColorStop(0,'#b07840');g.addColorStop(1,'#6a4020');ctx.fillStyle=g;ctx.fillRect(2,-42,12,8);ctx.fillStyle='#c8a050';ctx.fillRect(2,-39,12,1.2);ctx.fillRect(7.3,-42,1.4,8);
  ctx.strokeStyle='rgba(40,24,10,.6)';ctx.lineWidth=.6;ctx.strokeRect(2,-42,12,8);
  const gl=o.glint||0;for(let i=0;i<3;i++){const ph=(gl*1.7+i*.37)%1;if(ph>.35)continue;const s=(1-Math.abs(ph/.35*2-1))*3.2,gx=[-8,5,16][i],gy=[-33,-37,-28][i];ctx.fillStyle='rgba(255,255,240,.95)';
    ctx.beginPath();ctx.moveTo(gx,gy-s);ctx.lineTo(gx+s*.25,gy-s*.25);ctx.lineTo(gx+s,gy);ctx.lineTo(gx+s*.25,gy+s*.25);ctx.lineTo(gx,gy+s);ctx.lineTo(gx-s*.25,gy+s*.25);ctx.lineTo(gx-s,gy);ctx.lineTo(gx-s*.25,gy-s*.25);ctx.closePath();ctx.fill();}
  // the box: planks with light from above, grain, a top rail, iron corner brackets with rivets
  g=ctx.createLinearGradient(0,-26,0,-10);g.addColorStop(0,'#c8925a');g.addColorStop(.5,'#9a6834');g.addColorStop(1,'#6a4420');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(-25,-26);ctx.lineTo(25,-26);ctx.lineTo(22,-10);ctx.lineTo(-22,-10);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(60,36,16,.55)';ctx.lineWidth=.6;for(const py of [-20.6,-15.3]){ctx.beginPath();ctx.moveTo(-24,py);ctx.lineTo(24,py);ctx.stroke();}
  ctx.strokeStyle='rgba(90,56,26,.35)';ctx.beginPath();ctx.moveTo(-18,-23.5);ctx.quadraticCurveTo(-6,-22.5,4,-23.6);ctx.moveTo(-10,-18);ctx.quadraticCurveTo(2,-17,14,-18.2);ctx.moveTo(-16,-12.6);ctx.quadraticCurveTo(-4,-13.4,10,-12.4);ctx.stroke();
  g=ctx.createLinearGradient(0,-28,0,-25);g.addColorStop(0,'#e0b07a');g.addColorStop(1,'#8a5a2a');ctx.fillStyle=g;ctx.fillRect(-26.5,-28,53,3);
  ctx.strokeStyle='rgba(50,30,12,.6)';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(-26.5,-28);ctx.lineTo(26.5,-28);ctx.lineTo(26.5,-25);ctx.lineTo(25,-26);ctx.lineTo(22,-10);ctx.lineTo(-22,-10);ctx.lineTo(-25,-26);ctx.lineTo(-26.5,-25);ctx.closePath();ctx.stroke();
  g=ctx.createLinearGradient(0,-28,0,-10);g.addColorStop(0,'#9aa0aa');g.addColorStop(1,'#41454e');ctx.fillStyle=g;
  for(const bx of [-25,21.5]){ctx.beginPath();ctx.moveTo(bx,-28);ctx.lineTo(bx+3.5,-28);ctx.lineTo(bx+3.5-(bx<0?-2.6:2.6)*0,-10);ctx.lineTo(bx+(bx<0?3:0),-10);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#4a4e58';ctx.fillRect(-4,-28,3,18);ctx.fillStyle='rgba(230,234,242,.85)';for(const [rx,ry] of [[-23.4,-23],[-22.6,-14],[23.2,-23],[22.6,-14],[-2.5,-23],[-2.5,-14]]){ctx.beginPath();ctx.arc(rx,ry,.75,0,7);ctx.fill();}
  // rim light along the front edge
  ctx.strokeStyle='rgba(255,226,170,.6)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(25.6,-25);ctx.lineTo(22.6,-10.5);ctx.stroke();
  // axle + near wheels
  ctx.fillStyle='#3a2a18';ctx.fillRect(-16,-9,34,2.2);fgdWheel(-14,-7,8.5,sp);fgdWheel(16,-7,8.5,sp+.8);
  ctx.restore();}
FXK.cbCart=(f,a)=>{if(!FGD_ON)return FGD_OLDC(f,a);const dir=f.dir||1,T=f.dur||1,run=Math.min(1,a/.6),x=f.x-dir*130+dir*260*run,y=f.y+6,al=a>.7?(1-a)/.3:1,rnd2=seeded(f.seed||353),lite=!!window.LITE;
  // dust kicked up behind the wheels
  if(!lite)for(let i=0;i<7;i++){const dx=x-dir*(26+i*15),r=7+i*3.2,yy=y-3-i*2.2;let g=ctx.createRadialGradient(dx,yy,1,dx,yy,r);g.addColorStop(0,rgba('#d8c4a0',.42*al*(1-i/7)));g.addColorStop(1,rgba('#b8a080',0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(dx,yy,r,0,7);ctx.fill();}
  // speed lines while it rolls
  if(run<1){ctx.lineCap='round';for(const [dy,l] of [[-44,.7],[-32,1],[-20,.85],[-10,.6]]){const x0=x-dir*36,x1=x0-dir*60*l;const g=ctx.createLinearGradient(x0,0,x1,0);g.addColorStop(0,rgba('#fff6dc',.55*al));g.addColorStop(1,rgba('#fff6dc',0));
      ctx.strokeStyle=g;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x0,y+dy);ctx.lineTo(x1,y+dy);ctx.stroke();}ctx.lineCap='butt';}
  // rattle and lean; a jolt on the hit (squash, nose up), then it rolls on and settles
  const ts=a*T,hitT=.3*T,dh=ts-hitT;let bob=run<1?Math.abs(Math.sin(ts*38))*1.6:0,tilt=run<1?-.04+Math.sin(ts*31)*.025:0,sx=1,sy=1;
  if(dh>0&&dh<.18){const q=dh/.18;sy=1-.18*Math.sin(q*Math.PI)*(1-q*.4);sx=1+.12*Math.sin(q*Math.PI);tilt-=.28*Math.sin(Math.min(1,q*1.6)*Math.PI);bob+=9*Math.sin(q*Math.PI);}
  ctx.save();ctx.globalAlpha*=al;fgdCart(x,y,dir,{spin:run*46,bob,tilt,sx,sy,glint:a});ctx.restore();
  // coins spilling off the back as it rolls
  for(let i=0;i<fxN(6);i++){const t0=rnd2()*.5,q=(a-t0)/.25;if(q<0||q>1)continue;const sx0=f.x-dir*130+dir*260*Math.min(1,t0/.6)-dir*22,px=sx0-dir*q*18,py=y-30+q*q*30-Math.sin(q*Math.PI)*10;
    if(typeof cbCoinDraw==='function')cbCoinDraw(px,py,2.6,q*10+i,true,(1-q)*al);}
  // the burst where it hits: crates, planks and coins
  if(run>.4){const k=Math.min(1,(a-.24)/.76);for(let i=0;i<fxN(8);i++){const an=-1.57+(rnd2()-.5)*2.6,d=k*(30+rnd2()*40),bx=f.x+Math.cos(an)*d,by=f.y-10+Math.sin(an)*d*.7+k*k*50;
      ctx.save();ctx.translate(bx,by);ctx.rotate(k*6+i);if(i%3===0){const g=ctx.createLinearGradient(0,-4,0,4);g.addColorStop(0,rgba('#d8a868',1-k));g.addColorStop(1,rgba('#8a5a2a',1-k));ctx.fillStyle=g;ctx.fillRect(-4,-4,8,8);ctx.strokeStyle=rgba('#4a2a10',.6*(1-k));ctx.lineWidth=.6;ctx.strokeRect(-4,-4,8,8);}
      else cbCoinDraw(0,0,4,k*14+i,true,1-k);ctx.restore();}
    const r=20+k*90;ctx.strokeStyle=rgba('#ffe0a0',.8*(1-k));ctx.lineWidth=3*(1-k)+.5;ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.42,0,0,7);ctx.stroke();
    if(k<.15){const fl=1-k/.15,g=ctx.createRadialGradient(f.x,f.y-14,2,f.x,f.y-14,50);g.addColorStop(0,rgba('#fffbe0',.85*fl));g.addColorStop(1,rgba('#ffd84a',0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,f.y-14,50,0,7);ctx.fill();}}};
// the planks and crates that fly off on the hit: shaded wood with grain and an iron band instead of flat boxes
const FGD_OLDC2=FXK.cb2Crash;
FXK.cb2Crash=(f,a)=>{if(!FGD_ON)return FGD_OLDC2(f,a);const dir=f.dir||1,hit=.25,al=a<.7?1:(1-a)/.3;
  const tr=Math.min(1,a/.6),hx=f.x-dir*130+dir*260*tr;
  for(const o of [-8,8]){const g=ctx.createLinearGradient(f.x-dir*130,0,hx,0);g.addColorStop(0,rgba('#4a3420',0));g.addColorStop(1,rgba('#4a3420',.45*al));ctx.strokeStyle=g;ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(f.x-dir*130,f.y+6+o*.42);ctx.lineTo(hx,f.y+6+o*.42);ctx.stroke();}
  const r=seeded(f.seed||1021);
  if(a<hit)return;const k=(a-hit)/(1-hit);
  if(k<.08)fg2Glow(f.x,f.y-10,90,.5*(1-k/.08),'#fff0c0');
  for(let i=0;i<fxN(9);i++){const an=-Math.PI/2+(r()-.5)*2.4,v=110+r()*90,t=k,px=f.x+Math.cos(an)*v*t*.8,py=f.y-10+Math.sin(an)*v*t+260*t*t;if(t>.8)continue;
    const fa=al*(t<.6?1:(.8-t)/.2);ctx.save();ctx.translate(px,py);ctx.rotate(t*9*(i%2?1:-1)+i);ctx.globalAlpha*=fa;
    if(i%3){const g=ctx.createLinearGradient(0,-2.5,0,2.5);g.addColorStop(0,'#d8a868');g.addColorStop(1,'#7a5028');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-9,-2.5);ctx.lineTo(8,-2.5);ctx.lineTo(9.5,-.5);ctx.lineTo(7,1);ctx.lineTo(9,2.5);ctx.lineTo(-9,2.5);ctx.closePath();ctx.fill();
      ctx.strokeStyle='rgba(70,40,16,.45)';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(-7,-.6);ctx.quadraticCurveTo(0,.3,6,-.8);ctx.stroke();ctx.fillStyle='rgba(230,234,242,.8)';ctx.beginPath();ctx.arc(-6.5,0,.6,0,7);ctx.fill();}
    else{let g=ctx.createLinearGradient(-6,-6,6,6);g.addColorStop(0,'#e0b47a');g.addColorStop(1,'#7a5028');ctx.fillStyle=g;ctx.fillRect(-6,-6,12,12);
      ctx.strokeStyle='rgba(70,40,16,.5)';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(-6,-2);ctx.lineTo(6,-2);ctx.moveTo(-6,2);ctx.lineTo(6,2);ctx.stroke();
      ctx.fillStyle='#5a5e68';ctx.fillRect(-6,-6,12,1.6);ctx.fillRect(-6,4.4,12,1.6);ctx.fillStyle='rgba(255,240,210,.5)';ctx.fillRect(-6,-4.4,12,.7);}
    ctx.restore();}
  cb2Shower(f.x,f.y-10,k,fxN(16),(f.seed||1021)+1,230,260,al);
  fg2Ring(f.x,f.y,k/.5,190,'#ffd84a',7);fg2Ring(f.x,f.y,(k-.1)/.6,220,'#a8906a',5);};
