# Ajuste del Chevrolet Spark GT (M300). La malla es de Blockbench: 2.683 cubos
# con un solo material y una textura de colores planos. Aquí se arma lo que el
# conversor necesita:
#  1. Cada cubo toma la etiqueta de su grupo en el GLB (ruedas, faros, sillas...).
#     Los grupos de luces "encendidas" (caras transparentes) se borran.
#  2. Cada cara toma un material según el color de la textura en su centro
#     (pintura, gris, ámbar, rojo, oscuro, negro, pizarra, cian). Las caras
#     transparentes se borran.
#  3. Se borran las caras que no se ven desde ningún lado (rayos al exterior).
#  4. La malla no trae vidrios: se genera uno con la envolvente convexa de la
#     cabina por encima de la línea de cintura, metido 0,7 cm hacia adentro.
#  5. El ancho se corrige a la ficha (la malla sale 6 % más ancha).
import json,struct,re,os,math,bmesh
from mathutils import Vector
from mathutils.bvhtree import BVHTree
ruta=os.path.join(os.environ.get('MALLAS',os.path.expanduser('~/bogotown-mallas')),cfg['archivo'])
datos=open(ruta,'rb').read();n=struct.unpack('<I',datos[12:16])[0];gl=json.loads(datos[20:20+n])
def etiqueta(nombre,actual):
 b=re.sub(r'_\d+$','',nombre)
 if re.search(r'_on\d*$',b):return 'fuera'
 if b in('rightwheel','leftwheel'):return 'rueda'
 if b in('right_light_off','left_light_off'):return 'farodel'
 if b=='back_light_off':return 'farotras'
 if b=='inside_light_off':return 'luzint'
 if b=='steering_wheel':return 'timon'
 if 'seat' in b:return 'silla'
 if 'mirror' in b:return 'espejo'
 if 'logo' in b or b.startswith('chevrolet'):return 'logo'
 if b in('inside','Bag1'):return 'interior'
 return actual
grupo={}
def recorrer(i,lab):
 nd=gl['nodes'][i];lab=etiqueta(nd.get('name',''),lab)
 if 'mesh' in nd:grupo[nd['name']]=lab
 for k in nd.get('children',[]):recorrer(k,lab)
for r in gl['scenes'][0]['nodes']:recorrer(r,'carroceria')
mallas=[o for o in bpy.data.objects if o.type=='MESH']
for o in mallas:
 if grupo.get(o.name,'carroceria')=='fuera':bpy.data.objects.remove(o)
por={}
for o in [o for o in bpy.data.objects if o.type=='MESH']:por.setdefault(grupo.get(o.name,'carroceria'),[]).append(o)
unidos={}
for lab,lista in por.items():
 for x in bpy.context.view_layer.objects:x.select_set(False)
 for x in lista:x.select_set(True)
 bpy.context.view_layer.objects.active=lista[0];bpy.ops.object.join()
 lista[0].name=lab;unidos[lab]=lista[0]
# Paleta de la textura (sRGB) y materiales de color liso.
paleta={'pintura':(147,166,110),'gris':(190,186,183),'ambar':(229,193,97),'rojo':(159,37,34),'oscuro':(52,59,67),
 'negro':(20,21,25),'pizarra':(90,100,111),'cian':(170,255,255)}
claves=list(paleta);P=np.array([paleta[c] for c in claves],float)
def lineal(x):x/=255;return x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4
mats={}
for c in claves+['vidrio']:
 m=bpy.data.materials.new(c);m.use_nodes=True
 col=paleta.get(c,(39,57,70));m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=[lineal(v) for v in col]+[1];mats[c]=m
img=bpy.data.images[0];w,h=img.size;px=np.empty(w*h*4,np.float32);img.pixels.foreach_get(px);px=px.reshape(h,w,4)
for lab,o in unidos.items():
 me=o.data;nl=len(me.loops);uv=np.empty(nl*2);me.uv_layers.active.data.foreach_get('uv',uv);uv=uv.reshape(-1,2)
 ini=np.empty(len(me.polygons),np.int64);me.polygons.foreach_get('loop_start',ini);tot=np.empty(len(me.polygons),np.int64);me.polygons.foreach_get('loop_total',tot)
 cen=np.add.reduceat(uv,ini)/tot[:,None]
 # Las UV se salen un poco de [0,1] en los bordes del atlas: se recortan, no se envuelven.
 xs=np.clip((cen[:,0]*w).astype(int),0,w-1);ys=np.clip((cen[:,1]*h).astype(int),0,h-1);c=px[ys,xs]
 cls=np.argmin(((c[:,None,:3]*255-P[None])**2).sum(2),1);transp=c[:,3]<.5
 o.data.materials.clear()
 for k in claves:o.data.materials.append(mats[k])
 me.polygons.foreach_set('material_index',cls.astype(np.int32))
 bm=bmesh.new();bm.from_mesh(me);bm.faces.ensure_lookup_table()
 bmesh.ops.delete(bm,geom=[bm.faces[i] for i in np.nonzero(transp)[0]],context='FACES');bm.to_mesh(me);bm.free()
# Antena del techo: un mástil de 30 cm que inflaría la caja del carro.
me=unidos['carroceria'].data
mastil=[p.index for p in me.polygons if max(me.vertices[i].co.z for i in p.vertices)>cfg.get('antena',7.0) and all(abs(me.vertices[i].co.x)<.2 for i in p.vertices)]
bm=bmesh.new();bm.from_mesh(me);bm.faces.ensure_lookup_table()
bmesh.ops.delete(bm,geom=[bm.faces[i] for i in mastil],context='FACES');bm.to_mesh(me);bm.free()
# Caras que no se ven: ningún rayo desde la cara llega al exterior.
objs=list(unidos.values())
V=[];F=[];base=0
for o in objs:
 V+= [v.co.copy() for v in o.data.vertices];F+= [[base+i for i in p.vertices] for p in o.data.polygons];base+=len(o.data.vertices)
arbol=BVHTree.FromPolygons(V,F)
m=96;D=np.array([(math.sqrt(1-(1-2*(i+.5)/m)**2)*math.cos(i*2.399963),math.sqrt(1-(1-2*(i+.5)/m)**2)*math.sin(i*2.399963),1-2*(i+.5)/m) for i in range(m)])
dirs=[Vector(d) for d in D]
borradas=0
for o in objs:
 me=o.data;ocultas=[]
 for p in me.polygons:
  nrm=p.normal;ve=False
  # Varios puntos de la cara: un cubo vecino puede tapar el centro y no el resto.
  # Primero los rayos más cercanos a la normal: las caras visibles salen pronto.
  pd=D@np.array(nrm);orden=[j for j in np.argsort(-pd) if pd[j]>=.08]
  puntos=[p.center]+[p.center.lerp(me.vertices[i].co,.85) for i in p.vertices]
  for q in puntos:
   org=q+nrm*.004
   for j in orden:
    if arbol.ray_cast(org,dirs[j])[0] is None:ve=True;break
   if ve:break
  if not ve:ocultas.append(p.index)
 bm=bmesh.new();bm.from_mesh(me);bm.faces.ensure_lookup_table()
 bmesh.ops.delete(bm,geom=[bm.faces[i] for i in ocultas],context='FACES');bm.to_mesh(me);bm.free();borradas+=len(ocultas)
print('sparkgt: caras ocultas borradas',borradas)
# Vidrio: envolvente convexa de la cabina sobre la cintura.
car=unidos['carroceria'];me=car.data
cint=cfg.get('cintura',4.75)
idx_ok={claves.index(c) for c in('pintura','oscuro','negro')}
techo=max(me.vertices[i].co.z for p in me.polygons if p.material_index==claves.index('pintura') for i in p.vertices)
pts=set()
for p in me.polygons:
 if p.material_index in idx_ok:
  for i in p.vertices:
   v=me.vertices[i].co
   if cint<v.z<=techo+1e-4:pts.add(tuple(round(x,5) for x in v))
bm=bmesh.new()
for q in pts:bm.verts.new(q)
res=bmesh.ops.convex_hull(bm,input=bm.verts)
bmesh.ops.delete(bm,geom=list({v for v in res['geom_interior']+res['geom_unused'] if isinstance(v,bmesh.types.BMVert) and v.is_valid}),context='VERTS')
bm.faces.ensure_lookup_table();bm.normal_update()
bmesh.ops.delete(bm,geom=[f for f in bm.faces if abs(f.normal.z)>.9],context='FACES')
bm.normal_update()
for v in bm.verts:v.co-=v.normal*cfg.get('hundir',.03)
vid=bpy.data.meshes.new('luna');bm.to_mesh(vid);bm.free()
ov=bpy.data.objects.new('luna',vid);bpy.context.scene.collection.objects.link(ov);vid.materials.append(mats['vidrio'])
# Nivel lejano: reducir miles de cubos sueltos los rompe, así que se arman
# envolventes convexas por tramos (sin los arcos de rueda), un techo y los
# grupos de luces. Estos objetos "lejos*" solo van al nivel lejano.
def envolvente(puntos,nombre,mat):
 if len(puntos)<8:return
 bm=bmesh.new()
 for q in {tuple(round(x,4) for x in p) for p in puntos}:bm.verts.new(q)
 res=bmesh.ops.convex_hull(bm,input=bm.verts)
 bmesh.ops.delete(bm,geom=list({v for v in res['geom_interior']+res['geom_unused'] if isinstance(v,bmesh.types.BMVert) and v.is_valid}),context='VERTS')
 me_=bpy.data.meshes.new(nombre);bm.to_mesh(me_);bm.free()
 ob=bpy.data.objects.new(nombre,me_);bpy.context.scene.collection.objects.link(ob);me_.materials.append(mats[mat])
ruedas=np.array([tuple(v.co) for v in unidos['rueda'].data.vertices]);ymed=ruedas[:,1].mean()
arriba=ruedas[:,2].max()+.05
fr=ruedas[ruedas[:,1]>ymed];tr=ruedas[ruedas[:,1]<ymed]
yf0,yf1=fr[:,1].min()-.1,fr[:,1].max()+.1;yr0,yr1=tr[:,1].min()-.1,tr[:,1].max()+.1
cuerpo=np.array([tuple(v.co) for v in car.data.vertices]);bajo=cuerpo[cuerpo[:,2]<=cint+.1]
for nom,(y0,y1,z0) in {'A':(yf1,1e9,-1e9),'B':(yf0,yf1,arriba),'C':(yr1,yf0,-1e9),'D':(yr0,yr1,arriba),'E':(-1e9,yr0,-1e9)}.items():
 s=bajo[(bajo[:,1]>=y0-.05)&(bajo[:,1]<=y1+.05)&(bajo[:,2]>=z0)];envolvente(s,'lejos'+nom,'pintura')
pint=np.array([tuple(car.data.vertices[i].co) for p in car.data.polygons if p.material_index==claves.index('pintura') for i in p.vertices])
envolvente(pint[pint[:,2]>cfg.get('techo_ventana',5.95)],'lejosT','pintura')
for lab,cl in(('farodel','gris'),('farotras','rojo')):
 o=unidos[lab];V_=np.array([tuple(v.co) for v in o.data.vertices])
 for lado in(-1,1):envolvente(V_[V_[:,0]*lado>0],'lejosL'+lab,cl)
# Ancho a la ficha.
todo=[o for o in bpy.data.objects if o.type=='MESH']
ys=[v.co.y for o in todo for v in o.data.vertices]
k=cfg['largo']/(max(ys)-min(ys))
xs=[v.co.x for p in car.data.polygons if p.material_index==claves.index('pintura') for v in (car.data.vertices[i] for i in p.vertices)]
fx=cfg['ancho']/(k*(max(xs)-min(xs)))
print('sparkgt: ancho de la malla',round(k*(max(xs)-min(xs)),3),'factor',round(fx,4))
# Alto a la ficha: la malla sale ~6 % más alta. Se comprime solo lo que está
# por encima de las ruedas, para no ovalar las llantas.
rz=[v.co.z for v in unidos['rueda'].data.vertices];suelo=min(rz);zc=max(rz)+.05
tope=max(v.co.z for o in todo for v in o.data.vertices)
fz=(cfg['alto']/k+suelo-zc)/(tope-zc)
print('sparkgt: alto de la malla',round(k*(tope-suelo),3),'factor sobre las ruedas',round(fz,4))
for o in todo:
 comprimir=not o.name.startswith('rueda')
 for v in o.data.vertices:
  v.co.x*=fx
  if comprimir and v.co.z>zc:v.co.z=zc+(v.co.z-zc)*fz
 o.data.update()
# Placas: el conversor las pega al vértice más saliente en el eje, pero el
# portón y el bómper son cubos grandes sin vértices cerca del centro. Se agrega
# un vértice suelto (sin caras, no se dibuja) donde un rayo toca la carrocería.
car=unidos['carroceria'];me=car.data
arbol=BVHTree.FromPolygons([v.co for v in me.vertices],[list(p.vertices) for p in me.polygons])
ys=[v.co.y for o in todo for v in o.data.vertices];largo_m=max(ys)-min(ys)
for alto_placa,lado in cfg['placas']:
 z=suelo+alto_placa/k;y0=(max(ys)+1) if lado<0 else (min(ys)-1)
 hit=arbol.ray_cast(Vector((0,y0,z)),Vector((0,-1 if lado<0 else 1,0)))[0]
 if hit is not None:me.vertices.add(1);me.vertices[-1].co=hit
 else:print('sparkgt: sin superficie para la placa',alto_placa,lado)
me.update()
# Un material por objeto, como espera el conversor.
for o in list(unidos.values()):
 if not len(o.data.polygons):bpy.data.objects.remove(o);continue
 activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
 bpy.ops.mesh.separate(type='MATERIAL');bpy.ops.object.mode_set(mode='OBJECT')
for o in [o for o in bpy.data.objects if o.type=='MESH']:
 usados={p.material_index for p in o.data.polygons}
 if len(o.data.materials)>1 and len(usados)==1:
  mt=o.data.materials[usados.pop()];o.data.materials.clear();o.data.materials.append(mt)
  o.data.polygons.foreach_set('material_index',[0]*len(o.data.polygons))
