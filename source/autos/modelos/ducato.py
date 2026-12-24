# Ajuste de ducato (malla "2014 Fiat Ducato" de razor24, furgón L1H1).
# Coordenadas de la malla: Z arriba, frente hacia -Y, conductor en +X, unidades
# de la malla (~1 cm). El emblema de FIAT viene completo adelante (parrilla) y
# atrás (puerta trasera izquierda), pero repartido en cromo, plástico negro y
# pintura. Aquí se separa en dos piezas propias: aro y letras cromadas
# ("emblema_cromo") y fondo rojo esmaltado ("emblema_fondo"), como el escudo
# de la Ducato X290. También se aparta el tercer stop, que en el nivel lejano
# se veía a través del parabrisas.

def islas(me):
 nv=len(me.vertices);nf=len(me.polygons)
 co=np.empty(nv*3);me.vertices.foreach_get('co',co);co=co.reshape(-1,3)
 # Las caras pueden tener más de 3 vértices: se arman aristas cara a cara.
 ls=np.empty(len(me.loops),dtype=np.int64);me.loops.foreach_get('vertex_index',ls)
 st=np.empty(nf,dtype=np.int64);me.polygons.foreach_get('loop_start',st)
 tot=np.empty(nf,dtype=np.int64);me.polygons.foreach_get('loop_total',tot)
 cara=np.repeat(np.arange(nf),tot)
 et=np.arange(nv)
 while True:
  m=np.full(nf,nv);np.minimum.at(m,cara,et[ls])
  nuevo=et.copy();np.minimum.at(nuevo,ls,m[cara]);nuevo=nuevo[nuevo]
  if np.array_equal(nuevo,et):break
  et=nuevo
 lab=np.full(nf,nv);np.minimum.at(lab,cara,et[ls])
 _,lab=np.unique(lab,return_inverse=True)
 L=lab.max()+1;P=co[ls];lv=cara
 mn=np.full((L,3),1e9);mx=np.full((L,3),-1e9)
 for k in range(3):np.minimum.at(mn[:,k],lab[lv],P[:,k]);np.maximum.at(mx[:,k],lab[lv],P[:,k])
 cen=np.empty(nf*3);me.polygons.foreach_get('center',cen)
 return lab,mn,mx,cen.reshape(-1,3)

def partir(o,clases,nombres):
 # clases: índice por cara (0 se queda en el objeto); nombres[i] para i>=1.
 if not (clases>0).any():return
 me=o.data;base=o.material_slots[0].material
 for n in nombres[1:]:
  mt=bpy.data.materials.get(n) or base.copy();mt.name=n;me.materials.append(mt)
 me.polygons.foreach_set('material_index',clases.astype(np.int32));me.update()
 activar(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
 bpy.ops.mesh.separate(type='MATERIAL');bpy.ops.object.mode_set(mode='OBJECT')
 for x in [x for x in bpy.data.objects if x.type=='MESH' and x.name.startswith(o.name.split('.')[0])]:
  mt=x.material_slots[x.data.polygons[0].material_index].material if len(x.data.polygons) else None
  if mt and mt.name in nombres[1:]:
   # El conversor toma el primer material: se pone el propio en el primer puesto.
   x.name='ducato-14_'+mt.name;x.material_slots[0].material=mt

# Cajas de los dos emblemas (unidades de la malla) y centro del disco (x, z).
CAJAS=[((-7.2,-246,78.8),(7.2,-234,92.6),(0.0,85.45)),
       ((35,239,115.5),(48,243,128.2),(41.5,121.85))]
def en_emblema(mn,mx):
 r=np.full(len(mn),-1)
 for i,(lo,hi,_) in enumerate(CAJAS):r[np.all(mn>=lo,1)&np.all(mx<=hi,1)]=i
 return r

for o in [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]:
 n=o.name
 if not any(s in n for s in('exterior_chrome','exterior_black_plastic','exterior_varnish','brakelights_glass')):continue
 lab,mn,mx,cen=islas(o.data);cl=np.zeros(len(lab),dtype=np.int64)
 if 'brakelights' in n:
  cl[(mn[lab,2]>180)]=1;print('tercer stop',n,int(cl.sum()))
  partir(o,cl,['','tercer_stop']);continue
 e=en_emblema(mn,mx)[lab];dentro=e>=0
 if 'chrome' in n or 'varnish' in n:
  cl[dentro]=1
 else:
  # Plástico negro del emblema: el disco interior es el fondo rojo; el canto
  # del soporte, más ancho que el aro, sigue negro.
  for i,(_,_,(cx,cz)) in enumerate(CAJAS):
   s=e==i;r=np.hypot(cen[:,0]-cx,cen[:,2]-cz)
   cl[s&(r<5.0)]=2
 # Piezas menudas de plástico negro y de pintura (tornillos, clips, tapas):
 # aparte para dejarlas fuera del nivel lejano, donde la reducción las vuelve
 # astillas y le quita triángulos a la silueta.
 if 'chrome' not in n:
  cl[(cl==0)&((mx-mn).max(1)[lab]<25)]=3
 print('emblema',n,{k:int((cl==k).sum()) for k in(1,2,3)})
 partir(o,cl,['','emblema_cromo','emblema_fondo','negro_menudo' if 'plastic' in n else 'chapa_menuda'])
