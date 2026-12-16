// Kingfisher Scutes | barbed feather ridges and overlapping scale edges.
vec3 llPattern(vec3 p,float t){
 vec3 f=llQuill(p*1.2750,t);
 vec3 q=p.zxy*1.2400+vec3(.3,.77,.32);
 vec3 g=llScales(q+f.y*.29,-.71*t);
 return vec3(mix(f.x,g.x,.45),mix(f.y,g.y,.47),max(f.z,g.z*.65));
}
void mainImage(out vec4 color,in vec2 px){
 float t=uTime*0.5120;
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
 vec3 c=llFinish(p,pos,n,v,f,vec3(0.0396,0.0068,0.0400),vec3(0.6400,0.2602,0.2048),vec3(1.3600,0.7752,1.1341),0.2480,0.4020,0.3840,light,t);
#if !LL_MESH
 c*=1.-.29*smoothstep(.35,1.9,length(uv));
#endif
 color=vec4(c,1.);
}
