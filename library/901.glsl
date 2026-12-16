// Sintered Contours | interlocked gyroid walls and terraced contour lines.
vec3 llPattern(vec3 p,float t){
 vec3 f=llGyroid(p*1.1900,t);
 vec3 q=p.zxy*1.9600+vec3(.3,.77,.32);
 vec3 g=llDelta(q*1.3,-.71*t);
 return mix(f,g,.24+.57*f.y);
}
void mainImage(out vec4 color,in vec2 px){
 float t=uTime*0.7640;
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
 vec3 c=llFinish(p,pos,n,v,f,vec3(0.0111,0.0068,0.0400),vec3(0.4440,0.2048,0.6400),vec3(0.9370,0.7752,1.3600),0.3320,0.4020,0.1200,light,t);
#if !LL_MESH
 c*=1.-.29*smoothstep(.35,1.9,length(uv));
#endif
 color=vec4(c,1.);
}
