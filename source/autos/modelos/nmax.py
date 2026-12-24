# Honda PCX (DevanirGrau, CC BY 4.0) como reemplazo de la Yamaha NMAX 155.
# Malla en metros, Z arriba, frente hacia +X, sin conductor, vertical y con la
# dirección recta. Ejes: delantero x=0.715, trasero x=-0.575, centro de rueda
# z=0.255 (radio 0.255).
import bmesh,math

# 1. Tornillos, remaches y piezas diminutas: no se ven y frenan la reducción.
#    14 es el vidrio de los espejos (caras sueltas: se queda la carcasa negra) y
#    88 una pieza interna bajo el asiento (21 mil triángulos, no se ve).
chicos=[14,88,161,163,165,167,169,29,31,37,39,41,43,75,77,79,93,67,65,147,148,91,71,73,81]
for n in chicos:
 o=bpy.data.objects.get('Object_%d'%n)
 if o:bpy.data.objects.remove(o)

# 2. Islas diminutas (menos de 1,5 cm): tornillos y detalles que la reducción no
#    puede colapsar y que se quedan con cientos de triángulos. Los espejos
#    (12) y el manubrio (20) quedan enteros.
for o in [o for o in bpy.data.objects if o.type=='MESH']:
 if o.name in('Object_100','Object_212','Object_96','Object_208','Object_12','Object_20'):continue
 b=bmesh.new();b.from_mesh(o.data);b.verts.ensure_lookup_table()
 visto=set();borrar=[]
 for v in b.verts:
  if v in visto:continue
  pila=[v];grupo=[];visto.add(v)
  while pila:
   x=pila.pop();grupo.append(x)
   for e in x.link_edges:
    y=e.other_vert(x)
    if y not in visto:visto.add(y);pila.append(y)
  co=np.array([g.co[:] for g in grupo])
  if np.linalg.norm(co.max(0)-co.min(0))<0.015:borrar+=grupo
 if borrar:
  bmesh.ops.delete(b,geom=borrar,context='VERTS');b.to_mesh(o.data);o.data.update()
 b.free()

# 3. Discos de freno: vienen en cientos de trozos sueltos (perforados). Se
#    cambian por un anillo plano de 14 lados del mismo tamaño y en su sitio.
def disco(nombre,cx,cy,cz,r0=0.042,r1=0.105,lados=14,grosor=0.004):
 me=bpy.data.meshes.new(nombre);b=bmesh.new()
 anillos=[]
 for dy in(-grosor/2,grosor/2):
  for r in(r0,r1):
   anillos.append([b.verts.new((cx+r*math.cos(2*math.pi*i/lados),cy+dy,cz+r*math.sin(2*math.pi*i/lados))) for i in range(lados)])
 a0,a1,b0,b1=anillos
 for i in range(lados):
  j=(i+1)%lados
  b.faces.new((a0[i],a1[i],a1[j],a0[j]));b.faces.new((b0[j],b1[j],b1[i],b0[i]))
  b.faces.new((a1[i],b1[i],b1[j],a1[j]));b.faces.new((a0[j],b0[j],b0[i],a0[i]))
 b.normal_update();bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(me);b.free()
 ob=bpy.data.objects.new(nombre,me);bpy.context.scene.collection.objects.link(ob)
 me.materials.append(bpy.data.materials['disco_de_freio'])
for n in(98,210):
 o=bpy.data.objects.get('Object_%d'%n)
 if o:bpy.data.objects.remove(o)
disco('nmax_disco_del',0.715,0.04,0.255)
disco('nmax_disco_tras',-0.575,-0.05,0.255)

# 4. Cascos para el nivel lejano. La pintura viene en láminas delgadas que la
#    reducción a 200 triángulos deja en jirones; aquí se copian las piezas, se
#    les da grosor, se funden en un volumen cerrado (remallado por vóxeles) y
#    ese volumen es el que se reduce. Solo van al nivel lejano.
def casco(nombre,numeros,voxel=0.014,grosor=0.02):
 copias=[]
 for n in numeros:
  o=bpy.data.objects.get('Object_%d'%n)
  if not o:continue
  c=o.copy();c.data=o.data.copy();bpy.context.scene.collection.objects.link(c);copias.append(c)
 for x in bpy.context.view_layer.objects:x.select_set(False)
 for c in copias:c.select_set(True)
 bpy.context.view_layer.objects.active=copias[0];bpy.ops.object.join()
 ob=bpy.context.view_layer.objects.active;ob.name=nombre
 m=ob.modifiers.new('g','SOLIDIFY');m.thickness=grosor;m.offset=0
 activar(ob);bpy.ops.object.modifier_apply(modifier='g')
 m=ob.modifiers.new('v','REMESH');m.mode='VOXEL';m.voxel_size=voxel
 activar(ob);bpy.ops.object.modifier_apply(modifier='v')
 mt=bpy.data.materials.new(nombre);ob.data.materials.clear();ob.data.materials.append(mt)
# Pintura: escudo, costados, piso, cola, guardabarros delantero.
casco('nmax_lejos_chapa',[142,156,173,176,180,183,51])
# Asiento, paneles interiores y bajos oscuros.
casco('nmax_lejos_oscuro',[9,195,136,154,182,191,10,177,55])
# Motor y transmisión a la izquierda, carcasa gris a la derecha.
casco('nmax_lejos_motor',[86,16,28,159])
