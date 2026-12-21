// Dragon Refraction | overlapping scale edges and oblique crystal planes.
vec3 llPattern(vec3 p,float t){
 vec3 f=llScales(p*0.9350,t);
 vec3 q=p.zxy*1.3600+vec3(.3,.77,.32);
 vec3 g=llPrism(q*(.68+.34*f.x)+.08*f.z,-.71*t);
 return vec3(.6*f.x+.4*g.y,.35*f.y+.65*g.x,f.z*.42+g.z*.83);
}
void mainImage(out vec4 color,in vec2 px){
 float t=(uTime+.24*sin(.74*uTime))*0.81*0.7280;
#if LL_MESH
 vec3 p=vObject,n=normalize(vNormal),pos=vPosition,v=normalize(vec3(0,0,3.5)-pos);
 float light=uLight;
#else
 vec2 uv=uvp(px);
 vec3 pos=vec3(uv,0.),p=vec3(uv,.48+.35*sin(t*.61+uv.x));
 vec3 n=normalize(vec3(.22*uv,1.)),v=normalize(vec3(-uv*.4,1.));
 float light=1.;
 p.y+=.13*cos(3.*p.x-.41*t);
#endif
 vec3 f=llPattern(p,t);
 f.y=mix(.5,f.y,0.74);
 f.x=smoothstep(.07,.94,f.x);
 vec3 c=llFinish(p,pos,n,v,f,vec3(0.0177,0.0068,0.0400),vec3(0.075,0.54,0.77),vec3(0.7752,0.7917,1.3600),0.6680,0.4020,0.4500,light,t);
#if !LL_MESH
 c*=1.-.29*smoothstep(.35,1.9,length(uv));
#endif
 // Focus the traveling reflection on the raised borders.
 float rim=smoothstep(.22,.94,f.z);
 float sweep=pow(.5+.5*cos(4.2*p.x+2.6*p.y-1.6*t),4.);
 c+=(vec3(.23,.66,.92)*rim*sweep)*(1.-clamp(c,0.,1.));
 color=vec4(c,1.);
}
