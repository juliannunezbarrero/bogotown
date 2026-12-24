"""Prueba los fragmentos de film.js con Node y EGL. Ejemplo de comparación local:
LP_NUM_THREADS=2 python source/prueba_film.py --base 5889df9 --medir
"""
import argparse
import json
from pathlib import Path
import subprocess
import time

import moderngl as gl
import numpy as np

args = argparse.ArgumentParser()
args.add_argument('--base', help='Revisión de referencia en Git')
args.add_argument('--medir', action='store_true', help='Cronometrar sólo el filtro')
args.add_argument('--grande', action='store_true', help='Usar 960 × 540 en vez de 320 × 180')
opciones = args.parse_args()
ctx = gl.create_standalone_context(backend='egl')
W, H = (960, 540) if opciones.grande else (320, 180)
y, x = np.indices((H, W))
print(ctx.info['GL_RENDERER'])


def textura(tipo='f1', canales=4):
    t = ctx.texture((W, H), canales, dtype=tipo)
    t.repeat_x = t.repeat_y = False
    return t


color, profundidad = textura('f2'), textura('f4', 1)
profundidad.filter = gl.NEAREST, gl.NEAREST
historia, acumulado, salida = textura(), textura(), textura()
anterior, temporal, pantalla = [ctx.framebuffer(t) for t in (historia, acumulado, salida)]
for unidad, t in enumerate((color, profundidad, historia, acumulado)):
    t.use(unidad)


# La atmósfera lee un cubo. No puede compartir unidad con frameTex (2D).
cielo = ctx.texture_cube((1, 1), 3, bytes(18))
cielo.use(4)


def compilar(revision):
    orden = ['node', str(Path(__file__).with_suffix('.mjs')), '--glsl']
    datos = json.loads(subprocess.check_output(orden + ([revision] if revision else [])))
    programas = []
    for i, fuente in enumerate(datos['materiales']):
        cabecera = """#version 300 es
precision highp float;
precision highp int;
#define varying in
#define texture2D texture
out vec4 pc_fragColor;
#define gl_FragColor pc_fragColor
""" + datos['srgb'] + '\n'
        if i % 3 == 0:
            cabecera += '#define AA_TEMPORAL 1\n'
        programa = ctx.program(vertex_shader="""#version 300 es
precision highp float;
out vec2 st;
void main(){
 st=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 gl_Position=vec4(2.*st-1.,0.,1.);
}""", fragment_shader=cabecera + fuente.replace('#include <colorspace_fragment>',
                                                   'gl_FragColor=sRGBTransferOETF(gl_FragColor);'))
        f = np.tan(np.radians(71/2))
        proyeccion = np.array([[H/W/f, 0, 0, 0], [0, 1/f, 0, 0],
                               [0, 0, -1.00001, -.17], [0, 0, -1, 0]], 'f4')
        if 'anterior' in programa:
            programa['anterior'].write(proyeccion.T.copy().tobytes())
        for k, v in dict(stepUV=[1/W, 1/H], frustum=[f*W/H, f], distances=[.085, 17000.],
                         muestra=[0, 0], salida=[1., 1.], marcoUV=[1., 1., 1.-.5/W, 1.-.5/H], solVista=[0, 1, 0],
                         hour=0, valido=1, reposo=1, frameTex=0, depthTex=1,
                         historia=2, imagen=3, aireCielo=4, giroMundo=np.eye(3).flatten(), exposicion=1.12).items():
            if k in programa:
                programa[k].value = v
        programas.append(ctx.vertex_array(programa, []))
    return programas


def patron(oscuro, z=280):
    rgb = np.ones((H, W, 4), 'f2')
    rgb[:, :, :3] = np.where(oscuro, .027, .63)[:, :, None]
    color.write(rgb.tobytes())
    distancia = np.where(oscuro, z, 280.)
    profundidad.write(np.array(17000/(17000-.085)*(1-.085/distancia), 'f4').tobytes())


def pintar(programas, aa):
    if aa:
        temporal.use()
        programas[0].render(vertices=3)
    pantalla.use()
    programas[1 if aa else 2].render(vertices=3)


def leer():
    return np.frombuffer(pantalla.read(components=3), 'u1').reshape(H, W, 3).mean(axis=2)


def foto(programas, aa):
    if aa:
        valido = programas[0].program['valido']
        valido.value = 0
        pintar(programas, True)
        valido.value = 1
        ctx.copy_framebuffer(anterior, temporal)
    pintar(programas, aa)
    assert ctx.error == 'GL_NO_ERROR'
    return leer()


def medir_bordes(programas, aa):
    # Cobertura analítica del dibujo aproximada con 64 muestras por píxel.
    # Medir los dos niveles de gris de cada curva antes de interpolarlos.
    patron(x < 0)
    claro = foto(programas, aa)
    patron(x >= 0)
    oscuro = foto(programas, aa)
    errores = []
    for ancho in (1, 2, 6, 20):
        for pendiente in (.05, .11, .25, .38, .5, .65, .75, .95):
            a = (y-pendiente*x+31.2) % 41-20.5
            patron(abs(a) < ancho*.5)
            cob = sum(abs(a+(i-3.5)/8-pendiente*(j-3.5)/8) < ancho*.5
                      for i in range(8) for j in range(8))/64
            diferencia = foto(programas, aa) - oscuro*cob - claro*(1-cob)
            errores.append(np.sqrt(np.mean(diferencia[2:-2, 2:-2]**2)))
    return np.mean(errores)


def escala_grises(programas):
    # Medir el mismo punto de la óptica evita confundir la viñeta con
    # la respuesta de luz. Los niveles de 1 a 16 deben seguir separados.
    patron(x < 0)
    valores = []
    for nivel in (0., .01, .05, .18, 1., 2., 4., 8., 16.):
        color.write(np.full((H, W, 4), nivel, 'f2').tobytes())
        centro = foto(programas, True)[H//2-12:H//2+12, W//2-12:W//2+12]
        valores.append(centro.mean())
    assert np.min(np.diff(valores)) > .5 and valores[-1] < 255
    return np.round(valores, 1)


def medir_rastro(programas):
    # Mover cinco píxeles un objeto a 5 m ante una pared lejana.
    patron(x < 110, 5)
    foto(programas, True)
    ctx.copy_framebuffer(anterior, temporal)
    patron(x < 105, 5)
    pintar(programas, True)
    diferencia = abs(leer()-foto(programas, True))
    return diferencia[:, 103:110].mean(axis=0).max()


variantes = [opciones.base, None] if opciones.base else [None]
grupos = [compilar(rev) for rev in variantes]
for revision, programas in zip(variantes, grupos):
    errores = [medir_bordes(programas, aa) for aa in (True, False)]
    rastro = medir_rastro(programas)
    print(revision or 'Actual', 'RMSE diagonal temporal / espacial', np.round(errores, 3),
          'rastro máximo medio por columna en reposo', round(rastro, 3))
    print('Grises HDR revelados a 8 bits', escala_grises(programas))
    if not revision:
        assert max(errores) < 8.5 and rastro < 1.

if opciones.medir:
    # El historial ya está inicializado. Alternar el orden de las versiones
    # y excluir compilación, carga de texturas y lectura de la pantalla.
    patron((x+y) % 37 < 14, 8)
    for inicio in (0, 3):
        for aa in (True, False):
            tiempos = np.zeros((len(grupos), 100))
            for bloque in range(10):
                for i in np.arange(len(grupos))[::1 if bloque % 2 else -1]:
                    programas = grupos[i][inicio:]
                    foto(programas, aa)
                    ctx.finish()
                    for j in range(10):
                        inicio_ns = time.perf_counter_ns()
                        pintar(programas, aa)
                        ctx.finish()
                        tiempos[i, 10*bloque+j] = (time.perf_counter_ns()-inicio_ns)/1e6
            print('Ligero', bool(inicio), 'temporal', aa, 'ms p50/p95/p99 por revisión',
                  np.round(np.percentile(tiempos, [50, 95, 99], axis=1).T, 3))
