import assert from 'node:assert/strict'
import {copyFile, mkdtemp, readFile, readdir, rm, writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {gunzipSync} from 'node:zlib'

const base = new URL('../dist/', import.meta.url)
const tmp = await mkdtemp(join(tmpdir(), 'chico-parqueados-'))
const importar = nombre => import(pathToFileURL(join(tmp,nombre+'.js')))
const gradient = () => ({addColorStop(){}})
const ctx = new Proxy({createLinearGradient:gradient,createRadialGradient:gradient},{get:(o,k)=>o[k]||(()=>{})})
globalThis.document = {createElement: () => ({getContext: () => ctx})}
globalThis.fetch = async p => new Response(await readFile(new URL(p,base)))

try {
  const original = await readFile(new URL('render.js',base),'utf8')
  const batch = original.slice(original.indexOf('export class Batch'),original.indexOf('export function lighting'))
  const render = `
    import * as T from './three.module.min.js'
    export {T}
    export const scene = new T.Scene(),camera=new T.OrthographicCamera(-1000,1000,1000,-1000,-2000,2000), renderer = {shadowMap:{}}, mobile = true
    export const mats = {solid:{},steel:{},env:null}, PI = Math.PI, clamp = T.MathUtils.clamp, hour = 0
    export const V = (...p) => new T.Vector3(...p)
    export const col = c => new T.Color(c), tone = (c,v) => col(c).multiplyScalar(v)
    export const rnd = Math.random, rand = (a,b) => a+(b-a)*rnd(), pick = a => a[0]
    export const addMat = () => {}, semillaArbolado = () => {}
    ${batch}
  `
  const modules = (await readdir(base)).filter(n => n.endsWith('.js') && n!=='render.js')
  await Promise.all([
    ...modules.map(n => copyFile(new URL(n,base),join(tmp,n))),
    writeFile(join(tmp,'package.json'),' {"type":"module"}'),
    writeFile(join(tmp,'render.js'),render)
  ])
  const [gfx, motor, espacio, {parqueados}, transito, relieve, {invasionTM}, {prepararSede}] = await Promise.all(
    ['render','cars','espacio','parqueados','transito','relieve','carrilTM','sedes'].map(importar))
  const {cars,traffic,createCars,mostrarAutos,moveTraffic,ubicarAuto} = motor
  await relieve.cargarRelieve()
  const evaluarCentro=process.argv.includes('--unicentro')
  if(evaluarCentro)await (await importar('autosReales')).prepararAutos()
  const reservar = createCars(), fijo = cars.at(-1)
  const parqueo = parqueados(reservar,true)
  const pool = reservar(50)
  assert.equal(pool.length,50)
  assert.ok(pool.every(q=>q.pool && !q.obj.visible))
  assert.equal(cars.at(-1),fijo)
  assert.equal(cars[0].num,'KRY 416')

  const celdas = new Set()
  async function cargar(x,z) {
    const i = Math.floor((x+128)/256), j = Math.floor((z+243)/256)
    for (const id of celdas) espacio.retirar(id)
    celdas.clear()
    const datos = []
    for(let u=i-1;u<=i+1;u++) for(let v=j-1;v<=j+1;v++) {
      const id = `${u}_${v}`
      const [bin] = await Promise.all([readFile(new URL(`ciudad/${id}.bin`,base)).catch(e=>{
        if(e.code!=='ENOENT')throw e
        return readFile(new URL(`ciudad/norte/${id}.bin`,base))
      }),prepararSede(id)])
      const d = JSON.parse(gunzipSync(bin))
      for (const p of [...d[0].map(v=>v[3]),...d[1].map(v=>v[3]),...d[2].map(v=>v[1])]) {
        for (const q of p) { q[0]/=10; q[1]/=10 }
      }
      for (const p of d[3]) { p[0]/=10; p[1]/=10 }
      for (const p of d[5]||[]) { p[1]/=10; p[2]/=10 }
      espacio.registrar(id,d)
      celdas.add(id)
      datos.push(d)
    }
    return datos
  }

  if(evaluarCentro){
    const p={x:-330,z:-3100,a:1.15}, datos=await cargar(p.x,p.z)
    const {plazasUnicentro}=await importar('sedes')
    assert.ok(plazasUnicentro?.length)
    parqueo.actualizar(p,0,datos)
    const lote=pool.filter(q=>q.obj.visible&&plazasUnicentro.some(([x,z])=>Math.hypot(q.x-x,q.z-z)<.01))
    assert.ok(lote.length>=20,'Presencia de vehículos de catálogo en el lote')
    assert.ok(lote.every(q=>q.real))
    const fotos=lote.map(q=>[q.x,q.z,q.a])
    p.seat=lote[0]
    parqueo.actualizar(p,.5,datos)
    assert.deepEqual(lote.map(q=>[q.x,q.z,q.a]),fotos)
    console.log({carros:lote.length,modelos:new Set(lote.map(q=>q.real)).size})
    // Barrido de la cámara por el lote occidental con el catálogo móvil.
    // Una plaza que antes quedaba detrás de la cámara no es un alta nueva.
    const plazas=new Set(plazasUnicentro.map(([x,z])=>x+','+z))
    for(const velocidad of [5.25,17,100/3.6]){
      parqueo.limpiar()
      const vista={x:-378,z:-3100,a:Math.PI/2,v:velocidad,seat:velocidad>10?{}:null}
      let previo,altas=0,minimo=Infinity
      for(;vista.x< -130;vista.x+=velocidad*.2){
        parqueo.actualizar(vista,.2,datos)
        const actual=new Set()
        for(const q of pool){
          if(!q.obj.visible)continue
          const id=q.x+','+q.z
          if(!plazas.has(id))continue
          assert.ok(q.real)
          actual.add(id)
          const dx=q.x-vista.x,d=Math.hypot(dx,q.z-vista.z)
          if(previo&&!previo.has(id)&&dx>.65*d){
            altas++
            minimo=Math.min(minimo,d)
          }
        }
        previo=actual
      }
      assert.ok(altas>0&&minimo>=80,'Evitar montajes próximos frente al jugador')
      console.log({velocidad,altas,minimo})
    }
    parqueo.limpiar()
  }
  const cuentas = []
  for (const [nombre,x,z,minimo] of [
    ['Chicó',5,-140,15],['Parque de la 93',420,-140,15],['Museo',860,-160,10],
    ['Virrey',75,430,10],['Unilago',96,1536,15],['Andino',405,1103,15],
    ['Córdoba',-2510,-2380,6],['Quinta Camacho',466,2520,10],['Santa Ana',1100,-2230,8]
  ]) {
    const p={x,z,a:0}, datos=await cargar(x,z)
    parqueo.limpiar()
    parqueo.actualizar(p,0,datos)
    const puestos=pool.filter(q=>q.obj.visible)
    cuentas.push([nombre,puestos.length])
    assert.ok(puestos.length>=minimo,`${nombre} solo tiene ${puestos.length} carros nuevos`)
    for (const q of puestos) {
      assert.ok((q.x-x)**2+(q.z-z)**2<=126**2)
      assert.equal(invasionTM(q.x,q.z,1.1),false)
      assert.ok(espacio.calleCercana(q.x,q.z)[0]<=-.91)
    }
    const poses = puestos.map(q=>[q.x,q.z,q.a])
    parqueo.actualizar(p,.5,[...datos])
    assert.deepEqual(puestos.map(q=>[q.x,q.z,q.a]),poses)
  }

  const p={x:5,z:-140,a:-1.45}, datos=await cargar(p.x,p.z)
  parqueo.limpiar()
  parqueo.actualizar(p,0,datos)
  mostrarAutos(p,0)
  for (const lote of gfx.scene.children.filter(m=>m.isInstancedMesh)) {
    assert.ok(lote.count<=lote.instanceMatrix.count,'El pool cabe en los lotes de tráfico existentes')
  }
  const inicio=traffic.map(q=>q.t)
  function medir(segundos) {
    let movimiento=0
    for(let i=0;i<segundos*60;i++) {
      moveTraffic(1/60,p)
      movimiento+=traffic.filter(q=>q.marcha>.4).length
    }
    return movimiento
  }
  const conParqueo=medir(40)
  parqueo.limpiar()
  for (let i=0;i<traffic.length;i++) {traffic[i].t=inicio[i];traffic[i].marcha=0}
  moveTraffic(0,p)
  const sinParqueo=medir(40)
  assert.ok(conParqueo>=sinParqueo*.95,`Los carros parqueados frenan el tráfico ${conParqueo}/${sinParqueo}`)

  const exterior={x:1100,z:-2230,a:1.2}, sectores=await cargar(exterior.x,exterior.z)
  parqueo.actualizar(exterior,0,sectores)
  const bordillo=pool.filter(q=>q.obj.visible)
  let pasoEntreParqueados=0
  for(let i=0;i<12*30;i++) {
    transito.transito(exterior,1/30,sectores)
    for (const q of traffic) {
      if (!q.obj.visible || !q.exterior || Math.abs(q.nivel||0)>1.8) continue
      const u=Math.sin(q.a),v=Math.cos(q.a)
      for (const c of bordillo) {
        const dx=c.x-q.x,dz=c.z-q.z
        if (Math.abs(dx)>5 || Math.abs(dz)>5) continue
        const x=Math.abs(dx*v+dz*u),z=Math.abs(dx*u-dz*v)
        const paralelo=Math.abs(Math.cos(q.a-c.a)),giro=Math.abs(Math.sin(q.a-c.a))
        const solape=x<.90*(1+paralelo)+2.1*giro&&z<2.1*(1+paralelo)+.90*giro&&
          Math.abs(dx*Math.cos(c.a)+dz*Math.sin(c.a))<.90*(1+paralelo)+2.1*giro&&
          Math.abs(dx*Math.sin(c.a)-dz*Math.cos(c.a))<2.1*(1+paralelo)+.90*giro
        assert.equal(solape,false,'El tráfico exterior debe librar las carrocerías estacionadas')
        if (x>2.12 && x<2.82 && z<2 && paralelo>.96 && q.marcha>.8) pasoEntreParqueados++
      }
    }
  }
  assert.ok(pasoEntreParqueados>30,'El tráfico exterior debe pasar junto a los carros parqueados')
  transito.limpiarTransito()
  parqueo.limpiar()
  await cargar(p.x,p.z)

  parqueo.actualizar(p,0,datos)
  const elegido=pool.find(q=>q.obj.visible)
  p.seat=elegido
  elegido.desplazado=true
  const postura=[elegido.x,elegido.z,elegido.a]
  const destino={x:405,z:1103,a:0,seat:elegido}
  const lejanas=await cargar(destino.x,destino.z)
  parqueo.actualizar(destino,1,lejanas)
  assert.deepEqual([elegido.x,elegido.z,elegido.a],postura,'Conserva un carro ocupado fuera de la zona')
  destino.seat=null
  ubicarAuto(elegido,destino.x+9,destino.z+5,.2)
  parqueo.actualizar(destino,1,lejanas)
  assert.deepEqual([elegido.x,elegido.z,elegido.a],[destino.x+9,destino.z+5,.2])
  transito.limpiarTransito()
  parqueo.limpiar()

  // La ambulancia del hospital: si su puesto estaba tapado cuando se agotó la reserva,
  // la recibe al despejarse, y el carro que la prestó vuelve a ser el que era.
  await (await importar('autosReales')).prepararAutos()
  for(const q of pool)q.real??='twingo'
  const {parqueaderos:urgencias}=await importar('urgencias'),puesto=urgencias[0].cupos[0]
  const visita={x:puesto.x-3,z:puesto.z+46,a:0},cuadras=await cargar(visita.x,visita.z),estorbo=cars[0]
  const ambulancias=()=>pool.filter(q=>q.obj.visible&&q.real==='ambulancia')
  ubicarAuto(estorbo,puesto.x,puesto.z,puesto.a);estorbo.obj.visible=true
  parqueo.actualizar(visita,0,cuadras)
  assert.equal(ambulancias().length,0)
  assert.ok(pool.every(q=>q.obj.visible),'La calle debe agotar la reserva')
  ubicarAuto(estorbo,puesto.x+500,puesto.z,puesto.a)
  parqueo.actualizar(visita,.5,cuadras)
  assert.equal(ambulancias().length,1,'La ambulancia debe recibir su puesto al despejarse')
  assert.ok(Math.hypot(puesto.auto.x-puesto.x,puesto.auto.z-puesto.z)<.01&&puesto.auto.num===puesto.placa)
  const quietos=pool.map(q=>q.x+','+q.z)
  for(let i=0;i<5;i++)parqueo.actualizar(visita,.5,cuadras)
  assert.deepEqual(pool.map(q=>q.x+','+q.z),quietos,'Una vez puesta, no se mueve nada más')
  const otra={x:405,z:1103,a:0};parqueo.limpiar()
  parqueo.actualizar(otra,.5,await cargar(otra.x,otra.z))
  assert.equal(ambulancias().length,0,'Lejos del hospital no quedan ambulancias en la calle')
  parqueo.limpiar()
  assert.ok(pool.every(q=>!q.obj.visible && q.salud===100))
  console.log(Object.fromEntries(cuentas),{conParqueo,sinParqueo,pasoEntreParqueados})
} finally {
  await rm(tmp,{recursive:true,force:true})
}
