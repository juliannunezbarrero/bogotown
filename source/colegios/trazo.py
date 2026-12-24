"""Colegios del norte: del trazo sobre la aérea a metros del juego.
  python3 source/colegios/trazo.py
Lee source/colegios/base.json, base127.json, baseSuba.json, base22e.json, baseChapinero.json, calle127.py, suba.py, occidenteSur.py y chapinero.py (linderos, huellas y canchas de OpenStreetMap, ODbL, y huellas de Catastro de Bogotá, CC BY 4.0)
y escribe dist/colegiosNorteDatos.js y source/predios/cerramientos/colegiosNorte-<colegio>.json. Después de tocar un cerramiento hay que
correr source/predios/cerramientos.mjs. Lo trazado a mano va en píxeles de un cuadro de 1600 sobre la imagen aérea
de cada colegio (sólo se miró; no está en el repositorio).
"""
import json, math, os
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.join(AQUI, '..', '..')
B = {k: v for f in ('base.json', 'base127.json', 'baseSuba.json', 'base22e.json', 'baseChapinero.json') for k, v in json.load(open(os.path.join(AQUI, f))).items()}
LAD = '#b0664a'; GRIS = '#8d8b86'; BLANCO = '#e9e9e6'; TEJA = '#a8573d'; CONC = '#c3bfb4'

class Campus:
    def __init__(s, n):
        s.n = n; s.b = B[n]; s.c = s.b['caja']; s.r = s.b['lindero']
        s.d = dict(id=n, lindero=s.r, quita=[int(k) for k in s.b['catastro']], calles=[], edificios=[], pisos=[], canchas=[], anillos=[], techos=[], vias=[], bahias=[], buses=[], arboles=[], extras=[])
        s.tramos = []; s.porterias = []
    def P(s, u, v):
        c = s.c; a = (c[0] + u / 1600 * (c[2] - c[0]) + 74.0526848) * 110954; b = (c[3] - v / 1600 * (c[3] - c[1]) - 4.6771797) * 110585
        return [round(.889 * a - .4579 * b, 1), round(-.4579 * a - .889 * b, 1)]
    def R(s, ref):
        if isinstance(ref, str): return s.b['osm' if ref[0] == 'o' else 'catastro'][ref[2:]]
        return [s.P(*q) for q in ref]
    # Edificio: huella, alto, pisos, cubierta, ventanas y colores.
    def ed(s, ref, h, q=1, t='plana', v='aulas', c=LAD, tc=GRIS, **k):
        s.d['edificios'].append(dict(p=s.R(ref), h=h, q=q, t=t, v=v, c=c, tc=tc, **k))
    def piso(s, m, ref, c=None): s.d['pisos'].append([m, s.R(ref), c or {'road': '#bcbcbf', 'grass': '#99d49d', 'paving': '#c9c4b8'}.get(m, '#c9c4b8')])
    def cancha(s, t, *refs):
        for r in refs: s.d['canchas'].append([t, s.R(r)])
    def anillo(s, ref, w, c, carriles=0): s.d['anillos'].append([s.R(ref), w, c, carriles])
    def techo(s, ref, w, h=3, c='#a5a39d'): s.d['techos'].append([s.R(ref), w, h, c])
    def via(s, ref, w, m='road'): s.d['vias'].append([w, m, s.R(ref)])
    def bahia(s, a, b): s.d['bahias'].append([s.P(*a), s.P(*b)])
    # Buses estacionados: de a a b, cuántos, y hacia dónde miran (píxeles).
    def bus(s, a, b, n, mira, c='#eeeeea'):
        A, Q = s.P(*a), s.P(*b); o = s.P(0, 0); m = s.P(*mira); f = math.atan2(m[1] - o[1], m[0] - o[0])
        for i in range(n):
            t = i / max(1, n - 1); s.d['buses'].append([round(A[0] + (Q[0] - A[0]) * t, 1), round(A[1] + (Q[1] - A[1]) * t, 1), round(f, 3), c])
    # Árboles: sueltos, o en fila con separación en píxeles. e: 0 a 2 de hoja ancha, 7 conífera.
    def ar(s, h, e, *q):
        for i, (u, v) in enumerate(q): s.d['arboles'].append([*s.P(u, v), round(h * (.86 + .28 * ((i * 7 + int(u)) % 10) / 9), 1), e])
    def fila(s, h, e, paso, *q):
        for a, b in zip(q, q[1:]):
            l = math.dist(a, b); n = max(1, round(l / paso)); s.ar(h, e, *[(a[0] + (b[0] - a[0]) * i / n + 3 * math.sin(i * 2.7), a[1] + (b[1] - a[1]) * i / n + 3 * math.cos(i * 1.9)) for i in range(n)])
    def cerca(s, nombre, tipo, ref, **k):
        if nombre.split()[0] in ('Calle', 'Carrera', 'Avenida', 'Autopista', 'Transversal'): s.d['calles'].append(s.R(ref))
        s.tramos.append(dict(tipo=tipo, puntos=s.R(ref), nombre=nombre, **k))
    # paso=False: portón cerrado o con la fachada detrás; no se exige que por ahí se entre caminando.
    def puerta(s, u, v, ancho, paso=True, **k):
        x, z = s.P(u, v); s.porterias.append(dict(x=x, z=z, ancho=ancho, **k)); s.d.setdefault('puertas', [])
        if paso: s.d['puertas'].append([x, z, ancho])
    # Lindero propio, cuando el de OpenStreetMap llega hasta la calzada o encierra casas vecinas.
    def lindero(s, q, quita=None):
        s.r = s.d['lindero'] = s.R(q)
        if quita is not None: s.d['quita'] = quita
    # Canchas que deben quedar a nivel: todas las huellas de una llamada, a la misma cota (source/cruces/colegios_relieve.mjs).
    # tope: desnivel que puede quedar, en metros, donde una calle vecina no deja aplanar más.
    def aplana(s, *refs, tope=.4): s.d.setdefault('aplana', []).append(dict(r=[s.R(r) for r in refs], tope=tope))
    def extra(s, t, ref, **k): s.d['extras'].append(dict(t=t, p=s.R(ref), **k))

def dentro(r, x, z):
    d = False
    for i in range(len(r)):
        a, b = r[i]; c, e = r[i - 1]
        if (b > z) != (e > z) and x < (c - a) * (z - b) / (e - b) + a: d = not d
    return d
def al_borde(r, x, z, cerrado=True):
    m = 1e9
    for i in range(0 if cerrado else 1, len(r)):
        a, b = r[i - 1], r[i]; u, v = b[0] - a[0], b[1] - a[1]; t = max(0, min(1, ((x - a[0]) * u + (z - a[1]) * v) / (u * u + v * v or 1))); m = min(m, math.hypot(x - a[0] - u * t, z - a[1] - v * t))
    return m

# ---------------------------------------------------------------- San Carlos, Calle 192
c = Campus('sancarlos')
c.ed('o:836875828', 9.5, v='persiana', tc='#ececea')
c.ed('o:836879388', 9, t='curva', v='alta')
c.ed('o:1119201819', 6.5, t='teja', tc='#8a8883')
for r in ('o:1119201818', 'o:1119201817', 'o:1119201816', 'o:1119201815', 'o:1119201821', 'o:1119201820', 'o:836878049'): c.ed(r, 4, t='aguas')
c.ed('o:836878051', 4.4); c.ed('o:836879390', 4.6); c.ed('o:836879389', 4, t='aguas')
c.ed('o:836879393', 7, 2); c.ed('o:836883424', 4.2, c=CONC, tc='#a08d80', v='alta'); c.ed('o:1119201811', 6, 2)
c.ed('o:836883421', 4, t='aguas'); c.ed('o:836883422', 3.6)
c.ed('c:2214303234', 4); c.ed('c:2214303238', 3.8)
c.techo([(600, 617), (835, 621)], 4); c.techo([(932, 625), (1085, 628)], 4); c.techo([(808, 474), (975, 476)], 4)
c.piso('road', [(815, 218), (1213, 221), (1213, 400), (958, 396), (955, 433), (812, 431)])
c.piso('paving', [(812, 433), (970, 435), (970, 463), (812, 461)])
c.piso('grass', [(863, 296), (922, 298), (922, 376), (863, 374)]); c.piso('grass', [(961, 313), (1122, 316), (1122, 341), (961, 354)])
c.piso('solid', 'o:836883423', '#d3c39c')
c.piso('road', [(1152, 846), (1226, 846), (1226, 962), (1152, 962)])
c.via([(1221, 220), (1220, 700), (1228, 830), (1240, 960), (1241, 1270)], 4.5)
c.via([(1160, 850), (1085, 838), (1010, 800), (935, 780), (780, 773), (640, 776), (598, 800)], 4, 'solid')
c.cancha('asfalto', *['o:4699412' + k for k in ('51', '52', '53', '54', '56', '57', '58', '59')])
c.cancha('voley', *['o:4699412' + k for k in ('60', '61', '62', '64', '65')])
c.cancha('futbol', 'o:469941267', [(934, 908), (1108, 912), (1104, 1176), (930, 1172)])
c.anillo('o:836883429', 8, '#5f585b')
c.extra('gradas', [(662, 912), (662, 1008)], h=1.8); c.extra('gradas', [(659, 1042), (659, 1140)], h=1.8)
for a, b in (((880, 218), (940, 219)), ((862, 288), (925, 290)), ((856, 300), (855, 372)), ((930, 300), (929, 372))): c.bahia(a, b)
c.bus((1162, 878), (1200, 878), 4, (0, 40), '#e2b33a');
c.bus((832, 330), (832, 330), 1, (0, 40), '#e2b33a')
c.fila(8, 7, 24, (1237, 232), (1230, 520), (1229, 822)); c.fila(13, 7, 34, (420, 255), (412, 512)); c.fila(13, 0, 34, (405, 575), (405, 690)); c.fila(11, 7, 30, (378, 1080), (367, 1395))
c.ar(12, 0, (627, 556), (752, 516), (712, 582), (800, 592), (640, 366), (612, 440), (886, 498), (922, 495)); c.ar(7, 1, (660, 290), (672, 330), (655, 395), (690, 410), (640, 560), (487, 630), (455, 632), (446, 712), (485, 718), (618, 636), (548, 1106), (922, 606), (530, 888))
c.fila(9, 1, 40, (1130, 420), (1130, 690)); c.fila(8, 1, 26, (1180, 700), (1180, 825))
c.cerca('Calle 192', 'malla-eslabonada', [(1236, 212), (1000, 209), (826, 207), (640, 202), (440, 196)], color='#2f5d4c', alto=2.4, zocalo='#a8654a', altoZocalo=.5, seto=dict(alto=3, fondo=1.2))
c.cerca('costado oriental', 'malla-eslabonada', [(1236, 212), (1246, 700), (1246, 1000), (1236, 1270)], color='#2f5d4c')
c.cerca('canal', 'malla-eslabonada', [(1236, 1270), (1000, 1318), (700, 1352), (384, 1402)], color='#8f9694', maleza=True)
c.cerca('costado occidental', 'malla-eslabonada', [(384, 1402), (404, 1080), (424, 800), (428, 500), (440, 196)], color='#8f9694')
c.puerta(826, 207, 8, color='#2b62ab', hojas='batientes', caseta='derecha', colorCaseta='#a8654a')
sancarlos = c

# ---------------------------------------------------------------- Gimnasio Los Pinos, Calle 192
c = Campus('pinos')
CREMA = '#d9c9ae'
c.ed('o:1090833646', 13, 4, v='balcon', tc='#c4cac9', c2=CREMA)
c.ed('o:1090833649', 10, t='curva', v='alta', tc=BLANCO)
c.ed('o:1090833650', 8.5, v='obra', c='#b3a897', tc='#6f6a63')
c.ed('c:2214299156', 6, 2, tc='#a9cfc8', t='teja')
c.ed([(380, 607), (724, 712), (710, 763), (370, 655)], 7.5, 2, tc=BLANCO, c=CREMA); c.ed([(368, 682), (480, 715), (467, 772), (363, 740)], 6, 1, t='aguas', tc=BLANCO)
c.ed([(572, 757), (674, 790), (660, 845), (556, 812)], 6, 1, t='aguas', tc=BLANCO)
c.ed([(327, 787), (366, 799), (354, 851), (312, 839)], 4.5, tc=BLANCO); c.ed([(371, 800), (425, 816), (410, 871), (357, 855)], 4.5, tc=BLANCO)
c.ed([(288, 292), (318, 310), (290, 360), (262, 440), (250, 510), (245, 575), (215, 572), (222, 500), (232, 430), (258, 345)], 5, tc=BLANCO, c=CREMA)
c.ed([(247, 618), (285, 662), (243, 706), (200, 662)], 6, t='piramide', tc=BLANCO); c.ed([(890, 420), (930, 420), (930, 455), (890, 455)], 3)
c.piso('paving', [(425, 830), (475, 838), (700, 880), (955, 955), (965, 1010), (960, 1095), (940, 1275), (900, 1270), (925, 1130), (845, 1040), (700, 1008), (660, 1040), (640, 1100), (560, 1070), (340, 1005), (322, 1090), (285, 1075), (300, 950)], '#d3b48f')
c.piso('solid', [(305, 852), (408, 876), (386, 966), (300, 940)], '#3f7a5c')
c.piso('road', [(560, 1095), (648, 1108), (640, 1190), (545, 1165)])
c.piso('road', [(268, 747), (320, 760), (318, 785), (300, 900), (292, 1072), (274, 1070), (270, 900)]); c.piso('paving', 'o:1090833639', '#c08d7a')
c.piso('solid', [(719, 777), (838, 810), (823, 867), (708, 835)], '#d8cba8')
c.cancha('arcilla', *['o:109083363' + k for k in '3456']); c.cancha('arcilla', 'o:1090833647'); c.cancha('futsalVerde', 'o:1090833648'); c.cancha('colegio', 'o:1090833651')
c.cancha('sintetica', 'o:1090833637', 'o:1090833641'); c.cancha('futbol', 'o:1090833638', [(895, 479), (1096, 488), (1081, 797), (885, 782)])
c.bus((1052, 878), (1150, 906), 7, (-12, 40)); c.bus((1262, 1250), (1262, 1250), 1, (0, 40))
c.bahia((1000, 925), (1180, 978)); c.bahia((1262, 1190), (1262, 1330)); c.bahia((277, 800), (270, 1040))
c.fila(9, 7, 40, (1326, 540), (1310, 1090)); c.ar(13, 7, (482, 760), (520, 790), (470, 735), (625, 1010), (640, 1030), (580, 1090), (275, 740), (232, 712))
c.fila(6, 1, 30, (590, 740), (700, 772)); c.ar(6, 1, (930, 930), (915, 925), (945, 935), (410, 930), (430, 960)); c.fila(8, 7, 34, (900, 460), (1310, 555))
MURO = [(268, 1088), (330, 1106), (560, 1172), (605, 1185), (660, 1201), (760, 1230), (930, 1276), (1235, 1364), (1312, 1386)]
c.cerca('Calle 192', 'muro-concreto', MURO, color='#d2bfa9', alto=2.4, seto=dict(alto=3.1, fondo=1))
c.cerca('costado oriental', 'malla-eslabonada', [(1312, 1386), (1326, 1100), (1337, 800)], color='#8f9694')
# Al norte de z -10227 no hay celdas: el cerramiento y los edificios de ese lado no se dibujan.
c.cerca('costado occidental', 'malla-eslabonada', [(200, 716), (262, 742), (264, 900), (268, 1088)], color='#8f9694')
c.puerta(632, 1193, 6, relleno='lamina', color='#2f7a4c', colorPilar='#e3ddd2', alto=2.6); c.puerta(1285, 1378, 7, color='#33363a')
c.extra('pinos', MURO); c.extra('portico', [(603, 1184), (662, 1201)], c='#e3ddd2', h=3.9)
pinos = c

# ---------------------------------------------------------------- Colegio Santa María, Carrera 11
c = Campus('santamaria')
o = lambda k: 'o:1043282' + k
c.ed(o('685'), 9, v='alta', tc=BLANCO); c.ed(o('686'), 4.5, tc=BLANCO); c.ed(o('687'), 7.5, 2, tc=BLANCO)
c.ed(o('688'), 4, t='aguas', tc='#e3c155'); c.ed(o('689'), 4, t='aguas', tc='#e3c155'); c.ed(o('690'), 4, tc='#c9d3df'); c.ed(o('691'), 6.5, 2, tc=BLANCO)
for k in ('692', '693', '694', '695'): c.ed(o(k), 7, 2, tc='#aeb4b8', lucarna=1)
c.ed(o('696'), 10, t='aguas', v='coliseo', tc='#d9dbd8', c='#a39d8c'); c.ed(o('697'), 7, tc=BLANCO, c='#a39d8c', v='alta'); c.ed(o('698'), 4.6, tc=BLANCO)
c.ed(o('705'), 6, tc=BLANCO, v='alta'); c.ed(o('706'), 7, t='teja', tc='#bfc2c4', v='alta'); c.ed(o('708'), 3.4, tc='#d9d9d2')
c.ed([(303, 940), (430, 952), (424, 1072), (382, 1100), (340, 1096), (300, 1052)], 5.4, 2, t='teja', tc='#b9684c')
c.ed([(940, 1030), (1188, 1072), (1184, 1096), (936, 1056)], 4.2, tc='#b7b4aa', c='#a39d8c'); c.ed([(934, 1068), (978, 1075), (971, 1112), (928, 1105)], 4, tc=BLANCO)
c.ed([(1421, 806), (1449, 810), (1437, 902), (1409, 898)], 3.6, tc='#c9c8c3', v='porteria')
c.techo([(1262, 512), (1228, 800)], 5, 6.4, '#8fa39f')
c.piso('road', o('699')); c.piso('paving', [(1236, 850), (1254, 853), (1211, 1126), (1183, 1121)], '#c58168')
c.piso('road', [(1385, 918), (1447, 925), (1443, 948), (1380, 945)])
c.piso('paving', [(701, 900), (772, 906), (775, 888), (804, 892), (798, 938), (700, 929)], '#c58168')
c.cancha('futbol', o('736'))
for a, b in (((1252, 1010), (1395, 1030)), ((1240, 1075), (1385, 1098)), ((1325, 880), (1400, 888)), ((1065, 1136), (1165, 1150))): c.bahia(a, b)
c.bus((1228, 1140), (1340, 1158), 7, (-6, 40)); c.bus((1290, 960), (1290, 960), 1, (40, 6))
c.fila(15, 0, 36, (20, 1030), (340, 1085), (640, 1130), (960, 1165), (1160, 1200)); c.fila(12, 7, 46, (45, 1000), (300, 660), (440, 470), (530, 380)); c.fila(8, 1, 42, (560, 350), (930, 390))
c.ar(13, 0, (1030, 612), (1050, 595), (1010, 700), (985, 705), (990, 800), (865, 812), (870, 730), (395, 868), (485, 830), (520, 850), (450, 900), (735, 430), (530, 455), (910, 425), (1085, 490), (1328, 482), (1312, 640), (1470, 615), (1265, 772), (1340, 785), (1385, 790), (1328, 1210), (292, 905), (668, 688))
c.cerca('Carrera 11', 'muro-ladrillo', [(1536, 452), (1500, 640), (1460, 830), (1444, 906)], color='#a9583f', alto=2.5, columnas=dict(cada=4.2, color='#9b968c'))
c.cerca('Carrera 11, frente al parqueadero', 'reja-zocalo', [(1444, 906), (1440, 935), (1419, 952), (1398, 1070), (1376, 1210)], color='#1b1d1f', alto=2.4, altoZocalo=.25, zocalo='#a49f93', seto=dict(alto=1.9, fondo=.8))
c.cerca('costado sur', 'malla-eslabonada', [(1376, 1210), (1200, 1196), (700, 1130), (100, 1052)], color='#5f7f6c', seto=dict(alto=2.6, fondo=1))
c.cerca('costado occidental', 'malla-eslabonada', [(100, 1052), (100, 1026), (535, 338)], color='#5f7f6c')
c.cerca('costado norte', 'muro-ladrillo', [(535, 338), (1000, 390), (1536, 452)], color='#a9583f', alto=2.6)
c.puerta(1430, 943, 6.5, color='#1b1d1f', hojas='batientes')
c.extra('rotuloSantaMaria', [(1424, 955), (1416, 1000)], h=2.4)
santamaria = c

# ---------------------------------------------------------------- The English School, Calle 170
c = Campus('english')
AZUL = '#2a49b8'
c.ed([(690, 1092), (852, 1135), (822, 1268), (670, 1217)], 9, t='curva', v='alta', tc=AZUL); c.ed([(735, 1045), (850, 1080), (846, 1132), (726, 1099)], 6.5, 2, tc='#b9b4a8')
c.ed([(970, 1200), (1055, 1232), (1030, 1350), (945, 1325)], 8, 2, tc='#8fb0c6', t='teja'); c.ed([(1100, 1345), (1150, 1360), (1135, 1415), (1085, 1400)], 4.6, t='teja', tc=TEJA)
c.ed('c:2215101953', 9, 2, tc=BLANCO); c.ed([(818, 747), (990, 630), (1040, 655), (1034, 690), (880, 802), (845, 798)], 9.5, 3, tc='#dcdedd')
c.ed('c:2215101954', 7, 2, t='teja', tc=TEJA)
c.ed([(808, 925), (912, 905), (916, 936), (842, 957), (873, 1060), (838, 1055)], 4, tc=BLANCO); c.ed([(895, 962), (930, 946), (985, 1045), (958, 1060)], 4, tc=BLANCO)
c.ed([(945, 1070), (982, 1080), (950, 1185), (875, 1155), (885, 1120), (930, 1130)], 4, tc=BLANCO)
c.ed([(840, 305), (1062, 375), (1054, 404), (834, 338)], 3.8, tc=BLANCO); c.ed([(1070, 408), (1108, 420), (1101, 628), (1065, 625)], 3.8, tc=BLANCO)
c.extra('cubierta', [(820, 392), (875, 355), (945, 440), (905, 480)], h=6.5, c=AZUL); c.extra('carpa', [(745, 283), (790, 263), (832, 290), (834, 325), (795, 326)], h=5.5); c.extra('carpa', [(488, 118), (545, 145), (524, 187), (470, 160)], h=4.5)
c.techo([(675, 1100), (705, 1030), (780, 1050)], 6, 3.6, AZUL)
c.piso('road', [(640, 1000), (693, 1016), (667, 1090), (664, 1215), (752, 1242), (740, 1300), (890, 1312), (925, 1400), (1080, 1440), (1180, 1425), (1232, 1562), (900, 1478), (548, 1374), (590, 1200)], '#b3aea2')
c.piso('paving', [(850, 1140), (955, 1190), (940, 1262), (825, 1235)], '#c98a6e'); c.piso('paving', [(1062, 1240), (1130, 1302), (1096, 1345), (1034, 1345)], '#c98a6e')
c.piso('paving', [(985, 745), (1050, 700), (1062, 790), (985, 790)], '#d8d0bd')
c.piso('solid', [(720, 760), (775, 755), (785, 790), (770, 810), (785, 850), (745, 856), (715, 830), (725, 800)], '#a5797f'); c.piso('solid', [(945, 825), (1005, 815), (1000, 845), (955, 862)], '#6d87a6')
c.cancha('azul', [(343, 113), (388, 86), (433, 160), (387, 187)], [(405, 208), (455, 180), (515, 280), (470, 310)]); c.cancha('dura', [(497, 214), (528, 198), (578, 275), (545, 300)])
c.cancha('futbol', 'o:409180698'); c.cancha('juego', [(672, 885), (795, 900), (775, 1020), (660, 995)])
def ovalo(a, b, r, n=10):
    f = math.atan2(b[1] - a[1], b[0] - a[0]); q = []
    for k, (u, v) in enumerate((b, a)):
        q += [(u + r * math.cos(f + math.pi * (k - .5 + i / n)), v + r * math.sin(f + math.pi * (k - .5 + i / n))) for i in range(n + 1)]
    return q
c.anillo(ovalo((645, 335), (812, 628), 121), 7.2, '#a5483e', 6)
c.bus((768, 1352), (768, 1400), 4, (40, 8)); c.bus((1098, 1468), (1172, 1488), 6, (-14, 40)); c.bus((1092, 1524), (1190, 1550), 7, (-6, 40)); c.bus((960, 1418), (1010, 1436), 1, (40, 12)); c.bus((895, 1452), (1035, 1490), 3, (40, 11))
c.bahia((600, 1286), (700, 1304)); c.bahia((622, 1325), (705, 1340))
c.fila(12, 7, 40, (565, 1330), (615, 1080), (650, 900)); c.fila(13, 0, 44, (650, 730), (560, 540), (420, 330), (345, 190)); c.fila(13, 0, 38, (850, 285), (1050, 350), (1120, 420), (1130, 600), (1085, 790), (1080, 1000), (1085, 1150), (1150, 1300), (1190, 1420))
c.fila(11, 0, 60, (600, 1385), (900, 1470), (1180, 1545)); c.ar(12, 0, (850, 880), (870, 900), (930, 1235), (935, 1370), (1060, 1140), (1075, 1130), (985, 1420), (620, 1330), (690, 1385))
c.cerca('Calle 170, entrada 3', 'malla-eslabonada', [(535, 1372), (620, 1397), (830, 1452)], color='#2d3a4c', alto=2.4, seto=dict(alto=2.2, fondo=1), concertina=True)
c.cerca('Calle 170, patio de rutas', 'lamina-obra', [(830, 1452), (1010, 1506), (1236, 1573)], color='#40597c', colorPoste='#33475f', alto=2.4)
c.cerca('costado occidental', 'malla-eslabonada', [(535, 1372), (662, 762), (612, 600), (330, 130), (338, 70), (432, 8)], color='#5f7f6c')
c.cerca('canal', 'malla-eslabonada', [(432, 8), (600, 8), (1140, 318), (1168, 400), (1165, 640), (1096, 820), (1090, 1195), (1236, 1573)], color='#5f7f6c')
c.puerta(556, 1378, 7, color='#2f5fae', relleno='lamina', hojas='batientes'); c.puerta(1195, 1561, 7, color='#40597c', relleno='lamina')
c.extra('totem', [(575, 1387), (583, 1389)], h=5.2)
english = c

# ---------------------------------------------------------------- Gimnasio Campestre, Calle 165
c = Campus('campestre')
BL = '#e3e1da'
c.ed('o:766324071', 10.5, 3, v='brise', c=BL, tc='#b4bcc2'); c.ed('o:766370790', 10.5, 3, v='brise', c=BL, tc='#b4bcc2')
c.ed([(538, 727), (602, 740), (533, 1062), (470, 1047)], 10.5, 3, v='cinta', c=BL, tc='#a59d90')
c.ed('o:1231162365', 9.5, t='aguas', v='alta', tc='#83817b'); c.ed([(606, 545), (640, 541), (640, 700), (596, 690)], 7, v='portico', tc='#a49b90'); 
c.ed([(852, 690), (908, 700), (900, 768), (842, 752)], 5, tc='#83817b')
for k, h in (('57', 6), ('58', 6), ('59', 6), ('60', 6.5), ('61', 6), ('62', 6)): c.ed('o:12311623' + k, h, 2, tc='#cfd0cc')
c.ed('o:1231162363', 6.5, 2, tc='#83817b')
c.ed([(1108, 1034), (1130, 1038), (1118, 1225), (1097, 1221)], 6.5, v='ciego', c='#cfcdc6', tc='#d9d7d0'); c.ed([(1012, 1122), (1106, 1136), (1096, 1221), (1002, 1202)], 5.5, v='ciego', c='#cfcdc6', tc='#cdbf98')
c.ed([(1012, 1030), (1040, 1034), (1036, 1062), (1008, 1057)], 11, v='ciego', c='#cfcdc6', tc='#d9d7d0')
c.piso('road', [(190, 505), (345, 515), (340, 660), (187, 638)]); c.piso('solid', [(346, 570), (524, 590), (519, 690), (342, 672)], '#b9593f')
c.piso('paving', [(198, 432), (330, 455), (600, 538), (592, 690), (524, 690), (528, 580), (345, 560), (345, 512), (196, 500)], '#c58168')
c.piso('road', [(1135, 1150), (1232, 1160), (1370, 1172), (1348, 1290), (1240, 1268), (1130, 1238)]); c.piso('road', [(1240, 985), (1395, 990), (1385, 1036), (1235, 1022)], '#a5938c')
c.cancha('futbol', [(732, 770), (1005, 826), (926, 1192), (652, 1135)], [(255, 690), (466, 732), (392, 1082), (180, 1038)])
c.cancha('asfalto', 'o:766370791', 'o:1231162364')
c.bahia((210, 468), (480, 515)); c.bahia((1165, 1180), (1255, 1190)); c.bus((302, 548), (320, 548), 2, (0, 40)); c.bus((332, 640), (332, 640), 1, (0, 40))
c.fila(15, 0, 40, (185, 1040), (470, 1100), (640, 1140), (960, 1210), (1340, 1295)); c.fila(13, 0, 40, (182, 700), (172, 1040)); c.fila(13, 0, 40, (1430, 860), (1385, 1060), (1360, 1280)); c.fila(12, 0, 46, (400, 505), (640, 530))
c.ar(15, 0, (960, 960), (940, 945), (1030, 880), (1045, 900), (1010, 920), (1030, 960), (250, 500), (355, 535), (400, 540), (440, 550), (1160, 1010), (1190, 1040), (1215, 900), (1210, 960), (1335, 1100), (1310, 1200), (1335, 835), (1090, 830), (1115, 840), (1160, 1230), (1190, 1235))
S = [(171, 1052), (640, 1147), (1000, 1222), (1140, 1252)]
c.cerca('Calle 165', 'reja-zocalo', S, color='#1b1d1f', alto=2.4, zocalo='#d6d4cd', altoZocalo=.35, seto=dict(alto=2.5, fondo=1))
c.cerca('Calle 165, portería', 'muro-concreto', [(1140, 1252), (1180, 1261), (1250, 1276), (1350, 1301)], color='#b59a70', alto=2.4)
c.cerca('Carrera 8F', 'muro-concreto', [(171, 1052), (184, 700), (187, 565), (194, 420)], color='#d5d8cc', alto=2.6, concertina=True)
c.cerca('costado norte', 'muro-concreto', [(194, 420), (430, 480), (690, 524), (1505, 588)], retiro=.8, color='#c9c6ba', alto=2.4)
c.cerca('costado oriental', 'malla-eslabonada', [(1505, 588), (1430, 930), (1350, 1301)], color='#5f7f6c')
c.puerta(1207, 1267, 7, color='#1b1d1f', hojas='corrediza'); c.puerta(187, 570, 9, color='#6a5d52', relleno='barrotes', hojas='batientes')
c.extra('piedra', [(1140, 1252), (1182, 1261)], h=2.9)
campestre = c

# ---------------------------------------------------------------- Las Esclavas del Sagrado Corazón, Calle 175
c = Campus('esclavas')
c.ed('c:2213881352', 11, v='alta', tc='#c6c9cb')
for k in ('354', '356', '357'): c.ed('c:2213881' + k, 4.6, t='teja', tc='#8f8c84')
c.ed('c:2213881353', 6.5, 2, tc='#8f8c84'); c.ed('c:2213881355', 4.8, tc='#8f8c84'); c.ed('c:2213881364', 6.5, 2, tc='#8f8c84')
c.ed([(1005, 757), (1022, 722), (1152, 722), (1147, 890), (1135, 922), (1110, 922), (1096, 945), (992, 945)], 7.5, 2, t='teja', tc='#8f8c84'); c.ed([(1012, 985), (1012, 1058), (1070, 1058), (1070, 1092), (1112, 1092), (1112, 960), (1005, 960)], 5, 2, tc='#8f8c84')
c.ed('o:1184084030', 6, t='teja', tc='#6d7a6a', v='alta'); c.ed('c:2213881365', 4, t='aguas', v='esquina', tc='#a6452f'); c.ed('c:2213881358', 3.2)
c.techo([(570, 824), (783, 828), (753, 1342)], 3.2); c.techo([(556, 905), (570, 830)], 3.2); c.techo([(556, 905), (540, 1255)], 3.2); c.techo([(783, 870), (862, 873), (866, 828), (995, 830)], 3.2); c.techo([(753, 1340), (815, 1343), (822, 1326), (875, 1328)], 2.6); c.techo([(1096, 715), (1100, 575)], 4, 3, BLANCO)
c.piso('road', 'o:1184083995'); c.piso('road', 'o:1184084004'); c.piso('paving', [(350, 520), (400, 500), (600, 510), (565, 765), (480, 755), (360, 660)], '#d09a80')
c.piso('road', [(665, 1335), (715, 1340), (712, 1386), (664, 1380)])
c.cancha('asfalto', 'o:628373424', 'o:628373425', 'o:628373426', 'o:628373546'); c.cancha('sintetica', 'o:1184084035', 'o:1184084036'); c.cancha('juego', [(665, 540), (865, 530), (870, 640), (668, 650)])
for a, b in (((605, 1190), (598, 1330)), ((735, 1190), (728, 1330)), ((663, 1190), (657, 1330)), ((1000, 1110), (985, 1290)), ((1080, 1110), (1068, 1260))): c.bahia(a, b)
c.fila(7, 1, 26, (620, 480), (820, 415), (970, 398)); c.fila(9, 7, 26, (992, 430), (975, 700), (965, 820)); c.fila(12, 0, 38, (322, 700), (312, 1000), (300, 1340)); c.fila(8, 1, 26, (1172, 690), (1160, 960), (1130, 1400)); c.fila(8, 0, 34, (1300, 262), (1185, 510))
c.ar(9, 0, (620, 550), (640, 625), (658, 648), (622, 768), (640, 775), (530, 1290), (470, 1300), (840, 1240), (840, 850), (900, 850), (820, 1210), (1050, 1060), (1080, 1395), (1110, 1390), (590, 1290), (1140, 640), (1060, 640), (1060, 610), (1135, 600))
c.fila(8, 1, 40, (330, 1360), (620, 1378)); c.fila(8, 1, 46, (770, 1392), (990, 1408))
S = [(308, 1354), (600, 1376), (700, 1386), (960, 1408), (1118, 1424)]
c.cerca('Calle 175', 'reja-zocalo', S, color='#22252a', alto=2.3, zocalo='#a35a40', altoZocalo=.95, seto=dict(alto=2.3, fondo=.7), columnas=dict(cada=3.4, ancho=.55, color='#a35a40', material='brick'))
c.cerca('costado occidental', 'malla-eslabonada', [(308, 1354), (350, 420)], color='#5f7f6c'); c.cerca('costado norte', 'muro-ladrillo', [(350, 420), (980, 306), (1300, 252)], color='#a9583f')
c.cerca('costado oriental', 'muro-ladrillo', [(1300, 252), (1160, 592), (1180, 664), (1118, 1424)], retiro=1.6, color='#a9583f')
c.puerta(688, 1385, 7, color='#1b1d1f', hojas='batientes', caseta='izquierda', colorCaseta='#a35a40'); c.puerta(972, 1409, 6, color='#1b1d1f')
c.extra('porteriaEsclavas', [(640, 1380), (762, 1391)], h=2.9)
esclavas = c

# ---------------------------------------------------------------- Colegio Calasanz, Calle 175 con Carrera 20A
c = Campus('calasanz')
k = lambda i: 'c:22143' + i
c.ed('c:2213881368', 6, 2, tc='#75726c'); c.ed('c:2213885468', 4, tc='#75726c'); c.ed('c:2213885469', 6, 2, tc='#75726c')
c.ed(k('27823'), 6.5, 2, tc='#75726c', v='cinta'); 
for i in ('27824', '31921', '31922'): c.ed(k(i), 6.5, 2, t='aguas', tc='#75726c', v='cinta')
c.ed(k('31924'), 6, 2, tc='#75726c'); c.ed(k('31923'), 7, tc='#75726c', v='alta'); c.ed(k('31925'), 6.5, 2, tc='#75726c')
c.ed([(468, 756), (726, 772), (720, 886), (462, 872)], 7, 2, tc='#75726c', v='cinta'); c.ed(k('31927'), 5.5, t='curva', v='alta', tc='#2b45a8'); c.ed(k('31928'), 13, v='ranura', tc='#7f7b74')
c.ed([(1118, 316), (1150, 312), (1238, 318), (1238, 386), (1112, 380)], 7.5, 2, t='teja', tc='#8a877f'); c.ed('o:949027200', 4, t='aguas', tc='#75726c'); c.ed('o:949027211', 4, t='teja', tc=TEJA)
c.techo([(368, 700), (475, 698)], 6, 3.6, BLANCO); c.techo([(452, 700), (443, 905)], 6, 3.6, BLANCO)
c.piso('road', [(325, 1096), (470, 1110), (460, 1290), (306, 1276)]); c.piso('road', [(470, 1112), (770, 1130), (775, 1310), (462, 1290)]); c.piso('road', [(560, 890), (620, 895), (612, 1105), (552, 1100)])
c.piso('road', [(770, 268), (800, 270), (795, 640), (764, 640)]); c.piso('solid', [(748, 655), (770, 655), (762, 958), (738, 958)], '#5a78b4')
c.cancha('asfalto', 'o:409180699', 'o:409180700', 'o:409180701', 'o:949027212'); c.cancha('azul', 'o:409180703', 'o:949027213'); c.cancha('sintetica', 'o:1538361403'); c.cancha('futbol', 'o:409180702')
c.anillo([(806, 772), (1130, 770), (1162, 790), (1170, 830), (1160, 1265), (1140, 1298), (1105, 1306), (815, 1298), (788, 1280), (780, 1250), (790, 800)], 5, '#676463')
c.bahia((335, 1190), (328, 1265)); c.bahia((385, 1130), (375, 1260)); c.bahia((440, 1130), (432, 1260))
c.fila(13, 0, 44, (345, 300), (330, 640), (322, 900), (330, 1080)); c.fila(14, 0, 44, (1262, 330), (1245, 800), (1230, 1330)); c.fila(13, 0, 44, (320, 1290), (780, 1322), (1230, 1345)); c.fila(14, 0, 40, (870, 285), (1080, 300)); c.fila(9, 1, 46, (770, 760), (755, 1290))
c.ar(13, 0, (825, 565), (870, 580), (955, 570), (985, 575), (960, 420), (985, 445), (1000, 660), (870, 680), (850, 700), (1015, 670), (1015, 735), (1180, 1140), (1200, 1180), (1170, 1200), (580, 440), (620, 620), (380, 1000), (365, 1040), (350, 760), (355, 800))
c.cerca('Calle 175', 'malla-eslabonada', [(368, 238), (780, 262), (1274, 296)], color='#8a7d5a', alto=2.4, zocalo='#a35a40', altoZocalo=.4, seto=dict(alto=2.4, fondo=.8), concertina=True)
c.cerca('Carrera 20A', 'malla-eslabonada', [(368, 238), (333, 920), (303, 1292)], retiro=2.4, color='#a3925f', alto=2.6, zocalo='#a35a40', altoZocalo=.6)
c.cerca('Calle 173', 'malla-eslabonada', [(303, 1292), (1240, 1350)], retiro=1.8, color='#8f9694', seto=dict(alto=2.2, fondo=.8)); c.cerca('costado oriental', 'malla-eslabonada', [(1240, 1350), (1274, 296)], retiro=3, color='#8f9694', seto=dict(alto=2.4, fondo=.8))
c.puerta(784, 262, 8, relleno='lamina', color='#b7a883', hojas='batientes', colorPilar='#a35a40', alto=2.8); c.puerta(332, 930, 8, color='#a3925f', relleno='malla', hojas='batientes'); c.puerta(312, 1180, 6, color='#a3925f', relleno='malla')
c.extra('rotuloCalasanz', [(777, 262), (763, 261)], h=2.85)
calasanz = c

# ---------------------------------------------------------------- Eucarístico Villa Guadalupe, Calle 170
c = Campus('guadalupe')
for i, h, q in (('4721038', 7, 2), ('4721039', 6, 2), ('4721040', 6.5, 2), ('4721041', 7, 2), ('4721042', 7, 2), ('4721043', 6.5, 2), ('4721044', 6.5, 2), ('4721046', 4, 1), ('4721047', 4, 1), ('4721048', 4, 1), ('4716928', 7.5, 2)): c.ed('c:221' + i, h, q, t='teja', tc='#b3634a')
c.ed('c:2214721037', 10, t='teja', v='alta', tc='#b3634a'); c.ed('o:1499346714', 4, t='teja', tc='#b3634a'); c.ed('o:1499346718', 6.5, 2, t='teja', tc='#85817b')
c.piso('paving', [(545, 915), (605, 918), (775, 932), (745, 1035), (715, 1040), (720, 1130), (690, 1170), (650, 1165), (640, 1050), (530, 1000)], '#cf9478'); c.piso('road', [(590, 990), (720, 995), (712, 1050), (640, 1042), (585, 1025)])
c.piso('paving', 'o:1499346725', '#cb7f63'); c.piso('paving', [(1310, 738), (1372, 748), (1330, 935), (1285, 930)], '#cb7f63'); c.piso('paving', [(1090, 1395), (1140, 1405), (1130, 1500), (1080, 1488)], '#cb7f63')
c.piso('solid', [(245, 1268), (640, 1345), (620, 1375), (255, 1290)], '#b7ab92'); c.piso('road', [(625, 1270), (660, 1275), (640, 1385), (610, 1375)])
c.cancha('futsalRoja', 'o:1499346707'); c.cancha('azul', 'o:1499346708'); c.cancha('asfalto', 'o:1499346709', 'o:1499346710'); c.cancha('futsalVerde', 'o:1499346711'); c.cancha('futbol', 'o:409180697')
c.bahia((1240, 960), (1165, 1370)); c.bus((1290, 960), (1290, 960), 1, (-8, 40)); c.bus((1290, 1100), (1240, 1330), 3, (-8, 40)); c.bahia((470, 1322), (600, 1346))
c.fila(9, 7, 22, (1140, 1040), (1080, 1390)); c.fila(16, 7, 34, (100, 1130), (300, 1175), (490, 1235)); c.fila(13, 0, 40, (80, 1190), (105, 900), (125, 580)); c.fila(12, 0, 42, (400, 520), (640, 490), (650, 100)); c.fila(12, 0, 42, (1010, 110), (1130, 320)); c.fila(12, 0, 42, (1330, 640), (1385, 800), (1270, 1400))
c.ar(18, 7, (680, 1160), (720, 1180), (700, 1230), (740, 1240), (690, 1290), (840, 1290), (870, 1330), (900, 1350), (940, 1340), (960, 1300), (1020, 1190), (1030, 1240), (850, 1230), (900, 1290), (800, 1190), (760, 1210)); c.ar(15, 0, (790, 60), (810, 75), (830, 60), (850, 90), (1200, 840), (1220, 860), (1215, 880), (1150, 1405), (1170, 1420), (590, 895), (700, 1010), (715, 1080), (740, 1000), (300, 905), (285, 990), (300, 1040), (400, 1100), (365, 1070))
S = [(56, 1224), (230, 1270), (640, 1362), (800, 1405), (1100, 1488), (1234, 1512)]
c.cerca('Calle 170', 'reja-zocalo', S, color='#8c4a35', alto=2.3, zocalo='#8f5a48', altoZocalo=.3, columnas=dict(cada=16, ancho=.5, color='#a35a40', material='brick'))
c.cerca('costado occidental', 'malla-eslabonada', [(56, 1224), (116, 562), (386, 540), (634, 504), (662, 78)], color='#5f7f6c'); c.cerca('costado norte', 'muro-ladrillo', [(662, 78), (992, 92)], color='#a9583f')
c.puerta(628, 1360, 6, color='#8c4a35', hojas='batientes'); c.puerta(1112, 1490, 6.5, color='#8c4a35', hojas='batientes', caseta='derecha', colorCaseta='#a35a40')
guadalupe = c

FUENTES = {'sancarlos': 'Calle 192: fotos de calle de mar-2026.', 'pinos': 'Calle 192: fotos de calle de mar-2026.', 'santamaria': 'Carrera 11: fotos de calle de feb-2025.', 'english': 'Calle 170: foto esférica de nov-2025.',
 'campestre': 'Calle 165 y Carrera 8F: fotos de calle de feb-2025.', 'esclavas': 'Calle 175: fotos de calle de feb-2025.', 'calasanz': 'Calle 175 y Carrera 20A: fotos de calle de feb-2025.', 'guadalupe': 'Calle 170: foto esférica de nov-2025.'}
NOMBRES = {'sancarlos': 'Colegio San Carlos', 'pinos': 'Gimnasio Los Pinos', 'santamaria': 'Colegio Santa María', 'english': 'The English School', 'campestre': 'Gimnasio Campestre', 'esclavas': 'Colegio Las Esclavas del Sagrado Corazón de Jesús', 'calasanz': 'Colegio Calasanz', 'guadalupe': 'Colegio Eucarístico Villa Guadalupe'}
TODOS = [sancarlos, pinos, santamaria, english, campestre, esclavas, calasanz, guadalupe]

# Calles 127 a 153: mismo formato, en su propio archivo.
exec(compile(open(os.path.join(AQUI, 'calle127.py')).read(), 'calle127.py', 'exec'))
# Suba: mismo formato, en su propio archivo.
exec(compile(open(os.path.join(AQUI, 'suba.py')).read(), 'suba.py', 'exec'))
# Occidente y sur: Kennedy, Bosa, El Tunal, Restrepo y la Avenida 68.
exec(compile(open(os.path.join(AQUI, 'occidenteSur.py')).read(), 'occidenteSur.py', 'exec'))
# Chapinero y el centro.
exec(compile(open(os.path.join(AQUI, 'chapinero.py')).read(), 'chapinero.py', 'exec'))

def linea(p, q, w): return al_borde(q, *p, cerrado=False) < w
def main():
    datos = []
    for c in TODOS:
        d = c.d; r = d['lindero']; bx = [e['p'] for e in d['edificios']] + [x['p'] for x in d['extras'] if len(x['p']) > 2]
        duro = [q for _, q in d['canchas']] + [q for m, q, _ in d['pisos'] if m == 'road']
        ok = []
        for a in d['arboles']:
            x, z = a[:2]
            if not dentro(r, x, z) or al_borde(r, x, z) < 1.6: continue
            if any(dentro(p, x, z) or al_borde(p, x, z) < 2.2 for p in bx): continue
            if any(dentro(p, x, z) or al_borde(p, x, z) < .8 for p in duro): continue
            if any(dentro(p, x, z) and al_borde(p, x, z) < w + .8 or al_borde(p, x, z) < .8 for p, w, *_ in d['anillos']): continue
            if any(linea((x, z), q, w / 2 + 1) for w, _, q in d['vias']) or any(linea((x, z), q, w / 2 + 1) for q, w, *_ in d['techos']): continue
            if any(math.hypot(x - g['x'], z - g['z']) < g['ancho'] / 2 + 3 for g in c.porterias) or any(math.hypot(x - b[0], z - b[1]) < 6 for b in d['buses']): continue
            if any(math.hypot(x - q[0], z - q[1]) < 3 for q in ok): continue
            ok.append(a)
        d['arboles'] = ok; datos.append(d)
        cx = sum(p[0] for p in r) / len(r); cz = sum(p[1] for p in r) / len(r)
        json.dump(dict(predio=NOMBRES[c.n], fuente='Lindero de OpenStreetMap (ODbL) e imagen aérea. ' + FUENTES[c.n], dentro=[round(cx, 1), round(cz, 1)], tramos=c.tramos, porterias=c.porterias),
                  open(os.path.join(RAIZ, 'source/predios/cerramientos/colegiosNorte-' + c.n + '.json'), 'w'), ensure_ascii=False, indent=1)
        print(c.n, 'edificios', len(d['edificios']), 'árboles', len(ok), 'de', len(c.d['arboles']))
    with open(os.path.join(RAIZ, 'dist/colegiosNorteDatos.js'), 'w') as f:
        f.write('// Generado por source/colegios/trazo.py. Linderos y huellas: © colaboradores de OpenStreetMap (ODbL) y Catastro de Bogotá (CC BY 4.0).\nexport const colegios=[\n' + ',\n'.join(json.dumps(d, ensure_ascii=False, separators=(',', ':')) for d in datos) + '\n]\n')
main()
