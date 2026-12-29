// Standalone Node 18+ pack extractor. Uses only built-in modules.
import {createHash} from 'node:crypto';
import {mkdir,writeFile,rename,mkdtemp,rm,lstat} from 'node:fs/promises';
import {dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const adapter="import {createExperience} from './runtime/render-core.js';\nimport {variantFor} from './runtime/variants.js';\nconst text=async path=>{const r=await fetch(new URL(path,import.meta.url));if(!r.ok)throw Error(path);return r.text()};\nexport async function openShader(gl,id,variant='screen'){\n  const rows=JSON.parse(await text('shaders.json'));\n  const row=rows.find(x=>x.id===Number(id));\n  if(!row)throw Error('Unknown shader ID in this pack');\n  const source=(await Promise.all([...row.dependencies,row.source].map(text))).join('\\n');\n  const selected=variantFor(row,source,variant);\n  return createExperience(gl,selected.item,selected.source);\n}\n";
export async function extractPack({id,version,read,hash,revision,adapter}){
  if(!/^[a-z0-9-]+$/.test(id)||!/^([0-9a-f]{40})$/.test(revision)||version&&!/^\d+\.\d+\.\d+$/.test(version)) throw Error('Invalid pack reference');
  const root='packs/'+id+'/',head=JSON.parse(await read(revision,root+'manifest.json'));
  const snapshot=await read(revision,root+'versions/'+(version||head.version)+'.json');
  if((!version||version===head.version)&&hash(snapshot)!==head.snapshotHash)throw Error('Manifest digest mismatch');
  const {manifest:m,files:side}=JSON.parse(snapshot),rev=m.sourceRevision;
  if(m.id!==id||m.version!==(version||head.version)||!/^[0-9a-f]{40}$/.test(rev))throw Error('Pack version mismatch');
  const verified=async(p,h)=>{
    if(!/^[a-z0-9._/-]+$/i.test(p)||p.startsWith('/')||p.includes('..')||!h)throw Error('Bad asset reference');
    const s=await read(rev,p);if(hash(s)!==h)throw Error('Content mismatch '+p);return s;
  };
  const index=JSON.parse(await verified('catalog/index.json',m.indexHash)),dep=JSON.parse(side['dependencies.json']);
  const out={'manifest.json':JSON.stringify(m,null,2)+'\n','index.js':adapter,'package.json':'{"type":"module","private":true}\n'};
  for(const key of ['families.json','dependencies.json','presets.json','licensing.json','documentation.md'])out[key]=side[key];
  const family=new Map(),seen=new Set(),catalog=[],wanted=new Map();
  for(const f of m.families)for(const n of f.ids){if(family.has(n))throw Error('Duplicate member');family.set(n,f.id)}
  if(family.size!==m.count||!m.count)throw Error('Incomplete membership');
  const has=ids=>ids.some(n=>family.has(n));
  async function each(list,fn){for(let i=0;i<list.length;i+=6)await Promise.all(list.slice(i,i+6).map(fn))}
  await each([...Object.entries(dep.runtime),...Object.entries(dep.glsl)],async([p,h])=>{out[p]=await verified(p,h)});
  function include(item,glsl,recipe){
    const n=item.id;
    if(!family.has(n)||seen.has(n)||hash(glsl)!==item.hash||item.dependencies.some(p=>!(p in out)||dep.glsl[p]!==index.files[p])||!dep.profiles[item.profile])throw Error('Source binding '+n);
    const source='shaders/'+n+'.glsl';out[source]=glsl;seen.add(n);
    const entry={...item,source,family:family.get(n),status:m.legacy.includes(n)?'legacy':'accepted'};
    if(recipe){entry.recipe='recipes/'+n+'.json';out[entry.recipe]=JSON.stringify(recipe)+'\n'}
    catalog.push(entry)
  }
  await each(index.gallery.segments.filter(x=>has(x.ids)),async seg=>{
    const units=JSON.parse(await verified(seg.path,seg.hash));
    for(const [path,h,rows] of units)if(rows.some(r=>family.has(r[0])))wanted.set(path,{h,rows});
  });
  await each([...wanted],async([path,{h,rows}])=>{
    const pack=JSON.parse(await verified(path,h));
    for(const [i,[n,name,category,tags,digest,dependencies]] of rows.entries()){
      if(!family.has(n))continue;
      const r=pack.records[i];if(!r||r.id!==n||digest!==r.hash||JSON.stringify(r.dependencies)!==JSON.stringify(dependencies))throw Error('Bad production record '+n);
      include({id:n,name,uid:'LL-SH-'+String(n).padStart(5,'0'),category,tags,dependencies,hash:digest,profile:'single-pass',renderMode:'single-pass',variants:{screen:'native',mesh:'uv-relief'}},r.glsl,r.recipe);
    }
  });
  const original=[];
  await each(index.pages.filter(p=>p.ids.some(n=>family.has(n)&&!seen.has(n))),async p=>{
    for(const row of JSON.parse(await verified(p.path,p.hash)))if(family.has(row.id)&&!seen.has(row.id))original.push(row);
  });
  await each(original,async row=>{if(index.files[row.source]!==row.hash)throw Error('Bad library entry');include(row,await verified(row.source,row.hash))});
  if(seen.size!==m.count)throw Error('Incomplete pack');
  catalog.sort((a,b)=>a.id-b.id);
  out['shaders.json']=JSON.stringify(catalog,null,2)+'\n';
  out['README.md']=['# '+m.name+' · '+m.version,'',m.count+' shaders for WebGL 2. See shaders.json for IDs, dependency order, recipe paths, variants and status. Serve this folder over HTTP or HTTPS. Use a WebGL 2 canvas and import the included ES module.','','    import {openShader} from "./index.js";','    const gl = document.querySelector("canvas").getContext("webgl2");','    const effect = await openShader(gl, '+catalog[0].id+', "screen");','    function draw(ms) {','      effect.draw(gl.drawingBufferWidth, gl.drawingBufferHeight, ms / 1000, 1);','      requestAnimationFrame(draw);','    }','    requestAnimationFrame(draw);','','Stop the animation loop and call effect.dispose() before replacing the shader. Use "mesh" for the projected or native mesh variant. Multipass shaders require EXT_color_buffer_float. The supplied runtime manages feedback buffers. No network access outside the folder is required.','','Review licensing.json before redistribution. Legacy entries remain separate from accepted production work. An extracted pack is not a clearance for sale.',''].join('\n');
  return out;
}
async function main(){
  const [id,destination,version]=process.argv.slice(2);
  if(!destination||!id)throw Error('Usage: node extract-pack.mjs PACK_ID NEW_DIRECTORY [VERSION]');
  const target=resolve(destination);
  const checkNew=async()=>{try{await lstat(target);throw Error('Destination exists. Choose a new name.')}catch(e){if(e.code!=='ENOENT')throw e}};
  await checkNew();
  const read=async(ref,p)=>{
    const url='https://raw.githubusercontent.com/LuminaryLabs-Dev/Shaders/'+ref+'/'+p;
    for(let i=0;i<3;i++)try{
      const response=await fetch(url,{signal:AbortSignal.timeout(30000)});
      if(!response.ok)throw Error(response.status+' '+p);
      return await response.text();
    }catch(e){if(i===2)throw e;await new Promise(r=>setTimeout(r,500*(i+1)))}
  };
  const {revision}=JSON.parse(await read('main','viewer/release.json'));
  const hash=s=>createHash('sha256').update(s).digest('hex');
  const files=await extractPack({id,version,read,hash,revision,adapter});
  await mkdir(dirname(target),{recursive:true});
  const stage=await mkdtemp(target+'.partial-');
  try{
    for(const [p,s] of Object.entries(files)){
      if(!/^[a-z0-9._/-]+$/i.test(p)||p.includes('..')||p.startsWith('/'))throw Error('Unsafe path');
      const name=resolve(stage,p);await mkdir(dirname(name),{recursive:true});await writeFile(name,s,{flag:'wx'});
    }
    await checkNew();await rename(stage,target);
  }catch(e){await rm(stage,{recursive:true,force:true});throw e}
  console.log(id,JSON.parse(files['manifest.json']).version,JSON.parse(files['shaders.json']).length,'shaders extracted to',target);
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url)main().catch(e=>{console.error(e.message);process.exitCode=1});
