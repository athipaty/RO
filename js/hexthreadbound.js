"use strict";
/* ================= the Hexweaver as a Threadbound Witch (v2.3.261, user approved) =================
   A witch who weaves curses out of glowing thread: a wooden spindle on the hip with a glowing violet ball, its thread
   running up to the nearer hand and swaying; a black bodice laced with glowing thread; a deep plum skirt stitched with a
   faint web; a long cloak torn into lace strips with a web pattern; long black fingerless gloves wound with thread; two bone
   charms on the belt; tattered lace points on the shoulders. The v1.23 look stays in OUTFITS.arcanist as hexweaver_v1. */
const HEX_THREADBOUND={fam:'hex2',robe:'#3a1e4a',body:'#3a1e4a',sleeve:'#2a1436',plum2:'#24102e',black:'#1a1220',lace:'#2e2238',thread:'#c58cff',thread2:'#8a4ac8',eye:'#e0a8ff',bone:'#e8dcc4',wood:'#7a4e2a',belt:'#1a1220',pant:'#1a1220',boot:'#1e1426',tall:1};
if(typeof OUTFITS!=='undefined'){OUTFITS.arcanist=OUTFITS.arcanist||{};if(OUTFITS.arcanist.hexweaver)OUTFITS.arcanist.hexweaver_v1=OUTFITS.arcanist.hexweaver;OUTFITS.arcanist.hexweaver=HEX_THREADBOUND;}
const hxGl=(fn,b=7)=>{ctx.save();ctx.shadowColor=HEX_THREADBOUND.thread;ctx.shadowBlur=b*(.8+.2*Math.sin(now*2.6));try{fn();}finally{ctx.restore();}};
let HX_HANDS=[];
if(typeof outfitPart==='function'){const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='hex2')return _op.apply(this,arguments);
 const {x,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){ // a long cloak torn into lace strips, a web pattern stitched in faint violet
    const hem=by+7;ctx.fillStyle=K.plum2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-8,by-15);ctx.lineTo(x+8,by-15);ctx.quadraticCurveTo(x+13-f*2+sway,by-4,x+13.6-f*3+sway,hem);
    for(let i=0;i<=8;i++){const t=i/8,xx=x+13.6-f*3+sway-(27.2)*t,yy=hem+(i%2?-3.2:0)+Math.sin(now*2+i)*.6;ctx.lineTo(xx,yy);}
    ctx.quadraticCurveTo(x-13-f*2+sway,by-4,x-8,by-15);ctx.closePath();fs();
    ctx.strokeStyle='rgba(197,140,255,.45)';ctx.lineWidth=.8;const cx=x-f*1+sway*.5,cy=by-2;for(let i=0;i<6;i++){const a=Math.PI*.15+i*Math.PI*.14;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a)*12,cy+Math.sin(a)*8);ctx.stroke();}
    for(const r of [4,8]){ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI*.15+i*Math.PI*.14;ctx.lineTo(cx+Math.cos(a)*r*1.3,cy+Math.sin(a)*r*.9);}ctx.stroke();}}
  else if(part==='arm'){const {sx,sy,hx,hy2,k}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // long black fingerless gloves wound with violet thread
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.black;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.42,-3.2,L*.5,6.4,1.6);fs();
    hxGl(()=>{ctx.strokeStyle=K.thread;ctx.lineWidth=.8;for(const d of [.52,.62,.72]){ctx.beginPath();ctx.moveTo(L*d-.9,-3);ctx.lineTo(L*d+.9,3);ctx.stroke();}},4);ctx.restore();
    HX_HANDS.push([hx,hy2-2]);}
  else if(part==='torso'){
    // a stitched web on the skirt
    ctx.strokeStyle='rgba(197,140,255,.55)';ctx.lineWidth=.8;for(const xx of [-6,-2,2,6]){ctx.beginPath();ctx.moveTo(x+xx*.6,by);ctx.lineTo(x+xx,by+5.4);ctx.stroke();}
    ctx.beginPath();ctx.moveTo(x-7,by+2.6);ctx.quadraticCurveTo(x-3,by+3.6,x,by+2.6);ctx.quadraticCurveTo(x+3,by+3.6,x+7,by+2.6);ctx.stroke();
    if(!bk){
      // a black bodice laced with glowing thread
      ctx.fillStyle=K.black;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-5.4,by-12.6);ctx.quadraticCurveTo(x,by-10.6,x+5.4,by-12.6);ctx.lineTo(x+6.2,by-1.4);ctx.lineTo(x-6.2,by-1.4);ctx.closePath();fs();
      hxGl(()=>{ctx.strokeStyle=K.thread;ctx.lineWidth=.9;for(let i=0;i<3;i++){const yy=by-9+i*2.6;ctx.beginPath();ctx.moveTo(x-1.6,yy);ctx.lineTo(x+1.6,yy+1.6);ctx.moveTo(x+1.6,yy);ctx.lineTo(x-1.6,yy+1.6);ctx.stroke();}},5);
      // the crystal is now a violet eye
      hxGl(()=>{ctx.fillStyle=K.bone;ctx.strokeStyle=OL;ctx.lineWidth=.9;ctx.beginPath();ctx.ellipse(x,by-10.4,2.6,1.5,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle=K.thread2;ctx.beginPath();ctx.arc(x+Math.sin(now*.7)*.6,by-10.4,1,0,7);ctx.fill();},6);}
    // tattered black lace capelet points over the shoulders
    for(const s of [-1,1]){ctx.fillStyle=K.lace;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x+s*3,by-15);ctx.lineTo(x+s*10.6,by-13.6);ctx.lineTo(x+s*10.2,by-9.6);ctx.lineTo(x+s*8.8,by-11.4);ctx.lineTo(x+s*7.6,by-8.6);ctx.lineTo(x+s*6.2,by-11);ctx.lineTo(x+s*4.6,by-9.4);ctx.lineTo(x+s*3.6,by-12);ctx.closePath();fs();}
    // belt and a wooden spindle on the hip, its glowing thread running up to the casting hand
    ctx.strokeStyle=OL;ctx.lineWidth=2.8;ctx.beginPath();ctx.moveTo(x-8,by-1.6);ctx.lineTo(x+8,by-1.6);ctx.stroke();ctx.strokeStyle=K.belt;ctx.lineWidth=1.6;ctx.stroke();
    const sx2=x-f*8.2,sy2=by+1.6;ctx.fillStyle=K.wood;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(sx2-.8,sy2-4.4,1.6,8.8,.8);fs();
    hxGl(()=>{ctx.fillStyle=K.thread;ctx.strokeStyle=K.thread2;ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(sx2,sy2,2.6,2.2,0,0,7);ctx.fill();ctx.stroke();},6);
    const HX_HAND=HX_HANDS.length?HX_HANDS.reduce((a,b)=>Math.abs(a[0]-sx2)<Math.abs(b[0]-sx2)?a:b):null;
    if(HX_HAND&&!bk){const [hx,hy]=HX_HAND,mx=(sx2+hx)/2,my=Math.max(sy2,hy)+3+Math.sin(now*2.2)*1.6;hxGl(()=>{ctx.strokeStyle=K.thread;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(sx2,sy2);ctx.quadraticCurveTo(mx,my,hx,hy);ctx.stroke();},5);}
    HX_HANDS=[];
    // two small bone charms hanging from the belt
    for(const dx of [2.6,5.2]){const cx=x+f*dx,cy=by+1.4+Math.sin(now*2+dx)*.4;ctx.strokeStyle=K.thread2;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(cx,by-1);ctx.lineTo(cx,cy);ctx.stroke();ctx.fillStyle=K.bone;ctx.strokeStyle=OL;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+1,cy+1.4);ctx.lineTo(cx,cy+2.8);ctx.lineTo(cx-1,cy+1.4);ctx.closePath();fs();}}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};}
