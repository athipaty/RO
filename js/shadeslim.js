"use strict";
/* ================= Shade family: slim, tapered shapes (v2.3.511, user request; the damage is unchanged) =================
   The boxy bars and square bits in the Shade-family effects are drawn again as tapered shapes that are thin at the
   ends: crescent slashes for Twin Fang, a slim dagger for Backstab, spindle light beams for Killing Intent and Death
   Mark, slim knives with tapered trails for Fan of Blades, tapered rays for Eclipse Veil, pointed crystal mirrors and
   slim shards for Mirage, curved thorns for Blight Nova and slivers of ash for Death Mark.
   Reaper's Harvest has a new look: a crimson moon rises over the hero, a giant ghostly scythe sweeps all the way
   round and leaves a tapered crescent trail, souls are torn out of the area and pulled into the hero, then the moon
   flares and a ring of crimson blade-petals blooms out across the ground while red petals drift down.
   Loaded after the Shade-family effect files. Original drawings, made for Sigilheart. No canvas filters. */

// a leaf/spindle from (x0,y0) to (x1,y1): pointed at both ends, widest (w) at `at` (0..1) along it
function ssBlade(x0,y0,x1,y1,w,fill,at){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L*w,ny=dx/L*w,b=at==null?.4:at,mx=x0+dx*b,my=y0+dy*b;
  ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(mx+nx,my+ny,x1,y1);ctx.quadraticCurveTo(mx-nx,my-ny,x0,y0);ctx.fill();}
// a crescent from (x0,y0) to (x1,y1), bowed to one side: b1 the outer bow, b2 the inner bow (b2<b1 makes it thick in the middle)
function ssCrescent(x0,y0,x1,y1,b1,b2,fill){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,mx=(x0+x1)/2,my=(y0+y1)/2;
  ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(mx+nx*b1,my+ny*b1,x1,y1);ctx.quadraticCurveTo(mx+nx*b2,my+ny*b2,x0,y0);ctx.fill();}
// a curved thorn growing up from the ground at (x,y)
function ssThorn(x,y,h,lean,w,fill,edge,al){if(h<1)return;ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x-w*.2+lean*.3,y-h*.55,x+lean,y-h);
  ctx.quadraticCurveTo(x+w*.7+lean*.25,y-h*.45,x+w,y);ctx.closePath();ctx.fill();
  if(edge){ctx.strokeStyle=rgba(edge,.85*al);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+w*.5,y);ctx.quadraticCurveTo(x+w*.45+lean*.28,y-h*.48,x+lean,y-h);ctx.stroke();}}
// a tapered beam of light standing on (x,y), H tall, widest near the ground
function ssBeam(x,y,H,w,col,al){if(w<.3||al<=0)return;const g=ctx.createLinearGradient(x,y-H,x,y);g.addColorStop(0,rgba(col,0));g.addColorStop(.6,rgba(col,.35*al));g.addColorStop(1,rgba(col,.75*al));
  ssBlade(x,y+4,x,y-H,w,g,.12);const g2=ctx.createLinearGradient(x,y-H*.8,x,y);g2.addColorStop(0,'rgba(255,255,255,0)');g2.addColorStop(1,rgba('#fff0f2',.8*al));ssBlade(x,y+2,x,y-H*.8,w*.3,g2,.1);}

// ---------- Twin Fang (v2.3.511 new look): two curved shadow fangs rake across in an X, then the bite flares ----------
// a tapered swipe along a curve from (x0,y0) to (x1,y1) bowed by `bow`: drawn from t0 (thin tail) to t1 (the head, pointed)
function ssSwipe(x0,y0,x1,y1,bow,t0,t1,w,fill){if(t1<=t0)return;const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,cx=(x0+x1)/2-dy/L*bow*2,cy=(y0+y1)/2+dx/L*bow*2,n=18,L1=[],L2=[];
  const pt=t=>{const u=1-t;return [u*u*x0+2*u*t*cx+t*t*x1,u*u*y0+2*u*t*cy+t*t*y1];},tg=t=>{const u=1-t,gx=2*u*(cx-x0)+2*t*(x1-cx),gy=2*u*(cy-y0)+2*t*(y1-cy),m=Math.hypot(gx,gy)||1;return [gx/m,gy/m];};
  for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n,[px,py]=pt(t),[gx,gy]=tg(t),ww=w*Math.pow(i/n,1.3);L1.push([px-gy*ww,py+gx*ww]);L2.push([px+gy*ww*.4,py-gx*ww*.4]);}
  const [hx,hy]=pt(t1),[gx,gy]=tg(t1);ctx.fillStyle=fill;ctx.beginPath();for(const q of L1)ctx.lineTo(q[0],q[1]);ctx.lineTo(hx+gx*w*1.2,hy+gy*w*1.2);for(let i=L2.length-1;i>=0;i--)ctx.lineTo(L2[i][0],L2[i][1]);ctx.closePath();ctx.fill();
  return {x:hx,y:hy,ang:Math.atan2(gy,gx)};}
FXK.shCut=()=>{};
FXK.sh2Fang=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,L=40,LT=!!window.LITE;ctx.lineCap='round';
  for(let j=0;j<2;j++){const st=j*.2,k=Math.min(1,Math.max(0,(a-st)/.2));if(k<=0)continue;const s=j?-1:1,al=a<st+.28?1:Math.max(0,1-(a-st-.28)/.35);if(al<=0)continue;
    const x0=f.x-L*s,y0=cy-L*.95,x1=f.x+L*s*.95,y1=cy+L*.75,bow=-16*s,t0=Math.max(0,k-.8);
    ssSwipe(x0,y0,x1,y1,bow,t0,k,11,rgba('#3a1a70',.55*al));ssSwipe(x0,y0,x1,y1,bow,t0+.06,k,6.5,rgba('#a888ff',.9*al));const hd=ssSwipe(x0,y0,x1,y1,bow,t0+.15,k,2.6,rgba('#ffffff',al));
    if(hd&&k<1){ctx.save();ctx.translate(hd.x,hd.y);ctx.rotate(hd.ang);if(!LT){ctx.shadowColor='#b89aff';ctx.shadowBlur=12;}ssCrescent(-18,-6,14,1,-9*s,-3*s,rgba('#f4eeff',.95));ssCrescent(-16,-5,13,1,-5*s,-3.4*s,rgba('#8a60ff',.9));ctx.restore();ctx.shadowBlur=0;}}
  const m=.4;if(a<m)return;const k=(a-m)/(1-m),e=1-k;
  if(k<.12)fg2Flash('#6a3ab8',.12*(1-k/.12));fg2Glow(f.x,cy,50,.6*e,'#9a70ff');
  for(const sd of [-1,1]){const o=8+k*14;ssCrescent(f.x-14,cy+sd*o,f.x+14,cy+sd*o,sd*-12,sd*-4,rgba('#e8dcff',.9*e));}
  sh2Star(f.x,cy,26*(1-k*.6),e,'#ffffff');
  const r=seeded(f.seed||1211);for(let i=0;i<fxN(12);i++){const an=r()*6.283,d0=6+k*(20+r()*24),d1=d0+8+r()*10*e,c=Math.cos(an),sn=Math.sin(an)*.8;
    ssBlade(f.x+c*d0,cy+sn*d0,f.x+c*d1,cy+sn*d1,1.8,rgba(i%2?'#c8b8ff':'#6a3ab8',e),.3);}
  fg2Ring(f.x,f.y,k/.6,95,'#b89aff',6);};

// ---------- Backstab: a slim dagger of shadow drives down ----------
FXK.shThrust=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,k=Math.min(1,a/.2),al=a<.4?1:(1-a)/.6;
  if(!window.LITE){ctx.shadowColor='#8a60ff';ctx.shadowBlur=14;}const top=cy-40,tip=top+40*k+4;
  ssBlade(f.x,top,f.x,tip,7,rgba('#2a1a48',.8*al),.25);ssBlade(f.x,top+2,f.x,tip-1,3,rgba('#c8b0ff',al),.25);ctx.shadowBlur=0;
  ssBlade(f.x-9,top,f.x+9,top,1.6,rgba('#c8b0ff',al),.5);
  if(k>=1){const t=(a-.2)/.8;const s=(12+t*10)*(t<.5?1:(1-t)*2);ctx.fillStyle=rgba('#f0e8ff',1-t);ctx.beginPath();for(let i=0;i<8;i++){const b=i*.785,r=i%2?s*.22:s;ctx.lineTo(f.x+Math.cos(b)*r,cy+Math.sin(b)*r);}ctx.closePath();ctx.fill();
    const rnd2=seeded(f.seed||157);for(let i=0;i<fxN(10);i++){const sa=rnd2()*6.28,d=t*(20+rnd2()*30),x=f.x+Math.cos(sa)*d,y=cy+Math.sin(sa)*d*.8;
      ssBlade(x-Math.cos(sa)*5,y-Math.sin(sa)*4,x+Math.cos(sa)*5,y+Math.sin(sa)*4,1.4,rgba(i%2?'#2a1a48':'#8a70e0',1-t),.35);}}};

// ---------- Killing Intent: a spindle of crimson light ----------
FXK.sf2Intent=(f,a)=>{const al=a<.1?a/.1:(1-a);ssBeam(f.x,f.y,200,24*(1-a*.5),'#ff3a5a',al);fg2Glow(f.x,f.y-24,60,.45*al,'#ff3a5a');
  const r=seeded(f.seed||1401);for(let i=0;i<fxN(8);i++){const t=(a*1.6+r())%1,x=f.x+(r()-.5)*60,y=f.y-10-t*120;ssBlade(x,y+16,x,y-6,1.5,rgba('#ff7a8a',.8*(1-t)*al),.6);}
  fg2Ring(f.x,f.y,a/.5,140,'#ff5a7a',8);fg2Ring(f.x,f.y,(a-.12)/.55,170,'#2a0810',6);};

// ---------- Death Mark: spindle beam and slivers of ash ----------
FXK.sf2Mark=(f,a)=>{const h=f.h||14,al=a<.1?a/.1:a>.7?(1-a)/.3:1;fg2Sigil(f.x,f.y,48,now*1.5,.9*al,'#ff2a4a');fg2Glow(f.x,f.y,56,.35*al,'#ff2a4a');
  ssBeam(f.x,f.y,180,15*al,'#ff2a4a',al);
  for(let i=0;i<8;i++){const t=(a*1.5+i/8)%1,x=f.x+Math.sin(i*2.3)*26,y=f.y-h-t*50;ssBlade(x,y+4,x+Math.sin(i+t*4)*2,y-4,1.3,rgba(i%2?'#3a2a2a':'#ff5a6a',(1-t)*al),.5);}};
{const _m=FXK.srMark;if(_m)FXK.srMark=(f,a)=>{if(a<.6)return _m(f,a);// the ash at the end as slivers, not squares
  const h=f.h||14,cy=f.y-h*.75,k=(a-.6)/.4,rnd2=seeded(f.seed||439);for(let i=0;i<fxN(14);i++){const an=rnd2()*6.28,d=4+k*(14+rnd2()*20),x=f.x+Math.cos(an)*d,y=cy+Math.sin(an)*d-k*20*rnd2(),s=1.5+rnd2()*2.5,r=k*5+i;
    ssBlade(x-Math.cos(r)*s*1.4,y-Math.sin(r)*s*1.4,x+Math.cos(r)*s*1.4,y+Math.sin(r)*s*1.4,s*.35,rgba(i%3?'#3a1018':'#ff3a5a',1-k),.5);}};}

// ---------- Fan of Blades: slim knives with tapered trails ----------
FXK.sf2Fan=(f,a)=>{const n=12,R=150;for(let i=0;i<n;i++){const an=i/n*6.283,d=R*Math.min(1,a/.55),al=a<.55?1:(1-a)/.45,x=f.x+Math.cos(an)*d,y=f.y-14+Math.sin(an)*d*.5;
    ssBlade(f.x+Math.cos(an)*d*.35,f.y-14+Math.sin(an)*d*.175,x,y,2.6,rgba('#ff7a8a',.45*al),.85);
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(Math.sin(an)*.5,Math.cos(an)));ssBlade(-5,0,15,0,3.2,rgba('#f0e8f0',al),.3);ssBlade(-3,0,13,0,.9,rgba('#ffffff',al),.3);
    ssBlade(-13,0,-4,0,1.6,rgba('#5a1a2a',al),.5);ctx.restore();}
  fg2Ring(f.x,f.y,(a-.1)/.6,170,'#ff5a7a',8);};

// ---------- Eclipse Veil: tapered corona rays ----------
FXK.sf2Eclipse=(f,a)=>{const al=1-a;if(a<.08)fg2Flash('#1a0a20',.3*(1-a/.08));const cy=f.y-30;
  for(let i=0;i<16;i++){const an=i/16*6.283+a,l=(60+(i%2)*40)*Math.min(1,a*4),c=Math.cos(an),s=Math.sin(an);
    ssBlade(f.x+c*24,cy+s*24,f.x+c*(26+l),cy+s*(26+l),3.4,rgba(i%2?'#ff6a3a':'#ffd0a0',.8*al),.2);}
  fg2Ring(f.x,f.y,a/.5,130,'#c070ff',8);};

// ---------- Mirage: slim mirror shards, pointed crystal mirrors ----------
FXK.sf2Mirror=(f,a)=>{const al=1-a,r=seeded(f.seed||1341);fg2Glow(f.x,f.y-24,50,.4*al,'#a8c8ff');
  for(let i=0;i<fxN(14);i++){const an=r()*6.283,d=a*(50+r()*50),x=f.x+Math.cos(an)*d,y=f.y-24+Math.sin(an)*d*.7,ro=an+a*6,c=Math.cos(ro)*6,s=Math.sin(ro)*6;
    ssBlade(x-c,y-s,x+c,y+s,2.4,rgba(i%2?'#e0e8ff':'#a8c8ff',al),.35);ssBlade(x-c*.7,y-s*.7,x+c*.8,y+s*.8,.6,rgba('#ffffff',al),.35);}
  fg2Ring(f.x,f.y,a/.5,100,'#a8c8ff',6);};
function ssPane(x,top,W,H){ctx.beginPath();ctx.moveTo(x,top);ctx.quadraticCurveTo(x+W*.9,top+H*.2,x+W,top+H*.45);ctx.quadraticCurveTo(x+W*.7,top+H*.8,x,top+H);
  ctx.quadraticCurveTo(x-W*.7,top+H*.8,x-W,top+H*.45);ctx.quadraticCurveTo(x-W*.9,top+H*.2,x,top);ctx.closePath();}
FXK.phMirror=(f,a)=>{const rise=Math.min(1,a/.2),spin=a*2.4,brk=.55,rnd2=seeded(f.seed||433);
  if(a<brk){const al=rise*(a>brk-.08?(brk-a)/.08:1);const ps=[];
    for(let i=0;i<3;i++){const an=spin+i*2.094,x=f.x+Math.cos(an)*30,z=Math.sin(an);ps.push({x,y:f.y+z*10,z,w:Math.max(.25,Math.abs(Math.cos(an+1.57)))});}
    ps.sort((p,q)=>p.z-q.z);
    for(const p of ps){const W=11*p.w,H=54*rise,top=p.y-H-4,front=.55+.45*(p.z+1)/2;
      ctx.save();ctx.globalAlpha=al*front;const g=ctx.createLinearGradient(p.x-W,top,p.x+W,top+H);g.addColorStop(0,'rgba(220,235,255,.55)');g.addColorStop(.5,'rgba(160,190,240,.25)');g.addColorStop(1,'rgba(230,240,255,.55)');
      ctx.fillStyle=g;ctx.strokeStyle='#e8f0ff';ctx.lineWidth=1.2;ssPane(p.x,top,W,H);ctx.fill();ctx.stroke();
      ctx.save();ssPane(p.x,top,W,H);ctx.clip();phGhost(p.x,top+H-4,.35,'#8898d8');
      const sx=p.x-W+((a*3)%1)*W*3;ssBlade(sx,top+H,sx+12,top,1.6,'rgba(255,255,255,.8)',.5);ctx.restore();ctx.restore();}}
  else{const k=(a-brk)/(1-brk);
    if(k<.5)for(let i=0;i<fxN(16);i++){const an=rnd2()*6.28,d=20+k*60*(.5+rnd2()),x=f.x+Math.cos(an)*d,y=f.y-24+Math.sin(an)*d*.6+k*k*30,s=2+rnd2()*3,ro=k*8+i;
      ssBlade(x-Math.cos(ro)*s*1.4,y-Math.sin(ro)*s*1.4,x+Math.cos(ro)*s*1.4,y+Math.sin(ro)*s*1.4,s*.45,rgba(i%2?'#ffffff':'#c8d8ff',1-k*2),.35);}
    for(const sd of [-1,1]){const x=f.x+sd*(8+k*30),al=.55*(1-k);phGhost(x,f.y,al);
      if(!window.LITE)for(let j=0;j<4;j++){const yy=f.y-6-j*9-k*10,xx=x+Math.sin(k*20+j)*3;ssBlade(xx-8,yy,xx+8,yy,1,rgba('#e8f0ff',al*.6),.5);}}
    if(k<.3){ctx.strokeStyle=rgba('#ffffff',.9*(1-k/.3));ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,20+k*120,(20+k*120)*.4,0,0,7);ctx.stroke();}}};

// ---------- Blight Nova: curved thorns ----------
FXK.sf2Nova=(f,a)=>{const al=a<.7?1:(1-a)/.3;if(a<.06)fg2Flash('#b8ff5a',.22*(1-a/.06));
  ctx.fillStyle=rgba('#141a0a',.55*al);ctx.beginPath();ctx.ellipse(f.x,f.y,120*Math.min(1,a*4),50*Math.min(1,a*4),0,0,7);ctx.fill();
  const g=Math.min(1,Math.max(0,(a-.1)/.25));for(let i=0;i<16;i++){const an=i/16*6.283,x=f.x+Math.cos(an)*125,y=f.y+Math.sin(an)*52,h=(40+(i%3)*14)*g*(a>.6?(1-a)/.4:1);
    ssThorn(x,y,h,Math.cos(an)*h*.35,5,rgba(i%2?'#3a5a1a':'#24301a',al),'#b8ff5a',al);}
  fg2Glow(f.x,f.y-10,90,.4*(1-a),'#b8ff5a');fg2Ring(f.x,f.y,a/.45,170,'#b8ff5a',10);fg2Ring(f.x,f.y,(a-.12)/.5,200,'#24301a',7);};
FXK.plNova=(f,a)=>{const R=130,rnd2=seeded(f.seed||461),dark=Math.min(1,a/.15),vein=Math.min(1,Math.max(0,(a-.1)/.3)),al=a>.75?(1-a)/.25:1;
  ctx.fillStyle=rgba('#141a0a',.5*dark*al);ctx.beginPath();ctx.ellipse(f.x,f.y,30+vein*30,(30+vein*30)*.45,0,0,7);ctx.fill();
  ctx.strokeStyle=rgba('#c8ff70',.85*al);ctx.lineWidth=1.8;ctx.lineCap='round';if(!window.LITE){ctx.shadowColor='#9be35a';ctx.shadowBlur=6;}
  for(let i=0;i<fxN(12);i++){const an=i*.524+rnd2()*.3;let x=f.x,y=f.y;const st=Math.ceil(vein*6);
    for(let s=1;s<=st;s++){const d=R*s/6,j=(rnd2()-.5)*.35,nx=f.x+Math.cos(an+j)*d,ny=f.y+Math.sin(an+j)*d*.45;ctx.lineWidth=2.4*(1-s/7)+.4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(nx,ny);ctx.stroke();x=nx;y=ny;}}ctx.shadowBlur=0;
  if(a>.4){const k=(a-.4)/.6;for(let i=0;i<fxN(14);i++){const an=i*.449,x=f.x+Math.cos(an)*R,y=f.y+Math.sin(an)*R*.45,up=Math.sin(Math.min(1,k*2.5)*Math.PI)*(16+(i%3)*7);
      if(up>.5){ssThorn(x,y,up,Math.cos(an)*up*.3,3.4,rgba(i%2?'#98e040':'#c8ff70',al));ssThorn(x+5,y,up*.6,Math.cos(an)*up*.25+2,2.2,rgba('#98e040',al));}}
    const r=R*(.3+k*.8);ctx.strokeStyle=rgba('#e0ff90',.9*(1-k));ctx.lineWidth=4*(1-k)+1;ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.45,0,0,7);ctx.stroke();
    if(!window.LITE)for(let i=0;i<fxN(8);i++){const an=i*.785+.3,x=f.x+Math.cos(an)*R*(.8+k*.3),y=f.y+Math.sin(an)*R*.45-k*16;ctx.fillStyle=rgba('#9ab070',.35*(1-k));ctx.beginPath();ctx.arc(x,y,8+k*10,0,7);ctx.fill();}}};

// ---------- Reaper's Harvest: the crimson moon, the great scythe, the souls and the blade bloom ----------
// a tapered ribbon along the ground ellipse from angle a0 (thin tail) to a1 (the head), ending in a point
function ssArcTrail(cx,cy,R,kk,a0,a1,wMax,fill){const n=28,d=Math.sign(a1-a0)||1;ctx.fillStyle=fill;ctx.beginPath();
  for(let i=0;i<=n;i++){const t=i/n,an=a0+(a1-a0)*t,w=wMax*Math.pow(t,1.4);ctx.lineTo(cx+Math.cos(an)*(R+w),cy+Math.sin(an)*(R+w)*kk);}
  ctx.lineTo(cx+Math.cos(a1+d*.16)*R,cy+Math.sin(a1+d*.16)*R*kk);
  for(let i=n;i>=0;i--){const t=i/n,an=a0+(a1-a0)*t,w=wMax*Math.pow(t,1.4)*.45;ctx.lineTo(cx+Math.cos(an)*(R-w),cy+Math.sin(an)*(R-w)*kk);}ctx.closePath();ctx.fill();}
const SS_REAP=1.9;
FXK.ssReap=(f,a)=>{const s=a*SS_REAP,R=118,kk=.42,cx=f.x,cy=f.y-8,hy=f.y-30,my=f.y-112,rnd=seeded(f.seed||1451),LT=!!window.LITE,
    fade=s>1.55?Math.max(0,(SS_REAP-s)/(SS_REAP-1.55)):1,boom=s>=1.15?Math.min(1,(s-1.15)/.6):0;
  // the ground: a dark pool and a sigil ring that draws itself in
  const sig=Math.min(1,s/.45);ctx.fillStyle=rgba('#1a0408',.45*sig*fade);ctx.beginPath();ctx.ellipse(cx,cy,R*1.05*sig,R*kk*1.05*sig,0,0,7);ctx.fill();
  ctx.strokeStyle=rgba('#ff2a4a',.7*fade);ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(cx,cy,R,R*kk,0,-1.57,-1.57+6.283*sig);ctx.stroke();
  ctx.strokeStyle=rgba('#ff2a4a',.35*fade);ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(cx,cy,R*.72,R*.72*kk,0,1.57,1.57-6.283*sig,true);ctx.stroke();
  for(let i=0;i<8;i++){const an=i*.785+s*.6,p=Math.min(1,Math.max(0,sig*1.4-i*.05));if(p<=0)continue;const x=cx+Math.cos(an)*R*.86,y=cy+Math.sin(an)*R*.86*kk;
    ssBlade(x-Math.cos(an)*7*p,y-Math.sin(an)*7*kk*p,x+Math.cos(an)*7*p,y+Math.sin(an)*7*kk*p,2.4,rgba('#ff5a6a',.8*fade),.5);}
  // the crimson moon rises over the hero
  const mo=Math.min(1,s/.4),flare=s>1.12&&s<1.6?Math.sin((s-1.12)/.48*Math.PI):0,mr=26+flare*8,mal=mo*fade;
  if(mal>0){fg2Glow(cx,my,46+flare*40,(.4+flare*.5)*mal,'#ff2a4a');if(!LT){ctx.shadowColor='#ff3a5a';ctx.shadowBlur=14+flare*16;}
    ssCrescent(cx+4,my-mr,cx+4,my+mr,-mr*2.3,-mr*.85,rgba('#ff4a5e',.95*mal));ssCrescent(cx+4,my-mr*.86,cx+4,my+mr*.86,-mr*1.7,-mr*1.05,rgba('#ffd8de',.9*mal));ctx.shadowBlur=0;
    if(flare>0)sh2Star(cx-6,my,30*flare,flare,'#ffe0e6');}
  // the great scythe: forms at the start angle, then sweeps all the way round (eased), leaving a tapered crescent trail
  const A0=-2.2,SW0=.35,SW1=.98,sw=s<SW0?0:Math.min(1,(s-SW0)/(SW1-SW0)),e=sw<.5?4*sw*sw*sw:1-Math.pow(-2*sw+2,3)/2,ang=A0+e*(6.283+.5);
  const form=Math.min(1,s/.3),gone=s<1.05?1:Math.max(0,1-(s-1.05)/.2);
  if(sw>0&&s<1.45){const tal=s<1.05?1:Math.max(0,1-(s-1.05)/.4),tail=Math.min(e*(6.283+.5),3.2);
    ssArcTrail(cx,cy,R*.94,kk,ang-tail,ang,22,rgba('#7a0a20',.55*tal));ssArcTrail(cx,cy,R*.94,kk,ang-tail*.8,ang,13,rgba('#ff3a5a',.8*tal));ssArcTrail(cx,cy,R*.94,kk,ang-tail*.5,ang,5,rgba('#ffe0e6',.95*tal));}
  if(gone>0){const hx=cx+Math.cos(ang)*R*.94,hyy=cy+Math.sin(ang)*R*.94*kk-16,sal=form*gone;
    ssBlade(cx,hy+6,hx,hyy,2.6,rgba('#5a3040',.75*sal),.5);ssBlade(cx,hy+6,hx,hyy,.8,rgba('#ff8a9a',.8*sal),.5);
    const tg=Math.atan2(Math.cos(ang)*kk,-Math.sin(ang));ctx.save();ctx.translate(hx,hyy);ctx.rotate(tg);if(!LT){ctx.shadowColor='#ff3a5a';ctx.shadowBlur=12;}
    const S=.9+.6*form;ctx.scale(S,S);ssCrescent(-10,-2,48,-40,-18,-6,rgba('#3a1020',.8*sal));ssCrescent(-8,-3,46,-40,-14,-7,rgba('#f0dce4',.95*sal));ssCrescent(-4,-5,44,-39,-8.5,-6.5,rgba('#ff3a5a',sal));
    ctx.restore();ctx.shadowBlur=0;}
  // souls torn out of the area, spiralling into the hero
  if(s>.8&&s<1.6)for(let i=0;i<fxN(12);i++){const st=.8+rnd()*.25,an0=rnd()*6.283,r0=R*(.55+rnd()*.45),q=Math.min(1,Math.max(0,(s-st)/.45));if(q<=0||q>=1)continue;
    const pos=t=>{const ee=t*t,an=an0+ee*2.2,r=r0*(1-ee);return [cx+Math.cos(an)*r,cy+Math.sin(an)*r*kk-14-(hy-cy+14)*-ee-Math.sin(t*Math.PI)*36];};
    const [x,y]=pos(q),[tx,ty]=pos(Math.max(0,q-.14)),wal=Math.sin(q*Math.PI);ssBlade(tx,ty,x,y,4,rgba('#ff9aaa',.55*wal),.8);ssBlade(tx,ty,x,y,1.6,rgba('#ffffff',.8*wal),.85);
    ctx.fillStyle=rgba('#ffe8ec',.9*wal);ctx.beginPath();ctx.arc(x,y,2.4,0,7);ctx.fill();}
  // the bloom: a flash, then a ring of crimson blade-petals opens out across the ground
  if(boom>0){if(s<1.22)fg2Flash('#ff2a4a',.24*(1-(s-1.15)/.07));const bl=1-Math.pow(1-boom,3),bal=(1-boom)*fade,n=fxN(14);
    for(let i=0;i<n;i++){const an=i/n*6.283+.2,c=Math.cos(an),sn=Math.sin(an),r0=12+bl*30,r1=r0+(50+(i%2)*34)*bl;
      ssBlade(cx+c*r0,cy+sn*r0*kk,cx+c*r1,cy+sn*r1*kk,11*bl,rgba(i%2?'#b0102a':'#ff3a5a',.95*bal),.3);ssBlade(cx+c*r0,cy+sn*r0*kk,cx+c*r1*.92,cy+sn*r1*.92*kk,1.4*bl,rgba('#ffe0e6',bal),.3);}
    if(boom<.6)ssBeam(cx,f.y,f.y-my+20,30*(1-boom/.6),'#ff3a5a',1-boom/.6);fg2Glow(cx,hy,70,.55*(1-boom),'#ff3a5a');fg2Ring(f.x,f.y,boom/.6,170,'#ff2a4a',10);fg2Ring(f.x,f.y,(boom-.15)/.6,205,'#2a0810',7);}
  // red petals drift down from the moon
  if(s>.9){const n=fxN(16);for(let i=0;i<n;i++){const st=.9+rnd()*.5,q=(s-st)/.9;if(q<=0||q>=1)continue;const x0=cx+(rnd()-.5)*60,x=x0+Math.sin(q*6+i)*14+(rnd()-.5)*q*90,y=my+q*(96+rnd()*30),ro=q*7+i,pl=5+rnd()*3,
      al=Math.sin(q*Math.PI)*fade;ssBlade(x-Math.cos(ro)*pl,y-Math.sin(ro)*pl*.6,x+Math.cos(ro)*pl,y+Math.sin(ro)*pl*.6,2.6,rgba(i%3?'#e0203c':'#ff8a9a',.9*al),.5);}}};
FXK.srHarvest=()=>{};FXK.sf2Harvest=()=>{};
sf2Wrap('srReapersHarvest',()=>{if(!P)return;fxF({k:'ssReap',x:P.x,y:P.y,o:P,dur:SS_REAP});setTimeout(()=>{try{fg2Shake(.22);fg2Stop(40);}catch(e){}},1150);});

// ================= the buffs' auras on the hero, redrawn (v2.3.511) =================
// Smoke Step: curling smoke ribbons at the feet. Killing Intent: crimson flame tongues and a turning ring of blades.
// Venom Coat: two venom ribbons coil up around the hero and drip. Mirage: two shimmering copies with glints.
// Eclipse Veil: a black sun behind the hero with a burning corona of tapered flames. Shadow Double: a dark twin
// of the hero sways behind them, violet shadow-flames rising off it.
// The old auras are skipped by hiding those buffs from the older drawing code while the hero is drawn.
const SS_AURA=['shadowdouble','smokestep','killingintent','venomcoat','mirage','eclipseveil'];
{const _dp=drawPlayer;drawPlayer=function(p){const B=p===P&&P&&!P.dead&&P.buffs;if(!B)return _dp.apply(this,arguments);
  const lv=(id,fd)=>{const b=B[id];return b&&b.until>now?Math.min(1,(b.until-now)/fd):0;};
  const hid=typeof hidden==='function'&&hidden()?1:0,ss0=lv('smokestep',.8),ss=Math.max(ss0,hid),ki=lv('killingintent',1.5),vc=lv('venomcoat',1.5),mi=lv('mirage',1.5),ev=lv('eclipseveil',1.5),sd=lv('shadowdouble',1.5);
  if(!sd&&!ss&&!ki&&!vc&&!mi&&!ev)return _dp.apply(this,arguments);
  const B2=Object.assign({},B);for(const id of SS_AURA)delete B2[id];const args=arguments,self=this,X=P.x,Y=P.y,T=now,LT=!!window.LITE;
  const inner=()=>{P.buffs=B2;try{return _dp.apply(self,args);}finally{P.buffs=B;}};
  const helix=(front)=>{for(let s=0;s<2;s++){let px=null,py=null;for(let i=0;i<=14;i++){const t=i/14,an=T*2.4+t*5+s*Math.PI,x=X+Math.cos(an)*(16-5*t),y=Y-2-t*46+Math.sin(an)*5;
      if(px!==null&&(Math.sin(an)>0)===front){ctx.strokeStyle=rgba(s?'#c8ff7a':'#7ac84a',(front?.85:.45)*vc*(1-t*.5));ctx.lineWidth=3.2*(1-t)+.5;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(x,y);ctx.stroke();}px=x;py=y;}}};
  const kiFlames=(front)=>{for(let i=0;i<9;i++){const an=i/9*6.283+T*.8,sn=Math.sin(an);if((sn>0)!==front)continue;const x=X+Math.cos(an)*15,y=Y+sn*6,h=24+12*Math.sin(T*7+i*1.7),ln=Math.sin(T*3+i)*6;
      ssBlade(x,y,x+ln,y-h,4.5,rgba('#b0102a',(front?.35:.5)*ki),.25);ssBlade(x,y-1,x+ln*.9,y-h*.85,1.4,rgba('#ff8a9a',(front?.7:.5)*ki),.25);}};
  try{ctx.lineCap='round';
    if(sd){const ox=-22+4*Math.sin(T*1.6),oy=-8+2*Math.sin(T*2.3);ctx.fillStyle=rgba('#140c22',.35*sd);ctx.beginPath();ctx.ellipse(X+ox,Y+oy,14,5,0,0,7);ctx.fill();
      ctx.save();ctx.globalAlpha*=.38*sd;ctx.translate(ox,oy);try{inner();}finally{ctx.restore();}
      for(let i=0;i<6;i++){const t=(T*.9+i/6)%1,x=X+ox+Math.sin(i*2.1+T*1.3)*12,y=Y+oy-2-t*46;ssBlade(x,y+7,x+Math.sin(T*4+i)*2,y-7,2.2,rgba(i%2?'#6a50b8':'#2a1a48',.7*(1-t)*sd),.4);}
      ssArcTrail(X+ox,Y+oy,15,.4,T*2,T*2+2.2,4,rgba('#8890c8',.5*sd));}
    if(ev){const cy=Y-64;fg2Glow(X,cy,40,.3*ev,'#ff8a3a');
      for(let i=0;i<14;i++){const an=i/14*6.283+T*.5,l=10+7*Math.sin(T*4+i*1.3),c=Math.cos(an),s=Math.sin(an);ssBlade(X+c*13,cy+s*13,X+c*(16+l),cy+s*(16+l),2.6,rgba(i%2?'#ff7a3a':'#ffd0a0',.75*ev),.2);}
      ctx.fillStyle=rgba('#120816',.8*ev);ctx.beginPath();ctx.arc(X,cy,13,0,7);ctx.fill();ctx.strokeStyle=rgba('#ffe0b0',.9*ev);ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(X,cy,13,T*1.2,T*1.2+2.2);ctx.stroke();}
    if(ss){for(let i=0;i<5;i++){const an=T*1.3+i*1.257;ssArcTrail(X,Y-2,18+3*Math.sin(T*2+i),.42,an,an+1.6,8,rgba(i%2?'#4a3e5e':'#241a34',.8*ss));ssArcTrail(X,Y-12-i*5,12+2*Math.sin(T*3+i),.42,-an,-an-1.3,4,rgba('#6a5a88',.45*ss));}}
    if(ki){fg2Glow(X,Y-24,40,.3*ki*(.75+.25*Math.sin(T*6)),'#ff2a3a');kiFlames(false);}
    if(vc){ctx.strokeStyle=rgba('#9be35a',.35*vc);ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(X,Y,22,9,0,0,7);ctx.stroke();helix(false);}
    if(mi)for(const s of [-1,1]){const ox=s*(17+3*Math.sin(T*2.2+s));ctx.save();ctx.globalAlpha*=.26*mi;ctx.translate(ox,0);try{inner();}finally{ctx.restore();}
      const sx=X+ox+((T*.9+(s>0?.5:0))%1-.5)*22;ssBlade(sx,Y+2,sx+4,Y-46,1.3,rgba('#e8f0ff',.55*mi),.5);}}catch(e){}
  let r;const al=(hid?1:1-.5*ss0)*(1-.3*ev);if(al<1){ctx.save();ctx.globalAlpha*=al;try{r=inner();}finally{ctx.restore();}}else r=inner();
  try{
    if(ki){kiFlames(true);for(let i=0;i<10;i++){const an=i/10*6.283-T*1.6,x=X+Math.cos(an)*25,y=Y+Math.sin(an)*10,tx=-Math.sin(an)*5,ty=Math.cos(an)*2;
        ssBlade(x-tx,y-ty,x+tx,y+ty,1.5,rgba('#ff4a5e',(.55+.3*Math.sin(T*6))*ki),.6);}
      for(let i=0;i<4;i++){const t=(T*1.3+i/4)%1,x=X+Math.sin(i*2.4)*15,y=Y-8-t*52;ssBlade(x,y+6,x,y-6,1.3,rgba('#ff5a6a',.85*(1-t)*ki),.6);}}
    if(vc){helix(true);for(let i=0;i<3;i++){const t=(T*1.1+i/3)%1,x=X+[-12,10,2][i],y=Y-26+t*26;ssBlade(x,y-5-t*2,x,y+3,1.6+t,rgba('#b8ff5a',(1-t*.5)*vc),.7);}}
    if(ss&&!LT)for(let i=0;i<6;i++){const t=(T*.7+i/6)%1,x=X+Math.sin(i*2.7+T)*16,y=Y-6-t*48;ssBlade(x,y+4,x+Math.sin(T*3+i)*2,y-4,1.2,rgba(i%2?'#9a6aff':'#3a2a50',.7*(1-t)*ss),.5);}
    if(mi&&!LT)for(let i=0;i<4;i++){const t=(T*.8+i/4)%1,an=i*1.7+T*.3,x=X+Math.cos(an)*24,y=Y-20+Math.sin(an)*14,s=4*Math.sin(t*Math.PI);
        ssBlade(x-s,y,x+s,y,.8,rgba('#ffffff',.9*mi),.5);ssBlade(x,y-s,x,y+s,.8,rgba('#ffffff',.9*mi),.5);}}catch(e){}
  return r;};}
