# Ajuste del Suzuki Vitara LY (malla de TuMankito77, juego para Unity).
# Ejes de la malla: frente -Y, izquierda del carro en +X, Z arriba
# (unidades de la malla, ~2.22 veces el tamaño real).
# La malla trae pocos materiales con texturas atlas pintadas a mano:
#   CarExtirior  pintura roja, plásticos negros, cromos y grises en uno solo.
#   CarGlass     vidrios (oscuro), tapas de faros (blanco), calaveras (rojo,
#                ámbar y blanco de reversa).
#   CarGlass.001 interiores de los faros (reflector y proyector azul) y de las
#                calaveras (tapados por la tapa roja).
# Cada cara se clasifica por el color de la textura bajo ella y por su
# posición, y pasa a un material derivado "<material>_<etiqueta>".
import bmesh, colorsys

def imagen(mt):
 b = mt.node_tree.nodes.get('Principled BSDF')
 n = b.inputs['Base Color'].links[0].from_node
 im = n.image; w, h = im.size
 px = np.empty(w*h*4, dtype=np.float32); im.pixels.foreach_get(px)
 return im, px.reshape(h, w, 4)

def clase(c):
 hh, s, v = colorsys.rgb_to_hsv(*c[:3])
 if s > 0.5 and v > 0.2:
  if hh < 0.03 or hh > 0.95: return 'rojo'
  if hh < 0.15: return 'naranja'
  if 0.45 < hh < 0.7: return 'azul'
  return 'otro'
 if v > 0.7: return 'blanco'
 if v > 0.25: return 'gris'
 return 'negro'

def etiqueta_ext(k, comp, ext, x, y, z):
 # Ojo de gato rojo en las esquinas del bómper trasero.
 if k == 'rojo' and y > 4.3 and z < 1.45 and abs(x) > 0.95: return 'catadioptrico'
 # Manijas del color de la carrocería: 3536 caras cada una. Van aparte para
 # reducirlas sin quitarle triángulos al resto de la pintura.
 if k == 'rojo' and comp > 3000 and ext < 1.2 and abs(x) > 1.84 and 2.0 < z < 2.3: return 'manija'
 # Pintura de la cola (de la rueda trasera hacia atrás): costado trasero y
 # portón, con superficies curvas que al reducir parejo quedan con reflejos
 # dentados. Va aparte para darle más triángulos.
 if k == 'rojo' and y > 2.3: return 'pinturatras'
 if k == 'rojo': return 'pintura'
 # Luna del espejo: la cara blanca que mira atrás en la carcasa negra.
 if k == 'blanco' and abs(x) > 1.75 and -1.4 < y < -1.2 and z > 2.4: return 'espejo'
 # Bañeras negras bajo la carrocería (guardafangos interiores y costados,
 # trozos de 2432 y 2816 caras): quedan a ras de la pintura y, reducidas,
 # la atraviesan como dientes negros. Van aparte y se meten hacia adentro.
 if comp in (2432, 2816) and z < 1.8: return 'banera'
 return None

def etiqueta_vidrio(k, comp, ext, x, y, z):
 if k == 'negro': return 'vidrio'
 if y > 3.3:
  if k == 'naranja': return 'direccional'
  if k == 'blanco': return 'reversa'
  return 'stop'
 if y < -3.3:
  # Tapas transparentes de los faros (trozos de 192 caras): se omiten para
  # que se vea el interior del faro.
  if comp >= 180 and ext < 1.2 and z > 1.6: return 'tapa'
  if k == 'naranja': return 'direccional'
  return 'faro'
 return 'vidrio'

def etiqueta_int_faro(k, comp, ext, x, y, z):
 return 'faro' if y < 0 else 'calavera'

reglas = {'CarExtirior': etiqueta_ext, 'CarGlass': etiqueta_vidrio, 'CarGlass.001': etiqueta_int_faro}
nuevos = {}
def derivado(m, n):
 k = m.name + '_' + n
 if k not in nuevos:
  c = m.copy(); c.name = k; nuevos[k] = c
 return nuevos[k]

for o in [o for o in bpy.data.objects if o.type == 'MESH' and len(o.data.polygons)]:
 m = o.active_material
 if m is None or m.name not in reglas: continue
 f_et = reglas[m.name]
 _, px = imagen(m); h, w, _ = px.shape
 me = o.data
 bm = bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table()
 uv = bm.loops.layers.uv.active
 # Tamaño del trozo suelto de cada cara.
 comp = np.zeros(len(bm.faces), dtype=np.int64); visto = np.zeros(len(bm.faces), bool)
 extension = np.zeros(len(bm.faces))
 for f in bm.faces:
  if visto[f.index]: continue
  pila = [f]; visto[f.index] = True; grupo = []
  while pila:
   g = pila.pop(); grupo.append(g.index)
   for e in g.edges:
    for f2 in e.link_faces:
     if not visto[f2.index]: visto[f2.index] = True; pila.append(f2)
  comp[grupo] = len(grupo)
  P = np.array([bm.faces[i].calc_center_median()[:] for i in grupo])
  extension[grupo] = (P.max(0) - P.min(0)).max()
 dest = []
 for f in bm.faces:
  U = np.array([l[uv].uv[:] for l in f.loops]); c = U.mean(0)
  muestras = np.vstack([c, (U + c) / 2]) % 1
  ks = [clase(px[min(int(v_*h), h-1), min(int(u_*w), w-1)]) for u_, v_ in muestras]
  k = ks[0] if ks.count(ks[0]) * 2 >= len(ks) else max(set(ks), key=ks.count)
  # Bordes de chapa: pintura si al menos la mitad de las muestras son rojas.
  if m.name == 'CarExtirior' and ks.count('rojo') * 2 >= len(ks): k = 'rojo'
  x, y, z = f.calc_center_median()
  dest.append(f_et(k, comp[f.index], extension[f.index], x, y, z))
 bm.free()
 cuenta = {}
 for d in dest: cuenta[d] = cuenta.get(d, 0) + 1
 print('AJUSTE', m.name, cuenta)
 for n in set(d for d in dest if d):
  me.materials.append(derivado(m, n))
 idx = {me.materials[i].name: i for i in range(len(me.materials))}
 for p, d in zip(me.polygons, dest):
  if d: p.material_index = idx[m.name + '_' + d]
 me.update()
 activar(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
 bpy.ops.mesh.separate(type='MATERIAL'); bpy.ops.object.mode_set(mode='OBJECT')

# Cada objeto separado conserva todas las ranuras: dejar solo la que usa,
# para que la regla "objeto|material" lea el material correcto.
for o in [o for o in bpy.data.objects if o.type == 'MESH' and len(o.data.polygons)]:
 usados = set(p.material_index for p in o.data.polygons)
 if len(usados) == 1 and len(o.data.materials) > 1:
  mm = o.data.materials[usados.pop()]
  for p in o.data.polygons: p.material_index = 0
  o.data.materials.clear(); o.data.materials.append(mm)

# Bañeras: 3 % más angostas hacia el centro (unos 2,5 cm reales por lado),
# para que no asomen por la pintura después de reducir.
for o in [o for o in bpy.data.objects if o.type == 'MESH' and o.active_material and o.active_material.name == 'CarExtirior_banera']:
 o.data.transform(Matrix.Diagonal((0.97, 1.0, 1.0, 1.0)))

# El conversor promedia la textura en bloques de 8x8: el rojo de la pintura
# se correría a los bordes de molduras y cromos. Ya separada la pintura, el
# rojo del atlas exterior (solo en memoria) pasa a negro de moldura.
im, px = imagen(bpy.data.materials['CarExtirior'])
mx = px[:, :, :3].max(2); mn = px[:, :, :3].min(2); s = (mx - mn) / np.maximum(mx, 1e-6)
rojo = (s > 0.5) & (mx > 0.2) & (px[:, :, 0] == mx)
px[rojo, :3] = [0.018, 0.018, 0.02]
im.pixels.foreach_set(px.ravel()); im.update()

# Emblema de Suzuki (la S angulosa) en cromo, construido aquí: el de la
# parrilla viene pintado en la textura de una placa oscura y al promediarla
# no se lee; el de atrás es un trozo diminuto. Se pone delante de cada uno,
# a ras: adelante sobre el hexágono negro de la parrilla (unos 13 cm de alto
# real con el marco), atrás en el centro del portón.
def emblema_s(cx, cy, cz, alto, frente, pendiente=0.0):
 # Línea central de la S en un cuadro unitario; trazo de 0,2 del alto.
 linea = [(0.42, 0.40), (-0.05, 0.40), (-0.40, 0.12), (0.40, -0.12), (0.05, -0.40), (-0.42, -0.40)]
 grueso = 0.2; prof = 0.012
 lado = 1 if frente < 0 else -1          # x del dibujo hacia la derecha de quien mira
 bm = bmesh.new()
 def punto(u, v, d):
  # pendiente: cuánto se mete la superficie por unidad de altura (el portón
  # se inclina hacia adelante arriba), para que la S quede a ras entera.
  return (cx + lado*u*alto, cy + frente*(d - pendiente*v*alto), cz + v*alto)
 def prisma(poli):
  a = [bm.verts.new(punto(u, v, 0)) for u, v in poli]
  b = [bm.verts.new(punto(u, v, prof)) for u, v in poli]
  cara = bm.faces.new(b)
  for i in range(len(poli)):
   j = (i+1) % len(poli)
   bm.faces.new((a[i], a[j], b[j], b[i]))
 for (x0, y0), (x1, y1) in zip(linea, linea[1:]):
  dx, dy = x1-x0, y1-y0; l = (dx*dx+dy*dy) ** 0.5
  nx, ny = -dy/l*grueso/2, dx/l*grueso/2
  ex, ey = dx/l*grueso/2, dy/l*grueso/2   # se alarga medio trazo para tapar las uniones
  prisma([(x0-ex+nx, y0-ey+ny), (x0-ex-nx, y0-ey-ny), (x1+ex-nx, y1+ey-ny), (x1+ex+nx, y1+ey+ny)])
 bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
 me = bpy.data.meshes.new('emblema'); bm.to_mesh(me); bm.free()
 o = bpy.data.objects.new('emblema', me); bpy.context.scene.collection.objects.link(o)
 mt = bpy.data.materials.get('emblema') or bpy.data.materials.new('emblema')
 me.materials.append(mt)
# frente: -1 si el emblema mira al frente (-Y), 1 si mira atrás (+Y).
emblema_s(0.0, -4.575, 1.885, 0.19, -1)
emblema_s(0.0, 4.468, 2.346, 0.2, 1, 0.25)
