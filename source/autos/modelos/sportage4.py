# Ajuste del Kia Sportage SL (malla de farhad.Guli, exportada de SketchUp).
# Unidades de la malla: pulgadas. Frente -Y, Z arriba, derecha del carro en -X.
# Varios materiales mezclan piezas distintas; se parte cada cara por posición
# (centro de la cara, en unidades de la malla) en un material derivado
# "<material>_<etiqueta>":
#   balck__Rubber_antena       antena de látigo en el techo (se omite: estira el alto)
#   chrome_shiny_espejo        luna de los espejos
#   lamp__car_direccional      bombillo ámbar de la esquina del faro
#   Zchrome_matte1_faro        cromos dentro del faro (el resto de ese material es rin)
#   Plastic_Black_shiny_rin    tapas del centro de las ruedas
#   boot_ok_techo              techo panorámico de vidrio
#   <material>_placa           placas y letras de la malla (el juego pone las suyas)
def etiqueta(mat,x,y,z):
 if mat in('Body_1','material','black','material_2') and(y<-7.6 or y>166):return 'placa'
 if mat=='balck__Rubber' and 47.5<x<49.5 and y>134 and z>62.3:return 'antena'
 if mat=='chrome_shiny' and(x<16.2 or x>81) and 43.5<z<50.8 and 55.5<y<59.5:return 'espejo'
 if mat=='lamp__car' and 8.5<y<10.6 and 33<z<37.5:return 'direccional'
 if mat=='Zchrome_matte1' and z>27:return 'faro'
 if mat=='Plastic_Black_shiny' and(x<14 or x>83) and z<15:return 'rin'
 if mat=='boot_ok' and z>59.5 and 65<y<137:return 'techo'
 return None
nuevos={}
def derivado(m,n):
 k=m.name+'_'+n
 if k not in nuevos:c=m.copy();c.name=k;nuevos[k]=c
 return nuevos[k]
for o in [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]:
 me=o.data;cambio=False
 for p in me.polygons:
  if p.material_index>=len(me.materials) or not me.materials[p.material_index]:continue
  m=me.materials[p.material_index];x,y,z=p.center
  n=etiqueta(m.name,x,y,z)
  if not n:continue
  d=derivado(m,n)
  if d.name not in [q.name for q in me.materials if q]:me.materials.append(d)
  p.material_index=[q.name if q else '' for q in me.materials].index(d.name);cambio=True
 if cambio:
  me.update()
  activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
  bpy.ops.mesh.separate(type='MATERIAL');bpy.ops.object.mode_set(mode='OBJECT')
# Dejar en cada objeto solo la ranura que usa, para que la regla lea bien el material.
for o in [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]:
 usados=set(p.material_index for p in o.data.polygons)
 if len(usados)==1 and len(o.data.materials)>1:
  m=o.data.materials[usados.pop()]
  for p in o.data.polygons:p.material_index=0
  o.data.materials.clear();o.data.materials.append(m)
# Las llantas originales se rompen al reducirlas: se cambian por una llanta de
# revolución limpia (24 lados) con las mismas medidas, para que el conversor
# siga sacando de ellas los ejes, la vía y el radio.
import bmesh,math
for o in [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons) and o.data.materials and o.data.materials[0] and o.data.materials[0].name=='Wheel']:
 P=np.array([v.co[:] for v in o.data.vertices])
 lo,hi=P.min(0),P.max(0);cx,cy,cz=(lo+hi)/2;R=(hi[2]-lo[2])/2;w=(hi[0]-lo[0])/2;rin=.63*R
 perfil=[(-w,rin),(-w,.86*R),(-.86*w,.97*R),(-.6*w,R),(.6*w,R),(.86*w,.97*R),(w,.86*R),(w,rin)]
 bm=bmesh.new();lados=24;anillos=[]
 for i in range(lados):
  t=2*math.pi*i/lados
  anillos.append([bm.verts.new((cx+d,cy+r*math.sin(t),cz+r*math.cos(t))) for d,r in perfil])
 for i in range(lados):
  a,b=anillos[i],anillos[(i+1)%lados]
  for j in range(len(perfil)-1):bm.faces.new((a[j],a[j+1],b[j+1],b[j]))
 bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
 bm.to_mesh(o.data);bm.free();o.data.update()
