# Ajuste del Nissan March K13 (malla "Nissan Micra K13 2010-2018").
# Unidades en metros, Z arriba, frente en -Y; la izquierda del carro es +X.
# 1. La malla trae UNA sola rueda de plantilla en el origen: se copia a los
#    cuatro pasos de rueda (centros medidos en los arcos: y -1,40 y 1,05;
#    suelo a z 0,06; radio 0,30).
# 2. Separa los emblemas de Nissan (aro con barra) de los cromos para que
#    queden en una regla propia sin reducir.
# 3. Borra la antena del techo.
import bmesh, math

def caras_fuera(o, cond):
 # Borra de o las caras cuyo centro cumple cond(centro).
 b = bmesh.new(); b.from_mesh(o.data)
 bmesh.ops.delete(b, geom=[f for f in b.faces if cond(f.calc_center_median())], context='FACES')
 b.to_mesh(o.data); b.free()

def partir(nombre, nuevo, cond):
 o = bpy.data.objects[nombre]
 c = o.copy(); c.data = o.data.copy(); c.name = nuevo
 bpy.context.scene.collection.objects.link(c)
 caras_fuera(c, lambda p: not cond(p))
 caras_fuera(o, cond)

# Emblemas: adelante sobre la parrilla, atrás en la tapa del baúl.
partir('am5eunew1_chrome-material.001', 'emblema_delantero',
       lambda p: p.z > 0.78 and abs(p.x) < 0.07)
partir('am5eunew1_chrome-material.002', 'emblema_trasero',
       lambda p: p.y > 1.3 and abs(p.x) < 0.07 and 0.93 < p.z < 1.05)

# Antena del techo (el techo llega a z 1,59).
for n in ('am5eunew1_chrome-material.002', 'am5eunew1_raceparts_light-material.003'):
 o = bpy.data.objects[n]; b = bmesh.new(); b.from_mesh(o.data)
 bmesh.ops.delete(b, geom=[f for f in b.faces if max(v.co.z for v in f.verts) > 1.6], context='FACES')
 b.to_mesh(o.data); b.free()

# Ruedas: plantilla con la cara exterior hacia +X.
plantilla = {'tire_01a-material': 'llanta', 'am5eunew1_grey2-material': 'rin',
             'am5eunew1_chrome-material': 'copa', 'am5eunew1_badges-material': 'logo',
             'am5eunew1_raceparts-material': 'valvula'}
SUELO, RADIO, X, YD, YT = 0.06, 0.301, 0.67, -1.40, 1.05
for n, parte in plantilla.items():
 o = bpy.data.objects[n]
 for rueda, x, y, giro in (('DI', X, YD, 0), ('TI', X, YT, 0), ('DD', -X, YD, math.pi), ('TD', -X, YT, math.pi)):
  c = o.copy(); c.data = o.data.copy(); c.name = 'rueda_%s_%s' % (rueda, parte)
  bpy.context.scene.collection.objects.link(c)
  c.data.transform(Matrix.Translation((x, y, SUELO + RADIO)) @ Matrix.Rotation(giro, 4, 'Z'))
 bpy.data.objects.remove(o)

# Lente roja de los stops: la mitad trasera de la cubierta de luces (glass.007);
# la delantera (faros, transparente) se omite en la configuración.
partir('am5eunew1_glass-material.007', 'lente_trasero', lambda p: p.y > 0)
