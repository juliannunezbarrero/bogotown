"""Coordenadas compartidas con ciudad.py y límites del POT de Bogotá."""
from pathlib import Path
import math,json,sys,gzip
import numpy as np
import shapely as sh
from shapely.affinity import affine_transform
root=Path(__file__).resolve().parents[2]
cache=Path(sys.argv[1])
dist=root/'dist'
def xy(lon,lat):
    a=(lon+74.0526848)*110954;b=(lat-4.6771797)*110585
    return (.889*a-.4579*b,-.4579*a-.889*b)
def celda(x,z):return math.floor((x+128)/256),math.floor((z+243)/256)
def caja(i,j,pad=0):return sh.box(i*256-128-pad,j*256-243-pad,i*256+128+pad,j*256+13+pad)
def nombre(i,j):return f'{i}_{j}'
def proyectar(g):return sh.transform(g,xy,interleaved=False)
def compactar(d,level=6):
    return gzip.compress(json.dumps(d,ensure_ascii=False,separators=(',',':')).encode(),compresslevel=level,mtime=0)
def leer(p):return json.loads(gzip.decompress(p.read_bytes()))
def existentes():
    return {tuple(map(int,p.stem.split('_'))) for sub in ['','norte'] for p in (dist/'ciudad'/sub).glob('*_*.bin') if p.stem[-1].isdigit() and p.stem.split('_')[0].strip('-').isdigit()}
def perimetro():
    fs=json.loads((cache/'perimetro.geojson').read_text())['features']
    return sh.union_all([sh.make_valid(proyectar(sh.geometry.shape(f['geometry']))) for f in fs])
def urbanas():
    p=perimetro()
    # Conservar el borde de los barrios y el ancho de los corredores limítrofes.
    p=p.buffer(72)
    sh.prepare(p)
    a,b,c,d=p.bounds
    i,j=celda(a,b);k,l=celda(c,d)
    return {(u,v) for u in range(i,k+1) for v in range(j,l+1) if p.intersects(caja(u,v))}-existentes()
def nuevas():
    # Los polígonos de las veredas de Suba y del sur de Usme son discontinuos.
    # Incluir los corredores intermedios con la misma información vial.
    franjas=[(-36,-19,-48,-37),(-31,-27,-51,-49),(-26,-22,-50,-50),(-26,-24,-49,-49),(-29,-21,-36,-34),(-6,7,81,86),(8,8,14,14),(8,8,16,16),(-14,-14,-44,-44),(-13,-13,-43,-41)]
    conectores={(i,j) for a,b,c,d in franjas for i in range(a,b+1) for j in range(c,d+1)}
    return urbanas()|(conectores-existentes())
if __name__=='__main__':
    n=nuevas()
    print(len(existentes()),len(n),perimetro().bounds,perimetro().area/1e6)
    print([min(t) for t in zip(*n)],[max(t) for t in zip(*n)])
