// Cloisonné Folds | cellular enamel boundaries and recursive orbit traps.
vec3 llPattern(vec3 p,float t){
 vec3 f=llCells(p*1.4450,t);
 vec3 q=p.zxy*1.0000+vec3(.3,.77,.32);
 vec3 g=llFlux(q*1.3,-.71*t);
 return mix(f,g,.24+.57*f.y);
}
void mainImage(out vec4 color,in vec2 px){
 float t=uTime*0.5480;
#if LL_MESH
 vec3 p=vObject,n=normalize(vNormal),pos=vPosition,v=normalize(vec3(0,0,3.5)-pos);
 float light=uLight;
#else
 vec2 uv=uvp(px);
 vec3 pos=vec3(uv,0.),p=vec3(uv,.48+.35*sin(t*.61+uv.x));
 vec3 n=normalize(vec3(.22*uv,1.)),v=normalize(vec3(-uv*.4,1.));
 float light=1.;
 p.xy=rot(.23*sin(t*.63))*p.xy;
#endif
 vec3 f=llPattern(p,t);
 vec3 c=llFinish(p,pos,n,v,f,vec3(0.0267,0.0400,0.0068),vec3(0.2824,0.6400,0.2048),vec3(1.0392,1.3600,0.7752),0.5840,0.3490,0.5160,light,t);
#if !LL_MESH
 c*=1.-.29*smoothstep(.35,1.9,length(uv));
#endif
 color=vec4(c,1.);
}
