"""Lee la ortofoto distrital 2025 (CC BY 4.0) sobre el humedal Córdoba y deja sólo trazos propios en capas.json.

uv run -q --with numpy,pillow,opencv-python-headless,scipy,shapely python -I source/humedalCordoba/leer_orto.py CARPETA [--ver]
CARPETA guarda la imagen y no entra al repositorio; orto.npy (RGB e infrarrojo, 0,25 m por punto, ejes del juego) se baja si no está.
Salida: espejos de agua, plantas flotantes, enredadera o junco claro, y cada copa con radio y color.
"""
import json, math, subprocess, sys
from pathlib import Path
from urllib.parse import urlencode
import cv2, numpy as np
from PIL import Image
from scipy import ndimage as nd
from shapely import Polygon, LineString
from shapely.ops import unary_union

AQUI = Path(__file__).resolve().parent
CARPETA = Path(sys.argv[1]); CARPETA.mkdir(parents=True, exist_ok=True)
API = json.loads((AQUI.parent/'orto/meta.json').read_text())['api']
X0, X1, Z0, Z1, P = -4500, -2500, -4000, -1000, .25
geo = lambda x, z: (-74.0526848+(.889*x-.4579*z)/110954, 4.6771797+(-.4579*x-.889*z)/110585)


def mosaico():
    f = CARPETA/'orto.npy'
    if f.exists():
        return np.load(f)
    W, H = int((X1-X0)/P), int((Z1-Z0)/P); sale = np.zeros((H, W, 4), np.uint8)
    for x0 in range(X0, X1, 500):
        for z0 in range(Z0, Z1, 500):
            q = [geo(x, z) for x in (x0, x0+500) for z in (z0, z0+500)]
            a, b, c, d = min(p[0] for p in q), max(p[0] for p in q), min(p[1] for p in q), max(p[1] for p in q)
            TU = 2600; TV = round(TU*(d-c)/(b-a)); capas = []
            for nombre, bandas in (('rgb', '0,1,2'), ('nir', '3')):
                g = CARPETA/f'{x0}_{z0}_{nombre}.jpg'
                if not g.exists():
                    u = API+'?'+urlencode(dict(bbox=f'{a:.7f},{c:.7f},{b:.7f},{d:.7f}', bboxSR=4326, imageSR=4326, size=f'{TU},{TV}', format='jpg',
                                               pixelType='U8', interpolation='RSP_BilinearInterpolation', renderingRule='', bandIds=bandas, f='image'))
                    subprocess.run(['curl', '-fsSL', '--retry', '3', '--max-time', '120', u, '-o', str(g)], check=True)
                capas.append(np.asarray(Image.open(g).convert('RGB' if nombre == 'rgb' else 'L')))
            n0, n1, m0, m1 = [int(v/P) for v in (x0-X0, x0+500-X0, z0-Z0, z0+500-Z0)]
            LO, LA = geo((X0+(np.arange(n0, n1)+.5)*P)[None, :], (Z0+(np.arange(m0, m1)+.5)*P)[:, None])
            U = np.clip(((LO-a)/(b-a)*TU).astype(int), 0, TU-1); V = np.clip(((d-LA)/(d-c)*TV).astype(int), 0, TV-1)
            sale[m0:m1, n0:n1, :3] = capas[0][V, U]; sale[m0:m1, n0:n1, 3] = capas[1][V, U]
    np.save(f, sale); return sale


def anillos(mascara, area, tol):
    sale = []
    for c in cv2.findContours(mascara.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0]:
        if len(c) < 4: continue
        g = Polygon([(X0+(x+.5)*P, Z0+(z+.5)*P) for x, z in c[:, 0]]).buffer(0).simplify(tol)
        for q in getattr(g, 'geoms', [g]):
            if q.area >= area: sale.append([[round(x, 1), round(z, 1)] for x, z in list(q.exterior.coords)[:-1]])
    return sale


o = mosaico().astype(np.float32)
osm = json.loads((AQUI/'osm.json').read_text()); T = json.loads((AQUI/'trazos.json').read_text())
A = lambda r: np.array([[(x-X0)/P, (z-Z0)/P] for x, z in r], np.int32)
zona = np.zeros(o.shape[:2], np.uint8)
for r in osm['reserva']+T['bordes']: cv2.fillPoly(zona, [A(r)], 1)
agua_osm = np.zeros_like(zona)
for r in osm['agua']: cv2.fillPoly(agua_osm, [A(r)], 1)
for r in osm['rio']: cv2.polylines(agua_osm, [A(r)], False, 1, int(12/P))
disco = lambda k: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2*k+1, 2*k+1))
agua_osm = cv2.dilate(agua_osm, disco(24))
r, g, b, n = (o[..., k] for k in range(4)); lum = (r+g+b)/3; ndvi = (n-r)/(n+r+1)
S = lambda a, s: cv2.GaussianBlur(a, (0, 0), s)
aspero = lambda s: np.sqrt(np.maximum(0, S(lum**2, s)-S(lum, s)**2))
abre = lambda m, k: cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_OPEN, disco(k)); cierra = lambda m, k: cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, disco(k))
L, V, B = S(lum, 2), S(ndvi, 2), S(b-r, 2)
# El agua es lo único sin infrarrojo, liso y algo azulado que cae donde OSM dibuja el humedal inundado.
agua = (V < T['umbral_ndvi']) & (aspero(3) < 9) & (B > -4) & (agua_osm > 0) & (zona > 0)
agua = cierra(abre(agua, 3), 6)
for q in T['agua_mano']: cv2.fillPoly(agua, [A(q)], 1)
verde = S(g-(r+b)/2, 4)
claro = cierra(abre((verde > T['umbral_claro']) & (L > 45) & (zona > 0) & (agua == 0), 6), 8)       # hoja ancha verde limón: enredadera sobre el juncal
flota = cierra(abre((V > .05) & (aspero(4) < 5.5) & (agua_osm > 0) & (zona > 0) & (agua == 0) & (claro == 0), 6), 10)   # tapete liso: buchón, lenteja y sombrilla de agua
copa = ((S(ndvi, 1.5) > .1) & (aspero(4) > 5.5) & (zona > 0) & (agua == 0) & (flota == 0)).astype(np.uint8)
copa = abre(cierra(copa, 4), 7)
hondo = S(cv2.distanceTransform(copa, cv2.DIST_L2, 5), 3)*P; brillo = S(lum, 5)
# En bosque cerrado la distancia al borde no separa copas: se busca la cima en el brillo de cada una.
cima = (brillo == nd.maximum_filter(brillo, size=19)) & (copa > 0) & (hondo > .8)
claros = [S(o[..., k], 6) for k in range(4)]; arboles = []
for v, u in zip(*np.nonzero(cima)):
    q = brillo[max(0, v-40):v+41, max(0, u-40):u+41]; radio = 0
    for t in range(3, 28):   # radio: hasta donde el brillo baja a una sombra entre copas
        a = [brillo[min(o.shape[0]-1, max(0, v+int(t*math.sin(w)))), min(o.shape[1]-1, max(0, u+int(t*math.cos(w))))] for w in np.linspace(0, 6.28, 12, endpoint=False)]
        if np.mean(a) < .82*brillo[v, u]: break
        radio = t
    arboles.append([round(X0+(u+.5)*P, 1), round(Z0+(v+.5)*P, 1), round(radio*P, 1), *[int(c[v, u]) for c in claros]])
capas = {'fuente': 'Trazos propios sobre la ortoimagen 2025 de Bogotá, SDP y SIGLA S.A.S., distribuida por IDECA (CC BY 4.0)',
         'agua': anillos(agua, 12, .35), 'flota': anillos(flota, 40, .7), 'claro': anillos(claro, 30, .8), 'arboles': arboles}
m1 = cv2.resize(copa, None, fx=.25, fy=.25, interpolation=cv2.INTER_AREA)
ravel = m1.ravel(); corte = np.flatnonzero(np.diff(ravel))+1; pos = np.concatenate([[0], corte, [ravel.size]])
capas['copas'] = {'x0': X0, 'z0': Z0, 'ancho': m1.shape[1], 'primero': int(ravel[0]), 'rle': [int(v) for v in np.diff(pos)]}
(AQUI/'capas.json').write_text(json.dumps(capas, separators=(',', ':'), ensure_ascii=False))
ha = lambda m: round(float(m.sum())*P*P/1e4, 2)
print('zona', ha(zona), 'agua', ha(agua), 'flotante', ha(flota), 'claro', ha(claro), 'copa', ha(copa), 'copas', len(arboles))
if '--ver' in sys.argv:
    im = np.clip(o[..., 2::-1]*1.5, 0, 255).astype(np.uint8)[::2, ::2].copy(); e = lambda q: A(q)//2
    for k, c in (('agua', (255, 160, 0)), ('flota', (255, 0, 255)), ('claro', (0, 230, 255))):
        for q in capas[k]: cv2.polylines(im, [e(q)], True, c, 2)
    for a in arboles: cv2.circle(im, (int((a[0]-X0)/P/2), int((a[1]-Z0)/P/2)), max(2, int(a[2]/P/2)), (80, 80, 255), 1)
    np.save(CARPETA/'ver.npy', im)
