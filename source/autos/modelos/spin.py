# Ajuste del Chevrolet Spin (spin).
# La malla (SketchUp exportado) mezcla piezas sin relación en un mismo material,
# así que aquí se parte por geometría:
# 1. Corbatín de Chevrolet adelante y atrás: la cara va a "emblema_oro" (dorado,
#    como el Spin real) y los biseles a "emblema_cromo".
# 2. Ruedas: las caras dentro del cilindro de cada rueda pasan a "rueda_llanta"
#    (caucho) o "rueda_rin" (rin, aro cromado, tuercas). La malla trae rines de
#    unas 21 pulgadas, estirados 8 % en vertical; se rehacen redondos con la
#    medida real del Spin (195/65 R15: radio 0,317 m, rin de 15").
# 3. Parrilla: las lamas blancas ("Material") de las dos rejillas delanteras
#    pasan a "parrilla" (negro, como el carro real); el marco sigue cromado.
# 4. Limpieza de la malla de SketchUp: normales volteadas, caras ocultas y una
#    tapa oscura detrás de los stops.
# 5. Pintura reducida y soldada aquí (nivel cercano) y un casco cerrado hecho a
#    mano para el nivel lejano, coloreado por zonas.
import bmesh,re
import numpy as np
def mallas():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
def nombre_mat(o):
 m=next((s.material for s in o.material_slots if s.material),None);return m.name if m else '-'
def vertices(o):
 P=np.empty(len(o.data.vertices)*3);o.data.vertices.foreach_get('co',P);return P.reshape(-1,3)
def partir(o,mascara,nuevo):
 # Pasa las caras marcadas de o a un objeto nuevo con ese nombre.
 if not mascara.any():return None
 c=o.copy();c.data=o.data.copy();c.name=nuevo;bpy.context.scene.collection.objects.link(c)
 for ob,quitar in((o,mascara),(c,~mascara)):
  bm=bmesh.new();bm.from_mesh(ob.data);bm.faces.ensure_lookup_table()
  bmesh.ops.delete(bm,geom=[bm.faces[i] for i in np.nonzero(quitar)[0]],context='FACES')
  bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS')
  bm.to_mesh(ob.data);bm.free();ob.data.update()
 return c
def centros(o):
 C=np.empty(len(o.data.polygons)*3);o.data.polygons.foreach_get('center',C);return C.reshape(-1,3)

# 1. Emblemas.
def en_emblema(C):
 frente=(C[:,0]>.93)&(C[:,0]<1.17)&(C[:,1]<.08)&(C[:,2]>.71)&(C[:,2]<.84)
 cola=(C[:,0]>.93)&(C[:,0]<1.17)&(C[:,1]>4.15)&(C[:,2]>1.04)&(C[:,2]<1.15)
 return frente|cola
for o in mallas():
 m=nombre_mat(o)
 if m=='Metal_Aluminum_Anodized':partir(o,en_emblema(centros(o)),'emblema_oro')
 elif m in('Material','Metal_Brushed','Metal_Corrogated_Shiny'):partir(o,en_emblema(centros(o)),'emblema_cromo')

# 2. Ruedas. Centro de cada una por la caja de su rin (objetos angostos del
# material Metal_Aluminum_Anodized8); el resto de ese material son ejes.
ruedas=[]
for o in mallas():
 if nombre_mat(o)!='Metal_Aluminum_Anodized8':continue
 P=vertices(o);a,b=P.min(0),P.max(0)
 if b[0]-a[0]>.12:continue
 c=(a+b)/2;afuera=b[0] if c[0]>1.04 else a[0]
 ruedas.append((afuera,1 if c[0]>1.04 else -1,c[1],c[2],(b[2]-a[2])/(b[1]-a[1])))
print('spin: ruedas',[[round(float(x),3) for x in r] for r in ruedas])
assert len(ruedas)==4
RHO_MAX=.334
def en_rueda(P,r):
 afuera,s,yc,zc,e=r
 dy=P[:,1]-yc;dz=(P[:,2]-zc)/e;rho=np.hypot(dy,dz);adentro=s*(afuera-P[:,0])
 return (rho<=RHO_MAX)&(adentro>=-.01)&(adentro<=.235)
nuevas=[]
for o in mallas():
 m=nombre_mat(o)
 if m.startswith('Color_D2') or o.name.startswith('emblema'):continue
 P=vertices(o)
 tam=np.empty(len(o.data.polygons),dtype=np.int64);o.data.polygons.foreach_get('loop_total',tam)
 idx=np.empty(tam.sum(),dtype=np.int64);o.data.polygons.foreach_get('vertices',idx)
 inicio=np.concatenate([[0],np.cumsum(tam)[:-1]])
 for i,r in enumerate(ruedas):
  dentro=en_rueda(P,r)
  # Cara dentro si todos sus vértices lo están.
  cara=np.minimum.reduceat(dentro[idx].astype(np.int8),inicio).astype(bool)
  if cara.any():
   n=partir(o,cara,('rueda_llanta_' if m=='0136_Charcoal1' else 'rueda_rin_')+str(i))
   nuevas.append((n,r));P=vertices(o)
   tam=np.empty(len(o.data.polygons),dtype=np.int64);o.data.polygons.foreach_get('loop_total',tam)
   idx=np.empty(tam.sum(),dtype=np.int64);o.data.polygons.foreach_get('vertices',idx)
   inicio=np.concatenate([[0],np.cumsum(tam)[:-1]]) if len(tam) else np.zeros(0,dtype=np.int64)
   if not len(tam):break
# Rehacer redondas con medida real (en unidades de la malla: 4,36/4,27 m).
k=cfg['largo']/4.27
R_LLANTA=.317/k;R_RIN=.205/k;RHO_LL_IN,RHO_LL_OUT,RHO_RIN=.237,.330,.262
for o,(afuera,s,yc,zc,e) in nuevas:
 P=vertices(o);dy=P[:,1]-yc;dz=(P[:,2]-zc)/e;rho=np.maximum(np.hypot(dy,dz),1e-9)
 if o.name.startswith('rueda_llanta'):
  R_IN=R_RIN*.9
  nuevo=np.where(rho>=RHO_LL_IN,R_IN+(rho-RHO_LL_IN)*(R_LLANTA-R_IN)/(RHO_LL_OUT-RHO_LL_IN),rho*R_IN/RHO_LL_IN)
 else:nuevo=rho*R_RIN/RHO_RIN
 P[:,1]=yc+dy/rho*nuevo;P[:,2]=zc+dz/rho*nuevo
 o.data.vertices.foreach_set('co',P.ravel());o.data.update()
print('spin: piezas de rueda',len(nuevas))

# 3. Lamas de la parrilla.
for o in mallas():
 if nombre_mat(o)!='Material' or o.name.startswith(('rueda','emblema')):continue
 C=centros(o)
 partir(o,(C[:,1]<.3)&(C[:,0]>.45)&(C[:,0]<1.65)&(C[:,2]<.92),'parrilla')

# 4. Normales. La malla (exportada de SketchUp) trae caras sueltas con el
#    sentido revuelto: en el juego las que miran hacia adentro salen como
#    manchas oscuras en la pintura. Cada cara de la pintura y los vidrios se
#    voltea si su normal choca contra el carro y la contraria sale al aire;
#    si las dos chocan, decide la dirección desde el centro del carro.
from mathutils.bvhtree import BVHTree
todas=mallas();V=[];F=[]
for o in todas:
 b=len(V);V+=[v.co.copy() for v in o.data.vertices];F+=[[b+i for i in p.vertices] for p in o.data.polygons]
arbol=BVHTree.FromPolygons(V,F)
Vn=np.array([list(v) for v in V]);a,b=Vn.min(0),Vn.max(0);centro=(a+b)/2;centro[2]=a[2]+.45*(b[2]-a[2]);semi=(b-a)/2
for o in todas:
 m=nombre_mat(o)
 if not(re.match(r'Color_D20(|10|11|13|2|3|4|7|8)$',m) or m in('Color_0095','Color_0099','0137_Black','Color_008','Color_D2032')):continue
 bm=bmesh.new();bm.from_mesh(o.data);voltear=[]
 for f in bm.faces:
  c=f.calc_center_median();n=f.normal
  if n.length<.5:continue
  mas=arbol.ray_cast(c+n*.003,n,4.0)[0] is not None
  menos=arbol.ray_cast(c-n*.003,-n,4.0)[0] is not None
  if mas and not menos:voltear.append(f)
  elif mas and menos and sum(((c[j]-centro[j])/semi[j]**2)*n[j] for j in range(3))<0:voltear.append(f)
 bmesh.ops.reverse_faces(bm,faces=voltear)
 print('spin: normales',o.name,m,'volteadas',len(voltear),'de',len(bm.faces))
 bm.to_mesh(o.data);bm.free();o.data.update()

# 4b. Caras ocultas. Marcos de puerta, contracaras y cauchos de las aberturas
#     quedan encerrados dentro de la carrocería y se comen el presupuesto del
#     decimado (y luego asoman como picos). Se borra en la pintura y los
#     plásticos negros toda cara desde la que ningún rayo (a ambos lados, en
#     abanico de 50 grados) sale al aire.
from mathutils import Vector
def rayos(n):
 t=n.orthogonal().normalized();u=n.cross(t).normalized();d=[n]
 for k in range(8):
  ang=k*np.pi/4;d.append((n*np.cos(np.radians(50))+(t*np.cos(ang)+u*np.sin(ang))*np.sin(np.radians(50))).normalized())
 return d
def visible(c,n):
 for s in(1,-1):
  for d in rayos(n*s):
   if arbol.ray_cast(c+d*.003,d,8.0)[0] is None:return True
 return False
for o in todas:
 m=nombre_mat(o)
 if not(re.match(r'Color_D20(|10|11|13|2|3|4|7|8)$',m) or m.startswith('0136_Charcoal') or re.match(r'Color_A(11|062|111|06)$',m) or m in('Color_D2032','Color_0083','Color_0094')):continue
 if o.name.startswith(('rueda','emblema','parrilla')):continue
 bm=bmesh.new();bm.from_mesh(o.data)
 ocultas=[f for f in bm.faces if f.normal.length>.5 and not visible(f.calc_center_median(),f.normal)]
 bmesh.ops.delete(bm,geom=ocultas,context='FACES')
 bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS')
 print('spin: ocultas',o.name,m,len(ocultas),'quedan',len(bm.faces))
 bm.to_mesh(o.data);bm.free();o.data.update()

# 4c. Los stops son solo la mica: desde adentro del carro (los vidrios dejan
#     ver) se ve su revés rojo. Una copia oscura 3 cm hacia adentro la tapa.
cx=(a[0]+b[0])/2
for o in [o for o in mallas() if re.match(r'Color_A(11|062|111|06)$',nombre_mat(o))]:
 c=o.copy();c.data=o.data.copy();c.name='tapa_stop';bpy.context.scene.collection.objects.link(c)
 P=vertices(c);P[:,0]-=np.sign(P[:,0]-cx)*.03;P[:,1]-=.03
 c.data.vertices.foreach_set('co',P.ravel());c.data.update()

# 5. Pintura. Ya sin caras ocultas se suelda, se reduce y se vuelve a soldar:
#    así comparte vértices, el suavizado de normales funciona y no quedan
#    facetas oscuras. (Soldar antes de quitar las caras ocultas traba el
#    decimado y crea picos.)
def decimar(o,meta):
 m=o.modifiers.new('r','DECIMATE');m.ratio=min(1,meta/len(o.data.polygons));m.use_collapse_triangulate=True
 activar(o);bpy.ops.object.modifier_apply(modifier='r')
 # El decimado deja vértices sueltos, a veces lejos del carro: fuera.
 bm=bmesh.new();bm.from_mesh(o.data)
 bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS')
 bm.to_mesh(o.data);bm.free();o.data.update()
def soldar_obj(o,d):
 bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=d)
 # Caras repetidas o degeneradas tras soldar: traban el decimado.
 vistas=set();sobran=[]
 for f in bm.faces:
  c=frozenset(v.index for v in f.verts)
  if len(c)<3 or c in vistas or f.calc_area()<1e-10:sobran.append(f)
  else:vistas.add(c)
 bmesh.ops.delete(bm,geom=sobran,context='FACES')
 bm.to_mesh(o.data);bm.free();o.data.update()
pint=[o for o in mallas() if re.match(r'Color_D20(|10|11|13|2|3|4|7|8)$',nombre_mat(o))]
for x in bpy.context.view_layer.objects:x.select_set(x in pint)
bpy.context.view_layer.objects.active=pint[0];bpy.ops.object.join()
cerca=pint[0];cerca.name='pintura'
soldar_obj(cerca,.0005);decimar(cerca,5800);soldar_obj(cerca,.0006)
# Nivel lejano. Ningún decimado de esta malla baja a ~400 triángulos sin
# romperse, así que la pintura lejana se arma aparte: un casco cerrado hecho
# con cortes transversales de la pintura y los vidrios (ancho a varias alturas
# en cada corte), metido 1,5 cm hacia adentro para que vidrios, luces y
# plásticos del nivel lejano queden por fuera, y con los arcos de las ruedas.
from mathutils import Vector
def casco(puntos,ruedas,cortes=17,niveles=(0,.12,.3,.48,.62,.74,.86,.95,1)):
 c=(puntos[:,0].min()+puntos[:,0].max())/2;y0,y1=puntos[:,1].min(),puntos[:,1].max()
 paso=(y1-y0)/(cortes-1);anillos=[]
 for i in range(cortes):
  y=y0+i*paso;s_=puntos[np.abs(puntos[:,1]-y)<=paso*.6]
  if i in(0,cortes-1):s_=puntos[np.abs(puntos[:,1]-y)<=paso*.9]
  zlo,zhi=s_[:,2].min(),s_[:,2].max()
  for (_,_,yc,zc,_) in ruedas:
   d=abs(y-yc)
   if d<.39:zlo=max(zlo,zc+np.sqrt(.39**2-d**2)*.9)
  zlo=min(zlo,zhi-.1);anillo=[]
  for f in niveles:
   z=zlo+f*(zhi-zlo);t=s_[np.abs(s_[:,2]-z)<=max(.04,(zhi-zlo)*.08)]
   w=np.abs(t[:,0]-c).max() if len(t) else np.abs(s_[:,0]-c).max()*.8
   anillo.append((max(w-.015,.05),z-(.015 if f==1 else 0)))
  anillos.append((y+(.012 if i==0 else -.012 if i==cortes-1 else 0),anillo))
 # Suavizado de los anchos entre cortes vecinos: menos bultos y manchas de luz.
 W=np.array([[w for w,_ in a] for _,a in anillos]);W2=W.copy();W2[1:-1]=.25*W[:-2]+.5*W[1:-1]+.25*W[2:]
 anillos=[[(c-W2[i][j],y_,z) for j,(_,z) in enumerate(a)]+[(c+W2[i][j],y_,z) for j,(_,z) in reversed(list(enumerate(a)))] for i,(y_,a) in enumerate(anillos)]
 bm=bmesh.new();V=[[bm.verts.new(p) for p in a] for a in anillos];n=len(V[0])
 for i in range(cortes-1):
  for j in range(n):bm.faces.new((V[i][j],V[i][(j+1)%n],V[i+1][(j+1)%n],V[i+1][j]))
 # Tapas del frente y la cola con un anillo interior, para que el color de
 # cada zona (rejilla, faros, stops) tenga caras donde caer.
 for k,a in((0,V[0]),(-1,V[-1])):
  m=sum((v.co for v in a),Vector())/len(a);hacia=-1 if k==0 else 1
  b=[bm.verts.new(m+(v.co-m)*.55+Vector((0,hacia*.01,0))) for v in a]
  for j in range(n):
   q=(a[j],a[(j+1)%n],b[(j+1)%n],b[j]);bm.faces.new(q if k==-1 else tuple(reversed(q)))
  bm.faces.new(b if k==-1 else list(reversed(b)))
 bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bmesh.ops.triangulate(bm,faces=bm.faces)
 me=bpy.data.meshes.new('pintura_lejos');bm.to_mesh(me);bm.free()
 o=bpy.data.objects.new('pintura_lejos',me);bpy.context.scene.collection.objects.link(o)
 o.data.materials.append(bpy.data.materials.get('Color_D20'));return o
pts=[vertices(cerca)]+[vertices(o) for o in mallas() if nombre_mat(o) in('Color_0095','Color_0099','0137_Black')]
lejos=casco(np.vstack(pts),ruedas)
# Cada cara del casco toma el tipo de la superficie original más cercana:
# pintura, vidrio, faros, stops o plástico negro (rejillas y bajos).
tipos={'vidrio':lambda o,m:m in('Color_0095','Color_0099','0137_Black'),
 'stop':lambda o,m:re.match(r'Color_A(11|062|111|06)$',m),
 'faro':lambda o,m:m in('Color_003','Translucent_Glass_Block_Light','Translucent_Glass_Block_Dark2','Translucent_Resin_Crush_Gray4'),
 'negro':lambda o,m:o.name.startswith('parrilla') or m in('Color_D2032','Metal_Corrogated_Shiny2')}
def arbol_de(objs,zmin=-9):
 V=[];F=[]
 for o in objs:
  b=len(V);V+=[v.co.copy() for v in o.data.vertices];F+=[[b+i for i in p.vertices] for p in o.data.polygons if p.center.z>zmin]
 return BVHTree.FromPolygons(V,F)
# Los vidrios de las puertas siguen por dentro de la puerta: solo cuentan
# por encima de la línea de cintura.
arboles={'pintura':arbol_de([cerca])}
for t,f in tipos.items():arboles[t]=arbol_de([o for o in mallas() if o not in(lejos,cerca) and f(o,nombre_mat(o))],.98 if t=='vidrio' else -9)
C=centros(lejos)
clase=np.array([min(arboles,key=lambda t:(arboles[t].find_nearest(Vector(c))[3] or 9)) for c in C])
print('spin: casco',{t:int((clase==t).sum()) for t in arboles})
for t in tipos:
 partir(lejos,clase==t,'casco_'+t);clase=clase[clase!=t]
print('spin: pintura cerca',len(cerca.data.polygons),'lejos',len(lejos.data.polygons))
