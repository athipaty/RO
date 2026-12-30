"use strict";
/* ================= every item its own picture (v2.3.460, user request: "check if items share an icon, change them") =================
   A check of every item picture found about 150 items that shared a drawing with another item: monster drops that all
   fell back to the same small diamond, the region prisms all cut alike, robes and plates drawn as the same shirt, boots
   and greaves as the same boot, food drawn as a potion, and pairs of weapons, fangs, tusks and amulets. Each now has a
   picture of what it is: a scale, a seed, a sheaf, a feather, a pebble, a reed, a pearl in its shell, a honeycomb...;
   prisms come in eight cuts; plates, robes, mantles and mail each have their own shape; boots, greaves, sandals,
   slippers and wraps likewise; and of a pair, the stronger or rarer one carries a small badge (a crown on a boss relic).
   Drawn on the same 32×32 grid as the other item pictures (js/icons.js). All original artwork, drawn in code. */
const IV={};
{const OLc='#2a1c14';
 const hx=h=>{h=String(h||'#888');if(h[0]!=='#'){const m=h.match(/\d+/g);return m?m.slice(0,3).map(Number):[136,136,136];}const n=parseInt(h.slice(1).padEnd(6,'0').slice(0,6),16);return [n>>16,n>>8&255,n&255];};
 const mix=(c,k)=>{const [r,g,b]=hx(c),t=k>0?255:0,a=Math.abs(k);return `rgb(${Math.round(r+(t-r)*a)},${Math.round(g+(t-g)*a)},${Math.round(b+(t-b)*a)})`;};
 const F=(g,fill,lw)=>{g.fillStyle=fill;g.fill();g.lineWidth=lw||1.5;g.strokeStyle=OLc;g.stroke();};
 const line=(g,pts,col,w)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=col;g.lineWidth=w||1;g.stroke();};
 const poly=(g,pts)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();};
 const dot=(g,x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();};
 const glow=(g,x,y,r,col)=>{const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();};
 const shine=(g,x,y,rx,ry,a)=>{g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.ellipse(x,y,rx,ry,a||0,0,7);g.fill();};
 const star=(g,x,y,R,r,n)=>{g.beginPath();for(let i=0;i<n*2;i++){const a=-Math.PI/2+i*Math.PI/n,q=i%2?r:R;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}g.closePath();};
 // a small corner badge: a disc with a white sign (same place as the tonics' badges)
 const badge=(g,kind,col)=>{const x=24.5,y=24.5;g.save();g.beginPath();g.arc(x,y,6.3,0,7);g.fillStyle=col;g.fill();g.lineWidth=1.4;g.strokeStyle='#120c08';g.stroke();g.fillStyle='#fff';g.strokeStyle='#fff';g.lineWidth=1.5;g.lineCap='round';g.lineJoin='round';
   if(kind==='crown'){poly(g,[[x-4,y+2.6],[x-4,y-2.4],[x-2,y],[x,y-3.4],[x+2,y],[x+4,y-2.4],[x+4,y+2.6]]);g.fill();}
   else if(kind==='flame'){g.beginPath();g.moveTo(x,y-4.2);g.quadraticCurveTo(x+4.4,y,x+2.2,y+3.4);g.quadraticCurveTo(x,y+4.4,x-2.2,y+3.4);g.quadraticCurveTo(x-4,y-.4,x-.6,y-1.4);g.quadraticCurveTo(x+.4,y-2.6,x,y-4.2);g.fill();}
   else if(kind==='leaf'){g.beginPath();g.moveTo(x-3.6,y+3.4);g.quadraticCurveTo(x-3.6,y-3.8,x+3.8,y-3.8);g.quadraticCurveTo(x+3.6,y+3.4,x-3.6,y+3.4);g.fill();}
   else if(kind==='bolt'){poly(g,[[x+1,y-4.4],[x-3,y+.6],[x-.2,y+.6],[x-1,y+4.4],[x+3,y-.8],[x+.2,y-.8]]);g.fill();}
   else if(kind==='eye'){g.beginPath();g.ellipse(x,y,4,2.6,0,0,7);g.fill();dot(g,x,y,1.4,col);}
   else if(kind==='snow'){for(let i=0;i<3;i++){const a=i*Math.PI/3;line(g,[[x-Math.cos(a)*4,y-Math.sin(a)*4],[x+Math.cos(a)*4,y+Math.sin(a)*4]],'#fff',1.4);}}
   else if(kind==='skull'){g.beginPath();g.arc(x,y-.6,3.4,0,7);g.fill();g.fillRect(x-2,y+1.6,4,2.4);dot(g,x-1.3,y-.8,.9,col);dot(g,x+1.3,y-.8,.9,col);}
   else if(kind==='swirl'){g.beginPath();g.arc(x,y,3.2,0,4.6);g.stroke();g.beginPath();g.arc(x+.6,y+.2,1.4,3,7);g.stroke();}
   else if(kind==='rock'){poly(g,[[x-3.8,y+2.8],[x-2.6,y-1.6],[x,y-3.6],[x+3.4,y-1],[x+3.8,y+2.8]]);g.fill();}
   else if(kind==='plus'){g.fillRect(x-1.2,y-3.8,2.4,7.6);g.fillRect(x-3.8,y-1.2,7.6,2.4);}
   else if(kind==='drop'){g.beginPath();g.moveTo(x,y-4.4);g.quadraticCurveTo(x+3.8,y+.4,x+2.6,y+2.6);g.arc(x,y+1.6,2.8,.4,Math.PI-.4);g.quadraticCurveTo(x-3.8,y+.4,x,y-4.4);g.fill();}
   else if(kind==='sun'){g.beginPath();g.arc(x,y,2.2,0,7);g.fill();for(let i=0;i<8;i++){const a=i*Math.PI/4;line(g,[[x+Math.cos(a)*3.2,y+Math.sin(a)*3.2],[x+Math.cos(a)*4.6,y+Math.sin(a)*4.6]],'#fff',1.2);}}
   else if(kind==='moon'){g.beginPath();g.arc(x,y,4,0,7);g.fill();g.globalCompositeOperation='source-atop';g.beginPath();g.arc(x+2.2,y-1.4,3.4,0,7);g.fillStyle=col;g.fill();g.globalCompositeOperation='source-over';}
   g.restore();};
 IV.badge=badge;
 // draw an item as another picture would be drawn (the base look), then add to it
 const base=(g,id)=>{try{IV.prev(g,id);}catch(e){}};
 // a picture of the base item, recoloured (a canvas filter), so a pair is told apart at a glance
 const tinted=(g,id,filter)=>{const n=g._ish?3:2,c=document.createElement('canvas');c.width=c.height=32*n;const q=c.getContext('2d');if(g._ish)ishHook(q);q.scale(n,n);base(q,id);if(q._glow)g._glow=q._glow;g.save();g.filter=filter;g.drawImage(c,0,0,32,32);g.restore();};

 /* ---------- monster drops and gathered things ---------- */
 const D={
  scale:(g,c,o={})=>{g.beginPath();g.moveTo(16,4);g.bezierCurveTo(27,6,28,18,16,29);g.bezierCurveTo(4,18,5,6,16,4);F(g,c);g.save();g.clip();
    g.strokeStyle=mix(c,-.35);g.lineWidth=1;for(let r=0;r<4;r++)for(let i=0;i<4;i++){const x=8+i*5.4+(r%2)*2.7,y=9+r*5;g.beginPath();g.arc(x,y,3.2,.2,Math.PI-.2);g.stroke();}g.restore();shine(g,12,10,1.6,3.2,.4);
    if(o.glow)glow(g,16,17,9,o.glow);if(o.star){g.fillStyle='#fff';star(g,20,11,3.2,1.2,4);g.fill();}},
  seed:(g,c)=>{line(g,[[16,18],[16,6]],'#e8e0c8',1.2);for(let i=-3;i<=3;i++)line(g,[[16,7],[16+i*2.6,3+Math.abs(i)*.6]],'#f4f0e0',.9);
    g.beginPath();g.ellipse(16,23,4.2,6.4,0,0,7);F(g,c);line(g,[[16,17.5],[16,28.5]],mix(c,-.35),1);shine(g,14.4,21,1,2.4,.2);},
  sheaf:(g,c)=>{for(let i=-3;i<=3;i++){line(g,[[16+i*.6,28],[16+i*3,7]],OLc,2.4);line(g,[[16+i*.6,28],[16+i*3,7]],mix(c,-.15),1.3);g.beginPath();g.ellipse(16+i*3,7,1.8,3.6,i*.2,0,7);F(g,c,1.1);}
    g.beginPath();g.roundRect(11,18,10,3.6,1.4);F(g,'#b8402a',1.2);},
  orb:(g,c,o={})=>{glow(g,16,16,14,o.glow||mix(c,.4));g.beginPath();g.arc(16,16,7,0,7);F(g,c);dot(g,16,16,3.6,mix(c,.6));shine(g,13.4,13,1.6,2.2,.5);
    for(let i=0;i<8;i++){const a=i*Math.PI/4;line(g,[[16+Math.cos(a)*10,16+Math.sin(a)*10],[16+Math.cos(a)*13,16+Math.sin(a)*13]],mix(c,.5),1.2);}},
  lamp:(g,c)=>{g.beginPath();g.roundRect(10,10,12,15,3);F(g,'rgba(230,240,240,.55)');glow(g,16,18,8,'rgba(190,255,230,.9)');line(g,[[16,24],[16,17]],'#3a2a1a',1.2);
    g.beginPath();g.moveTo(16,12);g.quadraticCurveTo(19,16,16,18);g.quadraticCurveTo(13,16,16,12);g.fillStyle=c;g.fill();
    g.beginPath();g.roundRect(9,7,14,3.4,1.2);F(g,'#5a4a3a',1.2);g.beginPath();g.roundRect(9,25,14,3,1.2);F(g,'#5a4a3a',1.2);g.beginPath();g.arc(16,5.4,2,Math.PI,0);g.strokeStyle=OLc;g.lineWidth=1.4;g.stroke();},
  drop:(g,c)=>{g.beginPath();g.moveTo(16,3.5);g.bezierCurveTo(25,14,26,20,23.5,24);g.bezierCurveTo(20.5,29.5,11.5,29.5,8.5,24);g.bezierCurveTo(6,20,7,14,16,3.5);F(g,c);shine(g,12.4,19,1.6,3.6,.3);dot(g,19.5,24,1.1,'rgba(255,255,255,.6)');
    for(const [x,y,r] of [[6,8,1.6],[26,9,1.2]]){g.beginPath();g.arc(x,y,r,0,7);F(g,mix(c,.2),.9);}},
  velvet:(g,c)=>{g.beginPath();g.moveTo(10,28);g.quadraticCurveTo(9,16,14,8);g.lineTo(18,4.5);g.lineTo(17.6,9.4);g.quadraticCurveTo(22,8,25,5.6);g.quadraticCurveTo(23,12,17,13.6);g.quadraticCurveTo(14,19,15,28);g.closePath();F(g,c);
    g.strokeStyle=mix(c,.35);g.lineWidth=.8;for(let i=0;i<9;i++){const y=26-i*2.2;g.beginPath();g.moveTo(10.6+i*.3,y);g.lineTo(9.4+i*.3,y-1);g.stroke();}},
  feather:(g,c,o={})=>{g.save();g.translate(16,16);g.rotate(.6);g.beginPath();g.moveTo(0,-13);g.bezierCurveTo(o.wide?8:6,-6,o.wide?7:5,6,0,10);g.bezierCurveTo(o.wide?-7:-5,6,o.wide?-8:-6,-6,0,-13);F(g,c);
    g.strokeStyle=mix(c,-.35);g.lineWidth=.8;for(let i=0;i<6;i++){const y=-9+i*3;g.beginPath();g.moveTo(0,y+1.6);g.lineTo(-4.4+Math.abs(i-2)*.4,y-.6);g.moveTo(0,y+1.6);g.lineTo(4.4-Math.abs(i-2)*.4,y-.6);g.stroke();}
    line(g,[[0,-12],[0,o.quill?15:13]],o.quill?'#3a2a1a':mix(c,.5),o.quill?1.6:1.1);if(o.quill){g.beginPath();g.moveTo(-1,13);g.lineTo(0,16.5);g.lineTo(1,13);g.closePath();g.fillStyle='#14100a';g.fill();}
    if(o.eye){dot(g,0,-6,2.4,o.eye);dot(g,0,-6,1.1,'#2a1a0a');}if(o.tip){g.beginPath();g.moveTo(0,-13);g.bezierCurveTo(5,-9,5,-7,4,-6);g.lineTo(-4,-6);g.bezierCurveTo(-5,-7,-5,-9,0,-13);g.fillStyle=o.tip;g.fill();}g.restore();},
  crystals:(g,c,o={})=>{for(const [x,h,w,a] of [[10.5,13,4,-.35],[21.5,12,4,.35],[16,19,5,0]]){g.save();g.translate(x,27);g.rotate(a);g.beginPath();g.moveTo(-w,0);g.lineTo(-w,-h+3);g.lineTo(0,-h);g.lineTo(w,-h+3);g.lineTo(w,0);g.closePath();F(g,c,1.3);
      g.beginPath();g.moveTo(0,-h);g.lineTo(0,0);g.lineTo(-w,0);g.lineTo(-w,-h+3);g.closePath();g.fillStyle='rgba(255,255,255,.35)';g.fill();g.restore();}
    if(o.bolt){g.fillStyle='#fff6a0';poly(g,[[17,8],[13,15],[16,15],[14.6,21],[19.4,13.4],[16.4,13.4]]);g.fill();g.strokeStyle=OLc;g.lineWidth=.8;g.stroke();}
    g.beginPath();g.ellipse(16,27.5,11,2.4,0,0,7);F(g,'#8a7a6a',1.2);},
  seaglass:(g,c)=>{for(const [x,y,rx,ry,a] of [[11,19,6.4,4.6,.4],[20.5,14,5.4,4.2,-.5],[19,23.5,4.6,3.4,.1]]){g.beginPath();g.ellipse(x,y,rx,ry,a,0,7);g.globalAlpha=.85;F(g,c,1.2);g.globalAlpha=1;shine(g,x-rx*.35,y-ry*.3,rx*.3,ry*.25,a);}},
  pebbles:(g,c)=>{for(const [x,y,rx,ry] of [[11,22,6.6,4.4],[21,23,5.6,4],[16,15,5.8,4.2]]){g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);F(g,mix(c,(x-16)*.02),1.3);shine(g,x-rx*.35,y-ry*.4,rx*.3,ry*.2);}},
  chip:(g,c)=>{poly(g,[[5,20],[11,8],[22,6],[27,13],[24,24],[12,27]]);F(g,c);line(g,[[11,8],[14,17],[24,24]],mix(c,-.3),1);line(g,[[14,17],[5,20]],mix(c,-.3),1);poly(g,[[11,8],[22,6],[14,17]]);g.fillStyle='rgba(255,255,255,.22)';g.fill();},
  clay:(g,c)=>{g.beginPath();g.moveTo(6,24);g.bezierCurveTo(4,14,10,8,16,9);g.bezierCurveTo(24,8,29,14,26,24);g.quadraticCurveTo(16,28,6,24);F(g,c);
    g.strokeStyle=mix(c,-.3);g.lineWidth=.8;for(const r of [2,3.6,5.2]){g.beginPath();g.arc(17,17,r,3.4,6);g.stroke();}shine(g,10,14,1.6,2.6,.5);},
  block:(g,c)=>{poly(g,[[6,12],[16,7],[26,12],[16,17]]);F(g,mix(c,.25));poly(g,[[6,12],[16,17],[16,28],[6,23]]);F(g,c);poly(g,[[16,17],[26,12],[26,23],[16,28]]);F(g,mix(c,-.25));
    line(g,[[8,17],[14,20]],mix(c,-.4),.8);line(g,[[18,24],[24,21]],mix(c,-.45),.8);},
  cinder:(g,c)=>{poly(g,[[5,22],[8,12],[15,7],[23,9],[27,17],[24,26],[12,27]]);F(g,'#3a302c');glow(g,16,18,8,'rgba(255,120,40,.55)');line(g,[[9,14],[14,18],[13,24]],'#ff8a3a',1.4);line(g,[[14,18],[21,15],[24,20]],'#ffb050',1.2);},
  flake:(g,c)=>{poly(g,[[6,10],[12,6],[15,10],[21,5],[27,11],[23,15],[27,22],[19,27],[15,22],[9,26],[5,19],[9,15]]);F(g,c);for(const [x,y] of [[12,14],[19,12],[17,20],[11,20]])dot(g,x,y,1.2,mix(c,-.35));},
  reed:(g,c)=>{for(const [x,l,a] of [[12,24,-.15],[17,26,.05],[22,21,.2]]){line(g,[[x,29],[x+Math.sin(a)*l,29-l]],OLc,2.4);line(g,[[x,29],[x+Math.sin(a)*l,29-l]],'#7a9a4a',1.2);}
    for(const [x,y] of [[17.6,8.5],[9.5,10.5]]){g.beginPath();g.roundRect(x-2,y-4,4,8.5,2);F(g,c,1.2);}g.beginPath();g.moveTo(22,29);g.quadraticCurveTo(28,20,27,12);g.quadraticCurveTo(25,21,20,29);F(g,'#8aaa5a',1);},
  kelp:(g,c)=>{for(const [x,s] of [[12,1],[20,-1]]){g.beginPath();g.moveTo(x-1.6,29);for(let i=0;i<=6;i++)g.lineTo(x+Math.sin(i*1.1)*3*s-2.6,29-i*4);for(let i=6;i>=0;i--)g.lineTo(x+Math.sin(i*1.1)*3*s+2.6,29-i*4);g.closePath();F(g,i0(c,x),1.2);}
    for(const [x,y] of [[10,12],[22,16]]){g.beginPath();g.arc(x,y,1.6,0,7);F(g,'#e8c060',.8);}},
  moss:(g,c,o={})=>{g.beginPath();g.moveTo(4,26);g.bezierCurveTo(4,15,12,11,16,13);g.bezierCurveTo(21,10,29,15,28,26);g.closePath();F(g,c);
    for(let i=0;i<11;i++){const x=6+i*2,y=17+Math.sin(i*2.1)*2.4;dot(g,x,y+3,1.3,mix(c,.3));}
    if(o.flowers)for(const [x,y] of [[10,15],[18,12],[24,17]]){dot(g,x,y,1.8,o.flowers);dot(g,x,y,.7,'#fff6a0');}
    if(o.tufts)for(const x of [9,15,21]){line(g,[[x,15],[x-1.4,9]],mix(c,-.2),1.3);line(g,[[x,15],[x+1.6,10]],mix(c,-.2),1.3);}
    if(o.ghost){glow(g,16,18,12,o.ghost);dot(g,12,19,1,'#e8fff0');dot(g,20,16,1,'#e8fff0');}},
  skin:(g,c,o={})=>{g.beginPath();g.moveTo(6,8);g.quadraticCurveTo(11,5,16,7.5);g.quadraticCurveTo(22,5,26.5,8);g.quadraticCurveTo(24,16,27,24);g.quadraticCurveTo(21,27.5,16,25);g.quadraticCurveTo(10,28,5.5,24);g.quadraticCurveTo(8,16,6,8);F(g,c);
    if(o.spots)for(const [x,y,r] of [[11,12,2],[19,11,1.6],[14,19,2.4],[22,19,1.8],[9,21,1.3]])dot(g,x,y,r,o.spots);
    if(o.stripes){g.strokeStyle=o.stripes;g.lineWidth=1.4;for(const x of [11,16,21]){g.beginPath();g.moveTo(x,8);g.quadraticCurveTo(x+2,16,x,24);g.stroke();}}
    if(o.thorns)for(const [x,y,a] of [[6,12,-2.6],[26.6,14,-.5],[16,7.5,-1.57],[16,25.5,1.57],[6,20,2.8]]){poly(g,[[x+Math.cos(a+1.6)*1.4,y+Math.sin(a+1.6)*1.4],[x+Math.cos(a)*4,y+Math.sin(a)*4],[x+Math.cos(a-1.6)*1.4,y+Math.sin(a-1.6)*1.4]]);F(g,'#e8dcc0',.9);}
    if(o.fur){g.strokeStyle=mix(c,.3);g.lineWidth=.8;for(let i=0;i<14;i++){const x=8+(i%5)*4.2,y=10+Math.floor(i/5)*6;g.beginPath();g.moveTo(x,y);g.lineTo(x+1.4,y+2.6);g.stroke();}}},
  eel:(g,c)=>{g.beginPath();g.moveTo(5,24);g.bezierCurveTo(8,10,14,22,18,12);g.bezierCurveTo(21,5,26,6,28,8);g.lineTo(28,12);g.bezierCurveTo(25,10,23,12,22,15);g.bezierCurveTo(17,27,11,16,8,27);g.closePath();F(g,c);
    line(g,[[7,24],[11,17],[15,19],[19,11],[26,8.5]],mix(c,.4),1);dot(g,26.4,9.6,.9,'#fff');},
  pearl:(g,c,o={})=>{g.beginPath();g.moveTo(4,22);g.quadraticCurveTo(16,31,28,22);g.quadraticCurveTo(16,24,4,22);F(g,o.shell||'#c8b8a8',1.2);
    g.beginPath();g.moveTo(5,21);g.quadraticCurveTo(5,6,16,6);g.quadraticCurveTo(27,6,27,21);F(g,o.shell||'#c8b8a8',1.2);g.strokeStyle='rgba(60,40,30,.45)';g.lineWidth=.8;for(const x of [10,16,22]){g.beginPath();g.moveTo(16,20);g.lineTo(x,7);g.stroke();}
    const gr=g.createRadialGradient(14,19,0,16,21,5.4);gr.addColorStop(0,'#ffffff');gr.addColorStop(.5,c);gr.addColorStop(1,mix(c,-.35));g.beginPath();g.arc(16,21,5,0,7);g.fillStyle=gr;g.fill();g.lineWidth=1.2;g.strokeStyle=OLc;g.stroke();if(o.ember)glow(g,16,21,7,'rgba(255,140,60,.6)');},
  comb:(g,c)=>{for(const [x,y] of [[10,11],[16,8],[22,11],[10,17.5],[16,14.5],[22,17.5],[16,21]]){g.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;g.lineTo(x+Math.cos(a)*3.6,y+Math.sin(a)*3.6);}g.closePath();F(g,c,1.1);dot(g,x,y,1.4,mix(c,-.25));}
    g.beginPath();g.moveTo(14,24);g.quadraticCurveTo(16,29,18,24);F(g,'#e8a020',1);},
  coral:(g,c)=>{const br=(x,y,a,l,d)=>{const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;line(g,[[x,y],[x2,y2]],OLc,3.6-d*.6);line(g,[[x,y],[x2,y2]],c,2.3-d*.5);if(d<2){br(x2,y2,a-.5,l*.7,d+1);br(x2,y2,a+.5,l*.7,d+1);}else dot(g,x2,y2,1.3,mix(c,.4));};
    br(16,29,-Math.PI/2,8,0);g.beginPath();g.ellipse(16,29,6,1.6,0,0,7);F(g,'#c8b890',1);},
  ash:(g,c,o={})=>{g.beginPath();g.moveTo(4,27);g.quadraticCurveTo(9,17,16,16);g.quadraticCurveTo(23,17,28,27);g.closePath();F(g,c);for(const [x,y] of [[11,23],[17,21],[22,24]])dot(g,x,y,1,mix(c,-.35));
    if(o.wisp){glow(g,16,10,8,o.wisp);g.beginPath();g.moveTo(16,4);g.quadraticCurveTo(21,9,17,15);g.quadraticCurveTo(12,11,16,4);g.fillStyle='rgba(230,250,255,.85)';g.fill();}},
  whisker:(g,c)=>{for(const [a,l] of [[-.5,14],[-.15,16],[.2,15],[.55,12]]){g.beginPath();g.moveTo(8,22);g.quadraticCurveTo(14,22+a*10,8+Math.cos(a)*l*1.4,22+Math.sin(a)*l-6);g.strokeStyle=OLc;g.lineWidth=2;g.stroke();g.strokeStyle=c;g.lineWidth=1;g.stroke();}
    g.beginPath();g.arc(7.5,22,3,0,7);F(g,'#a08060',1.1);},
  apple:(g,c)=>{g.beginPath();g.moveTo(16,10);g.bezierCurveTo(22,6,29,11,27,19);g.bezierCurveTo(25,27,19,29,16,27);g.bezierCurveTo(13,29,7,27,5,19);g.bezierCurveTo(3,11,10,6,16,10);F(g,c);
    line(g,[[16,10],[17,4.5]],'#5a3a1a',1.6);g.beginPath();g.moveTo(17,6);g.quadraticCurveTo(22,3,24,6.4);g.quadraticCurveTo(20,8.4,17,6);F(g,'#6aaa3a',1);shine(g,10.5,15,1.6,3,.3);dot(g,21,22,1.2,'rgba(90,40,10,.5)');},
  cork:(g,c)=>{g.beginPath();g.ellipse(16,10,9,3.6,0,0,7);F(g,mix(c,.2),1.3);g.beginPath();g.moveTo(7,10);g.lineTo(9,24);g.quadraticCurveTo(16,27.5,23,24);g.lineTo(25,10);g.quadraticCurveTo(16,13.6,7,10);F(g,c,1.3);
    for(const [x,y] of [[12,16],[18,19],[14,22],[20,14]])dot(g,x,y,.9,mix(c,-.35));g.beginPath();g.ellipse(16,10,9,3.6,0,0,7);g.strokeStyle='#c8402a';g.lineWidth=1.4;g.stroke();},
  sting:(g,c)=>{g.beginPath();g.moveTo(8,8);g.quadraticCurveTo(22,4,26,16);g.quadraticCurveTo(28,24,20,28);g.lineTo(21,24);g.quadraticCurveTo(24,18,19,14);g.quadraticCurveTo(14,11,9,13);g.closePath();F(g,c);
    for(const t of [.3,.55,.8]){const x=8+t*17,y=8+t*3+Math.sin(t*3)*4;line(g,[[x,y-1.6],[x-1,y+3.4]],mix(c,-.35),1);}dot(g,20,27.6,1.2,'#9ae04a');},
  bloom:(g,c)=>{line(g,[[16,29],[16,18]],'#6a8a4a',1.8);for(let i=0;i<6;i++){const a=i*Math.PI/3;g.beginPath();g.ellipse(16+Math.cos(a)*5.4,13+Math.sin(a)*5.4,3.4,2.2,a,0,7);F(g,c,1.1);}dot(g,16,13,3,'#ffcf5a');g.beginPath();g.arc(16,13,3,0,7);g.strokeStyle=OLc;g.lineWidth=1;g.stroke();},
  husk:(g,c)=>{g.beginPath();g.moveTo(16,4);g.bezierCurveTo(26,10,26,22,16,29);g.bezierCurveTo(6,22,6,10,16,4);F(g,c);g.beginPath();g.moveTo(16,6);g.bezierCurveTo(20,12,20,20,16,27);g.bezierCurveTo(12,20,12,12,16,6);g.fillStyle='#ffb040';g.fill();glow(g,16,17,7,'rgba(255,160,50,.7)');
    line(g,[[16,6],[16,27]],'#ffe8a0',1);},
  claw:(g,c)=>{g.beginPath();g.moveTo(6,27);g.quadraticCurveTo(5,15,13,11);g.quadraticCurveTo(17,4,26,5);g.quadraticCurveTo(21,8,20,12);g.quadraticCurveTo(25,12,27,17);g.quadraticCurveTo(21,15,18,17);g.quadraticCurveTo(13,22,12,28);g.closePath();F(g,c);
    shine(g,10,18,1.2,3,.3);for(const [x,y] of [[21,7],[24,15]])dot(g,x,y,.8,mix(c,.5));},
  bark:(g,c)=>{poly(g,[[7,6],[25,4],[27,27],[9,28]]);F(g,c);g.strokeStyle=mix(c,-.35);g.lineWidth=1;for(const x of [11,15,19,23]){g.beginPath();g.moveTo(x-2,6);g.quadraticCurveTo(x+1,16,x-1,27);g.stroke();}
    g.beginPath();g.ellipse(15,15,2,3,0,0,7);g.strokeStyle=mix(c,-.45);g.stroke();},
  berry:(g,c)=>{for(const [x,y] of [[12,14],[18,13],[15,19],[21,19],[10,20],[16,24]]){g.beginPath();g.arc(x,y,3.4,0,7);F(g,c,1.1);dot(g,x-1,y-1,.9,'rgba(255,255,255,.55)');}
    g.beginPath();g.moveTo(15,10);g.quadraticCurveTo(12,4,7,6);g.quadraticCurveTo(10,10,15,10);F(g,'#5a8a3a',1);},
  bristle:(g,c)=>{for(let i=0;i<9;i++){const x=8+i*2;line(g,[[16+(x-16)*.3,24],[x,6+Math.abs(i-4)*1.2]],OLc,2);line(g,[[16+(x-16)*.3,24],[x,6+Math.abs(i-4)*1.2]],c,1);}
    g.beginPath();g.roundRect(10,22,12,6,2);F(g,'#7a4a2a',1.3);line(g,[[10,25],[22,25]],'#c8a070',1);},
  sucker:(g,c)=>{g.beginPath();g.arc(16,16,11,0,7);F(g,c);g.beginPath();g.arc(16,16,6.4,0,7);F(g,'#4a1418',1.2);
    for(let i=0;i<10;i++){const a=i*Math.PI/5,x=16+Math.cos(a)*6.4,y=16+Math.sin(a)*6.4;poly(g,[[x+Math.cos(a+1.4)*1.3,y+Math.sin(a+1.4)*1.3],[16+Math.cos(a)*3.6,16+Math.sin(a)*3.6],[x+Math.cos(a-1.4)*1.3,y+Math.sin(a-1.4)*1.3]]);g.fillStyle='#f4ecd8';g.fill();}},
  wisp:(g,c,o={})=>{glow(g,16,17,13,o.glow||'rgba(90,60,140,.7)');g.beginPath();g.moveTo(16,3);g.bezierCurveTo(24,10,26,18,21,25);g.quadraticCurveTo(16,30,11,25);g.bezierCurveTo(6,18,10,12,13,9);g.quadraticCurveTo(13,14,16,14);g.quadraticCurveTo(14,8,16,3);F(g,c);
    dot(g,13.6,19,1.3,o.eye||'#e8d8ff');dot(g,18.4,19,1.3,o.eye||'#e8d8ff');},
  fang:(g,c,o={})=>{g.beginPath();if(o.straight){g.moveTo(11,5);g.lineTo(21,5);g.quadraticCurveTo(20,18,16,29);g.quadraticCurveTo(12,18,11,5);}else{g.moveTo(9,5);g.quadraticCurveTo(17,3,23,6);g.quadraticCurveTo(23,20,12,29);g.quadraticCurveTo(17,18,9,5);}
    g.globalAlpha=o.clear?.8:1;F(g,c);g.globalAlpha=1;g.beginPath();g.ellipse(16,6,7,2.2,0,0,7);F(g,o.root||mix(c,-.2),1.2);shine(g,o.straight?13.6:13.4,13,1,4,o.straight?0:.4);
    if(o.drop){g.beginPath();g.moveTo(o.straight?16:12,29);g.quadraticCurveTo(o.straight?18.6:14.6,26+6,o.straight?16:12,33);g.fillStyle=o.drop;g.fill();g.beginPath();g.arc(o.straight?16:12,30.4,1.8,0,7);g.fillStyle=o.drop;g.fill();}
    if(o.frost){for(const [x,y] of [[19,10],[15,16],[18,20]]){g.fillStyle='#fff';star(g,x,y,2,.6,4);g.fill();}}if(o.crack)line(g,[[18,8],[16,13],[18,16],[16,21]],'#5a4a3a',.9);},
  tusk:(g,c,o={})=>{const one=(dx,s)=>{g.beginPath();if(o.long){g.moveTo(9+dx,4);g.quadraticCurveTo(6+dx,18,12+dx,29);g.lineTo(14.6+dx,28);g.quadraticCurveTo(10.6+dx,18,13+dx,4);}else{g.moveTo(7,27);g.quadraticCurveTo(5,10,24,5);g.quadraticCurveTo(13,12,12,28);}g.closePath();F(g,c);
      g.beginPath();g.ellipse(o.long?11+dx:9.5,o.long?4.4:27.5,o.long?2.2:2.8,o.long?1.2:1.6,0,0,7);F(g,mix(c,-.25),1);};if(o.long){one(0);one(9);}else one(0);
    if(o.bands)for(const y of [12,18])for(const dx of [0,9])line(g,[[8.6+dx,y],[13+dx,y]],mix(c,-.3),.9);},
  pendant:(g,c,o)=>{g.beginPath();g.moveTo(5,4);g.quadraticCurveTo(16,17,27,4);g.strokeStyle='#c8a050';g.lineWidth=1.4;g.stroke();for(let i=0;i<8;i++){const t=i/7,x=5+t*22,y=4+Math.sin(t*Math.PI)*6.4;dot(g,x,y,.9,'#f2c447');}
    g.beginPath();g.arc(16,12,1.8,0,7);F(g,'#f2c447',1);o(g);},
  dustpile:(g,c,o)=>{g.beginPath();g.moveTo(4,27);g.quadraticCurveTo(10,20,16,19.5);g.quadraticCurveTo(22,20,28,27);g.closePath();F(g,c);for(const [x,y] of [[10,24],[16,22],[21,25]])dot(g,x,y,.8,'rgba(255,255,255,.7)');o(g);}};
 function i0(c,x){return x<16?c:mix(c,-.15);}
 const K=(kind,o)=>(g,it)=>D[kind](g,it.col||'#c8c2b4',o||{});
 IV.art={
  mothscale:K('scale',{glow:'rgba(255,255,255,.35)'}),leviscale:K('scale'),astralscale:K('scale',{star:1,glow:'rgba(180,200,255,.45)'}),cinderscale:(g,it)=>{D.scale(g,it.col);line(g,[[12,10],[16,17],[14,23]],'#ff8a3a',1.3);line(g,[[16,17],[21,14]],'#ffb050',1.1);},
  windseed:K('seed'),sheafstraw:K('sheaf'),harvestglow:K('orb'),minerlamp:K('lamp'),mistdew:K('drop'),stagvelvet:K('velvet'),
  cragfeather:K('feather',{tip:'#4a3a2a'}),gullplume:K('feather',{wide:1}),vulturequill:K('feather',{quill:1}),griffinplume:K('feather',{wide:1,eye:'#e8c060'}),
  stormglass:K('crystals',{bolt:1}),canyonquartz:K('crystals'),seaglass:K('seaglass'),brookpebble:K('pebbles'),slatechip:K('chip'),redclay:K('clay'),quarrystone:K('block'),slagcinder:K('cinder'),rustflake:K('flake'),
  marshreed:K('reed'),kelpfrond:K('kelp'),goatmoss:K('moss',{tufts:1}),glenmoss:K('moss',{flowers:'#f0a0c8'}),wightmoss:K('moss',{ghost:'rgba(160,255,200,.6)'}),
  newtskin:K('skin',{spots:'rgba(40,30,20,.45)'}),frogskin:K('skin',{spots:'#2a5a3a'}),eelskin:K('eel'),thornhide:K('skin',{thorns:1}),otterpelt:K('skin',{fur:1}),
  bogpearl:K('pearl',{shell:'#6a7a4a'}),ashpearl:K('pearl',{shell:'#8a8580',ember:1}),beeswax:K('comb'),coralbranch:K('coral'),wispash:K('ash',{wisp:'rgba(160,230,255,.7)'}),
  volewhisker:K('whisker'),windfall:K('apple'),cidercap:K('cork'),scorpstinger:K('sting'),ashbloom:K('bloom'),emberhusk:K('husk'),crabclaw:K('claw'),barkchip:K('bark'),brambleberry:K('berry'),boarbristle:K('bristle'),
  leechling:K('sucker'),shadeessence:K('wisp'),
  viperfang:K('fang',{drop:'#8ae04a'}),glassfang:K('fang',{straight:1,clear:1}),pantherfang:K('fang',{root:'#3a2a3a'}),fang:K('fang',{straight:1,frost:1}),barrowfang:K('fang',{crack:1}),
  boartusk:K('tusk'),walrustusk:K('tusk',{long:1,bands:1}),
  pearlshard:(g,it)=>{g.beginPath();g.moveTo(8,24);g.quadraticCurveTo(6,9,18,6);g.quadraticCurveTo(26,9,25,16);g.lineTo(18,15);g.lineTo(20,22);g.closePath();const gr=g.createLinearGradient(6,6,26,26);gr.addColorStop(0,'#fff');gr.addColorStop(.5,it.col||'#eee');gr.addColorStop(1,'#c8b8e8');g.fillStyle=gr;g.fill();g.lineWidth=1.5;g.strokeStyle=OLc;g.stroke();shine(g,12,13,1.4,3,.5);},
  dust:(g,it)=>D.dustpile(g,it.col,g=>{g.globalAlpha=.85;for(const [x,y] of [[11,12],[20,9]]){g.beginPath();g.moveTo(x,y+6);g.quadraticCurveTo(x-3,y,x,y-3);g.quadraticCurveTo(x+3,y,x,y+6);g.fillStyle='#e8e8f8';g.fill();}g.globalAlpha=1;}),
  lanterndust:(g,it)=>D.dustpile(g,it.col,g=>{glow(g,16,13,10,'rgba(255,220,120,.8)');for(const [x,y] of [[12,10],[19,7],[22,13]])dot(g,x,y,1.3,'#fff6c0');}),
  fairydust:(g,it)=>D.dustpile(g,it.col,g=>{for(const [x,y,r] of [[10,11,3],[19,7,2.4],[23,14,2]]){g.fillStyle='#ffb8e0';star(g,x,y,r,r*.4,4);g.fill();}}),
  stardust:(g,it)=>D.dustpile(g,it.col,g=>{g.fillStyle='#fff6a0';star(g,16,10,6,2.6,5);g.fill();g.strokeStyle=OLc;g.lineWidth=1;g.stroke();}),
  goldenfleece:(g,it)=>D.pendant(g,it.col,g=>{for(const [x,y] of [[13,19],[19,19],[16,23],[12,24.5],[20,24.5]]){g.beginPath();g.arc(x,y,3.4,0,7);F(g,'#f2c447',1);g.beginPath();g.arc(x,y,1.4,0,4.5);g.strokeStyle='#a8801e';g.lineWidth=.8;g.stroke();}}),
  fallenstar:(g,it)=>D.pendant(g,it.col,g=>{glow(g,16,21,10,'rgba(255,240,200,.6)');star(g,16,21,7.4,3.2,5);F(g,'#f4ecff',1.3);}),
  prismheart:(g,it)=>D.pendant(g,it.col,g=>{g.beginPath();g.moveTo(16,28);g.bezierCurveTo(6,21,8,13,12.4,13.6);g.quadraticCurveTo(15,14,16,16.4);g.quadraticCurveTo(17,14,19.6,13.6);g.bezierCurveTo(24,13,26,21,16,28);F(g,it.col||'#c8a0ff',1.3);line(g,[[16,16.4],[16,28]],'rgba(255,255,255,.6)',.8);line(g,[[11,17],[21,17]],'rgba(255,255,255,.5)',.8);}),
  hrimtalisman:(g,it)=>D.pendant(g,it.col,g=>{glow(g,16,21,9,'rgba(150,230,255,.6)');for(let i=0;i<3;i++){const a=i*Math.PI/3;line(g,[[16-Math.cos(a)*7,21-Math.sin(a)*7],[16+Math.cos(a)*7,21+Math.sin(a)*7]],OLc,3.2);line(g,[[16-Math.cos(a)*7,21-Math.sin(a)*7],[16+Math.cos(a)*7,21+Math.sin(a)*7]],'#bfeeff',1.8);}dot(g,16,21,2,'#ffffff');badge(g,'crown','#c8962a');}),
  grilledfish:(g,it)=>{line(g,[[6,28],[26,6]],'#8a6a3a',2.2);g.save();g.translate(16,17);g.rotate(-.78);g.beginPath();g.moveTo(-10,0);g.quadraticCurveTo(-2,-7,7,-1);g.lineTo(11,-5);g.lineTo(10,0);g.lineTo(11,5);g.lineTo(7,1);g.quadraticCurveTo(-2,7,-10,0);F(g,'#c8803a');
    for(const x of [-4,0,4])line(g,[[x-1.4,-3],[x+1.4,3]],'#5a2a0a',1.2);dot(g,-6.6,-1,1,'#1a0c06');g.restore();for(const x of [9,14])line(g,[[x,8],[x+1,4]],'rgba(255,255,255,.6)',1);},
  goldsoup:(g,it)=>{g.beginPath();g.moveTo(4,16);g.quadraticCurveTo(5,28,16,28);g.quadraticCurveTo(27,28,28,16);g.closePath();F(g,'#c87a3a');g.beginPath();g.ellipse(16,16,12,3.6,0,0,7);F(g,'#ffcf4a',1.3);
    for(const [x,y] of [[11,16],[19,15],[15,17]])dot(g,x,y,1.2,'#e8902a');for(const x of [11,16,21]){g.beginPath();g.moveTo(x,11);g.quadraticCurveTo(x+2,8,x,5);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.1;g.stroke();}}};

 /* ---------- prisms: eight cuts, so each region's prism has a shape as well as a colour ---------- */
 const PRISM_CUTS=[
  g=>{poly(g,[[16,3],[27,12],[16,29],[5,12]]);}, // the old diamond kept for one in eight
  g=>{g.beginPath();for(let i=0;i<6;i++){const a=-Math.PI/2+i*Math.PI/3;g.lineTo(16+Math.cos(a)*12,16+Math.sin(a)*12);}g.closePath();},
  g=>{g.beginPath();for(let i=0;i<8;i++){const a=-Math.PI/2+i*Math.PI/4+Math.PI/8;g.lineTo(16+Math.cos(a)*12,16+Math.sin(a)*12);}g.closePath();},
  g=>{g.beginPath();g.moveTo(16,3);g.bezierCurveTo(27,13,27,27,16,29);g.bezierCurveTo(5,27,5,13,16,3);},
  g=>{poly(g,[[16,4],[28,26],[4,26]]);},
  g=>{poly(g,[[9,4],[23,4],[27,9],[27,23],[23,28],[9,28],[5,23],[5,9]]);},
  g=>{g.beginPath();g.ellipse(16,16,8.4,12.4,0,0,7);},
  g=>{star(g,16,16.6,13,6.4,5);}];
 const prismIds=[];
 IV.prism=(g,id,it)=>{const i=prismIds.indexOf(id),cut=PRISM_CUTS[(i<0?0:i)%PRISM_CUTS.length],c=it.col||'#c8e0ff';
   glow(g,16,16,15,mix(c,.3).replace('rgb','rgba').replace(')',',.45)'));cut(g);const gr=g.createLinearGradient(6,4,26,28);gr.addColorStop(0,mix(c,.55));gr.addColorStop(.5,c);gr.addColorStop(1,mix(c,-.3));g.fillStyle=gr;g.fill();g.lineWidth=1.5;g.strokeStyle=OLc;g.stroke();
   g.save();cut(g);g.clip();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=.9;for(const [a,b] of [[[16,2],[16,30]],[[2,16],[30,16]],[[5,5],[27,27]]]){g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();}
   g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.moveTo(16,2);g.lineTo(2,16);g.lineTo(16,16);g.closePath();g.fill();g.restore();
   for(const [x,y,col] of [[25,8,'#ff8a8a'],[27,11,'#ffe08a'],[28,14,'#8affc0']])dot(g,x,y,1.1,col);g.fillStyle='#fff';star(g,10,9,3,1,4);g.fill();};

 /* ---------- body armour: plate, robe, mantle, mail, shroud ---------- */
 const torso=(g,c)=>{g.beginPath();g.moveTo(9,6);g.lineTo(13,5);g.quadraticCurveTo(16,8,19,5);g.lineTo(23,6);g.lineTo(27,10);g.lineTo(24,14);g.lineTo(23,27);g.quadraticCurveTo(16,29,9,27);g.lineTo(8,14);g.lineTo(5,10);g.closePath();};
 const ARM={
  plate:(g,c,o={})=>{torso(g,c);F(g,c);g.beginPath();g.moveTo(10,9);g.quadraticCurveTo(16,13,22,9);g.lineTo(21.6,22);g.quadraticCurveTo(16,25,10.4,22);g.closePath();F(g,mix(c,.25),1.2);line(g,[[16,11],[16,23.6]],mix(c,-.35),1);
    for(const x of [5.5,26.5]){g.beginPath();g.ellipse(x,10,3.8,3,x<16?-.4:.4,0,7);F(g,mix(c,-.1),1.3);}line(g,[[10,24],[22,24]],'#e8c25a',1.4);shine(g,13,14,1.2,3,.2);
    if(o.emblem)o.emblem(g);},
  robe:(g,c,o={})=>{g.beginPath();g.moveTo(10,5);g.lineTo(13,5);g.quadraticCurveTo(16,9,19,5);g.lineTo(22,5);g.lineTo(27,12);g.lineTo(23.6,13.6);g.lineTo(27,29);g.lineTo(5,29);g.lineTo(8.4,13.6);g.lineTo(5,12);g.closePath();F(g,c);
    g.beginPath();g.moveTo(13,5);g.quadraticCurveTo(16,9,19,5);g.lineTo(17.2,29);g.lineTo(14.8,29);g.closePath();F(g,mix(c,.3),1);g.beginPath();g.roundRect(8.6,15,14.8,3,1);F(g,o.belt||'#e8c25a',1.1);
    line(g,[[8,27],[24,27]],mix(c,.4),1);if(o.emblem)o.emblem(g);},
  mantle:(g,c,o={})=>{g.beginPath();g.moveTo(16,4);g.bezierCurveTo(23,4,25,9,24,12);g.lineTo(28,29);g.quadraticCurveTo(16,26,4,29);g.lineTo(8,12);g.bezierCurveTo(7,9,9,4,16,4);F(g,c);
    g.beginPath();g.moveTo(16,6);g.bezierCurveTo(21,6,22,10,20,13);g.quadraticCurveTo(16,15,12,13);g.bezierCurveTo(10,10,11,6,16,6);F(g,mix(c,-.45),1);for(const x of [11,16,21])line(g,[[x,16],[x+(x-16)*.4,28]],mix(c,-.25),.9);
    g.beginPath();g.arc(16,14.5,1.9,0,7);F(g,o.clasp||'#e8c25a',1);if(o.emblem)o.emblem(g);},
  mail:(g,c,o={})=>{torso(g,c);F(g,c);g.save();torso(g,c);g.clip();g.strokeStyle=mix(c,-.35);g.lineWidth=.7;for(let y=8;y<28;y+=2.4)for(let x=6+(y%4.8?1.2:0);x<27;x+=2.4){g.beginPath();g.arc(x,y,1.1,0,7);g.stroke();}g.restore();
    torso(g,c);g.strokeStyle=OLc;g.lineWidth=1.5;g.stroke();line(g,[[9,26],[23,26]],mix(c,-.4),1.8);if(o.emblem)o.emblem(g);}};
 const ARMOUR={stormplate:['plate',{emblem:g=>{g.fillStyle='#fff6a0';poly(g,[[17,12],[14,17],[16.4,17],[15,22],[19,16],[16.6,16]]);g.fill();}}],stormrobe:['robe',{belt:'#a8d8ff',emblem:g=>{g.fillStyle='#fff6a0';poly(g,[[17,19],[15,23],[16.6,23],[15.6,27],[18.4,22.4],[16.8,22.4]]);g.fill();}}],
  starplate:['plate',{emblem:g=>{g.fillStyle='#fff';star(g,16,16,3.4,1.4,5);g.fill();}}],starrobe:['mantle',{clasp:'#f4ecff',emblem:g=>{for(const [x,y] of [[10,22],[21,20],[15,25]]){g.fillStyle='#fff';star(g,x,y,1.8,.7,4);g.fill();}}}],
  sunplate:['plate',{emblem:g=>{g.fillStyle='#ffcf5a';star(g,16,16,4,2,8);g.fill();g.strokeStyle=OLc;g.lineWidth=.7;g.stroke();}}],sunrobe:['robe',{belt:'#ff8a3a',emblem:g=>{g.fillStyle='#ffcf5a';star(g,16,22.4,3.2,1.6,8);g.fill();}}],
  tyrantplate:['plate',{emblem:g=>{g.strokeStyle=OLc;g.lineWidth=3;g.beginPath();g.moveTo(16,21);g.quadraticCurveTo(11.4,17,14,13);g.quadraticCurveTo(17,10.6,19.4,13.4);g.stroke();g.strokeStyle='#ffd070';g.lineWidth=1.5;g.stroke();poly(g,[[18,12.2],[21.6,15.8],[20.2,11.4]]);F(g,'#ffd070',.8);
    for(const s of [-1,1]){poly(g,[[16+s*7,8],[16+s*12.6,2.6],[16+s*11.6,9.4]]);F(g,'#8a5a2a',1.1);}badge(g,'crown','#2f7fd0');}}],
  tyrantrobe:['mantle',{clasp:'#e8883a',emblem:g=>{for(const [y,w] of [[19.5,5],[23.2,7]]){g.beginPath();g.moveTo(16-w,y);g.quadraticCurveTo(16-w/2,y-3,16,y);g.quadraticCurveTo(16+w/2,y+3,16+w,y);g.strokeStyle='#fff0c8';g.lineWidth=1.3;g.stroke();}badge(g,'crown','#2f7fd0');}}],
  mistveil:['mantle',{clasp:'#c8e0f0'}],frostshroud:['mantle',{clasp:'#bfeeff',emblem:g=>badge(g,'crown','#c8962a')}],canyonmail:['mail'],
  dragonplate:['plate',{emblem:g=>{for(const [x,y] of [[11,8],[21,8],[16,10]]){poly(g,[[x-1.6,y+1],[x,y-4],[x+1.6,y+1]]);F(g,'#f0e0c0',.9);}badge(g,'crown','#c8962a');}}]};

 /* ---------- footwear: boots, greaves, sandals, slippers, wraps ---------- */
 const FOOT={
  slipper:(g,c,o={})=>{g.beginPath();g.moveTo(4,24);g.quadraticCurveTo(5,17,12,17);g.quadraticCurveTo(18,15,22,18);g.quadraticCurveTo(28,20,28,25);g.quadraticCurveTo(16,28,4,24);F(g,c);g.beginPath();g.ellipse(16,18,5,1.8,0,0,7);F(g,mix(c,-.4),1);if(o.pom){dot(g,25,20,2.4,o.pom);}line(g,[[4,25],[28,25]],mix(c,-.35),1.2);},
  boot:(g,c,o={})=>{g.beginPath();g.moveTo(9,4);g.lineTo(19,4);g.lineTo(19,17);g.quadraticCurveTo(28,18,28,25);g.lineTo(28,28);g.lineTo(6,28);g.lineTo(6,20);g.quadraticCurveTo(8,18,9,15);g.closePath();F(g,c);
    g.beginPath();g.roundRect(8,4,12,4,1.4);F(g,o.cuff||mix(c,.3),1.2);line(g,[[6,26],[28,26]],mix(c,-.4),1.6);for(const y of [11,14])line(g,[[10,y],[18,y]],mix(c,-.3),.9);if(o.extra)o.extra(g);},
  greave:(g,c,o={})=>{g.beginPath();g.moveTo(8,3);g.lineTo(20,3);g.lineTo(20,17);g.quadraticCurveTo(28,18,28.5,24);g.lineTo(28.5,28);g.lineTo(5.5,28);g.lineTo(5.5,20);g.lineTo(8,16);g.closePath();F(g,c);
    g.beginPath();g.ellipse(14,11,5.4,4.2,0,0,7);F(g,mix(c,.3),1.2);dot(g,14,11,1.4,o.gem||'#e8c25a');for(const y of [19,23])line(g,[[7,y],[27,y+1]],mix(c,-.35),1.1);if(o.extra)o.extra(g);},
  sandal:(g,c)=>{g.beginPath();g.ellipse(16,24,12,3.6,0,0,7);F(g,'#c8a060');for(const [x0,x1] of [[8,14],[14,20],[20,25]]){g.beginPath();g.moveTo(x0,24);g.quadraticCurveTo((x0+x1)/2,14,x1,24);g.strokeStyle=OLc;g.lineWidth=3;g.stroke();g.strokeStyle=c;g.lineWidth=1.6;g.stroke();}},
  wrap:(g,c)=>{g.beginPath();g.moveTo(8,6);g.lineTo(18,6);g.lineTo(19,18);g.quadraticCurveTo(28,19,28,26);g.lineTo(6,27);g.lineTo(7,18);g.closePath();F(g,c);g.strokeStyle=mix(c,-.3);g.lineWidth=1.2;for(let i=0;i<6;i++){const y=8+i*3.2;g.beginPath();g.moveTo(7,y+1.4);g.lineTo(19+(i>3?6:0),y-1);g.stroke();}
    g.beginPath();g.moveTo(18,8);g.quadraticCurveTo(25,6,27,10);g.strokeStyle=mix(c,.2);g.lineWidth=1.6;g.stroke();glow(g,16,16,10,'rgba(160,140,220,.35)');}};
 const SHOES={aurelslippers:['slipper',{pom:'#e8c25a'}],stormstep:['boot',{cuff:'#a8d8ff',extra:g=>{g.fillStyle='#fff6a0';poly(g,[[15,9],[12,15],[14.6,15],[13.4,20],[17,13.6],[14.6,13.6]]);g.fill();}}],
  starstep:['boot',{cuff:'#e8e0ff',extra:g=>{g.fillStyle='#fff';star(g,14,13,3.4,1.4,5);g.fill();}}],sunstep:['boot',{cuff:'#ffcf5a',extra:g=>{g.fillStyle='#ffcf5a';star(g,14,13,3.2,1.6,8);g.fill();}}],
  wraithwraps:['wrap'],strawsandals:['sandal'],hopperhops:['boot',{cuff:'#e8dcc0',extra:g=>{g.strokeStyle='#8a8a90';g.lineWidth=1.4;g.beginPath();for(let i=0;i<5;i++)g.lineTo(i%2?12:20,29+i*.6);g.stroke();for(const [x,y] of [[7,6],[10,3]]){g.beginPath();g.ellipse(x,y,1.6,3.4,-.4,0,7);F(g,'#c89a6a',.8);}}}],
  emberwalkers:['boot',{cuff:'#ff8a3a',extra:g=>{for(const [x,s] of [[10,1],[16,1.2],[22,.9]]){g.beginPath();g.moveTo(x,27);g.quadraticCurveTo(x+3*s,22,x,17-s*2);g.quadraticCurveTo(x-3*s,22,x,27);g.fillStyle='#ffb040';g.fill();}}}],
  antlerstride:['boot',{cuff:'#c8a070',extra:g=>{line(g,[[18,6],[23,1.5]],OLc,2.6);line(g,[[18,6],[23,1.5]],'#e8d8b0',1.4);line(g,[[21,3.6],[25,5]],OLc,2.2);line(g,[[21,3.6],[25,5]],'#e8d8b0',1.2);badge(g,'crown','#c8962a');}}],
  aurelsabatons:['greave',{gem:'#c8283a'}],stargreaves:['greave',{gem:'#f4ecff',extra:g=>{g.fillStyle='#fff';star(g,22,22,2.6,1,4);g.fill();}}],sungreaves:['greave',{gem:'#ff8a3a',extra:g=>{g.fillStyle='#ffcf5a';star(g,22,22,2.6,1.2,8);g.fill();}}]};
 // js/iconnew.js draws some of these anew
 IV.k={mix,F,line,poly,dot,star,badge};IV.arm=ARM;IV.foot=FOOT;
 // pairs told apart: the base look, recoloured, and a badge
 IV.pair={steelwand:['hue-rotate(80deg) saturate(1.3)','leaf','#3f8a3a'],sunmace:['hue-rotate(-25deg) saturate(1.5)','flame','#d8582a'],steeldagger:['saturate(0) brightness(1.2) contrast(1.1)','plus','#4a6a8a'],
  hollowblade:['hue-rotate(220deg) saturate(1.2) brightness(.9)','crown','#c8962a'],mirefang:['hue-rotate(90deg)','crown','#c8962a'],stormbowv:['hue-rotate(-140deg) saturate(1.6) brightness(1.1)','crown','#c8962a'],
  phoenix:['hue-rotate(-12deg) saturate(1.4)','flame','#d8582a'],quickdraught:[null,'bolt','#2a9a8a'],focustonic:[null,'eye','#6a4ac8'],keenbrew:[null,'eye','#c8402a'],windoil:[null,'swirl','#2a9a8a'],earthoil:[null,'rock','#8a6a3a'],
  // (v2.3.463, user request) every elemental oil carries its element's sign, not only wind and earth
  fireoil:[null,'flame','#d8582a'],wateroil:[null,'drop','#2a6ad8'],holyoil:[null,'sun','#c8962a'],shadowoil:[null,'moon','#5a2a98']};
 IV.draw=(g,id)=>{const it=ITEMS[id];if(!it)return false;
   const a=IV.art[id];if(a){g.save();g.lineJoin='round';g.lineCap='round';try{a(g,it);}finally{g.restore();}return true;}
   if(/^rcprism_/.test(id)){g.save();g.lineJoin='round';g.lineCap='round';try{IV.prism(g,id,it);}finally{g.restore();}return true;}
   const A=ARMOUR[id];if(A){g.save();g.lineJoin='round';g.lineCap='round';try{ARM[A[0]](g,it.col||'#8aa0c0',A[1]||{});}finally{g.restore();}return true;}
   const S=SHOES[id];if(S){g.save();g.lineJoin='round';g.lineCap='round';try{FOOT[S[0]](g,it.col||'#8a6a4a',S[1]||{});}finally{g.restore();}return true;}
   const p=IV.pair[id];if(p){if(p[0])tinted(g,id,p[0]);else base(g,id);badge(g,p[1],p[2]);return true;}
   return false;};
 addEventListener('load',()=>{try{for(const k of Object.keys(ITEMS).filter(k=>/^rcprism_/.test(k)).sort())prismIds.push(k);
   IV.prev=drawItemIcon;drawItemIcon=function(g,id){if(IV.draw(g,id))return;return IV.prev.apply(this,arguments);};
   for(const k in ICON_CACHE)delete ICON_CACHE[k];for(const k in ICON_CANVAS)delete ICON_CANVAS[k];}catch(e){}});}
