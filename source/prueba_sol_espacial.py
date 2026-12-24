"""Comparación A/B de la pasada de profundidad en EGL con geometría de la ciudad."""
from pathlib import Path
import json
import statistics
import subprocess
import sys
import tempfile
import time

import moderngl as gl
import numpy as np

# Sombreador de profundidad opaca. La prueba JS cubre también los
# triángulos de las hojas con transparencia y el orden de cada material.
def probar(carpeta):
    ctx = gl.create_standalone_context(backend='egl')
    lado = 3584
    print(ctx.info['GL_RENDERER'], lado, flush=True)
    programa = ctx.program(vertex_shader="""#version 330
        uniform mat4 vp;
        in vec3 pos;
        void main(){gl_Position=vp*vec4(pos,1.0);}
    """, fragment_shader="""#version 330
        out vec4 color;
        void main(){color=vec4(gl_FragCoord.z);}
    """)
    destino = ctx.simple_framebuffer((lado, lado), components=4)
    destino.use()
    ctx.enable(gl.DEPTH_TEST | gl.CULL_FACE)
    ctx.cull_face = 'front'
    ctx.depth_func = '<='
    tiempos = [[], []]
    casos = json.loads((carpeta / 'escenas.json').read_text())
    assert len(casos) == 24
    for caso in casos:
        programa['vp'].write(np.array(caso['matriz'], dtype='f4').tobytes())
        recursos, completo, reducido, subir = [], [], [], []
        for lote in caso['lotes']:
            base = carpeta / (caso['zona'] + '-' + str(lote['k']))
            v = ctx.buffer(base.with_suffix('.pos').read_bytes())
            recursos.append(v)
            def crear(archivo, parcial=False):
                datos = archivo.read_bytes()
                if parcial:
                    indices = ctx.buffer(reserve=lote['bytes']*lote['n'],dynamic=True)
                    subir.append((indices,datos))
                else:
                    indices = ctx.buffer(datos)
                vao = ctx.vertex_array(programa, [(v, '3f', 'pos')], indices, index_element_size=lote['bytes'])
                recursos.extend([indices, vao])
                return vao
            original = crear(base.with_suffix('.idx'))
            completo.append((original,lote["n"]))
            if lote['recorte']:
                reducido.append((crear(carpeta / lote['archivo'],True) if 'archivo' in lote else original, lote['recorte']))
        def renderizar(i):
            t = time.perf_counter()
            destino.clear(1, 1, 1, 1, depth=1)
            # Incluir la transferencia de los índices seleccionados, incluso si
            # en el juego la selección se reutilizaría en dos mapas seguidos.
            if i:
                for buffer, datos in subir:
                    buffer.write(datos)
            for malla, cantidad in (completo, reducido)[i]:
                malla.render(gl.TRIANGLES,vertices=cantidad)
            ctx.finish()
            return 1000 * (time.perf_counter() - t)
        renderizar(0)
        referencia = destino.read(attachment=-1, components=1, dtype='f4')
        assert np.min(np.frombuffer(referencia, dtype='f4')) < 1, 'Mapa vacío'
        renderizar(1)
        assert referencia == destino.read(attachment=-1, components=1, dtype='f4'), (caso['zona'], caso['hora'], caso['i'])
        for i in [0, 1, 1, 0, 1, 0, 0, 1] * 6:
            tiempos[i].append(renderizar(i))
        for obj in reversed(recursos):
            obj.release()
    for t in tiempos:
        print(dict(n=len(t), mediana=statistics.median(t), p95=np.percentile(t,95).item(), p99=np.percentile(t,99).item()))
    print(len(casos), 'mapas idénticos a resolución completa')
    ctx.release()

if __name__ == '__main__':
    if len(sys.argv)>1:
        probar(Path(sys.argv[1]))
    else:
        with tempfile.TemporaryDirectory() as tmp:
            subprocess.run(['node',str(Path(__file__).with_name('medir_sol_espacial.mjs')),tmp],check=True)
            probar(Path(tmp))
