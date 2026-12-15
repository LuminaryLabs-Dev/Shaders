import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {validateCatalog} from '../catalog/catalog.js';
import {resolve} from 'node:path';
const origin=process.argv[2]||'../Website/shader', hash=data=>createHash('sha256').update(data).digest('hex');
const rows=validateCatalog(JSON.parse(read(resolve(origin,'catalog.json'))));
const files={}, seen=new Map(),duplicates=[],pages=[];
if(rows.length!==809) throw Error('Expected original 809 gallery entries');
mkdirSync('library',{recursive:true});
for(const row of rows){
 const paths=['library/common.glsl',...row.requires.map(x=>'library/'+x+'.glsl'),row.source];
 for(const path of paths){
  if(files[path])continue;
  let bytes=read(resolve(origin,path));
  // Explicit repairs for uncompileable shaders in the legacy e0417bb gallery.
  if(path==='library/131.glsl')bytes=Buffer.from(bytes.toString().replaceAll('tieD62','tieD2').replaceAll('tieD22','tieD2').replace('tieV.y/max(.000001,tieD2)','tieV.y)/max(.000001,tieD2)'));
  if(path==='library/142.glsl')bytes=Buffer.from(bytes.toString().replace('abs(q.x-.066))*inside','abs(q.x-.066)))*inside'));
  files[path]=hash(bytes);
  if(seen.has(files[path]))duplicates.push([path,seen.get(files[path])]);
  seen.set(files[path],path);
  write(path,bytes);
 }
 const source=read(row.source,'utf8');
 if(!source.includes('mainImage')||row.renderMode==='multipass'&&!source.includes('stepState'))throw Error(row.source);
 row.uid='LL-SH-'+String(row.id).padStart(5,'0');
 row.version='1.0.0';
 row.dependencies=paths.slice(0,-1);
 row.hash=files[row.source];
 row.profile=row.renderMode;
}
for(let i=0;i<rows.length;i+=100){
 const data=JSON.stringify(rows.slice(i,i+100)),path='catalog/'+(i/100)+'.json';
 write(path,data);pages.push({path,hash:hash(data),ids:rows.slice(i,i+100).map(x=>x.id)});
}
write('catalog/index.json',JSON.stringify({schema:1,pages,files,duplicates,profiles:Object.fromEntries(['single-pass','mesh','multipass'].map(mode=>[mode,{
 language:'glsl-es-300',license:'unresolved',parameters:['uTime','uQuality','uResolution','uDuration','uBpm'],exports:['glsl','webgl2'],screen:'native',sphere:'projected',cube:'projected',plane:'projected',skybox:'projected',
 buffers:mode==='multipass'?{count:2,format:'RGBA16F',size:256,feedback:true}:null,mesh:mode==='mesh'?'sphere':null
}]))}));
console.log(rows.length,Object.keys(files).length,duplicates);
