"""Render the exact exported stages through surfaceless EGL / GLES 3 (Linux, Mesa, Pillow)."""
import ctypes as c,json,sys,time,os,hashlib,traceback
from pathlib import Path
from PIL import Image
src,out=map(Path,sys.argv[1:3]);out.mkdir(exist_ok=True,parents=True)
os.environ['EGL_PLATFORM']='surfaceless'
e=c.CDLL('libEGL.so.1');g=c.CDLL('libGLESv2.so.2')
P=c.c_void_p;U=c.c_uint;F=c.c_float
def ints(*a):return (c.c_int*len(a))(*a)
for fn in [e.eglGetDisplay,e.eglCreatePbufferSurface,e.eglCreateContext]:fn.restype=P
d=P(e.eglGetDisplay(0));assert e.eglInitialize(d,None,None)
conf=P();num=c.c_int()
assert e.eglChooseConfig(d,ints(0x3033,1,0x3040,64,0x3024,8,0x3023,8,0x3022,8,0x3025,16,0x3038),c.byref(conf),1,c.byref(num)) and num.value
w,h=map(int,sys.argv[5:7]) if len(sys.argv)>5 else (80,64)
s=P(e.eglCreatePbufferSurface(d,conf,ints(0x3057,w,0x3056,h,0x3038)))
ctx=P(e.eglCreateContext(d,conf,None,ints(0x3098,3,0x3038)))
assert e.eglMakeCurrent(d,s,s,ctx)
g.glGetString.restype=c.c_char_p
print(g.glGetString(0x1F01),g.glGetString(0x1F02),flush=True)
def obj(fn):
 a=U();fn(1,c.byref(a));return a.value
vao=obj(g.glGenVertexArrays);g.glBindVertexArray(vao)
buf=obj(g.glGenBuffers);g.glBindBuffer(34962,buf)
geo=(src/'sphere.bin').read_bytes()
if os.getenv('LOD'):
 import math,struct
 def vertex(i,j):
  u,v=i/12,j/8;a,b=(u-.5)*math.tau,(v-.5)*math.pi
  p=(math.sin(a)*math.cos(b),math.sin(b),math.cos(a)*math.cos(b))
  return struct.pack('8f',*p,*p,u,v)
 geo=b''.join(vertex(i+x,j+y) for j in range(8) for i in range(12) for x,y in [(0,0),(1,0),(1,1),(0,0),(1,1),(0,1)]);g.glBufferData(34962,len(geo),geo,35044)
for i in range(3):
 g.glEnableVertexAttribArray(i);g.glVertexAttribPointer(i,2 if i==2 else 3,5126,0,32,P(i*12))
g.glBindVertexArray(0)
def program(vert,frag):
 p=g.glCreateProgram();ok=c.c_int();log=c.create_string_buffer(4096)
 for kind,data in [(35633,vert),(35632,frag)]:
  a=g.glCreateShader(kind);g.glShaderSource(a,1,c.byref(c.c_char_p(data.encode())),None)
  g.glCompileShader(a);g.glGetShaderiv(a,35713,c.byref(ok))
  if not ok.value:g.glGetShaderInfoLog(a,4096,None,log);raise ValueError(log.value)
  g.glAttachShader(p,a);g.glDeleteShader(a)
 g.glLinkProgram(p);g.glGetProgramiv(p,35714,c.byref(ok))
 if not ok.value:g.glGetProgramInfoLog(p,4096,None,log);raise ValueError(log.value)
 return p
size=int(os.getenv("STATE_SIZE","256"));tex=[];fbo=[]
for i in range(2):
 t=obj(g.glGenTextures);tex.append(t);g.glBindTexture(3553,t)
 for key in (10240,10241):g.glTexParameteri(3553,key,9728)
 g.glTexImage2D(3553,0,34842,size,size,0,6408,5131,None)
 f=obj(g.glGenFramebuffers);fbo.append(f);g.glBindFramebuffer(36160,f);g.glFramebufferTexture2D(36160,36064,3553,t,0)
 assert g.glCheckFramebufferStatus(36160)==36053
def run(path):
 b=json.loads(path.read_text());item=b['item'];mesh=item['variant']=='mesh'
 p=program(b['vertex'],b['fragment'])
 sim=program(b['updateVertex'],b['update']) if 'update' in b else 0
 def bind(pr,t,step,q):
  g.glUseProgram(pr)
  loc=lambda k:g.glGetUniformLocation(pr,k.encode())
  for k,v in dict(uTime=t,uQuality=q,uBpm=item.get('bpm',120),uDuration=item.get('duration',32),uLight=1,uZoom=1,uTiling=1).items():g.glUniform1f(loc(k),F(v))
  g.glUniform1i(loc('uStep'),step);g.glUniform2f(loc('uResolution'),F(w),F(h));g.glUniform2f(loc('uStateResolution'),F(size),F(size));g.glUniform2f(loc('uAngles'),F(.25*t),F(0))
 step=0;frames=[]
 try:
  for idx,t in enumerate([1.25,2.6]):
   if sim:
    for _ in range(3):
     g.glBindFramebuffer(36160,fbo[(step+1)%2]);g.glViewport(0,0,size,size)
     g.glBindTexture(3553,tex[step%2]);bind(sim,step/30,step,1-idx);g.glDrawArrays(4,0,3);step+=1
    g.glBindTexture(3553,tex[step%2])
   bind(p,t,step,1-idx);g.glBindFramebuffer(36160,0);g.glViewport(0,0,w,h)
   g.glClearColor(F(.012),F(.018),F(.028),F(1));g.glClear(16640)
   if mesh:g.glEnable(2929);g.glEnable(2884);g.glBindVertexArray(vao)
   g.glDrawArrays(4,0,len(geo)//32 if mesh else 3)
   g.glDisable(2929);g.glDisable(2884);g.glBindVertexArray(0)
   pix=c.create_string_buffer(w*h*4);g.glReadPixels(0,0,w,h,6408,5121,pix)
   err=g.glGetError()
   if err:raise ValueError('GL '+hex(err))
   img=Image.frombytes('RGBA',(w,h),pix.raw).transpose(Image.Transpose.FLIP_TOP_BOTTOM).convert('RGB')
   a=min(w,h)//4;roi=img.crop((w//2-a,h//2-a,w//2+a,h//2+a))
   frames.append([len(roi.getcolors(w*h)),hashlib.sha256(img.tobytes()).hexdigest()])
   img.save(out/(path.stem+'-'+str(idx)+'.png'),compress_level=1)
  if max(x[0] for x in frames)<3:print('Flat',path,frames[0][0],flush=True)
  (out/path.name).write_text(json.dumps(dict(source=hashlib.sha256(path.read_bytes()).hexdigest(),frames=frames)))
 finally:
  g.glUseProgram(0);g.glDeleteProgram(p)
  if sim:g.glDeleteProgram(sim)
failures=[]
start=time.time()
for i in range(int(sys.argv[3]),int(sys.argv[4])+1):
 for v in ['screen','mesh']:
  path=src/(str(i)+'-'+v+'.json')
  if (out/path.name).exists() and json.loads((out/path.name).read_text())['source']==hashlib.sha256(path.read_bytes()).hexdigest():continue
  try:run(path)
  except Exception as ex:failures.append((i,v));print('FAIL',i,v,ex,flush=True)
 if i%20==0:print(i,time.time()-start,flush=True)
if failures:raise SystemExit(f'Failed shader variants: {failures}')
