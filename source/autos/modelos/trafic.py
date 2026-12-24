# Ajuste de la malla "Vivaro" de omsix (Opel Vivaro A / Renault Trafic II, furgón L1H1).
# Ya rotada a Z arriba: frente en -Y, izquierda del carro en +X, medidas en metros.
#  - Quita el escudo Opel de la parrilla y pone el rombo Renault adelante y atrás.
#  - Parte las placas (un solo objeto) en delantera y trasera.
#  - Parte la calavera trasera (un solo material) en stop, direccional y reversa.
from mathutils import Vector
import math
import bmesh
def obj(n):return next(o for o in bpy.data.objects if o.type=='MESH' and o.name.split('.')[0]==n)
def mundo(o):
 P=np.empty(len(o.data.vertices)*3);o.data.vertices.foreach_get('co',P);return P.reshape(-1,3)
def partir(o,clase,nombres):
 # clase(centro) -> índice en nombres (o None para dejar el material original)
 me=o.data;base=me.materials[0]
 for n in nombres:
  m=bpy.data.materials.get(n) or base.copy();m.name=n;me.materials.append(m)
 for p in me.polygons:
  c=clase(p.center)
  if c is not None:p.material_index=1+c
 me.update()
 activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
 bpy.ops.mesh.separate(type='MATERIAL');bpy.ops.object.mode_set(mode='OBJECT')
 for x in [x for x in bpy.data.objects if x.type=='MESH' and x.name.split('.')[0]==o.name.split('.')[0]]:
  usados=set(p.material_index for p in x.data.polygons)
  if len(usados)==1:
   m=x.data.materials[usados.pop()]
   for p in x.data.polygons:p.material_index=0
   x.data.materials.clear();x.data.materials.append(m)

# Escudo Opel: aro y rayo en la barra cromada de la parrilla (Object_5).
barra=obj('Object_5');V=mundo(barra)
zc=0.874
b=bmesh.new();b.from_mesh(barra.data)
borrar=[f for f in b.faces if (f.calc_center_median().x**2+(f.calc_center_median().z-zc)**2)<0.078**2]
bmesh.ops.delete(b,geom=borrar,context='FACES');b.to_mesh(barra.data);b.free();barra.data.update()
cerca=V[(np.abs(V[:,0])<0.25)&(np.abs(V[:,2]-zc)<0.06)]
y_del=cerca[:,1].min()

# Puertas traseras: superficie de pintura detrás del rombo trasero.
xr,zr=0.20,1.22
Pt=np.vstack([mundo(o) for o in bpy.data.objects if o.type=='MESH' and o.data.materials and o.data.materials[0].name=='material_11'])
sel=Pt[(np.abs(Pt[:,0]-xr)<0.05)&(np.abs(Pt[:,2]-zr)<0.05)]
y_tras=sel[:,1].max()

def rombo(nombre,centro,normal,alto,ancho,hueco=0.5,grueso=0.012):
 n=Vector(normal).normalized();arriba=(Vector((0,0,1))-n*n.z).normalized();lado=n.cross(arriba)
 c=Vector(centro)
 def pts(s,d):return [c+arriba*(alto/2*s*p)+lado*(ancho/2*s*q)-n*d for p,q in((1,0),(0,1),(-1,0),(0,-1))]
 V=pts(1,0)+pts(hueco,0)+pts(1,grueso)+pts(hueco,grueso)
 F=[]
 for i in range(4):
  j=(i+1)%4
  F.append((i,j,4+j,4+i));F.append((8+i,8+j,j,i));F.append((4+i,4+j,12+j,12+i))
 me=bpy.data.meshes.new(nombre);me.from_pydata([tuple(v) for v in V],[],F);me.update()
 if me.polygons[0].normal.dot(n)<0:
  for p in me.polygons:p.flip()
 ob=bpy.data.objects.new(nombre,me);bpy.context.scene.collection.objects.link(ob)
 m=bpy.data.materials.get('rombo') or bpy.data.materials.new('rombo');me.materials.append(m)
# Rombo de la Trafic II: unos 16 cm de alto en la parrilla, 12 cm atrás.
rombo('rombo_del',(0,y_del-0.004,zc),(0,-1,0.08),0.16,0.12)
# Fondo oscuro del hueco del escudo, para que el rombo no deje ver el vacío.
fondo=bpy.data.meshes.new('escudo_fondo')
r=0.08;k=24
fondo.from_pydata([(0,y_del+0.012,zc)]+[(r*math.cos(2*math.pi*i/k),y_del+0.012,zc+r*math.sin(2*math.pi*i/k)) for i in range(k)],[],[(0,1+i,1+(i+1)%k) for i in range(k)])
fondo.update()
if fondo.polygons[0].normal.y>0:
 for p in fondo.polygons:p.flip()
fo=bpy.data.objects.new('escudo_fondo',fondo);bpy.context.scene.collection.objects.link(fo)
fondo.materials.append(bpy.data.materials.get('rombo'))
rombo('rombo_tras',(xr,y_tras+0.002,zr),(0,1,0),0.12,0.09,hueco=0.48)

# Placas de la malla: delantera (y<0) y trasera.
partir(obj('Object_12'),lambda c:0 if c.y<0 else 1,['placa_del','placa_tras'])
# Calavera trasera Object_9 (z 1.04 a 1.58): stop arriba, direccional, reversa y abajo rojo.
def calavera(c):
 t=(c.z-1.04)/0.54
 if t>0.50:return 0
 if t>0.28:return 1
 if t>0.12:return 2
 return 0
# Cortes horizontales limpios en los límites de color, para que las franjas no salgan en dientes.
cal=obj('Object_9');b=bmesh.new();b.from_mesh(cal.data)
for t in(0.12,0.28,0.50):
 g=b.verts[:]+b.edges[:]+b.faces[:]
 bmesh.ops.bisect_plane(b,geom=g,plane_co=(0,0,1.04+0.54*t),plane_no=(0,0,1))
bmesh.ops.triangulate(b,faces=[f for f in b.faces if len(f.verts)>4])
b.to_mesh(cal.data);b.free();cal.data.update()
partir(cal,calavera,['cal_stop','cal_direccional','cal_reversa'])
