"""Renderizar la textura de sectores descodificada por el juego y probar sus bordes en EGL."""
import json
from pathlib import Path
import subprocess

import moderngl as gl
import numpy as np

raiz = Path(__file__).resolve().parents[1]
# Ejecutar el cargador de Three real. La única sustitución es el transporte HTTP.
js = r"""
import {readFile} from 'node:fs/promises'
import * as T from './dist/three.module.min.js'
import {prepararLuz,sectoresGLSL} from './dist/iluminacion.js'
globalThis.fetch=async url=>new Response(await readFile('dist/'+url.split('?')[0]))
const luz=await prepararLuz(T),s={uniforms:{},fragmentShader:T.ShaderLib.phong.fragmentShader}
luz.instalar(s)
const {clavesGI,luzSectores}=s.uniforms
for(let i=0;i<400&&clavesGI.value.some(c=>c.z!==1);i++){
 luz.actualizar(0,-115,i*16)
 await new Promise(r=>setTimeout(r,5))
}
if(clavesGI.value.some(c=>c.z!==1))throw Error('Faltan capas de iluminación')
process.stdout.write(JSON.stringify([sectoresGLSL,clavesGI.value.map(v=>v.toArray())])+'\n')
process.stdout.write(luzSectores.value.image.data)
"""
cabecera, datos = subprocess.check_output(
    ['node', '--input-type=module', '-e', js], cwd=raiz).split(b'\n', 1)
funcion, claves = json.loads(cabecera)
assert len(datos) == 1825200
ctx = gl.create_standalone_context(backend='egl')
programa = ctx.program(vertex_shader="""#version 330
void main() {
 vec2 uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 gl_Position=vec4(2.*uv-1.,0.,1.);
}""", fragment_shader='#version 330\n' + funcion + """
uniform vec2 inicio, paso;
out vec4 salida;
void main(){
 vec2 p=inicio+(gl_FragCoord.x-.5)*paso;
 salida=vec4(iluminarCalle(vec3(1.),vec3(p.x,3.,p.y),vec3(0.,1.,0.)),1.);
}""")
quad = ctx.vertex_array(programa, [])
tex = ctx.texture_array((130,390,9), 4, datos)
tex.filter = gl.LINEAR, gl.LINEAR
tex.use(0)
programa['luzSectores'].value = 0
programa['clavesGI'].write(np.array(claves, dtype='f4').tobytes())
fbo = ctx.simple_framebuffer((256,1), components=4, dtype='f4')
fbo.use()


def muestra(x, z, dx, dz, hora, activa=1):
    programa['inicio'].value = (x, z)
    programa['paso'].value = (dx, dz)
    programa['horaGI'].value = hora
    programa['hayLuzDifusa'].value = activa
    quad.render(vertices=3)
    a = np.frombuffer(fbo.read(components=4, dtype='f4'), 'f4').reshape(-1,4)[:, :3]
    assert np.isfinite(a).all() and np.min(a) >= 0
    return a


for hora in (0,.33,.55,.63,1):
    for borde in (-128,128):
        for eje in (0,1):
            def leer(t):
                if eje:
                    return muestra(-128, t-115, 1, 0, hora)
                return muestra(t, -243, 0, 1, hora)
            # El vecino comparte el mismo par de texeles en la unión.
            delta = np.max(np.abs(leer(borde-.0001)-leer(borde+.0001)))
            assert delta < .01, (hora, borde, eje, delta)
    # Las claves evitan que reaparezca el sector central a tres celdas de distancia.
    assert np.all(muestra(768,-115,0,0,hora) == 1)
    assert np.all(muestra(-128,-140,1,0,hora,0) == 1)
dia, tarde = [muestra(-128,-140,1,0,hora) for hora in (0,1)]
assert np.max(np.abs(dia - tarde)) > .01
# No cruzar el atlas vertical al interpolar la hora ni saltar en .55.
def calle(h):
    return muestra(-128,-140,1,0,h)
assert np.max(np.abs(calle(.54999)-calle(.55001))) < .0001
programa['solGI'].value = (.78,-.39)
manana = calle(.33)
programa['solGI'].value = (-.76,.42)
tarde = calle(.33)
assert np.max(np.abs(manana-tarde)) > .02
print('EGL · 9 capas · 5120 pares en bordes, transición continua y respuesta direccional')
