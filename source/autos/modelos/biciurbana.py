# Ajuste de la bicicleta urbana (Old red bicycle, patrakeevasveta, CC BY).
# La malla viene en un solo objeto con un solo material texturizado. Aquí se
# parte en trozos sueltos y cada trozo se nombra por lo que es:
#   bu_chapa      marco, horquilla, guardabarros y parrilla (rojos en la textura)
#   bu_llanta     llantas, rehechas como toros lisos (las originales pesan 2.176
#                 triángulos cada una y al reducirlas quedan poligonales)
#   bu_aro        los dos rines        bu_radios  radios rehechos (ver abajo)
#   bu_buje       bujes, tuercas y piñón
#   bu_sillin     sillín y puños de cuero
#   bu_reflector  catadióptrico rojo de la parrilla (no cambia con la pintura)
#   bu_metal      lo demás (manillar, bielas, pedales, cadena, tija)
#   bu_lejos_*    siluetas sencillas solo para el nivel lejano
# Los radios vienen como un disco plano con textura transparente; se borran y se
# rehacen como varillas de tres caras.
import math,bmesh
o=[x for x in bpy.data.objects if x.type=='MESH' and len(x.data.polygons)][0]
mt=o.material_slots[0].material
nodo=mt.node_tree.nodes['Principled BSDF'].inputs['Base Color'].links[0].from_node
im=nodo.image;W,H=im.size
px=np.empty(W*H*4,dtype=np.float32);im.pixels.foreach_get(px);px=px.reshape(H,W,4)
activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.mesh.separate(type='LOOSE');bpy.ops.object.mode_set(mode='OBJECT')
partes=[x for x in bpy.data.objects if x.type=='MESH' and len(x.data.polygons)]
def vertices(p):return np.array([v.co for v in p.data.vertices])
def caja_centro(V):return (V.min(0)+V.max(0))/2

# La malla viene con la rueda delantera 1,5 cm más alta que la trasera: se
# endereza girando sobre Y para que las dos llantas toquen el suelo.
llantas=sorted(partes,key=lambda p:-len(p.data.polygons))[:2]
cd,ct=sorted([caja_centro(vertices(p)) for p in llantas],key=lambda c:-c[0])
th=math.atan2(cd[2]-ct[2],cd[0]-ct[0])
giro=Matrix.Rotation(th,4,'Y')
for p in partes:p.data.transform(giro)

def datos(p):
 me=p.data;me.calc_loop_triangles()
 uv=me.uv_layers.active.data
 rojo=0.;cafe=0.;total=0.
 for t in me.loop_triangles:
  u=np.mean([uv[l].uv for l in t.loops],0)
  c=px[min(int(u[1]%1*H),H-1),min(int(u[0]%1*W),W-1),:3]
  a=t.area;total+=a
  if c[0]>.1 and c[0]>2.2*c[1] and c[0]>2.2*c[2]:rojo+=a
  elif c[0]>.15 and c[0]>1.25*c[2] and c[1]>1.15*c[2]:cafe+=a
 return vertices(p),rojo/max(total,1e-12),cafe/max(total,1e-12),len(me.loop_triangles)
info={p.name:datos(p) for p in partes}
cubos=[]
for p in llantas:
 V=info[p.name][0];c=caja_centro(V)
 cubos.append((c,float(np.hypot(V[:,0]-c[0],V[:,2]-c[2]).max()),(V[:,1].max()-V[:,1].min())/2))
yc=float(np.mean([c[1] for c,_,_ in cubos]))
def radial(V,c):return np.hypot(V[:,0]-c[0],V[:,2]-c[2])

conteo={};chapas=[]
for p in partes:
 V,rojo,cafe,n=info[p.name]
 nombre='bu_metal'
 if p in llantas:nombre='borrar'
 else:
  for c,R,_ in cubos:
   r=radial(V,c)
   if r.max()<R*1.02 and np.ptp(V[:,1])<.004 and r.max()>R*.8:nombre='borrar';break
   if r.min()>R*.75 and r.max()<R*1.02:nombre='bu_aro';break
   if r.max()<.075 and rojo<.5:nombre='bu_buje';break
  else:
   if rojo>=.5:nombre='bu_chapa'
   elif cafe>=.5:nombre='bu_sillin'
 if nombre=='bu_metal' and rojo>=.5:nombre='bu_chapa'
 # El catadióptrico es una cajita roja de caras sueltas al final de la parrilla.
 if nombre=='bu_chapa' and n<=2:nombre='bu_reflector'
 conteo[nombre]=conteo.get(nombre,0)+n
 if nombre=='borrar':bpy.data.objects.remove(p);continue
 p.name=nombre
 if nombre=='bu_chapa':chapas.append((p,V,n))
print('biciurbana partes',conteo)

def objeto(nombre,bm):
 bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
 me=bpy.data.meshes.new(nombre);bm.to_mesh(me);bm.free()
 ob=bpy.data.objects.new(nombre,me);bpy.context.scene.collection.objects.link(ob);return ob
def varilla(bm,p0,p1,w,lados=3):
 # Tubo abierto de pocos lados entre dos puntos.
 p0=np.array(p0,float);p1=np.array(p1,float);d=p1-p0;d/=np.linalg.norm(d)
 e1=np.cross(d,[0,1,0]) if abs(d[1])<.9 else np.cross(d,[1,0,0]);e1/=np.linalg.norm(e1);e2=np.cross(d,e1)
 anillo=lambda p:[bm.verts.new(p+w*(math.cos(k*2*math.pi/lados)*e1+math.sin(k*2*math.pi/lados)*e2)) for k in range(lados)]
 A=anillo(p0);B=anillo(p1)
 for k in range(lados):bm.faces.new((A[k],A[(k+1)%lados],B[(k+1)%lados],B[k]))

# Llantas: toro de sección elíptica que tapa el borde del rin.
bm=bmesh.new()
for c,R,ancho in cubos:
 n,m=30,6;rr=.029;Rc=R-rr
 anillos=[]
 for i in range(n):
  a=2*math.pi*i/n
  anillos.append([bm.verts.new((c[0]+(Rc+rr*math.cos(2*math.pi*j/m))*math.cos(a),yc+ancho*math.sin(2*math.pi*j/m),c[2]+(Rc+rr*math.cos(2*math.pi*j/m))*math.sin(a))) for j in range(m)])
 for i in range(n):
  for j in range(m):
   A,B=anillos[i],anillos[(i+1)%n];bm.faces.new((A[j],A[(j+1)%m],B[(j+1)%m],B[j]))
objeto('bu_llanta',bm)

# Radios: varillas de sección triangular, cruzadas como en una rueda real
# (la mitad sale de cada pestaña del buje).
bm=bmesh.new()
for c,R,_ in cubos:
 n=18;r_buje=.028;r_aro=R*.86
 for i in range(n):
  lado=1 if i%2 else -1
  a=2*math.pi*i/n;b=a+lado*.35
  varilla(bm,(c[0]+r_buje*math.cos(b),yc+lado*.026,c[2]+r_buje*math.sin(b)),(c[0]+r_aro*math.cos(a),yc+lado*.004,c[2]+r_aro*math.sin(a)),.0035)
objeto('bu_radios',bm)

# Nivel lejano: el marco y la parrilla se vuelven varillas rectas por su eje
# principal, los guardabarros arcos de pocas varillas. La reducción automática
# borraba los guardabarros enteros.
def eje(V):
 m=V.mean(0);u=np.linalg.svd(V-m)[2][0];t=(V-m)@u
 return m+u*t.min(),m+u*t.max()
bm=bmesh.new();wl=.016
for p,V,n in chapas:
 a0,a1=eje(V);largo=np.linalg.norm(a1-a0)
 arco=None
 for c,R,_ in cubos:
  r=radial(V,c)
  if r.min()>R*.9 and r.max()<R*1.3:arco=(c,r.mean());break
 if arco and largo>.3:
  c,rm=arco
  # Ángulos del guardabarros: el tramo continuo alrededor del eje (el hueco más
  # grande entre ángulos ordenados es lo que no cubre).
  s_=np.sort(np.arctan2(V[:,2]-c[2],V[:,0]-c[0]));h=int(np.argmax(np.diff(np.r_[s_,s_[0]+2*math.pi])))
  ini,fin=(s_[0],s_[-1]) if h==len(s_)-1 else (s_[h+1],s_[h]+2*math.pi)
  k=6;pts=[(c[0]+rm*math.cos(ini+(fin-ini)*i/k),yc,c[2]+rm*math.sin(ini+(fin-ini)*i/k)) for i in range(k+1)]
  for i in range(k):varilla(bm,pts[i],pts[i+1],wl*1.4)
 elif n>=400 and np.ptp(V[:,1])<.05:
  # Costado de la parrilla: riel de arriba y paral hasta la punta del eje.
  alto=V[:,2]>V[:,2].max()-.03
  varilla(bm,*eje(V[alto]),wl);varilla(bm,*eje(V[~alto]),wl)
 elif largo>.2:
  varilla(bm,a0,a1,wl)
# Plataforma de la parrilla: el riel más alto de cada lado unido por un plano.
rieles=[V for p,V,n in chapas if n>=400 and np.ptp(V[:,1])<.05]
if len(rieles)==2:
 zt=max(V[:,2].max() for V in rieles)-.01;x0=min(V[:,0].min() for V in rieles);x1=max(V[:,0].max() for V in rieles)
 y0=min(V[:,1].min() for V in rieles);y1=max(V[:,1].max() for V in rieles)
 q=[bm.verts.new(v) for v in((x0,y0,zt),(x1,y0,zt),(x1,y1,zt),(x0,y1,zt))]
 bm.faces.new(q);bm.faces.new([bm.verts.new(v.co) for v in reversed(q)])
objeto('bu_lejos_chapa',bm)

# Molduras lejanas: manillar, potencia, tija y sillín.
bm=bmesh.new()
sillin=max([p for p in bpy.data.objects if p.name.startswith('bu_sillin')],key=lambda p:len(p.data.polygons))
S=vertices(sillin);s0,s1=S.min(0),S.max(0)
caja=[bm.verts.new((x,y,z)) for x in(s0[0],s1[0]) for y in(s0[1],s1[1]) for z in(s0[2]+.03,s1[2])]
for f in((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)):bm.faces.new([caja[i] for i in f])
metales=[(p,vertices(p)) for p in bpy.data.objects if p.name.startswith('bu_metal')]
manillar=max(metales,key=lambda pv:np.ptp(pv[1][:,1]))[1]
izq=manillar[manillar[:,1]<manillar[:,1].min()+.02].mean(0);der=manillar[manillar[:,1]>manillar[:,1].max()-.02].mean(0)
medio=manillar[np.abs(manillar[:,1]-yc)<.03].mean(0)
varilla(bm,izq,medio,.012);varilla(bm,medio,der,.012)
# Potencia y tija: del punto más alto del marco bajo el manillar y bajo el sillín.
marco=np.vstack([V for p,V,n in chapas])
def tope(x,dx,zmax):
 m=marco[(np.abs(marco[:,0]-x)<dx)&(marco[:,2]<zmax)];return m[np.argmax(m[:,2])]
ht=tope(medio[0],.08,medio[2]);varilla(bm,medio,(ht[0],yc,ht[2]),.012)
sc=((s0[0]+s1[0])/2,yc,s0[2]+.03);st=tope(sc[0],.1,sc[2]);varilla(bm,sc,(st[0],yc,st[2]),.012)
objeto('bu_lejos_moldura',bm)
