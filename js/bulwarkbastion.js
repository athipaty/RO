"use strict";
/* ================= the Bulwark as a Bastion Knight (v2.3.256, user approved) =================
   Grows out of the Gatewatch Warden (js/wardengate.js) in the Bulwark's white-silver, red and gold: big layered
   pauldrons on both shoulders edged in gold, a white-silver breastplate with a red cross outlined in gold, a red tabard
   with gold trim over a layered plate skirt, a dark red cape with a gold hem, steel vambraces and gauntlets, steel greaves
   with round gold knee cops. The tower shield is the equipped shield, drawn as before. The v2.0.6 look stays in
   WARDEN_LOOKS as bulwark_v2. Drawn through outfitPart (js/outfits.js). */
if(typeof WARDEN_LOOKS!=='undefined'&&WARDEN_LOOKS.bulwark){WARDEN_LOOKS.bulwark_v2=WARDEN_LOOKS.bulwark;delete WARDEN_LOOKS.bulwark;}
const BULWARK_BASTION={fam:'bulwark2',body:'#eef1f6',sleeve:'#dfe4ec',steel:'#eef1f6',steel2:'#b4bcc8',steel3:'#8e96a4',red:'#a3242a',red2:'#741820',gold:'#e8c25a',gold2:'#b88a2a',belt:'#5a2a1e',pant:'#6a7280',boot:'#b4bcc8',tall:1};
if(typeof OUTFITS!=='undefined'){OUTFITS.warden=OUTFITS.warden||{};OUTFITS.warden.bulwark=BULWARK_BASTION;}
const bwCross=(cx,cy,s,col)=>{ctx.fillStyle=col;ctx.strokeStyle=BULWARK_BASTION.gold;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(cx-s*.3,cy-s);ctx.lineTo(cx+s*.3,cy-s);ctx.lineTo(cx+s*.3,cy-s*.3);ctx.lineTo(cx+s*.8,cy-s*.3);ctx.lineTo(cx+s*.8,cy+s*.3);ctx.lineTo(cx+s*.3,cy+s*.3);ctx.lineTo(cx+s*.3,cy+s*1.2);ctx.lineTo(cx-s*.3,cy+s*1.2);ctx.lineTo(cx-s*.3,cy+s*.3);ctx.lineTo(cx-s*.8,cy+s*.3);ctx.lineTo(cx-s*.8,cy-s*.3);ctx.lineTo(cx-s*.3,cy-s*.3);ctx.closePath();ctx.fill();ctx.stroke();};
if(typeof outfitPart==='function'){const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='bulwark2')return _op.apply(this,arguments);
 const {x,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // a long red cape with a gold hem
    const hem=by+7+Math.sin(now*1.8)*.5;ctx.fillStyle=K.red2;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-8,by-15);ctx.lineTo(x+8,by-15);ctx.quadraticCurveTo(x+14-f*2+sway,by-4,x+14-f*3+sway,hem);ctx.quadraticCurveTo(x+sway*.6,hem+2,x-14-f*3+sway,hem);ctx.quadraticCurveTo(x-14-f*2+sway,by-4,x-8,by-15);ctx.closePath();fs();
    ctx.strokeStyle=K.gold;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x+13-f*3+sway,hem-1);ctx.quadraticCurveTo(x+sway*.6,hem+1,x-13-f*3+sway,hem-1);ctx.stroke();
}
  else if(part==='leg'){const {fx,fy}=v,ky=(by+1+fy)/2;
    ctx.fillStyle=K.steel;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(fx-3.6,ky-1,7.2,fy-ky-1.6,1.8);fs();
    ctx.fillStyle=K.gold;ctx.beginPath();ctx.arc(fx,ky,2.2,0,7);fs();}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy),o=sx-x>0?1:-1;
    // a steel vambrace and gauntlet
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.steel;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.5,-3.4,L*.4,6.8,1.8);fs();ctx.restore();
    ctx.fillStyle=K.steel2;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(hx,hy2-1.8,3.6,2.6,0,0,7);fs();
    // big layered pauldrons on both shoulders, gold edged
    for(const [dy,r,c] of [[3.4,6.6,K.steel2],[1.4,7,K.steel]]){const px=sx+o*2.6,py=sy+dy;ctx.fillStyle=c;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(px,py,r,r*.72,0,Math.PI*.95,Math.PI*2.05);ctx.closePath();fs();}
    ctx.strokeStyle=K.gold;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(sx+o*2.6,sy+3.4,6.2,4.3,0,Math.PI*.98,Math.PI*2.02);ctx.stroke();}
  else if(part==='torso'){
    // plate faulds over the hips
    for(const [dy,c] of [[1.2,K.steel2],[-1,K.steel]]){ctx.fillStyle=c;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-8.6,by+dy-1);ctx.lineTo(x+8.6,by+dy-1);ctx.lineTo(x+9.4,by+dy+3.6);ctx.quadraticCurveTo(x,by+dy+4.8,x-9.4,by+dy+3.6);ctx.closePath();fs();}
    if(!bk){
      // breastplate with a gold rim and the red cross
      ctx.fillStyle=K.steel;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-7.2,by-14);ctx.quadraticCurveTo(x,by-11.6,x+7.2,by-14);ctx.lineTo(x+7.6,by-4);ctx.quadraticCurveTo(x,by-1.4,x-7.6,by-4);ctx.closePath();fs();
            bwCross(x+f*.4,by-6.6,2.3,K.red);
      // the red tabard hanging in front, gold trim
      ctx.fillStyle=K.red;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-3.6,by-1);ctx.lineTo(x+3.6,by-1);ctx.lineTo(x+3.4+sway*.15,by+6.6);ctx.lineTo(x+sway*.15,by+5.4);ctx.lineTo(x-3.4+sway*.15,by+6.6);ctx.closePath();fs();
      ctx.strokeStyle=K.gold;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x-2.6,by);ctx.lineTo(x-2.5+sway*.15,by+5.2);ctx.moveTo(x+2.6,by);ctx.lineTo(x+2.5+sway*.15,by+5.2);ctx.stroke();}
    else{ctx.fillStyle=K.steel2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(x-7,by-13.6,14,10,3);fs();}
    // belt with a gold buckle
    ctx.strokeStyle=OL;ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(x-8.4,by-1.8);ctx.lineTo(x+8.4,by-1.8);ctx.stroke();ctx.strokeStyle=K.belt;ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(x-1.8,by-3.3,3.6,3,.6);fs();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};}
