"""Compara la oclusión de la cámara sin texturas ni las manchas de suelo.
LP_NUM_THREADS=4 python source/prueba_contacto.py --salida /tmp/contacto
"""

from base64 import b64decode
from pathlib import Path
from argparse import ArgumentParser
import json, subprocess, time
import moderngl as gl
import numpy as np
from PIL import Image

args = ArgumentParser(description=__doc__)
args.add_argument("--salida", type=Path)
args.add_argument("--base", default="5889df9")
args.add_argument("--rondas", type=int, default=16)
opt = args.parse_args()

# Cámara y shaders reales. El chasis y la pose se extraen de las mallas del juego.
js = r"""
import * as T from './dist/three.module.min.js'
import {film} from './dist/film.js'
import {contactoGLSL} from './dist/contacto.js'
import {execFileSync} from 'node:child_process'
import {readFile} from 'node:fs/promises'
import {protagonista} from './dist/protagonista.js'
const fetchReal=globalThis.fetch
const {prueba}=await import('./source/escena_autos.mjs')
const q=prueba(false).cars[0]
const escena=new T.Scene(),persona=protagonista(T,escena)
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:128,height:128})
globalThis.fetch=async url=>url.protocol==='file:'?new Response(await readFile(url)):fetchReal(url)
persona.actualizar(1/60,{x:0,y:0,z:0,a:0,visible:false})
await persona.listo
persona.actualizar(1/60,{x:1.52,y:0,z:1.14,a:1,visible:true})
q.obj.position.set(-1.99,0,0);q.obj.rotation.set(0,-1.12,0)
q.obj.updateMatrix();q.obj.updateMatrixWorld(true)
escena.add(q.obj)
function solido(geo,x,y,z){
 const m=new T.Mesh(geo)
 m.position.set(x,y,z);escena.add(m)
}
solido(new T.BoxGeometry(200,.1,200),0,-.05,0)
solido(new T.BoxGeometry(60,8,1),0,4,-2.5)
solido(new T.BoxGeometry(.56,8,.54),.75,4,-1.87)
solido(new T.CylinderGeometry(.15,.24,7,16),2.84,3.5,.31)
escena.updateMatrixWorld(true)
const points=[],v=new T.Vector3()
escena.traverseVisible(m=>{
 if(!m.isMesh||m.material.transparent||m===q.sombra)return
 const g=m.geometry
 for(let i=0;i<(g.index||g.attributes.position).count;i++){
  m.getVertexPosition(g.index?g.index.getX(i):i,v).applyMatrix4(m.matrixWorld)
  points.push(v.x,v.y,v.z)
 }
})
const src=execFileSync('git',['show',process.argv[1]+':dist/film.js'],{encoding:'utf8'})
// Aislar el cambio aun si se modifica la exposición o el tratamiento de color.
const bloque=src.slice(src.indexOf(' float sombra('),src.indexOf(' vec3 graded('))
const previo=Function('mobile','return `'+bloque+'`')
const width=960,height=540
const eye=new T.PerspectiveCamera(51,width/height,.085,17000)
eye.position.set(.08,1.76,5.38);eye.lookAt(0,.61,0);eye.updateMatrixWorld()
function extraer(movil){
 let shader
 const renderer={extensions:{has:()=>true},domElement:{width,height},setRenderTarget(){},render(o){
  if(o!==escena)shader=o.children[0].material.fragmentShader
 }}
 const vista=film(renderer,eye,movil,new T.DirectionalLight())
 vista.activar(false);vista(escena,0)
 const actual=contactoGLSL(movil)
 if(!shader.includes(actual))throw Error('El shader no integra el filtro de contacto')
 return [shader.replace(actual,previo(movil)).replace('c*=mix(occlusion','if(p.z<58.)c*=mix(occlusion'),shader]
}
console.log(JSON.stringify({width,height,cam:new T.Matrix4().multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse).elements,
 frustum:[1/eye.projectionMatrix.elements[0],1/eye.projectionMatrix.elements[5]],points:Buffer.from(new Float32Array(points).buffer).toString('base64'),
 shaders:[false,true].map(extraer)}))
"""
esc = json.loads(
    subprocess.check_output(
        ["node", "--input-type=module", "-e", js, opt.base], cwd=Path(__file__).resolve().parents[1]
    )
)
w, h = esc["width"], esc["height"]
ctx = gl.create_standalone_context(backend="egl")
print(ctx.info["GL_RENDERER"])
z = ctx.depth_texture((w, h))
z.compare_func = ""
z.filter = gl.NEAREST, gl.NEAREST
z.repeat_x = z.repeat_y = False
base = ctx.framebuffer([ctx.texture((w, h), 4, dtype="f2")], z)
geo = ctx.program(
    vertex_shader="""#version 330
uniform mat4 cam;
in vec3 p;
out vec3 world;
void main(){world=p;gl_Position=cam*vec4(p,1.);}""",
    fragment_shader="""#version 330
in vec3 world;
out vec4 color;
void main(){
 vec3 n=normalize(cross(dFdx(world),dFdy(world)));
 color=vec4(vec3(.17+.09*dot(n,normalize(vec3(.54,1.,.13)))),1.);
}""",
)
geo["cam"].write(np.array(esc["cam"], "f4").tobytes())
model = ctx.vertex_array(geo, [(ctx.buffer(b64decode(esc["points"])), "3f", "p")])
base.use()
base.clear()
ctx.enable(gl.DEPTH_TEST)
model.render()
ctx.disable(gl.DEPTH_TEST)
target = ctx.simple_framebuffer((w, h), components=4, dtype="f4")
target.use()
z.use(0)
base.color_attachments[0].use(1)


def shader(src, only, temporal=False):
    if only:
        src = src[: src.index(" void main()")] + """
 void main(){outColor=vec4(vec3(occlusion(view(st),hash(gl_FragCoord.xy))),1.);}
 """
    preambulo = (
        "#version 300 es\nprecision highp float;\nprecision highp int; precision highp sampler2D;\n"
    )
    if temporal:
        preambulo += "#define AA_TEMPORAL 1\n"
    fs = (
        preambulo
        + "#define varying in\n#define texture2D texture\n#define gl_FragColor outColor\nout vec4 outColor;\n"
        + src.replace("#include <colorspace_fragment>", "")
    )
    prog = ctx.program(
        vertex_shader="""#version 300 es
 out vec2 st;
 void main(){
  st=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(2.*st-1.,0.,1.);
 }""",
        fragment_shader=fs,
    )
    for k, v in {
        "depthTex": 0,
        "frameTex": 1,
        "exposicion": 1.24,
        "frustum": esc["frustum"],
        "distances": (0.085, 17000),
        "stepUV": (1 / w, 1 / h),
        "marcoUV": (1, 1, 1 - 0.5 / w, 1 - 0.5 / h),
    }.items():
        if k in prog:
            prog[k].value = v
    return ctx.vertex_array(prog, [])


def render(v):
    v.render(vertices=3)
    a = np.frombuffer(target.read(components=3, dtype="f4"), "f4").reshape(h, w, 3)[::-1]
    assert np.all(np.isfinite(a))
    return a


def medir(vaos):
    for v in vaos:
        render(v)
    tiempos = [[], []]
    cpu = [[], []]
    for i in range(opt.rondas):
        for j in (i % 2, 1 - i % 2):
            ctx.finish()
            t_cpu = time.process_time()
            inicio = time.perf_counter()
            vaos[j].render(vertices=3)
            ctx.finish()
            tiempos[j].append((time.perf_counter() - inicio) * 1000)
            cpu[j].append((time.process_time() - t_cpu) * 1000)
    # En llvmpipe el tiempo de proceso suma los hilos del renderizador.
    print(
        "ms mediana",
        np.round(np.median(tiempos, axis=1), 3),
        "CPU total",
        np.round(np.median(cpu, axis=1), 3),
    )


def medir_contactos(par):
    # Zonas fijas de la toma de 960 × 540. Residuo frente a los cuatro
    # vecinos, sin desenfocar el color de la imagen.
    for zona, (x, X, y, Y) in {
        "carro": (170, 350, 340, 400),
        "suelas": (630, 735, 365, 392),
        "tronco": (762, 822, 343, 370),
        "fachada": (840, 950, 285, 300),
        "suelo libre": (840, 950, 316, 330),
    }.items():
        regiones = np.array([c[y:Y, x:X, 0] for c in par])
        fuerza = 1 - regiones.mean(axis=(1, 2))
        a = regiones
        residuo = a[:, 1:-1, 1:-1] - 0.25 * (
            a[:, 2:, 1:-1] + a[:, :-2, 1:-1] + a[:, 1:-1, 2:] + a[:, 1:-1, :-2]
        )
        ruido = residuo.std(axis=(1, 2))
        print(zona, "oclusión", fuerza.round(3), "residuo", ruido.round(3))
        if zona == "suelo libre":
            assert fuerza[1] < 0.004
        else:
            assert fuerza[1] > fuerza[0] and ruido[1] < ruido[0]


def probar_rampa(vao):
    # En perspectiva, la profundidad de ventana es afín sobre un plano.
    # Ensayar dos pendientes y un salto de varios metros en el centro.
    x, y = np.meshgrid((np.arange(w) + 0.5) / w, (np.arange(h) + 0.5) / h)
    for d in [0.965 + 0.012 * x + 0.017 * y, 0.982 - 0.007 * x + 0.002 * y + 0.013 * (x > 0.5)]:
        textura = ctx.depth_texture((w, h), d.astype("f4").tobytes())
        textura.compare_func = ""
        textura.filter = gl.NEAREST, gl.NEAREST
        textura.repeat_x = textura.repeat_y = False
        textura.use(0)
        luz = render(vao)[2:-2, 2:-2]
        print("Luz mínima en plano libre", luz.min())
        assert luz.min() > 0.998
        z.use(0)
        textura.release()


for perfil, f in zip(("normal", "movil"), esc["shaders"]):
    print(perfil, "[base, actual]")
    shader(f[1], False, True)  # También debe enlazar con el historial activado.
    for only in (True, False):
        vaos = [shader(s, only) for s in f]
        par = [render(v) for v in vaos]
        if only:
            medir_contactos(par)
            probar_rampa(vaos[1])
        if opt.salida:
            opt.salida.mkdir(parents=True, exist_ok=True)
            pa = np.concatenate(par)
            if not only:
                pa = np.maximum(pa, 0) ** (1 / 2.2)
            Image.fromarray((255 * np.clip(pa, 0.0, 1.0)).astype("uint8")).save(
                opt.salida / (perfil + ("-ao" if only else "") + ".png")
            )
        if opt.rondas:
            print("Oclusión" if only else "Filtro de cámara", end=" ")
            medir(vaos)
