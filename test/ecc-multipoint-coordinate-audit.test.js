'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {audit,featureRow,FEATURES,OFFSETS,INVALID_FEATURE,crossRatio,rng}=require('../research/ecc-multipoint-coordinate-audit');
const {mul,G,N,add,P}=require('../research/ecc-coordinate-leakage-audit');

function mod(a){return ((a%P)+P)%P;}
function powMod(a,e){let out=1n;a=mod(a);while(e){if(e&1n)out=mod(out*a);a=mod(a*a);e>>=1n;}return out;}
function top32(v){return Number(v>>224n);}

test('public Q+jG sequence follows the independently evaluated affine group-law recurrence',()=>{
  for(const scalar of [1n,987654321n]){
    const points=[];let current=mul(scalar);
    for(let j=0;j<OFFSETS;j++){points.push(current);current=add(current,G);}
    for(let j=0;j<OFFSETS-1;j++){
      const a=points[j],dx=mod(a.x-G.x),dy=mod(a.y-G.y);
      const lambda=dx===0n&&dy===0n
        ?mod(3n*a.x*a.x*powMod(2n*a.y,P-2n))
        :mod(dy*powMod(dx,P-2n));
      const x=mod(lambda*lambda-a.x-G.x);
      const y=mod(lambda*(a.x-x)-a.y);
      assert.deepEqual({x,y},points[j+1],`independent recurrence scalar=${scalar}, j=${j}`);
    }
  }
});

test('multipoint feature extraction uses the chord slope for Q=G followed by Q+G',()=>{
  const points=[];let current=G;
  for(let j=0;j<OFFSETS;j++){points.push(current);current=add(current,G);}
  const row=featureRow(points);
  const twoG=add(G,G);
  const firstChord=mod((twoG.y-G.y)*powMod(mod(twoG.x-G.x),P-2n));
  assert.equal(row.slope0Top32,top32(firstChord));
});

test('multipoint feature extraction uses the tangent formula for a repeated point',()=>{
  const row=featureRow(Array(OFFSETS).fill(G));
  const tangent=mod(3n*G.x*G.x*powMod(2n*G.y,P-2n));
  assert.equal(row.slope0Top32,top32(tangent));
});

test('multipoint feature extraction marks inverse-point vertical chords without inversion',()=>{
  const negativeG={x:G.x,y:P-G.y};
  const points=[G,negativeG,G,G,G,G,G,G];
  const row=featureRow(points);
  assert.equal(row.slope0Top32,INVALID_FEATURE);
  assert.equal(row.slopeDeltaTop32,INVALID_FEATURE);
});

test('deterministic xorshift PRNG remains bounded to 256 bits',()=>{
  const next=rng('123');
  assert.deepEqual([next(),next(),next(),next()],[
    133101616827n,
    141817993929058370182n,
    153446729133674535049069407619n,
    163495200111607786583952470912346881816n
  ]);
});

test('finite-field cross ratio is invariant under a Mobius coordinate transform',()=>{
  const values=[2n,5n,9n,14n],before=crossRatio(...values);
  const [a,b,c,d]=[7n,11n,13n,17n];
  const transformed=values.map(x=>mod((a*x+b)*powMod(c*x+d,P-2n)));
  assert.equal(crossRatio(...transformed),before);
});

test('multipoint feature extraction rejects infinity and malformed sequences',()=>{
  assert.throws(()=>featureRow([]),/exactly 8/);
  assert.throws(()=>featureRow(Array(OFFSETS).fill(null)),/point at infinity/);
});

test('multipoint sequence features match independently calculated field differences and slopes',()=>{
  const q=mul(12345n),points=[];
  let p=q;for(let i=0;i<OFFSETS;i++){points.push(p);p=add(p,G);}
  const row=featureRow(points);
  assert.deepEqual(Object.keys(row).sort(),FEATURES.slice().sort());

  const dx0=mod(points[1].x-points[0].x);
  const dy0=mod(points[1].y-points[0].y);
  const dx1=mod(points[2].x-points[1].x);
  const dy1=mod(points[2].y-points[1].y);
  const slope0=mod(dy0*powMod(dx0,P-2n));
  const slope1=mod(dy1*powMod(dx1,P-2n));
  assert.equal(row.dx1Top32,top32(dx0));
  assert.equal(row.dy1Top32,top32(dy0));
  assert.equal(row.ddx1Top32,top32(mod(dx1-dx0)));
  assert.equal(row.ddy1Top32,top32(mod(dy1-dy0)));
  assert.equal(row.slope0Top32,top32(slope0));
  assert.equal(row.slopeDeltaTop32,top32(mod(slope1-slope0)));
  const slopes=[];
  for(let i=0;i<points.length-1;i++){
    const dx=mod(points[i+1].x-points[i].x),dy=mod(points[i+1].y-points[i].y);
    slopes.push(mod(dy*powMod(dx,P-2n)));
  }
  const independentCrossRatio=(a,b,c,d)=>mod(mod((a-c)*(b-d))*powMod(mod((a-d)*(b-c)),P-2n));
  const xRatios=[];
  for(let i=0;i<=points.length-4;i++)xRatios.push(independentCrossRatio(points[i].x,points[i+1].x,points[i+2].x,points[i+3].x));
  const slopeRatios=[];
  for(let i=0;i<=slopes.length-4;i++)slopeRatios.push(independentCrossRatio(slopes[i],slopes[i+1],slopes[i+2],slopes[i+3]));
  assert.equal(row.xCrossRatioSumTop32,top32(xRatios.reduce((a,b)=>mod(a+b),0n)));
  assert.equal(row.slopeCrossRatioSumTop32,top32(slopeRatios.reduce((a,b)=>mod(a+b),0n)));
  assert.equal(mul(N),null);
});

test('multipoint audit is deterministic and includes both negative controls',()=>{
  const a=audit({samples:100,seed:'123'}),b=audit({samples:100,seed:'123'});
  assert.deepEqual(a,b);
  assert.equal(a.sequence,'Q+jG, j=0..7');
  for(const bit of a.labelBits)for(const feature of a.features){
    const row=a.results[bit][feature];
    assert.equal(row.observed.testSamples,20);
    assert.ok(row.observed.heldOutBalancedAccuracy>=0&&row.observed.heldOutBalancedAccuracy<=1);
    assert.ok(row.shuffledLabelControl.heldOutMutualInformationBits>=0);
    assert.ok(row.shuffledCoordinateControl.heldOutMutualInformationBits>=0);
  }
});

test('multipoint audit rejects unbounded sample counts',()=>{
  assert.throws(()=>audit({samples:99}),/100\.\.2048/);
  assert.throws(()=>audit({samples:2049}),/100\.\.2048/);
});


test('invalid feature code is outside the full uint32 coordinate feature domain',()=>{
  assert.equal(INVALID_FEATURE,0x100000000);
  assert.ok(INVALID_FEATURE>0xffffffff);
  const points=Array.from({length:OFFSETS},(_,i)=>({x:(1n<<256n)-1n-BigInt(i*3),y:BigInt(i+1)}));
  const row=featureRow(points);
  assert.equal(row.x0Top32,0xffffffff);
  assert.notEqual(row.x0Top32,INVALID_FEATURE);
});
