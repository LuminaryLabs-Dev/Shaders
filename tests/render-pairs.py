"""Run the production SDK in Chromium. CHROME can override the Playwright executable."""
import os,sys,threading,json,http.server,functools,base64,time
from pathlib import Path
from playwright.sync_api import sync_playwright
class Handler(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
root=Path(__file__).resolve().parents[1]
out=Path(sys.argv[3]);out.mkdir(parents=True,exist_ok=True)
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=root))
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader','--use-gl=angle','--ignore-gpu-blocklist','--enable-webgl','--disable-dev-shm-usage'])
 page=b.new_page()
 page.goto('http://127.0.0.1:%d/'%server.server_port)
 page.evaluate("""async()=>{
 const sdk=await import('/index.js'),lib=await sdk.createLibrary();
 const canvas=document.createElement('canvas'),w=canvas.width=96,h=canvas.height=80;
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});
 if(!gl)throw Error('WebGL 2 required');
 window.check=async(id,variant)=>{
  const a=await lib.load(id,{variant}),bundle=sdk.webglBundle(a);
  if(!bundle.fragment.includes(a.source)||a.item.variant!==variant)throw Error('Variant export mismatch');
  const shader=a.create(gl);
  const frames=[];
  try{
   for(const t of [1.25,2.6]){
    shader.draw(w,h,t,t<2?1:0,false);
    const pix=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pix);
    const err=gl.getError();if(err||gl.isContextLost())throw Error('GL '+err);
    const sum=new Set();let lo=765,hi=0;
    for(let y=20;y<60;y++)for(let x=28;x<68;x++){
     const k=(y*w+x)*4,v=pix[k]+pix[k+1]+pix[k+2];
     sum.add((pix[k]<<16)+(pix[k+1]<<8)+pix[k+2]);lo=Math.min(lo,v);hi=Math.max(hi,v)
    }
    frames.push({colors:sum.size,range:hi-lo,png:canvas.toDataURL().split(',')[1]});
   }
   return frames
  }finally{shader.dispose()}
 }
}""")
 failures=[]
 start=time.time()
 for i in range(int(sys.argv[1]),int(sys.argv[2])+1):
  for v in ('screen','mesh'):
   f=out/(str(i)+'-'+v)
   if f.with_suffix('.json').exists():continue
   try:
    result=page.evaluate('([id,v])=>check(id,v)',[i,v])
    for idx,s in enumerate(result):Path(str(f)+'-'+str(idx)+'.png').write_bytes(base64.b64decode(s.pop('png')))
    f.with_suffix('.json').write_text(json.dumps(result))
    if max(x['colors'] for x in result)<3:print('Flat',i,v,result,flush=True)
   except Exception as e:failures.append((i,v));print('FAIL',i,v,str(e)[:420],flush=True)
  if i%10==0:print(i,round(time.time()-start,1),flush=True)
 b.close()
 if failures:raise SystemExit(f"Failed shader variants: {failures}")
