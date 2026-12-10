"use strict";
/* ================= Mirage (Phantom skill, also on the Venomancer and Plaguelord): its own look and sound (v2.3.239) =================
   Three tall panes of mirror-glass rise around the hero and turn about them, each showing a faint reflection of the hero.
   Then the panes shatter into glints, and two pale copies of the hero slide out to either side and melt into a
   shimmer. Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

const phGhost=(x,y,al,col)=>{ctx.fillStyle=rgba(col||'#c8d8ff',al);ctx.beginPath();ctx.moveTo(x-8,y);ctx.lineTo(x-6,y-21);ctx.quadraticCurveTo(x,y-28,x+6,y-21);ctx.lineTo(x+8,y);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.arc(x,y-33,6,0,7);ctx.fill();};
FXK.phMirror=(f,a)=>{const rise=Math.min(1,a/.2),spin=a*2.4,brk=.55,rnd2=seeded(f.seed||433);
  if(a<brk){const al=rise*(a>brk-.08?(brk-a)/.08:1);const ps=[];
    for(let i=0;i<3;i++){const an=spin+i*2.094,x=f.x+Math.cos(an)*30,z=Math.sin(an);ps.push({x,y:f.y+z*10,z,w:Math.max(.25,Math.abs(Math.cos(an+1.57)))});}
    ps.sort((p,q)=>p.z-q.z);
    for(const p of ps){const W=11*p.w,H=46*rise,top=p.y-H-4,front=.55+.45*(p.z+1)/2;
      ctx.save();ctx.globalAlpha=al*front;const g=ctx.createLinearGradient(p.x-W,top,p.x+W,top+H);g.addColorStop(0,'rgba(220,235,255,.55)');g.addColorStop(.5,'rgba(160,190,240,.25)');g.addColorStop(1,'rgba(230,240,255,.55)');
      ctx.fillStyle=g;ctx.strokeStyle='#e8f0ff';ctx.lineWidth=1.4;ctx.fillRect(p.x-W,top,W*2,H);ctx.strokeRect(p.x-W,top,W*2,H);
      ctx.save();ctx.beginPath();ctx.rect(p.x-W,top,W*2,H);ctx.clip();phGhost(p.x,top+H-2,.35,'#8898d8');
      const sx=p.x-W+((a*3)%1)*W*3;ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(sx,top+H);ctx.lineTo(sx+10,top);ctx.stroke();ctx.restore();ctx.restore();}}
  else{const k=(a-brk)/(1-brk);
    if(k<.5)for(let i=0;i<fxN(16);i++){const an=rnd2()*6.28,d=20+k*60*(.5+rnd2()),x=f.x+Math.cos(an)*d,y=f.y-24+Math.sin(an)*d*.6+k*k*30,s=2+rnd2()*3;
      ctx.save();ctx.translate(x,y);ctx.rotate(k*8+i);ctx.fillStyle=rgba(i%2?'#ffffff':'#c8d8ff',1-k*2);ctx.beginPath();ctx.moveTo(0,-s);ctx.lineTo(s*.7,s*.5);ctx.lineTo(-s*.5,s*.4);ctx.closePath();ctx.fill();ctx.restore();}
    for(const sd of [-1,1]){const x=f.x+sd*(8+k*30),al=.55*(1-k);phGhost(x,f.y,al);
      if(!window.LITE)for(let j=0;j<4;j++){const yy=f.y-6-j*9-k*10;ctx.fillStyle=rgba('#e8f0ff',al*.6);ctx.fillRect(x-6+Math.sin(k*20+j)*3,yy,12,1.6);}}
    if(k<.3){ctx.strokeStyle=rgba('#ffffff',.9*(1-k/.3));ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,20+k*120,(20+k*120)*.4,0,0,7);ctx.stroke();}}};
function phMirage(){if(!P)return false;fxF({k:'phMirror',x:P.x,y:P.y,o:P,dur:1.4});
  fxSnd(t0=>{noise({ft:'bandpass',f:1500,f2:5000,dur:.5,vol:.35,q:2,t:t0});tone({type:'sine',f:880,f2:1320,dur:.5,vol:.1,t:t0});
    [1568,1976,2349].forEach((f,i)=>{tone({type:'triangle',f,dur:.6,vol:.12,t:t0+.1+i*.1,send:true});tone({type:'triangle',f:f*1.015,dur:.6,vol:.08,t:t0+.13+i*.1,send:true});});
    const b=t0+.77;noise({ft:'highpass',f:4000,dur:.35,vol:.4,t:b});for(let i=0;i<9;i++)tone({type:'triangle',f:3000+((i*7)%6)*400,dur:.07,vol:.1,t:b+i*.035+((i*5)%3)*.01});
    tone({type:'sine',f:1320,f2:660,dur:.6,vol:.1,t:b+.1,send:true});tone({type:'sine',f:1340,f2:670,dur:.6,vol:.08,t:b+.14,send:true});});return true;}

fxOwnSound(['mirage']);
