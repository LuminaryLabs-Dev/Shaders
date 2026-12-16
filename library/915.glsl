// Orchid Leaf | sevenfold petals and cleaved foil facets.
vec3 llPattern(vec3 p,float t){
 vec3 f=llPetals(p*1.0200,t);
 vec3 q=p.zxy*1.3600+vec3(.3,.77,.32);
 vec3 g=llFoil(q+.19*sin(4.*q.zxy+f.y*2.),-.71*t);
 return mix(g,f,.28+.61*g.z);
}
void mainImage(out vec4 color,in vec2 px){
 float t=uTime*0.5840;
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
 vec3 c=llFinish(p,pos,n,v,f,vec3(0.0068,0.0134,0.0400),vec3(0.6400,0.6315,0.2048),vec3(1.3094,0.7752,1.3600),0.2480,0.4020,0.2520,light,t);
#if !LL_MESH
 c*=1.-.29*smoothstep(.35,1.9,length(uv));
#endif
 color=vec4(c,1.);
}
