"""Coordenadas, datos y eje de pista que comparten los guiones de Guaymaral."""
import gzip,json,math,os,re
from shapely.geometry import Polygon,LineString
AQUI=os.path.dirname(os.path.abspath(__file__));RAIZ=os.path.dirname(os.path.dirname(AQUI));URBANA=RAIZ+'/dist/ciudad/urbana/'
def xz(p):
    a=(p[0]+74.0526848)*110954;b=(p[1]-4.6771797)*110585
    return .889*a-.4579*b,-.4579*a-.889*b
OSM=json.loads(gzip.decompress(open(AQUI+'/osm.json.gz','rb').read()))
W={e['id']:[xz(p) for p in e['g']] for e in OSM}
def de(clave,valor):return [e for e in OSM if e['t'].get(clave)==valor]
campo=Polygon(W[41160274]).buffer(0)
# AIP Colombia, AD 2 SKGY, tabla AD 2.12: umbrales 11 y 29, 1.720 x 20 m, asfalto, 8.389 ft los dos.
gms=lambda g,m,s:g+m/60+s/3600
A=xz((-gms(74,4,21.46),gms(4,48,51.44)));B=xz((-gms(74,3,27.13),gms(4,48,38.56)))
LARGO,ANCHO=1720,20
L=math.dist(A,B);U=((B[0]-A[0])/L,(B[1]-A[1])/L)
def P(s,t):
    """s metros desde el umbral 11, t metros a la derecha del eje (al sur)."""
    return A[0]+s*U[0]-t*U[1],A[1]+s*U[1]+t*U[0]
eje=LineString([A,B])
COTA=6. # la de la pista en el juego (m sobre 2.550): entre la media del relieve distrital (5,4 en la pista, 6,4 en el campo) y la del AIP (7,0)
def celda(x,z):return math.floor((x+128)/256),math.floor((z+243)/256)
def leer(f):
    b=open(f,'rb').read();return json.loads(gzip.decompress(b) if b[0]==31 else b)
NUEVAS=[tuple(c) for c in json.load(open(AQUI+'/celdas_nuevas.json'))]
def partes(g,tipo):return [p for p in getattr(g,'geoms',[g]) if p.geom_type==tipo and not p.is_empty]
