# Ajuste del Ford EcoSport (segunda generación antes del facelift, 2013-2017,
# BHP3D). Coordenadas de la malla: Z arriba, frente hacia +X (x=22.96), cola
# en x=4.53, centro del ancho en y=2.08, suelo en z=1.911. La izquierda del
# carro es +Y. Escala aproximada 0.219 m por unidad (batalla 11.51 = 2.521 m).
#
# La malla viene sin la rueda de repuesto colgada del portón, que sí llevan
# los EcoSport que se ven en Bogotá: se construye aquí (llanta 205/65 R15 a la
# derecha del portón) y va a moldura, no a rin. El óvalo de Ford de la malla es
# una textura que el conversor no puede guardar en color por vértice; se
# reemplaza por óvalos construidos (azul con borde de cromo), adelante en el
# borde del capó sobre la parrilla y atrás en el lado izquierdo del portón, al
# lado de la rueda de repuesto, como en el carro real.
import bmesh,math
from mathutils import Vector
from mathutils.bvhtree import BVHTree
U=1/0.2191                     # unidades de la malla por metro
CY=2.08                        # centro del ancho
def mallas():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
def mat(o):return next((s.material.name for s in o.material_slots if s.material),'')
def con(m):return [o for o in mallas() if mat(o).startswith(m)]

# La malla sale angosta y baja frente a la ficha (con el largo y la batalla
# reales da 1,693 m de ancho de carrocería y 1,627 m de alto con barras, contra
# 1,765 y 1,693): se estira el ancho y el alto. Las ruedas no se deforman: cada
# una se agranda parejo sobre su punto de apoyo (el radio queda en ~0,32 m,
# como una 205/65 R15) y se corre hacia afuera con la vía.
SY=1.765/1.693;SZ=1.693/1.627;SUELO=1.911
for o in mallas():
 me=o.data;P=np.empty(len(me.vertices)*3);me.vertices.foreach_get('co',P);P=P.reshape(-1,3)
 if mat(o).startswith(('Tire','Rim')):
  for lx in(P[:,0]<13.8,P[:,0]>=13.8):
   for ly in(P[:,1]<CY,P[:,1]>=CY):
    s=lx&ly
    if not s.any():continue
    c=np.array([(P[s,0].min()+P[s,0].max())/2,(P[s,1].min()+P[s,1].max())/2,SUELO])
    P[s]=c+(P[s]-c)*SZ;P[s,1]+=(SY-1)*(c[1]-CY)
 else:
  P[:,1]=CY+(P[:,1]-CY)*SY;P[:,2]=SUELO+(P[:,2]-SUELO)*SZ
 me.vertices.foreach_set('co',P.ravel());me.update()

def partir(o,dentro,nombre):
 # Pasa a un objeto nuevo con material propio las caras cuyo centro cumple dentro(x,y,z).
 c=o.copy();c.data=o.data.copy();c.name=nombre;bpy.context.scene.collection.objects.link(c)
 for ob,quedar in((o,False),(c,True)):
  b=bmesh.new();b.from_mesh(ob.data)
  borrar=[f for f in b.faces if bool(dentro(*f.calc_center_median()))!=quedar]
  bmesh.ops.delete(b,geom=borrar,context='FACES');b.to_mesh(ob.data);b.free();ob.data.update()
 m=o.active_material.copy();m.name=nombre;c.data.materials.clear();c.data.materials.append(m)
 return c

# Tapas transparentes de los faros (vienen con los vidrios): fuera, para que
# se vean los reflectores.
for o in con('Vidrios1'):partir(o,lambda x,y,z:x>20 and z<6.8,'tapa_faro')
# Direccionales: las de los espejos son ámbar; atrás es la parte clara del stop.
for o in con('Turnsignal'):partir(o,lambda x,y,z:x<10,'direc_tras')
# Luces del difusor de texturas: atrás son el tercer stop y los catadióptricos
# del bómper (rojos); adelante, los antiniebla.
for o in con('LucesProp'):partir(o,lambda x,y,z:x<10,'luces_tras')

# Superficie de la carrocería para pegar las piezas nuevas.
def arbol(objs):
 V=[];F=[]
 for o in objs:
  n=len(V);V+= [v.co.copy() for v in o.data.vertices];F+=[[n+i for i in p.vertices] for p in o.data.polygons]
 return BVHTree.FromPolygons(V,F)
cuerpo=arbol(con('Color2')+con('Detalles')+con('CromoDeLuces'))
def pegar(origen,dir):
 p,n,i,d=cuerpo.ray_cast(Vector(origen),Vector(dir))
 if p is None:raise SystemExit('ecosport.py: el rayo no tocó la carrocería en %s'%(origen,))
 if n.dot(Vector(dir))>0:n=-n
 return p,n

def objeto(nombre,bm):
 me=bpy.data.meshes.new(nombre);bm.to_mesh(me);bm.free()
 o=bpy.data.objects.new(nombre,me);bpy.context.scene.collection.objects.link(o)
 m=bpy.data.materials.new(nombre);me.materials.append(m);return o

def ovalo(bm,c,n,a,b,atras,adelante,tapa_sola=False,k=36):
 # Prisma elíptico (o solo la tapa) centrado en c, mirando hacia n; eje largo horizontal.
 n=n.normalized();h=Vector((0,0,1)).cross(n).normalized();v=n.cross(h).normalized()
 anillo=lambda d:[bm.verts.new(c+n*d+h*a*math.cos(2*math.pi*i/k)+v*b*math.sin(2*math.pi*i/k)) for i in range(k)]
 fr=anillo(adelante);centro=bm.verts.new(c+n*adelante)
 for i in range(k):bm.faces.new((centro,fr[i],fr[(i+1)%k]))
 if not tapa_sola:
  tr=anillo(-atras)
  for i in range(k):bm.faces.new((tr[i],tr[(i+1)%k],fr[(i+1)%k],fr[i]))
 bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
 for f in bm.faces:
  if f.normal.dot(n)<-.5:f.normal_flip()

def emblemas(lista):
 cromo=bmesh.new();azul=bmesh.new()
 for c,n,a,b in lista:
  ovalo(cromo,c,n,a*U,b*U,.012*U,.007*U)
  ovalo(azul,c,n,(a-.007)*U,(b-.006)*U,0,.0095*U,tapa_sola=True)
 objeto('emblema_cromo',cromo);objeto('emblema_azul',azul)

# Óvalo delantero: donde lo trae la malla (borde del capó sobre la parrilla).
pd,nd=pegar((30,CY,SUELO+(6.013-SUELO)*SZ),(-1,0,0))
# Óvalo trasero: lado izquierdo del portón, a la altura del centro de la
# rueda de repuesto (0,81 m del suelo, 0,30 m a la izquierda del eje).
pt,nt=pegar((0,CY+.30*U,1.911+.81*U),(1,0,0))
emblemas([(pd,nd,.082,.032),(pt,nt,.072,.028)])
print('ecosport.py: óvalo delantero',tuple(round(x,3) for x in pd),'trasero',tuple(round(x,3) for x in pt))

# Rueda de repuesto 205/65 R15 colgada del portón, a la derecha (-Y).
R=.324*U;A=.205*U;RR=.19*U
yc=CY-.29*U;zc=1.911+.85*U
# Se apoya en el punto más saliente del portón dentro de su círculo.
xs=min(pegar((0,yc+R*.8*math.cos(t),zc+R*.8*math.sin(t)),(1,0,0))[0].x for t in [i*math.pi/6 for i in range(12)])
xs=min(xs,pegar((0,yc,zc),(1,0,0))[0].x)
x_in=xs-.015*U;x_out=x_in-A
def girar(bm,perfil,k=32):
 # Superficie de revolución alrededor del eje X por (yc,zc); perfil = [(radio,x)].
 an=[[bm.verts.new((x,yc+r*math.cos(2*math.pi*i/k),zc+r*math.sin(2*math.pi*i/k))) for i in range(k)] for r,x in perfil]
 for j in range(len(an)-1):
  for i in range(k):bm.faces.new((an[j][i],an[j][(i+1)%k],an[j+1][(i+1)%k],an[j+1][i]))
def tapa(bm,r,x,k=32):
 vs=[bm.verts.new((x,yc+r*math.cos(2*math.pi*i/k),zc+r*math.sin(2*math.pi*i/k))) for i in range(k)]
 bm.faces.new(vs[::-1])
llanta=bmesh.new()
e=.03*U
girar(llanta,[(RR,x_in),(R-e,x_in),(R,x_in-e),(R,x_out+e),(R-e,x_out),(RR,x_out),(RR,x_out+.03*U)])
tapa(llanta,RR,x_in)
bmesh.ops.recalc_face_normals(llanta,faces=llanta.faces)
objeto('repuesto_llanta',llanta)
rin=bmesh.new()
girar(rin,[(RR*.98,x_out+.03*U),(RR*.98,x_out+.012*U),(RR*.35,x_out+.022*U)])
bmesh.ops.recalc_face_normals(rin,faces=rin.faces)
objeto('repuesto_rin',rin)
cubo=bmesh.new()
girar(cubo,[(RR*.35,x_out+.022*U),(RR*.22,x_out+.012*U)]);tapa(cubo,RR*.22,x_out+.012*U)
bmesh.ops.recalc_face_normals(cubo,faces=cubo.faces)
objeto('repuesto_cubo',cubo)
print('ecosport.py: repuesto x',round(x_out,3),'a',round(x_in,3),'portón en',round(xs,3))

# Los plásticos negros (Detalles) se reparten por piezas conectadas:
# - la rejilla de la parrilla trae, además de su panel en relieve, unos 1.200
#   rombos sueltos de 1 a 8 caras que la reducción no puede colapsar; sin
#   ellos la parrilla se ve igual: se borran.
# - interior (sillas, tablero, timón): no va en el nivel lejano.
# - parrilla en relieve y piezas menudas (manijas, broches): tampoco; la
#   reducción se atasca en ellas. Detrás de la parrilla va un fondo negro
#   sencillo para que de lejos no quede el hueco.
def piezas_conectadas(b):
 b.faces.ensure_lookup_table();visto=set()
 for f in b.faces:
  if f.index in visto:continue
  pila=[f];visto.add(f.index);grupo=[]
  while pila:
   g=pila.pop();grupo.append(g)
   for e in g.edges:
    for h in e.link_faces:
     if h.index not in visto:visto.add(h.index);pila.append(h)
  yield grupo
def clase(grupo):
 c=sum((g.calc_center_median() for g in grupo),Vector())/len(grupo)
 if c.x>21.0 and len(grupo)<=8:return 'borrar'
 if 6.0<c.x<19.5 and 4.6<c.z<8.8 and abs(c.y-CY)<3.0:return 'interior'
 if c.x>21.2 and 3.9<c.z<6.0 and abs(c.y-CY)<3.2:return 'parrilla'
 if len(grupo)<=12:return 'menudo'
 return ''
for o in con('Detalles'):
 b=bmesh.new();b.from_mesh(o.data)
 marca={g.index:k for grupo in piezas_conectadas(b) for k in [clase(grupo)] for g in grupo}
 b.free()
 cuenta={}
 for k in marca.values():cuenta[k]=cuenta.get(k,0)+1
 print('ecosport.py: plásticos negros',cuenta)
 b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table()
 bmesh.ops.delete(b,geom=[f for f in b.faces if marca[f.index]=='borrar'],context='FACES');b.to_mesh(o.data);b.free();o.data.update()
 marca=[k for i,k in sorted(marca.items()) if k!='borrar']
 for k in('interior','parrilla','menudo'):
  idx=[i for i,x in enumerate(marca) if x==k];quedan=[x for x in marca if x!=k]
  c=o.copy();c.data=o.data.copy();c.name=k;bpy.context.scene.collection.objects.link(c)
  for ob,quedar in((o,False),(c,True)):
   b=bmesh.new();b.from_mesh(ob.data);b.faces.ensure_lookup_table()
   mk=marca if ob is c else marca
   bmesh.ops.delete(b,geom=[f for f in b.faces if (mk[f.index]==k)!=quedar],context='FACES');b.to_mesh(ob.data);b.free();ob.data.update()
  m=o.active_material.copy();m.name=k;c.data.materials.clear();c.data.materials.append(m)
  marca=quedan
fondo=bmesh.new();filas=[]
for z in np.linspace(3.95,5.95,5):
 fila=[]
 for y in np.linspace(CY-2.35,CY+2.35,9):
  p=cuerpo.ray_cast(Vector((30,y,z)),Vector((-1,0,0)))[0]
  fila.append(fondo.verts.new((max(21.55,p.x-.035*U) if p else 21.55,y,z)))
 filas.append(fila)
for a,b in zip(filas,filas[1:]):
 for i in range(len(a)-1):fondo.faces.new((a[i],a[i+1],b[i+1],b[i]))
objeto('parrilla_fondo',fondo)
