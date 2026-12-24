"""Procesar el GeoPackage de Construcción por lotes, sin cargarlo entero."""
from base import *
import sqlite3,pickle,itertools,multiprocessing as mp
from collections import defaultdict
nuevos=nuevas()
def paquetes():
    db=sqlite3.connect(f'file:{cache}/CONST.gpkg?mode=ro',uri=True)
    db.execute('pragma temp_store=MEMORY')
    it=db.execute('select lotecodigo,connpisos,geom from CONST where connpisos>0 order by lotecodigo,fid')
    grupo=[]
    for lote,filas in itertools.groupby(it,lambda x:x[0]):
        grupo.extend(filas)
        if len(grupo)>12000:
            yield grupo;grupo=[]
    if grupo:yield grupo
def procesar(filas):
    # Tras la cabecera GeoPackage viene la envolvente y luego WKB.
    lotes,pisos,w=zip(*filas)
    p=proyectar(sh.from_wkb([b[8+(0,32,48,48,64)[(b[3]>>1)&7]:] for b in w]))
    p=sh.set_precision(sh.buffer(p,0,quad_segs=1),.02)
    areas=sh.area(p)
    out=defaultdict(list)
    res=[];hs=[]
    for _,g in itertools.groupby(range(len(p)),lambda i:lotes[i]):
        ids=[k for k in g if areas[k]>=3]
        if not ids:continue
        if len(ids)==1:
            k=ids[0];a=p[k];h=pisos[k]
        else:
            a=sh.union_all(p[ids])
            total=sum(areas[k] for k in ids)*.25
            for k in sorted(ids,key=lambda k:-pisos[k]):
                h=pisos[k];total-=areas[k]
                if total<=0:break
        res.append(a);hs.append(min(65,h))
    polys,idx=sh.get_parts(res,return_index=True)
    polys=sh.simplify(polys,.52)
    valid=(sh.get_type_id(polys)==3)&(sh.area(polys)>19)
    polys=polys[valid];idx=idx[valid]
    x,z=sh.get_coordinates(sh.centroid(polys)).T
    for a,b,i,geom in zip(x,z,idx,sh.to_wkb(polys)):
        c=celda(a,b)
        if c in nuevos:out[c].append((hs[i],geom))
    return out
if __name__=='__main__':
    path=cache/'predios'
    path.mkdir(exist_ok=True)
    bloques=defaultdict(list)
    with mp.Pool(3) as pool:
        for i,datos in enumerate(pool.imap(procesar,paquetes())):
            for key,rows in datos.items():bloques[key].extend(rows)
            if not i%10:print(i,len(bloques),sum(map(len,bloques.values())),flush=True)
    for key,rows in bloques.items():(path/(nombre(*key)+'.pkl')).write_bytes(pickle.dumps(rows))
    print('Total',len(bloques),sum(map(len,bloques.values())))
