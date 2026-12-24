# Qué vértices de cada persona realista son prenda superior e inferior, para
# variar el color de la ropa por instancia sin tocar piel, pelo ni zapatos.
# Cada prenda es una isla de UV: se clasifica por los huesos que la mueven y
# por el color de la textura en sus vértices.
#   ~/bogotown-tm-datos/.venv/bin/python source/transmilenio/prendas.py > dist/prendasTM.js
import gzip,io,json,struct,sys
import numpy as np
from PIL import Image
B=sys.path[0]+'/../../dist/calle/'
# Los dos últimos solo hacen de conductores (UNIFORMES en figurasTM.js).
CLAVES='hombre20 mujer14 hombre17 mujer07 hombre05 mujer68 oficina06 oficinaf01'.split()
def lin(c):return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
sal={}
for k in CLAVES:
 d=open(B+k+'.bin','rb').read()
 if d[0]==31:d=gzip.decompress(d)
 n=struct.unpack('<I',d[12:16])[0];j=json.loads(d[20:20+n]);b=d[28+n:]
 def acc(i):
  a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];o=v.get('byteOffset',0)+a.get('byteOffset',0)
  t={5126:'f4',5123:'u2',5125:'u4',5121:'u1'}[a['componentType']];c={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
  r=np.frombuffer(b,t,a['count']*c,o);return r.reshape(-1,c) if c>1 else r
 m=[m for m in j['meshes'] if 'JOINTS_0' in m['primitives'][0]['attributes']][0]['primitives'][0]
 P,U,J,W=[acc(m['attributes'][x]) for x in('POSITION','TEXCOORD_0','JOINTS_0','WEIGHTS_0')];I=acc(m['indices'])
 huesos=[j['nodes'][x]['name'] for x in j['skins'][0]['joints']]
 v=j['bufferViews'][j['images'][0]['bufferView']];o=v.get('byteOffset',0)
 im=np.asarray(Image.open(io.BytesIO(b[o:o+v['byteLength']])).convert('RGB')).astype(float)/255;h=len(im)
 im=lin(im)
 p=list(range(len(P)))
 def f(x):
  while p[x]!=x:p[x]=p[p[x]];x=p[x]
  return x
 for t in I.reshape(-1,3):
  a=f(t[0])
  for q in t[1:]:p[f(q)]=a
 g={}
 for i in range(len(P)):g.setdefault(f(i),[]).append(i)
 clase=np.zeros(len(P),int);luz=[[],[],[]];grupos=[]
 for v in g.values():
  w=np.zeros(17);np.add.at(w,J[v],W[v].astype(float));w/=w.sum();q=dict(zip(huesos,w))
  uv=np.clip((U[v]*h).astype(int),0,h-1);c=im[uv[:,1],uv[:,0]];r=np.median(c,0);alto=P[v][:,1].max()
  if r[0]>.2 and r[0]>1.9*r[1] or q['Head']>.3 or q['Neck']>.3 or max(q['Hand_L'],q['Hand_R'])>.4 or len(v)<8:continue
  arriba=q['Spine']+q['Chest']+sum(q[z] for z in q if 'Arm' in z)+(q['Hips'] if alto>1 else 0)
  abajo=q['Hips']+sum(q[z] for z in q if 'Leg' in z or 'Foot' in z)
  s=1 if arriba>.55 else 2 if abajo>.6 and alto>.7 else 0
  grupos.append((v,s,r));clase[v]=s;luz[s].extend((c@[.2126,.7152,.0722]).tolist())
 # Las piezas chicas (vuelos, dobladillos) siguen a la prenda grande de su color.
 ref={c:np.median([r for v,q,r in grupos if q==c and len(v)>90],0) for c in(1,2)}
 for v,q,r in grupos:
  if q and len(v)<=90:
   d={c:np.abs(np.log((r+.004)/(ref[c]+.004))).sum() for c in ref}
   if d[3-q]<.6*d[q]:clase[v]=3-q
 # Tramos [desde, clase] sobre el orden de los vértices, en base 36.
 tramos=[];previo=0
 for i,s in enumerate(clase):
  if s!=previo:tramos.append((i,s));previo=s
 texto=' '.join(np.base_repr(int(i)*3+int(s),36).lower() for i,s in tramos)
 sal[k]=[round(float(np.percentile(luz[1],65)),4),round(float(np.percentile(luz[2],65)),4),texto]
 print(k,len(P),len(tramos),sal[k][:2],file=sys.stderr)
print('// Generado por source/transmilenio/prendas.py: por persona, luminancia de la\n// prenda superior y de la inferior, y tramos de vértices (índice*3+clase, base 36).')
print('export const prendasTM='+json.dumps(sal,separators=(',',':')))
