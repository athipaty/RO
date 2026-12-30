"use strict";
/* ================= the ground of the two towns, prettier and quicker to make (v2.3.806, owner request) =================
   Making Hearthvale's or Aurelmark's ground took most of the wait on entering: a flat map as large as the region was
   painted, eight more layers were laid over it (most of them covered by the next), and all of it was then turned into the
   diamond view. Now it is painted once, straight into the picture the game draws from:
   1. grass in soft patches of sun and shade, with one small tile of blades over it;
   2. paving with rounded edges, kerb stones, a border inside it, and rings round the fountain;
   3. ponds that go from sand over turquoise to deep blue;
   4. flowers and low bushes along the fronts of the buildings, on the flower rows and here and there on the lawns.
   All of it is in that one picture, so a frame costs what it did. Look only: the tiles, the walls and where people stand
   are untouched. window.TOWN_OLDART = true brings the old ground back (comparing). */
const twOn=z=>!!(z&&z.D&&z.D.theme==='town'&&z.t&&!window.TOWN_OLDART);
const twPal=cap=>cap?{st:['#d8d2c4','#cfc8b8','#e2dccf','#c5beb0','#d3cbc9','#c9ccce','#ddd4c0'],mortar:'#9b9385',kerb:['#7f7869','#b9b1a0','#d6cfbf'],band:'#a39a8a',star:['#9aa3bd','#cfb47c'],sw:[24,40],rh:16,
    grass:[[70,128,66],[104,164,78],[146,190,92]]}:
  {st:['#e2cfa4','#d8c295','#ead9b4','#cfb88b','#dcc9a0','#d9b996','#cbb794'],mortar:'#a08a62',kerb:['#86734f','#bfa980','#dccaa2'],band:'#b98f63',star:['#c58d6c','#dcb566'],sw:[15,27],rh:16,
    grass:[[72,134,62],[108,172,74],[156,198,88]]};

/* ---- outlines: tiles become a soft field, and lines of equal height in it become rounded edges ---- */
const TW_S=4,TW_PAD=3; // four steps to a tile, three spare steps outside the map
function twField(z,is,salt,wob){const S=TW_S,A=TW_PAD,gw=z.w*S+A*2,gh=z.h*S+A*2,W=z.w,H=z.h;let f=new Float32Array(gw*gh);
  const on=new Uint8Array(W*H);for(let i=0;i<W*H;i++)on[i]=is(z.t[i],i)?1:0;
  const cl=(v,m)=>v<0?0:v>m?m:v;for(let y=0;y<gh;y++){const ty=cl(Math.floor((y-A)/S),H-1)*W;for(let x=0;x<gw;x++)f[y*gw+x]=on[ty+cl(Math.floor((x-A)/S),W-1)];}
  const t=new Float32Array(gw*gh);
  for(let k=0;k<2;k++){for(let y=0;y<gh;y++){const o=y*gw;for(let x=0;x<gw;x++){const a=x<2?0:x-2,b=x<1?0:x-1,c=x>gw-2?gw-1:x+1,d=x>gw-3?gw-1:x+2;t[o+x]=(f[o+a]+f[o+b]+f[o+x]+f[o+c]+f[o+d])*.2;}}
    for(let y=0;y<gh;y++){const a=(y<2?0:y-2)*gw,b=(y<1?0:y-1)*gw,o=y*gw,c=(y>gh-2?gh-1:y+1)*gw,d=(y>gh-3?gh-1:y+2)*gw;for(let x=0;x<gw;x++)f[o+x]=(t[a+x]+t[b+x]+t[o+x]+t[c+x]+t[d+x])*.2;}}
  if(wob)for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const v=f[y*gw+x];if(v>.05&&v<.95)f[y*gw+x]=v+(lwNoise(x/5,y/5,salt)-.5)*wob;}
  return {f,gw,gh};}
// closed loops where the field passes lv, in map pixels
const TW_CASE=[[],[3,0],[0,1],[3,1],[1,2],[3,0,1,2],[0,2],[3,2],[2,3],[2,0],[0,1,2,3],[2,1],[1,3],[1,0],[0,3],[]]; // sides: 0 top, 1 right, 2 bottom, 3 left
function twLoops(F,lv){const {f,gw,gh}=F,next=new Map(),pt=new Map(),u=TILE/TW_S,at=(x,y)=>x<1||y<1||x>=gw-1||y>=gh-1?0:f[y*gw+x];
  const edge=(x,y,s)=>{const vx=s===1?x+1:x,hy=s===2?y+1:y,ver=s===1||s===3,id=((ver?y:hy)*gw+(ver?vx:x))*2+(ver?1:0);
    if(!pt.has(id)){const ax=ver?vx:x,ay=ver?y:hy,a=at(ax,ay),b=ver?at(ax,ay+1):at(ax+1,ay),k=(lv-a)/(b-a||1);pt.set(id,[(ax+(ver?0:k)-TW_PAD+.5)*u,(ay+(ver?k:0)-TW_PAD+.5)*u]);}return id;};
  for(let y=0;y<gh-1;y++)for(let x=0;x<gw-1;x++){const c=(at(x,y)>lv?1:0)|(at(x+1,y)>lv?2:0)|(at(x+1,y+1)>lv?4:0)|(at(x,y+1)>lv?8:0);if(c===0||c===15)continue;
    const l=TW_CASE[c];for(let k=0;k<l.length;k+=2)next.set(edge(x,y,l[k]),edge(x,y,l[k+1]));}
  const out=[];while(next.size){const s=next.keys().next().value,l=[];let e=s;while(next.has(e)){const n=next.get(e);next.delete(e);l.push(pt.get(e));e=n;}if(l.length>5)out.push(l);}
  return out;}
// through the middles of the steps, so the edge has no corners
function twPath(loops){const p=new Path2D();for(const l of loops){const n=l.length,m=i=>{const a=l[i%n],b=l[(i+1)%n];return [(a[0]+b[0])/2,(a[1]+b[1])/2];};
    const s=m(0);p.moveTo(s[0],s[1]);for(let i=1;i<=n;i++){const q=l[i%n],e=m(i);p.quadraticCurveTo(q[0],q[1],e[0],e[1]);}p.closePath();}
  return p;}

/* ---- the two small tiles that repeat: blades of grass, paving stones ---- */
function twGrassTile(){const S=224,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),R=seeded(66);g.lineCap='round';
  for(const [col,n,len,w] of [['rgba(38,92,40,.2)',300,6,1.5],['rgba(214,240,132,.22)',250,6,1.3],['rgba(38,92,40,.24)',90,9,1.6]]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();
    for(let i=0;i<n;i++){const x=R()*S,y=R()*S,a=-2.36+(R()-.5)*1.1,l=len*(.6+R()*.7),dx=Math.cos(a)*l,dy=Math.sin(a)*l; // (up on the screen is up and left on the map)
      for(const ox of x<12?[0,S]:x>S-12?[0,-S]:[0])for(const oy of y<12?[0,S]:y>S-12?[0,-S]:[0]){g.moveTo(x+ox,y+oy);g.lineTo(x+ox+dx,y+oy+dy);}}
    g.stroke();}
  g.fillStyle='rgba(56,120,50,.3)';for(let i=0;i<46;i++){const x=5+R()*(S-10),y=5+R()*(S-10);for(let k=0;k<3;k++){g.beginPath();g.arc(x+Math.cos(k*2.1)*1.8,y+Math.sin(k*2.1)*1.8,1.6,0,7);g.fill();}}
  return c;}
function twStone(g,x,y,w,h,r,col,R){g.fillStyle=col;g.beginPath();g.roundRect(x,y,w,h,r);g.fill();
  g.fillStyle='rgba(255,252,236,.3)';g.fillRect(x+r*.7,y+.8,w-r*1.4,1.6);g.fillRect(x+.8,y+r*.7,1.4,h-r*1.4);g.fillStyle='rgba(70,50,25,.17)';g.fillRect(x+r*.7,y+h-2,w-r*1.4,1.8);g.fillRect(x+w-1.9,y+r*.7,1.7,h-r*1.4);
  if(R()<.22){g.fillStyle=R()<.5?'rgba(255,250,230,.16)':'rgba(90,65,35,.1)';g.beginPath();g.ellipse(x+w*(.3+R()*.4),y+h*(.35+R()*.3),w*.26,h*.24,0,0,7);g.fill();}}
function twPaveTile(pal,seed){const S=256,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),R=seeded(seed);g.fillStyle=pal.mortar;g.fillRect(0,0,S,S);
  const [a,b]=pal.sw;for(let row=0;row<S/pal.rh;row++){const ws=[];let sum=0;while(sum<S-a*.6){const w=a+R()*(b-a);ws.push(w);sum+=w;}const k=S/sum;let x=-(row%2?a*.55:0)-R()*5;const y=row*pal.rh;
    for(const w0 of ws){const w=w0*k,col=pal.st[Math.floor(R()*pal.st.length)];for(const ox of x<0?[0,S]:x+w>S?[0,-S]:[0])twStone(g,x+ox+.9,y+.9,w-1.8,pal.rh-1.8,3.6,col,R);x+=w;}}
  return c;}
const TW_TILE={};
const twTile=(k,make)=>{const c=TW_TILE[k];return c&&c.width?c:TW_TILE[k]=make();};

/* ---- flowers and low bushes: a few little pictures, stamped many times ---- */
const TW_FL=()=>[['#f2769c','#ffd3e0'],['#ffffff','#ffd75a'],['#a98be8','#ddd0ff'],['#f0533f','#ffb39a'],['#ffcf4a','#fff1b0'],['#7fb4f0','#e4f1ff']];
const TW_CV=30,TW_CH=24;
function twFlowerSheet(){const F=TW_FL(),n=F.length+2,c=document.createElement('canvas');c.width=TW_CV*n;c.height=TW_CH*3;const g=c.getContext('2d'),R=seeded(808);
  const dot=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();};
  for(let v=0;v<3;v++)for(let k=0;k<n;k++){const x=k*TW_CV+TW_CV/2,y=v*TW_CH+TW_CH-4;
    if(k===n-1){g.lineCap='round';g.lineWidth=1.5;for(let i=0;i<9;i++){const u=(i-4)*1.5;g.strokeStyle=['#4c8f3e','#6cb04a','#93cb5e'][i%3];g.beginPath();g.moveTo(x+u*.6,y);g.quadraticCurveTo(x+u*.8,y-4,x+u*1.7,y-6-R()*5);g.stroke();}continue;} // a tuft of grass
    g.fillStyle='rgba(20,45,20,.2)';g.beginPath();g.ellipse(x+1,y,10,3.6,0,0,7);g.fill();
    const L=[];for(let i=0;i<8;i++)L.push([x+(i%4-1.5)*4.4+(R()-.5)*2,y-3-(i>3?4:0)-R()*2]);
    for(const [a,b] of L)dot(a,b+1,3.8,'#35702f');for(const [a,b] of L)dot(a-.4,b-.4,3.1,'#4d9640');for(const [a,b] of L)dot(a-1,b-1.3,1.6,'#7cbd55');
    if(k===n-2)continue; // a plain bush
    const [c1,c2]=F[k];
    if(k===2)for(let i=0;i<7;i++){const a=x+(i-3)*2.9,h=8+R()*5;g.strokeStyle='#4d9640';g.lineWidth=1;g.beginPath();g.moveTo(a,y-3);g.lineTo(a,y-h);g.stroke();for(let q=0;q<4;q++)dot(a+(q%2?.7:-.7),y-h+q*1.7,1.3,q?c1:c2);} // spikes
    else for(let i=0;i<8;i++){const [a,b]=L[i],p=b-2-R()*2;for(let q=0;q<5;q++)dot(a+Math.cos(q*1.257)*1.5,p+Math.sin(q*1.257)*1.2,1.15,c1);dot(a,p,.95,c2);}}
  return c;}

/* ---- the picture ---- */
function twPaint(z){const W=z.w,H=z.h,T=TILE,t=z.t,PW=W*T,PH=H*T,cap=z.D===ZONES.capital,pal=twPal(cap),R=seeded(806+W*H);
  const c=document.createElement('canvas');c.width=Math.ceil((PW+PH)*ISO)+2;c.height=Math.ceil((PW+PH)*ISO/2)+2;c._ox=Math.ceil(PH*ISO)+1;const g=c.getContext('2d');if(!g)return null;
  const B=(z.buildings||[]).filter(clReal),at=(x,y)=>x<0||y<0||x>=W||y>=H?-1:t[y*W+x];
  g.setTransform(ISO,ISO/2,-ISO,ISO/2,c._ox,0);g.save();g.beginPath();g.rect(0,0,PW,PH);g.clip();
  // 1. grass: two dots to a tile, stretched softly
  {const q=2,m=document.createElement('canvas');m.width=W*q;m.height=H*q;const mg=m.getContext('2d'),id=mg.createImageData(W*q,H*q),[lo,mi,hi]=pal.grass;
    const dark=new Float32Array(W*H*q*q);for(const b of B)for(let y=Math.max(0,b.y*q-1);y<Math.min(H*q,(b.y+b.h)*q+3);y++)for(let x=Math.max(0,b.x*q-1);x<Math.min(W*q,(b.x+b.w)*q+3);x++){const ex=x-(b.x+b.w)*q+1,ey=y-(b.y+b.h)*q+1;dark[y*W*q+x]=Math.max(dark[y*W*q+x],1-Math.max(0,ex,ey)*.3);}
    for(let y=0;y<H*q;y++)for(let x=0;x<W*q;x++){const i=y*W*q+x,tr=t[(y/q|0)*W+(x/q|0)]===2;let k=lwNoise(x/9,y/9,5)*.72+lwNoise(x/3.2,y/3.2,9)*.28;k=Math.min(1,Math.max(0,(k-.22)*1.75));if(tr)k*=.4;
      const a=k<.5?lo:mi,b=k<.5?mi:hi,u=k<.5?k*2:k*2-1,s=1-dark[i]*.15;for(let j=0;j<3;j++)id.data[i*4+j]=(a[j]+(b[j]-a[j])*u)*s;id.data[i*4+3]=255;}
    mg.putImageData(id,0,0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';g.drawImage(m,0,0,PW,PH);
    g.fillStyle=g.createPattern(twTile('grass',twGrassTile),'repeat');g.fillRect(0,0,PW,PH);}
  // 2. water
  if(t.includes(3)){const F=twField(z,v=>v===3,3,.12);let shore=null;
    for(const [lv,col] of [[.3,'rgba(60,70,30,.28)'],[.38,'#d9c48e'],[.5,'#9adccf'],[.62,'#62bfcd'],[.78,'#3f9ac0'],[.93,'#317fb0']]){const p=twPath(twLoops(F,lv));if(lv===.5)shore=p;g.fillStyle=col;g.fill(p,'evenodd');}
    g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1.6;g.stroke(shore);
    g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=1.5;g.beginPath();for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(at(x,y)===3&&R()<.6){const a=x*T+R()*18,b=y*T+R()*18;g.moveTo(a+7,b);g.quadraticCurveTo(a+5,b+5,a,b+7);}g.stroke();}
  // 3. paving
  if(t.includes(1)||t.includes(6)){const F=twField(z,v=>v===1||v===6,11,.1),loops=twLoops(F,.44),edge=twPath(loops);
    g.lineJoin='round';for(const [w,a] of [[26,.1],[14,.17]]){g.strokeStyle=`rgba(28,56,22,${a})`;g.lineWidth=w;g.stroke(edge);}
    g.save();g.clip(edge,'evenodd');g.fillStyle=g.createPattern(twTile(cap?'cap':'town',()=>twPaveTile(pal,cap?91:37)),'repeat');g.fillRect(0,0,PW,PH);
    const f=(z.buildings||[]).find(b=>/fountain/.test(clBn(b)));if(f)twPlaza(g,(f.x+f.w/2)*T,(f.y+f.h/2)*T,Math.max(f.w,f.h)*T*.5+4,(cap?7.15:6)*T,pal,R);
    // worn and sunny spots, then a border of darker stones a little inside the edge
    const dots=[];for(let i=0;i<W*H;i++)if((t[i]===1||t[i]===6)&&R()<.05)dots.push(i);
    for(const i of dots){const x=(i%W+R())*T,y=((i/W|0)+R())*T,r=40+R()*46,gr=g.createRadialGradient(x,y,0,x,y,r),d=R()<.5;gr.addColorStop(0,d?'rgba(112,82,44,.15)':'rgba(255,250,226,.2)');gr.addColorStop(1,d?'rgba(112,82,44,0)':'rgba(255,250,226,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    const inner=twPath(twLoops(F,.8));g.setLineDash([13,2]);g.strokeStyle=pal.band;g.globalAlpha=.55;g.lineWidth=6;g.stroke(inner);g.globalAlpha=1;g.setLineDash([]);
    g.strokeStyle='rgba(60,42,20,.16)';g.lineWidth=20;g.stroke(edge);g.restore();
    const [k0,k1,k2]=pal.kerb;g.strokeStyle=k0;g.lineWidth=9;g.stroke(edge);g.setLineDash([12,2.4]);g.strokeStyle=k1;g.lineWidth=7;g.stroke(edge);g.setLineDash([8.4,6]);g.lineDashOffset=-1.4;g.strokeStyle=k2;g.lineWidth=3;g.stroke(edge);g.setLineDash([]);g.lineDashOffset=0;}
  // the shade at the foot of the buildings, the same as blGroundShade (js/buildlife.js) lays there on other maps
  for(const b of z.buildings||[])if(blReal(b)){const X0=b.x*T,Y0=b.y*T,X1=(b.x+b.w)*T,Y1=(b.y+b.h)*T;for(const [w,a] of [[14,.06],[8,.07],[4,.09]]){g.fillStyle=`rgba(10,15,10,${a})`;g.fillRect(X0-2,Y1,X1-X0+w+2,w);g.fillRect(X1,Y0-2,w,Y1-Y0+2);}}
  c._sh=1;g.restore();
  // 4. flowers, upright
  g.setTransform(1,0,0,1,c._ox,0);const sheet=twFlowerSheet(),st=[],nF=TW_FL().length,put=(x,y,k)=>st.push([(x-y)*ISO*T,(x+y)*ISO/2*T,k,Math.floor(R()*3)]);
  const grass=(x,y)=>{const v=at(x,y);return v===0||v===7;},road=(x,y)=>{const v=at(x,y);return v===1||v===6;},inB=(x,y)=>B.some(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h),gate=(x,y)=>(z.portals||[]).some(p=>Math.hypot(p.x/T-x,p.y/T-y)<2.5);
  for(const b of B){const mid=b.x+b.w/2,k0=Math.floor(clHash(b.x+3,b.y+9)*nF);
    for(let x=b.x;x<b.x+b.w;x++)if(Math.abs(x+.5-mid)>=1.2&&grass(x,b.y+b.h))for(let i=0;i<3;i++)put(x+.18+i*.32,b.y+b.h+.2+(i%2)*.16,(x+i)%3?(k0+(x&1))%nF:nF);
    for(let y=b.y;y<b.y+b.h;y++)if(grass(b.x+b.w,y))for(let i=0;i<3;i++)put(b.x+b.w+.2+(i%2)*.16,y+.18+i*.32,(y+i)%3?(k0+(y&1))%nF:nF);}
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const v=at(x,y);if(v!==0&&v!==7||inB(x,y)||gate(x+.5,y+.5))continue;
    if(v===7){const k=Math.floor(lwNoise(x/7,y/7,21)*nF*1.9)%nF;
      if(at(x+1,y)!==7&&at(x-1,y)!==7&&at(x,y+1)!==7&&at(x,y-1)!==7){if(clHash(x,y)<.4){put(x+.5,y+.5,nF+1);continue;}for(let i=0;i<3;i++)put(x+.5+(R()-.5)*.8,y+.5+(R()-.5)*.8,R()<.3?nF:k);continue;} // one by itself: a loose little clump
      for(const [a,b] of [[.25,.3],[.72,.26],[.3,.74],[.76,.7]])put(x+a+(R()-.5)*.24,y+b+(R()-.5)*.24,R()<.24?nF:k);continue;}
    const near=road(x+1,y)||road(x-1,y)||road(x,y+1)||road(x,y-1),d=lwNoise(x/3,y/3,33);
    if(d>.66&&!near)for(let i=0;i<2;i++)put(x+R(),y+R(),Math.floor(lwNoise(x/6,y/6,41)*nF*1.6)%nF);
    else if(R()<(near?.4:.3))put(x+.1+R()*.8,y+.1+R()*.8,nF+1);}
  st.sort((a,b)=>a[1]-b[1]);for(const [x,y,k,v] of st)g.drawImage(sheet,k*TW_CV,v*TW_CH,TW_CV,TW_CH,Math.round(x-TW_CV/2),Math.round(y-TW_CH+4),TW_CV,TW_CH);
  sheet.width=0;g.setTransform(1,0,0,1,0,0);return c;}
// the square round the fountain: rings of stones, two of them in colour
function twPlaza(g,cx,cy,r0,r1,pal,R){g.fillStyle=pal.mortar;g.beginPath();g.arc(cx,cy,r1,0,7);g.fill();const rh=15,by=pal.st.map(()=>[]);
  const pts=[[],[]],rings=Math.floor((r1-4-r0)/rh); // the last ring in two colours by turns, and one coloured ring half way
  for(let r=r0,k=0;r+4<r1;r+=rh,k++){const h=Math.min(rh,r1-r),n=Math.max(12,Math.round(2*Math.PI*r/25/4)*4),off=(k%2)*.5;for(let i=0;i<n;i++){
    const a0=(i+off)/n*6.2832,a1=(i+off+1)/n*6.2832-1.8/r;(k===rings?pts[(i>>1)%2]:k===(rings>>1)?pts[i%4?0:1]:by[Math.floor(R()*by.length)]).push([r+.9,r+h-.9,a0,a1]);}}
  const lay=(l,col)=>{g.fillStyle=col;g.beginPath();for(const [a,b,s,e] of l){g.moveTo(cx+Math.cos(s)*b,cy+Math.sin(s)*b);g.arc(cx,cy,b,s,e);g.arc(cx,cy,a,e,s,true);g.closePath();}g.fill();};
  by.forEach((l,i)=>lay(l,pal.st[i]));lay(pts[0],pal.star[0]);lay(pts[1],pal.star[1]);
  const all=by.flat().concat(pts[0],pts[1]);g.lineWidth=1.5;for(const [k,col] of [[1,'rgba(255,252,236,.34)'],[0,'rgba(70,50,25,.18)']]){g.strokeStyle=col;g.beginPath();for(const [a,b,s,e] of all){const r=k?b-1.2:a+1.2;g.moveTo(cx+Math.cos(s)*r,cy+Math.sin(s)*r);g.arc(cx,cy,r,s,e);}g.stroke();}}
