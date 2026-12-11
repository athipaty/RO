"use strict";
/* ================= the Starseer as a Nightsky Starseer (v2.3.274, user approved) =================
   The Oracle's master in cloth only, grown out of the Moonveil Oracle (js/oraclemoonveil.js) as a deep night sky with
   gold stars: a little orrery floating above the hand (a glowing star-orb, a gold ring, three gold stars circling it), a
   midnight over-robe open at the front over a cream robe with gold edges and little stars, a big glowing gold star below
   the belt, a long night-sky veil to the ground fading midnight to violet with gold constellations and a gold hem, wide
   midnight sleeves with gold linings and a star at each cuff, a gold chain belt. The master's gold moon disc stays. The
   black robe with the navy star train (js/outfits_masters2.js, the user's v1.70.1 swap) stays in OUTFITS.cleric as
   starseer_v1. */
(function(){
if(typeof OUTFITS==='undefined'||!OUTFITS.cleric||typeof outfitPart!=='function')return;
if(OUTFITS.cleric.starseer)OUTFITS.cleric.starseer_v1=OUTFITS.cleric.starseer;
const K={fam:'star2',robe:'#f4eee0',body:'#f4eee0',sleeve:'#1e2250',night:'#1e2250',night2:'#121636',violet:'#4a3a8a',gold:'#f0c860',gold2:'#b8902a',star:'#fff2b0',pant:'#e4dcc8',boot:'#2a2650'};
OUTFITS.cleric.starseer=K;
const ssGl=(fn,b=8,c='#ffe08a')=>{ctx.save();ctx.shadowColor=c;ctx.shadowBlur=b*(.8+.2*Math.sin(now*2.2));try{fn();}finally{ctx.restore();}};
const ssStar=(cx,cy,r,c)=>{ctx.fillStyle=c;ctx.beginPath();for(let i=0;i<8;i++){const rr=i%2?r*.38:r,an=i*Math.PI/4;ctx.lineTo(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr);}ctx.closePath();ctx.fill();};
const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='star2')return _op.apply(this,arguments);
 const {x,y,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // a long night-sky veil to the ground, fading midnight to violet, gold constellations on it
    const w=Math.sin(now*1.8)*1,hx=-f*5+sway+w,g=ctx.createLinearGradient(0,by-15,0,y+3);g.addColorStop(0,K.night);g.addColorStop(1,K.violet);
    ctx.fillStyle=g;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-8,by-15);ctx.lineTo(x+8,by-15);ctx.quadraticCurveTo(x+13-f*2,by,x+12+hx,y+2);ctx.quadraticCurveTo(x-f*5,y+4,x-12+hx,y+2);ctx.quadraticCurveTo(x-13-f*2,by,x-8,by-15);ctx.closePath();fs();
    ctx.strokeStyle=K.gold;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-12+hx,y+1.4);ctx.quadraticCurveTo(x-f*5,y+3.2,x+12+hx,y+1.4);ctx.stroke();
    const pts=[[-8,-2],[-4,2],[-6,7],[5,-1],[8,4],[3,8]].map(([a,b])=>[x+a-f*3+sway*.5,by+b]);
    ctx.strokeStyle='rgba(240,200,96,.7)';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(...pts[0]);ctx.lineTo(...pts[1]);ctx.lineTo(...pts[2]);ctx.moveTo(...pts[3]);ctx.lineTo(...pts[4]);ctx.lineTo(...pts[5]);ctx.stroke();
    for(const [px,py] of pts)ssStar(px,py,1.5,K.star);
    // a little orrery floating above the hand: a glowing orb, a gold ring, three stars circling it
    const ox=x+f*19.5,oy=by-16+Math.sin(now*1.6)*1.4;
    ctx.strokeStyle=K.gold;ctx.lineWidth=.9;ctx.beginPath();ctx.ellipse(ox,oy,7,2.4,-.25,0,7);ctx.stroke();
    ssGl(()=>{ctx.fillStyle=K.star;ctx.strokeStyle=K.gold2;ctx.lineWidth=1;ctx.beginPath();ctx.arc(ox,oy,3,0,7);ctx.fill();ctx.stroke();},10);
    for(let i=0;i<3;i++){const an=now*1.4+i*Math.PI*2/3,px=ox+Math.cos(an)*7*Math.cos(-.25)-Math.sin(an)*2.4*Math.sin(-.25),py=oy+Math.cos(an)*7*Math.sin(-.25)+Math.sin(an)*2.4*Math.cos(-.25);ssGl(()=>ssStar(px,py,1.6,K.gold),5);}}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // wide midnight sleeves, gold lining, a gold star at the cuff
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.night;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(-2,-3.4);ctx.lineTo(L*.58,-3.8);ctx.lineTo(L*.86,-6.6);ctx.lineTo(L*.86,6.6);ctx.lineTo(L*.58,3.8);ctx.lineTo(-2,3.4);ctx.closePath();fs();
    ctx.fillStyle=K.gold;ctx.beginPath();ctx.moveTo(L*.8,-5.8);ctx.lineTo(L*.86,-6.6);ctx.lineTo(L*.86,6.6);ctx.lineTo(L*.8,5.8);ctx.closePath();ctx.fill();
    ssStar(L*.62,0,1.6,K.star);ctx.restore();}
  else if(part==='torso'){
    if(!bk){
      // a midnight over-robe open at the front, gold edges, a big glowing gold star below the belt
      for(const s of [-1,1]){ctx.fillStyle=K.night;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x+s*2.2,by-12.6);ctx.lineTo(x+s*7.4,by-13.4);ctx.lineTo(x+s*8.4+sway*.2,by+8);ctx.lineTo(x+s*3.4+sway*.2,by+8);ctx.closePath();fs();
        ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+s*2.4,by-12.4);ctx.lineTo(x+s*3.6+sway*.2,by+7.6);ctx.stroke();ssStar(x+s*6+sway*.2,by+5,1.2,K.star);ssStar(x+s*5.2,by-5,.9,K.star);}
      ssGl(()=>{ssStar(x+sway*.15,by+3.6,3.6,K.gold);ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(x+sway*.15,by+3.6,.9,0,7);ctx.fill();},8);}
    // a gold chain belt
    ctx.strokeStyle=OL;ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(x-8,by-1.6);ctx.lineTo(x+8,by-1.6);ctx.stroke();ctx.strokeStyle=K.gold;ctx.lineWidth=1.4;ctx.stroke();
    ctx.strokeStyle=K.gold2;ctx.lineWidth=.5;for(let i=-7;i<8;i+=1.6){ctx.beginPath();ctx.arc(x+i,by-1.6,.6,0,7);ctx.stroke();}}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};
})();
