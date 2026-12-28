"use strict";
/* ================= Ashen Warlord, The Rustbound Foreman, Queen Orchidra and Frost Matron drawn anew =================
   Tenth set (owner request), with bossKit5 of js/bossart6.js.
     Ashen Warlord          black iron cracked by embers, great horns, a mane of fire, a cleaver as long as he is tall
     The Rustbound Foreman  a walking boiler: lamp eyes under a hard hat, a broom moustache, a fire door, a huge spanner
     Queen Orchidra         an orchid queen who floats: a ruff of petals, a gown of petals, pollen light, butterflies
     Frost Matron           a big snow mother in a blue shawl, braids, a crown of ice and her cub on her shoulder
   Same attacks (B3_ATK), same size class, same numbers: looks only. Original artwork, drawn in code. */

/* ---- Ashen Warlord ---- */
const BK_ASHW={OL:'#170c12',iron:['#2e2434','#5a4a62','#a493ac'],far:['#251d2b','#463a4e','#7c6c86'],gold:['#9a4e18','#f0a030','#ffe49a'],cloth:['#7a1018','#c8242a','#ff6a50'],stops:['#d83430','#b41e26','#7a1220','#46101c'],under:'#24080e',ash:['#8a8088','#cfc6c8','#f6f0ee'],bone:['#a8845c','#eed8ac','#fffaea'],fire:['#ff4a14','#ffa02a','#fff2a8'],glow:'255,120,40'};
function drawWarlord(p,O){const C=BK_ASHW,X=bossKit5(p,C,O,1.16),{c,Z,OL,fr,sd,mv,ph,idle,br,raise,slam,lit,back,nr,tn,pt,dep,add,trace,edge,glow,flow,tube,done,on,seen,band,flame,puff,gown,cape,lock,step,shade,dust,mix,face,poly}=X;
  const F=(mv?Math.abs(Math.sin(ph))*1.6:br*.35)-slam*2.4,ln=slam*6-raise*2.4+(mv?1:0),beat=.75+.25*Math.sin(now*3.1),far=b=>b*sd<-.3&&Math.abs(fr)<1.2;c.save();c.lineJoin='round';c.lineCap='round';shade(20,18,'rgba(24,6,4,.34)');
  const seam=(q,w)=>{for(const [k,col] of [[3.4,'#a81c10'],[2.1,'#ff7a22'],[.9,'#fff0a0']]){c.strokeStyle=col;c.lineWidth=k*(w||1);trace(q,1);c.stroke();}};
  add(dep(-8,0)-(fr>0?6:-7),()=>cape(ln-6,F+38,11,-13-(mv?4:1)-raise*2,F+2,16,C.cloth,null,9));
  for(const [b,o] of [[-1,0],[1,3.1416]]){const [f,lf]=step(o,6,4),T=far(b)?C.far:C.iron;add(dep(0,b*8)-3,()=>{tube(flow([[0,b*5.4,19+F,5.8],[1+f*.5,b*7.4,11+lf*.6,5],[f,b*8,4.4+lf,4.6]],4),T,1.5);tube([[f,b*8,3+lf,4],[f+5.6,b*8.4,2.4+lf,3.2]],T,1.4);if(!back){const k=pt(5+f*.5,b*7.6,11.6+lf*.6);poly([{x:k.x-3*Z,y:k.y-3*Z},{x:k.x,y:k.y-6*Z},{x:k.x+3*Z,y:k.y-3*Z},{x:k.x,y:k.y+3.4*Z}],C.gold[1],1.8);}});}
  // ---- red cloth and hanging plates ----
  add(dep(-1,0),()=>{gown([[ln*.6,F+24,8.4],[ln*.4,F+19,10],[ln*.1,F+9.6,12.4]],C.stops,C.under,null,{jag:3.6,dark:'30,0,8'});for(const t of [-1.25,1.25,2.6,-2.6]){if(!seen(t))continue;const w=Math.max(.4,Math.cos(X.wrap(t-X.tv)));for(let i=2;i>=0;i--){const v=on(t,F+21-i*3.6,10+i*.9,ln*.4);c.beginPath();c.moveTo(v.x-5*Z*w,v.y-3*Z);c.lineTo(v.x+5*Z*w,v.y-3*Z);c.lineTo(v.x+4.6*Z*w,v.y+2*Z);c.lineTo(v.x,v.y+4.4*Z);c.lineTo(v.x-4.6*Z*w,v.y+2*Z);c.closePath();edge(1.8);c.fillStyle=C.iron[i%2?1:1];c.fill();c.strokeStyle=C.gold[1];c.lineWidth=1.3;c.beginPath();c.moveTo(v.x-4.4*Z*w,v.y+1.6*Z);c.lineTo(v.x,v.y+3.8*Z);c.lineTo(v.x+4.4*Z*w,v.y+1.6*Z);c.stroke();}}});
  add(dep(-1,0)+.8,()=>{tube(flow([[ln*.6,0,F+24,8.6],[ln*.8,0,F+30,11],[ln,0,F+36.6,12]],4),C.iron,1.7);band(F+24,9,3.2,C.gold,ln*.6);
    if(seen(0)){glow(on(0,F+32,12,ln*.9),13,.45*beat+lit*.4);
      // a burning cleft down the breastplate
      for(const l of [[[0,40],[.08,36],[-.08,32.6],[.06,29]],[[.08,36],[.42,37.4],[.66,35]],[[-.08,32.6],[-.4,33.6],[-.62,31]],[[.06,29],[.36,28]]]){const q=l.filter(v=>seen(v[0])).map(v=>on(v[0],F+v[1],11.9,ln*.9));if(q.length>1)seam(q);}
      const v=on(0,F+24,9.4,ln*.6);poly([{x:v.x-3.4*Z,y:v.y-3*Z},{x:v.x+3.4*Z,y:v.y-3*Z},{x:v.x+2.4*Z,y:v.y+2*Z},{x:v.x,y:v.y+4*Z},{x:v.x-2.4*Z,y:v.y+2*Z}],C.gold[1],2);puff(v,1.5*Z,'#ff5a28',1);}
    // a collar of ash-grey fur
    const l=[];for(let i=0;i<13;i++)l.push(i/13*6.2832);l.sort((A,B)=>Math.cos(A)*fr+Math.sin(A)*sd-Math.cos(B)*fr-Math.sin(B)*sd);for(const t of l)lock([ln+Math.cos(t)*4,Math.sin(t)*5,F+42],[ln+Math.cos(t)*12.6,Math.sin(t)*14,F+34.6+Math.sin(t*5)],3,C.ash,0,1.7);});
  // ---- arms, shoulders with spikes ----
  const arm=(b,el,hd)=>{const T=far(b)?C.far:C.iron;tube(flow([[ln,b*13,F+35,5],[...el,4.4],[...hd,4]],4),T,1.5);const m=el.map((v,i)=>v+(hd[i]-v)*.55),q=pt(...m);puff(q,4.6*Z,T[1],2);puff({x:q.x-1.4,y:q.y-1.6},2*Z,T[2]);c.strokeStyle=C.gold[1];c.lineWidth=1.8;c.beginPath();c.arc(q.x,q.y,3.9*Z,.3,2.8);c.stroke();puff(pt(...hd),3.8*Z,T[1],1.8);},
    paul=b=>{const T=far(b)?C.far:C.iron;for(const [y,z,w] of [[25,46,2.6],[21,52,2.8]])lock([ln,b*16,F+39],[ln-1,b*y,F+z],w,C.bone,0,1.8);tube([[ln,b*15.6,F+37.4,7.8],[ln+.6,b*16.6,F+35,7]],T,1.7);const o=pt(ln+.4,b*16,F+36.2);c.strokeStyle=OL;c.lineWidth=3.8;c.beginPath();c.arc(o.x,o.y,7*Z,.25,2.9);c.stroke();c.strokeStyle=C.gold[1];c.lineWidth=2.2;c.stroke();if(!far(b))seam([{x:o.x-2.4*Z,y:o.y-4*Z},{x:o.x-.4*Z,y:o.y-1*Z},{x:o.x-2*Z,y:o.y+1.6*Z}],.8);};
  // the cleaver, carried on the shoulder at rest
  const h1=mix([ln+9,17,F+25],[ln-1,9,F+58],[ln+19,6,F+22]),tip=mix([ln-8,29,F+70],[ln-20,15,F+88],[ln+45,0,F+4]);
  add(dep(4,18)+(fr>0?2:-1)+raise*8+slam*14,()=>{const a=pt(...h1),t=pt(...tip),dx=t.x-a.x,dy=t.y-a.y,L=Math.max(22,Math.hypot(dx,dy)),sg=slam>.25||raise>.5?(tn>=0?1:-1):fr>=0?-1:1;c.save();c.translate(a.x,a.y);c.rotate(Math.atan2(dy,dx));c.scale(1,sg);const w=Z;glow({x:L*.6,y:0},L*.42,.28+lit*.4);
    const bl=()=>{c.beginPath();c.moveTo(5*w,-3.4*w);c.lineTo(L*.7,-4.6*w);c.lineTo(L,-1*w);c.quadraticCurveTo(L*.93,8*w,L*.76,8.4*w);c.lineTo(L*.7,6.2*w);c.lineTo(L*.58,8*w);c.lineTo(L*.52,5.8*w);c.lineTo(L*.4,7.2*w);c.lineTo(5*w,3.8*w);c.closePath();};bl();edge(3);c.fillStyle=C.iron[1];c.fill();c.save();bl();c.clip();c.fillStyle=C.iron[2];c.fillRect(0,-6*w,L,3.2*w);c.strokeStyle='#ff5a18';c.lineWidth=5.4*w;c.beginPath();c.moveTo(5*w,5.6*w);c.lineTo(L*.7,9*w);c.quadraticCurveTo(L*.95,8*w,L,0);c.stroke();c.strokeStyle='#ffd45a';c.lineWidth=2.4*w;c.stroke();c.restore();seam([{x:9*w,y:0},{x:L*.3,y:1.6*w},{x:L*.42,y:-.8*w},{x:L*.6,y:1.8*w},{x:L*.74,y:0}],.8);
    c.beginPath();c.roundRect(-11*w,-1.7*w,14*w,3.4*w,1.4);edge(2.4);c.fillStyle=C.cloth[1];c.fill();puff({x:-11.6*w,y:0},2.6*w,C.gold[1],1.8);c.beginPath();c.roundRect(2*w,-6.4*w,3.8*w,12.8*w,1.6);edge(2.4);c.fillStyle=C.gold[1];c.fill();c.restore();
    for(let i=0;i<3;i++){const k=.4+i*.24;flame({x:a.x+dx*k,y:a.y+dy*k+2},6+lit*5,1.9,i*2.1,C.fire);}
    arm(1,mix([ln+1,20,F+27],[ln,18,F+47],[ln+11,14,F+28]),h1);});
  add(dep(ln,15)+(fr>0?6:2)+(sd>0?2:0)+slam*8,()=>paul(1));
  add(dep(6,-17)+(fr>0?4:0),()=>arm(-1,mix([ln+1,-20,F+26],[ln+1,-19,F+34],[ln+5,-18,F+27]),mix([ln+7,-18,F+19+idle*.4],[ln+7,-17,F+42],[ln+11,-15,F+22])));
  add(dep(ln,-15)+(fr>0?6:2)+(sd<0?2:0),()=>paul(-1));
  // ---- the horned helm ----
  add(dep(ln+1,0)+(back?8:16)+raise*2,()=>{const hx=ln*1.15+1.8,hz=F+48.6+idle*.3-slam*2,o=pt(hx,0,hz),R=8*Z,P=face(o,R);
    const mane=()=>{for(let i=0;i<5;i++)flame(pt(hx-4-i*1.6,Math.sin(i*2.4)*2.6,hz+6.4-i*2),15-i*1.6+lit*6+Math.sin(now*4+i)*1,3.6,i*1.9,C.fire);};
    const horn=b=>{const l=[[hx-.6,b*6,hz+2.6,3.4],[hx-1,b*11.4,hz+4,3.1],[hx,b*15.6,hz+9,2.5],[hx+2,b*15.4,hz+16,1.6],[hx+4,b*12.4,hz+21,.5]];tube(flow(l,4),C.bone,1.6);const g=pt(hx-.8,b*8.6,hz+3.2);puff(g,3.5*Z,C.gold[1],1.8);puff({x:g.x-1,y:g.y-1},1.3*Z,C.gold[2]);};
    glow(o,20,.3*beat+lit*.3);if(!back)mane();horn(-nr);tube([[hx-.6,0,hz,8.2],[hx+.8,0,hz-1.6,7.6]],C.iron,1.7);
    if(!back){poly([P(-.98,-.2),P(-.3,.06),P(0,-.06),P(.3,.06),P(.98,-.2),P(.9,.3),P(.42,.42),P(.3,1),P(-.3,1),P(-.42,.42),P(-.9,.3)],'#1c0608',1.6);
      for(const b of [-.2,0,.2]){const u=P(b,.55),v=P(b,.96);c.strokeStyle='#ff8a2a';c.lineWidth=1.5;c.beginPath();c.moveTo(u.x,u.y);c.lineTo(v.x,v.y);c.stroke();}
      // cheek plates and the brow
      for(const b of [-1,1])poly([P(b*.95,.1),P(b*.44,.5),P(b*.34,1.22),P(b*.8,.9)],C.iron[1],1.8);poly([P(-1,-.5),P(0,-.32),P(1,-.5),P(.98,-.24),P(.3,-.04),P(0,.16),P(-.3,-.04),P(-.98,-.24)],C.gold[1],1.9);const j=P(0,-.36);poly([{x:j.x-2*Z,y:j.y},{x:j.x,y:j.y-5.4*Z},{x:j.x+2*Z,y:j.y},{x:j.x,y:j.y+2.6*Z}],'#ff5a28',1.7);
      for(const b of [-1,1]){const v=P(b*.52,.27);if(v.w<.1)continue;const s=-b*Math.max(.5,v.w)*Z;glow(v,10+lit*4,.8);poly([{x:v.x-3.4*s,y:v.y-2.4*Z},{x:v.x+2.6*s,y:v.y+.6*Z},{x:v.x-2.4*s,y:v.y+1.9*Z}],'#ff7a1c');poly([{x:v.x-2*s,y:v.y-1.1*Z},{x:v.x+1.3*s,y:v.y+.5*Z},{x:v.x-1.5*s,y:v.y+1*Z}],'#fff4b0');}}
    else mane();horn(nr);});
  add(95,()=>{dust(30,slam,'#8a7c80');if(slam>.2)for(let i=0;i<8;i++){const a=i/8*6.283,v=pt(ln+35+Math.cos(a)*(4+slam*9),Math.sin(a)*(4+slam*14),0);flame(v,12*slam,3,i*2,C.fire);}for(let i=0;i<9;i++){const t=(now*.34+i*.31)%1,a=i*2.4,v=pt(Math.cos(a+t)*22,Math.sin(a+t)*22,3+t*60);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);puff(v,i%3?1.3:1.8,i%3?'#ffb040':'#b8aeb0');}c.globalAlpha=B3.ga;});
  done();c.restore();return F;}

/* ---- The Rustbound Foreman ---- */
const BK_RUST={OL:'#2a140c',body:['#a8481c','#e07a34','#ffb878'],far:['#843a1a','#ba6430','#e09a68'],teal:['#1c6a70','#36a8a4','#96ece0'],iron:['#4a4450','#7c7684','#c4c0cc'],brass:['#a8681c','#f2b83c','#fff0ac'],hat:['#d08a10','#ffcc2a','#fff2a0'],brist:['#7a4a24','#c08444','#ecc088'],fire:['#ff5418','#ffa028','#fff0a0'],glow:'255,190,70'};
function drawRustforeman(p,O){const C=BK_RUST,X=bossKit5(p,C,O,1.1),{c,Z,OL,fr,sd,mv,ph,idle,br,raise,slam,lit,back,nr,tn,pt,dep,add,trace,edge,glow,flow,tube,done,lathe,on,panel,seen,band,flame,puff,lock,step,shade,dust,mix,face,line,poly}=X;
  const F=(mv?Math.abs(Math.sin(ph))*1.6:br*.4)-slam*2.4,ln=slam*6-raise*2.4,jig=mv?0:Math.sin(now*17)*.18,beat=.8+.2*Math.sin(now*7)*Math.sin(now*3),far=b=>b*sd<-.3&&Math.abs(fr)<1.2;c.save();c.lineJoin='round';c.lineCap='round';shade(23,21,'rgba(34,14,6,.32)');
  for(const [b,o] of [[-1,0],[1,3.1416]]){const [f,lf]=step(o,5.4,4),T=far(b)?C.far:C.iron;add(dep(0,b*8)-4,()=>{tube([[0,b*8,16+F,4.2],[f,b*8.6,6+lf,4]],T,1.5);for(let i=0;i<3;i++){const v=pt(f*(i+1)/4,b*8.2,14+F*.5-i*3+lf*i*.3);c.strokeStyle=OL;c.lineWidth=1.5;c.beginPath();c.ellipse(v.x,v.y,4*Z,1.8*Z,0,.1,3);c.stroke();}tube([[f-1,b*9,3.8+lf,5],[f+6,b*9.4,3+lf,4.2]],C.teal,1.5);});}
  // ---- chimneys on its back ----
  for(const b of [-1,1])add(dep(-13,b*7)-(fr>0?3:-9),()=>{const hh=F+(b>0?62:55),a=-11+ln*.6;tube([[a,b*7,F+34,3.4],[a,b*7,hh-4,3.2]],C.iron,1.5);lathe([[a,b*7,hh+1,4.8],[a,b*7,hh-4,4]],C.brass,'#2a1a1a',2.4);for(let i=0;i<4;i++){const t=(now*(lit>.1?1:.4)+i/4+b*.2)%1,v=pt(a-t*9,b*7+Math.sin(t*5+i)*2,hh+3+t*19);c.globalAlpha=B3.ga*(1-t)*.8;puff(v,(2.4+t*4.2)*Z,lit>.1?'#ffd8b0':'#d8d0d0');}c.globalAlpha=B3.ga;});
  // ---- the boiler ----
  const prof=[[13,12.4],[17,15.4],[24,16.8],[33,16],[38,13],[41,9.6]],R=h=>{const v=h-F;for(let i=1;i<prof.length;i++)if(v<=prof[i][0]){const a=prof[i-1],b=prof[i];return a[1]+(b[1]-a[1])*Math.max(0,v-a[0])/(b[0]-a[0]);}return 9.6;},at=h=>ln*Math.max(0,h-F-13)/28;
  add(dep(-1,0),()=>{lathe(prof.slice().reverse().map(v=>[at(F+v[0])+jig,0,F+v[0],v[1]]),C.body,C.body[2],2.9);
    // painted patches, riveted bands
    for(const [t,w,h0,h1] of [[-1.5,.5,25,32],[2.3,.6,18,25],[1.35,.3,27.6,32.4]]){const q=panel(t,w,F+h0,F+h1,h=>R(h)+.2,at(F+28),0,1);if(q)poly(q,C.teal[1],2);}
    for(const h of [17,34.6]){band(F+h,R(F+h)+.5,3.4,C.brass,at(F+h));for(let i=0;i<14;i++){const t=i/14*6.2832;if(seen(t))puff(on(t,F+h,R(F+h)+.9,at(F+h)),1,C.brass[0]);}}
    // the fire door
    {const q=panel(0,.46,F+19,F+30.6,h=>R(h)+.4,at(F+25),0,2.4);if(q&&seen(0)&&Math.cos(X.tv)>.2){const v=on(0,F+24.8,17,at(F+25)),w=Math.max(.45,Math.cos(X.tv));glow(v,20,.5*beat+lit*.45);poly(q,C.iron[1],2.8);c.beginPath();c.roundRect(v.x-6*Z*w,v.y-4.4*Z,12*Z*w,9*Z,3*Z*w);edge(2);c.fillStyle='#ff5a18';c.fill();c.save();c.clip();for(let i=-1;i<2;i++)flame({x:v.x+i*3.6*Z*w,y:v.y+5*Z},(8+i%2*1.6+lit*3),2.6*w,i*2+3,['#ff8a20','#ffc83c','#fffbd0']);c.restore();for(let i=-1;i<=1;i++){c.strokeStyle=OL;c.lineWidth=2.4;c.beginPath();c.moveTo(v.x+i*3*Z*w,v.y-4.4*Z);c.lineTo(v.x+i*3*Z*w,v.y+4.4*Z);c.stroke();}}}
    // the gauge
    if(seen(.86)){const v=on(.86,F+30.4,R(F+30)+1,at(F+30)),w=Math.max(.5,Math.cos(X.wrap(.86-X.tv)));c.save();c.translate(v.x,v.y);c.scale(w,1);puff({x:0,y:0},4*Z,C.brass[1],2.2);puff({x:0,y:0},3*Z,'#fffaf0',1);c.strokeStyle='#e8283a';c.lineWidth=1.6;const a=-2.4+beat*.8+lit*2;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*2.5*Z,Math.sin(a)*2.5*Z);c.stroke();c.restore();}
    if(seen(3.14)){const v=on(3.14,F+25,17,at(F+25)),w=Math.max(.4,-Math.cos(X.tv));c.save();c.translate(v.x,v.y);c.scale(w,1);c.rotate(now*(lit>.1?6:1));for(let i=0;i<4;i++){c.rotate(1.5708);c.beginPath();c.roundRect(-1.6*Z,-7*Z,3.2*Z,7*Z,1);edge.line(2);c.fillStyle=C.brass[1];c.fill();}puff({x:0,y:0},4.4*Z,C.brass[1],2);puff({x:0,y:0},2*Z,C.iron[1],1.4);c.restore();}});
  // ---- arms ----
  const seg=(P0,P1,T)=>{for(let i=0;i<=3;i++){const k=i/3;tube([[...P0.map((v,j)=>v+(P1[j]-v)*k),i%2?3.2:3.8]],i%2?C.iron:T,1.4);}},pad=b=>{const T=far(b)?C.far:C.hat,o=pt(at(F+36),b*17.6,F+36);tube([[at(F+36),b*17,F+36.6,7],[at(F+36)+.4,b*18.4,F+34.6,6.4]],T,1.7);c.save();c.beginPath();c.arc(o.x,o.y,6.4*Z,0,7);c.clip();c.strokeStyle='#3a2420';c.lineWidth=2.6*Z;for(const k of [-7,-1,5]){c.beginPath();c.moveTo(o.x+k*Z,o.y+1*Z);c.lineTo(o.x+(k+5)*Z,o.y+9*Z);c.stroke();}c.restore();};
  const h1=mix([ln+9,21,F+22],[ln-1,11,F+57],[ln+20,7,F+22]),tip=mix([ln+13,30,F+56],[ln-17,17,F+80],[ln+43,0,F+5]),butt=h1.map((v,i)=>v-(tip[i]-v)*.24);
  add(dep(8,22)+(fr>0?4:-1)+raise*7+slam*14,()=>{const a=pt(...butt),t=pt(...tip),dx=t.x-a.x,dy=t.y-a.y,L=Math.max(24,Math.hypot(dx,dy)),w=Z;c.save();c.translate(a.x,a.y);c.rotate(Math.atan2(dy,dx));
      // the spanner
      const sp=()=>{c.beginPath();c.arc(0,0,4.4*w,.8,5.48);c.lineTo(L-11*w,-2.4*w);c.quadraticCurveTo(L-9*w,-8.6*w,L-1*w,-8.8*w);c.lineTo(L+6*w,-6.6*w);c.lineTo(L+4.6*w,-3*w);c.lineTo(L-3*w,-3.4*w);c.lineTo(L-3*w,3*w);c.lineTo(L+4.6*w,2.8*w);c.lineTo(L+6*w,6.6*w);c.lineTo(L-1*w,8.8*w);c.quadraticCurveTo(L-9*w,8.6*w,L-11*w,2.4*w);c.closePath();};sp();edge(3);c.fillStyle=C.iron[1];c.fill();c.save();sp();c.clip();c.fillStyle=C.iron[2];c.fillRect(-5*w,-9*w,L+12*w,6*w);c.fillStyle=C.body[1];c.beginPath();c.ellipse(L*.55,1*w,5*w,2*w,0,0,7);c.fill();c.restore();puff({x:0,y:0},2*w,OL);puff({x:L-7*w,y:0},1.8*w,C.brass[1],1.4);c.restore();
      const el=mix([ln+2,22,F+28],[ln,19,F+47],[ln+11,15,F+28]);seg([at(F+36),17,F+35],el,C.body);seg(el,h1,C.body);const o=pt(...h1);puff(o,4.6*Z,C.teal[1],2.2);c.strokeStyle=OL;c.lineWidth=1.4;for(const k of [-1.6,.4,2.4]){c.beginPath();c.moveTo(o.x-1.4*Z,o.y+k*Z);c.lineTo(o.x+3.6*Z,o.y+k*Z);c.stroke();}});
  add(dep(at(F+36),18)+(fr>0?6:2)+slam*8,()=>pad(1));
  // the claw
  add(dep(8,-21)+(fr>0?5:-1),()=>{const el=mix([ln+2,-22,F+28],[ln+1,-23,F+37],[ln+8,-19,F+28]),hd=mix([ln+9,-20,F+19+idle*.5],[ln+7,-20,F+47],[ln+17,-13,F+20]),op=2.6+idle*.8+raise*3-slam*2,dz=raise*1.6-.6,q=(l,T)=>tube(flow(l.map(v=>[hd[0]+v[0],hd[1]+v[1],hd[2]+v[2]+v[0]*dz*.6,v[3]]),4),T,1.5);seg([at(F+36),-17,F+35],el,C.body);seg(el,hd,C.body);
      q([[1,-3,0,3.4],[5,-5.4-op,-1,3],[10,-4.4-op*.8,-2,2.2],[13,-.6-op*.3,-3,.7]],C.teal);q([[1,3,0,3.4],[5,5.4+op,-1,3],[10,4.4+op*.8,-2,2.2],[13,.6+op*.3,-3,.7]],C.teal);const o=pt(...hd);puff(o,4.8*Z,C.brass[1],2.2);puff(o,1.8*Z,C.iron[1],1.4);});
  add(dep(at(F+36),-18)+(fr>0?6:2),()=>pad(-1));
  // ---- the head ----
  add(dep(ln+1,0)+(back?8:15)+raise*2,()=>{const hx=ln*1.15+1.6,hz=F+47+idle*.4-slam*2+jig,o=pt(hx,0,hz),R=9.4*Z,P=face(o,R);
    lathe([[hx,0,hz+9,9.2],[hx,0,hz-2,9.8],[hx,0,hz-6,8.4]],C.body,null,2.8);
    if(!back){for(const [b,r] of [[-.56,3.9],[.56,3.9]].sort((A,B)=>P(A[0],0).w-P(B[0],0).w)){const v=P(b,-.12),w=Math.max(.5,v.w);if(v.w<.12)continue;c.save();c.translate(v.x,v.y);c.scale(w,1);puff({x:0,y:0},(r+.9)*Z,C.brass[1],2.2);puff({x:0,y:0},r*Z,'#ffe45a',1.4);puff({x:tn*.8,y:.6},1.7*Z,'#4a1c08');puff({x:-1.4*Z,y:-1.2*Z},.9*Z,'#fff');c.restore();glow(v,15+lit*6,.45*beat+lit*.2);
        const s=b<0?1:-1;line([{x:v.x-s*4.6*Z*w,y:v.y-5.4*Z},{x:v.x+s*3.8*Z*w,y:v.y-2.4*Z}],2.6,C.iron[1]);}
      // the moustache: two halves of a broom, and a brass nose
      const n=P(0,.46);for(const s of [-1,1])for(let i=4;i>=0;i--){const v=P(s*(.1+i*.13),.52);lock([hx+8.6,s*(1+i*1.2),hz-4.4],[hx+9-i*.7,s*(1.6+i*2.7),hz-12+i*1.1+Math.sin(now*2+i)*.2],1.9,C.brist,0,1.6);}puff(n,2.6*Z,C.brass[1],1.9);puff({x:n.x-.9,y:n.y-1},.9*Z,'#fff');}
    // the hard hat
    const h=pt(hx-1.6,0,hz+11),W=12.6*Z;c.beginPath();c.ellipse(h.x+tn*2,h.y+1,W,W*.42,0,0,7);edge(3);c.fillStyle=C.hat[0];c.fill();c.beginPath();c.moveTo(h.x-W*.8,h.y);c.bezierCurveTo(h.x-W*.82,h.y-W*1.02,h.x+W*.82,h.y-W*1.02,h.x+W*.8,h.y);c.quadraticCurveTo(h.x,h.y+W*.42,h.x-W*.8,h.y);c.closePath();edge(3);c.fillStyle=C.hat[1];c.fill();c.save();c.clip();c.fillStyle=C.hat[0];c.beginPath();c.ellipse(h.x+W*.74,h.y-W*.2,W*.36,W*.9,.1,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.ellipse(h.x-W*.42,h.y-W*.5,W*.16,W*.09,-.7,0,7);c.fill();c.strokeStyle=C.hat[0];c.lineWidth=2;for(const k of [-.24,.24]){c.beginPath();c.moveTo(h.x+(k+tn*.3)*W,h.y+4);c.quadraticCurveTo(h.x+(k+tn*.16)*W,h.y-W*.5,h.x+k*W*.6,h.y-W);c.stroke();}c.restore();
    if(!back){const L=P(0,-1.62);puff({x:L.x,y:L.y},3.3*Z,C.iron[1],2);puff(L,2.2*Z,'#fffbd8',1);glow(L,16,.7);}else for(const k of [-.34,.34])puff({x:h.x+k*W,y:h.y},1.2*Z,C.hat[0]);});
  add(95,()=>{dust(30,slam,'#d8b498');if(slam>.15)for(let i=0;i<10;i++){const a=i/10*6.283,k=8+slam*12,v=pt(ln+34+Math.cos(a)*k*.6,Math.sin(a)*k,5+Math.sin(i*2.3)*7*slam);c.strokeStyle=i%2?'#ffd23a':'#fff6c0';c.lineWidth=2;c.beginPath();c.moveTo(v.x,v.y);c.lineTo(v.x+Math.cos(a)*5,v.y-3);c.stroke();}});
  done();c.restore();return F;}

/* ---- Queen Orchidra ---- */
const BK_ORCH={OL:'#381238',pet:['#c0389a','#ff86cc','#ffd4ee'],pet2:['#7c2cae','#bc68ec','#ecbcff'],skin:['#e8b49a','#ffe6d4','#fff8f0'],hair:['#7a1c5e','#c03a8c','#ff8cc8'],leaf:['#1f7a48','#46b858','#a8f08a'],gold:['#b8741c','#ffd048','#fff6c0'],stops:['#ffd4ee','#ff9cd6','#ec5cb4','#b83aa4','#7c2c98'],under:'#4a1258',glow:'255,190,240',eye:['#1f8a5a','#8af0a0']};
function drawOrchidra(p,O){const C=BK_ORCH,X=bossKit5(p,C,O,.98),{c,Z,OL,fr,sd,mv,ph,idle,br,raise,slam,lit,back,nr,tn,pt,dep,add,trace,edge,glow,flow,tube,done,on,seen,band,puff,gown,crown,lock,flower,shade,mix,face,line,frame}=X;
  const F=8+Math.sin(now*1.5)*1.5+raise*2.4-slam*2,ln=(mv?2:0)+slam*4.6-raise*1.6,wv=(i,k)=>Math.sin(now*1.6+i)*k;c.save();c.lineJoin='round';c.lineCap='round';shade(16,16,'rgba(40,8,44,.3)');
  {const g=pt(0,0,0);c.save();c.translate(g.x,g.y);c.scale(1,.5);glow({x:0,y:0},30*Z,.3+lit*.35);c.restore();}
  // ---- vines that hang below, with leaves ----
  for(let i=0;i<6;i++){const t=i/6*6.2832+.4,ct=Math.cos(t),st=Math.sin(t);add(-24+(ct*fr+st*sd),()=>{tube(flow([[ct*6,st*6,F+8,1.9],[ct*10+wv(i,1),st*10,F+1,1.6],[ct*12+wv(i+1,2),st*12,F-5,.6]],3),C.leaf,1.2);lock([ct*10,st*10,F+2],[ct*16,st*16+wv(i,1),F-1],2,C.leaf,1,1.6);});}
  // ---- the gown: petals laid over petals ----
  add(dep(-1,0),()=>{gown([[ln,F+30,4.8],[ln*.9,F+26,6.4],[ln*.6,F+18,10],[ln*.2,F+10,14],[-(mv?3:0),F+4,15.6]],C.stops,C.under,null,{jag:2,dark:'70,0,80'});
    const ring=(n,h0,r0,h1,r1,w,T,of)=>{const l=[];for(let i=0;i<n;i++)l.push((i+of)/n*6.2832);l.sort((A,B)=>Math.cos(A)*fr+Math.sin(A)*sd-Math.cos(B)*fr-Math.sin(B)*sd);for(const t of l){if(Math.cos(t)*fr+Math.sin(t)*sd<-.35)continue;const a=ln*(h0/30);lock([a+Math.cos(t)*r0,Math.sin(t)*r0,F+h0],[a*.6+Math.cos(t)*r1,Math.sin(t)*r1+wv(t*2,.6),F+h1],w,T,1,2);}};
    ring(9,17,9.6,2,20,4.4,C.pet2,.5);ring(8,27,5,10.6,16,4.4,C.pet,0);band(F+28,5.8,2.4,C.gold,ln);if(seen(0))flower(on(0,F+27.4,7,ln),2.6*Z,'#fff0fa','#ffd048');});
  add(dep(-1,0)+.9,()=>{tube(flow([[ln,0,F+30,4.9],[ln,0,F+34,6],[ln+.2,0,F+38.4,5.6]],3),C.pet2,1.5);tube([[ln+.3,0,F+41,2.5],[ln+.4,0,F+44,2.4]],C.skin,1.2);
    for(let i=0;i<9;i++){const t=X.tv+3.14+(i%2?1:-1)*Math.ceil(i/2)/9*6.2832;lock([ln+Math.cos(t)*2.6,Math.sin(t)*2.6,F+41.4],[ln+Math.cos(t)*9.4,Math.sin(t)*10,F+37+wv(i,.3)],2.4,C.leaf,1,1.6);}});
  // ---- the great orchid behind her ----
  const hx=ln*1.2+1,hz=F+50.6+idle*.5-slam*1.4;
  add(dep(-6,0)-(fr>0?2:-22),()=>{const {B}=frame([hx-5,0,hz-1],-.1),op=1+raise*.14+Math.sin(now*1.5)*.02,L=(t,l,w,T)=>{const cb=Math.sin(t),ch=Math.cos(t);lock(B(1,cb*3,ch*3),B(-3,cb*l*op,ch*l*op),w,T,1,2.5);};glow(pt(hx-5,0,hz),26,.35+lit*.4);
    for(const t of [2.2,-2.2,0])L(t,24,6.4,C.pet2);for(const t of [.62,-.62])L(t,20,5,C.pet2);for(const t of [1.36,-1.36])L(t,25,9,C.pet);
    if(back){puff(pt(hx-7,0,hz-1),3.4*Z,C.leaf[1],2);}
    // small spots on the wide petals
    else for(const s of [-1,1])for(let i=0;i<4;i++){const v=pt(...B(-.6,s*(10+i*3),2.6+(i%2)*2.4-1));puff(v,(1.2-i*.14)*Z,C.pet[0]);}});
  // ---- arms in leaf sleeves, light between the hands ----
  const arm=(b,el,hd)=>{tube(flow([[ln,b*5.6,F+37,2.9],[...el,2.5],[...hd,1.9]],4),C.skin,1.3);const m=el.map((v,i)=>v+(hd[i]-v)*.3);for(const k of [-1,1,0])lock([ln,b*5,F+38.4],[el[0]+k*1.8,el[1]+b*1.4,el[2]-1-Math.abs(k)],2.6,k?C.pet2:C.pet,1,1.7);lock(m,[m[0]-2,m[1]+b*4,m[2]-6],2,C.leaf,1,1.5);puff(pt(...hd),2.3*Z,C.skin[1],1.5);};
  const hd=b=>mix([ln+10,b*7,F+27+idle*.5],[ln+3,b*17,F+56],[ln+18,b*7,F+34]);
  for(const b of [-1,1])add(dep(8,b*11)+(fr>0?6:-3)+lit*4,()=>arm(b,mix([ln+3,b*14,F+29],[ln+1,b*15,F+43],[ln+9,b*12,F+33]),hd(b)));
  add(dep(12,0)+(fr>0?8:-4)+lit*9,()=>{const q=mix([ln+12,0,F+30+idle*.5],[ln+3,0,F+74],[ln+27,0,F+34]),o=pt(...q),r=(3.6+lit*3.4)*Z;glow(o,16+lit*16,.8);flower(o,r,'#fff0c8','#ffd048');for(let i=0;i<5;i++){const a=now*2+i*1.257;puff({x:o.x+Math.cos(a)*r*2,y:o.y+Math.sin(a)*r},1.2,'#fff6b0');}});
  // ---- the head ----
  add(dep(ln+1,0)+(back?6:13)+raise*2,()=>{const o=pt(hx,0,hz),R=8*Z,P=face(o,R);
    const tails=()=>{for(const b of [-1,1]){const w=wv(b,1.2);tube(flow([[hx-2,b*7,hz+1,3.2],[hx-2.6,b*9.8+w*.4,hz-7,2.9],[hx-2,b*9+w,hz-15,2.1],[hx-.6,b*11+w*1.4,hz-21,.6]],4),C.hair,1.5);}};
    if(!back)tails();c.beginPath();c.ellipse(o.x,o.y-R*.06,R*1.12,R*1.1,0,0,7);edge(3);c.fillStyle=C.hair[1];c.fill();c.save();c.clip();c.fillStyle=C.hair[0];c.beginPath();c.ellipse(o.x+R*.8,o.y+R*.2,R*.5,R*1.1,.2,0,7);c.fill();c.restore();
    if(back){c.strokeStyle=C.hair[0];c.lineWidth=1.6;for(const k of [-.5,0,.5]){c.beginPath();c.moveTo(o.x+k*R*.5,o.y-R);c.quadraticCurveTo(o.x+k*R*1.5,o.y,o.x+k*R,o.y+R);c.stroke();}tails();}
    else{const f={x:o.x+tn*R*.24,y:o.y+R*.16};c.beginPath();c.moveTo(f.x-R*.86,f.y-R*.2);c.bezierCurveTo(f.x-R*.9,f.y+R*.6,f.x-R*.3,f.y+R*.94,f.x,f.y+R*.96);c.bezierCurveTo(f.x+R*.3,f.y+R*.94,f.x+R*.9,f.y+R*.6,f.x+R*.86,f.y-R*.2);c.bezierCurveTo(f.x+R*.7,f.y-R*1,f.x-R*.7,f.y-R*1,f.x-R*.86,f.y-R*.2);c.closePath();edge(2);c.fillStyle=C.skin[1];c.fill();
      for(const b of [-.46,.46]){const e=P(b,.2),w=Math.max(.5,e.w),s=b<0?1:-1;if(e.w<.1)continue;c.beginPath();c.ellipse(e.x,e.y,2.2*Z*w,2.7*Z,0,0,7);c.fillStyle=C.eye[0];c.fill();edge(1.5);c.fillStyle=C.eye[1];c.beginPath();c.ellipse(e.x,e.y+1*Z,1.5*Z*w,1.3*Z,0,0,7);c.fill();c.fillStyle='#1a0c20';c.beginPath();c.ellipse(e.x,e.y-.2*Z,.9*Z*w,1.4*Z,0,0,7);c.fill();puff({x:e.x-.8*w*Z,y:e.y-1.2*Z},.8*Z,'#fff');
        c.strokeStyle=OL;c.lineWidth=2.2;c.beginPath();c.moveTo(e.x-s*3.9*Z*w,e.y-2.9*Z);c.quadraticCurveTo(e.x-s*1*Z*w,e.y-3.5*Z,e.x+s*2.4*Z*w,e.y-1.5*Z);c.stroke();c.strokeStyle=C.hair[0];c.lineWidth=1.5;c.beginPath();c.moveTo(e.x-s*3*Z*w,e.y-5.4*Z);c.lineTo(e.x+s*2.2*Z*w,e.y-4*Z);c.stroke();const q=P(b*1.5,.5);c.fillStyle='rgba(255,100,150,.4)';c.beginPath();c.ellipse(q.x,q.y,1.7*Z,1*Z,0,0,7);c.fill();}
      const m=[-.2,0,.2].map((b,i)=>P(b,.68+(i===1?.07:0)));c.strokeStyle='#b02860';c.lineWidth=1.5;c.beginPath();c.moveTo(m[0].x,m[0].y);c.quadraticCurveTo(m[1].x,m[1].y+1.4,m[2].x,m[2].y);c.stroke();
      // the fringe: two sweeps from the parting
      const pr=P(0,-1);for(const s of [-1,1]){const u=P(s*.98,.3),v=P(s*.55,-.2);c.beginPath();c.moveTo(pr.x,pr.y-1);c.quadraticCurveTo(o.x+s*R*1.2,o.y-R*.96,u.x+s*1.6,u.y);c.quadraticCurveTo(v.x+s*3,v.y-1,pr.x,pr.y+R*.42);c.closePath();edge(1.8);c.fillStyle=C.hair[s<0?2:1];c.fill();}}
    crown(hx-.4,0,hz+6.6,5.6,5,4.4,7.4,C.gold,'#ff5cc0');});
  for(let i=0;i<3;i++){const a=now*.6+i*2.094;add(dep(Math.cos(a)*30,Math.sin(a)*30),()=>{const v=pt(Math.cos(a)*30,Math.sin(a)*30,F+14+i*7+Math.sin(now*2+i)*3),w=Math.abs(Math.sin(now*9+i*2))*.8+.2;c.save();c.translate(v.x,v.y);c.rotate(.2*Math.sin(a));for(const s of [-1,1]){c.beginPath();c.ellipse(s*2.6*w,-1.2,2.8*w,3,s*.4,0,7);c.ellipse(s*2*w,2,1.9*w,2,s*-.3,0,7);c.fillStyle=i%2?'#ffe070':'#9af0ff';edge(1.6);c.fill();}c.strokeStyle=OL;c.lineWidth=1.6;c.beginPath();c.moveTo(0,-2.4);c.lineTo(0,3);c.stroke();c.restore();});}
  add(95,()=>{for(let i=0;i<8;i++){const t=(now*.22+i*.31)%1,a=i*2.4+now*.3,v=pt(Math.cos(a)*20,Math.sin(a)*20,4+t*60);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);puff(v,1.5,i%2?'#ffe680':'#ffc0ec');}
    if(slam>.1)for(let i=0;i<12;i++){const a=i/12*6.283,v=pt(ln+27+Math.cos(a)*(3+slam*13),Math.sin(a)*(3+slam*15),F+34+Math.sin(i*2.7)*9*slam);c.globalAlpha=B3.ga*slam*.9;puff(v,(1.8+i%3)*Z,i%2?'#ffe680':'#ffa8e4');}c.globalAlpha=B3.ga;});
  done();c.restore();return F;}

/* ---- Frost Matron ---- */
const BK_FROST={OL:'#1a2c4a',fur:['#a4bcdc','#eef6ff','#ffffff'],far:['#8aa4c8','#d0e0f2','#f4faff'],skin:['#4a78b8','#84b4ea','#c4e2ff'],cloth:['#1e3c8c','#3a68cc','#84aaf4'],ice:['#3aa0dc','#96e6ff','#f2ffff'],gold:['#a8681c','#f6c04a','#fff3b8'],red:['#a01c3c','#e8425a','#ff9aa4'],eye:['#1c7ad0','#8af0ff'],glow:'140,225,255'};
function drawFrostmatron(p,O){const C=BK_FROST,X=bossKit5(p,C,O,1.0),{c,Z,OL,fr,sd,mv,ph,idle,br,raise,slam,lit,back,nr,tn,pt,dep,add,trace,edge,glow,flow,tube,done,on,seen,puff,lock,step,eye,shade,dust,mix,face,line,poly}=X;
  const F=(mv?Math.abs(Math.sin(ph))*1.8:br*.4)-slam*3,ln=slam*6-raise*2.4+(mv?1:0),far=b=>b*sd<-.3&&Math.abs(fr)<1.2;c.save();c.lineJoin='round';c.lineCap='round';shade(24,22,'rgba(16,34,70,.3)');
  // one ring of fur locks round the body, far side first
  const ring=(n,h0,r0,h1,r1,w,T,of,a)=>{const l=[];for(let i=0;i<n;i++)l.push((i+of)/n*6.2832);l.sort((A,B)=>Math.cos(A)*fr+Math.sin(A)*sd-Math.cos(B)*fr-Math.sin(B)*sd);for(const t of l){if(Math.cos(t)*fr+Math.sin(t)*sd<-.3)continue;lock([a+Math.cos(t)*r0,Math.sin(t)*r0,F+h0],[a+Math.cos(t)*r1,Math.sin(t)*r1,F+h1],w,T,0,1.8);}};
  for(const [b,o] of [[-1,0],[1,3.1416]]){const [f,lf]=step(o,5.6,4),T=far(b)?C.far:C.fur;add(dep(0,b*9)-4,()=>{tube([[0,b*8,14+F,7],[f,b*9,6+lf,6]],T,1.6);tube([[f+1,b*9.4,3.4+lf,4.4],[f+6,b*9.8,3+lf,4]],C.skin,1.5);for(const k of [-1,0,1])puff(pt(f+9.6,b*9.8+k*3,2.4+lf),1.7*Z,C.skin[1],1.5);for(const k of [-1.2,-.4,.4,1.2])lock([f+Math.cos(k)*5,b*9+Math.sin(k)*5,9+lf],[f+Math.cos(k)*8,b*9+Math.sin(k)*8,4.4+lf],2.2,T,0,1.6);});}
  // ---- a round furry body ----
  add(dep(-1,0),()=>{tube(flow([[0,0,F+16,15],[ln*.4,0,F+24,16],[ln*.8,0,F+34,14.4],[ln,0,F+40,11]],3),C.fur,1.8);ring(13,17,14,7.6,17.6,3.6,C.fur,0,ln*.1);ring(12,24,15,15,18,3.4,C.fur,.5,ln*.3);
    // a woven belt with an ice stone
    {const q=[];for(let i=-8;i<=8;i++)q.push(on(X.tv+i*.19,F+24.6,16.8,ln*.5));trace(q,1);edge.line(6.4);trace(q,1);c.strokeStyle=C.red[1];c.lineWidth=4.2;c.stroke();c.setLineDash([3,4]);c.strokeStyle='#fff3d0';c.lineWidth=1.5;c.stroke();c.setLineDash([]);if(seen(0)){const v=on(0,F+24.2,17.2,ln*.5);puff(v,3.8*Z,C.gold[1],2);puff(v,2.4*Z,C.ice[1],1.1);puff({x:v.x-1,y:v.y-1},.8*Z,'#fff');}}});
  // ---- the shawl ----
  add(dep(ln,0)+1.6,()=>{const n=16,top=[],bot=[];for(let i=0;i<n;i++){const t=i/n*6.2832;top.push([t,on(t,F+45,6,ln)]);bot.push([t,on(t,F+(i%2?33:29),18,ln*.9)]);}const vis=t=>Math.cos(t)*fr+Math.sin(t)*sd>-.5,q=[];const o=pt(ln,0,F+44);c.beginPath();c.ellipse(o.x,o.y+2*Z,15.6*Z,9*Z,0,3.1416,6.2832);const fb=bot.filter(v=>vis(v[0])).sort((A,B)=>B[1].x-A[1].x);for(const v of fb)c.lineTo(v[1].x,v[1].y);c.closePath();edge(3);c.fillStyle=C.cloth[1];c.fill();c.save();c.clip();c.fillStyle=C.cloth[0];c.fillRect(o.x+7*Z,o.y-20*Z,20*Z,50*Z);c.fillStyle=C.cloth[2];c.beginPath();c.ellipse(o.x-9*Z,o.y,3*Z,6*Z,.5,0,7);c.fill();c.restore();
    const hem=fb.map(v=>v[1]);trace(hem,1);edge.line(5);trace(hem,1);c.strokeStyle='#ffffff';c.lineWidth=2.8;c.stroke();
    // snowflakes sewn on
    for(const t of [.95,-.95,2.2,-2.2,3.14]){if(!seen(t))continue;const v=on(t,F+38,14.6,ln),w=Math.max(.4,Math.cos(X.wrap(t-X.tv)));c.strokeStyle='#dff4ff';c.lineWidth=1.5;for(let i=0;i<3;i++){const a=i*1.047+.5;c.beginPath();c.moveTo(v.x-Math.cos(a)*3.4*Z*w,v.y-Math.sin(a)*3.4*Z);c.lineTo(v.x+Math.cos(a)*3.4*Z*w,v.y+Math.sin(a)*3.4*Z);c.stroke();}}});
  // ice growing from her back
  add(dep(-13,0)-(fr>0?6:-9),()=>{for(const [b,h,x,w] of [[-9,58,-20,3.2],[9,60,-20,3.2],[0,68,-22,4],[-14,48,-22,2.6],[14,49,-22,2.6]])lock([ln-7,b*.6,F+36],[ln+x,b*1.3,F+h],w,C.ice,1,2);glow(pt(ln-14,0,F+50),18,.4+lit*.3);});
  // ---- long arms, blue hands ----
  for(const b of [-1,1]){const el=mix([ln+3,b*23,F+25],[ln,b*20,F+47],[ln+13,b*16,F+28]),hd=mix([ln+9,b*22,F+11+idle*b*.5],[ln+2,b*9,F+66],[ln+26,b*6,F+10]);add(dep(7,b*20)+(fr>0?4:-1)+raise*8+slam*13,()=>{const T=far(b)?C.far:C.fur;tube(flow([[ln,b*13,F+37,7],[...el,6.6],[...hd.map((v,i)=>el[i]+(v-el[i])*.75),6]],4),T,1.6);const dir=hd.map((v,i)=>v-el[i]),dl=Math.hypot(...dir)||1;
      const o=pt(...hd);puff(o,6.4*Z,C.skin[1],2.4);puff({x:o.x-1.8*Z,y:o.y-2*Z},2.4*Z,C.skin[2]);c.strokeStyle=OL;c.lineWidth=1.6;for(const k of [-2.6,.2,3]){c.beginPath();c.moveTo(o.x+k*Z,o.y+1.6*Z);c.lineTo(o.x+k*Z*1.1,o.y+5.6*Z);c.stroke();}
      const m=el.map((v,i)=>v+dir[i]*.5);for(const k of [-1.3,-.5,.4,1.2]){const s=[Math.cos(k)*5,Math.sin(k)*5,0];lock([m[0]+s[0]*.8,m[1]+s[1]*.8,m[2]+1],[m[0]+dir[0]/dl*5+s[0]*1.3,m[1]+dir[1]/dl*5+s[1]*1.3,m[2]+dir[2]/dl*5],2.6,T,0,1.7);}});}
  // ---- the cub that rides along ----
  add(dep(ln-2,-15)+(fr>0?7:12)-(sd>.6?6:0),()=>{const o=pt(ln-3,-15,F+48+Math.sin(now*2.4)*.6+lit*1.5),r=5.8*Z,P=face(o,r);for(const s of [-1,1])puff({x:o.x+s*r*.76,y:o.y-r*.72},2*Z,C.fur[1],1.9);puff({x:o.x,y:o.y+r*.86},r*.86,C.fur[1],2.2);puff(o,r,C.fur[1],2.4);puff({x:o.x-r*.36,y:o.y-r*.4},r*.36,'#fff');for(const s of [-1,1])puff({x:o.x+s*r*.7,y:o.y+r*1.1},1.9*Z,C.skin[1],1.6);
    if(!back){const f=P(0,.16);c.beginPath();c.ellipse(f.x,f.y,r*.68,r*.6,0,0,7);c.fillStyle=C.skin[2];c.fill();for(const b of [-.42,.42]){const e=P(b,.04);if(e.w<.1)continue;puff(e,1.3*Z,OL);puff({x:e.x-.5,y:e.y-.6},.5*Z,'#fff');}const m=P(0,.42);c.beginPath();c.ellipse(m.x,m.y,1.3*Z,(lit>.1?1.5:.7)*Z,0,0,7);c.fillStyle='#a02c50';c.fill();}
    for(const s of [-1,0,1])lock([ln-3,-15+s,F+53],[ln-4,-15+s*3,F+58],1.4,C.fur,0,1.4);});
  // ---- her head ----
  add(dep(ln+4,0)+(back?7:16)+raise*2,()=>{const hx=ln*1.15+3.6,hz=F+49+idle*.4-slam*2.4,o=pt(hx,0,hz),R=10*Z,P=face(o,R);
    const side=Math.abs(tn)>.2,braid=m=>{for(const b of [-1,1]){if(side&&!back&&(b===nr)!==(m===1))continue;const w=wv2(b);for(let i=0;i<5;i++){const v=pt(hx-3.4+i*.5,b*(12.6+i*.2)+w*i*.2,hz-3-i*4);c.beginPath();c.ellipse(v.x,v.y,(3.8-i*.25)*Z,2.9*Z,i%2?.4:-.4,0,7);edge(2.1);c.fillStyle=C.fur[i%2?1:2];c.fill();c.strokeStyle=C.fur[0];c.lineWidth=1.1;c.beginPath();c.moveTo(v.x-2*Z,v.y);c.lineTo(v.x+2*Z,v.y+.8);c.stroke();}const e=[hx-.8,b*13.4+w,hz-22.6];puff(pt(...e),2.4*Z,C.red[1],1.7);lock(e,[e[0],e[1]+w*.4,e[2]-7],2.1,C.ice,1,1.7);}},wv2=b=>Math.sin(now*1.5+b)*1.2;
    // ice standing up from her hair like a crown
    const ice=()=>{for(const [b,h,w] of [[-9,12,2.2],[9,12,2.2],[-5,17,2.7],[5,17,2.7],[0,21,3.3]])lock([hx-1,b*.8,hz+6],[hx-2,b*1.24,hz+h],w,C.ice,1,2);};
    glow(pt(hx,0,hz+14),17,.4+lit*.4);if(!back){ice();if(side)braid(0);}
    const L=[];for(let i=0;i<12;i++)L.push(i/12*6.2832+.26);for(const a of L){const ca=Math.cos(a),sa=Math.sin(a);c.beginPath();c.moveTo(o.x+Math.cos(a-.3)*R*.9,o.y+Math.sin(a-.3)*R*.9);c.lineTo(o.x+ca*R*1.32,o.y+sa*R*1.28);c.lineTo(o.x+Math.cos(a+.3)*R*.9,o.y+Math.sin(a+.3)*R*.9);c.closePath();edge(2.4);c.fillStyle=C.fur[1];c.fill();}puff(o,R*1.05,C.fur[1]);
    if(back){ice();c.strokeStyle=C.fur[0];c.lineWidth=1.5;for(const k of [-.5,0,.5]){c.beginPath();c.moveTo(o.x+k*R*.6,o.y-R*.5);c.quadraticCurveTo(o.x+k*R*1.4,o.y+R*.1,o.x+k*R,o.y+R*.7);c.stroke();}braid();return;}
    const f={x:o.x+tn*R*.26,y:o.y+R*.12};c.beginPath();c.ellipse(f.x-R*.3,f.y-R*.16,R*.48,R*.5,0,0,7);c.ellipse(f.x+R*.3,f.y-R*.16,R*.48,R*.5,0,0,7);c.ellipse(f.x,f.y+R*.28,R*.66,R*.5,0,0,7);edge(3);c.fillStyle=C.skin[1];c.fill();c.fillStyle=C.skin[2];c.beginPath();c.ellipse(f.x-R*.04,f.y+R*.42,R*.42,R*.26,0,0,7);c.fill();
    const n=P(0,.5);for(const b of [-nr,nr]){const e=P(b*.44,-.02);eye(e,n,3.3,e.w,C.eye,C.fur[1]);const q=P(b*.8,.36);c.fillStyle='rgba(255,120,160,.42)';c.beginPath();c.ellipse(q.x,q.y,1.8*Z,1.2*Z,0,0,7);c.fill();}
    const m=P(0,.62);c.beginPath();c.ellipse(m.x,m.y,3.6*Z,(1.1+lit*2.4)*Z,0,0,7);edge(1.6);c.fillStyle='#4a1838';c.fill();for(const b of [-.26,.26]){const v=P(b,.72);poly([{x:v.x-1.3*Z,y:v.y+1*Z},{x:v.x,y:v.y-3.2*Z},{x:v.x+1.3*Z,y:v.y+1*Z}],'#fff',1.4);}const s=P(0,.26);c.beginPath();c.ellipse(s.x,s.y,2.1*Z,1.5*Z,0,0,7);edge(1.4);c.fillStyle=C.skin[0];c.fill();
    braid(1);});
  add(95,()=>{dust(30,slam,'#e4f6ff');if(slam>.15)for(let i=0;i<9;i++){const a=i/9*6.283,ca=Math.cos(a),sa=Math.sin(a),k=5+slam*7;lock([ln+28+ca*k,sa*k*1.4,0],[ln+28+ca*(k+4),sa*(k*1.4+5),(9+i%3*5)*slam],2.6,C.ice,1,1.8);}for(let i=0;i<9;i++){const t=(now*.2+i*.31)%1,a=i*2.4+t*2,v=pt(Math.cos(a)*25,Math.sin(a)*25,64-t*62);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);puff(v,1.2+i%3*.4,'#ffffff');}c.globalAlpha=B3.ga;});
  done();c.restore();return F;}
BOSS3D.warlord.own=drawWarlord;BOSS3D.rustforeman.own=drawRustforeman;BOSS3D.orchidra.own=drawOrchidra;BOSS3D.frostmatron.own=drawFrostmatron;
Object.assign(B3_TOP,{warlord:84,rustforeman:76,orchidra:84,frostmatron:80});
Object.assign(BK_LIT,{warlord:160,rustforeman:170,orchidra:160,frostmatron:140});
