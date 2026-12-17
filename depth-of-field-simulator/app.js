(() => {
'use strict';
const $=id=>document.getElementById(id), M=window.DOF, apertures=[1.4,2,2.8,4,5.6,8,11,16,22];
const defaults={focal:50,aperture:2,focus:5,sensor:'full',camera:0,front:2.5,mid:5,back:12};
const state={...defaults}; let scenario='isolate',challenge=false,frame=0,spatialOpen=true;
const limits={camera:[-3,1.4],front:[2,4],mid:[4.5,9],back:[10,24],focus:[.6,40]};
const subjects={front:{name:'Pflanze',letter:'A',asset:'plant',x:-.85,height:1.2},mid:{name:'Fahrrad',letter:'B',asset:'bicycle',x:.18,height:1.1},back:{name:'Fassade',letter:'C',asset:'courtyard',x:0,height:7.5}};
const images={},fmt=(v,n=2)=>Number.isFinite(v)?v.toLocaleString('de-DE',{minimumFractionDigits:n,maximumFractionDigits:n}):'∞', meters=v=>fmt(v)+' m';
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
const worldX=z=>50+(z+3)/28*900;
const axis=$('axis-ticks');for(let z=-2;z<=24;z+=2){const x=worldX(z);axis.insertAdjacentHTML('beforeend',`<line x1="${x}" y1="198" x2="${x}" y2="204"/><text x="${x}" y="224" text-anchor="middle">${z}</text>`);}
for(const key of ['camera','front','mid','back']){
 const name=key==='camera'?'Kamera':subjects[key].letter+' · '+subjects[key].name;
 $('spatial-controls').insertAdjacentHTML('beforeend',`<div class="control"><div class="control-title"><label for="${key}">${name}</label><output id="${key}-value" for="${key}"></output></div><input id="${key}" type="range" min="${limits[key][0]}" max="${limits[key][1]}" step="0.05" value="${state[key]}"><div class="distance" id="${key}-distance"></div></div>`);
 $(key).addEventListener('input',e=>change(key,Number(e.target.value)));
}
function change(key,value){
 if(challenge && !['aperture','focus'].includes(key))return;
 if(key==='sensor')state.sensor=value;
 else if(Number.isFinite(value))state[key]=limits[key]?clamp(value,...limits[key]):value;
 $('scenario-state').textContent='Eigene Einstellungen'; render();
}
for(const key of ['focal','aperture','focus'])$(key).addEventListener('input',e=>change(key,Number(e.target.value)));
$('focus-number').addEventListener('input',e=>{if(e.target.value!=='' && e.target.validity.valid)change('focus',Number(e.target.value));});
$('focus-number').addEventListener('change',()=>{$('focus-number').value=state.focus;});
$('sensor').addEventListener('change',e=>change('sensor',e.target.value));
document.querySelectorAll('[data-focus]').forEach(b=>b.addEventListener('click',()=>change('focus',state[b.dataset.focus]-state.camera)));
function blur(key){return M.blurDiameter(state.focal,apertures[state.aperture],state.focus,state[key]-state.camera);}
function render(){
 const r=M.calculate(state.focal,apertures[state.aperture],state.focus,state.sensor);
 for(const key of ['focal','aperture','focus','sensor','camera','front','mid','back'])$(key).value=state[key];
 if(document.activeElement!==$('focus-number'))$('focus-number').value=Number(state.focus.toFixed(2));
 $('focal-value').textContent=state.focal+' mm';$('aperture-value').textContent='f/'+fmt(apertures[state.aperture],1).replace(',0','');
 $('focus').setAttribute('aria-valuetext',meters(state.focus));$('focal').setAttribute('aria-valuetext',state.focal+' Millimeter');$('aperture').setAttribute('aria-valuetext',$('aperture-value').textContent);
 $('lens-badge').textContent=$('focal-value').textContent+' · '+$('aperture-value').textContent;
 $('focus-badge').textContent='Fokus '+meters(state.focus);
 $('sensor-info').textContent='c = '+fmt(r.sensor.coc,3)+' mm · horizontaler Bildwinkel '+fmt(r.angle,1)+'°';
 for(const [id,value] of [['near',r.near],['far',r.far],['depth',r.depth],['hyper',r.hyperfocal]])$(id).textContent=value>0 && value<.01 ? fmt(value*1000,2)+' mm' : (value<1 ? fmt(value,3)+' m' : meters(value));
 for(const key of ['camera','front','mid','back']){
  $(key+'-value').textContent=meters(state[key]);$(key+'-distance').textContent=key==='camera'?'0 m = ursprünglicher Kamerastandpunkt':'Abstand zur Kamera: '+meters(state[key]-state.camera);
  $(key+'-handle').setAttribute('transform',`translate(${worldX(state[key])} 0)`);$(key+'-handle').setAttribute('aria-valuenow',state[key]);$(key+'-handle').setAttribute('aria-valuetext',meters(state[key]));
 }
 const nearX=clamp(worldX(state.camera+r.near),50,950),farX=clamp(worldX(state.camera+r.far),50,950);
 $('dof-band').setAttribute('x',nearX);$('dof-band').setAttribute('width',Math.max(0,farX-nearX));
 for(const [id,x] of [['near-line',nearX],['far-line',farX]]){$(id).setAttribute('x1',x);$(id).setAttribute('x2',x);}
 const fx=clamp(worldX(state.camera+state.focus),50,950);$('focus-handle').setAttribute('transform',`translate(${fx} 0)`);$('focus-handle').setAttribute('aria-valuenow',state.focus);$('focus-handle').setAttribute('aria-valuetext',meters(state.focus));
 const camX=worldX(state.camera),edge=(950-camX)*r.sensor.width/(2*state.focal);
 $('cone').setAttribute('d',`M${camX} 120 L950 ${120-Math.min(90,edge)} L950 ${120+Math.min(90,edge)} Z`);
 // The cone is clipped vertically, with true intersections when it leaves the viewport.
 if(edge>85){const hit=camX+85*2*state.focal/r.sensor.width;$('cone').setAttribute('d',`M${camX} 120 L${hit} 35 L950 35 L950 205 L${hit} 205 Z`);}
 const clipped=[];if(state.camera+r.far>25)clipped.push('Ferngrenze außerhalb der Raumachse');if(state.camera+state.focus>25)clipped.push('Fokusebene außerhalb der Raumachse');
 $('diagram-note').textContent=clipped.length?clipped.join(' · ')+'. Werte oben bleiben gültig.':'Raumachse −3 bis 25 m · farbige Zone = b ≤ c · Fokus und Grenzen ab Kamera gerechnet.';
 $('subject-status').innerHTML=Object.keys(subjects).map(key=>{const s=subjects[key],b=blur(key),sharp=b<=r.sensor.coc+1e-10;return `<div class="${sharp?'sharp':''}"><strong>${s.letter} · ${s.name}: ${sharp?'akzeptabel scharf':'unscharf'}</strong><span>${meters(state[key]-state.camera)} · b/c = ${fmt(b/r.sensor.coc,1)}</span></div>`;}).join('');
 document.querySelectorAll('[data-focus]').forEach(b=>b.setAttribute('aria-pressed',String(Math.abs(state.focus-(state[b.dataset.focus]-state.camera))<.005)));
 $('photo').setAttribute('aria-label',`Simulierte Fotografie: ${$('subject-status').textContent}. Fokus ${meters(state.focus)}, ${state.focal} mm, ${$('aperture-value').textContent}.`);
 if(challenge){const sharp=blur('mid')<=r.sensor.coc,front=blur('front')>=3*r.sensor.coc,back=blur('back')>=3*r.sensor.coc;
 $('challenge-feedback').textContent=sharp&&front&&back?'Geschafft! B ist akzeptabel scharf; A und C liegen bei mindestens 3 × c. Erkläre: Welche Rolle spielt die Blende?':`B scharf: ${sharp?'ja':'noch nicht'} · A ≥ 3 × c: ${front?'ja':'noch nicht'} · C ≥ 3 × c: ${back?'ja':'noch nicht'}. Tipp: Öffne die Blende und fokussiere auf B.`;
 }
 cancelAnimationFrame(frame);frame=requestAnimationFrame(drawPhoto);
}
function drawPhoto(){
 const canvas=$('photo'),ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height,sensor=M.sensors[state.sensor],horizon=H*.37;
 ctx.clearRect(0,0,W,H);
 const sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#b5c3c6');sky.addColorStop(.4,'#deded6');sky.addColorStop(1,'#85827a');ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
 // Quiet, untextured ground prevents implying a fourth sharp image plane.
 const ground=ctx.createLinearGradient(0,horizon,0,H);ground.addColorStop(0,'#a8a798');ground.addColorStop(1,'#79796f');ctx.fillStyle=ground;ctx.fillRect(0,horizon,W,H-horizon);
 let unavailable=false;
 for(const key of Object.keys(subjects).sort((a,b)=>state[b]-state[a])){
  const s=subjects[key],im=images[s.asset],d=state[key]-state.camera,p=M.project(state.focal,sensor.width,d,s.x,s.height,W,H);
  if(!im || !im.complete || !im.naturalWidth){unavailable=true;continue;}
  const height=p.height,width=height*im.naturalWidth/im.naturalHeight,x=p.x-width/2,y=p.ground-height;
  const sigma=Math.min(36,blur(key)/sensor.width*W/3);
  ctx.save();ctx.filter=`blur(${sigma.toFixed(3)}px)`;
  if(key!=='back'){ctx.fillStyle='#19211d35';ctx.beginPath();ctx.ellipse(p.x,p.ground-3,width*.44,Math.max(3,width*.025),0,0,Math.PI*2);ctx.fill();}
  ctx.drawImage(im,x,y,width,height);ctx.restore();
 }
 const vignette=ctx.createRadialGradient(W/2,H/2,W*.15,W/2,H/2,W*.65);vignette.addColorStop(0,'#0000');vignette.addColorStop(1,'#17201a40');ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H);
 if(unavailable){ctx.fillStyle='#202529e6';ctx.fillRect(20,H-70,W-40,48);ctx.fillStyle='#fff';ctx.font='20px system-ui';ctx.fillText('Fotomotive werden geladen. Bei Fehler: Ordner assets prüfen.',40,H-39);}
}
const lessons={isolate:['Ein Motiv. Drei Schärfeebenen.','Fokussiere nacheinander auf A, B und C. Öffne und schließe die Blende: Die Fokusebene bleibt stehen, aber der Bereich akzeptabler Schärfe verändert sich. Vergleiche die Grenzen mit den Motivpositionen.'],deep:['Nah und fern zusammen zeigen.','24 mm und f/8: Der Fokus liegt auf der Hyperfokaldistanz. Ab der Nahgrenze reicht die akzeptable Schärfe bis unendlich. Verschiebe jetzt den Fokus nach vorn und beobachte die Ferngrenze.'],perspective:['Der Standpunkt macht den Unterschied.','Ändere zuerst nur die Brennweite: Alles wird im selben Verhältnis größer. Nutze anschließend „gleicher Fahrradmaßstab“: Die Kamera fährt für 85 mm zurück. Erst die neue Position verändert die Größenverhältnisse zwischen Fahrrad und Fassade.']};
function setScenario(which){
 stopChallenge();scenario=which;Object.assign(state,defaults);
 if(which==='deep'){state.focal=24;state.aperture=5;state.focus=M.calculate(24,8,5,'full').hyperfocal;}
 if(which==='perspective'){state.focal=40;state.camera=1.4;state.focus=3.6;}
 document.querySelectorAll('[data-scenario]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.scenario===which)));
 $('lesson-title').textContent=lessons[which][0];$('lesson').textContent=lessons[which][1];$('perspective-tools').hidden=which!=='perspective';
 render();$('scenario-state').textContent='Start: '+document.querySelector(`[data-scenario="${which}"]`).textContent;
}
document.querySelectorAll('[data-scenario]').forEach(b=>b.addEventListener('click',()=>setScenario(b.dataset.scenario)));
$('match-frame').addEventListener('click',()=>{Object.assign(state,defaults,{focal:85,camera:5-3.6*85/40,focus:3.6*85/40});render();$('scenario-state').textContent='Gleicher Fahrradmaßstab · Kamera zurück';});
$('perspective-home').addEventListener('click',()=>setScenario('perspective'));
function lockChallenge(lock){for(const key of ['focal','sensor','camera','front','mid','back']){ $(key).disabled=lock;if($(key+'-handle'))$(key+'-handle').setAttribute('aria-disabled',String(lock)); }}
function stopChallenge(){challenge=false;lockChallenge(false);$('challenge-start').textContent='Challenge starten';$('challenge-feedback').textContent='Etwa eine Minute · mit direktem Feedback';}
$('challenge-start').addEventListener('click',()=>{if(challenge){stopChallenge();render();return;}setScenario('isolate');state.aperture=7;state.focus=8;challenge=true;lockChallenge(true);$('challenge-start').textContent='Challenge beenden';render();$('scenario-state').textContent='Challenge aktiv';});
$('reset').addEventListener('click',()=>setScenario('isolate'));
$('theme').addEventListener('click',()=>{const dark=document.body.classList.toggle('dark');$('theme').setAttribute('aria-pressed',String(dark));$('theme').textContent=dark?'Helle Ansicht':'Dunkle Ansicht';});
function presentation(active){document.body.classList.toggle('presentation',active);$('present').setAttribute('aria-pressed',String(active));$('present').textContent=active?'Präsentation beenden':'Präsentation';if(active){spatialOpen=document.querySelector('.spatial').open;document.querySelector('.spatial').open=false;}else document.querySelector('.spatial').open=spatialOpen;}
$('present').addEventListener('click',async()=>{if(document.body.classList.contains('presentation')){if(document.fullscreenElement && document.exitFullscreen)await document.exitFullscreen().catch(()=>{});presentation(false);}else{presentation(true);if($('lab').requestFullscreen)await $('lab').requestFullscreen().catch(()=>{});}});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement && document.body.classList.contains('presentation'))presentation(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && !document.fullscreenElement && document.body.classList.contains('presentation'))presentation(false);});
const svg=$('diagram');let dragging=null;
for(const key of ['camera','front','mid','back','focus']){
 const el=$(key+'-handle');
 el.addEventListener('pointerdown',e=>{if(challenge&&key!=='focus')return;e.preventDefault();dragging=key;el.setPointerCapture(e.pointerId);el.focus();});
 el.addEventListener('pointermove',e=>{if(dragging!==key)return;const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());const world=(pt.x-50)/900*28-3;change(key,Math.round((key==='focus'?world-state.camera:world)*100)/100);});
 el.addEventListener('pointerup',()=>{dragging=null;});el.addEventListener('pointercancel',()=>{dragging=null;});el.addEventListener('lostpointercapture',()=>{dragging=null;});
 el.addEventListener('keydown',e=>{const dir=['ArrowRight','ArrowUp'].includes(e.key)?1:['ArrowLeft','ArrowDown'].includes(e.key)?-1:0;if(dir){e.preventDefault();change(key,Math.round((state[key]+dir*(e.shiftKey?.5:.05))*100)/100);}if(e.key==='Home'||e.key==='End'){e.preventDefault();change(key,limits[key][e.key==='Home'?0:1]);}});
}
for(const asset of ['plant','bicycle','courtyard']){const im=new Image();im.onload=()=>{images[asset]=im;render();};im.onerror=()=>render();images[asset]=im;im.src='assets/'+asset+'.png';}
setScenario('isolate');
})();
