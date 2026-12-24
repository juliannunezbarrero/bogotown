"""Prueba los shaders del cielo y la sombra de nubes con Node y EGL, sin navegador."""
from pathlib import Path
import json
import subprocess
import sys
import time

import moderngl as gl
import numpy as np
from PIL import Image

raiz = Path(__file__).resolve().parents[1]
datos = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
import * as T from './dist/three.module.min.js'
import {fragmentoCielo,relojSolar} from './dist/cielo.js'
import {prepararNubes} from './dist/nubesPlanas.js'
import assert from 'node:assert/strict'
const reloj=relojSolar(T)
function preparar(ligero=false){return prepararNubes(T,new T.CubeTexture(),new T.Texture(),{sol:{value:reloj.rumbo}},ligero)}
const nubes=preparar()
const material=nubes.cielo.material
const shader={uniforms:{},fragmentShader:'directLight.color*=solCalle;'}
nubes.instalar(shader)
assert.equal(shader.uniforms.derivaNubes,material.uniforms.derivaNubes)
assert.ok(shader.fragmentShader.includes('solCalle*pasoSolar(vW)'))
const horas=[]
for(const h of [8,12,16,17]){
 const tarde=reloj.fijar(h)
 const fases=[],prueba=preparar()
 for(let i=0;i<=720;i++){
  prueba.avanzar(i*1000/60)
  if(i==0||i==1||i%360===0)fases.push(prueba.cielo.material.uniforms.derivaNubes.value.toArray())
 }
 const antes=prueba.cielo.material.uniforms.derivaNubes.value.clone()
 prueba.avanzar(600000)
 assert.ok(antes.sub(prueba.cielo.material.uniforms.derivaNubes.value).length()<.001)
 horas.push([h,tarde,reloj.rumbo.toArray(),fases])
}
console.log(JSON.stringify({horas,cubo:fragmentoCielo,cielo:material.fragmentShader,
 ligero:preparar(true).cielo.material.fragmentShader,vertice:material.vertexShader,sombra:shader.fragmentShader.split('directLight.')[0]}))
"""], cwd=raiz))
ctx = gl.create_standalone_context(backend='egl')
uniformes = '''#version 300 es
precision highp float;
precision highp int;
uniform vec3 cameraPosition;
'''
vertice = uniformes + '''
#define varying out
in vec3 position;
uniform mat4 viewMatrix,projectionMatrix;
''' + datos['vertice']
fragmento = uniformes + '''
#define varying in
#define texture2D texture
#define textureCube texture
out vec4 color;
#define gl_FragColor color
'''
ctx.program(vertex_shader=vertice, fragment_shader=fragmento+datos['cielo']).release()

def programa(codigo):
    p = ctx.program(vertex_shader=uniformes + '''
    uniform vec3 eje, derecha, arriba;
    out vec3 rumbo;
    void main(){
     vec2 st=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;
     rumbo=eje+st.x*derecha+st.y*arriba;
     gl_Position=vec4(st,1.,1.);
    }''', fragment_shader=fragmento+codigo)
    return ctx.vertex_array(p, [])

horno = programa(datos['cubo'])
cielo = programa(datos['cielo'])
ligero = programa(datos['ligero'])
base = programa('uniform samplerCube lejano; varying vec3 rumbo; void main(){color=textureCube(lejano,rumbo);}')
# Observar el centro del sol desde cada punto de un plano de 640 x 360 m.
# Las partes más oscuras del cielo deben corresponder a las sombras de calle.
directa = programa(datos['cielo'].replace('cameraPosition','rumbo').replace('normalize(rumbo)','sol'))
sombra = programa(datos['sombra'] + '''
 varying vec3 rumbo;
 void main(){ color=vec4(pasoSolar(rumbo)); }
''')

foto = Image.open(raiz/'dist/sky.jpg')
atlas = ctx.texture(foto.size, 3, foto.tobytes(), internal_format=0x8c41)
atlas.repeat_y = False
imagen = Image.open(raiz/'dist/variacion_suelo.webp').transpose(Image.Transpose.FLIP_TOP_BOTTOM)
campo = ctx.texture(imagen.size, 3, imagen.tobytes())
campo.build_mipmaps()
lado = 512
cubo = ctx.texture_cube((lado,lado), 4, dtype='f2')
cara = ctx.simple_framebuffer((lado,lado), components=4, dtype='f2')
ancho,alto = 640,360
salida = ctx.simple_framebuffer((ancho,alto), components=4, dtype='f4')

def fijar(obj, **valores):
    for clave,valor in valores.items():
        if clave in obj.program:
            obj.program[clave].value = valor

def hornear(tarde, sol):
    atlas.use(0)
    cara.use()
    elevacion = (512-np.array([239.6,267.4]))*np.pi/1024
    pendiente = np.clip(np.tan(elevacion)*np.hypot(sol[0],sol[2])/sol[1],.67,2.2)
    fijar(horno, sol=sol, tarde=tarde, escalaFondo=1., pendiente=pendiente)
    for i in range(6):
        eje = np.eye(3)[i//2]*(-1 if i%2 else 1)
        arriba = [0,0,eje[1]] if eje[1] else [0,-1,0]
        fijar(horno, eje=eje, arriba=arriba, derecha=np.cross(eje,arriba))
        horno.render(vertices=3)
        cubo.write(i,cara.read(components=4,dtype='f2'))
    cubo.build_mipmaps()
    cubo.use(1)
    campo.use(2)
    salida.use()
    for obj in (cielo,ligero,base,sombra,directa):
        fijar(obj, sol=sol, tarde=tarde, escalaFondo=1., lejano=1, campoNubes=2)

def orientar(obj,eje,origen,fase,fov=71):
    derecha = np.cross(eje,[0,1,0])
    derecha /= np.linalg.norm(derecha)
    arriba = np.cross(derecha,eje)
    f = np.tan(np.radians(fov/2))
    fijar(obj, eje=eje, derecha=derecha*f*ancho/alto, arriba=arriba*f,
          cameraPosition=origen, derivaNubes=fase)

def medir(obj):
    obj.render(vertices=3)
    a = np.frombuffer(salida.read(components=3,dtype='f4'),np.float32).reshape(alto,ancho,3)[::-1]
    assert np.isfinite(a).all()
    return a

def coste(sol,ojo,fase):
    # El fondo original de Three va primero y cubre toda la pantalla.
    # El nuevo se dibuja al fondo, con la profundidad ya escrita por la ciudad.
    print(ctx.info['GL_RENDERER'], ancho, alto, 'ms CPU p50 y p95 con EGL por software')
    objetos = (base,cielo,ligero)
    for obj in objetos:
        orientar(obj,sol,ojo,fase)
    ctx.depth_func = '<='
    for porcentaje in (35,100):
        tiempos = [[],[],[]]
        salida.clear(depth=1.)
        if porcentaje<100:
            salida.clear(depth=.5,viewport=(0,0,ancho,alto*(100-porcentaje)//100))
        for vuelta in range(9):
            for i in range(3):
                k = (i+vuelta)%3
                obj = objetos[k]
                if k:
                    ctx.enable(gl.DEPTH_TEST)
                else:
                    ctx.disable(gl.DEPTH_TEST)
                obj.render(vertices=3)
                ctx.finish()
                for _ in range(8):
                    inicio = time.process_time()
                    obj.render(vertices=3)
                    ctx.finish()
                    tiempos[k].append(1000*(time.process_time()-inicio))
        print(porcentaje,'% de cielo visible, original / completo / ligero',
              np.round(np.percentile(tiempos,[50,95],axis=1).T,3))
    ctx.disable(gl.DEPTH_TEST)

if __name__ == '__main__':
    ojo = np.array([5.,5.,-141.])
    for hora,tarde,vector,fases in datos['horas']:
        sol = np.array(vector)
        hornear(tarde,sol)
        luces,correlaciones,errores = [],[],[]
        for fase in fases:
            for obj in (sombra,directa):
                fijar(obj,eje=ojo,derecha=[320.,0.,0.],arriba=[0.,0.,180.],derivaNubes=fase)
            luces.append(medir(sombra)[:,:,0])
            correlaciones.append(np.corrcoef(luces[-1].ravel(),medir(directa)[:,:,0].ravel())[0,1])
        for obj in (cielo,ligero):
            vistas = []
            for fase in fases:
                orientar(obj,sol,ojo,fase,8)
                disco = medir(obj)[:,:,0]
                y,x = np.where(disco>5)
                assert len(x)>0
                errores.append(np.hypot(x.mean()-(ancho-1)/2,y.mean()-(alto-1)/2)*8/alto)
                orientar(obj,sol,ojo,fase)
                vistas.append(medir(obj))
            assert np.abs(vistas[0]-vistas[-1]).mean()>.005
        paso = np.abs(luces[0]-luces[1]).max()
        cambio = np.abs(luces[0]-luces[-1]).mean()
        assert paso<.01 and cambio>.025 and min(l.min() for l in luces)>=.6599
        assert min(correlaciones)>.8 and max(errores)<.06
        print(f'{hora} h · cambio de transmisión máximo en 1/60 s {paso:.4f}, medio en 12 s {cambio:.4f}, '
              f'correlación ≥ {min(correlaciones):.3f}, error de centro ≤ {max(errores):.3f}°')
        if hora==16 and '--medir' in sys.argv:
            coste(sol,ojo,fases[-1])
