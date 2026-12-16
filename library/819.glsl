// Nacreous Tesserae | refractive bead highlights and cellular enamel boundaries.
vec3 llPattern(vec3 p,float t){
 vec3 f=llPearl(p*0.8500,t);
 vec3 q=p.zxy*2.2000+vec3(.3,.77,.32);
 vec3 g=llCells(q*(.78+.38*f.x),-.71*t);
 return vec3(.6*f.x+.4*g.y,.35*f.y+.65*g.x,f.z*.42+g.z*.83);
}
void mainImage(out vec4 color,in vec2 px){
 float t=uTime*0.3320;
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
 vec3 c=llFinish(p,pos,n,v,f,vec3(0.0068,0.0276,0.0400),vec3(0.2048,0.6400,0.3588),vec3(0.7752,1.3502,1.3600),0.1640,0.3490,0.4500,light,t);
#if !LL_MESH
 c*=1.-.29*smoothstep(.35,1.9,length(uv));
#endif
 color=vec4(c,1.);
}
