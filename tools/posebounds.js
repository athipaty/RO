// node tools/posebounds.js : measures how far each 3D monster reaches from its feet in every pose and writes PB_BOX in js/posebook.js
const {player,newRoom,wait}=require('../tests/helpers'),fs=require('fs'),path=require('path');
(async()=>{const g=await player('A',newRoom(),{server:'http://127.0.0.1:9'});try{await wait(1500);
const r=await g.ev(()=>{window.__pbForce=true;PB.DP=1;const D=300,out={},cx=document.createElement('canvas');cx.width=cx.height=D*2;const g=cx.getContext('2d',{willReadFrequently:true});
  const base=__pbBase,seen={};for(const id in MOB3D){const B=MOB3D[id];if(typeof BOSS3D!=='undefined'&&BOSS3D[id])continue;if(!(B.bug||B.shag||B.robe||M3_RIG[B.rig]))continue;const d={id,size:14,col:'#888888',name:id};let L=0,U=0,W=0;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,D*2,D*2); // every pose on one picture, read once
    for(const go of [0,1])for(const al of [0,1])for(let hd=0;hd<16;hd+=2)for(const f of [0,.2,.4,.6,.8]){const gait=pbGait(B,B.k),n=10,sh={g,B,k:B.k,dp:1,hd:hd*Math.PI/8,go:!!go,alert:!!al,v:go?150:40,gait,n,T:go?gait.t||1:2.4,cols:1,w:D*2,h:D*2,ax:D,ay:D*1.4,has:[],cnt:0};
      const keep=Math.round(f*n);const s2={...sh,n:1/f||1};s2.n=n;
      // pose i at row 0: draw into cell 0
      const P0=pbPose(base,d,{...s2,cols:1,h:0,w:D*2,hh:1,g:new Proxy(g,{get(t,k){if(k==='rect')return ()=>t.rect(0,0,D*2,D*2);const v=t[k];return typeof v==='function'?v.bind(t):v;},set(t,k,v){t[k]=v;return true;}})},keep);}
      const px=g.getImageData(0,0,D*2,D*2).data;for(let y=0;y<D*2;y+=2)for(let x=0;x<D*2;x+=2)if(px[(y*D*2+x)*4+3]>10){W=Math.max(W,Math.abs(x-D)+2);if(y<D*1.4)U=Math.max(U,D*1.4-y);else L=Math.max(L,y-D*1.4+2);}
    out[id]=[Math.ceil(W),Math.ceil(U),Math.ceil(L)];}return out;});
const s=Object.entries(r).map(([k,v])=>`${k}:[${v}]`).join(',');const p=path.join(__dirname,'../js/posebook.js');let t=fs.readFileSync(p,'utf8');t=t.replace(/const PB_BOX=\{.*\};/,'const PB_BOX={'+s+'};');fs.writeFileSync(p,t);console.log(Object.keys(r).length,s);
}catch(e){console.log('ERR',e.message)}finally{await g.close();process.exit(0)}})();
