# Ajuste de la Bajaj Pulsar 135 LS (malla de EmanuelRestrepoVelez).
# La malla trae solo 7 materiales con texturas pintadas, así que las piezas se
# separan por islas (trozos sueltos) y se renombran según su sitio:
#   rin_    lo que gira con cada rueda: llanta, rin, radios, disco, piñón.
#   faro0_  farolas delanteras (vidrio bajo el visor).
#   faro1_  stop trasero.  faro2_ direccionales.
#   visor_  visor y vidrio del tablero.
#   pieza_  el resto (se clasifica por material en el JSON).
# Unidades de la malla original (frente +Y, Z arriba): ejes de las ruedas en
# y=313 y y=-299, z=144.5; radio de la llanta 144.5.
import math
ejes=[(313.0,144.5),(-299.0,144.5)];R=144.5
def puntos(o):
 P=np.empty(len(o.data.vertices)*3);o.data.vertices.foreach_get('co',P);return P.reshape(-1,3)
def etiqueta(o,mt):
 P=puntos(o);x,y,z=P[:,0],P[:,1],P[:,2]
 if mt=='glass':
  if z.max()<450 and y.min()>260:return 'faro0'
  return 'visor'
 if mt=='luces':
  if y.min()>150 or (y.max()<-360 and np.abs(x).min()>40):return 'faro2'
  return 'faro1'
 if mt in('caucho','aluminio','aluminio_0','plastico'):
  for ey,ez in ejes:
   d=np.hypot(y-ey,z-ez)
   if d.max()<=R*1.02 and np.abs(x).max()<=40:
    cy=(y.min()+y.max())/2-ey;cz=(z.min()+z.max())/2-ez
    if (abs(cy)<8 and abs(cz)<8) or np.abs(x).max()<=14:return 'rin'
 return 'pieza'
for o in [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]:
 activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
 bpy.ops.mesh.separate(type='LOOSE');bpy.ops.object.mode_set(mode='OBJECT')
cuenta={}
for o in [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]:
 mt=next((s.material.name for s in o.material_slots if s.material),'-')
 e=etiqueta(o,mt);o.name=e+'_'+mt;cuenta[(e,mt)]=cuenta.get((e,mt),0)+len(o.data.polygons)
for k,v in sorted(cuenta.items()):print('AJUSTE',k,v)
# Nivel lejano: la malla viene en miles de trozos sueltos y la reducción los
# deja en astillas. Para lejos se arman cascos convexos de los bloques grandes
# (tanque, colas, asientos, horquilla, motor...), cada uno de las islas cuyo
# centro cae en su caja (unidades de la malla original).
import bmesh
def caja(o):
 P=puntos(o);return P,(P.min(0)+P.max(0))/2
bloques=[ # nombre, materiales, xmin,xmax, ymin,ymax, zmin,zmax (sobre el centro de la isla)
 ('lejos_chapa_tanque',('plastico_0',),-90,90,-60,245,285,470),
 ('lejos_chapa_lados',('plastico_0',),-90,90,-185,0,245,352),
 ('lejos_chapa_cola',('plastico_0',),-90,90,-440,-130,350,490),
 ('lejos_chapa_guardabarro',('plastico_0',),-40,40,270,420,235,310),
 ('lejos_chapa_mascara',('plastico_0',),-95,95,210,330,355,455),
 ('lejos_oscuro_asiento',('caucho',),-70,70,-215,5,350,440),
 ('lejos_oscuro_asiento2',('caucho',),-70,70,-380,-200,410,490),
 ('lejos_oscuro_bajocola',('plastico',),-45,45,-330,-60,165,400),
 ('lejos_oscuro_placa',('caucho','aluminio'),-35,35,-470,-340,130,300),
 ('lejos_oscuro_horqd',('aluminio',),15,45,150,330,130,420),
 ('lejos_oscuro_horqi',('aluminio',),-45,-15,150,330,130,420),
 ('lejos_oscuro_manubrio',('aluminio','caucho'),-190,190,100,200,440,500),
 ('lejos_oscuro_basculad',('aluminio',),20,50,-350,-40,100,215),
 ('lejos_oscuro_basculai',('aluminio',),-50,-20,-350,-40,100,215),
 ('lejos_motor_bloque',('aluminio_0','plastico'),-100,100,-80,115,110,320),
 ('lejos_motor_mofle',('plastico','aluminio'),50,100,-330,-100,120,275),
]
islas=[]
for o in [o for o in bpy.data.objects if o.type=='MESH' and o.name.startswith('pieza_')]:
 mt=next((s.material.name for s in o.material_slots if s.material),'-');P,c=caja(o);islas.append((mt,P,c))
for nombre,mats,x0,x1,y0,y1,z0,z1 in bloques:
 V=[P for mt,P,c in islas if mt in mats and x0<=c[0]<=x1 and y0<=c[1]<=y1 and z0<=c[2]<=z1]
 if not V:print('AJUSTE',nombre,'vacío');continue
 V=np.vstack(V);b=bmesh.new()
 for v in V:b.verts.new(v)
 bmesh.ops.convex_hull(b,input=b.verts)
 suelto=[v for v in b.verts if not v.link_faces]
 bmesh.ops.delete(b,geom=suelto,context='VERTS')
 me=bpy.data.meshes.new(nombre);b.to_mesh(me);b.free()
 ob=bpy.data.objects.new(nombre,me);bpy.context.scene.collection.objects.link(ob)
 print('AJUSTE',nombre,len(V),'vértices ->',len(me.polygons),'caras')
