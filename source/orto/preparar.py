"""Descarga bajo demanda la ortoimagen urbana de 2025 y genera una caché RGB + NIR.

CHICO_ORTO=/ruta/externa python3 -B source/orto/preparar.py
Se necesita curl y OpenCV para decodificar JPEG. Las consultas sólo usan la
biblioteca estándar de Python. Metadatos de procedencia y licencia en meta.json.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlencode
import argparse, json, os, subprocess

meta=json.loads(Path(__file__).with_name('meta.json').read_text())
n=meta['n']
nx,ny=meta['ancho']//n,meta['alto']//n

def url(i,j,banda):
    paso=meta['paso']*n
    x,y=meta['oeste'],meta['norte']
    limites=(x+i*paso,y-(j+1)*paso,x+(i+1)*paso,y-j*paso)
    parametros=dict(bbox=','.join(f'{t:.12f}' for t in limites),bboxSR=meta['epsg'],
        imageSR=meta['epsg'],size=f'{n},{n}',format='jpg',pixelType='U8',
        interpolation=meta['interpolacion'],renderingRule='{"rasterFunction":"None"}',
        f='image',bandIds=meta['bandas'][banda],compressionQuality=meta['calidad_jpeg'])
    return meta['api']+'?'+urlencode(parametros)

def preparar(carpeta,i,j,local):
    import cv2
    destino=carpeta/f'bandas_{i}_{j}.bin'
    if destino.is_file() and destino.stat().st_size==4*n*n:return
    def leer(banda):
        archivo=carpeta/f'{banda}_{i}_{j}.jpg'
        if not archivo.exists():
            if local:raise FileNotFoundError(archivo)
            tmp=archivo.with_suffix('.part')
            subprocess.run(['curl','-fsSL','--retry','2','--retry-delay','3','--max-time','140',
                            url(i,j,banda),'-o',str(tmp)],check=True)
        else:tmp=archivo
        imagen=cv2.imread(str(tmp),cv2.IMREAD_UNCHANGED)
        forma=(n,n,3) if banda=='rgb' else (n,n)
        if imagen is None or imagen.shape!=forma or imagen.dtype.name!='uint8':
            raise ValueError(f'Respuesta inesperada del servidor para {archivo.name}')
        if tmp!=archivo:tmp.replace(archivo)
        return imagen
    rgb,nir=leer('rgb'),leer('nir')
    # OpenCV entrega BGR. El cuarto canal se almacena sin aplicar transparencia.
    datos=cv2.merge([rgb[:,:,2],rgb[:,:,1],rgb[:,:,0],nir])
    tmp=destino.with_suffix('.tmp')
    datos.tofile(tmp)
    tmp.replace(destino)
    print(destino.name,flush=True)

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--local',action='store_true',help='Usar únicamente los JPEG descargados')
    p.add_argument('--destino',type=Path,default=os.getenv('CHICO_ORTO'),help='Carpeta de trabajo externa')
    a=p.parse_args()
    if not a.destino:p.error('Define CHICO_ORTO o indica --destino')
    a.destino.mkdir(parents=True,exist_ok=True)
    with ThreadPoolExecutor(max_workers=2) as pool:
        trabajos=[pool.submit(preparar,a.destino,i,j,a.local) for i in range(nx) for j in range(ny)]
        for trabajo in trabajos:trabajo.result()
    print('Teselas disponibles',len(trabajos))
