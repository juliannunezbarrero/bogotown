"""Registros de 13 bytes de las siluetas: x, z, ancho, fondo, giro, altura, uso e id. Los comparten siluetas.py y urbana/perfil.py.
Los edificios con modelo propio salen con el volumen y la altura que midió reales.mjs, en una o dos cajas."""
import json,math,pathlib,struct
import shapely.geometry as sh
_R=pathlib.Path(__file__).with_name('reales.json')
reales=json.loads(_R.read_text()) if _R.exists() else {}
ALTO=[3.05,3.14,3.54,3.65,3.54,2.94,4.72,4.21]
def _registro(x,z,w,l,ang,h,uso,id):
    return struct.pack('<hhBBBBBI',round(x),round(z),min(255,max(2,round(w))),min(255,max(2,round(l))),round(ang*128/math.pi)%256,min(255,max(3,round(h))),uso,id&0xffffffff)
def cajas(id,pisos,uso,p):
    r=reales.get(str(id&0xffffffff))
    if r:return [_registro(x,z,w*.985,l*.985,a,h,uso,id) for x,z,w,l,a,h in r[3:]]
    q=p.minimum_rotated_rectangle
    if q.geom_type!='Polygon':return []
    o,a,b,*_=q.exterior.coords;x,z=q.centroid.coords[0]
    # Una huella en L no llena su rectángulo: conservar el área, no el contorno.
    e=.985*math.sqrt(min(1,p.area/q.area))
    return [_registro(x,z,math.dist(o,a)*e,math.dist(a,b)*e,math.atan2(a[1]-o[1],a[0]-o[0]),pisos*ALTO[uso],uso,id)]
