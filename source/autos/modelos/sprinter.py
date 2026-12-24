# Ajuste de sprinter: Mercedes-Benz Sprinter W906 315 CDI de pasajeros, techo
# alto y batalla larga (nekkantisrikar2007, "2013 Mercedes-Benz Splinter
# Passenger van"). Malla exportada de Roblox: los materiales mezclan piezas de
# fuera y de dentro (Fl1 es todo lo negro: bomper, moldura lateral, llantas,
# tapicería y paneles interiores; Meshpart9 y 10 son la pintura pero también el
# tablero y los marcos de las puertas). Aquí:
#  1. Se quitan las ruedas (discos con textura y cilindros negros).
#  2. Cada cara se clasifica en exterior o interior lanzando rayos: si casi
#     ningún rayo sale del carro, la cara está dentro (tapada por lámina o vidrio).
#     Los rayos arrancan a 1.3 cm de la cara para saltar capas casi coincidentes.
#  3. Se nombran los objetos por pieza (chapa_, negro_, interior_, espejo_,
#     parrilla_, emblema_, faro_, cola_...) y las reglas del .json van por nombre.
#  4. Se angosta la carrocería 3.5 % (sale 2.06 m de ancho contra 1.993 de ficha).
#  5. Se modelan ruedas 235/65 R16C (radio 0.356 m) en los centros originales.
# Coordenadas de la malla: Z arriba, frente hacia +Y (y=67.38), cola y=40.93,
# eje del carro en x=11.35, unas 3.81 unidades por metro.
import bmesh, math, os
from mathutils import Vector
from mathutils.bvhtree import BVHTree
X0=11.35
U=26.45/6.945                       # unidades de malla por metro
EJES=(47.116,63.401)                # y del eje trasero y del delantero
def mallas():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
def mat(o):return next((s.material.name for s in o.material_slots if s.material),'')
def centros(o):
 n=len(o.data.polygons);C=np.empty(n*3);o.data.polygons.foreach_get('center',C);return C.reshape(-1,3)
def normales_caras(o):
 n=len(o.data.polygons);C=np.empty(n*3);o.data.polygons.foreach_get('normal',C);return C.reshape(-1,3)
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

# 1. Ruedas originales fuera.
for o in mallas():
 if mat(o)=='Fl2Mtl':bpy.data.objects.remove(o)
for o in mallas():
 if mat(o)!='Fl1Mtl':continue
 C=centros(o)
 llanta=np.zeros(len(C),bool)
 for ye in EJES:llanta|=(np.hypot(C[:,1]-ye,C[:,2]-1.6)<1.63)&(np.abs(C[:,0]-X0)>2.3)
 borrar_caras(o,llanta)

# 2. Exterior o interior por rayos, con caché en la carpeta de la malla.
CLASIFICAR=('Fl1Mtl','Meshpart9Mtl','Meshpart10Mtl','Meshpart27Mtl','Meshpart2Mtl')
cache=os.path.expanduser('~/bogotown-mallas/sprinter/exterior_v2.npz')
guardado=dict(np.load(cache)) if os.path.exists(cache) else {}
objs=mallas()
def clave(o):return o.name+'_'+str(len(o.data.polygons))
if any(mat(o) in CLASIFICAR and clave(o) not in guardado for o in objs):
 V=[];F=[]
 for o in objs:
  base=len(V);V+= [v.co.copy() for v in o.data.vertices];F+=[[base+i for i in p.vertices] for p in o.data.polygons]
 arbol=BVHTree.FromPolygons(V,F)
 n=48;k=np.arange(n)+.5;phi=np.arccos(1-2*k/n);th=np.pi*(1+5**.5)*k
 D=[Vector(d) for d in np.stack([np.cos(th)*np.sin(phi),np.sin(th)*np.sin(phi),np.cos(phi)],1)]
 for o in objs:
  if mat(o) not in CLASIFICAR or clave(o) in guardado:continue
  C=centros(o);ext=np.zeros(len(C),bool)
  for i,c in enumerate(C):
   c=Vector(c);sal=0
   for d in D:
    if arbol.ray_cast(c+d*0.05,d,60)[0] is None:
     sal+=1
     if sal>=3:ext[i]=True;break
  guardado[clave(o)]=ext;print('rayos',o.name,mat(o),len(C),'exterior',int(ext.sum()))
 np.savez(cache,**guardado)

def cortar(o,planos):
 # Corta por planos (punto, normal) para que las luces partidas queden con borde recto.
 b=bmesh.new();b.from_mesh(o.data)
 for co,no in planos:
  bmesh.ops.bisect_plane(b,geom=b.verts[:]+b.edges[:]+b.faces[:],plane_co=co,plane_no=no)
 b.to_mesh(o.data);b.free();o.data.update()
for o in mallas():
 if mat(o) in('Meshpart21Mtl','Meshpart1Mtl','Meshpart65Mtl'):
  cortar(o,[((X0-2.55,0,0),(1,0,0)),((X0+2.55,0,0),(1,0,0))]+[((0,0,z),(0,0,1)) for z in(4.45,3.95,3.55)])

# 3. Nombres por pieza.
INTERIOR_ENTERO=('Seat1Mtl','Meshpart58Mtl','Meshpart35Mtl','Meshpart61Mtl')
for o in mallas():
 m=mat(o);C=centros(o);N=normales_caras(o);n=len(C)
 dx=np.abs(C[:,0]-X0)
 ext=guardado.get(clave(o)) if m in CLASIFICAR else None
 if m in INTERIOR_ENTERO:e=np.full(n,'interior')
 elif m in('Meshpart9Mtl','Meshpart10Mtl'):
  # Espejos: lo que sale del ancho de la carrocería a la altura de las ventanas.
  espejo=(dx>4.12)&(C[:,2]>5.1)&(C[:,2]<7.8)
  e=np.where(~ext,'interior',np.where(espejo,np.where(N[:,1]<-0.6,'espejoluna','espejo'),'chapa'))
 elif m=='Fl1Mtl':
  # Bajos: chasis, escape y gancho por debajo de la carrocería (z<1.1, 29 cm), no se ven.
  # Antena y base de la claraboya, en lo alto: regla propia para que la
  # reducción no las una con nada. Al frente del techo hay dientes negros
  # tapados por la lámina que la reducción destapa: fuera.
  alto=np.where((C[:,1]>58)&(dx>0.35),'bajos','antena')
  # Franja del techo interior detrás del borde alto del parabrisas: asoma por
  # encima del vidrio cuando se reduce el techo. Fuera.
  franja=(C[:,1]>59.5)&(C[:,1]<62.5)&(dx>0.4)&(dx<3)&(C[:,2]>7.8)&(C[:,2]<=9.3)
  e=np.where(ext,np.where((C[:,2]<1.1)|franja,'bajos',np.where(C[:,2]>9.3,alto,'negro')),'interior')
 elif m=='Meshpart27Mtl':
  # Estrella de la parrilla: aro de 0.43 de radio en el centro, al frente.
  estrella=(C[:,1]>66.9)&(np.hypot(C[:,0]-X0,C[:,2]-3.65)<0.43)
  e=np.where(~ext,'interior',np.where(estrella,'emblema','parrilla'))
 elif m=='Meshpart20Mtl':e=np.full(n,'emblema')          # estrella del portón
 elif m=='Meshpart5Mtl':e=np.full(n,'vidrio')
 elif m=='Meshpart2Mtl':e=np.where(ext,'lateral','interior')
 elif m in('Meshpart21Mtl','Meshpart1Mtl','Meshpart65Mtl'):
  frente=C[:,1]>60
  # Faro: la cuarta parte de adentro (junto a la parrilla) es la direccional.
  faro=np.where(dx<2.55,'direccional','faro')
  # Calavera vertical, de arriba abajo: freno, direccional, reversa, freno.
  z=C[:,2]
  cola=np.where(z>4.45,'stop',np.where(z>3.95,'direccional',np.where(z>3.55,'reversa','stop')))
  cola=np.where(z>9,'stop',cola)                              # tercer stop
  e=np.where(frente,faro,np.char.add('cola',cola))
 else:
  print('sin pieza',o.name,m,n);e=np.full(n,'interior')
 partir(o,e)

# 3b. Interior. Reducir 90 mil caras de tapicería a mil las vuelve astillas, así
# que se trabaja por islas (piezas sueltas): cada asiento (espaldar, cojín) pasa
# a una caja del tamaño de la pieza; lo de dentro de los faros y el motor, y los
# tornillos sueltos, se borran; el timón va en su propia regla. Del forro
# (paredes, techo interior, piso) solo queda el tablero; el piso va en caja.
def islas(b):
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
 return isla,k
cajas=[]
for o in [o for o in mallas() if o.name.startswith('interior_')]:
 b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table();b.verts.ensure_lookup_table()
 isla,k=islas(b)
 V=np.array([v.co[:] for v in b.verts])
 et=np.full(len(b.faces),'forro',dtype='<U8')
 fv=[[v.index for v in f.verts] for f in b.faces]
 for i in range(k):
  caras_i=np.nonzero(isla==i)[0];P=V[sorted({v for c in caras_i for v in fv[c]})]
  lo,hi=P.min(0),P.max(0);ext_=hi-lo;n=len(caras_i)
  if lo[1]>64.5:t='quitar'                                   # faros por dentro, motor
  elif n>1000 and 8.4<lo[0] and hi[0]<10.4 and 60.2<lo[1] and hi[1]<61.5:t='timon'
  elif ext_.max()<0.25:t='quitar'                              # tornillos, broches
  elif n>=100 and ext_.max()<3.4 and lo[2]>3.8 and hi[2]<7.6 and hi[1]<59.5:
   # Asientos de tapicería a caja; marcos y patas metálicas debajo, fuera.
   t='caja' if mat(o) in('Fl1Mtl','Seat1Mtl') else 'quitar'
   if t=='caja':cajas.append((lo,hi))
  elif lo[1]>59.3 and hi[2]<7.0:t='forro'                    # tablero
  else:t='quitar'           # forro de paredes, techo y piso: astillas al reducir
  et[caras_i]=t
 b.free()
 partir(o,np.where(et=='caja','quitar',et))
for o in mallas():
 if o.name.startswith('quitar_'):bpy.data.objects.remove(o)
# Cajas de los asientos (12 triángulos cada una) y piso del salón a 0.64 m,
# para que por las ventanas no se vea la calle a través del carro.
cajas.append((np.array([X0-3.75,41.6,2.35]),np.array([X0+3.75,59.6,2.45])))
me=bpy.data.meshes.new('asientos');b=bmesh.new()
for lo,hi in cajas:
 if hi[2]-lo[2]>2:
  # Espaldar reclinado: losa de 0.4 que va del frente abajo a la cola arriba.
  ys={lo[2]:(hi[1]-.4,hi[1]),hi[2]:(lo[1],lo[1]+.4)}
 else:ys={lo[2]:(lo[1],hi[1]),hi[2]:(lo[1],hi[1])}
 v=[b.verts.new((x,ys[z][j],z)) for x in(lo[0],hi[0]) for j in(0,1) for z in(lo[2],hi[2])]
 for f in((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)):b.faces.new([v[i] for i in f])
bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(me);b.free()
bpy.context.scene.collection.objects.link(bpy.data.objects.new('asientos',me))
print('asientos',len(cajas))

# 4. Ancho de ficha.
from mathutils import Matrix as M4
T=M4.Translation((X0,0,0))@M4.Diagonal((1.993/2.063,1,1,1))@M4.Translation((-X0,0,0))
for o in mallas():o.data.transform(T)

# 5. Ruedas 235/65 R16C con rin de acero y copa; vía de 1.71 m.
R=0.356*U;W=0.235*U;ZC=R;VIA=0.855*U;LADOS=20
def material_nuevo(n,c):
 mt=bpy.data.materials.get(n) or bpy.data.materials.new(n);mt.diffuse_color=(*c,1);return mt
def revolucion(nombre,perfil,cx,cy,lado,mt):
 me=bpy.data.meshes.new(nombre);b=bmesh.new();anillos=[]
 for d,r in perfil:
  anillos.append([b.verts.new((cx+lado*d,cy+r*math.cos(2*math.pi*i/LADOS),ZC+r*math.sin(2*math.pi*i/LADOS))) for i in range(LADOS)])
 for a0,a1 in zip(anillos,anillos[1:]):
  for i in range(LADOS):
   j=(i+1)%LADOS;q=[a0[i],a0[j],a1[j],a1[i]]
   if lado<0:q.reverse()
   b.faces.new(q)
 b.to_mesh(me);b.free()
 o=bpy.data.objects.new(nombre,me);o.data.materials.append(mt);bpy.context.scene.collection.objects.link(o)
 return o
negro=material_nuevo('rueda_llanta',(0.01,0.01,0.012))
plata=material_nuevo('rueda_rin',(0.5,0.52,0.53))
for nombre,cy in(('tra',EJES[0]),('del',EJES[1])):
 for lado in(-1,1):
  cx=X0+lado*VIA
  llanta=[(-.47*W,.62*R),(-.5*W,.8*R),(-.46*W,.95*R),(-.38*W,R),(.38*W,R),(.46*W,.95*R),(.5*W,.8*R),(.47*W,.62*R)]
  revolucion('rueda_llanta_'+nombre+str(lado),llanta,cx,cy,lado,negro)
  # Rin de acero: aro, cara plana y copa central con la estrella.
  rin=[(.47*W,.62*R),(.40*W,.58*R),(.32*W,.55*R),(.32*W,.30*R),(.36*W,.26*R),(.40*W,.18*R),(.41*W,0.001*R)]
  revolucion('rueda_rin_'+nombre+str(lado),rin,cx,cy,lado,plata)
  revolucion('rueda_fondo_'+nombre+str(lado),[(-.47*W,.62*R),(-.2*W,.6*R),(-.2*W,0.001*R)],cx,cy,lado,negro)
  # Seis huecos de ventilación en la cara del rin.
  me=bpy.data.meshes.new('rueda_hueco');b=bmesh.new();dd=cx+lado*.325*W
  for k in range(6):
   a0=2*math.pi*k/6+.3;a1=a0+.5
   q=[b.verts.new((dd,cy+r*math.cos(a),ZC+r*math.sin(a))) for r,a in((.36*R,a0),(.5*R,a0),(.5*R,a1),(.36*R,a1))]
   b.faces.new(q if lado>0 else q[::-1])
  b.to_mesh(me);b.free();oh=bpy.data.objects.new('rueda_hueco_'+nombre+str(lado),me);oh.data.materials.append(negro);bpy.context.scene.collection.objects.link(oh)
