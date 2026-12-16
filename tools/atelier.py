"""Rebuild the 190 artwork recipes and their two catalog pages from the 810-entry baseline."""
import hashlib,itertools,json,math
from pathlib import Path
from colorsys import hsv_to_rgb
root=Path(__file__).resolve().parents[1]
def digest(path):return hashlib.sha256((root/path).read_bytes()).hexdigest()
def write(path,value):
 if not isinstance(value,str):value=json.dumps(value,ensure_ascii=False,separators=(',',':'))+'\n'
 (root/path).write_text(value)
processes=[
 ('Cells','Cloisonné','Tesserae','cellular enamel boundaries'),
 ('Agate','Onyx','Strata','mineral growth bands'),
 ('Loom','Damask','Brocade','interlocking warp and weft'),
 ('Corona','Solar','Aureole','pulsing annular filaments'),
 ('Basalt','Columnar','Pavement','chamfered stone facets'),
 ('Gyroid','Sintered','Labyrinth','interlocked gyroid walls'),
 ('Petals','Orchid','Rosette','sevenfold petals'),
 ('Silk','Mercurial','Drapery','flowing filament folds'),
 ('Inlay','Gilded','Arabesque','linked circular inlays'),
 ('Pearl','Nacreous','Cabochons','refractive bead highlights'),
 ('Flame','Smoldering','Embers','advected turbulence'),
 ('Delta','Estuary','Contours','terraced contour lines'),
 ('Foil','Burnished','Leaf','cleaved foil facets'),
 ('Wave','Tidal','Interference','crossing radial waves'),
 ('Spore','Bioluminescent','Spores','layered pollen membranes'),
 ('Quill','Kingfisher','Plumage','barbed feather ridges'),
 ('Flux','Prismatic','Folds','recursive orbit traps'),
 ('Scales','Dragon','Scutes','overlapping scale edges'),
 ('Helix','Braided','Helix','twin helical grooves'),
 ('Prism','Spectral','Refraction','oblique crystal planes')]
def num(n):return format(n,'.4f')
def rgb(h,s,v):return 'vec3('+','.join(map(num,hsv_to_rgb(h%1,s,v)))+')'
def recipe(i,j,k):
 # Rotate dominance to prevent long runs of the same leading pattern.
 if (i+j)%2:i,j=j,i
 a,b=processes[i],processes[j]
 name=a[1]+' '+b[2]
 hue=(i*.618034+j*.3271)%1; shift=(.07,.19,.43,-.17,.53)[k%5]
 low=rgb(hue,.83,.04);high=rgb(hue+shift,.68,.64);edge=rgb(hue+shift*.35,.43,1.36)
 t=num(.26+(k*13%17)*.036)
 A=num(.85+(j*11%13)*.085);B=num(1.+(i*17%11)*.12)
 fold=['q*1.3','q+f.y*.29','q+vec3(.24*f.y,.2*f.x,.22*f.z)','q*(.78+.38*f.x)','q+.19*sin(4.*q.zxy+f.y*2.)'][k%5]
 blend=['mix(f,g,.24+.57*f.y)','vec3(mix(f.x,g.x,.45),mix(f.y,g.y,.47),max(f.z,g.z*.65))','mix(f,g,smoothstep(.15,.9,f.x))','vec3(.6*f.x+.4*g.y,.35*f.y+.65*g.x,f.z*.42+g.z*.83)','mix(g,f,.28+.61*g.z)'][k%5]
 warp=['p.xy=rot(.23*sin(t*.63))*p.xy;','p.x+=.23*sin(p.y*2.+t*.5);','p.xy=rot(.37*length(p.xy)+.16*t)*p.xy;','p.y+=.13*cos(3.*p.x-.41*t);','p*=1.+.15*sin(t*.35+dot(p,p));'][k%5]
 s=f"""// {name} | {a[3]} and {b[3]}.
vec3 llPattern(vec3 p,float t){{
 vec3 f=ll{a[0]}(p*{A},t);
 vec3 q=p.zxy*{B}+vec3(.3,.77,.32);
 vec3 g=ll{b[0]}({fold},-.71*t);
 return {blend};
}}
void mainImage(out vec4 color,in vec2 px){{
 float t=uTime*{t};
#if LL_MESH
 vec3 p=vObject,n=normalize(vNormal),pos=vPosition,v=normalize(vec3(0,0,3.5)-pos);
 float light=uLight;
#else
 vec2 uv=uvp(px);
 vec3 pos=vec3(uv,0.),p=vec3(uv,.48+.35*sin(t*.61+uv.x));
 vec3 n=normalize(vec3(.22*uv,1.)),v=normalize(vec3(-uv*.4,1.));
 float light=1.;
 {warp}
#endif
 vec3 f=llPattern(p,t);
 vec3 c=llFinish(p,pos,n,v,f,{low},{high},{edge},{num(.08+(k*7%11)*.084)},{num(.19+(k*3%7)*.053)},{num(.12+(k*13%9)*.066)},light,t);
#if !LL_MESH
 c*=1.-.29*smoothstep(.35,1.9,length(uv));
#endif
 color=vec4(c,1.);
}}
"""
 return name,s,[a[0].lower(),b[0].lower(),'relief'],a[3].capitalize()+' meet '+b[3]+' in an animated relief with a view-dependent finish.'
p='catalog/index.json';index=json.loads((root/p).read_text())
if index['pages'][9]['ids']!=[810] or any(i>1000 for pg in index['pages'] for i in pg['ids']):raise ValueError('Unexpected baseline')
index['pages']=index['pages'][:10]
module='library/atelier.glsl';index['files'][module]=digest(module)
rows=[]
for k,(i,j) in enumerate(itertools.combinations(range(20),2)):
 id=811+k;name,s,tags,desc=recipe(i,j,k)
 path=f'library/{id}.glsl'
 if (root/path).exists() and (root/path).read_text()!=s:raise ValueError('Refusing to overwrite '+path)
 write(path,s);index['files'][path]=digest(path)
 rows.append(dict(id=id,uid=f'LL-SH-{id:05}',version='1.0.0',name=name,source=path,hash=digest(path),category='materials',tags=tags,description=desc,dimension='3d',complexity='advanced',motion='continuous',renderMode='single-pass',profile='single-pass',requires=[],dependencies=['library/common.glsl',module],quality=['standard','high'],theme='atelier',variants=dict(screen='paired',mesh='paired')))
names=[r['name'].lower() for pg in index['pages'] for r in json.loads((root/pg['path']).read_text())]
for r in rows:
 assert r['name'].lower() not in names,r['name']
 names.append(r['name'].lower())
for part in (rows[:100],rows[100:]):
 path=f"catalog/{len(index['pages'])}.json";write(path,part)
 index['pages'].append(dict(path=path,ids=[r['id'] for r in part],hash=digest(path)))
write(p,index)
