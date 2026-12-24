# Ajuste de urvan (malla de Mercedes-Benz Sprinter W906 2006, furgón techo alto).
# La malla trae todo en atlas de textura. Aquí se parten los materiales por el
# color del atlas en cada cara: luces de freno, direccionales y reversa salen
# de "Chassis" y "Phare"; lo oscuro de "Carrosserie" pasa a moldura.
# Coordenadas de Blender de la malla original (metros, Z arriba, frente -Y).
import bmesh
# Selección por caras: en modo vértice se colarían caras vecinas al separar.
bpy.context.tool_settings.mesh_select_mode=(False,False,True)
def imagen_base(mt):
 b=mt.node_tree.nodes.get('Principled BSDF')
 n=b.inputs['Base Color'].links[0].from_node
 while n.type!='TEX_IMAGE':n=[i for i in n.inputs if i.is_linked][0].links[0].from_node
 im=n.image;w,h=im.size;px=np.empty(w*h*4,dtype=np.float32);im.pixels.foreach_get(px)
 return px.reshape(h,w,4)[:,:,:3]
def colores(o,px):
 # Color medio de cada cara: centro y puntos entre el centro y las esquinas.
 h,w,_=px.shape;me=o.data;uv=me.uv_layers.active.data;C=[]
 for p in me.polygons:
  U=np.array([uv[i].uv[:] for i in p.loop_indices]);c=U.mean(0)
  m=np.vstack([c,(U+c)/2])%1
  C.append(px[np.minimum((m[:,1]*h).astype(int),h-1),np.minimum((m[:,0]*w).astype(int),w-1)].mean(0))
 return np.array(C)
def partir(o,etiquetas):
 # etiquetas: arreglo de nombres por cara ('' se queda). Cada grupo sale como
 # objeto nuevo con material copia llamado <material>_<etiqueta>.
 mt=o.material_slots[0].material
 for e in sorted(set(etiquetas)-{''}):
  sel=np.array([x==e for x in etiquetas])
  if sel.all():
   nuevo=mt.copy();nuevo.name=mt.name+'_'+e;o.material_slots[0].material=nuevo;return
  antes=set(bpy.data.objects)
  activar(o);bpy.ops.object.mode_set(mode='EDIT')
  bm=bmesh.from_edit_mesh(o.data);bm.faces.ensure_lookup_table()
  for v in bm.verts:v.select=False
  for x in bm.edges:x.select=False
  for f in bm.faces:f.select=False
  for f in bm.faces:
   if sel[f.index]:f.select_set(True)
  bmesh.update_edit_mesh(o.data)
  bpy.ops.mesh.separate(type='SELECTED');bpy.ops.object.mode_set(mode='OBJECT')
  nuevo=mt.copy();nuevo.name=mt.name+'_'+e
  for x in set(bpy.data.objects)-antes:
   x.name=o.name+'_'+e;x.material_slots[0].material=nuevo
  etiquetas=[x for x,s in zip(etiquetas,sel) if not s]
def borrar_caras(o,quitar):
 if not quitar.any():return
 b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table()
 bmesh.ops.delete(b,geom=[b.faces[i] for i in np.nonzero(quitar)[0]],context='FACES')
 b.to_mesh(o.data);b.free();o.data.update()
def centros(o):
 n=len(o.data.polygons);C=np.empty(n*3);o.data.polygons.foreach_get('center',C);return C.reshape(-1,3)
mallas=[o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
for o in mallas:
 mt=o.material_slots[0].material if o.material_slots else None
 if mt is None:continue
 if mt.name=='Autre':
  # Detrás de la cola: estribo, bola de remolque y una pieza suelta a un metro.
  # Se borran las islas completas que pasan del parachoques (y>2.93).
  b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table();isla=np.full(len(b.faces),-1);k=0
  for f in b.faces:
   if isla[f.index]>=0:continue
   pila=[f];isla[f.index]=k
   while pila:
    g=pila.pop()
    for e in g.edges:
     for h in e.link_faces:
      if isla[h.index]<0:isla[h.index]=k;pila.append(h)
   k+=1
  ymax=np.full(k,-9.0)
  for f in b.faces:ymax[isla[f.index]]=max(ymax[isla[f.index]],max(v.co.y for v in f.verts))
  b.free()
  borrar_caras(o,ymax[isla]>2.93)
mallas=[o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
for o in mallas:
 mt=o.material_slots[0].material
 if mt.name not in('Chassis','Phare','Carrosserie','Autre'):continue
 px=imagen_base(mt);C=colores(o,px);X=centros(o)
 r,g,b=C[:,0],C[:,1],C[:,2];claro=C.min(1)
 rojo=(r>.25)&(r>1.8*g)&(r>1.8*b)
 ambar=(r>.4)&(g>.15)&(b<.6*g)&(r>1.3*g)&~rojo
 if mt.name=='Chassis':
  # Calavera vertical en cada esquina de la cola: rojo es freno, blanco reversa.
  cal=(X[:,1]>2.6)&(np.abs(X[:,0])>.8)&(X[:,2]>-.8)
  e=np.where(cal&rojo,'stop',np.where(cal&(claro>.7),'reversa',''))
 elif mt.name=='Phare':
  e=np.where(ambar|rojo,'direccional','')
 elif mt.name=='Carrosserie':
  e=np.where(claro<.45,'oscuro','')
 else:
  # Tercer stop en lo alto de las puertas traseras.
  e=np.where((X[:,1]>2.7)&(X[:,2]>1)&(rojo|ambar),'stop','')
 print('partir',o.name,{k:int((e==k).sum()) for k in set(e)})
 partir(o,list(e))
