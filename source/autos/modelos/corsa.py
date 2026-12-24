# Ajuste del Chevrolet Corsa sedán (Corsa C, "Corsa Evolution" en Colombia).
# La malla (FidwixGamer) viene sin texturas ni colores: todo el color sale de
# las reglas del json. Aquí:
#  1. Los lentes de los faros vienen en el mismo material que los vidrios:
#     se separan como objeto "faro_lente".
#  2. Las piezas internas de las puertas que atraviesan la lámina (púas a la
#     altura del pilar B) se borran.
#  3. Los emblemas redondos de la malla no son el corbatín de Chevrolet: se
#     borran y se construye el corbatín (cruz inclinada dorada sobre un borde
#     cromado) en la parrilla y en la tapa del baúl.
#  4. El ancho se corrige a la ficha (la malla sale unos 6 % más angosta).
# Coordenadas: las de la malla (Z arriba, frente hacia -Y, 1 m ≈ 3,66 u).
import bmesh,re
from mathutils import Vector
def mallas():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
def mat(o):return o.material_slots[0].material.name if o.material_slots and o.material_slots[0].material else ''
def de(m):return [o for o in mallas() if mat(o)==m]
todo=mallas()
Y0=min(v.co.y for o in todo for v in o.data.vertices);Y1=max(v.co.y for o in todo for v in o.data.vertices)
Z0=min(v.co.z for o in todo for v in o.data.vertices)
X0=-211.93                                   # eje de simetría de la malla
k=cfg['largo']/(Y1-Y0)                       # metros por unidad
def m(c):return ((c.x-X0)*k,(c.y-Y0)*k,(c.z-Z0)*k)   # a metros: x lateral, y desde la trompa, z desde el suelo
def partir(o,quitar,nombre=None):
 # Saca las caras que cumplen quitar(centro en metros): a un objeto nuevo
 # (nombre) o a la basura (None).
 me=o.data;sel=[p.index for p in me.polygons if quitar(m(p.center))]
 if not sel:return None
 if nombre:
  c=o.copy();c.data=me.copy();c.name=nombre;bpy.context.scene.collection.objects.link(c)
  b=bmesh.new();b.from_mesh(c.data);b.faces.ensure_lookup_table();s=set(sel)
  bmesh.ops.delete(b,geom=[f for f in b.faces if f.index not in s],context='FACES');b.to_mesh(c.data);b.free()
 b=bmesh.new();b.from_mesh(me);b.faces.ensure_lookup_table()
 bmesh.ops.delete(b,geom=[b.faces[i] for i in sel],context='FACES');b.to_mesh(me);b.free();me.update()
 print('corsa:',o.name,mat(o),'caras',len(sel),'->',nombre or 'borradas')
 return len(sel)

# 1. Lentes de faro (adelante de y=0,5 m) fuera del material de vidrio.
for o in de('Doorrfok1Mtl'):partir(o,lambda c:c[1]<0.5,'faro_lente')
# Espejos retrovisores (luna de espejo).
for o in de('Doorrfok0031Mtl'):partir(o,lambda c:abs(c[0])>0.74 and 1.38<c[1]<1.56,'espejo')
# 2. Púas internas que asoman por las puertas.
for o in de('Doorrfok0041Mtl')+de('Doorrfok0051Mtl'):partir(o,lambda c:abs(c[0])>0.62 and 1.15<c[1]<3.3 and c[2]<0.97)
# Quemacocos: la malla lo trae entreabierto (vidrio levantado y marco negro),
# raro en los Corsa de Bogotá. Se borran vidrio y marco y el hueco de la lámina
# se tapa rellenando su propio borde (queda a ras del techo).
hx,hy0,hy1=0.43,1.945,2.355
for o in de('Interior1Mtl'):bpy.data.objects.remove(o)
for o in de('Doorrfok0021Mtl'):partir(o,lambda c:abs(c[0])<hx and hy0<c[1]<hy1 and c[2]>1.355)
for o in de('Doorrfok0011Mtl'):
 b=bmesh.new();b.from_mesh(o.data)
 def dentro(v):x,y,z=m(v.co);return abs(x)<hx+0.03 and hy0-0.03<y<hy1+0.03 and z>1.32
 borde=[e for e in b.edges if e.is_boundary and all(dentro(v) for v in e.verts)]
 if borde:
  r=bmesh.ops.holes_fill(b,edges=borde,sides=0)
  nuevas=r['faces']
  for f in nuevas:
   if f.normal.z<0:f.normal_flip()
  # Un vértice al centro (a la altura del borde) evita triángulos largos que
  # la reducción del nivel lejano rompe.
  nuevas=bmesh.ops.poke(b,faces=nuevas)['faces']
  print('corsa: techo, bordes',len(borde),'caras de relleno',len(nuevas))
 b.to_mesh(o.data);b.free();o.data.update()

# 3. Corbatín. Se ubica el emblema original (centro y cara) y se borra.
def emblema(cond):
 pts=[]
 for o in mallas():
  if mat(o)!='Doorrfok0031Mtl':continue
  for p in o.data.polygons:
   if cond(m(p.center)):pts+=[o.data.vertices[i].co.copy() for i in p.vertices]
 lo=Vector([min(p[i] for p in pts) for i in range(3)]);hi=Vector([max(p[i] for p in pts) for i in range(3)])
 return lo,hi
frente=lambda c:abs(c[0])<0.08 and c[1]<0.25 and 0.55<c[2]<0.75
cola=lambda c:abs(c[0])<0.08 and c[1]>3.95 and 0.85<c[2]<1.0
lf,hf=emblema(frente);lt,ht=emblema(cola)
for o in de('Doorrfok0031Mtl'):partir(o,frente);partir(o,cola)
print('corsa: emblema frente',[round(x,2) for x in m(lf)],[round(x,2) for x in m(hf)],'cola',[round(x,2) for x in m(lt)],[round(x,2) for x in m(ht)])
def material(nombre,rgb):
 mt=bpy.data.materials.get(nombre) or bpy.data.materials.new(nombre);mt.use_nodes=True
 mt.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*rgb,1);return mt
def solido(nombre,mt,puntos,y0,y1):
 # Prisma de un contorno (x,z) entre y0 (pegado a la carrocería) y y1 (afuera).
 me=bpy.data.meshes.new(nombre);b=bmesh.new()
 vs=[b.verts.new((x,y0,z)) for x,z in puntos];f=b.faces.new(vs)
 r=bmesh.ops.extrude_face_region(b,geom=[f])
 for v in [g for g in r['geom'] if isinstance(g,bmesh.types.BMVert)]:v.co.y=y1
 bmesh.ops.recalc_face_normals(b,faces=b.faces);bmesh.ops.triangulate(b,faces=b.faces[:])
 b.loops.layers.uv.new('UVMap');b.to_mesh(me);b.free()
 o=bpy.data.objects.new(nombre,me);me.materials.append(mt);bpy.context.scene.collection.objects.link(o);return o
def corbatin(ancho,cx,cz):
 # Contorno del corbatín de ancho 1 (alto ~0,38), cizallado como el real.
 def e(x0,z):return x0+0.2*z
 P=[(e(-.5,.095),.095),(e(-.15,.095),.095),(e(-.15,.19),.19),(e(.15,.19),.19),(e(.15,.095),.095),(e(.5,.095),.095),
    (e(.5,-.095),-.095),(e(.15,-.095),-.095),(e(.15,-.19),-.19),(e(-.15,-.19),-.19),(e(-.15,-.095),-.095),(e(-.5,-.095),-.095)]
 return [(cx+x*ancho,cz+z*ancho) for x,z in P]
cromo=material('emblema_cromo',(0.62,0.63,0.64));oro=material('emblema_oro',(0.62,0.40,0.07))
u=1/k   # unidades por metro
for lado,lo,hi,ancho,sg in(('frente',lf,hf,0.165,-1),('cola',lt,ht,0.14,1)):
 cx=X0;cz=(lo.z+hi.z)/2
 base=hi.y if sg>0 else lo.y          # cara del emblema viejo: el nuevo queda a ras de ella
 base-=sg*0.012*u                      # un poco hundido para que no flote
 solido('emblema_cromo_'+lado,cromo,corbatin(ancho*u,cx,cz),base,base+sg*0.020*u)
 solido('emblema_oro_'+lado,oro,[(cx+(x-cx)*0.84,cz+(z-cz)*0.72) for x,z in corbatin(ancho*u,cx,cz)],base,base+sg*0.026*u)

# 4. Ancho a la ficha, medido en la lámina por debajo de los espejos.
xs=[v.co.x for o in de('Doorrfok0011Mtl') for v in o.data.vertices if (v.co.z-Z0)*k<0.88]
fx=cfg['ancho']/(k*(max(xs)-min(xs)))
print('corsa: ancho de la malla',round(k*(max(xs)-min(xs)),3),'factor',round(fx,4))
for o in mallas():
 for v in o.data.vertices:v.co.x=X0+(v.co.x-X0)*fx
 o.data.update()

# 5. Ruedas: la malla trae rines grandes (radio ~0,33 m); el Corsa sedán usa
#    185/60 R14-R15 (radio ~0,29-0,30 m). Se escalan en alto y largo a 0,30 m
#    alrededor del punto de apoyo: la carrocería queda a la misma altura y el
#    hueco del guardabarros se abre como en el real.
ejes=[]
for o in de('Tire1Mtl'):
 ys=[v.co.y for v in o.data.vertices];zs=[v.co.z for v in o.data.vertices]
 ejes.append(((min(ys)+max(ys))/2,min(zs),(max(zs)-min(zs))/2))
fr=0.30/(k*np.mean([e[2] for e in ejes]))
print('corsa: radio de rueda de la malla',round(k*np.mean([e[2] for e in ejes]),3),'factor',round(fr,3))
for nombre in('Tire1Mtl','Wheel0021Mtl','Disc1Mtl','Caliper1Mtl','Hub1Mtl'):
 for o in de(nombre):
  for v in o.data.vertices:
   yc,zb,_=min(ejes,key=lambda e:abs(e[0]-v.co.y))
   v.co.y=yc+(v.co.y-yc)*fr;v.co.z=zb+(v.co.z-zb)*fr
  o.data.update()
