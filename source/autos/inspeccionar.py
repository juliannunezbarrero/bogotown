# Lista objetos, materiales, triángulos y medidas de una malla antes de
# convertirla. Uso: blender -b --python source/autos/inspeccionar.py -- <archivo>
import bpy,sys,collections
from mathutils import Vector
ruta=sys.argv[sys.argv.index('--')+1]
bpy.ops.wm.read_factory_settings(use_empty=True)
ext=ruta.rsplit('.',1)[-1].lower()
if ext in('glb','gltf'):bpy.ops.import_scene.gltf(filepath=ruta)
elif ext=='fbx':bpy.ops.import_scene.fbx(filepath=ruta)
elif ext=='obj':bpy.ops.wm.obj_import(filepath=ruta)
else:bpy.ops.wm.open_mainfile(filepath=ruta)
lo,hi=Vector((1e9,)*3),Vector((-1e9,)*3)
por_material=collections.Counter();color={}
print('OBJETOS (nombre | triángulos | materiales | caja en metros)')
for o in bpy.data.objects:
 if o.type!='MESH':continue
 m=o.data;m.calc_loop_triangles()
 pts=[o.matrix_world@v.co for v in m.vertices]
 if not pts:continue
 a=Vector((min(p.x for p in pts),min(p.y for p in pts),min(p.z for p in pts)))
 b=Vector((max(p.x for p in pts),max(p.y for p in pts),max(p.z for p in pts)))
 for i in range(3):lo[i]=min(lo[i],a[i]);hi[i]=max(hi[i],b[i])
 nombres=[s.material.name if s.material else '-' for s in o.material_slots] or ['-']
 for t in m.loop_triangles:por_material[nombres[min(t.material_index,len(nombres)-1)]]+=1
 print(f' {o.name[:38]:38} {len(m.loop_triangles):7} {",".join(nombres)[:60]:60} {tuple(round(x,2) for x in a)} {tuple(round(x,2) for x in b)}')
for mt in bpy.data.materials:
 bsdf=mt.node_tree.nodes.get('Principled BSDF') if mt.use_nodes and mt.node_tree else None
 if bsdf:
  e=bsdf.inputs['Base Color'];color[mt.name]=(tuple(round(x,3) for x in e.default_value[:3]),'textura' if e.is_linked else '',round(bsdf.inputs['Alpha'].default_value,2),round(bsdf.inputs['Metallic'].default_value,2))
print('MATERIALES (nombre | triángulos | color base, textura, alfa, metal)')
for n,c in por_material.most_common():print(f' {n[:40]:40} {c:7} {color.get(n)}')
print('TOTAL triángulos',sum(por_material.values()),'| caja',tuple(round(x,3) for x in lo),tuple(round(x,3) for x in hi),'| tamaño',tuple(round(x,3) for x in hi-lo))
