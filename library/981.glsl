// Tidal Plumage | crossing radial waves and barbed feather ridges.
vec3 llPattern(vec3 p,float t){
 vec3 f=llWave(p*1.6150,t);
 vec3 q=p.zxy*1.1200+vec3(.3,.77,.32);
 vec3 g=llQuill(q*1.12+vec3(.0,.16*f.x,.0),-.71*t);
 return mix(f,g,.24+.57*f.y);
}
void mainImage(out vec4 color,in vec2 px){
 float t=(uTime+.24*sin(.74*uTime))*0.85*0.2600;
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
 f.y=mix(.5,f.y,0.8);
 f.x=smoothstep(.07,.94,f.x);
 vec3 c=llFinish(p,pos,n,v,f,vec3(0.0400,0.0068,0.0186),vec3(0.91,0.265,0.105),vec3(1.3600,0.7752,0.8965),0.2480,0.5080,0.4500,light,t);
#if !LL_MESH
 c*=1.-.29*smoothstep(.35,1.9,length(uv));
#endif
 // Focus the traveling reflection on the raised borders.
 float rim=smoothstep(.22,.94,f.z);
 float sweep=pow(.5+.5*cos(4.2*p.x+2.6*p.y-1.6*t),4.);
 c+=(vec3(1.,.68,.35)*rim*sweep)*(1.-clamp(c,0.,1.));
 color=vec4(c,1.);
}
