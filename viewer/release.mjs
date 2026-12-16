import {validatePair} from '../catalog/catalog.js';
// Run after committing the new catalog, assets and viewer bundle.
// The following commit only advances the channel pointer.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {strict as assert} from 'node:assert';
const cwd=fileURLToPath(new URL('../',import.meta.url));
const git=(...args)=>execFileSync('git',args,{cwd,maxBuffer:64*1024*1024});
const revision=git('rev-parse','--verify','HEAD^{commit}').toString().trim();
const bytes=path=>git('show',revision+':'+path);
const hash=b=>createHash('sha256').update(b).digest('hex');
const current=path=>readFileSync(new URL('../'+path,import.meta.url));
const index=bytes('catalog/index.json');
const manifest=JSON.parse(index);
assert.equal(manifest.schema,1);
assert.equal(manifest.pairVersion,1);
assert.ok(manifest.pages.length);
const ids=new Set();
const verify=(name,digest)=>{
 const data=current(name);
 assert.equal(hash(data),digest,name);
 return data;
};
assert.ok(bytes('viewer/viewer.js').length);
assert.equal(git('status','--porcelain','--','viewer','catalog','library','runtime','loader','mapping','exporters','converter','index.js').length,0,'Commit all release inputs first');
for(const page of manifest.pages){
 assert.match(page.path,/^catalog\/[0-9]+\.json$/);
 const rows=JSON.parse(verify(page.path,page.hash));
 assert.deepEqual(rows.map(x=>x.id),page.ids);
 for(const row of rows){
  validatePair(row);
  assert.ok(!ids.has(row.id),'Duplicate shader ID');
  ids.add(row.id);
  assert.equal(row.hash,manifest.files[row.source]);
  for(const path of [...row.dependencies,row.source])assert.ok(Object.hasOwn(manifest.files,path));
 }
}
for(const [name,digest] of Object.entries(manifest.files)){
 assert.match(name,/^library\/[a-z0-9-]+\.glsl$/);
 verify(name,digest);
}
const release={schema:1,revision,indexHash:hash(index)};
writeFileSync(new URL('release.json',import.meta.url),JSON.stringify(release,null,2)+'\n');
console.log('Verified',ids.size,'shaders for',revision);

