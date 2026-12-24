"""Lee la ortofoto distrital 2025 (CC BY 4.0) y deja sólo trazos propios: lagos, trampas de arena y copas.

uv run -q --with numpy,pillow,opencv-python-headless,scipy,shapely python -I source/countryClub/leer_orto.py CARPETA
CARPETA guarda la imagen y no entra al repositorio. Escribe source/countryClub/capas.json.
La imagen se pide con la misma proporción de la caja: si no, el servicio la amplía y todo queda corrido.
"""
import json, math, subprocess, sys
from pathlib import Path
from urllib.parse import urlencode
import cv2, numpy as np
from PIL import Image
from scipy import ndimage as nd
from shapely import Polygon

AQUI = Path(__file__).resolve().parent
CARPETA = Path(sys.argv[1]); CARPETA.mkdir(parents=True, exist_ok=True)
API = json.loads((AQUI.parent/'orto/meta.json').read_text())['api']
X0, X1, Z0, Z1, P = -1420, 180, -4480, -3230, .25


def mosaico():
    f = CARPETA/'orto.npy'
    if f.exists():
        return np.load(f)
    W, H = int((X1-X0)/P), int((Z1-Z0)/P)
    x = X0+(np.arange(W)+.5)*P; z = Z0+(np.arange(H)+.5)*P
    LO = -74.0526848+(.889*x[None, :]-.4579*z[:, None])/110954
    LA = 4.6771797+(-.4579*x[None, :]-.889*z[:, None])/110585
    lo0, lo1, la0, la1 = LO.min(), LO.max(), LA.min(), LA.max()
    N, T = 4, 2000; TV = round(T*(la1-la0)/(lo1-lo0))
    sale = np.zeros((H, W, 4), np.uint8)
    for i in range(N):
        for j in range(N):
            a, b = lo0+(lo1-lo0)*i/N, lo0+(lo1-lo0)*(i+1)/N; c, d = la0+(la1-la0)*j/N, la0+(la1-la0)*(j+1)/N
            capas = []
            for nombre, bandas in (('rgb', '0,1,2'), ('nir', '3')):
                g = CARPETA/f'{i}_{j}_{nombre}.jpg'
                if not g.exists():
                    u = API+'?'+urlencode(dict(bbox=f'{a:.7f},{c:.7f},{b:.7f},{d:.7f}', bboxSR=4326, imageSR=4326, size=f'{T},{TV}', format='jpg',
                                               pixelType='U8', interpolation='RSP_BilinearInterpolation', renderingRule='', bandIds=bandas, f='image'))
                    subprocess.run(['curl', '-fsSL', '--max-time', '120', u, '-o', str(g)], check=True)
                capas.append(np.asarray(Image.open(g).convert('RGB' if nombre == 'rgb' else 'L')))
            u = (LO-a)/(b-a)*T; v = (d-LA)/(d-c)*TV; m = (u >= 0) & (u < T) & (v >= 0) & (v < TV)
            U, V = u[m].astype(int), v[m].astype(int); q = sale[m]; q[:, :3] = capas[0][V, U]; q[:, 3] = capas[1][V, U]; sale[m] = q
    np.save(f, sale)
    return sale


def anillos(mascara, area, tol):
    sale = []
    for c in cv2.findContours(mascara.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0]:
        if len(c) < 4:
            continue
        g = Polygon([(X0+(x+.5)*P, Z0+(z+.5)*P) for x, z in c[:, 0]]).buffer(0).simplify(tol)
        for q in getattr(g, 'geoms', [g]):
            if q.area >= area:
                sale.append([[round(x, 1), round(z, 1)] for x, z in list(q.exterior.coords)[:-1]])
    return sale


o = mosaico().astype(np.float32)
osm = json.loads((AQUI/'osm.json').read_text())
A = lambda r: np.array([[(x-X0)/P, (z-Z0)/P] for x, z in r], np.int32)
dentro = np.zeros(o.shape[:2], np.uint8)
cv2.fillPoly(dentro, [A(osm['club'])], 1); club = dentro.copy(); cv2.fillPoly(dentro, [A(osm['parque'])], 1)
r, g, b, n = (o[..., k] for k in range(4)); lum = (r+g+b)/3; ndvi = (n-r)/(n+r+1)
S = lambda a, s: cv2.GaussianBlur(a, (0, 0), s)
aspero = lambda s: np.sqrt(np.maximum(0, S(lum**2, s)-S(lum, s)**2))
disco = lambda k: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2*k+1, 2*k+1))
# El campo de golf sin sede ni canchas: ahí no hay techos que se confundan con arena.
campo = club.copy()
for q in json.loads((AQUI/'trazos.json').read_text())['sin_campo']:
    cv2.fillPoly(campo, [A(q)], 0)
agua = (S(n, 1.5) < 52) & (S(ndvi, 1.5) < .12) & (aspero(2) < 7) & (campo > 0)
agua = cv2.morphologyEx(agua.astype(np.uint8), cv2.MORPH_OPEN, disco(8))
agua = cv2.morphologyEx(agua, cv2.MORPH_CLOSE, disco(14))
arena = ((S(ndvi, 1) < .1) & (S(lum, 1) > 72) & (campo > 0)).astype(np.uint8)
arena = cv2.morphologyEx(arena, cv2.MORPH_OPEN, disco(4)); arena = cv2.morphologyEx(arena, cv2.MORPH_CLOSE, disco(6))
# Copa: verde y áspera. La hierba segada es lisa.
copa = ((S(ndvi, 1.5) > .12) & (aspero(4) > 6.6) & (dentro > 0) & (agua == 0) & (cv2.dilate(arena, disco(9)) == 0)).astype(np.uint8)
copa = cv2.morphologyEx(cv2.morphologyEx(copa, cv2.MORPH_CLOSE, disco(4)), cv2.MORPH_OPEN, disco(7))
hondo = S(cv2.distanceTransform(copa, cv2.DIST_L2, 5), 3)*P
cima = (hondo == nd.maximum_filter(hondo, size=17)) & (hondo > 1.7)
arboles = []
claro = [S(o[..., k], 6) for k in range(4)]
for v, u in zip(*np.nonzero(cima)):
    arboles.append([round(X0+(u+.5)*P, 1), round(Z0+(v+.5)*P, 1), round(float(hondo[v, u]), 1), *[int(c[v, u]) for c in claro]])
capas = {'fuente': 'Trazos propios sobre la ortoimagen 2025 de Bogotá, SDP y SIGLA S.A.S., distribuida por IDECA (CC BY 4.0)',
         'lagos': anillos(agua, 250, .5), 'arena': anillos(arena, 14, .3),
         'arboles': arboles}
m2 = cv2.resize(copa, None, fx=.25, fy=.25, interpolation=cv2.INTER_AREA)
rle, plano = [], m2.ravel(); corte = np.flatnonzero(np.diff(plano))+1; pos = np.concatenate([[0], corte, [plano.size]])
capas['copas'] = {'x0': X0, 'z0': Z0, 'paso': 1, 'ancho': m2.shape[1], 'primero': int(plano[0]), 'rle': [int(v) for v in np.diff(pos)]}
(AQUI/'capas.json').write_text(json.dumps(capas, separators=(',', ':'), ensure_ascii=False))
print('lagos', [round(Polygon(q).area) for q in capas['lagos']], 'arena', len(capas['arena']), 'copa ha', copa.sum()*P*P/1e4, 'árboles', len(arboles))
if '--ver' in sys.argv:
    im = np.clip((o[..., 2::-1]-15)*2, 0, 255).astype(np.uint8)[::2, ::2].copy()
    e = lambda q: (np.array(A(q))//2).astype(np.int32)
    for q in capas['lagos']: cv2.polylines(im, [e(q)], True, (255, 160, 0), 2)
    for q in capas['arena']: cv2.polylines(im, [e(q)], True, (0, 230, 255), 2)
    for a in arboles: cv2.circle(im, (int((a[0]-X0)/P/2), int((a[1]-Z0)/P/2)), max(2, int(a[2]/P/2)), (80, 80, 255), 1)
    cv2.imwrite(str(CARPETA/'ver.jpg'), im)
