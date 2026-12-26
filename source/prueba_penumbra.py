"""Compara la penumbra con PCFSoft sobre la misma profundidad, en EGL."""
import json
import re
from pathlib import Path
import statistics
import subprocess
import time

import moderngl as gl
import numpy as np

raiz = Path(__file__).resolve().parent.parent
partes = subprocess.check_output(['node', '--input-type=module', '-e', """
import * as T from './dist/three.module.min.js';
import {penumbraGLSL} from './dist/penumbra.js';
console.log(JSON.stringify([T.ShaderChunk.packing,T.ShaderChunk.shadowmap_pars_fragment,penumbraGLSL()]));
"""], cwd=raiz)
packing, pcfsoft, penumbra = json.loads(partes)
ctx = gl.create_standalone_context(backend='egl')
N, ancho, h = 1792, 104 * 7 / 6, 236

vertices = """#version 330
out vec2 uv;
void main(){
 uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 gl_Position=vec4(2.*uv-1.,0.,1.);
}
"""
fragmentos = """
uniform sampler2D profundidad;
uniform vec2 escala;
uniform float receptor, alturaSol, rampa;
in vec2 uv;
out float pixel;
void main(){
 vec4 p=vec4(vec2(.5)+escala*(uv-.5),receptor+rampa*escala.x*(uv.x-.5)*ESCALA_Z,1.);
 pixel=LUZ;
}
"""
pcfsoft = """#define USE_SHADOWMAP
#define SHADOWMAP_TYPE_PCF_SOFT
#define NUM_DIR_LIGHT_SHADOWS 0
""" + pcfsoft.replace('varying ', 'in ').replace('texture2D(', 'texture(')
comparativo = """#define PROFUNDIDAD_SOL
uniform sampler2DShadow profundidadSol;
"""
sombras = (raiz / 'dist/sombras.js').read_text()
hardware = comparativo + re.search(r'float solFiltrado.*?(?=`)', sombras, re.S)[0]
penumbra = penumbra.replace('texture2D(', 'texture(')
invocar = [
    'getShadow(profundidad,vec2(1792.),1.,-.00006,1.,p)',
    ('sombraConPenumbra(profundidad,vec2(1792.),1.,-.00006,p,normalize(vec3(rampa,0.,1.)),'
     'vec3(1.,0.,0.),vec3(0.,1.,0.),vec3(0.,0.,1.),alturaSol)'),
    'solFiltrado(vec2(1792.),1.,-.00006,p)'
]
programas = [
    ctx.program(vertex_shader=vertices, fragment_shader=f'#version 330\n#define ESCALA_Z {ancho/h:.9f}\n'+packing+'\n'+opciones+
        fragmentos.replace('LUZ', expresion))
    for opciones, expresion in zip([pcfsoft, penumbra, hardware, comparativo+penumbra],
                                   [invocar[0], invocar[1], invocar[2], invocar[1]])
]
quads = [ctx.vertex_array(pr, []) for pr in programas]
for p in programas:
    if 'profundidad' in p:
        p['profundidad'].value = 0
    if 'volumenSol' in p:
        p['volumenSol'].value = (ancho, h)
    if 'profundidadSol' in p:
        p['profundidadSol'].value = 1

# Profundidad RGBA de Three y versión de comparación de hardware del mismo mapa.
pared = np.broadcast_to(np.where(np.arange(N)<N//2,.41,.98)[None,:], (N,N))
def preparar_mapa(z):
    d = (z * 2**32).astype('uint32')
    empaquetado = np.stack([d >> n for n in (24,16,8,0)], axis=-1).astype('uint8')
    t = ctx.texture((N,N),4,empaquetado.tobytes())
    t.filter = (gl.NEAREST,gl.NEAREST)
    t.repeat_x=t.repeat_y=False
    comparativa = ctx.depth_texture((N,N), z.astype('f4').tobytes())
    comparativa.filter = (gl.LINEAR,gl.LINEAR)
    comparativa.compare_func = '<='
    comparativa.repeat_x=comparativa.repeat_y=False
    t.use(0)
    comparativa.use(1)
    return t,comparativa

datos = preparar_mapa(pared)
fbo = ctx.simple_framebuffer((1280,1),components=1,dtype='f4')
fbo.use()
def ajustar(p,separacion,hora,escala):
    p['escala'].value = escala
    p['receptor'].value = .41+separacion/h
    p['rampa'].value = 0
    if 'alturaSol' in p:
        p['alturaSol'].value = hora

def perfil(k,distancia,hora):
    ajustar(programas[k],distancia,hora,(.065,0))
    quads[k].render(vertices=3)
    return np.frombuffer(fbo.read(components=1,dtype='f4'),'f4')

def anchura(curva):
    return np.count_nonzero((curva>.10)&(curva<.90))*.065*ancho/curva.size

base = anchura(perfil(0,5,.764))
print(f'PCFSoft fijo, transición 10–90%: {100*base:.1f} cm')
assert abs(anchura(perfil(2,5,.764))-base) < .02
for i,modo in [(1,'RGBA'),(3,'D24')]:
    contacto = anchura(perfil(i,.15,.764))
    cercano = anchura(perfil(i,4,.764))
    lejos = perfil(i,20,.764)
    tarde = perfil(i,25,.477)
    print(f'{modo}, contacto {100*contacto:.1f} cm, 4 m {100*cercano:.1f} cm, 20 m {100*anchura(lejos):.1f} cm de día, 25 m {100*anchura(tarde):.1f} cm de tarde')
    assert contacto < base and cercano <= base
    assert anchura(lejos) > 2.2*base and anchura(tarde) > 1.6*anchura(lejos)
    assert lejos[0]==0 and lejos[-1]==1 and tarde[0]==0 and tarde[-1]==1
    assert np.min(np.diff(tarde)) > -.036  # La transición es continua y monótona salvo redondeo.

# El mismo plano inclinado como emisor y receptor. No debe sombrearse.
inclinacion = .73
plano = np.broadcast_to(.41 + ((np.arange(N)+.5)/N-.5)*(ancho/h)*inclinacion, (N,N))
datos = preparar_mapa(plano)
for k in [0,1,3]:
    ajustar(programas[k],0,.477,(.30,0))
    programas[k]['rampa'].value = inclinacion
    quads[k].render(vertices=3)
    muestras = np.frombuffer(fbo.read(components=1,dtype='f4'),'f4')
    print(f'Plano inclinado, {(0.999>muestras).mean()*100:.1f}% con autosombra en perfil {k}')
    if k==1:
        assert np.min(muestras) > .999
    if k==3:
        assert np.mean(muestras) > .97

# Alternar un receptor de 518.400 fragmentos con sombras repetidas.
bandas = np.broadcast_to(np.where(np.arange(N)%192<96,.41,.98)[None,:], (N,N))
datos = preparar_mapa(bandas)
fbo = ctx.simple_framebuffer((960,540),components=1,dtype='f4')
fbo.use()
coste=[[],[],[],[]]
for tanda in range(20):
    k=tanda%len(coste)
    ajustar(programas[k],22,.477,(.82,.88))
    for _ in range(5):
        quads[k].render(vertices=3)
        ctx.finish()
    comienzo=time.perf_counter()
    for _ in range(25):
        quads[k].render(vertices=3)
        ctx.finish()
    coste[k].append((time.perf_counter()-comienzo)*40)
print(ctx.info['GL_RENDERER'])
for modo,t in zip(('PCFSoft RGBA','Penumbra RGBA','PCFSoft D24','Penumbra D24'),coste):
    print(f'{modo:16} {statistics.median(t):.3f} ms por cuadro sintético 960 × 540')
