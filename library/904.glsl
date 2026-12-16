// Bioluminescent Labyrinth | layered pollen membranes and interlocked gyroid walls.
vec3 llPattern(vec3 p,float t){
 vec3 f=llSpore(p*1.1050,t);
 vec3 q=p.zxy*1.8400+vec3(.3,.77,.32);
 vec3 g=llGyroid(q*(.78+.38*f.x),-.71*t);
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
 vec3 c=llFinish(p,pos,n,v,f,vec3(0.0158,0.0400,0.0068),vec3(0.6400,0.5129,0.2048),vec3(1.1431,1.3600,0.7752),0.2480,0.5080,0.3180,light,t);
#if !LL_MESH
 c*=1.-.29*smoothstep(.35,1.9,length(uv));
#endif
 color=vec4(c,1.);
}
