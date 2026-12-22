'use strict';
const fs=require('node:fs');
const path=require('node:path');
// p0..p42 are indexed lookup tables, not sequential time states.
// Every panel uses the same global bounds and aspect-preserving scale.
function parseTables(source){
 const decl=[...source.matchAll(/const\s+(p\d+)\s*=\s*\[/g)];
 if(decl.length!==43) throw Error('expected 43 tables p0..p42');
 return decl.map((m,i)=>{
  if(m[1]!=='p'+i) throw Error('unexpected table order '+m[1]);
  const start=m.index+m[0].length-1, end=i+1<decl.length?decl[i+1].index:source.length;
  const points=[...source.slice(start,end).matchAll(/\{\s*x\s*:\s*BigInt\(["'](0x[0-9a-f]+)["']\)\s*,\s*y\s*:\s*BigInt\(["'](0x[0-9a-f]+)["']\)/gi)]
   .map(v=>({x:BigInt(v[1]),y:BigInt(v[2])}));
  const expected=i===0?65:64;
  if(points.length!==expected) throw Error(m[1]+' expected '+expected+' points, got '+points.length);
  return {name:m[1],points};
 });
}
function project(v,min,span,extent){return span===0n?extent/2:Number((v-min)*1000000n/span)/1000000*extent;}
function render(tables){
 const all=tables.flatMap(t=>t.points);
 const minX=all.reduce((a,p)=>p.x<a?p.x:a,all[0].x), maxX=all.reduce((a,p)=>p.x>a?p.x:a,all[0].x);
 const minY=all.reduce((a,p)=>p.y<a?p.y:a,all[0].y), maxY=all.reduce((a,p)=>p.y>a?p.y:a,all[0].y);
 const sx=maxX-minX,sy=maxY-minY,palette=['#d1495b','#00798c','#edae49','#30638e','#6a994e','#9b5de5','#f15bb5'];
 let panels='';
 tables.forEach((t,i)=>{
  const ox=18+(i%7)*222,oy=45+Math.floor(i/7)*158;
  panels+='<g transform="translate('+ox+','+oy+')"><rect width="208" height="143" rx="7" fill="#fafafa" stroke="#d9dee7"/><text x="9" y="17" font-family="Arial" font-size="13" fill="#172033">'+t.name+' · '+t.points.length+' pts</text>';
  for(const p of t.points){const x=15+project(p.x,minX,sx,178),y=30+105-project(p.y,minY,sy,105);panels+='<circle cx="'+x.toFixed(3)+'" cy="'+y.toFixed(3)+'" r="1.7" fill="'+palette[i%7]+'" opacity=".75"/>';}
  panels+='</g>';
 });
 let overlay='';
 tables.forEach((t,i)=>{for(const p of t.points){const x=60+project(p.x,minX,sx,1480),y=60+970-project(p.y,minY,sy,970);overlay+='<circle cx="'+x.toFixed(3)+'" cy="'+y.toFixed(3)+'" r="2" fill="'+palette[i%7]+'" opacity=".48"/>';}});
 const matrix='<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1180" viewBox="0 0 1600 1180"><rect width="100%" height="100%" fill="white"/><text x="25" y="28" font-family="Arial" font-size="20" font-weight="bold">ECC lookup tables p0–p42 · shared global coordinate scale</text>'+panels+'</svg>';
 const scatter='<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1080" viewBox="0 0 1600 1080"><rect width="100%" height="100%" fill="white"/><text x="25" y="35" font-family="Arial" font-size="21" font-weight="bold">All 2753 lookup-table points · overlay · shared global scale</text>'+overlay+'</svg>';
 return {matrix,scatter,summary:{source:'Ecc/points.js',tableCount:tables.length,totalPoints:all.length,pointCounts:tables.map(t=>({table:t.name,points:t.points.length})),sharedGlobalTransform:true,perTableRescaling:false,temporalTrajectoryClaim:false,coordinateEncoding:'BigInt hex; integer-ratio normalization for SVG coordinates',note:'Lookup-table point sets are not sequential trajectory states. No path is inferred between tables.'}};
}
function main(){
 const input=process.argv[2]||'Ecc/points.js',out=process.argv[3]||'artifacts/ecc-lookup-table-visualization';
 const result=render(parseTables(fs.readFileSync(input,'utf8')));fs.mkdirSync(out,{recursive:true});
 fs.writeFileSync(path.join(out,'01-lookup-table-matrix.svg'),result.matrix);
 fs.writeFileSync(path.join(out,'02-all-points-overlay.svg'),result.scatter);
 fs.writeFileSync(path.join(out,'summary.json'),JSON.stringify(result.summary,null,2)+'\n');
 console.log(JSON.stringify({tables:result.summary.tableCount,totalPoints:result.summary.totalPoints,output:out}));
}
if(require.main===module)main();
module.exports={parseTables,render};
