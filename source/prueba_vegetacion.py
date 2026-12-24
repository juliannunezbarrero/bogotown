"""Mide el viento del atlas por transform feedback. Requiere EGL, ModernGL y Node."""
from pathlib import Path
import subprocess
import moderngl
import numpy as np

# El mismo inyector que se monta sobre el Phong del juego. Sustituir sólo el
# entorno de Three para leer la posición sin proyectar, en metros.
vertice = subprocess.check_output(['node', '--input-type=module', '-e', """
import * as T from './dist/three.module.min.js'
import {vegetacion} from './dist/vegetacion.js'
const v=vegetacion(T,new T.Scene(),new T.MeshPhongMaterial(),false)
const s={uniforms:{},vertexShader:`
in vec2 uv;
out vec3 punto;
void main(){
 vec3 cameraPosition=vec3(0.),position=vec3(1.,3.,-6.);
 mat4 modelMatrix=mat4(1.);
 vec3 vColor=vec3(1.);
 #include <begin_vertex>
 punto=transformed-position;
}
`}
v.instalar(s,'follaje')
console.log('#version 330\\n'+s.vertexShader.replace('#include <begin_vertex>',T.ShaderChunk.begin_vertex))
"""], cwd=Path(__file__).resolve().parent.parent, text=True)

ctx = moderngl.create_standalone_context(backend='egl')
fbo = ctx.simple_framebuffer((2, 2))
fbo.use()
p = ctx.program(vertex_shader=vertice, varyings=['punto'])
uv = []
# Los dos semáforos, tierra, rejilla y forja de Eje 93.
for x, y, w, h in [(519.5, 692, 101, 285), (627.5, 692, 101, 285), (737, 690, 68, 68),
                   (737, 778, 68, 136), (828, 676, 160, 24)]:
    uv.extend((a, 1024-b) for a in [x, x+w] for b in [y, y+h])
# Anclajes de pasto, palma y ramas de las cuatro secciones del atlas.
uv.extend([(518, 6), (645, 6), (781, 7), (781, 69), (4, 516), (516, 516), (4, 4), (520, 358)])
fijos = len(uv)
uv.extend([(1003, 7), (4, 1020), (518, 38), (645, 38), (520, 510)])
datos = np.array(uv, 'f4') / 1024
destino = ctx.buffer(reserve=len(uv)*12)
vao = ctx.vertex_array(p, [(ctx.buffer(datos.tobytes()), '2f', 'uv')])
muestras = []
for j in range(121):
    p['tiempoViento'].value = j*.05
    vao.transform(destino, mode=moderngl.POINTS, vertices=len(uv))
    muestras.append(np.frombuffer(destino.read(), 'f4').reshape(-1, 3))
posiciones = np.stack(muestras)
assert np.abs(posiciones[:, :fijos]).max() < 1.e-5
excursion = np.ptp(posiciones[:, fijos:, 0], axis=0)
assert np.all((excursion > .01) & (excursion < .1))
print('Señales y anclajes fijos. Recorrido en X de palma, copa, matas y conífera (m)', excursion)
