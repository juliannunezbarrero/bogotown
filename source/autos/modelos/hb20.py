# Ajuste del Hyundai HB20 (primera generación, hatch 2012-2015, Nieve5677).
# Coordenadas de la malla: Z arriba, frente hacia -Y (y=-3.02), cola en
# y=0.92, centro del ancho en x=0.07. La malla trae de sobra un montón de
# llantas de un "Honda Civic" regadas lejos del carro (se omiten en el json).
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

def caja(x0,x1,y0,y1,z0,z1):return lambda x,y,z:x0<=x<=x1 and y0<=y<=y1 and z0<=z<=z1
for o in mallas():
 m=mat(o)
 if m.endswith('_Cromado') and o.name.startswith('Object_13'):
  # Emblemas de Hyundai (óvalo y H inclinada en relieve) delante, en la
  # parrilla, y detrás, en la tapa del baúl. Pieza aparte para no reducirlos
  # junto con el resto del cromo.
  partir(o,lambda x,y,z:caja(-0.02,0.16,-3.0,-2.92,0.36,0.45)(x,y,z) or caja(-0.02,0.16,0.83,0.88,0.61,0.71)(x,y,z),'emblema')
 elif m.endswith('_Refletor'):
  # Reflectores de los faros delanteros y antiniebla: luz. Los de atrás quedan
  # dentro de los stops.
  partir(o,lambda x,y,z:y<-1.5,'refletor_del')
 elif m.endswith('_Vidros') and o.name.startswith('Object_43'):
  # Las tapas transparentes de faros y antiniebla vienen con los vidrios.
  partir(o,lambda x,y,z:y<-2.25 and z<0.95,'tapa_faro')

# El emblema viene en triángulos con vértices repetidos: sin soldarlos, la
# reducción no baja de la mitad.
for o in mallas():
 if o.name=='emblema':
  b=bmesh.new();b.from_mesh(o.data);bmesh.ops.remove_doubles(b,verts=b.verts,dist=0.0005);b.to_mesh(o.data);b.free();o.data.update()

# Llantas: las originales traen el labrado y las letras del costado (81 mil
# triángulos) y la reducción no baja de 4.600. Se cambian por llantas lisas de
# revolución con la misma caja (radio 0.31, ancho 0.23 de la malla).
import math
ruedas={}
for o in [o for o in mallas() if mat(o)=='00_-_HB20_-_2015_-_Pneu']:
 P=np.array([v.co[:] for v in o.data.vertices])
 k=(P[:,0].mean()>0.07,P[:,1].mean()>-1)
 a=ruedas.setdefault(k,[P.min(0),P.max(0)]);a[0]=np.minimum(a[0],P.min(0));a[1]=np.maximum(a[1],P.max(0))
 bpy.data.objects.remove(o)
mt=bpy.data.materials.get('00_-_HB20_-_2015_-_Pneu')
for (der,tra),(mn,mx) in ruedas.items():
 cx,cy,cz=(mn+mx)/2;R=(mx[2]-mn[2])/2;W=mx[0]-mn[0];s=1 if der else -1
 # (d hacia afuera, radio): flanco interno, banda y flanco externo hasta el rin.
 perfil=[(-.5*W,.74*R),(-.5*W,.86*R),(-.44*W,.96*R),(-.34*W,R),(.34*W,R),(.44*W,.96*R),(.5*W,.86*R),(.46*W,.74*R)]
 me=bpy.data.meshes.new('llanta');b=bmesh.new();lados=26;an=[]
 for d,r in perfil:
  an.append([b.verts.new((cx+s*d,cy+r*math.cos(2*math.pi*i/lados),cz+r*math.sin(2*math.pi*i/lados))) for i in range(lados)])
 for a0,a1 in zip(an,an[1:]):
  for i in range(lados):
   j=(i+1)%lados;q=[a0[i],a0[j],a1[j],a1[i]]
   if s>0:q.reverse()
   b.faces.new(q)
 b.to_mesh(me);b.free()
 o=bpy.data.objects.new('llanta_'+('d' if der else 'i')+('t' if tra else 'd'),me);o.data.materials.append(mt)
 bpy.context.scene.collection.objects.link(o)
