# Ajuste común de las motos de alto cilindraje (lo ejecutan modelos/<clave>.py desde convertir.py).
# Separa la malla en islas y las nombra según su sitio:
#   rin_      lo que gira con cada rueda (lo que cabe en el círculo de la llanta).
#   faro0_ / faro1_  luces delanteras y traseras.
#   lejos_*   cascos convexos para verla de lejos (reducir la malla deja astillas).
#   pieza_    todo lo demás.
# Los ejes y el radio se miden en el perfil: cfg['perfil'] = [eje delantero, eje trasero, radio] como
# proporción del largo de la malla (0 la cola, 1 el frente); el radio también en proporción del largo.
import bmesh,re,math
from mathutils import Vector
largo_i,signo={'X':0,'Y':1}[cfg['frente'][-1]],-1 if cfg['frente'][0]=='-' else 1
def malla():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
def puntos(o):
 P=np.empty(len(o.data.vertices)*3);o.data.vertices.foreach_get('co',P);return P.reshape(-1,3)
def mat(o):return next((s.material.name for s in o.material_slots if s.material),'-')
for o in malla():
 if cfg.get('quitar') and re.search(cfg['quitar'],o.name+'|'+mat(o)):bpy.data.objects.remove(o)
for o in malla():
 activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
 bpy.ops.mesh.separate(type='LOOSE');bpy.ops.object.mode_set(mode='OBJECT')
todo=np.vstack([puntos(o) for o in malla()])
frente=todo[:,largo_i]*signo
cola,largo,suelo=frente.min(),frente.max()-frente.min(),todo[:,2].min()
del_,tra,radio=cfg['perfil'];radio*=largo
ejes=[cola+del_*largo,cola+tra*largo]
rueda=re.compile(cfg.get('rueda','(?!)'),re.I);luz=re.compile(cfg.get('luces','(?!)'),re.I)
# 'minimo': las islas más chicas que esta proporción del largo (tornillos, eslabones, cables) se quitan: al reducir solo dejan astillas.
for o in malla():
 Q=puntos(o)
 if cfg.get('minimo') and np.linalg.norm(Q.max(0)-Q.min(0))<cfg['minimo']*largo:bpy.data.objects.remove(o)
n=0;cascos={'chapa_frente':[],'chapa_centro':[],'chapa_cola':[],'oscuro':[]}
for o in malla():
 P=puntos(o);f=P[:,largo_i]*signo;z=P[:,2]-suelo;nombre=mt=mat(o)
 centro=np.array([(f.min()+f.max())/2,(z.min()+z.max())/2])
 tipo='pieza'
 for e in ejes:
  d=np.hypot(f-e,z-radio);dc=math.hypot(centro[0]-e,centro[1]-radio)
  if d.max()<=radio*1.04 and (dc<radio*.14 or d.min()>radio*.58 or rueda.search(mt)):tipo='rin'
 if tipo=='pieza':
  if luz.search(mt):tipo='faro0' if centro[0]>cola+largo*.5 else 'faro1'
  elif len(P)>12:
   u=(centro[0]-cola)/largo
   clave='chapa_frente' if u>.62 else 'chapa_cola' if u<.34 else 'chapa_centro'
   if centro[1]<radio*1.35:clave='oscuro'
   cascos[clave].append(P)
 o.name=f'{tipo}_{n}';n+=1
# Cada rueda se asienta en el piso: algunas mallas vienen con una llanta un poco levantada.
for e,otra in((ejes[0],ejes[1]),(ejes[1],ejes[0])):
 r=[o for o in malla() if o.name.startswith('rin_') and abs(puntos(o)[:,largo_i].mean()*signo-e)<abs(puntos(o)[:,largo_i].mean()*signo-otra)]
 if not r:continue
 baja=suelo-min(puntos(o)[:,2].min() for o in r)
 for o in r:o.data.transform(Matrix.Translation((0,0,baja)))
for clave,trozos in cascos.items():
 if not trozos:continue
 P=np.vstack(trozos)
 b=bmesh.new()
 for p in P[::max(1,len(P)//1500)]:b.verts.new(Vector(p))
 r=bmesh.ops.convex_hull(b,input=b.verts)
 bmesh.ops.delete(b,geom=[g for g in r['geom_interior'] if isinstance(g,bmesh.types.BMVert)],context='VERTS')
 bmesh.ops.recalc_face_normals(b,faces=b.faces)
 me=bpy.data.meshes.new('lejos_'+clave);b.to_mesh(me);b.free()
 ob=bpy.data.objects.new('lejos_'+clave,me);bpy.context.scene.collection.objects.link(ob)
