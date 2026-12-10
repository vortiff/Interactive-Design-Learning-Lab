(function () {
  'use strict';
  const model = window.Exposure;
  const $ = (id) => document.getElementById(id);
  const state = {...model.reference};
  const canvas = $('scene');
  const ctx = canvas.getContext('2d');
  const layer = document.createElement('canvas');
  layer.width = 1000; layer.height = 500;
  const paint = layer.getContext('2d');
  const grain = document.createElement('canvas');
  grain.width = 500; grain.height = 250;
  const grainCtx = grain.getContext('2d');
  const noise = grainCtx.createImageData(500, 250);
  let seed = 261210;
  for (let p = 0; p < noise.data.length; p += 4) {
    seed = (1664525 * seed + 1013904223) >>> 0;
    const value = seed >>> 24;
    noise.data[p] = noise.data[p + 1] = noise.data[p + 2] = value;
    noise.data[p + 3] = 170;
  }
  grainCtx.putImageData(noise, 0, 0);
  const signed = (n) => n > 0 ? '+' + n : String(n).replace('-', '−');
  const stopText = (n) => signed(n) + (Math.abs(n) === 1 ? ' Stop' : ' Stops');
  const percent = new Intl.NumberFormat('de-DE', {maximumFractionDigits: 1});

  function background(c) {
    const sky = c.createLinearGradient(0, 0, 0, 500);
    sky.addColorStop(0, '#85a4ba'); sky.addColorStop(1, '#c6d6d7');
    c.fillStyle = sky; c.fillRect(-20, -20, 1040, 540);
    const buildings = [[65,140,110,240],[220,170,110,210],[380,205,105,175],[535,140,115,240],[700,175,115,205],[855,205,115,175]];
    for (const [x,y,w,h] of buildings) {
      c.fillStyle = '#8b9b8e'; c.fillRect(x,y,w,h);
      c.fillStyle = '#e9dcb0';
      for (let row=0; row<2; row++) for (let col=0; col<2; col++) c.fillRect(x+23+col*38,y+34+row*78,22,40);
    }
    c.fillStyle = '#788587'; c.fillRect(-20,375,1040,150);
    c.strokeStyle = '#d9dbc1'; c.lineWidth=9; c.setLineDash([48,48]);
    c.beginPath(); c.moveTo(-20,440); c.lineTo(1020,440); c.stroke(); c.setLineDash([]);
  }
  function cyclist(c, offset, alpha) {
    c.save(); c.translate(offset,0); c.globalAlpha=alpha;
    c.strokeStyle='#263139'; c.lineWidth=9; c.lineCap='round'; c.lineJoin='round';
    for (const x of [395,610]) {c.beginPath();c.arc(x,390,65,0,Math.PI*2);c.stroke();}
    c.beginPath(); c.moveTo(395,390); c.lineTo(470,285); c.lineTo(520,390); c.closePath(); c.moveTo(470,285); c.lineTo(575,285); c.lineTo(520,390); c.moveTo(570,262); c.lineTo(610,390); c.moveTo(562,258); c.lineTo(595,258); c.moveTo(450,280); c.lineTo(485,280); c.stroke();
    c.strokeStyle='#a95d19'; c.lineWidth=23; c.beginPath();c.moveTo(468,292);c.lineTo(495,340);c.lineTo(540,370);c.stroke();
    c.fillStyle='#ca9b75';c.beginPath();c.arc(500,180,25,0,Math.PI*2);c.fill();
    c.strokeStyle='#e58a2c';c.lineWidth=25;c.beginPath();c.moveTo(492,218);c.lineTo(468,290);c.lineTo(530,318);c.lineTo(520,388);c.moveTo(492,218);c.lineTo(558,260);c.lineTo(586,264);c.stroke();
    c.restore();
  }
  function draw(result) {
    if (!ctx || !paint) return;
    paint.clearRect(0,0,1000,500);
    paint.save(); paint.filter='blur(' + Math.max(0, 7-state.aperture*1.15) + 'px)'; background(paint);paint.restore();
    const blur = Math.max(0, (5-state.shutter)*8 + (state.shutter===5 ? 2 : 0));
    if (blur>0) for(let i=8;i>=1;i--) cyclist(paint,-blur*i/8,0.065);
    cyclist(paint,0,blur>0 ? .9 : 1);
    ctx.save();
    // Display mapping is deliberately compressed; numeric ratios remain exact.
    ctx.filter='brightness(' + Math.max(0.025,Math.min(16,2**(result.stops*.55))) + ')';
    ctx.drawImage(layer,0,0);ctx.restore();
    ctx.save(); ctx.globalAlpha=state.iso===0 ? 0 : .016 * 2**(state.iso*.65);ctx.drawImage(grain,0,0,1000,500);ctx.restore();
  }
  function render() {
    const r = model.calculate(state);
    const labels = {shutter:model.shutter[state.shutter]+' s',aperture:'f/'+model.aperture[state.aperture],iso:String(model.iso[state.iso])};
    const stops = {shutter:r.time, aperture:r.lens, iso:r.sensitivity};
    for(const key of ['shutter','aperture','iso']) {
      $(key).value=state[key]; $(key).setAttribute('aria-valuetext',labels[key]);
      $(key+'-value').textContent=labels[key];$(key+'-stop').textContent=stopText(stops[key]);
    }
    $('total').textContent=stopText(r.stops);$('ratio').textContent=percent.format(r.ratio*100)+' %';
    $('needle').style.left=((Math.max(-3,Math.min(3,r.stops))+3)/6*100)+'%';
    $('exposure-status').textContent=r.stops===0 ? 'Gleiche Helligkeit wie die Referenz.' : (r.stops>0 ? 'Heller' : 'Dunkler')+' als die Referenz.'+(Math.abs(r.stops)>3 ? ' Außerhalb der Skala.' : '');
    $('scene-status').textContent=r.stops===0 ? 'Referenzhelligkeit' : stopText(r.stops)+' zur Referenz';
    $('time-term').textContent=signed(r.time);$('aperture-term').textContent=signed(r.lens);$('iso-term').textContent=signed(r.sensitivity);$('sum-term').textContent=signed(r.stops);
    const alternatives=model.alternatives(state.shutter);
    $('alternative-a').textContent=alternatives.aperture===null ? 'Mit f/2 bis f/16 nicht erreichbar.' : labels.shutter+' · f/'+model.aperture[alternatives.aperture]+' · ISO 400';
    $('alternative-b').textContent=alternatives.iso===null ? 'Mit ISO 100 bis 6400 nicht erreichbar.' : labels.shutter+' · f/4 · ISO '+model.iso[alternatives.iso];
    $('apply-a').disabled=alternatives.aperture===null;$('apply-b').disabled=alternatives.iso===null;
    draw(r);
  }
  for(const key of ['shutter','aperture','iso']) $(key).addEventListener('input',event=>{state[key]=Number(event.target.value);render();});
  $('reset').addEventListener('click',()=>{Object.assign(state,model.reference);render();});
  $('apply-a').addEventListener('click',()=>{const a=model.alternatives(state.shutter).aperture;if(a!==null){state.aperture=a;state.iso=model.reference.iso;render();}});
  $('apply-b').addEventListener('click',()=>{const i=model.alternatives(state.shutter).iso;if(i!==null){state.iso=i;state.aperture=model.reference.aperture;render();}});
  $('theme').addEventListener('click',()=>{const dark=document.body.classList.toggle('dark');$('theme').setAttribute('aria-pressed',String(dark));$('theme').textContent=dark ? 'Helle Ansicht' : 'Dunkle Ansicht';});
  function setPresentation(active){document.body.classList.toggle('presentation',active);$('present').setAttribute('aria-pressed',String(active));$('present').textContent=active ? 'Präsentation beenden' : 'Präsentation';}
  $('present').addEventListener('click',async()=>{
    if(document.body.classList.contains('presentation')){if(document.fullscreenElement && document.exitFullscreen) await document.exitFullscreen().catch(()=>{});setPresentation(false);return;}
    setPresentation(true);
    // If a web viewer disallows fullscreen, the compact layout still works.
    if($('lab').requestFullscreen) await $('lab').requestFullscreen().catch(()=>{});
  });
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)setPresentation(false);});
  document.addEventListener('keydown',event=>{if(event.key==='Escape' && !document.fullscreenElement)setPresentation(false);});
  render();
})();
