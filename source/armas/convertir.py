# Convierte la malla de un arma real al formato compacto del juego.
# Uso: blender -b --python source/armas/convertir.py -- <id>
# Lee source/armas/modelos/<id>.json (y, si existe, el ajuste
# source/armas/modelos/<id>.py). Las mallas originales viven fuera del
# repositorio, en $MALLAS (por defecto ~/bogotown-mallas).
# Escribe solo archivos de ese modelo: dist/armas/<id>.bin y
# source/armas/meta/<id>.json. Ver source/armas/README.md.
#
# Piezas, las mismas dos que usa dist/protagonista.js:
#   metal   acero, aluminio, cromo. Brilla.
#   mate    polímero, madera, goma, baquelita, correas.
# Ejes del juego: el cañón apunta a +Z, Y hacia arriba y el centro de la
# empuñadura queda en (0, -0,04, -0,025), donde el juego pone la mano.
# Mismo formato de vértice que los carros: 16 bytes, color por vértice.
import bpy,bmesh,sys,json,re,os,math
import numpy as np
from mathutils import Matrix,Euler
aqui=os.path.dirname(os.path.abspath(__file__))
clave=sys.argv[sys.argv.index('--')+1]
cfg=json.load(open(os.path.join(aqui,'modelos',clave+'.json')))
mallas=os.environ.get('MALLAS',os.path.expanduser('~/bogotown-mallas'))
salida=os.path.join(aqui,'..','..','dist','armas')
for d in(salida,os.path.join(aqui,'meta')):os.makedirs(d,exist_ok=True)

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
if os.path.exists(ajuste):exec(compile(open(ajuste).read(),ajuste,'exec'),{'bpy':bpy,'bmesh':bmesh,'np':np,'re':re,'math':math,'cfg':cfg,'activar':activar,'Matrix':Matrix})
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

# Orientación: el cañón pasa a +Z y lo de arriba a +Y, sin espejar.
def eje(t):
 v=np.zeros(3);v['XYZ'.index(t[-1])]=-1 if t[0]=='-' else 1;return v
ez,ey=eje(cfg['canon']),eje(cfg['arriba']);M=np.stack([np.cross(ey,ez),ey,ez])
def juego(P):return P@M.T
todo=np.vstack([triangulos(o)[0] for o,_,_ in utiles])
G=juego(todo);k=cfg['largo']/(G[:,2].max()-G[:,2].min())
soldar=cfg.get('soldar',0)/k
# Marco de medida: centrado a lo ancho sobre el eje del cañón, con el punto
# más bajo en y=0 y la parte de atrás en z=0. En ese marco se escriben
# "agarre" y "apoyo". El centro sale de la boca y no de la caja del arma: una
# manija de cerrojo o un selector que sobresalen de un solo lado la descentran.
punta=G[G[:,2]>G[:,2].max()-.002/k]
origen=np.array([(punta[:,0].max()+punta[:,0].min())/2,G[:,1].min(),G[:,2].min()])*k
def medida(P):return juego(P)*k-origen
mano=np.array([0,-.04,-.025])
agarre=cfg.get('agarre')
corrimiento=mano-np.array([0,agarre[0],agarre[1]]) if agarre else np.zeros(3)
def final(P):return medida(P)+corrimiento
P0=medida(todo);escala=20000

if os.environ.get('PERFIL'):
 # Silueta de lado cada centímetro, en el marco de medida: sirve para ubicar
 # la empuñadura, el guardamano y el eje del cañón.
 print('perfil (z | y mínima, y máxima, ancho) en metros, marco de medida')
 for z in np.arange(0,P0[:,2].max()+.005,.01):
  f=P0[np.abs(P0[:,2]-z)<.005]
  if len(f):print(f' z {z:5.2f} | {f[:,1].min():6.3f} {f[:,1].max():6.3f} {f[:,0].max()-f[:,0].min():6.3f}')

reg=np.dtype([('p','<i2',3),('n','i1',3),('x','i1'),('c','u1',3),('u','u1'),('v','u1'),('y','u1')])
def volcar(o,parte,op):
 P,Tr,U,Mi=triangulos(o,True)
 if not len(Tr):return None
 # Vértices que ocupan el mismo punto cuentan como uno al suavizar.
 _,primero,inv=np.unique(np.round(P*k*escala).astype(np.int64),axis=0,return_index=True,return_inverse=True)
 P=P[primero];Tr=inv.reshape(-1)[Tr]
 N=normales(P,Tr,op.get('angulo',38));P=final(P)
 Nj=juego(N.reshape(-1,3))
 n=len(Tr)*3;r=np.zeros(n,dtype=reg);esquinas=P[Tr].reshape(-1,3)
 r['p']=np.round(esquinas*escala).astype('<i2');r['n']=np.round(Nj*127).astype('i1')
 if 'color' in op:r['c']=[int(op['color'][i:i+2],16) for i in(0,2,4)]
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
 return r

piezas={}
for o,parte,op in utiles:
 if parte not in('metal','mate'):raise SystemExit('pieza desconocida: '+parte+' (solo metal, mate u omitir)')
 caras=len(triangulos(o)[1])
 # reducir es una proporción; tris, la meta de triángulos de toda la regla.
 r=op['tris']/max(caras,1) if 'tris' in op else op.get('reducir',1)
 c=copia(o);reducir(c,r)
 v=volcar(c,parte,op)
 if v is not None:piezas.setdefault(parte,[]).append(v)
 bpy.data.objects.remove(c)

F=final(todo)
if np.abs(F).max()*escala>32767:raise SystemExit('el arma no cabe en la escala: revisar "largo" y "agarre"')
# La boca es el centro de lo que llega al último milímetro: un promedio más
# amplio lo corre hacia la guía del resorte o el guardamano.
boca=F[F[:,2]>F[:,2].max()-.001]
pasa=lambda p:[round(float(p[0]+corrimiento[1]),4),round(float(p[1]+corrimiento[2]),4)]
meta={'nombre':cfg['nombre'],'credito':[cfg['autor'],cfg['licencia'],cfg['fuente']],'clase':cfg.get('clase',1),'escala':escala,
 # Punta del cañón (para el fogonazo) y, en armas largas, dónde va la otra mano.
 'boca':[round(float((boca[:,1].min()+boca[:,1].max())/2),4),round(float(F[:,2].max()),4)],'tris':0}
if 'apoyo' in cfg:meta['apoyo']=pasa(cfg['apoyo'])
if 'mira' in cfg:meta['mira']=pasa(cfg['mira'])
meta['caja']=[[round(float(x),4) for x in F.min(0)],[round(float(x),4) for x in F.max(0)]]
b=bytearray();tabla={}
for parte,trozos in piezas.items():
 u,inv=np.unique(np.concatenate(trozos),return_inverse=True)
 if len(u)>=65536:raise SystemExit(f'la pieza {parte} tiene {len(u)} vértices: bajar tris o reducir')
 while len(b)%4:b.append(0)
 tabla[parte]=[len(b),len(u),len(inv)];meta['tris']+=len(inv)//3
 b+=u.tobytes()+inv.astype('<u2').tobytes()
while len(b)%4:b.append(0)
meta['partes']=tabla
open(os.path.join(salida,clave+'.bin'),'wb').write(b)
open(os.path.join(aqui,'meta',clave+'.json'),'w').write(json.dumps(meta,separators=(',',':')))
d=P0.max(0)
print('LISTO',clave,'| triángulos',meta['tris'],'| bytes',len(b))
print(' medidas (m): largo',round(float(d[2]),3),'alto',round(float(d[1]),3),'ancho',round(float(P0[:,0].max()-P0[:,0].min()),3))
print(' agarre',agarre,'| boca',meta['boca'],'| apoyo',meta.get('apoyo'),'| caja',meta['caja'])
print(' piezas (vértices, triángulos)',{p:[v[1],v[2]//3] for p,v in tabla.items()})
if not agarre:print('AVISO: falta "agarre": el arma no queda en la mano')
tope=7000 if cfg.get('clase',1)==2 else 5000
if meta['tris']>tope:print(f'AVISO: pasa de {tope} triángulos')
