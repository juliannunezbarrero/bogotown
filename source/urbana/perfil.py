"""Siluetas lejanas de las torres y naves grandes, agrupadas en bloques de 2 km."""
from base import *
from collections import defaultdict
import struct
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'lejania'))
from cajas import cajas
dest=dist/'ciudad'/'urbana'
grupos=defaultdict(bytearray)
if '--borde' in sys.argv:
    # Rehacer sólo la extensión. Conservar las otras siluetas byte a byte,
    # incluso cuando no esté disponible la caché de la generación original.
    celdas=[tuple(p) for p in json.loads((Path(__file__).parent/'datos/borde_celdas.json').read_text())]
    ids={p[0] for k in celdas for p in leer(dest/(nombre(*k)+'.bin'))[1]}
    anterior=gzip.decompress((dest/'perfil.bin').read_bytes())
    bloques=json.loads((dist/'perfilUrbano.js').read_text().split('perfilUrbano=')[1])
    for x,z,inicio,largo in bloques:
        for pos in range(inicio,inicio+largo,13):
            if struct.unpack_from('<I',anterior,pos+9)[0] not in ids:
                grupos[x//2048,z//2048]+=anterior[pos:pos+13]
else:
    # Las celdas publicadas, para no depender de la caché con el perímetro.
    celdas=[tuple(map(int,f.stem.split('_'))) for f in dest.glob('*_*.bin')]
    # El corredor norte y el Centro Internacional viven en su propia carpeta. Sin ellos,
    # 494 torres salían de la nada al cargarse su cuadra.
    celdas+=[k for f in (dist/'ciudad'/'norte').glob('*_*.bin') if (k:=tuple(map(int,f.stem.split('_')))) not in set(celdas)]
for k in sorted(celdas):
    f=dest/(nombre(*k)+'.bin')
    if not f.exists():f=dist/'ciudad'/'norte'/f.name
    for id,pisos,uso,r,*_ in leer(f)[1]:
        if pisos<5 and uso!=6:continue
        p=sh.Polygon(np.asarray(r)/10)
        # Una torre angosta se ve tanto como una ancha: desde 7 pisos entran todas.
        if p.area<(1850 if pisos<5 else 85 if pisos<7 else 9):continue
        x,z=p.centroid.coords[0]
        for c in cajas(id,pisos,uso,p):grupos[math.floor(x/2048),math.floor(z/2048)]+=c
datos=bytearray()
indice=[]
for (i,j),b in sorted(grupos.items()):
    indice.append([i*2048+1024,j*2048+1024,len(datos),len(b)])
    datos+=b
(dest/'perfil.bin').write_bytes(gzip.compress(datos,mtime=0))
(dist/'perfilUrbano.js').write_text('// Centro de cada bloque, desplazamiento y longitud en bytes. Generado por perfil.py.\nexport const perfilUrbano='+json.dumps(indice,separators=(',',':'))+'\n')
print('Siluetas',len(datos)//13,'bloques',len(indice))
