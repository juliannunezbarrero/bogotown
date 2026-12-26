"""Verificar el paquete de distribución contra el catálogo local, sin renderizar."""
from pathlib import Path
import gzip
import json
import sys
import tarfile


def por_filas(datos):
    for predio in datos['edificios'].values():
        if 'columnas' not in predio:  # gzip original si ya era más pequeño
            continue
        columnas = predio.pop('columnas')
        filas = predio['caras'] = []
        oblicua = normal = 0
        for i, tipo in enumerate(columnas[0]):
            fila = [col[i] for col in columnas[:8]]
            if tipo >= 6:
                fila.extend(col[oblicua] for col in columnas[8:15])
                oblicua += 1
            if tipo == 7:
                fila.extend(col[normal] for col in columnas[15:])
                normal += 1
            filas.append(fila)
    return datos


def verificar(datos, referencia):
    if 'fachadas' in datos:
        assert 'edificios' not in datos
        datos['edificios'] = datos.pop('fachadas')
    assert por_filas(datos) == referencia


if __name__ == '__main__':
    rutas = set(Path('dist/edificios').glob('*.bin'))
    sectores = predios = caras = 0
    with tarfile.open(sys.argv[1]) as tar:
        for entrada in tar:
            ruta = Path(entrada.name)
            if ruta.parent != Path('dist/edificios'):
                continue
            archivo = tar.extractfile(entrada).read()
            if ruta.suffix == '.webp':
                assert archivo == ruta.read_bytes(), ruta
                continue
            rutas.remove(ruta)
            original = por_filas(json.loads(gzip.decompress(ruta.read_bytes())))
            verificar(json.loads(gzip.decompress(archivo)), original)
            sectores += 1
            predios += len(original['edificios'])
            caras += sum(len(e['caras']) for e in original['edificios'].values())
    assert not rutas and predios, rutas
    print(sectores, 'sectores,', predios, 'predios y', caras, 'caras idénticos')
