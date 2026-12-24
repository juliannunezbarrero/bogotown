"""Coordenadas, celdas y ortoimagen que comparten los guiones de Guaymaral (punto 24)."""
import gzip,json,math,os
AQUI=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.dirname(os.path.dirname(AQUI));CIUDAD=RAIZ+'/dist/ciudad/'
celda=lambda x,z:(math.floor((x+128)/256),math.floor((z+243)/256))
def ruta(i,j):return next((p for p in(f'{CIUDAD}{c}{i}_{j}.bin' for c in('urbana/','norte/','')) if os.path.exists(p)),None)
def leer(p):
    b=open(p,'rb').read();return json.loads(gzip.decompress(b) if b[0]==31 else b)
def escribir(p,d):
    b=gzip.compress(json.dumps(d,ensure_ascii=False,separators=(',',':')).encode(),9,mtime=0)
    if not os.path.exists(p) or json.dumps(leer(p))!=json.dumps(d):open(p,'wb').write(b)
# Las ocho celdas que faltaban entre la Calle 235, el humedal y el Colegio Nueva York.
NUEVAS=[(i,-50) for i in range(-26,-21)]+[(i,-49) for i in range(-26,-23)]
# La zona: al norte de la Calle 201 y al occidente de la Autopista, sin el campo del aeropuerto (dist/guaymaral.js).
AEROPUERTO={(i,j) for i,j in (map(int,c.split('_')) for c in '-36_-50 -36_-49 -36_-48 -35_-50 -35_-49 -35_-48 -34_-50 -34_-49 -34_-48 -33_-50 -33_-49 -33_-48 -32_-50 -32_-49 -31_-51 -31_-50 -31_-49 -30_-51 -30_-50 -30_-49 -29_-51 -29_-50 -29_-49 -28_-51 -28_-50 -28_-49 -27_-51 -27_-50'.split())}
autopista=lambda z:-3868+(z+9728)*.3215 # borde occidental de su calzada
calle201=lambda x:-9723 if x<-6085 else -9723-(x+6085)*.44 if x<-5638 else -9925-(x+5638)*.4706
def dentro(x,z,m=0):return x<autopista(z)-m and z<calle201(x)-m and z>-13290 and x>-9300
CELDAS=[(i,j) for i in range(-36,-15) for j in range(-52,-37) if (i,j) not in AEROPUERTO and (ruta(i,j) or (i,j) in NUEVAS)
  and any(dentro(i*256+a,j*256-115+b) for a in(-100,0,100) for b in(-100,0,100))]
# Ortoimagen 2025 de Bogotá (SDP, SIGLA, IDECA; CC BY 4.0), la misma que el juego muestra en vuelo: 1,25 m por píxel.
def mosaico(x0,z0,x1,z1):
    from PIL import Image
    L,K=1280,1024;i0,i1,j0,j1=(math.floor(v/L) for v in(x0,x1-1,z0,z1-1));im=Image.new('RGB',((i1-i0+1)*K,(j1-j0+1)*K))
    for i in range(i0,i1+1):
        for j in range(j0,j1+1):
            f=f'{CIUDAD}orto/{i}_{j}.webp'
            if os.path.exists(f):im.paste(Image.open(f).convert('RGB'),((i-i0)*K,(j-j0)*K))
    k=K/L;return im.crop(tuple(int(v) for v in((x0-i0*L)*k,(z0-j0*L)*k,(x1-i0*L)*k,(z1-j0*L)*k)))
