// Compile the selected entry point after verifying the shared source and dependencies.
const meshUV = `
void mainImage(out vec4 color, in vec2 unused) {
 vec2 st = vMaterialUV;
 vec4 paint;
 llArtwork(paint,fract(st)*uResolution);
 vec3 n=normalize(vNormal), v=normalize(vec3(0,0,3.5)-vPosition);
 vec3 light=normalize(vec3(-.48,.76,.65));
 float h=dot(paint.rgb,vec3(.2126,.7152,.0722));
 vec3 dx=dFdx(vPosition),dy=dFdy(vPosition);
 vec3 r1=cross(dy,n),r2=cross(n,dx);
 float det=dot(dx,r1);
 vec3 slope=sign(det)*(dFdx(h)*r1+dFdy(h)*r2)/max(abs(det),1e-7);
 n=normalize(n-slope*.009);
 float fres=pow(1.-clamp(dot(n,v),0.,1.),4.);
 float spec=pow(max(dot(n,normalize(light+v)),0.),mix(22.,85.,clamp(h,0.,1.)));
 vec3 finish=paint.rgb*(.55+.6*max(dot(n,light),0.))+vec3(.85,.94,1.)*(.095*spec+.085*fres);
 color=vec4(uLight==0.?paint.rgb:finish,1.);
}`;
const flat = `
void mainImage(out vec4 color,in vec2 px){
 vec2 p=(2.*px-uResolution)/min(uResolution.x,uResolution.y);
 vObject=vec3(p*.8,.75);
 vPosition=vec3(p,0.);
 vNormal=normalize(vec3(.15*sin(p.x+uTime*.3),.16*cos(p.y),1.));
 llMaterial(color,px);
}`;
export function variantFor(item,source,variant){
 if(!item.variants&&!variant)return {item,source};
 const key=variant??(item.renderMode==='mesh'?'mesh':'screen');
 const adapter=item.variants?.[key];
 if(!['screen','mesh'].includes(key)||!adapter)throw Error('Missing '+key+' variant for '+item.id);
 const simulation=item.renderMode==='multipass';
 const mode=key==='mesh'?'mesh':simulation?'multipass':'single-pass';
 const next={...item,variant:key,renderMode:mode,profile:mode,simulation};
 switch(adapter){
 case 'native':if(mode!==item.renderMode)throw Error('Wrong native mode');break;
 case 'material-plane':
   if(key!=='screen'||item.renderMode!=='mesh')throw Error('Invalid planar input');
   source='vec3 vObject,vPosition,vNormal;\n'+source.replace(/void\s+mainImage\s*\(/,'void llMaterial(')+flat;break;
 case 'uv-relief':
   if(key!=='mesh'||item.renderMode==='mesh')throw Error('Invalid relief input');
   // Match declarations, ignoring comments and harmless whitespace. Never fall back silently.
   const material=item.meshMaterial??({8:'opaline',9:'bronze',10:'porcelain'})[item.id];
   let entry;
   if(material){
     const code=source.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g,comment=>' '.repeat(comment.length));
     entry=code.search(/\bvoid\s+mainImage\s*\(/);
     const valid=material==='bronze'?/\bvec3\s+bronzeMaterial\s*\(/.test(code):
       ['opaline','porcelain'].includes(material)&&/\bvec3\s+material\s*\(/.test(code);
     if(!valid||entry<0)throw Error('Missing mesh material entry for '+item.id);
   }
   if(material==='opaline'){
     source=source.replace(/void\s+mainImage\s*\(/,'void llArtwork(')+'\n'+
       'void mainImage(out vec4 color,in vec2 px){vec3 p=vObject;p.xz=rot(uTime*.12)*p.xz;p.yz=rot(uTime*.038)*p.yz;color=vec4(tone(material(p,normalize(vNormal),normalize(vec3(0,0,3.5)-vPosition))),1.);}';
     break;
   }
   if(material==='porcelain'){
     // Evaluate glaze on the model's own surface. The original sphere is screen-only.
     source='#define PB_MESH 1\n'+source.slice(0,entry)+`
void mainImage(out vec4 color,in vec2 px){
 vec2 uv=vMaterialUV;
 float lon=2.*PI*(uv.x-.5)+uTime*.137;
 float lat=PI*(uv.y-.5);
 vec3 p=vec3(cos(lon)*cos(lat),sin(lat),sin(lon)*cos(lat));
 color=vec4(tone(material(p,normalize(vNormal),normalize(vec3(0,0,3.5)-vPosition))),1.);
}`;
     break;
   }
   if(material==='bronze'){
     source=source.replace(/void\s+mainImage\s*\(/,'void llArtwork(')+'\n'+
       'void mainImage(out vec4 color,in vec2 px){vec3 p=vObject;float a=mod(uTime*.22,2.*PI);p.xz=rot(a)*p.xz;color=vec4(tone(bronzeMaterial(p,normalize(vNormal),normalize(vec3(0,0,3.5)-vPosition),a)),1.);}';
     break;
   }
   // Chart and illustration studies meet continuously around the back and at both poles.
   const mapping=[11,22,32,51,60].includes(item.id)?
     'vec2 llAngle=(vMaterialUV-.5)*vec2(6.283185307,3.141592654);vec2 st=.5+.485*vec2(sin(llAngle.x)*cos(llAngle.y),sin(llAngle.y))*min(uResolution.x,uResolution.y)/uResolution;':
     item.id===21?'vec2 st=vec2(.5+.32*sin(12.5663706*vMaterialUV.x),.5+.68*(vMaterialUV.y-.5));':
     [55,58,63,66,67,68,69,70,75,76,85,88,96].includes(item.id)?'vec2 st=.5+vec2(.335*sin(6.2831853*vMaterialUV.x),.605*(vMaterialUV.y-.5))*min(uResolution.x,uResolution.y)/uResolution;':
     [4,34,49,52,53].includes(item.id)?'vec2 st=vec2(.5-.499*cos(6.2831853*vMaterialUV.x),vMaterialUV.y);':
     item.id===5?'vec2 st=vec2(.5+.45*sin(6.2831853*vMaterialUV.x),vMaterialUV.y);':item.id===28?'vec2 st=vec2(.5+.30*cos(12.5663706*vMaterialUV.x),.5+.72*(vMaterialUV.y-.5));':
     item.id===24?'vec2 st=vec2(3.*vMaterialUV.x,vMaterialUV.y);':
     item.id===47?'vec2 st=vec2(3.*vMaterialUV.x+.75,2.*vMaterialUV.y+.12);':'vec2 st = vMaterialUV;';
   source=source.replace(/void\s+mainImage\s*\(/,'void llArtwork(')+'\n// LL_DISPLAY_ONLY\n'+meshUV.replace('vec2 st = vMaterialUV;',mapping);break;
 case 'paired':
   if(!source.includes('LL_MESH'))throw Error('Missing branch');
   source='#define LL_MESH '+(key==='mesh'?1:0)+'\n'+source;break;
 default:throw Error('Unknown variant adapter');
 }
 return {item:next,source};
}
