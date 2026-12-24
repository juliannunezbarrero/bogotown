# Convierte la malla de un vehículo real al formato compacto del juego.
# Uso: blender -b --python source/autos/convertir.py -- <clave>
# Lee source/autos/modelos/<clave>.json (y, si existe, el ajuste
# source/autos/modelos/<clave>.py). Las mallas originales viven fuera del
# repositorio, en $MALLAS (por defecto ~/bogotown-mallas).
# Escribe solo archivos de ese modelo: dist/autos/<clave>.bin (nivel cercano),
# source/autos/lejos/<clave>.bin y source/autos/meta/<clave>.json.
# source/autos/juntar.py arma después el índice común. Ver README.md.
#
# Piezas, las mismas que usa dist/cars.js:
#   chapa    pintura. Blanco en los vértices: el color lo pone cada carro.
#   moldura  plásticos, cromos, interior. Color fijo por vértice.
#   luna     vidrios y espejos (uv 3.5 marca espejo, como en el shader actual).
#   rin      las ruedas en su sitio. El shader las gira sobre su eje.
#   faro     luces. luz: 0 delantera, 1 freno, 2 direccional, 3 reversa.
# Nivel 0 para ver de cerca y nivel 1 para lotes lejanos, donde las luces y
# unas ruedas de pocos lados pasan a la moldura.
# Ejes del juego: -Z es el frente, Y arriba, origen en el suelo entre los ejes.
import bpy,bmesh,sys,json,re,os,math
import numpy as np
from mathutils import Matrix,Euler
aqui=os.path.dirname(os.path.abspath(__file__))
clave=sys.argv[sys.argv.index('--')+1]
cfg=json.load(open(os.path.join(aqui,'modelos',clave+'.json')))
mallas=os.environ.get('MALLAS',os.path.expanduser('~/bogotown-mallas'))
salida=os.path.join(aqui,'..','..','dist','autos')
for d in(salida,os.path.join(aqui,'lejos'),os.path.join(aqui,'meta')):os.makedirs(d,exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
ruta=os.path.join(mallas,cfg['archivo']);ext=ruta.rsplit('.',1)[-1].lower()
if ext in('glb','gltf'):bpy.ops.import_scene.gltf(filepath=ruta,merge_vertices=True)
elif ext=='fbx':bpy.ops.import_scene.fbx(filepath=ruta)
elif ext=='obj':bpy.ops.wm.obj_import(filepath=ruta)
else:raise SystemExit('formato no admitido: '+ext)
def con_caras():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
# Llevar cada malla a coordenadas de mundo y soltar la jerarquía.
giro=Euler([math.radians(x) for x in cfg.get('rotar',[0,0,0])]).to_matrix().to_4x4()
mundo=[(o,giro@o.matrix_world) for o in con_caras()]
for o,M in mundo:
 if o.data.users>1:o.data=o.data.copy()
 o.data.transform(M)
 if M.determinant()<0:o.data.flip_normals()
for o,_ in mundo:o.parent=None;o.matrix_world=Matrix.Identity(4)
bpy.context.view_layer.update()
def activar(o):
 for x in bpy.context.view_layer.objects:x.select_set(False)
 o.select_set(True);bpy.context.view_layer.objects.active=o
# Un material por objeto: las reglas se aplican a "objeto|material".
for o in con_caras():
 if len([s for s in o.material_slots if s.material])>1:
  activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
  bpy.ops.mesh.separate(type='MATERIAL');bpy.ops.object.mode_set(mode='OBJECT')
# Ajuste propio del modelo: puede borrar, partir o renombrar objetos y materiales.
ajuste=os.path.join(aqui,'modelos',clave+'.py')
if os.path.exists(ajuste):exec(compile(open(ajuste).read(),ajuste,'exec'),{'bpy':bpy,'np':np,'cfg':cfg,'activar':activar,'Matrix':Matrix})
objs=con_caras()

def srgb(c):return [round(255*(12.92*x if x<=.0031308 else 1.055*x**(1/2.4)-.055)) for x in c]
def material(o):return next((s.material for s in o.material_slots if s.material),None)
def color_material(mt):
 b=mt.node_tree.nodes.get('Principled BSDF') if mt and mt.node_tree else None
 return srgb(b.inputs['Base Color'].default_value[:3]) if b else [128,128,128]
imagenes={}
def textura(mt):
 # Imagen conectada al color base, promediada a baja resolución: el color
 # por vértice no puede guardar más detalle que ese.
 b=mt.node_tree.nodes.get('Principled BSDF') if mt and mt.node_tree else None
 if not b or not b.inputs['Base Color'].is_linked:return None
 n=b.inputs['Base Color'].links[0].from_node
 for _ in range(6):
  if n is None or n.type=='TEX_IMAGE':break
  e=[i for i in n.inputs if i.is_linked and i.type=='RGBA'];n=e[0].links[0].from_node if e else None
 if n is None or n.type!='TEX_IMAGE' or not n.image or not n.image.size[0]:return None
 im=n.image
 if im.name not in imagenes:
  w,h=im.size;px=np.empty(w*h*4,dtype=np.float32);im.pixels.foreach_get(px);px=px.reshape(h,w,4)[:,:,:3]
  k=max(1,min(w,h)//128);px=px[:h//k*k,:w//k*k].reshape(h//k,k,w//k,k,3).mean((1,3))
  imagenes[im.name]=px
 return imagenes[im.name]
def regla(o):
 mt=material(o);nombre=o.name+'|'+(mt.name if mt else '-')
 for i,(patron,parte,op) in enumerate(cfg['piezas']):
  if re.search(patron,nombre):return i
 print('SIN REGLA',nombre,len(o.data.polygons));return None
# Todos los objetos de una regla se unen en uno: así las metas de triángulos
# valen para la regla completa aunque la malla venga en cientos de trozos.
grupos={}
for o in objs:
 i=regla(o)
 if i is not None and cfg['piezas'][i][1]!='omitir':grupos.setdefault(i,[]).append(o)
utiles=[]
for i,lista in sorted(grupos.items()):
 if len(lista)>1:
  for x in bpy.context.view_layer.objects:x.select_set(False)
  for x in lista:x.select_set(True)
  bpy.context.view_layer.objects.active=lista[0];bpy.ops.object.join()
 utiles.append((lista[0],cfg['piezas'][i][1],cfg['piezas'][i][2]))

def reducir(o,r):
 if r>=1 or len(o.data.polygons)<24:return
 caras0=len(o.data.polygons)
 # "soldar" (metros, apagado por defecto) une vértices coincidentes antes de
 # reducir. Ayuda en mallas de caras sueltas (SketchUp, CAD), pero en mallas
 # limpias crea aristas que la reducción ya no puede colapsar.
 if soldar>0:
  b=bmesh.new();b.from_mesh(o.data);bmesh.ops.remove_doubles(b,verts=b.verts,dist=soldar);b.to_mesh(o.data);b.free();o.data.update()
 m=o.modifiers.new('r','DECIMATE');m.ratio=max(r,4/len(o.data.polygons));m.use_collapse_triangulate=True
 antes=len(o.data.polygons)
 activar(o);bpy.ops.object.modifier_apply(modifier='r')
 if os.environ.get('DEPURAR'):print('reducir',o.name[:30],'r',round(r,4),'caras',caras0,'soldado',antes,'final',len(o.data.polygons))
def copia(o):
 c=o.copy();c.data=o.data.copy();bpy.context.scene.collection.objects.link(c);return c
def triangulos(o,uv=False):
 me=o.data;me.calc_loop_triangles()
 P=np.empty(len(me.vertices)*3);me.vertices.foreach_get('co',P)
 Tr=np.empty(len(me.loop_triangles)*3,dtype=np.int64);me.loop_triangles.foreach_get('vertices',Tr)
 if not uv:return P.reshape(-1,3),Tr.reshape(-1,3)
 U=None;Mi=np.empty(len(me.loop_triangles),dtype=np.int64);me.loop_triangles.foreach_get('material_index',Mi)
 if me.uv_layers.active:
  L=np.empty(len(me.loop_triangles)*3,dtype=np.int64);me.loop_triangles.foreach_get('loops',L)
  todas=np.empty(len(me.loops)*2);me.uv_layers.active.data.foreach_get('uv',todas);U=todas.reshape(-1,2)[L]
 return P.reshape(-1,3),Tr.reshape(-1,3),U,Mi
def normales(P,Tr,grados):
 # En cada vértice las caras se reparten en grupos lisos: dos caras quedan en
 # el mismo grupo si no superan el ángulo, directamente o a través de otras.
 # Todo el grupo recibe la misma normal, así sus esquinas comparten vértice;
 # entre grupos queda arista viva.
 fn=np.cross(P[Tr[:,1]]-P[Tr[:,0]],P[Tr[:,2]]-P[Tr[:,0]])
 fu=fn/np.maximum(np.linalg.norm(fn,axis=1),1e-20)[:,None]
 inc=[[] for _ in range(len(P))]
 for f,t in enumerate(Tr):
  for c,v in enumerate(t):inc[v].append((f,c))
 limite=math.cos(math.radians(grados));N=np.empty((len(Tr),3,3))
 for g in inc:
  if not g:continue
  fs=[f for f,_ in g];cerca=fu[fs]@fu[fs].T>=limite;grupo=[-1]*len(g)
  for i in range(len(g)):
   if grupo[i]>=0:continue
   grupo[i]=i;pila=[i];miembros=[i]
   while pila:
    for j in np.nonzero(cerca[pila.pop()])[0]:
     if grupo[j]<0:grupo[j]=i;pila.append(j);miembros.append(j)
   n=fn[[fs[j] for j in miembros]].sum(0);l=np.linalg.norm(n)
   for j in miembros:
    f,c=g[j];N[f,c]=n/l if l>1e-20 else fu[f]
 return N

# Orientación, escala y origen comunes a todas las piezas.
todo=np.vstack([triangulos(o)[0] for o,_,_ in utiles])
eje,signo={'X':0,'Y':1}[cfg['frente'][-1]],-1 if cfg['frente'][0]=='-' else 1
espejo=-1 if cfg.get('espejar') else 1
def juego(P):
 # El frente pasa a -Z sin espejar: la derecha del carro queda en +X.
 # "espejar" cambia de lado el timón de las mallas con volante a la derecha.
 a=P[:,eje]*signo;lado=P[:,1-eje]*signo*(1 if eje==0 else -1)
 return np.stack([-lado*espejo,P[:,2],-a],1)
G=juego(todo);k=cfg['largo']/(G[:,2].max()-G[:,2].min())
soldar=cfg.get('soldar',0)/k
ruedas=[o for o,p,_ in utiles if p=='rin']
if not ruedas:raise SystemExit('ninguna regla marca las ruedas como "rin"')
R=np.vstack([juego(triangulos(o)[0]) for o in ruedas])*k
suelo=R[:,1].min();radio=(R[:,1].max()-suelo)/2
medio=(R[:,2].min()+R[:,2].max())/2
zd=(R[R[:,2]<medio,2].min()+R[R[:,2]<medio,2].max())/2
zt=(R[R[:,2]>medio,2].min()+R[R[:,2]>medio,2].max())/2
centro=np.array([(R[:,0].max()+R[:,0].min())/2,suelo,(zd+zt)/2])
via=(np.abs(R[:,0]-centro[0]).min()+np.abs(R[:,0]-centro[0]).max())/2
ancho_rueda=np.abs(R[:,0]-centro[0]).max()-np.abs(R[:,0]-centro[0]).min()
# "ruedas": 2 para motos y bicicletas: una rueda por eje, centrada.
dos=cfg.get('ruedas',4)==2
if dos:via=0.;ancho_rueda=R[:,0].max()-R[:,0].min()
zd-=centro[2];zt-=centro[2]
def final(P):return juego(P)*k-centro
P0=final(todo);alcance=np.abs(P0).max()
escala=cfg.get('escala',8000 if alcance<4.05 else 4000 if alcance<8.1 else 2000)

reg=np.dtype([('p','<i2',3),('n','i1',3),('x','i1'),('c','u1',3),('u','u1'),('v','u1'),('y','u1')])
def volcar(o,parte,op):
 P,Tr,U,Mi=triangulos(o,True)
 if not len(Tr):return None
 # Vértices que ocupan el mismo punto cuentan como uno al suavizar: muchas
 # mallas vienen en caras sueltas y sin esto cada cara queda con normal propia
 # (se ve facetada y triplica los vértices).
 _,primero,inv=np.unique(np.round(P*k*escala).astype(np.int64),axis=0,return_index=True,return_inverse=True)
 P=P[primero];Tr=inv.reshape(-1)[Tr]
 # Las normales se calculan con el giro original, que mira hacia afuera.
 N=normales(P,Tr,op.get('angulo',38))
 if espejo<0:
  # Al espejar cambia el sentido de giro de cada triángulo: se invierte el
  # orden de las esquinas, con sus normales y sus UV, para que las caras
  # sigan mirando hacia afuera.
  Tr=Tr[:,::-1];N=N[:,::-1]
  if U is not None:U=U.reshape(-1,3,2)[:,::-1].reshape(-1,2)
 P=final(P)
 Nj=juego(N.reshape(-1,3))
 n=len(Tr)*3;r=np.zeros(n,dtype=reg);esquinas=P[Tr].reshape(-1,3)
 r['p']=np.round(esquinas*escala).astype('<i2');r['n']=np.round(Nj*127).astype('i1')
 if parte=='chapa':r['c']=[255,255,255]
 elif 'color' in op:r['c']=[int(op['color'][i:i+2],16) for i in(0,2,4)]
 else:
  # Un objeto unido conserva el material de cada cara: color liso o textura.
  mi=np.repeat(Mi,3);c=np.full((n,3),128)
  for i,ranura in enumerate(o.material_slots):
   sel=mi==i
   if not ranura.material or not sel.any():continue
   tex=textura(ranura.material) if op.get('textura',True) and U is not None else None
   if tex is not None:
    h,w,_=tex.shape;u=U[sel]%1
    c[sel]=np.round(255*tex[np.minimum((u[:,1]*h).astype(int),h-1),np.minimum((u[:,0]*w).astype(int),w-1)])
   else:c[sel]=color_material(ranura.material)
  r['c']=c
 r['u']=round(op.get('uv',op.get('luz',0))*32)
 if parte=='faro':r['v']=np.where(esquinas[:,0]>0,32,0)
 return r
def llanta(x,z,rin,lados=20):
 # Llanta lisa de revolución para mallas cuya llanta original es demasiado
 # pesada o se rompe al reducirla. rin es el radio interior en proporción.
 s=1 if x>0 else -1;w=ancho_rueda/2
 perfil=[(-w,rin*radio),(-w*.97,.9*radio),(-w*.72,radio),(w*.72,radio),(w*.97,.9*radio),(w,rin*radio)]
 tri=[];nor=[]
 for i in range(lados):
  a,b=2*math.pi*i/lados,2*math.pi*(i+1)/lados
  for j in range(len(perfil)-1):
   (d0,r0),(d1,r1)=perfil[j],perfil[j+1]
   p=lambda d,r,t:(x+s*d,radio+r*math.sin(t),z+r*math.cos(t))
   # Normal del tramo del perfil: lateral en los flancos, radial en la banda.
   nx,nr=(r1-r0),-(d1-d0);l=math.hypot(nx,nr) or 1;nx,nr=-s*nx/l,-nr/l
   q=lambda t:(nx,nr*math.sin(t),nr*math.cos(t))
   cara=[(p(d0,r0,a),q(a)),(p(d1,r1,a),q(a)),(p(d1,r1,b),q(b)),(p(d0,r0,b),q(b))]
   for t in((0,1,2),(0,2,3)):tri.append([cara[i_][0] for i_ in t]);nor.append([cara[i_][1] for i_ in t])
 r=np.zeros(len(tri)*3,dtype=reg)
 r['p']=np.round(np.array(tri).reshape(-1,3)*escala).astype('<i2');r['n']=np.round(np.array(nor).reshape(-1,3)*127).astype('i1')
 r['c']=[26,26,28]
 return r
def rueda_lejana(x,z,lados=8,s=0):
 # Cilindro de pocos lados con cara exterior en dos anillos: rin y llanta.
 s=s or(1 if x>0 else -1);xe=x+s*ancho_rueda/2;xi=x-s*ancho_rueda/2
 tri=[];col=[];nor=[]
 p=lambda X,q,t:(X,radio+q*radio*math.sin(t),z+q*radio*math.cos(t))
 for i in range(lados):
  a,b=2*math.pi*i/lados,2*math.pi*(i+1)/lados
  # En dos ruedas solo el aro de la llanta: un disco macizo se lee como rueda de carro.
  for q0,q1,c in(((.76,1,(24,24,26)),) if dos else((0,.62,(150,152,154)),(.62,1,(24,24,26)))):
   cara=[p(xe,q0,a),p(xe,q1,a),p(xe,q1,b),p(xe,q0,b)]
   for t in((0,1,2),(0,2,3)):
    if q0==0 and t==(0,2,3):continue
    tri.append([cara[j] for j in t]);col.append(c);nor.append([(s,0,0)]*3)
  banda=[p(xe,1,a),p(xi,1,a),p(xi,1,b),p(xe,1,b)]
  for t in((0,1,2),(0,2,3)):
   tri.append([banda[j] for j in t]);col.append((24,24,26))
   nor.append([(0,math.sin(a if j in(0,1) else b),math.cos(a if j in(0,1) else b)) for j in t])
 r=np.zeros(len(tri)*3,dtype=reg)
 r['p']=np.round(np.array(tri).reshape(-1,3)*escala).astype('<i2');r['n']=np.round(np.array(nor).reshape(-1,3)*127).astype('i1')
 r['c']=np.repeat(np.array(col),3,axis=0)
 return r

niveles=[{},{}]
for o,parte,op in utiles:
 caras=len(triangulos(o)[1])
 for nivel in(0,1):
  # reducir/lejos son proporciones; tris/trisLejos, metas de triángulos para
  # toda la regla (las cuatro ruedas juntas, por ejemplo).
  if nivel:r=op['trisLejos']/max(caras,1) if 'trisLejos' in op else op.get('lejos',.1)
  else:r=op['tris']/max(caras,1) if 'tris' in op else op.get('reducir',1)
  if r<=0:continue
  c=copia(o);reducir(c,r)
  v=volcar(c,parte,op)
  if v is not None:niveles[nivel].setdefault(parte if nivel==0 or parte in('chapa','luna') else 'moldura',[]).append(v)
  bpy.data.objects.remove(c)
for lado in(-1,1):
 for z in(zd,zt):
  # En dos ruedas las dos pasadas dan las dos caras de la misma rueda.
  x=lado*via
  niveles[1].setdefault('moldura',[]).append(rueda_lejana(x,z,6,lado) if dos else rueda_lejana(x,z))
  if 'llantas' in cfg and not(dos and lado>0):niveles[0].setdefault('rin',[]).append(llanta(x,z,cfg['llantas']))

# Placas: el centro se pega a la carrocería en el eje, delante y detrás.
placas=[]
for y,lado in cfg.get('placas',[]):
 franja=P0[(np.abs(P0[:,0])<.2)&(np.abs(P0[:,1]-y)<.09)]
 z=(franja[:,2].max() if lado>0 else franja[:,2].min())+lado*.006
 # La placa de moto mide 23,5 × 10,5 cm.
 placas.append([0,y,round(float(z),4),*((.235,.105) if dos else(.335,.165)),0 if lado>0 else round(math.pi,5)])
if os.environ.get('PERFIL'):
 # Perfil del frente y de la cola en el eje, para escoger la altura de las placas.
 for lado in(-1,1):
  print('perfil','trasero' if lado>0 else 'delantero',[(round(float(y),2),round(float((P0[(np.abs(P0[:,0])<.2)&(np.abs(P0[:,1]-y)<.03)][:,2]*lado).max()),3)) for y in np.arange(.25,1.3,.05) if len(P0[(np.abs(P0[:,0])<.2)&(np.abs(P0[:,1]-y)<.03)])])
meta={'nombre':cfg['nombre'],'credito':[cfg['autor'],cfg['licencia'],cfg['fuente']],'familia':cfg.get('familia',0),'estilo':cfg.get('estilo','sedan'),
 'escala':escala,'ejes':[round(float(x),4) for x in(via,radio,zd,zt)],'anchoRueda':round(float(ancho_rueda),4),'placas':placas,
 'conductor':cfg.get('conductor',[0,0,0]),'tris':[]}
if dos:meta['ruedas']=2;meta['montura']=cfg.get('montura',{})
# Buses: puesto del conductor, rutero y zonas planas para los letreros.
if 'bus' in cfg:meta['bus']=cfg['bus']
meta['caja']=[[round(float(x),3) for x in P0.min(0)],[round(float(x),3) for x in P0.max(0)]]
def empacar(nivel):
 b=bytearray();tabla={};total=0
 for parte,trozos in nivel.items():
  u,inv=np.unique(np.concatenate(trozos),return_inverse=True)
  if len(u)>=65536:raise SystemExit(f'la pieza {parte} tiene {len(u)} vértices: bajar tris o reducir')
  while len(b)%4:b.append(0)
  tabla[parte]=[len(b),len(u),len(inv)];total+=len(inv)//3
  b+=u.tobytes()+inv.astype('<u2').tobytes()
 while len(b)%4:b.append(0)
 meta['tris'].append(total);return b,tabla
cerca,meta['cerca']=empacar(niveles[0])
lejos,meta['lejos']=empacar(niveles[1])
open(os.path.join(salida,clave+'.bin'),'wb').write(cerca)
open(os.path.join(aqui,'lejos',clave+'.bin'),'wb').write(lejos)
open(os.path.join(aqui,'meta',clave+'.json'),'w').write(json.dumps(meta,separators=(',',':')))
d=meta['caja']
print('LISTO',clave,'| triángulos cerca/lejos',meta['tris'],'| bytes cerca',len(cerca),'lejos',len(lejos))
print(' medidas (m): largo',round(d[1][2]-d[0][2],3),'ancho',round(d[1][0]-d[0][0],3),'alto',round(d[1][1],3),'| batalla',round(float(zt-zd),3),'| media vía',meta['ejes'][0],'radio de rueda',meta['ejes'][1],'| escala',escala)
print(' placas',placas)
for n in('cerca','lejos'):print(' ',n,'(vértices, triángulos)',{p:[v[1],v[2]//3] for p,v in meta[n].items()})
tope=(18000,2000) if 'bus' in cfg else(14000,1500)
if meta['tris'][0]>tope[0]:print('AVISO: el nivel cercano pasa de',tope[0],'triángulos')
if meta['tris'][1]>tope[1]:print('AVISO: el nivel lejano pasa de',tope[1],'triángulos')
if 'chapa' not in meta['cerca']:print('AVISO: no hay pieza de pintura (chapa): el carro no podrá cambiar de color')
