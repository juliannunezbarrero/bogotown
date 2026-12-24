"""Arma la portada: el centro con los cerros, y aparte las torres que tapan el logo.

    ~/bogotown-trailer/.venv/bin/python source/marca/portada.py cuadro.png
El cuadro es de la toma a4_cierre del tráiler (1920x1080, segundo 0.5). El contorno de las torres está
trazado a mano sobre ese cuadro y luego se ajusta al borde real: con otro cuadro hay que rehacerlo.
"""
import subprocess, sys, tempfile
from pathlib import Path
import cv2, numpy as np

dist = Path(__file__).resolve().parents[2] / 'dist'
im = cv2.imread(sys.argv[1])
# Contorno de arriba de la primera fila de edificios, al doble de escala y con y desde 500.
IZQ = [(0,445),(120,445),(150,440),(240,455),(240,530),(313,530),(313,335),(380,323),(467,320),(467,405),(518,405),(518,388),(655,385),(655,440),(700,440),
 (728,440),(728,346),(780,346),(780,369),(843,369),(843,378),(880,372),(917,379),(917,440),(970,440),(970,392),(980,388),(980,314),(1022,314),(1022,436),(1037,440),(1037,490),(1078,490),
 (1082,404),(1120,402),(1120,470),(1148,470),(1150,440),(1192,437),(1192,492),(1230,492),(1232,480),(1264,480),(1264,177),(1310,175),(1313,168),(1332,168),(1332,176),(1382,177),
 (1382,207),(1415,178),(1432,177),(1433,160),(1447,158),(1459,134),(1471,158),(1486,160),(1486,176),(1503,177),(1545,214),(1545,162),(1562,162),(1565,156),(1600,156),(1603,162),
 (1620,163),(1620,310),(1728,310),(1728,322),(1800,320),(1805,278),(1812,265),(1850,265),(1855,320),(1872,323),(1872,385),(1920,385)]
DER = [(0,302),(30,302),(30,252),(103,250),(165,251),(165,446),(260,446),(262,520),(300,515),(367,515),(367,302),(385,296),(423,302),(425,455),(460,455),(460,138),(500,135),(540,138),
 (540,409),(575,408),(575,375),(643,372),(655,345),(725,335),(730,348),(757,348),(757,258),(808,258),(808,372),(873,376),(875,318),(945,316),(945,228),(1070,228),(1070,285),(1175,279),
 (1175,310),(1200,310),(1200,142),(1243,142),(1250,240),(1258,240),(1258,97),(1283,97),(1288,180),(1297,215),(1305,265),(1357,266),(1357,330),(1510,328),(1510,380),(1740,366),(1740,305),
 (1800,280),(1800,190),(1850,187),(1900,192),(1900,385),(1920,385)]
borde = [(u / 2, 500 + v / 2) for u, v in IZQ] + [(960 + u / 2, 500 + v / 2) for u, v in DER]
E = 4
poli = np.array([[(x * E, y * E) for x, y in borde] + [(1920 * E, 1080 * E), (0, 1080 * E)]], np.int32)
m = np.zeros((1080 * E, 1920 * E), np.uint8)
cv2.fillPoly(m, poli, 255)
m = cv2.resize(m, (1920, 1080), interpolation=cv2.INTER_AREA)
# Ajuste fino: sólo decide el color en una franja de 3 px a cada lado del trazo.
k = np.ones((7, 7), np.uint8)
dentro, fuera = cv2.erode(m, k) > 250, cv2.dilate(m, k) < 5
g = np.where(m > 127, cv2.GC_PR_FGD, cv2.GC_PR_BGD).astype(np.uint8)
g[dentro], g[fuera] = cv2.GC_FGD, cv2.GC_BGD
y0, y1 = 520, 780
corte = g[y0:y1].copy()
cv2.grabCut(im[y0:y1], corte, None, np.zeros((1, 65)), np.zeros((1, 65)), 3, cv2.GC_INIT_WITH_MASK)
fino = np.where((corte == 1) | (corte == 3), 255, 0).astype(np.uint8)
fino = cv2.medianBlur(fino, 3)
a = m.copy()
a[y0:y1] = cv2.GaussianBlur(cv2.addWeighted(fino, .55, m[y0:y1], .45, 0), (3, 3), 0)
a = np.clip((a.astype(np.float32) - 70) * 255 / 120, 0, 255)

# Luz de cine: menos exposición, sombras hacia el azul, luces apenas cálidas y el cielo hondo arriba,
# para que resalte el letrero.
f = im.astype(np.float32) / 255
luz = (f @ np.array([.114, .587, .299], np.float32))[..., None]
f = luz + (f - luz) * .90
f = np.clip(f, 0, 1) ** 1.32 * .93
f *= np.stack([1.10 - .13 * luz[..., 0], np.ones((1080, 1920), np.float32), .91 + .10 * luz[..., 0]], -1)
alto = np.linspace(0, 1, 1080, dtype=np.float32)[:, None, None]
f *= 1 - np.array([.34, .40, .44], np.float32) * np.clip(1 - alto * 2.1, 0, 1)
f = (np.clip(f, 0, 1) * 255).astype(np.uint8)

FRANJA = (540, 800)
with tempfile.TemporaryDirectory() as t:
    cv2.imwrite(t + '/f.png', f)
    y, Y = FRANJA
    # La franja de adelante se funde abajo con la foto de atrás, que es la misma.
    cv2.imwrite(t + '/t.png', np.dstack([f, a.astype(np.uint8)])[y:Y])
    for n, q in (('f', 80), ('t', 82)):
        sal = dist / {'f': 'portada.webp', 't': 'portada-torres.webp'}[n]
        subprocess.run(['cwebp', '-quiet', '-m', '6', '-q', str(q), '-alpha_q', '90', t + f'/{n}.png', '-o', sal], check=True)
        print(sal.name, sal.stat().st_size)
