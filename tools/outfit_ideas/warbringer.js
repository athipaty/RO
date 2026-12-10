/* idea: the Warbringer as an Ember Warlord */
(function(){
const K={fam:'warb2',body:'#3a3e48',sleeve:'#2a2d35',iron:'#3e434e',iron2:'#24272e',ember:'#ff6a2a',ember2:'#ffd08a',crim:'#9a1c22',crim2:'#6a1016',gold:'#f0c040',belt:'#2a1612',pant:'#2a2226',boot:'#24272e',tall:1};
delete WARDEN_LOOKS.warbringer;OUTFITS.warden.warbringer=K;
const glow=(fn,b=7)=>{ctx.save();ctx.shadowColor=K.ember;ctx.shadowBlur=b*(.8+.2*Math.sin(now*4));try{fn();}finally{ctx.restore();}};
const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='warb2')return _op.apply(this,arguments);
 const {x,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){ // a long split crimson war cape, torn hem with ember edges
    const fl=Math.sin(now*1.8)*.6;for(const s of [-1,1]){const ox=x+s*1,hx=x+s*15-f*3+sway;ctx.fillStyle=s===f?K.crim:K.crim2;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(ox,by-15);ctx.lineTo(x+s*8.6,by-15);ctx.quadraticCurveTo(x+s*14-f*2+sway,by-4,hx,by+7+fl);
      ctx.lineTo(x+s*11-f*2+sway,by+5);ctx.lineTo(x+s*8-f*1.6+sway,by+8+fl);ctx.lineTo(x+s*5-f+sway*.6,by+5.4);ctx.lineTo(ox+sway*.4,by+7);ctx.closePath();fs();
      glow(()=>{ctx.strokeStyle=K.ember;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(hx,by+7+fl);ctx.lineTo(x+s*11-f*2+sway,by+5);ctx.lineTo(x+s*8-f*1.6+sway,by+8+fl);ctx.lineTo(x+s*5-f+sway*.6,by+5.4);ctx.stroke();},4);}}
  else if(part==='leg'){const {fx,fy}=v,ky=(by+1+fy)/2;
    ctx.fillStyle=K.iron;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(fx-3.6,ky-1,7.2,fy-ky-1.4,1.6);fs();
    // a pointed knee guard with a glowing seam
    ctx.fillStyle=K.iron2;ctx.beginPath();ctx.moveTo(fx-3,ky+1);ctx.lineTo(fx,ky-3.6);ctx.lineTo(fx+3,ky+1);ctx.closePath();fs();
    glow(()=>{ctx.strokeStyle=K.ember;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(fx-2.6,ky+3.2);ctx.lineTo(fx+2.6,ky+3.2);ctx.stroke();},4);}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy),o=sx-x>0?1:-1;
    // an iron vambrace, a clawed gauntlet with ember knuckles
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.iron;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.48,-3.5,L*.42,7,1.4);fs();
    glow(()=>{ctx.strokeStyle=K.ember;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(L*.56,-2.6);ctx.lineTo(L*.66,0);ctx.lineTo(L*.6,2.6);ctx.stroke();},4);ctx.restore();
    ctx.fillStyle=K.iron2;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(hx,hy2-1.8,3.8,2.8,0,0,7);fs();
    glow(()=>{ctx.fillStyle=K.ember;for(const d of [-1.6,0,1.6]){ctx.beginPath();ctx.arc(hx+d,hy2-3.6,.7,0,7);ctx.fill();}},4);
    // big angular pauldrons, three plates, a swept-back horn spike and a molten seam
    const px=sx+o*3,py=sy+2.4;
    for(const [dy,w,c] of [[3.6,7.6,K.iron2],[1.8,8.2,K.iron],[-.2,8.6,K.iron]]){ctx.fillStyle=c;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(px-o*w*.7,py+dy+1.4);ctx.lineTo(px-o*w*.55,py+dy-4.2);ctx.lineTo(px+o*w*.55,py+dy-3);ctx.lineTo(px+o*w*.75,py+dy+2.6);ctx.closePath();fs();}
    ctx.fillStyle='#e8dcc4';ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(px+o*1,py-4.2);ctx.quadraticCurveTo(px+o*6,py-9,px+o*10.5,py-8.6);ctx.quadraticCurveTo(px+o*6.6,py-6,px+o*4.6,py-2.8);ctx.closePath();fs();
    glow(()=>{ctx.strokeStyle=K.ember;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(px-o*5.2,py+3.4);ctx.lineTo(px+o*5.6,py+4.2);ctx.stroke();});
    ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(px-o*5.6,py+5.2);ctx.lineTo(px+o*6.2,py+6.2);ctx.stroke();}
  else if(part==='torso'){
    // crimson sash skirt with ragged tails, iron faulds edged in ember
    ctx.fillStyle=K.crim;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-8.4,by-1.4);ctx.lineTo(x+8.4,by-1.4);ctx.lineTo(x+9,by+4.2);ctx.lineTo(x+5,by+3.2);ctx.lineTo(x+2.4,by+6);ctx.lineTo(x,by+3.6);ctx.lineTo(x-3,by+6.2);ctx.lineTo(x-5.4,by+3.4);ctx.lineTo(x-9,by+4.4);ctx.closePath();fs();
    for(const s of [-1,1]){ctx.fillStyle=K.iron;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x+s*3.4,by-.6);ctx.lineTo(x+s*9,by-.6);ctx.lineTo(x+s*9.6,by+3.6);ctx.lineTo(x+s*4,by+3);ctx.closePath();fs();
      glow(()=>{ctx.strokeStyle=K.ember;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x+s*4.2,by+2.4);ctx.lineTo(x+s*9.2,by+3);ctx.stroke();},4);}
    if(!bk){
      // blackened cuirass with a V of molten seams to a glowing ember core
      ctx.fillStyle=K.iron;ctx.strokeStyle=OL;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-7.4,by-14);ctx.quadraticCurveTo(x,by-11.6,x+7.4,by-14);ctx.lineTo(x+7.8,by-3.6);ctx.quadraticCurveTo(x,by-1,x-7.8,by-3.6);ctx.closePath();fs();
      glow(()=>{ctx.strokeStyle=K.ember;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-6.6,by-11);ctx.lineTo(x,by-6);ctx.lineTo(x+6.6,by-11);ctx.stroke();
        ctx.fillStyle=K.ember;ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,by-8.4);ctx.lineTo(x+2.4,by-5.8);ctx.lineTo(x,by-3.2);ctx.lineTo(x-2.4,by-5.8);ctx.closePath();ctx.fill();ctx.stroke();
        ctx.fillStyle=K.ember2;ctx.beginPath();ctx.arc(x,by-5.8,.9,0,7);ctx.fill();},8);}
    else{ctx.fillStyle=K.iron2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(x-7.2,by-13.6,14.4,10,3);fs();}
    // a heavy belt with a gold skull-less buckle plate
    ctx.strokeStyle=OL;ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(x-8.4,by-1.8);ctx.lineTo(x+8.4,by-1.8);ctx.stroke();ctx.strokeStyle=K.belt;ctx.lineWidth=2.2;ctx.stroke();
    ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x-2.4,by-3.4);ctx.lineTo(x+2.4,by-3.4);ctx.lineTo(x+1.6,by-.2);ctx.lineTo(x-1.6,by-.2);ctx.closePath();fs();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};
})();
