# Convierte el coche de bebé ("Pram-lowpoly" de canzian, CC BY 4.0) al formato
# compacto que carga dist/bebes.js, con el bebé (cabeza, gorro y cobija) adentro.
# Uso: blender -b --python source/bebes/convertir.py
# Original fuera del repositorio: $MALLAS/bebes/orig/3258c42b472a42a29f07a9ada311c8bb.glb
# Ejes del juego: avanza hacia +Z, Y arriba, el puño del manubrio en (0, 0,96, 0)
# y las ruedas pisan y=0.
# Por vértice: posición Int16, normal Int8, color RGB y tela (0 fija, 1 tela
# del coche, 2 gorro y cobija), y rueda (0 ninguna, 1-4). Cabecera Float32:
# vértices, índices, cuantización y la tabla de ruedas (centro x,y,z y radio).
import bpy,bmesh,os,math,struct
import numpy as np
from mathutils import Vector,Matrix
aqui=os.path.dirname(os.path.abspath(__file__))
mallas=os.environ.get('MALLAS',os.path.expanduser('~/bogotown-mallas'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.join(mallas,'bebes','orig','3258c42b472a42a29f07a9ada311c8bb.glb'),merge_vertices=True)
objs=[o for o in bpy.data.objects if o.type=='MESH']
for o in objs:
 o.data=o.data.copy();o.data.transform(o.matrix_world)
 o.parent=None;o.matrix_world=Matrix.Identity(4)
bpy.context.view_layer.update()
# Puño (espuma del manubrio) para fijar la escala: el puño a 0,96 m del piso.
puno=bpy.data.objects['Cube_wheel_0'];pv=[v.co for v in puno.data.vertices]
suelo=min(v.co.z for o in objs for v in o.data.vertices)
pz=sum(v.z for v in pv)/len(pv);px=sum(v.x for v in pv)/len(pv);py=sum(v.y for v in pv)/len(pv)
s=.96/(pz-suelo)
# Del espacio de Blender (Z arriba, manubrio hacia +X) al del juego.
def juego(x,y,z):return ((-(y-py))*s*1.06,(z-suelo)*s,-(x-px)*s)
# Piezas: (objeto, color, tela, reducción). La tela y la cobija se tiñen por coche.
piezas={'Cube_red_0':((.80,.80,.80),1,1),'Plane.001_Material.001_0':((.88,.86,.82),0,1),
 'Cube_metal_0':((.10,.10,.11),0,.45),'Torus.001_metal_0':((.27,.27,.29),0,.4),
 'Torus.001_wheel_0':((.055,.055,.06),0,.3),'Cube_wheel_0':((.045,.045,.05),0,1)}
# Bebé acostado con la cabeza bajo la capota: cabeza, gorro tejido y cobija.
def esfera(nombre,c,r,esc,seg=10,anillos=7):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=anillos,radius=r,location=c)
 o=bpy.context.object;o.name=nombre;o.scale=esc
 bpy.ops.object.transform_apply(scale=True);bpy.ops.object.shade_smooth()
 return o
cab=Vector((-42,-55.5,153))
esfera('cabeza',cab,9.5,(1.05,1,1))
g=esfera('gorro',cab+Vector((-1.6,0,2.2)),10.4,(1.04,1.02,.98))
bm=bmesh.new();bm.from_mesh(g.data)
# Solo la mitad de atrás y de arriba: la cara queda descubierta.
bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.calc_center_median().x>cab.x+1.5 and f.calc_center_median().z<cab.z+5],context='FACES')
bm.to_mesh(g.data);bm.free()
esfera('pompon',cab+Vector((-6,0,11.5)),3.2,(1,1,1),8,5)
esfera('cobija',Vector((8,-55.5,149)),40,(1,.5,.2),12,8)
piezas.update({'cabeza':((.86,.62,.50),0,1),'gorro':((.9,.9,.9),2,1),'pompon':((.95,.95,.95),2,1),'cobija':((.92,.92,.92),2,1)})
# Ruedas: cuatro centros del bbox de cada cuadrante de la llanta.
llanta=[v.co for v in bpy.data.objects['Torus.001_wheel_0'].data.vertices]
ruedas=[]
for sx in(-1,1):
 for sy in(-1,1):
  p=[v for v in llanta if (v.x>px-80)==(sx>0) and (v.y>py)==(sy>0)]
  mn=Vector((min(v.x for v in p),min(v.y for v in p),min(v.z for v in p)));mx=Vector((max(v.x for v in p),max(v.y for v in p),max(v.z for v in p)))
  ruedas.append(((mn+mx)/2,(mx.z-mn.z)/2))
xs=sorted({round(c.x) for c,_ in ruedas})
def rueda(co):
 d=[(co-Vector((c.x,co.y,c.z))).length if abs(co.y-c.y)<40 else 1e9 for c,_ in ruedas]
 i=int(np.argmin(d));return i+1 if d[i]<ruedas[i][1]*1.08 else 0
P=[];N=[];C=[];R=[];I=[];vistos={}
for nombre,(color,tela,red) in piezas.items():
 o=bpy.data.objects[nombre]
 # El original llega con cada triángulo suelto: unir antes de reducir.
 bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.01);bm.to_mesh(o.data);bm.free()
 if red<1:
  m=o.modifiers.new('d','DECIMATE');m.ratio=red;m.use_collapse_triangulate=True
  bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier='d')
 # Tubos y telas suaves; las aristas vivas se conservan.
 if nombre not in('cabeza','gorro','pompon','cobija'):
  for p in o.data.polygons:p.use_smooth=True
  o.data.set_sharp_from_angle(angle=math.radians(48 if nombre=='Cube_red_0' else 40))
 me=o.data;me.calc_loop_triangles()
 cn=me.corner_normals
 for t in me.loop_triangles:
  tri=[]
  for li,vi in zip(t.loops,t.vertices):
   co=me.vertices[vi].co;n=cn[li].vector if t.use_smooth else t.normal
   g=juego(*co);ng=(-n.y,n.z,-n.x)
   w=rueda(co) if nombre.startswith('Torus') else 0
   k=(tuple(round(a,4) for a in g),tuple(round(a,2) for a in ng),tela,color,w)
   if k not in vistos:
    vistos[k]=len(P);P.append(g);N.append(ng);C.append(color+(tela,));R.append(w)
   tri.append(vistos[k])
  I.append(tri)
P=np.array(P,np.float32);q=np.abs(P).max()/32767
tabla=[]
for c,r in ruedas:tabla+=list(juego(c.x,c.y,c.z))+[r*s]
cab=struct.pack('<19f',len(P),len(I)*3,q,*tabla)
pos=np.round(P/q).astype('<i2').tobytes()
nor=np.round(np.array(N)*127).astype('i1').tobytes()
col=np.array([(round(r*255),round(g*255),round(b*255),t) for r,g,b,t in C],'u1').tobytes()
rue=np.array(R,'u1').tobytes()
ind=np.array(I,'<u2').ravel().tobytes()
def rellenar(b):return b+b'\0'*(-len(b)%4)
datos=cab+rellenar(pos)+rellenar(nor)+col+rellenar(rue)+ind
salida=os.path.join(aqui,'..','..','dist','bebes','coche.bin')
import gzip
open(salida,'wb').write(gzip.compress(datos,9,mtime=0))
print('COCHE',len(P),'vértices',len(I),'triángulos',len(datos),'bytes','ruedas',[round(x,3) for x in tabla],'puño ancho',round(52*s*1.06,3))
