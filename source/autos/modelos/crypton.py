# Ajuste de la Honda Super Cub C125 (harish58, CC BY) para la clave crypton
# (en lugar de la Yamaha Crypton T115 FI, que no existe con licencia CC).
# Corre dentro de Blender con la malla ya en coordenadas de mundo y separada
# por material. La malla viene en unidades diminutas (1,9 cm de largo), con el
# frente hacia +Y, Z arriba y +X a la izquierda de la moto. Casi todo lo gris
# (escudo, rines, radios, motor, horquilla) es un solo material ("lambert1")
# partido en 1.600 trozos sueltos: aquí se reparte por posición.
import bmesh,math
from mathutils import Matrix
mallas=[o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]

# 1. Llevar a metros: 1,94 m de largo (la Crypton mide 1.940 mm).
P=np.vstack([np.array([v.co[:] for v in o.data.vertices]) for o in mallas])
K=1.94/(P[:,1].max()-P[:,1].min())
for o in mallas:o.data.transform(Matrix.Scale(K,4))

def material(nombre,rgb):
 mt=bpy.data.materials.get(nombre) or bpy.data.materials.new(nombre)
 mt.use_nodes=True;b=mt.node_tree.nodes.get('Principled BSDF');b.inputs['Base Color'].default_value=(*rgb,1);return mt
def mat(o):return o.material_slots[0].material.name if o.material_slots and o.material_slots[0].material else ''
def caja(o):
 V=np.array([v.co[:] for v in o.data.vertices]);return V.min(0),V.max(0)
def sueltos(o):
 activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
 bpy.ops.mesh.separate(type='LOOSE');bpy.ops.object.mode_set(mode='OBJECT')
 return [x for x in bpy.context.selected_objects]
def unir(lista,nombre):
 lista=[o for o in lista if o and o.name in bpy.data.objects]
 if not lista:return None
 for x in bpy.context.view_layer.objects:x.select_set(False)
 for x in lista:x.select_set(True)
 bpy.context.view_layer.objects.active=lista[0]
 if len(lista)>1:bpy.ops.object.join()
 o=lista[0];o.name=nombre;return o

# Ejes medidos en la malla (antes de nivelarla): centro de la moto en x=0.1655.
CX=0.1655
EJES=[(0.5425,-0.267),(-0.7165,-0.245)]   # (y, z) delantero y trasero
RADIO=0.247

# 2. Repartir lambert1 por posición.
grupos={k:[] for k in('rin','escudo','piso','ovalo','motor','gris')}
gris=[o for o in bpy.data.objects if o.type=='MESH' and mat(o)=='lambert1']
partes=[]
for o in gris:partes+=sueltos(o)
for o in partes:
 V=np.array([v.co[:] for v in o.data.vertices]);a,b=V.min(0),V.max(0);c=(a+b)/2
 g='gris'
 for ey,ez in EJES:
  r=np.hypot(V[:,1]-ey,V[:,2]-ez).max()
  if r<RADIO+0.01 and abs(c[0]-CX)<0.05 and b[0]-a[0]<0.14:g='rin';break
 if g=='gris':
  if a[1]>0.06 and b[1]<0.30 and a[2]>-0.39 and b[2]<0.245 and a[0]>-0.04 and b[0]<0.37:g='escudo'
  elif a[1]>-0.10 and b[1]<0.25 and a[2]>-0.36 and b[2]<0.05 and(b[0]-a[0]<0.01 or b[0]-a[0]>0.17):g='piso'
  elif a[1]>-0.47 and b[1]<-0.24 and a[2]>-0.18 and b[2]<-0.03 and(b[0]<0.05 or a[0]>0.28):g='ovalo'
  elif a[1]>-0.27 and b[1]<0.02 and a[2]>-0.34 and b[2]<-0.13 and a[0]>0.07 and b[0]<0.27:g='motor'
 grupos[g].append(o)
for g,l in grupos.items():
 print('crypton grupo',g,len(l),sum(len(o.data.polygons) for o in l))
 o=unir(l,'cr_'+g)
 if o:o.data.materials.clear();o.data.materials.append(material('cr_'+g,(.5,.5,.5)))

# 3. Islas diminutas (menos de 1,5 cm): tornillos y remaches que la reducción
#    no puede colapsar. Las luces y los vidrios de los espejos quedan enteros.
enteros=('phongE10','phongE11','phongE12','phongE13','phongE15','phongE18','phongE20','phongE26','phongE27','cr_escudo','cr_ovalo')
for o in [o for o in bpy.data.objects if o.type=='MESH' and mat(o) not in enteros]:
 b=bmesh.new();b.from_mesh(o.data);b.verts.ensure_lookup_table();visto=set();borrar=[]
 for v in b.verts:
  if v in visto:continue
  pila=[v];grupo=[];visto.add(v)
  while pila:
   x=pila.pop();grupo.append(x)
   for e in x.link_edges:
    y=e.other_vert(x)
    if y not in visto:visto.add(y);pila.append(y)
  co=np.array([g.co[:] for g in grupo])
  if np.linalg.norm(co.max(0)-co.min(0))<0.015:borrar+=grupo
 if borrar:bmesh.ops.delete(b,geom=borrar,context='VERTS');b.to_mesh(o.data);o.data.update()
 b.free()

# 4. Carrocería: viene en tiras sueltas que comparten bordes. Se sueldan para
#    que la reducción trabaje sobre superficies continuas.
def soldar(o,dist=0.0012):
 b=bmesh.new();b.from_mesh(o.data);bmesh.ops.remove_doubles(b,verts=b.verts,dist=dist)
 bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(o.data);b.free();o.data.update()
for o in bpy.data.objects:
 if o.type=='MESH' and mat(o) in('phongE2','phongE5','phongE6','phongE8','cr_escudo','cr_ovalo','cr_piso','phongE1'):soldar(o)

# 5. Ruedas nuevas: el rin original son 45 mil triángulos en 390 trozos y no
#    aguanta la reducción. Se rehacen llanta, rin de 5 radios dobles (como el
#    de la Crypton) y cubo, con el radio de una 70/90-17 y 80/90-17 (~0,555 m
#    de diámetro; la malla las trae de 0,49 m). Escalarlas alrededor del eje
#    sube toda la moto 3 cm sobre el piso, que la deja con el alto del sillín y
#    el alto total de la Crypton.
for o in [o for o in bpy.data.objects if o.type=='MESH' and mat(o) in('cr_rin','phongE3')]:bpy.data.objects.remove(o)
R=RADIO*1.12;ANCHO=0.068
def revolucion(b,ey,ez,perfil,lados):
 # perfil: lista de (dx, r) alrededor del eje x=CX
 an=[[b.verts.new((CX+dx,ey+r*math.cos(2*math.pi*i/lados),ez+r*math.sin(2*math.pi*i/lados))) for i in range(lados)] for dx,r in perfil]
 for j in range(len(perfil)-1):
  for i in range(lados):
   k=(i+1)%lados;b.faces.new((an[j][i],an[j][k],an[j+1][k],an[j+1][i]))
def caja_rot(b,ey,ez,ang,r0,r1,w,dx0,dx1):
 # radio plano entre r0 y r1, ancho w, girado ang alrededor del eje
 c,s=math.cos(ang),math.sin(ang);u=(c,s);n=(-s,c);vs=[]
 for dx in(dx0,dx1):
  for r,t in((r0,-w/2),(r1,-w/2),(r1,w/2),(r0,w/2)):
   vs.append(b.verts.new((CX+dx,ey+r*u[0]+t*n[0],ez+r*u[1]+t*n[1])))
 f=lambda *i:b.faces.new([vs[x] for x in i])
 f(0,1,2,3);f(7,6,5,4);f(0,4,5,1);f(1,5,6,2);f(2,6,7,3);f(3,7,4,0)
w=ANCHO/2;rr=R*0.70
llanta=bmesh.new();rin=bmesh.new()
for ey,ez in EJES:
 revolucion(llanta,ey,ez,[(-w*.8,rr),(-w,R*.80),(-w*.8,R*.95),(-w*.3,R),(w*.3,R),(w*.8,R*.95),(w,R*.80),(w*.8,rr)],24)
 revolucion(rin,ey,ez,[(w*.62,rr*1.002),(w*.62,rr*.88),(-w*.62,rr*.88),(-w*.62,rr*1.002)],24)
 revolucion(rin,ey,ez,[(0.055,0),(0.055,0.065),(0.035,0.075),(-0.035,0.075),(-0.055,0.065),(-0.055,0)],12)
 for i in range(5):
  a=2*math.pi*i/5+math.pi/2
  for d in(-0.17,0.17):caja_rot(rin,ey,ez,a+d*(1 if True else 0),0.07,rr*0.89,0.016,-0.012,0.012)
for b in(llanta,rin):
 bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-5);bmesh.ops.recalc_face_normals(b,faces=b.faces)
def objeto(nombre,b,mt):
 me=bpy.data.meshes.new(nombre);b.to_mesh(me);b.free()
 ob=bpy.data.objects.new(nombre,me);bpy.context.scene.collection.objects.link(ob);me.materials.append(mt);return ob
objeto('cr_llanta',llanta,material('cr_llanta',(.01,.01,.012)))
objeto('cr_rines',rin,material('cr_rines',(.04,.04,.045)))

# 6. Direccionales delanteras: la Super Cub las lleva en el carenado del
#    manubrio y la malla no las trae. La Crypton las tiene en las esquinas de
#    arriba del escudo, mirando al frente.
def bloque(b,lo,hi):
 bmesh.ops.create_cube(b,size=1,matrix=Matrix.LocRotScale(((np.array(lo)+hi)/2).tolist(),None,(np.array(hi)-lo).tolist()))
esc=bpy.data.objects.get('cr_escudo');a,z=caja(esc)
V=np.array([v.co[:] for v in esc.data.vertices])
b=bmesh.new()
for s in(-1,1):
 x=CX+s*0.105
 sel=V[(np.abs(V[:,0]-x)<0.02)&(V[:,2]>z[2]-0.10)]
 yf=sel[:,1].max();zt=sel[:,2].max()
 bloque(b,(x-0.03,yf-0.03,zt-0.075),(x+0.03,yf+0.012,zt-0.035))
 print('crypton direccional',round(x,3),round(yf,3),round(zt,3))
objeto('cr_direccionales',b,material('cr_direccionales',(1,.35,0)))

# Manubrio para el nivel lejano: una barra de 12 triángulos entre los puños.
P=np.vstack([np.array([v.co[:] for v in o.data.vertices]) for o in bpy.data.objects if o.type=='MESH' and mat(o)=='phongE9'])
P=P[P[:,2]>0.28];a,z=P.min(0),P.max(0)
b=bmesh.new();yc=float(np.median(P[:,1]));zc=float(np.median(P[:,2]))
bloque(b,(a[0]+0.03,yc-0.012,zc-0.012),(z[0]-0.03,yc+0.012,zc+0.012))
objeto('cr_lejos_manubrio',b,material('cr_lejos_manubrio',(.01,.01,.01)))
print('crypton manubrio lejano x',round(a[0],3),round(z[0],3),'y',round(yc,3),'z',round(zc,3))

# 7. Nivelar: el eje trasero queda 2,2 cm más alto que el delantero.
ang=math.atan2(EJES[1][1]-EJES[0][1],EJES[0][0]-EJES[1][0])
giro=Matrix.Rotation(ang,4,'X')
for o in bpy.data.objects:
 if o.type=='MESH':o.data.transform(giro)
print('crypton nivelado grados',round(math.degrees(ang),3))

# 8. Nivel lejano: la carrocería soldada no baja de 760 triángulos (las tiras
#    dejan bordes que la reducción no colapsa). Para el nivel lejano se usan
#    copias rehechas con vóxeles, que sí se dejan reducir; el original queda
#    solo para el nivel cercano.
def proxy(nombre,fuentes,voxel,grosor=0.02):
 copias=[]
 for o in fuentes:
  c=o.copy();c.data=o.data.copy();bpy.context.scene.collection.objects.link(c);copias.append(c)
 o=unir(copias,nombre);o.data.materials.clear();o.data.materials.append(material(nombre,(.5,.5,.5)))
 # Las chapas son superficies abiertas: se les da grosor para que el vóxel
 # las cierre en vez de dejarlas con huecos.
 if grosor:
  m=o.modifiers.new('g','SOLIDIFY');m.thickness=grosor;m.offset=0
  activar(o);bpy.ops.object.modifier_apply(modifier='g')
 m=o.modifiers.new('v','REMESH');m.mode='VOXEL';m.voxel_size=voxel
 activar(o);bpy.ops.object.modifier_apply(modifier='v')
 # Islas sueltas que deja el vóxel: se quitan las pequeñas.
 b=bmesh.new();b.from_mesh(o.data);visto=set();islas=[]
 for v in b.verts:
  if v in visto:continue
  pila=[v];visto.add(v);isla=[]
  while pila:
   x=pila.pop();isla.append(x)
   for e in x.link_edges:
    w=e.other_vert(x)
    if w not in visto:visto.add(w);pila.append(w)
  islas.append(isla)
 grande=max(len(i) for i in islas)
 bmesh.ops.delete(b,geom=[v for i in islas if len(i)<0.03*grande for v in i],context='VERTS')
 b.to_mesh(o.data);b.free();o.data.update();print('crypton proxy',nombre,'islas',len(islas),'caras',len(o.data.polygons));return o
por=lambda *ms:[o for o in bpy.data.objects if o.type=='MESH' and mat(o) in ms]
proxy('cr_lejos_chapa',por('phongE2','phongE5','phongE6','cr_escudo','cr_ovalo'),0.04,0.03)
proxy('cr_lejos_oscuro',por('phongE1','cr_piso','phongE8'),0.035)
proxy('cr_lejos_motor',por('cr_motor','phongE16'),0.04)
