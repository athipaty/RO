"use strict";
/* ================= the Ranger as a Thornwood Scout (v2.3.265, user approved) =================
   The classic green archer, more of a forest scout: a moss-green tunic skirt cut into leaf points, a moss-green jerkin
   laced over a cream shirt with rolled sleeves, a dark leather archer's chest guard with brass studs on the bow side, a
   long laced bracer on the bow arm and a glove on the draw hand, a quiver of green-fletched arrows with brass bands, a
   green leaf brooch on the strap, a belt with a pouch and a hunting knife, a leaf-cut capelet and a short green cloak.
   The v2.0.9 look (the user's description) stays in WARDEN_LOOKS as ranger_v2. */
if(typeof WARDEN_LOOKS!=='undefined'&&WARDEN_LOOKS.ranger){WARDEN_LOOKS.ranger_v2=WARDEN_LOOKS.ranger;delete WARDEN_LOOKS.ranger;}
const RANGER_THORNWOOD={fam:'rng2',body:'#efe4cc',sleeve:'#efe4cc',moss:'#4a6a34',moss2:'#34502a',leaf:'#8ab84e',leather:'#7a5432',leather2:'#5a3a22',cream:'#efe4cc',cream2:'#d4c6a8',brass:'#c8a868',fletch:'#8ab84e',belt:'#4a2e1a',pant:'#3e3426',boot:'#5a3a22',tall:1};
if(typeof OUTFITS!=='undefined'){OUTFITS.ranger=OUTFITS.ranger||{};OUTFITS.ranger.ranger=RANGER_THORNWOOD;}
if(typeof outfitPart==='function'){const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='rng2')return _op.apply(this,arguments);
 const {x,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // a quiver of green-fletched arrows over the shoulder
    ctx.save();ctx.translate(x-f*7.5,by-8);ctx.rotate(-f*.5+sway*.02);ctx.fillStyle=K.leather;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(-3.4,-12,6.8,17,2.4);fs();
    ctx.strokeStyle=K.brass;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-3.2,-8);ctx.lineTo(3.2,-8);ctx.moveTo(-3.2,1);ctx.lineTo(3.2,1);ctx.stroke();
    for(const dx of [-1.8,0,1.8]){ctx.strokeStyle='#8a6a44';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(dx,-12);ctx.lineTo(dx,-17);ctx.stroke();ctx.fillStyle=K.fletch;ctx.strokeStyle=OL;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(dx,-19.4);ctx.lineTo(dx+1.3,-16.4);ctx.lineTo(dx,-17.2);ctx.lineTo(dx-1.3,-16.4);ctx.closePath();fs();}
    ctx.restore();
    // a short moss-green hooded cloak with a leaf-cut hem
    ctx.fillStyle=K.moss2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-8.4,by-15);ctx.lineTo(x+8.4,by-15);ctx.quadraticCurveTo(x+11-f*1.5+sway*.6,by-7,x+10.4-f*2+sway*.7,by-1);
    for(let i=1;i<=5;i++){const t=i/5,xx=x+10.4-f*2+sway*.7-20.8*t;ctx.quadraticCurveTo(xx+2.1,by+2.4,xx,by-1);}
    ctx.quadraticCurveTo(x-11-f*1.5+sway*.6,by-7,x-8.4,by-15);ctx.closePath();fs();}
  else if(part==='leg'){const {fx,fy}=v;
    // soft boots with a folded cuff
    ctx.fillStyle=K.leather;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(fx-3.4,fy-6.4,6.8,2.4,1);fs();}
  else if(part==='arm'){const {sx,sy,hx,hy2,k}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy),bow=k===-f;
    // rolled cream sleeves; a long leather archer's bracer on the bow arm, a glove on the draw hand
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.strokeStyle=K.cream2;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(L*.4,-3.2);ctx.lineTo(L*.4,3.2);ctx.stroke();
    ctx.fillStyle=K.leather;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.5,-3.4,L*(bow?.42:.3),6.8,1.6);fs();
    ctx.strokeStyle=K.brass;ctx.lineWidth=.8;for(const d of bow?[.6,.72,.84]:[.62]){ctx.beginPath();ctx.moveTo(L*d,-3.2);ctx.lineTo(L*d,3.2);ctx.stroke();}ctx.restore();
    ctx.fillStyle=K.leather2;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(hx,hy2-1.8,3.4,2.5,0,0,7);fs();}
  else if(part==='torso'){
    // a long moss-green tunic skirt cut into leaf points
    ctx.fillStyle=K.moss;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-8,by-1.4);ctx.lineTo(x+8,by-1.4);ctx.lineTo(x+9,by+4.6);
    for(let i=1;i<=5;i++){const xx=x+9-18*i/5;ctx.quadraticCurveTo(xx+1.8,by+7.6,xx,by+4.6);}ctx.closePath();fs();
    ctx.strokeStyle=K.leaf;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x-8.4,by+3.4);ctx.lineTo(x+8.4,by+3.4);ctx.stroke();
    if(!bk){
      // a moss-green jerkin, laced, over the cream shirt
      ctx.fillStyle=K.moss;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-7,by-13.6);ctx.lineTo(x-2.2,by-12);ctx.lineTo(x-1.6,by-2);ctx.lineTo(x-7.6,by-2.6);ctx.closePath();fs();
      ctx.beginPath();ctx.moveTo(x+7,by-13.6);ctx.lineTo(x+2.2,by-12);ctx.lineTo(x+1.6,by-2);ctx.lineTo(x+7.6,by-2.6);ctx.closePath();fs();
      ctx.strokeStyle=K.cream2;ctx.lineWidth=.8;for(let i=0;i<3;i++){const yy=by-9.6+i*2.6;ctx.beginPath();ctx.moveTo(x-2,yy);ctx.lineTo(x+2,yy+1.2);ctx.moveTo(x+2,yy);ctx.lineTo(x-2,yy+1.2);ctx.stroke();}
      // the archer's chest guard on the bow side
      ctx.fillStyle=K.leather2;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-f*2.4,by-11.6);ctx.lineTo(x-f*7.2,by-12.6);ctx.lineTo(x-f*7.6,by-5.6);ctx.quadraticCurveTo(x-f*4.6,by-4.4,x-f*2.2,by-6);ctx.closePath();fs();
      ctx.fillStyle=K.brass;for(const yy of [-10.4,-7.4]){ctx.beginPath();ctx.arc(x-f*5.4,by+yy,.7,0,7);ctx.fill();}
      // the quiver strap and a green leaf brooch
      ctx.strokeStyle=OL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-f*6.8,by-13.4);ctx.lineTo(x+f*6.6,by-2);ctx.stroke();ctx.strokeStyle=K.leather2;ctx.lineWidth=1.7;ctx.stroke();
      ctx.fillStyle=K.leaf;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.save();ctx.translate(x+f*3.6,by-11.2);ctx.rotate(f*.6);ctx.beginPath();ctx.ellipse(0,0,2.6,1.4,0,0,7);fs();ctx.strokeStyle=K.moss2;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(-2.2,0);ctx.lineTo(2.2,0);ctx.stroke();ctx.restore();}
    // a leaf-cut capelet on the shoulders: overlapping green leaves
    for(const s2 of [-1,1])for(const [a,b,r,c] of [[10.6,-11.4,.9,K.moss2],[8,-10,.4,K.moss],[5.4,-11.6,-.2,K.leaf]]){ctx.save();ctx.translate(x+s2*a,by+b);ctx.rotate(s2*(.9+r));ctx.fillStyle=c;ctx.strokeStyle=OL;ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(0,-4.4);ctx.quadraticCurveTo(3,0,0,4.4);ctx.quadraticCurveTo(-3,0,0,-4.4);ctx.closePath();fs();ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(0,-3.6);ctx.lineTo(0,3.6);ctx.stroke();ctx.restore();}
    // belt with a pouch and a hunting knife
    ctx.strokeStyle=OL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-8,by-1.6);ctx.lineTo(x+8,by-1.6);ctx.stroke();ctx.strokeStyle=K.belt;ctx.lineWidth=1.8;ctx.stroke();
    ctx.fillStyle=K.brass;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(x-1.4,by-2.9,2.8,2.6,.5);fs();
    ctx.fillStyle=K.leather;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x+f*4.6-2,by-1.2,4,4,1);fs();
    ctx.fillStyle=K.leather2;ctx.beginPath();ctx.roundRect(x-f*6.4-1,by-1.4,2,6,.8);fs();ctx.fillStyle='#c8ccd4';ctx.beginPath();ctx.moveTo(x-f*6.4-.7,by+4.4);ctx.lineTo(x-f*6.4,by+6.4);ctx.lineTo(x-f*6.4+.7,by+4.4);ctx.closePath();ctx.fill();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};}
