// Spectral Arabesque | oblique crystal planes and linked circular inlays.
vec3 llPattern(vec3 p,float t){
 vec3 f=llPrism(p*1.7000,t);
 vec3 q=p.zxy*1.4800+vec3(.3,.77,.32);
 vec3 g=llInlay(q+.115*sin(3.6*q.zxy+f.y*1.35),-.71*t);
 return mix(g,f,.28+.61*g.z);
}
void mainImage(out vec4 color,in vec2 px){
 float t=(uTime+.24*sin(.74*uTime))*0.84*0.5480;
#if LL_MESH
 vec3 p=vObject,n=normalize(vNormal),pos=vPosition,v=normalize(vec3(0,0,3.5)-pos);
 float light=uLight;
#else
 vec2 uv=uvp(px);
 vec3 pos=vec3(uv,0.),p=vec3(uv,.48+.35*sin(t*.61+uv.x));
 vec3 n=normalize(vec3(.22*uv,1.)),v=normalize(vec3(-uv*.4,1.));
 float light=1.;
 p*=1.+.15*sin(t*.35+dot(p,p));
#endif
 vec3 f=llPattern(p,t);
 f.y=mix(.5,f.y,0.76);
 f.x=smoothstep(.07,.94,f.x);
 vec3 c=llFinish(p,pos,n,v,f,vec3(0.0068,0.0400,0.0120),vec3(0.79,0.15,0.43),vec3(0.7752,1.2023,1.3600),0.3320,0.3490,0.4500,light,t);
#if !LL_MESH
 c*=1.-.29*smoothstep(.35,1.9,length(uv));
#endif
 // Focus the traveling reflection on the raised borders.
 float rim=smoothstep(.22,.94,f.z);
 float sweep=pow(.5+.5*cos(4.2*p.x+2.6*p.y-1.6*t),4.);
 c+=(vec3(.38,.92,1.)*rim*sweep)*(1.-clamp(c,0.,1.));
 color=vec4(c,1.);
}
