"use strict";
/* ================= the Tempest Sage as the Eye of the Storm (v2.3.262, user approved) =================
   The Stormcaller's master, grown out of the Thunderhead Mage (js/stormthunderhead.js) into a night storm in deep navy,
   gold and sky blue: the storm gem grown into a large sky-blue eye in a gold ring with wind spinning inside, a ring of
   pale wind streaks circling the hips (in front and behind), a great thundercloud mantle lined with gold where lightning
   flickers, a navy robe with a gold-edged front and a gold hem, three gold-edged coat-tails whipping behind, gold
   bracers with blue gems. The hand arcs and the master's circle stay (js/masterlook.js). The v2 purple robe stays in
   WARDEN_LOOKS as tempestsage_v2. */
if(typeof WARDEN_LOOKS!=='undefined'&&WARDEN_LOOKS.tempestsage){WARDEN_LOOKS.tempestsage_v2=WARDEN_LOOKS.tempestsage;delete WARDEN_LOOKS.tempestsage;}
const TEMPEST_EYE={fam:'temp2',robe:'#232a44',body:'#232a44',sleeve:'#232a44',navy2:'#171c30',cloud:'#5a6478',cloud2:'#3a4256',cloudhi:'#e4eaf2',gold:'#f0c040',gold2:'#b08a1a',bolt:'#ffe23a',cyan:'#bfefff',cyan2:'#5ac8f0',wind:'rgba(220,240,255,.6)',belt:'#14182a',pant:'#14182a',boot:'#14182a',tall:1};
if(typeof OUTFITS!=='undefined'){OUTFITS.arcanist=OUTFITS.arcanist||{};OUTFITS.arcanist.tempestsage=TEMPEST_EYE;}
const tsGl=(fn,c,b=7)=>{ctx.save();ctx.shadowColor=c||TEMPEST_EYE.cyan;ctx.shadowBlur=b*(.75+.25*Math.sin(now*6));try{fn();}finally{ctx.restore();}};
const tsZig=(x0,y0,x1,y1,n,a)=>{ctx.beginPath();for(let i=0;i<=n;i++){const t=i/n;ctx.lineTo(x0+(x1-x0)*t+(i%2?a:-a)*(i&&i<n?1:0),y0+(y1-y0)*t);}ctx.stroke();};
// the wind ring: a tilted band of wind streaks orbiting the hips (back half behind, front half in front)
const tsRing=(x,cy,front)=>{const t=now*2.2;ctx.lineWidth=1.1;for(let i=0;i<5;i++){const a0=t+i*Math.PI*2/5,a1=a0+.5;const sy0=Math.sin(a0);if((sy0>0)!==front)continue;
  ctx.strokeStyle=TEMPEST_EYE.wind;ctx.beginPath();for(let j=0;j<=6;j++){const a=a0+(a1-a0)*j/6;ctx.lineTo(x+Math.cos(a)*15,cy+Math.sin(a)*4.2-Math.cos(a)*1.4);}ctx.stroke();}};
if(typeof outfitPart==='function'){const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='temp2')return _op.apply(this,arguments);
 const {x,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // three long coat-tails edged in gold, whipping in the wind
    for(const s of [-1,0,1]){const w=Math.sin(now*4.4+s*1.3)*1.8,len=s?6:9;ctx.fillStyle=s?K.navy2:K.robe;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x+s*4-2.6,by-4);ctx.lineTo(x+s*4+2.6,by-4);
      ctx.quadraticCurveTo(x+s*8-f*3+sway+w,by+len*.5,x+s*10-f*5+sway+w*1.5,by+len);ctx.lineTo(x+s*6-f*4+sway+w,by+len-2);ctx.quadraticCurveTo(x+s*4-f*2+sway,by,x+s*4-2.6,by-4);ctx.closePath();fs();
      ctx.strokeStyle=K.gold;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x+s*10-f*5+sway+w*1.5,by+len);ctx.lineTo(x+s*6-f*4+sway+w,by+len-2);ctx.stroke();}
    tsRing(x,by+2,false);}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.56,-3.3,L*.3,6.6,1.6);fs();
    tsGl(()=>{ctx.fillStyle=K.cyan;ctx.beginPath();ctx.arc(L*.71,0,1.3,0,7);ctx.fill();});ctx.restore();}
  else if(part==='torso'){
    // a gold hem line
    ctx.strokeStyle=K.gold;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-9.2,by+5.2);ctx.quadraticCurveTo(x,by+6.4,x+9.2,by+5.2);ctx.stroke();
    if(!bk){
      // a navy front with a gold border
      ctx.fillStyle=K.navy2;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-3,by-12);ctx.lineTo(x+3,by-12);ctx.lineTo(x+3.6,by+5.6);ctx.lineTo(x-3.6,by+5.6);ctx.closePath();fs();
      ctx.strokeStyle=K.gold;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x-2.6,by-11);ctx.lineTo(x-3.1,by+5);ctx.moveTo(x+2.6,by-11);ctx.lineTo(x+3.1,by+5);ctx.stroke();
      // the eye of the storm: a spinning cyan swirl in a gold ring
      const ex=x,ey=by-6.4;tsGl(()=>{ctx.fillStyle=K.cyan2;ctx.strokeStyle=K.gold;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(ex,ey,3.4,0,7);ctx.fill();ctx.stroke();},K.cyan,9);
      ctx.strokeStyle='#ffffff';ctx.lineWidth=.8;for(let i=0;i<3;i++){const a=now*3+i*2.09;ctx.beginPath();ctx.arc(ex,ey,2.2,a,a+1.4);ctx.stroke();}
      ctx.fillStyle=K.navy2;ctx.beginPath();ctx.arc(ex,ey,.9,0,7);ctx.fill();}
    // the great thundercloud mantle, dark clouds lined with gold, lightning flickering inside
    for(const s of [-1,1]){ctx.fillStyle=K.cloud2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;for(const [a,b,r] of [[11.4,-10.4,3.4],[8.4,-8.4,3.6],[5.4,-11.4,3.4],[9.4,-13,3]]){ctx.beginPath();ctx.arc(x+s*a,by+b+.6,r,0,7);fs();}
      ctx.fillStyle=K.cloud;for(const [a,b,r] of [[11.4,-11,2.9],[8.4,-9,3.1],[5.4,-12,2.9],[9.4,-13.6,2.5]]){ctx.beginPath();ctx.arc(x+s*a,by+b,r,0,7);ctx.fill();}
      ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.arc(x+s*8.4,by-8.4+.6,3.6,Math.PI*.15,Math.PI*.85);ctx.stroke();
      if(Math.sin(now*8+s*2)>.55)tsGl(()=>{ctx.strokeStyle=K.bolt;ctx.lineWidth=1;tsZig(x+s*7,by-12,x+s*9.6,by-7.6,3,.9);},K.bolt,6);}
    // gold belt clasp
    ctx.strokeStyle=OL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-8,by-1.6);ctx.lineTo(x+8,by-1.6);ctx.stroke();ctx.strokeStyle=K.belt;ctx.lineWidth=1.8;ctx.stroke();
    ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(x-1.8,by-3.1,3.6,3,.6);fs();
    tsRing(x,by+2,true);}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};}
