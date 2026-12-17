"use strict";
/* ================= ประหาร (Execution): a new look (v2.3.491, owner request: "the axe drop doesn't look nice") =================
   The flat axe picture that dropped and chopped is gone, and so is the box-shaped blade of light. Now:
     the mark   the ground darkens round the foe and three red blade-brackets turn and close in on it
     the cut    one huge crescent slash sweeps through it: a slender arc, sharp at both ends, a white-hot edge on red
     low HP     (the bonus-damage case) a second slash crosses the first in an X, with a red flash and more sparks
     after      tapered sparks burst out, the slash glow fades, the ground cracks (js/crackfx.js)
   Timing, sound, shake and damage are as before: only the look. All original artwork, drawn in code. */
// a crescent slash: a sweeping arc round (x,y), radius R from angle a0 to a1, w thick at the middle, sharp at both ends;
// rot turns it, sq flattens it, rev how much of it has swept so far (0..1)
function exCrescent(x,y,R,a0,a1,w,rot,sq,rev,col,al){if(al<=0||rev<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(1,sq);
  const n=28,out=[],inn=[];for(let s=0;s<=n;s++){const u=s/n,t=u*rev,th=a0+(a1-a0)*t,k=Math.pow(Math.sin(Math.PI*u),.75)*w;out.push([Math.cos(th)*R,Math.sin(th)*R]);inn.push([Math.cos(th)*(R-k),Math.sin(th)*(R-k)]);}
  const path=()=>{ctx.beginPath();out.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));for(let i=n;i>=0;i--)ctx.lineTo(inn[i][0],inn[i][1]);ctx.closePath();};
  if(!window.LITE){ctx.shadowColor=col;ctx.shadowBlur=16;}path();ctx.fillStyle=rgba(col,.9*al);ctx.fill();ctx.shadowBlur=0;
  // the white-hot edge along the outside
  ctx.beginPath();for(let s=0;s<=n;s++){const u=s/n,th=a0+(a1-a0)*u*rev,k=Math.pow(Math.sin(Math.PI*u),.75)*w*.38;const px=Math.cos(th)*(R-k*.2),py=Math.sin(th)*(R-k*.2);s?ctx.lineTo(px,py):ctx.moveTo(px,py);}
  for(let s=n;s>=0;s--){const u=s/n,th=a0+(a1-a0)*u*rev,k=Math.pow(Math.sin(Math.PI*u),.75)*w*.38;ctx.lineTo(Math.cos(th)*(R-k),Math.sin(th)*(R-k));}ctx.closePath();ctx.fillStyle=rgba('#fff6e8',al);ctx.fill();
  ctx.restore();}
// a red blade-bracket: a small crescent pointing in at the foe
function exBracket(x,y,r,ang,al,col){const bx=x+Math.cos(ang)*r,by=y+Math.sin(ang)*r*.55;exCrescent(bx,by,14,ang+Math.PI-.9,ang+Math.PI+.9,5,0,.8,1,col,al);}
FXK.wbAxe=(f,a)=>{const h=f.h||14,cy=f.y-h*.6,low=f.low,s=low?1.3:1,col=low?'#ff2a1a':'#ff5a2a',chop=.55;
  if(a<chop){const q=a/chop,e=q*q*(3-2*q),al=Math.min(1,q*4);
    // three brackets turning and closing in
    for(let i=0;i<3;i++)exBracket(f.x,cy,(70-e*42)*s,now*2.4+i*2.094,al*.95,col);
    if(q>.7){const g=(q-.7)/.3;ctx.fillStyle=rgba('#fff0e0',.5*g);ctx.beginPath();ctx.arc(f.x,cy,3+g*5,0,7);ctx.fill();}
    return;}
  const k=(a-chop)/(1-chop),sw=Math.min(1,k/.16),fade=k<.3?1:Math.max(0,1-(k-.3)/.5),R=58*s;
  // the cut: from high on one side, down through the foe and out the other side
  // (the arc is placed so that its middle runs through the foe's body)
  const thru=(a0,a1,rot,sq,w,rv)=>{const m=(a0+a1)/2,px=Math.cos(m)*(R-w*.5),py=Math.sin(m)*(R-w*.5)*sq,ox=px*Math.cos(rot)-py*Math.sin(rot),oy=px*Math.sin(rot)+py*Math.cos(rot);exCrescent(f.x-ox,cy-oy,R,a0,a1,w,rot,sq,rv,col,fade);};
  thru(-2.75,-.35,.55,.62,15*s,sw);
  if(low){const k2=Math.max(0,(k-.12)/.16);if(k2>0)thru(-2.79,-.39,-.55,.62,13*s,Math.min(1,k2));}
  // sparks bursting out from the cut, tapered
  if(k>.04&&k<.75){const q=(k-.04)/.71,r=seeded(f.seed||881),n=fxN(low?16:10);ctx.lineCap='round';for(let i=0;i<n;i++){const an=r()*6.283,v=(40+r()*60)*s,d0=v*q,d1=v*Math.max(0,q-.12);
    const x0=f.x+Math.cos(an)*d1,y0=cy+Math.sin(an)*d1*.7,x1=f.x+Math.cos(an)*d0,y1=cy+Math.sin(an)*d0*.7;ctx.strokeStyle=rgba(i%3?col:'#ffe0b0',1-q);
    for(let j=0;j<3;j++){ctx.lineWidth=(3-j)*(1-q*.5);ctx.beginPath();ctx.moveTo(x0+(x1-x0)*j/3,y0+(y1-y0)*j/3);ctx.lineTo(x0+(x1-x0)*(j+1)/3,y0+(y1-y0)*(j+1)/3);ctx.stroke();}}}
  if(k<.12){ctx.fillStyle=rgba('#fff6e8',.7*(1-k/.12));ctx.beginPath();ctx.arc(f.x,cy,10+k*120,0,7);ctx.fill();}};
// the old darkness and mark stay; the box-shaped blade of light down through the foe goes
FXK.wb2Doom=(f,a)=>{const h=f.h||14,cy=f.y-h*.6,low=f.low,chop=.55,col=low?'#ff2a1a':'#ff7a3a';
  if(a<chop){const q=a/chop;const g=ctx.createRadialGradient(f.x,cy,30,f.x,cy,160);g.addColorStop(0,'rgba(10,0,0,0)');g.addColorStop(.5,`rgba(10,0,0,${.35*q})`);g.addColorStop(1,'rgba(10,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,cy,160,0,7);ctx.fill();
    ctx.save();ctx.translate(f.x,f.y);ctx.scale(1,.42);ctx.strokeStyle=rgba(col,.55*q);ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(0,0,40-q*10,0,7);ctx.stroke();ctx.restore();return;}
  const k=(a-chop)/(1-chop),al=1-k,s=low?1.4:1;
  if(k<.08&&low&&typeof rv2Flash==='function')rv2Flash('#ff3a1a',.3*(1-k/.08));
  if(typeof rv2Glow==='function')rv2Glow(f.x,cy,60*s,.45*al,col);
  crkStar(f.x,f.y,70*s,k*4,(f.seed||851)+3,al,low?'#ff4a2a':null,{n:7});
  if(typeof rv2Ring==='function')rv2Ring(f.x,f.y,k/.6,120*s,col,6);};
