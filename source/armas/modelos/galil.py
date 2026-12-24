# Ajuste del Galil ACE 23 (ahmetztrk).
# 1. La malla viene triangulada y muy densa en piezas planas (cajón, riel,
#    tapa): antes del colapso del conversor se disuelven las caras coplanares
#    (decimado planar de 1°), que deja lo plano limpio con menos triángulos.
# 2. El cañón y la bocacha vienen en un solo objeto, y la bocacha se lleva
#    1.200 de sus 1.750 triángulos: al reducirlos juntos el tubo del cañón se
#    llenaba de púas. Se separa la bocacha (y < -0,87 en la malla importada)
#    en su propio objeto, "bocacha", para darle su propia meta.
import math,bmesh
for o in [x for x in bpy.data.objects if x.type=='MESH' and len(x.data.polygons)]:
 if len(o.data.polygons)<40:continue
 m=o.modifiers.new('plano','DECIMATE');m.decimate_type='DISSOLVE'
 m.angle_limit=math.radians(1.0);m.delimit={'MATERIAL'}
 activar(o);bpy.ops.object.modifier_apply(modifier='plano')
 t=o.modifiers.new('tri','TRIANGULATE');bpy.ops.object.modifier_apply(modifier='tri')
o=bpy.data.objects['defaultMaterial.015']
b=bmesh.new();b.from_mesh(o.data)
for f in b.faces:f.select_set(f.calc_center_median().y<-0.87)
b.to_mesh(o.data);b.free()
activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.separate(type='SELECTED');bpy.ops.object.mode_set(mode='OBJECT')
nueva=[x for x in bpy.context.selected_objects if x is not o][0];nueva.name='bocacha'
print('bocacha',len(nueva.data.polygons),'cañón',len(o.data.polygons))
