# Ajuste de padron: padrón SITP de 80 pasajeros (zonal azul y alimentador
# verde). La malla es el "Marcopolo Torino VW17-230" de frankfkn (Torino G6
# 2007, versión 2011, sobre Volksbus 17-230), a escala real.
# Coordenadas de la malla: metros, Z arriba, frente en +Y, derecha en +X
# (puertas de andén a la derecha, timón a la izquierda: no hay que espejar).
# Ejes: delantero y=3,776, trasero (rueda doble) y=-2,1115; llantas de 0,5025 m
# de radio con el suelo en z=0,011. Piso del salón en z=0,995.
#  1. Fuera lo que no va: sombra, letreros VOLKSBUS 17-230 y VOLKSWAGEN, chasis,
#     tablero y timón VW, calcomanías e interior detallado (400 mil caras).
#  2. Piezas mixtas (negros, marcos, guardapolvos) por rayos: se queda solo lo
#     que se ve desde fuera.
#  3. Luces por posición; la pintura (fkn_tori_volks) entera a chapa: su
#     textura trae la gráfica de otra ciudad, que se pierde al pintarla.
#  4. Interior sencillo: sillas en cajas, tubos amarillos, techo, piso, tablero.
#  5. Ruedas 275/80 R22.5 nuevas (doble atrás), bajos en caja y franja
#     reflectiva amarilla de 10 cm a lo largo de la línea del chasis.
import bmesh, math, os, re
from mathutils import Vector
from mathutils.bvhtree import BVHTree

YD,YT=3.776,-2.1115          # ejes
SUELO,R=0.011,0.5025         # suelo y radio de llanta
PISO=0.995                   # piso del salón
YC=(YD+YT)/2
PUERTAS=[(4.665,5.671),(0.108,1.104),(-4.17,-3.163)]   # delantera, central, trasera (lado derecho)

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
 # Un objeto nuevo por etiqueta con sus caras; "quitar" se descarta.
 etiquetas=np.asarray(etiquetas)
 for e in sorted(set(etiquetas.tolist())):
  if e=='quitar':continue
  c=o.copy();c.data=o.data.copy();c.name=e+'_'+o.name;bpy.context.scene.collection.objects.link(c)
  borrar_caras(c,etiquetas!=e)
 bpy.data.objects.remove(o)
def islas(o):
 # Índice de isla (piezas conectadas) por cara.
 b=bmesh.new();b.from_mesh(o.data);b.verts.ensure_lookup_table()
 par=list(range(len(b.verts)))
 def f(x):
  while par[x]!=x:par[x]=par[par[x]];x=par[x]
  return x
 for e in b.edges:
  i,j=f(e.verts[0].index),f(e.verts[1].index)
  if i!=j:par[i]=j
 isla=np.array([f(p.verts[0].index) for p in b.faces]);b.free()
 return isla
def material_nuevo(n,rgb):
 mt=bpy.data.materials.get(n) or bpy.data.materials.new(n);mt.use_nodes=True
 mt.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*rgb,1);return mt
def objeto(nombre,V,F,mt):
 me=bpy.data.meshes.new(nombre);me.from_pydata([tuple(v) for v in V],[],[tuple(f) for f in F]);me.update()
 me.uv_layers.new(name='UVMap')
 o=bpy.data.objects.new(nombre,me);me.materials.append(mt);bpy.context.scene.collection.objects.link(o);return o
def caja(V,F,x0,x1,y0,y1,z0,z1,abajo=True):
 b=len(V)
 V+= [(x,y,z) for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)]
 caras=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(1,5,7,3)]+([(0,2,6,4)] if abajo else [])
 F+= [tuple(b+i for i in c) for c in caras]
def tubo(V,F,p0,p1,s=0.017):
 # Tubo cuadrado de lado 2s entre dos puntos, sin tapas (8 triángulos).
 p0,p1=Vector(p0),Vector(p1);d=(p1-p0).normalized()
 a=Vector((0,0,1)) if abs(d.z)<0.9 else Vector((1,0,0));u=d.cross(a).normalized()*s;w=d.cross(u).normalized()*s
 b=len(V);esq=[u+w,u-w,-u-w,-u+w]
 V+= [tuple(p0+e) for e in esq]+[tuple(p1+e) for e in esq]
 F+= [(b+i,b+(i+1)%4,b+4+(i+1)%4,b+4+i) for i in range(4)]

# 1. Fuera.
BORRAR={'shadow','reflexion2','reflexion3','matrix_l__trans','Matte__FFFFFFFF','17_230','hankookx512','volksbus17_230',
 'fkn_chassi_v','fkn_int2','fkn_int2__spec','fkn_mano_vw','fkn_mt_1','fkn_tori07_int1v','fkn_tori07_int1v2','fkn_txd1',
 'fkn_volks_e3','volksbusx2','vw_volante','vwe5','vwe5n','fkn_couro_cl','fkn_adsv_alpha','fkn_caixcob','fkn_itinerario_x2',
 'fkn_tori07_int1'}
for o in mallas():
 if mat(o) in BORRAR:bpy.data.objects.remove(o)

# 2. Sillas, tubos y pasamanos se toman de la malla original y se rehacen sencillos.
def textura_media(o,caras):
 mt=o.material_slots[0].material;b=mt.node_tree.nodes['Principled BSDF']
 im=b.inputs['Base Color'].links[0].from_node.image;w,h=im.size
 px=np.array(im.pixels[:]).reshape(h,w,4)[:,:,:3]
 me=o.data;uv=np.empty(len(me.loops)*2);me.uv_layers.active.data.foreach_get('uv',uv);uv=uv.reshape(-1,2)
 u=np.array([uv[me.polygons[i].loop_start] for i in caras])%1
 return px[np.minimum((u[:,1]*h).astype(int),h-1),np.minimum((u[:,0]*w).astype(int),w-1)].mean(0)
sillas={'gris':([],[]),'amarilla':([],[])};patas=([],[])
for o in [o for o in mallas() if mat(o)=='fkn_bancos']:
 isla=islas(o);C=centros(o)
 V=np.array([v.co[:] for v in o.data.vertices]);pv=[list(p.vertices) for p in o.data.polygons]
 cajas=[]
 for k in np.unique(isla):
  cs=np.nonzero(isla==k)[0];P=V[sorted({v for c in cs for v in pv[c]})];lo,hi=P.min(0),P.max(0);d=hi-lo
  if len(cs)<40 or d.max()<0.2:continue
  cajas.append((lo,hi,cs))
 for lo,hi,cs in cajas:
  # Las piezas metidas dentro de otra (cojines, espaldares) no cuentan.
  if any((l2<=lo+0.01).all() and (h2>=hi-0.01).all() and ((h2-l2)>(hi-lo)+1e-4).any() for l2,h2,_ in cajas):continue
  c=textura_media(o,cs);tono='amarilla' if c[0]>0.35 and c[2]<0.6*c[0] else 'gris'
  Vs,Fs=sillas[tono];d=hi-lo
  if d[2]>0.5 and 0.35<d[0]<0.5 and 0.45<d[1]<0.65:
   # Silla de pasajero mirando al frente: cojín y espaldar (atrás, y baja).
   caja(Vs,Fs,lo[0]+.01,hi[0]-.01,lo[1]+.05,hi[1],lo[2],lo[2]+.11)
   caja(Vs,Fs,lo[0]+.01,hi[0]-.01,lo[1],lo[1]+.08,lo[2]+.11,hi[2])
   x,y=(lo[0]+hi[0])/2,(lo[1]+hi[1])/2+.05
   caja(*patas,x-.03,x+.03,y-.03,y+.03,lo[2]-.36,lo[2],abajo=False)
  else:caja(Vs,Fs,*[v for p in zip(lo,hi) for v in p])
 bpy.data.objects.remove(o)
for tono,(Vs,Fs) in sillas.items():
 if Fs:objeto('silla'+tono,Vs,Fs,material_nuevo('silla_'+tono,(.3,.3,.3)))
objeto('silla_patas',*patas,material_nuevo('silla_patas',(.1,.1,.1)))

# Tubos amarillos: verticales y pasamanos del techo, sacados de la malla.
tubos=[]
for o in [o for o in mallas() if mat(o) in('fkn_int1','fkn_cadeirante','fkn_ferbor')]:
 isla=islas(o);V=np.array([v.co[:] for v in o.data.vertices]);pv=[list(p.vertices) for p in o.data.polygons]
 for k in np.unique(isla):
  cs=np.nonzero(isla==k)[0];P=V[sorted({v for c in cs for v in pv[c]})];lo,hi=P.min(0),P.max(0);d=hi-lo;m=(lo+hi)/2
  if d[2]>0.9 and d[0]<0.08 and d[1]<0.08:tubos.append(((m[0],m[1],lo[2]),(m[0],m[1],hi[2])))
  elif d[1]>1.5 and d[0]<0.08 and d[2]<0.2:tubos.append(((m[0],lo[1],m[2]),(m[0],hi[1],m[2])))
 bpy.data.objects.remove(o)
Vt,Ft=[],[];hechos=[]
for p0,p1 in tubos:
 if any(np.abs(np.array(p0)-q0).max()<0.04 and np.abs(np.array(p1)-q1).max()<0.04 for q0,q1 in hechos):continue
 hechos.append((np.array(p0),np.array(p1)));tubo(Vt,Ft,p0,p1)
print('tubos',len(hechos))
objeto('tubos',Vt,Ft,material_nuevo('tubos',(.7,.5,.05)))

# 3. Negros, marcos y guardapolvos: exterior o interior por rayos (caché junto a la malla).
CLASIFICAR=('preto','fkn_ferros_conj','fkn_internos1')
cache=os.path.expanduser('~/bogotown-mallas/padron/exterior_v1.npz')
guardado=dict(np.load(cache)) if os.path.exists(cache) else {}
objs=mallas()
def clave(o):return mat(o)+'_'+str(len(o.data.polygons))
if any(mat(o) in CLASIFICAR and clave(o) not in guardado for o in objs):
 V=[];F=[]
 for o in objs:
  base=len(V);V+=[v.co.copy() for v in o.data.vertices];F+=[[base+i for i in p.vertices] for p in o.data.polygons]
 arbol=BVHTree.FromPolygons(V,F)
 n=48;k=np.arange(n)+.5;phi=np.arccos(1-2*k/n);th=np.pi*(1+5**.5)*k
 D=[Vector(d) for d in np.stack([np.cos(th)*np.sin(phi),np.sin(th)*np.sin(phi),np.cos(phi)],1)]
 for o in objs:
  if mat(o) not in CLASIFICAR or clave(o) in guardado:continue
  C=centros(o);ext=np.zeros(len(C),bool)
  for i,c in enumerate(C):
   c=Vector(c);sal=0
   for d in D:
    if arbol.ray_cast(c+d*0.013,d,40)[0] is None:
     sal+=1
     if sal>=3:ext[i]=True;break
  guardado[clave(o)]=ext;print('rayos',mat(o),len(C),'exterior',int(ext.sum()))
 np.savez(cache,**guardado)

# 4. Nombres por pieza.
for o in mallas():
 m=mat(o);C=centros(o);n=len(C);x,y,z=C[:,0],C[:,1],C[:,2];ax=np.abs(x)
 if m=='fkn_tori_volks':
  # Calcomanías de biodiésel tras el parabrisas (vienen en la textura de la lámina): fuera.
  e=np.where((x>0.92)&(x<1.10)&(y>5.97)&(y<6.04)&(z>1.65)&(z<1.88),'quitar','chapa')
 elif m in('fkn_tori_volks_vd__trans','material'):e=np.full(n,'vidrio')
 elif m in CLASIFICAR:
  ext=guardado[clave(o)]
  if m=='fkn_internos1':
   # Solo los guardapolvos de las ruedas (cierran el paso de rueda por dentro).
   arco=(ax>0.5)&(z<1.4)&((np.abs(y-YD)<0.8)|(np.abs(y-YT)<0.8))
   e=np.where(arco,'negro','quitar')
  else:
   # Lo que queda dentro del salón aunque algún rayo salga por las rendijas de las puertas: fuera.
   dentro=(ax<1.05)&(y>-5.75)&(y<5.70)&(z>0.95)&(z<3.12)
   e=np.where(ext&~dentro,'negro','quitar')
 elif m in('fkn_tori_lp','fkn_tori_lp2','fkn_tori_lp2__trans'):
  frente,cola=y>5.7,y<-5.9
  dentro=(ax<1.2)&~frente&~cola
  e=np.full(n,'quitar',dtype='<U16')
  e[frente&(z>2.9)]='marcador'                          # gálibo ámbar sobre el parabrisas
  e[frente&(z<2.9)]='faro'
  e[frente&(z>1.09)&(z<1.2)&(ax>1.04)]='direccional'
  e[cola&(z>2.9)]='colagalibo'                          # gálibos rojos de atrás
  e[cola&(z<2.9)]='colastop'
  e[cola&(z>0.99)&(z<1.18)&(ax>0.9)]='colareversa'
  e[cola&(z>1.375)&(z<1.56)&(ax>1.0)]='coladireccional'
  e[cola&(ax<0.1)&(z<1.4)]='placaluz'
  lado=(ax>1.2)&~frente&~cola
  e[lado]='marcador'                                    # ojos de gato laterales
  e[lado&(z>1.15)&(y>4.2)&(y<4.8)]='direccional'        # repetidores junto a la puerta delantera
  e[lado&(z<1.0)&(y>4.4)&(y<4.8)]='direccional'
  e[dentro]='quitar'
 elif m=='fkn_tori_retrovisores':e=np.full(n,'espejo')
 elif m=='branco':e=np.where(z>1.5,'espejoluna','quitar')
 elif m=='fkn_marc':e=np.where((ax<1.1)&(y<5.8)&(y>-6.0),'quitar','emblema')   # Marcopolo y TORINO; el de adentro fuera
 elif m=='fkn_itinerario':e=np.full(n,'rutero')
 elif m in('Matte__FFCCCCCC','fkn_grades_marc2'):e=np.where(y>5.95,'parrilla','quitar')
 elif m=='fkn_piso_tori_op2':e=np.full(n,'piso')
 elif m=='fkn_aluminio':e=np.full(n,'forro')
 elif m.startswith(('silla','tubos')):continue
 else:
  print('sin pieza',o.name,m,n);e=np.full(n,'quitar')
 partir(o,e)

# 5. La pintura viene en caras sueltas por las costuras de la textura: se suelda.
for o in mallas():
 if o.name.startswith('chapa_'):
  b=bmesh.new();b.from_mesh(o.data);bmesh.ops.remove_doubles(b,verts=b.verts,dist=0.0005);b.to_mesh(o.data);b.free();o.data.update()

# 6. Interior: techo, paredes del fondo, tablero, puesto y timón.
gris=material_nuevo('interior',(.6,.6,.6))
V,F=[],[]
# Techo interior: tres paños (lados inclinados desde el borde alto de las ventanas).
perfil=[(-1.165,2.965),(-1.03,3.135),(1.03,3.135),(1.165,2.965)]
for y0,y1 in((-5.90,5.78),):
 b=len(V);V+=[(x,y0,z) for x,z in perfil]+[(x,y1,z) for x,z in perfil]
 F+=[(b+i,b+i+1,b+5+i,b+4+i) for i in range(3)]
# Fondo: pared bajo la ventana trasera y mampara sobre el parabrisas (detrás del rutero).
b=len(V);V+=[(-1.17,-5.86,PISO),(1.17,-5.86,PISO),(1.17,-5.86,2.17),(-1.17,-5.86,2.17)];F+=[(b,b+1,b+2,b+3)]
objeto('forro_techo',V,F,gris)
V,F=[],[];V+=[(-1.12,5.78,2.70),(1.12,5.78,2.70),(1.12,5.78,3.135),(-1.12,5.78,3.135)];F+=[(0,1,2,3)]
objeto('rutero_fondo',V,F,material_nuevo('rutero_fondo',(0,0,0)))
V,F=[],[]
caja(V,F,-1.17,-0.30,5.30,5.93,PISO,1.60)          # consola del conductor
caja(V,F,-1.17,1.17,5.78,6.02,1.30,1.43,False)       # repisa bajo el parabrisas
caja(V,F,0.25,0.42,4.70,5.30,PISO,1.10)              # tapa del motor junto al puesto
objeto('tablero',V,F,material_nuevo('tablero',(.05,.05,.05)))
# Timón: aro inclinado de 22 cm de radio, centro (-0.725, 5.25, 1.71), y columna.
V,F=[],[];cx,cy,cz=-0.725,5.25,1.71;inc=math.radians(40);N1,N2,ra,rt=14,4,0.215,0.018
for i in range(N1):
 a=2*math.pi*i/N1
 for j in range(N2):
  t=2*math.pi*j/N2;r=ra+rt*math.cos(t);u,v,w=r*math.cos(a),r*math.sin(a),rt*math.sin(t)
  # Aro en el plano (x, eje inclinado) con el eje normal apuntando al conductor.
  V.append((cx+u,cy+v*math.sin(inc)-w*math.cos(inc),cz+v*math.cos(inc)+w*math.sin(inc)))
for i in range(N1):
 for j in range(N2):
  F.append((i*N2+j,i*N2+(j+1)%N2,((i+1)%N1)*N2+(j+1)%N2,((i+1)%N1)*N2+j))
tubo(V,F,(cx,cy+0.02,cz-0.02),(cx,cy+0.30,cz-0.30),0.03)
objeto('timon',V,F,material_nuevo('timon',(.03,.03,.03)))

# 7. Bajos: caja negra entre las ruedas para que no se vea la calle bajo el piso.
V,F=[],[];caja(V,F,-0.58,0.58,-5.50,5.45,0.42,PISO-0.01)
objeto('bajos',V,F,material_nuevo('bajos',(.02,.02,.02)))

# Núcleo oscuro solo para el nivel lejano: sin interior, por las ventanas se
# vería la lámina del otro costado.
perfil=[(-1.20,1.0),(1.20,1.0),(1.20,2.95),(1.04,3.12),(-1.04,3.12),(-1.20,2.95)]
V=[(x,-5.85,z) for x,z in perfil]+[(x,5.72,z) for x,z in perfil]
F=[(i,(i+1)%6,6+(i+1)%6,6+i) for i in range(6)]+[(5,4,3,2,1,0),(6,7,8,9,10,11)]
objeto('nucleo',V,F,material_nuevo('nucleo',(0,0,0)))

# 8. Ruedas 275/80 R22.5: delanteras sencillas, traseras dobles.
LADOS=20;RR=0.30
def revolucion(nombre,perfil,cx,cy,lado,mt):
 V,F=[],[];zc=SUELO+R
 for d,r in perfil:
  V+=[(cx+lado*d,cy+r*math.cos(2*math.pi*i/LADOS),zc+r*math.sin(2*math.pi*i/LADOS)) for i in range(LADOS)]
 for k in range(len(perfil)-1):
  for i in range(LADOS):
   j=(i+1)%LADOS;q=[k*LADOS+i,k*LADOS+j,(k+1)*LADOS+j,(k+1)*LADOS+i]
   if lado<0:q.reverse()
   F.append(q)
 return objeto(nombre,V,F,mt)
negro=material_nuevo('rueda_llanta',(.01,.01,.01));rin=material_nuevo('rueda_rin',(.03,.03,.03))
W=0.27
def llanta(cx,cy,lado,nombre):
 w=W/2
 revolucion('rueda_llanta_'+nombre,[(-w*.96,RR),(-w,.78*R),(-w*.93,.95*R),(-w*.7,R),(w*.7,R),(w*.93,.95*R),(w,.78*R),(w*.96,RR)],cx,cy,lado,negro)
for lado in(-1,1):
 # Delantera: centro x=±0.996; rin de acero con plato y cubo.
 cx=lado*0.996;w=W/2
 llanta(cx,YD,lado,'del'+str(lado))
 revolucion('rueda_rin_del'+str(lado),[(w*.96,RR),(w*.80,.27),(w*.55,.24),(w*.45,.13),(w*.75,.11),(w*.80,.06),(w*.80,0.001)],cx,YD,lado,rin)
 revolucion('rueda_fondo_del'+str(lado),[(-w*.96,RR),(-w*.5,.2),(-w*.5,0.001)],cx,YD,lado,negro)
 # Trasera doble: exterior x=±1.047, interior ±0.741. El rin exterior va hondo hacia el cubo.
 ce,ci=lado*1.047,lado*0.741
 llanta(ce,YT,lado,'trae'+str(lado));llanta(ci,YT,lado,'trai'+str(lado))
 revolucion('rueda_rin_trae'+str(lado),[(w*.96,RR),(w*.75,.27),(-w*.2,.24),(-w*.9,.13),(-w*.55,.11),(-w*.5,.06),(-w*.5,0.001)],ce,YT,lado,rin)
 revolucion('rueda_fondo_trai'+str(lado),[(-w*.96,RR),(-w*.5,.2),(-w*.5,0.001)],ci,YT,lado,negro)

# 9. Franja reflectiva amarilla de 10 cm en la línea del chasis (z 1,00 a 1,10),
#    a 4 mm de la lámina, cortada en puertas y pasos de rueda.
lamina=[o for o in mallas() if o.name.startswith('chapa_')]
Vb=[];Fb=[]
for o in lamina:
 base=len(Vb);Vb+=[v.co.copy() for v in o.data.vertices];Fb+=[[base+i for i in p.vertices] for p in o.data.polygons]
arbol=BVHTree.FromPolygons(Vb,Fb)
Z0,Z1=1.00,1.10
V,F=[],[]
for lado in(1,-1):
 cortes=PUERTAS if lado>0 else []
 puntos=[]   # (y, x abajo, x arriba) o None donde se corta
 for yy in np.arange(-5.95,5.70001,0.05):
  en_puerta=any(a-0.04<yy<b_+0.04 for a,b_ in cortes)
  h0=arbol.ray_cast(Vector((lado*2,yy,Z0+0.003)),Vector((-lado,0,0)),3)[0]
  h1=arbol.ray_cast(Vector((lado*2,yy,Z1-0.003)),Vector((-lado,0,0)),3)[0]
  if en_puerta:puntos.append('puerta')
  elif h0 is None or h1 is None or not(1.225<abs(h0.x)<1.242 and 1.225<abs(h1.x)<1.242):puntos.append(None)   # paso de rueda, ceja o junta
  else:puntos.append((round(float(yy),3),h0.x+lado*0.004,h1.x+lado*0.004))
 # Las juntas entre paneles (hasta 15 cm) no cortan la cinta; puertas y pasos de rueda sí.
 tramos=[[]];hueco=0
 for p in puntos:
  if p=='puerta' or (p is None and hueco>=3):
   if tramos[-1]:tramos.append([])
   hueco=0 if p=='puerta' else hueco
   continue
  if p is None:hueco+=1;continue
  if hueco>=3 and tramos[-1]:tramos.append([])
  hueco=0;t=tramos[-1]
  # Puntos alineados se omiten (los costados son planos).
  if len(t)>=2 and abs(t[-1][1]-p[1])<0.0015 and abs(t[-2][1]-p[1])<0.0015 and abs(t[-1][2]-p[2])<0.0015:t[-1]=p
  else:t.append(p)
 for t in tramos:
  for (ya,xa0,xa1),(yb,xb0,xb1) in zip(t,t[1:]):
   b=len(V);V.extend([(xa0,ya,Z0),(xb0,yb,Z0),(xb1,yb,Z1),(xa1,ya,Z1)])
   F.append((b,b+1,b+2,b+3) if lado>0 else (b+3,b+2,b+1,b))
objeto('franja',V,F,material_nuevo('franja',(1,.6,0)))
print('franja triangulos',2*len(F))

# 10. Datos del bus en coordenadas del juego (x, y=z-suelo, z=-(y-YC)), escala 1.
def j(x,yy,zz):return [round(x,3),round(zz-SUELO,3),round(-(yy-YC),3)]
print('BUS puesto',j(-0.683,4.72,1.60))
print('BUS rutero y,z,ancho,alto',[round(2.9265-SUELO,3),round(-(5.875-YC),3),1.66,0.25])
print('BUS ruteroLado',[round(1.6345-SUELO,3),round(-(3.8105-YC),3),0.84,0.13])
print('BUS puertas',[[round(-(b_-YC),3),round(-(a-YC),3),1,round(0.452-SUELO,3)] for a,b_ in PUERTAS])
