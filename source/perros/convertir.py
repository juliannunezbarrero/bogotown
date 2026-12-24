# Perro animado por textura de vértices para dist/perros.js.
# blender -b -P source/perros/convertir.py -- <perro.glb> <dist/calle/perro.bin> [vista.png]
# Fuente: "Dog rigged" de Nyilonelycompany (CC BY 4.0, Sketchfab
# c421cc55801544d1b40d30478fb9d88f, vía Objaverse): escaneo de un pastor con
# metarig. Se reduce a ~3.000 triángulos, se hornea su color en un UV nuevo de
# 512 px y se escriben, cuadro por cuadro, las posiciones y normales de seis
# ciclos (paso, trote, quieto, sentado, echado, olfatear) hechos aquí con
# IK analítico de dos huesos por pata. El juego los lee con una InstancedMesh.
import bpy,sys,math,json,gzip,struct,os
from mathutils import Vector,Quaternion,Matrix
argv=sys.argv[sys.argv.index('--')+1:]
SRC,OUT=argv[0],argv[1]
VISTA=argv[2] if len(argv)>2 else None
CARAS=int(os.environ.get('CARAS','2400'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=SRC)
for o in list(bpy.data.objects):
 if o.name.startswith('Icosphere'):bpy.data.objects.remove(o)
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
if arm.animation_data:arm.animation_data.action=None
for b in arm.pose.bones:
 b.rotation_mode='QUATERNION';b.rotation_quaternion=(1,0,0,0);b.location=(0,0,0);b.scale=(1,1,1)
ms=[o for o in bpy.data.objects if o.type=='MESH']
bpy.ops.object.select_all(action='DESELECT')
for o in ms:o.select_set(True)
bpy.context.view_layer.objects.active=ms[0]
bpy.ops.object.join()
alto=bpy.context.view_layer.objects.active
# Copia reducida sin UV: así la reducción no queda atada a las costuras del escaneo.
bajo=alto.copy();bajo.data=alto.data.copy();bpy.context.collection.objects.link(bajo)
while bajo.data.uv_layers:bajo.data.uv_layers.remove(bajo.data.uv_layers[0])
bpy.ops.object.select_all(action='DESELECT');bajo.select_set(True);bpy.context.view_layer.objects.active=bajo
# Las dos mitades del escaneo comparten borde: unirlas antes de reducir.
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.mesh.remove_doubles(threshold=.0005);bpy.ops.object.mode_set(mode='OBJECT')
print('UNIDO',len(bajo.data.polygons),len(bajo.data.vertices))
m=bajo.modifiers.new('reducir','DECIMATE');m.ratio=CARAS/len(bajo.data.polygons);m.use_collapse_triangulate=True
bpy.ops.object.modifier_move_to_index(modifier='reducir',index=0)
bpy.ops.object.modifier_apply(modifier='reducir')
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.mesh.delete_loose();bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.uv.smart_project(angle_limit=math.radians(float(os.environ.get('ANGULO','89'))),island_margin=.006,area_weight=1)
bpy.ops.object.mode_set(mode='OBJECT')
bpy.ops.object.shade_smooth()
uvs=bajo.data.uv_layers.active.data
print('BAJO',len(bajo.data.polygons),len(bajo.data.vertices),'divididos',len({(l.vertex_index,tuple(round(c,5) for c in uvs[l.index].uv)) for l in bajo.data.loops}))
# Hornear el color del escaneo (sin luz) en 512 px.
img=bpy.data.images.new('perro',512,512)
mat=bpy.data.materials.new('perro');mat.use_nodes=True
nodo=mat.node_tree.nodes.new('ShaderNodeTexImage');nodo.image=img
mat.node_tree.nodes.active=nodo
bajo.data.materials.clear();bajo.data.materials.append(mat)
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=4;sc.cycles.device='CPU'
bk=sc.render.bake;bk.use_selected_to_active=True;bk.cage_extrusion=.006;bk.max_ray_distance=.03;bk.margin=6
bk.use_pass_direct=False;bk.use_pass_indirect=False;bk.use_pass_color=True
bpy.ops.object.select_all(action='DESELECT');alto.select_set(True);bajo.select_set(True);bpy.context.view_layer.objects.active=bajo
alto.hide_render=False
bpy.ops.object.bake(type='DIFFUSE')
bpy.data.objects.remove(alto)

# ---------------------------------------------------------------- Poses
# Todo en el espacio de la armadura: +X adelante, +Z arriba, Y lateral.
# Los ángulos en el plano sagital se miden desde +X hacia +Z; LAT gira en ese
# sentido. Los ancestros de cada hueso solo cabecean sobre LAT, así que el eje
# de reposo sirve también en la pose.
bpy.context.view_layer.objects.active=arm
P=arm.pose.bones
def H(n):return next(b for b in P if b.name.rsplit('_',1)[0]==n)
LAT,ARR=Vector((0,-1,0)),Vector((0,0,1))
def eje(pb,A):return (pb.bone.matrix_local.to_3x3().inverted()@A).normalized()
def girar(pb,*pares):
 q=pb.rotation_quaternion.copy()
 for A,a in pares:q=q@Quaternion(eje(pb,A),a)
 pb.rotation_quaternion=q
def ang(pb):h,t=pb.head,pb.tail;return math.atan2(t.z-h.z,t.x-h.x)
def act():bpy.context.view_layer.update()
raiz=H('spine.004')
torso=[H('spine.00%d'%i) for i in (5,6,7,8)]
cola=[H(n) for n in ('spine.003','spine.002','spine.001','spine')]
cuello=[H(n) for n in ('spine.009','spine.010','spine.011')]
hombros=[H('shoulder.L'),H('shoulder.R')]
mandibula=H('jaw')
PATAS={'TI':('thigh.L','shin.L','foot.L'),'TD':('thigh.R','shin.R','foot.R'),
 'DI':('front_thigh.L','front_shin.L','front_foot.L'),'DD':('front_thigh.R','front_shin.R','front_foot.R')}
act()
dg=bpy.context.evaluated_depsgraph_get()
aArm=arm.matrix_world.inverted()@bajo.matrix_world
def puntos():
 e=bajo.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
 return [aArm@v.co for v in e.vertices],e
vs,_=puntos()
suelo=min(v.z for v in vs)
ALTO=torso[3].tail.z-suelo  # cruz
pata={}
for k,(a,b,c) in PATAS.items():
 A,B,C=H(a),H(b),H(c)
 h,kn,w=A.head,A.tail,C.head
 signo=(kn.x-h.x)*(w.z-h.z)-(kn.z-h.z)*(w.x-h.x)
 pata[k]=dict(A=A,B=B,C=C,L1=(A.tail-A.head).length,L2=(B.tail-B.head).length,L3=(C.tail-C.head).length,
  x0=C.tail.x,z0=C.tail.z,f0=ang(C),signo=signo,cadera=h.copy())
vientre=min(v.z for v in vs if pata['TI']['x0']+.15<v.x<pata['DI']['x0']-.1)-suelo
print('ALTO',ALTO,'suelo',suelo,{k:(round(v['x0'],3),round(v['z0'],3),round(math.degrees(v['f0']))) for k,v in pata.items()})
def ik(h,wx,wz,L1,L2,signo):
 dx,dz=wx-h.x,wz-h.z
 d=max(abs(L1-L2)+1e-4,min(L1+L2-1e-4,math.hypot(dx,dz)))
 phi=math.atan2(dz,dx);a=math.acos(max(-1,min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))))
 for s in (1,-1):
  t1=phi+s*a;kx,kz=h.x+L1*math.cos(t1),h.z+L1*math.sin(t1)
  if ((kx-h.x)*dz-(kz-h.z)*dx)*signo>=0:break
 return t1,math.atan2(wz-kz,wx-kx)
def posar(q):
 for b in P:b.rotation_quaternion=(1,0,0,0);b.location=(0,0,0)
 dx,dz,cab=q.get('raiz',(0,0,0))
 raiz.location=raiz.bone.matrix_local.to_3x3().inverted()@Vector((dx,0,dz))
 girar(raiz,(LAT,cab))
 for b,a in zip(torso,q.get('torso',(0,0,0,0))):girar(b,(LAT,a))
 cy,cp=q.get('cola',(0,0))
 for i,b in enumerate(cola):girar(b,(ARR,cy*(.15+.1*i)),(LAT,cp*(.4-.1*i)))
 ny,np=q.get('cuello',(0,0))
 for b in cuello:girar(b,(ARR,ny/3),(LAT,np/3))
 girar(mandibula,(LAT,-q.get('boca',0)))
 for b,a in zip(hombros,q.get('hombros',(0,0))):girar(b,(LAT,a))
 act()
 sol={}
 for k,(x,z,f) in q['patas'].items():
  d=pata[k];wx,wz=x-d['L3']*math.cos(f),z-d['L3']*math.sin(f)
  sol[k]=ik(d['A'].head,wx,wz,d['L1'],d['L2'],d['signo'])
  girar(d['A'],(LAT,sol[k][0]-ang(d['A'])))
 act()
 for k in sol:girar(pata[k]['B'],(LAT,sol[k][1]-ang(pata[k]['B'])))
 act()
 for k,(x,z,f) in q['patas'].items():girar(pata[k]['C'],(LAT,f-ang(pata[k]['C'])))
 act()
# ---------------------------------------------------------------- Ciclos
# Medidas en altura a la cruz (ALTO). Zancada de paso ~1,3 ALTO; trote ~2.
pi=math.pi
def suave(t):return t*t*(3-2*t)
def andar(fase,orden,ocupa,zancada,alza,dobla):
 patas={}
 for k,d in pata.items():
  u=(fase-orden[k])%1
  del_=k[0]=='D'
  if u<ocupa:
   # El pie apoyado recorre zancada·ocupa: lo que avanza el cuerpo mientras pisa.
   s=u/ocupa;x=d['x0']+zancada*ocupa*(.5-s);z=d['z0']
   f=d['f0']+(-.22*s if del_ else .18*(s-.5))
  else:
   s=(u-ocupa)/(1-ocupa);x=d['x0']+zancada*ocupa*(suave(s)-.5)
   z=d['z0']+alza*math.sin(pi*s)**.7
   f=d['f0']-dobla*(1.5 if del_ else .45)*math.sin(pi*s)
  patas[k]=(x,z,f)
 return patas
def paso(f):
 return dict(raiz=(0,-.012*ALTO*math.cos(4*pi*f),.015*math.sin(4*pi*f)),patas=andar(f,{'TI':0,'DI':.25,'TD':.5,'DD':.75},.6,1.3*ALTO,.11*ALTO,1),
  cola=(.28*math.sin(2*pi*f),-.1),cuello=(.04*math.sin(2*pi*f),-.06+.035*math.sin(4*pi*f+.6)),
  torso=(0,.012*math.sin(2*pi*f),0,0),hombros=(.08*math.sin(2*pi*(f-.25)),.08*math.sin(2*pi*(f-.75))))
def trote(f):
 return dict(raiz=(0,.025*ALTO*math.cos(4*pi*f),.02*math.sin(4*pi*f)),patas=andar(f,{'TI':0,'DD':0,'TD':.5,'DI':.5},.44,1.75*ALTO,.15*ALTO,1.15),
  cola=(.35*math.sin(2*pi*f),.15),cuello=(0,-.16+.05*math.sin(4*pi*f+.8)),boca=.12,
  hombros=(.12*math.sin(2*pi*f),.12*math.sin(2*pi*(f-.5))))
def quieto(f):
 r=math.sin(2*pi*3*f)
 return dict(raiz=(0,-.004*ALTO*r,0),patas={k:(d['x0'],d['z0'],d['f0']) for k,d in pata.items()},
  cola=(.22*math.sin(2*pi*3*f),-.05),cuello=(.45*math.sin(2*pi*f)*abs(math.sin(2*pi*f))**.3,.06+.05*math.sin(2*pi*2*f)),
  torso=(0,0,.012*r,0),boca=.06+.04*r)
def olfatear(f):
 return dict(raiz=(0,-.02*ALTO,-.06),patas={k:(d['x0']+(.06*ALTO if k[0]=='D' else 0),d['z0'],d['f0']) for k,d in pata.items()},
  cola=(.3*math.sin(2*pi*4*f),.2),cuello=(.18*math.sin(2*pi*f),-1.05+.08*math.sin(2*pi*3*f)),torso=(0,0,-.05,-.08))
def sentado(f,cab=.72,baja=.6):
 r=math.sin(2*pi*2*f)
 p={}
 for k,d in pata.items():
  if k[0]=='D':p[k]=(d['x0']-.22*ALTO,d['z0'],d['f0']+.15)
 q=dict(raiz=(-.05*ALTO,-baja*ALTO,cab),patas=p,cola=(.12*math.sin(2*pi*f),-.9),
  cuello=(.25*math.sin(2*pi*f),-cab*.8+.04*r),torso=(-.1,0,.01*r,0),boca=.08+.03*r)
 posar({**q,'patas':{}})
 for k,d in pata.items():
  if k[0]=='T':
   c=d['A'].head;p[k]=(c.x+.28*ALTO,d['z0'],.0)
 return q
def echado(f):
 r=math.sin(2*pi*2*f)
 q=dict(raiz=(-.02*ALTO,-(vientre-.03*ALTO),.02),cola=(.1*math.sin(2*pi*f),-.5),cuello=(.3*math.sin(2*pi*f),.18+.03*r),torso=(0,0,.012*r,0),boca=.05)
 posar({**q,'patas':{}})
 p={}
 for k,d in pata.items():
  c=d['A'].head
  p[k]=(c.x+(.55 if k[0]=='D' else .3)*ALTO,d['z0'],0)
 q['patas']=p
 return q
CICLOS=[('paso',paso,16,1.3),('trote',trote,12,1.75),('quieto',quieto,24,0),('sentado',sentado,12,0),('echado',echado,12,0),('olfatear',olfatear,12,0)]
# ---------------------------------------------------------------- Horneado
from array import array
ESC=.6/ALTO
cx=(pata['DI']['x0']+pata['TI']['x0'])/2;cy=sum(v.y for v in vs)/len(vs)
def juego(v):return ((v.y-cy)*ESC,(v.z-suelo)*ESC,(v.x-cx)*ESC)
uvs=bajo.data.uv_layers.active.data
clave={};orden=[];indices=array('H')
bajo.data.calc_loop_triangles()
for t in bajo.data.loop_triangles:
 for l in t.loops:
  vi=bajo.data.loops[l].vertex_index;u=uvs[l].uv
  k=(vi,round(u[0],5),round(u[1],5))
  if k not in clave:clave[k]=len(orden);orden.append(k)
  indices.append(clave[k])
nv=len(orden);print('VERTICES',nv,'TRIANGULOS',len(indices)//3)
N3=aArm.to_3x3().inverted().transposed()
cuadros=[];collar=[];ciclos=[]
for nombre,fn,n,zancada in CICLOS:
 ciclos.append([nombre,len(cuadros),n,round(zancada*.6,4)])
 for i in range(n):
  q=fn(i/n);posar(q)
  e=bajo.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
  pos=[juego(aArm@e.vertices[k[0]].co) for k in orden]
  nrm=[]
  for k in orden:
   m=(N3@e.vertices[k[0]].normal).normalized();nrm.append((m.y,m.z,m.x))
  cuadros.append((pos,nrm))
  c=cuello[1].head+Vector((0,0,.05*ALTO));collar.extend(round(a,4) for a in juego(c))
lo=[min(p[j] for f in cuadros for p in f[0]) for j in range(3)]
hi=[max(p[j] for f in cuadros for p in f[0]) for j in range(3)]
print('CAJA',lo,hi)
qp=array('h');qn=array('b')
for nombre,ini,n,_ in ciclos:
 prev=None;prevn=None
 for i in range(ini,ini+n):
  pos,nrm=cuadros[i]
  cur=[round((p[j]-lo[j])/(hi[j]-lo[j])*65535)-32768 for p in pos for j in range(3)]
  curn=[max(-127,min(127,round(c*127))) for m in nrm for c in m]
  # Diferencias dentro de cada ciclo: gzip comprime mucho mejor.
  qp.extend(cur if prev is None else [((a-b+32768)&65535)-32768 for a,b in zip(cur,prev)])
  qn.extend(curn if prevn is None else [((a-b+128)&255)-128 for a,b in zip(curn,prevn)])
  prev,prevn=cur,curn
qu=array('H',[min(65535,max(0,round(c*65535))) for k in orden for c in (k[1],1-k[2])])
img.file_format='WEBP';img.filepath_raw=os.path.splitext(OUT)[0]+'.webp'
sc.render.image_settings.quality=82
img.save(quality=82)
tex=open(img.filepath_raw,'rb').read();os.remove(img.filepath_raw)
cab=json.dumps(dict(v=nv,i=len(indices),cuadros=len(cuadros),ciclos=ciclos,min=[round(a,5) for a in lo],max=[round(a,5) for a in hi],
 collar=collar,alto=.6,tex=len(tex)),separators=(',',':')).encode()
cab+=b' '*(-len(cab)%4)
datos=b'PERR'+struct.pack('<I',len(cab))+cab
for a in (indices,qu,qp):
 b=a.tobytes();b+=b'\0'*(-len(b)%4);datos+=b
b=qn.tobytes();b+=b'\0'*(-len(b)%4);datos+=b+tex
open(OUT,'wb').write(gzip.compress(datos,9))
print('ESCRITO',OUT,len(datos),os.path.getsize(OUT),'textura',len(tex))
if VISTA:
 # Hoja de contacto: un cuadro de cada ciclo visto de lado y en tres cuartos.
 sc.render.engine='BLENDER_WORKBENCH';sc.display.shading.color_type='TEXTURE'
 sc.render.resolution_x=int(os.environ.get('RES','360'));sc.render.resolution_y=sc.render.resolution_x*3//4
 cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam'));sc.collection.objects.link(cam);sc.camera=cam
 c=arm.matrix_world@Vector((cx,cy,suelo+ALTO*.6))
 sel=[int(x) for x in os.environ.get('CUADROS','0,4,8,12,16,22,28,40,52,64,76').split(',')]
 mirar=os.environ.get('LADO','1')=='1'
 for i,fi in enumerate(sel):
  nombre=next(cn for cn,ini,n,_ in ciclos if ini<=fi<ini+n);ini=next(ini for cn,ini,n,_ in ciclos if cn==nombre)
  fn=next(f for cn,f,n,_ in CICLOS if cn==nombre);n=next(n for cn,f,n,_ in CICLOS if cn==nombre)
  posar(fn((fi-ini)/n))
  cam.location=c+(Vector((1.5,0,.05)) if mirar else Vector((1.1,.9,.45)))
  cam.rotation_euler=(c-cam.location).to_track_quat('-Z','Y').to_euler()
  sc.render.filepath=VISTA+'_%02d.png'%i;bpy.ops.render.render(write_still=True)
