# Chevrolet NPR (Isuzu N-Series cabina ancha) con furgón. La malla es el
# "Isuzu FFR" de mekanismo: cabina N-Series ancha sobre chasis largo, sin
# carrocería. Coordenadas de la malla: centímetros a escala real, frente en -Y,
# eje delantero en y=-287,2, eje trasero (rueda doble) en y=168,2, Z arriba.
# 1. Se acorta el chasis a la NPR Euro VI de Colombia: batalla 3,365 m y
#    voladizo trasero 1,51 m (la malla trae 4,554 y 2,30).
# 2. Se agrega el furgón de aluminio, que la malla no trae.
import bmesh
def mallas():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]

YD,YT=-287.2,168.2            # ejes delantero y trasero de la malla
BATALLA,VOLADIZO=336.5,151.0  # ficha NPR Euro VI
YT2=YD+BATALLA                # nuevo eje trasero: 49,3
COLA,COLA2=398.3,YT2+VOLADIZO # fin del chasis antes y después: 200,3
Y0=-200.0                     # detrás de la cabina; de aquí hacia adelante no se toca
def mapear(y):
 return np.where(y<=Y0,y,np.where(y<=YT,Y0+(y-Y0)*(YT2-Y0)/(YT-Y0),YT2+(y-YT)*(COLA2-YT2)/(COLA-YT)))
for o in mallas():
 me=o.data;n=len(me.vertices);P=np.empty(n*3);me.vertices.foreach_get('co',P);P=P.reshape(-1,3)
 if P[:,1].min()>120 and P[:,1].max()<215:P[:,1]+=YT2-YT   # eje trasero y ruedas dobles: se mueven enteros
 else:P[:,1]=mapear(P[:,1])
 me.vertices.foreach_set('co',P.ravel());me.update()

# 2. Furgón: cajas simples con su material. Medidas típicas de un furgón de
#    aluminio para NPR: 4,30 m de largo, 2,20 m de ancho, 2,25 m de alto.
def material(nombre,rgb):
 mt=bpy.data.materials.get(nombre) or bpy.data.materials.new(nombre)
 mt.use_nodes=True;mt.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*rgb,1)
 return mt
def caja(nombre,mt,x0,x1,y0,y1,z0,z1):
 me=bpy.data.meshes.new(nombre);b=bmesh.new()
 bmesh.ops.create_cube(b,size=1)
 for v in b.verts:
  v.co.x=x0 if v.co.x<0 else x1;v.co.y=y0 if v.co.y<0 else y1;v.co.z=z0 if v.co.z<0 else z1
 b.loops.layers.uv.new('UVMap');b.to_mesh(me);b.free()
 o=bpy.data.objects.new(nombre,me);me.materials.append(mt);bpy.context.scene.collection.objects.link(o);return o
alu=material('furgon_aluminio',(0.62,0.64,0.66))
perfil=material('furgon_perfil',(0.42,0.44,0.46))
negro=material('furgon_negro',(0.012,0.012,0.012))
X,Fy0,Fy1,Fz0,Fz1=110.0,-226.0,COLA2+3,96.0,321.0
caja('furgon_caja',alu,-X,X,Fy0,Fy1,Fz0,Fz1)
e,s=5.0,1.2   # ancho y saliente de los perfiles
for x in(-X-s,X-e+s):
 for y in(Fy0-s,Fy1-e+s):caja('furgon_poste',perfil,x,x+e,y,y+e,Fz0-s,Fz1+s)       # esquineros
for x in(-X-s,X-e+s):
 for z in(Fz0-s,Fz1-e+s):caja('furgon_larguero',perfil,x,x+e,Fy0,Fy1,z,z+e)          # largueros arriba y abajo
for z in(Fz0-s,Fz1-e+s):caja('furgon_travesano',perfil,-X,X,Fy1-e+s,Fy1+s,z,z+e)     # marco de las puertas
caja('furgon_travesano',perfil,-X,X,Fy0-s,Fy0-s+e,Fz1-e+s,Fz1+s)
# Costillas verticales remachadas a los lados, cada ~55 cm.
for i in range(1,8):
 y=Fy0+(Fy1-Fy0)*i/8
 for x in(-X-0.6,X-2.0):caja('furgon_costilla',perfil,x,x+2.6,y-1.5,y+1.5,Fz0,Fz1)
# Puertas traseras: junta central, bisagras y barras de cierre.
caja('furgon_junta',negro,-1.0,1.0,Fy1,Fy1+0.8,Fz0+4,Fz1-4)
for x in(-55.0,-8.0,8.0,55.0):caja('furgon_barra',perfil,x-1.5,x+1.5,Fy1,Fy1+3.0,Fz0+5,Fz1-5)
for x in(-X+2,X-6):
 for z in(Fz0+30,Fz0+110,Fz1-35):caja('furgon_bisagra',negro,x,x+4,Fy1,Fy1+2.5,z,z+10)
# Piso del furgón sobre el chasis, travesaños y parachoques trasero.
caja('furgon_piso',negro,-X,X,Fy0,Fy1,Fz0-9,Fz0)
for y in(-150.0,-40.0,70.0,160.0):caja('furgon_piso',negro,-X+4,X-4,y-4,y+4,Fz0-16,Fz0-9)
caja('furgon_parachoques',negro,-96.0,96.0,COLA2-6,COLA2+2,40.0,52.0)
for x in(-70.0,62.0):caja('furgon_parachoques',negro,x,x+8,COLA2-8,COLA2-2,52.0,Fz0-9)

# 3. La pintura y los negros vienen en caras sueltas que la reducción no puede
#    colapsar: se sueldan a 0,5 mm. Para el nivel lejano de la pintura se usa
#    una copia soldada a 1 cm (regla "chapalejos").
def soldar(o,d):
 b=bmesh.new();b.from_mesh(o.data);bmesh.ops.remove_doubles(b,verts=b.verts,dist=d);b.to_mesh(o.data);b.free();o.data.update()
def mat(o):return next((s.material.name for s in o.material_slots if s.material),'')
for o in mallas():
 m=mat(o)
 if m in('carpaint','black','material','tire','mattemetal','chrome'):soldar(o,0.05)
 if m=='carpaint':
  c=o.copy();c.data=o.data.copy();c.name='chapalejos_'+o.name
  bpy.context.scene.collection.objects.link(c);soldar(c,1.0)

# 4. El chasis trae cientos de tornillos y tuercas sueltos que no dejan reducir:
#    se separan las islas y se borran las de menos de 6 cm.
import re
for o in [o for o in mallas() if mat(o)=='black' and re.match(r'(chassi|axis|bolt5|detal|tube|pan|fender_detail|step)',o.name)]:
 antes=set(bpy.data.objects);activar(o)
 bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
 bpy.ops.mesh.separate(type='LOOSE');bpy.ops.object.mode_set(mode='OBJECT')
 for p in (set(bpy.data.objects)-antes)|{o}:
  if max(p.dimensions)<6:bpy.data.objects.remove(p)
# 5. Chasis y niveles lejanos: la reducción rompe estas mallas en astillas.
#    Se rehacen con remallado por vóxeles (sólidos cerrados) y luego se reducen.
def unir(lista,nombre):
 for x in bpy.context.view_layer.objects:x.select_set(False)
 for x in lista:x.select_set(True)
 bpy.context.view_layer.objects.active=lista[0];bpy.ops.object.join();lista[0].name=nombre;return lista[0]
def voxeles(o,t,grueso=0):
 # Las cáscaras abiertas (lámina de la cabina) se engruesan antes para que el
 # remallado encuentre un volumen cerrado.
 if grueso:
  g=o.modifiers.new('g','SOLIDIFY');g.thickness=grueso;g.offset=-1
  activar(o);bpy.ops.object.modifier_apply(modifier='g')
 m=o.modifiers.new('v','REMESH');m.mode='VOXEL';m.voxel_size=t;m.use_smooth_shade=False
 activar(o);bpy.ops.object.modifier_apply(modifier='v')
chasis=[o for o in mallas() if mat(o)=='black' and re.match(r'(chassi|axis1|axis_black|axis_detal_|bolt5|pan)',o.name)]
voxeles(unir(chasis,'chasis_vox'),2.0)
unir([o for o in mallas() if o.name.startswith('chapalejos_')],'chapalejos')
voxeles(bpy.data.objects['chapalejos'],3.0,3.0)
negros=[o for o in mallas() if mat(o)=='black' and o.name!='chasis_vox' and max(o.dimensions)>40 and max((o.matrix_world@v.co).z for v in o.data.vertices)<125]  # solo bajos: los marcos de ventana salen como púas
copias=[]
for o in negros+[bpy.data.objects['chasis_vox']]:
 c=o.copy();c.data=o.data.copy();bpy.context.scene.collection.objects.link(c);copias.append(c)
voxeles(unir(copias,'negrolejos'),5.0,3.0)

# 6. Corbatín de Chevrolet en la parrilla, en el sitio del letrero ISUZU
#    (regla de omitir en el json): cruz dorada inclinada de 22 cm de ancho sobre
#    un borde cromado. Centro x=0, z=118,5; la parrilla está en y≈-396,5.
def solido(nombre,mt,puntos,y0,y1):
 # Prisma de un contorno (x,z) entre y0 (atrás) y y1 (adelante, más negativo).
 me=bpy.data.meshes.new(nombre);b=bmesh.new()
 vs=[b.verts.new((x,y0,z)) for x,z in puntos];f=b.faces.new(vs)
 r=bmesh.ops.extrude_face_region(b,geom=[f])
 for v in [g for g in r['geom'] if isinstance(g,bmesh.types.BMVert)]:v.co.y=y1
 bmesh.ops.recalc_face_normals(b,faces=b.faces);bmesh.ops.triangulate(b,faces=b.faces[:])
 b.loops.layers.uv.new('UVMap');b.to_mesh(me);b.free()
 o=bpy.data.objects.new(nombre,me);me.materials.append(mt);bpy.context.scene.collection.objects.link(o);return o
def corbatin(k):
 # Contorno del corbatín (ancho 1), inclinado a la derecha como el real.
 def e(x0,z):return x0+0.2*z
 P=[(e(-.48,.10),.10),(e(-.145,.10),.10),(e(-.145,.21),.21),(e(.145,.21),.21),(e(.145,.10),.10),(e(.48,.10),.10),
    (e(.48,-.10),-.10),(e(.145,-.10),-.10),(e(.145,-.21),-.21),(e(-.145,-.21),-.21),(e(-.145,-.10),-.10),(e(-.48,-.10),-.10)]
 return [(x*k,118.5+z*k*0.9) for x,z in P]
cromo=material('emblema_cromo',(0.70,0.71,0.72));oro=material('emblema_oro',(0.66,0.42,0.06))
solido('emblema_cromo',cromo,corbatin(22.0),-396.3,-397.9)
solido('emblema_oro',oro,[(x*0.86,118.5+(z-118.5)*0.80) for x,z in corbatin(22.0)],-397.0,-398.3)

# 7. Rines traseros exteriores (ruedas dobles): la reducción los dejaba
#    hexagonales. Se reemplazan por discos de revolución de 32 lados.
def cilindro(nombre,mt,x0,x1,r,yc=49.3,zc=39.4,lados=32):
 me=bpy.data.meshes.new(nombre);b=bmesh.new()
 bmesh.ops.create_cone(b,cap_ends=True,cap_tris=False,segments=lados,radius1=r,radius2=r,depth=abs(x1-x0))
 for v in b.verts:v.co.x,v.co.y,v.co.z=(x0+x1)/2+v.co.z*(1 if x1>x0 else -1),yc+v.co.x,zc+v.co.y
 bmesh.ops.recalc_face_normals(b,faces=b.faces);bmesh.ops.triangulate(b,faces=b.faces[:])
 b.loops.layers.uv.new('UVMap');b.to_mesh(me);b.free()
 o=bpy.data.objects.new(nombre,me);me.materials.append(mt);bpy.context.scene.collection.objects.link(o);return o
plata=material('rueda_plata',(0.68,0.68,0.68));sombra=material('rueda_sombra',(0.16,0.16,0.17));cubo=material('rueda_cubo',(0.45,0.46,0.47))
for s in(-1,1):
 cilindro('ruedagen_lip',plata,s*96,s*105.8,23.9)      # pestaña del rin
 cilindro('ruedagen_fondo',sombra,s*96,s*106.1,21.3)   # hondo del plato
 cilindro('ruedagen_cara',plata,s*96,s*106.4,17.5)     # cara con los birlos
 cilindro('ruedagen_cubo',cubo,s*96,s*108.6,9.0,lados=24)
 cilindro('ruedagen_tapa',sombra,s*96,s*109.0,5.5,lados=20)
