# Ajuste del Renault Symbol II (malla de Merc_TV, hecha como mod de BeamNG).
# Ejes de la malla: frente -Y, Z arriba, timón en +X (izquierda del carro).
# 1. Quita el alerón del baúl (el carro real no lo trae) y la antena.
# 2. Corrige la altura: largo, ancho y batalla calzan con la ficha, pero de la
#    línea de los guardabarros para arriba la malla quedó ~11 % baja (alto
#    1,37 m contra 1,439 m; vidrios laterales más bajos que en las fotos). Se
#    estira solo la parte alta, con transición suave, y los pasos de rueda
#    quedan como venían.
# 3. La malla no trae llantas (BeamNG las pone aparte): se construyen cuatro
#    ruedas 175/65 R14 con copa plateada de ranuras, como las de las fotos.
# 4. Separa los dos rombos de Renault y las letras SYMBOL del cromo.
# 5. La rejilla inferior es un panal de 12 mil caras de alambre que la
#    reducción destroza: se cambia por un panel oscuro detrás del bómper.
import bmesh,math
from mathutils import Vector
M=lambda n:bpy.data.objects.get(n)
def mat(nombre):
 return bpy.data.materials.get(nombre) or bpy.data.materials.new(nombre)
def borrar_caras(o,cond):
 b=bmesh.new();b.from_mesh(o.data)
 bmesh.ops.delete(b,geom=[f for f in b.faces if cond(f.calc_center_median())],context='FACES')
 b.to_mesh(o.data);b.free();o.data.update()
def partir(o,cond,nombre,material):
 # Pasa a un objeto nuevo las caras cuyo centro cumple cond.
 sel=[p.index for p in o.data.polygons if cond(p.center)]
 if not sel:return None
 activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='DESELECT');bpy.ops.object.mode_set(mode='OBJECT')
 for i in sel:o.data.polygons[i].select=True
 bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.separate(type='SELECTED');bpy.ops.object.mode_set(mode='OBJECT')
 n=[x for x in bpy.context.selected_objects if x is not o][0]
 n.name=nombre;n.data.materials.clear();n.data.materials.append(mat(material));return n
def malla(nombre,V,F,material):
 me=bpy.data.meshes.new(nombre);me.from_pydata([tuple(v) for v in V],[],F);me.update()
 ob=bpy.data.objects.new(nombre,me);bpy.context.scene.collection.objects.link(ob);me.materials.append(mat(material));return ob

# 1. Alerón y antena.
bpy.data.objects.remove(M('body-material.013'))
borrar_caras(M('dark_gray-material'),lambda c:c.z>1.462 and abs(c.x)<0.03)

# 4. Rombos y letras (las caras vienen sueltas: se parten por posición).
partir(M('Chrome-material.001'),lambda c:abs(c.x)<0.07 and c.y<-2.06 and 0.66<c.z<0.79,'rombo_del','rombo')
partir(M('Chrome-material.002'),lambda c:abs(c.x)<0.08 and c.z>0.89,'rombo_tras','rombo')
partir(M('Chrome-material.002'),lambda c:0.8<c.z<0.89,'letras_symbol','letras')

# 5. Panel oscuro de la rejilla inferior, siguiendo la curva del panal.
pan=M('dark_gray-material.002')
C=np.array([p.center[:] for p in pan.data.polygons]);C=C[C[:,2]<0.5]
xs=np.linspace(-0.735,0.745,17);V=[];F=[]
for i,x in enumerate(xs):
 s=C[np.abs(C[:,0]-x)<0.06];y=np.percentile(s[:,1],8)+0.02
 V+= [(x,y,0.325),(x,y,0.5)]
 if i:F.append((2*i-2,2*i,2*i+1,2*i-1))
malla('rejilla',V,F,'rejilla')
bpy.data.objects.remove(pan)

# 2. Estirar la parte alta (z en metros de la malla, antes de escalar).
z0,z1,s=0.60,0.75,1.1149
def dz(z):
 if z<=z0:return 0.0
 if z<z1:return (s-1)*(z-z0)**2/(2*(z1-z0))
 return (s-1)*((z1-z0)/2+(z-z1))
# Emblemas y espejos se suben enteros, sin deformarse.
rigidos=('rombo_','letras_','body-material.009','body-material.010','Chrome-material.003','Chrome-material.004','dark_gray-material.009','dark_gray-material.010')
for o in [o for o in bpy.data.objects if o.type=='MESH']:
 P=np.empty(len(o.data.vertices)*3);o.data.vertices.foreach_get('co',P);P=P.reshape(-1,3)
 if o.name.startswith(rigidos):P[:,2]+=dz((P[:,2].min()+P[:,2].max())/2)
 else:P[:,2]+=np.array([dz(z) for z in P[:,2]])
 o.data.vertices.foreach_set('co',P.ravel());o.data.update()

# 3. Ruedas. Ficha: 175/65 R14 (radio 0,292 m), vía 1,406 / 1,385 m. La malla
# se escala por 4,261/4,662: en unidades de la malla, radio 0,3195.
k=4.261/4.662;R=0.292/k;W=0.175/k;zc=0.3165
centros=[(0.703/k,-1.338,zc),(-0.703/k,-1.338,zc),(0.6925/k,1.370,zc),(-0.6925/k,1.370,zc)]
N=24
def revolucion(c,perfil,lados=N,color_par=None):
 # perfil: lista de (desplazamiento axial hacia afuera, radio en proporción de R).
 # Devuelve caras (V,F) por tramo; color_par separa tramos alternos (ranuras).
 x0,y0,z0_=c;sg=1 if x0>0 else -1;V=[];F=[[],[]]
 for i in range(lados):
  a,b=2*math.pi*i/lados,2*math.pi*(i+1)/lados
  for j in range(len(perfil)-1):
   (d0,r0),(d1,r1)=perfil[j],perfil[j+1]
   q=lambda d,r,t:(x0+sg*d,y0+r*R*math.cos(t),z0_+r*R*math.sin(t))
   base=len(V);V+=[q(d0,r0,a),q(d1,r1,a),q(d1,r1,b),q(d0,r0,b)]
   g=1 if (color_par is not None and j in color_par and i%2) else 0
   F[g].append((base,base+1,base+2,base+3))
 return V,F
def orientar(ob,c,axial):
 # Normales hacia afuera: la goma lejos del centro de la rueda; la copa hacia el exterior del carro.
 sg=1 if c[0]>0 else -1;cv=Vector(c)
 for p in ob.data.polygons:
  ref=Vector((sg,0,0)) if axial else (p.center-cv)
  if p.normal.dot(ref)<0:p.flip()
 ob.data.update()
h=W/2
goma=[(-h*.98,.66),(-h,.78),(-h*.9,.95),(-h*.6,1),(h*.6,1),(h*.9,.95),(h,.78),(h*.98,.66)]
copa=[(h*.9,.66),(h*.93,.6),(h*.95,.56),(h*.97,.5),(h*1.0,.33),(h*1.01,.27),(h*1.04,.15),(h*1.05,0)]
for n,c in enumerate(centros):
 V,F=revolucion(c,goma);ob=malla('rueda_goma_%d'%n,V,F[0],'goma');orientar(ob,c,False)
 # Tramo 3 (radio 0,5 a 0,33) en franjas alternas: ranuras oscuras de la copa.
 V,F=revolucion(c,copa,color_par={3})
 ob=malla('rueda_copa_%d'%n,V,F[0],'copa');orientar(ob,c,True)
 ob=malla('rueda_ranura_%d'%n,V,F[1],'ranura');orientar(ob,c,True)
for o in [o for o in bpy.data.objects if o.name.startswith('rueda_')]:
 # Quitar vértices sin uso de cada objeto de rueda.
 b=bmesh.new();b.from_mesh(o.data);bmesh.ops.delete(b,geom=[v for v in b.verts if not v.link_faces],context='VERTS')
 bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-6);b.to_mesh(o.data);b.free()

# Nivel lejano. La pintura viene en paneles sueltos (puertas, capó,
# bómperes) y la reducción a pocos cientos de caras la deshace. Se arma una
# envolvente propia: cortes a lo largo del carro y, en cada corte, el radio
# más externo de la carrocería por rayos alrededor del centro del corte. Cada
# vértice toma la clase de lo que toca (pintura, vidrio, faro, stop, negro) y
# cada cara la clase de la mayoría de sus esquinas. En los pasos de rueda no
# hay carrocería abajo y la envolvente sube sola, dejando ver las llantas.
def muestras(nombres,paso_=0.025):
 out=[]
 for o in bpy.data.objects:
  if o.type=='MESH' and o.name in nombres:
   o.data.calc_loop_triangles()
   for tr in o.data.loop_triangles:
    a_,b_,c_=[np.array(o.data.vertices[i].co) for i in tr.vertices]
    n=max(1,int(round(tr.area/paso_**2)))
    u=np.random.default_rng(len(out)).random((n,2));f=u.sum(1)>1;u[f]=1-u[f]
    out.append(a_+u[:,:1]*(b_-a_)+u[:,1:]*(c_-a_))
 return np.vstack(out)
nombres=[o.name for o in bpy.data.objects if o.type=='MESH']
clases=[('pintura',[n for n in nombres if n.startswith('body-material') and n not in('body-material.009','body-material.010')]),
 ('vidrio',[n for n in nombres if (n.startswith('glass-material') and n not in('glass-material.005','glass-material.006')) or n in('dark_gray-material.005','dark_gray-material.006','dark_gray-material.007','dark_gray-material.008')]),
 ('faro',['Light-material','Light-material.002','sred-material.002','sred-material.003','Fog-material.001','Fog-material.002']),
 ('stop',['LightZad-material.001','LightZad-material.002','Light-material.001','Light-material.003']),
 ('negro',['dark_gray-material.003','rejilla','Chrome-material.001'])]
P=[];L=[]
for i,(n,lista) in enumerate(clases):
 Q=muestras(lista);P.append(Q);L.append(np.full(len(Q),i))
P=np.vstack(P);L=np.concatenate(L)
y0,y1=P[:,1].min(),P[:,1].max();S,A=22,18
ys=y0+(y1-y0)*(0.5-0.5*np.cos(np.linspace(0.03,np.pi-0.03,S)))
paso=(y1-y0)/S*0.7
ang=np.linspace(0,2*np.pi,A,endpoint=False)+np.pi/A
V=[];F=[];cen=[];VL=[]
for s,y in enumerate(ys):
 b_=np.abs(P[:,1]-y)<paso;Q=P[b_];LQ=L[b_]
 zc=(Q[:,2].min()+Q[:,2].max())/2;cen.append((0,y,zc))
 a=np.arctan2(Q[:,2]-zc,Q[:,0])%(2*np.pi);r=np.hypot(Q[:,0],Q[:,2]-zc)
 rr=np.full(A,np.nan);vl=np.zeros(A,dtype=int)
 for k_,c in enumerate(ang):
  d=np.abs((a-c+np.pi)%(2*np.pi)-np.pi);m_=d<np.pi/(2.5*A);sel=r[m_]
  if len(sel):
   rr[k_]=np.percentile(sel,98);lq=LQ[m_][sel>=rr[k_]-0.06]
   # Lo que no es pintura gana si cubre al menos un 30 % de lo más externo:
   # vidrios y faros van un poco hundidos respecto a la lata que los rodea.
   cnt=np.bincount(lq,minlength=len(clases))/max(len(lq),1);cnt[0]=0
   vl[k_]=int(cnt.argmax()) if cnt.max()>=0.3 else 0
 # Rayos sin carrocería: el menor de los vecinos.
 for k_ in range(A):
  if np.isnan(rr[k_]):rr[k_]=np.nanmin([rr[(k_-1)%A],rr[(k_+1)%A]])
 rr=np.nan_to_num(rr,nan=np.nanmin(rr))*0.99;VL+=list(vl)
 for k_,c in enumerate(ang):V.append((rr[k_]*np.cos(c),y,zc+rr[k_]*np.sin(c)))
for s in range(S-1):
 for k_ in range(A):
  a_,b_=s*A+k_,s*A+(k_+1)%A;F.append((a_,b_,b_+A,a_+A))
# Tapas delante y detrás (clase de su anillo).
n0=len(V);V.append(cen[0]);n1=len(V);V.append(cen[-1]);VL+=[-1,-1]
for k_ in range(A):
 F.append((n0,(k_+1)%A,k_));F.append((n1,(S-1)*A+k_,(S-1)*A+(k_+1)%A))
lej=malla('lejos_pintura',V,F,'lejos_pintura')
lej.data.update()
for p in lej.data.polygons:
 cc=Vector(cen[min(range(S),key=lambda s:abs(ys[s]-p.center.y))])
 if p.normal.dot(p.center-cc)<0:p.flip()
VLa=np.array(VL)
clase=[]
for p in lej.data.polygons:
 v=[VLa[i] for i in p.vertices if VLa[i]>=0];cnt=np.bincount(v,minlength=len(clases))
 # Mayoría; en empate gana la pintura salvo que sea vidrio contra pintura en el techo.
 clase.append(int(cnt.argmax()) if cnt.max()*2>len(v) else 0)
for i,(n,_) in enumerate(clases[1:],1):
 lej.data.materials.append(mat('lejos_'+n))
for p,c in zip(lej.data.polygons,clase):p.material_index=c
lej.data.update()
activar(lej);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.mesh.separate(type='MATERIAL');bpy.ops.object.mode_set(mode='OBJECT')
for o in [o for o in bpy.data.objects if o.name.startswith('lejos_pintura')]:
 usados=set(p.material_index for p in o.data.polygons);m=o.data.materials[usados.pop()]
 for p in o.data.polygons:p.material_index=0
 o.data.materials.clear();o.data.materials.append(m);o.name=m.name+'_obj'

# 6. Pintura: la reducción pareja del conversor deja dientes en los bómperes
# (tienen el pliegue con el guardabarros). Se reduce aquí, soldada y con
# simetría en X, dando más caras a los bómperes que a puertas y techo.
chapa=[o for o in bpy.data.objects if o.type=='MESH' and o.name.startswith('body-material')]
total=sum(len(o.data.polygons) for o in chapa)
for o in chapa:
 b=bmesh.new();b.from_mesh(o.data);bmesh.ops.remove_doubles(b,verts=b.verts,dist=0.0005);b.to_mesh(o.data);b.free()
 r=0.3 if o.name in('body-material.001','body-material.002') else 0.18
 m=o.modifiers.new('r','DECIMATE');m.ratio=r;m.use_collapse_triangulate=True;m.use_symmetry=True;m.symmetry_axis='X'
 activar(o);bpy.ops.object.modifier_apply(modifier='r')
print('chapa',total,'->',sum(len(o.data.polygons) for o in chapa))
