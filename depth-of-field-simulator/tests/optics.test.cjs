const assert=require('node:assert/strict');
const {calculate,blurDiameter,project,sensors}=require('../optics.js');
let checks=0;
function near(a,b,t=1e-8){assert.ok(Math.abs(a-b)<t,`${a} ≠ ${b}`);checks++;}
// Independently derived thin-lens intersections: image distance v=f*d/(d-f).
function circleFromRays(f,N,s,d){const vs=f*s/(s-f),vd=f*d/(d-f);return (f/N)*Math.abs(vs-vd)/vd;}
let r=calculate(50,2.8,5,'full');near(r.hyperfocal,29.811904761904763);near(r.near,12500/2915.8);near(r.far,12500/2084.2);
for(const sensor of Object.keys(sensors))for(const f of [24,35,50,85,135])for(const N of [1.4,2,2.8,4,5.6,8,11,16,22])for(const s of [.6,1,2.5,5,12,40]){
 const o=calculate(f,N,s,sensor),c=sensors[sensor].coc;
 assert.ok(o.near<s && o.far>s);checks++;
 near(blurDiameter(f,N,s,s),0);
 near(circleFromRays(f,N,s*1000,o.near*1000),c);
 if(Number.isFinite(o.far))near(circleFromRays(f,N,s*1000,o.far*1000),c);
 for(const d of [.6,2,5,12,27])near(blurDiameter(f,N,s,d),circleFromRays(f,N,s*1000,d*1000));
 assert.ok(calculate(f,N*1.1,s,sensor).depth>=o.depth);checks++;
 const h=calculate(f,N,o.hyperfocal,sensor);assert.equal(h.far,Infinity);checks++;
 near(h.near,o.hyperfocal/2);
}
// Fixed viewpoint: changing focal length scales every subject equally.
const scale=(f,d)=>project(f,36,d,0,1,1200,675).height;
near(scale(85,5)/scale(40,5),scale(85,12)/scale(40,12));
// Equal bicycle size after moving back: background-to-bicycle ratio changes.
const cam=5-3.6*85/40;near(scale(40,3.6),scale(85,5-cam));
assert.ok(scale(85,12-cam)/scale(85,5-cam)>scale(40,12-1.4)/scale(40,3.6));checks++;
assert.throws(()=>calculate(50,2.8,.01,'full'));assert.throws(()=>calculate(50,0,5,'full'));checks+=2;
console.log(`PASS · ${checks} checks; 810 optical combinations; ray intersections, hyperfocal, infinity, monotonic aperture, perspective.`);
