"""Resumen por lote que pide datos.py (LOTES), sacado de la tabla Predio que Catastro publica en su servicio
abierto (UAECD, CC BY 4.0). Uso: LOTES=<archivo> resumen_lotes.py celda... Escribe el pickle lote -> [fachada, cubierta,
conservación, década, comercio] con el predio de más área construida. Sólo pide los campos de la construcción.
Frente a las fichas de la celda -27_-12 coincide en más del 98 % de cada campo."""
import sys,pickle,concurrent.futures as cf
from datos import pedir,geo,LOTES,B
from celdas import abrir
CAMPOS='BARMANPRE,PREVETUSTZ,PRECUSO,PREACONST,PREAFACHAD,PREECUBIER,PREACONS'
# Usos que no son local a la calle: vivienda, depósitos, parqueaderos y dotaciones.
SIN_LOCAL={None,'','001','002','012','013','038','096'}
def lotes(id):
    c=[geo(a/10,b/10) for e in abrir(id)[1] for a,b in e[3]]
    if not c:return []
    x,y=zip(*c)
    return [f['attributes']['LOTCODIGO'] for f in pedir(geometry=f'{min(x)},{min(y)},{max(x)},{max(y)}',geometryType='esriGeometryEnvelope',inSR=4326,outFields='LOTCODIGO',returnGeometry='false')]
def predios(sector):
    return [f['attributes'] for f in pedir(B[:-len('0/query')]+'3/query',where=f"BARMANPRE LIKE '{sector}%'",outFields=CAMPOS,returnGeometry='false',orderByFields='OBJECTID')]
# La calificación viene en tres dígitos; el último es el valor.
valor=lambda v:int(v[-1]) if v else 0
def resumir(P):
    G={}
    for p in P:G.setdefault(p['BARMANPRE'],[]).append(p)
    o={}
    for l,g in G.items():
        m=max(g,key=lambda p:p['PREACONST'] or 0)
        o[l]=[valor(m['PREAFACHAD']),valor(m['PREECUBIER']),valor(m['PREACONS']),(m['PREVETUSTZ'] or 0)//10*10,int(any(p['PRECUSO'] not in SIN_LOCAL for p in g))]
    return o
if __name__=='__main__':
    with cf.ThreadPoolExecutor(5) as x:
        L={l for c in x.map(lotes,sys.argv[1:]) for l in c if l};P=[p for s in x.map(predios,sorted({l[:6] for l in L})) for p in s]
    T={l:v for l,v in resumir(P).items() if l in L}
    pickle.dump(T,open(LOTES,'wb'));print(len(L),'lotes',len(T),'con ficha')
