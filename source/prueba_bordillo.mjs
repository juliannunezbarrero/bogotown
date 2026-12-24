import assert from 'node:assert/strict'
import {copyFile, mkdtemp, readFile, readdir, rm, writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'

const base = new URL('../dist/', import.meta.url)
const tmp = await mkdtemp(join(tmpdir(), 'chico-bordillo-'))
const importar = nombre => import(pathToFileURL(join(tmp, `${nombre}.js`)))
const render = `
 import * as T from './three.module.min.js'
 export {T}
 export const scene=new T.Scene(),camera=new T.OrthographicCamera(-1000,1000,1000,-1000,-2000,2000),renderer={shadowMap:{}},mobile=true
 export class Batch {}
 export const mats={},PI=Math.PI,clamp=T.MathUtils.clamp,hour=0
 export const V=(...p)=>new T.Vector3(...p)
 export const col=c=>new T.Color(c),tone=(c,v)=>col(c).multiplyScalar(v)
 export const rnd=Math.random,rand=(a,b)=>a+(b-a)*rnd(),pick=a=>a[0]
 export const addMat=()=>{},semillaArbolado=()=>{}
`

try {
  await Promise.all((await readdir(base)).filter(n => n.endsWith('.js') && n !== 'render.js').map(n => copyFile(new URL(n, base), join(tmp, n))))
  await Promise.all([writeFile(join(tmp, 'package.json'), '{"type":"module"}'), writeFile(join(tmp, 'render.js'), render)])
  globalThis.fetch = async ruta => new Response(await readFile(new URL(ruta, base)))
  const [{T,scene},{cars,ubicarAuto},{infraestructura},{cargarRelieve,cargarPagina},{tableros},
    {actor:p,enter,step},{registrar},{descomprimir}]=await Promise.all(
    ['render','cars','pisos','relieve','viaductos','control','espacio','chico'].map(importar))
  await cargarRelieve()

  const piso=infraestructura(T,scene,p,true)
  const auto={obj:new T.Group(),id:0}
  const npc={obj:new T.Group(),id:0}
  const cerca=(actual,esperado) => assert.ok(Math.abs(actual-esperado)<1e-8, `${actual} ≠ ${esperado}`)
  const ubicar=(x,z,a) => {
    ubicarAuto(npc,x,z,a)
    ubicarAuto(auto,x,z,a)
    cerca(auto.nivel,npc.nivel)
    return auto.obj.position.y-npc.obj.position.y
  }

  p.seat=auto
  cerca(ubicar(0,-95,0),0)
  cerca(piso.offset,0)
  let anterior=0
  for(let i=0;i<=235;i++){
    const variacion=ubicar(2.3+i*.01,-95,0)
    assert.ok(variacion>=anterior-1e-8&&variacion-anterior<.006)
    anterior=variacion
  }
  cerca(anterior,.114)
  cerca(piso.apoyoAuto,.114)
  cerca(ubicar(7.4,-95,0),-.04)

  cerca(ubicar(3.34,-95,0),.057)
  assert.ok(auto.obj.rotation.z-npc.obj.rotation.z>.07,'El eje se inclina hacia el andén')
  cerca(ubicar(3.34,-95,Math.PI/2),.114*1.369/(1.387+1.369))
  assert.ok(auto.obj.rotation.x-npc.obj.rotation.x>.04,'El eje delantero se apoya primero')
  cerca(auto.inclinacionVial,npc.obj.rotation.x)

  p.seat=null
  auto.desplazado=true
  cerca(ubicar(4.7,-95,0),.114)
  assert.equal(piso.apoyoAuto,0)
  auto.bahia=true
  cerca(ubicar(4.7,-95,0),.146)
  auto.bahia=false
  cerca(ubicar(-80.18,-179.82,-Math.PI/2),.142)

  const [x,z,h]=tableros[0][7].find(([, , cota])=>cota>3)
  await cargarPagina(x,z)
  auto.nivel=npc.nivel=h
  auto.nx=npc.nx=x
  auto.nz=npc.nz=z
  cerca(ubicar(x,z,0),0)
  assert.ok(auto.nivel>2,'Conserva el tablero elevado')

  const cruzado={obj:new T.Group(),id:0,subterraneo:true}
  ubicarAuto(cruzado,-440,-246,1.865)
  ubicarAuto(npc,-440,-246,1.865)
  cerca(cruzado.nivel,-5.8)
  cerca(npc.nivel,0)

  const datos=await descomprimir(await readFile(new URL('ciudad/0_0.bin',base)))
  const [vias,predios,zonas,arboles]=datos
  for(const puntos of [...vias.map(v=>v[3]),...predios.map(r=>r[3]),...zonas.map(z=>z[1]),arboles]){
    for(const punto of puntos){punto[0]/=10;punto[1]/=10}
  }
  registrar('0_0',datos)
  const cercaBalcony={obj:new T.Group(),id:1,suv:true}
  ubicarAuto(cercaBalcony,2.06,-135.85,0)
  cars.push(cercaBalcony)
  Object.assign(p,{x:4,z:-140.4,a:-.51})
  piso.instalar()
  assert.equal(enter(piso),'')
  for(let i=0;i<125&&p.x<4.12;i++){
    assert.equal(step(.016,1,1,false,false,piso),0)
  }
  assert.ok(p.x>=4.12&&piso.apoyoAuto>.05,`El carro no subió el andén en (${p.x},${p.z})`)
  const estacionado=cercaBalcony.obj.position.y
  p.v=0
  assert.equal(enter(piso),'')
  ubicarAuto(cercaBalcony,cercaBalcony.x,cercaBalcony.z,cercaBalcony.a)
  cerca(cercaBalcony.obj.position.y,estacionado)

  // Viajes urbanos sobre vías transitables, con las colisiones reales del juego.
  const {sectoresNorte}=await importar('extensionNorte')
  const {paradasUrbanas}=await importar('urbana')
  const {calleCercana,bloqueo,retirar}=await importar('espacio')
  const {obstaculosDorado}=await importar('elDorado')
  const {prepararSede}=await importar('sedes')
  for(const [tag,,,x,z,a,,tablero] of paradasUrbanas){
    const id=Math.round(x/256)+'_'+Math.round((z+115)/256)
    await cargarPagina(x,z)
    const carpeta=sectoresNorte.has(id)?'norte/':'urbana/'
    const sector=await descomprimir(await readFile(new URL('ciudad/'+carpeta+id+'.bin',base)))
    for(const puntos of [...sector[0].map(v=>v[3]),...sector[1].map(r=>r[3]),...sector[2].map(r=>r[1]),sector[3]]){
      for(const punto of puntos){punto[0]/=10;punto[1]/=10}
    }
    if(tablero)await prepararSede(id)
    registrar(id,sector)
    if(tablero){
      assert.equal(bloqueo(x,z,.91,null,false,tablero),0,tag)
      const carros=[]
      obstaculosDorado(id,(...args)=>carros.push(args))
      // Los carros de Salidas ya no son fijos: los mueve elDoradoAcceso.js.
      assert.ok(!carros.some(c=>c[5]===tablero),'carro fijo en Salidas')
      const carro=carros.find(c=>c[5]===0);assert.ok(carro)
      const [cx,cz]=carro
      assert.equal(bloqueo(cx,cz,.33,null,false,0),1,'cajón ocupado')
      assert.equal(bloqueo(cx,cz,.33,null,false,tablero),0,'cajón al nivel alto')
    }else{
      assert.ok(calleCercana(x,z)[0]<-.9,tag)
      assert.equal(bloqueo(x,z,.91,null,false),0,tag)
    }
    assert.ok(Number.isFinite(ubicar(x,z,a)),tag)
    retirar(id)
  }
  console.log('Apoyo continuo, cabeceo, alabeo, estacionamiento y pasos a desnivel verificados.')
  console.log('Cruce del sardinel de la Carrera 16:',cercaBalcony.x.toFixed(2),cercaBalcony.z.toFixed(2))
} finally {
  await rm(tmp,{recursive:true,force:true})
}
