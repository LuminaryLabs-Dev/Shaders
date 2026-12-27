import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {createLibrary,webglBundle,unityShader,unityArchive} from '../index.js';
import {compileRecipe,families} from '../converter/portable.js';
const base=new URL('../',import.meta.url);
test('verified local catalog, fallback, integrity, export and cancellation',async t=>{
 t.mock.method(globalThis,'fetch',async url=>url.hostname?new Response('broken'):new Response(await readFile(url)));
 const lib=await createLibrary({base:'https://invalid.test/',fallback:[base],indexHash:await import('../loader/index.js').then(async m=>m.sha256(await readFile('catalog/index.json')))});
 const all=await lib.catalog();
 assert.deepEqual(all.map(r=>r.id),Array.from({length:1006},(_,i)=>i+1));
 const tidal=await lib.load(810);
 assert.equal(tidal.item.name,'Tidal Iridescence');
 assert.equal(tidal.item.renderMode,'mesh');
 assert.equal(tidal.item.profile,'mesh');
 const stages=webglBundle(tidal);
 assert.match(stages.vertex,/out vec3 vObject/);
 assert.match(stages.fragment,/tidalSurface\(vObject/);
 for(const x of all){
  const screen=await lib.load(x.id,{variant:'screen'});
  const mesh=await lib.load(x.id,{variant:'mesh'});
  assert.equal(mesh.item.renderMode,'mesh');
  assert.notEqual(screen.item.renderMode,'mesh');
  assert.notEqual(screen.source,mesh.source);
  for(const a of [screen,mesh]){
    const bundle=webglBundle(a);
    assert.equal(!!bundle.update,x.renderMode==='multipass');
    assert.ok(bundle.fragment.includes(a.source));
  }
  const asset=x.renderMode==='mesh'?mesh:screen;
  assert.equal(asset.item.uid,'LL-SH-'+String(x.id).padStart(5,'0'));
  assert.equal(!!webglBundle(asset).update,x.renderMode==='multipass');
 }
 await assert.rejects(lib.load(1,{variant:'bogus'}));
 assert.equal(new Set(all.map(r=>r.hash)).size,all.length);
 const ion=await lib.load(1);
 assert.doesNotMatch(unityShader(ion),/\brot\(|\bvec[234]\b|\bfract\(/);
 const zip=unityArchive(ion);
 if(process.env.ARCHIVE)await writeFile(process.env.ARCHIVE,new Uint8Array(await zip.arrayBuffer()));
 assert.throws(()=>unityShader({item:all[5]}));
 await assert.rejects(lib.load(0));
 await assert.rejects(lib.load(1,{signal:AbortSignal.abort()}));
 await assert.rejects(lib.text('../index.js'));
 await assert.rejects(createLibrary({base,indexHash:'bad'}),/Integrity/);
});
test('portable shaders',()=>{
 for(const family of families){
  const recipe={version:1,family,frequency:8,arms:4,warp:.2,layers:2,hue:.1,power:4,speed:1};
  for(const target of ['glsl','hlsl','godot'])assert.match(compileRecipe(recipe,target),/llField/);
  assert.throws(()=>compileRecipe({...recipe,warp:NaN}));
 }
});
