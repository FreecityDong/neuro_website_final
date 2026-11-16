"""Sample a full 3D surface as particles. See public/models/CREDITS.txt."""
from pathlib import Path
import numpy as np
root=Path(__file__).resolve().parents[1]
triangles=[]
for path in sorted((root/'docs/brain-source').glob('*.obj')):
 vertices=[];faces=[]
 for line in path.read_text().splitlines():
  if line.startswith('v '):vertices.append(list(map(float,line.split()[1:4])))
  elif line.startswith('f '):
   ids=[int(x.split('/')[0])-1 for x in line.split()[1:]]
   for i in range(1,len(ids)-1):faces.append([ids[0],ids[i],ids[i+1]])
 triangles.append(np.array(vertices)[np.array(faces)])
t=np.concatenate(triangles)
# Native coordinates: X left/right, Y anterior/posterior, Z superior/inferior.
t=t[:,:,[1,2,0]];t[:,:,0]*=-1
lo=t.min(axis=(0,1));hi=t.max(axis=(0,1));t=(t-(lo+hi)/2)/(max(hi-lo)/2)
n=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);areas=np.linalg.norm(n,axis=1);n/=np.maximum(areas[:,None],1e-9)
rng=np.random.default_rng(1937);ids=rng.choice(len(t),42000,p=areas/areas.sum());uv=rng.random((42000,2));flip=uv.sum(axis=1)>1;uv[flip]=1-uv[flip]
p=t[ids,0]+uv[:,0,None]*(t[ids,1]-t[ids,0])+uv[:,1,None]*(t[ids,2]-t[ids,0])
data=np.concatenate([p,n[ids]],axis=1).astype('<f4');data.tofile(root/'public/models/brain-particles.bin')
assert np.isfinite(data).all() and np.ptp(p,axis=0).min()>.8
print('Full 3D particles',data.shape,'axis spans',np.ptp(p,axis=0))
