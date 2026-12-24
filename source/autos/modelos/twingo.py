# Ajuste del Twingo I (malla de GraveDiggerMonsterTruck). Ejes en mundo:
# frente +Y, derecha +X, Z arriba, unidades en centímetros (sin escalar).
#  - Object_12 (material object_18) trae faros, stops y las placas francesas en
#    un atlas: las placas se apartan (el juego pone las suyas) y cada cara de luz
#    se clasifica por el color del atlas: ámbar = direccional, rojo = stop,
#    claro atrás = reversa, claro adelante = faro.
#  - Object_13 (object_19) junta los dos rombos negros, el vidrio de los
#    espejos y las chapas de las puertas: se parte en piezas propias.
#  - Encima de cada rombo original (negro, ~5,5 cm) va un rombo de Renault
#    cromado y hueco del tamaño real, para que se lea de lejos.
import bmesh,colorsys
from mathutils import Vector
def partir(o,destinos):
 # destinos: lista con el nombre del material nuevo (o None) por cara.
 me=o.data;base=me.materials[0];nuevos={}
 for d in set(x for x in destinos if x):
  m=base.copy();m.name=d;me.materials.append(m);nuevos[d]=len(me.materials)-1
 for p,d in zip(me.polygons,destinos):
  if d:p.material_index=nuevos[d]
 me.update()
 activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
 bpy.ops.mesh.separate(type='MATERIAL');bpy.ops.object.mode_set(mode='OBJECT')
 for x in [x for x in bpy.data.objects if x.type=='MESH' and x.name.split('.')[0]==o.name.split('.')[0]]:
  usados=set(p.material_index for p in x.data.polygons)
  if len(usados)==1:
   m=x.data.materials[usados.pop()]
   for p in x.data.polygons:p.material_index=0
   x.data.materials.clear();x.data.materials.append(m)

# Luces y placas.
luces=bpy.data.objects['Object_12']
im=bpy.data.images['Image_0'];w,h=im.size;px=np.empty(w*h*4,dtype=np.float32);im.pixels.foreach_get(px);px=px.reshape(h,w,4)
def clase(c):
 hh,s,v=colorsys.rgb_to_hsv(*c[:3])
 if s>0.45 and v>0.2:
  if 0.04<hh<0.16:return 'ambar'
  if hh<=0.04 or hh>0.9:return 'rojo'
  return 'otro'
 if v>0.35:return 'claro'
 return 'oscuro'
uv=luces.data.uv_layers.active.data;dest=[]
for p in luces.data.polygons:
 x,y,z=p.center
 if abs(x)<30:dest.append('luz_placa');continue
 us=np.array([uv[l].uv[:] for l in p.loop_indices]);c_=us.mean(0);pts=np.vstack([c_[None],(us+c_)/2])
 k=[clase(px[min(int((b%1)*h),h-1),min(int((a%1)*w),w-1)]) for a,b in pts]
 if k.count('ambar')*2>=len(k):dest.append('luz_direccional')
 elif y>0:dest.append('luz_faro')
 elif k.count('rojo')*2>=len(k) or k.count('rojo')>=k.count('claro'):dest.append('luz_stop')
 else:dest.append('luz_reversa')
partir(luces,dest)

# Rombos originales, espejos y chapas de puerta.
varios=bpy.data.objects['Object_13'];dest=[];caras={'del':[],'tras':[]}
for p in varios.data.polygons:
 x,y,z=p.center
 if abs(x)<10 and abs(y)>150:
  dest.append('escudo');caras['del' if y>0 else 'tras'].append((p.center.copy(),p.normal.copy(),p.area))
 elif abs(x)>78.5:dest.append('espejo')
 else:dest.append(None)
partir(varios,dest)

# Rombo de Renault: aro romboidal cromado y hueco con espesor. Medidas en metros.
ys=[(o.matrix_world@Vector(v)).y for o in bpy.data.objects if o.type=='MESH' for v in o.bound_box]
k_=cfg['largo']/(max(ys)-min(ys))
def rombo(nombre,centro,normal,alto,ancho,hueco=0.5,grueso=0.006,sobre=0.003):
 n=Vector(normal).normalized();arriba=(Vector((0,0,1))-n*n.z).normalized();lado=n.cross(arriba)
 c=Vector(centro)+n*(sobre/k_)
 a,b=alto/k_,ancho/k_
 def pts(s,d):return [c+arriba*(a/2*s*p)+lado*(b/2*s*q)-n*d/k_ for p,q in((1,0),(0,1),(-1,0),(0,-1))]
 V=pts(1,0)+pts(hueco,0)+pts(1,grueso)+pts(hueco,grueso)
 F=[]
 for i in range(4):
  j=(i+1)%4
  F.append((i,j,4+j,4+i))
  F.append((8+i,8+j,j,i))
  F.append((4+i,4+j,12+j,12+i))
 me=bpy.data.meshes.new(nombre);me.from_pydata([tuple(v) for v in V],[],F);me.update()
 if me.polygons[0].normal.dot(n)<0:
  for p in me.polygons:p.flip()
 ob=bpy.data.objects.new(nombre,me);bpy.context.scene.collection.objects.link(ob)
 m=bpy.data.materials.get('rombo') or bpy.data.materials.new('rombo');me.materials.append(m)
for lado_,alto,ancho in(('del',0.090,0.072),('tras',0.080,0.064)):
 L=caras[lado_];A=sum(a for _,_,a in L)
 centro=sum((c*a for c,_,a in L),Vector())/A;normal=sum((n*a for _,n,a in L),Vector()).normalized()
 print('rombo',lado_,[round(v,2) for v in centro],[round(v,3) for v in normal])
 rombo('rombo_'+lado_,centro,normal,alto,ancho)

# Ganchos de remolque (en la malla van pintados en el bómper gris): a moldura.
chapa=bpy.data.objects['Object_9']
partir(chapa,['gancho' if abs(p.center.y)>155 and p.center.z<42 and 45<abs(p.center.x)<55 else None for p in chapa.data.polygons])
