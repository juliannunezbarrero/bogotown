# Ajuste del Mazda CX-5 KF (malla ed4f058d, autor Thinhnehihi).
# La malla trae un solo material para todo el carro, partido en trozos sin
# sentido. Aquí se une todo, se separa en piezas sueltas (componentes
# conexas) y cada pieza recibe un material según su papel: pintura, vidrio,
# plástico negro, cromo, luces y ruedas. Las piezas se reconocen por su firma
# (número de triángulos y esquina mínima de su caja, en las unidades de la
# malla, milímetros); las ruedas por su posición dentro de los pasos de rueda.
# Los vidrios vienen con dos caras opuestas: se deja la exterior.
FIRMAS=[
 [592,-439,-2077,604,"negro"],
 [768,-457,-2074,576,"cromo"],
 [640,-742,-2004,267,"negro"],
 [128,-685,2161,347,"negro"],
 [552,510,1907,1047,"stop"],
 [96,551,-1617,268,"negro"],
 [96,551,939,268,"negro"],
 [256,587,2030,313,"cromo"],
 [256,597,2031,322,"cromo"],
 [768,619,2305,887,"cromo"],
 [552,-765,1907,1047,"stop"],
 [96,-550,-1617,267,"negro"],
 [96,-553,939,268,"negro"],
 [384,-576,2296,903,"cromo"],
 [256,-559,2030,313,"cromo"],
 [256,-550,2031,322,"cromo"],
 [601,-822,2108,464,"negro"],
 [1632,-206,2365,875,"omitir"],
 [1024,536,-1600,351,"negro"],
 [952,538,-2046,789,"faro"],
 [488,548,-2045,799,"faro"],
 [576,623,403,402,"negro"],
 [384,623,403,264,"negro"],
 [512,624,-597,264,"negro"],
 [768,624,-615,388,"negro"],
 [2096,624,-625,264,"negro"],
 [224,624,396,270,"negro"],
 [1776,624,399,264,"negro"],
 [224,624,399,270,"negro"],
 [224,624,-625,270,"negro"],
 [224,626,-628,270,"negro"],
 [224,629,1057,271,"negro"],
 [512,629,1119,423,"negro"],
 [224,630,1059,271,"negro"],
 [12448,668,490,1153,"negro"],
 [11744,673,-560,1116,"negro"],
 [768,682,590,1169,"luna"],
 [816,688,-549,1124,"negro"],
 [1152,690,-403,1135,"luna"],
 [624,694,1280,1215,"luna"],
 [256,697,1172,1218,"negro"],
 [480,726,2115,409,"stop"],
 [512,817,-1666,383,"negro"],
 [512,923,-1665,383,"negro"],
 [512,949,-1655,382,"negro"],
 [512,-830,1119,423,"negro"],
 [480,-820,2115,409,"stop"],
 [256,-670,-978,1073,"luna"],
 [448,534,5,1547,"negro"],
 [1336,908,-271,1135,"espejo"],
 [12448,-744,490,1153,"negro"],
 [768,-729,590,1169,"luna"],
 [1152,-763,-403,1135,"luna"],
 [624,-709,1280,1215,"luna"],
 [256,-710,1172,1218,"negro"],
 [3456,-838,2033,312,"negro"],
 [3824,-837,2044,321,"negro"],
 [640,-621,1724,1208,"luna"],
 [640,-441,2033,325,"negro"],
 [640,-455,2331,332,"negro"],
 [2072,443,-2051,430,"negro"],
 [448,523,-2,1550,"negro"],
 [448,534,2,1543,"negro"],
 [448,-524,-2,1550,"negro"],
 [952,-827,-2046,789,"faro"],
 [488,-824,-2045,799,"faro"],
 [224,-858,1059,271,"negro"],
 [11744,-769,-560,1116,"negro"],
 [816,-769,-549,1124,"negro"],
 [1336,-983,-271,1135,"espejo"],
 [768,-360,-2064,357,"negro"],
 [1648,-849,-2086,347,"negro"],
 [2928,-851,-2088,259,"negro"],
 [2048,-849,-2067,259,"negro"],
 [1584,-731,-2046,276,"negro"],
 [1152,-819,-2069,345,"negro"],
 [1152,-842,-2074,358,"negro"],
 [512,-337,-2057,429,"negro"],
 [2072,-706,-2051,430,"negro"],
 [384,-806,403,264,"negro"],
 [576,-858,403,402,"negro"],
 [512,-802,-597,264,"negro"],
 [768,-855,-615,388,"negro"],
 [2096,-858,-625,264,"negro"],
 [224,-854,396,270,"negro"],
 [1776,-862,399,264,"negro"],
 [224,-854,399,270,"negro"],
 [224,-855,-625,270,"negro"],
 [224,-855,-628,270,"negro"],
 [224,-858,1057,271,"negro"],
 [512,-876,-1665,383,"negro"],
 [5136,-38,-2104,713,"cromo"],
 [384,796,-1863,449,"faro"],
 [384,-723,-1863,449,"faro"],
 [1440,-7,-2095,775,"cromo"],
 [1024,-689,-977,1058,"luna"],
 [512,-850,-1666,383,"negro"]
]
obs=[o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
for x in bpy.context.view_layer.objects:x.select_set(False)
for o in obs:o.select_set(True)
bpy.context.view_layer.objects.active=obs[0];bpy.ops.object.join()
o=bpy.context.view_layer.objects.active
me=o.data;me.calc_loop_triangles()
V=np.empty(len(me.vertices)*3);me.vertices.foreach_get('co',V);V=V.reshape(-1,3)
T=np.empty(len(me.loop_triangles)*3,dtype=np.int64);me.loop_triangles.foreach_get('vertices',T);T=T.reshape(-1,3)
TP=np.empty(len(me.loop_triangles),dtype=np.int64);me.loop_triangles.foreach_get('polygon_index',TP)
L=np.arange(len(V))
while True:
 m=L[T].min(1);antes=L.copy()
 for k in range(3):np.minimum.at(L,L[T[:,k]],m)
 while True:
  L2=L[L]
  if (L2==L).all():break
  L=L2
 if (L==antes).all():break
_,C=np.unique(L[T[:,0]],return_inverse=True);N=C.max()+1
A=V[T];n=np.bincount(C,minlength=N)
mn=np.full((N,3),1e9);mx=np.full((N,3),-1e9)
for k in range(3):np.minimum.at(mn[:,k],C,A[:,:,k].min(1));np.maximum.at(mx[:,k],C,A[:,:,k].max(1))
clase=['chapa']*N
for i in range(N):
 # Ruedas: piezas completas dentro de los cuatro pasos de rueda.
 if mx[i,2]>765 or not((mn[i,1]>-1550 and mx[i,1]<-780) or (mn[i,1]>1160 and mx[i,1]<1930)) or not(mx[i,0]<-560 or mn[i,0]>660):continue
 grueso,alto=mx[i,0]-mn[i,0],mx[i,2]-mn[i,2]
 if grueso>150 and alto>500:clase[i]='goma'
 elif n[i]>20000:clase[i]='rin'
 elif n[i]==2048 and grueso<3 and alto>500:clase[i]='fondo'
 else:clase[i]='omitir'
usadas=0
for f in FIRMAS:
 m=np.where((n==f[0])&(np.abs(mn-np.array(f[1:4])).max(1)<3))[0]
 for i in m:clase[i]=f[4];usadas+=1
# Vidrios de dos caras: de cada par la cara exterior queda como vidrio (en el
# espejo, la que mira atrás). La interior se voltea y pasa a moldura oscura:
# la malla no trae interior y así el vidrio se ve polarizado, no vacío.
fn=np.cross(A[:,1]-A[:,0],A[:,2]-A[:,0]);ar=np.linalg.norm(fn,axis=1)/2
nrm=np.stack([np.bincount(C,fn[:,k]/2,minlength=N) for k in range(3)],1)/np.maximum(np.bincount(C,ar,minlength=N),1e-9)[:,None]
cen=np.stack([np.bincount(C,A[:,:,k].mean(1)*ar,minlength=N) for k in range(3)],1)/np.maximum(np.bincount(C,ar,minlength=N),1e-9)[:,None]
for i in [i for i in range(N) if clase[i] in('luna','espejo')]:
 ci=clase[i]
 if ci not in('luna','espejo'):continue
 for j in np.where((n==n[i])&(np.abs(mn-mn[i]).max(1)<8)&(np.abs(mx-mx[i]).max(1)<8)&(nrm@nrm[i]<-.5))[0]:
  fuera=np.array([0,1.,0]) if ci=='espejo' else cen[i]-np.array([53,200,900])
  a,b=(i,j) if nrm[i]@fuera>0 else (j,i)
  clase[a]=ci;clase[b]='omitir' if ci=='espejo' else 'tinte'
print('cx5: piezas',N,'firmas encontradas',usadas,'de',len(FIRMAS))
nombres=sorted(set(clase));idx={c:k for k,c in enumerate(nombres)}
me.materials.clear()
for c in nombres:
 mt=bpy.data.materials.get(c) or bpy.data.materials.new(c);me.materials.append(mt)
cp=np.zeros(len(me.polygons),dtype=np.int64);cp[TP]=[idx[clase[c]] for c in C]
me.polygons.foreach_set('material_index',cp.astype(np.int32));me.update()
activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.mesh.separate(type='MATERIAL');bpy.ops.object.mode_set(mode='OBJECT')
for x in [x for x in bpy.data.objects if x.type=='MESH']:
 mt=next((s.material for s in x.material_slots if s.material),None)
 if mt:x.name='cx5_'+mt.name
 activar(x);bpy.ops.object.material_slot_remove_unused()
for x in bpy.data.objects:
 if x.name.startswith('cx5_tinte'):x.data.flip_normals()
# Nivel lejano: la carrocería viene en más de mil trozos y reducirla a unos
# cientos de triángulos la rompe. Se arma aparte un casco cerrado: cortes a lo
# largo del carro y, en cada corte, rayos desde afuera hacia el eje que tocan
# la superficie exterior (sin ruedas ni espejos). Cada cara del casco toma la
# clase de la pieza que toca su rayo central (pintura, vidrio, negro, luces).
# Solo va al nivel lejano.
from mathutils.bvhtree import BVHTree
from mathutils import Vector
import math
incl=['chapa','negro','luna','cromo','faro','stop']
ok=np.array([clase[c] in incl for c in range(N)])&(mn[:,0]>-885)&(mx[:,0]<990)
sel=ok[C];TS=T[sel];CS=C[sel]
arbol=BVHTree.FromPolygons([tuple(v) for v in V],[tuple(t) for t in TS])
y0,y1=V[TS].reshape(-1,3)[:,1].min()+40,V[TS].reshape(-1,3)[:,1].max()-40
ns,na,xc,zc=26,24,53.0,800.0
ys=y0+(y1-y0)*(1-np.cos(np.linspace(0,np.pi,ns)))/2
angs=np.linspace(0,2*np.pi,na,endpoint=False)+np.pi/na
def rayo(y,a):
 d=Vector((-math.cos(a),0,-math.sin(a)));o=Vector((xc,y,zc))-d*4000
 loc,_,i,_=arbol.ray_cast(o,d,8000)
 return (np.array(loc[:]),clase[CS[i]]) if loc is not None else (None,None)
P=np.zeros((ns,na,3))
for i,y in enumerate(ys):
 golpes=[rayo(y,a)[0] for a in angs];hay=[j for j in range(na) if golpes[j] is not None]
 for j in range(na):
  if golpes[j] is not None:P[i,j]=golpes[j];continue
  if not hay:P[i,j]=P[i-1,j] if i else (xc,y,zc);continue
  # Sin superficie en ese ángulo: se interpola entre los vecinos del mismo
  # corte que sí la tocan, para que el casco siga el contorno real.
  atras=max((h for h in hay if h<j),default=hay[-1]-na);adelante=min((h for h in hay if h>j),default=hay[0]+na)
  t=(j-atras)/(adelante-atras);P[i,j]=(1-t)*golpes[atras%na]+t*golpes[adelante%na]
verts=[tuple(p) for p in P.reshape(-1,3)]+[(xc,ys[0],zc),(xc,ys[-1],zc)]
caras=[];clases=[]
for i in range(ns-1):
 for j in range(na):
  k=(j+1)%na;caras.append((i*na+j,(i+1)*na+j,(i+1)*na+k,i*na+k))
  # Cinco rayos por cara; gana la clase más votada (el vidrio con dos votos).
  da=2*np.pi/na;votos=[rayo(ys[i]+(ys[i+1]-ys[i])*u,angs[j]+da*v)[1] or 'chapa' for u,v in((.5,.5),(.25,.25),(.75,.25),(.25,.75),(.75,.75))]
  c='luna' if votos.count('luna')>=2 else max(set(votos),key=votos.count);clases.append(c)
f0,f1=ns*na,ns*na+1
for j in range(na):
 k=(j+1)%na
 caras.append((f0,j,k));clases.append(rayo(ys[0],angs[j])[1] or 'chapa')
 caras.append((f1,(ns-1)*na+k,(ns-1)*na+j));clases.append(rayo(ys[-1],angs[j])[1] or 'chapa')
for c in sorted(set(clases)):
 m2=bpy.data.meshes.new('lejos'+c)
 m2.from_pydata(verts,[],[f for f,x in zip(caras,clases) if x==c]);m2.update()
 x=bpy.data.objects.new('cx5_lejos'+c,m2);bpy.context.scene.collection.objects.link(x)
 x.data.materials.append(bpy.data.materials.get('lejos'+c) or bpy.data.materials.new('lejos'+c))
print('cx5: casco lejano',{c:clases.count(c) for c in set(clases)})
