# Suzuki Swift (malla de CasacadeOperations).
# 1) La pintura viene en muchos trozos con vértices repetidos en las costuras:
#    se une y se suelda aquí (el "soldar" global daña las demás piezas).
# 2) Del interior se quitan los trozos chicos (botones, perillas); el json deja
#    solo tablero, timón, sillas y paneles, lo que se ve desde afuera.
# 3) Nivel lejano: reducir la pintura al 1 % de una vez la deja hecha trizas
#    (por debajo de ~700 triángulos desaparecen paneles enteros). Se arma una
#    copia aparte solo para lejos: primero se disuelven las caras casi planas
#    (no mueve vértices) y luego se reduce hasta la meta. Medido contra la
#    original: 2 % del área queda a más de 3 cm, sin picos. El json le apaga el
#    nivel cercano a estas copias.
import bmesh, math

def mallas():
 return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]

def tam(o):
 P=np.array([list(v.co) for v in o.data.vertices])
 return (P.max(0)-P.min(0)).max()

for o in mallas():
 if '_Interior_0' in o.name.split('|')[0] and tam(o)<0.4:
  bpy.data.objects.remove(o)

def unir_y_soldar(lista,dist=0.0008):
 for x in bpy.context.view_layer.objects:x.select_set(False)
 for x in lista:x.select_set(True)
 bpy.context.view_layer.objects.active=lista[0]
 if len(lista)>1:bpy.ops.object.join()
 o=lista[0]
 b=bmesh.new();b.from_mesh(o.data);bmesh.ops.remove_doubles(b,verts=b.verts,dist=dist);b.to_mesh(o.data);b.free();o.data.update()
 return o

unir_y_soldar([o for o in mallas() if 'Pearl_Ablaze_Red' in o.name])

def copia_lejos(lista,nombre,meta):
 copias=[]
 for o in lista:
  c=o.copy();c.data=o.data.copy();bpy.context.scene.collection.objects.link(c);copias.append(c)
 c=unir_y_soldar(copias);c.name=nombre
 activar(c);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
 bpy.ops.mesh.dissolve_limited(angle_limit=math.radians(8));bpy.ops.object.mode_set(mode='OBJECT')
 for _ in range(6):
  n=len(c.data.polygons)
  if n<=meta:break
  m=c.modifiers.new('r','DECIMATE');m.ratio=max(meta/n,0.02);m.use_collapse_triangulate=True
  activar(c);bpy.ops.object.modifier_apply(modifier='r')
  if len(c.data.polygons)>=n*0.97:break
 print('lejos',nombre,len(c.data.polygons))

copia_lejos([o for o in mallas() if 'Pearl_Ablaze_Red' in o.name],'LEJOS_chapa',750)
# Plásticos negros exteriores para lejos. Las juntas (GAPFILL) no se ven de
# lejos y se quedan solo en el nivel cercano.
# Solo las dos piezas grandes: Mesh24 (marcos y pilares) y Mesh43 (bajo del
# bómper); las chicas se estancan en la reducción.
copia_lejos([o for o in mallas() if o.name.startswith(('Mesh24_','Mesh43_'))],'LEJOS_moldura',200)
