import fs from "node:fs";
const p=0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2Fn;
const n=0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141n;
const G={x:0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798n,y:0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8n};
const mod=(a,m)=>((a%m)+m)%m;
function inv(a,m){let t=0n,nt=1n,r=m,nr=mod(a,m);while(nr){const q=r/nr;[t,nt]=[nt,t-q*nt];[r,nr]=[nr,r-q*nr]}if(r!==1n)throw Error("not invertible");return mod(t,m)}
function add(A,B){if(!A)return B;if(!B)return A;if(A.x===B.x&&mod(A.y+B.y,p)===0n)return null;const s=A.x===B.x?mod(3n*A.x*A.x*inv(2n*A.y,p),p):mod((B.y-A.y)*inv(B.x-A.x,p),p);const x=mod(s*s-A.x-B.x,p);return{x,y:mod(s*(A.x-x)-A.y,p)}}
function mul(k,P){let Q=null,A=P;while(k){if(k&1n)Q=add(Q,A);A=add(A,A);k>>=1n}return Q}
const onCurve=P=>!!P&&mod(P.y*P.y-P.x*P.x*P.x-7n,p)===0n;
const inv2=inv(2n,n),H=mul(inv2,G),twiceH=add(H,H);
const euclideanHalf={x:G.x/2n,y:G.y/2n};
const report={schema:"ecc-public-group-halving-check/v1",experiment:"EXP-047",curve:"secp256k1",scope:"public generator only; no secret scalar input or recovery",fieldPrime:p.toString(16),groupOrder:n.toString(16),inverseOfTwoModuloN:inv2.toString(16),points:{G:{x:G.x.toString(16),y:G.y.toString(16)},groupHalfH:{x:H.x.toString(16),y:H.y.toString(16)},euclideanCoordinateHalf:{x:euclideanHalf.x.toString(16),y:euclideanHalf.y.toString(16)}},checks:{generatorOnCurve:onCurve(G),groupHalfOnCurve:onCurve(H),doubleGroupHalfEqualsGenerator:twiceH?.x===G.x&&twiceH?.y===G.y,euclideanCoordinateHalfOnCurve:onCurve(euclideanHalf)},conclusion:"The unique group half H=(2^{-1} mod n)G is a valid curve point and satisfies 2H=G. Halving affine integer coordinates is not the elliptic-curve group-halving operation."};
if(!report.checks.generatorOnCurve||!report.checks.groupHalfOnCurve||!report.checks.doubleGroupHalfEqualsGenerator||report.checks.euclideanCoordinateHalfOnCurve)throw Error("EXP-047 acceptance assertion failed");
for (const file of ["research/ecc-acceptance/results/exp-047-public-group-halving.json","research/ecc-gallery/data/exp-047-public-group-halving.json"]) { fs.mkdirSync(file.slice(0,file.lastIndexOf("/")),{recursive:true}); fs.writeFileSync(file,JSON.stringify(report,null,2)+"\n"); }
console.log(JSON.stringify(report,null,2));
