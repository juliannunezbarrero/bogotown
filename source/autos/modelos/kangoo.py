# Renault Kangoo II fase 2 (2013-2021), malla "Hyd Kangoo lowpoly.c4d" (alex.ivanenko).
# Es un corte de una Kangoo Z.E. de hidrógeno: la carrocería viene en un solo
# material transparente ("kangoo", partido en 9 trozos sin sentido) y adentro
# trae tanque, celda y tubos. Aquí se borra todo lo que no es carrocería y se
# clasifica la carrocería por islas de malla (piezas sueltas) según su caja y
# posición. Coordenadas de la malla: Z arriba, frente hacia -Y, conductor en +X.
# Ejes: delantero y=-1.04, trasero y=1.19, centro de rueda z=0.27 (radio 0.25).
# Furgón: las ventanas traseras laterales pasan a pintura y las puertas
# traseras quedan ciegas (el vidrio venía superpuesto a la lámina).
import bmesh, math
from mathutils import Vector

# 1. Solo la carrocería.
for o in [o for o in bpy.data.objects if o.type=='MESH']:
 if not any(s.material and s.material.name=='kangoo' for s in o.material_slots):bpy.data.objects.remove(o)
cuerpo=[o for o in bpy.data.objects if o.type=='MESH']
for x in bpy.context.view_layer.objects:x.select_set(False)
for o in cuerpo:o.select_set(True)
bpy.context.view_layer.objects.active=cuerpo[0];bpy.ops.object.join()
ob=bpy.context.view_layer.objects.active;ob.name='kangoo';me=ob.data
b=bmesh.new();b.from_mesh(me);bmesh.ops.triangulate(b,faces=[f for f in b.faces if len(f.verts)>3]);b.to_mesh(me);b.free();me.update()

nv,nf=len(me.vertices),len(me.polygons)
co=np.empty(nv*3);me.vertices.foreach_get('co',co);co=co.reshape(-1,3)
fv=np.empty(nf*3,dtype=np.int64);me.polygons.foreach_get('vertices',fv);fv=fv.reshape(-1,3)

# 2. Islas: propagación del menor índice por las caras hasta que no cambie.
et=np.arange(nv)
while True:
 m=et[fv].min(1);nuevo=et.copy()
 for k in range(3):np.minimum.at(nuevo,fv[:,k],m)
 nuevo=nuevo[nuevo]
 if np.array_equal(nuevo,et):break
 et=nuevo
_,lab=np.unique(et[fv[:,0]],return_inverse=True)

# 3. Medidas por isla.
p=co[fv];fc=p.mean(1);area=np.linalg.norm(np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0]),axis=1)/2
L=lab.max()+1
cnt=np.bincount(lab,minlength=L);ar=np.bincount(lab,area,L)
mn=np.full((L,3),9.);mx=np.full((L,3),-9.)
for k in range(3):
 np.minimum.at(mn[:,k],lab,p[:,:,k].min(1));np.maximum.at(mx[:,k],lab,p[:,:,k].max(1))
c=(mn+mx)/2;e=mx-mn;ax=np.abs(c[:,0])
amn=np.minimum(np.abs(mn[:,0]),np.abs(mx[:,0]))*(np.sign(mn[:,0])==np.sign(mx[:,0]))
# Calcomanías (triángulos planos recortados en la lámina): espesor casi nulo.
P=p.reshape(-1,3);lv=np.repeat(lab,3);nn=np.bincount(lv,minlength=L)
m1=np.stack([np.bincount(lv,P[:,k],L) for k in range(3)],1)/nn[:,None]
C=np.zeros((L,3,3))
for a_ in range(3):
 for b_ in range(3):C[:,a_,b_]=np.bincount(lv,P[:,a_]*P[:,b_],L)/nn-m1[:,a_]*m1[:,b_]
ev=np.sqrt(np.maximum(np.linalg.eigvalsh(C),0))
calca=((ev[:,0]<0.0008)|(ev[:,0]<0.05*ev[:,1]))&(e.max(1)<0.35)&(ar<0.01)
def dentro(lo,hi):return np.all(mn>=np.array(lo),1)&np.all(mx<=np.array(hi),1)
def lado(lo,hi):return (amn>=lo)&(np.maximum(np.abs(mn[:,0]),np.abs(mx[:,0]))<=hi)

# 4. Clases por isla.
CL=['chapa','negro','luna','llanta','rin','faro','freno','direccional','cromo','espejo','calca','omitir']
K={n:i for i,n in enumerate(CL)}
ic=np.full(L,K['chapa'])
EJES=(-1.04,1.19);ZR=0.27
rueda=np.zeros(L,bool)
for wy in EJES:rueda|=lado(0.46,0.8)&dentro((-9,wy-0.29,-0.01),(9,wy+0.29,ZR+0.29))
rmax=np.zeros(L)
for wy in EJES:
 s=rueda&(np.abs(c[:,1]-wy)<0.3);rmax[s]=np.maximum(np.abs(mn[s,1]-wy),np.abs(mx[s,1]-wy))
ic[rueda]=np.where(rmax[rueda]>0.2,K['llanta'],K['rin'])
ic[rueda&(cnt<=200)]=K['omitir']          # dibujo de la banda, tuercas: no aguantan la reducción
bajo=(mx[:,2]<0.3)&~rueda&~(calca&(ax>0.68));ic[bajo]=K['negro']
ic[dentro((-0.7,-1.1,0.84),(0.7,-0.33,1.4))&(e[:,0]>1.0)&(ar>0.08)]=K['luna']                    # parabrisas
ic[lado(0.55,0.72)&dentro((-9,-0.58,0.85),(9,0.22,1.36))&(ar>0.08)&(e[:,1]>0.5)]=K['luna']        # ventanas delanteras
ic[lado(0.55,0.72)&dentro((-9,0.28,0.85),(9,1.52,1.36))&(ar>0.03)&(e[:,1]>0.4)]=K['chapa']        # ventanas traseras: furgón
ic[dentro((-0.55,1.55,0.9),(0.55,1.72,1.38))&(ar>0.015)&(e[:,0]>0.3)]=K['omitir']                 # vidrio trasero superpuesto
ic[lado(0.3,0.72)&dentro((-9,-1.72,0.62),(9,-1.2,0.92))]=K['faro']
cola=lado(0.54,0.72)&dentro((-9,1.5,0.6),(9,1.7,1.2));ic[cola]=K['freno']
ic[lado(0.57,0.68)&dentro((-9,1.55,0.87),(9,1.67,1.02))&cola]=K['direccional']
for wy in EJES:ic[lado(0.44,0.78)&dentro((-9,wy-0.4,0.15),(9,wy+0.4,0.66))&(ic==0)&(cnt>8)]=K['negro']  # pasos de rueda
ic[(mx[:,1]<-1.55)&(mx[:,2]<0.56)&(ax<0.62)&(ar<0.2)&(ic!=K['omitir'])&~bajo]=K['negro']          # rejilla inferior
ic[(mn[:,1]>1.3)&(mx[:,2]<0.66)&(ar>0.05)]=K['negro']                                             # parachoques trasero
espejo=lado(0.64,0.95)&dentro((-9,-0.62,0.84),(9,-0.44,1.11))&(ic==0)
ic[espejo]=K['negro'];ic[espejo&(mn[:,1]>-0.56)&(ar>0.02)&(e[:,1]<0.09)]=K['espejo']
ic[(ax>0.65)&(e[:,2]<0.1)&(e[:,1]>0.2)&(c[:,2]>0.4)&(c[:,2]<0.65)&(ic==0)&(ar<0.06)&~calca]=K['negro']   # bandas laterales
ic[(ar<0.012)&(np.abs(mn[:,0])>0.7)&(np.abs(mx[:,0])>0.7)&(c[:,2]>0.7)&(c[:,2]<0.78)&(e[:,1]<0.2)&(e[:,1]>0.08)&(ic==0)]=K['negro']  # manijas
ic[dentro((-0.1,1.65,0.73),(0.16,1.73,0.8))&(ic==0)]=K['negro']                                   # manija trasera
ic[dentro((-0.08,1.6,0.84),(0.16,1.74,1.32))&(ar<0.012)&~calca]=K['omitir']                       # limpiador trasero
ic[dentro((-0.45,-1.8,0.57),(0.45,-1.6,0.8))&(ar<0.04)&(ic==0)]=K['cromo']                        # rombo y alas
ic[dentro((0.28,1.6,0.72),(0.55,1.72,0.8))&(ar<0.004)]=K['cromo']                                  # letras Kangoo
ic[(ar<0.002)&(ic==0)&(cnt>8)&~calca]=K['negro']                                                  # tornillos, clips, empaques
# Calcomanías: en los vidrios van como vidrio; en la lámina, pintura sin reducir.
vid=dentro((-0.7,-1.1,0.84),(0.7,-0.33,1.4))|(lado(0.55,0.72)&dentro((-9,-0.58,0.85),(9,0.22,1.36)))
ic[calca&(ic==0)&vid]=K['luna']
ic[calca&(ic==0)&(ar>=0.0003)]=K['calca']   # luego se cosen a su panel
ic[dentro((-0.03,-0.45,1.3),(0.03,0.2,1.75))&(mx[:,2]>1.53)&(ar<0.01)]=K['omitir']                 # antena
# Por tamaño: las piezas menudas (_m) no aguantan la reducción y sobran de
# lejos; los huecos de calcomanías de menos de 3 cm2 se dejan abiertos. Las
# piezas grandes (_g) son las únicas que van al nivel lejano.
menor=(cnt<=40)|(ar<0.003)
ic[menor&np.isin(ic,[K['chapa'],K['negro']])&(ar<0.0003)]=K['omitir']
ic[(ic==K['faro'])&(ar<0.05)]=K['omitir']      # interior del faro: basta la carcasa y la mica
n0=len(CL)
ic=np.where(menor&(ic!=K['omitir']),ic+n0,ic)
grande=np.where(ic==K['negro'],ar>0.1,ar>0.02)
ic=np.where((ic<n0)&grande&(ic!=K['omitir']),ic+2*n0,ic)

# Marcas de rueda: la banda original no aguanta la reducción y se cambia por
# la lisa del conversor ("llantas"). Un triángulo sin área en la diagonal de
# la caja de cada llanta deja que ejes, vía y radio salgan de la llanta real.
marcas=[]
fl=ic[lab]%n0==K['llanta']
for sx in(1,-1):
 for wy in EJES:
  s_=fl&(np.sign(fc[:,0])==sx)&(np.abs(fc[:,1]-wy)<0.35)
  q=p[s_].reshape(-1,3);marcas.append((q.min(0),q.max(0)))
ic[ic%n0==K['llanta']]=K['omitir']

# 5. Un material por clase y separar.
me.materials.clear()
for n in CL+[x+'_m' for x in CL]+[x+'_g' for x in CL]:me.materials.append(bpy.data.materials.get('k_'+n) or bpy.data.materials.new('k_'+n))
ic[ic%n0==K['calca']]=K['chapa']+2*n0
fcl=ic[lab].copy()
# La lámina del parachoques sigue entera detrás del panal de la rejilla
# inferior: esa zona va negra y los restos del panal se omiten.
rj=(np.abs(fc[:,0])<0.45)&(fc[:,2]>0.255)&(fc[:,2]<0.415)&(fc[:,1]<-1.6)
fcl[rj&(fcl%n0==K['chapa'])]=K['negro']+2*n0
fcl[rj&(fcl==K['negro']+n0)]=K['omitir']
me.polygons.foreach_set('material_index',fcl.astype(np.int32));me.update()

# Nivel lejano: la lámina reducida a unos cientos de triángulos se rompe
# (muchas islas). En su lugar, un casco: la lámina y los vidrios pasados por
# un remallado de vóxeles, que da una superficie cerrada y fácil de reducir;
# encima, los vidrios corridos 1.5 cm hacia afuera para que se vean.
def malla_de(nombre,sel,mat,empuje=0.0):
 F=fv[sel];u,inv=np.unique(F,return_inverse=True);V=co[u].copy()
 if empuje:
  P_=co[F];n_=np.cross(P_[:,1]-P_[:,0],P_[:,2]-P_[:,0]);n_/=np.maximum(np.linalg.norm(n_,axis=1),1e-12)[:,None]
  q_=P_.mean(1);cc_=np.stack([0*q_[:,0],np.clip(q_[:,1],-1.0,1.2),0.8+0*q_[:,0]],1)
  n_*=np.sign(((q_-cc_)*n_).sum(1))[:,None];acc=np.zeros_like(V)
  for k in range(3):np.add.at(acc,inv.reshape(-1,3)[:,k],n_)
  V+=empuje*acc/np.maximum(np.linalg.norm(acc,axis=1),1e-12)[:,None]
 m_=bpy.data.meshes.new(nombre);m_.from_pydata([tuple(v) for v in V],[],[tuple(t) for t in inv.reshape(-1,3)])
 o_=bpy.data.objects.new(nombre,m_);o_.data.materials.append(bpy.data.materials.get(mat) or bpy.data.materials.new(mat))
 bpy.context.scene.collection.objects.link(o_);return o_
base=fcl%n0
selc=np.isin(base,[K['chapa'],K['faro'],K['freno'],K['cromo']])&(fcl!=K['omitir'])
casco=malla_de('casco',selc,'k_casco')
sd=casco.modifiers.new('s','SOLIDIFY');sd.thickness=0.035;sd.offset=0
rm=casco.modifiers.new('v','REMESH');rm.mode='VOXEL';rm.voxel_size=0.025
activar(casco);bpy.ops.object.modifier_apply(modifier='s');bpy.ops.object.modifier_apply(modifier='v')
# El casco engorda por el espesor: se lleva a la caja de la lámina original.
q0=co[fv[selc]].reshape(-1,3);a0,b0=q0.min(0),q0.max(0)
Vc=np.empty(len(casco.data.vertices)*3);casco.data.vertices.foreach_get('co',Vc);Vc=Vc.reshape(-1,3)
a1,b1=Vc.min(0),Vc.max(0);Vc=a0+(Vc-a1)*(b0-a0)/(b1-a1)
casco.data.vertices.foreach_set('co',Vc.ravel());casco.data.update()
malla_de('vidrio_lejos',(base==K['luna'])&(ar[lab]>0.08),'k_lunalejos',0.02)
# Coser calcomanías a la lámina: los recortes del panel y las calcomanías
# comparten borde pero no vértices; sin coser, la reducción abre rendijas.
cg=K['chapa']+2*n0;ec=set(np.where(calca)[0])
b=bmesh.new();b.from_mesh(me);b.faces.ensure_lookup_table()
lb=lab
sel=set()
for f in b.faces:
 if f.material_index!=cg:continue
 if lb[f.index] in ec:
  sel.update(f.verts)
  # Muchas calcomanías traen caras al revés: hacia afuera del carro.
  q=f.calc_center_median();cc=Vector((0,min(max(q.y,-1.0),1.2),0.8))
  if f.normal.dot(q-cc)<0:f.normal_flip()
 else:sel.update(v for v in f.verts if v.is_boundary)
bmesh.ops.remove_doubles(b,verts=list(sel),dist=0.0003);b.to_mesh(me);b.free();me.update()
activar(ob);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.mesh.separate(type='MATERIAL');bpy.ops.object.mode_set(mode='OBJECT')

for i,(a_,b_) in enumerate(marcas):
 m_=bpy.data.meshes.new('marca_rueda%d'%i);m_.from_pydata([tuple(a_),tuple(b_),tuple((a_+b_)/2)],[],[(0,1,2)])
 o_=bpy.data.objects.new('marca_rueda%d'%i,m_);o_.data.materials.append(bpy.data.materials.get('k_marca') or bpy.data.materials.new('k_marca'))
 bpy.context.scene.collection.objects.link(o_)

# 6. Cabina sencilla: la malla viene vacía por dentro (tablero, puestos,
# timón a la izquierda y mampara de carga detrás de los puestos).
cab=bpy.data.materials.get('k_cabina') or bpy.data.materials.new('k_cabina')
def objeto(nombre,b):
 me_=bpy.data.meshes.new(nombre);bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(me_);b.free()
 o=bpy.data.objects.new(nombre,me_);o.data.materials.append(cab);bpy.context.scene.collection.objects.link(o);return o
def caja(nombre,x0,x1,y0,y1,z0,z1):
 b=bmesh.new();v=[b.verts.new((x,y,z)) for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)]
 for f in((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)):b.faces.new([v[i] for i in f])
 return objeto(nombre,b)
caja('cab_tablero',-0.63,0.63,-0.96,-0.62,0.6,0.86)
for s in(1,-1):
 x0,x1=sorted((s*0.12,s*0.54))
 caja('cab_cojin',x0,x1,-0.22,0.18,0.28,0.5)
 caja('cab_espaldar',x0+0.02,x1-0.02,0.1,0.22,0.5,1.08)
 caja('cab_cabecera',s*0.33-0.11,s*0.33+0.11,0.12,0.2,1.1,1.24)
# Timón: aro inclinado frente al puesto del conductor (+X).
b=bmesh.new();n=14;rt=0.15;g=0.022;C0=Vector((0.33,-0.55,0.86));inc=math.radians(28)
an=[]
for rr,dz in((rt-g,0),(rt,g),(rt+g,0),(rt,-g)):
 fila=[]
 for i in range(n):
  a=2*math.pi*i/n;u,w=rr*math.cos(a),rr*math.sin(a)
  fila.append(b.verts.new(C0+Vector((u,w*math.sin(inc)-dz*math.cos(inc),w*math.cos(inc)+dz*math.sin(inc)))))
 an.append(fila)
for k in range(4):
 a0,a1=an[k],an[(k+1)%4]
 for i in range(n):j=(i+1)%n;b.faces.new([a0[i],a0[j],a1[j],a1[i]])
objeto('cab_timon',b)
caja('cab_columna',0.31,0.35,-0.7,-0.55,0.8,0.88)
# Mampara: sigue la sección de la carrocería en y=0.3.
perfil=[(0.71,0.3),(0.71,0.9),(0.65,1.12),(0.6,1.3),(0.53,1.42),(0.4,1.47),(0,1.48)]
pts=perfil+[(-x,z) for x,z in reversed(perfil[:-1])]
b=bmesh.new();b.faces.new([b.verts.new((x,0.3,z)) for x,z in pts]);bmesh.ops.triangulate(b,faces=b.faces[:])
objeto('cab_mampara',b)
