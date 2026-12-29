import {variantFor} from '../runtime/variants.js';
import {validateCatalog,validatePair} from '../catalog/catalog.js';
import {createExperience} from '../runtime/render-core.js';
const root=new URL('../',import.meta.url);
export async function sha256(buffer){
 const bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',buffer));
 return Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
}
export async function createLibrary({ base = root, fallback = [], limit = 48, timeout = 1e4, indexHash, signal } = {}) {
  const cache2 = /* @__PURE__ */ new Map();
  async function read(path, hash, abort, priority = "auto") {
    if (!/^(catalog\/(index|packs|g?\d+)\.json|production\/game\/v1\/part-\d+\/[a-z0-9]+-(create|upgrade)-\d+\.json|library\/[a-z0-9-]+\.glsl)$/.test(path)) throw Error("Unsafe asset path");
    abort?.throwIfAborted();
    const key = path + "@" + hash;
    if (cache2.has(key)) return cache2.get(key);
    let failure;
    for (const from of [base, ...fallback]) {
      try {
        const timer = AbortSignal.timeout(timeout);
        const r = await fetch(new URL(path, from), { signal: abort ? AbortSignal.any([timer, abort]) : timer, priority });
        if (!r.ok) throw Error(path + " HTTP " + r.status);
        const bytes = await r.arrayBuffer();
        if (hash && await sha256(bytes) !== hash) throw Error("Integrity mismatch " + path);
        const value = new TextDecoder().decode(bytes);
        if (limit > 0) {
          cache2.set(key, value);
          if (cache2.size > limit) cache2.delete(cache2.keys().next().value);
        }
        return value;
      } catch (e) {
        abort?.throwIfAborted();
        failure = e;
      }
    }
    throw failure;
  }
  const index = JSON.parse(await read("catalog/index.json", indexHash, signal));
  if (index.schema !== 1 || !index.pages.length) throw Error("Invalid library version");
  const ids = /* @__PURE__ */ new Map();
  for (const page2 of index.pages) {
    if (!/^[a-f0-9]{64}$/.test(page2.hash)) throw Error("Invalid catalog digest");
    for (const id of page2.ids) {
      if (ids.has(id)) throw Error("Duplicate ID");
      ids.set(id, page2);
    }
  }
  async function page(p, abort) {
    const rows = validateCatalog(JSON.parse(await read(p.path, p.hash, abort)));
    if (rows.length !== p.ids.length || rows.some((x, i) => x.id !== p.ids[i] || x.hash !== index.files[x.source])) throw Error("Invalid page");
    if (index.pairVersion === 1) rows.forEach(validatePair);
    return rows;
  }
  const extra=new Map(), locations=new Map(), byId=new Map();
  for(const segment of index.gallery?.segments||[]){
    for(const id of segment.ids){
      if(extra.has(id))throw Error('Duplicate published ID');
      extra.set(id,segment);
    }
  }
  const rows=[...new Set([...ids.keys(),...extra.keys()])].sort((a,b)=>a-b).map(id=>{
    const item={id};byId.set(id,item);return item;
  });
  if(index.gallery && rows.length!==index.gallery.accepted+index.gallery.legacy)throw Error('Release count mismatch');
  const ready=new Set();
  async function ensure(item,abort){
    const seg=extra.get(item.id),part=seg||ids.get(item.id);
    if(ready.has(part))return;
    if(!seg){
      for(const row of await page(part,abort))if(!extra.has(row.id))Object.assign(byId.get(row.id),row);
    }else{
      const packs=JSON.parse(await read(seg.path,seg.hash,abort));
      let n=0;
      for(const [path,hash,list] of packs){
        if(!/^[a-f0-9]{64}$/.test(hash))throw Error('Malformed source digest');
        for(const [i,[id,name,category,tags,digest,dependencies]] of list.entries()){
          if(id!==seg.ids[n++]||!dependencies.every(p=>Object.hasOwn(index.files,p)))throw Error('Mismatched record');
          const source='library/'+id+'.glsl';
          const row={id,name,category,tags,source,dependencies,hash:digest,uid:'LL-SH-'+String(id).padStart(5,'0'),
            description:name,version:'1.0.0',dimension:'2d',complexity:'intermediate',motion:'continuous',
            renderMode:'single-pass',profile:'single-pass',requires:[],quality:['standard','high'],variants:{screen:'native',mesh:'uv-relief'}};
          validateCatalog([row]);Object.assign(byId.get(id),row);
          locations.set(source,{path,hash,i,id,digest});
        }
      }
      if(n!==seg.ids.length)throw Error('Incomplete metadata page');
    }
    ready.add(part);
  }
  async function filters(signal){
    const pending=[...new Set(rows.map(r=>extra.get(r.id)||ids.get(r.id)))].filter(p=>!ready.has(p));
    const loadNext=async()=>{while(pending.length){const p=pending.shift();const id=p.ids.find(id=>(extra.get(id)||ids.get(id))===p);if(id)await ensure(byId.get(id),signal)}};
    await Promise.all(Array.from({length:4},loadNext));validateCatalog(rows);
  }
  async function organization(abort) {
    const ref=index.gallery?.organization;
    if(ref?.path!=='catalog/packs.json'||!/^[a-f0-9]{64}$/.test(ref.hash))throw Error('Missing pack directory');
    const data=JSON.parse(await read(ref.path,ref.hash,abort));
    const routes=new Map(),groups=new Map(data.categories.map(c=>[c.id,{...c,count:0}]));
    for(const p of data.packs){
      const c=groups.get(p.category);if(!c)throw Error('Unknown category');
      let n=0;
      for(const f of p.families){
        const path={category:c,pack:p,family:f};
        for(const id of f.ids){
          if(!byId.has(id)||routes.has(id))throw Error('Unexpected shader assignment');
          routes.set(id,path);n++;
        }
      }
      if(n!==p.count)throw Error('Invalid pack count');
      c.count+=n;
    }
    if(routes.size!==rows.length||data.count!==rows.length)throw Error('Incomplete library');
    return {routes,groups,packs:data.packs};
  }
  async function catalog(abort){await filters(abort);return rows}
  function directory(){return rows}
  async function text(path, abort, low) {
    const pack=locations.get(path);
    if(pack){
      const record=JSON.parse(await read(pack.path,pack.hash,abort,low?'low':'auto')).records[pack.i];
      if(record.id!==pack.id||record.hash!==pack.digest||await sha256(new TextEncoder().encode(record.glsl))!==pack.digest)throw Error('Invalid shader source');
      return record.glsl;
    }
    const hash = index.files[path];
    if (!/^[a-f0-9]{64}$/.test(hash)) throw Error("Undeclared dependency " + path);
    return read(path, hash, abort, low ? "low" : "auto");
  }
  async function load(id, { signal: signal2, variant } = {}) {
    const item = byId.get(Number(id));
    if (!item) throw Error("Unknown shader " + id);
    await ensure(item,signal2);
    const source = (await Promise.all([...item.dependencies, item.source].map((x) => text(x, signal2)))).join("\n");
    const selected = variantFor(item, source, variant);
    return { ...selected, profile: index.profiles[selected.item.profile], create: (gl) => createExperience(gl, selected.item, selected.source) };
  }
  return { organization, directory, catalog, ensure, filters, text, load, size: byId.size, clear: () => cache2.clear() };
}

