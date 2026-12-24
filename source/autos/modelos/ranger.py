# Ford Ranger Next-Gen 2023 Sport (Asadawut.Kaewma). Coordenadas en metros de
# la malla: frente en -Y (y=-2.43), cola en +Y (y=2.87), Z arriba, eje en x=0.
# El timón ya está a la izquierda (+X), no hace falta espejar.
import bmesh,math
from mathutils import Matrix,Vector
def mallas():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
def mat(o):return next((s.material.name for s in o.material_slots if s.material),'')
def partir(o,dentro,nombre):
 # Pasa a un objeto nuevo (mismo material) las caras cuyo centro cumple dentro(x,y,z).
 b=bmesh.new();b.from_mesh(o.data)
 if not any(dentro(*f.calc_center_median()) for f in b.faces):b.free();return None
 b.free()
 c=o.copy();c.data=o.data.copy();c.name=nombre;bpy.context.scene.collection.objects.link(c)
 for ob,quedar in((o,False),(c,True)):
  b=bmesh.new();b.from_mesh(ob.data)
  borrar=[f for f in b.faces if bool(dentro(*f.calc_center_median()))!=quedar]
  bmesh.ops.delete(b,geom=borrar,context='FACES');b.to_mesh(ob.data);b.free();ob.data.update()
 return c

# 1. La antena de varilla (1 cm de grueso) se quita: no se ve en el juego y
#    falsea la altura medida.
for o in mallas():
 if o.name=='Object_20':partir(o,lambda x,y,z:abs(x)<0.04 and z>1.7,'antena')
for o in [o for o in mallas() if o.name=='antena']:bpy.data.objects.remove(o)

# 2. Ruedas. Rin, cara maquinada, llanta, disco, tuercas y bujes vienen en
#    objetos que mezclan las cuatro ruedas, la de repuesto (bajo el platón) y
#    partes de los faros. Se separa lo que cae en el cilindro de cada rueda.
ruedas=[(0.78,-1.515),(-0.78,-1.515),(0.78,1.635),(-0.78,1.635)]
de_rueda={'black_rim','Material__34','tyre','disc','chrome'}
for o in list(mallas()):
 if mat(o) not in de_rueda:continue
 for i,(cx,cy) in enumerate(ruedas):
  partir(o,lambda x,y,z,cx=cx,cy=cy:x*cx>0 and abs(x)>0.5 and abs(y-cy)<0.45 and z<0.82,'rueda%d_%s'%(i,mat(o)))

# 3. Las ruedas delanteras vienen giradas (dirección a ~20°). Se enderezan
#    sobre el eje vertical que pasa por el centro del rin.
for i in(0,1):
 partes=[o for o in mallas() if o.name.startswith('rueda%d_'%i)]
 rin=max((o for o in partes if mat(o)=='black_rim'),key=lambda o:len(o.data.vertices))
 P=np.array([v.co[:] for v in rin.data.vertices])
 c=(P.min(0)+P.max(0))/2
 w,V=np.linalg.eigh(np.cov((P-P.mean(0)).T))
 a=V[:,0]                       # eje de la rueda: dirección de menor varianza
 ang=math.atan2(a[1],a[0])
 if ang>math.pi/2:ang-=math.pi
 if ang<-math.pi/2:ang+=math.pi
 print('rueda',i,'giro',round(math.degrees(ang),1),'centro',np.round(c,3))
 T=Matrix.Translation((c[0],c[1],0))@Matrix.Rotation(-ang,4,'Z')@Matrix.Translation((-c[0],-c[1],0))
 for o in partes:o.data.transform(T)

# 4. La malla sale baja frente a la ficha (techo a 1,775 m contra 1,884 m
#    reales, una vez escalada al largo). Se estira en altura todo lo que está
#    por encima del eje de las ruedas (z=0.39); ruedas y bajos quedan igual.
z0=0.39;s=1.079
for o in mallas():
 if o.name.startswith('rueda'):continue
 for v in o.data.vertices:
  if v.co.z>z0:v.co.z=z0+(v.co.z-z0)*s
 o.data.update()
def Z(z):return z0+(z-z0)*s if z>z0 else z

# 5. Emblemas. El óvalo azul (Material__29) es su propia pieza; el letrero
#    "Ford" y el aro cromados se separan del cromo general para no reducirlos.
#    Del cromo trasero sale además la reversa (bloque claro del stop).
for o in list(mallas()):
 if o.name=='Object_34':
  partir(o,lambda x,y,z:abs(x)<0.13 and y<-2.39 and Z(0.89)<z<Z(1.03),'emblema_del')
  partir(o,lambda x,y,z:abs(x)>0.9,'direccional')
 elif o.name=='Object_38':
  partir(o,lambda x,y,z:abs(x)<0.13 and y>2.78 and Z(0.97)<z<Z(1.11),'emblema_tras')
  # Los bloques rojos del stop (abajo y en el costado) son mallas de LED de
  # 19 mil triángulos cada una (redglass) que no se dejan reducir; se omiten y
  # su sitio lo toma el cromo de detrás, pintado de rojo. Lo que queda del
  # cromo trasero (bloques claros de arriba y del medio) es la reversa.
  partir(o,lambda x,y,z:y>2.5 and (z<Z(0.955) or abs(x)>0.80),'stop_cromo')
