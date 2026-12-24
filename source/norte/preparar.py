"""Crear en una carpeta separada los insumos de ciudad.py --norte."""
from pathlib import Path
import json
import subprocess
import sys

source = Path(__file__).resolve().parents[1]
cajas = [
    (-3050, 1480, -3980, -3000), (-4600, -2870, -2850, -360),
    (-8060, -4400, -2940, -1510), (1030, 2580, 2740, 5580),
    (1610, 3430, 5500, 8080), (2160, 3540, 8000, 9690),
    (-5990, -4370, -2550, -1310),
]

def preparar(pbf, destino):
    destino.mkdir(exist_ok=True, parents=True)
    if destino.resolve() == pbf.resolve().parent:
        raise ValueError('Usar una caché diferente de la ciudad original')
    subprocess.run([sys.executable, source/'osm.py', pbf, '--norte', destino], check=True)
    predios = {}
    for i, caja in enumerate(cajas):
        cache = destino/f'cat{i}'
        subprocess.run([sys.executable, source/'predios.py', cache, *map(str,caja)], check=True)
        for k, n, anillo in json.loads((cache/'predios.json').read_text()):
            predios[k, str(anillo)] = [k, n, anillo]
    (destino/'predios.json').write_text(json.dumps(list(predios.values())))

if __name__ == '__main__':
    preparar(Path(sys.argv[1]), Path(sys.argv[2]))
