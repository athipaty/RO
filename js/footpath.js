"use strict";
/* ================= a footpath instead of a road (v2.3.363, user request: "we don't need the road in the map";
   chosen: a faint footpath, so the way to the next region can still be found) =================
   In the grassy wild regions the wide dirt road is now worn grass (a touch paler and yellower than the field) with a
   narrow, winding dirt trail along its middle. Picture only: the road's tiles are the same as before (the same map for
   everyone and the server, and the same ground to walk on); towns, sand, snow, stone and caves keep their roads.
   The minimap shows the trail. */
const FP_THEMES={meadow:1,woods:1,heights:1,farms:1,bramble:1,glen:1,orchard:1,downs:1,pines:1,jungle:1,thornmere:1,mist:1,fen:1,marsh:1};
function fpMix(a,b,t){const p=c=>{const m=/^#([0-9a-f]{6})$/i.exec(c||'');const n=m?parseInt(m[1],16):0x808080;return [n>>16,n>>8&255,n&255];};
  const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');}
function fpTrail(z){const th=THEMES[z.D.theme],W=z.w,H=z.h,t=z.t,T=TILE,isR=(x,y)=>x<0||y<0||x>=W||y>=H?true:t[y*W+x]===1;
  const g=z.img&&z.img.getContext('2d');if(!g)return;const R=seeded(5151+W*3+H);
  // the middle of the road: road tiles with road on all four sides (the map's edge counts as road, where the gates are)
  const mid=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(t[y*W+x]===1&&isR(x+1,y)&&isR(x-1,y)&&isR(x,y+1)&&isR(x,y-1))mid[y*W+x]=1;
  // each middle tile's point, nudged a little so the trail wanders
  const pt=new Map(),P=(x,y)=>{const k=y*W+x;let v=pt.get(k);if(!v){v=[(x+.5)*T+(R()-.5)*9,(y+.5)*T+(R()-.5)*9];pt.set(k,v);}return v;};
  // one line through them with no loops (where the road shifts or widens, joining every neighbour drew a lattice):
  // a tree grown out from the gates, then its short spurs trimmed away
  const N8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],par=new Int32Array(W*H).fill(-2),deg=new Uint8Array(W*H);
  const anchor=i=>{const x=i%W,y=(i/W)|0;return x<=2||y<=2||x>=W-3||y>=H-3||(z.portals||[]).some(p=>Math.hypot(p.x-(x+.5)*T,p.y-(y+.5)*T)<T*2.5)||(z.places||[]).some(p=>{const e=p.trail[p.trail.length-1];return Math.hypot(e[0]-x,e[1]-y)<1.5;});};
  const starts=[];for(let i=0;i<W*H;i++)if(mid[i]&&anchor(i))starts.push(i);for(let i=0;i<W*H;i++)if(mid[i])starts.push(i);
  for(const s0 of starts){if(par[s0]!==-2)continue;par[s0]=-1;const q=[s0];
    for(let k=0;k<q.length;k++){const i=q[k],x=i%W,y=(i/W)|0;for(const [dx,dy] of N8){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const j=ny*W+nx;
      if(!mid[j]||par[j]!==-2)continue;if(dx&&dy&&(mid[y*W+nx]||mid[ny*W+x]))continue;par[j]=i;deg[i]++;deg[j]++;q.push(j);}}}
  const gone=new Uint8Array(W*H);
  for(let pass=0;pass<4;pass++){const cut=[];for(let i=0;i<W*H;i++)if(mid[i]&&!gone[i]&&deg[i]<=1&&!anchor(i))cut.push(i);
    for(const i of cut){gone[i]=1;deg[i]=0;if(par[i]>=0&&!gone[par[i]])deg[par[i]]--;for(let j=0;j<W*H;j++)if(par[j]===i&&!gone[j])deg[j]--;}}
  const segs=[];for(let i=0;i<W*H;i++)if(mid[i]&&!gone[i]&&par[i]>=0&&!gone[par[i]])segs.push([P(i%W,(i/W)|0),P(par[i]%W,(par[i]/W)|0)]);
  // the trail is eased into soft bends (a line from tile to tile zigzags wherever it runs aslant)
  {const nb=new Map(),add=(a,b)=>{let l=nb.get(a);if(!l)nb.set(a,l=[]);l.push(b);};for(const [a,b] of segs){add(a,b);add(b,a);}
    for(let k=0;k<4;k++){const mv=[];for(const [a,l] of nb)if(l.length>1){let x=0,y=0;for(const b of l){x+=b[0];y+=b[1];}mv.push([a,a[0]*.4+x/l.length*.6,a[1]*.4+y/l.length*.6]);}for(const [a,x,y] of mv){a[0]=x;a[1]=y;}}}
  const stroke=(w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();for(const [a,b] of segs){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);}g.stroke();};
  stroke(15,'rgba(120,100,60,.16)');          // the worn edge
  stroke(9,fpMix(th.path,'#000000',.06));      // the dirt
  stroke(3,'rgba(255,240,205,.16)');           // a lighter rut down the middle
  // pebbles and a few tufts on the trail
  for(const [a] of segs){if(R()<.35){g.fillStyle='rgba(110,100,85,.6)';g.beginPath();g.ellipse(a[0]+(R()-.5)*8,a[1]+(R()-.5)*8,1.6+R(),1.1+R()*.6,R()*3,0,7);g.fill();}}
  // the minimap: the band as grass, the trail in dirt
  if(z.mini){const mg=z.mini.getContext('2d');for(let i=0;i<W*H;i++)if(t[i]===1){mg.fillStyle=mid[i]?th.path:fpMix(th.g[0],th.path,.25);mg.fillRect(i%W,(i/W)|0,1,1);}}}
if(typeof renderZone==='function'){const _rzFP=renderZone;renderZone=function(z){
  const th=z&&z.D&&FP_THEMES[z.D.theme]?THEMES[z.D.theme]:null;if(!th)return _rzFP.apply(this,arguments);
  // the road band is laid in worn grass instead of dirt
  const path=th.path;th.path=fpMix(th.g[0],path,.22);let r;try{r=_rzFP.apply(this,arguments);}finally{th.path=path;}
  try{fpTrail(z);}catch(e){}if(z.img){z._iso=null;z._isoSrc=undefined;}return r;};}
