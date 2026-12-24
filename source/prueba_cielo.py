"""Mide el fragmento del cubo de cielo bajo EGL para las dos posiciones del sol."""
from pathlib import Path
import subprocess

import moderngl
import numpy as np
from PIL import Image

raiz = Path(__file__).resolve().parents[1]
shader = subprocess.check_output(['node', '--input-type=module', '-e',
    "import {fragmentoCielo} from './dist/cielo.js';process.stdout.write(fragmentoCielo)"],
    cwd=raiz, text=True)
ctx = moderngl.create_standalone_context(backend='egl')
fragmento = shader.replace('varying vec3 rumbo;', 'in vec3 rumbo;out vec4 color;')
fragmento = fragmento.replace('gl_FragColor=', 'color=').replace('texture2D(', 'texture(')
programa = ctx.program(vertex_shader="""#version 330
uniform vec3 eje, derecha, arriba;
uniform vec2 campo;
out vec3 rumbo;
void main(){
 vec2 st=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
 rumbo=eje+st.x*derecha*campo.x+st.y*arriba*campo.y;
 gl_Position=vec4(st,0.,1.);
}""", fragment_shader='#version 330\n'+fragmento)
jpg = Image.open(raiz/'dist/sky.jpg')
assert jpg.size == (2048, 1024)
atlas = ctx.texture(jpg.size, 3, jpg.tobytes(), internal_format=0x8c41)  # SRGB8
atlas.repeat_x, atlas.repeat_y = True, False
atlas.use()
triangulo = ctx.vertex_array(programa, [])
ancho, alto = 960, 540
destino = ctx.simple_framebuffer((ancho, alto), components=3, dtype='f4')
destino.use()


def normalizar(v):
    return v/np.linalg.norm(v)


def medir(v, fov):
    derecha = normalizar(np.cross(v, [0, 1, 0]))
    programa['derecha'].value = derecha
    programa['eje'].value = v
    programa['arriba'].value = np.cross(derecha, v)
    tangente = np.tan(np.radians(fov/2))
    programa['campo'].value = tangente*ancho/alto, tangente
    triangulo.render(vertices=3)
    rgb = np.frombuffer(destino.read(components=3, dtype='f4'), np.float32).reshape(alto, ancho, 3)
    assert np.all(np.isfinite(rgb))
    return rgb


# Probar las direcciones calculadas por el juego, incluida la hora inicial.
import json
horas = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
import {relojSolar, leerHora} from './dist/cielo.js'
import * as T from './dist/three.module.min.js'
const r=relojSolar(T)
console.log(JSON.stringify([8,12,14.5,leerHora(null),17].map(h=>[h,r.fijar(h),r.rumbo.toArray()])))
"""], cwd=raiz, text=True))
for hora, calidez, vector in horas:
    sol = normalizar(vector)
    programa['escalaFondo'].value = 1.
    programa['sol'].value = sol
    programa['tarde'].value = calidez
    elevacion = (512-np.array([239.6,267.4]))*np.pi/1024
    programa['pendiente'].value = np.clip(np.tan(elevacion)*np.hypot(sol[0], sol[2])/sol[1],.67,2.2)
    # Primer plano angular para medir el diámetro y su alineación sin
    # depender de la posición del disco respecto a la cuadrícula de píxeles.
    rgb = medir(sol, 8)
    disco = rgb[:, :, 0] > 5
    ys, xs = np.where(disco)
    diametro = (xs.max()-xs.min()+1)*8/alto
    assert 1.16 < diametro < 1.24 and abs(xs.mean()-(ancho-1)/2) < 1
    assert abs(ys.mean()-(alto-1)/2) < 1
    # Cámara a pie, inclinada hacia el sol según la hora.
    calle = sol.copy()
    calle[1] = np.hypot(sol[0], sol[2])*np.tan(max(np.radians(20),np.arcsin(sol[1])-np.radians(25)))
    vista = medir(normalizar(calle), 71)
    assert vista[:, :, 0].max() > 5
    assert np.ptp(np.percentile(vista[:, :, 2], [10, 90])) > .14
    reverso = medir(normalizar([-sol[0], .2*np.hypot(sol[0],sol[2]), -sol[2]]), 71)
    assert reverso.max() < 2
    programa['escalaFondo'].value = .62
    ldr = np.minimum(medir(sol, 8), 1.)
    assert ldr[alto//2, ancho//2, 0] == 1. and ldr[alto//2, ancho//2+90].mean() < .91
    print(hora, '· disco de', round(diametro, 3), 'grados')
