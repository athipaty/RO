"use strict";
/* ================= the refine, drawn properly (v2.3.677, user request: "make the refine animation prettier", and others see the same) =================
   One scene, two sizes: the full screen for the hero refining (js/gearfx.js) and for everybody else nearby
   a mini one over that hero's head, with the sounds (rsDrawAt; owner: "the sound and a mini animation on the hero is enough"):
   only the piece, the hammer and sparks, no anvil and no rays.
   The piece lies on the anvil and the hammer really lands on it; every strike heats it from orange to white; on a success
   it lifts off and cools into its own colours under soft light, on a failure it cracks, goes dull and smokes.
   Looks only: the roll, the timing and the sounds are js/refineshow.js as before. */
const RSC={art:new Map(),glow:{},ray:{},tmp:null};
const rscGlow=c=>RSC.glow[c]||(RSC.glow[c]=fzxGlow(c));
const RSC_N=280; // wide enough for a long blade turned flat
const rscCv=(n=RSC_N)=>{const c=document.createElement('canvas');c.width=c.height=n;return c;};
const rscTint=(src,fill)=>{const c=rscCv(),g=c.getContext('2d');g.drawImage(src,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=fill(g);g.fillRect(0,0,RSC_N,RSC_N);return c;};
// one beam of light with soft edges, turned round for the rays
function rscRay(col){if(RSC.ray[col])return RSC.ray[col];const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');
  for(let y=0;y<64;y++){const v=Math.abs(y-31.5)/32,gr=g.createLinearGradient(0,0,256,0);for(let i=0;i<=8;i++){const u=i/8,w=.12+.88*u,a=Math.max(0,1-v/w);gr.addColorStop(u,rgba(col,a*a*Math.min(1,u*5)*(1-u)*(1-u)*1.2>1?1:a*a*Math.min(1,u*5)*(1-u)*(1-u)*1.2));}g.fillStyle=gr;g.fillRect(0,y,256,1);}
  return RSC.ray[col]=c;}
/* the item's pictures, made once: as it is, lying on the anvil (a long thing is turned flat, whatever way its icon points),
   glowing hot, and dull with cracks that stay inside its shape */
function rscArt(id){let a=RSC.art.get(id);if(a)return a;const pic=fzxPic(id),d=pic.getContext('2d',{willReadFrequently:true}).getImageData(0,0,192,192).data;
  let n=0,mx=0,my=0,xx=0,yy=0,xy=0;for(let y=0;y<192;y+=3)for(let x=0;x<192;x+=3)if(d[(y*192+x)*4+3]>90){n++;mx+=x;my+=y;xx+=x*x;yy+=y*y;xy+=x*y;}
  let an=0;if(n){mx/=n;my/=n;xx=xx/n-mx*mx;yy=yy/n-my*my;xy=xy/n-mx*my;const h=(xx+yy)/2,q=Math.hypot((xx-yy)/2,xy);if(h+q>4*(h-q))an=-.5*Math.atan2(2*xy,xx-yy);}else mx=my=96;
  const lay=rscCv(),g=lay.getContext('2d',{willReadFrequently:true});g.translate(RSC_N/2,RSC_N/2);g.rotate(an);g.translate(-mx,-my);g.drawImage(pic,0,0);
  const N=RSC_N,p=g.getImageData(0,0,N,N).data;let y0=N,y1=0;for(let y=0;y<N;y++)for(let x=0;x<N;x+=2)if(p[(y*N+x)*4+3]>90){if(y>y1)y1=y;if(y<y0&&Math.abs(x-N/2)<16)y0=y;}if(y1<=y0){y0=N/2-76;y1=N/2+76;} // y0: where the hammer lands, y1: what it lies on
  const hot=rscTint(lay,g=>{const r=g.createRadialGradient(140,140,4,140,140,120);r.addColorStop(0,'#fff0b8');r.addColorStop(.4,'#ff9a30');r.addColorStop(1,'#d8360c');return r;}),grey=rscTint(lay,()=>'rgba(58,62,76,.6)'),crack=rscCv();
  {const k=crack.getContext('2d');k.translate(44,44);k.lineJoin=k.lineCap='round';for(const [w,c] of [[6,'#0b0c12'],[2,'#aebfe4']]){k.lineWidth=w;k.strokeStyle=c;for(const L of [[[84,20],[92,58],[80,84],[97,100],[86,122],[96,172]],[[97,100],[118,92],[132,104],[150,96]],[[80,84],[60,92],[48,82]]]){k.beginPath();L.forEach((q,i)=>i?k.lineTo(...q):k.moveTo(...q));k.stroke();}}
    k.setTransform(1,0,0,1,0,0);k.globalCompositeOperation='destination-in';k.drawImage(lay,0,0);}
  a={pic,lay,hot,grey,crack,an,top:(y0-N/2)*.62,bot:(y1-N/2)*.62};if(RSC.art.size>=16)RSC.art.delete(RSC.art.keys().next().value);RSC.art.set(id,a);return a;}
// ---- the forge: anvil (its face at 0,0) and hammer (its head lands at 0,0 when an is 0) ----
function rscAnvil(g,heat){g.save();g.lineJoin='round';g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.ellipse(4,98,104,13,0,0,7);g.fill();g.lineWidth=3;g.strokeStyle='#100b10';
  let b=g.createLinearGradient(0,8,0,98);b.addColorStop(0,'#565c70');b.addColorStop(.42,'#343849');b.addColorStop(1,'#1c1e2a');g.fillStyle=b;
  g.beginPath();g.moveTo(-92,-2);g.lineTo(70,-2);g.quadraticCurveTo(112,0,134,14);g.quadraticCurveTo(98,30,58,34);g.quadraticCurveTo(32,42,33,58);g.quadraticCurveTo(36,72,70,80);g.lineTo(74,98);g.lineTo(-74,98);g.lineTo(-70,80);g.quadraticCurveTo(-36,72,-33,58);g.quadraticCurveTo(-32,42,-58,34);g.lineTo(-92,28);g.closePath();g.fill();g.stroke();
  // the polished face, the step under it, and light on the foot
  b=g.createLinearGradient(-92,0,134,0);b.addColorStop(0,'#8d95a9');b.addColorStop(.45,'#d5dbe8');b.addColorStop(1,'#7c8498');g.fillStyle=b;g.beginPath();g.moveTo(-90,0);g.lineTo(70,0);g.quadraticCurveTo(108,2,128,13);g.quadraticCurveTo(92,11,66,11);g.lineTo(-90,11);g.closePath();g.fill();
  g.fillStyle='rgba(255,255,255,.5)';g.fillRect(-88,1,154,2);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(-90,11,150,3);g.fillStyle='rgba(190,204,236,.22)';g.fillRect(-68,81,136,3);
  if(heat>0){g.globalCompositeOperation='lighter';const h=g.createRadialGradient(0,4,4,0,4,96);h.addColorStop(0,rgba('#ffb050',.85*heat));h.addColorStop(.5,rgba('#ff6a18',.4*heat));h.addColorStop(1,rgba('#ff4a08',0));g.fillStyle=h;g.beginPath();g.ellipse(0,6,94,17,0,0,7);g.fill();}
  g.restore();}
function rscHammer(g,an,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(128,-34);g.rotate(an);g.lineJoin='round';g.lineWidth=3;g.strokeStyle='#100b10';
  let m=g.createLinearGradient(0,-7,0,7);m.addColorStop(0,'#b5793f');m.addColorStop(1,'#6b3d1c');g.fillStyle=m;g.beginPath();g.roundRect(-112,-7,146,14,6);g.fill();g.stroke();
  g.fillStyle='#43261a';g.beginPath();g.roundRect(-14,-8,44,16,5);g.fill();g.stroke();g.strokeStyle='#8a5a38';g.lineWidth=2;for(let x=-6;x<26;x+=9){g.beginPath();g.moveTo(x,-6);g.lineTo(x+5,6);g.stroke();}
  g.strokeStyle='#100b10';g.lineWidth=3;m=g.createLinearGradient(-152,0,-104,0);m.addColorStop(0,'#737b8e');m.addColorStop(.3,'#edf1f8');m.addColorStop(.62,'#a3abbd');m.addColorStop(1,'#525a6c');g.fillStyle=m;
  g.beginPath();g.moveTo(-146,-24);g.lineTo(-110,-24);g.lineTo(-104,-34);g.lineTo(-152,-34);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(-146,24);g.lineTo(-110,24);g.lineTo(-104,34);g.lineTo(-152,34);g.closePath();g.fill();g.stroke();g.beginPath();g.roundRect(-147,-25,38,50,3);g.fill();g.stroke();
  m=g.createLinearGradient(-147,0,-109,0);m.addColorStop(0,'#a8741c');m.addColorStop(.35,'#ffe79a');m.addColorStop(1,'#b8801f');g.fillStyle=m;g.fillRect(-146,-8,36,16);g.lineWidth=2;g.strokeRect(-147,-8,38,16);g.restore();}
const RSC_ST=RS_STRIKES.map((_,i)=>gfBits(16+i*8,11+i*7)),RSC_EM=gfBits(22,91),RSC_BIT=gfBits(64,37);
/* one frame, the anvil's face at 0,0. s: the refine · t: seconds since it began · u: seconds since the answer (null: not yet) ·
   o.small: the mini one over another hero (no anvil, no rays, few sparks) */
function rscScene(g,s,t,u,o){const A=rscArt(s.id),still=REDUCED_MOTION.matches,small=!!o.small,gold='#ffcf4a',L={hot:rscGlow('#ff8a30'),gold:rscGlow(gold),cold:rscGlow('#7f8cab'),white:rscGlow('#ffffff')};
  let n=0,last=null;for(const v of RS_STRIKES)if(t>=v){n++;last=v;}const since=last==null?9:t-last,out=u!=null,ok=out&&s.ok,bad=out&&!s.ok;
  const hold=!out&&s.hold&&t>=RS_HOLD0?Math.min(1,(t-RS_HOLD0)/Math.max(.1,s.reveal-RS_HOLD0)):0,heat=bad?Math.max(0,.9-u*1.8):ok?Math.max(0,1-u*1.6):Math.min(1,.12+n*.27+hold*.1),mid=(A.top-A.bot)/2,sq=since<.1&&!still?1-.12*(1-since/.1):1; // the middle of the piece as it lies
  const jolt=still||since>.16?0:Math.sin(since*70)*(1-since/.16)*(2+n),B=(im,x,y,w,a)=>gfBlob(g,im,x,y,w,a);g.save();g.translate(0,jolt);
  // ---- behind the anvil: the heat of the forge, embers going up, the rays of a success ----
  const lift=ok?Math.min(1,u/.42):0,py=mid-(still?1:1-Math.pow(1-lift,3))*(small?14:62)*(ok?1:0)+(ok&&!still?Math.sin(u*2.2)*3*lift:0);
  g.globalCompositeOperation='lighter';if(!small)B(L.hot,0,20,190+heat*40,bad?.1*heat:.16+heat*.22);else if(!bad)B(L.hot,0,0,90,.12+heat*.3);
  if(ok){const k=Math.min(1,u*3.2)*(small?Math.max(0,1-Math.max(0,u-.6)):1),big=s.big;if(!small)for(const [c,m,sp,l,a] of big?[['#ffb52e',12,.16,300,.62],['#fff0bd',9,-.11,215,.5]]:[['#ffb52e',9,.14,215,.48],['#fff0bd',6,-.1,150,.32]]){const im=rscRay(c);for(let i=0;i<m;i++){g.save();g.translate(0,py);g.rotate(i*6.283/m+(still?0:u*sp)+(i%2)*.1);const q=l*(i%2?1:.76)*(.5+.5*k);g.globalAlpha=a*k;g.drawImage(im,0,-q*.17,q,q*.34);g.restore();}}
    B(L.gold,0,py,(big?150:118)*(small?.75:1),.62*k);}
  if(!bad){g.fillStyle='#ffb060';for(const e of small?RSC_EM.slice(0,8):RSC_EM){const q=(t*(.22+e.v*.26)+e.o)%1,x=Math.cos(e.a)*(40+e.s*80);let ex=x+Math.sin(t*2+e.a)*9,ey=-q*(small?120:230);if(hold){const h=hold*hold*.75;ex*=1-h;ey+=(mid-ey)*h;}gfStar(g,ex,ey,2+e.s*2.6,Math.sin(q*3.14)*(.25+heat*.6));}}
  g.globalCompositeOperation='source-over';g.globalAlpha=1;if(!small)rscAnvil(g,heat);
  // ---- the piece ----
  const W=RSC_N*.62,shk=still?0:hold*3.2,sx=hold?(Math.random()-.5)*shk:bad&&u<.25&&!still?Math.sin(u*90)*5*(1-u/.25):0,img=(im,a)=>{if(a>0){g.globalAlpha=Math.min(1,a);g.drawImage(im,-W/2,-W/2,W,W);}};
  if(ok){const z=still?1.1:1+.12*lift+(u<.3?.16*Math.sin(u/.3*3.14):0);g.save();g.translate(0,py);g.scale(z,z);
    // it turns back to the way its icon stands while it rises
    g.save();g.rotate(-A.an*(still?1:1-Math.pow(1-lift,3)));img(A.lay,1);g.globalCompositeOperation='lighter';img(A.hot,heat*.9);
    if(!small&&!still&&u>.4&&u<1.05){const c=RSC.tmp||(RSC.tmp=rscCv()),k=c.getContext('2d'),x=-20+(u-.4)/.65*320;k.globalCompositeOperation='copy';k.drawImage(A.lay,0,0);k.globalCompositeOperation='source-in';const r=k.createLinearGradient(x-34,0,x+34,24);r.addColorStop(0,'rgba(255,255,255,0)');r.addColorStop(.5,'rgba(255,255,255,.95)');r.addColorStop(1,'rgba(255,255,255,0)');k.fillStyle=r;k.fillRect(0,0,RSC_N,RSC_N);img(c,.85);}
    g.restore();g.restore();
  }else{g.save();g.translate(sx,-A.bot*sq);g.scale(2-sq,sq);
    if(bad){img(A.lay,1);img(A.grey,Math.min(1,u*2.4));g.globalCompositeOperation='lighter';img(A.hot,heat*.8);g.globalCompositeOperation='source-over';img(A.crack,Math.min(1,u*9));}
    else{img(A.lay,1);const fl=hold&&!still?.1*Math.sin(t*(14+hold*30)):0;img(A.hot,n?heat*.7+fl:0);g.globalCompositeOperation='lighter';img(A.hot,n?heat*.22+fl+(since<.2?.45*(1-since/.2):0):0);}
    g.restore();}
  // ---- over the piece: light, sparks, the ring ----
  g.globalCompositeOperation='lighter';
  if(!out){B(L.gold,0,mid,70+hold*34,(n*.09)+hold*.3);if(hold)B(L.white,0,mid,16+hold*40,hold*hold*.6);
    if(last!=null){const y=A.top-A.bot;if(since<.16){const q=1-since/.16;B(L.white,0,y,34+n*7,q);if(!small){g.globalAlpha=q;g.drawImage(L.hot,-120,y-13,240,26);}}
      const life=.62;if(since<life){const q=since;g.lineCap='round';for(const b of small?RSC_ST[n-1].slice(0,12):RSC_ST[n-1]){const an=-3.14*(.03+.94*b.v),v=150+b.s*(150+n*45),f=1.6*q-1.1*q*q,p=Math.max(0,q-.045),f0=1.6*p-1.1*p*p,a=1-q/life;
        g.globalAlpha=a;g.strokeStyle=b.o<.35?'#fff6da':b.o<.75?'#ffc050':'#ff8420';g.lineWidth=(1.4+b.s*1.8)*(.4+.6*a);g.beginPath();g.moveTo(Math.cos(an)*v*f0,y+Math.sin(an)*v*f0+300*p*p);g.lineTo(Math.cos(an)*v*f,y+Math.sin(an)*v*f+300*q*q);g.stroke();}}}
  }else if(ok){const big=s.big,k=small?.62:1;g.strokeStyle='#ffe39a';for(const d of big&&!small?[0,.16]:[0]){const q=(u-d)/.55;if(q>0&&q<1){const e=1-(1-q)*(1-q);gfHoop(g,0,py,(30+e*(big?190:135))*k,5*(1-q)+.6,.85*(1-q));}}
    const life=big?1.5:1.1;for(const b of small?RSC_BIT.slice(0,big?26:16):big?RSC_BIT:RSC_BIT.slice(0,36)){const q=u/life-b.o*.1;if(q<=0||q>=1)continue;const d=(60+b.v*(big?210:140))*k*(1-Math.pow(1-q,3));g.fillStyle=b.s<.35?'#ffffff':'#ffd76a';gfStar(g,Math.cos(b.a)*d,py+Math.sin(b.a)*d+80*k*q*q,(3.5+b.s*6)*(1-q*.6),1-q);}
    if(big&&!small){g.fillStyle='#ffe9a8';for(const e of RSC_EM){const q=(u*.32+e.o)%1;gfStar(g,Math.cos(e.a)*(50+e.v*120),-230+q*250,2.5+e.s*4,Math.sin(q*3.14)*.85*Math.min(1,u*2));}}
    if(u<.28&&!still)B(L.white,0,py,(80+u*(big?520:340))*k,1-u/.28);
  }else{g.globalCompositeOperation='source-over';if(u<.9)for(const b of RSC_BIT.slice(0,small?8:14)){const an=-3.14*(.08+.84*b.v),v=70+b.s*110,x=Math.cos(an)*v*u,y=mid+Math.sin(an)*v*u+230*u*u;if(y>96)continue;g.globalAlpha=1-u/.9;g.save();g.translate(x,y);g.rotate(b.a+u*8);g.fillStyle=b.o<.5?'#a4aec8':'#5d667d';g.beginPath();g.moveTo(0,-4-b.s*3);g.lineTo(4,3);g.lineTo(-4,2);g.closePath();g.fill();g.restore();}
    // smoke curling up from it
    for(const b of RSC_BIT.slice(20,small?25:31)){const q=(u*.55-b.o*.35);if(q<=0||q>=1)continue;B(L.cold,Math.cos(b.a)*26+Math.sin(q*5+b.a)*12,mid-q*120,12+q*30,.3*Math.sin(q*3.14));}}
  // ---- the hammer: a slow lift, a fast fall, a small bounce; it draws back for the held breath ----
  g.globalCompositeOperation='source-over';if(!out){const nx=n<3?RS_STRIKES[n]-t:9,f=Math.max(0,1-nx/.12),r=last==null?1:Math.min(1,Math.max(0,(since-.05)/.27)),up=1-(1-r)*(1-r),an=still?.5:.95*(nx<.12?1-f*f:up),back=n===3?Math.min(1,Math.max(0,(since-.12)/.3)):0,rise=Math.min(1,t/.16);
    g.save();g.translate(back*46,(A.top-A.bot)*sq+3-back*16);
    if(!still&&nx<.12)for(let i=1;i<4;i++)rscHammer(g,Math.min(.95,an+i*.13*f),.16-i*.035);
    rscHammer(g,an,rise*(1-back));g.restore();}
  g.restore();g.globalAlpha=1;g.globalCompositeOperation='source-over';}
// ---- other heroes: the mini one over the head of the hero refining ----
{const _da=rsDrawAt;rsDrawAt=function(s,PX,PY,other){if(!other||window.GEARFX_OFF)return _da.apply(this,arguments);rsTiming(s);const t=now-s.t0;if(t<0||t>s.end)return;
  at(PX,PY,()=>{const k=Math.min(1,t/.18,Math.max(0,(s.end-t)/.3));if(k<=.02)return;ctx.save();ctx.translate(PX,PY-84);ctx.scale(.32*k,.32*k);rscScene(ctx,s,t,t>=s.reveal?t-s.reveal:null,{small:true});ctx.restore();});};}
