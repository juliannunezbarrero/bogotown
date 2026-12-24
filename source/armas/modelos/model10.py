# Ajuste del Smith & Wesson Model 10 (EdSwinbourne). La malla trae 15 objetos
# con un solo material ("lambert1", con textura) y nombres sin sentido
# ("defaultMaterial.0xx"); sus padres, que sí tenían nombre, ya se soltaron.
# Aquí se reconocen por su caja en coordenadas de la malla (cañón hacia +Y,
# arriba +Z, unidades propias: el arma mide 22,2 de largo) y se renombran:
#  - las cuatro balas sueltas del suelo (todo bajo z=4,2) se borran;
#  - la cacha de madera (la única pieza detrás de y=0) pasa a "cacha";
#  - el tambor, el armazón y el cañón tienen nombre propio para repartir
#    triángulos; el resto (martillo, gatillo, miras, varilla, tornillos,
#    retén del tambor) queda como "piezas".
#
# Escala. Tomando el tambor como regla (3,42 unidades = 37 mm del tambor real,
# o sea 10,82 mm por unidad) la malla trae un cañón de 4,7" y la parte de
# atrás (armazón y cacha) un 12 % más corta que la real. Aquí se acorta el
# cañón a 4" (101,6 mm desde la cara del tambor) y "largo" en el .json queda
# en 0,222 m: así tambor, cañón y alto quedan en su medida real y lo único
# corto es el largo total (por esa parte trasera compacta de la malla).
import bmesh
U=10.82  # mm por unidad de la malla
def caja(o):
 P=np.array([tuple(v.co) for v in o.data.vertices]);return P.min(0),P.max(0)
for o in [x for x in bpy.data.objects if x.type=='MESH' and len(x.data.polygons)]:
 mn,mx=caja(o);n=len(o.data.polygons)
 if mx[2]<4.2:bpy.data.objects.remove(o);continue
 if mn[1]<0:o.name='cacha'
 elif n==6000:o.name='tambor'
 elif n==3510:o.name='armazon'
 elif mx[1]>21:o.name='canon'
 else:o.name='piezas'

# Tambor a la medida real de armazón K en .38 (37 mm de diámetro, 39,6 mm de
# largo): el diámetro ya está; el largo se estira sobre su propio centro.
t=bpy.data.objects['tambor'];P=np.array([tuple(v.co) for v in t.data.vertices])
c=(P.min(0)+P.max(0))/2;P=c+(P-c)*np.array([1,39.6/U/(P[:,1].max()-P[:,1].min()),1])
t.data.vertices.foreach_set('co',P.ravel());t.data.update()
cara=P[:,1].max()  # cara delantera del tambor

# La cacha de la malla mide 17,7 mm de ancho, apenas 2 mm por lado más que el
# armazón de la empuñadura (13,2 mm, que sí es el real de un armazón K): unas
# cachas de madera de un Model 10 rondan 25 mm. Se ensancha 1,4 veces a lo ancho.
g=bpy.data.objects['cacha'];P=np.array([tuple(v.co) for v in g.data.vertices]);P[:,0]*=1.4
g.data.vertices.foreach_set('co',P.ravel());g.data.update()

# Cañón a 4". Entre el final de la uña de la varilla (y≈17,25) y la mira
# delantera (y≈19,15) el cañón es un tubo sin vértices intermedios: todo lo que
# está delante de y=18 (boca y mira) se corre hacia atrás y el tubo se acorta.
boca=max(caja(o)[1][1] for o in bpy.data.objects if o.type=='MESH')
corte=boca-(cara+101.6/U)
for o in [x for x in bpy.data.objects if x.type=='MESH']:
 P=np.array([tuple(v.co) for v in o.data.vertices]);P[P[:,1]>18,1]-=corte
 o.data.vertices.foreach_set('co',P.ravel());o.data.update()

# La ventana del armazón (y 6,35..10,40, z 7,75..11,40) es más grande que el
# tambor y por las rendijas se veía el fondo de lado a lado. Se cierra con una
# placa delgada en el plano medio del armazón, escondida tras el tambor y
# dentro del armazón: por la rendija se ve oscura, como sombra.
me=bpy.data.meshes.new('fondo');b=bmesh.new()
bmesh.ops.create_cube(b,size=1.0)
for v in b.verts:v.co=[v.co[i]*s+d for i,(s,d) in enumerate(zip((0.16,4.15,3.75),(0,8.375,9.575)))]
b.to_mesh(me);b.free()
bpy.context.scene.collection.objects.link(bpy.data.objects.new('fondo',me))
for o in [x for x in bpy.data.objects if x.type=='MESH']:
 o.data.calc_loop_triangles();mn,mx=caja(o)
 print('AJUSTE',o.name,'tris',len(o.data.loop_triangles),'y',round(mn[1],2),round(mx[1],2),'z',round(mn[2],2),round(mx[2],2))
Y=[caja(o) for o in bpy.data.objects if o.type=='MESH']
print('AJUSTE cañón acortado',round(corte,3),'unidades; largo total',round((max(b[1][1] for b in Y)-min(b[0][1] for b in Y))*U/1000,4),'m (debe ser "largo")')
