'use strict';
// Visualize one source-faithful 43-round public-point trajectory as seven consecutive pieces.
// Whole-path scaling is a single uniform transform; piece boundaries are never independently moved.
const fs=require('node:fs');
const crypto=require('node:crypto');
const {scalarDigits,buildTrajectory}=require('./ecc-trajectory-scale-audit');
const {N}=require('./ecc-coordinate-leakage-audit');
const seed=process.argv[2]||'20270131';
const digest=crypto.createHash('sha256').update(String(seed)+':ecc-source-trajectory-multiscale-v3').digest('hex');
let state=BigInt('0x'+digest)||1n;const mask=(1n<<256n)-1n;
const next=()=>{state^=state<<13n;state&=mask;state^=state>>7n;state^=state<<17n;state&=mask;return state;};
let scalar=0n;while(scalar===0n||scalar>=N)scalar=next();
const t=buildTrajectory(scalarDigits(scalar));
const pts=t.points.map((p,i)=>({i,x:Number(p.x)/Number(1n<<200n),y:Number(p.y)/Number(1n<<200n)}));
const scaleDivisor=1n<<32n;
const floorDiv=(value,divisor)=>value>=0n?value/divisor:-((-value+divisor-1n)/divisor);
const scaledPts=t.points.map((p,i)=>({i,x:Number(floorDiv(p.x,scaleDivisor))/Number(1n<<168n),y:Number(floorDiv(p.y,scaleDivisor))/Number(1n<<168n)}));
const scaledBounds={minX:Math.min(...scaledPts.map(p=>p.x)),maxX:Math.max(...scaledPts.map(p=>p.x)),minY:Math.min(...scaledPts.map(p=>p.y)),maxY:Math.max(...scaledPts.map(p=>p.y))};
const bounds={minX:Math.min(...pts.map(p=>p.x)),maxX:Math.max(...pts.map(p=>p.x)),minY:Math.min(...pts.map(p=>p.y)),maxY:Math.max(...pts.map(p=>p.y))};
const span=Math.max(bounds.maxX-bounds.minX,bounds.maxY-bounds.minY);
const colors=['#e4572e','#17a398','#ffc914','#5b5f97','#7a9e7e','#d7263d','#2e86ab'];
const chunks=[];const scaledChunks=[];let at=0;for(let k=0;k<7;k++){const len=k===0?7:6;const start=k===0?0:at-1;const end=at+len-1;chunks.push({piece:k+1,start,end,points:pts.slice(start,end+1)});scaledChunks.push({piece:k+1,start,end,points:scaledPts.slice(start,end+1)});at+=len;}
if(at!==43||chunks.some((c,i)=>i>0&&chunks[i-1].end!==c.start)||chunks.reduce((n,c)=>n+c.points.length,0)!==49)throw Error('seven-piece partition must cover 43 rounds with six shared boundary states');
function xy(p,w,h,pad,box=bounds){const s=Math.max(box.maxX-box.minX,box.maxY-box.minY);return [pad+(p.x-box.minX)/s*(w-2*pad),h-pad-(p.y-box.minY)/s*(h-2*pad)];}
function svg(title,mode){const w=1400,h=900,pad=80;let body='';const activeChunks=mode==='scaled'?scaledChunks:chunks;const activeBounds=mode==='scaled'?scaledBounds:bounds;
 if(mode==='whole'||mode==='scaled'){
  for(const c of activeChunks){const arr=c.points.map(p=>xy(p,w,h,pad,activeBounds));body+=`<polyline points="${arr.map(v=>v.join(',')).join(' ')}" fill="none" stroke="${colors[c.piece-1]}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;const [x,y]=arr[0];body+=`<circle cx="${x}" cy="${y}" r="8" fill="${colors[c.piece-1]}"/>`;const [ex,ey]=arr[arr.length-1];body+=`<circle cx="${ex}" cy="${ey}" r="5" fill="#111"/>`;}
  body+=`<text x="80" y="45" font-size="22" fill="#222">43 rounds · 7 contiguous pieces · shared global scale</text>`;
 } else {
  const cellW=180,cellH=700,gap=12,startX=45;
  activeChunks.forEach((c,i)=>{const local={minX:Math.min(...c.points.map(p=>p.x)),maxX:Math.max(...c.points.map(p=>p.x)),minY:Math.min(...c.points.map(p=>p.y)),maxY:Math.max(...c.points.map(p=>p.y))};const arr=c.points.map(p=>xy(p,cellW,cellH,24,local)).map(([x,y])=>[x+startX+i*(cellW+gap),y+110]);body+=`<polyline points="${arr.map(v=>v.join(',')).join(' ')}" fill="none" stroke="${colors[i]}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="${startX+i*(cellW+gap)}" y="75" font-size="18" fill="#222">Piece ${i+1}</text><text x="${startX+i*(cellW+gap)}" y="98" font-size="13" fill="#555">rounds ${c.start+1}-${c.end+1}</text>`;});
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${mode==='pieces'?1500:w}" height="${h}" viewBox="0 0 ${mode==='pieces'?1500:w} ${h}"><rect width="100%" height="100%" fill="white"/><text x="80" y="35" font-family="Arial" font-size="26" font-weight="bold" fill="#111">${title}</text>${body}</svg>`;
}
fs.mkdirSync('artifacts/ecc-seven-piece-visualization',{recursive:true});
fs.writeFileSync('artifacts/ecc-seven-piece-visualization/01-full-route-split-7.svg',svg('Complete route split into seven pieces','whole'));
fs.writeFileSync('artifacts/ecc-seven-piece-visualization/02-whole-route-scaled-then-split.svg',svg('Whole-route uniform scaling, then seven-piece split','scaled'));
fs.writeFileSync('artifacts/ecc-seven-piece-visualization/03-seven-pieces-individually-fitted.svg',svg('Pieces independently fitted (visual comparison only)','pieces'));
const roundCounts=chunks.map((c,i)=>i===0?7:6);const maxRemainder=t.points.reduce((m,p)=>{const r=[p.x%scaleDivisor,p.y%scaleDivisor].reduce((a,v)=>v>a?v:a,0n);return r>m?r:m;},0n);
const continuity=chunks.slice(0,-1).every((c,i)=>c.end===chunks[i+1].start);
fs.writeFileSync('artifacts/ecc-seven-piece-visualization/summary.json',JSON.stringify({curve:'secp256k1',seed,samples:1,rounds:43,pieces:7,pieceRoundCounts:roundCounts,pieceStatePointCounts:chunks.map(c=>c.points.length),stateIndexRanges:chunks.map(c=>[c.start+1,c.end+1]),sharedBoundaryStates:chunks.length-1,uniqueRoundCoverage:chunks.reduce((n,c)=>n+c.points.length,0)-(chunks.length-1),continuousPartition:continuity,scaleTransform:'mathematical floor division of every signed x/y coordinate by 2^32, applied once to the complete route before partitioning',maxCoordinateRemainder:maxRemainder.toString(),warning:'The whole-route scaling is a visualization transform, not ECC scalar multiplication. Independent piece fitting intentionally destroys relative placement and is shown only as a contrast.'},null,2));
