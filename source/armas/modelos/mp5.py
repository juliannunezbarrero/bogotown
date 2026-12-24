# Ajuste del MP5A2 de KaansArsenal (corre dentro de convertir.py).
# Varias piezas chicas traen caras con la normal al revés o son cascarones
# abiertos: tornillería, selector, gatillo y retén (Object_10), la caja interior
# que se ve por la ventana de expulsión y la ranura de la manija (Object_11), la
# mira delantera y el tubo de la manija (Object_9) y la placa de la correa en la
# culata (Object_7). El juego dibuja solo la cara de adelante (el visor dibuja
# las dos y no lo muestra), así que ahí quedarían huecos justo en el costado que
# se ve al apuntar. Se reorientan hacia afuera y, como son cascarones abiertos y
# la reorientación no alcanza, se les agrega la cara de atrás (~1.400 triángulos).
import bmesh
for o in bpy.data.objects:
 if o.type=='MESH' and o.name.split('.')[0] in('Object_7','Object_9','Object_10','Object_11'):
  b=bmesh.new();b.from_mesh(o.data)
  bmesh.ops.recalc_face_normals(b,faces=b.faces)
  nuevo=bmesh.ops.duplicate(b,geom=list(b.verts)+list(b.edges)+list(b.faces))['geom']
  bmesh.ops.reverse_faces(b,faces=[f for f in nuevo if isinstance(f,bmesh.types.BMFace)])
  b.to_mesh(o.data);b.free();o.data.update()
