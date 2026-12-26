import {threeModule} from "./three.js";
import * as bundled from '../index.js';
export function studio(root,gl,canvas,active,refresh,signal,changeVariant){
 const form=root.querySelector('#studio form');
 form.onsubmit=e=>e.preventDefault();
const field=name=>form.elements.namedItem(name);
const settings=()=>Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,k==='surface'?v:+v]));

 let previous='screen';
 let view,angle=.55,pitch=-.28,time=0,last=0,paused=false;
 const info=root.querySelector('#status');
 const triggers=[...form.querySelectorAll('[aria-controls]')];
 const popup=b=>root.getElementById(b.getAttribute('aria-controls'));
 function close(){
  for(const b of triggers){popup(b).hidden=true;b.setAttribute('aria-expanded','false')}
 }
 for(const b of triggers){
  const list=popup(b),name=b.dataset.picker;
  if(name){
   for(const option of field(name).options){
    const choice=document.createElement('button');
    choice.type='button';choice.textContent=option.text;
    choice.onclick=()=>{field(name).value=option.value;close();update();refresh();b.focus();
    if(name==='surface')root.host.dispatchEvent(new CustomEvent('surfacechange',{detail:{surface:option.value},bubbles:true}))};
    list.append(choice);
   }
  }
  b.onclick=()=>{
   const open=list.hidden;close();
   if(open){
    list.hidden=false;b.setAttribute('aria-expanded','true');
    list.querySelector('[aria-pressed=true]')?.focus();
   }
  };
 }
 for(const event of ['pointerdown','focusin'])document.addEventListener(event,e=>{
  if(!e.composedPath().includes(form))close();
 },{signal});
 form.onkeydown=e=>{
  e.stopPropagation();
  const b=triggers.find(x=>!popup(x).hidden);
  if(!b)return;
  if(e.key==='Escape'){close();b.focus()}
  if(b.dataset.picker&&['ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault();
   const options=[...popup(b).querySelectorAll('button:enabled')];
   options[(options.indexOf(e.target)+(e.key==='ArrowUp'?-1:1)+options.length)%options.length].focus();
  }
 };
 function update(){
  const item=active()?.item;
  const surface=field('surface').value;
  const available=[1,2,4,5,6,8,9,10,11,21,22,24,28,32,34,46,47,49,51,52,53,55,58,60,63,66,67,68,69,70,75,76,85,88,96,922,937,941,942,943,944,945,968,981,999].includes(item?.id);
  field('format').querySelector('[value=three]').disabled=!available;
  if(!available&&field('format').value==='three')field('format').value='glsl';
  const projected=surface!=='screen';
  if(surface!==previous){previous=surface;changeVariant(surface);}
  form.querySelector('fieldset').hidden=!projected;
  // The generic relief pass has one lamp. Authored materials may own their light.
  const lighting=field('lighting');
  const paired=item?.variants?.mesh==='paired';
  const relief=item?.variants?.mesh==='uv-relief'&&!item.meshMaterial;
  lighting.closest('label').hidden=surface==='skybox'||!(paired||relief);
  lighting.querySelector('[value="2"]').disabled=!paired;
  if(!paired&&lighting.value==='2')lighting.value='1';
  field('format').querySelector('[value=unity]').disabled=(item?.hash!=='ec61ba0c3421eeb3a5505709fb81aa067e77fad03f5b6580501de253907d2472'||item?.variant==='mesh');
  if((item?.hash!=='ec61ba0c3421eeb3a5505709fb81aa067e77fad03f5b6580501de253907d2472'||item?.variant==='mesh')&&field('format').value==='unity')field('format').value='glsl';
  for(const b of triggers.filter(b=>b.dataset.picker)){
   const select=field(b.dataset.picker),label=select.selectedOptions[0].text;
   b.querySelector('span').textContent=label;
   b.title=(select.name==='format'?'Export format':'Preview surface')+' · '+label;
   b.setAttribute('aria-label',b.title);
   [...popup(b).children].forEach((btn,i)=>{
    btn.disabled=select.options[i].disabled;
    btn.setAttribute('aria-pressed',String(select.selectedIndex===i));
   });
  }
  field('download').disabled=!item||item.variant!==(['screen','skybox'].includes(surface)?'screen':'mesh');
 }
 form.oninput=()=>{update();refresh()};
 form.onreset=()=>{angle=.55;pitch=-.28;paused=false;field('pause').textContent='Pause';queueMicrotask(()=>{update();refresh()})};
 field('pause').onclick=()=>{paused=!paused;field('pause').textContent=paused?'Resume':'Pause';refresh()};
 field('download').onclick=()=>{
  close();const asset=active();if(!asset)return;
  try{
   const mode=field('format').value;
   const file=mode==='three'?new Blob([threeModule(bundled.webglBundle(asset))],{type:'text/javascript'}):mode==='unity'?bundled.unityArchive(asset,+field('speed').value):new Blob([mode==='glsl'?asset.source:JSON.stringify(bundled.webglBundle(asset),null,2)],{type:'text/plain'});
   const a=document.createElement('a');a.href=URL.createObjectURL(file);
   a.download=(asset.item.uid||asset.item.id)+'.'+({unity:'zip',glsl:'glsl',webgl:'json',three:'js'})[mode];
   a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }catch(e){info.textContent=e.message}
 };
 canvas.onpointerdown=e=>{if(field('surface').value!=='screen')canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){angle+=e.movementX*.012;pitch=Math.min(1.45,Math.max(-1.45,pitch-e.movementY*.012));refresh()}};
 canvas.addEventListener('webglcontextlost',()=>{view=null});
 function surface(value){
   if(!Array.from(field('surface').options).some(o=>o.value===value))value='screen';
   field('surface').value=value;update();
 }
 surface(root.host.getAttribute('surface'));
 return {
  surface,
  dispose(){view?.dispose();view=null},
  reset(){time=last=0;update()},
  clock(seconds){
   const dt=Math.max(0,seconds-last);last=seconds;
   if(!paused){time+=dt*Number(field('speed').value);if(field('rotate').checked)angle+=dt*.4}
   return time;
  },
  variant(){return ['screen','skybox'].includes(field('surface').value)?'screen':'mesh'},
  options(){return {...settings(),yaw:angle,pitch}},
  project(){
   if(field('surface').value!=='skybox')return;
   view??=bundled.createProjector(gl);view.draw({...settings(),yaw:angle,pitch});
  }
 };
}
