"""Predios que ninguna receta puede volver a vestir: los que ya tienen modelo desde foto, los que algún módulo
hecho a mano nombra por su número y los que llevan un local con aviso propio pegado a la fachada."""
import glob,gzip,json,os,re
from shapely.geometry import Polygon,Point
from celdas import abrir
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','dist')
_n=None
def nombrados():
    global _n
    if _n is None:
        _n=set()
        for f in glob.glob(D+'/*.js'):
            if os.path.basename(f).startswith(('casas','cerramientosDatos','patioMercado')):continue
            _n|=set(map(int,re.findall(r'(?<!\d)\d{6,10}(?!\d)',open(f,encoding='utf8').read())))
        for f in glob.glob(D+'/edificios/*.bin'):
            b=open(f,'rb').read();b=gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b
            _n|=set(map(int,re.findall(rb'(?<!\d)\d{6,10}(?!\d)',b)))
    return _n
def respetados(c):
    d=abrir(c);o={e[0] for e in d[1]}&nombrados();L=[Point(q[0]/10,q[1]/10) for q in (d[6] if len(d)>6 else [])]
    for e in d[1] if L else []:
        q=Polygon([(x/10,y/10) for x,y in e[3]])
        if any(q.distance(p)<1.6 for p in L):o.add(e[0])
    return o
