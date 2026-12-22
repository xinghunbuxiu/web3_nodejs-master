'use strict';
// Source-faithful visualization: 43 intermediate R states from literal Ecc/eth.js,
// plus the separate 85-point PnPoints decomposition polyline.
const fs=require('node:fs');
const {audit}=require('./ecc-source-trajectory-provenance');
const seed=process.argv[2]||'20261222';
const report=audit({seed});
const parse=list=>list.map(v=>({i:v.round-1,x:BigInt('0x'+v.x),y:BigInt('0x'+v.y)}));
const route=parse(report.combTrajectory);
const pn=report.pnDisplaySequence.map((v,i)=>({i,role:v.role,round:v.round,x:BigInt('0x'+v.x),y:BigInt('0x'+v.y)}));
if(route.length!==43||pn.length!==85)throw new Error('source route cardinality mismatch');
const pieces=[];for(let k=0;k<7;k++){const start=k*6,end=Math.min(start+6,42);pieces.push({piece:k+1,start,end,points:route.slice(start,end+1)});}
if(pieces.some((p,i)=>p.points.length!==7||p.start!==(i?pieces[i-1].end:0)))throw new Error('seven-piece split must have seven points per piece and one shared boundary');
const all=[...route,...pn],minX=all.reduce((m,p)=>p.x<m?p.x:m,all[0].x),minY=all.reduce((m,p)=>p.y<m?p.y:m,all[0].y);
const xy=p=>({x:Number((p.x-minX)>>200n),y:Number((p.y-minY)>>200n)});
for(const p of all)Object.assign(p,xy(p));
const bounds=pts=>({minX:Math.min(...pts.map(p=>p.x)),maxX:Math.max(...pts.map(p=>p.x)),minY:Math.min(...pts.map(p=>p.y)),maxY:Math.max(...pts.map(p=>p.y))});
const colors=['#e4572e','#17a398','#ffc914','#5b5f97','#7a9e7e','#d7263d','#2e86ab'];
function svg(title,pts,lines,w=1500,h=950){const pad=85,b=bounds(pts),s=Math.max(b.maxX-b.minX,b.maxY-b.minY)||1;const pos=p=>[pad+(p.x-b.minX)/s*(w-2*pad),h-pad-(p.y-b.minY)/s*(h-2*pad)];let body='';
for(const line of lines){const q=line.points.map(pos);body+=`<polyline points="${q.map(v=>v.join(',')).join(' ')}" fill="none" stroke="${line.color||'#222'}" stroke-width="${line.width||4}" stroke-linecap="round" stroke-linejoin="round" opacity="${line.opacity||1}"/>`;q.forEach((v,i)=>{if(line.markers)body+=`<circle cx="${v[0]}" cy="${v[1]}" r="${i===0||i===q.length-1?6:3}" fill="${line.color||'#222'}"/>`;});}
return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="white"/><text x="50" y="48" font-family="Arial" font-size="25" font-weight="bold" fill="#111">${title}</text>${body}</svg>`;}
const out='artifacts/ecc-source-seven-piece-visualization';fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(out+'/01-source-43-state-route.svg',svg('eth.js · 43 actual comb intermediate states',route,[{points:route,color:'#222',width:3,markers:true}]));
fs.writeFileSync(out+'/02-source-route-seven-pieces.svg',svg('43-state route · seven overlapping pieces · six shared boundaries',route,pieces.map((p,i)=>({points:p.points,color:colors[i],width:5,markers:true}))));
fs.writeFileSync(out+'/03-source-pnpoints-85-display-sequence.svg',svg('eth.js calcPnPoints · 85-point alternating decomposition display',pn,[{points:pn,color:'#5b5f97',width:3,markers:true}]));
const summary={
 curve:'secp256k1',seed,sourceFiles:report.sourceFiles,scalarPolicy:report.scalarPolicy,
 routeKind:'literal eth.js comb intermediate R states before final offset',
 routeStateCount:route.length,pieceCount:pieces.length,
 pieces:pieces.map(p=>({piece:p.piece,stateIndexRange:[p.start,p.end],stateNumberRange:[p.start+1,p.end+1],pointOccurrences:p.points.length})),
 uniqueStates:route.length,pointOccurrences:pieces.reduce((n,p)=>n+p.points.length,0),
 sharedBoundaryCount:pieces.length-1,sharedBoundaryIndices:pieces.slice(1).map(p=>p.start),
 pnPointsCount:pn.length,pnPointsKind:'separate alternating residual/summand decomposition polyline; not the 43-state comb route',
 warning:'Synthetic deterministic scalar fixture; this validates source algorithm geometry, not an unknown key or a real H5 capture.'
};
fs.writeFileSync(out+'/summary.json',JSON.stringify(summary,null,2)+'\\n');
console.log(JSON.stringify(summary,null,2));
