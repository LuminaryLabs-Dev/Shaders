// Tidal Tesserae | crossing radial waves and cellular enamel boundaries.
vec3 llPattern(vec3 p,float t){
 vec3 f=llWave(p*0.8500,t);
 vec3 q=p.zxy*1.1200+vec3(.3,.77,.32);
 vec3 g=llCells(q+vec3(.24*f.y,.2*f.x,.22*f.z),-.71*t);
 return mix(f,g,smoothstep(.15,.9,f.x));
}
void mainImage(out vec4 color,in vec2 px){
 float t=uTime*0.3680;
#if LL_MESH
 vec3 p=vObject,n=normalize(vNormal),pos=vPosition,v=normalize(vec3(0,0,3.5)-pos);
 float light=uLight;
#else
 vec2 uv=uvp(px);
 vec3 pos=vec3(uv,0.),p=vec3(uv,.48+.35*sin(t*.61+uv.x));
 vec3 n=normalize(vec3(.22*uv,1.)),v=normalize(vec3(-uv*.4,1.));
 float light=1.;
 p.xy=rot(.37*length(p.xy)+.16*t)*p.xy;
#endif
 vec3 f=llPattern(p,t);
 vec3 c=llFinish(p,pos,n,v,f,vec3(0.0400,0.0137,0.0068),vec3(0.2048,0.6400,0.5472),vec3(1.2959,1.3600,0.7752),0.6680,0.2430,0.3180,light,t);
#if !LL_MESH
 c*=1.-.29*smoothstep(.35,1.9,length(uv));
#endif
 color=vec4(c,1.);
}
