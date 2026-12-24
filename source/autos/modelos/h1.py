# Hyundai Starex 2018 (beastblox124). Malla hecha para Roblox: 26 "Meshpart"
# blancos sin textura y sin ruedas. Coordenadas de la malla: Z arriba, frente
# hacia +Y (y=-53.4), cola en y=-72.6, centro del ancho en x=110.495; 1 m son
# unos 3.74 de la malla.
import bmesh, math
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

def cortar(o,planos):
 # Corta la malla por planos (punto, normal) para que las piezas partidas
 # queden con borde recto y no en dientes de sierra.
 b=bmesh.new();b.from_mesh(o.data)
 for co,no in planos:
  bmesh.ops.bisect_plane(b,geom=b.verts[:]+b.edges[:]+b.faces[:],plane_co=co,plane_no=no)
 bmesh.ops.triangulate(b,faces=[f for f in b.faces if len(f.verts)>4])
 b.to_mesh(o.data);b.free();o.data.update()

X0=110.495
# La malla sale 1.5 % ancha frente a la ficha (1.949 m contra 1.920 sin espejos).
from mathutils import Matrix as M4
T=M4.Translation((X0,0,0))@M4.Diagonal((0.985,1,1,1))@M4.Translation((-X0,0,0))
for o in mallas():o.data.transform(T)
for o in mallas():
 m=mat(o)
 # El material 42 junta vidrios, piso, guardabarros internos y el fondo de la
 # parrilla: los vidrios son lo que está por encima de la cintura.
 if m=='Meshpart42Mtl':partir(o,lambda x,y,z:z>4.5,'vidrio')
 # Las tapas de los espejos vienen en el cromo de la parrilla: van negras.
 elif m=='Meshpart33Mtl':
  partir(o,lambda x,y,z:abs(x-X0)>3.57,'tapaespejo')
  # Emblemas H adelante (parrilla) y atrás (portón), regla propia.
  partir(o,lambda x,y,z:abs(x-X0)<0.45 and ((y>-53.695 and 3.2<z<3.68) or (y<-72.25 and 4.0<z<4.48)),'emblema')
 # Direccional delantera: cámara interna del faro, junto a la parrilla.
 elif m=='Meshpart67Mtl':
  cortar(o,[((X0-2.42,0,0),(1,0,0)),((X0+2.42,0,0),(1,0,0))])
  partir(o,lambda x,y,z:abs(x-X0)<2.42,'direccional')
 # Stop: la franja media con barras es la direccional (luz clara con bombillo ámbar).
 elif m=='Meshpart72Mtl':
  cortar(o,[((0,0,4.36),(0,0,1)),((0,0,4.84),(0,0,1))])
  partir(o,lambda x,y,z:4.36<z<4.84 and 2.5<abs(x-X0)<3.5,'direccional')

# Ruedas: la malla no trae. Se modelan 215/70 R16 (radio 0.355 m) en el centro
# de los pasos de rueda medidos en la carrocería.
U=3.742                      # unidades de malla por metro
R=0.355*U;W=0.215*U;ZC=1.49
VIA=3.13;LADOS=20                     # media vía (1.685 m de vía delantera real)
def material_nuevo(n,c):
 mt=bpy.data.materials.get(n) or bpy.data.materials.new(n);mt.diffuse_color=(*c,1);return mt
def revolucion(nombre,perfil,cx,cy,lado,mt,lados=24,tapa=False):
 # perfil: lista (d,r) con d hacia afuera del carro; gira alrededor del eje X.
 me=bpy.data.meshes.new(nombre);b=bmesh.new();anillos=[]
 for d,r in perfil:
  anillos.append([b.verts.new((cx+lado*d,cy+r*math.cos(2*math.pi*i/lados),ZC+r*math.sin(2*math.pi*i/lados))) for i in range(lados)])
 for a0,a1 in zip(anillos,anillos[1:]):
  for i in range(lados):
   j=(i+1)%lados;q=[a0[i],a0[j],a1[j],a1[i]]
   if lado<0:q.reverse()
   b.faces.new(q)
 if tapa:
  f=b.faces.new(anillos[-1] if lado>0 else list(reversed(anillos[-1])))
 b.to_mesh(me);b.free()
 o=bpy.data.objects.new(nombre,me);o.data.materials.append(mt);bpy.context.scene.collection.objects.link(o)
 me.validate();me.update()
 return o
negro=material_nuevo('rueda_llanta',(0.01,0.01,0.012))
plata=material_nuevo('rueda_rin',(0.5,0.52,0.53))
for nombre,cy in(('del',-56.9),('tra',-68.8)):
 for lado in(-1,1):
  cx=X0+lado*VIA
  # Llanta: de la cara interna a la externa (d crece hacia afuera).
  llanta=[(-.47*W,.64*R),(-.5*W,.8*R),(-.46*W,.95*R),(-.38*W,R),(.38*W,R),(.46*W,.95*R),(.5*W,.8*R),(.47*W,.64*R)]
  revolucion('rueda_llanta_'+nombre+str(lado),llanta,cx,cy,lado,negro,lados=LADOS)
  # Rin: aro que entra hasta la cara, cara del rin y copa central.
  rin=[(.47*W,.64*R),(.40*W,.60*R),(.30*W,.56*R),(.30*W,.30*R),(.33*W,.2*R),(.36*W,.12*R),(.37*W,0.001*R)]
  revolucion('rueda_rin_'+nombre+str(lado),rin,cx,cy,lado,plata,lados=LADOS)
  # Fondo oscuro para que no se vea a través del rin.
  revolucion('rueda_fondo_'+nombre+str(lado),[(-.47*W,.64*R),(-.2*W,.62*R),(-.2*W,0.001*R)],cx,cy,lado,negro,lados=LADOS)
  # Cinco ventanas oscuras en la cara del rin (rin de aleación de 5 radios).
  me=bpy.data.meshes.new('rueda_hueco');b=bmesh.new();dd=cx+lado*.305*W
  for k in range(5):
   a0=2*math.pi*k/5+.22;a1=a0+2*math.pi/5-.44
   q=[b.verts.new((dd,cy+r*math.cos(a),ZC+r*math.sin(a))) for r,a in((.25*R,a0+.08),(.53*R,a0),(.53*R,a1),(.25*R,a1-.08))]
   b.faces.new(q if lado>0 else q[::-1])
  b.to_mesh(me);b.free();oh=bpy.data.objects.new('rueda_hueco_'+nombre+str(lado),me);oh.data.materials.append(negro);bpy.context.scene.collection.objects.link(oh)

# Cabina: la malla no trae interior. Tablero y timón sencillos a la izquierda
# para que se vean a través del parabrisas (base del parabrisas en y=-56.4).
def caja(nombre,x0,x1,y0,y1,z0,z1):
 me=bpy.data.meshes.new(nombre);b=bmesh.new()
 v=[b.verts.new((x,y,z)) for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)]
 for f in((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)):b.faces.new([v[i] for i in f])
 bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(me);b.free()
 o=bpy.data.objects.new(nombre,me);bpy.context.scene.collection.objects.link(o);return o
caja('cabina_tablero',X0-3.15,X0+3.15,-57.7,-56.5,3.9,4.85)
# Timón: aro de 0.19 m de radio, inclinado 30 grados hacia el conductor.
me=bpy.data.meshes.new('cabina_timon');b=bmesh.new();n=16;rt=0.71;g=0.07
C=(X0-1.55,-58.3,4.45);inc=math.radians(30)
anillos=[]
for rr,dz in((rt-g,0),(rt,g),(rt+g,0),(rt,-g)):
 fila=[]
 for i in range(n):
  a=2*math.pi*i/n;u,w=rr*math.cos(a),rr*math.sin(a)
  # plano del aro: eje x y eje (0,sin,cos) inclinado; dz sobre la normal
  ny,nz=-math.cos(inc),math.sin(inc)
  fila.append(b.verts.new((C[0]+u,C[1]+w*math.sin(inc)+dz*ny,C[2]+w*math.cos(inc)+dz*nz)))
 anillos.append(fila)
for k in range(4):
 a0,a1=anillos[k],anillos[(k+1)%4]
 for i in range(n):j=(i+1)%n;b.faces.new([a0[i],a0[j],a1[j],a1[i]])
bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(me);b.free()
bpy.context.scene.collection.objects.link(bpy.data.objects.new('cabina_timon',me))
