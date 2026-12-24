"""Consulta local del mosaico 2025 SDP / SIGLA / IDECA y UAECD (CC BY 4.0).

El origen se tomó de source/alcance.py. Interpolación bilineal de origen,
muestreo al píxel más cercano en este módulo. Leer meta.json para CRS y licencia.
No inferir el material del terreno bajo una copa o una cubierta.
"""
from pathlib import Path
import json, mmap, os, struct

meta=json.loads(Path(__file__).with_name('meta.json').read_text())
_raiz=Path(os.environ['CHICO_ORTO']) if os.getenv('CHICO_ORTO') else None
_n=meta['n']
_d=.889**2+.4579**2
_kx=1/(_d*110954*meta['paso'])
_kz=1/(_d*110585*meta['paso'])
_centrou=meta['ancho']*.5
_centrov=meta['alto']*.5
_bandas=struct.Struct('BBBB')
_abiertos={}

def pixel(x,z):
    """Columna y fila continuas desde la esquina NO. El origen del píxel es su esquina."""
    return _centrou+(.889*x-.4579*(z+115))*_kx, _centrov+(.4579*x+.889*(z+115))*_kz

def geograficas(x,z):
    """Longitud, latitud en EPSG:4326."""
    return -74.0526848+(.889*x-.4579*z)/(_d*110954), 4.6771797-(.4579*x+.889*z)/(_d*110585)

def _tesela(i,j):
    k=(i,j)
    datos=_abiertos.get(k)
    if datos is None:
        if _raiz is None:raise RuntimeError('Define CHICO_ORTO con la carpeta de datos locales de la ortofoto')
        ruta=_raiz/f'bandas_{i}_{j}.bin'
        if not ruta.is_file():return None
        with ruta.open('rb') as f:
            datos=mmap.mmap(f.fileno(),0,access=mmap.ACCESS_READ)
        if len(datos)!=_n*_n*4: raise ValueError(f'Tesela incompleta {k}')
        _abiertos[k]=datos
    return datos

def muestra(x,z):
    """(rojo,verde,azul,infrarrojo cercano) de 0 a 255 o None sin observación."""
    u,v=pixel(x,z)
    if not (0<=u<meta['ancho'] and 0<=v<meta['alto']):return None
    i,col=divmod(int(u),_n)
    j,fila=divmod(int(v),_n)
    t=_tesela(i,j)
    if t is None:return None
    rgba=_bandas.unpack_from(t,4*(fila*_n+col))
    if max(rgba)<=5 or min(rgba)>=250:return None
    return rgba

def color(x,z):
    """RGB 8 bits, o None si la ortofoto no cubre el punto."""
    p=muestra(x,z)
    return p[:3] if p else None

def ndvi(x,z):
    """Índice aparente de vegetación, con las intensidades de la ortoimagen.
    Es un indicador visual sobre bandas de 8 bits, no reflectancia calibrada.
    Ningún resultado cuando no hay datos o la señal es demasiado débil.
    """
    p=muestra(x,z)
    if p is None:return None
    r,_,_,n=p
    return (n-r)/(n+r) if n+r>=35 else None

def cerrar():
    for archivo in _abiertos.values():archivo.close()
    _abiertos.clear()
