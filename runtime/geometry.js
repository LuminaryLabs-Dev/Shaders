export const meshVertex = `#version 300 es
layout(location=0) in vec3 aPosition;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec2 aUV;
uniform vec2 uResolution,uAngles,uOffset;
uniform float uZoom,uTiling,uTurn;
out vec3 vObject,vPosition,vNormal;
out vec2 vMaterialUV;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 orbit(vec3 p){p.xz=rot(-uAngles.x)*p.xz;p.yz=rot(uAngles.y)*p.yz;return p;}
void main(){
 vec3 p=orbit(aPosition);
 vPosition=p;vNormal=orbit(aNormal);
 vObject=aPosition*uTiling;
 vObject.xy=rot(uTurn)*vObject.xy+uOffset;
 vMaterialUV=rot(uTurn)*(aUV-.5)*uTiling+.5+uOffset;
 float z=3.5-p.z,aspect=uResolution.x/uResolution.y;
 gl_Position=vec4(p.xy*vec2(2.6/max(1.,aspect),2.6*min(1.,aspect))*uZoom,z*.8-1.,z);
}`;
const cache=new Map();
export function geometry(shape){
 if(cache.has(shape))return cache.get(shape);
 const out=[];
 function grid(n,m,fn){
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
   const at=(x,y)=>[...fn(x/n,y/m),x/n,y/m];
   const a=at(i,j),b=at(i+1,j),c=at(i+1,j+1),d=at(i,j+1);
   out.push(...a,...b,...c,...a,...c,...d);
  }
 }
 if(shape==='sphere')grid(64,40,(u,v)=>{
  const lat=Math.PI*(v-.5),lon=2*Math.PI*(u-.5);
  const p=[Math.sin(lon)*Math.cos(lat),Math.sin(lat),Math.cos(lon)*Math.cos(lat)];
  return [...p,...p];
 });
 else if(shape==='plane')grid(1,1,(u,v)=>[(u-.5)*2.6,(v-.5)*1.8,0,0,0,1]);
 else if(shape==='cube'){
  for(let i=0;i<3;i++)for(const s of [-1,1])grid(1,1,(u,v)=>{
   const p=[0,0,0],n=[0,0,0];n[i]=s;p[i]=.76*s;
   p[(i+1)%3]=1.52*s*(u-.5);p[(i+2)%3]=1.52*(v-.5);return [...p,...n];
  });
 } else throw Error('Invalid geometry');
 const data=new Float32Array(out);cache.set(shape,data);return data;
}
