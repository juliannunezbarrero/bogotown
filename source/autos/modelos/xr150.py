# Ajuste de la Honda XR 125 (stevelamuerte, CC BY) para la clave xr150.
# Corre dentro de Blender con la malla ya en coordenadas de mundo (frente -Y,
# Z arriba, +X es el lado izquierdo de la moto) y separada por material.
import bmesh,math,re
from mathutils import Matrix
def por_material(nombre):
 return [o for o in bpy.data.objects if o.type=='MESH' and o.material_slots and o.material_slots[0].material and o.material_slots[0].material.name==nombre]
def una(nombre):
 l=por_material(nombre);return l[0] if l else None
def caja(o):
 P=np.array([v.co[:] for v in o.data.vertices]);return P.min(0),P.max(0)
def material(nombre,rgb):
 mt=bpy.data.materials.get(nombre) or bpy.data.materials.new(nombre)
 mt.use_nodes=True;b=mt.node_tree.nodes.get('Principled BSDF');b.inputs['Base Color'].default_value=(*rgb,1);return mt
def objeto(nombre,b,mt):
 me=bpy.data.meshes.new(nombre);b.to_mesh(me);b.free()
 ob=bpy.data.objects.new(nombre,me);bpy.context.scene.collection.objects.link(ob);me.materials.append(mt);return ob
def prisma(b,p0,p1,g,lados=3):
 p0,p1=np.array(p0,float),np.array(p1,float);d=p1-p0;d/=np.linalg.norm(d)
 u=np.cross(d,[1,0,0]) if abs(d[0])<.9 else np.cross(d,[0,0,1]);u/=np.linalg.norm(u);w=np.cross(d,u);vs=[]
 for p in(p0,p1):
  for k in range(lados):
   a=2*math.pi*k/lados;vs.append(b.verts.new(p+g*(math.cos(a)*u+math.sin(a)*w)))
 for k in range(lados):b.faces.new([vs[k],vs[(k+1)%lados],vs[lados+(k+1)%lados],vs[lados+k]])
def bloque(b,lo,hi):
 bmesh.ops.create_cube(b,size=1,matrix=Matrix.LocRotScale(((np.array(lo)+hi)/2).tolist(),None,(np.array(hi)-lo).tolist()))
def espejar_x(o):
 o.data.transform(Matrix.Scale(-1,4,(1,0,0)));o.data.flip_normals()

# 1. Radios: en la malla son un plano con textura recortada (alfa) y en color
#    por vértice saldrían como un disco gris lleno. Se rehacen como prismas
#    delgados entre las dos pestañas del cubo y el rin.
for o in por_material('Radials')+por_material('Radials.001'):bpy.data.objects.remove(o)
b=bmesh.new()
for nombre in('Tire','Tire.001'):
 a,z=caja(una(nombre));cy,cz=(a[1]+z[1])/2,(a[2]+z[2])/2;R=(z[2]-a[2])/2
 rin,cubo,n=R*0.655,R*0.09,28
 for i in range(n):
  t=2*math.pi*i/n;t0=t+(0.5 if i%4<2 else -0.5);x0=0.055 if i%2 else -0.055
  prisma(b,(x0,cy+cubo*math.cos(t0),cz+cubo*math.sin(t0)),(0,cy+rin*math.cos(t),cz+rin*math.sin(t)),0.008)
objeto('xr150_radios',b,material('xr150_radios',(.5,.5,.52)))

# 1b. Ruedas al tamaño real. La malla trae ruedas de 21" de motocross
#     (0,713 m de diámetro a esta escala); la XR150L usa 90/90-19 adelante
#     (~0,645 m) y 110/90-17 atrás (~0,630 m). El juego usa un solo radio
#     para las dos, así que ambas se encogen 0,895 sobre su eje (quedan en
#     ~0,638 m). Los ejes no se mueven: horquilla y basculante siguen unidos.
ejes=[]
for nombre in('Tire','Tire.001'):
 a,z=caja(una(nombre));ejes.append(((a[1]+z[1])/2,(a[2]+z[2])/2))
f=0.895
for o in [o for o in bpy.data.objects if o.type=='MESH' and o.material_slots and o.material_slots[0].material and
          re.match(r'(Tire|Tire_Side)(\.001)?$|Black_Metal\.00[14]$|Brake|Metal\.0(07|08|13)$|xr150_radios$',o.material_slots[0].material.name)]:
 P=np.array([v.co[:] for v in o.data.vertices])
 delante=np.abs(P[:,1]-ejes[0][0])<np.abs(P[:,1]-ejes[1][0])
 c=np.where(delante[:,None],np.array(ejes[0]),np.array(ejes[1]))
 P[:,1:]=c+(P[:,1:]-c)*f
 o.data.vertices.foreach_set('co',P.reshape(-1));o.data.update()

# 2. Carenado: la cara de arriba (Plastic.002) y la de los lados con la
#    calcomanía (Side.001) son una sola superficie partida por material y con
#    normales mezcladas. Se unen, se sueldan y se orientan para que el
#    suavizado no deje manchas oscuras al reducir.
def unir_y_orientar(lista,dist=0.0008):
 lista=[o for o in lista if o]
 if len(lista)>1:
  for x in bpy.context.view_layer.objects:x.select_set(False)
  for x in lista:x.select_set(True)
  bpy.context.view_layer.objects.active=lista[0];bpy.ops.object.join()
 o=lista[0];b=bmesh.new();b.from_mesh(o.data)
 bmesh.ops.remove_doubles(b,verts=b.verts,dist=dist);bmesh.ops.recalc_face_normals(b,faces=b.faces)
 b.to_mesh(o.data);b.free();o.data.update();return o
unir_y_orientar([una('Plastic.002'),una('Side.001')]).name='xr150_carenado'
unir_y_orientar([una('Plastic.001')]).name='xr150_guardabarros'
unir_y_orientar([una('Plastic'),una('Front.001')]).name='xr150_farola'
unir_y_orientar([una('Plastic.003'),una('Side.002'),una('Side.010')]).name='xr150_sillin'

# 3. Exosto al lado derecho (-X), como en la XR150L: la malla lo trae al
#    izquierdo, del mismo lado de la cadena.
for nombre in('Metal.006','Metal.009','Side.007'):
 for o in por_material(nombre):espejar_x(o)

# 4. Segundo espejo retrovisor (la malla solo trae el izquierdo).
for nombre in('Mirror','Black_Metal.008'):
 for o in por_material(nombre):
  c=o.copy();c.data=o.data.copy();bpy.context.scene.collection.objects.link(c);espejar_x(c)

# 5. Cola: la malla no trae stop, direccionales traseras ni portaplaca. Se
#    arman bajo la punta del guardabarros trasero, que termina en y=2.46,
#    con su cara inferior a z~2.04.
b=bmesh.new();bloque(b,(-0.09,2.17,1.93),(0.09,2.36,2.045));objeto('xr150_stop',b,material('xr150_stop',(.55,.01,.01)))
b=bmesh.new()
for s in(-1,1):bloque(b,(s*0.27-0.04,2.20,1.955),(s*0.27+0.04,2.30,2.02))
objeto('xr150_direccionales_traseras',b,material('xr150_direccional',(1,.35,0)))
b=bmesh.new()
bloque(b,(-0.40,2.255,1.50),(0.40,2.285,1.89))                  # portaplaca
for s in(-1,1):prisma(b,(s*0.09,2.25,1.99),(s*0.24,2.25,1.99),0.018,4)   # tallos de las direccionales
objeto('xr150_portaplaca',b,material('xr150_portaplaca',(.012,.012,.013)))

# 6. Horquilla: los fuelles (Metal.003) se rompen al reducir y el tubo
#    (Metal.002) se superpone con ellos. Se rehace cada barra con cilindros de
#    8 lados sobre el eje medido de la malla: botella abajo, fuelle negro y
#    tubo cromado arriba hasta la tijera.
for nombre in('Metal.002','Metal.003'):
 for o in por_material(nombre):bpy.data.objects.remove(o)
eje=np.array([0,0.422,0.907]);eje/=np.linalg.norm(eje)
def punto(x,z):return np.array([x,-1.056+(z-1.532)*eje[1]/eje[2],z])
def cilindros(tramos,nombre,rgb):
 b=bmesh.new()
 for x in(-0.206,0.206):
  for z0,z1,r in tramos:prisma(b,punto(x,z0),punto(x,z1),r,8)
 objeto(nombre,b,material(nombre,rgb))
cilindros([(0.60,1.25,0.074)],'xr150_botellas',(.36,.37,.39))
cilindros([(1.25,2.02,0.082)],'xr150_fuelles',(.012,.012,.013))
cilindros([(2.02,2.55,0.060)],'xr150_barras',(.58,.6,.62))

# 7. Nivel lejano: el carenado, el sillín, la farola y el motor tienen aristas
#    no múltiples que frenan la reducción (el carenado no baja de 1.150
#    triángulos). Para el nivel lejano se usa una copia rehecha con vóxeles,
#    que sí se deja reducir; el original queda solo para el nivel cercano.
def proxy(nombre,fuentes,voxel,grueso=0):
 copias=[]
 for o in fuentes:
  if not o:continue
  c=o.copy();c.data=o.data.copy();bpy.context.scene.collection.objects.link(c);copias.append(c)
 for x in bpy.context.view_layer.objects:x.select_set(False)
 for x in copias:x.select_set(True)
 bpy.context.view_layer.objects.active=copias[0]
 if len(copias)>1:bpy.ops.object.join()
 o=copias[0];o.name=nombre;o.data.materials.clear();o.data.materials.append(material(nombre,(.5,.5,.5)))
 if grueso:
  # Superficie abierta (carenado de lámina): se le da grosor para que el
  # vóxel la cierre en un volumen en vez de deshacerla en islas.
  m=o.modifiers.new('g','SOLIDIFY');m.thickness=grueso;m.offset=0
  activar(o);bpy.ops.object.modifier_apply(modifier='g')
 m=o.modifiers.new('v','REMESH');m.mode='VOXEL';m.voxel_size=voxel
 activar(o);bpy.ops.object.modifier_apply(modifier='v')
 # Las islas sueltas que deja el vóxel no se dejan reducir: se quitan.
 b=bmesh.new();b.from_mesh(o.data);b.verts.ensure_lookup_table();visto=set();islas=[]
 for v in b.verts:
  if v.index in visto:continue
  pila=[v];visto.add(v.index);isla=[]
  while pila:
   x=pila.pop();isla.append(x)
   for e in x.link_edges:
    w=e.other_vert(x)
    if w.index not in visto:visto.add(w.index);pila.append(w)
  islas.append(isla)
 grande=max(len(i) for i in islas)
 bmesh.ops.delete(b,geom=[v for i in islas if len(i)<0.03*grande for v in i],context='VERTS')
 b.to_mesh(o.data);b.free();o.data.update();print('proxy',nombre,'islas',len(islas),'quedan',sum(1 for i in islas if len(i)>=0.03*grande));return o
obj=lambda n:bpy.data.objects.get(n)
proxy('xr150_lejos_carenado',[obj('xr150_carenado'),obj('xr150_guardabarros'),obj('xr150_farola')],0.03,0.07)
proxy('xr150_lejos_sillin',[obj('xr150_sillin')],0.03)
proxy('xr150_lejos_motor',sum([por_material(n) for n in('Side.008','Metal.010','Black_Metal.003','Material.004','Side.005')],[]),0.04)
# Manubrio del nivel lejano: una barra de 4 lados entre los puños (el
# manubrio reducido a 10 triángulos queda en astillas sueltas).
b=bmesh.new();prisma(b,(-0.93,-0.23,2.62),(0.93,-0.23,2.62),0.03,4)
objeto('xr150_lejos_manubrio',b,material('xr150_lejos_manubrio',(.02,.02,.02)))
