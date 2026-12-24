# Ajuste de la moto de trabajo (malla "125cc Naked Motorcycle", basada en una
# Yamaha YBR 125, en lugar de la Bajaj Boxer CT100).
# Unidades de la malla: ~0,124 mm por unidad; Z arriba, frente en -Y; +X es la
# izquierda de la moto. La rotación de 4,08° (en boxer.json) ya está aplicada:
# deja las dos ruedas en el suelo (la malla venía con la nariz levantada).
# Las reglas de boxer.json ya quitan el gato central, su resorte y la placa
# verde original.
#
# Nivel lejano: reducir el motor, la horquilla o el asiento a pocas decenas de
# triángulos los deja en astillas. En su lugar se arman cascos convexos
# sencillos (objetos "lejos_*") que solo entran al nivel lejano.
import bmesh

def casco(nombres, nuevo, cond=None):
 # Casco convexo de los vértices (opcionalmente filtrados) de varios objetos.
 pts = []
 for n in nombres:
  o = bpy.data.objects[n]
  pts += [o.matrix_world @ v.co for v in o.data.vertices if cond is None or cond(o.matrix_world @ v.co)]
 b = bmesh.new()
 for p in pts: b.verts.new(p)
 bmesh.ops.convex_hull(b, input=b.verts)
 # Quita vértices sueltos que no quedaron en el casco.
 bmesh.ops.delete(b, geom=[v for v in b.verts if not v.link_faces], context='VERTS')
 me = bpy.data.meshes.new(nuevo); b.to_mesh(me); b.free()
 me.materials.append(bpy.data.objects[nombres[0]].material_slots[0].material)
 o = bpy.data.objects.new(nuevo, me); bpy.context.scene.collection.objects.link(o)
 return o

d = lambda n: 'defaultMaterial.%03d' % n

# El guardabarros trasero (aleta negra que baja detrás de la rueda) termina en
# punta a 0,50 m del suelo, detrás y debajo de donde va la placa del juego, y
# la atravesaba. Se recorta a ~0,55 m (z 4800 en unidades de la malla, con el
# suelo en z ~317) para que la placa tape su extremo.
o = bpy.data.objects[d(122)]
b = bmesh.new(); b.from_mesh(o.data)
bmesh.ops.bisect_plane(b, geom=b.verts[:] + b.edges[:] + b.faces[:], plane_co=(0, 0, 4800), plane_no=(0, 0, -1), clear_outer=True)
b.to_mesh(o.data); b.free()
casco([d(134), d(136), d(42)], 'lejos_motor')
casco([d(140)], 'lejos_asiento')
casco([d(150)], 'lejos_barra_der', lambda p: p.x < 0)
casco([d(150)], 'lejos_barra_izq', lambda p: p.x > 0)
casco([d(106)], 'lejos_mofle', lambda p: p.y > 2000)
casco([d(109), d(127)], 'lejos_tijera')
casco([d(102)], 'lejos_manubrio')
casco([d(116), d(117), d(119)], 'lejos_parrilla')
