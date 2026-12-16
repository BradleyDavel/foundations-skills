import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { inspectDocument, summarize, ratio } from './inspect.mjs';
import { compare, review } from './compare.mjs';

const usage = [
  'monet context [project]',
  'monet contrast HEX HEX',
  'monet capture TARGET NEW_DIRECTORY [--sizes 390x844,1440x900] [--theme light|dark]',
  '              [--wait CSS_SELECTOR] [--measure CSS_SELECTOR] [--reduced] [--full] [--archive]',
  'monet review BEFORE.json AFTER.json',
  'monet compare NEW_FILE.html BEFORE.png AFTER.png [MORE.png ...]'
].join('\n');

function context(dir) {
  const project = resolve(dir);
  const files = [];
  const pending = [project];
  const skip = /^(?:\.|(?:node_modules|dist|build|target|coverage|vendor|out|Pods|DerivedData|__pycache__)$)/;
  let folders = 0;
  while (pending.length && folders < 350) {
    const current = pending.shift();
    folders++;
    for (const entry of readdirSync(current, {withFileTypes: true})) {
      if (entry.isSymbolicLink()) continue;
      const path = join(current,entry.name);
      if (entry.isDirectory() && !skip.test(entry.name) && relative(project,path).split(/[\\/]/).length <= 5)
        pending.push(path);
      if (entry.isFile() && /^(design\.md|product\.md|brand\.md|package\.json|pubspec\.yaml|Package\.swift|build\.gradle(?:\.kts)?|tailwind\.config\..+|(?:globals?|theme|tokens|colors|typography|variables|_variables|styles|design-tokens)\.(?:css|scss|less|tsx?|js|json|swift|kt|xml)|.+\.stories\.[jt]sx?)$/i.test(entry.name))
        files.push(relative(project,path));
    }
  }
  return {folders, limitReached:!!pending.length, files:files.sort()};
}

function hex(value) {
  if (!/^#?(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(value)) throw Error('Use opaque RGB hex colors.');
  let color = value.replace('#','');
  if(color.length === 3) color = [...color].map(x=>x+x).join('');
  return color.match(/../g).map(x=>parseInt(x,16));
}

async function browser() {
  const fromProject = createRequire(resolve('package.json'));
  let chromium;
  for (const pkg of ['playwright','playwright-core']) {
    try { ({chromium} = fromProject(pkg)); break; }
    catch (err) { if (err.code !== 'MODULE_NOT_FOUND') throw err; }
  }
  if (!chromium) throw Error('Capture needs Playwright in the project or NODE_PATH. See references/tools.md.');
  const executablePath = process.env.CHROME_PATH;
  const channel = executablePath || existsSync(chromium.executablePath()) ? undefined : 'chrome';
  return chromium.launch({headless:true, chromiumSandbox:true, executablePath, channel});
}

async function capture([target,dir], options) {
  const file = existsSync(target) && statSync(target).isFile();
  if (!file && !/^https?:\/\//i.test(target)) throw Error('Expected a local file or HTTP(S) URL.');
  const url = file ? pathToFileURL(resolve(target)) : new URL(target);
  if (url.username || url.password) throw Error('Remove embedded credentials.');
  const theme = options.theme || 'light';
  if (!['dark','light'].includes(theme)) throw Error('Theme must be light or dark.');
  const sizes = [...new Set((options.sizes ?? '390x844,1440x900').split(','))];
  const views = sizes.map(size => {
    if (!/^[1-9]\d{1,3}x[1-9]\d{1,3}$/.test(size)) throw Error('Invalid viewport '+size);
    const [width,height] = size.split('x').map(Number);
    if (Math.min(width,height)<100 || Math.max(width,height)>4096) throw Error('Use 100–4096 CSS pixels.');
    return {size,width,height};
  });
  if (existsSync(dir)) throw Error('Choose a new output directory.');
  const instance = await browser();
  try {
    mkdirSync(dir);
    const results = [];
    for (const {size,width,height} of views) {
      const context = await instance.newContext({viewport:{width,height},deviceScaleFactor:1,
        colorScheme:theme,reducedMotion:options.reduced?'reduce':'no-preference',acceptDownloads:false});
      try {
        const page = await context.newPage();
        const errors = {exceptions:0,failedResponses:0,failedRequests:0};
        page.on('pageerror',()=>errors.exceptions++);
        page.on('response',r=>{if(r.status()>=400) errors.failedResponses++});
        page.on('requestfailed',()=>errors.failedRequests++);
        const response = await page.goto(url.href,{waitUntil:'load',timeout:30000});
        if (response && !response.ok()) throw Error('Navigation failed, HTTP '+response.status());
        if (options.wait) await page.locator(options.wait).first().waitFor({state:'visible', timeout:15000});
        const settled = await page.evaluate(async full => {
          if (full) for (const image of document.images) image.loading='eager';
          const ready = Promise.all([document.fonts.ready,...[...document.images]
            .filter(i=>full||i.loading!=='lazy').map(i=>i.decode().catch(()=>{}))]);
          return Promise.race([ready.then(()=>true),new Promise(r=>setTimeout(()=>r(false),5000))]);
        }, !!options.full);
        const report = summarize(await page.evaluate(inspectDocument,options.measure));
        if (options.full && report.height > 24000) throw Error('Use viewport capture for long documents.');
        const base = join(dir, size);
        await page.screenshot({path:base+'.png', fullPage:!!options.full, animations:'disabled', timeout:15000});
        if (options.archive) {
          const session = await context.newCDPSession(page);
          const {data} = await session.send('Page.captureSnapshot',{format:'mhtml'});
          writeFileSync(base+'.mhtml',data,{flag:'wx'});
        }
        const metadata = {viewport:{width,height},theme,reducedMotion:!!options.reduced,
          fullPage:!!options.full,assetsSettled:settled,errors,...report};
        writeFileSync(base+'.json', JSON.stringify(metadata,null,2)+'\n',{flag:'wx'});
        results.push({size, file:base+'.png', candidates:report.items.length,errors,settled});
      } finally { await context.close(); }
    }
    return results;
  } finally { await instance.close(); }
}

async function main([cmd,...args]) {
  if (!cmd || cmd === '--help' || cmd === 'help') return usage;
  if (cmd==='context' && args.length<=1) return context(args[0] || '.');
  if (cmd==='contrast' && args.length===2) {
    const score=ratio(...args.map(hex));
    return {ratio:+score.toFixed(4), normal:score>=4.5, large:score>=3};
  }
  if (cmd==='compare' && args.length>=3) return compare(args[0],args.slice(1));
  if (cmd==='review' && args.length===2) return review(...args);
  if (cmd==='capture') {
    const {values,positionals} = parseArgs({args,allowPositionals:true,options:{
      sizes:{type:'string'},theme:{type:'string'},wait:{type:'string'},measure:{type:'string'},
      full:{type:'boolean'},reduced:{type:'boolean'},archive:{type:'boolean'}}});
    if (positionals.length===2) return capture(positionals,values);
  }
  throw Error(usage);
}

try {
  const output=await main(process.argv.slice(2));
  console.log(typeof output==='string'?output:JSON.stringify(output,null,2));
} catch (err) {
  console.error('Monet:',err.message);
  process.exitCode=1;
}
