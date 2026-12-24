# Toyota Hilux SRX 2019 (David_Holiday). Coordenadas de la malla: frente en
# y=0, cola en y=196, Z arriba, centro en x=45.5 (unidades de la malla).
import bmesh
from mathutils import Vector
def mallas():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
def mat(o):return next((s.material.name for s in o.material_slots if s.material),'')

# 1. Las llantas traen cada taco de la banda como objeto suelto (512 trozos).
#    Se borran y queda la carcasa lisa, que ya tiene el radio de una 265/65 R17.
for o in mallas():
 if mat(o)=='PNEU_1' and max(o.dimensions)<10:bpy.data.objects.remove(o)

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
 if m=='material':
  # El cromo también trae los guardafangos traseros (negros en la real).
  partir(o,lambda x,y,z:40<y<178 and z<30,'faldon')
 elif m=='auto_12':partir(o,lambda x,y,z:y<28,'farodel')
 elif m=='auto_28':
  # La parte baja del stop es el bloque claro de reversa.
  partir(o,lambda x,y,z:z<35.4,'reversa')

# 2. La pintura viene en cientos de trozos sueltos que la reducción no puede
#    colapsar por debajo de ~1.200 triángulos, y al forzarla se rompe. Para el
#    nivel lejano se usa una copia rehecha como superficie cerrada (remesh en
#    celdas de ~4 cm, sin los trozos sueltos chicos), que sí baja limpia a 400 triángulos: regla chapalejos.
#    Los rines se sueldan a medio milímetro para que bajen de 2.100 triángulos.
def soldar(o,d):
 b=bmesh.new();b.from_mesh(o.data);bmesh.ops.remove_doubles(b,verts=b.verts,dist=d);b.to_mesh(o.data);b.free();o.data.update()
pintura=[o for o in mallas() if mat(o)=='auto_7']
for o in mallas():
 if mat(o)=='material_2':soldar(o,0.02)
copias=[]
for o in pintura:
 c=o.copy();c.data=o.data.copy();bpy.context.scene.collection.objects.link(c);copias.append(c)
for x in bpy.context.view_layer.objects:x.select_set(False)
for c in copias:c.select_set(True)
bpy.context.view_layer.objects.active=copias[0];bpy.ops.object.join()
c=copias[0];c.name='chapalejos'
r=c.modifiers.new('rm','REMESH');r.mode='SMOOTH';r.octree_depth=7;r.scale=0.99;r.use_remove_disconnected=True;r.threshold=0.02
activar(c);bpy.ops.object.modifier_apply(modifier='rm')

# 3. La malla sale ancha y baja frente a la ficha (1.855 m de ancho, 1.815 de
#    alto): se estrecha 8 % y se sube 3 %. El largo lo fija el conversor.
T=Matrix.Translation((45.5,0,0))@Matrix.Diagonal((0.92,1,1.03,1))@Matrix.Translation((-45.5,0,0))
for o in mallas():o.data.transform(T)

# 4. Emblemas. El de la parrilla y los letreros del portón se deshacen al
#    reducir (3.600 y 11.700 triángulos), así que se borran y se rehacen como
#    geometría sencilla de tamaño real: el óvalo de Toyota cromado sobre un
#    fondo negro en la parrilla, y "TOYOTA" (izquierda) y "HILUX" (derecha)
#    en el portón, como en la Hilux 2016-2020. Coordenadas ya transformadas.
k=5.325/198.3   # metros por unidad de la malla
def quitar(o,dentro):
 b=bmesh.new();b.from_mesh(o.data)
 bmesh.ops.delete(b,geom=[f for f in b.faces if dentro(*f.calc_center_median())],context='FACES')
 b.to_mesh(o.data);b.free();o.data.update()
ez=33.35*1.03   # centro del emblema en la parrilla
for o in mallas():
 m=mat(o)
 if m=='auto_10':quitar(o,lambda x,y,z:y<8 and abs(x-45.5)<5.2 and z>29*1.03)
 elif m=='auto_6':
  quitar(o,lambda x,y,z:y<3 and ((x-45.5)/4.6)**2+((z-ez)/2.9)**2<1)
  quitar(o,lambda x,y,z:y>185 and 17<x<30 and 39*1.03<z<43.5*1.03)
 elif m=='auto_20':quitar(o,lambda x,y,z:y>185 and 62<x<74 and 38*1.03<z<43*1.03)
def objeto(nombre,quads,cara):
 # quads: listas de 4 puntos (x,y,z). cara: +1 o -1, hacia dónde mira en Y.
 me=bpy.data.meshes.new(nombre);vs=[];fs=[]
 for q in quads:
  n=(Vector(q[1])-Vector(q[0])).cross(Vector(q[3])-Vector(q[0]))
  if n.y*cara<0:q=q[::-1]
  fs.append(tuple(range(len(vs),len(vs)+4)));vs+=q
 me.from_pydata(vs,[],fs);me.update()
 ob=bpy.data.objects.new(nombre,me);bpy.context.scene.collection.objects.link(ob);return ob
def anillo(cx,cz,a,b,t,y,n=40):
 import math
 q=[];ta,tb=t if isinstance(t,tuple) else (t,t)
 for i in range(n):
  t0,t1=2*math.pi*i/n,2*math.pi*(i+1)/n
  p=lambda r,s,u:(cx+r*math.cos(u),y,cz+s*math.sin(u))
  q.append([p(a,b,t0),p(a,b,t1),p(a-ta,b-tb,t1),p(a-ta,b-tb,t0)])
 return q
# Parrilla: óvalo de 20 x 13,5 cm; adentro el óvalo horizontal y el vertical.
A,B=0.10/k,0.0675/k;g=0.13*B;yf=-1.75
logo=anillo(45.5,ez,A,B,g,yf)+anillo(45.5,ez+0.25*B,0.62*A,0.36*B,g,yf-0.03)+anillo(45.5,ez-0.12*B,0.27*A,0.73*B,g,yf-0.06)
objeto('emblema',logo,-1)
objeto('fondoemblema',anillo(45.5,ez,A*1.12,B*1.15,(A*1.11,B*1.14),yf+0.1),-1)
# Portón: letras de trazo recto. Visto desde atrás, la izquierda es +X.
G={'H':[(0,0,0,1),(1,0,1,1),(0,.5,1,.5)],'I':[(.5,0,.5,1)],'L':[(0,0,0,1),(0,0,1,0)],
   'U':[(0,1,0,0),(1,1,1,0),(0,0,1,0)],'X':[(0,0,1,1),(0,1,1,0)],'T':[(0,1,1,1),(.5,0,.5,1)],
   'O':[(0,0,0,1),(0,1,1,1),(1,1,1,0),(1,0,0,0)],'Y':[(0,1,.5,.5),(1,1,.5,.5),(.5,.5,.5,0)],
   'A':[(0,0,.5,1),(.5,1,1,0),(.25,.42,.75,.42)]}
porton=[o for o in mallas() if mat(o)=='auto_7']
def superficie(x0,x1,z0,z1):
 ys=[(o.matrix_world@v.co).y for o in porton for v in o.data.vertices if x0<v.co.x<x1 and z0<v.co.z<z1 and v.co.y>185]
 return max(ys)
def letrero(texto,cx,cz,ancho,alto):
 w=0.62;paso=0.86;ancho_u=(len(texto)-1)*paso+w;e=ancho/ancho_u;tr=0.17*alto
 y=superficie(cx-ancho/2,cx+ancho/2,cz-alto/2,cz+alto/2)+0.35
 izq=cx+ancho/2;q=[]
 for i,ch in enumerate(texto):
  for u0,v0,u1,v1 in G[ch]:
   wl=0.25 if ch=='I' else w
   a=Vector((izq-(i*paso+u0*wl+(w-wl)/2)*e,cz+(v0-.5)*alto));b=Vector((izq-(i*paso+u1*wl+(w-wl)/2)*e,cz+(v1-.5)*alto))
   d=(b-a).normalized()*tr/2;nrm=Vector((-d.y,d.x));a-=d;b+=d
   q.append([(p.x,y,p.y) for p in(a+nrm,b+nrm,b-nrm,a-nrm)])
 return q
objeto('letrero',letrero('TOYOTA',45.5+(68.2-45.5)*0.92,40.5*1.03,0.20/k,0.045/k)+letrero('HILUX',45.5+(22.2-45.5)*0.92,41.5*1.03,0.21/k,0.052/k),1)
