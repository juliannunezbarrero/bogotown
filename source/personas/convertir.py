# Convierte una persona realista (malla con esqueleto propio y texturas de
# color) al formato de dist/calle/<clave>.bin: el mismo GLB de 17 huesos y
# clips Idle y Walk que ya usa el juego, con una sola textura.
# Uso: blender -b --python source/personas/convertir.py -- <clave>
# Lee source/personas/modelos/<clave>.json. Las mallas originales viven fuera
# del repositorio, en $MALLAS (por defecto ~/bogotown-personas-mallas).
#
# Pasos: lleva brazos y piernas a la pose de reposo del esqueleto del juego,
# hornea esa pose en la malla, pone cada hueso del juego en la articulación de
# la persona nueva, suma los pesos de los huesos de origen en los 17 del juego,
# une las texturas en un atlas y copia sin tocar las animaciones del modelo
# base (solo se corre la traslación de la cadera).
import bpy,sys,os,json,struct,gzip,re,subprocess,math
import numpy as np
from mathutils import Vector,Matrix
aqui=os.path.dirname(os.path.abspath(__file__))
clave=sys.argv[sys.argv.index('--')+1]
cfg=json.load(open(os.path.join(aqui,'modelos',clave+'.json')))
mallas=os.environ.get('MALLAS',os.path.expanduser('~/bogotown-personas-mallas'))
salida=os.path.join(aqui,'..','..','dist','calle')
trabajo=os.path.join(mallas,'trabajo');os.makedirs(trabajo,exist_ok=True)

# --- Modelo base: esqueleto y clips del juego -------------------------------
def leer_glb(ruta):
 d=open(ruta,'rb').read()
 if d[:2]==b'\x1f\x8b':d=gzip.decompress(d)
 n=struct.unpack('<I',d[12:16])[0];j=json.loads(d[20:20+n])
 return j,d[28+n:28+n+struct.unpack('<I',d[20+n:24+n])[0]]
base,base_bin=leer_glb(os.path.join(mallas,'actual',cfg.get('base','casual-man')+'.glb'))
HUESOS=[base['nodes'][i]['name'] for i in base['skins'][0]['joints']]
padre={}
for i,n in enumerate(base['nodes']):
 for h in n.get('children',[]):padre[base['nodes'][h]['name']]=n['name']
reposo={n['name']:np.array(n.get('translation',[0,0,0]),float) for n in base['nodes'] if n.get('name') in HUESOS}
def a_blender(v):return Vector((v[0],-v[2],v[1]))
def a_gltf(v):return np.array([v[0],v[2],-v[1]])

# --- Persona de origen ------------------------------------------------------
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=os.path.join(mallas,cfg['fbx']),use_anim=False)
arm=next(o for o in bpy.data.objects if o.type=='ARMATURE')
cuerpos=[o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
if len(cuerpos)>1:
 for o in bpy.context.view_layer.objects:o.select_set(o in cuerpos)
 bpy.context.view_layer.objects.active=cuerpos[0];bpy.ops.object.join()
obj=cuerpos[0]
# Correspondencia de huesos de origen (Biped de 3ds Max) con los del juego.
def destino(nombre):
 m=re.search(r'Bip0\d ([LR])',nombre);lado='_'+m.group(1) if m else ''
 n=nombre.replace(' ','')
 for clave_,hueso in(('Finger','Hand'),('Hand','Hand'),('Fore','LowerArm'),('UpperArm','UpperArm'),('UpArm','UpperArm'),
   ('Toe','Foot'),('Foot','Foot'),('Calf','LowerLeg'),('Thigh','UpperLeg')):
  if clave_ in n and lado:return hueso+lado
 if 'Clavicle' in n or 'Spine1' in n or 'Spine2' in n or 'Spine3' in n:return 'Chest'
 if 'Spine' in n:return 'Spine'
 if 'Pelvis' in n or re.fullmatch(r'Bip0\d',n):return 'Hips'
 if 'Neck' in n:return 'Neck'
 return 'Head'
origen={'Hips':'Bip01 Pelvis','Spine':'Bip01 Spine','Chest':'Bip01 Spine1','Neck':'Bip01 Neck','Head':'Bip01 Head'}
for l in 'LR':
 origen.update({'UpperArm_'+l:f'Bip01 {l} UpperArm','LowerArm_'+l:f'Bip01 {l} Forearm','Hand_'+l:f'Bip01 {l} Hand',
  'UpperLeg_'+l:f'Bip01 {l} Thigh','LowerLeg_'+l:f'Bip01 {l} Calf','Foot_'+l:f'Bip01 {l} Foot'})
# Los niños de la biblioteca traen el mismo esqueleto con prefijo Bip02.
prefijo=next((b.name[:5] for b in arm.data.bones if re.match(r'Bip0\d',b.name)),'Bip01')
origen={h:n.replace('Bip01',prefijo) for h,n in origen.items()}
origen.update(cfg.get('huesos',{}))

# Brazos y piernas a la dirección que tienen en reposo en el esqueleto del
# juego: así los giros de los clips producen la misma pose en la malla nueva.
bpy.context.view_layer.objects.active=arm
def punta(h):return arm.matrix_world@arm.pose.bones[origen[h]].head
for hueso,hijo in(('UpperArm','LowerArm'),('LowerArm','Hand'),('UpperLeg','LowerLeg'),('LowerLeg','Foot')):
 for l in 'LR':
  pb=arm.pose.bones[origen[hueso+'_'+l]];p=punta(hueso+'_'+l)
  q=(punta(hijo+'_'+l)-p).rotation_difference(a_blender(reposo[hijo+'_'+l]))
  M=Matrix.Translation(p)@q.to_matrix().to_4x4()@Matrix.Translation(-p)
  pb.matrix=arm.matrix_world.inverted()@M@arm.matrix_world@pb.matrix
  bpy.context.view_layer.update()
articulacion={h:np.array(punta(h)) for h in HUESOS}
dg=bpy.context.evaluated_depsgraph_get()
me=bpy.data.meshes.new_from_object(obj.evaluated_get(dg))
me.calc_loop_triangles()
nv=len(me.vertices)
P=np.empty(nv*3);me.vertices.foreach_get('co',P);P=P.reshape(-1,3)
Mw=np.array(obj.matrix_world);P=P@Mw[:3,:3].T+Mw[:3,3]

# Altura pedida, pies en el suelo y cadera sobre el eje.
alto=P[:,2].max()-P[:,2].min();k=cfg.get('altura',alto)/alto
centro=np.array([articulacion['Hips'][0],articulacion['Hips'][1],P[:,2].min()])
P=(P-centro)*k
articulacion={h:(v-centro)*k for h,v in articulacion.items()}

# Pesos: cada grupo de la malla de origen se suma en su hueso del juego.
W=np.zeros((nv,len(HUESOS)))
grupo={g.index:HUESOS.index(destino(g.name)) for g in obj.vertex_groups}
sin=sorted({g.name for g in obj.vertex_groups if destino(g.name)=='Head' and not re.search('Head|Ponytail|Jaw|Eye|Lip|Cheek|Brow|Nose|Tongue|Teeth|Lid|Chin|Nostril|Mouth|Ear|Temple|Forehead',g.name,re.I)})
if sin:print('AVISO: huesos sin regla enviados a Head:',sin)
for v in obj.data.vertices:
 for g in v.groups:W[v.index,grupo[g.group]]+=g.weight
orden=np.argsort(-W,axis=1)[:,:4];peso=np.take_along_axis(W,orden,axis=1)
peso/=np.maximum(peso.sum(1,keepdims=True),1e-9);orden[peso<=0]=0

# --- Atlas horneado ---------------------------------------------------------
# Las islas de coordenadas de textura de todos los materiales se reacomodan en
# un solo cuadro, sin el espacio vacío de las texturas de origen, y la cara y
# el pelo reciben más densidad de píxeles que el cuerpo. Las islas que se
# superponen (mitades en espejo) siguen compartiendo el mismo espacio.
lado=cfg.get('atlas',1024)
mats=[m.name for m in me.materials];quitar=set(cfg.get('quitar',[]))
def zona(nombre):
 # "zonas" en la configuración fija a mano el tipo de un material:
 # {"material": "cuerpo"|"cabeza"|"pelo"}.
 if nombre in cfg.get('zonas',{}):return cfg['zonas'][nombre]
 n=nombre.lower()
 return 'pelo' if 'opacity' in n or 'hair' in n else 'cabeza' if 'head' in n else 'cuerpo'
tipos=[zona(n) for n in mats]
densidad={'cuerpo':1,'cabeza':1.15,'pelo':.7,**cfg.get('densidad',{})}
carpeta=os.path.dirname(os.path.join(mallas,cfg['fbx']))
original=me.uv_layers.active.name;nl=len(me.loops)
uv0=np.empty(nl*2);me.uv_layers[original].data.foreach_get('uv',uv0);uv0=uv0.reshape(-1,2)
if uv0.min()<-.002 or uv0.max()>1.002:print('AVISO: hay coordenadas de textura fuera de 0..1; revisar que la textura no quede corrida')
mp=np.empty(len(me.polygons),np.int64);me.polygons.foreach_get('material_index',mp)
ini=np.empty(len(me.polygons),np.int64);me.polygons.foreach_get('loop_start',ini)
tot=np.empty(len(me.polygons),np.int64);me.polygons.foreach_get('loop_total',tot)
ml=np.empty(nl,np.int64)
for a,n,m in zip(ini,tot,mp):ml[a:a+n]=m
factor=np.array([0 if mats[m] in quitar else densidad[tipos[m]] for m in range(len(mats))],float)
uv1=uv0*factor[ml][:,None];uv1[:,0]+=4*ml   # cada material en su propio cuadro antes de empacar
me.uv_layers.new(name='atlas').data.foreach_set('uv',uv1.ravel());me.uv_layers.active=me.uv_layers['atlas']
horno=bpy.data.objects.new('horno',me);bpy.context.scene.collection.objects.link(horno)
for o in bpy.context.view_layer.objects:o.select_set(o is horno)
bpy.context.view_layer.objects.active=horno
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.select_all(action='SELECT')
bpy.ops.uv.pack_islands(rotate=False,scale=True,merge_overlap=True,margin_method='FRACTION',margin=cfg.get('margen',.004),shape_method='CONCAVE')
bpy.ops.object.mode_set(mode='OBJECT')
uvs=np.empty(nl*2);me.uv_layers['atlas'].data.foreach_get('uv',uvs);uvs=uvs.reshape(-1,2)
vivo_l=factor[ml]>0;uvs-=np.floor(uvs[vivo_l].min(0)+1e-6)
if uvs[vivo_l].min()<-.001 or uvs[vivo_l].max()>1.001:raise SystemExit('el empaque del atlas se salió del cuadro')
me.uv_layers['atlas'].data.foreach_set('uv',uvs.ravel())
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.cycles.samples=1
sc.render.bake.margin=cfg.get('sangrado',8);sc.render.bake.use_clear=True;sc.render.bake.target='IMAGE_TEXTURES'
color=bpy.data.images.new('color',lado,lado,alpha=False)
alfa=bpy.data.images.new('alfa',lado,lado,alpha=False);alfa.colorspace_settings.name='Non-Color'
nodos={};medio_pelo=None
for i,mat in enumerate(me.materials):
 mat.use_nodes=True;nt=mat.node_tree;nt.nodes.clear()
 sal=nt.nodes.new('ShaderNodeOutputMaterial');emi=nt.nodes.new('ShaderNodeEmission');nt.links.new(emi.outputs[0],sal.inputs[0])
 tex=None
 if mats[i] not in quitar:
  archivo=cfg.get('texturas',{}).get(mats[i]) or next((os.path.join(r,f) for r,_,fs in os.walk(os.path.dirname(carpeta)) for f in fs if f.lower().startswith(mats[i].lower()+'_color')),None)
  if not archivo:raise SystemExit('sin textura de color para '+mats[i])
  im=bpy.data.images.load(archivo if os.path.isabs(archivo) else os.path.join(mallas,archivo))
  tex=nt.nodes.new('ShaderNodeTexImage');tex.image=im
  uvn=nt.nodes.new('ShaderNodeUVMap');uvn.uv_map=original;nt.links.new(uvn.outputs[0],tex.inputs[0])
  if tipos[i]=='pelo':
   px=np.empty(im.size[0]*im.size[1]*4,np.float32);im.pixels.foreach_get(px);px=px.reshape(-1,4);ok=px[:,3]>.5
   if ok.any():medio_pelo=px[ok,:3].mean(0)
 dst=nt.nodes.new('ShaderNodeTexImage');nt.nodes.active=dst;dst.select=True
 nodos[i]=(nt,emi,dst,tex)
def hornear(imagen,transparencia):
 for i,(nt,emi,dst,tex) in nodos.items():
  dst.image=imagen
  for l in list(emi.inputs[0].links):nt.links.remove(l)
  if tex is None:emi.inputs[0].default_value=(0,0,0,1)
  elif not transparencia:nt.links.new(tex.outputs['Color'],emi.inputs[0])
  elif tipos[i]=='pelo':nt.links.new(tex.outputs['Alpha'],emi.inputs[0])
  else:emi.inputs[0].default_value=(1,1,1,1)
 bpy.ops.object.bake(type='EMIT')
 px=np.empty(lado*lado*4,np.float32);imagen.pixels.foreach_get(px);return px.reshape(lado,lado,4)
atlas=hornear(color,False).copy();atlas[...,3]=hornear(alfa,True)[...,0]
# El color del pelo se extiende bajo la parte transparente para que el
# filtrado no deje bordes negros.
if medio_pelo is not None:atlas[atlas[...,3]<.3,:3]=medio_pelo
# Ojos: la biblioteca de origen trae casi todos los iris grises, azules o
# verdes. Por omisión se pasan a café conservando el dibujo del iris. La
# configuración puede pedir "ojos": "miel" (café claro), "oscuro" o
# "original" (se dejan como vienen).
if cfg.get('ojos','cafe')!='original':
 # El iris se ubica por geometría y no por color (un iris gris claro se
 # confunde con el blanco del ojo): es el disco alrededor del punto más
 # adelantado de cada globo, con radio de 0,19 veces el ancho del globo.
 lv=np.empty(nl,np.int64);me.loops.foreach_get('vertex_index',lv)
 ojo_de=np.full(nv,-1);polos=[]
 for g in obj.vertex_groups:
  if not re.search('Eye(?!brow|lid|blink)',g.name,re.I):continue
  vs=np.array([vt.index for vt in obj.data.vertices if any(x.group==g.index and x.weight>.9 for x in vt.groups)],int)
  if len(vs)<8:continue
  ojo_de[vs]=len(polos);polos.append((P[vs[np.argmin(P[vs,1])]],.19*(P[vs,0].max()-P[vs,0].min())))   # el frente es -Y
 mascara=np.zeros((lado,lado),bool);me.calc_loop_triangles()
 for t in me.loop_triangles:
  tv_=[lv[k] for k in t.loops];e=ojo_de[tv_[0]]
  if e<0 or ojo_de[tv_[1]]!=e or ojo_de[tv_[2]]!=e or not vivo_l[t.loops[0]]:continue
  q=uvs[list(t.loops)]*lado;x0,y0=np.floor(q.min(0)).astype(int);x1,y1=np.ceil(q.max(0)).astype(int)+1
  x0,y0,x1,y1=max(x0,0),max(y0,0),min(x1,lado),min(y1,lado)
  if x1<=x0 or y1<=y0:continue
  X,Y=np.meshgrid(np.arange(x0,x1)+.5,np.arange(y0,y1)+.5)
  d=(q[1,1]-q[2,1])*(q[0,0]-q[2,0])+(q[2,0]-q[1,0])*(q[0,1]-q[2,1])
  if abs(d)<1e-9:continue
  a=((q[1,1]-q[2,1])*(X-q[2,0])+(q[2,0]-q[1,0])*(Y-q[2,1]))/d
  b=((q[2,1]-q[0,1])*(X-q[2,0])+(q[0,0]-q[2,0])*(Y-q[2,1]))/d
  c=1-a-b;polo,radio=polos[e];p0,p1,p2=P[tv_[0]],P[tv_[1]],P[tv_[2]]
  dx=a*p0[0]+b*p1[0]+c*p2[0]-polo[0];dz=a*p0[2]+b*p1[2]+c*p2[2]-polo[2]
  mascara[y0:y1,x0:x1]|=(a>=-.02)&(b>=-.02)&(c>=-.02)&(dx*dx+dz*dz<radio*radio)
 if mascara.any():
  z=atlas[...,:3];mx,mn=z.max(-1),z.min(-1);lum=z@np.array([.3,.59,.11],np.float32)
  sat=(mx-mn)/np.maximum(mx,1e-3)
  iris=mascara&(lum>.09)&~((lum>.74)&(sat<.2))      # ni la pupila ni el blanco o el brillo
  tono_iris={'cafe':(.33,.185,.095),'miel':(.47,.30,.12),'oscuro':(.21,.115,.065)}[cfg.get('ojos','cafe')]
  z[iris]=np.clip(np.minimum(lum[iris]/.3,1.05)[:,None]*np.array(tono_iris,np.float32),0,1)
  print(' ojos: iris pasado a café en',int(iris.sum()),'de',int(mascara.sum()),'píxeles del disco')
 else:print(' AVISO: no encontré el iris; los ojos quedan como vienen')
img=bpy.data.images.new('atlas',lado,lado,alpha=True);img.alpha_mode='STRAIGHT'
img.pixels.foreach_set(atlas.ravel());png=os.path.join(trabajo,clave+'.png');webp=os.path.join(trabajo,clave+'.webp')
img.filepath_raw=png;img.file_format='PNG';img.save()
subprocess.run(['cwebp','-quiet','-q',str(cfg.get('calidad',84)),'-alpha_q','92','-m','6',png,'-o',webp],check=True)
me.calc_loop_triangles()

# --- Vértices del GLB: una esquina por combinación de posición, normal y uv -
nor=np.empty(len(me.loops)*3);me.corner_normals.foreach_get('vector',nor);nor=nor.reshape(-1,3)@Mw[:3,:3].T
nor/=np.maximum(np.linalg.norm(nor,axis=1,keepdims=True),1e-9)
nt=len(me.loop_triangles)
tl=np.empty(nt*3,np.int64);me.loop_triangles.foreach_get('loops',tl)
tv=np.empty(nt*3,np.int64);me.loop_triangles.foreach_get('vertices',tv)
tm=np.empty(nt,np.int64);me.loop_triangles.foreach_get('material_index',tm);tm=np.repeat(tm,3)
# Una sola primitiva y un solo material: el juego toma la primera malla con
# piel para reflejos, sombras y pose compartida. El cuerpo va antes que el pelo.
vivo=np.array([mats[m] not in quitar for m in tm])
es_pelo=np.array([tipos[m]=='pelo' for m in tm])
orden_tri=np.argsort(es_pelo[vivo],kind='stable')
l,v,m=tl[vivo][orden_tri],tv[vivo][orden_tri],tm[vivo][orden_tri]
# Tarjetas de pelo. En el origen muchas vienen duplicadas, una copia mirando
# hacia afuera y otra hacia adentro en el mismo plano: se deja una sola,
# orientada hacia afuera, y se agrega su reverso con la misma normal. Así el
# material puede ser de una cara y el pelo se ilumina igual por los dos lados,
# como el cráneo que cubre (normal desde el centro de la cabeza). Con las
# normales propias o con el material de dos caras sale a parches oscuros.
pl=es_pelo[vivo][orden_tri];dos_caras=bool(cfg.get('dosCaras',False))
if pl.any():
 centro_cabeza=articulacion['Head']+np.array([0,0,.09*k])
 L,V,M=l.reshape(-1,3),v.reshape(-1,3),m.reshape(-1,3);ph=pl.reshape(-1,3)[:,0]
 a,b,c=P[V[:,0]],P[V[:,1]],P[V[:,2]]
 adentro=ph&(np.einsum('ij,ij->i',np.cross(b-a,c-a),(a+b+c)/3-centro_cabeza)<0)
 L[adentro]=L[adentro][:,[0,2,1]];V[adentro]=V[adentro][:,[0,2,1]]
 _,punto=np.unique(np.round(P*2e4).astype(np.int64),axis=0,return_inverse=True)
 llave=np.sort(punto.reshape(-1)[V],axis=1)
 _,unicas=np.unique(llave[ph],axis=0,return_index=True)
 queda=~ph;queda[np.flatnonzero(ph)[unicas]]=True
 print(' pelo:',int(ph.sum()),'triángulos de origen,',int(adentro.sum()),'miraban hacia adentro, quedan',len(unicas),'sin duplicados')
 L,V,M,ph=L[queda],V[queda],M[queda],ph[queda]
 if not dos_caras:
  L=np.vstack([L,L[ph][:,[0,2,1]]]);V=np.vstack([V,V[ph][:,[0,2,1]]]);M=np.vstack([M,M[ph]]);ph=np.concatenate([ph,np.ones(int(ph.sum()),bool)])
 l,v,m,pl=L.reshape(-1),V.reshape(-1),M.reshape(-1),np.repeat(ph,3)
uv=np.stack([uvs[l][:,0],1-uvs[l][:,1]],1)
nrm=nor[l].copy()
if pl.any():
 d=P[v[pl]]-centro_cabeza;nrm[pl]=d/np.maximum(np.linalg.norm(d,axis=1,keepdims=True),1e-9)
reg=np.concatenate([np.round(P[v],5),np.round(nrm,3),np.round(uv,5),v[:,None]],1)
u,primero,inv=np.unique(reg,axis=0,return_index=True,return_inverse=True)
# Los vértices conservan el orden de aparición: cuerpo y luego pelo.
rango=np.argsort(np.argsort(primero));u=u[np.argsort(primero)];inv=rango[inv.reshape(-1)];vi=u[:,8].astype(int)
if len(u)>65535:raise SystemExit(f'{len(u)} vértices, no caben en índices de 16 bits')
hay_pelo=bool(pl.any())
prims={'cuerpo':dict(pos=np.array([a_gltf(x) for x in u[:,:3]],np.float32),nor=np.array([a_gltf(x) for x in u[:,3:6]],np.float32),
 uv=u[:,6:8].astype(np.float32),joints=orden[vi].astype(np.uint8),weights=peso[vi].astype(np.float32),idx=inv.astype(np.uint16))}

# --- Escritura del GLB con la misma estructura del modelo base --------------
bufer=bytearray();vistas=[];accs=[]
def vista(datos,target=None):
 while len(bufer)%4:bufer.append(0)
 v={'buffer':0,'byteOffset':len(bufer),'byteLength':len(datos)}
 if target:v['target']=target
 bufer.extend(datos);vistas.append(v);return len(vistas)-1
def acc(a,tipo,comp,target=None,minmax=False):
 d={'bufferView':vista(a.tobytes(),target),'componentType':comp,'count':len(a),'type':tipo}
 if minmax:d['min']=a.min(0).tolist();d['max']=a.max(0).tolist()
 accs.append(d);return len(accs)-1
primitivas=[]
for i,(tipo,p) in enumerate(prims.items()):
 primitivas.append({'attributes':{'POSITION':acc(p['pos'],'VEC3',5126,34962,True),'NORMAL':acc(p['nor'],'VEC3',5126,34962),
  'TEXCOORD_0':acc(p['uv'],'VEC2',5126,34962),'JOINTS_0':acc(p['joints'],'VEC4',5121,34962),'WEIGHTS_0':acc(p['weights'],'VEC4',5126,34962)},
  'indices':acc(p['idx'],'SCALAR',5123,34963),'material':i,'mode':4})
mundo={h:a_gltf(articulacion[h]) for h in HUESOS}
ojo=[g.index for g in obj.vertex_groups if re.search('Eye(?!brow|lid)',g.name,re.I)]
vo=[v.index for v in obj.data.vertices if any(g.group in ojo and g.weight>.5 for g in v.groups)]
mundo_ojos=(P[vo,2].mean() if vo else articulacion['Head'][2]+.45*(P[:,2].max()-articulacion['Head'][2]))-articulacion['Head'][2]
ibm=np.tile(np.eye(4,dtype=np.float32),(len(HUESOS),1,1))
for i,h in enumerate(HUESOS):ibm[i,3,:3]=-mundo[h]
nodos=[]
for n in base['nodes']:
 m={k:v for k,v in n.items() if k in('name','children')}
 if n.get('name') in HUESOS:
  h=n['name'];m['translation']=[round(float(x),5) for x in(mundo[h]-(mundo[padre[h]] if padre.get(h) in HUESOS else 0))]
 elif 'mesh' in n:m.update(name=cfg['nombre'].replace(' ','_'),mesh=0,skin=0)
 nodos.append(m)
skin={**{k:v for k,v in base['skins'][0].items() if k!='inverseBindMatrices'},'inverseBindMatrices':acc(ibm.reshape(-1,16),'MAT4',5126)}
# Animaciones: los mismos datos del modelo base. La traslación de la cadera
# viene en coordenadas absolutas y se corre a la cadera nueva.
def datos(i):
 a=base['accessors'][i];v=base['bufferViews'][a['bufferView']]
 n={'SCALAR':1,'VEC3':3,'VEC4':4}[a['type']];assert a['componentType']==5126 and 'byteStride' not in v
 o=v.get('byteOffset',0)+a.get('byteOffset',0)
 return np.frombuffer(base_bin,np.float32,a['count']*n,o).reshape(a['count'],n).copy() if n>1 else np.frombuffer(base_bin,np.float32,a['count'],o).copy()
animaciones=[];tiempos={}
for an in base['animations']:
 sm=[];canales=[]
 for c in an['channels']:
  s=an['samplers'][c['sampler']];h=base['nodes'][c['target']['node']]['name'];v=datos(s['output'])
  if c['target']['path']=='translation':v=(v+(nodos[c['target']['node']]['translation']-reposo[h])).astype(np.float32)
  if s['input'] not in tiempos:
   t=datos(s['input']);accs.append({'bufferView':vista(t.tobytes()),'componentType':5126,'count':len(t),'type':'SCALAR','min':[float(t.min())],'max':[float(t.max())]})
   tiempos[s['input']]=len(accs)-1
  sm.append({'input':tiempos[s['input']],'output':acc(v,base['accessors'][s['output']]['type'],5126),'interpolation':s.get('interpolation','LINEAR')})
  canales.append({'sampler':len(sm)-1,'target':c['target']})
 animaciones.append({'name':an['name'],'samplers':sm,'channels':canales})
imagen=vista(open(webp,'rb').read())
cred=cfg['credito']
gltf={'asset':{'version':'2.0','generator':'source/personas/convertir.py','extras':{'title':cfg['nombre'],'author':cred[0],'license':cred[1],'source':cred[2],
  'credit':f'"{cfg["nombre"]}" de {cred[0]} ({cred[2]}), {cred[1]}','realista':True,'tipo':cfg.get('tipo',0),**({'edad':cfg['edad']} if 'edad' in cfg else {}),
  'ojos':round(float(mundo_ojos),4),'coronilla':round(float(P[:,2].max()-articulacion['Head'][2]),4)}},
 'scene':0,'scenes':[{'name':cfg['nombre'],'nodes':base['scenes'][0]['nodes']}],'nodes':nodos,
 'meshes':[{'name':cfg['nombre'].replace(' ','_'),'primitives':primitivas}],'skins':[skin],
 'materials':[{'name':'Persona','pbrMetallicRoughness':{'roughnessFactor':.8,'metallicFactor':0,'baseColorTexture':{'index':0}},
   **({'alphaMode':'MASK','alphaCutoff':.45} if hay_pelo else {}),**({'doubleSided':True} if dos_caras else {})}],
 'textures':[{'sampler':0,'extensions':{'EXT_texture_webp':{'source':0}}}],'samplers':[{'magFilter':9729,'minFilter':9987,'wrapS':33071,'wrapT':33071}],
 'images':[{'name':'atlas','mimeType':'image/webp','bufferView':imagen}],
 'extensionsUsed':['EXT_texture_webp'],'extensionsRequired':['EXT_texture_webp'],
 'accessors':accs,'bufferViews':vistas,'animations':animaciones}
while len(bufer)%4:bufer.append(0)
gltf['buffers']=[{'byteLength':len(bufer)}]
js=json.dumps(gltf,separators=(',',':')).encode();js+=b' '*(-len(js)%4)
glb=struct.pack('<4sII',b'glTF',2,28+len(js)+len(bufer))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(bufer),b'BIN\0')+bytes(bufer)
open(os.path.join(trabajo,clave+'.glb'),'wb').write(glb)
comprimido=gzip.compress(glb,9,mtime=0);open(os.path.join(salida,clave+'.bin'),'wb').write(comprimido)
tris=sum(len(p['idx'])//3 for p in prims.values());vert=sum(len(p['pos']) for p in prims.values())
print('LISTO',clave,'| triángulos',tris,'vértices',vert,'| GLB',len(glb),'bytes, comprimido',len(comprimido),'| textura',os.path.getsize(webp))
print(' altura',round(float(P[:,2].max()),3),'| cadera',[round(float(x),3) for x in mundo['Hips']],'(base',reposo['Hips'].round(3).tolist(),')')
print(' articulaciones',{h:[round(float(x),3) for x in mundo[h]] for h in('Chest','Head','UpperArm_L','LowerArm_L','Hand_L','LowerLeg_L','Foot_L')})
