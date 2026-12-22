'use strict';
// Render the repository's 43 ECC lookup tables as point sets.
// Important: table order is NOT asserted to be a temporal ECC trajectory.
// All panels share one global coordinate transform; no per-table fitting.
const fs = require('node:fs');
const path = require('node:path');

function parseTables(source) {
  const declarations = [...source.matchAll(/const\s+(p\d+)\s*=\s*\[/g)];
  if (declarations.length !== 43) throw new Error('expected p0..p42 (43 tables)');
  const tables = [];
  for (let i = 0; i < declarations.length; i++) {
    const name = declarations[i][1];
    if (name !== 'p' + i) throw new Error('unexpected table order at ' + name);
    const start = declarations[i].index + declarations[i][0].length - 1;
    const end = i + 1 < declarations.length ? declarations[i + 1].index : source.length;
    const chunk = source.slice(start, end);
    const points = [...chunk.matchAll(/\{\s*x\s*:\s*BigInt\(["'](0x[0-9a-f]+)["']\)\s*,\s*y\s*:\s*BigInt\(["'](0x[0-9a-f]+)["']\)/gi)]
      .map(m => ({ x: BigInt(m[1]), y: BigInt(m[2]) }));
    if (points.length !== (i === 0 ? 65 : 64)) {
      throw new Error(name + ' expected ' + (i === 0 ? 65 : 64) + ' points, got ' + points.length);
    }
    tables.push({ name, points });
  }
  return tables;
}

function ratio(value, min, span, extent) {
  if (span === 0n) return extent / 2;
  return Number(((value - min) * 1000000n) / span) / 1000000 * extent;
}

function render(tables) {
  const all = tables.flatMap(t => t.points);
  const minX = all.reduce((v,p) => p.x < v ? p.x : v, all[0].x);
  const maxX = all.reduce((v,p) => p.x > v ? p.x : v, all[0].x);
  const minY = all.reduce((v,p) => p.y < v ? p.y : v, all[0].y);
  const maxY = all.reduce((v,p) => p.y > v ? p.y : v, all[0].y);
  const spanX = maxX - minX, spanY = maxY - minY;
  const palette = ['#d1495b','#00798c','#edae49','#30638e','#6a994e','#9b5de5','#f15bb5'];
  const w = 1600, h = 1180, cols = 7, rows = 7, cellW = 220, cellH = 155;
  let panels = '';
  tables.forEach((table, index) => {
    const col = index % cols, row = Math.floor(index / cols);
    const ox = 20 + col * cellW, oy = 45 + row * cellH;
    const innerW = 180, innerH = 105, padX = 18, padY = 28;
    panels += '<g transform="translate(' + ox + ',' + oy + ')">';
    panels += '<rect x="0" y="0" width="205" height="140" rx="7" fill="#fafafa" stroke="#d9dee7"/>';
    panels += '<text x="10" y="18" font-family="Arial" font-size="13" fill="#172033" font-weight="bold">' + table.name + ' · ' + table.points.length + ' pts</text>';
    for (const p of table.points) {
      const x = padX + ratio(p.x,minX,spanX,innerW);
      const y = padY + innerH - ratio(p.y,minY,spanY,innerH);
      panels += '<circle cx="' + x.toFixed(3) + '" cy="' + y.toFixed(3) + '" r="1.65" fill="' + palette[index%palette.length] + '" opacity="0.72"/>';
    }
    panels += '</g>';
  });
  let overlay = '';
  tables.forEach((table,index) => {
    for (const p of table.points) {
      const x = 70 + ratio(p.x,minX,spanX,1460);
      const y = 70 + 980 - ratio(p.y,minY,spanY,980);
      overlay += '<circle cx="' + x.toFixed(3) + '" cy="' + y.toFixed(3) + '" r="2.2" fill="' + palette[index%palette.length] + '" opacity="0.52"/>';
    }
  });
  const header = '<text x="30" y="28" font-family="Arial" font-size="20" font-weight="bold" fill="#172033">ECC lookup tables p0–p42 · 43 indexed point sets · shared global scale</text>';
  const matrix = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '"><rect width="100%" height="100%" fill="white"/>' + header + panels + '</svg>';
  const scatter = '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1100" viewBox="0 0 1600 1100"><rect width="100%" height="100%" fill="white"/><text x="30" y="35" font-family="Arial" font-size="22" font-weight="bold" fill="#172033">All lookup-table points · overlay · one global coordinate transform</text>' + overlay + '</svg>';
  return { matrix, scatter, summary: {
    source: 'Ecc/points.js', tableCount: tables.length,
    pointCounts: tables.map(t => ({ table:t.name, points:t.points.length })),
    totalPoints: all.length, sharedGlobalTransform: true,
    perTableRescaling: false, temporalTrajectoryClaim: false,
    coordinateEncoding: 'BigInt hex parsed exactly; normalized with integer ratios for SVG placement',
    note: 'These are lookup-table point sets, not 43 sequential trajectory states. Connecting table entries or table names as a path would be an unsupported interpretation.'
  }};
}

function main() {
  const input = process.argv[2] || 'Ecc/points.js';
  const out = process.argv[3] || 'artifacts/ecc-lookup-table-visualization';
  const tables = parseTables(fs.readFileSync(input,'utf8'));
  const result = render(tables);
  fs.mkdirSync(out,{recursive:true});
  fs.writeFileSync(path.join(out,'01-lookup-table-matrix.svg'),result.matrix);
  fs.writeFileSync(path.join(out,'02-all-points-overlay.svg'),result.scatter);
  fs.writeFileSync(path.join(out,'summary.json'),JSON.stringify(result.summary,null,2)+'\n');
  process.stdout.write(JSON.stringify({tables:result.summary.tableCount,totalPoints:result.summary.totalPoints,output:out})+'\n');
}
if (require.main === module) main();
module.exports = { parseTables, render };
