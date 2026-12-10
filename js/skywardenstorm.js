"use strict";
/* ================= the Skywarden as a Stormwing Warden (v2.3.269, user approved) =================
   The Falconer's master, grown out of the Skyhunt Falconer (js/falconskyhunt.js) in white, sky blue and gold: a long
   white feather cape that fans like folded wings, a small suede quiver on the back, a sky-blue vest edged in gold with a
   gold falcon-wing brooch, white feather epaulettes with gold studs, a skirt of white sky-tipped feathers, a gold-plated
   falconer's gauntlet with a sky gem on the perch arm, white gaiters with gold bands. The sky falcon stays; the old
   feather mantle goes, since the epaulettes take its place. The v2.0.15 look stays in WARDEN_LOOKS as skywarden_v2. */
(function(){
if(typeof WARDEN_LOOKS!=='undefined'&&WARDEN_LOOKS.skywarden){WARDEN_LOOKS.skywarden_v2=WARDEN_LOOKS.skywarden;delete WARDEN_LOOKS.skywarden;}
const K={fam:'sky2',body:'#f6f4ee',sleeve:'#f6f4ee',white:'#ffffff',white2:'#dfe6ee',sky:'#5aa8e0',sky2:'#2f78b4',gold:'#e8c060',gold2:'#b08a2a',suede:'#c89a62',suede2:'#8a5a32',belt:'#4a3020',pant:'#e8ecf2',boot:'#c89a62',tall:1};
if(typeof OUTFITS!=='undefined'){OUTFITS.ranger=OUTFITS.ranger||{};OUTFITS.ranger.skywarden=K;}
// js/masterlook.js sets JOB_LOOK.skywarden later in the load order, so the old feather mantle comes off once the page has loaded
const swNoMantle=()=>{if(typeof JOB_LOOK!=='undefined'&&JOB_LOOK.skywarden&&JOB_LOOK.skywarden.s)JOB_LOOK.skywarden.s=JOB_LOOK.skywarden.s.filter(x=>x[0]!=='feathermantle');};if(typeof addEventListener==='function')addEventListener('load',swNoMantle);
const feather=(fx,fy,ang,len,w,c,tip)=>{ctx.save();ctx.translate(fx,fy);ctx.rotate(ang);ctx.fillStyle=c;ctx.strokeStyle='#2a1c14';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(w,len*.5,0,len);ctx.quadraticCurveTo(-w,len*.5,0,0);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=tip||K.sky;ctx.beginPath();ctx.moveTo(-w*.55,len*.74);ctx.quadraticCurveTo(0,len*1.02,w*.55,len*.74);ctx.quadraticCurveTo(0,len*.88,-w*.55,len*.74);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(0,1);ctx.lineTo(0,len-1);ctx.stroke();ctx.restore();};
if(typeof outfitPart!=='function')return;
const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='sky2')return _op.apply(this,arguments);
 const {x,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // a long white feather cape that fans out like folded wings, sky-blue tips, riding the wind
    for(const s of [-1,1])for(let i=0;i<5;i++){const w=Math.sin(now*2+i*.7+s)*.05;feather(x+s*(2+i*2)+sway*.4,by-14+i*.6,s*(.12+i*.16)+w-f*.08,17-i*1.6,3.4,i%2?K.white2:K.white);}
    ctx.save();ctx.translate(x+f*7,by-8);ctx.rotate(f*.5+sway*.02);ctx.fillStyle=K.suede2;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(-2.8,-10,5.6,14,2);fs();ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-2.6,-7);ctx.lineTo(2.6,-7);ctx.stroke();
    for(const dx of [-1.2,1.2]){ctx.fillStyle=K.white;ctx.strokeStyle=OL;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(dx,-15);ctx.lineTo(dx+1.2,-11.6);ctx.lineTo(dx-1.2,-11.6);ctx.closePath();fs();ctx.strokeStyle='#8a6a44';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(dx,-11.6);ctx.lineTo(dx,-10);ctx.stroke();}ctx.restore();}
  else if(part==='leg'){const {fx,fy}=v,ky=(by+1+fy)/2;
    ctx.fillStyle=K.white2;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(fx-3.2,ky,6.4,fy-ky-2.6,1.4);fs();
    ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(fx-3,ky+1);ctx.lineTo(fx+3,ky+1);ctx.stroke();}
  else if(part==='arm'){const {sx,sy,hx,hy2,k}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy),perch=k===-f;
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);
    if(perch){ // a gold-plated falconer's gauntlet to the elbow, a sky gem
      ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(L*.36,-4.4);ctx.lineTo(L*.94,-3.8);ctx.lineTo(L*.94,3.8);ctx.lineTo(L*.36,4.4);ctx.closePath();fs();
      ctx.strokeStyle=K.gold2;ctx.lineWidth=.9;for(const d of [.5,.64,.78]){ctx.beginPath();ctx.moveTo(L*d,-4);ctx.lineTo(L*d,4);ctx.stroke();}ctx.fillStyle=K.sky;ctx.strokeStyle=OL;ctx.lineWidth=.7;ctx.beginPath();ctx.arc(L*.44,0,1.4,0,7);fs();}
    else{ctx.fillStyle=K.suede2;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.6,-3.2,L*.3,6.4,1.4);fs();ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(L*.62,-3);ctx.lineTo(L*.62,3);ctx.stroke();}
    ctx.restore();ctx.fillStyle=perch?K.gold:K.suede2;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(hx,hy2-1.8,perch?4:3.4,perch?2.9:2.5,0,0,7);fs();}
  else if(part==='torso'){
    // a skirt of white feathers tipped in sky blue
    for(let i=0;i<5;i++){const xx=x-7.2+i*3.6;feather(xx,by-1.8,(i-2)*.1+Math.sin(now*2+i)*.03,8.4,2.9,i%2?K.white2:K.white);}
    if(!bk){
      // a fitted sky-blue vest edged in gold over white
      for(const s of [-1,1]){ctx.fillStyle=K.sky;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x+s*2,by-12.4);ctx.lineTo(x+s*7.2,by-13.6);ctx.lineTo(x+s*7.8,by-2.4);ctx.lineTo(x+s*1.4,by-2);ctx.closePath();fs();
        ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+s*2,by-12.2);ctx.lineTo(x+s*1.4,by-2.2);ctx.stroke();}
      // a gold falcon-wing brooch
      ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=.8;for(const s of [-1,1]){ctx.beginPath();ctx.moveTo(x,by-8);ctx.quadraticCurveTo(x+s*2.6,by-10.6,x+s*4.2,by-9.6);ctx.quadraticCurveTo(x+s*2.6,by-8.6,x,by-6.6);ctx.closePath();fs();}
      ctx.fillStyle=K.sky;ctx.beginPath();ctx.arc(x,by-7.4,1,0,7);ctx.fill();}
    // white feather epaulettes with gold quills
    for(const s2 of [-1,1])for(let i=0;i<4;i++){const w=Math.sin(now*2.2+i+s2)*.04;feather(x+s2*(6.6+i*1.3),by-13.4+i*.6,-s2*(.35+i*.28)+w,9-i*.8,2.5,i%2?K.white2:K.white);}
    for(const s2 of [-1,1]){ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.arc(x+s2*7,by-13,1.4,0,7);fs();}
    // a gold belt with the lure
    ctx.strokeStyle=OL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-8,by-1.6);ctx.lineTo(x+8,by-1.6);ctx.stroke();ctx.strokeStyle=K.belt;ctx.lineWidth=1.8;ctx.stroke();
    ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(x-1.6,by-3,3.2,2.8,.5);fs();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};
})();
