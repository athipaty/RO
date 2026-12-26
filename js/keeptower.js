"use strict";
/* ================= Emberkeep is a tower: its floors and its Gate Warden (v2.3.672, owner request) =================
   The guild war used to be one courtyard. Now the Ember Crystal is on the fourth floor and guilds climb to it:
     1F, 2F   monsters, stronger the higher you go (they borrow monsters the game already has)
     3F       the Gate Warden: while it stands, the stairs to the top stay shut; two minutes after it falls it rises again
     4F       the zone "keep" as before: the crystal, its ring and the fights between guilds
   Outside the war the first three floors are open to anyone for hunting. Loaded after bosstough.js, so the Warden keeps
   exactly the numbers below. tools/export-tower.js gives the floors and the Warden to the game server. The rules of the
   climb, the winners' hall and the drawing are in js/keeptowerfx.js. */
THEMES.tower={...THEMES.keep,g:['#4e4a54','#524e58','#4a4650'],path:'#6e3a36',cob:'#6e6874',rock:['#38343e','#565060'],tex:'keep',rockKind:'pillar',rocky:true,dark:true};
{const F=(n,o)=>({w:n===2?72:67,h:52,theme:'tower',tower:n,music:'crypt',dungeon:-n,seed:700+n,density:0,ponds:0,...o});
Object.assign(ZONES,{
  keep1:F(1,{name:'Emberkeep 1F',lvl:'Lv 34–38 · tower',mobs:[['bonearcher',9],['gravehound',8],['emberimp',7]],links:{west:'town',east:'keep2'}}),
  keep2:F(2,{name:'Emberkeep 2F',lvl:'Lv 42–50 · tower',mobs:[['ashgolem',7],['emberhusker',9],['ashwraith',9]],links:{west:'keep1',east:'keep3'}}),
  keep3:F(3,{name:'Emberkeep 3F',lvl:'Lv 48 · Gate Warden',mobs:[['gatewarden',1],['emberhusker',4,'gatewarden']],links:{west:'keep2',east:'keep'},spawnFrom:46})});}
// gate:true keeps it out of daily quests, bounties and the boss board: it belongs to the tower
MOBS.gatewarden={id:'gatewarden',name:'The Gate Warden',lv:48,hp:90000,atk:200,def:70,flee:52,hit:108,exp:14000,jexp:9000,spd:62,aggro:true,size:27,shape:'golem',col:'#8a5a3a',el:'fire',
  boss:true,mini:true,gate:true,calls:true,respawn:120,enrage:.5,sigChance:.02,_box:1,_bal:1,_bal3:1,_tough:1,
  drops:[['orange',1],['blue',.5],['emberore',.12],['glintstone',.12]],sig:{kind:'armor',b:{def:7,vit:2,maxhp:120},txt:'+7 DEF, +2 VIT, +120 Max HP'}};
ITEMS.gatewarden_sig={name:'The Gate Warden Sigil',type:'sigil',kind:'armor',b:MOBS.gatewarden.sig.b,price:600,col:'#ffcf5a',g:'✦',desc:'Socket into an armor: +7 DEF, +2 VIT, +120 Max HP.'};
/* (v2.3.672, owner request) every floor is a maze: cells of 4 x 4 tiles with a wall between them, cut to a round tower.
   The maze is grown from a fixed seed (the same for every player and for the game server), and a few dead ends are opened
   again so there is more than one way through. 3F ends in the Gate Warden's room. Tests: tests/keeptower.test.js */
const TOWER_MAZE={1:{C:12,R:9,seed:11},2:{C:13,R:9,seed:3},3:{C:12,R:9,seed:3,room:[7,2,11,6]}};
/* (v2.3.678, owner request) during a guild war the walls along the middle fall: a wide way runs straight from stairs to
   stairs through a square with the floor's flag. The maze round it stays, to go round behind someone. TOWER_WAR.on: which
   of the two maps is made (switched by js/warfloors.js); c = the cell the flag stands in. The game server gets the war map
   and the flags from here too (tools/export-world.js). */
const TOWER_WAR={on:false},TOWER_FLAG={1:{c:6},2:{c:6},3:{c:4}},TOWER_FLAG_R=4;
function towerFlag(n){const q=TOWER_MAZE[n].R>>1;return {x:(4+TOWER_FLAG[n].c*5+2)*TILE,y:(4+q*5+2)*TILE,r:TOWER_FLAG_R*TILE};}
function towerFloor(zone,set){const D=zone.D,M=TOWER_MAZE[D.tower],{C,R,room}=M,r=seeded(M.seed),mid=R>>1,O=4;
  const inR=(c,q)=>!!room&&c>=room[0]&&c<=room[2]&&q>=room[1]&&q<=room[3];
  const ok=(c,q)=>c>=0&&q>=0&&c<C&&q<R&&(((c+.5-C/2)/(C/2))**2+((q+.5-R/2)/(R/2))**2<1.02||inR(c,q)||q===mid);
  const open=new Set(),key=(a,b,c,d)=>a<c||b<d?a+','+b+','+c+','+d:c+','+d+','+a+','+b,join=(a,b,c,d)=>open.add(key(a,b,c,d)),joined=(a,b,c,d)=>open.has(key(a,b,c,d)),N=[[1,0],[-1,0],[0,1],[0,-1]];
  const seen=new Set(['0,'+mid]),st=[[0,mid]];
  while(st.length){const [c,q]=st[st.length-1],n=N.map(([x,y])=>[c+x,q+y]).filter(([x,y])=>ok(x,y)&&!inR(x,y)&&!seen.has(x+','+y));
    if(!n.length){st.pop();continue;}const [x,y]=n[Math.floor(r()*n.length)];join(c,q,x,y);seen.add(x+','+y);st.push([x,y]);}
  for(let q=0;q<R;q++)for(let c=0;c<C;c++){if(!ok(c,q)||inR(c,q))continue;const ways=N.filter(([x,y])=>joined(c,q,c+x,q+y)).length;
    if(ways===1&&!(c===0&&q===mid)&&r()<.25){const n=N.filter(([x,y])=>ok(c+x,q+y)&&!inR(c+x,q+y)&&!joined(c,q,c+x,q+y));if(n.length){const [x,y]=n[Math.floor(r()*n.length)];join(c,q,c+x,q+y);}}}
  if(room){for(let q=room[1];q<=room[3];q++)for(let c=room[0];c<=room[2];c++)for(const [x,y] of [[1,0],[0,1]])if(inR(c+x,q+y))join(c,q,c+x,q+y);
    for(const q of [room[1],room[3]])join(room[0]-1,q,room[0],q);} // two doors into the Warden's room
  const X=c=>O+c*5,W=zone.w,H=zone.h; // the first floor tile of a cell; its walls are the tiles before and after its four
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)set(x,y,3);
  for(let q=0;q<R;q++)for(let c=0;c<C;c++)if(ok(c,q))for(let y=-1;y<=4;y++)for(let x=-1;x<=4;x++)set(X(c)+x,X(q)+y,4);
  for(let q=0;q<R;q++)for(let c=0;c<C;c++)if(ok(c,q)){for(let y=0;y<4;y++)for(let x=0;x<4;x++)set(X(c)+x,X(q)+y,0);
    if(joined(c,q,c+1,q))for(let y=0;y<4;y++)set(X(c)+4,X(q)+y,0);if(joined(c,q,c,q+1))for(let x=0;x<4;x++)set(X(c)+x,X(q)+4,0);
    if(inR(c,q)&&inR(c+1,q+1))set(X(c)+4,X(q)+4,0);}
  const lay=(c,q,v)=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++)set(X(c)+x,X(q)+y,v);};
  if(TOWER_WAR.on){const end=room?room[0]:C-1,f=TOWER_FLAG[D.tower].c;
    for(let y=X(mid-1);y<X(mid+1)+4;y++)for(let x=X(f-1);x<X(f+1)+4;x++)set(x,y,0);
    for(let x=X(0);x<X(end);x++)for(let y=0;y<4;y++)set(x,X(mid)+y,y===1||y===2?1:0);
    for(let y=X(mid-1);y<X(mid+1)+4;y++)for(let x=X(f-1);x<X(f+1)+4;x++)if(Math.hypot(x+.5-X(f)-2,y+.5-X(mid)-2)<=TOWER_FLAG_R+.3)set(x,y,6);
    zone.flag=towerFlag(D.tower);}
  lay(0,mid,1);lay(C-1,mid,1);if(room)for(let x=X(room[0]);x<X(C-1);x++)for(let y=1;y<3;y++)set(x,X(mid)+y,1);
  zone.outer=(x,y)=>{for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const n=zone.t[(y+j)*W+x+i];if(n===3||n===undefined)return true;}return false;};
  zone.portals.push({x:(X(0)+.9)*TILE,y:(X(mid)+2)*TILE,to:D.links.west,side:'west'},{x:(X(C-1)+(room?2.4:3.1))*TILE,y:(X(mid)+2)*TILE,to:D.links.east,side:'east'});
  zone.spawn={x:(X(0)+3.4)*TILE,y:(X(mid)+2)*TILE};}
