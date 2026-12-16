// This function runs inside the page. Keep raw user text and form values out of the report.
export function inspectDocument(measure) {
  const root = document.documentElement;
  const items = [];
  const signals = new Map();
  const inventory = new Map();
  const palette = new Map();
  const type = new Map();
  const controls = 'button, input, select, textarea, summary, a[href], [role=button], [role=link], [role=checkbox], [role=switch], [role=tab], [role=slider]';
  const count = (map, key) => map.set(key, (map.get(key) || 0) + 1);
  const top = map => Object.fromEntries([...map].sort((a,b) => b[1]-a[1]).slice(0, 20));
  function locate(el) {
    if (el === root) return 'html';
    const path = [];
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      path.unshift(n.localName + ':nth-child(' + (Array.prototype.indexOf.call(n.parentElement.children,n) + 1) + ')');
    }
    return 'body' + (path.length ? ' > ' + path.join(' > ') : '');
  }
  const issue = (el, check, detail) => items.push({check, selector: locate(el), detail});
  const measurements = [];
  if (measure) {
    const round = n => Math.round(n * 10) / 10;
    for (const el of document.body.querySelectorAll(measure)) {
      const box = el.getBoundingClientRect();
      if (!box.width || !box.height || (el.checkVisibility && !el.checkVisibility({opacityProperty:true,visibilityProperty:true}))) continue;
      const s = getComputedStyle(el);
      const previous = measurements.at(-1);
      const gap = previous && box.top >= previous.bottom && box.left < previous.right && box.right > previous.left
        ? round(box.top - previous.bottom) : null;
      measurements.push({selector:locate(el),left:round(box.left),right:round(box.right),
        top:round(box.top),bottom:round(box.bottom),width:round(box.width),height:round(box.height),
        padding:s.padding,gapAbove:gap});
    }
    if (!measurements.length) throw Error('No visible elements matched the measurement selector.');
  }
  function signal(el, kind) {
    if (!signals.has(kind)) signals.set(kind,{count:0,examples:[]});
    const entry=signals.get(kind);
    entry.count++;
    if (entry.examples.length<3) entry.examples.push(locate(el));
  }
  const width = root.clientWidth;
  if (!root.lang) issue(root, 'language', 'Missing html lang');
  if (root.scrollWidth > width + 1) issue(root, 'page-overflow', root.scrollWidth - width);
  if (!document.querySelector('h1')) issue(document.body, 'heading', 'No h1');
  function solidBackground(el) {
    let bg;
    for (let node = el; node; node = node.parentElement) {
      const s = getComputedStyle(node);
      if (+s.opacity !== 1 || s.mixBlendMode !== 'normal' || s.filter !== 'none') return;
      if (bg) continue;
      if (s.backgroundImage !== 'none' || s.backdropFilter !== 'none') return;
      if (s.backgroundColor === 'rgba(0, 0, 0, 0)') continue;
      if (!s.backgroundColor.startsWith('rgb(')) return;
      bg = s.backgroundColor;
    }
    return bg;
  }
  let tested = 0, skipped = 0, elements = 0;
  const pairs = [];
  for (const el of document.body.querySelectorAll('*')) {
    if (!(el instanceof HTMLElement)) continue;
    const box = el.getBoundingClientRect();
    if (!box.width || !box.height || (el.checkVisibility && !el.checkVisibility({opacityProperty:true, visibilityProperty:true}))) continue;
    const s = getComputedStyle(el);
    if (s.clipPath === 'inset(50%)' || (box.width <= 1 && box.height <= 1 && s.clip !== 'auto')) continue;
    if (s.visibility !== 'visible' || +s.opacity === 0) continue;
    elements++;
    if (s.backgroundImage.includes('gradient('))
      signal(el,s.backgroundClip.includes('text')?'gradient-text':'gradient-surface');
    if (s.backdropFilter && s.backdropFilter !== 'none') signal(el,'backdrop-filter');
    if (s.animationName !== 'none' && s.animationIterationCount.includes('infinite')) signal(el,'loop');
    if (s.transitionProperty === 'all' && parseFloat(s.transitionDuration)>0) signal(el,'transition-all');
    if (s.backgroundColor !== 'rgba(0, 0, 0, 0)') count(palette, s.backgroundColor);
    if (el.matches('img:not([alt])')) issue(el, 'alt', 'Missing alt attribute');
    if (el.matches('img') && el.complete && !el.naturalWidth) issue(el,'image','No decoded image');
    if (el.matches(controls)) {
      const role = el.getAttribute('role') || (el.localName==='input' ? 'input/'+el.type : el.localName);
      count(inventory,role);
      const name = el.getAttribute('aria-label')?.trim() || el.getAttribute('aria-labelledby') ||
        el.labels?.length || el.innerText?.trim() || el.title || el.querySelector('img[alt]:not([alt=""]),svg title') ||
        el.matches('input:is([type=submit],[type=reset],[type=button],[type=image][alt])');
      if (!name) issue(el,'name','Check the accessible name');
      if (!el.matches('a, :disabled') && Math.min(box.width, box.height) < 24)
        issue(el, 'small-target', [Math.round(box.width), Math.round(box.height)]);
    }
    if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
    if (parseFloat(s.fontSize)<14 && parseFloat(s.letterSpacing)<0) signal(el,'tight-small-type');
    if (s.textTransform==='uppercase' && parseFloat(s.letterSpacing)>1) signal(el,'tracked-capitals');
    if (s.textShadow !== 'none') signal(el,'text-shadow');
    count(type, [s.fontFamily, s.fontSize, s.lineHeight, s.fontWeight].join(' / '));
    count(palette, s.color);
    if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth &&
        ['hidden','clip'].includes(s.overflowX)) issue(el, 'clipped-text', el.scrollWidth-el.clientWidth);
    const bg = solidBackground(el);
    if (!bg || !s.color.startsWith('rgb(') || s.textShadow !== 'none') { skipped++; continue; }
    const size = parseFloat(s.fontSize);
    const large = size >= 24 || (size >= 56/3 && +s.fontWeight >= 700);
    pairs.push({selector: locate(el), color: s.color, background: bg, threshold: large ? 3 : 4.5});
    tested++;
  }
  return {width, height: root.scrollHeight, lang: root.lang, direction: getComputedStyle(root).direction,
    elements, colors: top(palette), typography: top(type), contrast: {tested, skipped},
    controls:Object.fromEntries(inventory), signals:Object.fromEntries(signals), measurements, pairs, items};
}

export function ratio(fg, bg) {
  function luminance(color) {
    const channels = color.map(c => c/255).map(c => c <= 0.04045 ? c/12.92 : ((c+0.055)/1.055)**2.4);
    return channels[0]*0.2126 + channels[1]*0.7152 + channels[2]*0.0722;
  }
  const a = luminance(fg), b = luminance(bg);
  return (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
}

export function summarize({pairs, items, ...report}) {
  const rgb = value => value.match(/\d+/g).map(Number);
  for (const {selector,color,background,threshold} of pairs) {
    const score = ratio(rgb(color), rgb(background));
    if (score < threshold) items.push({check:'contrast', selector,
      detail:{color,background,ratio:+score.toFixed(3),threshold}});
  }
  return {...report, items};
}
