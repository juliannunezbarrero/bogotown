# Ajuste de dual: padrón dual de TransMilenio de la Carrera Séptima (Volvo
# B215RH híbrido con Busscar Urbanuss Pluss S3 en la vida real). No hay malla
# libre de esa carrocería: la base es el "Marcopolo Torino VW17-230" de
# frankfkn (Torino G6 2007 sobre Volksbus 17-230), que ya trae las tres puertas
# derechas con escalones donde las lleva el dual. Coordenadas de la malla: Z
# arriba, frente hacia +Y (y=6,12), cola y=-6,12, metros a escala real,
# costado derecho (puertas) en +X. Piso del salón a 1,00 m.
#  1. Fuera lo que no sirve: sombra, letreros VW y Marcopolo, ruteros,
#     calcomanías, luces duplicadas, chasis (va una caja negra).
#  2. Se abren las dos puertas izquierdas de piso alto en las ventanas 3 y 4
#     (mitad delantera, entre ejes): se corta todo lo que hay en el vano y se
#     arman marcos, umbral y hojas (copia espejada de las hojas de la puerta
#     delantera derecha, estiradas al vano).
#  3. Interior simplificado: sillas en caja, tubos amarillos rectos, piso,
#     forro bajo las ventanas, cielo raso, tablero y timón.
#  4. Pintura del dual (manual SITP, híbrido): centro rojo en "chapa" con
#     bordes cortados al plano; extremos de los costados y del techo plateados,
#     frente y cola verdes, bandas de ventanas y hojas de puerta negras.
#  5. Franja reflectiva amarilla de 10 cm en los dos costados.
import bmesh,math,os,re
from mathutils import Vector
from mathutils.bvhtree import BVHTree

def mallas():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
def mat(o):return next((s.material.name for s in o.material_slots if s.material),'')
def por_mat(m):return [o for o in mallas() if mat(o)==m and not o.name.startswith('hoja')]
def centros(o):
 n=len(o.data.polygons);C=np.empty(n*3);o.data.polygons.foreach_get('center',C);return C.reshape(-1,3)
def normales(o):
 n=len(o.data.polygons);C=np.empty(n*3);o.data.polygons.foreach_get('normal',C);return C.reshape(-1,3)
def borrar_caras(o,quitar):
 quitar=np.asarray(quitar,bool)
 if not quitar.any():return
 b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table()
 bmesh.ops.delete(b,geom=[b.faces[i] for i in np.nonzero(quitar)[0]],context='FACES')
 b.to_mesh(o.data);b.free();o.data.update()
def partir(o,etiquetas):
 # Un objeto por etiqueta ("<etiqueta>_<nombre>") con sus caras; el original se borra.
 etiquetas=np.asarray(etiquetas)
 for e in sorted(set(etiquetas.tolist())):
  if e=='quitar':continue
  c=o.copy();c.data=o.data.copy();c.name=e+'_'+o.name;bpy.context.scene.collection.objects.link(c)
  borrar_caras(c,etiquetas!=e)
 bpy.data.objects.remove(o)
def islas(o):
 # Etiqueta de pieza suelta por cara y caja de cada pieza.
 b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table()
 isla=np.full(len(b.faces),-1);k=0
 for f in b.faces:
  if isla[f.index]>=0:continue
  pila=[f];isla[f.index]=k
  while pila:
   g=pila.pop()
   for e in g.edges:
    for h in e.link_faces:
     if isla[h.index]<0:isla[h.index]=k;pila.append(h)
  k+=1
 V=np.array([v.co[:] for v in b.verts]).reshape(-1,3)
 lo=np.full((k,3),1e9);hi=np.full((k,3),-1e9);n=np.zeros(k,int)
 for f in b.faces:
  i=isla[f.index];P=V[[v.index for v in f.verts]]
  lo[i]=np.minimum(lo[i],P.min(0));hi[i]=np.maximum(hi[i],P.max(0));n[i]+=1
 b.free();return isla,lo,hi,n
def cortar(o,planos,filtro):
 # Corta con planos (punto, normal) solo las caras cuya caja (lo, hi) cumple filtro.
 b=bmesh.new();b.from_mesh(o.data)
 for co,no in planos:
  b.faces.ensure_lookup_table()
  fs=[]
  for f in b.faces:
   P=np.array([v.co[:] for v in f.verts])
   if filtro(Vector(P.min(0)),Vector(P.max(0))):fs.append(f)
  if not fs:continue
  es=list({e for f in fs for e in f.edges});vs=list({v for f in fs for v in f.verts})
  bmesh.ops.bisect_plane(b,geom=fs+es+vs,plane_co=co,plane_no=no)
 b.to_mesh(o.data);b.free();o.data.update()
def color_caras(o):
 # Color de la textura en el centro UV de cada cara (lineal, 0-1).
 mt=next((s.material for s in o.material_slots if s.material),None)
 n=len(o.data.polygons)
 try:
  nd=mt.node_tree.nodes['Principled BSDF'].inputs['Base Color'].links[0].from_node
  for _ in range(6):
   if nd.type=='TEX_IMAGE':break
   nd=[i for i in nd.inputs if i.is_linked][0].links[0].from_node
  im=nd.image;w,h=im.size;px=np.empty(w*h*4,np.float32);im.pixels.foreach_get(px);px=px.reshape(h,w,4)
 except Exception:return np.full((n,3),.5)
 uv=np.empty(len(o.data.loops)*2);o.data.uv_layers.active.data.foreach_get('uv',uv);uv=uv.reshape(-1,2)
 ini=np.empty(n,int);o.data.polygons.foreach_get('loop_start',ini)
 tot=np.empty(n,int);o.data.polygons.foreach_get('loop_total',tot)
 suma=np.add.reduceat(uv,ini) if n else uv[:0]
 u=(suma/tot[:,None])%1
 return px[np.minimum((u[:,1]*h).astype(int),h-1),np.minimum((u[:,0]*w).astype(int),w-1),:3]
def nuevo(nombre,tris_o_quads):
 # Objeto a partir de una lista de caras (cada una, lista de puntos).
 me=bpy.data.meshes.new(nombre);b=bmesh.new();cache={}
 for cara in tris_o_quads:
  vs=[]
  for p in cara:
   k=tuple(round(x,5) for x in p)
   if k not in cache:cache[k]=b.verts.new(k)
   vs.append(cache[k])
  try:b.faces.new(vs)
  except ValueError:pass
 b.to_mesh(me);b.free()
 o=bpy.data.objects.new(nombre,me);bpy.context.scene.collection.objects.link(o);return o
def caja(x0,x1,y0,y1,z0,z1):
 P=[(x,y,z) for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)]
 return [[P[i] for i in f] for f in((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3))]
def prisma(a,b,r,lados=4):
 # Tubo recto de a a b, sin tapas.
 a=Vector(a);b=Vector(b);d=(b-a).normalized()
 u=d.orthogonal().normalized();v=d.cross(u)
 an=[[a+(u*math.cos(2*math.pi*i/lados+math.pi/4)+v*math.sin(2*math.pi*i/lados+math.pi/4))*r for i in range(lados)]]
 an.append([p+(b-a) for p in an[0]])
 return [[an[0][i][:],an[0][(i+1)%lados][:],an[1][(i+1)%lados][:],an[1][i][:]] for i in range(lados)]

# ---------------------------------------------------------------------------
# 1. Fuera.
OMITIR={'shadow','17_230','fkn_marc','fkn_adsv_alpha','fkn_itinerario','fkn_itinerario_x2','fkn_caixcob',
 'matrix_l__trans','Matte__FFCCCCCC','Matte__FFFFFFFF','reflexion2','reflexion3','branco','fkn_grades_marc2',
 'fkn_mano_vw','fkn_tori_lp2','fkn_tori_lp2__trans','material','fkn_chassi_v','fkn_int2__spec'}
# Letreros de ruta originales (se borran, pero marcan dónde van los del juego).
LETREROS=[]
for o in mallas():
 if mat(o)=='fkn_itinerario_x2':
  for p in o.data.polygons:
   P=np.array([o.data.vertices[i].co[:] for i in p.vertices]);LETREROS.append((P.min(0),P.max(0)))
SUELO=min(v.co.z for o in mallas() if mat(o)=='hankookx512' for v in o.data.vertices)
for o in mallas():
 if mat(o) in OMITIR:bpy.data.objects.remove(o)

# ---------------------------------------------------------------------------
# 2. Puertas izquierdas. Ventanas 3 y 4 del costado izquierdo: marcos en
#    y 0,06-1,50 y 1,52-2,96, z 1,84-2,96. Vanos de 1,24 m (como el plano del
#    manual) centrados en cada ventana; piso a 1,00 y dintel a 2,90.
PISO,DINTEL,TOPE=1.00,2.90,2.97
VANOS=[(0.16,1.40),(1.62,2.86)]
Y0,Y1=0.06,2.96                      # tramo de las dos ventanas que desaparecen
# Perfil del costado izquierdo (x de la lámina por altura), medido con rayos
# en la ventana 5, que no se toca.
objs=[o for o in mallas() if mat(o) in('fkn_tori_volks','fkn_ferros_conj','fkn_tori_volks_vd__trans')]
V=[];F=[]
for o in objs:
 base=len(V);V+=[v.co.copy() for v in o.data.vertices];F+=[[base+i for i in p.vertices] for p in o.data.polygons]
arbol=BVHTree.FromPolygons(V,F)
ZS=np.array([0.95,1.10,1.30,1.50,1.70,1.84,2.00,2.20,2.40,2.60,2.80,2.97])
def lamina_x(y,z,lado=-1):
 h=arbol.ray_cast(Vector((lado*3,y,z)),Vector((-lado,0,0)),3)
 return h[0].x if h[0] is not None else None
XS=[]
for z in ZS:
 xs=[lamina_x(y,z) for y in(-0.9,-0.7,-0.5)];xs=[x for x in xs if x is not None]
 XS.append(min(xs) if xs else -1.2)
XS=np.array(XS)
def xout(z):return float(np.interp(z,ZS,XS))
print('perfil costado izquierdo',[(float(z),round(float(x),3)) for z,x in zip(ZS,XS)])

# 2a. Hojas: las de la puerta delantera derecha (dos hojas de 0,55 m con vidrio
#     arriba y abajo) se copian antes de cortar nada.
FY0,FY1,FZ0,FZ1=4.60,5.74,0.47,2.70
hojas=[]
for o in mallas():
 m=mat(o)
 if m not in('fkn_tori_volks','fkn_tori_volks_vd__trans','preto'):continue
 C=centros(o);sel=(C[:,0]>1.10)&(C[:,0]<1.165)&(C[:,1]>FY0)&(C[:,1]<FY1)&(C[:,2]>FZ0-.02)&(C[:,2]<FZ1+.02)
 if not sel.any():continue
 for y0,y1 in VANOS:
  c=o.copy();c.data=o.data.copy();bpy.context.scene.collection.objects.link(c)
  borrar_caras(c,~sel)
  me=c.data;P=np.empty(len(me.vertices)*3);me.vertices.foreach_get('co',P);P=P.reshape(-1,3)
  P[:,0]=-P[:,0]
  P[:,1]=y0+(P[:,1]-FY0)*(y1-y0)/(FY1-FY0)
  P[:,2]=PISO+(P[:,2]-FZ0)*(DINTEL-PISO)/(FZ1-FZ0)
  me.vertices.foreach_set('co',P.ravel())
  b=bmesh.new();b.from_mesh(me);bmesh.ops.reverse_faces(b,faces=b.faces[:]);b.to_mesh(me);b.free();me.update()
  c.name=('hojaluna_' if m=='fkn_tori_volks_vd__trans' else 'hoja_')+o.name
  hojas.append(c)

# 2b. Ventanas 3 y 4 enteras fuera (vidrios, marcos, gomas): piezas sueltas que
#     caen dentro del tramo.
for o in mallas():
 if o in hojas:continue
 isla,lo,hi,n=islas(o)
 dentro=(hi[:,0]<-1.0)&(lo[:,1]>Y0-.05)&(hi[:,1]<Y1+.05)&(lo[:,2]>1.75)&(hi[:,2]<3.0)
 if dentro.any():borrar_caras(o,dentro[isla])
# 2c. Vanos: se corta todo lo del costado izquierdo (x<-0.98) en cada vano.
lado=lambda lo,hi:lo.x<-0.97 and hi.z>0.85 and lo.z<3.05 and hi.y>Y0-0.6 and lo.y<Y1+0.6
for o in mallas():
 if o in hojas:continue
 C=centros(o)
 if not ((C[:,0]<-0.97)&(C[:,1]>Y0-.6)&(C[:,1]<Y1+.6)).any():continue
 # Todo el tramo de las dos ventanas, del piso a TOPE: lo cubren los marcos.
 cortar(o,[((0,Y0,0),(0,1,0)),((0,Y1,0),(0,1,0)),((0,0,PISO+.005),(0,0,1)),((0,0,TOPE),(0,0,1))],lado)
 C=centros(o)
 borrar_caras(o,(C[:,0]<-0.97)&(C[:,1]>Y0)&(C[:,1]<Y1)&(C[:,2]>PISO+.005)&(C[:,2]<TOPE))

# ---------------------------------------------------------------------------
# 3. Interior. Las sillas (piezas grandes de fkn_bancos) pasan a cajas; los
#    tubos (piezas largas y delgadas) a prismas amarillos; lo demás del salón
#    se borra.
sillas=[];tubos=[]
def en_puertas_izq(lo,hi):return hi[0]<0 and lo[1]<Y1+.05 and hi[1]>Y0-.05
for o in por_mat('fkn_bancos'):
 isla,lo,hi,n=islas(o);C=centros(o)
 for i in np.nonzero(n>=450)[0]:
  if en_puertas_izq(lo[i],hi[i]) or hi[i][1]>4.3:continue    # sillas del vano y la del conductor (va aparte)
  # Lado del espaldar: donde quedan las caras más altas de la pieza.
  arriba=(isla==i)&(C[:,2]>lo[i][2]+0.75*(hi[i][2]-lo[i][2]))
  atras=-1 if C[arriba,1].mean()<(lo[i][1]+hi[i][1])/2 else 1
  sillas.append((lo[i].copy(),hi[i].copy(),atras))
sillas.append((np.array([-0.95,4.50,1.42]),np.array([-0.42,5.00,2.10]),-1))   # conductor: cojín a 1,52 como el original
for m in('fkn_int1','fkn_cadeirante','fkn_ferbor','fkn_internos1','preto','fkn_ferros_conj','fkn_tori07_int1'):
 for o in por_mat(m):
  isla,lo,hi,n=islas(o);d=hi-lo
  for i in range(len(n)):
   if lo[i][2]<0.95 or hi[i][2]>3.2 or abs(lo[i][0])>1.12 and abs(hi[i][0])>1.12:continue
   finos=d[i]<0.075
   if finos.sum()==2 and d[i].max()>0.45:
    c=(lo[i]+hi[i])/2;eje=int(np.argmax(d[i]))
    a=c.copy();b_=c.copy();a[eje]=lo[i][eje];b_[eje]=hi[i][eje]
    if eje==1:a[2]=b_[2]=lo[i][2]+0.02          # barras del techo: el tubo va abajo
    if en_puertas_izq(np.minimum(a,b_)-[.1,0,0],np.maximum(a,b_)) and min(a[0],b_[0])<-0.85:continue
    tubos.append((tuple(a),tuple(b_)))
# Sin repetidos (piezas dobles).
tubos=sorted({tuple(round(x,2) for x in a+b) for a,b in tubos})
print('sillas',len(sillas),'tubos',len(tubos))
# Peldaños de las puertas derechas (fkn_cadeirante bajo el piso) se quedan.
PUERTAS_DER=[(4.58,5.76),(0.01,1.19),(-4.25,-3.08)]
for o in por_mat('fkn_cadeirante'):
 C=centros(o);esc=(C[:,0]>0.4)&(C[:,2]<0.99)&(normales(o)[:,2]>0.8)   # solo las huellas
 esc&=np.any([(C[:,1]>a-.05)&(C[:,1]<b+.05) for a,b in PUERTAS_DER],axis=0)
 partir(o,np.where(esc,'escalon','quitar'))
for m in('fkn_int1','fkn_ferbor','fkn_internos1','fkn_bancos','fkn_tori07_int1'):
 for o in por_mat(m):
  bpy.data.objects.remove(o)
# Negros y marcos que quedan dentro del salón (respaldos, soportes).
for m in('preto','fkn_ferros_conj'):
 for o in por_mat(m):
  isla,lo,hi,n=islas(o)
  dentro=(np.abs(lo[:,0])<1.10)&(np.abs(hi[:,0])<1.10)&(lo[:,2]>1.0)&(hi[:,2]<3.15)&(hi[:,1]<5.5)&(lo[:,1]>-5.9)
  borrar_caras(o,dentro[isla])
# Tablero, timón y consola: 30 mil caras que la reducción vuelve astillas. Se
# cambian por cajas y un aro (timón original: centro x -0,725, y 5,25, z 1,71,
# 0,43 m de diámetro, inclinado hacia el conductor).
TABLERO={'fkn_txd1','fkn_tori07_int1v','fkn_tori07_int1v2','fkn_mt_1','fkn_volks_e3','volksbusx2','vwe5','vwe5n','fkn_couro_cl','fkn_int2','vw_volante'}
for o in mallas():
 if mat(o) in TABLERO:bpy.data.objects.remove(o)
nuevo('tablero',caja(-1.15,1.15,5.55,5.95,1.30,1.60)+caja(-1.00,-0.45,5.38,5.60,1.45,1.78)+caja(-1.10,1.10,5.70,5.86,2.72,3.15))
cen=Vector((-0.725,5.25,1.71));nn=Vector((0,-0.71,0.70)).normalized();u=Vector((1,0,0));v=nn.cross(u)
aro=[cen+(u*math.cos(2*math.pi*k/12)+v*math.sin(2*math.pi*k/12))*0.215 for k in range(13)]
caras=[]
for a,b in zip(aro,aro[1:]):caras+=prisma(a[:],b[:],0.018)
caras+=prisma(cen[:],(cen+nn*-0.25)[:],0.025)                   # columna
nuevo('timon',caras)
for o in mallas():
 if mat(o)=='fkn_piso_tori_op2':o.name='piso_'+o.name
 elif mat(o)=='fkn_aluminio':o.name='forro_'+o.name
 elif mat(o)=='fkn_tori_retrovisores':o.name='espejo_'+o.name
 elif mat(o)=='hankookx512':o.name='rueda_llanta_'+o.name

# Sillas: cojín, espaldar y pata. El espaldar va del lado más alto de la pieza.
caras=[]
for lo,hi,atras in sillas:
 xc=(lo[0]+hi[0])/2;yc=(lo[1]+hi[1])/2
 zc=lo[2]+0.10
 caras+=caja(lo[0]+.01,hi[0]-.01,lo[1]+(.06 if atras<0 else 0),hi[1]-(0 if atras<0 else .06),zc-.05,zc)
 ya=lo[1]+.05 if atras<0 else hi[1]-.05
 P=[(x,ya+atras*dy,z) for x in(lo[0]+.02,hi[0]-.02) for dy,z in((-.04,zc),(.04,zc),(-.10,hi[2]),(-.02,hi[2]))]
 caras+=[[P[i] for i in f] for f in((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3))]
 caras+=caja(xc-.06,xc+.06,yc-.06,yc+.06,PISO,zc-.05)[2:]
nuevo('sillas',caras)
caras=[]
for t in tubos:caras+=prisma(t[:3],t[3:],0.018)
nuevo('tubos',caras)
# Cielo raso y caja de bajos (el chasis original se borró).
nuevo('cielo',[[(-1.10,-5.85,3.16),(1.10,-5.85,3.16),(1.10,5.55,3.16),(-1.10,5.55,3.16)]])
nuevo('bajos',caja(-0.95,0.95,-5.6,5.6,0.30,0.42))

# 2d. Marcos de las puertas izquierdas: jambas, dintel y umbral, siguiendo la
#     inclinación del costado.
def placa(y0,y1,z0,z1,hondo):
 # Prisma entre y0-y1 y z0-z1, de la lámina hacia adentro (hondo metros).
 P=[(xout(z)-.012+(hondo if k else 0),y,z) for k in(0,1) for y in(y0,y1) for z in(z0,z1)]
 return [[P[i] for i in f] for f in((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3))]
caras=[]
bordes=[Y0]+[y for v in VANOS for y in v]+[Y1]
for a,b in zip(bordes[0::2],bordes[1::2]):caras+=placa(a,b,PISO-.02,TOPE,0.16)    # jambas
caras+=placa(Y0,Y1,DINTEL,TOPE,0.16)                                                # dintel
nuevo('marco_puertas',caras)
caras=[]
for y0,y1 in VANOS:caras+=placa(y0,y1,PISO-.03,PISO+.004,0.20)
nuevo('umbral_puertas',caras)

# ---------------------------------------------------------------------------
# 4. Pintura. t = posición a lo largo (-1 cola, 1 frente); el rojo es el
#    lente central del plano del manual (p. 112): abajo llega casi a las
#    puntas, arriba de las ventanas va de -0,42 a 0,45 y en el eje del techo
#    se cierra a -0,17 / 0,16.
MEDIO,MEDIA=0.0,6.12
ZV0,ZV1=1.84,2.96                     # banda de ventanas
def frente_bajo(z):return 0.88-0.12*(z-0.40)/(ZV0-0.40)
def cola_baja(z):return -0.84+0.14*(z-0.40)/(ZV0-0.40)
def techo(s,borde,eje):return eje+(borde-eje)*(1-math.sqrt(max(0.,1-min(s,1.)**2)))
cuerpo=por_mat('fkn_tori_volks')
for o in cuerpo:
 # Cortes del lente: bajo las ventanas un plano inclinado por extremo; sobre
 # ellas un corte vertical; en el techo, tramos de la elipse.
 lat=lambda lo,hi:(hi.x>0.9 or lo.x<-0.9) and lo.z<ZV0+0.01 and lo.y<5.86 and hi.y>-5.86
 def plano_lat(tf):
  a=Vector((0,tf(0.40)*MEDIA,0.40));b=Vector((0,tf(ZV0)*MEDIA,ZV0));d=b-a
  return (a,Vector((0,-d.z,d.y)).normalized())
 cortar(o,[plano_lat(frente_bajo),plano_lat(cola_baja)],lat)
 alto=lambda lo,hi:hi.z>ZV1-0.01 and (hi.x>0.80 or lo.x<-0.80)
 cortar(o,[((0,0.45*MEDIA,0),(0,1,0)),((0,-0.42*MEDIA,0),(0,1,0))],alto)
 for borde,eje in((0.45,0.16),(-0.42,-0.17)):
  ss=np.linspace(0,1,7)
  for s0,s1 in zip(ss,ss[1:]):
   for lx in(-1,1):
    a=Vector((lx*s0*0.95,techo(s0,borde,eje)*MEDIA,3.2));b=Vector((lx*s1*0.95,techo(s1,borde,eje)*MEDIA,3.2));d=b-a
    no=Vector((-d.y,d.x,0)).normalized()
    a0,a1=sorted((lx*(s0*0.95-0.02),lx*(s1*0.95+0.02)))
    f=lambda lo,hi,a0=a0,a1=a1:hi.z>3.10 and lo.x<=a1 and hi.x>=a0
    cortar(o,[(a,no)],f)
 cortar(o,[((0,0,2.25),(0,0,1)),((1.0,0,0),(1,0,0)),((-1.0,0,0),(1,0,0))],lambda lo,hi:lo.y<-5.6 and hi.z>2.2)
 C=centros(o);N=normales(o);isla,lo,hi,n=islas(o)
 et=np.empty(len(C),dtype='<U8')
 for i,(c,nn) in enumerate(zip(C,N)):
  x,y,z=c;t=(y-MEDIO)/MEDIA
  if y>5.84 or (y>5.45 and nn[1]>0.55):                                         # frente
   # Lo que queda detrás del parabrisas (pestañas del marco) va negro.
   et[i]='banda' if abs(x)<1.14 and 1.40<z<2.64 else 'verde' if z>0.93 else 'plata'
  elif y<-5.84 or (y<-5.6 and nn[1]<-0.55):                                    # cola
   et[i]='banda' if z>2.25 and abs(x)<1.0 else 'verde' if z>0.93 else 'plata'
  elif abs(x)>0.97 and z<ZV0:et[i]='chapa' if cola_baja(z)<t<frente_bajo(z) else 'plata'
  elif abs(x)>0.97 and z<ZV1:et[i]='banda'
  elif abs(x)>0.80:et[i]='chapa' if -0.42<t<0.45 else 'plata'
  else:
   s=abs(x)/0.95
   et[i]='chapa' if techo(s,-0.42,-0.17)<t<techo(s,0.45,0.16) else 'plata'
 # Hojas de las puertas derechas: piezas delgadas en x=1,13-1,15 dentro de los vanos.
 hoja=(lo[:,0]>1.10)&(hi[:,0]<1.17)&(hi[:,2]-lo[:,2]>2.0)
 et[hoja[isla]]='hoja'
 partir(o,et)
for o in por_mat('fkn_tori_volks_vd__trans'):o.name='vidrio_'+o.name

# ---------------------------------------------------------------------------
# Luces por color de la textura.
for o in por_mat('fkn_tori_lp'):
 C=centros(o);K=color_caras(o);r,g,b=K[:,0],K[:,1],K[:,2]
 ambar=(r>0.35)&(g>0.12)&(g<0.75*r)&(b<0.25*r)
 rojo=(r>0.12)&(g<0.35*r)&(b<0.45*r)&~ambar
 claro=(r>0.30)&(g>0.30)&(b>0.30)
 et=np.full(len(C),'luzgris',dtype='<U12')
 fr=C[:,1]>5.8;co=C[:,1]<-5.8;la=~fr&~co
 et[fr&claro]='faro';et[fr&ambar]='direccional'
 et[co&rojo]='colastop';et[co&ambar]='coladirec';et[co&claro]='colareversa'
 # Cada lente sale de un solo color: la textura trae dibujo oscuro dentro de
 # los cristales y por cara quedaba moteado. Se vota por pieza suelta.
 isla,lo,hi,n=islas(o)
 for i in range(len(n)):
  s_=isla==i;v=et[s_];col=v[v!='luzgris']
  if len(col)>0.3*len(v):
   k,c=np.unique(col,return_counts=True);et[s_]=k[np.argmax(c)]
 # Laterales: se cambian por cajitas ámbar del tamaño de cada lente (reducidos
 # quedaban como manchas con huecos).
 lat=[i for i in range(len(n)) if abs(lo[i][1])<5.8 and abs(hi[i][1])<5.8 and min(abs(lo[i][0]),abs(hi[i][0]))>1.1]
 caras=[]
 for i in lat:
  if n[i]<150:continue                    # piezas menores del mismo farol: fuera
  lx=1 if lo[i][0]>0 else -1;xo=hi[i][0] if lx>0 else lo[i][0]
  caras+=caja(min(xo,xo-lx*0.02),max(xo,xo-lx*0.02),lo[i][1],hi[i][1],lo[i][2],hi[i][2])
 nuevo('lateral',caras)
 et[np.isin(isla,lat)]='quitar'
 partir(o,et)
# Rines: los originales (41 mil caras) se vuelven grumos al reducirlos. Se
# rehacen de revolución, rojos como pide el manual (rines del color de la
# carrocería), con cubo oscuro, ocho huecos y un disco de fondo. Llantas
# originales: delanteras de x 0,86 a 1,13 (y 3,775) y traseras dobles de 0,61 a
# 1,18 (y -2,115); centro a 0,515 m, rin de 0,255 m de radio.
for o in por_mat('volksbus17_230'):bpy.data.objects.remove(o)
RR,ZR,LADOS=0.255,0.515,24
def anillos(xc,yc,lx,perfil):
 an=[[(xc+lx*d,yc+r*math.cos(2*math.pi*i/LADOS),ZR+r*math.sin(2*math.pi*i/LADOS)) for i in range(LADOS)] for d,r in perfil]
 caras=[]
 for a0,a1 in zip(an,an[1:]):
  for i in range(LADOS):
   j=(i+1)%LADOS;q=[a0[i],a0[j],a1[j],a1[i]]
   caras.append(q if lx>0 else q[::-1])
 return caras
rojo=[];cubo=[];fondo=[]
for yc,xt,ancho,hondo in((3.775,1.13,0.27,0.02),(-2.115,1.18,0.57,0.09)):
 for lx in(-1,1):
  xc=lx*xt
  # Del borde de la llanta hacia el centro: pestaña, plato (hondo en las traseras).
  rojo+=anillos(xc,yc,lx,[(-.012,RR+.012),(-.018,RR-.01),(-hondo-.02,RR-.04),(-hondo-.02,0.10)])
  cubo+=anillos(xc,yc,lx,[(-hondo-.02,0.10),(-hondo+.015,0.085),(-hondo+.025,0.05),(-hondo+.03,0.001)])
  fondo+=anillos(xc,yc,lx,[(-ancho+.01,RR+.01),(-ancho+.01,0.001)])
  for k in range(8):
   a0=2*math.pi*k/8+.2;a1=a0+.38;dd=-hondo-.021
   q=[(xc+lx*dd,yc+r*math.cos(a),ZR+r*math.sin(a)) for r,a in((.13,a0),(.20,a0),(.20,a1),(.13,a1))]
   cubo.append(q if lx>0 else q[::-1])
nuevo('rueda_rin',rojo);nuevo('rueda_cubo',cubo+fondo)

# ---------------------------------------------------------------------------
# 5. Franja reflectiva amarilla de 10 cm a 0,93-1,03 m, a 4 mm de la lámina,
#    cortada en puertas y pasos de rueda.
chapas=[o for o in mallas() if re.match(r'(chapa|plata|verde)_',o.name)]
V=[];F=[]
for o in chapas:
 base=len(V);V+=[v.co.copy() for v in o.data.vertices];F+=[[base+i for i in p.vertices] for p in o.data.polygons]
arbol=BVHTree.FromPolygons(V,F)
ZF0,ZF1=0.93,1.03
RUEDAS=[(3.10,4.42),(-2.77,-1.46)]
caras=[]
for lx in(-1,1):
 cortes=RUEDAS+(PUERTAS_DER if lx>0 else VANOS)
 ys=np.arange(-5.80,5.81,0.1)
 for y0,y1 in zip(ys,ys[1:]):
  if any(y1>a-.02 and y0<b+.02 for a,b in cortes):continue
  q=[]
  for y,z in((y0,ZF0),(y1,ZF0),(y1,ZF1),(y0,ZF1)):
   h=arbol.ray_cast(Vector((lx*3,y,z)),Vector((-lx,0,0)),3)
   if h[0] is None:break
   q.append((h[0].x+lx*0.004,y,z))
  if len(q)==4:caras.append(q if lx>0 else q[::-1])
nuevo('franja',caras)

# ---------------------------------------------------------------------------
# 6. Nivel lejano hecho a mano: la reducción de la lámina partida en colores
#    deja triángulos sueltos por todo el costado. Una caja con el perfil del
#    bus y los mismos cortes de color, pasos de rueda y puertas (~300 triángulos).
ZB,ZT,ZR_=0.40,3.20,2.96
def lx_(z):return float(np.interp(z,[0.0,ZV0,ZR_],[1.232,1.232,1.155]))
FRENTE=[(0.40,6.10),(0.93,6.10),(1.37,6.08),(ZV0,6.04),(2.65,5.96),(ZR_,5.92),(ZT,5.80)]
def yf(z):return float(np.interp(z,[a for a,_ in FRENTE],[b for _,b in FRENTE]))
def yc(z):return -6.12 if z<=ZR_ else -6.12+0.12*(z-ZR_)/(ZT-ZR_)
L={}
def poner(nombre,caras):L.setdefault(nombre,[]).extend(caras)
def lado_poly(lx,pts,dx=0.0):
 # Polígono (y,z) en el costado lx; la x sigue la inclinación del costado.
 P=[(lx*(lx_(z)+dx),y,z) for y,z in pts]
 return P if lx>0 else P[::-1]
def arco(yc_,r,n=6):
 return [(yc_-r*math.cos(math.pi*k/n),0.515+r*math.sin(math.pi*k/n)) for k in range(n+1)]
for lx in(-1,1):
 yfb,ycb=yf(ZB),yc(ZB)
 # Bajo las ventanas: plata en las puntas y rojo en el centro con los pasos de rueda.
 f0,f1=frente_bajo(ZB)*MEDIA,frente_bajo(ZV0)*MEDIA;c0,c1=cola_baja(ZB)*MEDIA,cola_baja(ZV0)*MEDIA
 poner('lejos_plata',[lado_poly(lx,[(f0,ZB),(yfb,ZB),(yf(ZV0),ZV0),(f1,ZV0)]),lado_poly(lx,[(ycb,ZB),(c0,ZB),(c1,ZV0),(ycb,ZV0)])])
 bajo=[(c0,ZB),(-2.115-0.66,ZB)]+arco(-2.115,0.66)+[(-2.115+0.66,ZB),(3.775-0.66,ZB)]+arco(3.775,0.66)+[(3.775+0.66,ZB),(f0,ZB),(f1,ZV0),(c1,ZV0)]
 poner('lejos_chapa',[lado_poly(lx,bajo)])
 # Banda de ventanas negra.
 poner('lejos_negro',[lado_poly(lx,[(yc(ZV0),ZV0),(yf(ZV0),ZV0),(yf(ZR_),ZR_),(yc(ZR_),ZR_)])])
 # Puertas sobre la lámina: derechas de 0,46 a la banda; izquierdas desde el piso alto.
 for a,b in(PUERTAS_DER if lx>0 else VANOS):
  z0=0.46 if lx>0 else PISO
  poner('lejos_negro',[lado_poly(lx,[(a,z0),(b,z0),(b,ZV0),(a,ZV0)],0.006)])
 # Borde del techo, del costado (x 1,155 a 2,96) al techo plano (x 1,0 a 3,20).
 for y0,y1,n in((yc(ZR_),-0.42*MEDIA,'lejos_plata'),(-0.42*MEDIA,0.45*MEDIA,'lejos_chapa'),(0.45*MEDIA,yf(ZR_),'lejos_plata')):
  q=[(lx*1.155,y0,ZR_),(lx*1.155,y1,ZR_),(lx*1.0,min(y1,yf(ZT)),ZT),(lx*1.0,max(y0,yc(ZT)),ZT)]
  poner(n,[q if lx>0 else q[::-1]])
# Techo: lente rojo con los extremos en elipse.
xs=np.linspace(-1.0,1.0,9)
fr=[(x,techo(abs(x)/1.0,0.45,0.16)*MEDIA,ZT) for x in xs]
co=[(x,techo(abs(x)/1.0,-0.42,-0.17)*MEDIA,ZT) for x in xs]
poner('lejos_chapa',[co+fr[::-1]])
poner('lejos_plata',[fr+[(1.0,yf(ZT),ZT),(-1.0,yf(ZT),ZT)],[(-1.0,yc(ZT),ZT),(1.0,yc(ZT),ZT)]+co[::-1]])
# Frente y cola por franjas de altura.
def tapa(fy,zs,frente):
 for z0,z1,n in zs:
  w0,w1=lx_(z0) if z0<ZT else 1.0,lx_(z1) if z1<ZT else 1.0
  q=[(-w0,fy(z0),z0),(w0,fy(z0),z0),(w1,fy(z1),z1),(-w1,fy(z1),z1)]
  poner(n,[q if frente else q[::-1]])
tapa(yf,[(ZB,0.93,'lejos_plata'),(0.93,1.37,'lejos_verde'),(1.37,2.65,'lejos_luna'),(2.65,ZR_,'lejos_negro'),(ZR_,ZT,'lejos_verde')],True)
tapa(yc,[(ZB,0.93,'lejos_plata'),(0.93,2.25,'lejos_verde'),(2.25,ZR_,'lejos_negro'),(ZR_,ZT,'lejos_verde')],False)
for n,caras in L.items():nuevo(n,caras)

# Arcos de los pasos de rueda por dentro, negros, para que no se vea la lámina
# del otro costado por el hueco.
caras=[]
for yc_ in(-2.115,3.775):
 for lx in(-1,1):
  pts=[(lx*0.55,yc_-0.66,ZB)]+[(lx*0.55,y,z) for y,z in arco(yc_,0.66)]+[(lx*0.55,yc_+0.66,ZB)]
  caras.append(pts if lx<0 else pts[::-1])
nuevo('lejos_negro_arcos',caras)

# ---------------------------------------------------------------------------
# 7. Datos "bus" en coordenadas del juego: x igual, y = z - suelo, z = YC - y.
YC=(3.775+(-2.115))/2
def g(x,y,z):return [round(x,3),round(z-SUELO,3),round(YC-y,3)]
frente_l=[l for l in LETREROS if l[0][1]>5.5][0];lado_l=[l for l in LETREROS if l[0][0]>1.0][0]
vid=[o for o in mallas() if o.name.startswith('vidrio_')]
V=[];F=[]
for o in vid:
 base=len(V);V+=[v.co.copy() for v in o.data.vertices];F+=[[base+i for i in p.vertices] for p in o.data.polygons]
av=BVHTree.FromPolygons(V,F)
ys=[av.ray_cast(Vector((0,7,z)),Vector((0,-1,0)),3)[0] for z in(frente_l[0][2],frente_l[1][2])]
print('vidrio del rutero y',[round(h.y,3) for h in ys if h is not None],'letrero',frente_l[0].round(3),frente_l[1].round(3))
yr=min(h.y for h in ys if h is not None)-0.005          # plano vertical justo detrás del vidrio
zc=(frente_l[0][2]+frente_l[1][2])/2
pasos={}
for o in [o for o in mallas() if o.name.startswith('escalon_')]:
 C=centros(o);N=normales(o)
 for a,b in PUERTAS_DER:
  s=(C[:,1]>a)&(C[:,1]<b)&(N[:,2]>0.9)&(C[:,0]>0.85)
  if s.any():pasos[(a,b)]=float(C[s,2].min())
print('peldaños',pasos)
bus={'puesto':g(-0.685,4.72,1.62),
 'rutero':[round(zc-SUELO,3),round(YC-yr,3),round(float(frente_l[1][0]-frente_l[0][0]),2),round(float(frente_l[1][2]-frente_l[0][2]),3)],
 'ruteroLado':[round((lado_l[0][2]+lado_l[1][2])/2-SUELO,3),round(YC-(lado_l[0][1]+lado_l[1][1])/2,3),round(float(lado_l[1][1]-lado_l[0][1]),2),round(float(lado_l[1][2]-lado_l[0][2]),3)],
 'costado':[round(1.06-SUELO,3),round(1.80-SUELO,3),round(YC-3.08,3),round(YC-1.22,3),1.236],
 'costadoIzq':[round(1.06-SUELO,3),round(1.80-SUELO,3),round(YC-(-2.80),3),round(YC-(-5.55),3),-1.236],
 'puertas':sorted([[round(YC-b,3),round(YC-a,3),1,round(min(pasos.values())-SUELO,3)] for a,b in PUERTAS_DER]+
                  [[round(YC-b,3),round(YC-a,3),-1,round(PISO-SUELO,3)] for a,b in VANOS])}
import json as _j
print('BUS',_j.dumps(bus,separators=(',',':')))
