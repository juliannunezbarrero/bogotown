"""Índice de detalle físico del modelo. No estima el parecido con una foto.

Uso: python3 source/detalle72.py mallas.csv.gz resultado.json [--calibrar]
Requiere numpy. Se calibra una vez sobre la referencia de V7.1.1, siempre
se publica contra esa misma base. El generador de mallas se ejecuta offline.
"""
from pathlib import Path
import argparse, gzip, json, math
import numpy as np
from calles72 import tramos

PATRON='7c5d4ae0abcb643d2d'
BASE=Path(__file__).with_name('patron16.json')
CATEGORIAS=['fachada','vidrio','cubierta','calzada','acera','marcas','mobiliario','jardin','comercio']
PESOS=[.45,.15,.25,.15]
# Lugares de muestra cada dos metros. Los fragmentos de 2 m de la malla
# se asignan al costado en que caen y se descuenta el centro de la calzada.
def raster(ruta):
    meta=json.loads(Path(str(ruta).replace('.csv.gz','.json')).read_text())
    c=meta['cobertura']
    if len(set(c['sectores']))!=529 or c['nucleo']<1 or c['calle']<1:
        raise ValueError('Se necesita el mapa entero con núcleo y fachada de referencia')
    a=np.zeros((3220,3220,6),dtype='float32')
    with gzip.open(ruta,'rb') as f:
        assert f.readline().strip()==b'x,z,categoria,area_m2,aristas_m'
        while bloque:=f.read(8*1024**2):
            bloque+=f.readline()
            for i,k in enumerate(CATEGORIAS):
                bloque=bloque.replace(k.encode(),str(i).encode())
            v=np.fromstring(bloque.replace(b'\n',b','),sep=',').reshape((-1,5))
            x,z,k=(v[:,i].astype(int) for i in range(3))
            i,j=x//2+1610,z//2+1610
            if min(i.min(),j.min())<0 or max(i.max(),j.max())>=3220:raise ValueError('Punto fuera del mapa')
            for tipo,idx,col in [(0,0,4),(0,1,3),(1,2,4),(4,3,3),(4,4,4),(6,5,4),(8,0,4),(8,1,3)]:
                sel=k==tipo
                a[i[sel],j[sel],idx]+=v[sel,col]
    return a

def sobre_eje(v,s):
    p=np.array(v['puntos'])
    ds=np.diff(p,axis=0)
    L=np.linalg.norm(ds,axis=1)
    fin=np.cumsum(L)
    j=np.minimum(np.searchsorted(fin,s),len(ds)-1)
    u=ds[j]/L[j,None]
    return p[j]+u*(s-(fin-L)[j])[:,None],u

def medir(r,v,ancho):
    # Excluir parte de las bocacalles. Tramos cortos tienen menor confianza.
    largo=v['largo']
    margen=min(largo*.15,6.0)
    n=max(1,round((largo-2*margen)/16))
    pasos=n*8
    ds=(largo-2*margen)/pasos
    p,u=sobre_eje(v,margen+ds*(np.arange(pasos)+.5))
    # Dos franjas de 18 m a partir del borde aproximado de la calzada.
    # Muestreo de celdas por cuadratura. Un mismo frente puede servir a
    # dos calles en una esquina, sin duplicar el peso de esa esquina.
    w=max(2,min(ancho/2,15))
    t=np.r_[-1,1][:,None]*(w+np.arange(0,18,2)[None,:])
    xy=p[:,None,None,:]+t[None,:,:,None]*np.column_stack((-u[:,1],u[:,0]))[:,None,None,:]
    i,j=(np.floor(xy/2).astype(int)+1610).transpose(3,0,1,2)
    m=r[i,j].astype('float64')
    # Solo contar suelo y equipamiento de la franja próxima a la acera.
    m[:,:,5:,3:]=0
    b=m.sum(axis=2).reshape(n,8,2,6).mean(axis=1)*.5
    # Densidades por metro de costado. Límites locales + concavidad
    # para que una sola reja compleja no compense un costado vacío.
    e,superficie,vidrio,acera,juntas,muebles=b.transpose(2,0,1)
    rasgos=np.stack([np.log1p(e)*.8+np.log1p(superficie)*.2,
        np.log1p(vidrio),np.log1p(np.minimum(5,acera))*.6+np.log1p(juntas)*.4,
        np.log1p(muebles)],axis=2)
    return rasgos

def indice(m,patron):
    # Medias separadas por costado, 75% media y 25% lado más débil.
    lados=np.minimum(m,np.array(patron['limites'])).mean(axis=0)
    return lados.mean(axis=0)*.75+lados.min(axis=0)*.25

def puntuar(m,patron):
    relativo=indice(m,patron)/np.array(patron['base'])
    notas=np.minimum(relativo,1)*100
    return [round(float(np.dot(notas,PESOS)),2),*[round(float(v),1) for v in notas]]

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('mallas',type=Path)
    ap.add_argument('salida',type=Path)
    ap.add_argument('--calibrar', action='store_true')
    ap.add_argument('--actividad',type=Path,required=True)
    args=ap.parse_args()
    vias=tramos()
    actividad=json.loads(args.actividad.read_text())
    assert vias[0]['id']==PATRON
    r=raster(args.mallas)
    print('Mapa cargado',flush=True)
    def ver(v):return medir(r,v,actividad[v['id']]['ancho_m'] or 7)
    if args.calibrar:
        if BASE.exists():raise ValueError('Patrón de V7.1.1 ya fijado')
        m=ver(vias[0])
        patron={'id':PATRON,'version':'7.1.1','limites':np.percentile(m,90,axis=(0,1)).tolist()}
        patron['base']=indice(m,patron).tolist()
        BASE.write_text(json.dumps(patron,indent=2)+'\n')
    patron=json.loads(BASE.read_text())
    salida={v['id']:puntuar(ver(v),patron) for v in vias}
    assert all(0<=k<=100 for fila in salida.values() for k in fila)
    print(len(salida),np.percentile([f[0] for f in salida.values()],[0,25,50,75,95,100]))
    for v in vias[:16]:print(v['nombre'],v['inicio'],salida[v['id']])
    args.salida.write_text(json.dumps(salida,separators=(',',':'))+'\n')
if __name__=='__main__':main()
