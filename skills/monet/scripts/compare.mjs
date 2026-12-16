import { readFileSync, writeFileSync } from 'node:fs';

// These counts suggest where to retest. They cannot prove a control still performs its action.
export function review(before,after) {
  const [a,b]=[before,after].map(path=>JSON.parse(readFileSync(path,'utf8')));
  const fields=['theme','reducedMotion','fullPage','lang','direction'];
  for (const report of [a,b]) {
    if (!report?.controls || !report.signals || !report.viewport?.width ||
        !report.viewport.height || !Array.isArray(report.items) || !report.errors)
      throw Error('Expected a Monet capture report.');
  }
  if (a.viewport.width!==b.viewport.width || a.viewport.height!==b.viewport.height ||
      fields.some(field=>a[field]!==b[field])) throw Error('Match viewport, theme, motion, capture mode, and language.');
  function diff(left,right) {
    const changes=[];
    for (const key of new Set([...Object.keys(left),...Object.keys(right)])) {
      const first=Object.hasOwn(left,key)?left[key]:0;
      const last=Object.hasOwn(right,key)?right[key]:0;
      if (first!==last) changes.push({key,before:first,after:last});
    }
    return changes;
  }
  const checks = r => {
    const counts=new Map();
    for (const {check} of r.items) counts.set(check,(counts.get(check)||0)+1);
    return Object.fromEntries(counts);
  };
  const styles = r => Object.fromEntries(Object.entries(r.signals).map(([k,v])=>[k,v.count]));
  return {
    viewport:a.viewport,assetsSettled:[a.assetsSettled,b.assetsSettled],
    controls:diff(a.controls,b.controls),warnings:diff(checks(a),checks(b)),
    visualSignals:diff(styles(a),styles(b)),errors:diff(a.errors,b.errors),
    contrastCoverage:[a.contrast,b.contrast],remaining:b.items
  };
}

// Embed only PNG data. Never interpolate filenames or page-supplied markup into HTML.
export function compare(out, paths) {
  if (!/\.html$/i.test(out)) throw Error('Choose an HTML output file.');
  const images = paths.map(path => {
    const bytes = readFileSync(path);
    if (bytes.length < 33 || bytes.toString('hex',0,8) !== '89504e470d0a1a0a' ||
        bytes.toString('ascii',12,16) !== 'IHDR') throw Error('Expected PNG images.');
    return {width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20),
      src:'data:image/png;base64,'+bytes.toString('base64')};
  });
  const {width,height} = images[0];
  if (!images.every(img=>img.width===width && img.height===height))
    throw Error('Use captures of the same dimensions. Omit --full for pages of different heights.');
  const html = [
    '<!doctype html><html lang="en"><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<title>Monet · Compare screens</title>',
    '<style>',
    '*{box-sizing:border-box}body{margin:0;background:#15171a;color:#f7f8fa;font:15px system-ui}',
    'header{position:sticky;top:0;z-index:1;display:flex;flex-wrap:wrap;gap:12px;align-items:center;padding:16px;background:#202328}',
    'button,select{font:inherit;background:#31353b;color:inherit;border:1px solid #8d939a;border-radius:6px;padding:8px}',
    'label{display:flex;align-items:center;gap:7px}input{accent-color:#9fe8ce;width:min(38vw,380px)}',
    'main{position:relative;margin:18px auto;width:min(96%,'+width+'px)}img{display:block;width:100%}',
    '#left{position:absolute;inset:0;clip-path:inset(0 50% 0 0)}#bar{position:absolute;inset:0 auto 0 50%;width:2px;background:#fff;box-shadow:0 0 3px #111}',
    '</style><header><strong>Monet</strong>',
    '<label>Left <select id="a"></select></label><label>Right <select id="b"></select></label>',
    '<label>Split <input type="range" id="split" value="50"></label>',
    '<button id="play">Play steps</button><button id="save" hidden>Save WebM</button><output aria-live="polite"></output></header>',
    '<main><img id="right" alt="Right capture"><img id="left" alt="Left capture"><div id="bar"></div></main>',
    '<script>const frames='+JSON.stringify(images.map(img=>img.src))+';',
    '('+viewer.toString()+')()</script></html>'
  ].join('\n');
  writeFileSync(out,html,{flag:'wx'});
  return {out,width,height,frames:images.length};
}

function viewer() {
  const [a,b] = document.querySelectorAll('select');
  const split = document.querySelector('input');
  const [right,left] = document.images;
  const bar = document.querySelector('#bar');
  const [play,save] = document.querySelectorAll('button');
  const status = document.querySelector('output');
  const label = i => i===0 ? 'Before' : i===frames.length-1 ? 'After' : 'Step '+i;
  for (const select of [a,b]) frames.forEach((_,i)=>select.add(new Option(label(i),i)));
  b.value=frames.length-1;
  function show() {
    const pos=Number(split.value);
    left.style.clipPath='inset(0 '+(100-pos)+'% 0 0)';
    bar.style.left=pos+'%';
    bar.hidden=pos===0 || pos===100;
  }
  function load() {
    left.src=frames[a.value];
    right.src=frames[b.value];
    show();
  }
  let timer;
  function stop() {
    clearInterval(timer);
    timer=null;
    play.textContent='Play steps';
    load();
    status.textContent='';
  }
  a.onchange=b.onchange=stop;
  split.oninput=()=>timer?stop():show();
  play.onclick=()=>{
    if(timer) return stop();
    play.textContent='Stop';
    let i=0;
    function next() {
      if(i===frames.length) return stop();
      left.style.clipPath='inset(0 100% 0 0)';
      bar.hidden=true;
      right.src=frames[i];
      status.textContent=label(i++);
    }
    next();
    timer=setInterval(next,1500);
  };
  load();
  if (!window.MediaRecorder?.isTypeSupported('video/webm') || !HTMLCanvasElement.prototype.captureStream) return;
  save.hidden=false;
  save.onclick=async()=>{
    save.disabled=true;
    play.disabled=true;
    stop();
    let stream;
    try {
      const canvas=document.createElement('canvas');
      await left.decode();
      const scale=Math.min(1,1920/Math.max(left.naturalWidth,left.naturalHeight));
      canvas.width=Math.round(left.naturalWidth*scale);
      canvas.height=Math.round(left.naturalHeight*scale);
      const ctx=canvas.getContext('2d');
      stream=canvas.captureStream(12);
      const recorder=new MediaRecorder(stream,{mimeType:'video/webm'});
      const chunks=[];
      recorder.ondataavailable=e=>chunks.push(e.data);
      const done=new Promise((resolve,reject)=>{
        recorder.onstop=resolve;
        recorder.onerror=e=>reject(e.error);
      });
      recorder.start();
      for (let i=0;i<frames.length;i++) {
        const img=new Image();
        img.src=frames[i];
        await img.decode();
        status.textContent='Recording '+label(i);
        for (let n=0;n<15;n++) {
          ctx.drawImage(img,0,0,canvas.width,canvas.height);
          await new Promise(r=>setTimeout(r,100));
        }
      }
      recorder.stop();
      await done;
      const link=document.createElement('a');
      link.href=URL.createObjectURL(new Blob(chunks,{type:'video/webm'}));
      link.download='monet.webm';
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
      status.textContent='Recording ready';
    } catch(err) { status.textContent=err.message; }
    finally {
      stream?.getTracks().forEach(t=>t.stop());
      play.disabled=save.disabled=false;
    }
  };
}
