"""Fichas por predio del Centro Internacional completo.

Desde la raíz del repositorio:
  ../.venv/bin/python source/consolidar_cotejo_centro.py
  ../.venv/bin/python source/fichas_centro.py

Entradas, todas versionadas:
- source/inventario_centroIntegral.tsv: lista de control, con el color de
  cubierta medido sobre la imagen satelital (columna cubierta_sat).
- dist/ciudad/*/*.bin: huellas, pisos y frentes del catastro del juego.
- source/cotejo_centro/osm/plantas_osm.json y vias_osm.json: ways de OSM ya
  proyectados (antes .evidencia/aux/osm_ci.json y vias.json, mismo contenido;
  se regeneran con source/cotejo_centro/osm/extraer_osm.py). Si faltan, el
  script se detiene: sin ellos las fichas cambian (los conjuntos pasan a torres).
- source/cotejo_centro/consolidado.json: cotejo de calle de los 418 predios.

Salida: el bloque de fichas de dist/centroIntegral.js, entre sus marcadores,
y las columnas de estado del inventario. cotejo_visual conserva la fuente de
la ficha anterior; evidencia, modelo_origen, fuente_calle, fecha_calle y
pisos_vistos vienen del cotejo de calle.
"""
import csv, gzip, json, math, re, sys, colorsys, hashlib
from pathlib import Path
from shapely.geometry import Polygon
from shapely.ops import unary_union

R = Path(__file__).resolve().parent.parent
INV = R / 'source/inventario_centroIntegral.tsv'
MOD = R / 'dist/centroIntegral.js'

OSM = R / 'source/cotejo_centro/osm'
CONSOLIDADO = R / 'source/cotejo_centro/consolidado.json'

filas = list(csv.DictReader(open(INV), delimiter='\t'))
campos = list(filas[0].keys())
for k in ('evidencia', 'modelo_origen', 'fuente_calle', 'fecha_calle', 'pisos_vistos'):
    if k not in campos:
        campos.append(k)
cotejo = json.load(open(CONSOLIDADO))
celdas = sorted({f['celda'] for f in filas})
datos = {}
for c in celdas:
    for carpeta in ('urbana', 'norte'):
        f = R / f'dist/ciudad/{carpeta}/{c}.bin'
        if f.exists():
            for pid, pisos, perfil, ring, frentes in json.loads(gzip.open(f).read())[1]:
                datos[str(pid)] = (c, pisos, [(x / 10, z / 10) for x, z in ring], frentes)
            break

osm = []
ruta = sys.argv[1] if len(sys.argv) > 1 else str(OSM / 'plantas_osm.json')
if not Path(ruta).exists() or not (OSM / 'vias_osm.json').exists():
    sys.exit(f'Faltan las entradas de OSM en {OSM}: sin ellas las fichas no se reproducen.')
for w in json.load(open(ruta)):
    t = w['tags']
    if not ('building' in t or 'building:part' in t) or len(w['g']) < 4:
        continue
    g = Polygon(w['g']).buffer(0)
    if g.area >= 25 and g.geom_type == 'Polygon':
        osm.append((w['id'], t, g))


def semilla(pid):
    return int(hashlib.md5(pid.encode()).hexdigest()[:8], 16)


def hls(h):
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))
    return colorsys.rgb_to_hls(r, g, b)


def aclarar(h, k):
    r, g, b = (min(255, int(int(h[i:i + 2], 16) * k)) for i in (1, 3, 5))
    return f'#{r:02x}{g:02x}{b:02x}'


# Tipo de cubierta según el color medido en la vista cenital.
def cubierta(h, pisos):
    if not h:
        return 'l', '#8f8d87'
    H, L, S = hls(h)
    H *= 360
    if L < .2:  # sombra de una torre vecina
        return 'l', '#86837d'
    if (H < 32 or H > 345) and S > .22 and .28 < L < .8:
        return 't', aclarar(h, 1.08)
    if 190 < H < 255 and S > .18:
        return 'z', aclarar(h, 1.12)
    if 70 < H < 170 and S > .12:
        return 'v', h
    if L > .78:
        return 'b', h
    return ('z' if pisos <= 2 and S < .12 else 'l'), aclarar(h, 1.05)


# Fachadas pintadas observadas en San Martín, La Macarena y San Diego.
estucos = ['#e2d6bb', '#ebe8de', '#d79d80', '#d2a75e', '#a3392f', '#c24f8f', '#86a96f',
           '#93b6cf', '#e1c35c', '#b2b0aa', '#d9c9a8', '#c97c4e']
ladrillos = ['#b48067', '#a8735c', '#b98c72', '#9d6a55', '#ad7a5f']
comerciales = ('Carrera 7', 'Carrera 10', 'Carrera 13', 'Calle 24', 'Calle 26', 'Calle 32',
               'Carrera 14', 'Caracas', 'Calle 31', 'Calle 28', 'Calle 30', 'Carrera 5')
vias = json.load(open(OSM / 'vias_osm.json'))


# Una calle es comercial si su nombre coincide entero: 'Carrera 5' no marca la
# Carrera 5A de La Macarena, que es residencial (foto Calle 28 # 5-74, abr. 2025).
# La Calle 28 al oriente de la Séptima es residencial e institucional (SV
# Calle 28 # 5-34 y # 5-74, abr. 2025); al occidente sigue siendo comercial.
def es_comercial(n, celda):
    for k in comerciales:
        if re.search(r'(^|\s)' + re.escape(k) + r'(?![0-9A-Za-z])', n):
            if k == 'Calle 28' and celda.startswith('7_'):
                continue
            return True
    return False


def calle(x, z):
    mejor, nombre = 30, ''
    for n, ls in vias.items():
        for l in ls:
            for a, b in zip(l, l[1:]):
                dx, dz = b[0] - a[0], b[1] - a[1]
                L2 = dx * dx + dz * dz or 1
                t = max(0, min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / L2))
                d = math.hypot(a[0] + t * dx - x, a[1] + t * dz - z)
                if d < mejor:
                    mejor, nombre = d, n
    return nombre


# Observación por predio. Campos: t tipo, p pisos, u uso del sombreador,
# a acabado, piel, c color, cb cubierta, pb planta baja, r escala del fuste,
# po plantas de podio, nombre y fuente del cotejo.
foto = 'SV'
O = {
 # Borde norte del Parque Central Bavaria y Bávaro
 '2220103195': dict(t='torre', p=19, u=0, a=0, piel='ladrillo', c='#a9694f', pb='v', nombre='Conjunto Residencial Bávaro', ref='sat'),
 '2220103196': dict(t='torre', p=19, u=0, a=0, piel='ladrillo', c='#a9694f', pb='v', nombre='Bávaro, astilla', ref='sat'),
 '2220103199': dict(t='torre', u=0, a=1, piel='ladrillo', c='#b07255', pb='v', nombre='Parque Central Bavaria, manzana 6', ref='sat'),
 '2220103197': dict(t='torre', u=0, a=0, piel='ladrillo', c='#a5684f', pb='v', ref='sat'),
 '2220103198': dict(t='torre', u=0, a=2, piel='ladrillo', c='#ad6f55', pb='v', ref='sat'),
 '2220107266': dict(t='conjunto', p=3, u=7, a=0, c='#a3624a', cb='t', pb='c', patio='#4b77a8', nombre='Colegio María Auxiliadora', ref='sat 3D'),
 '2220107277': dict(t='torre', p=25, u=0, a=0, piel='ladrillo', c='#a86a50', pb='l', nombre='Edificio Panorama', ref='sat'),
 '2220107274': dict(t='conjunto', p=22, u=2, a=0, piel='ladrillo', c='#ab6a4f', pb='o', patio='#cbb299', nombre='Torre Empresarial Allianz', ref='foto esférica 2019; sat a 60 m: plaza de adoquín terracota'),
 '2220107275': dict(t='plaza', c='#b3a594', nombre='Astilla catastral de las terrazas de Allianz', ref='sat; foto esférica 2019'),
 '2220107278': dict(t='plaza', c='#cbb299', nombre='Plaza del Parque Central Bavaria', ref='foto esférica 2017 y 2019; sat a 60 m: adoquín terracota, pabellón octogonal sobre la losa de la Cra 13A'),
 '2220107276': dict(t='conjunto', p=44, u=0, a=0, piel='museo', c='#a6664c', pb='l', patio='#cbb299', nombre='Museo Parque Central', h=185, ref='foto esférica 2019; Wikipedia 185 m; sat a 60 m: plaza de adoquín terracota'),
 '2220107265': dict(t='bloque', p=9, u=3, a=3, c='#dcd8cf', cb='b', pb='l', nombre='Edificio Palma Real', ref='sat'),
 # Costado occidental
 '2220111364': dict(t='torre', p=12, u=2, a=3, piel='franjas', c='#d8d3c6', pb='o', ref='sat'),
 '2220111365': dict(t='torre', p=12, u=2, a=3, piel='piedra', c='#cfc6b4', pb='p', nombre='Porvenir', ref=foto + ' Cra 13 oct 2024'),
 '2220111367': dict(t='podio', p=2, c='#d9d6cc', ref='sat: continuidad del podio del CCI'),
 '2220111368': dict(t='plaza', c='#a99a8a', nombre='Plaza de Atrio', ref='sat'),
 '2220111369': dict(t='plaza', c='#b0958a', ref='sat'),
 '2220111374': dict(t='obra', p=4, nombre='Centro de Convenciones Gonzalo Jiménez de Quesada, en obra', ref='sat 3D'),
 '2220111375': dict(t='obra', p=3, nombre='Atrio Torre Sur, en obra', ref='sat 3D'),
 '2220111378': dict(t='teatro', p=2, c='#cdbfa8', nombre='Teatro Ópera', ref='sat'),
 '2220111361': dict(t='torre', p=15, u=0, a=0, piel='ladrillo', c='#a4644b', pb='l', nombre='Edificio Torremolinos', ref='sat; foto Cra 13A abr 2025'),
 '2220115456': dict(t='bloque', u=0, a=0, c='#a4644b', pb='l', ref='sat'),
 '2220111360': dict(t='bloque', u=3, a=0, c='#a9705a', pb='l', ref='sat'),
 '2220115457': dict(t='torre', u=2, a=3, piel='franjas', c='#c9c3b6', pb='o', ref='sat'),
 '2220115461': dict(t='conjunto', p=7, u=2, a=0, c='#9c5f48', piel='fonade', pb='o', nombre='Edificio Fonade (DNP) y Corficolombiana', ref=foto + ' feb 2017; OSM 37 pisos'),
 '2220115462': dict(t='torre', p=10, u=2, a=0, piel='ladrillo', c='#a0604a', pb='l', ref=foto + ' feb 2017'),
 '2220115463': dict(t='torre', p=10, u=2, a=0, piel='ladrillo', c='#a0604a', pb='l', ref=foto + ' feb 2017'),
 '2220115464': dict(t='torre', p=10, u=2, a=1, piel='ladrillo', c='#9f5f47', pb='l', ref=foto + ' feb 2017'),
 '2220115465': dict(t='torre', p=10, u=2, a=1, piel='ladrillo', c='#9f5f47', pb='l', ref=foto + ' feb 2017'),
 # San Diego, Carrera 10 y Séptima
 '2220365322': dict(t='torre', p=21, u=2, a=3, piel='franjas', c='#ecebe6', pb='o', nombre='Fondo de Previsión Social', ref='foto nov 2025'),
 '2220365323': dict(t='torre', p=13, u=0, a=3, piel='franjas', c='#d6cbb3', pb='l', nombre='Residencias Colón', ref='foto nov 2025'),
 '2220365326': dict(t='hotel', p=17, u=4, a=0, c='#a5573e', h=53, nombre='Hotel Tequendama', ref=foto + ' Cra 10 oct 2024, entrada y testero norte; Wikipedia 53 m'),
 '2220365327': dict(t='iglesia', c='#efece4', nombre='Iglesia y claustro de San Diego', ref=foto + ' Cra 7 oct 2024'),
 '2220365329': dict(t='kiosco', c='#e9eae4', nombre='CAI San Diego', ref='sat'),
 '2220365328': dict(t='kiosco', c='#d9d6cc', ref='sat'),
 '1877031268': dict(t='kiosco', c='#efe3b8', nombre='Quiosco de la Luz', ref='sat'),
 '2220369503': dict(t='torre', p=21, u=2, a=3, piel='vidrio', c='#9eb1bd', pb='o', nombre='Edificio Go Life & Work', ref='sat'),
 '2220369504': dict(t='torre', p=21, u=2, a=3, piel='vidrio', c='#9eb1bd', pb='o', ref='sat'),
 '2220369502': dict(t='torre', u=2, a=3, piel='franjas', c='#c8c2b6', pb='l', ref='sat'),
 '2220369500': dict(t='bloque', u=2, a=3, c='#c4bfb4', pb='l', ref='sat'),
 '895479277': dict(t='torre', p=12, u=2, a=3, piel='reticula', c='#cfc6b3', pb='l', ref='sat'),
 # Centro Internacional y Bavaria
 '2220361221': dict(t='torre', p=24, u=2, a=3, piel='corridos', c='#d8cfb8', pb='l', po=3, nombre='Edificio Bachué', ref=foto + ' Cra 10 # 26-49 y # 27-05 oct 2024: balcones corridos, podio de piedra de 3 niveles; pisos contados'),
 '2220361219': dict(t='torre', p=16, u=0, a=3, piel='balcones', c='#d2c8b1', pb='l', ref=foto + ' Cra 10 oct 2024'),
 '2220361220': dict(t='conjunto', p=12, u=2, a=3, piel='franjas', c='#cdc6b6', pb='l', nombre='Centro Internacional', ref=foto + ' Cra 10 oct 2024'),
 '2220361218': dict(t='torre', p=11, u=2, a=3, piel='cilindro', c='#c9c4b8', pb='o', ref='sat'),
 '2220361217': dict(t='conjunto', p=3, u=2, a=3, piel='franjas', c='#bdbab2', pb='l', nombre='Edificio Bochica y Residencias Tequendama', h=120, ref='Wikipedia 120 m; foto esférica 2021'),
 '2220365330': dict(t='torre', p=38, u=2, a=3, piel='pilastras', c='#d5c9ad', pb='o', po=3, nombre='Edificio Seguros Tequendama', h=132, ref=foto + ' Cra 7 abr 2025; Wikipedia 132 m'),
 '2220361216': dict(t='conjunto', p=19, u=2, a=0, piel='ladrillo', c='#b06c50', pb='l', nombre='Edificio Bavaria', h=89, ref=foto + ' Cra 13 oct 2024; Wikipedia 89 m'),
 '2220361222': dict(t='conjunto', p=14, u=0, a=3, piel='franjas', c='#d7d4cc', pb='l', nombre='Hotel Ibis Bogotá Museo', ref='sat'),
 '2220361223': dict(t='torre', p=22, u=2, a=0, piel='ladrillo', c='#a7684f', pb='l', ref='OSM 22 pisos de ladrillo'),
 '2220361226': dict(t='bloque', p=8, u=2, a=3, c='#e3e0d8', cb='b', pb='l', ref='sat'),
 '2220361233': dict(t='abierto', nombre='Parqueadero', ref=foto + ' Cra 7 abr 2025'),
 # San Martín
 '2220357135': dict(t='torre', p=20, u=2, a=3, piel='vidrio', c='#8f9fa8', pb='o', po=2, nombre='Bancolombia', ref='OSM 20 pisos y 70 m'),
 '2220357130': dict(t='torre', p=20, u=2, a=3, piel='vidrio', c='#566978', pb='o', po=2, nombre='DIAN', ref=foto + ' Cl 31 oct 2024'),
 '2220357129': dict(t='torre', p=31, u=2, a=3, piel='vidrio', c='#3f4b57', pb='o', nombre='Edificio San Martín', ref=foto + ' Cl 31 oct 2024'),
 '2220357128': dict(t='bloque', p=5, u=2, a=3, c='#c9c7c0', cb='l', pb='c', nombre='Ingetec', ref='sat; foto Cl 31'),
 '2220353113': dict(t='conjunto', p=25, u=2, a=3, piel='vidrio', c='#2f3d47', pb='o', nombre='Torre Bancolombia, Ministerio del Trabajo y Tribunal', ref='sat 3D'),
 '2220353112': dict(t='bloque', p=8, u=2, a=3, c='#cbc5b8', pb='o', nombre='Tribunal', ref='sat 3D'),
 '2220353123': dict(t='torre', p=26, u=0, a=3, piel='lamas', c='#2b2d30', pb='l', po=2, nombre='Nomad Central', ref=foto + ' Av. Cl 32 abr 2025'),
 '2220353122': dict(t='torre', p=26, u=0, a=3, piel='lamas', c='#2b2d30', pb='l', po=2, ref=foto + ' Av. Cl 32 abr 2025'),
 '2220353121': dict(t='torre', p=26, u=0, a=3, piel='lamas', c='#2b2d30', pb='l', po=2, ref=foto + ' Av. Cl 32 abr 2025'),
 '2220353086': dict(t='torre', p=17, u=2, a=3, piel='vidrio', c='#3b4752', pb='o', nombre='Sala de Negocios Prodesa', ref='sat 3D'),
 '2220353085': dict(t='torre', p=18, u=2, a=3, piel='reticula', c='#c8c0ad', pb='l', ref='sat 3D'),
 '2220353080': dict(t='torre', p=12, u=2, a=3, piel='franjas', c='#c6c1b5', pb='l', ref='sat 3D'),
 '2220353082': dict(t='iglesia', nombre='Iglesia Bautista Central', c='#ddd6c4', ref='sat'),
 '2220357158': dict(t='torre', p=14, u=0, a=0, piel='ladrillo', c='#a96c52', pb='l', nombre='Edificio El Museo', ref='sat'),
 '2220357139': dict(t='torre', p=10, u=0, a=0, piel='ladrillo', c='#a86a50', pb='l', ref=foto + ' Cl 31 oct 2024'),
 '2220357140': dict(t='bloque', p=8, u=0, a=1, c='#ad7056', pb='l', ref=foto + ' Cl 31 oct 2024'),
 # Colegio Mayor de Cundinamarca y La Macarena
 '2220357167': dict(t='bloque', p=3, u=7, a=3, c='#e6e2d6', cb='l', pb='c', nombre='Universidad Colegio Mayor de Cundinamarca', ref='sat 3D; foto Cl 28 abr 2025'),
 '2220357169': dict(t='bloque', p=3, u=7, a=3, c='#e6e2d6', cb='l', pb='c', nombre='Universidad Colegio Mayor de Cundinamarca', ref='sat 3D'),
 '2220357168': dict(t='bloque', p=3, u=7, a=3, c='#e6e2d6', cb='l', pb='c', ref='sat 3D'),
 '2220357165': dict(t='bloque', p=3, u=7, a=3, c='#e6e2d6', cb='t', pb='c', ref='sat 3D'),
 '2003459268': dict(t='bloque', p=3, u=7, a=3, c='#e9e6dc', cb='b', pb='c', nombre='Universidad Colegio Mayor, bloque blanco', ref='sat 3D'),
}

# Universidad Colegio Mayor de Cundinamarca: pabellones encalados con cubierta
# gris a dos aguas detrás de una tapia blanca escalonada, sin locales (foto Calle
# 28 # 5-34 y # 5-74 abr. 2025, Cra 5 # 28-87 jul. 2024; sat 3D a 110 m).
COLEGIO = ('2220357165', '2220357167', '2220357168', '2220357169', '2003459268', '678314686', '53038524',
           '1343323530', '1428316937', '1934671143', '463597484', '17067749', '267245255', '1571219868',
           '620809097', '2008002886', '1700020272', '474009032', '948871095', '2030422770', '96341976',
           '1758155736', '79243385')
for pid in COLEGIO:
    o = O.get(pid, {})
    O[pid] = dict(t='colegio', u=7, a=3, c='#ebe8de', cb='t', pb='c', p=o.get('p'),
                  nombre=o.get('nombre', 'Universidad Colegio Mayor de Cundinamarca'),
                  ref=(o.get('ref', 'sat Maps cenital y oblicua') + '; foto Cl 28 y Cra 5: tapia blanca y pabellones encalados'))
# Calle 28 # 5-74, costado sur (foto abr. 2025, rumbo 200).
O['165948805'] = dict(t='casa', p=4, ref=foto + ' Cl 28 # 5-74 abr 2025: ladrillo, 4 plantas')
O['262668199'] = dict(t='casa', p=2, u=5, a=3, c='#6fa23c', pb='v', ref=foto + ' Cl 28 # 5-74 abr 2025: verde, 2 plantas, zócalo de ladrillo')

for pid in ('2220107268', '2220107269', '2220107270', '2220107271', '2220107272', '2220107273'):
    O[pid] = dict(t='escalonado', p=5, u=1, a=0, c='#a9684e', cb='l', pb='v', nombre='Terrazas del Parque Central Bavaria',
                  ref='foto esférica 2017 y 2019; sat a 60 m: terrazas de baldosa terracota con pretil blanco')
# Parqueaderos y lotes abiertos vistos en la ortofoto de Maps.
for pid in ('2220119591', '2220115488', '2220357152', '1442256322', '1091297184', '1320011590',
            '2220115483', '2220361241', '852275050'):
    O.setdefault(pid, dict(t='abierto', nombre='Parqueadero', ref='sat'))


# Cotejo de calle (source/cotejo_centro/consolidado.json). Solo cambia el
# modelo lo que se vio de frente: evidencia vista_directa o solo_tapia. Los
# tipos con dibujo propio conservan su tipo y su geometría; de ellos solo se
# toman color, rótulos y planta baja. Las alturas verificadas en fuentes
# públicas (campo h) mandan sobre un conteo de pisos en escorzo.
PROPIOS = {'hotel', 'iglesia', 'colegio', 'plaza', 'escalonado', 'kiosco', 'conjunto', 'teatro', 'podio'}
# Nomad Central: en abr. 2025 las tres torres eran estructura de losas con
# grúa (foto Av. Cl 32 # 6-20). Se dibujan en obra, con una sola grúa.
OBRA_NOMAD = {'2220353123': 26, '2220353122': 26, '2220353121': 26}
# Conteos de calle que no cubren toda la altura: se conserva tipo y pisos.
# Bancolombia de la Calle 30A: desde la calle se ven 8 o 9 pisos escalonados
# hacia atrás; OSM da 20 pisos y 70 m.
CONSERVAR_ALTURA = {'2220357135'}
# Esquinas curvas vistas en la calle: [primer vértice, último vértice, radio m]
# del anillo catastral que se sustituyen por un arco. La esquina curva de la
# Cl 24A con la Cra 13 es del edificio INCCA (foto Cra 13 # 24-36, ago. 2024 y
# 24a1 Kr 13, ago. 2024), no de 2220115486, que tiene un chaflán recto. El
# radio es una estimación sobre la foto.
CURVAS = {'2220119587': [1, 3, 6.0]}


def aplicar_cotejo(pid, o):
    """Devuelve la observación O del predio con el cotejo aplicado y los extras de la ficha."""
    e = cotejo.get(pid, {})
    m = dict(e.get('modelo') or {})
    ex = {}
    if pid in OBRA_NOMAD:
        o.update(t='obra', p=OBRA_NOMAD[pid])
        o.pop('piel', None)
        if pid != '2220353123':
            ex['sin_grua'] = 1
        return o, ex
    if e.get('evidencia') not in ('vista_directa', 'solo_tapia') or not m:
        return o, ex
    if pid in CONSERVAR_ALTURA:
        m.pop('p', None); m.pop('t', None)
    t0 = o.get('t')
    propio = t0 in PROPIOS
    if not propio:
        if m.get('t') in ('casa', 'bloque', 'torre', 'abierto', 'obra'):
            o['t'] = m['t']
        if 'p' in m and not o.get('h'):
            o['p'] = m['p']
        for k in ('u', 'a', 'pb', 'cb'):
            if k in m:
                o[k] = m[k]
        if 'piel' in m:
            o['piel'] = m['piel']
        elif o.get('t') in ('casa', 'bloque') and 'a' in m:
            # La piel genérica de la ficha anterior no aplica a una fachada vista.
            o['piel'] = 'ladrillo' if m['a'] in (0, 1) else ''
    elif t0 in ('teatro', 'conjunto') and 'p' in m and not o.get('h'):
        o['p'] = m['p']
    if 'c' in m and t0 not in ('colegio', 'plaza', 'escalonado', 'hotel'):
        o['c'] = m['c']
    # Uso coherente con el material visto: el sombreador solo dibuja ladrillo
    # en vivienda (0, 1, 5), comercio con acabado 0 y mixto con acabado < 2.
    if not propio and o.get('a') in (0, 1) and o.get('u') in (2, 7):
        o['u'] = 1 if o.get('t') != 'casa' else 5
    if not propio and o.get('a') == 3 and o.get('t') == 'casa' and o.get('u') is None:
        o['u'] = 3 if o.get('pb') == 'l' else 5
    for k in ('rot', 'pbc', 'zc', 'mu', 'gr', 'muro', 'cuerpo', 'cerco', 'pasto', 'reja'):
        if m.get(k):
            ex[k] = m[k]
    if pid in CURVAS:
        ex['curva'] = CURVAS[pid]
    ex['ver'] = 1
    return o, ex


# Predios que la primera pasada dibujaba con un volumen provisional en
# internacional.js y que ahora tienen su conjunto completo aquí.
MOVIDOS = {'2220361217', '2220365330', '2220365326'}


def fichas():
    out, estado = {}, {}
    for f in filas:
        pid = f['predio']
        if not (f['estado'].startswith('volumen') or 'centroIntegral' in f['estado'] or pid in MOVIDOS):
            continue
        if pid not in datos:
            continue
        c, pisos, ring, frentes = datos[pid]
        o, extras = aplicar_cotejo(pid, dict(O.get(pid, {})))
        # Frentes vistos en la calle (remate): sustituyen los del catastro del juego.
        fv = cotejo.get(pid, {}).get('frentes')
        if fv:
            assert all(0 <= j < len(ring) for j in fv['l']), pid
            frentes = fv['l']
            extras['fr'] = fv['l']
        # Cerramiento real (remate): lados del anillo del .bin y vanos dentro de cada lado.
        if 'cerco' in extras:
            n = len(ring)
            for j in extras['cerco']['l']:
                assert 0 <= j < n, (pid, j)
            for j, u0, u1 in extras['cerco']['v']:
                L = math.dist(ring[j], ring[(j + 1) % n])
                assert j in extras['cerco']['l'] and 0 <= u0 < u1 <= L + .05, (pid, j, u0, u1, L)
        # Reja vista ante un volumen (remate): lados del anillo del .bin sin fachada propia.
        if 'reja' in extras:
            q = extras['reja']
            assert all(0 <= j < len(ring) for j in q['l']) and 0 < q['murete'] < q['alto'], pid
        s = semilla(pid)
        area = float(f['area_m2'])
        g = Polygon(ring).buffer(0)
        sat = f.get('cubierta_sat') or ''
        niveles = 0
        partes = []
        for wid, t, w in osm:
            if not w.intersects(g):
                continue
            i = w.intersection(g)
            if i.area < 20 or i.area / w.area < .5:
                continue
            lv = t.get('building:levels', '')
            lv = int(lv) if lv.isdigit() else 0
            niveles = max(niveles, lv)
            if i.geom_type == 'Polygon':
                partes.append((lv, i, wid, t))
        p = o.get('p') or max(pisos, niveles if niveles and niveles <= pisos * 2.2 else 0) or pisos
        t = o.get('t')
        if not t:
            if 'parking' in f['nombre_o_uso'] and pisos <= 2:
                t = 'abierto'
            elif p <= 3:
                t = 'casa'
            elif p <= 9:
                t = 'bloque'
            else:
                t = 'torre'
        # Calles de los frentes.
        nombres = []
        for j in frentes:
            a, b = ring[j], ring[(j + 1) % len(ring)]
            nombres.append(calle((a[0] + b[0]) / 2, (a[1] + b[1]) / 2))
        comercial = any(es_comercial(n, c) for n in nombres)
        cb, ccol = cubierta(sat, p)
        if o.get('cb'):
            cb = o['cb']
        if t in ('torre',) and cb in ('t', 'z'):
            cb = 'l'
        if t == 'bloque' and cb == 'z' and p >= 4:
            cb = 'l'
        uso = o.get('u')
        if uso is None:
            if t == 'casa':
                uso = 3 if comercial and s % 10 < 7 else 5
            elif t == 'bloque':
                uso = 3 if comercial and s % 10 < 4 else (1 if s % 3 else 0)
            else:
                uso = 2 if s % 2 else 0
        acabado = o.get('a')
        if acabado is None:
            if t == 'casa':
                acabado = 3 if s % 10 < 6 else s % 3
            else:
                acabado = s % 4
        ladrillo = (uso in (0, 1, 5) and acabado != 3) or (uso == 4 and acabado < 2) or (uso == 3 and acabado == 0)
        color = o.get('c') or (ladrillos[s % len(ladrillos)] if ladrillo else estucos[(s >> 4) % len(estucos)])
        pb = o.get('pb') or ('l' if comercial and (uso in (2, 3) or s % 3) else ('g' if s % 7 == 0 and t != 'torre' else 'v'))
        piel = o.get('piel') or ('ladrillo' if ladrillo else ['franjas', 'reticula', 'vidrio', 'balcones'][s % 4] if t == 'torre' else '')
        extra = {}
        if t == 'conjunto' or (t in ('torre', 'bloque') and area > 700 and partes and
                                 unary_union([q[1] for q in partes]).area < g.area * .8):
            vols = []
            mayor = max(q[1].area for q in partes) if partes else 0
            # Las partes sin pisos en OSM son anexos bajos, salvo la mayor.
            # Una torre dentro de un podio se conserva junto al podio.
            for lv, q, wid, tg in sorted(partes, key=lambda q: (-(q[0] or 0), -q[1].area)):
                pl = lv or (p if q.area >= mayor * .99 and not any(x[0] for x in partes) else min(p, 4))
                if any(q.intersection(v[2]).area > q.area * .5 and pl <= v[0] for v in vols):
                    continue
                coords = [(round(x, 1), round(z, 1)) for x, z in list(q.exterior.coords)[:-1]]
                vols.append((pl, coords, q))
            if vols:
                extra['vol'] = [[v[0], [list(c) for c in v[1]]] for v in vols]
                t = 'conjunto'
        # Alturas verificadas en fuentes públicas para partes de un conjunto.
        if pid == '2220107276' and 'vol' in extra:
            for v in extra['vol']:
                v[0] = 44 if v[0] >= 40 else max(v[0], 5)
        if pid == '2220361217' and 'vol' in extra:
            for v in extra['vol']:
                v[0] = {28: 30, 12: 12}.get(v[0], 3)
        if pid == '2220361216' and 'vol' in extra:
            for v in extra['vol']:
                v[0] = 29 if v[0] == 27 else v[0]
        if pid == '2220115461' and 'vol' in extra:
            for v in extra['vol']:
                v[0] = 37 if v[0] >= 30 else v[0]
        ficha = [int(pid), t, int(p), uso, acabado, s % 8, color, cb, ccol, pb, piel,
                 o.get('po', 0), o.get('patio', ''), extra.get('vol', 0), o.get('h', 0)]
        if extras:
            ficha.append(extras)
        out.setdefault(c, []).append(ficha)
        estado[pid] = (t, p, o.get('nombre', ''), o.get('ref', 'sat Maps cenital y oblicua'))
    return out, estado


def escribir(out):
    lineas = ['const fichas={']
    for c in sorted(out):
        lineas.append(f" '{c}':[")
        for fi in out[c]:
            lineas.append('  ' + json.dumps(fi, ensure_ascii=False, separators=(',', ':')) + ',')
        lineas.append(' ],')
    lineas.append('}')
    bloque = '\n'.join(lineas)
    s = MOD.read_text()
    s = re.sub(r'// Inicio de fichas generadas.*?// Fin de fichas generadas',
               '// Inicio de fichas generadas por source/fichas_centro.py\n' + bloque + '\n// Fin de fichas generadas',
               s, flags=re.S)
    MOD.write_text(s)


if __name__ == '__main__':
    out, estado = fichas()
    escribir(out)
    from collections import Counter
    print(sum(len(v) for v in out.values()), 'fichas', Counter(e[0] for e in estado.values()))
    for f in filas:
        e = estado.get(f['predio'])
        if e:
            f['estado'] = f'modelo propio (centroIntegral.js, {e[0]}, {e[1]} pisos)'
            if e[2]:
                f['nombre_o_uso'] = e[2]
            f['cotejo_visual'] = e[3]
        k = cotejo[f['predio']]
        fu = k.get('fuente') or {}
        # Nombre identificado en la calle para predios que no lo tenían.
        if f['nombre_o_uso'] in ('—', '') and k.get('nombre') and k['evidencia'] == 'vista_directa':
            f['nombre_o_uso'] = k['nombre']
        f['evidencia'] = k['evidencia']
        f['modelo_origen'] = k['modelo_origen']
        f['fuente_calle'] = ' '.join(x for x in (fu.get('direccion') or '', f"pano {fu['pano']}" if fu.get('pano') else '',
                                                f"rumbo {fu['rumbo']}" if fu.get('rumbo') is not None else '') if x)
        f['fecha_calle'] = fu.get('fecha') or ''
        f['pisos_vistos'] = str(k['pisos']) if isinstance(k.get('pisos'), int) and k['evidencia'] == 'vista_directa' else ''
    with open(INV, 'w', newline='') as o:
        w = csv.DictWriter(o, fieldnames=campos, delimiter='\t', lineterminator='\n')
        w.writeheader()
        w.writerows(filas)
