"""Comprueba la iluminación de calle y mide el coste aislado del fragmento.
Requiere Node, ModernGL, NumPy y EGL. No inicia un servidor.
"""
import argparse
import gzip
import json
from pathlib import Path
import re
import statistics
import subprocess
import time

import moderngl as gl
import numpy as np
from hornear_iluminacion import recuperar_atlas

aqui = Path(__file__).resolve().parent
dist = aqui.parent / 'dist'
funcion = subprocess.check_output(
    ['node', str(aqui / 'prueba_iluminacion.mjs'), '--glsl'], text=True,
)
ctx = gl.create_standalone_context(backend='egl')
def probar_phong(hardware, sectores=False):
    fuente = json.loads(subprocess.check_output(
        ['node', str(aqui / 'prueba_iluminacion.mjs'), '--phong'] + (['--hardware'] if hardware else []) + (['--sectores'] if sectores else []),
    ))
    cantidades = {'NUM_DIR_LIGHTS': 1, 'NUM_DIR_LIGHT_SHADOWS': 1, 'NUM_HEMI_LIGHTS': 1}
    bucle = (r'#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;'
             r'\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s*#pragma unroll_loop_end')

    def desarrollar(m):
        return '\n'.join(re.sub(r'\[\s*i\s*\]', f'[{i}]', m[3]).replace('UNROLLED_LOOP_INDEX', str(i))
                         for i in range(int(m[1]), int(m[2])))

    def resolver(s):
        s = re.sub(r'#include <(\w+)>', lambda m: resolver(fuente['chunks'][m[1]]), s)
        s = re.sub(r'\b(?:NUM_\w+|UNION_CLIPPING_PLANES)\b', lambda m: str(cantidades.get(m[0], 0)), s)
        return re.sub(bucle, desarrollar, s)

    defines = dict(USE_SHADOWMAP=1, SHADOWMAP_TYPE_PCF_SOFT=1, USE_FOG=1, FOG_EXP2=1,
                   USE_COLOR=1, MAP_UV='uv', NORMALMAP_UV='uv')
    for material in fuente['compilados']:
        pre = """#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DShadow;
#define texture2D texture
#define textureCube texture
uniform mat4 viewMatrix;
uniform vec3 cameraPosition;
uniform bool isOrthographic;
"""
        pre += '\n'.join(f'#define {k} {v}' for k, v in (defines | material['defines']).items())
        vertices = pre + """
#define varying out
in vec3 position, normal, color;
#ifdef USE_INSTANCING
in mat4 instanceMatrix;
in vec3 instanceColor;
#endif
in vec2 uv;
uniform mat4 modelMatrix, modelViewMatrix, projectionMatrix;
uniform mat3 normalMatrix;
""" + resolver(material['vertex'])
        fragmentos = pre + """
#define varying in
out vec4 pc_fragColor;
#define gl_FragColor pc_fragColor
vec4 linearToOutputTexel(vec4 color) { return color; }
""" + resolver(material['fragment'])
        program = ctx.program(vertex_shader=vertices, fragment_shader=fragmentos)
        if material.get('hoja') or material.get('reflejo'):
            assert 'luzSectores' not in program and 'reboteCalle' not in program
        elif sectores:
            assert 'luzSectores' in program and 'clavesGI' in program
        else:
            assert 'reboteCalle' in program and 'horizonteCalle' in program
        sampler = {0x8B5E, 0x8B60, 0x8B62, 0x8DC1}
        lecturas = sum(program[n].array_length for n in program if program[n].gl_type in sampler)
        assert lecturas <= 16, lecturas
        program.release()
    modo = 'D24' if hardware else 'RGBA'
    print(f'GLSL ES 3.00 {modo} (sectores={sectores}): carretera, césped, andenes, adoquines, ladrillo y urbano con GI, hojas a contraluz, briznas, ventanas, carrocería y metal.')


probar_phong(False)
probar_phong(True)
probar_phong(False, True)
probar_phong(True, True)
argumentos = argparse.ArgumentParser()
argumentos.add_argument('--base', metavar='REV', help='Compara la revisión de Git con GI activo')
base_git = argumentos.parse_args().base

vertex = """#version 330
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(2.*uv-1.,0.,1.);
}
"""
fragmento = """
in vec2 uv;
uniform vec3 origen, normalMuestra, cielo;
uniform float extension;
out vec4 luminosidad;
void main(){
  vec3 p=origen+vec3(uv.x,0.,uv.y)*extension;
  luminosidad=vec4(LUZ,1.);
}
"""
class Irradiancia:
    def __init__(self, glsl='', archivo=b'', empaquetado=False):
        llamada = 'iluminarCalle(cielo,p,normalMuestra)' if glsl else 'cielo'
        self.programa = ctx.program(vertex_shader=vertex, fragment_shader='#version 330\n'+
            glsl.replace('texture2D(', 'texture(')+fragmento.replace('LUZ', llamada))
        self.quad = ctx.vertex_array(self.programa, [])
        self.atlas = None
        if glsl:
            datos = gzip.decompress(archivo)
            self.atlas = recuperar_atlas(datos) if empaquetado else np.frombuffer(datos, np.uint8).reshape(3, 768, 768, 4)
            self.texturas = [ctx.texture((768, 768), 4, a.tobytes()) for a in self.atlas]
            for textura in self.texturas:
                textura.filter = (gl.LINEAR, gl.LINEAR)
                textura.repeat_x = textura.repeat_y = False
            self.programa['reboteCalle'].value = 0
            self.programa['horizonteCalle'].value = 1

    def escena(self, cielo, punto, normal, hora=0, activa=1, extension=0):
        self.programa['cielo'].value = tuple(cielo)
        if self.atlas is not None:
            self.texturas[hora].use(location=0)
            self.texturas[2].use(location=1)
            self.programa['origen'].value = punto
            self.programa['normalMuestra'].value = normal
            self.programa['extension'].value = extension
            self.programa['hayLuzDifusa'].value = activa
            if 'fuerzaRebote' in self.programa:
                self.programa['fuerzaRebote'].value = tuple(fuerzas[hora])
            if 'solGI' in self.programa:
                self.programa['solGI'].value = tuple(direcciones[hora, [0, 2]])

    def dibujar(self):
        self.quad.render(vertices=3)


archivo = dist / 'ciudad/iluminacion_v2.bin'
actual = Irradiancia(funcion, archivo.read_bytes(), empaquetado=True)
anterior = None
if base_git:
    mostrar = lambda f: subprocess.check_output(['git', 'show', f'{base_git}:{f}'], cwd=dist.parent)
    glsl = re.search(r'export const luzDifusaGLSL=`(.*?)`', mostrar('dist/iluminacion.js').decode(), re.S)[1]
    anterior = Irradiancia(glsl, mostrar('dist/ciudad/iluminacion.bin'))
atlas = actual.atlas
fbo = ctx.simple_framebuffer((3, 1), components=4, dtype='f4')
fbo.use()
# Dos estados del rebote. El primero usa la hora inicial del juego.
datos_luz = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
import * as T from './dist/three.module.min.js'
import {relojSolar, leerHora} from './dist/cielo.js'
import {luzDelDia} from './dist/luzDelDia.js'
import {luzDifusa} from './dist/iluminacion.js'
const reloj=relojSolar(T),atlas=luzDifusa(T),shader={uniforms:{},fragmentShader:''}
atlas.instalar(shader)
console.log(JSON.stringify([leerHora(null),17].map(h=>{
 const t=reloj.fijar(h),l=luzDelDia(t)
 atlas.cambiar(t,reloj.rumbo)
 const color=(c,i)=>c.map(v=>v*i)
 return [color(l.colorCielo,l.cielo),color(l.colorSuelo,l.cielo),reloj.rumbo.toArray(),
         color(l.colorSol,l.sol),Array.from(shader.uniforms.fuerzaRebote.value)]
})))
"""], cwd=dist.parent, text=True))
cielos, suelos, direcciones, potencias = np.array([fila[:4] for fila in datos_luz]).transpose(1,0,2)
fuerzas = [fila[4] for fila in datos_luz]
soles = list(zip(direcciones, potencias))
def medir(config, punto, normal, hora=0, activa=1):
    arriba = (normal[1]+1)*.5
    cielo = cielos[hora]*arriba + suelos[hora]*(1-arriba)
    config.escena(cielo, punto, normal, hora, activa)
    config.dibujar()
    return np.frombuffer(fbo.read(components=4, dtype='f4'), 'f4')[:3], cielo

def salida(irradiancia, normal, hora, sol, albedo):
    dir, potencia = soles[hora]
    rgb = (irradiancia + potencia * max(0, np.dot(normal, dir)) * sol) * albedo / np.pi
    return np.round(255*np.clip(np.where(rgb<=.0031308, rgb*12.92, 1.055*rgb**(1/2.4)-.055), 0, 1)).astype(int)

arriba, sur, norte = (0., 1., 0.), (0., 0., 1.), (0., 0., -1.)
muestras = {
    'Carrera 16 asfalto': ((0., 3., -140.), arriba, .12, 0),
    'Calle 94 andén': ((-266., 2., -342.), arriba, .28, 0),
    'Unilago fachada norte': ((-585., 4., -644.), norte, .29, 0),
    'Unilago fachada sur': ((-585., 4., -644.), sur, .29, 0),
    'Parque zona abierta': ((455., 7., -81.), arriba, .20, 1),
    'Chapinero ladera': ((1598., 148., -1001.), arriba, .25, 1),
}
cambios = {}
for hora in [0, 1]:
    print(f'{"16 h" if hora == 0 else "17 h"} · irradiancia lineal y cambio sRGB frente a la base')
    for nombre, (punto, normal, albedo, sol) in muestras.items():
        nuevo, neutro = medir(actual, punto, normal, hora)
        previo = medir(anterior, punto, normal, hora)[0] if anterior else neutro
        diferencia = salida(nuevo, normal, hora, sol, albedo)-salida(previo, normal, hora, sol, albedo)
        cambios[nombre, hora] = diferencia
        print(f'  {nombre:24} {np.round(previo, 3)} → {np.round(nuevo, 3)} · Δ {diferencia}')

if anterior:
    assert np.max(np.abs(cambios['Parque zona abierta', 0])) <= 3
    assert cambios['Unilago fachada norte', 0][0] >= 15
    assert np.min(cambios['Carrera 16 asfalto', 1]) >= 5

for punto, activa in [((-585., 43., -644.), 1), ((-585., 4., -644.), 0), ((3300., 4., -644.), 1)]:
    luz, base = medir(actual, punto, sur, activa=activa)
    assert np.allclose(luz, base)
luz_norte, _ = medir(actual, muestras['Unilago fachada norte'][0], norte)
luz_sur, _ = medir(actual, muestras['Unilago fachada sur'][0], sur)
assert np.max(np.abs(luz_norte-luz_sur)) > .04
assert np.count_nonzero(atlas[0, :, :, 3] != atlas[1, :, :, 3]) > 768**2*.3

# Pantalla sintética con dos lecturas activas. Tandas intercaladas.
fbo = ctx.simple_framebuffer((960, 540), components=4)
fbo.use()
versiones = [anterior or Irradiancia(), actual]
tandas = [[], []]
for i in range(10):
    k = i % 2
    config = versiones[k]
    config.escena(cielos[0], (-94, 4, -195), sur, extension=80)
    for _ in range(5):
        config.dibujar()
        ctx.finish()
    inicio = time.perf_counter()
    for _ in range(30):
        config.dibujar()
        ctx.finish()
    tandas[k].append((time.perf_counter()-inicio)*1000/30)
print(f'{ctx.info["GL_RENDERER"]}, {960*540:,} fragmentos')
tiempos = list(map(statistics.median, tandas))
print(f'  {tiempos[0]:.3f} ms base, {tiempos[1]:.3f} ms GI, {tiempos[1]-tiempos[0]:+.3f} ms')
print(f'Archivo {archivo.stat().st_size:,} bytes, RAM {atlas.nbytes/2**20:.2f} MiB, GPU activa {2*atlas[0].nbytes/2**20:.2f} MiB.')
