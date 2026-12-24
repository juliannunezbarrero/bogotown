# Ajuste de la Yamaha FZ16 (Javier.Herrera, CC BY) para la clave fz.
# La malla fz16.glb sale de las piezas de la copia en GitHub (cuerpo, horquilla,
# ruedas y vidrio del faro) armadas en su sitio; ver la ficha fz16.json.
# Coordenadas de Blender: frente -Y, Z arriba, suelo en z=0; ejes en y=-0.702
# (adelante, radio 0.298) y y=0.6475 (atrás, radio 0.3135).
import bmesh,math
def puntos(o):
 P=np.empty(len(o.data.vertices)*3);o.data.vertices.foreach_get('co',P);return P.reshape(-1,3)
def mat(o):
 return next((s.material.name for s in o.material_slots if s.material),'-')
def objeto(nombre,b):
 me=bpy.data.meshes.new(nombre);b.to_mesh(me);b.free()
 ob=bpy.data.objects.new(nombre,me);bpy.context.scene.collection.objects.link(ob);return ob

# 1. Llantas: la original trae taco de banda y al reducirla queda con el borde
#    dentado. Se rehace cada una como sólido de revolución liso con las medidas
#    de la original (centro, radio exterior, radio del rin y ancho).
for o in [o for o in bpy.data.objects if o.type=='MESH' and o.name.startswith('wheel') and mat(o).startswith('Rubber')]:
 P=puntos(o);c=(P.min(0)+P.max(0))/2;r=np.hypot(P[:,1]-c[1],P[:,2]-c[2])
 Re,Ri,W=r.max(),r.min(),P[:,0].max()-P[:,0].min();h=Re-Ri;nombre=o.name.split('.')[0]
 bpy.data.objects.remove(o)
 perfil=[(-.40,0),(-.50,.40),(-.46,.75),(-.30,.95),(0,1),(.30,.95),(.46,.75),(.50,.40),(.40,0)]
 b=bmesh.new();n=24;anillos=[]
 for i in range(n):
  t=2*math.pi*i/n
  anillos.append([b.verts.new((c[0]+u*W,c[1]+(Ri+q*h)*math.cos(t),c[2]+(Ri+q*h)*math.sin(t))) for u,q in perfil])
 for i in range(n):
  a,d=anillos[i],anillos[(i+1)%n]
  for j in range(len(perfil)-1):b.faces.new([a[j],a[j+1],d[j+1],d[j]])
 bmesh.ops.recalc_face_normals(b,faces=b.faces)
 objeto(nombre+'_llanta',b)
 print('AJUSTE llanta',nombre,'centro',c.round(4),'Rext',round(Re,4),'Rrin',round(Ri,4),'ancho',round(W,4))

# 2. Nivel lejano: la malla viene en cientos de trozos y la reducción los deja
#    en astillas. Se arman cascos convexos de los bloques grandes, cada uno con
#    las islas de ciertos materiales cuyo centro cae en su caja.
def islas_de(o):
 # Trozos conectados de la malla, sin crear objetos nuevos.
 b=bmesh.new();b.from_mesh(o.data);b.verts.ensure_lookup_table();visto=set();res=[]
 for v in b.verts:
  if v.index in visto:continue
  pila=[v];visto.add(v.index);isla=[]
  while pila:
   x=pila.pop();isla.append(x.co[:])
   for e in x.link_edges:
    w=e.other_vert(x)
    if w.index not in visto:visto.add(w.index);pila.append(w)
  res.append(np.array(isla))
 b.free();return res
bloques=[ # nombre, materiales, xmin,xmax, ymin,ymax, zmin,zmax (sobre el centro de la isla)
 ('lejos_chapa_tanque',('BodyPaint',),-.2,.2,-.5,.25,.4,1.0),
 ('lejos_chapa_guardabarro',('BodyPaint',),-.1,.1,-.95,-.35,.3,.66),
 ('lejos_oscuro_asiento',('Asiento','BlackBody'),-.15,.15,.1,.95,.6,1.0),
 ('lejos_oscuro_portaplaca',('BlackPlastic',),-.1,.1,.7,1.05,.5,.85),
 ('lejos_oscuro_tablero',('BlackHardPlastic',),-.15,.15,-.6,-.4,.9,1.1),
 ('lejos_gris_faro',('GreyPlastic',),-.13,.13,-.66,-.42,.7,.96),
 ('lejos_gris_tapas',('GreyPlastic',),-.14,.14,.05,.55,.45,.8),
 ('lejos_motor',('EngineMetal','DarkGreyPlastic','BlackRoughtMetal'),-.1,.12,-.3,.15,.2,.72),
 ('lejos_metal_barrai',('MetalCromado','GreyRoughMetal'),-.13,-.04,-.75,-.35,.3,.97),
 ('lejos_metal_barrad',('MetalCromado','GreyRoughMetal'),.04,.13,-.75,-.35,.3,.97),
 ('lejos_metal_mofle',('MetalCromado',),-.2,-.05,.25,.65,.2,.5),
]
sueltas=[]
for o in [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons) and not o.name.startswith('wheel')]:
 m=mat(o).split('.')[0]
 for P in islas_de(o):sueltas.append((o,m,P,(P.min(0)+P.max(0))/2))
for nombre,mats,x0,x1,y0,y1,z0,z1 in bloques:
 V=[P for o,m,P,c in sueltas if m in mats and x0<=c[0]<=x1 and y0<=c[1]<=y1 and z0<=c[2]<=z1]
 if not V:print('AJUSTE',nombre,'vacío');continue
 V=np.vstack(V);b=bmesh.new()
 for v in V:b.verts.new(v)
 bmesh.ops.convex_hull(b,input=b.verts)
 bmesh.ops.delete(b,geom=[v for v in b.verts if not v.link_faces],context='VERTS')
 ob=objeto(nombre,b);print('AJUSTE',nombre,len(V),'vértices ->',len(ob.data.polygons),'caras')
# El manubrio como casco convexo sale como una tabla: se pone una barra delgada
# entre los puños (medidos en la malla: y=-0.28, z=1.025, puños hasta x=±0.30).
from mathutils import Matrix
b=bmesh.new();bmesh.ops.create_cube(b,size=1,matrix=Matrix.LocRotScale((0,-0.28,1.025),None,(0.6,0.035,0.035)))
objeto('lejos_oscuro_manubrio',b)
