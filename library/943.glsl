// Dragon Arabesque | overlapping scale edges and linked circular inlays.
vec3 llPattern(vec3 p,float t){
 vec3 f=llScales(p*1.7000,t);
 vec3 q=p.zxy*1.3600+vec3(.3,.77,.32);
 vec3 g=llInlay(q+vec3(.12*f.y,.10*f.x,.08*f.z),-.71*t);
 return mix(f,g,smoothstep(.15,.9,f.x));
}
void mainImage(out vec4 color,in vec2 px){
 float t=(uTime+.24*sin(.74*uTime))*0.68*0.8360;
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
 f.y=mix(.5,f.y,0.73);
 f.x=smoothstep(.07,.94,f.x);
 vec3 c=llFinish(p,pos,n,v,f,vec3(0.0400,0.0314,0.0068),vec3(0.11,0.48,0.85),vec3(0.9838,1.3600,0.7752),0.0800,0.4020,0.5160,light,t);
#if !LL_MESH
 c*=1.-.29*smoothstep(.35,1.9,length(uv));
#endif
 // Focus the traveling reflection on the raised borders.
 float rim=smoothstep(.22,.94,f.z);
 float sweep=pow(.5+.5*cos(4.2*p.x+2.6*p.y-1.6*t),4.);
 c+=(vec3(.48,.86,1.)*rim*sweep)*(1.-clamp(c,0.,1.));
 color=vec4(c,1.);
}
