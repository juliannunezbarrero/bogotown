# Chevrolet Damas II (malla de own.guest), suplente del Chevrolet N300.
# Coordenadas de la malla: frente en -X, cola en +X, Z arriba, suelo en z=-0.68.
# Los materiales vienen sin nombre útil (material_N); aquí se parten las
# piezas que mezclan cosas distintas.
import bmesh
def mallas():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
def mat(o):return next((s.material.name for s in o.material_slots if s.material),'')

def partir(o,dentro,nombre):
 # Pasa a un objeto nuevo (mismo material) las caras cuyo centro cumple dentro(x,y,z).
 c=o.copy();c.data=o.data.copy();c.name=nombre;bpy.context.scene.collection.objects.link(c)
 for ob,quedar in((o,False),(c,True)):
  b=bmesh.new();b.from_mesh(ob.data)
  borrar=[f for f in b.faces if bool(dentro(*f.calc_center_median()))!=quedar]
  bmesh.ops.delete(b,geom=borrar,context='FACES');b.to_mesh(ob.data);b.free();ob.data.update()
 return c

for o in mallas():
 m=mat(o)
 # El vidrio incluye la tapa transparente de los faros delanteros.
 if m=='material_5':partir(o,lambda x,y,z:x<-3.6 and z<2.0,'tapafaro')
 # El metal oscuro de las ruedas trae también los brazos de los espejos.
 elif m=='material_15':partir(o,lambda x,y,z:z>1.2,'brazoespejo')
 # Reflectores cromados: los de adelante son los faros, los de atrás la cola.
 elif m=='material_13':partir(o,lambda x,y,z:x>0,'colacromo')
