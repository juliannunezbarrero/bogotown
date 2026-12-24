# Ajuste del Volkswagen T-Cross (malla d8417fa1 de Levi, "TSI LEGEND 2026").
# Coordenadas de la malla: Z arriba, frente hacia -Y (y=-2.10), cola en
# y=2.12, suelo en z=0.056. La base es el T-Cross chino de SAIC-VW (trae
# "上汽大众" y "280 TSI" en la cola) con detalles rojos inventados por el autor:
# el material "chrome" es rojo. Aquí se apartan los emblemas VW de adelante y
# atrás, se quitan las letras chinas, el "280 TSI" y el letrero de las placas
# de la malla (queda el fondo negro; el juego pone sus placas encima), y se separan las luces que vienen pintadas en la
# textura de calcomanías (BADG): stops, barra de LED que une los stops y
# tercer stop.
import bmesh
def mallas():return [o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)]
def obj(nombre):return bpy.data.objects.get(nombre)

def separar(o,etiqueta_cara):
 # Reparte las caras de o en objetos nuevos según etiqueta_cara(cara, isla).
 # None deja la cara en o; 'borrar' la elimina; otra etiqueta crea un objeto
 # con ese nombre (mismo material).
 b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table()
 isla={};n=0
 for f in b.faces:
  if f.index in isla:continue
  pila=[f];isla[f.index]=n;caras=[]
  while pila:
   g=pila.pop();caras.append(g)
   for e in g.edges:
    for h in e.link_faces:
     if h.index not in isla:isla[h.index]=n;pila.append(h)
  n+=1
 cajas={}
 for f in b.faces:
  P=np.array([v.co[:] for v in f.verts]);k=isla[f.index]
  a=cajas.setdefault(k,[P.min(0),P.max(0)]);a[0]=np.minimum(a[0],P.min(0));a[1]=np.maximum(a[1],P.max(0))
 etiquetas={f.index:etiqueta_cara(np.array(f.calc_center_median()[:]),cajas[isla[f.index]]) for f in b.faces}
 b.free()
 for et in sorted({e for e in etiquetas.values() if e not in(None,'borrar')}):
  c=o.copy();c.data=o.data.copy();c.name=et;bpy.context.scene.collection.objects.link(c)
  b=bmesh.new();b.from_mesh(c.data);b.faces.ensure_lookup_table()
  bmesh.ops.delete(b,geom=[f for f in b.faces if etiquetas[f.index]!=et],context='FACES');b.to_mesh(c.data);b.free();c.data.update()
 b=bmesh.new();b.from_mesh(o.data);b.faces.ensure_lookup_table()
 bmesh.ops.delete(b,geom=[f for f in b.faces if etiquetas[f.index] is not None],context='FACES');b.to_mesh(o.data);b.free();o.data.update()

# Emblema delantero: la W y el aro (cromo, rojo en la malla) salen de la
# parrilla; el disco negro de fondo sale del plástico del frente.
separar(obj('Object_83'),lambda c,k:'emblemaF' if abs(c[0])<0.12 else None)
separar(obj('Object_56'),lambda c,k:'emblemaF_fondo' if abs(c[0])<0.12 and c[1]<-1.93 and 0.72<c[2]<0.9 else None)
# Cola: W del emblema arriba, letras "T-CROSS" abajo; "280 TSI" a la derecha
# (el T-Cross colombiano no lo lleva) se borra.
separar(obj('Object_335'),lambda c,k:'borrar' if c[0]>0.3 else 'emblemaT' if abs(c[0])<0.06 and c[2]>0.975 else 'letras')
bpy.data.objects.remove(obj('Object_338'))          # "上汽大众"
def badg_cola(c,k):
 mn,mx=k
 if c[2]>1.4:return 'stop3'                          # tercer stop
 if mx[0]-mn[0]<0.11 and mn[2]>0.97 and mx[2]<1.08:return 'emblemaT_fondo'
 if mn[2]<0.82:return 'portaplaca'                    # placa "T-Cross"
 if mn[2]>1.03 and mx[2]<1.085 and mx[0]-mn[0]>0.4:return 'barra'   # LED que une los stops
 return None
separar(obj('Object_341'),badg_cola)
def badg(c,k):
 mn,mx=k
 if c[1]>1.6 and min(abs(mn[0]),abs(mx[0]))>0.54 and mn[2]>0.86:return 'stops'
 if c[1]<-2.05 and abs(c[0])<0.25 and mn[2]>0.44 and mx[2]<0.62:return 'portaplaca'  # placa delantera
 return None
separar(obj('Object_182'),badg)
