// Spectral Rosette | oblique crystal planes and sevenfold petals.
vec3 llPattern(vec3 p,float t){
 vec3 f=llPrism(p*0.9350,t);
 vec3 q=p.xyz*1.12+vec3(.05,.03,.32);
 vec3 g=llPetals(q+f.y*.29,-.71*t);
 return vec3(mix(f.x,g.x,.45),mix(f.y,g.y,.47),max(f.z,g.z*.65));
}
void mainImage(out vec4 color,in vec2 px){
 float t=(uTime+.24*sin(.74*uTime))*0.65*0.8000;
#if LL_MESH
 vec3 p=vObject,n=normalize(vNormal),pos=vPosition,v=normalize(vec3(0,0,3.5)-pos);
 float light=uLight;
#else
 vec2 uv=uvp(px);
 vec3 pos=vec3(uv,0.),p=vec3(uv,.48+.35*sin(t*.61+uv.x));
 vec3 n=normalize(vec3(.22*uv,1.)),v=normalize(vec3(-uv*.4,1.));
 float light=1.;
 p.x+=.23*sin(p.y*2.+t*.5);
#endif
 vec3 f=llPattern(p,t);
 f.y=mix(.5,f.y,0.69);
 f.x=smoothstep(.07,.94,f.x);
 vec3 c=llFinish(p,pos,n,v,f,vec3(0.0145,0.0068,0.0400),vec3(0.69,0.101,0.46),vec3(1.1439,0.7752,1.3600),0.6680,0.4020,0.3180,light,t);
#if !LL_MESH
 c*=1.-.29*smoothstep(.35,1.9,length(uv));
#endif
 // Focus the traveling reflection on the raised borders.
 float rim=smoothstep(.22,.94,f.z);
 float sweep=pow(.5+.5*cos(4.2*p.x+2.6*p.y-1.6*t),4.);
 c+=(vec3(1.,.62,.95)*rim*sweep)*(1.-clamp(c,0.,1.));
 color=vec4(c,1.);
}
