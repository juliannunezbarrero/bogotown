# Toyota Fortuner (AN160): la malla de SketchUp mezcla piezas de las ruedas
# con molduras, bajos e interior en los mismos materiales. Aquí se separan las
# caras que caen dentro de las cuatro ruedas y se renombran "rueda_<objeto>".
# Coordenadas de Blender de la malla original (pulgadas, Z arriba, frente -Y).
import bmesh,os
ruedas=[(x,y) for x in(12.8,70.9) for y in(52.87,152.97)]
zc,radio,medio_ancho=11.0,13.3,6.0
bpy.context.tool_settings.mesh_select_mode=(False,False,True)
for o in [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]:
 mt=next((s.material for s in o.material_slots if s.material),None)
 if mt is None or 'bridgestone' in mt.name:continue
 me=o.data;n=len(me.polygons)
 C=np.empty(n*3);me.polygons.foreach_get('center',C);C=C.reshape(-1,3)
 dentro=np.zeros(n,bool)
 for x,y in ruedas:dentro|=(np.hypot(C[:,1]-y,C[:,2]-zc)<radio)&(np.abs(C[:,0]-x)<medio_ancho)
 if os.environ.get('DEPURAR'):print('ruedas',mt.name,int(dentro.sum()),'de',n)
 if not dentro.any():continue
 if dentro.all():o.name='rueda_'+o.name;continue
 antes=set(bpy.data.objects)
 activar(o);bpy.ops.object.mode_set(mode='EDIT')
 bm=bmesh.from_edit_mesh(me);bm.faces.ensure_lookup_table()
 for v in bm.verts:v.select=False
 for e in bm.edges:e.select=False
 for f in bm.faces:f.select=False
 for f in bm.faces:
  if dentro[f.index]:f.select_set(True)
 bmesh.update_edit_mesh(me)
 bpy.ops.mesh.separate(type='SELECTED');bpy.ops.object.mode_set(mode='OBJECT')
 for nuevo in set(bpy.data.objects)-antes:nuevo.name='rueda_'+o.name
# Interior de la cabina (asientos, tablero) dentro del material gris oscuro:
# va aparte para darle su propio presupuesto de triángulos.
for o in [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons) and not o.name.startswith('rueda_')]:
 mt=next((s.material for s in o.material_slots if s.material),None)
 if mt is None or 'Color_007' not in mt.name:continue
 me=o.data;n=len(me.polygons)
 C=np.empty(n*3);me.polygons.foreach_get('center',C);C=C.reshape(-1,3)
 dentro=(np.abs(C[:,0]-41.9)<22)&(C[:,2]>22)&(C[:,2]<56)&(C[:,1]>62)&(C[:,1]<185)
 if not dentro.any():continue
 antes=set(bpy.data.objects)
 activar(o);bpy.ops.object.mode_set(mode='EDIT')
 bm=bmesh.from_edit_mesh(me);bm.faces.ensure_lookup_table()
 for v in bm.verts:v.select=False
 for e in bm.edges:e.select=False
 for f in bm.faces:f.select=False
 for f in bm.faces:
  if dentro[f.index]:f.select_set(True)
 bmesh.update_edit_mesh(me)
 bpy.ops.mesh.separate(type='SELECTED');bpy.ops.object.mode_set(mode='OBJECT')
 for nuevo in set(bpy.data.objects)-antes:nuevo.name='cabina_'+o.name
