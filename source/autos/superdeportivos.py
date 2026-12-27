# Ajuste común de los superdeportivos (lo ejecutan modelos/<clave>.py desde convertir.py).
# Separa la malla en islas y las nombra según su sitio:
#   rin_      lo que gira con cada rueda: cabe en el círculo de la llanta y está en un costado.
#   faro0_ / faro1_  luces delanteras y traseras. dentro_ lo de la cabina. pieza_ todo lo demás.
#   lejos_*   cascos convexos para verlo de lejos.
# cfg['perfil'] = [eje delantero, eje trasero, radio] como proporción del largo (0 la cola, 1 el frente).
# cfg['pintura'|'vidrio'|'luces'|'dentro'|'fuera'] son expresiones sobre el nombre del material.
import bmesh,re,math
from mathutils import Vector
li,signo={'X':0,'Y':1}[cfg['frente'][-1]],-1 if cfg['frente'][0]=='-' else 1;an=1-li
def malla():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
def puntos(o):
 P=np.empty(len(o.data.vertices)*3);o.data.vertices.foreach_get('co',P);return P.reshape(-1,3)
def mat(o):return next((s.material.name for s in o.material_slots if s.material),'-')
def exp(c):return re.compile(cfg.get(c) or '(?!)',re.I)
pintura,vidrio,luces,dentro,fuera,pinza=exp('pintura'),exp('vidrio'),exp('luces'),exp('dentro'),exp('fuera'),re.compile('cal+ip',re.I)
for o in malla():
 if fuera.search(mat(o)):bpy.data.objects.remove(o)
todo=np.vstack([puntos(o) for o in malla()])
frente=todo[:,li]*signo;cola,largo=frente.min(),frente.max()-frente.min()
xc=np.median(todo[:,an]);medio=np.percentile(np.abs(todo[:,an]-xc),99)
# El piso lo marcan las llantas: lo más bajo cerca de cada eje, por los costados.
del_,tra,radio=cfg['perfil'];radio*=largo;ejes=[cola+del_*largo,cola+tra*largo]
lado=np.abs(todo[:,an]-xc)>medio*.6
suelo=min(todo[lado&(np.abs(frente-e)<radio*.5),2].min() for e in ejes)
# Las islas (trozos sueltos) se calculan con numpy: separarlas como objetos tarda demasiado en mallas grandes.
def islas(o):
 me=o.data;nv=len(me.vertices)
 E=np.empty(len(me.edges)*2,dtype=np.int64);me.edges.foreach_get('vertices',E);E=E.reshape(-1,2)
 # Los vértices que ocupan el mismo sitio cuentan como uno.
 _,u=np.unique(np.round(puntos(o)/(largo*2e-5)).astype(np.int64),axis=0,return_inverse=True)
 E=u.reshape(-1)[E];r=np.arange(u.max()+1)
 while True:
  antes=r.copy();m=np.minimum(r[E[:,0]],r[E[:,1]])
  np.minimum.at(r,E[:,0],m);np.minimum.at(r,E[:,1],m);r=r[r]
  if np.array_equal(r,antes):break
 return r[u.reshape(-1)]
carroceria=[];cabina=[];n=0
for o in malla():
 P=puntos(o);m=mat(o);et=islas(o)
 ids,inv=np.unique(et,return_inverse=True);k=len(ids)
 lo=np.full((k,3),1e30);hi=-lo;np.minimum.at(lo,inv,P);np.maximum.at(hi,inv,P)
 f=P[:,li]*signo;z=P[:,2]-suelo
 lejos=np.zeros((2,k))
 for i,e in enumerate(ejes):np.maximum.at(lejos[i],inv,np.hypot(f-e,z-radio))
 tam=np.linalg.norm(hi-lo,axis=1)
 cf=(lo[:,li]+hi[:,li])/2*signo;cx=np.abs((lo[:,an]+hi[:,an])/2-xc)
 gira=(cx>medio*.55)&(lejos.min(0)<=radio*1.07)&(not pinza.search(m))&(not luces.search(m))
 clase=np.empty(k,dtype=object)
 for c in range(k):
  if gira[c]:clase[c]='rin'
  elif luces.search(m):clase[c]='faro0' if cf[c]>cola+largo*.5 else 'faro1'
  elif tam[c]<cfg.get('minimo',.018)*largo:clase[c]='omitir'
  elif dentro.search(m):clase[c]='dentro'
  else:clase[c]='pieza'
 cv=clase[inv]
 if not luces.search(m) and not dentro.search(m):
  sel=(cv=='pieza')
  if vidrio.search(m):cabina.append(P[sel])
  else:carroceria.append(P[sel&(z>radio*.55)])
 for tipo in set(clase)-{'omitir'}:
  quedan=cv==tipo
  b=bmesh.new();b.from_mesh(o.data);b.verts.ensure_lookup_table()
  bmesh.ops.delete(b,geom=[v for v,q in zip(b.verts,quedan) if not q],context='VERTS')
  me=o.data.copy();b.to_mesh(me);b.free()
  if len(me.polygons):
   c=bpy.data.objects.new(f'{tipo}_{n}',me);bpy.context.scene.collection.objects.link(c);n+=1
 bpy.data.objects.remove(o)
cabina=[P for P in cabina if len(P)]
# Cada rueda se asienta en el piso.
for i,e in enumerate(ejes):
 for s in(-1,1):
  r=[o for o in malla() if o.name.startswith('rin_') and abs(puntos(o)[:,li].mean()*signo-e)<radio*1.2 and (puntos(o)[:,an].mean()-xc)*s>0]
  if not r:continue
  baja=suelo-min(puntos(o)[:,2].min() for o in r)
  for o in r:o.data.transform(Matrix.Translation((0,0,baja)))
def casco(nombre,trozos):
 P=np.vstack(trozos);b=bmesh.new()
 for p in P[::max(1,len(P)//2500)]:b.verts.new(Vector(p))
 r=bmesh.ops.convex_hull(b,input=b.verts)
 bmesh.ops.delete(b,geom=[g for g in r['geom_interior'] if isinstance(g,bmesh.types.BMVert)],context='VERTS')
 bmesh.ops.recalc_face_normals(b,faces=b.faces)
 me=bpy.data.meshes.new(nombre);b.to_mesh(me);b.free()
 ob=bpy.data.objects.new(nombre,me);bpy.context.scene.collection.objects.link(ob)
# La carrocería baja llega hasta la cintura: la cabina la dan los vidrios.
cintura=suelo+radio*2.55
casco('lejos_chapa',[P[P[:,2]<cintura] for P in carroceria])
if cabina:casco('lejos_luna',cabina)
