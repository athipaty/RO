"use strict";
/* ================= worn hats redrawn to fit the head (v2.3.650, owner: the job headpieces "look fit on the head, not like
   the current head outfit"; "let's improve the head gear") =================
   The older hats were small drawings scaled up and set on top of the hair bun, so hair poked out below them. These are
   drawn in the new art's style at the head's own size (head centre x,hy, radius about 12.5), covering the hair down to the
   brow, like js/jobhead.js. The shop and bag icons still use drawHat, unchanged. Only the look changes; stats stay.
   hat2(id,x,hy,f,bk) draws one and returns true, or returns false so the old hat is drawn.
   window.HAT2_OFF = true goes back to the old hats (for comparing). */
const H2_OL='#2a1c14';
let H8_Y=null; // (v2.3.820) how far the head is turned: 0 to you, PI/2 to the right, PI away; null = the old way (js/hatdir8.js sets it)
const h2FS=()=>{ctx.fill();ctx.stroke();};
// a dome over the head, from the brow (hy+b) up to hy-top, w wide
function h2Dome(x,hy,w,top,b,col){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x-w,hy+b);ctx.quadraticCurveTo(x-w-.6,hy-top,x,hy-top-.4);ctx.quadraticCurveTo(x+w+.6,hy-top,x+w,hy+b);
  ctx.quadraticCurveTo(x,hy+b-5,x-w,hy+b);ctx.closePath();h2FS();}
function h2Shine(x,y,rx,ry,a){ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.ellipse(x,y,rx,ry,a,0,7);ctx.fill();}
const HAT2={
  // (v2.3.653) a wreath of twisted thorny vines wrapped round the head over the hair, leaves, sharp thorns and a red rose
  thorncrown(x,hy,f,bk){const s=f<0?-1:1,sw=H2_SW*.05,cy=hy-12,R=15.4,ry=4.6;
    const pt=a=>[x+Math.cos(a)*R,cy+Math.sin(a)*ry];   // a=0 right, PI/2 front
    // the back of the ring (thin, behind the hair top) then two twisted vines across the front
    ctx.strokeStyle=H2_OL;ctx.lineWidth=4.6;ctx.lineCap='round';ctx.beginPath();ctx.ellipse(x,cy,R,ry,0,Math.PI,Math.PI*2);ctx.stroke();ctx.strokeStyle='#3e6a2a';ctx.lineWidth=2.6;ctx.stroke();
    for(const k of [0,1]){ctx.beginPath();for(let i=0;i<=24;i++){const a=i/24*Math.PI,[px,py]=pt(a);const tw=Math.sin(a*7+k*Math.PI)*1.3;i?ctx.lineTo(px,py+tw):ctx.moveTo(px,py+tw);}
      ctx.strokeStyle=H2_OL;ctx.lineWidth=5.2;ctx.stroke();ctx.strokeStyle=k?'#4e8a3a':'#6aa848';ctx.lineWidth=3.2;ctx.stroke();}
    // thorns pointing out and up all round
    ctx.lineWidth=1;ctx.strokeStyle=H2_OL;for(let i=0;i<11;i++){const a=Math.PI*(-.05+i*.11),[px,py]=pt(a),back=Math.sin(a)<0;if(back)continue;
      const L=5+(i%3)*1.4,ox=Math.cos(a)*.9,oy=-.9;ctx.fillStyle='#d8d0a8';ctx.beginPath();ctx.moveTo(px-1.3,py);ctx.lineTo(px+ox*L*.6,py+oy*L);ctx.lineTo(px+1.3,py);ctx.closePath();h2FS();}
    for(const a of [Math.PI*1.15,Math.PI*1.5,Math.PI*1.85]){const [px,py]=pt(a);ctx.fillStyle='#c8c0a0';ctx.beginPath();ctx.moveTo(px-1.1,py);ctx.lineTo(px,py-6);ctx.lineTo(px+1.1,py);ctx.closePath();h2FS();}
    // a few leaves
    const leaf=(a,rot,L,col)=>{const [px,py]=pt(a);ctx.save();ctx.translate(px,py);ctx.rotate(rot+sw);ctx.fillStyle=col;ctx.strokeStyle=H2_OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(L*.5,-L*.45,L,0);ctx.quadraticCurveTo(L*.5,L*.4,0,0);ctx.closePath();h2FS();ctx.restore();};
    leaf(Math.PI*.12,-.6,5.5,'#7fc860');leaf(Math.PI*.88,Math.PI+.6,5.5,'#6ab850');leaf(Math.PI*.5,-1.9,4.6,'#7fc860');
    // the rose, on the far side of the face
    const rA=H8_Y===null?Math.PI*(s>0?.72:.28):Math.PI/2-H8_Y+s*.95;if(Math.sin(rA)>-.2){const [px,py]=pt(rA);ctx.fillStyle='#b81e3a';ctx.strokeStyle=H2_OL;ctx.lineWidth=1.1;
      for(let i=0;i<5;i++){const a=i/5*Math.PI*2+.3;ctx.beginPath();ctx.ellipse(px+Math.cos(a)*1.9,py-1+Math.sin(a)*1.6,2.1,1.7,a,0,7);h2FS();}
      ctx.fillStyle='#e04a6a';ctx.beginPath();ctx.arc(px,py-1,1.9,0,7);h2FS();ctx.strokeStyle='#8a1428';ctx.lineWidth=.6;ctx.beginPath();ctx.arc(px,py-1,1,0,4.5);ctx.stroke();
      ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.ellipse(px-1.4,py-2.6,.9,.5,-.4,0,7);ctx.fill();}
    return true;},
  // (v2.3.652) a little seedling growing out of the top of the head: a springy stem, two leaves and a bud, bouncing with each step
  sprout(x,hy,f,bk){const s=f<0?-1:1,sw=H2_SW,bx=x+s*1,by=hy-18,tx=bx+sw*.9,ty=by-7;
    ctx.strokeStyle=H2_OL;ctx.lineWidth=1.3;ctx.fillStyle='#6a4a2a';ctx.beginPath();ctx.ellipse(bx,by+1,3.4,1.5,0,0,7);h2FS();   // a pinch of soil in the hair
    ctx.lineCap='round';ctx.strokeStyle=H2_OL;ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(bx,by+.5);ctx.quadraticCurveTo(bx-s*1.5+sw*.3,by-5,tx,ty);ctx.stroke();
    ctx.strokeStyle='#5aa83a';ctx.lineWidth=1.8;ctx.stroke();
    const leaf=(a,L,col)=>{ctx.save();ctx.translate(tx,ty);ctx.rotate(a+sw*.05);ctx.fillStyle=col;ctx.strokeStyle=H2_OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(L*.3,-L*.45,L*.85,-L*.4,L,0);ctx.bezierCurveTo(L*.8,L*.3,L*.3,L*.3,0,0);ctx.closePath();h2FS();
      ctx.strokeStyle='rgba(30,80,20,.5)';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(1,0);ctx.quadraticCurveTo(L*.5,-L*.08,L*.9,0);ctx.stroke();
      ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(L*.45,-L*.17,L*.18,L*.06,-.2,0,7);ctx.fill();ctx.restore();};
    leaf(Math.PI+.35,10,'#6ac850');leaf(-.35,11,'#8ad86a');
    ctx.fillStyle='#ffd0e0';ctx.strokeStyle=H2_OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(tx,ty-1.6,1.8,2.4,sw*.05,0,7);h2FS();   // the bud
    return true;},
  // (v2.3.652) wolf-pup ears on the head: furry grey with pink insides and a white tuft, set into the hair; they flick now and then
  lupeears(x,hy,f,bk){const s=f<0?-1:1,sw=H2_SW*.04;
    for(const k of [-1,1]){const fl=Math.max(0,Math.sin(now*1.3+k*2.1)-.93)*6,bx=x+k*8.6,by=hy-15.5;ctx.save();ctx.translate(bx,by);ctx.rotate(k*(.32+fl*.15)+sw);
      ctx.strokeStyle=H2_OL;ctx.lineWidth=1.4;ctx.fillStyle='#8a909c';ctx.beginPath();ctx.moveTo(-6,3);ctx.quadraticCurveTo(-5.4,-6,k*.6,-15);ctx.quadraticCurveTo(5.6,-6,6.2,3);ctx.quadraticCurveTo(0,5,-6,3);ctx.closePath();h2FS();
      ctx.fillStyle='#6a707c';ctx.beginPath();ctx.moveTo(k*1.2,-14);ctx.quadraticCurveTo(k*5,-6,k*5.8,2.6);ctx.lineTo(k*3.6,2.8);ctx.quadraticCurveTo(k*3.4,-5,k*1.2,-14);ctx.fill();   // shade on the outer side
      if(!bk){ctx.fillStyle='#e8b4bc';ctx.beginPath();ctx.moveTo(-3.6,2.4);ctx.quadraticCurveTo(-3,-4,k*.5,-10.5);ctx.quadraticCurveTo(3.4,-4,3.8,2.4);ctx.closePath();ctx.fill();
        ctx.fillStyle='#f4f2ee';for(const [a,b] of [[-2.6,2.6],[0,2],[2.4,2.8]]){ctx.beginPath();ctx.moveTo(a-1.4,b);ctx.quadraticCurveTo(a-.4,b-5,a+.2,b-6.4);ctx.quadraticCurveTo(a+.6,b-3,a+1.4,b);ctx.closePath();ctx.fill();}}  // the white fluff inside
      ctx.restore();
      ctx.fillStyle='#8a909c';ctx.strokeStyle=H2_OL;ctx.lineWidth=1;for(const d of [-3,0,3]){ctx.beginPath();ctx.ellipse(bx+d,by+3.4,2,1.4,0,Math.PI,0);ctx.fill();}}  // fur tufts at the root
    return true;},
  // (v2.3.651) a big satin bow on a hair band, tied at the far side of the head; its tails swing with the walk
  ribbon(x,hy,f,bk){ctx.strokeStyle=H2_OL;ctx.lineWidth=1.3;const sw=H2_SW,s=f<0?-1:1;
    if(!bk){ctx.fillStyle='#e8608c';ctx.beginPath();ctx.moveTo(x-13.4,hy-5);ctx.quadraticCurveTo(x-11,hy-17.5,x,hy-18);ctx.quadraticCurveTo(x+11,hy-17.5,x+13.4,hy-5);
      ctx.lineTo(x+11,hy-5.6);ctx.quadraticCurveTo(x+9,hy-14.8,x,hy-15.2);ctx.quadraticCurveTo(x-9,hy-14.8,x-11,hy-5.6);ctx.closePath();h2FS();}   // a slim band across the front of the hair
    const bx=x-s*9.5,by=hy-17;
    // two tails hanging behind the bow
    for(const k of [0,1]){const tx=bx-s*(2+k*4),L=11+k*2,w=sw*(1+k*.5);ctx.fillStyle=k?'#d04878':'#e8608c';ctx.beginPath();ctx.moveTo(bx-s*1,by+1);
      ctx.quadraticCurveTo(tx-s*2+w*.5,by+L*.5,tx-s*3+w,by+L);ctx.lineTo(tx-s*.4+w,by+L-2.2);ctx.lineTo(tx+s*1.2+w,by+L+.6);ctx.quadraticCurveTo(tx+s*1.6+w*.5,by+L*.5,bx+s*1,by+1.5);ctx.closePath();h2FS();}
    // the two loops, puffed, tipped a little with the walk
    ctx.save();ctx.translate(bx,by);ctx.rotate(-s*.25+sw*.03);
    for(const k of [-1,1]){ctx.fillStyle='#f07ca0';ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(k*5,-9,k*13,-8,k*12.5,-1.5);ctx.bezierCurveTo(k*12,4.5,k*5,5,0,0);ctx.closePath();h2FS();
      ctx.fillStyle='#d04878';ctx.beginPath();ctx.moveTo(k*1.5,-.5);ctx.bezierCurveTo(k*5,-4,k*8,-3.5,k*8.5,-1);ctx.bezierCurveTo(k*6,-1.5,k*4,0,k*1.5,.8);ctx.closePath();ctx.fill();   // the inner fold
      ctx.fillStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.ellipse(k*7,-5,2.6,1,k*-.35,0,7);ctx.fill();}
    ctx.fillStyle='#c83a6a';ctx.beginPath();ctx.ellipse(0,0,3.2,3.8,0,0,7);h2FS();ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.ellipse(-.8,-1.2,1,.7,0,0,7);ctx.fill();   // the knot
    ctx.restore();return true;},
  // (v2.3.651) two imp horns growing out of the head through the hair, ridged, dark red to black tips
  imphorns(x,hy,f,bk){ctx.strokeStyle=H2_OL;ctx.lineWidth=1.4;const sw=H2_SW*.04;
    for(const k of [-1,1]){const bx=x+k*9.5,by=hy-13;ctx.save();ctx.translate(bx,by);ctx.rotate(k*.55+sw);ctx.scale(.68,.68);
      const g=ctx.createLinearGradient(0,4,k*9,-20);g.addColorStop(0,'#8a2a1e');g.addColorStop(.65,'#5a1a14');g.addColorStop(1,'#1a0c0a');ctx.fillStyle=g;
      ctx.beginPath();ctx.moveTo(-k*4.2,3);ctx.quadraticCurveTo(-k*3,-10,k*7,-19);ctx.quadraticCurveTo(k*9.6,-20.6,k*9,-17.6);ctx.quadraticCurveTo(k*3.4,-9,k*4.4,2.4);ctx.quadraticCurveTo(0,4.6,-k*4.2,3);ctx.closePath();h2FS();
      ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=.9;for(const u of [.18,.36,.54,.7]){const px=-k*3.8+u*k*11.5,py=2-u*19,w=4.4*(1-u*.75);ctx.beginPath();ctx.moveTo(px-k*w*.2,py+w*.5);ctx.quadraticCurveTo(px+k*w*.4,py+w*.2,px+k*w*.8,py-w*.6);ctx.stroke();}
      ctx.fillStyle='rgba(255,200,180,.35)';ctx.beginPath();ctx.ellipse(-k*1,-6,1,4.2,k*.45,0,7);ctx.fill();ctx.restore();
      // the hair tufts round the horn's root
      ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(bx,by+3,4.6,1.4,0,0,7);ctx.fill();}
    return true;},
  strawhat(x,hy,f,bk){hy-=2.6;ctx.strokeStyle=H2_OL;ctx.lineWidth=1.4;
    ctx.fillStyle='#d9b45a';ctx.beginPath();ctx.ellipse(x,hy-4,22,6.2,0,0,7);h2FS();                       // the wide brim
    ctx.strokeStyle='rgba(120,80,20,.35)';ctx.lineWidth=.7;for(const r of [.55,.8]){ctx.beginPath();ctx.ellipse(x,hy-4,22*r,6.2*r,0,0,7);ctx.stroke();}
    ctx.strokeStyle=H2_OL;ctx.lineWidth=1.4;h2Dome(x,hy-6,12.5,13,0,'#e8c870');                            // the crown over the hair
    ctx.strokeStyle='rgba(120,80,20,.35)';ctx.lineWidth=.7;for(const d of [-8,-4.5,-1]){ctx.beginPath();ctx.moveTo(x-11.5,hy+d-1);ctx.quadraticCurveTo(x,hy+d-4,x+11.5,hy+d-1);ctx.stroke();}
    ctx.strokeStyle=H2_OL;ctx.lineWidth=1.2;ctx.fillStyle='#b8473a';ctx.beginPath();ctx.moveTo(x-12.4,hy-6.5);ctx.quadraticCurveTo(x,hy-10.5,x+12.4,hy-6.5);ctx.lineTo(x+12.6,hy-9.6);ctx.quadraticCurveTo(x,hy-13.6,x-12.6,hy-9.6);ctx.closePath();h2FS();
    ctx.fillStyle='#e8c870';ctx.strokeStyle=H2_OL;ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(x,hy-4,22,6.2,0,0,Math.PI);ctx.quadraticCurveTo(x,hy-1.2,x+22,hy-4);ctx.closePath();ctx.fill();   // the front lip of the brim
    ctx.beginPath();ctx.ellipse(x,hy-4,22,6.2,0,0,Math.PI);ctx.stroke();
    h2Shine(x-f*5,hy-14,4,1.6,-f*.3);return true;},
  turban(x,hy,f,bk){ctx.strokeStyle=H2_OL;ctx.lineWidth=1.4;
    const sw=H2_SW;
    ctx.fillStyle='#d8ccb0';ctx.beginPath();ctx.moveTo(x-f*9,hy-12);ctx.quadraticCurveTo(x-f*20,hy-8+sw,x-f*19,hy+6+sw);ctx.lineTo(x-f*15,hy+5);ctx.quadraticCurveTo(x-f*15,hy-5,x-f*7,hy-9);ctx.closePath();h2FS(); // the tail
    ctx.fillStyle='#f0e8d4';ctx.beginPath();ctx.moveTo(x-15.4,hy+.4);ctx.quadraticCurveTo(x-17.5,hy-14,x-6,hy-19.5);ctx.quadraticCurveTo(x+2,hy-22,x+8,hy-19);ctx.quadraticCurveTo(x+17.5,hy-14,x+15.4,hy+.4);ctx.quadraticCurveTo(x,hy-4.6,x-15.4,hy+.4);ctx.closePath();h2FS();
    ctx.strokeStyle='rgba(120,100,60,.45)';ctx.lineWidth=1.1;for(const k of [0,1,2,3]){ctx.beginPath();ctx.moveTo(x-15+k*1.2,hy-2-k*4.4);ctx.quadraticCurveTo(x-f*2,hy-6-k*5.2,x+15-k*2.2,hy-5-k*4);ctx.stroke();}
    if(!bk){ctx.strokeStyle=H2_OL;ctx.lineWidth=1.2;ctx.fillStyle='#e8c25a';ctx.beginPath();ctx.arc(x+f*2,hy-9,3.6,0,7);h2FS();ctx.fillStyle='#d8323a';ctx.beginPath();ctx.arc(x+f*2,hy-9,2.2,0,7);ctx.fill();
      ctx.fillStyle='#e8c25a';ctx.beginPath();ctx.moveTo(x+f*2,hy-12.4);ctx.lineTo(x+f*2-1.6,hy-17);ctx.lineTo(x+f*2+1.6,hy-17);ctx.closePath();h2FS();
      h2Shine(x+f*1.3,hy-10,.8,.6,0);}
    h2Shine(x-f*6,hy-14,3.5,1.4,-f*.4);return true;},
  frostcap(x,hy,f,bk){ctx.strokeStyle=H2_OL;ctx.lineWidth=1.4;
    h2Dome(x,hy-3,14.6,17,0,'#4a8ad0');
    ctx.strokeStyle='rgba(20,40,90,.3)';ctx.lineWidth=.9;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(x+i*3.6,hy-6);ctx.quadraticCurveTo(x+i*2.6,hy-13,x+i*1,hy-19);ctx.stroke();}
    ctx.strokeStyle=H2_OL;ctx.lineWidth=1.4;ctx.fillStyle='#f4f6fa';ctx.beginPath();ctx.moveTo(x-15.6,hy+1);ctx.quadraticCurveTo(x,hy-4,x+15.6,hy+1);ctx.lineTo(x+15.2,hy-4.6);ctx.quadraticCurveTo(x,hy-9.6,x-15.2,hy-4.6);ctx.closePath();h2FS(); // ribbed cuff
    ctx.strokeStyle='rgba(80,100,140,.35)';ctx.lineWidth=.8;for(let i=-6;i<=6;i++){const px=x+i*2.3;ctx.beginPath();ctx.moveTo(px,hy-1.6-4.4*(1-(i/7)**2)+1);ctx.lineTo(px,hy+1-4.4*(1-(i/7)**2)+1);ctx.stroke();}
    const pb=-Math.abs(H2_SW)*.6;const px=x-f*1-f*H2_SW*.5;ctx.strokeStyle=H2_OL;ctx.lineWidth=1.3;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(px,hy-21+pb,4.6,0,7);h2FS();
    ctx.fillStyle='rgba(160,190,230,.5)';ctx.beginPath();ctx.arc(px+1.4,hy-20+pb,2.6,0,Math.PI);ctx.fill();
    h2Shine(x-f*6,hy-13,3.6,1.5,-f*.4);return true;},
  gloomhat(x,hy,f,bk){ctx.strokeStyle=H2_OL;ctx.lineWidth=1.4;
    h2Dome(x,hy,14.4,14,0,'#e8dccc');                                                                        // the pale stem band under the cap
    ctx.fillStyle='#6a4a8a';ctx.beginPath();ctx.moveTo(x-21,hy-4);ctx.quadraticCurveTo(x-22,hy-24,x,hy-25);ctx.quadraticCurveTo(x+22,hy-24,x+21,hy-4);ctx.quadraticCurveTo(x+12,hy-8.5,x,hy-8.5);ctx.quadraticCurveTo(x-12,hy-8.5,x-21,hy-4);ctx.closePath();h2FS();
    ctx.strokeStyle='rgba(60,30,80,.5)';ctx.lineWidth=.8;for(let i=-4;i<=4;i++){ctx.beginPath();ctx.moveTo(x+i*4.4,hy-5.4-Math.abs(i)*.2+(Math.abs(i)>3?-1:0));ctx.lineTo(x+i*3.4,hy-7.6);ctx.stroke();}  // gills
    ctx.fillStyle='#c8b0f0';for(const [a,b,r] of [[-10,-15,3],[1,-20,3.4],[9,-13,2.4],[-3,-12,2],[14,-9,1.8],[-15,-9,1.6]]){ctx.beginPath();ctx.arc(x+a*(f<0?-1:1),hy+b,r,0,7);ctx.fill();}
    h2Shine(x-f*8,hy-20,4,1.6,-f*.5);return true;},
  tyranthelm(x,hy,f,bk){if(typeof JOB_HEAD==='undefined'||!JOB_HEAD.helm)return false;
    JOB_HEAD.helm(x,hy,f,bk,{c:'#a07a42',c2:'rgba(90,50,10,.25)',band:'#5a3a1e',rivet:'#f0c040',horns:'#f0e4c8',hornTip:'#8a1a20',crest:'#f0c040',nasal:1});return true;},
  scarecrowhat(x,hy,f,bk){hy-=2.2;ctx.strokeStyle=H2_OL;ctx.lineWidth=1.4;const fl=H2_SW*.6;
    ctx.fillStyle='#e8c870';for(const k of [-1,1])for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(x+k*(11+i*1.8),hy-3);ctx.lineTo(x+k*(13+i*2.4),hy+4+i*1.2);ctx.lineTo(x+k*(12+i*1.8),hy-2);ctx.closePath();ctx.fill();ctx.lineWidth=.8;ctx.stroke();} // straw poking out
    ctx.lineWidth=1.4;ctx.fillStyle='#a8823e';ctx.beginPath();ctx.moveTo(x-23,hy-1+fl);ctx.quadraticCurveTo(x-14,hy-9,x,hy-8.6);ctx.quadraticCurveTo(x+14,hy-9,x+23,hy-3-fl);ctx.quadraticCurveTo(x+12,hy-1,x,hy-1.6);ctx.quadraticCurveTo(x-12,hy-1,x-23,hy-1+fl);ctx.closePath();h2FS(); // floppy brim
    ctx.fillStyle='#b8924a';ctx.beginPath();ctx.moveTo(x-12,hy-7.5);ctx.quadraticCurveTo(x-11,hy-20,x-f*2,hy-27);ctx.quadraticCurveTo(x-f*7,hy-31,x-f*(13+H2_SW*.8),hy-29+fl*2);ctx.quadraticCurveTo(x-f*6,hy-26,x+f*4,hy-23);ctx.quadraticCurveTo(x+12,hy-18,x+12,hy-7.5);ctx.quadraticCurveTo(x,hy-10,x-12,hy-7.5);ctx.closePath();h2FS(); // the bent cone
    ctx.fillStyle='#7a5432';ctx.beginPath();ctx.moveTo(x-12.2,hy-8);ctx.quadraticCurveTo(x,hy-10.5,x+12.2,hy-8);ctx.lineTo(x+12,hy-11);ctx.quadraticCurveTo(x,hy-13.5,x-12,hy-11);ctx.closePath();h2FS();
    if(!bk){ctx.fillStyle='#6a8ab0';ctx.beginPath();ctx.rect(x+f*3,hy-19,5,5);h2FS();ctx.strokeStyle='#e8dcc0';ctx.lineWidth=.7;ctx.beginPath();for(let i=0;i<3;i++){ctx.moveTo(x+f*3+1+i*1.5,hy-19.5);ctx.lineTo(x+f*3+1+i*1.5,hy-13.5);}ctx.stroke();}
    return true;},
  foremanhelm(x,hy,f,bk){ctx.strokeStyle=H2_OL;ctx.lineWidth=1.4;
    ctx.fillStyle='#8a5a2e';ctx.beginPath();ctx.ellipse(x,hy-3,19.5,4.6,0,0,7);h2FS();
    h2Dome(x,hy-3,14.6,17,0,'#b8763a');
    ctx.fillStyle='rgba(0,0,0,.12)';ctx.beginPath();ctx.moveTo(x+f*4,hy-20);ctx.quadraticCurveTo(x+f*15,hy-17,x+f*14.6,hy-3.4);ctx.quadraticCurveTo(x+f*9,hy-6,x+f*5,hy-6.2);ctx.closePath();ctx.fill();
    if(H8_Y===null||Math.abs(Math.cos(H8_Y))>.5){ctx.fillStyle='#c8864a';ctx.beginPath();ctx.moveTo(x-2.2,hy-20.2);ctx.quadraticCurveTo(x,hy-21,x+2.2,hy-20.2);ctx.lineTo(x+2,hy-6.4);ctx.lineTo(x-2,hy-6.4);ctx.closePath();h2FS();} // ridge
    ctx.fillStyle='#8a5a2e';ctx.beginPath();ctx.ellipse(x,hy-3,19.5,4.6,0,0,Math.PI);ctx.quadraticCurveTo(x,hy-.8,x+19.5,hy-3);ctx.closePath();ctx.fill();ctx.beginPath();ctx.ellipse(x,hy-3,19.5,4.6,0,0,Math.PI);ctx.stroke();
    if(!bk){ctx.fillStyle='#4a4a52';ctx.beginPath();ctx.roundRect(x+f*5-4,hy-14,8,7,1.6);h2FS();
      ctx.globalAlpha=.35+.15*Math.sin(now*3);ctx.fillStyle='#ffe890';ctx.beginPath();ctx.arc(x+f*5,hy-10.5,6,0,7);ctx.fill();ctx.globalAlpha=1;
      ctx.fillStyle='#ffe890';ctx.beginPath();ctx.arc(x+f*5,hy-10.5,2.6,0,7);ctx.fill();ctx.strokeStyle=H2_OL;ctx.lineWidth=1;ctx.stroke();}
    h2Shine(x-f*6,hy-15,3.6,1.5,-f*.4);return true;},
  xmashat(x,hy,f,bk){ctx.strokeStyle=H2_OL;ctx.lineWidth=1.4;const sw=H2_SW*1.4;
    ctx.fillStyle='#d8323a';ctx.beginPath();ctx.moveTo(x-14.6,hy-3);ctx.quadraticCurveTo(x-15,hy-17,x-f*2,hy-22);ctx.quadraticCurveTo(x-f*12,hy-28+sw,x-f*22,hy-14+sw);
      ctx.quadraticCurveTo(x-f*12,hy-21,x+f*2,hy-18.5);ctx.quadraticCurveTo(x+14.6,hy-14,x+14.6,hy-3);ctx.closePath();h2FS();                      // the floppy red cone
    ctx.fillStyle='rgba(0,0,0,.14)';ctx.beginPath();ctx.moveTo(x+f*4,hy-19);ctx.quadraticCurveTo(x+f*14,hy-14,x+f*14.4,hy-3.4);ctx.lineTo(x+f*8,hy-5);ctx.closePath();ctx.fill();
    ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(x-f*22,hy-13+sw,4.4,0,7);h2FS();                                                     // pompom
    ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(x-16,hy+1.4);ctx.quadraticCurveTo(x,hy-3.8,x+16,hy+1.4);ctx.lineTo(x+15.6,hy-5.4);ctx.quadraticCurveTo(x,hy-10.6,x-15.6,hy-5.4);ctx.closePath();h2FS(); // fur band
    ctx.fillStyle='rgba(180,200,230,.45)';for(const u of [-.7,-.3,.1,.5,.85]){ctx.beginPath();ctx.arc(x+u*13,hy-2.6-3.4*(1-u*u),1.3,0,7);ctx.fill();}
    h2Shine(x-f*5,hy-14,3.4,1.4,-f*.4);return true;}};
// (v2.3.650) H2_SW: how far the loose parts (tails, pompoms, tips) swing; bigger and in step while walking
let H2_SW=0;
function hat2(id,x,hy,f,bk,walk,G,sd){if(window.HAT2_OFF||!id)return false;const fn=HAT2[id];if(!fn)return false;
  const g=G||{bob:1},ph=walk?walk*12:0,s=f<0?-1:1;
  // the hat rides the head: a little bob and a tilt with each step (as the old hats did), a slow sway when standing
  const dy=walk?-Math.abs(Math.sin(ph-.9))*1.1*(g.bob||1)+.5:Math.sin(now*2.2+(sd||0)-1.1)*.25;
  const rot=walk?Math.sin(ph-.5)*.06+(bk?s:-s)*.03:Math.sin(now*1.6+(sd||0))*.015;
  H2_SW=walk?Math.sin(ph-1.4)*2.6+Math.sin(ph*2)*.8:Math.sin(now*2.2)*.6;
  ctx.save();let ok=false;try{ctx.translate(x,hy+dy);ctx.rotate(rot);ctx.translate(-x,-hy);ok=fn(x,hy,f,bk)!==false;}catch(e){ok=false;}ctx.restore();return ok;}
