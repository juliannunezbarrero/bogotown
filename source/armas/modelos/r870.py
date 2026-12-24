# Ajuste de la Remington 870: la malla viene en un solo objeto y un solo
# material. Se separan por islas (trozos sueltos) la culata con su cantonera
# y la corredera (guardamano) de polímero, que pasan a llamarse "polimero";
# el resto (cajón, cañón, tubo, miras, riel, guardamonte) queda como metal.
# Coordenadas de la malla importada: cañón hacia +X, arriba +Z, ancho en Y.
import bmesh
o=[x for x in bpy.data.objects if x.type=='MESH' and len(x.data.polygons)][0]
b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table()
visto=set();elegidas=[]
for f in b.faces:
 if f.index in visto:continue
 pila=[f];isla=[];visto.add(f.index)
 while pila:
  g=pila.pop();isla.append(g)
  for e in g.edges:
   for h in e.link_faces:
    if h.index not in visto:visto.add(h.index);pila.append(h)
 P=np.array([tuple(v.co) for g in isla for v in g.verts]);mn,mx=P.min(0),P.max(0)
 culata=mx[0]<=-0.18                                  # todo lo que está detrás del cajón
 corredera=mn[0]>=0.155 and mx[0]<=0.362 and np.abs(P[:,1]).max()>=0.0175  # el tubo del cargador mide ±0,016
 if culata or corredera:elegidas+=[g.index for g in isla]
for f in b.faces:f.select=False
for i in elegidas:b.faces[i].select=True
b.to_mesh(o.data);b.free()
activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.separate(type='SELECTED');bpy.ops.object.mode_set(mode='OBJECT')
nuevo=[x for x in bpy.data.objects if x.type=='MESH' and x is not o and len(x.data.polygons)][0]
nuevo.name='polimero';o.name='metal'
