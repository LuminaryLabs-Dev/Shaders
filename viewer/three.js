// Self-contained Three.js module for the web viewer's exported shader pair.
export function createShowcase(THREE, renderer, bundle, geometry) {
  const mesh = bundle.item.variant === 'mesh';
  const camera = new THREE.Camera();
  const uniforms = {};
  const vec = (x=0,y=0)=>new THREE.Vector2(x,y);
  const defaults = {
    uTime:0, uStep:0, uState:null, uQuality:1, uResolution:vec(),
    uStateResolution:vec(256,256), uAngles:vec(), uOffset:vec(), uZoom:1,
    uLight:1, uTiling:1, uTurn:0, uBpm:bundle.item.bpm||120, uDuration:bundle.item.duration||32
  };
  for(const [key,value] of Object.entries(defaults)) uniforms[key]={value};
  const strip = s=>s.replace(/^#version 300 es\s*/, '');
  function surface(vertex, fragment, geo) {
    const material=new THREE.RawShaderMaterial({
      glslVersion:THREE.GLSL3, uniforms,
      vertexShader:strip(vertex).replaceAll('aPosition','position').replaceAll('aNormal','normal').replaceAll('aUV','uv'),
      fragmentShader:strip(fragment), toneMapped:false
    });
    const obj=new THREE.Mesh(geo,material);
    obj.frustumCulled=false;
    return obj;
  }
  function triangle(){
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(9),3));
    return geo;
  }
  if(bundle.update && !renderer.extensions.has('EXT_color_buffer_float')) throw Error('Floating point buffers required');
  const display=surface(bundle.vertex,bundle.fragment,mesh?(geometry||new THREE.SphereGeometry(1,64,40)):triangle());
  const update=bundle.update?surface(bundle.updateVertex,bundle.update,triangle()):null;
  const targets=update?[0,1].map(()=>new THREE.WebGLRenderTarget(256,256,{
    type:THREE.HalfFloatType, depthBuffer:false, minFilter:THREE.NearestFilter, magFilter:THREE.NearestFilter,
    wrapS:THREE.RepeatWrapping, wrapT:THREE.RepeatWrapping
  })):[];
  const stepSeconds=1/(bundle.item.updateHz??30);
  let last=null, elapsed=0;
  function step(t){
    const i=uniforms.uStep.value%2;
    uniforms.uState.value=targets[i].texture;
    uniforms.uTime.value=t;
    uniforms.uResolution.value.set(256,256);
    renderer.setRenderTarget(targets[1-i]);
    renderer.render(update,camera);
    uniforms.uStep.value++;
    uniforms.uState.value=targets[1-i].texture;
  }
  return {uniforms,display,render(t){
    const target=renderer.getRenderTarget();
    try{
      if(update){
        if(last===null)step(0);
        elapsed=Math.min(.18,elapsed+Math.min(.15,Math.max(0,t-(last??t))));
        last=t;
        for(let k=0;k<5&&elapsed>=stepSeconds;k++){
          elapsed-=stepSeconds;
          step(t-elapsed);
        }
      }
      renderer.setRenderTarget(null);
      renderer.getDrawingBufferSize(uniforms.uResolution.value);
      uniforms.uTime.value=t;
      uniforms.uAngles.value.x=t*.25;
      renderer.render(display,camera);
    }finally{renderer.setRenderTarget(target)}
  },dispose(){
    if(!mesh||!geometry)display.geometry.dispose();
    display.material.dispose();
    if(update){update.geometry.dispose();update.material.dispose()}
    for(const rt of targets)rt.dispose();
  }};
}
export function threeModule(bundle){
  return '// const fx = create(THREE, renderer); renderer.setAnimationLoop(ms => fx.render(ms / 1000));\n'+
    'export const bundle='+JSON.stringify(bundle)+';\nexport const create=(THREE,renderer,geometry)=>('+createShowcase.toString()+')(THREE,renderer,bundle,geometry);\n';
}
