"use strict";
/* ================= the Arcanist as an Apprentice Scholar (v2.3.259, user approved) =================
   A proper mage silhouette: a deep indigo robe to the boots, open in front over dark trousers, a cream scholar's stole
   with gold runes and notched ends, a glowing sky-blue arcane crystal pendant in gold, a red-brown spellbook chained at the
   hip, a belt with a round gold clasp, a short indigo hooded mantle behind edged in gold, wide bell sleeves with gold
   cuffs. The v2.0.16 capelet look (the user's description) stays in WARDEN_LOOKS as arcanist_v2. */
if(typeof WARDEN_LOOKS!=='undefined'&&WARDEN_LOOKS.arcanist){WARDEN_LOOKS.arcanist_v2=WARDEN_LOOKS.arcanist;delete WARDEN_LOOKS.arcanist;}
const ARCANIST_SCHOLAR={fam:'arc2',robe:'#3e3a8a',body:'#3e3a8a',sleeve:'#3e3a8a',ind2:'#2a2766',gold:'#e8c25a',gold2:'#b08a2a',cream:'#f0e8d4',cream2:'#d4c8ac',book:'#7a3a2a',book2:'#5a2a1e',gem:'#8ad8ff',belt:'#4a2e1a',pant:'#2a2440',boot:'#3a2a40',tall:1};
if(typeof OUTFITS!=='undefined'){OUTFITS.arcanist=OUTFITS.arcanist||{};OUTFITS.arcanist.arcanist=ARCANIST_SCHOLAR;}
const arcGl=(fn,b=7)=>{ctx.save();ctx.shadowColor=ARCANIST_SCHOLAR.gem;ctx.shadowBlur=b*(.8+.2*Math.sin(now*3));try{fn();}finally{ctx.restore();}};
if(typeof outfitPart==='function'){const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='arc2')return _op.apply(this,arguments);
 const {x,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){ // a short hooded mantle hanging behind
    ctx.fillStyle=K.ind2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-9,by-15);ctx.lineTo(x+9,by-15);ctx.quadraticCurveTo(x+11-f*1.5+sway*.5,by-6,x+10-f*2+sway*.6,by-2);ctx.lineTo(x-10-f*2+sway*.6,by-2);ctx.quadraticCurveTo(x-11-f*1.5+sway*.5,by-6,x-9,by-15);ctx.closePath();fs();
    ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-9.6-f*2+sway*.6,by-2.8);ctx.lineTo(x+9.6-f*2+sway*.6,by-2.8);ctx.stroke();}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // wide bell sleeves with gold cuffs, cream lining
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.robe;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(-2,-3.4);ctx.lineTo(L*.62,-3.8);ctx.lineTo(L*.84,-5.8);ctx.lineTo(L*.84,5.8);ctx.lineTo(L*.62,3.8);ctx.lineTo(-2,3.4);ctx.closePath();fs();
    ctx.fillStyle=K.cream2;ctx.beginPath();ctx.moveTo(L*.8,-5.2);ctx.lineTo(L*.84,-5.8);ctx.lineTo(L*.84,5.8);ctx.lineTo(L*.8,5.2);ctx.closePath();ctx.fill();
    ctx.strokeStyle=K.gold;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(L*.72,-4.8);ctx.lineTo(L*.72,4.8);ctx.stroke();ctx.restore();}
  else if(part==='torso'){
    if(!bk){
      // the robe front opens over the trousers, a cream stole with gold runes hangs down
      ctx.fillStyle=K.ind2;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-1.6,by-1);ctx.lineTo(x+1.6,by-1);ctx.lineTo(x+2.6,by+6);ctx.lineTo(x-2.6,by+6);ctx.closePath();ctx.fill();
      for(const s of [-1,1]){const sx2=x+s*3.6;ctx.fillStyle=K.cream;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(sx2-1.6,by-14);ctx.lineTo(sx2+1.6,by-14);ctx.lineTo(sx2+1.8+sway*.12,by+6.4);ctx.lineTo(sx2+sway*.12,by+5.4);ctx.lineTo(sx2-1.8+sway*.12,by+6.4);ctx.closePath();fs();
        ctx.strokeStyle=K.gold2;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(sx2-.8,by+1);ctx.lineTo(sx2+.8,by+2);ctx.lineTo(sx2-.8,by+3);ctx.moveTo(sx2,by-6);ctx.lineTo(sx2,by-4);ctx.stroke();}
      // the arcane crystal pendant
      arcGl(()=>{ctx.fillStyle=K.gem;ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,by-9);ctx.lineTo(x+1.8,by-6.4);ctx.lineTo(x,by-3.6);ctx.lineTo(x-1.8,by-6.4);ctx.closePath();ctx.fill();ctx.stroke();});
      ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(x-.5,by-7,.5,0,7);ctx.fill();}
    // a belt with a gold clasp
    ctx.strokeStyle=OL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-8,by-1.6);ctx.lineTo(x+8,by-1.6);ctx.stroke();ctx.strokeStyle=K.belt;ctx.lineWidth=1.8;ctx.stroke();
    ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.arc(x,by-1.6,1.4,0,7);fs();
    // the spellbook chained at the hip
    const bx=x-f*8.4,byy=by+1.4+sway*.1;ctx.strokeStyle=K.gold2;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x-f*6,by-1.4);ctx.quadraticCurveTo(bx+f*1,by,bx,byy-2.6);ctx.stroke();
    ctx.fillStyle=K.book;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(bx-3.2,byy-2.8,6.4,7,1);fs();ctx.fillStyle=K.cream;ctx.fillRect(bx+(f>0?-3.2:2.2),byy-2,1,5.4);
    ctx.fillStyle=K.gold;ctx.beginPath();ctx.arc(bx,byy+.6,1.1,0,7);ctx.fill();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};}
