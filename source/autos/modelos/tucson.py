# Ajuste del Hyundai Tucson TL (2015-2020, razor24). Coordenadas de la malla en
# centímetros: Z arriba, frente hacia -Y (y=-227), cola en y=226, centro del
# ancho en x=0.
import bmesh
def mallas():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
def mat(o):return next((s.material.name for s in o.material_slots if s.material),'')

def partir(o,dentro,nombre):
 # Pasa a un objeto nuevo con material propio las caras cuyo centro cumple dentro(x,y,z).
 c=o.copy();c.data=o.data.copy();c.name=nombre;bpy.context.scene.collection.objects.link(c)
 for ob,quedar in((o,False),(c,True)):
  b=bmesh.new();b.from_mesh(ob.data)
  borrar=[f for f in b.faces if bool(dentro(*f.calc_center_median()))!=quedar]
  bmesh.ops.delete(b,geom=borrar,context='FACES');b.to_mesh(ob.data);b.free();ob.data.update()
 m=o.active_material.copy();m.name=nombre;c.data.materials.clear();c.data.materials.append(m)
 return c

# La malla sale 2 % angosta frente a la ficha (1.81 m contra 1.85 sin espejos
# una vez escalada al largo real): se ensancha en X.
for o in mallas():o.data.transform(Matrix.Diagonal((1.022,1,1,1)))

for o in mallas():
 if 'exterior_chrome' in o.name and mat(o)=='chrome':
  # Emblemas de Hyundai (óvalo y H inclinada en relieve): adelante en la
  # parrilla (18 x 10 cm) y atrás en el portón (14 x 8 cm). Regla propia para
  # no reducirlos con el resto del cromo.
  partir(o,lambda x,y,z:(abs(x)<10 and y<-220 and 74<z<87) or (abs(x)<7.5 and y>223.5 and 104<z<116),'emblema')
