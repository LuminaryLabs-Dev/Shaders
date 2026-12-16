// Solar Scutes | pulsing annular filaments and overlapping scale edges.
vec3 llPattern(vec3 p,float t){
 vec3 f=llCorona(p*1.2750,t);
 vec3 q=p.zxy*1.8400+vec3(.3,.77,.32);
 vec3 g=llScales(q+vec3(.24*f.y,.2*f.x,.22*f.z),-.71*t);
 return mix(f,g,smoothstep(.15,.9,f.x));
}
void mainImage(out vec4 color,in vec2 px){
 float t=uTime*0.4040;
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
 vec3 c=llFinish(p,pos,n,v,f,vec3(0.0068,0.0400,0.0230),vec3(0.6400,0.2048,0.6101),vec3(0.7752,1.1309,1.3600),0.6680,0.4550,0.5820,light,t);
#if !LL_MESH
 c*=1.-.29*smoothstep(.35,1.9,length(uv));
#endif
 color=vec4(c,1.);
}
