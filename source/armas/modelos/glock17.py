# Glock 17 de MarkkuK: un solo objeto con una sola textura. Coordenadas en las
# unidades de la malla (cañón hacia -X, arriba +Z, ~9,2 mm por unidad).
#  1. Aplana la fila de costillas que el autor puso encima de la corredera,
#     detrás de la ventana (x 0,5 a 6): la Glock de fábrica tiene el lomo liso.
#  2. Mete la punta de la guía del resorte, que salía 2 mm por delante de la
#     corredera, hasta 1 mm detrás de la cara de la corredera, como en la Glock real, y así la
#     boca (marca amarilla) cae en el eje del cañón y no debajo.
#  3. Parte la malla en corredera (metal: lo que queda por encima del riel del
#     armazón, z > 13,23) y armazón (mate: polímero).
import bmesh
for o in list(bpy.data.objects):
 if o.type!='MESH' or 'g17Pistol' not in o.name:continue
 o.name='Armazon'
 b=bmesh.new();b.from_mesh(o.data)
 for v in b.verts:
  x,y,z=v.co
  if .5<x<5.98 and z>15.64:v.co.z=15.63
  if x<-12.15 and z<13.6:v.co.x+=.36
 for f in b.faces:f.select_set(f.calc_center_median().z>13.23)
 b.to_mesh(o.data);b.free()
 activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.separate(type='SELECTED');bpy.ops.object.mode_set(mode='OBJECT')
 for x in bpy.data.objects:
  if x.name.startswith('Armazon.'):x.name='Corredera'
