// Serve only the repository files needed by the browser. Requests for the proposed
// release are intercepted before publication. No network or repository writes.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import {createHash} from 'node:crypto';
const {chromium}=createRequire(import.meta.url)('playwright');
const read=name=>readFileSync(new URL('../'+name, import.meta.url));
const revision='a'.repeat(40);
const indexHash=createHash('sha256').update(read('catalog/index.json')).digest('hex');
const origin='https://test.invalid';
const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
try {
 const page=await browser.newPage({viewport:{width:375,height:520},reducedMotion:'reduce'});
 page.setDefaultTimeout(180000);
 const errors=[];
 page.on("console",m=>{if(m.type()==="error"&&!m.text().includes("Failed to load resource"))errors.push(m.text())});
 page.on('pageerror',e=>errors.push(String(e)));
 let offline=false;
 await page.route('**/*',async route=>{
  const u=new URL(route.request().url());
  const headers={'Access-Control-Allow-Origin':'*'};
  if(u.origin===origin&&u.pathname==='/'){
   const attrs=offline?'gallery backup="/local/" backup-hash="'+indexHash+'"':'shader-id="810" surface="plane"';
   return route.fulfill({contentType:'text/html',body:'<style>body{margin:0}button{display:none}shader-viewer{display:block;width:375px;height:360px}</style><script type="module" src="/viewer/shader-viewer.js"></script><shader-viewer '+attrs+'></shader-viewer>'});
  }
  if(u.origin!==origin&&offline)return route.abort();
  if(u.pathname.endsWith('/release.json'))return route.fulfill({headers,json:{schema:1,indexHash,revision}});
  if(u.origin!==origin&&!u.pathname.includes(revision))return route.abort();
  const path=u.origin===origin?u.pathname.replace(/^\/(local\/)?/,''):u.pathname.split(revision+'/')[1];
  if(path!=="viewer-backup.js"&&!/^(viewer|catalog|library)\/[a-z0-9.-]+$/.test(path))return route.abort();
  const file=path==='viewer-backup.js'?'viewer/viewer.js':path;
  try{return await route.fulfill({body:read(file),headers,contentType:file.endsWith('.js')?'application/javascript':'text/plain'})}
  catch{return route.abort()}
 });
 for(offline of [false,true]){
  await page.goto(origin+'/?shader-id='+(offline?'810':'1'));
  await page.waitForSelector('canvas[aria-label="Tidal Iridescence"]');
  const host=page.locator('shader-viewer');
  assert.equal(await host.getAttribute('data-revision'),offline?'backup':revision);
  assert.equal(await page.title(),offline?'Tidal Iridescence — Luminary Labs':'');
  assert.equal(await page.locator('[data-picker=surface] span').textContent(),offline?'Screen':'Plane');
  assert.ok(await page.locator('#prev').isVisible());
  const click=q=>page.locator(q).evaluate(el=>el.click());
  await click('#filter-toggle');
  assert.ok(await page.locator('#filter-panel').isVisible());
  await click('#filter-toggle');
  await click('[data-picker=format]');
  assert.ok(await page.locator('#format-list button').last().isDisabled());
  await click('#format-list button:nth-child(2)');
  const download=page.waitForEvent('download');
  await click('[name=download]');
  const file=await download;
  assert.equal(file.suggestedFilename(),'LL-SH-00810.json');
  assert.match(JSON.parse(readFileSync(await file.path())).fragment,/tidalSurface/);
  if(!offline){
   assert.equal(JSON.parse(readFileSync(await file.path())).item.variant,'mesh');
   await host.evaluate(el=>el.setAttribute('shader-id','811'));
   await page.waitForSelector('canvas[aria-label="Onyx Tesserae"]');
   for(const shape of ['cube','sphere','screen','skybox','plane']){
     await host.evaluate((el,shape)=>el.setAttribute('surface',shape),shape);
     await page.waitForFunction(()=>!document.querySelector('shader-viewer').shadowRoot.querySelector('[name=download]').disabled);
     assert.equal(await page.locator('#status').textContent(),'');
   }
   await host.evaluate(el=>el.setAttribute('shader-id','1000'));
   await page.waitForFunction(()=>document.querySelector('shader-viewer').shaderId===1000);

   await host.evaluate(el=>el.setAttribute('shader-id','1'));
   await page.waitForSelector('canvas[aria-label="Ion Vortex"]');
   assert.equal(await page.title(),'');
   await host.evaluate(el=>el.remove());
   assert.equal(await page.locator('canvas').count(),0);
  }
  console.log(offline?'Recovery passed':'Embedded viewer passed');
 }
 await page.goto(origin+'/?shader-id=90001');
 await page.getByText('This shader is unavailable in the offline gallery.').waitFor();
 assert.equal(await page.locator('canvas').count(),0);
 assert.ok(page.url().endsWith('shader-id=90001'));
 await page.locator('shader-viewer').evaluate(el=>el.setAttribute('shader-id','810'));
 await page.waitForSelector('canvas[aria-label="Tidal Iridescence"]');
 console.log('Missing recovery ID and reselection passed');
 assert.deepEqual(errors,[]);
}finally{await browser.close()}

