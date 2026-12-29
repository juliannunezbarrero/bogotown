"""Cruza los predios del juego con la calificación de Catastro (Predios y Lote, UAECD, CC BY 4.0).
Uso: datos.py [celda...]; sin celdas, las que falten de celdas.json. Lee el resumen por lote (LOTES, un
pickle lote -> [fachada, cubierta, conservación, década, comercio]) y pide a Catastro sólo los contornos.
Escribe source/casas/datos/<celda>.json: id -> ficha. 0 donde no hay dato."""
import sys,json,gzip,os,pickle,time,urllib.request as r,urllib.parse as p,concurrent.futures as cf
from shapely.geometry import Polygon
from shapely.strtree import STRtree
from celdas import celdas,abrir
raiz=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');B='https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/catastro/lote/MapServer/0/query'
LOTES=os.environ.get('LOTES',os.path.expanduser('~/bogotown-luz-datos/catastro/lotes.pkl'))
def pedir(url=B,**d):
    d.update(f='json');salida=[]
    while True:
        for k in range(4):
            try:
                q=json.load(r.urlopen(r.Request(url,p.urlencode({**d,'resultOffset':len(salida),'resultRecordCount':2000}).encode(),headers={'User-Agent':'Mozilla/5.0'}),timeout=30))
                if 'error' in q:raise OSError(q['error'])
                break
            except Exception:
                if k==3:raise
                time.sleep(1+k)
        salida+=q['features']
        if not q.get('exceededTransferLimit') or not q['features']:return salida
geo=lambda x,z:((.889*x-.4579*z)/110954-74.0526848,(-.4579*x-.889*z)/110585+4.6771797)
def celda(id):
    s=abrir(id)[1]
    g=[(e[0],Polygon([geo(a/10,b/10) for a,b in e[3]]).buffer(0)) for e in s];c=[k[1].bounds for k in g if not k[1].is_empty]
    out={}
    if c:
        e=(min(k[0] for k in c),min(k[1] for k in c),max(k[2] for k in c),max(k[3] for k in c))
        L=[f for f in pedir(geometry=','.join(map(str,e)),geometryType='esriGeometryEnvelope',inSR=4326,outSR=4326,outFields='LOTCODIGO',returnGeometry='true',geometryPrecision=7) if f.get('geometry',{}).get('rings')]
        P=[Polygon(max(f['geometry']['rings'],key=len)).buffer(0) for f in L];A=STRtree(P)
        for i,q in g:
            t=q.representative_point();k=[j for j in A.query(t) if P[j].contains(t)];out[i]=T.get(L[k[0]]['attributes']['LOTCODIGO'],[0]*5) if k else [0]*5
    os.makedirs(f'{raiz}/source/casas/datos',exist_ok=True);json.dump(out,open(f'{raiz}/source/casas/datos/{id}.json','w'),separators=(',',':'));return id,len(out),sum(not any(v) for v in out.values())
if __name__=='__main__':
    C=sys.argv[1:] or [c for l in celdas().values() for c in l]
    C=[c for c in C if sys.argv[1:] or not os.path.exists(f'{raiz}/source/casas/datos/{c}.json')]
    if C:
        T=pickle.load(open(LOTES,'rb'));t=time.time()
        with cf.ThreadPoolExecutor(5) as x:o=list(x.map(celda,C))
        print(len(o),'celdas',sum(a[1] for a in o),'edificios',sum(a[2] for a in o),'sin ficha',round(time.time()-t),'s')
