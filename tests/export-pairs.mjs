import {createLibrary,webglBundle} from '../index.js';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {geometry} from '../runtime/geometry.js';
globalThis.fetch=async url=>new Response(readFileSync(url));
const lib=await createLibrary();
const dir=process.argv[2];
mkdirSync(dir,{recursive:true});
writeFileSync(dir+'/sphere.bin',geometry('sphere'));
for(const row of await lib.catalog()){
 if(row.id<Number(process.argv[3]||1))continue;
 for(const variant of ['screen','mesh']){
  const asset=await lib.load(row.id,{variant});
  const bundle=webglBundle(asset);
  if(asset.item.variant!==variant||!bundle.fragment.includes(asset.source))throw Error(row.name);
  writeFileSync(dir+'/'+row.id+'-'+variant+'.json',JSON.stringify(bundle));
 }
}
