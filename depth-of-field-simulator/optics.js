/* All optical distances are converted to mm internally. No dependencies. */
(function (root) {
  'use strict';
  const sensors = { full: {name:'Vollformat', width:36, height:24, coc:.03}, apsc:{name:'APS-C',width:23.6,height:15.7,coc:.02}, mft:{name:'Micro Four Thirds',width:17.3,height:13,coc:.015} };
  function calculate(f, N, sM, sensorKey) {
    const sensor=sensors[sensorKey], s=sM*1000;
    if (!sensor || ![f,N,s].every(Number.isFinite) || f<=0 || N<=0 || s<=f) throw new RangeError('Ungültige optische Parameter');
    const q=f*f/(N*sensor.coc), H=q+f;
    const near=q*s/(q+s-f), far=s>=H*(1-8*Number.EPSILON) ? Infinity : q*s/(q-s+f);
    return {near:near/1000,far:far/1000,depth:(far-near)/1000,hyperfocal:H/1000,angle:2*Math.atan(sensor.width/(2*f))*180/Math.PI,sensor};
  }
  function blurDiameter(f,N,sM,dM) {
    const s=sM*1000,d=dM*1000;
    if (s<=f || d<=f || N<=0) throw new RangeError('Objekt liegt zu nahe an der Linse');
    return f*f*Math.abs(d-s)/(N*d*(s-f));
  }
  // Pinhole framing: deliberately ignores focus breathing; only position changes perspective.
  function project(f,sensorWidth,distance,x,height,canvasWidth,canvasHeight,cameraHeight=1.1) {
    const scale=canvasWidth*f/(sensorWidth*distance);
    return {x:canvasWidth/2+x*scale, ground:canvasHeight*.37+cameraHeight*scale, height:height*scale,scale};
  }
  const api={sensors,calculate,blurDiameter,project};
  if(typeof module!=='undefined' && module.exports) module.exports=api;
  root.DOF=api;
})(typeof globalThis!=='undefined'?globalThis:this);
