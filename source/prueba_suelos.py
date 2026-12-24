"""Comprueba la repetición y el coste del acabado con Node, EGL, ModernGL, Pillow y NumPy."""
import argparse
import json
import subprocess
import time
from pathlib import Path
from statistics import median

import moderngl as gl
import numpy as np
from PIL import Image


RAIZ = Path(__file__).resolve().parent.parent
CASOS = [
    ('road', 'asphalt_02', 6.3, (0., -115.)),
    ('grass', 'cesped', 2.3, (451., -151.)),
    ('paving', 'concrete_pavement_02', 2.9, (-92., -291.)),
    ('old', 'concrete_floor_02', 4.15, (39., 103.)),
    ('pavers', 'red_brick_pavers', 3.2, (-48., 278.)),
]
VERTICES = '''#version 330
out vec2 uv;
void main(){
 uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 gl_Position=vec4(2.*uv-1.,0.,1.);
}
'''
FRAGMENTOS = '''
in vec2 uv;
out vec4 salida;
uniform sampler2D albedo;
uniform vec2 origen, extension;
uniform float escala;
void main(){
 vec2 p=origen+uv*extension;
 vec3 vW=vec3(p.x,0.,p.y);
 vec2 vMapUv=p/escala;
 vec4 diffuseColor=vec4(1.);
 vec3 vColor=vec3(1.);
 CUERPO
 salida=diffuseColor;
}
'''


def probar(fotos):
    fuentes = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', '''
        import {variarSuelos,tiposSuelo} from './dist/suelos.js'
        import {ShaderChunk} from './dist/three.module.min.js'
        const mats=Object.fromEntries(Object.keys(tiposSuelo).map(k=>[k,{onBeforeCompile(){}}]))
        variarSuelos(mats,{},ShaderChunk)
        const codigo={base:['',ShaderChunk.map_fragment]}
        for(const [k,mat] of Object.entries(mats)){
            const shader={uniforms:{}, fragmentShader:'// CUERPO\\n#include <map_fragment>'}
            mat.onBeforeCompile(shader)
            if(k==='grass'){
                const normal={uniforms:{},fragmentShader:'// CUERPO\\n#include <map_fragment>\\n#include <normal_fragment_maps>'}
                mat.onBeforeCompile(normal)
                codigo.relieve=normal.fragmentShader.replace('#include <normal_fragment_maps>', '').split('// CUERPO\\n')
            }
            codigo[k]=shader.fragmentShader.split('// CUERPO\\n')
        }
        console.log(JSON.stringify(codigo))
        '''], cwd=RAIZ, text=True))
    ctx = gl.create_standalone_context(backend='egl')
    def cargar(nombre, color):
        imagen = Image.open(RAIZ/'dist'/f'{nombre}.webp').convert('RGBA')
        datos = imagen.transpose(Image.Transpose.FLIP_TOP_BOTTOM).tobytes()
        tex = ctx.texture(imagen.size, 4, datos, internal_format=0x8C43 if color else None)
        tex.build_mipmaps()
        tex.anisotropy = 8 if color else 1
        return tex

    cargar('variacion_suelo', False).use(1)
    cargar('granos_asfalto', False).use(2)
    def programa(nombre):
        funciones, cuerpo = fuentes[nombre]
        preambulo = '#version 330\n#define USE_MAP\n#define map albedo\n#define texture2D texture\n'
        frag = FRAGMENTOS
        if nombre == 'relieve':
            frag = frag.replace('CUERPO', 'vec3 vViewPosition=vec3(-p.x,-p.y,1.); vec3 normal=vec3(0.,0.,1.); CUERPO')
            frag = frag.replace('salida=diffuseColor;', 'salida=vec4(normal,1.);')
        pr = ctx.program(vertex_shader=VERTICES,
            fragment_shader=preambulo+funciones+frag.replace('CUERPO', cuerpo))
        pr['albedo'] = 0
        if 'variacionSuelo' in pr:
            pr['variacionSuelo'] = 1
        if 'granosAsfalto' in pr:
            pr['granosAsfalto'] = 2
        return pr, ctx.vertex_array(pr, [])

    def escena(config, origen, escala, extension):
        pr, vao = config
        pr['origen'] = origen
        if 'escala' in pr:  # El césped usa coordenadas mundiales, sin vMapUv.
            pr['escala'] = escala
        pr['extension'] = extension
        return vao

    pruebas = ctx.simple_framebuffer((384, 192), components=4, dtype='f4')
    costo = ctx.simple_framebuffer((960, 540), components=4)
    plancha = Image.new('RGB', (768, 192*len(CASOS)))
    base = programa('base')
    print(f'{ctx.info["GL_RENDERER"]} · {960*540:,} fragmentos por pasada, mediana intercalada')
    for fila, (material, nombre, rep, origen) in enumerate(CASOS):
        tex = cargar(nombre, True)
        tex.use(0)
        actual = programa(material)
        ancho, alto = 48., 24.
        pruebas.use()
        def muestra(config, x):
            escena(config, (origen[0]+x, origen[1]), rep, (ancho, alto)).render(vertices=3)
            return np.frombuffer(pruebas.read(components=3, dtype='f4'), 'f4').reshape(192, 384, 3)

        antes = muestra(base, 0.)
        despues = muestra(actual, 0.)
        # Trasladar una baldosa reproduce el patrón base, incluido en asfalto y pasto.
        repeticion_base = np.mean(np.abs(muestra(base, rep)-antes))
        repeticion_nueva = np.mean(np.abs(muestra(actual, rep)-despues))
        assert repeticion_base < .002, (nombre, repeticion_base)
        assert repeticion_nueva > .0014, (nombre, repeticion_nueva)
        # El mismo suelo en otro encuadre ocupa una columna contigua. Se mide
        # el error del filtro anisotrópico al cambiar de grupo de fragmentos.
        paso = ancho/pruebas.size[0]
        deriva = np.abs(muestra(actual, paso)[:, :-1]-despues[:, 1:])
        assert deriva.mean() < .0015 and np.quantile(deriva, .99) < .019, nombre
        assert .81 < despues.mean()/antes.mean() < 1.16, (nombre,despues.mean()/antes.mean(),antes.mean(),despues.mean())

        if material == 'grass':
            # A un metro se ven hojas. A distancia sólo debe quedar el color.
            relieve = programa('relieve')
            for metros in (1., 48.):
                escena(relieve, origen, rep, (metros, metros/2)).render(vertices=3)
                n = np.frombuffer(pruebas.read(components=3, dtype='f4'), 'f4').reshape(-1,3)
                assert np.allclose(np.linalg.norm(n, axis=1), 1., atol=.001)
                if metros == 1.:
                    assert np.std(n[:, :2]) > .01
                    assert n[:, 2].min() > .93, 'La inclinación del pasto produce sombras en bloques'
                else:
                    assert np.max(np.abs(n[:, :2])) < .001
        costo.use()
        tandas = [[], []]
        for turno in range(8):
            k = turno % 2
            vao = escena((base, actual)[k], origen, rep, (80., 45.))
            for _ in range(3):
                vao.render(vertices=3)
            ctx.finish()
            t = time.perf_counter()
            for _ in range(24):
                vao.render(vertices=3)
                ctx.finish()
            tandas[k].append((time.perf_counter()-t)*1000/24)
        a, b = map(median, tandas)
        print(f'{nombre:22} Δ repetición {repeticion_base:.4f} → {repeticion_nueva:.4f}, '
              f'{a:.3f} → {b:.3f} ms ({b-a:+.3f})')
        if fotos:
            for i, plano in enumerate((antes, despues)):
                srgb = np.where(plano <= .0031308, 12.92*plano, 1.055*plano**(1/2.4)-.055)
                mapa = Image.fromarray(np.rint(np.clip(srgb, 0, 1)*255).astype(np.uint8))
                plancha.paste(mapa.transpose(Image.Transpose.FLIP_TOP_BOTTOM), (384*i, 192*fila))
    if fotos:
        plancha.save(fotos)


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--muestras', type=Path, help='Guarda una comparación de albedos base y actual')
    probar(cli.parse_args().muestras)
