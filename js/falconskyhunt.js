"use strict";
/* ================= the Falconer as a Skyhunt Falconer (v2.3.267, user approved) =================
   Built around falconry: a skirt of long leather feather panels, white brown-tipped feather epaulettes fanning from the
   shoulders, a thick suede falconer's gauntlet to the elbow on the perch arm with a sky-blue band and a brass jess ring, a
   fringed suede vest with a sky-blue feather pinned on, a belt with the falcon's little hood and a feathered lure on a
   cord, cream wrapped gaiters and a short quiver. The falcon on the shoulder stays (js/joblooks.js). The v2.0.10 look
   (the user's description) stays in WARDEN_LOOKS as falconer_v2. */
if(typeof WARDEN_LOOKS!=='undefined'&&WARDEN_LOOKS.falconer){WARDEN_LOOKS.falconer_v2=WARDEN_LOOKS.falconer;delete WARDEN_LOOKS.falconer;}
const FALCON_SKYHUNT={fam:'fal2',body:'#a87a4a',sleeve:'#f4efe2',suede:'#a87a4a',suede2:'#7a5434',cream:'#f4efe2',cream2:'#d8ccb0',tip:'#4a3420',sky:'#6ab0e0',leather:'#5a3a22',leather2:'#3e2818',brass:'#d8a850',belt:'#3e2818',pant:'#4a3a28',boot:'#5a3a22',tall:1};
if(typeof OUTFITS!=='undefined'){OUTFITS.ranger=OUTFITS.ranger||{};OUTFITS.ranger.falconer=FALCON_SKYHUNT;}
const faFeather=(fx,fy,ang,len,w,c)=>{ctx.save();ctx.translate(fx,fy);ctx.rotate(ang);ctx.fillStyle=c;ctx.strokeStyle='#2a1c14';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(w,len*.5,0,len);ctx.quadraticCurveTo(-w,len*.5,0,0);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=FALCON_SKYHUNT.tip;ctx.beginPath();ctx.moveTo(-w*.55,len*.78);ctx.quadraticCurveTo(0,len*1.02,w*.55,len*.78);ctx.quadraticCurveTo(0,len*.9,-w*.55,len*.78);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(0,1);ctx.lineTo(0,len-1);ctx.stroke();ctx.restore();};
if(typeof outfitPart==='function'){const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='fal2')return _op.apply(this,arguments);
 const {x,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // a short quiver; a fan of long feathers hanging behind like wings folded
    ctx.save();ctx.translate(x+f*7,by-8);ctx.rotate(f*.5+sway*.02);ctx.fillStyle=K.leather;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(-2.8,-10,5.6,14,2);fs();
    for(const dx of [-1.2,1.2]){ctx.fillStyle=K.cream;ctx.strokeStyle=OL;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(dx,-15);ctx.lineTo(dx+1.2,-11.6);ctx.lineTo(dx-1.2,-11.6);ctx.closePath();fs();ctx.strokeStyle='#8a6a44';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(dx,-11.6);ctx.lineTo(dx,-10);ctx.stroke();}ctx.restore();
  }
  else if(part==='leg'){const {fx,fy}=v,ky=(by+1+fy)/2;
    // wrapped gaiters
    ctx.fillStyle=K.cream2;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(fx-3.2,ky,6.4,fy-ky-2.6,1.4);fs();
    ctx.strokeStyle=K.suede2;ctx.lineWidth=.8;for(const d of [1.2,3.2]){ctx.beginPath();ctx.moveTo(fx-3,ky+d);ctx.lineTo(fx+3,ky+d+1.2);ctx.stroke();}}
  else if(part==='arm'){const {sx,sy,hx,hy2,k}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy),perch=k===-f;
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);
    if(perch){ // the falconer's long thick gauntlet up to the elbow, a sky-blue band and a brass ring for the jess
      ctx.fillStyle=K.suede2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(L*.36,-4.4);ctx.lineTo(L*.94,-3.8);ctx.lineTo(L*.94,3.8);ctx.lineTo(L*.36,4.4);ctx.closePath();fs();
      ctx.strokeStyle=K.sky;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(L*.44,-4.2);ctx.lineTo(L*.44,4.2);ctx.stroke();ctx.strokeStyle=K.brass;ctx.lineWidth=1;ctx.beginPath();ctx.arc(L*.7,4.6,1.3,0,7);ctx.stroke();}
    else{ctx.fillStyle=K.leather;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.6,-3.2,L*.3,6.4,1.4);fs();}
    ctx.restore();ctx.fillStyle=perch?K.suede2:K.leather;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(hx,hy2-1.8,perch?4:3.4,perch?2.9:2.5,0,0,7);fs();}
  else if(part==='torso'){
    // a skirt of long leather feather panels
    for(let i=0;i<6;i++){const xx=x-7.5+i*3;ctx.fillStyle=i%2?K.suede2:K.suede;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(xx-1.8,by-1);ctx.lineTo(xx+1.8,by-1);ctx.quadraticCurveTo(xx+2,by+4,xx,by+6.4+sway*.05);ctx.quadraticCurveTo(xx-2,by+4,xx-1.8,by-1);ctx.closePath();fs();}
    if(!bk){
      // a suede hunting vest with fringe over a cream shirt
      for(const s of [-1,1]){ctx.fillStyle=K.suede;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x+s*2.2,by-12.4);ctx.lineTo(x+s*7.2,by-13.6);ctx.lineTo(x+s*7.8,by-2.4);ctx.lineTo(x+s*1.6,by-2);ctx.closePath();fs();
        ctx.strokeStyle=K.suede2;ctx.lineWidth=.8;for(let i=0;i<4;i++){const yy=by-11+i*2.6;ctx.beginPath();ctx.moveTo(x+s*7.4,yy);ctx.lineTo(x+s*9,yy+1.4);ctx.stroke();}}
      // a sky-blue feather pinned on the chest
      faFeather(x-f*4.6,by-10.6,f*.5,7,1.8,K.sky);}
    // white feather epaulettes fanning down from the shoulders
    for(const s2 of [-1,1])for(let i=0;i<4;i++){const w=Math.sin(now*2.2+i+s2)*.04;faFeather(x+s2*(6.6+i*1.3),by-13.4+i*.6,-s2*(.35+i*.28)+w,8.4-i*.8,2.4,i%2?K.cream2:K.cream);}
    // a belt with the falcon's little hood and a feathered lure on a cord
    ctx.strokeStyle=OL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-8,by-1.6);ctx.lineTo(x+8,by-1.6);ctx.stroke();ctx.strokeStyle=K.belt;ctx.lineWidth=1.8;ctx.stroke();
    ctx.fillStyle=K.brass;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(x-1.4,by-2.9,2.8,2.6,.5);fs();
    {const hx=x+f*4.8,hy=by+.6;ctx.fillStyle=K.leather;ctx.strokeStyle=OL;ctx.lineWidth=.9;ctx.beginPath();ctx.ellipse(hx,hy,2.2,2,0,Math.PI,0);ctx.lineTo(hx+2.2,hy+1.2);ctx.lineTo(hx-2.2,hy+1.2);ctx.closePath();fs();ctx.fillStyle=K.sky;ctx.beginPath();ctx.arc(hx,hy-2.2,.8,0,7);ctx.fill();}
    {const lx=x-f*7.4+Math.sin(now*2.2)*.6,ly=by+4.6;ctx.strokeStyle=K.cream2;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(x-f*6,by-1);ctx.lineTo(lx,ly-2);ctx.stroke();faFeather(lx-.8,ly-2.6,.35,4.4,1.3,K.cream);faFeather(lx+.8,ly-2.6,-.35,4.4,1.3,K.sky);}}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};}
