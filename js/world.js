"use strict";
// building keepers stand beside the door (in tiles from its middle), so they never hide the sign above it
const NPC_BESIDE=1.9;
/* ================= state ================= */
let loot=[], lootId=0, hoverLoot=null;
let wbMob=null; // the world boss in this region, when the server has one here
let P=null, S=null, zoneId='town', Z=null, mobs=[], fx=[], texts=[], shots=[], now=0, running=false;
const zoneCache={};
let uid=1;

function newPlayer(name){
  return {name:name||'Wanderer',cls:'novice',lv:1,exp:0,jl:1,jexp:0,st:{str:1,agi:1,vit:1,int:1,dex:1,luk:1},statPts:24,skillPts:1,skills:{},
    gold:200,storage:[],friends:[],inv:[{id:'red',n:6},{id:'scroll',n:1}],eq:{weapon:{id:'club',uid:uid++,s:[]},armor:{id:'tunic',uid:uid++,s:[]},accessory:null,head:null,face:null,mouth:null},quest:null,
    hp:1,sp:1,zone:'town',x:0,y:0,visited:['town'],buffs:{},cd:{},ail:{},
    path:[],target:null,npcGoal:null,queued:null,atkT:0,face:1,walkT:0,moving:false,sitting:false,dead:false,regenAcc:0};
}

/* ================= zone generation ================= */
// (v2.3.75) a road that runs off the edge of a region where there is no gate looked like a way through. Such a road now
// ends a few tiles short of the edge, the ground there taking the look of the land beside it (trees, rocks or grass).
function roadEnds(z){const W=z.w,H=z.h,t=z.t,road=v=>v===1||v===6,DEPTH=5;
  const at=(s,c,d)=>s==='north'?[c,d]:s==='south'?[c,H-1-d]:s==='west'?[d,c]:[W-1-d,c];
  for(const s of ['north','south','west','east']){const len=s==='north'||s==='south'?W:H,cells=[];
    for(let c=0;c<len;c++){const [x0,y0]=at(s,c,0),[x1,y1]=at(s,c,1);if(road(t[y0*W+x0])||road(t[y1*W+x1]))cells.push(c);}
    const runs=[];for(const c of cells){const r=runs[runs.length-1];if(r&&c===r[1]+1)r[1]=c;else runs.push([c,c]);}
    for(const [r0,r1] of runs){
      const gate=z.portals.some(p=>{const px=p.x/TILE,py=p.y/TILE,on=s==='north'?py<4:s==='south'?py>H-4:s==='west'?px<4:px>W-4,c=s==='north'||s==='south'?px:py;return on&&c>=r0-3&&c<=r1+3;});
      if(gate)continue;
      for(let d=0;d<DEPTH;d++){
        // the land beside the road at this depth
        let fillV=0;for(const c of [r0-3,r1+3,r0-2,r1+2])if(c>=0&&c<len){const [x,y]=at(s,c,d),v=t[y*W+x];if(!road(v)){fillV=v;break;}}
        for(let c=Math.max(0,r0-2);c<=Math.min(len-1,r1+2);c++){const [x,y]=at(s,c,d);if(road(t[y*W+x]))t[y*W+x]=fillV;}}}}}
function getZone(id){
  if(zoneCache[id])return zoneCache[id];
  // the invasion's battlefield is the town itself, without its people and gates
  if(id==='siege'){const a=getZone('town'),z={id,D:ZONES.siege,w:a.w,h:a.h,t:Uint8Array.from(a.t),portals:[],npcs:[],buildings:a.buildings.map(b=>({...b})),spawn:{x:17.5*TILE,y:17.5*TILE},spawnTiles:a.spawnTiles,reach:a.reach};
    renderZone(z,seeded(7));return zoneCache.siege=z;}
  const D=ZONES[id], W=D.w, H=D.h, r=seeded(D.seed||7), t=new Uint8Array(W*H);
  const set=(x,y,v)=>{if(x>=0&&y>=0&&x<W&&y<H)t[y*W+x]=v;};
  const get=(x,y)=>(x<0||y<0||x>=W||y>=H)?2:t[y*W+x];
  const obst=(D.theme==='dunes'||D.theme==='crypt'||D.theme==='cave'||D.theme==='arena'||D.theme==='keep'||D.theme==='heights'||D.theme==='caldera'||D.theme==='molten'||(THEMES[D.theme]&&THEMES[D.theme].rocky))?4:2;
  const zone={id,D,w:W,h:H,t,portals:[],npcs:[],buildings:[],spawn:null};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(x===0||y===0||x===W-1||y===H-1)set(x,y,obst);
  if(D.theme==='town'&&id==='capital'){
    // v1.35.0 Aurelmark: four districts on green lawns, two broad paved avenues crossing at a round royal plaza with the
    // great fountain in the middle; paved forecourts and walks to every door; flower hedges between district and avenue.
    // Trees only on the far (north and west) edges, so nothing stands between the camera and the people.
    const fill=(x0,y0,x1,y1,v)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)set(x,y,v);};
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(x===1||y===1){if(r()<.7)set(x,y,2);}else if(x===W-2||y===H-2){}else set(x,y,r()<.05?7:0);}
    for(let y=24;y<=38;y++)for(let x=3;x<=24;x++)if(r()<.14)set(x,y,7);          // Noble Gardens: a royal garden, no buildings (v1.35.1)
    for(let y=3;y<=H-4;y++)for(let x=3;x<=W-4;x++)if(Math.hypot(x+.5-8,(y+.5-35)*1.2)<3.4)set(x,y,3); // the garden pond (v2.3.440: in Noble Gardens below the Dye & Wardrobe)
    for(let k=3;k<=W-4;k++){if(k<23||k>32){set(k,18,7);set(k,23,7);}}for(let k=3;k<=H-4;k++)if(k<16||k>25){set(25,k,7);set(30,k,7);} // hedges
    fill(D.links.west?0:2,19,W-1,22,6);fill(26,2,29,H-3,6);                                     // the two avenues (the east one runs out of the gate)
    fill(14,34,25,35,6);                                                          // a walk from the bandstand to the avenue (v2.3.440)
    for(let y=12;y<=30;y++)for(let x=19;x<=37;x++)if(Math.hypot(x+.5-28,y+.5-21)<7.2)set(x,y,6); // the royal plaza
    // v2.3.440 (user request: rebuild the capital round what a hero comes for, like Hearthvale):
    //   Artisans' Row (north-west): every way to make gear stronger side by side: the Forge Royal (refining past +7),
    //       the Sigil Forge and the Hall of Awakening (v2.3.761, owner request: by the west wall, where it hides no other building)
    //   Market Gate (north-east), by the road in from Hearthvale: the Aurel Market to restock and the Royal Stables to ride out
    //   Scholars' Quarter (south-east): the Grand Library, the Alchemist and Seer Valen (rebirth)
    //   Noble Gardens (south-west): the Dye & Wardrobe, a bandstand and the pond
    const B=[{x:23,y:2,w:10,h:7,name:'Royal Palace',roof:'#2a4a8a',npc:{name:'Herald Cassian',role:'palace',col:'#2a4a8a',hair:'#e8d8b0'}}, // v1.37.0 at the head of the avenue
             {x:3,y:4,w:7,h:5,name:'Forge Royal',roof:'#5a4a42',npc:{name:'Smith Garrow',role:'smith',col:'#6a5040',hair:'#8a5a2b'}},
             {x:11,y:4,w:6,h:5,name:'Sigil Forge',roof:'#2e6e6a',npc:{name:'Sigilwright Dorn',role:'fuse',col:'#4a5a6a',hair:'#e8e8e8'}}, // Dorn is back at the right of the door (v2.3.761): the Hall no longer hides him
             {x:3,y:12,w:7,h:5,name:'Hall of Awakening',roof:'#6a4aa8',npc:{name:'Awakener Liora',role:'awaken',col:'#e8e0f4',hair:'#c8b0ff'}},
             {x:34,y:4,w:8,h:5,name:'Aurel Market',roof:'#a8452e',npc:{name:'Merchant Tavi',role:'shop',col:'#c86a3a',hair:'#3a2a1a'}},
             {x:45,y:4,w:7,h:5,name:'Royal Stables',roof:'#2a4a8a',npc:{name:'Stablemaster Rowan',role:'stables',col:'#6a4a2a',hair:'#c86a2a'}},
             {x:33,y:25,w:10,h:6,name:'Grand Library',roof:'#2e4f6e',npc:{name:'Librarian Oren',role:'library',col:'#3b5a7a',hair:'#c8c8c8'}},
             {x:45,y:26,w:6,h:5,name:"Alchemist's Laboratory",roof:'#4a7a4a',npc:{name:'Alchemist Verena',role:'alchemy',col:'#3a6a4a',hair:'#e8a040'}},
             {x:5,y:25,w:7,h:5,name:'Dye & Wardrobe',roof:'#5a3a8a',npc:{name:'Dyer Celestine',role:'gemcut',col:'#c86ab0',hair:'#f0c8e8'}}];
    for(const b of B){const fy=b.y+b.h,cx=Math.floor(b.x+b.w/2);
      fill(b.x,fy,b.x+b.w-1,fy+1,6);                                             // a paved forecourt along the front
      if(fy<19)fill(cx-1,fy,cx,18,6);else fill(cx-1,23,cx,b.y-1,6);              // and a walk to the avenue
      fill(b.x,b.y,b.x+b.w-1,fy-1,5);zone.buildings.push(b);
      zone.npcs.push({...b.npc,x:(b.x+b.w/2+NPC_BESIDE*(b.npcSide||1))*TILE,y:(b.y+b.h)*TILE+20});}
    // (v2.3.440) a bandstand in Noble Gardens, where the Travelling Bard plays (drawn by js/aurelmark2.js)
    {const g={x:15,y:29,w:5,h:5,name:'',roof:'#f4efe2',kind:'bandstand'};fill(g.x,g.y,g.x+g.w-1,g.y+g.h-1,5);zone.buildings.push(g);}
    // the great fountain stands in the middle of the plaza (drawn by capbldg.js; a building so it blocks and sorts right)
    {const f={x:26,y:19,w:4,h:4,name:'',roof:'#cfc6b4',kind:'fountain'};fill(f.x,f.y,f.x+f.w-1,f.y+f.h-1,5);zone.buildings.push(f);}
    zone.signs=[{x:23.4,y:16.4,name:"Artisans' Row"},{x:32.6,y:16.4,name:'Market Gate'},{x:23.4,y:25.6,name:'Noble Gardens'},{x:32.6,y:25.6,name:"Scholars' Quarter"}];
    zone.npcs.push({name:'Seer Valen',role:'rebirth',col:'#e8c25a',hair:'#f4efe2',x:43.6*TILE,y:33.4*TILE}); // (v2.3.440) beside the Library
    // v1.37.1 the city wall instead of the ring of trees: a tall crenellated wall with watchtowers on the far (north and
    // west) sides, a low parapet on the near (south and east) sides so it never hides anyone, and the east gate's two
    // towers either side of the road to Hearthvale. Drawn in sections by capbldg.js (only those on screen).
    const wg=!!D.links.west; // v1.47.0 a west gate too, the road to Goldleaf Downs
    for(let x=0;x<W;x++){set(x,0,5);set(x,1,5);set(x,H-1,5);}for(let y=0;y<H;y++){if(!wg||y<19||y>22){set(0,y,5);set(1,y,5);}if(y<19||y>22)set(W-1,y,5);}
    for(let y=2;y<H-1;y++)if(get(2,y)===2)set(2,y,0);for(let x=2;x<W-1;x++)if(get(x,2)===2)set(x,2,0);
    fill(W-2,17,W-1,18,5);fill(W-2,23,W-1,24,5);if(wg){fill(0,17,1,18,5);fill(0,23,1,24,5);}
    const wall=(x,y,w,h,side,tower)=>zone.buildings.push({x,y,w,h,name:'',roof:'#c8c0b0',kind:'wall',side,tower});
    for(let x=0;x<W;x+=8)wall(x,0,Math.min(8,W-x),2,'n',x%16===0);
    zone.buildings[zone.buildings.length-1].towerEnd=1;                                  // the north-east corner tower
    if(!wg)for(let y=2;y<H;y+=8)wall(0,y,2,Math.min(8,H-y),'w',y>2&&(y-2)%16===0);
    else for(const [y0,y1] of [[2,17],[25,H]])for(let y=y0;y<y1;y+=8)wall(0,y,2,Math.min(8,y1-y),'w',y===25);
    zone.buildings[zone.buildings.length-1].towerEnd=1;                                  // the south-west corner tower
    // (v2.3.168, user request) a south gate at the foot of the long avenue: the road to the Old Orchard, between two towers
    const sg=D.links.south;
    if(!sg)for(let x=2;x<W;x+=8)wall(x,H-1,Math.min(8,W-x),1,'s',false);
    else for(const [x0,x1] of [[2,24],[32,W]])for(let x=x0;x<x1;x+=8)wall(x,H-1,Math.min(8,x1-x),1,'s',false);
    for(const [y0,y1] of [[2,17],[25,H-1]])for(let y=y0;y<y1;y+=8)wall(W-1,y,1,Math.min(8,y1-y),'e',false);
    for(const y of [17,23])zone.buildings.push({x:W-2,y,w:2,h:2,name:'',roof:'#c8c0b0',kind:'gatetower',up:y<20});
    zone.portals.push({x:(W-2+.5)*TILE,y:21*TILE,to:'town',side:'east'});
    if(wg){for(const y of [17,23])zone.buildings.push({x:0,y,w:2,h:2,name:'',roof:'#c8c0b0',kind:'gatetower',up:y<20});
      zone.portals.push({x:1.5*TILE,y:21*TILE,to:D.links.west,side:'west'});}
    if(sg){fill(26,H-3,29,H-1,6);fill(24,H-2,25,H-1,5);fill(30,H-2,31,H-1,5);
      for(const x of [24,30])zone.buildings.push({x,y:H-2,w:2,h:2,name:'',roof:'#c8c0b0',kind:'gatetower',up:true,sgate:x<28?'w':'e'});
      zone.portals.push({x:28*TILE,y:(H-1.5)*TILE,to:sg,side:'south'});
      zone.npcs.push({name:'Guard Aldric',role:'gateguard',col:'#2a4a8a',hair:'#3a2a1a',x:25.3*TILE,y:(H-5.6)*TILE},
                     {name:'Guard Mirel',role:'gateguard',col:'#2a4a8a',hair:'#c86a2a',x:30.7*TILE,y:(H-5.6)*TILE});}
    zone.spawn={x:(W-6)*TILE,y:21*TILE};
  } else if(D.theme==='town'){
    // v2.3.439 (user request: "imagine you are a player: what should each building be, to support your playing")
    // Hearthvale rebuilt around what a hero does in town, in four quarters off a fountain square:
    //   Travellers' Rest (south-west): where you arrive (Waystation, Hearth Scroll): the Waystation and the Chapel side
    //       by side, so you are healed and on your way in a few steps; Elder Hollis greets new heroes; the festival tent
    //   Market Square (south-east): everything to restock in one square: the General Store, the Smithy, the Warehouse
    //   Adventurers' Quarter (north-east): the Guild Hall (jobs), the Arena, the Keep tower (guild war), a training yard
    //   Lantern Lane (north-west): the Stylist's parlour, the mage and the veiled shade, quiet under the trees
    // The four gates stay where they were (the roads cross at the fountain); the town is larger (48 x 36).
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(x===1||y===1){if(r()<.6)set(x,y,2);}else if(x===W-2||y===H-2){}else set(x,y,r()<.04?7:0);}
    const fill=(x0,y0,x1,y1,v)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)set(x,y,v);};
    // flower hedges along the roads between the quarters (each walk runs through them)
    for(let k=2;k<=W-3;k++)if(k<14||k>25){set(k,12,7);set(k,17,7);}for(let k=2;k<=H-3;k++)if(k<9||k>20){set(17,k,7);set(22,k,7);}
    fill(0,13,W-1,16,1);fill(18,0,21,H-1,1);                                     // the two roads, gate to gate
    for(let y=8;y<=21;y++)for(let x=13;x<=26;x++)if(Math.hypot(x+.5-20,(y+.5-15)*1.1)<6.2)set(x,y,6); // the fountain square (paved)
    // Lantern Lane: trees on the far side, a dark corner for Nyx
    for(const [x,y] of [[2,8],[2,9],[9,2],[16,2],[16,3]])set(x,y,2);
    fill(5,7,15,8,1);fill(11,9,12,12,1);                                         // a lane past the parlour to the road
    // Travellers' Rest: a forecourt in front of the Waystation and the Chapel (the arrival spot), a walk to the tent, a pond
    fill(2,24,15,26,6);fill(15,17,16,24,6);fill(11,27,12,27,1);
    for(let y=27;y<=33;y++)for(let x=2;x<=8;x++)if(Math.hypot(x+.5-5,(y+.5-31)*1.25)<2.6)set(x,y,3);
    // Market Square: paved from the shop fronts down, with a walk in from the road
    fill(24,23,W-3,29,6);fill(22,17,24,23,6);
    // Adventurers' Quarter: a dirt training yard in front of the halls, a walk to the road
    fill(23,8,40,11,1);fill(30,11,31,12,1);
    const B=[{x:2,y:19,w:7,h:5,name:'Waystation',roof:'#3e7a4a',npc:{name:'Tobin the Wayfarer',role:'warp',col:'#4f8a4a',hair:'#5a3a20'}},
             {x:9,y:19,w:7,h:5,name:'Chapel',roof:'#cfc6b4',npc:{name:'Sister Maren',role:'heal',col:'#efe7d6',hair:'#e0c070'}},
             {x:24,y:19,w:7,h:4,name:'General Store',roof:'#8e3b2e',npc:{name:'Ilsa the Merchant',role:'shop',col:'#c86a3a',hair:'#8a3b1a'}},
             {x:32,y:19,w:6,h:4,name:'Smithy',roof:'#5a4a42',npc:{name:'Brannoc the Smith',role:'smith',col:'#6a5040',hair:'#2b1d16'}},
             {x:39,y:19,w:6,h:4,name:'Warehouse',roof:'#7a6a3a',npc:{name:'Wenna the Keeper',role:'storage',col:'#8a6a9a',hair:'#d86a9a'}},
             {x:23,y:2,w:8,h:5,name:'Guild Hall',roof:'#2e4f8e',npc:{name:'Guildmaster Corvin',role:'job',col:'#3b5ea8',hair:'#c8c8c8'}},
             {x:32,y:2,w:7,h:5,name:'Arena',roof:'#a8323a',npc:{name:'Arena Master Vexa',role:'arena',col:'#a8323a',hair:'#1c1c1c'}},
             {x:40,y:2,w:5,h:5,name:'Keep Tower',roof:'#5a3a8a',npc:{name:'Keep Herald Orrin',role:'keep',col:'#5a3a8a',hair:'#d8b060'}},
             {x:4,y:3,w:6,h:4,name:'Stylist',roof:'#d86a9a',npc:{name:'Lune the Stylist',role:'stylist',col:'#d86a9a',hair:'#7a4fb0'}},
             {x:11,y:2,w:5,h:5,name:'Sigil Spire',roof:'#6a5c94',npc:{name:'Spire Keeper Ondra',role:'spire',col:'#5a4a94',hair:'#cfe8f4'}}, // (v2.3.731, owner request) js/spiretower.js
             {x:10,y:28,w:5,h:4,name:'Festival Tent',roof:'#e07ab0',npc:{name:'Festival Keeper Pim',role:'festival',col:'#e07ab0',hair:'#f0c040'}}];
    for(const b of B){fill(b.x,b.y,b.x+b.w-1,b.y+b.h-1,5);
      zone.buildings.push(b);
      const nx=(b.x+b.w/2+NPC_BESIDE)*TILE, ny=(b.y+b.h)*TILE+20;
      zone.npcs.push({...b.npc,x:nx,y:ny});}
    // the fountain stands where the roads cross (drawn by capbldg.js; a building so it blocks and sorts right)
    {const f={x:18,y:13,w:4,h:4,name:'',roof:'#cfc6b4',kind:'fountain'};fill(f.x,f.y,f.x+f.w-1,f.y+f.h-1,5);zone.buildings.push(f);}
    // (v2.3.481, user request: they blocked the way) no training dummies in the yard any more
    zone.portals.push({x:(W-1.5)*TILE,y:15*TILE,to:'meadow',side:'east'});
    zone.portals.push({x:1.5*TILE,y:15*TILE,to:'capital',side:'west'});
    // the west side, toward the capital, is walled like Aurelmark, with gate towers either side of the road
    for(let y=0;y<H;y++)if(y<13||y>16){set(0,y,5);set(1,y,5);}
    {const wall=(x,y,w,h,tower,end)=>zone.buildings.push({x,y,w,h,name:'',roof:'#c8c0b0',kind:'wall',side:'w',tower,towerEnd:end});
      wall(0,0,2,6,true,false);wall(0,6,2,5,false,false);wall(0,19,2,8,false,false);wall(0,27,2,H-27,false,true);
      for(const y of [11,17])zone.buildings.push({x:0,y,w:2,h:2,name:'',roof:'#c8c0b0',kind:'gatetower',up:y<13});}   // #32 the west gate leads to the capital, Aurelmark
    zone.portals.push({x:20*TILE,y:1.5*TILE,to:'heights',side:'north'});   // v1.17.0 Windwhistle Heights
    zone.portals.push({x:20*TILE,y:(H-1.5)*TILE,to:'farms',side:'south'}); // and Willowmere Farms
    // quarter signposts where each quarter meets the square (drawn by drawObj, kind 'dsign')
    zone.signs=[{x:15.2,y:10.6,name:'Lantern Lane'},{x:24.8,y:10.6,name:'Adventurers\' Quarter'},{x:15.0,y:19.6,name:'Travellers\' Rest'},{x:23.2,y:19.8,name:'Market Square'}];
    zone.spawn={x:9.0*TILE,y:25.6*TILE};
  } else if(D.theme==='keep'){
    // a walled courtyard with four gates; cobbled inside, the golden capture ring around the crystal
    const [cx,cy]=KEEP_C;
    for(let y=6;y<=H-7;y++)for(let x=9;x<=W-10;x++){const edge=x===9||x===W-10||y===6||y===H-7;
      if(edge){const gate=(Math.abs(y-cy)<=1&&(x===9||x===W-10))||(Math.abs(x-cx)<=1&&(y===6||y===H-7));if(!gate)set(x,y,4);}else set(x,y,6);}
    for(let y=cy-KEEP_R-1;y<=cy+KEEP_R+1;y++)for(let x=cx-KEEP_R-1;x<=cx+KEEP_R+1;x++){const d=Math.hypot(x-cx,y-cy);if(d<=KEEP_R+.5)set(x,y,d>KEEP_R-.6?1:6);}
    for(let x=1;x<=9;x++)for(let k=-1;k<=1;k++)set(x,cy+k,1);
    // a few broken pillars to fight around
    for(const [px,py] of [[14,10],[29,10],[14,24],[29,24],[16,17],[28,17]])set(px,py,4);
    set(cx,cy,4); // the crystal stands here
    zone.portals.push({x:1.5*TILE,y:(cy+.5)*TILE,to:ZONES.keep3?'keep3':'town',side:'west'}); // (v2.3.672) the top of the tower
    zone.spawn={x:4.5*TILE,y:(cy+.5)*TILE};
  } else if(D.tower){towerFloor(zone,set); // (v2.3.672) Emberkeep's lower floors (js/keeptower.js)
  } else if(D.theme==='spire'){ // (v2.3.730) a round floor in the night sky, a low wall along the back only so nothing hides the fight
    const c=W/2;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot(x+.5-c,y+.5-c);set(x,y,d<10.4?(d<3.2||d>8.6&&d<9.6?6:0):d<11.5&&x+y+1<W-3?4:3);}
    zone.spawn={x:(c+3.4)*TILE,y:(c+3.4)*TILE};
  } else if(D.theme==='arena'){
    for(const [cx,cy] of ARENA_PITS){
      for(let y=cy-7;y<=cy+7;y++)for(let x=cx-9;x<=cx+9;x++){const q=((x-cx)/9)**2+((y-cy)/6.5)**2;if(q<1)set(x,y,6);else if(q<1.18&&(Math.abs(x-cx)>3)&&(Math.abs(y-cy)>2))set(x,y,4);}}
    for(let y=15;y<=19;y++)for(let x=0;x<W-2;x++)if(t[y*W+x]!==6)set(x,y,1);
    for(let x=21;x<=26;x++)for(let y=2;y<H-2;y++)if(t[y*W+x]===0)set(x,y,1);
    zone.portals.push({x:1.5*TILE,y:17.5*TILE,to:'town',side:'west'});
    zone.spawn={x:4.5*TILE,y:17.5*TILE};
  } else {
    const clusters=Math.floor(W*H*D.density/5);
    for(let i=0;i<clusters;i++){let cx=1+Math.floor(r()*(W-2)),cy=1+Math.floor(r()*(H-2));const n=2+Math.floor(r()*6);
      for(let k=0;k<n;k++){set(cx,cy,obst);cx+=Math.floor(r()*3)-1;cy+=Math.floor(r()*3)-1;}}
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(get(x,y)===0&&r()<D.density*.25)set(x,y,obst);else if(get(x,y)===0&&D.theme!=='crypt'&&D.theme!=='frost'&&D.theme!=='cave'&&r()<.035)set(x,y,7);}
    for(let i=0;i<D.ponds;i++){const cx=6+Math.floor(r()*(W-12)),cy=5+Math.floor(r()*(H-10)),rx=2+r()*3,ry=2+r()*2.5;
      for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2;if(q<1)set(x,y,3);}}
    // (v1.61.1) gates are not all in the middle of their edge any more: each one sits at its own place along it, between a
    // quarter and three quarters of the way (fixed per region and side, so the map is the same for everyone and the server)
    const gateAt=(side,len)=>{let h=2166136261;for(const c of id+'|gate|'+side+(D.gateSalt||''))h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>13;h=Math.imul(h,2246822507);h^=h>>>16;
      return Math.round(len*(.25+.5*((h>>>0)/4294967296)));};
    const mid=clamp(gateAt('west',H),5,H-6); let y=mid; const ys=[];
    for(let x=0;x<W;x++){ys.push(y);for(let k=-1;k<=1;k++)set(x,y+k,1);
      // (v2.3.169) the fenced stretch by a gate to Aurelmark runs straight (r() is still drawn, so the rest of the map stays the same)
      const fenceRun=(D.links.east==='capital'&&x>=W-16)||(D.links.west==='capital'&&x<=15);
      if(x>3&&x<W-4&&r()<.22&&!fenceRun){const ny=clamp(y+(r()<.5?-1:1),5,H-6);for(let k=-1;k<=1;k++)set(x,ny+k,1);y=ny;}}
    // keep border solid except at portal mouths
    for(let x=0;x<W;x++){set(x,0,obst);set(x,H-1,obst);}
    for(let yy=0;yy<H;yy++){ if(Math.abs(yy-ys[0])>1)set(0,yy,obst); if(Math.abs(yy-ys[W-1])>1)set(W-1,yy,obst); }
    if(D.links.west)zone.portals.push({x:1.5*TILE,y:(ys[0]+.5)*TILE,to:D.links.west,side:'west'});
    else for(let k=-1;k<=1;k++)set(0,ys[0]+k,obst);
    if(D.links.east)zone.portals.push({x:(W-1.5)*TILE,y:(ys[W-1]+.5)*TILE,to:D.links.east,side:'east'});
    else for(let k=-1;k<=1;k++)set(W-1,ys[W-1]+k,obst);
    zone.spawn={x:4.5*TILE,y:(ys[4]+.5)*TILE};
    // v1.17.0 a gate in the south or north edge (the regions next to Hearthvale), joined to the main road
    for(const side of ['south','north'])if(D.links[side]){const gx=clamp(gateAt(side,W),4,W-5),road=ys[gx],ey=side==='south'?H-1:0;
      for(let yy=Math.min(road,ey);yy<=Math.max(road,ey);yy++)for(let k=-1;k<=1;k++)set(gx+k,yy,1);
      const py=side==='south'?H-1.5:1.5;zone.portals.push({x:(gx+.5)*TILE,y:py*TILE,to:D.links[side],side});
      if(!D.links.west)zone.spawn={x:(gx+.5)*TILE,y:(py+(side==='south'?-3:3))*TILE};}
    // (v2.3.169, user request) the road to Aurelmark is fenced for its last twelve tiles, both sides, like the way into a city
    {const FL=12,fen=[],put=(x,y,end)=>{if(x<1||y<1||x>=W-1||y>=H-1)return;const v=get(x,y);if(v===1||v===6||v===3||v===5)return;set(x,y,5);fen.push([x,y,end?1:0]);};
      for(const side of ['north','south','east','west'])if(D.links[side]==='capital'){
        if(side==='east'||side==='west')for(let i=1;i<=FL;i++){const x=side==='east'?W-1-i:i,yr=ys[x];put(x,yr-2,i===1);put(x,yr+2,i===1);}
        else{const gx=clamp(gateAt(side,W),4,W-5),road=ys[gx];for(let i=1;i<=FL;i++){const yy=side==='north'?i:H-1-i;if(Math.abs(yy-road)<4)break;put(gx-2,yy,i===1);put(gx+2,yy,i===1);}}}
      if(fen.length)zone.fence=fen;}
    // #34 stairs down to a dungeon: a clearing south of the road, joined to it by a path
    if(D.stairs){const sx=Math.floor(W*.62),road=ys[sx],sy=clamp(road+9,road+4,H-5);
      for(let yy=road;yy<=sy;yy++)for(let k=-1;k<=1;k++)set(sx+k,yy,1);
      for(let yy=sy-2;yy<=sy+2;yy++)for(let xx=sx-2;xx<=sx+2;xx++)set(xx,yy,1);
      zone.portals.push({x:(sx+.5)*TILE,y:(sy+.5)*TILE,to:D.stairs,side:'down'});}
    // (v2.3.167, user request) the roads cut through some ponds and left tiny slivers of water (a 3-tile strip by the
    // Hearthvale gate in Willowmere Farms). A piece of pond under 10 tiles, or one only a tile thick, turns back to grass.
    // Only the random ponds above are looked at here: rivers, fords and coasts added by a region's own code stay.
    {const seen=new Uint8Array(W*H);
      for(let i=0;i<W*H;i++){if(t[i]!==3||seen[i])continue;const st=[i],c=[];seen[i]=1;
        while(st.length){const k=st.pop();c.push(k);const x=k%W,y=(k/W)|0;
          for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(!seen[n]&&t[n]===3){seen[n]=1;st.push(n);}}}
        let inner=0;for(const k of c){const x=k%W,y=(k/W)|0;if(x>0&&y>0&&x<W-1&&y<H-1&&t[k-1]===3&&t[k+1]===3&&t[k-W]===3&&t[k+W]===3)inner++;}
        if(c.length<10||inner<2)for(const k of c)t[k]=0;}}
  }
  if(typeof bgmLand==='function')bgmLand(zone,obst); // bigger regions and their places (js/bigmaps.js)
  roadEnds(zone);
  // (v2.3.814, owner request) the towns: no thin strip of grass or flowers (one or two tiles) between two pieces of paving,
  // where everyone walks across it; lawns and beds along the houses stay
  if(D.theme==='town'){const pv=i=>t[i]===1||t[i]===6,gr=i=>t[i]===0||t[i]===7;
    for(let go=1,k=0;go&&k<3;k++){go=0;const hit=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)for(const d of [1,W]){const i=y*W+x;if(!pv(i)||!gr(i+d))continue;
      if(pv(i+2*d))hit.push(i+d);else if(gr(i+2*d)&&pv(i+3*d))hit.push(i+d,i+2*d);}
      for(const i of hit){t[i]=6;go=1;}}}
  // reachable spawn tiles
  const seen=new Uint8Array(W*H), q=[]; const sx=Math.floor(zone.spawn.x/TILE), sy=Math.floor(zone.spawn.y/TILE);
  q.push(sy*W+sx); seen[sy*W+sx]=1; const spawnTiles=[];
  while(q.length){const i=q.pop(),x=i%W,yy=(i/W)|0;
    if((t[i]===0||t[i]===7)&&!zone.portals.some(p=>Math.hypot(p.x-(x+.5)*TILE,p.y-(yy+.5)*TILE)<TILE*7))spawnTiles.push(i);
    for(const [dx,dy] of DIRS.slice(0,4)){const nx=x+dx,ny=yy+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const ni=ny*W+nx;if(seen[ni]||BLOCK[t[ni]])continue;seen[ni]=1;q.push(ni);}}
  zone.spawnTiles=D.spawnFrom?spawnTiles.filter(i=>i%W>=D.spawnFrom):spawnTiles; zone.reach=seen;
  renderZone(zone, r);
  zoneCache[id]=zone; return zone;
}

function renderZone(z, r){
  const th=THEMES[z.D.theme], W=z.w, H=z.h;
  const c=document.createElement('canvas'); c.width=W*TILE; c.height=H*TILE; const g=c.getContext('2d');
  const mini=document.createElement('canvas'); mini.width=W; mini.height=H; const mg=mini.getContext('2d');
  const R=seeded(99+W*H);
  const tops=[],paths=[],waters=[],cobs=[];
  /* (v1.99.0) each tile's ground shade goes into a tiny picture laid under everything at the end, stretched smoothly, so
     the shades melt into each other instead of showing squares */
  const base=document.createElement('canvas');base.width=W;base.height=H;const bg=base.getContext('2d');
  /* (v2.3.806) the two towns paint their ground straight into the diamond view (js/townlook.js): here only what stands on it
     and the minimap are made. The same draws from R, so every tree stays as it was */
  const tw=typeof twOn==='function'&&twOn(z);if(tw){c.width=c.height=1;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=z.t[y*W+x],px=x*TILE,py=y*TILE;let mc=th.g[0];
    for(let k=v===1?13:v===7?16:v===3?9:7;k>0;k--)R();
    if(v===1)mc=th.path;if(v===6)mc=th.cob;if(v===3)mc=th.water;if(v===5)mc='#5a4a3a';if(v===2||v===4){tops.push(v===4?[px,py,'rock']:[px,py]);mc=(v===4?th.rock:th.canopy)?.[0]||'#444';}
    mg.fillStyle=mc;mg.fillRect(x,y,1,1);}}
  else for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const v=z.t[y*W+x], px=x*TILE, py=y*TILE;
    bg.fillStyle=th.g[Math.floor(R()*th.g.length)]; bg.fillRect(x,y,1,1);
    // ground texture (a theme may borrow another's with tex)
    const tx0=th.tex||z.D.theme;
    if(tx0==='dunes'||z.D.theme==='arena'){g.strokeStyle='rgba(150,110,60,.18)';g.lineWidth=1;g.beginPath();const oy=R()*TILE;g.moveTo(px,py+oy);g.quadraticCurveTo(px+16,py+oy-4,px+32,py+oy);g.stroke();}
    else if(tx0==='crypt'||tx0==='keep'){g.strokeStyle='rgba(0,0,0,.25)';g.strokeRect(px+.5,py+.5,TILE-1,TILE-1);if(R()<.15){g.beginPath();g.moveTo(px+R()*32,py+R()*32);g.lineTo(px+R()*32,py+R()*32);g.stroke();}}
    else if(tx0==='frost'){for(let k=0;k<3;k++){g.fillStyle='rgba(110,140,170,.2)';g.fillRect(px+R()*30,py+R()*30,2,2);}}
    else{for(let k=0;k<3;k++){g.fillStyle='rgba(0,40,0,.18)';const gx=px+R()*30,gy=py+R()*30;g.fillRect(gx,gy,1.5,4);g.fillRect(gx+2,gy+1,1.5,3);}}
    let mc=th.g[0];
    if(v===1){paths.push(px,py,R()*28,R()*28,R()*28,R()*28,R()*28,R()*28);mc=th.path;} /* (v1.99.0) laid after the loop with soft edges (same draws from R, so the map stays the same) */
    if(v===6){cobs.push(px,py);mc=th.cob;} /* (v1.99.2) soft edges too, laid after the loop */
    if(v===7){const cols=['#f2e46b','#f07ca0','#ffffff','#b9a0f0'];for(let k=0;k<3;k++){g.fillStyle=cols[Math.floor(R()*4)];g.beginPath();g.arc(px+4+R()*24,py+4+R()*24,2,0,7);g.fill();}}
    if(v===3){waters.push(px,py,R()*20,R()*28);mc=th.water;} /* (v1.99.2) soft shores, laid after the loop */
    if(v===2){tops.push([px,py]);mc=th.canopy?th.canopy[0]:'#333';}
    if(v===4){tops.push([px,py,'rock']);mc=th.rock?th.rock[0]:'#555';}
    if(v===5)mc='#5a4a3a';
    mg.fillStyle=mc; mg.fillRect(x,y,1,1);
  }
  if(!tw){g.save();g.globalCompositeOperation='destination-over';g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(base,0,0,W*TILE,H*TILE);g.restore();}
  if(waters.length)softLayer(g,W,H,waters,4,1,lg=>{lg.fillStyle=th.water;for(let k=0;k<waters.length;k+=4)lg.fillRect(waters[k]-TILE/2,waters[k+1]-TILE/2,TILE*2,TILE*2);
    lg.fillStyle=th.lava?'rgba(255,200,80,.35)':'rgba(255,255,255,.18)';for(let k=0;k<waters.length;k+=4)lg.fillRect(waters[k]+waters[k+2],waters[k+1]+waters[k+3],8,2);});
  /* (v1.99.2) water you can wade: a pale sandy shallow at the shore, darker toward the middle */
  if(waters.length&&!th.lava){softLayer(g,W,H,waters,4,3,lg=>{lg.fillStyle='rgba(230,215,160,.22)';lg.fillRect(0,0,W*TILE,H*TILE);},.32);
    softLayer(g,W,H,waters,4,4,lg=>{lg.fillStyle=th.water;lg.fillRect(0,0,W*TILE,H*TILE);},.6);
    softLayer(g,W,H,waters,4,5,lg=>{lg.fillStyle='rgba(0,20,50,.28)';lg.fillRect(0,0,W*TILE,H*TILE);},.88);}
  if(cobs.length)softLayer(g,W,H,cobs,2,2,lg=>{lg.fillStyle=th.cob;for(let k=0;k<cobs.length;k+=2)lg.fillRect(cobs[k]-TILE/2,cobs[k+1]-TILE/2,TILE*2,TILE*2);
    lg.strokeStyle='rgba(60,55,50,.35)';lg.lineWidth=1;for(let k=0;k<cobs.length;k+=2){const px=cobs[k],py=cobs[k+1];for(let j=0;j<2;j++){lg.strokeRect(px+.5,py+j*16+.5,15,15);lg.strokeRect(px+16.5,py+j*16+.5,15,15);}}});
  if(paths.length)softLayer(g,W,H,paths,8,0,lg=>{lg.fillStyle=th.path;for(let k=0;k<paths.length;k+=8)lg.fillRect(paths[k]-TILE/2,paths[k+1]-TILE/2,TILE*2,TILE*2);
    lg.fillStyle='rgba(0,0,0,.12)';for(let k=0;k<paths.length;k+=8)for(let j=0;j<3;j++)lg.fillRect(paths[k]+paths[k+2+j*2],paths[k+1]+paths[k+3+j*2],3,2);});
  // upright objects (drawn per frame in the isometric view, depth-sorted with characters)
  z.objs=[];
  for(const [px,py,kind] of tops){const th2=z.D.theme;let k;
    if(kind==='rock'&&th.rockKind)k=th.rockKind==='crag'?(R()<.5?'crag':'rock'):th.rockKind;else if(kind!=='rock'&&th.tree)k=th.tree;else if(kind==='rock')k=th2==='crypt'||th2==='arena'||th2==='keep'?'pillar':th2==='cave'?'rock':th2==='heights'||th2==='caldera'||th2==='molten'?(R()<.45?'crag':'rock'):(R()<.3?'cactus':'rock');else k=th2==='frost'?'pine':th2==='farms'&&R()<.3?'hay':'tree';
    z.objs.push({x:px+16,y:py+16,kind:k,v:Math.floor(R()*3),sc:.85+R()*.3});}
  for(const b of z.buildings){mg.fillStyle=b.roof;mg.fillRect(b.x,b.y,b.w,b.h);}
  if(z.fence){const has=new Set(z.fence.map(f=>f[0]+','+f[1]));
    for(const [fx,fy,end] of z.fence){const n=[];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]])if(has.has((fx+dx)+','+(fy+dy))&&(dx===0||dy===0||!has.has((fx+dx)+','+fy)&&!has.has(fx+','+(fy+dy))))n.push([dx,dy]);
      z.objs.push({x:(fx+.5)*TILE,y:(fy+.5)*TILE,kind:'fence',n,end,v:0,sc:1});}}
  for(const s of z.signs||[])z.objs.push({x:s.x*TILE,y:s.y*TILE,kind:'dsign',name:s.name,v:0,sc:1});
  if(z.D.theme==='keep'){const [cx,cy]=KEEP_C;z.objs=z.objs.filter(o=>!(Math.abs(o.x-(cx*TILE+16))<1&&Math.abs(o.y-(cy*TILE+16))<1));z.objs.push({x:(cx+.5)*TILE,y:(cy+.5)*TILE,kind:'crystal',v:0,sc:1});}
  z.img=tw?null:c; z.mini=mini;
}

/* (v1.99.2 also water and paved stone) (v1.99.0) dirt paths with soft, slightly ragged edges instead of hard squares of brown on green: the path is painted
   on its own layer, then cut out by a small mask (4 cells per tile, a ragged fringe of part-see-through cells round the
   path) stretched smoothly to full size, so the dirt fades into the grass over a few pixels */
function softLayer(g,W,H,cells,step,salt,paint,lo=.32){const T=TILE,S=4,mw=W*S,mh=H*S;
  const lay=softLayer.cv||(softLayer.cv=document.createElement('canvas'));if(lay.width!==W*T||lay.height!==H*T){lay.width=W*T;lay.height=H*T;}const lg=lay.getContext('2d');
  /* (v2.3.703) all five layers share one picture, and only the parts near the path or water are cleared, cut and copied:
     strips 4 tiles high, joined sideways. The rest of the map was see-through anyway */
  const B=4,bw=Math.ceil(W/B),bh=Math.ceil(H/B),on=new Uint8Array(bw*bh),strips=[];
  for(let k=0;k<cells.length;k+=step){const tx=cells[k]/T,ty=cells[k+1]/T;for(let j=Math.max(0,Math.floor((ty-2)/B));j<=Math.min(bh-1,Math.floor((ty+3)/B));j++)for(let i=Math.max(0,Math.floor((tx-2)/B));i<=Math.min(bw-1,Math.floor((tx+3)/B));i++)on[j*bw+i]=1;}
  for(let j=0;j<bh;j++)for(let i=0;i<bw;i++)if(on[j*bw+i]){let e=i;while(e<bw&&on[j*bw+e])e++;strips.push([i*B*T,j*B*T,Math.min(W,e*B)*T-i*B*T,Math.min(H,j*B+B)*T-j*B*T]);i=e;}
  lg.setTransform(1,0,0,1,0,0);lg.globalCompositeOperation='source-over';for(const s of strips)lg.clearRect(...s);
  const m=document.createElement('canvas');m.width=mw;m.height=mh;const mg=m.getContext('2d'),id=mg.createImageData(mw,mh),a=new Uint8Array(mw*mh);
  paint(lg); /* the colour reaches half a tile past each cell, under the fringe */
  for(let k=0;k<cells.length;k+=step){const tx=cells[k]/T,ty=cells[k+1]/T;for(let yy=0;yy<S;yy++)for(let xx=0;xx<S;xx++)a[(ty*S+yy)*mw+tx*S+xx]=255;}
  /* round the corners (blur the path field twice), then wobble the edge with soft value noise about a tile across */
  let f=new Float32Array(mw*mh);for(let i=0;i<f.length;i++)f[i]=a[i]/255;
  const blur=(src,r)=>{const t=new Float32Array(src.length),o=new Float32Array(src.length);
    for(let y=0;y<mh;y++){let s=0;for(let x=-r;x<=r;x++)s+=src[y*mw+Math.min(mw-1,Math.max(0,x))];for(let x=0;x<mw;x++){t[y*mw+x]=s/(2*r+1);s+=src[y*mw+Math.min(mw-1,x+r+1)]-src[y*mw+Math.max(0,x-r)];}}
    for(let x=0;x<mw;x++){let s=0;for(let y=-r;y<=r;y++)s+=t[Math.min(mh-1,Math.max(0,y))*mw+x];for(let y=0;y<mh;y++){o[y*mw+x]=s/(2*r+1);s+=t[Math.min(mh-1,y+r+1)*mw+x]-t[Math.max(0,y-r)*mw+x];}}
    return o;};
  f=blur(blur(f,2),2);
  let seed=W*131+H*7+salt*977;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,gw=W+2,gn=new Float32Array(gw*(H+2));for(let i=0;i<gn.length;i++)gn[i]=rnd();
  const noise=(x,y)=>{const X=x/S,Y=y/S,x0=Math.floor(X),y0=Math.floor(Y),u=X-x0,v=Y-y0,su=u*u*(3-2*u),sv=v*v*(3-2*v),q=(i,j)=>gn[(j+0)*gw+i];
    return (q(x0,y0)*(1-su)+q(x0+1,y0)*su)*(1-sv)+(q(x0,y0+1)*(1-su)+q(x0+1,y0+1)*su)*sv;};
  for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){const i=y*mw+x,e=f[i]+(noise(x,y)-.5)*.35;
    const k=Math.min(1,Math.max(0,(e-lo)/.3));a[i]=(k*k*(3-2*k)*255)|0;}
  for(let i=0;i<a.length;i++)id.data[i*4+3]=a[i];mg.putImageData(id,0,0);
  lg.globalCompositeOperation='destination-in';lg.imageSmoothingEnabled=true;lg.imageSmoothingQuality='high';
  for(const s of strips){lg.save();lg.beginPath();lg.rect(...s);lg.clip();const u=T/S,x0=Math.max(0,s[0]/u-3),y0=Math.max(0,s[1]/u-3),x1=Math.min(mw,(s[0]+s[2])/u+3),y1=Math.min(mh,(s[1]+s[3])/u+3);lg.drawImage(m,x0,y0,x1-x0,y1-y0,x0*u,y0*u,(x1-x0)*u,(y1-y0)*u);lg.restore();}
  for(const s of strips)g.drawImage(lay,...s,...s);} /* a second round: copying from a picture still being drawn on makes the browser copy all of it each time */
function softLayerDone(){const c=softLayer.cv;if(c){c.width=c.height=0;softLayer.cv=null;}}

/* ================= collision & pathfinding ================= */
function blockedT(x,y){return x<0||y<0||x>=Z.w||y>=Z.h||BLOCK[Z.t[y*Z.w+x]];}
function canStand(x,y,r){
  return !blockedT(Math.floor((x-r)/TILE),Math.floor((y-r)/TILE))&&!blockedT(Math.floor((x+r)/TILE),Math.floor((y-r)/TILE))&&
         !blockedT(Math.floor((x-r)/TILE),Math.floor((y+r)/TILE))&&!blockedT(Math.floor((x+r)/TILE),Math.floor((y+r)/TILE));
}
function moveEnt(e,dx,dy,r){let moved=false;
  if(dx&&canStand(e.x+dx,e.y,r)){e.x+=dx;moved=true;}
  if(dy&&canStand(e.x,e.y+dy,r)){e.y+=dy;moved=true;}
  return moved;}
function clearLine(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/6);for(let k=1;k<=n;k++){if(!canStand(x0+(x1-x0)*k/n,y0+(y1-y0)*k/n,PR))return false;}return true;}
function findPath(sx,sy,tx,ty){
  const W=Z.w,H=Z.h;
  if(blockedT(tx,ty)){let best=null,bd=1e9;for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++)if(!blockedT(tx+dx,ty+dy)){const d=dx*dx+dy*dy;if(d<bd){bd=d;best=[tx+dx,ty+dy];}}if(!best)return null;[tx,ty]=best;}
  const N=W*H,g=new Float32Array(N).fill(1e9),from=new Int32Array(N).fill(-1),closed=new Uint8Array(N);
  const s=sy*W+sx,goal=ty*W+tx;g[s]=0;const heap=[[0,s]];
  const push=(f,i)=>{heap.push([f,i]);let k=heap.length-1;while(k>0){const pk=(k-1)>>1;if(heap[pk][0]<=heap[k][0])break;[heap[pk],heap[k]]=[heap[k],heap[pk]];k=pk;}};
  const pop=()=>{const top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;let k=0;for(;;){const l=2*k+1,r=l+1;let m=k;if(l<heap.length&&heap[l][0]<heap[m][0])m=l;if(r<heap.length&&heap[r][0]<heap[m][0])m=r;if(m===k)break;[heap[m],heap[k]]=[heap[k],heap[m]];k=m;}}return top;};
  const h=i=>{const dx=Math.abs(i%W-tx),dy=Math.abs(((i/W)|0)-ty);return Math.max(dx,dy)+.414*Math.min(dx,dy);};
  let it=0;
  while(heap.length&&it++<8000){const i=pop()[1];if(closed[i])continue;closed[i]=1;if(i===goal)break;const x=i%W,y=(i/W)|0;
    for(const [dx,dy] of DIRS){const nx=x+dx,ny=y+dy;if(blockedT(nx,ny))continue;if(dx&&dy&&(blockedT(x+dx,y)||blockedT(x,y+dy)))continue;
      const ni=ny*W+nx;if(closed[ni])continue;if(Z.lvd&&!lvTiles(Z.lvd,i,ni))continue;/* (v1.55.0) cliffs: only the stairs join two levels */const ng=g[i]+(dx&&dy?1.414:1);if(ng<g[ni]){g[ni]=ng;from[ni]=i;push(ng+h(ni),ni);}}}
  if(goal!==s&&from[goal]===-1)return null;
  const out=[];let c=goal;while(c!==s&&c!==-1){out.push({x:(c%W+.5)*TILE,y:(((c/W)|0)+.5)*TILE});c=from[c];}
  return out.reverse();
}
function pathTo(x,y,exact){
  const raw=findPath(Math.floor(P.x/TILE),Math.floor(P.y/TILE),Math.floor(x/TILE),Math.floor(y/TILE));
  if(!raw){P.path=[];return false;}
  if(exact&&canStand(x,y,PR))raw.push({x,y});
  const out=[];let cx=P.x,cy=P.y,i=0;
  while(i<raw.length){let j=raw.length-1;while(j>i&&!clearLine(cx,cy,raw[j].x,raw[j].y))j--;out.push(raw[j]);cx=raw[j].x;cy=raw[j].y;i=j+1;}
  P.path=out;P.sitting=false;return true;
}

/* ================= derived stats ================= */
function addB(b,src){if(!src)return;for(const k in src)b[k]=(b[k]||0)+src[k];}
function carryWeight(){let w=0;for(const e of P.inv)w+=itemWeight(e.id)*(e.n||1);for(const k in P.eq)if(P.eq[k])w+=itemWeight(P.eq[k].id);return w;}
// (v2.3.736, player request, numbers approved by the owner) +10 for every level, so heroes without STR can carry more as they grow
function maxWeight(){return 800+((S&&S.str)||P.st.str)*30+(P.lv||1)*10;}
function computeStats(){
  const c=CLASSES[P.cls], b={}, lv=P.lv;
  for(const slot of ['weapon','armor','accessory','acc2','head','face','mouth','shoes']){const e=P.eq[slot];if(!e)continue;const it=ITEMS[e.id];
    addB(b,{atk:it.atk||0,matk:it.matk||0,def:it.def||0});addB(b,it.b);addB(b,refineBonus(e));if(e.aw&&e.aw.k)addB(b,{[e.aw.k]:+e.aw.v||0});for(const s of e.s)if(s)addB(b,ITEMS[s].b);}
  for(const k in P.buffs)addB(b,P.buffs[k].b);
  if(typeof passiveB==='function')addB(b,passiveB()); // passive skills (js/builds.js)
  const st={};for(const k of STATS)st[k]=P.st[k]+(b[k]||0);
  const w=P.eq.weapon?ITEMS[P.eq.weapon.id]:null, bow=w&&w.wt==='bow';
  const s={...st};
  s.maxhp=Math.round(((35+lv*11)*(1+st.vit*.012)*c.hp*HP_K+(b.maxhp||0))*(1+(b.hppct||0)/100)); // HP_K: js/hpscale.js
  s.maxsp=Math.round(((10+lv*2.5)*(1+st.int*.012)*c.sp+st.int*.6+(b.maxsp||0))*(1+(b.sppct||0)/100));
  s.atk=Math.round(((bow?st.dex+(st.dex/10|0)**2+st.str/5:st.str+(st.str/10|0)**2+st.dex/5)+st.luk/5+lv/4+(b.atk||0))*(1+(b.atkpct||0)/100));
  s.matk=Math.round((st.int+(st.int/7|0)**2+lv/4+(b.matk||0))*(1+(b.matkpct||0)/100));
  s.def=Math.round((b.def||0)+st.vit/2);
  s.hit=Math.round(lv+st.dex+(b.hit||0)); s.flee=Math.round(lv+st.agi+(b.flee||0)); s.crit=+(1+st.luk*.3+(b.crit||0)).toFixed(1);
  // attack speed (v2.2.1, user request): it used to stop dead at 3.33 attacks a second (0.3 s), so more AGI, Attacks/sec
  // sigils and skills did nothing past that. Now speed above 3.33/s still counts at half value; (v2.3.59) and past
  // 5 a second (0.2 s, the old top) it keeps rising, more slowly, toward 8 a second.
  {const raw=Math.max(.02,(1.5-st.agi*.011-st.dex*.003)*c.aspd/(1+(b.aspd||0)/100)),r=1/raw,SOFT=1/.3;
    s.delay=1/softCap(r<=SOFT?r:SOFT+(r-SOFT)*.5,5,8);}
  // build stats (js/builds.js): % faster casting, extra crit damage, double attack chance, damage taken cut, healing power.
  // (v2.3.59, user request) the old hard tops (cast 70%, double 60%, damage cut 50%) are now soft: past them more still
  // counts, slowly, toward 100% / 100% / 90% (js/data.js softCap).
  s.cast=soft1(b.cast||0,...STAT_KNEE.cast);s.critdmg=b.critdmg||0;s.dbl=soft1(b.dbl||0,...STAT_KNEE.dbl);s.dmgred=soft1(b.dmgred||0,...STAT_KNEE.dmgred);s.heal=b.healpct||0;
  // (v2.3.60, user request) counters (js/pvpcounter.js): Pierce, Wound, Silence chance, True Strike, Steady cast
  s.pierce=soft1(b.pierce||0,...STAT_KNEE.pierce);s.wound=soft1(b.wound||0,...STAT_KNEE.wound);s.silence=soft1(b.silence||0,...STAT_KNEE.silence);
  s.truestrike=soft1(b.truestrike||0,...STAT_KNEE.truestrike);s.steady=soft1(b.steady||0,...STAT_KNEE.steady);
  s.magic=!!c.magic; s.ranged=bow||!!c.magic;
  s.range=c.magic?175:bow?235:44;
  s.speed=145; s.regen=s.maxhp*.004+(st.vit*.08+(b.regen||0))*HP_K; s.spregen=s.maxsp*.006+st.int*.05+(b.spregen||0);
  return s;
}

