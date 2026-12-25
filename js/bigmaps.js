"use strict";
/* ================= bigger regions with places worth walking to (v2.3.703, owner request) =================
   Every open region (not towns, dungeons, the arena or Emberkeep) is a fifth wider and taller, with as many more ordinary
   monsters as the extra land needs, so the hunting stays as dense as before. Bosses and their escorts are not multiplied.
   Greenmoss Meadow keeps its size: it is the first field a new hero crosses.
   Each region has a lie of the land of its own (BGM_LAY: hedged fields, canyon walls, rows of apple trees, craters...).
   Each region gets two to four places: a landmark, a ring of something and, where there is little water, a pool. Each has a
   clearing, planting round its far side, a side trail from the road and a signpost.
   This file changes the maps' tiles, so the server must have the same maps: tools/export-world.js loads it, and world.json
   goes to the server together with the game. The pictures are in js/bigmapsfx.js. */
const BGM_SCALE=1.2,BGM_MOBS=1.5,BGM_SAME={meadow:1};
// [kind, English name, Thai name, picture]. kind: big (a landmark), ring (small things in a circle), pool
// the Whispering Woods are laid out by hand: x, y, radius, trail, signpost
const BGM_PLACES={
  meadow:[['big','Grandfather Oak','ต้นโอ๊กปู่','tree:green'],['ring','Flower Ring','วงดอกไม้','foxglove']],
  woods:[['ring','Fairy Ring','วงเห็ดภูต','wlshroom',21,36,4.6,[[36,38],[29,35],[21,36]],[32.5,34.6]],['big','Elder Tree','ต้นไม้เฒ่า','tree:elder',9,45,4.4,[[21,36],[14,40],[10,46]],[14.6,38.2]],
    ['ring','Old Stones','หินโบราณ','wlstone',25,6,4.2,[[22,13],[24,9],[25,6]],[25.6,11.2]],['pool','Stillwater','บึงน้ำนิ่ง','',61,45,7,[[49,28],[51,36],[55,43]],[51.8,30.6]]],
  heights:[['big','Wind Arch','ซุ้มลม','arch:grey'],['ring','Cairn Circle','วงกองหิน','cragcairn'],['pool','Sky Pool','สระฟ้า']],
  farms:[['big','Willow Mill','กังหันวิลโลว์','mill'],['ring','Beehive Garden','สวนผึ้ง','skeps']],
  bramble:[['big','Giant Rose','กุหลาบยักษ์','rose'],['ring','Wild Rose Ring','วงกุหลาบป่า','dogrose'],['pool','Thorn Pond','สระหนาม']],
  amber:[['big','Straw Giant','หุ่นฟางยักษ์','straw'],['ring','Golden Stooks','ลานกองข้าว','stook'],['pool','Amber Pond','สระอำพัน']],
  mist:[['big','Lantern Shrine','ศาลาโคมไฟ','shrine'],['ring','Misty Stones','หินในหมอก','runestone']],
  thornmere:[['big','Thorn Coil','ขดหนามยักษ์','thorns'],['ring',"Hunter's Ring",'วงนายพราน','antlerskull'],['pool','Black Mere','บึงดำ']],
  crags:[['big','Eagle Nest','รังอินทรียักษ์','nest'],['ring',"Climbers' Cairns",'กองหินนักปีน','cragcairn'],['pool','Cliff Tarn','สระผา']],
  glen:[['big','Beaver Lodge','บ้านบีเวอร์','lodge'],['ring','Council of Stumps','ลานตอไม้','stump'],['pool','Otter Pool','สระนาก']],
  marsh:[['big',"Hag's Hut",'กระท่อมแม่มดบึง','hut'],['ring','Marigold Ring','วงดาวเรือง','marigold']],
  orchard:[['big','Great Cider Barrel','ถังไซเดอร์ยักษ์','barrel'],['ring','Picnic Green','ลานปิกนิก','applecrate'],['pool','Cider Pond','สระไซเดอร์']],
  canyon:[['big','Balanced Rock','หินทรงตัว','balance'],['ring','Skull Ring','วงหัวกะโหลก','skullpole'],['pool','Canyon Oasis','โอเอซิสกลางผา']],
  barrens:[['big','Burnt Keep','ป้อมไหม้','tower:burnt'],['ring','Charred Grove','ดงไม้ไหม้','charredtree']],
  isles:[['big','Old Lighthouse','ประภาคารเก่า','light'],['ring','Clam Ring','วงหอยยักษ์','giantclam']],
  downs:[['big','Stone Ram','แกะหินยักษ์','ram'],['ring','Hay Circle','วงฟางม้วน','hayroll'],['pool',"Shepherd's Pond",'สระคนเลี้ยงแกะ']],
  ridge:[['big','King Pine','สนราชา','pine'],['ring',"Woodcutters' Camp",'ค่ายคนตัดไม้','pinelog'],['pool','Cold Spring','น้ำพุเย็น']],
  ruins:[['big','Stone Queen','รูปปั้นราชินี','statue'],['ring','Column Court','ลานเสา','ruincol'],['pool','Temple Pool','สระวิหาร']],
  jungle:[['big','Jungle Idol','เทวรูปกลางป่า','idol'],['ring','Bloom Ring','วงดอกไม้ป่า','heliconia']],
  steppe:[['big','Great Crystal','คริสตัลยักษ์','crystal:violet'],['ring','Singing Ring','วงหินร้องเพลง','singingspire'],['pool','Mirror Pool','สระกระจก']],
  glacier:[['big','Frozen Mammoth','แมมมอธในน้ำแข็ง','mammoth'],['ring','Frost Circle','วงน้ำค้างแข็ง','icechunks'],['pool','Frozen Tarn','สระเยือกแข็ง']],
  dusk:[['big','Moon Gate','ประตูจันทร์','moongate'],['ring','Glowing Ring','วงเห็ดเรืองแสง','glowshroom'],['pool','Moon Pool','สระจันทร์']],
  peaks:[['big','Storm Spire','เสาสายฟ้า','spire'],['ring','Lightning Rods','ลานสายล่อฟ้า','stormrod'],['pool','Rain Basin','แอ่งฝน']],
  quarry:[['big','Old Headframe','หอปากเหมือง','headframe'],['ring','Cart Yard','ลานรถเหมือง','minecart'],['pool','Flooded Pit','บ่อน้ำท่วม']],
  moor:[['big',"Queen's Door",'ประตูสุสาน','tomb:moor'],['ring','Grave Circle','วงหลุมศพ','tombstone']],
  starfall:[['big','Fallen Star','ดาวตก','star'],['ring','Star Stones','หินดารา','monolith'],['pool','Starlit Pool','สระดาว']],
  dunes:[['big','Lost Obelisk','เสาหินกลางทราย','obelisk'],['ring','Bone Ring','วงกระดูก','bleachedbones'],['pool','Hidden Oasis','โอเอซิสลับ']],
  crypt:[['big','Skull Brazier','กระถางไฟกะโหลก','skull'],['ring','Candle Circle','วงเทียน','candles']],
  frost:[['big','Snow Giant','ตุ๊กตาหิมะยักษ์','snowman'],['ring','Snow Cairns','กองหินหิมะ','cairn'],['pool','Winter Pond','สระเหมันต์']],
  fen:[['big','Stone Frog','กบหินยักษ์','frog'],['ring','Wisp Ring','วงไฟวิญญาณ','wisplantern']],
  coast:[['big','Stranded Ship','เรือเกยตื้น','ship'],['ring','Shell Ring','วงเปลือกหอย','shells']],
  caldera:[['big','Smoking Cone','ปล่องไฟน้อย','cone'],['ring','Smoking Ring','วงควัน','sulfurvent']]};
for(const id in BGM_PLACES){const D=ZONES[id];if(!D||BGM_SAME[id])continue;D.w0=D.w;D.h0=D.h;D.w=Math.round(D.w*BGM_SCALE);D.h=Math.round(D.h*BGM_SCALE);
  D.mobs=D.mobs.map(m=>m[2]||m[1]<2||(MOBS[m[0]]&&MOBS[m[0]].boss)?m:[m[0],Math.round(m[1]*BGM_MOBS)]);}
// tiles a landmark stands on, from its middle: a block, two legs you can walk between, or a long thing across the view
const bgmFoot=pic=>/^(arch|moongate)/.test(pic)?[[1,-2],[-2,1]]:/^(ship|tomb|hut|mammoth|lodge|ram)/.test(pic)?[[1,-2],[0,-1],[-1,0],[-2,1],[-1,-1],[0,-2],[-2,0]]:[[0,0],[-1,0],[0,-1],[-1,-1]];
const BGM_STONES=[[-2.6,-1],[-1,-2.6],[1.3,-2.5],[2.7,-.7],[2,1.9]];
// called by getZone (js/world.js) once the road, gates and ponds are laid; obst: the region's own wall tile (tree or rock)
function bgmLand(z,obst){const list=BGM_PLACES[z.id];if(!list)return;const W=z.w,H=z.h,t=z.t;let s=2166136261;for(const c of z.id+'|places')s=Math.imul(s^c.charCodeAt(0),16777619);const r=seeded((s>>>0)%99991+3);
  const at=(x,y)=>x<0||y<0||x>=W||y>=H?obst:t[y*W+x],put=(x,y,v)=>{x=Math.round(x);y=Math.round(y);if(x>0&&y>0&&x<W-1&&y<H-1&&t[y*W+x]!==5)t[y*W+x]=v;};
  const nearRoad=(x,y,n)=>{for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++)if(at(x+i,y+j)===1)return true;return false;};
  // a lone tree or rock goes three times in four, so groves read as groves
  if(!BGM_SAME[z.id]){const lone=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(at(x,y)===obst){let n=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if((i||j)&&at(x+i,y+j)===obst)n++;if(n<=1&&r()<.75)lone.push(y*W+x);}
    for(const i of lone)t[i]=0;}
  if(BGM_LAY[z.id])BGM_LAY[z.id](bgmPen(z,obst,r));
  const places=[],road=[];for(let i=0;i<W*H;i++)if(t[i]===1){const x=i%W,y=(i/W)|0;let fence=false;for(let j=-3;j<=3;j++)for(let q=-3;q<=3;q++)if(at(x+q,y+j)===5)fence=true;if(!fence)road.push([x,y]);} // no side trail through a fence
  const hills=BGM_KEEP[z.id]||[];
  for(const [kind,name,th,pic,hx,hy,hr,ht,hs] of list){let p={kind,name,th,pic:pic||''};
    if(hx!==undefined)Object.assign(p,{x:hx,y:hy,r:hr,trail:ht,sign:hs});
    else{const R=kind==='pool'?6.6:kind==='big'?4.6:4.4;let best=null,bs=-1e9;
      // first with plenty of room round it; on a crowded map, a little closer to its neighbours
      for(const give of [0,3])if(!best)for(let y=Math.ceil(R)+2;y<H-R-2;y++)for(let x=Math.ceil(R)+2;x<W-R-2;x++){if((x+y)%2)continue;let ok=true,near=99;
        for(const q of z.portals){const d=Math.hypot(q.x/TILE-x,q.y/TILE-y);if(d<R+8-give){ok=false;break;}near=Math.min(near,d);}if(!ok)continue;
        if(Math.hypot(z.spawn.x/TILE-x,z.spawn.y/TILE-y)<R+12-give*2)continue;
        for(const q of places){const d=Math.hypot(q.x-x,q.y-y);if(d<R+q.r+7-give*2){ok=false;break;}near=Math.min(near,d);}if(!ok)continue;
        for(const h of hills)if(Math.abs(h[0]-x)<h[2]+R&&Math.abs(h[1]-y)<h[3]+R){ok=false;break;}if(!ok)continue;
        let wet=0;for(let j=-Math.ceil(R);j<=R&&!wet;j+=1)for(let i=-Math.ceil(R);i<=R;i+=1)if(i*i+j*j<=R*R&&at(x+i,y+j)===3){wet=1;break;}if(wet)continue;
        let rd=1e9,rp=null;for(const q of road){const d=(q[0]-x)**2+(q[1]-y)**2;if(d<rd){rd=d;rp=q;}}rd=Math.sqrt(rd);if(rd<R+3-give/2||rd>R+13+give*2)continue;
        // the way in must not cross water
        const n=Math.ceil(rd*2);for(let k=0;k<=n&&ok;k++){const u=k/n;for(let j=-1;j<=1&&ok;j++)for(let i=-1;i<=1;i++)if(at(Math.round(rp[0]+(x-rp[0])*u)+i,Math.round(rp[1]+(y-rp[1])*u)+j)===3){ok=false;break;}}if(!ok)continue;
        const sc=Math.min(near,26)+Math.min(rd-R,8)*.7+r()*7;if(sc>bs){bs=sc;best=[x,y,rp,rd];}}
      if(!best)continue;const [x,y,rp,rd]=best,ux=(x-rp[0])/rd,uy=(y-rp[1])/rd,end=rd-(kind==='pool'?R-1.4:kind==='big'?2.4:.5),bend=(r()<.5?-1:1)*Math.min(2.4,rd*.16);
      Object.assign(p,{x,y,r:R,trail:[rp,[rp[0]+ux*end*.55-uy*bend,rp[1]+uy*end*.55+ux*bend],[rp[0]+ux*end,rp[1]+uy*end]],sign:[rp[0]+ux*3.4-uy*2.4+.5,rp[1]+uy*3.4+ux*2.4+.5]});}
    places.push(p);
    // the trail, three tiles wide like the road
    for(let i=1;i<p.trail.length;i++){const [x0,y0]=p.trail[i-1],[x1,y1]=p.trail[i],n=Math.ceil(Math.hypot(x1-x0,y1-y0)*2);
      for(let k=0;k<=n;k++){const u=k/n,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u;for(let j=-1;j<=1;j++)for(let q=-1;q<=1;q++)put(x+q,y+j,1);}}}
  // each place: a clearing with flowers along its edge and, round it, one of five kinds of planting (never two alike on one
  // map): a horseshoe grove, trees lining the trail, two clumps, a square court, or open ground with a few at the back.
  // The side nearest the viewer always stays open
  const KIND=['shoe','avenue','twin','court','bare'],k0=Math.floor(r()*5),step=1+Math.floor(r()*4);
  places.forEach((p,pi)=>{const hand=z.id==='woods',kind=hand?'shoe':KIND[(k0+pi*step)%5],pool=p.kind==='pool',e=p.trail[p.trail.length-1],s0=p.trail[0],tl=Math.hypot(e[0]-s0[0],e[1]-s0[1])||1,ux=(e[0]-s0[0])/tl,uy=(e[1]-s0[1])/tl;
    for(let y=Math.floor(p.y-p.r-3);y<=p.y+p.r+3;y++)for(let x=Math.floor(p.x-p.r-3);x<=p.x+p.r+3;x++){if(x<1||y<1||x>=W-1||y>=H-1)continue;const dx=x-p.x,dy=y-p.y,
        d=kind==='court'?Math.max(Math.abs(dx),Math.abs(dy))*1.08:Math.hypot(dx,dy*(pool?1.25:1)),v=at(x,y);if(v===5||v===3||v===1&&d>p.r-1.5)continue;
      if(d<p.r){put(x,y,d>p.r-1.7&&r()<.5&&z.id!=='crypt'&&z.id!=='frost'?7:0);continue;}if(d>=p.r+2.6)continue;
      if(dx+dy>p.r*.55){put(x,y,v===obst?0:v);continue;}if(d>=p.r+2||nearRoad(x,y,1))continue;
      const q=kind==='shoe'?.62:kind==='court'?(d<p.r+1.1&&(x+y)%4?1:0):kind==='twin'?(Math.abs(dx-dy)>p.r*1.05?.85:0):kind==='avenue'?.12:(dx+dy<-p.r*1.1?.4:.05);if(r()<q)put(x,y,obst);}
    if(kind==='avenue')for(let k=2;k<tl-1;k+=2)for(const sd of [-3,3]){const x=Math.round(s0[0]+ux*k-uy*sd),y=Math.round(s0[1]+uy*k+ux*sd);if(at(x,y)===0||at(x,y)===7)if(!nearRoad(x,y,1))put(x,y,obst);}
    // the pool: an oval, a round pond, a crescent, two ponds side by side or a long narrow one
    if(pool){const sh=hand?0:Math.floor(r()*5),n=x=>.12*Math.sin(x*1.7);for(let y=-5;y<=5;y++)for(let x=-6;x<=6;x++){const E=(a,b,cx=0,cy=0)=>((x-cx)/a)**2+((y-cy)/b)**2<1+n(x+cx)+(hand?.05*Math.sin(y):0);
      if(sh===0?E(p.r*.74,p.r*.44):sh===1?E(3.7,3.5):sh===2?E(4.7,3.7)&&!((x-1.5)**2+(y-1.6)**2<6):sh===3?E(2.5,2.3,-2.6,-.6)||E(2.2,2,2.7,1):Math.abs(y+Math.round(Math.sin(x*.7)*1.4))<1.6&&Math.abs(x)<5.4)put(p.x+x+(hand?1:0),p.y+y,3);}}
    if(p.kind==='big')for(const [x,y] of bgmFoot(p.pic))put(p.x+x,p.y+y,obst);
    if(p.pic==='wlstone')for(const [x,y] of BGM_STONES)put(p.x+x,p.y+y,obst);
    const sx=Math.floor(p.sign[0]),sy=Math.floor(p.sign[1]);if(at(sx,sy)===obst)put(sx,sy,0);});
  bgmOpen(z,obst);
  // little pockets nobody can get into are filled in
  const seen=new Uint8Array(W*H);for(let i=0;i<W*H;i++){if(seen[i]||t[i]===obst||t[i]===3||t[i]===5)continue;const st=[i],c=[];seen[i]=1;let edge=false;
    while(st.length){const k=st.pop();c.push(k);for(const n of [k-1,k+1,k-W,k+W]){if(n<0||n>=W*H||seen[n])continue;const v=t[n];if(v===3||v===5){edge=true;continue;}if(v===obst)continue;seen[n]=1;st.push(n);}}
    if(c.length<7&&!edge)for(const k of c)if(t[k]!==1)t[k]=obst;}
  z.places=places;z.signs=(z.signs||[]).concat(places.map(p=>({x:p.sign[0],y:p.sign[1],name:p.name})));}
// hills that stand at a fixed spot (js/heights.js): [x, y, rx, ry]
const BGM_KEEP={meadow:[[50.5,8.5,10,6.5],[12.5,9.5,7.5,5.5],[15.5,35,9,5.5]],dunes:[[48,8,8,3.2],[58,14,6.5,2.8],[18,10,8.5,3.2],[10,38,6,2.6]].map(h=>[h[0]*BGM_SCALE,h[1]*BGM_SCALE,h[2],h[3]])};

/* ---------- the lie of the land: every region its own ---------- */
// what the plans below draw with. Nothing is ever put on the road, beside it, by a gate or where the hero arrives
function bgmPen(z,obst,r){const W=z.w,H=z.h,t=z.t,g=[z.spawn,...z.portals].map(p=>[p.x/TILE,p.y/TILE]);
  const free=(x,y)=>{if(x<1||y<1||x>=W-1||y>=H-1)return false;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const v=t[(y+j)*W+x+i];if(v===1||v===5)return false;}for(const [a,b] of g)if(Math.hypot(a-x,b-y)<6)return false;return true;};
  const dot=(x,y,v=obst)=>{x=Math.round(x);y=Math.round(y);if(free(x,y))t[y*W+x]=v;};
  const fill=(f,v)=>{for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(f(x,y))dot(x,y,v);};
  // a line through points given as parts of the map, w tiles thick, with a way through every `every` tiles
  const line=(pts,{w=1,v=obst,every=9,gap=3,off=0}={})=>{let run=off;for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1][0]*W,pts[i-1][1]*H],[c,d]=[pts[i][0]*W,pts[i][1]*H],n=Math.ceil(Math.hypot(c-a,d-b)*2);for(let k=0;k<n;k++){run+=.5;if(run%every<gap)continue;const x=a+(c-a)*k/n,y=b+(d-b)*k/n;if(w<=1){dot(x,y,v);dot(x+.5,y,v);}else for(let j=-w/2;j<w/2;j++)for(let q=-w/2;q<w/2;q++)dot(x+q,y+j,v);}}};
  const ring=(cx,cy,rx,ry,{v=obst,gaps=4,wide=.35,from=0,to=6.283,turn=0}={})=>{const n=Math.ceil((rx+ry)*4);for(let k=0;k<n;k++){const a=from+(to-from)*k/n;const q=((a+turn)/6.283*gaps)%1;if(gaps&&q<wide)continue;dot(cx*W+Math.cos(a)*rx,cy*H+Math.sin(a)*ry,v);dot(cx*W+Math.cos(a)*rx+.6,cy*H+Math.sin(a)*ry,v);}};
  const blob=(cx,cy,rx,ry,v=obst,rag=.25)=>{const s=r()*9;fill((x,y)=>{const a=Math.atan2(y-cy*H,x-cx*W);return ((x-cx*W)/rx)**2+((y-cy*H)/ry)**2<1+rag*Math.sin(a*3+s)+rag*.6*Math.sin(a*5+s*2);},v);};
  const bare=(f=()=>true)=>fill((x,y)=>t[y*W+x]===obst&&f(x,y),0);return {W,H,t,r,obst,dot,fill,line,ring,blob,bare};}
const BGM_LAY={
  // stone ridges on the slant, each with its passes
  heights:p=>{p.bare(()=>p.r()<.8);for(let k=0;k<5;k++)p.line([[.02+k*.21,.95],[.13+k*.21,.62],[.2+k*.21,.05]],{every:12,gap:6,off:k*4});},
  // hedged fields with a gate in every side
  farms:p=>{p.bare();for(const x of [.2,.8])p.line([[x,.04],[x,.97]],{every:12,gap:8,off:x*20});for(const y of [.4,.8])p.line([[.03,y],[.97,y]],{every:14,gap:9,off:y*17});},
  // two great bramble coils
  bramble:p=>{p.bare(()=>p.r()<.75);for(const [cx,cy] of [[.17,.75],[.84,.24]])for(let a=0;a<12;a+=.09){if(a%2.2<.9)continue;const R=2+a*.62;p.dot(cx*p.W+Math.cos(a)*R*1.25,cy*p.H+Math.sin(a)*R);p.dot(cx*p.W+Math.cos(a)*R*1.25+.7,cy*p.H+Math.sin(a)*R);}},
  // long windbreaks between open fields
  amber:p=>{p.bare(()=>p.r()<.9);for(const [y,a,b] of [[.14,.05,.45],[.24,.5,.95],[.42,.05,.4],[.76,.3,.95],[.9,.05,.6]])p.line([[a,y],[b,y+.03]],{w:1,every:9,gap:5.5});},
  // a slow stream from top to bottom, willows on its banks
  mist:p=>{const x=y=>.42+.09*Math.sin(y*7);const S=[];for(let y=0;y<=1;y+=.06)S.push([x(y),y]);p.line(S.map(([a,b])=>[a-.045,b]),{every:5,gap:3});p.line(S.map(([a,b])=>[a+.045,b]),{every:6,gap:4});p.line(S,{w:3,v:3,every:13,gap:4});},
  // thick wild wood cut by crooked glades
  thornmere:p=>{p.fill((x,y)=>Math.sin(x*.42+Math.sin(y*.3)*1.6)*Math.cos(y*.45+Math.sin(x*.21)*1.4)>.8);p.bare((x,y)=>Math.abs(Math.sin(x*.42+Math.sin(y*.3)*1.6))<.6);},
  // a few huge crags with broad ground between
  crags:p=>{p.bare(()=>p.r()<.75);for(const [x,y,a,b] of [[.12,.14,3.6,2.4],[.36,.2,3,2.2],[.33,.8,3.8,2.6],[.56,.7,3,3],[.88,.75,3.4,3.6]])p.blob(x,y,a,b);},
  // a brook that winds from the west side to the east, stepping stones across it
  glen:p=>{const S=[];for(let x=0;x<=1;x+=.05)S.push([x,.77+.1*Math.sin(x*9)]);p.line(S,{w:3,v:3,every:14,gap:4});p.bare((x,y)=>Math.abs(y/p.H-.77-.1*Math.sin(x/p.W*9))<.07);},
  // long reed channels side by side
  marsh:p=>{p.bare(()=>p.r()<.5);for(const [x,y,l] of [[.08,.2,.2],[.16,.3,.2],[.66,.14,.24],[.74,.25,.2],[.52,.78,.3],[.6,.9,.3],[.08,.88,.2]])p.line([[x,y],[x+l/2,y+.04],[x+l,y]],{w:2,v:3,every:15,gap:3,off:4});},
  // apple trees in rows, squares of open grass between
  orchard:p=>{p.bare();p.fill((x,y)=>x%4===1&&y%4===1&&(Math.floor(x/16)+Math.floor(y/14))%2===0,p.obst);p.fill((x,y)=>(y===3||y===p.H-4)&&x%2,p.obst);},
  // red walls that turn the land into winding canyons
  canyon:p=>{p.bare();for(const [y,s] of [[.2,0],[.72,1],[.9,3]]){const S=[];for(let x=.03;x<=.97;x+=.06)S.push([x,y+.055*Math.sin(x*11+s)]);p.line(S,{w:1,every:16,gap:8,off:s*5});}},
  // cracks running out from the burnt middle
  barrens:p=>{p.bare(()=>p.r()<.6);for(let k=0;k<9;k++){const a=k*.698+.2,x=c=>.5+Math.cos(a+c*.5)*c,y=c=>.6+Math.sin(a+c*.5)*c;p.line([[x(.17),y(.2)],[x(.3),y(.34)],[x(.52),y(.55)]],{every:9,gap:4,off:k*2});}},
  // open sea in every corner: an island with four bays
  isles:p=>{p.fill((x,y)=>{const a=Math.min(x,p.W-x)/p.W,b=Math.min(y,p.H-y)/p.H;return a+b*.8<.15+.02*Math.sin(x*.7+y*.5);},3);p.blob(.5,.98,11,7,3);p.bare(()=>p.r()<.3);},
  // the sea all along the south, headlands reaching into it
  coast:p=>{p.fill((x,y)=>y>p.H*.84+3.2*Math.sin(x*.22)+1.4*Math.sin(x*.51),3);p.bare((x,y)=>y>p.H*.7&&p.r()<.6);},
  // wide open downs with round copses
  downs:p=>{p.bare();for(const [x,y,q] of [[.1,.12,2.5],[.45,.1,2.1],[.62,.14,2.6],[.06,.74,2.1],[.36,.66,2.6],[.55,.9,2.4],[.9,.86,2.6]])p.blob(x,y,q,q*.9,p.obst,.08);},
  // belts of pine from north to south
  ridge:p=>{p.bare(()=>p.r()<.9);for(let k=0;k<5;k++){const x=.1+k*.2;p.line([[x,.03],[x+.03,.3],[x-.02,.65],[x+.02,.97]],{w:1.6,every:12,gap:6.5,off:k*5});}},
  // broken walls of courts and halls
  ruins:p=>{p.bare(()=>p.r()<.8);const R=(x,y,w,h,o)=>p.line([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],{every:7,gap:3.6,off:o});R(.07,.08,.2,.22,1);R(.38,.06,.16,.24,3);R(.68,.07,.24,.2,2);R(.06,.62,.18,.28,4);R(.42,.6,.24,.3,0);R(.74,.58,.2,.32,5);R(.48,.68,.12,.14,2);},
  // a wide jungle river on the slant with an island in it
  jungle:p=>{const S=[[.02,.62],[.18,.7],[.34,.62],[.5,.76],[.66,.86],[.82,.8],[.98,.92]];p.line(S,{w:4,v:3,every:17,gap:4,off:3});p.blob(.5,.78,3,2,0);},
  // crystal veins that shoot out like a star
  steppe:p=>{p.bare();for(const [cx,cy,n] of [[.3,.26,6],[.74,.68,7]])for(let k=0;k<n;k++){const a=k/n*6.283+.3;p.line([[cx+Math.cos(a)*.05,cy+Math.sin(a)*.07],[cx+Math.cos(a)*.18,cy+Math.sin(a)*.27]],{every:99,gap:0});}},
  // curved walls of ice, one behind the other
  glacier:p=>{p.bare();for(let k=0;k<5;k++)p.ring(.02,1,13+k*13,9+k*9.5,{gaps:26,wide:.55,turn:k,from:4.6,to:6.4});},
  // rings of dark trees round a heart of shadow
  dusk:p=>{p.bare();p.ring(.5,.62,8,6,{gaps:3,wide:.3});p.ring(.5,.62,15,11,{gaps:5,wide:.5,turn:1});p.ring(.5,.62,24,16,{gaps:8,wide:.55,turn:.4});p.ring(.5,.62,33,24,{gaps:11,wide:.6,turn:2});},
  // switchbacks: long ledges, open now on the left, now on the right
  peaks:p=>{p.bare(()=>p.r()<.95);[.12,.3,.7,.88].forEach((y,k)=>p.line(k%2?[[.16,y],[.97,y-.03]]:[[.03,y],[.84,y+.03]],{w:1,every:12,gap:5,off:k*4}));},
  // the pit: steps cut one inside the other
  quarry:p=>{p.bare();const R=(cx,cy,a,b,o)=>p.line([[cx-a,cy-b],[cx+a,cy-b],[cx+a,cy+b],[cx-a,cy+b],[cx-a,cy-b]],{w:1,every:12,gap:7,off:o});R(.36,.72,.27,.22,2);R(.36,.72,.18,.14,8);R(.84,.74,.12,.18,4);R(.2,.14,.13,.08,3);},
  // long barrows lying north to south, rows of dead trees between
  moor:p=>{p.bare(()=>p.r()<.75);for(const [x,y] of [[.12,.14],[.3,.12],[.62,.13],[.84,.14],[.22,.8],[.5,.82],[.7,.68],[.88,.8]])p.blob(x,y,1.8,4.4,p.obst,.05);},
  // craters big and small
  starfall:p=>{p.bare();for(const [x,y,q,g] of [[.5,.7,9,4],[.84,.16,6,3],[.14,.16,5,3],[.3,.86,4,2],[.88,.86,5.5,3],[.42,.12,3.4,2]])p.ring(x,y,q*1.15,q*.9,{gaps:g,wide:.5,turn:x*9});},
  // crescents of rock and thorn, the way the wind leaves them
  dunes:p=>{p.bare();for(const [x,y,q] of [[.12,.28,7],[.38,.24,7],[.7,.28,7],[.26,.8,8],[.55,.74,7],[.78,.84,8]])p.ring(x,y,q,q*.62,{gaps:0,from:3.5,to:5.9});},
  // colonnades: pillars in straight halls
  crypt:p=>{p.bare();for(const [x0,x1,y0,y1] of [[.08,.42,.08,.4],[.6,.94,.08,.42],[.06,.4,.7,.94],[.62,.95,.68,.94]])p.fill((x,y)=>{const a=x/p.W,b=y/p.H;return a>x0&&a<x1&&b>y0&&b<y1&&y%5===2&&x%2===0;},p.obst);},
  // wedges of snowy forest pointing down the pass
  frost:p=>{p.bare(()=>p.r()<.85);for(const [x,y,s] of [[.12,.7,9],[.36,.64,8],[.6,.68,9],[.86,.08,8],[.58,.08,7],[.2,.06,7]])p.fill((X,Y)=>{const d=Y-y*p.H;return d>=0&&d<s&&Math.abs(X-x*p.W)<=(s-d)*.7&&p.r()<.62;},p.obst);},
  // a lava river with rock bridges
  caldera:p=>{p.line([[.02,.2],[.16,.3],[.3,.2],[.44,.32],[.6,.18],[.78,.3],[.98,.16]],{w:2.6,v:3,every:15,gap:5,off:2});p.blob(.14,.84,5,3.4,3);},
  // a lake in the middle of the bog and causeways over it
  fen:p=>{p.bare(()=>p.r()<.4);p.blob(.5,.62,15,8,3);p.fill((x,y)=>Math.abs(x-p.W*.5-Math.sin(y*.5)*1.5)<1.6||Math.abs(y-p.H*.62-Math.sin(x*.4)*1.2)<1.5&&Math.abs(x-p.W*.5)<17,0);}};
// every piece of ground must be reachable without wading: a cut-off piece gets the shortest opening to the rest
function bgmOpen(z,obst){const W=z.w,H=z.h,t=z.t,N=W*H,ok=v=>v!==obst&&v!==3&&v!==5;
  for(let turn=0;turn<60;turn++){const seen=new Uint8Array(N),q=[Math.floor(z.spawn.y/TILE)*W+Math.floor(z.spawn.x/TILE)];seen[q[0]]=1;while(q.length){const i=q.pop();for(const n of [i-1,i+1,i-W,i+W])if(n>=0&&n<N&&!seen[n]&&ok(t[n])){seen[n]=1;q.push(n);}}
    let start=-1,comp=null;const s2=seen.slice();for(let i=0;i<N&&start<0;i++)if(!s2[i]&&ok(t[i])){const st=[i],c=[];s2[i]=1;while(st.length){const k=st.pop();c.push(k);for(const n of [k-1,k+1,k-W,k+W])if(n>=0&&n<N&&!s2[n]&&ok(t[n])){s2[n]=1;st.push(n);}}
        if(c.length>=7){start=i;comp=c;}else if(!c.some(k=>t[k]===1||[k-1,k+1,k-W,k+W].some(n=>t[n]===3)))for(const k of c)t[k]=obst;}
    if(start<0)return;const from=new Int32Array(N).fill(-2),Q=comp.slice();for(const i of Q)from[i]=-1;let hit=-1;
    for(let k=0;k<Q.length&&hit<0;k++){const i=Q[k],x=i%W,y=(i/W)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy,n=Y*W+X;if(X<1||Y<1||X>=W-1||Y>=H-1||from[n]!==-2||t[n]===5)continue;from[n]=i;if(seen[n]){hit=n;break;}Q.push(n);}}
    if(hit<0)return;for(let i=from[hit];i>=0&&from[i]!==-1;i=from[i])for(const n of [i,i+1,i+W])if(n%W>0&&n%W<W-1&&n<N-W&&(t[n]===obst||t[n]===3))t[n]=0;if(t[from[hit]]!==1&&!ok(t[from[hit]]))t[from[hit]]=0;}}
