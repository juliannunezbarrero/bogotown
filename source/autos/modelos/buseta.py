# Ajuste de buseta: buseta zonal del SITP de 40 pasajeros sobre la malla
# "Busscar Micruss" de nokillnando (CC BY). Coordenadas de la malla, ya en
# mundo: Z arriba, frente hacia -Y (y=-11.50), cola y=13.50, derecha del bus
# en -X (puertas), timón a la izquierda (+X). Unas 2.874 unidades por metro
# con largo 8.7 m. Suelo en z=-2.95, piso del salón en z≈-0.20.
#  1. Se quita el aire acondicionado del techo: las busetas de Bogotá no lo llevan.
#  2. La carrocería trae la banda negra de las ventanas pintada en la
#     textura: cada cara se clasifica por el color de la textura (chapa o negro).
#  3. Luces por color de textura: blanco adelante, rojo, ámbar y reversa atrás.
#  4. Asientos a cajas; se quitan portaequipajes y patas; pasamanos amarillos.
#  5. Puertas del costado derecho: se marca la delantera (ya existe, detrás del
#     eje delantero) y se agrega la trasera, detrás del eje trasero, como las
#     busetas Micruss del SITP (foto Z90-2030 y plano del manual SITP 2013, p. 120).
#  6. Franja reflectiva amarilla de 10 cm a 4 mm de la lámina en ambos costados.
import bmesh,math
from mathutils import Vector
from mathutils.bvhtree import BVHTree
U=25.004/cfg['largo']               # unidades de malla por metro
def mallas():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
def mat(o):return next((s.material.name for s in o.material_slots if s.material),'')
def centros(o):
 n=len(o.data.polygons);C=np.empty(n*3);o.data.polygons.foreach_get('center',C);return C.reshape(-1,3)
def borrar_caras(o,quitar):
 if not quitar.any():return
 b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table()
 bmesh.ops.delete(b,geom=[b.faces[i] for i in np.nonzero(quitar)[0]],context='FACES')
 b.to_mesh(o.data);b.free();o.data.update()
def partir(o,etiquetas):
 # Un objeto nuevo por etiqueta, con las caras de esa etiqueta; el original se borra.
 etiquetas=np.asarray(etiquetas)
 for e in sorted(set(etiquetas.tolist())):
  c=o.copy();c.data=o.data.copy();c.name=e+'_'+o.name;bpy.context.scene.collection.objects.link(c)
  borrar_caras(c,etiquetas!=e)
 bpy.data.objects.remove(o)
def islas(o):
 b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table()
 isla=np.full(len(b.faces),-1);k=0
 for f in b.faces:
  if isla[f.index]>=0:continue
  pila=[f];isla[f.index]=k
  while pila:
   g=pila.pop()
   for e_ in g.edges:
    for h in e_.link_faces:
     if isla[h.index]<0:isla[h.index]=k;pila.append(h)
  k+=1
 b.free();return isla,k
def imagen(o):
 m=next(s.material for s in o.material_slots if s.material)
 return m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].links[0].from_node.image
def muestras(o):
 # Color medio de la textura en las esquinas y el centro de cada cara.
 img=imagen(o);w,h=img.size;px=np.empty(w*h*4,dtype=np.float32);img.pixels.foreach_get(px);px=px.reshape(h,w,4)[:,:,:3]
 me=o.data;uv=np.empty(len(me.loops)*2);me.uv_layers.active.data.foreach_get('uv',uv);uv=uv.reshape(-1,2)%1
 out=np.zeros((len(me.polygons),3))
 for p in me.polygons:
  Q=uv[list(p.loop_indices)];Q=np.vstack([Q,Q.mean(0)])
  out[p.index]=px[np.minimum((Q[:,1]*h).astype(int),h-1),np.minimum((Q[:,0]*w).astype(int),w-1)].mean(0)
 return out
def material_nuevo(n,rgb):
 mt=bpy.data.materials.get(n) or bpy.data.materials.new(n)
 mt.use_nodes=True;mt.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*rgb,1)
 return mt

# 1-4. Clasificación por objeto (y por cara donde hace falta).
for o in mallas():
 m=mat(o);C=centros(o);n=len(C);isla,k=islas(o)
 bajo=np.array([C[isla==i,2].min() for i in range(k)])
 pod=bajo[isla]>5.0                       # aire acondicionado del techo y su base
 if m=='Body':
  lum=muestras(o).mean(1)
  e=np.where(lum<0.25,'negro','chapa')
  # Rejilla baja del frente: negra, como en las Micruss del SITP.
  rejilla=(C[:,1]<-10.5)&(np.abs(C[:,0])<2.25)&(C[:,2]>-2.2)&(C[:,2]<-1.25)
  e=np.where(rejilla,'negro',e)
 elif m in('Details','BlackStuff'):
  e=np.full(n,'negro')
  if o.name.startswith('Suspension'):e=np.full(n,'bajos')
 elif m=='Mirror':e=np.full(n,'espejo')
 elif m=='Windows':e=np.full(n,'vidrio')
 elif m=='InteriorWindow':e=np.full(n,'vidrio')
 elif m=='Interior':e=np.full(n,'interior')
 elif m in('TireFront','TireBack'):e=np.full(n,'llanta')
 elif m in('RimFront','RimBack'):e=np.full(n,'rin')
 elif m=='Lights':
  col=muestras(o);r,g,b_=col[:,0],col[:,1],col[:,2]
  rojo=(r>0.45)&(g<0.25);ambar=(r>0.6)&(g>=0.25)&(g<0.7)&(b_<0.35)
  atras=C[:,1]>12
  e=np.where(rojo,'colastop',np.where(ambar,np.where(atras,'coladireccional','direccional'),np.where(atras,'colareversa','faro')))
 elif m in('Seats','SeatPlastic'):e=np.full(n,'asiento')
 elif m in('SeatMetal','InteriorRacks'):e=np.full(n,'quitar')
 else:
  print('sin pieza',o.name,m,n);e=np.full(n,'quitar')
 e=np.where(pod,'quitar',e)
 partir(o,e)
for o in mallas():
 if o.name.startswith('quitar_'):bpy.data.objects.remove(o)

# Asientos: cada pieza suelta (cojín, espaldar) pasa a su caja: 12 triángulos.
cajas=[]
for o in [o for o in mallas() if o.name.startswith('asiento_')]:
 isla,k=islas(o);P=np.array([v.co[:] for v in o.data.vertices])
 fv=[list(p.vertices) for p in o.data.polygons]
 for i in range(k):
  vs=sorted({v for c in np.nonzero(isla==i)[0] for v in fv[c]})
  lo,hi=P[vs].min(0),P[vs].max(0)
  if (hi-lo).max()>0.15:cajas.append((lo,hi,mat(o)))
 bpy.data.objects.remove(o)
def caja(b,lo,hi):
 v=[b.verts.new((x,y,z)) for x in(lo[0],hi[0]) for y in(lo[1],hi[1]) for z in(lo[2],hi[2])]
 for f in((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)):b.faces.new([v[i] for i in f])
for nombre,mts,rgb in(('asiento_cojin',('Seats',),(0.05,0.09,0.20)),('asiento_espaldar',('SeatPlastic',),(0.10,0.16,0.30))):
 me=bpy.data.meshes.new(nombre);b=bmesh.new()
 for lo,hi,m in cajas:
  if m in mts:caja(b,lo,hi)
 bmesh.ops.recalc_face_normals(b,faces=b.faces);b.loops.layers.uv.new('UVMap');b.to_mesh(me);b.free()
 ob=bpy.data.objects.new(nombre,me);me.materials.append(material_nuevo(nombre,rgb));bpy.context.scene.collection.objects.link(ob)
print('asientos',len(cajas))

# 5-6. Calcos sobre la lámina: rectángulos (y, z) que siguen el costado.
lamina=[o for o in mallas() if o.name.startswith(('chapa_','negro_'))]
V=[];F=[]
for o in lamina:
 base=len(V);V+=[v.co.copy() for v in o.data.vertices];F+=[[base+i for i in p.vertices] for p in o.data.polygons]
arbol=BVHTree.FromPolygons(V,F)
def costado(lado,y,z):
 # x de la lámina en (y, z) vista desde afuera; lado -1 es la derecha del bus.
 # Solo cuenta la lámina de ese costado: por las ventanas el rayo pasaría
 # hasta la pared del otro lado.
 h=arbol.ray_cast(Vector((lado*10,y,z)),Vector((-lado,0,0)),20)[0]
 return h.x if h is not None and h.x*lado>3.0 else None
piezas={}
def calco(nombre,rgb,lado,y0,y1,z0,z1,sep,ny=2,nz=2):
 # Rejilla de ny×nz celdas pegada a la lámina, sep metros hacia afuera.
 if nombre not in piezas:
  me=bpy.data.meshes.new(nombre);piezas[nombre]=[bmesh.new(),me,rgb]
 b=piezas[nombre][0]
 g=[[None]*(nz+1) for _ in range(ny+1)]
 for i in range(ny+1):
  for j in range(nz+1):
   y=y0+(y1-y0)*i/ny;z=z0+(z1-z0)*j/nz;x=costado(lado,y,z)
   if x is None:x=costado(lado,y,z+0.02*(1 if j==0 else -1))
   # Sobre la cintura (vidrios) no hay lámina: se sigue el plano del costado.
   if x is None and z>0.5:x=costado(lado,y,0.5)
   if x is None:continue
   g[i][j]=b.verts.new((x+lado*sep*U,y,z))
 for i in range(ny):
  for j in range(nz):
   q=[g[i][j],g[i+1][j],g[i+1][j+1],g[i][j+1]]
   if None in q:continue
   b.faces.new(q if lado>0 else q[::-1])
def cerrar():
 for nombre,(b,me,rgb) in piezas.items():
  b.loops.layers.uv.new('UVMap');b.to_mesh(me);b.free()
  ob=bpy.data.objects.new(nombre,me);me.materials.append(material_nuevo(nombre,rgb));bpy.context.scene.collection.objects.link(ob)

# Puertas del costado derecho: hoja doble acristalada con marco pintado,
# junta negra alrededor y en el centro. Tramo en y y alto: del borde bajo de
# la lámina a la línea alta de las ventanas.
PUERTAS=((-7.15,-4.95),(6.90,9.05))
Z0,Z1=-1.86,4.28
m_=0.035*U          # ancho de la junta negra
f_=0.05*U           # ancho del marco pintado de cada hoja
for y0,y1 in PUERTAS:
 nz=10
 calco('negro_junta',(0.012,0.012,0.013),-1,y0,y1,Z0,Z1,0.004,2,nz)
 ym=(y0+y1)/2
 for a,b_ in((y0+m_,ym-m_/2),(ym+m_/2,y1-m_)):
  calco('chapa_hoja',(1,1,1),-1,a,b_,Z0+m_,Z1-m_,0.006,2,nz)
  # Dos vidrios por hoja: uno alto hasta la cintura y uno bajo.
  calco('vidrio_puerta',(0.02,0.04,0.06),-1,a+f_,b_-f_,0.95,Z1-m_-f_,0.008,1,4)
  calco('vidrio_puerta',(0.02,0.04,0.06),-1,a+f_,b_-f_,Z0+m_+0.25*U,0.95-f_*1.6,0.008,1,6)
# Franja reflectiva amarilla de 10 cm a lo largo de la línea del chasis.
ZF0=-0.22;ZF1=ZF0+0.10*U
for lado in(-1,1):
 tramos=[(-10.05,12.30)]
 if lado<0:
  for y0,y1 in PUERTAS:
   nuevos=[]
   for a,b_ in tramos:
    if y1<=a or y0>=b_:nuevos.append((a,b_));continue
    if y0-0.02>a:nuevos.append((a,y0-0.02))
    if y1+0.02<b_:nuevos.append((y1+0.02,b_))
   tramos=nuevos
 for a,b_ in tramos:calco('franja',(1,0.61,0),lado,a,b_,ZF0,ZF1,0.004,max(1,int((b_-a)/0.6)),1)

# Pasamanos amarillos: dos barras bajo el techo a lo largo del salón y
# tubos verticales junto a las puertas. Prismas de 8 lados.
def tubo(b,p0,p1,r=0.016*U,lados=6):
 p0,p1=Vector(p0),Vector(p1);d=(p1-p0).normalized()
 a=d.orthogonal().normalized();c=d.cross(a)
 an=[[b.verts.new(p+r*(math.cos(t)*a+math.sin(t)*c)) for t in [2*math.pi*i/lados for i in range(lados)]] for p in(p0,p1)]
 for i in range(lados):
  j=(i+1)%lados;b.faces.new([an[0][i],an[0][j],an[1][j],an[1][i]])
me=bpy.data.meshes.new('pasamanos');b=bmesh.new()
for x in(-1.05,1.05):tubo(b,(x,-6.2,4.55),(x,12.2,4.55))
for y0,y1 in PUERTAS:
 for y in(y0-0.15,y1+0.15):tubo(b,(-2.55,y,-0.2),(-2.55,y,4.55))
tubo(b,(1.2,-6.3,-0.2),(1.2,-6.3,4.55))                          # tras el conductor
b.loops.layers.uv.new('UVMap');b.to_mesh(me);b.free()
ob=bpy.data.objects.new('pasamanos',me);me.materials.append(material_nuevo('pasamanos',(1,0.6,0)));bpy.context.scene.collection.objects.link(ob)
cerrar()
