// Estuary Arabesque | terraced contour lines and linked circular inlays.
vec3 llPattern(vec3 p,float t){
 vec3 f=llDelta(p*1.7000,t);
 vec3 q=p.zxy*1.0000+vec3(.3,.77,.32);
 vec3 g=llInlay(q+.18*f.y+.06*f.x,-.71*t);
 return vec3(mix(f.x,g.x,.45),mix(f.y,g.y,.47),max(f.z,g.z*.65));
}
void mainImage(out vec4 color,in vec2 px){
 float t=(uTime+.24*sin(.74*uTime))*0.74*0.4760;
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
 f.y=mix(.5,f.y,0.72);
 f.x=smoothstep(.07,.94,f.x);
 vec3 c=llFinish(p,pos,n,v,f,vec3(0.0068,0.0400,0.0231),vec3(0.065,0.5,0.59),vec3(0.7752,1.3600,1.2957),0.2480,0.1900,0.1200,light,t);
#if !LL_MESH
 c*=1.-.29*smoothstep(.35,1.9,length(uv));
#endif
 // Focus the traveling reflection on the raised borders.
 float rim=smoothstep(.22,.94,f.z);
 float sweep=pow(.5+.5*cos(4.2*p.x+2.6*p.y-1.6*t),4.);
 c+=(vec3(.38,.94,.79)*rim*sweep)*(1.-clamp(c,0.,1.));
 color=vec4(c,1.);
}
