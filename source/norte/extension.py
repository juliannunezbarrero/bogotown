"""Selección de celdas exteriores. Se conservan intactas las 529 originales."""
from shapely.geometry import LineString, Point
from shapely import union_all
import json

def celdas(ways):
    # Seleccionar las celdas del hueco de la 127 sin trazar una vía nueva.
    ejes=[LineString([(-5900,-1950),(-4450,-1940)])]
    for t,l in ways:
        if not t.get('highway') or len(l)<2:continue
        n=t.get('name')
        x,z=l[0]
        if (n in ('Avenida Calle 127','Avenida Calle 116','Calle 127') and z<0 or
            700<x<3360 and 2500<z<9250 and n in (
            'Carrera 2 Este','Transversal 4 Este','Calle 60 Bis','Avenida Carrera 3',
            'Avenida Carrera 1','Diagonal 38','Avenida Carrera 2 Este',
            'Avenida Carrera 1 Este','Avenida Carrera 5 Este') and
            t['highway'] in ('primary','secondary','trunk')):
            ejes.append(LineString(l))
    area=union_all([p.buffer(335) for p in ejes])
    return sorted((i,j) for i in range(-32,15) for j in range(-16,38)
                  if max(abs(i),abs(j))>11 and area.contains(Point(i*256,j*256-115)))

def guardar(nuevas,bloques,write,dst):
    (dst/"norte").mkdir(exist_ok=True)
    sizes=[]
    # Los centroides de los terrenos de borde pertenecen a una sola celda.
    for i,j in nuevas:
        d=bloques[i,j]
        d[1]=list({r[0]:r for r in d[1]}.values())
        d.extend([[],[]])
        sizes.append(write(f'norte/{i}_{j}.bin',d))
    ids=[f'{i}_{j}' for i,j in nuevas]
    (dst.parent/'extensionNorte.js').write_text(
        '// Generado con ciudad.py --norte\nexport const sectoresNorte=new Set('+
        json.dumps(ids,separators=(',',':'))+')\n')
    return sizes
