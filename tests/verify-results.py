"""Verify the render records correspond to the exact exports and two distinct rendered samples."""
from pathlib import Path
import hashlib, json, sys
from PIL import Image
src,out=map(Path,sys.argv[1:3])
hashes=set()
counts={}
problems=[]
paths=list(src.glob('*.json'))
ids={int(path.stem.split('-')[0]) for path in paths}
assert len(ids)>0 and len(paths)==2*len(ids)
for i in sorted(ids):
 for variant in ('screen','mesh'):
  key=f'{i}-{variant}'
  path=src/(key+'.json')
  data=json.loads((out/path.name).read_text())
  assert data['source']==hashlib.sha256(path.read_bytes()).hexdigest(),key
  assert len(data['frames'])==2
  pixels=[]
  for j,(_,sig) in enumerate(data['frames']):
   with Image.open(out/f'{key}-{j}.png') as frame:
    buf=frame.convert('RGB').tobytes()
    assert hashlib.sha256(buf).hexdigest()==sig,key
    pixels.append(len(frame.getcolors(frame.width*frame.height)))
    counts[frame.size]=counts.get(frame.size,0)+1
  pair=tuple(f[1] for f in data['frames'])
  if max(pixels)<3 or pair in hashes:problems.append(key)
  hashes.add(pair)
print(len(ids),'shaders',len(paths),'variants',sum(counts.values()),'frames',counts)
if problems:raise SystemExit('Check flat or identical outputs '+str(problems))
print('Source, rendered image hashes, full-frame color variation and exact duplicate checks passed')
