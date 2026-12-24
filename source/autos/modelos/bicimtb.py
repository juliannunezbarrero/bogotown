# Ajuste de la bicicleta de montaña rígida (MTB Mongoose Tyax, Saushkin, CC BY).
# La malla viene en un solo material con textura atlas. Aquí se parte en trozos
# sueltos y cada trozo se nombra por lo que es (prefijo mtb_):
#   mtb_marco    cuadro: tubo de dirección, diagonal, superior, del sillín (hasta
#                la abrazadera), vainas y tirantes. Es la chapa.
#   mtb_horq     horquilla de suspensión (barras, botellas, punteras, pinza)
#   mtb_mando    potencia, manillar, puños, manetas y caja de dirección
#                (mtb_mando_sillin, la abrazadera del cuadro, cae en la misma regla)
#   mtb_sillin   sillín y abrazadera de rieles     mtb_tija  tija sobre el cuadro
#   mtb_biela    bielas, pedales y caja de centro  mtb_cambio  cambio y pinza trasera
#   mtb_resto    lo demás
# Las piezas delgadas o pesadas se borran y se rehacen con pocas caras:
#   mtb_llanta, mtb_aro, mtb_radios (las que giran), mtb_buje, mtb_disco,
#   mtb_pinon (casete), mtb_plato y mtb_cadena.
# Además: se borran los cables (tubos finos que la reducción rompe), el sillín
# baja 8 unidades (queda cerca de 0,95 m del suelo) y el manillar se abre 1,35
# veces (la malla trae 0,50 m de ancho; una MTB lleva 0,68 a 0,74 m).
# Unidades de la malla: la rueda delantera está centrada en el origen, el
# frente mira a -X, +Y es el lado de la transmisión (derecho) y Z arriba.
import math,bmesh
objs=[x for x in bpy.data.objects if x.type=='MESH' and len(x.data.polygons)]
for o in objs:
 activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
 bpy.ops.mesh.separate(type='LOOSE');bpy.ops.object.mode_set(mode='OBJECT')
partes=[x for x in bpy.data.objects if x.type=='MESH' and len(x.data.polygons)]
mat=partes[0].material_slots[0].material

def info(p):
 me=p.data;me.calc_loop_triangles()
 V=np.empty(len(me.vertices)*3);me.vertices.foreach_get('co',V);V=V.reshape(-1,3)
 lo,hi=V.min(0),V.max(0)
 return dict(p=p,V=V,lo=lo,hi=hi,c=(lo+hi)/2,s=hi-lo,t=len(me.loop_triangles))
I=[info(p) for p in partes]
llantas=sorted([d for d in I if d['s'][0]>80 and abs(d['s'][0]-d['s'][2])<1 and d['s'][1]<10],key=lambda d:d['c'][0])
assert len(llantas)==2,'no encontré las dos llantas'
ejes=[(float(d['c'][0]),float(d['c'][2])) for d in llantas]   # (x, z) delantero y trasero
RLL=float(max(d['s'][0] for d in llantas))/2                   # radio exterior de la llanta
print('bicimtb: ejes',ejes,'radio llanta',round(RLL,2),'trozos',len(I))

def cerca_eje(d,tol=3):
 for i,(x,z) in enumerate(ejes):
  if abs(d['c'][0]-x)<tol and abs(d['c'][2]-z)<tol:return i
 return None
def en_llanta(d):
 # Todo el trozo entre el aro y el borde de la llanta de alguna rueda.
 for x,z in ejes:
  r=np.hypot(d['V'][:,0]-x,d['V'][:,2]-z)
  if r.min()>33 and r.max()<RLL+1:return True
 return False

radios=[];platos=[];grupo={}
for d in I:
 c,s,t,lo,hi=d['c'],d['s'],d['t'],d['lo'],d['hi']
 e=cerca_eje(d)
 if s[0]>65 and cerca_eje(d) is not None and s[1]<10:g='borrar'       # llantas y aros
 elif t==8 and max(s[0],s[2])>10:g='radio'
 elif en_llanta(d) and abs(c[1])<4.5:g='borrar'                         # parche de la llanta trasera
 elif t in(860,788,1136) or(t==284 and s[2]>50):g='borrar'            # cables y manguera
 elif max(s)<3.6 and c[2]<12 and c[0]>74 and c[1]>1:g='borrar'        # eslabones de la cadena
 elif 74<c[0]<99 and s[1]<1.5 and s[0]>10 and -16<c[2]<5:g='plato'
 elif e==1 and lo[1]>.9 and hi[1]<4.6 and s[0]>14:g='borrar'          # casete
 elif e is not None and hi[1]<-3.4 and s[1]<1:g='borrar'              # discos de freno
 elif e is not None and lo[1]>=-7.7 and hi[1]<=7.7 and max(s[0],s[2])<17:g='borrar'   # bujes
 elif t in(468,1630,154) and max(s)>40:g='marco'
 elif t==188 and s[2]>60:g='tubo_sillin'
 elif 95<c[0]<115 and 30<c[2]<48:g='marco'                            # guías del tirante
 elif c[0]>88 and c[2]>66:g='sillin'
 elif 99<c[0]<107 and 49<c[2]<56:g='mando_sillin'                     # abrazadera del cuadro
 elif c[0]<40 and c[2]>70:g='mando'
 elif c[0]<30 and c[2]<62:g='horq'
 elif 55<c[0]<116 and c[2]<0 and(abs(c[1])>6 or t in(96,64,46)):g='biela'
 elif c[0]>130 and c[2]<12:g='cambio'
 else:g='resto'
 if g=='radio':radios.append(d)
 if g=='plato':platos.append(d)
 grupo.setdefault(g,[]).append(d)
for g,l in sorted(grupo.items()):print('bicimtb:',g,len(l),'trozos',sum(d['t'] for d in l),'triángulos')

# Tubo del sillín: es un solo cilindro desde la caja hasta el sillín. Se corta en
# la abrazadera: abajo es cuadro (chapa); arriba, tija negra.
CORTE=52.8;BAJA=8.0
tubo=grupo['tubo_sillin'][0]['p']
Vt=grupo['tubo_sillin'][0]['V'];ctr=Vt.mean(0);_,_,vt=np.linalg.svd(Vt-ctr);eje_s=vt[0]*np.sign(vt[0][2])
b=bmesh.new();b.from_mesh(tubo.data)
bmesh.ops.bisect_plane(b,geom=b.verts[:]+b.edges[:]+b.faces[:],plane_co=(0,0,CORTE),plane_no=(0,0,1))
arriba=[f for f in b.faces if f.calc_center_median().z>CORTE]
tope=max(v.co.z for v in b.verts)
b2=b.copy()
bmesh.ops.delete(b,geom=arriba,context='FACES');b.to_mesh(tubo.data);b.free()
bmesh.ops.delete(b2,geom=[f for f in b2.faces if f.calc_center_median().z<=CORTE],context='FACES')
# La tija se acorta: el tope baja BAJA en z siguiendo el eje del tubo, la base queda.
paso=eje_s*(BAJA/eje_s[2])
for v in b2.verts:
 f=max(0.,(v.co.z-CORTE)/(tope-CORTE));v.co.x-=paso[0]*f;v.co.y-=paso[1]*f;v.co.z-=paso[2]*f
me=bpy.data.meshes.new('mtb_tija');b2.to_mesh(me);b2.free()
tija=bpy.data.objects.new('mtb_tija',me);bpy.context.scene.collection.objects.link(tija)
tubo.name='mtb_marco_tubo'
# El sillín y su abrazadera bajan lo mismo.
for d in grupo.get('sillin',[]):
 d['p'].data.transform(Matrix.Translation(-paso))

# Manillar: se abre en y desde el centro (solo lo que sobresale de la potencia).
ABRE=1.35
for d in grupo.get('mando',[]):
 if d['s'][1]>8 or abs(d['c'][1])>8:
  d['p'].data.transform(Matrix.Diagonal((1,ABRE,1,1)))

nombres={'marco':'mtb_marco','horq':'mtb_horq','mando':'mtb_mando','mando_sillin':'mtb_mando_sillin','sillin':'mtb_sillin',
 'biela':'mtb_biela','cambio':'mtb_cambio','resto':'mtb_resto'}
for g,l in grupo.items():
 for d in l:
  if g in nombres:d['p'].name=nombres[g]
  elif g!='tubo_sillin':bpy.data.objects.remove(d['p'])

# ---- Piezas rehechas ----
def malla(nombre,verts,caras):
 me=bpy.data.meshes.new(nombre);me.from_pydata([tuple(map(float,v)) for v in verts],[],caras);me.update()
 o=bpy.data.objects.new(nombre,me);bpy.context.scene.collection.objects.link(o);return o
def revolucion(nombre,ex,ez,perfil,lados=24,cerrar=False,fase=0.):
 # perfil: lista de (radio, y). Superficie de revolución sobre el eje y en (ex, ez).
 V=[];F=[];n=len(perfil)
 for i in range(lados):
  a=2*math.pi*i/lados+fase
  for r,y in perfil:V.append((ex+r*math.cos(a),y,ez+r*math.sin(a)))
 for i in range(lados):
  j=(i+1)%lados
  for k in range(n-1):F.append((i*n+k,j*n+k,j*n+k+1,i*n+k+1))
 if cerrar:
  for k in(0,n-1):F.append(tuple(i*n+k for i in range(lados)))
 return malla(nombre,V,F)
def caja_tramo(nombre,a,b,ancho,alto):
 # Prisma de cuatro caras abierto entre los puntos a y b.
 a,b=np.array(a,float),np.array(b,float);d=b-a;d/=np.linalg.norm(d)
 u=np.array([0.,1.,0.]) if abs(d[1])<.9 else np.array([1.,0.,0.])
 u=u-d*(u@d);u/=np.linalg.norm(u);w=np.cross(d,u)
 esq=[u*ancho/2+w*alto/2,-u*ancho/2+w*alto/2,-u*ancho/2-w*alto/2,u*ancho/2-w*alto/2]
 V=[a+e for e in esq]+[b+e for e in esq]
 F=[(i,(i+1)%4,(i+1)%4+4,i+4) for i in range(4)]
 return malla(nombre,V,F)
def unir(lista,nombre):
 for x in bpy.context.view_layer.objects:x.select_set(False)
 for x in lista:x.select_set(True)
 bpy.context.view_layer.objects.active=lista[0];bpy.ops.object.join();lista[0].name=nombre;return lista[0]

# Llanta: sección abierta (el lado del aro queda dentro del aro), 24 x 5.
r0,ay=40.9,3.6;ar=(RLL-r0)/math.cos(math.radians(28))
perfil_ll=[(r0+ar*math.cos(math.radians(a)),ay*math.sin(math.radians(a))) for a in(-140,-84,-28,28,84,140)]
perfil_aro=[(37.9,-1.3),(35.2,-1.0),(35.2,1.0),(37.9,1.3)]
for i,(x,z) in enumerate(ejes):
 revolucion('mtb_llanta',x,z,perfil_ll)
 revolucion('mtb_aro',x,z,perfil_aro)
 # Buje: cuerpo de 8 lados y dos pestañas planas.
 revolucion('mtb_buje',x,z,[(1.7,-6.8),(1.7,6.8)],8)
 for y in(-4.6,4.6):revolucion('mtb_buje',x,z,[(4.2,y),(0.01,y)],8)
# Discos de freno (lado izquierdo) y casete (derecho, rueda trasera).
(fx,fz),(rx,rz)=ejes
revolucion('mtb_disco',fx,fz,[(10.7,-4.9),(6.4,-4.9)],16)
revolucion('mtb_disco',rx,rz,[(7.6,-4.2),(4.6,-4.2)],16)
revolucion('mtb_pinon',rx,rz,[(10.1,1.1),(7.6,4.4)],12,cerrar=True)
# Plato: tomado de los trozos originales.
P=np.vstack([d['V'] for d in platos]);pc=(P.min(0)+P.max(0))/2;pr=(P.max(0)[0]-P.min(0)[0])/2
# Anillo dentado con canto y araña de cinco brazos: hueco como el real.
revolucion('mtb_plato',pc[0],pc[2],[(pr,10.3),(pr,10.9),(pr-2.6,10.9)],16)
V=[];F=[]
for i in range(5):
 a=2*math.pi*i/5+.3;e=np.array([math.cos(a),0,math.sin(a)]);n_=np.array([-math.sin(a),0,math.cos(a)])
 for r1,r2,w in((1.5,pr-2.4,1.1),):
  k=len(V);c0=np.array([pc[0],10.7,pc[2]])
  V+=[c0+e*r1-n_*w,c0+e*r1+n_*w,c0+e*r2+n_*w*.7,c0+e*r2-n_*w*.7];F.append((k,k+1,k+2,k+3))
malla('mtb_plato_arana',V,F)
# Radios: una cinta plana en el plano de la rueda por cada radio original.
V=[];F=[]
for d in radios:
 Q=d['V'];m=Q.mean(0);_,_,vt=np.linalg.svd(Q-m);u=vt[0];pr_=(Q-m)@u
 a,b_=m+u*pr_.min(),m+u*pr_.max()
 w=np.cross(u,[0,1,0]);w=w/np.linalg.norm(w)*.2
 k=len(V);V+=[a-w,a+w,b_+w,b_-w];F.append((k,k+1,k+2,k+3))
malla('mtb_radios',V,F)
# Cadena: tramo de arriba (plato a casete) y de abajo (plato a la roldana).
top_p=(pc[0],10.3,pc[2]+pr);bot_p=(pc[0],10.3,pc[2]-pr)
caja_tramo('mtb_cadena',top_p,(rx,2.8,rz+8.8),.6,.55)
caja_tramo('mtb_cadena',bot_p,(rx-3.8,4.2,rz-22.0),.6,.55)
caja_tramo('mtb_cadena',(rx-3.8,4.2,rz-22.0),(rx+.1,4.2,rz-10.7),.6,.55)
for n in('mtb_llanta','mtb_aro','mtb_buje','mtb_disco','mtb_cadena','mtb_plato'):
 unir([x for x in bpy.data.objects if x.type=='MESH' and x.name.startswith(n)],n)

# Datos para la montura (unidades de la malla; convertir.py escala y centra).
def caja(n):
 V=np.vstack([np.array([v.co for v in o.data.vertices]) for o in bpy.data.objects if o.type=='MESH' and o.name.startswith(n)])
 return V
S=caja('mtb_sillin');top=S[S[:,2]>S[:,2].max()-.6]
print('bicimtb: asiento',np.round([top[:,0].mean(),S[:,2].max()],2),'sillín x',np.round([S[:,0].min(),S[:,0].max()],2),'z',np.round([S[:,2].min(),S[:,2].max()],2))
M=caja('mtb_mando');pu=M[np.abs(M[:,1])>np.abs(M[:,1]).max()-16]   # los 13 cm de cada punta: los puños
print('bicimtb: puños x,z,|y|',np.round([pu[:,0].mean(),pu[:,2].mean(),np.abs(pu[:,1]).mean()],2),'ancho manillar',round(float(M[:,1].max()-M[:,1].min()),2))
B=caja('mtb_biela');ped=B[np.abs(B[:,1])>13]
print('bicimtb: caja de centro x,z',np.round(pc[[0,2]],2),'pedales |y|',round(float(np.abs(ped[:,1]).mean()),2) if len(ped) else None)

# Nivel lejano: la horquilla, el manillar, el sillín y la tija reducidos a 15-25
# triángulos quedan en astillas. Se dibujan aparte como prismas de cuatro caras
# (solo para el nivel lejano: en la configuración llevan "reducir":0).
def recta(Q):
 m=Q.mean(0);_,_,vt=np.linalg.svd(Q-m);u=vt[0];t=(Q-m)@u;return m+u*t.min(),m+u*t.max()
H=caja('mtb_horq')
for lado in(-1,1):
 Q=H[(H[:,1]*lado>4.5)&(H[:,2]>2)&(H[:,2]<50)];a,b_=recta(Q)
 caja_tramo('mtb_lejos_blanco',a,b_,3.2,3.2)
Q=H[(np.abs(H[:,1])<9)&(H[:,2]>46)];caja_tramo('mtb_lejos_negro',(Q[:,0].mean()-2,0,Q[:,2].min()),(Q[:,0].mean()+1,0,Q[:,2].max()),9,4)   # corona
caja_tramo('mtb_lejos_negro',(pu[:,0].mean(),M[:,1].min(),pu[:,2].mean()),(pu[:,0].mean(),M[:,1].max(),pu[:,2].mean()),2.6,2.6)   # manillar
Q=M[(np.abs(M[:,1])<3)&(M[:,0]>28)&(M[:,0]<45)];caja_tramo('mtb_lejos_negro',(Q[:,0].max(),0,Q[:,2].min()),(pu[:,0].mean(),0,pu[:,2].mean()),3,3)   # potencia
caja_tramo('mtb_lejos_negro',(S[:,0].min(),0,S[:,2].max()-1.6),(S[:,0].max(),0,S[:,2].max()-1.6),S[:,1].max()-S[:,1].min(),3.2)   # sillín
T_=caja('mtb_tija');a,b_=recta(T_);caja_tramo('mtb_lejos_negro',a,b_,2.6,2.6)
# Cuadro lejano: un prisma por tubo entre puntos medidos en la malla (chapa).
def ordenada(Q):
 a,b_=recta(Q);return(a,b_) if a[2]<b_[2] else(b_,a)
P=[d['V'] for d in grupo['marco'] if d['t']==468][0]
ha,hb=ordenada(P[(P[:,0]<37)&(P[:,2]>57)])                  # tubo de dirección
_,st=ordenada(caja('mtb_marco_tubo'))                        # tope del tubo del sillín
ta,tb=recta([d['V'] for d in grupo['marco'] if d['t']==154][0])   # superior
BB=np.array([pc[0],0,pc[2]]);RE=np.array([rx,0,rz])
SC=BB+(st-BB)*((44-BB[2])/(st[2]-BB[2]))                     # unión de los tirantes
caja_tramo('mtb_marco_lejos',ha,hb,5,5)
caja_tramo('mtb_marco_lejos',ha+(hb-ha)*.3,BB,5.5,5.5)
caja_tramo('mtb_marco_lejos',ta,tb,4.2,4.2)
caja_tramo('mtb_marco_lejos',BB,st,4.2,4.2)
for lado in(-1,1):
 caja_tramo('mtb_marco_lejos',BB+[2,4*lado,0],RE+[0,6.5*lado,0],2.4,2.4)
 caja_tramo('mtb_marco_lejos',SC+[1,2.5*lado,0],RE+[0,6.5*lado,0],2.2,2.2)
