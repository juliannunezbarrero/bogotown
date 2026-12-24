# Ajuste del Logan II (malla de solid3ddd). La carrocería, las luces y los
# plásticos vienen en un solo material "exterior" con una textura atlas, así
# que se parte cada cara según el color de la textura bajo ella:
#   azul -> exterior_pintura (chapa)    rojo del bómper -> exterior_stop (luz 1)
#   claro dentro del faro -> exterior_faro (luz 0)
# Los stops traseros son la tapa Object_11 en rojo liso (ver logan2.json).
#   claro en el espejo -> exterior_espejo (luna de espejo)
# Ejes de la malla: frente +X, izquierda +Y, Z arriba (ya en coordenadas de mundo).
import colorsys
# La malla trae esqueleto: los vértices ya están en mundo y el modificador
# sobra (si queda, la reducción se aplica detrás de él y deforma bordes).
for o in list(bpy.data.objects):
 if o.type=='MESH':
  for m in list(o.modifiers):o.modifiers.remove(m)
mt=bpy.data.materials['exterior']
tex=[n.image for n in mt.node_tree.nodes if n.type=='TEX_IMAGE' and n.image and n.image.colorspace_settings.name=='sRGB'][0]
w,h=tex.size;px=np.empty(w*h*4,dtype=np.float32);tex.pixels.foreach_get(px);px=px.reshape(h,w,4)
def clase(c):
 hh,s,v=colorsys.rgb_to_hsv(*c[:3])
 if s>0.45 and v>0.15:
  if 0.5<hh<0.72:return 'azul'
  if hh<0.05 or hh>0.93:return 'rojo'
  return 'otro'
 if v>0.3:return 'claro'
 return 'oscuro'
nuevos={}
def mat(n):
 if n not in nuevos:
  m=mt.copy();m.name='exterior_'+n;nuevos[n]=m
 return nuevos[n]
ruedas=('Object_32','Object_34','Object_36','Object_38')
for o in [o for o in bpy.data.objects if o.type=='MESH' and o.active_material==mt]:
 if o.name.split('.')[0] in ruedas:continue
 me=o.data;uv=me.uv_layers.active.data;dest=[]
 for p in me.polygons:
  # Muestras hacia adentro de la cara (centro y medio camino a cada esquina):
  # en las esquinas la textura ya es del vecino y daba dientes en los bordes.
  us=np.array([uv[l].uv[:] for l in p.loop_indices]);c_=us.mean(0);pts=np.vstack([c_[None],(us+c_)/2])
  k=[clase(px[min(int((y%1)*h),h-1),min(int((x%1)*w),w-1)]) for x,y in pts]
  cl=max(set(k),key=k.count);x,y,z=p.center
  # Pintura si la mitad o más de las muestras son azules.
  if k.count('azul')*2>=len(k):dest.append('pintura')
  # Escudo Dacia de la parrilla: pasa a negro de parrilla; encima va el rombo.
  elif o.name.split('.')[0]=='Object_7' and abs(y)<0.065 and x>1.995 and 0.645<z<0.775:dest.append('escudo')
  # Escudo Dacia de la tapa del baúl: pasa a pintura; encima va el rombo.
  elif o.name.split('.')[0]=='Object_29' and abs(y)<0.15:dest.append('pintura')
  # Rojo bajo la tapa del stop queda en moldura (la tapa Object_11 es el stop);
  # solo los catadióptricos del bómper son luz aparte.
  elif cl=='rojo' and z<0.6:dest.append('stop')
  elif cl=='claro' and x>1.6 and 0.3<z<0.85:dest.append('faro')
  elif cl=='claro' and 0.6<x<0.85 and 0.9<z<1.06 and abs(y)>0.7:dest.append('espejo')
  else:dest.append(None)
 for n in set(d for d in dest if d):
  me.materials.append(mat(n))
 idx={me.materials[i].name:i for i in range(len(me.materials))}
 for p,d in zip(me.polygons,dest):
  if d:p.material_index=idx['exterior_'+d]
 me.update()
 if len(set(p.material_index for p in me.polygons))>1:
  activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
  bpy.ops.mesh.separate(type='MATERIAL');bpy.ops.object.mode_set(mode='OBJECT')
# Lo azul que quedó en molduras y luces (bordes pintados a medias) pasa a
# negro de goma en la textura, para que no salgan dientes azules.
r_,g_,b_=px[:,:,0],px[:,:,1],px[:,:,2];v_=px[:,:,:3].max(2);s_=(v_-px[:,:,:3].min(2))/np.maximum(v_,1e-6)
azul=(s_>0.35)&(v_>0.1)&(b_==v_)&(b_>g_)  # tono entre cian y azul (b mayor)
px[azul,:3]=[0.012,0.012,0.014];tex.pixels.foreach_set(px.ravel());tex.update()
# Cada objeto separado queda con todas las ranuras; dejar solo la que usa,
# para que la regla "objeto|material" lea el material correcto.
for o in [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]:
 usados=set(p.material_index for p in o.data.polygons)
 if len(usados)==1 and len(o.data.materials)>1:
  m=o.data.materials[usados.pop()]
  for p in o.data.polygons:p.material_index=0
  o.data.materials.clear();o.data.materials.append(m)
# Nivel lejano: los plásticos exteriores con colores de textura se vuelven un
# mosaico al reducirlos a pocos cientos de caras. Se usa una copia de un solo
# tono oscuro (material exterior_lejos, solo para lejos) y el original solo de cerca.
lejos=mt.copy();lejos.name='exterior_lejos'
for o in [o for o in bpy.data.objects if o.type=='MESH' and o.active_material==mt and o.name.split('.')[0] not in ruedas]:
 c=o.copy();c.data=o.data.copy();c.name=o.name+'_lejos';bpy.context.scene.collection.objects.link(c)
 c.data.materials.clear();c.data.materials.append(lejos)
# Rombo de Renault (el carro de Bogotá es Renault, la malla trae Dacia): aro
# romboidal cromado y hueco, con algo de espesor, sobre la parrilla y la tapa
# del baúl. Medidas reales en metros; la malla todavía no está escalada.
from mathutils import Vector
xs=[(o.matrix_world@Vector(v)).x for o in bpy.data.objects if o.type=='MESH' and not o.name.startswith('Icosphere') for v in o.bound_box]
k_=cfg['largo']/(max(xs)-min(xs))
def rombo(nombre,centro,normal,alto,ancho,hueco=0.52,grueso=0.012):
 n=Vector(normal).normalized();arriba=(Vector((0,0,1))-n*n.z).normalized();lado=n.cross(arriba)
 c=Vector(centro)
 a,b=alto/k_,ancho/k_
 def pts(s,d):return [c+arriba*(a/2*s*p)+lado*(b/2*s*q)-n*d/k_ for p,q in((1,0),(0,1),(-1,0),(0,-1))]
 V=pts(1,0)+pts(hueco,0)+pts(1,grueso)+pts(hueco,grueso)
 F=[]
 for i in range(4):
  j=(i+1)%4
  F.append((i,j,4+j,4+i))          # cara del aro
  F.append((8+i,8+j,j,i))          # borde exterior
  F.append((4+i,4+j,12+j,12+i))    # borde del hueco
 me=bpy.data.meshes.new(nombre);me.from_pydata([tuple(v) for v in V],[],F);me.update()
 # Normales hacia afuera: la cara del aro debe mirar como la carrocería.
 if me.polygons[0].normal.dot(n)<0:
  for p in me.polygons:p.flip()
 ob=bpy.data.objects.new(nombre,me);bpy.context.scene.collection.objects.link(ob)
 m=bpy.data.materials.get('rombo') or bpy.data.materials.new('rombo');me.materials.append(m)
rombo('rombo_del',(2.031,0,0.705),(0.99,0,0.12),0.11,0.085)
rombo('rombo_tras',(-1.949,0,0.894),(-0.99,0,0.15),0.10,0.077,hueco=0.48)
