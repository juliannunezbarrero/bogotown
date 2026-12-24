"""Build gzipped game data from the original assets in the V2 commit or a source directory."""
from pathlib import Path
from struct import pack, unpack_from
import subprocess,json,gzip,sys
root=Path(__file__).resolve().parents[1]
dst=root/'dist'
def source(f):
 if len(sys.argv)>1:return (Path(sys.argv[1])/f).read_bytes()
 return (root/'source'/'originales'/f).read_bytes()
def publish(path,b):
 data=gzip.compress(b,compresslevel=9,mtime=0)
 (dst/path).write_bytes(data)
 print(path,len(data))
def compact(d):return json.dumps(d,separators=(',',':')).encode()
def pad(b,k=b'\0'):return b+k*((-len(b))%4)
# Keep faces, diffuse maps, skin and walking/idle animations. Omit normal maps, tangents and sprint animation.
def character(name):
 b=source(name+'.glb')
 n=unpack_from('<I',b,12)[0]
 j=json.loads(b[20:20+n]);raw=b[28+n:]
 j['animations']=[a for a in j['animations'] if a['name'] in ('Walk','Idle')]
 oldtex=j['textures'];oldimg=j['images'];j['textures']=[];j['images']=[]
 views=j['bufferViews'];acc=j['accessors'];indices={};data=bytearray();j['bufferViews']=[];j['accessors']=[]
 def store(chunk,target=None):
  info={'buffer':0,'byteOffset':len(data),'byteLength':len(chunk)}
  if target:info['target']=target
  j['bufferViews'].append(info);data.extend(pad(chunk))
  return len(j['bufferViews'])-1
 def add(i):
  if i in indices:return indices[i]
  a=acc[i].copy();v=views[a['bufferView']]
  off=v.get('byteOffset',0)+a.pop('byteOffset',0)
  size={'VEC2':2,'VEC3':3,'VEC4':4,'SCALAR':1,'MAT4':16}[a['type']]*{5126:4,5121:1,5123:2,5125:4}[a['componentType']]
  stride=v.get('byteStride',size)
  chunk=b''.join(raw[k:k+size] for k in range(off,off+a['count']*stride,stride))
  a['bufferView']=store(chunk,v.get('target'))
  indices[i]=len(j['accessors']);j['accessors'].append(a);return indices[i]
 for m in j['materials']:
  m.pop('normalTexture',None)
  t=m.get('pbrMetallicRoughness',{}).get('baseColorTexture')
  if t:
   tex=oldtex[t['index']].copy();img=oldimg[tex['source']].copy();v=views[img['bufferView']];start=v.get('byteOffset',0)
   img['bufferView']=store(raw[start:start+v['byteLength']])
   tex['source']=len(j['images']);t['index']=len(j['textures']);j['images'].append(img);j['textures'].append(tex)
 for mesh in j['meshes']:
  for primitive in mesh['primitives']:
   primitive['indices']=add(primitive['indices'])
   primitive['attributes']={k:add(i) for k,i in primitive['attributes'].items() if k!='TANGENT'}
 for skin in j['skins']:skin['inverseBindMatrices']=add(skin['inverseBindMatrices'])
 for anim in j['animations']:
  for sampler in anim['samplers']:
   for name0 in ('input','output'):sampler[name0]=add(sampler[name0])
 j['buffers']=[{'byteLength':len(data)}]
 head=pad(compact(j),b' ')
 out=pack('<4sIII4s',b'glTF',2,28+len(head)+len(data),len(head),b'JSON')+head+pack('<I4s',len(data),b'BIN\0')+data
 publish('calle/'+name+'.bin',out)
for name in ['casual-man','casual-woman','business-man','business-woman']:character(name)
# Delta coded positions and indices, high and low bytes separated. Normals use 8 signed bits.
b=source('coupe.bin');out=bytearray()
for _,__,off,n,l in json.loads((dst/'coupe.json').read_text()):
 a=unpack_from('<'+'h'*6*n,b,off);idx=unpack_from('<'+'H'*l,b,off+12*n)
 for stream in [a[k::6] for k in range(3)]+[idx]:
  vals=[(v-(stream[i-1] if i else 0))&65535 for i,v in enumerate(stream)]
  out.extend(v&255 for v in vals);out.extend(v>>8 for v in vals)
 for k in range(3,6):out.extend(round(v*127/32766)&255 for v in a[k::6])
publish('calle/coupe.bin',out)
