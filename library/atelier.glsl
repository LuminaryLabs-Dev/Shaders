// Atelier. Each process returns pigment coverage, relief and exposed edge.
vec3 llRidge(float d,float w,float aa){
 float a=max(aa,.0005);
 float core=1.-smoothstep(w-a,w+a,abs(d));
 float bevel=exp(-abs(d)/max(.005,w));
 return vec3(core,bevel,exp(-abs(abs(d)-w)/a));
}
vec3 llCells(vec3 p,float t){
 vec3 a=floor(p),f=fract(p);float first=10.,second=10.,tag=0.;
 for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
  vec3 k=vec3(x,y,z);float h=h3(a+k);
  vec3 r=k+.5+.36*sin(t*.32+h*67.+vec3(1,3,5))-f;
  float d=dot(r,r);
  if(d<first){second=first;first=d;tag=h;}else second=min(second,d);
 }
 float edge=sqrt(second)-sqrt(first);
 return vec3(mix(.14,.95,tag)*smoothstep(.01,.13,edge),smoothstep(0.,.2,edge),exp(-edge*22.));
}
vec3 llAgate(vec3 p,float t){
 float u=length(p*vec3(.9,1.3,.8))+.55*fb3(p*1.7+sin(t*.26));
 float s=sin(15.*u+t+.55*sin(37.*u));return vec3(.5+.46*s,.5+.22*s,exp(-9.*abs(s-.26)));
}
vec3 llLoom(vec3 p,float t){
 vec2 q=4.*p.xy+sin(p.zz+sin(p.yx+t*.2))*.7;
 vec2 f=abs(fract(q)-.5);
 float a=sin(q.x*PI)*sin(q.y*PI);float d=mix(f.y,f.x,smoothstep(-.1,.1,a));
 float h=sqrt(max(0.,1.-d*d*4.));return vec3(.5+.45*sin(PI*(q.x+q.y)),h,.5*h*(1.+sin(46.*d+t)));
}
vec3 llCorona(vec3 p,float t){
 float a=atan(p.y,p.x+.00001),r=length(p.xy)+.2*sin(p.z*3.+t);
 float f=r-.75-.22*sin(9.*a+t+.7*sin(5.*r))-.12*cos(15.*a-t);
 vec3 s=llRidge(f,.12,.04);return s+vec3(.25,.14,.15)*(.5+.5*cos(17.*f));
}
vec3 llBasalt(vec3 p,float t){
 vec3 a=abs(fract(p*1.5+.09*sin(t+p.zxy*2.))-.5);
 float r=max(a.x,max(a.y,a.z))+.15*min(a.x,min(a.y,a.z));
 return vec3(1.-smoothstep(.32,.54,r),1.-smoothstep(.28,.52,r),exp(-60.*abs(r-.435)));
}
vec3 llGyroid(vec3 p,float t){
 vec3 q=p*4.+vec3(.2*t,.33*t,0.);
 float d=dot(sin(q),cos(q.yzx));return llRidge(d,.38,.12);
}
vec3 llPetals(vec3 p,float t){
 vec3 q=p*1.8;float a=atan(q.y,q.x+.0001),r=length(q.xy);
 float w=cos(a*7.+r*2.+q.z+t*.5);float d=sin(6.*r-2.1*w+sin(q.z-t));
 return vec3(.5+.5*w,.5+.48*d,exp(-8.*abs(d)));
}
vec3 llSilk(vec3 p,float t){
 vec3 q=p;
 for(int i=1;i<5;i++)q+=.52*sin(q.yzx*float(i)+vec3(.38,-.51,.21)*t)/float(i);
 float u=q.x*9.+q.z*3.;return vec3(.5+.48*sin(u),.5+.27*cos(u*2.),pow(.5+.5*cos(u*3.),8.));
}
vec3 llInlay(vec3 p,float t){
 vec3 q=2.*p+.18*sin(p.zxy*3.+t*.5);
 vec2 a=fract(q.xy)-.5;a.x*=h2(floor(q.xy))>.5?1.:-1.;
 float d=min(length(a-.5),length(a+.5))-.5;
 return llRidge(d,.11,.04);
}
vec3 llPearl(vec3 p,float t){
 vec3 q=fract(p*2.+sin(p.yzx+t*.42)*.3)-.5;
 float r=length(q);return vec3(smoothstep(.1,.6,r),sqrt(max(0.,.24-r*r))*2.,exp(-32.*abs(r-.39)));
}
vec3 llFlame(vec3 p,float t){
 vec3 q=p*1.7-vec3(0,t*.55,0);q.x+=.61*sin(q.z+q.y*.7+t*.6);
 float d=fb3(q*vec3(2.,.61,1.))+fb3(q*.6)*.55;
 return vec3(smoothstep(.56,.97,d),d,exp(-16.*abs(d-.85)));
}
vec3 llDelta(vec3 p,float t){
 float f=fb3(p*1.24+.21*cos(p.zxy+.34*t));
 float r=abs(fract(10.*f+.22*t)-.5);
 return vec3(f,.12*floor(9.*f),1.-smoothstep(.025,.11,r));
}
vec3 llFoil(vec3 p,float t){
 vec3 q=p*1.75;vec3 a=floor(q);q=fract(q)-.5;
 vec3 n=normalize(sin(a*14.+a.zxy*7.+vec3(1,3,5)+t*.24));
 float d=dot(q,n);return vec3(.5+.48*sin(8.*d),.5+.61*d,pow(.5+.5*cos(15.*d),4.));
}
vec3 llWave(vec3 p,float t){
 float a=length(p-vec3(.8,.2,.7))*15.-t;
 float b=length(p+vec3(.3,.8,.7))*18.-t*1.4;
 float f=cos(a)*cos(b);return vec3(.5+.5*f,.5+.24*(sin(a)+sin(b)),pow(abs(f),5.));
}
vec3 llSpore(vec3 p,float t){
 vec3 s=vec3(0.);
 for(int i=0;i<4;i++){
  vec3 q=p*float(i+1)+.24*sin(t*.51+p.zxy);
  float r=length(fract(q)-.5);float d=r-.19-.08*cos(t+float(i));
  s+=llRidge(d,.065,.052)/float(i+1);
 }return clamp(s,0.,1.);
}
vec3 llQuill(vec3 p,float t){
 vec3 q=p+sin(p.yzx*2.+.45*t)*.28;
 float d=abs(fract(q.x*1.45)-.5);float u=sin(22.*q.y-10.*d+q.z*7.);
 return vec3(.5+.44*u,.62-.6*d+.13*u,exp(-27.*d)+.43*pow(abs(u),18.));
}
vec3 llFlux(vec3 p,float t){
 vec3 q=p*1.7;float nearest=5.;
 for(int i=0;i<5;i++){
  q.xy=rot(.68+.1*sin(.26*t))*q.xy;
  q=abs(q.zxy)-vec3(.72,.44,.51);nearest=min(nearest,length(q.xy));
 }return vec3(exp(-3.*nearest),.5+.43*cos(nearest*18.),exp(-18.*abs(nearest-.145)));
}
vec3 llScales(vec3 p,float t){
 vec2 q=p.xy*2.4+.26*sin(t*.29+p.zy);
 q.x+=.5*mod(floor(q.y),2.);vec2 a=fract(q)-.5;
 float d=length(vec2(a.x,.7*(a.y+.46)))-.56;
 return vec3(.5+.5*sin(9.*d),.5+.48*cos(6.*d),exp(-29.*abs(d)));
}
vec3 llHelix(vec3 p,float t){
 vec2 q=rot(p.y*2.6+t*.58)*p.xz;
 float d=abs(length(vec2(abs(q.x)-.56,q.y))-.32);
 return vec3(.5+.5*sin(p.y*9.+q.x*4.),exp(-2.*d),exp(-16.*d));
}
vec3 llPrism(vec3 p,float t){
 vec3 q=p+vec3(.21*cos(t),.22*sin(t),.1*t);
 vec3 a=abs(fract(vec3(dot(q,vec3(2,1,0)),dot(q,vec3(0,2,1)),dot(q,vec3(1,0,2))))-.5);
 float d=a.x+a.y+a.z;
 return vec3(smoothstep(.46,1.,d),.5+.4*cos(5.*d),exp(-27.*abs(.81-d)));
}
// A view-dependent microfacet finish. The height gradient stays in the surface tangent frame.
vec3 llFinish(vec3 p,vec3 position,vec3 n,vec3 view,vec3 field,
 vec3 low,vec3 high,vec3 glint,float metal,float rough,float glow,float light,float t){
 vec3 dx=dFdx(position),dy=dFdy(position);
 vec3 a=cross(dy,n),b=cross(n,dx);
 float det=dot(dx,a),micro=noise3(57.*p);
 float h=field.y+.042*micro;
 vec3 slope=sign(det)*(dFdx(h)*a+dFdy(h)*b)/max(abs(det),.0000001);
 n=normalize(n-.035*slope);
 float face=1.-sat(dot(view,n));
 float edge=sat(field.z);
 vec3 tint=mix(low,high,smoothstep(.09,.91,field.x));
 float grain=.7+.3*micro;
 float film=.5+.5*cos(9.*face+field.y*5.+.48*sin(t));
 vec3 base=mix(tint,glint,edge*(.16+.64*film))*grain;
 float r=clamp(rough+.17*micro-.18*edge,.12,.9);
 vec3 radiance=studio(base,metal,r,n,view);
 if(light>1.5)radiance=brdf(base,metal,r,n,view,normalize(vec3(.4,.8,.52)),vec3(4.3,4.,3.4))+.36*base*vec3(.66,.8,1.);
 if(light<.5)radiance=base;
 else radiance+=glint*(.18+.66*film)*face*face*(.18+edge);
 return tone(radiance+glow*edge*glint*(.6+.4*sin(t+6.*field.x)));
}
