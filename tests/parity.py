"""Serve SDK and frozen /baseline/ gallery as siblings on localhost."""
import os
from playwright.sync_api import sync_playwright
import json,sys
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader'])
 t=b.new_page()
 t.goto('http://127.0.0.1:8123/')
 t.evaluate('''async()=>{
 const a=await import('/baseline/render-core.js'),b=await import('/Shaders/runtime/render-core.js');
 const rows=await (await fetch('/baseline/catalog.json')).json(),index=await (await fetch('/Shaders/catalog/index.json')).json();
 const canvas=document.createElement('canvas');canvas.width=96;canvas.height=54;
 const gl=canvas.getContext('webgl2',{antialias:false,alpha:false});
 async function get(p,h){
 const r=await fetch(p);if(!r.ok)throw Error(p);
 const data=await r.arrayBuffer();
 if(h&&Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),x=>x.toString(16).padStart(2,'0')).join('')!==h)throw Error(p);
 return new TextDecoder().decode(data);
 }
 window.test=async id=>{
 let item=rows.find(v=>v.id===id);
 let paths=['library/common.glsl',...item.requires.map(x=>'library/'+x+'.glsl'),item.source];
 let hashes=[],pixels=[];
 for(let [runtime,root] of [[a,'/baseline/'],[b,'/Shaders/']]){
 if([131,142].includes(id)&&runtime===a)continue;
 let source=(await Promise.all(paths.map(path=>get(root+path,runtime===b?index.files[path]:null)))).join('\\n');
 let x=runtime.createExperience(gl,item,source);
 try{
 for(let time of [0,0.14]){
 x.draw(96,54,time,1);
 let buf=new Uint8Array(96*54*4);gl.readPixels(0,0,96,54,gl.RGBA,gl.UNSIGNED_BYTE,buf);
 if(gl.getError()||gl.isContextLost())throw Error('GL error');
 pixels.push(buf);hashes.push(Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buf)),x=>x.toString(16).padStart(2,'0')).join(''));
 }
 }finally{x.dispose()}
 }
 if(hashes.length===2)return {repaired:hashes};
 if(hashes[0]!==hashes[2]||hashes[1]!==hashes[3]){
 let diff=[0,1].flatMap(i=>Array.from(pixels[i],(x,j)=>Math.abs(pixels[i+2][j]-x)));
 return {max:Math.max(...diff),changed:diff.filter(Boolean).length,mae:diff.reduce((a,b)=>a+b)/diff.length};
 }
 return hashes.slice(0,2)
 }
 }''')
 for i in [1,6,46]+[i for i in range(1,810) if i not in (1,6,46)]:
  try: print(json.dumps([i,t.evaluate('id=>test(id)',i)]),flush=True)
  except Exception as e:print(json.dumps([i,str(e)[:280]]),flush=True)
 b.close()
