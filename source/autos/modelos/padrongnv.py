# Ajuste de padrongnv: padrón moderno de 80 pasajeros del SITP (Scania K280
# GNV con carrocería Marcopolo, alimentador verde o zonal azul). La malla es el
# "Torino 2017" de frankfkn: Marcopolo Torino G7 (2014) sobre chasis
# Volksbus 17.230 OD, hecha para un simulador, con la pintura de Manaus en una
# textura atlas (fkn_t14) que mezcla lámina, banda negra de ventanas y luces.
# Coordenadas de la malla: Z arriba, frente hacia +Y, una unidad = 10 m.
# Ejes: delantero y=0.3554, trasero y=-0.2465 (rueda doble). Costado derecho +X.
# Aquí:
#  1. La lámina (fkn_t14) entera pasa a chapa, sin la pintura de Manaus. Lo
#     oscuro de la textura (banda de ventanas, marco del parabrisas, rutero)
#     se recorta subdividiendo las caras que cruzan el borde y se pone encima,
#     a 6 mm, como moldura negra. Lo rojo (barra trasera) va a faro de freno.
#  2. Las luces (atlas fkn_t14_lp) se parten por color: faro, direccional,
#     stop y reversa.
#  3. Se sellan las dos puertas izquierdas de BRT (en Bogotá el padrón zonal
#     y el alimentador solo tienen puertas a la derecha): sin marcos de goma
#     ni rayas de la textura; queda lámina y la ventana de la hoja.
#  4. Se quitan la plataforma de silla de ruedas, calcomanías, luces de
#     salón, el letrero de Manaus y el logo VW de los rines (rin liso).
#  5. Se agregan la carenadura del techo de los tanques de gas, la franja
#     reflectiva amarilla y un interior sencillo (sillas, pasamanos, forro,
#     puesto del conductor), rines lisos nuevos y, para el nivel lejano, la
#     lámina rehecha con vóxeles y la banda de ventanas en dos cintas.
#  6. Se ensancha 2 % (el largo se lleva a 12,45 m y el ancho queda en 2,58 m).
import bmesh,math,os
from mathutils import Vector
from mathutils.bvhtree import BVHTree
U=0.1                                   # unidades de malla por metro
def mallas():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
def mat(o):return next((s.material.name for s in o.material_slots if s.material),'')
def material(nombre,rgb):
 mt=bpy.data.materials.get(nombre) or bpy.data.materials.new(nombre)
 mt.use_nodes=True;mt.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*rgb,1)
 return mt
def borrar_caras(o,quitar):
 quitar=np.asarray(quitar,bool)
 if not quitar.any():return
 b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table()
 bmesh.ops.delete(b,geom=[b.faces[i] for i in np.nonzero(quitar)[0]],context='FACES')
 b.to_mesh(o.data);b.free();o.data.update()
def centros(o):
 n=len(o.data.polygons);C=np.empty(n*3);o.data.polygons.foreach_get('center',C);return C.reshape(-1,3)
def copia(o,nombre):
 c=o.copy();c.data=o.data.copy();c.name=nombre;bpy.context.scene.collection.objects.link(c);return c
def pixeles(nombre):
 im=bpy.data.images[nombre];w,h=im.size
 px=np.empty(w*h*4,np.float32);im.pixels.foreach_get(px);return px.reshape(h,w,4)[:,:,:3]
def muestra(px,uv):
 h,w,_=px.shape;u=uv[:,0]%1;v=uv[:,1]%1
 return px[np.minimum((v*h).astype(int),h-1),np.minimum((u*w).astype(int),w-1)]
obj={o.name:o for o in mallas()}

# Puertas reales (marcos de goma, y en metros de malla). Derecha: trasera,
# central y delantera. Izquierda: las dos de BRT que se sellan.
PDER=[(-0.5419,-0.4408),(-0.0784,0.0227),(0.4396,0.5486)]
PIZQ=[(-0.5456,-0.4373),(0.1613,0.2696)]
def en(y,tramos,m=0.0):
 r=np.zeros(len(y),bool)
 for a,b in tramos:r|=(y>=a-m)&(y<=b+m)
 return r

# 3a. Marcos de goma de las puertas izquierdas fuera.
C=centros(obj['Object_21']);borrar_caras(obj['Object_21'],(C[:,0]<0)&en(C[:,1],PIZQ,0.004))

# 1. Lámina: copia para la chapa y recorte de lo oscuro y lo rojo.
LAMINA=['Object_27','Object_28','Object_29','Object_30','Object_31','Object_32']
px=pixeles('Image_9')
def clases(uvs):
 c=muestra(px,uvs);lum=c.mean(1)
 u=(uvs[:,0]%1)*1024;v=(1-uvs[:,1]%1)*512
 placa=(u>655)&(u<770)&(v>128)&(v<172)              # placa FKN-2017 pintada en la textura
 rojo=(c[:,0]>0.3)&(c[:,1]<0.12)&(c[:,2]<0.12)&~placa
 return np.where(rojo,2,np.where(lum<0.16,1,0))   # 0 pintura, 1 negro, 2 rojo
def puntos(uv):
 c=uv.mean(0);m=(uv+np.roll(uv,1,0))/2
 return np.vstack([uv*0.8+c*0.2,c[None],m*0.8+c*0.2])
def sellada(c):
 # Hoja de puerta izquierda bajo la banda de ventanas: lámina lisa.
 return c[0]<-0.09 and (PIZQ[0][0]-0.006<=c[1]<=PIZQ[0][1]+0.006 or PIZQ[1][0]-0.006<=c[1]<=PIZQ[1][1]+0.006) and c[2]<0.186
def recortar(o,clase,nombre,separacion,minimo=0.0008,vueltas=8):
 # Copia de la lámina con solo las caras de esa clase, subdividiendo las que
 # cruzan un borde de color hasta ~2,5 cm, y corrida hacia afuera.
 b=bmesh.new();b.from_mesh(o.data);uvl=b.loops.layers.uv.active
 for vuelta in range(vueltas):
  cortar=set()
  for f in b.faces:
   uv=np.array([tuple(l[uvl].uv) for l in f.loops]);k=clases(puntos(uv))
   if (k==clase).any() and not (k==clase).all() and max(e.calc_length() for e in f.edges)>0.0025:
    cortar.update(f.edges)
  if not cortar:break
  bmesh.ops.subdivide_edges(b,edges=list(cortar),cuts=1,use_grid_fill=True)
 quitar=[]
 for f in b.faces:
  uv=np.array([tuple(l[uvl].uv) for l in f.loops]);k=clases(puntos(uv));c=f.calc_center_median()
  if (k==clase).mean()<0.5 or sellada(c) or (c.y<-0.60 and c.z>0.222) or (clase==2 and c.y>-0.60):quitar.append(f)
 bmesh.ops.delete(b,geom=quitar,context='FACES')
 # Islas sueltas de menos de 0,08 m² (flechas, letras, rayas de la textura) fuera.
 b.faces.ensure_lookup_table();visto=set();quitar=[]
 for f0 in b.faces:
  if f0.index in visto:continue
  isla=[f0];visto.add(f0.index);i=0
  while i<len(isla):
   for e in isla[i].edges:
    for g in e.link_faces:
     if g.index not in visto:visto.add(g.index);isla.append(g)
   i+=1
  if sum(f.calc_area() for f in isla)<minimo:quitar+=isla
 bmesh.ops.delete(b,geom=quitar,context='FACES')
 b.normal_update()
 for v in b.verts:
  if v.link_faces:v.co+=v.normal*separacion
 bmesh.ops.dissolve_limit(b,angle_limit=math.radians(0.5),verts=b.verts[:],edges=b.edges[:],delimit=set())
 me=bpy.data.meshes.new(nombre);b.to_mesh(me);b.free()
 c=bpy.data.objects.new(nombre,me);c.data.materials.append(o.material_slots[0].material)
 bpy.context.scene.collection.objects.link(c);return c
for n in LAMINA:
 o=obj[n]
 recortar(o,1,'banda_'+n,0.0006)
 recortar(o,2,'barrastop_'+n,0.0006,0.00005,vueltas=0)   # solo caras rojas enteras: sin escalones
 o.name='chapa_'+n
# Lo negro de las hojas de las puertas derechas va aparte y sin reducir: la
# reducción junta sus rectángulos en triángulos que se salen de la puerta.
bp=bpy.data.objects['banda_Object_30'];C=centros(bp);enp=(C[:,0]>0.1)&en(C[:,1],PDER,0.01)
copia(bp,'bandapuerta');borrar_caras(bpy.data.objects['bandapuerta'],~enp);borrar_caras(bp,enp)
# Igual con los bordes delanteros de los costados (parales junto al parabrisas
# y la curva de la banda): tiras finas que la reducción vuelve triángulos.
for n in('Object_28','Object_29'):
 bp=bpy.data.objects['banda_'+n];C=centros(bp);fr=C[:,1]>0.44
 copia(bp,'bandapuerta_'+n);borrar_caras(bpy.data.objects['bandapuerta_'+n],~fr);borrar_caras(bp,fr)

# 2. Luces por color del atlas fkn_t14_lp.
pl=pixeles('Image_11')
for n in('Object_33','Object_10'):
 o=obj[n];me=o.data
 L=np.empty(len(me.loops)*2);me.uv_layers.active.data.foreach_get('uv',L);L=L.reshape(-1,2)
 st=np.empty(len(me.polygons),int);me.polygons.foreach_get('loop_start',st)
 tt=np.empty(len(me.polygons),int);me.polygons.foreach_get('loop_total',tt)
 col=np.array([muestra(pl,L[s:s+t]).mean(0) for s,t in zip(st,tt)])
 C=centros(o);r,g,bb=col[:,0],col[:,1],col[:,2];lum=col.mean(1)
 tipo=np.where((r>0.25)&(g<0.3*r)&(bb<0.4*r),'stop',
      np.where((r>0.35)&(g>=0.3*r)&(g<0.85*r)&(bb<0.8*g),'ambar',
      np.where(lum>0.45,'claro','oscuro')))
 # Adelante el lente es claro; la direccional es la punta alta y exterior
 # de cada grupo óptico (LED ámbar del Torino G7).
 tipo=np.where((C[:,1]>0)&(tipo=='claro')&(C[:,2]>0.104)&(C[:,2]<0.2),'ambar',tipo)
 tipo=np.where((tipo=='claro')&(C[:,1]<0),'reversa',np.where(tipo=='claro','faro',tipo))
 tipo=np.where((tipo=='stop')&(C[:,1]>0),'ambar',tipo)
 etiquetas=tipo.astype(object)
 for e in sorted(set(etiquetas.tolist())):
  c=copia(o,'luz'+e+'_'+n);borrar_caras(c,etiquetas!=e)
 bpy.data.objects.remove(o)

# 3b. Nada más que hacer en la lámina izquierda: las hojas de puerta quedan
#     como lámina (chapa) y su ventana como vidrio.

# 2b. Emblemas (atlas fkn_marc2): las tiras blancas del techo son lámina.
pm=pixeles('Image_8');o=obj['Object_26'];me=o.data
L=np.empty(len(me.loops)*2);me.uv_layers.active.data.foreach_get('uv',L);L=L.reshape(-1,2)
st=np.empty(len(me.polygons),int);me.polygons.foreach_get('loop_start',st)
tt=np.empty(len(me.polygons),int);me.polygons.foreach_get('loop_total',tt)
blanco=np.array([muestra(pm,L[s:s+t]).mean()>0.8 for s,t in zip(st,tt)])
copia(o,'chapa_tiras');borrar_caras(bpy.data.objects['chapa_tiras'],~blanco);borrar_caras(o,blanco)

# 4. Nombres por pieza para las reglas del json.
nombres={'Object_35':'llanta_del','Object_36':'llanta_tras','Object_40':'rin_del','Object_41':'rin_tras',
 'Object_22':'negro_limpiador','Object_23':'negro_marcoparabrisas','Object_24':'negro_marcoventana','Object_25':'negro_marcoventana2',
 'Object_21':'negro_gomapuerta','Object_37':'negro_detalle','Object_11':'negro_espejo','Object_12':'negro_espejo2','Object_7':'negro_rejilla',
 'Object_8':'negro_escalon','Object_13':'negro_ruterotrasero','Object_9':'espejoluna','Object_38':'vidrio','Object_39':'vidrio_alto',
 'Object_26':'emblema_marcopolo','Object_3':'interior_piso','Object_6':'bajos_chasis','Object_19':'pasamanos_puerta'}
for k,v in nombres.items():
 if k in obj:obj[k].name=v
for k in('Object_4','Object_5','Object_14','Object_15','Object_16','Object_17','Object_18','Object_20','Object_34'):
 if k in obj:bpy.data.objects.remove(obj[k])

# Piezas nuevas.
def caja(nombre,mt,x0,x1,y0,y1,z0,z1):
 me=bpy.data.meshes.new(nombre);b=bmesh.new()
 bmesh.ops.create_cube(b,size=1)
 for v in b.verts:
  v.co.x=x0 if v.co.x<0 else x1;v.co.y=y0 if v.co.y<0 else y1;v.co.z=z0 if v.co.z<0 else z1
 b.loops.layers.uv.new('UVMap');b.to_mesh(me);b.free()
 o=bpy.data.objects.new(nombre,me);me.materials.append(mt);bpy.context.scene.collection.objects.link(o);return o
def malla(nombre,mt,V,F):
 me=bpy.data.meshes.new(nombre);me.from_pydata([tuple(v) for v in V],[],F);me.update()
 me.uv_layers.new(name='UVMap')
 o=bpy.data.objects.new(nombre,me);me.materials.append(mt);bpy.context.scene.collection.objects.link(o);return o

# 5a. Carenadura de los cilindros de gas en el techo (Scania K280 GNV): caja
#     baja con frente y cola en rampa y esquinas achaflanadas, 30 cm de alto.
techo=0.3101;yA,yB=-0.30,0.40;xa=0.098;h=0.030;r=0.010;rampa=0.035
sec=[(-xa,0),(-xa,h-r),(-xa+r,h),(xa-r,h),(xa,h-r),(xa,0)]
V=[];F=[]
perfil=[(yB+rampa,0.25),(yB,1.0),(yA,1.0),(yA-rampa,0.25)]   # y, fracción del ancho y del alto
for y,f in perfil:
 for x,z in sec:V.append((x*(0.75+0.25*f),y,techo-0.0015+z*f))
n=len(sec)
for i in range(len(perfil)-1):
 for j in range(n-1):
  a=i*n+j;F.append((a,a+1,a+n+1,a+n))
F.append(tuple(range(n))[::-1]);F.append(tuple(range((len(perfil)-1)*n,len(perfil)*n)))
cg=malla('chapa_techogas',material('techogas',(0.5,0.5,0.5)),V,F)
b=bmesh.new();b.from_mesh(cg.data);bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(cg.data);b.free()
negro=material('negro_nuevo',(0.01,0.01,0.01))
# Dos escotillas de techo (domos negros) como en los Scania GNV de Bogotá.
for y in(0.10,-0.12):caja('negro_escotilla',negro,-0.035,0.035,y-0.035,y+0.035,techo+h-0.001,techo+h+0.004)

# 5b. Franja reflectiva de 10 cm a la altura de la línea del chasis, a 4 mm
#     de la lámina, cortada en puertas derechas y pasos de rueda.
lam=[o for o in mallas() if o.name.startswith('chapa_Object_')]
bv=[]
for o in lam:
 b=bmesh.new();b.from_mesh(o.data);bv.append(BVHTree.FromBMesh(b));b.free()
def costado(y,z,lado):
 mejor=None
 for t in bv:
  hit=t.ray_cast(Vector((lado*0.2,y,z)),Vector((-lado,0,0)),0.2)
  if hit[0] is not None and hit[0].x*lado>0 and (mejor is None or hit[0].x*lado>mejor.x*lado):mejor=hit[0]   # la cara más afuera de ese lado
 return mejor
# 3c. Sello de las puertas izquierdas: lámina al ras del costado desde el
#     piso de la puerta (z=0.10) hasta la banda de ventanas, sobre el nicho.
V=[];F=[]
for a,b in PIZQ:
 filas=[]
 for z in(0.0985,0.110,0.125,0.140,0.155,0.170,0.1875):
  xs=[p.x for p in(costado(a-0.012,z,-1),costado(b+0.012,z,-1)) if p is not None]
  filas.append((min(xs)-0.00005,z))
 for i,(x,z) in enumerate(filas):
  V+=[(x,a-0.003,z),(x,b+0.003,z)]
 k0=len(V)-2*len(filas)
 for i in range(len(filas)-1):
  k=k0+2*i;F.append((k,k+2,k+3,k+1))
sello=malla('chapa_sello',material('sello',(0.5,0.5,0.5)),V,F)
b=bmesh.new();b.from_mesh(sello.data);bv.append(BVHTree.FromBMesh(b));b.free()
ZF,HF=0.1035,0.010                  # 0,97 a 1,07 m: parte plana del costado, sobre la curva de abajo
amarillo=material('franja',(1.0,0.61,0.0))
for lado in(-1,1):
 ys=np.arange(-0.672,0.585,0.004);seg=[]
 for y in ys:
  if lado>0 and en(np.array([y]),PDER,0.006)[0]:seg.append(None);continue
  p0=costado(y,ZF-HF/2,lado);p1=costado(y,ZF+HF/2,lado)
  ok=p0 is not None and p1 is not None and abs(p0.x)>0.1240 and abs(p1.x)>0.1240
  seg.append((p0.x+lado*0.0004,p1.x+lado*0.0004) if ok else None)
 # Huecos de hasta 3 muestras (costuras entre paneles) se rellenan.
 for i in range(1,len(seg)-1):
  if seg[i] is None and seg[i-1] is not None and not(lado>0 and en(np.array([ys[i]]),PDER,0.006)[0]):
   k=next((j for j in range(i+1,min(i+4,len(seg))) if seg[j] is not None),None)
   if k is not None:
    for j in range(i,k):t=(j-i+1)/(k-i+1);seg[j]=tuple(seg[i-1][q]*(1-t)+seg[k][q]*t for q in(0,1))
 # Tramos continuos, simplificados (Douglas-Peucker, 1,5 mm) y con vértices compartidos.
 def simplificar(P,tol=0.00015):
  if len(P)<3:return P
  a,b=np.array(P[0]),np.array(P[-1]);d=[max(abs(np.interp(q[0],[a[0],b[0]],[a[1],b[1]])-q[1]),abs(np.interp(q[0],[a[0],b[0]],[a[2],b[2]])-q[2])) for q in P[1:-1]]
  k=int(np.argmax(d))+1
  return simplificar(P[:k+1],tol)[:-1]+simplificar(P[k:],tol) if d[k-1]>tol else [P[0],P[-1]]
 V=[];F=[];tramo=[]
 for y,sg in list(zip(ys,seg))+[(None,None)]:
  if sg is not None:tramo.append((y,sg[0],sg[1]));continue
  if len(tramo)>=2:
   pts=simplificar(tramo);k0=len(V)
   for y_,x0,x1 in pts:V+=[(x0,y_,ZF-HF/2),(x1,y_,ZF+HF/2)]
   for q in range(len(pts)-1):
    k=k0+2*q;F.append((k,k+2,k+3,k+1) if lado>0 else (k+1,k+3,k+2,k))
  tramo=[]
 if F:malla('franja_'+('der' if lado>0 else 'izq'),amarillo,V,F)

# 5c. Interior sencillo: piso existente (z=0.097), forro, sillas, pasamanos,
#     tablero, timón y silla del conductor.
PISO=0.0972
gris=material('forro',(0.25,0.26,0.27));silla=material('silla',(0.40,0.04,0.04))
tubo=material('pasamanos',(0.85,0.55,0.0));oscuro=material('tablero',(0.02,0.02,0.02))
XI=0.1105                                  # por dentro de las hojas de puerta (x=0.1138)
caja('forro_techo',gris,-XI,XI,-0.660,0.540,0.2995,0.3005)
for lado in(-1,1):
 tramos=[(-0.660,0.470)]
 if lado>0:
  tramos=[]
  y0=-0.660
  for a,b in PDER:
   if a-0.01>y0:tramos.append((y0,a-0.01))
   y0=b+0.01
 for a,b in tramos:
  x0,x1=(XI-0.002,XI) if lado>0 else (-XI,-XI+0.002)
  caja('forro_costado',gris,x0,x1,a,b,0.120,0.182)
# Sillas dobles a cada lado del pasillo (pasillo de 0,50 m), paso de 0,75 m.
filas=np.arange(-0.600,0.330,0.075)
for lado in(-1,1):
 for y in filas:
  if lado>0 and en(np.array([y-0.03,y+0.03]),PDER,0.035).any():continue
  if lado<0 and y>0.30:continue
  xi,xe=(0.025,0.108) if lado>0 else (-0.108,-0.025)   # por dentro de las hojas de puerta
  caja('silla_asiento',silla,xi,xe,y-0.022,y+0.022,PISO+0.040,PISO+0.048)
  caja('silla_espaldar',silla,xi,xe,y-0.028,y-0.020,PISO+0.040,PISO+0.100)
  xm=(xi+xe)/2;caja('silla_pata',oscuro,xm-0.002,xm+0.002,y-0.004,y+0.004,PISO,PISO+0.040)
# Pasamanos: dos tubos a lo largo bajo el techo y parales en el pasillo.
for x in(-0.030,0.030):caja('pasamanos_techo',tubo,x-0.0015,x+0.0015,-0.640,0.450,PISO+0.185,PISO+0.188)
for y in filas[::2]:
 for x in(-0.030,0.030):caja('pasamanos_paral',tubo,x-0.0015,x+0.0015,y-0.0015,y+0.0015,PISO+0.048,PISO+0.185)
# Puesto del conductor: silla, tablero y timón (aro de 12 lados).
yc=0.455
caja('silla_conductor',oscuro,-0.105,-0.060,yc-0.022,yc+0.022,PISO+0.040,PISO+0.050)
caja('silla_conductor',oscuro,-0.105,-0.060,yc-0.030,yc-0.022,PISO+0.040,PISO+0.110)
caja('tablero',oscuro,-0.120,0.000,0.545,0.575,PISO,PISO+0.095)
V=[];F=[];ct=Vector((-0.082,0.515,PISO+0.095));R=0.022
eje=Vector((0,-math.sin(math.radians(35)),math.cos(math.radians(35))))
u1=Vector((1,0,0));u2=eje.cross(u1)
for i in range(12):
 a=2*math.pi*i/12;d=u1*math.cos(a)+u2*math.sin(a)
 for rr,dz in((R,0),(R-0.003,0),(R-0.003,0.002),(R,0.002)):V.append(tuple(ct+d*rr+eje*dz))
for i in range(12):
 j=(i+1)%12
 for k in range(4):
  F.append((i*4+k,i*4+(k+1)%4,j*4+(k+1)%4,j*4+k))
malla('timon',oscuro,V,F)
caja('timon_columna',oscuro,-0.084,-0.080,0.515,0.545,PISO+0.060,PISO+0.093)

# 5d. Rines de acero lisos del color del bus (aquí gris oscuro): los
#     originales traen el cubo de Volkswagen y se rompen al reducirlos.
def disco(nombre,mt,x0,x1,r,yc,zc=0.0489,lados=24,r0=0.0):
 # Cilindro (o anillo si r0>0) de revolución sobre el eje X, entre x0 y x1.
 V=[];F=[]
 for i in range(lados):
  a=2*math.pi*i/lados;cy,cz=math.cos(a),math.sin(a)
  for x in(x0,x1):
   V.append((x,yc+r*cy,zc+r*cz))
   if r0:V.append((x,yc+r0*cy,zc+r0*cz))
 k=4 if r0 else 2
 for i in range(lados):
  j=(i+1)%lados;a,b=i*k,j*k
  if r0:
   F+=[(a,b,b+2,a+2),(a+1,a+3,b+3,b+1),(a,a+1,b+1,b),(a+2,b+2,b+3,a+3)]
  else:
   F.append((a,b,b+1,a+1))
 if not r0:
  F.append(tuple(i*k for i in range(lados)));F.append(tuple(i*k+1 for i in range(lados))[::-1])
 o=malla(nombre,mt,V,F)
 b=bmesh.new();b.from_mesh(o.data);bmesh.ops.recalc_face_normals(b,faces=b.faces);bmesh.ops.triangulate(b,faces=b.faces[:]);b.to_mesh(o.data);b.free()
 return o
aro=material('rin_aro',(0.03,0.03,0.035));fondo=material('rin_fondo',(0.015,0.015,0.016));cubo=material('rin_cubo',(0.05,0.05,0.055))
for s_ in(-1,1):
 # Delantero: rin hundido en la llanta. Trasero (doble): el exterior sale más.
 for yc,xa,xf,xc in((0.3554,0.1060,0.1035,0.1080),(-0.2465,0.1125,0.1100,0.1150)):
  disco('rinaro',aro,s_*(xa-0.0045),s_*xa,0.0287,yc,r0=0.0245)
  disco('rinfondo',fondo,s_*(xf-0.003),s_*xf,0.0250,yc,lados=20)
  disco('rincubo',cubo,s_*xf,s_*xc,0.0115,yc,lados=12)

# Nivel lejano: lámina rehecha con vóxeles (la reducción fuerte de la lámina
# original deja huecos) y banda de ventanas como dos cintas planas.
partes=[copia(o,'chapalejos_'+o.name) for o in mallas() if o.name.startswith('chapa_Object_') or o.name=='chapa_sello']
for x in bpy.context.view_layer.objects:x.select_set(False)
for x in partes:x.select_set(True)
bpy.context.view_layer.objects.active=partes[0];bpy.ops.object.join();cl=partes[0];cl.name='chapalejos'
g=cl.modifiers.new('g','SOLIDIFY');g.thickness=0.004;g.offset=-1
activar(cl);bpy.ops.object.modifier_apply(modifier='g')
m=cl.modifiers.new('v','REMESH');m.mode='VOXEL';m.voxel_size=0.0035;m.use_smooth_shade=False
activar(cl);bpy.ops.object.modifier_apply(modifier='v')
V=[];F=[]
for lado in(-1,1):
 ys=np.linspace(-0.668,0.540,40)
 fila=[]
 for y in ys:
  xs=[costado(y,z,lado) for z in(0.190,0.284)]
  fila.append([(p.x+lado*0.0035) if p is not None else lado*0.125 for p in xs])
 for i in range(len(ys)-1):
  k=len(V)
  V+=[(fila[i][0],ys[i],0.186),(fila[i+1][0],ys[i+1],0.186),(fila[i+1][1],ys[i+1],0.288),(fila[i][1],ys[i],0.288)]
  F.append((k,k+1,k+2,k+3) if lado>0 else (k+3,k+2,k+1,k))
malla('bandalejos',negro,V,F)

# 6. Ancho: 2,58 m reales con el largo de 12,45 m (escala 0,981 del conversor).
for o in mallas():
 me=o.data;n=len(me.vertices);P=np.empty(n*3);me.vertices.foreach_get('co',P);P=P.reshape(-1,3)
 P[:,0]*=1.02;me.vertices.foreach_set('co',P.ravel());me.update()
