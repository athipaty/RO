"use strict";
/* ================= crowns, circlets, wreaths, halos and the odd hats refitted (v2.3.654, owner: "do it all") =================
   The rest of the head items that sat flat on top of the hair. Crowns and circlets are now rings that wrap round the head
   in perspective: the back half is drawn first (behind the hair top), the front half over the hair, and the front of the
   ring turns with the face (H3_TURN), so they read from every angle and while walking. Added to HAT2 (js/hatfit2.js).
   The hoods, helms and caps that already fitted are left as they were. Looks only; stats stay. */
const H3_OL='#2a1c14';
let H3_BK=false; // seen from behind: the front gems and badges are hidden
const h3FS=()=>{ctx.fill();ctx.stroke();};
// a point on a ring round the head: a=PI/2 is the front, turned toward the face by -f*.35
function h3P(x,cy,R,ry,a,f){const t=a-(f&&H8_Y!==null?H8_Y:f*.35);return [x+Math.cos(t)*R,cy+Math.sin(t)*ry,Math.sin(t)];}
// draw one band of a ring between angles a0..a1 (front band: 0..PI; back: PI..2PI), h tall, colour col
function h3Band(x,cy,R,ry,h,a0,a1,col,f,trim){ctx.fillStyle=col;ctx.strokeStyle=H3_OL;ctx.lineWidth=1.3;ctx.beginPath();const N=20;
  for(let i=0;i<=N;i++){const a=a0+(a1-a0)*i/N,[px,py]=h3P(x,cy,R,ry,a,0);i?ctx.lineTo(px,py):ctx.moveTo(px,py);}
  for(let i=N;i>=0;i--){const a=a0+(a1-a0)*i/N,[px,py]=h3P(x,cy,R,ry,a,0);ctx.lineTo(px,py-h);}ctx.closePath();h3FS();
  if(trim){ctx.strokeStyle=trim;ctx.lineWidth=.9;ctx.beginPath();for(let i=0;i<=N;i++){const a=a0+(a1-a0)*i/N,[px,py]=h3P(x,cy,R,ry,a,0);i?ctx.lineTo(px,py-h*.5):ctx.moveTo(px,py-h*.5);}ctx.stroke();}}
// the points of a crown, round the ring; front ones big, back ones smaller and darker
function h3Points(x,cy,R,ry,h,n,f,o,back){const N=H8_Y===null?n:n*2;for(let i=0;i<N;i++){const a=(back&&N===n?Math.PI:0)+Math.PI*(i+.5)/n;const [px,py,dep]=h3P(x,cy,R,ry,a,f);
    if(back?dep>0:dep<0)continue;const w=(o.w||3.4)*(.45+.55*Math.abs(dep)),mid=1-Math.abs(i%n-(n-1)/2)/n,H=(o.ph||7)*(.7+.6*mid)*(back?.75:1);
    ctx.save();ctx.translate(px,py-h+.4);ctx.fillStyle=back?(o.pc2||o.pc):o.pc;ctx.strokeStyle=H3_OL;ctx.lineWidth=1.2;ctx.beginPath();
    if(o.shape==='wave'){ctx.moveTo(-w,0);ctx.quadraticCurveTo(-w*1.1,-H*.8,w*.2,-H);ctx.quadraticCurveTo(w*1.2,-H*.9,w*.6,-H*.55);ctx.quadraticCurveTo(-w*.1,-H*.6,w,0);}
    else if(o.shape==='flame'){ctx.moveTo(-w,0);ctx.quadraticCurveTo(-w*1.1,-H*.5,0,-H);ctx.quadraticCurveTo(w*.2,-H*.6,w*.5,-H*.75);ctx.quadraticCurveTo(w*1.1,-H*.4,w,0);}
    else if(o.shape==='coral'){ctx.restore();ctx.save();ctx.translate(px,py-h+.4);ctx.strokeStyle=H3_OL;ctx.lineCap='round';const col=i%2?o.pc:o.pc2;
      for(const [lw,c] of [[3.6,H3_OL],[2,col]]){ctx.lineWidth=lw;ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-H);ctx.moveTo(0,-H*.45);ctx.lineTo(-w*.9,-H*.8);ctx.moveTo(0,-H*.6);ctx.lineTo(w*.9,-H*.95);ctx.stroke();}ctx.restore();continue;}
    else {ctx.moveTo(-w,0);ctx.lineTo(0,-H);ctx.lineTo(w,0);}
    ctx.closePath();h3FS();
    if(o.glowTip&&!back){ctx.globalAlpha=.5+.3*Math.sin(now*3+i);ctx.fillStyle=o.glowTip;ctx.beginPath();ctx.arc(0,-H*.55,w*.7,0,7);ctx.fill();ctx.globalAlpha=1;}
    if(o.ball){ctx.fillStyle=o.ball;ctx.beginPath();ctx.arc(0,-H-1,1.6,0,7);h3FS();}
    if(!back){ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.moveTo(-w*.5,-1);ctx.lineTo(-w*.1,-H*.75);ctx.lineTo(0,-1);ctx.closePath();ctx.fill();}
    ctx.restore();}}
function h3Gem(px,py,r,col,shape){ctx.fillStyle=col;ctx.strokeStyle=H3_OL;ctx.lineWidth=1;ctx.beginPath();
  if(shape==='diamond'){ctx.moveTo(px,py-r*1.3);ctx.lineTo(px+r,py);ctx.lineTo(px,py+r*1.3);ctx.lineTo(px-r,py);ctx.closePath();}
  else if(shape==='heart'){ctx.moveTo(px,py+r*1.1);ctx.bezierCurveTo(px-r*1.6,py-r*.1,px-r*.9,py-r*1.4,px,py-r*.5);ctx.bezierCurveTo(px+r*.9,py-r*1.4,px+r*1.6,py-r*.1,px,py+r*1.1);ctx.closePath();}
  else ctx.arc(px,py,r,0,7);
  h3FS();ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(px-r*.35,py-r*.4,r*.35,r*.22,-.5,0,7);ctx.fill();}
// a full crown: back points, back band, front band, front points, gems on the front
function h3Crown(x,hy,f,bk,o){const cy=hy-(o.lift||8),R=o.R||13.8,ry=o.ry||4,h=o.bh||4;
  if(o.cap){ctx.fillStyle=o.cap;ctx.strokeStyle=H3_OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(x,cy-h,R*.92,ry+4,0,Math.PI,0);ctx.closePath();h3FS();}
  h3Points(x,cy,R,ry,h,o.n||7,f,o,true);h3Band(x,cy,R,ry,h,Math.PI,Math.PI*2,o.bc2||o.bc,f);
  h3Band(x,cy,R,ry,h,0,Math.PI,o.bc,f,o.trim);h3Points(x,cy,R,ry,h,o.n||7,f,o,false);
  if(o.gems)for(const [a,r,c,sh] of o.gems){const [px,py,dep]=h3P(x,cy,R,ry,Math.PI/2+a,f);if(dep>.15&&!H3_BK)h3Gem(px,py-h*.5,r*(.5+.5*dep),c,sh);}
  if(o.glow){ctx.globalAlpha=.18+.1*Math.sin(now*2.5);ctx.fillStyle=o.glow;ctx.beginPath();ctx.ellipse(x,cy-h-3,R+3,ry+6,0,0,7);ctx.fill();ctx.globalAlpha=1;}}
// a circlet / wreath: a ring with things on it (front only for things that face out)
function h3Ring(x,cy,R,ry,f,w,col,col2,draw){ctx.lineCap='round';
  for(const [a0,a1,c] of [[-.12,Math.PI+.12,col]]){   // only the front half: the back is hidden behind the head
    ctx.beginPath();for(let i=0;i<=18;i++){const [px,py]=h3P(x,cy,R,ry,a0+(a1-a0)*i/18,0);i?ctx.lineTo(px,py):ctx.moveTo(px,py);}
    ctx.strokeStyle=H3_OL;ctx.lineWidth=w+2.4;ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke();
    if(draw)draw(true);}}
function h3Leaf(px,py,a,L,col){ctx.save();ctx.translate(px,py);ctx.rotate(a);ctx.fillStyle=col;ctx.strokeStyle=H3_OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(L*.5,-L*.42,L,0);ctx.quadraticCurveTo(L*.5,L*.42,0,0);ctx.closePath();h3FS();
  ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(1,0);ctx.lineTo(L-1,0);ctx.stroke();ctx.restore();}
function h3Flower(px,py,r,pet,mid,n){ctx.fillStyle=pet;ctx.strokeStyle=H3_OL;ctx.lineWidth=.9;for(let i=0;i<(n||5);i++){const a=i/(n||5)*Math.PI*2;ctx.beginPath();ctx.ellipse(px+Math.cos(a)*r*.7,py+Math.sin(a)*r*.7,r*.62,r*.45,a,0,7);h3FS();}
  ctx.fillStyle=mid;ctx.beginPath();ctx.arc(px,py,r*.45,0,7);h3FS();}
function h3Feather(px,py,a,L,col,bar,tip){ctx.save();ctx.translate(px,py);ctx.rotate(a);ctx.fillStyle=col;ctx.strokeStyle=H3_OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(L*.15,-L*.2,L*.45,-L*.2);ctx.quadraticCurveTo(L*.95,-L*.15,L,0);ctx.quadraticCurveTo(L*.6,L*.12,0,0);ctx.closePath();h3FS();
  if(bar){ctx.strokeStyle=bar;ctx.lineWidth=1.3;for(const u of [.35,.55,.75]){ctx.beginPath();ctx.moveTo(L*u,-L*.17);ctx.lineTo(L*u-1,L*.08);ctx.stroke();}}
  if(tip){ctx.fillStyle=tip;ctx.beginPath();ctx.moveTo(L*.8,-L*.12);ctx.quadraticCurveTo(L,-L*.05,L,0);ctx.quadraticCurveTo(L*.9,L*.06,L*.78,L*.05);ctx.closePath();ctx.fill();}
  ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(L*.5,-L*.05,L*.97,0);ctx.stroke();ctx.restore();}
function h3Star(px,py,r,col){ctx.fillStyle=col;ctx.strokeStyle=H3_OL;ctx.lineWidth=.9;ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;ctx.lineTo(px+Math.cos(a)*rr,py+Math.sin(a)*rr);}ctx.closePath();h3FS();}
// rings of a circlet: centred a little lower than a crown, round the hair over the brow
const H3C={cy:-7.5,R:15.8,ry:5.2};
Object.assign(HAT2,{
  // ---- crowns ----
  crown(x,hy,f,bk){h3Crown(x,hy,f,bk,{n:5,ph:8,pc:'#f4c84a',pc2:'#c8982a',bc:'#f0c040',bc2:'#b8862a',trim:'#fff2b0',gems:[[0,2.4,'#d8402a'],[-.7,1.4,'#d8402a'],[.7,1.4,'#d8402a']],glow:'#ffb04a'});return true;},
  moltencrown(x,hy,f,bk){h3Crown(x,hy,f,bk,{n:7,ph:8,w:3,pc:'#2e2626',pc2:'#1a1414',bc:'#2a2020',bc2:'#1a1414',trim:'#ff8a2a',glowTip:'#ff8a2a',gems:[[0,1.9,'#ffa03a'],[-.5,1.5,'#ffa03a'],[.5,1.5,'#ffa03a']],glow:'#ff6a1a'});return true;},
  ambercrown(x,hy,f,bk){h3Crown(x,hy,f,bk,{n:5,ph:6,shape:'flame',pc:'#e8b040',pc2:'#b8822a',bc:'#e0a830',bc2:'#a8782a',trim:'#fff0b0',gems:[[0,2,'#ff8a1a'],[-.6,1.5,'#ff9a2a'],[.6,1.5,'#ff9a2a']]});return true;},
  tidecrown(x,hy,f,bk){h3Crown(x,hy,f,bk,{n:6,ph:8,w:3.6,shape:'wave',pc:'#3a90d0',pc2:'#2a6aa8',bc:'#3a80c0',bc2:'#2a5a90',trim:'#e8f4ff',gems:[[0,2.6,'#f4f8ff']]});return true;},
  hollowcrown(x,hy,f,bk){h3Crown(x,hy,f,bk,{n:5,ph:10,w:3.6,pc:'#2a2040',pc2:'#1a1428',bc:'#2a2040',bc2:'#1a1428',trim:'#9a70e0',gems:[[-.45,1.9,'#d0b0ff'],[.45,1.9,'#d0b0ff']],glow:'#9a70e0'});return true;},
  regentcrown(x,hy,f,bk){h3Crown(x,hy,f,bk,{n:7,ph:9,w:3,pc:'#e0d8f4',pc2:'#b0a8d0',bc:'#d8d0f0',bc2:'#a8a0c8',trim:'#9a90c8',gems:[[0,2,'#ffffff','diamond'],[-.6,1.5,'#8ad0f0'],[.6,1.5,'#8ad0f0']]});return true;},
  sirencrown(x,hy,f,bk){h3Crown(x,hy,f,bk,{n:7,ph:8,w:2.8,pc:'#4a8ad8',pc2:'#2e5ea8',bc:'#f4f2ec',bc2:'#c8c4bc',gems:[[0,2.6,'#f4c8b0','diamond'],[-.4,1.2,'#ffffff'],[.4,1.2,'#ffffff'],[-.8,1.2,'#ffffff'],[.8,1.2,'#ffffff']]});return true;},
  sigilcrown(x,hy,f,bk){h3Crown(x,hy,f,bk,{n:5,ph:8,pc:'#f4c040',pc2:'#c8922a',ball:'#ffffff',bc:'#f0b830',bc2:'#b8822a',trim:'#fff2b0',cap:'#8a1a2a',gems:[[0,3,'#e83a4a','heart'],[-.75,1.6,'#2a6ad8'],[.75,1.6,'#2a6ad8']],glow:'#ffd86a'});return true;},
  pearlcrest(x,hy,f,bk){h3Crown(x,hy,f,bk,{n:6,ph:9,w:2.4,shape:'coral',pc:'#f08aa8',pc2:'#3a9ad8',bc:'#f4f0e8',bc2:'#c8c0b0',gems:[[0,1.8,'#ffffff'],[-.5,1.3,'#ffffff'],[.5,1.3,'#ffffff']]});return true;},
  // ---- circlets and wreaths ----
  eagleplume(x,hy,f,bk){const s=f<0?-1:1,cy=hy+H3C.cy;h3Ring(x,cy,H3C.R,H3C.ry,f,2.6,'#7a5432','#5a3a22',front=>{
      if(front){const [px,py,d]=h3P(x,cy,H3C.R,H3C.ry,Math.PI/2,f);if(d>.2&&!H3_BK){ctx.fillStyle='#e8c25a';ctx.strokeStyle=H3_OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(px-2,py-1.8,4,3.6,1);h3FS();}}});
    const [px,py]=H8_Y!==null&&bk?[x+s*H3C.R*.9,cy+1]:h3P(x,cy,H3C.R,H3C.ry,Math.PI*(s>0?.85:.15),f);h3Feather(px,py,-Math.PI/2-(H8_Y!==null&&bk?-s:s)*.75+H2_SW*.04,22,'#f0e4cc','#8a5a32','#4a3020');return true;},
  reedcrown(x,hy,f,bk){const cy=hy+H3C.cy;
    for(const [a,L] of [[.08,10],[.5,13],[.92,9]]){let [px,py,d]=h3P(x,cy,H3C.R,H3C.ry,Math.PI*a,f);if(d<-.2)py+=1.5;const sw=H2_SW*.5;ctx.strokeStyle=H3_OL;ctx.lineWidth=3.2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(px,py);ctx.quadraticCurveTo(px,py-L*.5,px+sw,py-L);ctx.stroke();ctx.strokeStyle='#6a9a3a';ctx.lineWidth=1.8;ctx.stroke();
      ctx.fillStyle='#7a4a2a';ctx.strokeStyle=H3_OL;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(px+sw,py-L-1,2.2,4,0,0,7);h3FS();}
    h3Ring(x,cy,H3C.R,H3C.ry,f,3.4,'#a8c878','#7a9a50',front=>{if(!front)return;ctx.strokeStyle='rgba(60,90,30,.6)';ctx.lineWidth=.8;for(let i=0;i<10;i++){const [px,py]=h3P(x,cy,H3C.R,H3C.ry,Math.PI*(i+.5)/10,0);ctx.beginPath();ctx.moveTo(px-1.3,py-1.4);ctx.lineTo(px+1.3,py+1.4);ctx.stroke();}});return true;},
  antlercrown(x,hy,f,bk){const cy=hy+H3C.cy;
    for(const k of H8_Y>0?[-1,1].reverse():[-1,1]){const [px,py,d]=h3P(x,cy,H3C.R,H3C.ry,k>0?Math.PI*.02:Math.PI*.98,f);ctx.save();ctx.translate(px,py-1-(d<-.5?2.5:0));if(H8_Y!==null)ctx.scale(k*h8Out(k),1);ctx.rotate(k*.25+H2_SW*.02);ctx.lineCap='round';
      for(const [lw,c] of [[4,H3_OL],[2.2,'#d8bc8a']]){ctx.lineWidth=lw;ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(k*3,-8,k*8,-15);ctx.moveTo(k*2,-6);ctx.lineTo(-k*1.5,-11);ctx.moveTo(k*5,-11);ctx.lineTo(k*3.5,-17);ctx.moveTo(k*6.5,-13);ctx.lineTo(k*11.5,-15.5);ctx.stroke();}ctx.restore();}
    h3Ring(x,cy,H3C.R,H3C.ry,f,2.8,'#7a5432','#5a3a22',front=>{if(!front)return;const [px,py,d]=h3P(x,cy,H3C.R,H3C.ry,Math.PI/2,f);if(d>.2&&!H3_BK)h3Gem(px,py,1.6,'#e8c25a');});return true;},
  tempestplume(x,hy,f,bk){const s=f<0?-1:1,cy=hy+H3C.cy;
    for(let i=0;i<3;i++){const [px,py]=H8_Y!==null&&bk?[x+s*H3C.R*.9,cy+1]:h3P(x,cy,H3C.R,H3C.ry,Math.PI*(s>0?.9:.1),f);h3Feather(px,py,-Math.PI/2-(H8_Y!==null&&bk?-s:s)*(.35+i*.32)+H2_SW*.04,15-i*1.5,'#9adcf8',null,'#4aa8e0');}
    h3Ring(x,cy,H3C.R,H3C.ry,f,2.8,'#dfe3ea','#a8b0bc',front=>{if(!front)return;const [px,py,d]=h3P(x,cy,H3C.R,H3C.ry,Math.PI/2,f);if(d>.2&&!H3_BK){ctx.fillStyle='#f0d040';ctx.strokeStyle=H3_OL;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(px+1,py-4);ctx.lineTo(px-2,py+.4);ctx.lineTo(px,py+.4);ctx.lineTo(px-1,py+4);ctx.lineTo(px+2.2,py-.6);ctx.lineTo(px+.2,py-.6);ctx.closePath();h3FS();}});
    if(Math.sin(now*4)>.6&&!(H8_Y!==null&&bk)){const [px,py]=h3P(x,cy,H3C.R,H3C.ry,Math.PI*(s>0?.9:.1),f);ctx.strokeStyle='#f0e050';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(px-s*10,py-18);ctx.lineTo(px-s*7,py-14);ctx.lineTo(px-s*9,py-13);ctx.lineTo(px-s*6,py-9);ctx.stroke();}
    return true;},
  arcanecirclet(x,hy,f,bk){const cy=hy+H3C.cy;
    for(let i=0;i<3;i++){const a=now*1.2+i*2.09,px=x+Math.cos(a)*19,py=cy-6+Math.sin(a)*4;ctx.globalAlpha=.5+.4*Math.sin(a);ctx.fillStyle='#c8a8ff';ctx.beginPath();ctx.arc(px,py,1.7,0,7);ctx.fill();}ctx.globalAlpha=1;
    h3Ring(x,cy,H3C.R,H3C.ry,f,2.6,'#e8c25a','#a88a3a',front=>{if(!front)return;const [px,py,d]=h3P(x,cy,H3C.R,H3C.ry,Math.PI/2,f);if(d>.2&&!H3_BK){ctx.globalAlpha=.4+.2*Math.sin(now*3);ctx.fillStyle='#b090ff';ctx.beginPath();ctx.arc(px,py-1,5.5,0,7);ctx.fill();ctx.globalAlpha=1;h3Gem(px,py-1,3,'#9a70e0','diamond');}});return true;},
  blossomcrown(x,hy,f,bk){const cy=hy+H3C.cy;h3Ring(x,cy,H3C.R,H3C.ry,f,2.4,'#5a9a3a','#3e7a2a',front=>{
      for(let i=0;i<(H8_Y===null?7:14);i++){const a=(front?0:Math.PI)+Math.PI*(i+.5)/7,[px,py,d]=h3P(x,cy,H3C.R,H3C.ry,a,f);if(front?d<0:d>0)continue;
        h3Leaf(px,py,(i%2?-.6:.6)+Math.PI*(i%2),4.5,'#6ab850');h3Flower(px,py-1.4,front?3.2:2.4,i%2?'#f8a8c8':'#fcc8dc','#ffe07a');}});return true;},
  breezecirclet(x,hy,f,bk){const cy=hy+H3C.cy;h3Ring(x,cy,H3C.R,H3C.ry,f,2.2,'#5a9a3a','#3e7a2a',front=>{
      for(let i=0;i<(H8_Y===null?8:16);i++){const a=(front?0:Math.PI)+Math.PI*(i+.5)/8,[px,py,d]=h3P(x,cy,H3C.R,H3C.ry,a,f);if(front?d<0:d>0)continue;
        h3Leaf(px,py,-Math.PI/2+(i%2?-.7:.7)+H2_SW*.05,6.5,i%2?'#7fc860':'#5aa848');if(front&&i%3===1)h3Flower(px,py-1,2.6,'#ffffff','#ffd84a',6);}});
    for(let i=0;i<2;i++){const q=(now*.35+i*.5)%1,px=x+(i?1:-1)*(16+q*10),py=cy-4-q*8+Math.sin(now*3+i)*2;ctx.globalAlpha=1-q;h3Leaf(px,py,now*2+i,4,'#8ad870');}ctx.globalAlpha=1;return true;},
  aurelcirclet(x,hy,f,bk){const cy=hy+H3C.cy;h3Ring(x,cy,H3C.R,H3C.ry,f,2.4,'#e8c25a','#a88a3a',front=>{
      for(let i=0;i<(H8_Y===null?8:16);i++){const a=(front?0:Math.PI)+Math.PI*(i+.5)/8,[px,py,d]=h3P(x,cy,H3C.R,H3C.ry,a,f);if(front?d<0:d>0)continue;const side=Math.cos(a-f*.35)>0?1:-1;h3Leaf(px,py,-Math.PI/2-side*.9,5.5,'#f0cc5a');}
      if(front){const [px,py,d]=h3P(x,cy,H3C.R,H3C.ry,Math.PI/2,f);if(d>.2&&!H3_BK){ctx.fillStyle='#e8e0c8';ctx.strokeStyle=H3_OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(px-3.2,py);ctx.lineTo(px-3.2,py-6);ctx.lineTo(px,py-10);ctx.lineTo(px+3.2,py-6);ctx.lineTo(px+3.2,py);ctx.closePath();h3FS();
        ctx.strokeStyle='#e8c25a';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(px,py-8);ctx.lineTo(px,py-1.5);ctx.moveTo(px-1.8,py-5.5);ctx.lineTo(px+1.8,py-5.5);ctx.stroke();}}});return true;},
  viperfang(x,hy,f,bk){const cy=hy+H3C.cy;
    if(!bk){const [px,py]=h3P(x,cy,H3C.R,H3C.ry,Math.PI/2,f);for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.32+H2_SW*.03;h3Leaf(px,py-1,a,11-Math.abs(i-3)*1.2,i%2?'#3e8a3a':'#5aa848');}}
    h3Ring(x,cy,H3C.R,H3C.ry,f,3.4,'#7a4a2a','#5a3420',front=>{if(!front)return;for(let i=0;i<5;i++){const [px,py,d]=h3P(x,cy,H3C.R,H3C.ry,Math.PI*(.18+i*.16),f);if(d>.1)h3Gem(px,py,1.5*(.6+.4*d),i===2?'#e83a2a':'#f0c040');}});return true;},
  glenmoss(x,hy,f,bk){const cy=hy+H3C.cy;h3Ring(x,cy,H3C.R,H3C.ry,f,4,'#4a8a3a','#2e6a26',front=>{
      for(let i=0;i<(H8_Y===null?4:8);i++){const a=(front?0:Math.PI)+Math.PI*(i+.5)/4,[px,py,d]=h3P(x,cy,H3C.R,H3C.ry,a,f);if(front?d<0:d>0)continue;const sc=front?1:.75;
        ctx.strokeStyle=H3_OL;ctx.lineWidth=1;ctx.fillStyle='#f4ecd8';ctx.beginPath();ctx.roundRect(px-1,py-4*sc,2,4*sc,.6);h3FS();ctx.fillStyle=i%2?'#d83a2a':'#e8a040';ctx.beginPath();ctx.ellipse(px,py-4*sc,3.2*sc,2.2*sc,0,Math.PI,0);ctx.closePath();h3FS();
        ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(px-1*sc,py-5*sc,.6,0,7);ctx.arc(px+1.2*sc,py-4.6*sc,.5,0,7);ctx.fill();}
      if(front){const [px,py,d]=h3P(x,cy,H3C.R,H3C.ry,Math.PI/2,f);if(d>.2&&!H3_BK){ctx.globalAlpha=.4+.2*Math.sin(now*2.5);ctx.fillStyle='#8ae0ff';ctx.beginPath();ctx.arc(px,py,4.5,0,7);ctx.fill();ctx.globalAlpha=1;h3Gem(px,py,2.4,'#8ae0ff');}}});
    for(let i=0;i<2;i++){const q=(now*.4+i*.5)%1;ctx.globalAlpha=(1-q)*.8;ctx.fillStyle='#c8f0a0';ctx.beginPath();ctx.arc(x+(i?12:-10),cy-6-q*10,1,0,7);ctx.fill();}ctx.globalAlpha=1;return true;},
  thornhelm(x,hy,f,bk){const cy=hy-12,R=15.4,ry=4.6;
    for(const k of [0,1]){ctx.beginPath();for(let i=0;i<=30;i++){const a=i/30*Math.PI*2,[px,py]=h3P(x,cy,R,ry,a,0);const tw=Math.sin(a*9+k*Math.PI)*1.4;i?ctx.lineTo(px,py+tw):ctx.moveTo(px,py+tw);}
      ctx.strokeStyle=H3_OL;ctx.lineWidth=5.4;ctx.stroke();ctx.strokeStyle=k?'#5a3a22':'#7a5432';ctx.lineWidth=3.4;ctx.stroke();}
    for(let i=0;i<14;i++){const a=i/14*Math.PI*2,[px,py,d]=h3P(x,cy,R,ry,a,f);const L=5+(i%3)*1.6,ox=Math.cos(a-f*.35);ctx.fillStyle=d>0?'#f0e8d0':'#c8c0a8';ctx.strokeStyle=H3_OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(px-1.4,py);ctx.lineTo(px+ox*L*.7,py-L*(d>0?.8:1));ctx.lineTo(px+1.4,py);ctx.closePath();h3FS();}
    return true;},
  // ---- halos and diadems ----
  rimehalo(x,hy,f,bk){const cy=hy-25+Math.sin(now*2)*1,R=13,ry=3.6;ctx.lineCap='round';
    ctx.globalAlpha=.3;ctx.strokeStyle='#bfefff';ctx.lineWidth=7;ctx.beginPath();ctx.ellipse(x,cy,R,ry,0,0,7);ctx.stroke();ctx.globalAlpha=1;
    ctx.strokeStyle=H3_OL;ctx.lineWidth=4.6;ctx.beginPath();ctx.ellipse(x,cy,R,ry,0,0,7);ctx.stroke();ctx.strokeStyle='#d8f6ff';ctx.lineWidth=2.6;ctx.stroke();
    ctx.strokeStyle='#ffffff';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,cy-.5,R,ry,0,Math.PI*1.1,Math.PI*1.6);ctx.stroke();
    for(let i=0;i<4;i++){const a=now*.8+i*1.57,[px,py,d]=[x+Math.cos(a)*R,cy+Math.sin(a)*ry,Math.sin(a)];ctx.save();ctx.translate(px,py);ctx.rotate(a);ctx.fillStyle='#f4fcff';ctx.strokeStyle=H3_OL;ctx.lineWidth=.9;const r=(d>0?2.4:1.7);
      ctx.beginPath();for(let j=0;j<8;j++){const b=j*Math.PI/4,rr=j%2?r*.4:r;ctx.lineTo(Math.cos(b)*rr,Math.sin(b)*rr);}ctx.closePath();h3FS();ctx.restore();}
    return true;},
  starfall(x,hy,f,bk){const cy=hy-17,R=17,ry=4.4;
    for(let i=0;i<4;i++){const a=now*.7+i*1.57;if(Math.sin(a)>0)continue;h3Star(x+Math.cos(a)*(R+3),cy-5+Math.sin(a)*(ry+2),2,'#d8c060');}
    ctx.strokeStyle=H3_OL;ctx.lineWidth=4.2;ctx.beginPath();ctx.ellipse(x,cy,R,ry,0,0,7);ctx.stroke();ctx.strokeStyle='#f0c860';ctx.lineWidth=2.4;ctx.stroke();
    const [px,py,d]=h3P(x,cy,R,ry,Math.PI/2,f);if(!bk){ctx.globalAlpha=.35+.2*Math.sin(now*2.6);ctx.fillStyle='#e8e0ff';ctx.beginPath();ctx.arc(px,py-1,5.5,0,7);ctx.fill();ctx.globalAlpha=1;h3Gem(px,py-1,2.8,'#f4f0ff');}
    for(let i=0;i<4;i++){const a=now*.7+i*1.57;if(Math.sin(a)<=0)continue;h3Star(x+Math.cos(a)*(R+3),cy-5+Math.sin(a)*(ry+2),2.8,'#ffe070');}
    return true;},
  // ---- the odd ones ----
  gourdhat(x,hy,f,bk){const s=f<0?-1:1;ctx.strokeStyle=H3_OL;ctx.lineWidth=1.4;
    ctx.fillStyle='#e8892a';ctx.beginPath();ctx.moveTo(x-17,hy+.5);ctx.quadraticCurveTo(x-20,hy-22,x,hy-23);ctx.quadraticCurveTo(x+20,hy-22,x+17,hy+.5);ctx.quadraticCurveTo(x,hy-5,x-17,hy+.5);ctx.closePath();h3FS();
    ctx.strokeStyle='rgba(140,60,10,.5)';ctx.lineWidth=1.1;for(const k of [-.62,-.25,.25,.62]){ctx.beginPath();ctx.moveTo(x+k*17,hy-2-Math.abs(k)*2);ctx.quadraticCurveTo(x+k*21,hy-12,x+k*7,hy-22.6);ctx.stroke();}
    ctx.strokeStyle=H3_OL;ctx.lineWidth=1.4;ctx.fillStyle='#c86a1a';ctx.beginPath();ctx.moveTo(x-17,hy+.5);ctx.quadraticCurveTo(x,hy-5,x+17,hy+.5);ctx.lineTo(x+16.4,hy-2.4);ctx.quadraticCurveTo(x,hy-8,x-16.4,hy-2.4);ctx.closePath();h3FS();
    ctx.fillStyle='#5a7a2a';ctx.beginPath();ctx.moveTo(x-1.6,hy-22);ctx.quadraticCurveTo(x-1,hy-27,x+s*3,hy-28.6);ctx.lineTo(x+s*3.6,hy-26.6);ctx.quadraticCurveTo(x+1.6,hy-26,x+1.8,hy-22);ctx.closePath();h3FS();
    h3Leaf(x+1,hy-24,-s*.6+H2_SW*.04,8,'#6ab850');
    if(H8_Y===null?!bk:Math.cos(H8_Y)>-.1){const g=.7+.3*Math.sin(now*6)*Math.sin(now*2.3),q=H8_Y===null||Math.abs(H8_Y)<.6?1:.6,cx=q===1?x+f*3:x+(H8_Y>0?9:-9);ctx.save();ctx.translate(cx,0);ctx.scale(q,1);ctx.translate(-cx,0);ctx.fillStyle=`rgba(255,${200+30*g|0},80,1)`;ctx.strokeStyle=H3_OL;ctx.lineWidth=1;
      for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(cx+k*6.5,hy-11);ctx.lineTo(cx+k*3,hy-11);ctx.lineTo(cx+k*4.8,hy-15);ctx.closePath();h3FS();}
      ctx.beginPath();ctx.moveTo(cx-6,hy-7.6);ctx.lineTo(cx+6,hy-7.6);ctx.lineTo(cx+3,hy-5.8);ctx.lineTo(cx+1,hy-7);ctx.lineTo(cx-1,hy-5.8);ctx.lineTo(cx-3,hy-7);ctx.closePath();h3FS();
      ctx.globalAlpha=.25*g;ctx.fillStyle='#ffd060';ctx.beginPath();ctx.ellipse(cx,hy-10,11,7,0,0,7);ctx.fill();ctx.globalAlpha=1;ctx.restore();}
    ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.ellipse(x-f*9,hy-15,2.6,4.6,-f*.3,0,7);ctx.fill();return true;},
  lanternhat(x,hy,f,bk){ctx.strokeStyle=H3_OL;ctx.lineWidth=1.4;const g=.75+.25*Math.sin(now*3)*Math.sin(now*1.7);
    ctx.globalAlpha=.25*g;ctx.fillStyle='#ffc860';ctx.beginPath();ctx.ellipse(x,hy-12,22,16,0,0,7);ctx.fill();ctx.globalAlpha=1;
    ctx.fillStyle='#ff9a3a';ctx.beginPath();ctx.moveTo(x-15.6,hy-1);ctx.quadraticCurveTo(x-18,hy-12,x-13,hy-21);ctx.lineTo(x+13,hy-21);ctx.quadraticCurveTo(x+18,hy-12,x+15.6,hy-1);ctx.quadraticCurveTo(x,hy-5,x-15.6,hy-1);ctx.closePath();h3FS();
    ctx.fillStyle=`rgba(255,230,140,${.55*g})`;ctx.beginPath();ctx.ellipse(x+f*2,hy-11,8,6.5,0,0,7);ctx.fill();
    ctx.strokeStyle='rgba(150,60,10,.6)';ctx.lineWidth=1;for(const k of [-.6,-.2,.2,.6]){ctx.beginPath();ctx.moveTo(x+k*14,hy-20.5);ctx.quadraticCurveTo(x+k*19,hy-11,x+k*15.6,hy-2.5);ctx.stroke();}
    ctx.strokeStyle=H3_OL;ctx.lineWidth=1.3;ctx.fillStyle='#2a1c14';ctx.beginPath();ctx.roundRect(x-14,hy-24,28,4,1.4);h3FS();ctx.beginPath();ctx.moveTo(x-16.4,hy-.6);ctx.quadraticCurveTo(x,hy-4.6,x+16.4,hy-.6);ctx.lineTo(x+16,hy-3.6);ctx.quadraticCurveTo(x,hy-7.6,x-16,hy-3.6);ctx.closePath();h3FS();
    ctx.strokeStyle='#c83a2a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,hy-24);ctx.lineTo(x,hy-27);ctx.stroke();ctx.fillStyle='#c83a2a';ctx.strokeStyle=H3_OL;ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,hy-28,1.8,0,7);h3FS();
    return true;},
  bogwitch(x,hy,f,bk){ctx.strokeStyle=H3_OL;ctx.lineWidth=1.4;const sw=H2_SW*.4;
    ctx.fillStyle='#3e7a3a';ctx.beginPath();ctx.moveTo(x-23,hy-3+sw);ctx.quadraticCurveTo(x-22,hy-12,x,hy-12.5);ctx.quadraticCurveTo(x+22,hy-12,x+23,hy-3-sw);ctx.quadraticCurveTo(x+12,hy-.5,x+3,hy-2);ctx.lineTo(x,hy-(H8_Y===null||Math.abs(H8_Y)<.6?7:2));ctx.lineTo(x-3,hy-2);ctx.quadraticCurveTo(x-12,hy-.5,x-23,hy-3+sw);ctx.closePath();h3FS();   // the lily pad draped over, with its notch
    ctx.strokeStyle='rgba(20,60,20,.5)';ctx.lineWidth=.8;for(const a of [-2.6,-2.1,-1.6,-1.1,-.6]){ctx.beginPath();ctx.moveTo(x,hy-9);ctx.lineTo(x+Math.cos(a)*20,hy-6+Math.sin(a)*-1.5+3);ctx.stroke();}
    ctx.strokeStyle=H3_OL;ctx.lineWidth=1.4;ctx.fillStyle='#4e8a3a';ctx.beginPath();ctx.moveTo(x-12,hy-10);ctx.quadraticCurveTo(x-12,hy-21,x,hy-21.5);ctx.quadraticCurveTo(x+12,hy-21,x+12,hy-10);ctx.quadraticCurveTo(x,hy-13,x-12,hy-10);ctx.closePath();h3FS();
    const px=x-f*5,py=hy-20;for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.42;ctx.fillStyle=i%2?'#f8c8e0':'#fce0ee';ctx.beginPath();ctx.ellipse(px+Math.cos(a)*3,py+Math.sin(a)*3,1.8,3.6,a+Math.PI/2,0,7);h3FS();}
    ctx.fillStyle='#ffd84a';ctx.beginPath();ctx.arc(px,py,1.8,0,7);h3FS();
    const q=(now*.6)%1;if(q<.6){ctx.fillStyle='rgba(160,210,255,.85)';ctx.beginPath();ctx.ellipse(x+19,hy-2+q*9,1,1.5,0,0,7);ctx.fill();}
    ctx.fillStyle='rgba(255,255,255,.28)';ctx.beginPath();ctx.ellipse(x-f*6,hy-17,3.4,1.4,-f*.3,0,7);ctx.fill();return true;},
  redrockvisor(x,hy,f,bk){ctx.strokeStyle=H3_OL;ctx.lineWidth=1.4;
    h2Dome(x,hy-2,14.6,17,0,'#a8442a');ctx.fillStyle='rgba(0,0,0,.14)';ctx.beginPath();ctx.moveTo(x+f*4,hy-19);ctx.quadraticCurveTo(x+f*15,hy-16,x+f*14.6,hy-2.4);ctx.lineTo(x+f*8,hy-5);ctx.closePath();ctx.fill();
    ctx.strokeStyle=H3_OL;ctx.lineWidth=1.3;ctx.fillStyle='#e8a050';ctx.beginPath();ctx.moveTo(x+f*2,hy-3.6);ctx.quadraticCurveTo(x+f*14,hy-4.6,x+f*22,hy-1.4);ctx.quadraticCurveTo(x+f*13,hy+.6,x+f*1,hy-1);ctx.closePath();h3FS();   // the visor
    ctx.fillStyle='#5a3a22';ctx.beginPath();ctx.moveTo(x-14.8,hy-9);ctx.quadraticCurveTo(x,hy-14.5,x+14.8,hy-9);ctx.lineTo(x+14.6,hy-12);ctx.quadraticCurveTo(x,hy-17.5,x-14.6,hy-12);ctx.closePath();h3FS();   // goggle strap
    if(!bk)for(const k of [-1,1]){const gx=x+f*1+k*5.4,gy=hy-12.4;ctx.fillStyle='#8a9098';ctx.beginPath();ctx.arc(gx,gy,4.2,0,7);h3FS();ctx.fillStyle='#ffa030';ctx.beginPath();ctx.arc(gx,gy,2.9,0,7);ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.ellipse(gx-1,gy-1,1.1,.7,-.5,0,7);ctx.fill();}
    return true;}});
// every drawing here learns whether it is seen from behind
for(const k of ['crown','moltencrown','ambercrown','tidecrown','hollowcrown','regentcrown','sirencrown','sigilcrown','pearlcrest','eagleplume','reedcrown','antlercrown','tempestplume','arcanecirclet','blossomcrown','breezecirclet','aurelcirclet','viperfang','glenmoss','thornhelm','rimehalo','starfall','gourdhat','lanternhat','bogwitch','redrockvisor']){const fn=HAT2[k];HAT2[k]=(x,hy,f,bk)=>{H3_BK=!!bk&&H8_Y===null;return fn(x,hy,f,bk);};}
// the region-chest hats use their own ids; point them at the drawings above
for(const [id,fn] of Object.entries({rc_meadow_h:'breezecirclet',rc_fen_h:'bogwitch',rc_grotto_h:'pearlcrest',rc_starfall_h:'starfall',rc_ruins_h:'aurelcirclet',
  rc_jungle_h:'viperfang',rc_thornmere_h:'thornhelm',rc_canyon_h:'redrockvisor',rc_glen_h:'glenmoss',rc_coast_h:'sirencrown'}))HAT2[id]=HAT2[fn];
