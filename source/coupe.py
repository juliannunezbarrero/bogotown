# CC BY 4.0 Ferrari 458 Italia, vicent091036. Transform & quantize to a small geometry stream.
import sys,struct,json,numpy as np,DracoPy
from scipy.spatial.transform import Rotation
import fast_simplification as fs
b=open(sys.argv[1],'rb').read();n=struct.unpack('<i',b[12:16])[0];d=json.loads(b[20:20+n]);b=b[28+n:]
out=open('dist/coupe.bin','wb')
info=[]
def walk(i,mat=np.identity(4),wheel=None):
 node=d['nodes'][i];name=node['name']
 if name.startswith('wheel_'):wheel=name
 m=np.identity(4);m[:3,:3]=Rotation.from_quat(node['rotation']).as_matrix();m[:3,3]=node['translation']
 mat=mat@m
 for j in node.get('children',[]):walk(j,mat,wheel)
 if 'mesh' not in node:return
 if name in ('carpet','steering_leather'):return
 for pr in d['meshes'][node['mesh']]['primitives']:
  off=d['bufferViews'][pr['extensions']['KHR_draco_mesh_compression']['bufferView']]
  l=off.get('byteOffset',0);mesh=DracoPy.decode(b[l:l+off['byteLength']])
  p=mesh.points@mat[:3,:3].T+mat[:3,3];f=mesh.faces.astype(np.int32);norm=mesh.normals@mat[:3,:3].T
  if len(f)>1550 and name not in ('body','glass','lights','lights_red'):
   from scipy.spatial import cKDTree
   q,f=fs.simplify(p,f,target_reduction=.43 if name in ('body','glass') else .76,agg=5)
   norm=norm[cKDTree(p).query(q)[1]]
   p=q
  if name in ('body','glass','lights_red'):print(name,p.min(0),p.max(0))
  assert len(p)<65536
  stream=np.hstack((p*10000,norm*32766)).round().astype('<i2')
  info.append([name,wheel,out.tell(),len(p),f.size]);out.write(stream.tobytes());out.write(f.astype('<u2').tobytes())
walk(0)
print(sum(a[-1] for a in info)//3)
open('dist/coupe.json','w').write(json.dumps(info))
