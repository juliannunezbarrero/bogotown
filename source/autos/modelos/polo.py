# Ajuste del Volkswagen Polo 5 (6R/6C) de BHP3D. La malla viene armada como
# carro de juego: motor completo, bajos, interior y placas israelíes.
#  1. Se borran las placas (el juego pone las suyas) y la antena del techo
#     (es un palo de 25 cm que daña el alto y se rompe al reducir).
#  2. Se borran las caras que no se ven desde afuera: ningún rayo desde la cara
#     (por cualquiera de sus dos lados) sale al exterior. Los vidrios no tapan,
#     así el interior que se ve por las ventanas se queda. Así se va el motor.
#  3. El emblema VW de adelante viene dentro de "interior And engine" (cromo
#     chassis.10) y el de atrás junto al "TSI" en la tapa: quedan como objetos
#     "emblema_*" para una regla propia sin reducir.
#  4. El vidrio de los espejos viene con el de la ventana de cada puerta: se
#     separa como "espejo_*".
import bmesh,math
from mathutils import Vector
from mathutils.bvhtree import BVHTree

def mallas():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
def mat(o):return next((s.material.name for s in o.material_slots if s.material),'-')

for o in mallas():
 if o.name.startswith(('bump_rear_ok_chassis.7','bumper_front_ok_chassis.7')):bpy.data.objects.remove(o)

def islas(o):
 bm=bmesh.new();bm.from_mesh(o.data);bm.faces.ensure_lookup_table()
 visto=set();res=[]
 for f in bm.faces:
  if f.index in visto:continue
  pila=[f];comp=[];visto.add(f.index)
  while pila:
   x=pila.pop();comp.append(x.index)
   for e in x.edges:
    for g in e.link_faces:
     if g.index not in visto:visto.add(g.index);pila.append(g)
  res.append(comp)
 bm.free();return res

def caras_centro(o):
 c=np.empty(len(o.data.polygons)*3);o.data.polygons.foreach_get('center',c);return c.reshape(-1,3)

def separar(o,caras,nombre):
 if not caras:return None
 activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='DESELECT');bpy.ops.object.mode_set(mode='OBJECT')
 for i in caras:o.data.polygons[i].select=True
 bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.separate(type='SELECTED');bpy.ops.object.mode_set(mode='OBJECT')
 nuevo=[x for x in bpy.context.selected_objects if x is not o][0];nuevo.name=nombre;return nuevo

def borrar_caras(o,caras):
 if not caras:return
 bm=bmesh.new();bm.from_mesh(o.data);bm.faces.ensure_lookup_table()
 bmesh.ops.delete(bm,geom=[bm.faces[i] for i in caras],context='FACES');bm.to_mesh(o.data);bm.free();o.data.update()

# Antena: isla del plástico negro que sube por encima del techo (techo en z 1,90).
for o in mallas():
 if o.name.startswith('chassis_chassis.1_'):
  C=caras_centro(o);quitar=[i for comp in islas(o) if C[comp][:,2].max()>1.95 for i in comp]
  borrar_caras(o,quitar);print('polo: antena, caras borradas',len(quitar))

# Emblemas.
for o in list(mallas()):
 if o.name.startswith('interior And engine_chassis.10'):
  C=caras_centro(o)
  sel=[i for comp in islas(o) for i in comp if np.abs(C[comp][:,0]).max()<.2 and C[comp][:,1].min()>2.5 and C[comp][:,2].min()>.75]
  e=separar(o,sel,'emblema_del');print('polo: emblema delantero caras',len(sel))
 if o.name.startswith('boot_ok_chassis.10'):o.name='emblema_tras'

# Vidrio de los espejos.
for o in list(mallas()):
 if o.name.startswith(('door_lf_ok.001_glass','door_rf_ok.001_glass')):
  C=caras_centro(o);sel=[i for i in range(len(C)) if abs(C[i,0])>1.05]
  separar(o,sel,'espejo_'+o.name[5:7]);print('polo: espejo',o.name[:10],len(sel))

# Caras que no se ven desde afuera.
vidrio=('glass','glass.001','glass.002','glass.003')
objs=mallas()
V=[];F=[];base=0
for o in objs:
 if mat(o) in vidrio:continue
 V+=[v.co.copy() for v in o.data.vertices];F+=[[base+i for i in p.vertices] for p in o.data.polygons];base+=len(o.data.vertices)
arbol=BVHTree.FromPolygons(V,F,epsilon=0.0)
m=128;D=np.array([(math.sqrt(1-(1-2*(i+.5)/m)**2)*math.cos(i*2.399963),math.sqrt(1-(1-2*(i+.5)/m)**2)*math.sin(i*2.399963),1-2*(i+.5)/m) for i in range(m)])
dirs=[Vector(d) for d in D]
borradas=0;total=0
for o in objs:
 if mat(o) in vidrio:continue
 ocultas=[]
 for p in o.data.polygons:
  total+=1;ve=False;nrm=np.array(p.normal)
  for lado in(1,-1):
   org=p.center+p.normal*(.004*lado);pd=D@(nrm*lado)
   for j in np.argsort(-pd):
    if pd[j]<.05:break
    if arbol.ray_cast(org,dirs[j],50)[0] is None:ve=True;break
   if ve:break
  if not ve:ocultas.append(p.index)
 borrar_caras(o,ocultas);borradas+=len(ocultas)
print('polo: caras ocultas borradas',borradas,'de',total)
for o in list(bpy.data.objects):
 if o.type=='MESH' and not len(o.data.polygons):bpy.data.objects.remove(o)

# Nivel lejano: la pintura viene en una docena de paneles sueltos y reducirla
# al 4 % la deja con huecos. Se arma una copia aparte solo para lejos: se unen
# los paneles, se sueldan, se disuelven las caras casi planas (no mueve
# vértices) y luego se reduce hasta la meta. Igual con el plástico negro.
def unir_y_soldar(lista,dist=0.002):
 for x in bpy.context.view_layer.objects:x.select_set(False)
 for x in lista:x.select_set(True)
 bpy.context.view_layer.objects.active=lista[0]
 if len(lista)>1:bpy.ops.object.join()
 o=lista[0]
 b=bmesh.new();b.from_mesh(o.data);bmesh.ops.remove_doubles(b,verts=b.verts,dist=dist);b.to_mesh(o.data);b.free();o.data.update()
 return o
def copia_lejos(lista,nombre,meta,grados=8,area=0,zmin=None):
 copias=[]
 for o in lista:
  c=o.copy();c.data=o.data.copy();bpy.context.scene.collection.objects.link(c);copias.append(c)
 c=unir_y_soldar(copias);c.name=nombre
 if area:
  # Las islas chicas (manijas, bisagras, tornillos) no se ven de lejos y
  # frenan la reducción.
  A=np.array([p.area for p in c.data.polygons])
  borrar_caras(c,[i for comp in islas(c) if A[comp].sum()<area for i in comp])
 activar(c);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
 bpy.ops.mesh.dissolve_limited(angle_limit=math.radians(grados));bpy.ops.object.mode_set(mode='OBJECT')
 for _ in range(6):
  n=len(c.data.polygons)
  if n<=meta:break
  r=c.modifiers.new('r','DECIMATE');r.ratio=max(meta/n,0.02);r.use_collapse_triangulate=True
  activar(c);bpy.ops.object.modifier_apply(modifier='r')
  if len(c.data.polygons)>=n*0.97:break
 if zmin is not None:
  # Debajo de la cintura el plástico negro (bajos del bómper) sale en
  # picos al reducirlo tanto; de lejos basta con marcos y pilares (se
  # corta después de reducir: antes, el borde nuevo frena la reducción).
  borrar_caras(c,[i for i,z in enumerate(caras_centro(c)[:,2]) if z<zmin])
 print('polo: lejos',nombre,len(c.data.polygons))
copia_lejos([o for o in mallas() if mat(o) in('primary','primary.001')],'LEJOS_chapa',cfg.get('lejosChapa',560))
copia_lejos([o for o in mallas() if mat(o)=='chassis.1' and not o.name.startswith(('interior','steering','wheel'))],'LEJOS_moldura',cfg.get('lejosMoldura',340),14,.03,1.0)
