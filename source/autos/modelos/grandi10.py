# Ajuste del Hyundai Grand i10 Nios (2019+, ShreyanshChaurasia_13).
# Tras "rotar" la malla queda con Z arriba (0 a 67,9 unidades), frente hacia -Y
# (y=0, cola en y=166,5) y ancho en X (0 a 88, centro en 44). Una unidad son
# unos 2,3 cm. El volante está a la derecha (malla de India): se espeja en el json.
import bmesh
def mallas():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
def mat(o):return next((s.material.name for s in o.material_slots if s.material),'').replace('2020_Hyundai_Grand_i10_NIOS_','')

# 0. Volante a la izquierda y proporciones. La malla es de India (volante a la
#    derecha): se espeja aquí y no con "espejar" del json, porque esa opción
#    deja las normales hacia adentro y la pintura sale oscura (ver reporte).
#    Escalada a su largo real (3,805 m) la malla queda 6 cm más ancha y 3 cm
#    más alta que la ficha (1,680 de ancho sin espejos, 1,520 de alto): se
#    angosta un 3,3 % y se baja un 2 %.
for o in mallas():
 o.data.transform(Matrix.Translation((44,0,0))@Matrix.Diagonal((-0.967,1,0.98,1))@Matrix.Translation((-44,0,0)))
 o.data.flip_normals()

# 1. Cada cara viene dos veces, una por lado (la malla se hizo para verse por
#    ambas caras). En el visor las dos se pelean (manchas oscuras y techo negro)
#    y la reducción no puede colapsar las láminas dobles. Se sueldan los vértices
#    repetidos y se deja una sola cara de cada par; el juego dibuja ambos lados.
for o in mallas():
 b=bmesh.new();b.from_mesh(o.data)
 bmesh.ops.remove_doubles(b,verts=b.verts,dist=0.002)
 vistas=set();borrar=[]
 for f in b.faces:
  k=tuple(sorted(v.index for v in f.verts))
  if k in vistas or len(set(k))<3:borrar.append(f)
  else:vistas.add(k)
 bmesh.ops.delete(b,geom=borrar,context='FACES')
 # Que las caras vecinas miren al mismo lado, para suavizar sin aristas falsas.
 bmesh.ops.recalc_face_normals(b,faces=b.faces)
 b.to_mesh(o.data);b.free();o.data.update()

# 2. Basura de la escena de Sketchfab (fondos, piso, placas de India) fuera.
basura=('BG_Environment','Night_BG','Floor_Day','Light_Orange','Light_White','Light_Red','intDevices','15_-_Default','Door04')
for o in mallas():
 m=mat(o)
 if m.startswith(basura) or m=='material':bpy.data.objects.remove(o)

# 3. Caras que no se ven desde afuera (motor, interior de puertas, bajos de las
#    sillas, láminas tapadas): se borran antes de reducir para que el
#    presupuesto quede en lo visible. Una cara se ve si algún rayo que sale de
#    ella (por cualquiera de sus dos lados) llega lejos sin chocar. Los vidrios
#    no tapan: el interior se ve a través de ellos.
from mathutils.bvhtree import BVHTree
from mathutils import Vector
import itertools,math
transparente=('GlassWindsA','P-GlassLights','Glass_Strips','Int_Light_Glass','darkglass','P-Mirror')
V=[];F=[]
for o in mallas():
 if mat(o).startswith(transparente):continue
 base=len(V);V+=[v.co.copy() for v in o.data.vertices];F+=[[base+i for i in p.vertices] for p in o.data.polygons]
arbol=BVHTree.FromPolygons(V,F,epsilon=0.0)
dirs=[Vector(d).normalized() for d in itertools.product((-1,0,1),repeat=3) if any(d) and d[2]>=0]
dirs+=[Vector((math.cos(a)*.9,math.sin(a)*.9,-.45)).normalized() for a in [i*math.pi/4 for i in range(8)]]
def visible(c,n):
 for s in(1,-1):
  p=c+n*(0.05*s)
  for d in dirs:
   if d.dot(n)*s<-0.05:continue
   if arbol.ray_cast(p,d,400)[0] is None:return True
 return False
quitadas=0
for o in mallas():
 m=mat(o)
 if m.startswith(transparente) or m.startswith('Tyre'):continue
 b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table()
 borrar=[f for f in b.faces if not visible(f.calc_center_median(),f.normal)]
 quitadas+=len(borrar)
 bmesh.ops.delete(b,geom=borrar,context='FACES')
 b.to_mesh(o.data);b.free();o.data.update()
 if not len(o.data.polygons):bpy.data.objects.remove(o)
print('grandi10: caras ocultas quitadas',quitadas)
# La pintura que solo se ve a través de los vidrios (marcos de puerta por
# dentro, bordes interiores) sale amarilla en un taxi: se quita también.
V=[];F=[]
for o in mallas():
 base=len(V);V+=[v.co.copy() for v in o.data.vertices];F+=[[base+i for i in p.vertices] for p in o.data.polygons]
arbol=BVHTree.FromPolygons(V,F,epsilon=0.0)
for o in mallas():
 if not mat(o).startswith('Carpaint'):continue
 b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table()
 borrar=[f for f in b.faces if not visible(f.calc_center_median(),f.normal)]
 bmesh.ops.delete(b,geom=borrar,context='FACES');b.to_mesh(o.data);b.free();o.data.update()
 print('grandi10: pintura interior quitada',len(borrar))

# 4. Piezas aparte por zona.
def partir(o,dentro,nombre):
 # Pasa a un objeto nuevo (mismo material) las caras cuyo centro cumple dentro(x,y,z).
 b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table()
 sel=[f for f in b.faces if dentro(*f.calc_center_median())]
 if not sel:b.free();return None
 c=o.copy();c.data=o.data.copy();c.name=nombre;bpy.context.scene.collection.objects.link(c)
 for ob,quedar in((o,False),(c,True)):
  b=bmesh.new();b.from_mesh(ob.data)
  borrar=[f for f in b.faces if bool(dentro(*f.calc_center_median()))!=quedar]
  bmesh.ops.delete(b,geom=borrar,context='FACES');b.to_mesh(ob.data);b.free();ob.data.update()
 return c
def caja(x0,x1,y0,y1,z0,z1):return lambda x,y,z:x0<=x<=x1 and y0<=y<=y1 and z0<=z<=z1
for o in mallas():
 m=mat(o)
 if m=='P-Chrome':
  # Emblemas de Hyundai (H inclinada en óvalo): adelante en el borde del capó,
  # atrás en la compuerta encima de la placa. Sin reducir.
  partir(o,lambda x,y,z:caja(40.5,47.2,1,4,30.5,34)(x,y,z) or caja(40.5,47.5,161,163,40.5,45)(x,y,z),'emblema')
 elif m.startswith(('BlackPaint','BlackBase','Interior_BP_Mix')):
  # Panal de la parrilla: pieza propia con presupuesto propio.
  partir(o,caja(15,74,-1,10.2,9,33),'parrilla')
 elif m=='P-GlassLights':
  # Las micas de faros, exploradoras y luces diurnas hacen de luz delantera:
  # son lisas y se reducen bien (los reflectores de adentro no).
  partir(o,lambda x,y,z:y<60,'mica_del')
# El emblema original (relieve de miles de caras) se volvía una mancha con
# púas al reducirlo. Se reemplaza por uno construido del mismo tamaño y en el
# mismo plano: óvalo y H inclinada de Hyundai, 1 mm por fuera de la superficie.
import math
from mathutils import Vector
def logo(caras,afuera):
 A=sum(f.calc_area() for f in caras)
 c=sum((f.calc_center_median()*f.calc_area() for f in caras),Vector())/A
 n=sum((f.normal*f.calc_area()*(1 if f.normal.y*afuera>0 else -1) for f in caras),Vector()).normalized()
 u=(Vector((1,0,0))-n*n.x).normalized();v=n.cross(u)
 if v.z<0:v=-v
 pts=[x.co for f in caras for x in f.verts]
 # Ancho medido; alto con la proporción del óvalo de Hyundai (alto = 0,52 ancho).
 a=max(abs((p-c).dot(u)) for p in pts);bb=0.52*a
 P=lambda x,y:c+n*0.05+u*x+v*y
 V=[];F=[]
 def quad(q):
  i=len(V);V.extend(q);F.append((i,i+1,i+2,i+3))
 N=28;w=0.22*bb
 for i in range(N):
  t0,t1=2*math.pi*i/N,2*math.pi*(i+1)/N
  quad([P(a*math.cos(t0),bb*math.sin(t0)),P(a*math.cos(t1),bb*math.sin(t1)),P((a-w)*math.cos(t1),(bb-w)*math.sin(t1)),P((a-w)*math.cos(t0),(bb-w)*math.sin(t0))])
 # H en cursiva: dos trazos inclinados y el travesaño subiendo a la derecha.
 h=0.58*bb;g=0.2*a;k=0.13*a
 for x0 in(-0.36*a,0.36*a):
  quad([P(x0-k-g/2,-h),P(x0-k+g/2,-h),P(x0+k+g/2,h),P(x0+k-g/2,h)])
 quad([P(-0.36*a,-0.16*bb),P(0.36*a,0.02*bb),P(0.36*a,0.2*bb),P(-0.36*a,0.02*bb)])
 return V,F
# partir() deja un objeto por cada pieza de cromo: "emblema" y "emblema.001".
embl=[o for o in mallas() if o.name.startswith('emblema')]
V=[];F=[]
for lado,cond in((-1,lambda f:f.calc_center_median().y<20),(1,lambda f:f.calc_center_median().y>140)):
 bs=[];caras=[]
 for o in embl:
  b=bmesh.new();b.from_mesh(o.data);bs.append(b)
  caras+=[f for f in b.faces if cond(f) and abs(f.normal.y)>0.5]
 if caras:
  v,f=logo(caras,lado);F+=[tuple(i+len(V) for i in q) for q in f];V+=v
 for b in bs:b.free()
for o in embl[1:]:bpy.data.objects.remove(o)
me=embl[0].data;me.clear_geometry();me.from_pydata([tuple(x) for x in V],[],F);me.update();embl[0].name='emblema'

# Lo oscuro que había detrás de los emblemas (base del relieve, panal) quedaba
# como púas negras alrededor del logo nuevo: fuera todo lo que no sea pintura.
for o in mallas():
 if o.name.startswith('emblema') or mat(o).startswith('Carpaint'):continue
 b=bmesh.new();b.from_mesh(o.data)
 bmesh.ops.delete(b,geom=[f for f in b.faces if caja(39.5,48.5,0,6,30.2,35)(*f.calc_center_median()) or caja(39.5,48.5,158,166,40.5,46.5)(*f.calc_center_median())],context='FACES')
 b.to_mesh(o.data);b.free();o.data.update()

# Parante B: la malla trae pintura en los cantos de las puertas que se asoma
# entre ellas como astillas amarillas; en el carro real ese parante es negro.
for o in mallas():
 if mat(o).startswith('Carpaint'):
  b=bmesh.new();b.from_mesh(o.data)
  # Cantos de las puertas en la junta del parante B (miran hacia adelante o
  # atrás) y paredes del hueco del emblema delantero (oscuras al reducir).
  bmesh.ops.delete(b,geom=[f for f in b.faces if (lambda c,n:(90<c.y<106 and 12<c.z<61 and (c.x<22 or c.x>66) and abs(n.y)>0.6) or (caja(39.5,48.5,0,6,29.5,35)(*c) and n.y>-0.6))(f.calc_center_median(),f.normal)],context='FACES')
  # El capó trae el hueco del emblema: se tapa con una cara lisa, si no se ve
  # lo oscuro de atrás por las púas del hueco reducido.
  dentro=lambda v:caja(37,51,-1,8,27,37)(*v.co) or caja(37,51,156,167,38,49)(*v.co)
  bmesh.ops.holes_fill(b,edges=[e for e in b.edges if e.is_boundary and all(dentro(v) for v in e.verts)],sides=0)
  b.to_mesh(o.data);b.free();o.data.update()

# Parante B negro (en el carro real es una moldura negra brillante): la malla
# lo arma con los marcos de las dos puertas y al reducirlos quedaban rendijas
# por donde se veía el interior. Un plano negro en el plano del vidrio, por
# fuera, de y=94,8 a 99,9 y de la línea de cintura al techo, a cada lado.
pv=[];pf=[]
for lado in(-1,1):
 X=lambda z:44+lado*(44-(12.9+0.331*(z-43.3)-0.35))
 q=[(X(44),94.8,44),(X(44),99.9,44),(X(60.6),99.9,60.6),(X(60.6),94.8,60.6)]
 i=len(pv);pv+=q;pf.append((i,i+1,i+2,i+3))
me=bpy.data.meshes.new('parante');me.from_pydata(pv,[],pf)
po=bpy.data.objects.new('parante',me);bpy.context.scene.collection.objects.link(po)
po.data.materials.append(bpy.data.materials.new('parante'))

# 5. Fondo negro detrás de la parrilla: con el panal reducido se veía a través.
#    Va detrás de todo el panal (y=9,5) y sus bordes quedan tapados por el
#    parachoques.
me=bpy.data.meshes.new('fondo_parrilla')
me.from_pydata([(21,9.5,13.5),(67,9.5,13.5),(67,9.5,29.8),(21,9.5,29.8)],[],[(0,1,2,3)])
fondo=bpy.data.objects.new('fondo_parrilla',me);bpy.context.scene.collection.objects.link(fondo)
fondo.data.materials.append(bpy.data.materials.new('fondo_parrilla'))

# 6. Negros exteriores: vienen en más de mil islas sueltas y la reducción no
#    baja de unos dos triángulos por isla. Las migajas (menos de 3 unidades²,
#    unos 15 cm²) se borran; las islas medianas van a "negro_chico", solo en el
#    nivel cercano; las 40 más grandes (marcos, bajos, parachoques) quedan en la
#    regla general, que también llega al nivel lejano.
islas_por_obj={}
todas=[]
for o in mallas():
 if not mat(o).startswith(('BlackPaint','P-BlackPlastic','BlackBase','Name_Plate')) or o.name.startswith('parrilla'):continue
 b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table()
 isla={};n=0
 for f in b.faces:
  if f.index in isla:continue
  pila=[f];isla[f.index]=n
  while pila:
   g=pila.pop()
   for e in g.edges:
    for h in e.link_faces:
     if h.index not in isla:isla[h.index]=n;pila.append(h)
  n+=1
 area=[0.]*n
 for f in b.faces:area[isla[f.index]]+=f.calc_area()
 islas_por_obj[o.name]=(isla,area);todas+=area;b.free()
corte=sorted(todas)[-40] if len(todas)>40 else 0
for nombre,(isla,area) in islas_por_obj.items():
 o=bpy.data.objects[nombre]
 b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table()
 bmesh.ops.delete(b,geom=[f for f in b.faces if area[isla[f.index]]<3],context='FACES')
 b.to_mesh(o.data);b.free();o.data.update()
 centros=set()
 b=bmesh.new();b.from_mesh(o.data)
 # Tras borrar, los índices cambian: se recalculan las islas por centro.
 b.free()
for o in [bpy.data.objects[n] for n in islas_por_obj if n in bpy.data.objects]:
 b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table()
 isla={};n=0
 for f in b.faces:
  if f.index in isla:continue
  pila=[f];isla[f.index]=n
  while pila:
   g=pila.pop()
   for e in g.edges:
    for h in e.link_faces:
     if h.index not in isla:isla[h.index]=n;pila.append(h)
  n+=1
 area=[0.]*n
 for f in b.faces:area[isla[f.index]]+=f.calc_area()
 marcados={tuple(f.calc_center_median()) for f in b.faces if area[isla[f.index]]<corte}
 b.free()
 if not len(o.data.polygons):bpy.data.objects.remove(o);continue
 if marcados:partir(o,lambda x,y,z:(x,y,z) in marcados,'negro_chico')

# 7. Vidrios hacia afuera: en el juego se dibujan por una sola cara. Tras
#    quitar las caras dobles cada lámina quedó con un lado al azar.
from mathutils import Vector
centro=Vector((44,83,32))
for o in mallas():
 m=mat(o)
 if m not in('GlassWindsA','P-Mirror'):continue
 b=bmesh.new();b.from_mesh(o.data)
 malas=[f for f in b.faces if (f.normal.y<0 if m=='P-Mirror' else f.normal.dot(f.calc_center_median()-centro)<0)]
 bmesh.ops.reverse_faces(b,faces=malas)
 b.to_mesh(o.data);b.free();o.data.update()
