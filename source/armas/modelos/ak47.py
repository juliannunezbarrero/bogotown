# AK-47 de rivetech: toda la malla usa un solo material con un atlas donde
# conviven la madera (culata, guardamanos, empuñadura) y el acero. Se parte
# cada objeto por el color del atlas en el centro UV de cada cara: las caras
# rojizas pasan a un objeto "...madera" que la regla manda a "mate".
import bmesh,re
from mathutils import Vector
im=bpy.data.images['Image_0'];w,h=im.size
px=np.empty(w*h*4,dtype=np.float32);im.pixels.foreach_get(px);px=px.reshape(h,w,4)[:,:,:3]
def es_madera(c):return c[0]>0.12 and c[0]>1.6*c[2] and c[0]>1.3*c[1]
for o in [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]:
 if re.search('Cartridge|Shell',o.name):continue
 b=bmesh.new();b.from_mesh(o.data);uv=b.loops.layers.uv.active
 n=0;sel=[]
 for f in b.faces:
  u=sum((l[uv].uv for l in f.loops),start=Vector((0,0)))/len(f.loops)
  c=px[min(int((u[1]%1)*h),h-1),min(int((u[0]%1)*w),w-1)]
  m=bool(es_madera(c));n+=m;sel.append(m)
 for v in b.verts:v.select=False
 for e in b.edges:e.select=False
 for f,m in zip(b.faces,sel):f.select=False
 for f,m in zip(b.faces,sel):
  if m:f.select_set(True)
 b.to_mesh(o.data);b.free()
 if n==0:continue
 activar(o);bpy.context.tool_settings.mesh_select_mode=(False,False,True);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.separate(type='SELECTED');bpy.ops.object.mode_set(mode='OBJECT')
 nuevo=[x for x in bpy.context.selected_objects if x is not o][0];nuevo.name=o.name+' madera'
 print('madera',o.name,n,'caras')
