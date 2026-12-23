"use strict";
/* ================= how a boss falls (v2.3.670, owner request: "some of them just spin") =================
   The old death turned the whole picture on its side and faded it. Now every boss has a proper last moment, in about 2.8 s:
     1. it shudders and light in its own colour breaks out from inside
     2. it goes down: beasts and giants drop as their legs give way (the picture is not turned), birds fall out of the air,
        trees topple, sea beasts slip under the water, ghosts lift off the ground, frozen ones turn to ice
     3. it comes apart in pieces of its own picture: ash, rubble, ice, leaves, feathers, drops, or wisps drawn into its soul
     4. its light gathers above it and goes out in a small ring
   The picture is drawn once and then only moved, so it costs less than before. Looks only: the kill, the drops and the
   timing of everything else are untouched. The families and the sounds are in js/bossanim.js. */
const BF_DUR=2.8;
// what each one leaves: [how it comes apart, light, piece colour, bits]
const BF_KIND={
  ember:['ash','#ff9a3a','#ffd070','dot'],ice:['shatter','#a8ecff','#f0fcff','shard'],storm:['feather','#8fc8ff','#e8f4ff','feather'],
  leaf:['leaf','#b8f070','#7ab84a','leaf'],petal:['leaf','#ff9ae0','#ff8ac8','leaf'],straw:['leaf','#ffd860','#e8b848','leaf'],
  venom:['ash','#b8ff6a','#8ad04a','dot'],sand:['ash','#ffdf90','#d8b070','dot'],shadow:['wisp','#b88aff','#7a50c8','dot'],
  holy:['wisp','#fff0a8','#fff8d8','star'],mist:['wisp','#bfe8ff','#eaf6ff','dot'],water:['bubble','#9ae0ff','#dff6ff','drop'],
  stone:['rubble','#ffd8a0','#b0a090','dot'],magma:['rubble','#ff8a2a','#ffc040','dot'],gem:['rubble','#d8a0ff','#f0d8ff','shard'],
  iron:['rubble','#ffb050','#ffe0a0','dot'],bone:['rubble','#fff0a8','#fff8d8','star'],fur:['ash','#ffe2a0','#f0d0a0','dot'],wing:['feather','#ffe0a0','#f0dcb8','feather']};
const BF_OF={hopperchief:'fur',lupealpha:'fur',hornback:'fur',woolhorn:'fur',antlerking:'leaf',scarabqueen:'sand',dunetyrant:'sand',mirematriarch:'venom',
  frostmatron:'ice',rimeheart:'ice',hrimfang:'ice',cinderwyrm:'ember',ignarok:'magma',ashcolossus:'magma',warlord:'magma',thornmother:'petal',orchidra:'petal',
  bramblewarden:'leaf',glenkeeper:'leaf',gnarlroot:'leaf',gnarledelder:'leaf',grandscarecrow:'straw',harvestmatron:'straw',canyontyrant:'stone',geodecolossus:'gem',
  rustforeman:'iron',fallenpaladin:'bone',gloomking:'shadow',hollowking:'shadow',barrowqueen:'shadow',marshhag:'venom',mistmother:'mist',paleregent:'holy',astrael:'holy',
  skyclaw:'wing',voltaris:'storm',krakenmatron:'water',leviathan:'water',reefmatriarch:'water'};
const bfKind=(d,fam)=>BF_KIND[BF_OF[d.id]||{giant:'stone',ghost:'shadow',tree:'leaf',sea:'water',jelly:'water',bird:'wing'}[fam]||'fur'];
(function(){
if(typeof FXK==='undefined'||!FXK.b3Die||typeof drawBoss3d!=='function')return;
const e=t=>t<0?0:t>1?1:t,sm=t=>{t=e(t);return t*t*(3-2*t);},inn=t=>{t=e(t);return t*t;};
const cnv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
// the picture of the boss as it stood, a bright copy of it, and the pieces it will break into
function build(f){const d=f.d,k0=typeof BM_SCALE==='function'?BM_SCALE(d):1.4,K=B3_K(d)*k0,T=ctx.getTransform(),W=230*K,H=215*K;
  const s=Math.min(Math.max(.5,Math.hypot(T.a,T.b)),900/Math.max(W,H)),w=Math.ceil(W*s),h=Math.ceil(H*s),im=cnv(w,h),g=im.getContext('2d'),X=115*K,Y=160*K,main=ctx;
  g.setTransform(s,0,0,s,(X-f.x)*s,(Y-f.y)*s);g.lineJoin='round';g.lineCap='round';const fr=typeof FXR!=='undefined'?FXR.on:0;if(typeof FXR!=='undefined')FXR.on=0;ctx=g;
  try{g.translate(f.x,f.y);g.scale(k0,k0);g.translate(-f.x,-f.y);const pm=f.pm;pm._b3atk=null;drawBoss3d(pm,{x:f.x,y:f.y});}catch(er){}finally{ctx=main;if(typeof FXR!=='undefined')FXR.on=fr;}
  // where the body is: read from a small copy
  const n=48,sc=cnv(n,n),q=sc.getContext('2d',{willReadFrequently:true});q.drawImage(im,0,0,n,n);const D=q.getImageData(0,0,n,n).data,A=(x,y)=>D[(y*n+x)*4+3];let x0=n,x1=0,y0=n,y1=0;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(A(x,y)>110){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
  if(x1<x0)return null;x1++;y1++;
  const kind=bfKind(d,f.fam),mode=kind[0],hot=cnv(w,h),hg=hot.getContext('2d');hg.drawImage(im,0,0);hg.globalCompositeOperation='source-in';hg.fillStyle=kind[1];hg.fillRect(0,0,w,h);
  // pieces: a grid over the body; each piece is cut to a leaf, a flake or a broken stone
  const bx=x0/n*w,by=y0/n*h,bw=(x1-x0)/n*w,bh=(y1-y0)/n*h,cell=Math.max(bw,bh)/((typeof LITE!=='undefined'&&LITE)?9:15),nx=Math.ceil(bw/cell),ny=Math.ceil(bh/cell),cells=[],r=seeded((f.seed||1)+5);
  const fl=cnv(w,h),fg=fl.getContext('2d');fg.beginPath();
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const cx=bx+(i+.5)*cell,cy=by+(j+.5)*cell,a=A(Math.min(n-1,cx/w*n|0),Math.min(n-1,cy/h*n|0));const R=[r(),r(),r(),r()];if(a<60)continue;
    if(mode==='rubble'||mode==='shatter'){const m=mode==='shatter'?3:5;for(let k=0;k<m;k++){const an=k/m*6.283+R[0]*6,rr=cell*(mode==='shatter'?.62:.46+.14*((k*7)%3)/2),px=cx+Math.cos(an)*rr,py=cy+Math.sin(an)*rr;k?fg.lineTo(px,py):fg.moveTo(px,py);}fg.closePath();}
    else{const an=R[0]*3;fg.moveTo(cx+Math.cos(an)*cell*.56,cy+Math.sin(an)*cell*.56);fg.ellipse(cx,cy,cell*.56,cell*(mode==='leaf'||mode==='feather'?.28:.48),an,0,6.284);}
    cells.push({x:bx+i*cell,y:by+j*cell,u:i/nx,v:j/ny,R});}
  fg.fill();fg.globalCompositeOperation='source-in';fg.drawImage(im,0,0);
  return {im,hot,fl,s,X,Y,K,kind,mode,cells,cell,top:by/s-Y,bot:Math.max(2,(by+bh)/s-Y),half:bw/s/2,mid:(bx+bw/2)/s-X};}
// little bits in the air, by kind
function bit(shape,x,y,r,an,col,al){if(al<=0)return;ctx.fillStyle=rgba(col,al);ctx.beginPath();
  if(shape==='dot'||shape==='drop'){ctx.arc(x,y,r,0,7);if(shape==='drop'){ctx.strokeStyle=rgba(col,al);ctx.lineWidth=1.2;ctx.stroke();return;}ctx.fill();return;}
  const c=Math.cos(an),s=Math.sin(an),L=shape==='feather'?r*3.6:shape==='shard'?r*3:r*2.4,w=shape==='star'?r*.5:r*.9;
  if(shape==='star'){for(let i=0;i<8;i++){const q=i%2?w:L,b=i*.785;ctx.lineTo(x+Math.cos(b)*q,y+Math.sin(b)*q);}ctx.closePath();ctx.fill();return;}
  ctx.moveTo(x-c*L,y-s*L);ctx.quadraticCurveTo(x-s*w*1.6,y+c*w*1.6,x+c*L,y+s*L);ctx.quadraticCurveTo(x+s*w*1.6,y-c*w*1.6,x-c*L,y-s*L);ctx.fill();}
FXK.b3Die=(f)=>{if(f._bf===undefined){try{f._bf=build(f);}catch(er){f._bf=null;}}const B=f._bf;if(!B)return;
  const T=now-f.t0,x=f.x,y=f.y,F=f.face,fam=f.fam,K=B.K,u=K/1.6,[mode,light,piece,shape]=B.kind,ice=mode==='shatter',jelly=fam==='jelly',tall=-B.top;
  // ---- the timing of each family ----
  const land=fam==='tree'?1.05:.82,part=jelly?.55:ice?1.0:fam==='tree'?1.3:fam==='sea'?1.15:fam==='ghost'?.6:1.05,life=mode==='shatter'||jelly?.85:mode==='rubble'?.8:.75,spread=ice?.08:jelly?.05:mode==='rubble'?.45:.75;
  const ease=t=>{t=e(t);const k=t<.72?(t/.72)**2.2:1-Math.sin((t-.72)/.28*Math.PI)*.09;return k;};
  let ty=0,rot=0,sx=1,legs=1,body=1,sink=0;const shud=T<land?Math.sin(T*70)*1.6*u*Math.min(1,T/.12)*(T<.42?1:Math.max(0,1-(T-.42)/.2)):0;
  if(fam==='ghost'){ty=-sm(T/1.2)*16*u;}
  else if(jelly){const s=sm(T/.5);sx=1+s*.22;body=1+s*.16;ty=-s*6*u;}
  else if(fam==='sea'){sink=inn((T-.42)/1.5)*tall*.75;}
  else if(fam==='tree'){const g=ease((T-.4)/(land-.4+.18));rot=F*g*1.22;}
  else if(ice){const g=ease((T-.42)/.3);legs=1-g*.3;body=1-g*.03;}
  else{const g=ease((T-.42)/.52);legs=1-g*(fam==='giant'?.62:.72);body=1-g*(fam==='bird'?.2:.1);sx=1+g*.05;rot=F*g*.05;if(fam==='bird')ty=g*10*u;}
  // the picture is folded at the knees: the lower part shrinks, the upper part only comes down
  const cut=B.bot-(B.bot-B.top)*(fam==='bird'?.25:.34),Yv=v=>{const l=B.bot-cut;return v>=cut?B.bot-(B.bot-v)*legs:B.bot-l*legs-(cut-v)*body;};
  // ---- what is left on the ground ----
  if(T>land&&fam!=='ghost'&&!jelly&&fam!=='sea'){const q=(T-land)/.75;baDust(x+(fam==='tree'?F*tall*.5:0),y,q,58*u,mode==='shatter'?'#dff4ff':mode==='rubble'&&light==='#ff8a2a'?'#6a5048':'#b0a088');
    if(q<1){ctx.strokeStyle=rgba(light,(1-q)*.7);ctx.lineWidth=3.2*(1-q)+.6;ctx.beginPath();ctx.ellipse(x,y,(16+q*62)*u,(16+q*62)*.42*u,0,0,7);ctx.stroke();}
    if(!f._thud){f._thud=1;if(typeof shakeUntil!=='undefined'&&P&&Math.hypot(P.x-x,P.y-y)<500)shakeUntil=Math.max(shakeUntil,now+.16);}}
  if(fam==='sea'||jelly){for(let i=0;i<4;i++){const q=(T-.35-i*.28)/.95;if(q<=0||q>=1)continue;ctx.strokeStyle=rgba('#d8f4ff',(1-q)*.8);ctx.lineWidth=2.4*(1-q)+.6;ctx.beginPath();ctx.ellipse(x,y,(18+q*66)*u,(18+q*66)*.45*u,0,0,7);ctx.stroke();}}
  // ---- the body, whole or in pieces ----
  const s=B.s,first=T<part,glow=T<part?.62*Math.min(1,T/.35)*(.6+.4*Math.sin(T*26)):0,rnd2=seeded((f.seed||1)+9);
  const orbY=y-Math.max(46*u,tall*.62)-sm((T-1.2)/1)*14*u;
  ctx.save();if(sink>0){ctx.beginPath();ctx.rect(x-160*K,y-260*K,320*K,260*K+7*u);ctx.clip();}
  ctx.translate(x+shud,y+ty+sink);if(rot)ctx.rotate(rot);ctx.scale(sx,1);
  if(first){const draw=im=>{const W=im.width,cy=Math.round((cut+B.Y)*s);const t0=Yv(-B.Y),t1=Yv(cut);ctx.drawImage(im,0,0,W,cy,-B.X,t0,W/s,t1-t0+.6);ctx.drawImage(im,0,cy,W,im.height-cy,-B.X,t1,W/s,(im.height-cy)/s*legs);};
    draw(B.im);if(glow>.02||ice){ctx.globalAlpha=ice?Math.min(.6,.6*sm(T/.8)):glow*.55;if(!ice)ctx.globalCompositeOperation='lighter';draw(B.hot);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';}}
  else{const c=B.cell,cw=c/s,t=T-part;
    for(const p of B.cells){const [a,b,g2,h]=p.R;
      const ord=mode==='rubble'?(p.v*.75+a*.25):mode==='wisp'?((1-p.v)*.8+a*.2):mode==='bubble'?(p.v*.7+a*.3):mode==='shatter'||jelly?a:((F>0?p.u:1-p.u)*.45+p.v*.25+a*.3),st=ord*spread,q=(t-st)/life;
      const px=p.x/s-B.X,v0=p.y/s-B.Y,Y0=Yv(v0),Y1=Yv(v0+cw);if(q>=1)continue;
      if(q<=0){ctx.drawImage(B.im,p.x,p.y,c+1,c+1,px,Y0,cw+.8,Y1-Y0+.8);const near=1+q*life/.22;if(near>0){ctx.globalAlpha=near*.42;ctx.fillStyle=light;ctx.beginPath();ctx.arc(px+cw/2,(Y0+Y1)/2,cw*(.35+near*.35),0,7);ctx.fill();ctx.globalAlpha=1;}continue;}
      let X=px+cw/2,Y=(Y0+Y1)/2,sz=1,al=1,an=(a-.5)*q*5;const cx=X-B.mid,cyy=Y-(B.top+B.bot)/2;
      if(mode==='ash'){X+=(a-.5)*34*u*q+F*20*u*q;Y-=(26+b*52)*u*q;X+=Math.sin(q*6+h*6)*5*u;sz=1-q*.75;al=1-q*q;}
      else if(jelly||mode==='shatter'){const L=Math.hypot(cx,cyy)||1,v=(34+b*58)*u;X+=cx/L*v*(1-(1-q)**2);Y+=cyy/L*v*.7*(1-(1-q)**2)-24*u*q+74*u*q*q;sz=1-q*(jelly?.6:.35);al=1-inn((q-.45)/.55);an*=1.4;}
      else if(mode==='rubble'){const fall=Math.max(0,-Y)+(b*10-3)*u,k=Math.min(1,q/.55),hop=q>.55?Math.sin((q-.55)/.45*Math.PI)*4*u*g2:0;X+=(cx/(B.half||1)*18+(a-.5)*26)*u*(1-(1-k)**2);Y+=fall*k*k-hop;sz=1-q*.25;al=1-inn((q-.6)/.4);an=(a-.5)*3*k;}
      else if(mode==='wisp'){const k=q*q*(3-2*q),gx=0,gy=orbY-y-ty;const sw=Math.sin(q*Math.PI)*(20+b*26)*u*(a<.5?-1:1);X+=(gx-X)*k+sw;Y+=(gy-Y)*k;sz=1-q*.8;al=1-inn((q-.7)/.3);}
      else if(mode==='bubble'){Y-=(30+b*50)*u*q;X+=Math.sin(q*8+h*6)*6*u+(a-.5)*30*u*q;sz=1-q*.6;al=1-q;}
      else{X+=(a-.5)*96*u*q+Math.sin(q*7+h*6)*9*u;Y+=-34*u*Math.sin(Math.min(1,q*1.5)*Math.PI*.5)*(1-q)+Math.max(0,-Y)*.7*q*q;sz=1-q*.3;al=1-inn((q-.55)/.45);an=Math.sin(q*6+h*6)*1.1;}
      const w=cw*1.12*sz;ctx.globalAlpha=Math.max(0,al);ctx.save();ctx.translate(X,Y);ctx.rotate(an);const m=c*.06;ctx.drawImage(B.fl,p.x-m,p.y-m,c+2*m,c+2*m,-w/2,-w/2,w,w);
      if(q<.3&&mode!=='rubble'){ctx.globalAlpha=(1-q/.3)*.5;ctx.fillStyle=light;ctx.beginPath();ctx.arc(0,0,w*.3,0,7);ctx.fill();}ctx.restore();}
    ctx.globalAlpha=1;}
  ctx.restore();
  // ---- light breaking out while it shudders ----
  if(T<land&&T>.08){const q=(T-.08)/(land-.08),cy=y-tall*.45,o=Math.sin(q*Math.PI);ctx.save();ctx.globalCompositeOperation='lighter';
    for(let i=0;i<7;i++){const an=i/7*6.283+(f.seed||0)*.7+rnd2()*.4,L=(tall*.55+rnd2()*26*u)*(.4+q*.7),w=.05+rnd2()*.05,g=ctx.createLinearGradient(x,cy,x+Math.cos(an)*L,cy+Math.sin(an)*L);g.addColorStop(0,rgba(light,.5*o));g.addColorStop(1,rgba(light,0));ctx.fillStyle=g;
      ctx.beginPath();ctx.moveTo(x,cy);ctx.lineTo(x+Math.cos(an-w)*L,cy+Math.sin(an-w)*L);ctx.lineTo(x+Math.cos(an+w)*L,cy+Math.sin(an+w)*L);ctx.closePath();ctx.fill();}ctx.restore();}
  // ---- bits in the air, in its own kind ----
  if(T>part-.15){const n=(typeof LITE!=='undefined'&&LITE)?8:18;for(let i=0;i<n;i++){const a=rnd2(),b=rnd2(),c=rnd2(),q=(T-part+.1-a*.7)/(.8+b*.5);if(q<=0||q>=1)continue;
      const up=mode==='leaf'||mode==='feather'?-(46*u*Math.sin(q*Math.PI*.6))+30*u*q*q:-q*(40+b*58)*u,X=x+(fam==='tree'?F*tall*.4:0)+(c-.5)*2*B.half*(.7+q*.5)+Math.sin(q*6+i)*6*u,Y=y-tall*(fam==='tree'?.1:.22)*(1+b)+up;
      bit(shape,X,Y,(1.5+c*1.4)*Math.sqrt(u)*(1-q*.4),q*4+i,i%3?piece:light,Math.sin(Math.min(1,q*1.2+.1)*Math.PI)*.95);}}
  // ---- the soul: gathers, then goes out in a ring ----
  {const g0=part+.25,pop=2.3,cx=x+(fam==='tree'?F*tall*.35:0);if(T>g0&&T<pop+.12){const q=sm((T-g0)/(pop-g0)),R=(5+q*8)*u*(T>pop?1+(T-pop)*4:1),al=Math.min(1,q*1.6),g=ctx.createRadialGradient(cx,orbY,0,cx,orbY,R*2.6);
      g.addColorStop(0,rgba('#ffffff',.95*al));g.addColorStop(.28,rgba(light,.85*al));g.addColorStop(1,rgba(light,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,orbY,R*2.6,0,7);ctx.fill();}
    if(T>pop){const q=(T-pop)/(BF_DUR-pop),o=1-q;ctx.strokeStyle=rgba(light,o);ctx.lineWidth=3*o+.5;ctx.beginPath();ctx.arc(cx,orbY,(8+(1-(1-q)**2)*44)*u,0,7);ctx.stroke();
      for(let i=0;i<10;i++){const an=i*.628+.3,d=(8+(1-(1-q)**2)*(38+i%3*12))*u;bit('star',cx+Math.cos(an)*d,orbY+Math.sin(an)*d+q*q*10*u,2.6*Math.sqrt(u)*o+.4,0,i%2?'#ffffff':light,o);}}}
};
// the new scene lasts a little longer; a chime as the soul goes out
{const _km=killMob;killMob=function(m){const n0=fx.length,r=_km.apply(this,arguments);
  try{for(let i=n0;i<fx.length;i++){const f=fx[i];if(!f||f.k!=='b3Die')continue;f.dur=BF_DUR;const pit=[523,659,784,1047];
    if(typeof fxSnd==='function'&&P&&Math.hypot(P.x-f.x,P.y-f.y)<700)fxSnd(t0=>pit.forEach((q,j)=>tone({type:'sine',f:q,dur:.9,vol:.06,t:t0+2.25+j*.05,send:true})));}}catch(e){}
  return r;};}
})();
