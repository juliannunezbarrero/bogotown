import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {preparar} from './prueba_carga.mjs'
import {tr,idioma} from '../dist/idioma.js'

// Aislar el estado del almacenamiento y del inventario real del jugador.
const cargar=(nombre,deps,api)=>{
 const js=readFileSync(new URL('../dist/'+nombre+'.js',import.meta.url),'utf8')
  .replace("import('./casaInterior.js')",`import('${new URL('../dist/casaInterior.js',import.meta.url).href}')`)
  .replace(/^import .*$/gm,'').replace(/^export /gm,'')
 deps={tr,idioma,...deps}
 return new Function(...Object.keys(deps),js+';return {'+api+'}')(...Object.values(deps))
}
const datos=new Map(),localStorage={getItem:k=>datos.get(k),setItem:(k,v)=>datos.set(k,v)}
const arsenal={alCambiar(){},plata:120000,pagar(n){this.plata-=n;return true}}
const persona='hombre20'
const ropa=()=>cargar('ropero',{arsenal,localStorage,PERSONA:persona,pesos:String},'ropero,PINTAS,TIENDAS')
datos.set('bogotown.ropero','{"pintas":42,"puesta":"obrero01"}')
const prendas=ropa()
assert.equal(prendas.ropero.puesta,persona)
assert.equal(prendas.ropero.comprar('obrero01'),null)
assert.ok(prendas.ropero.comprar('obrero01'))
assert.equal(arsenal.plata,0)
assert.equal(ropa().ropero.puesta,'obrero01')

const document={createElement:()=>({addEventListener(){}}),head:{appendChild(){}},body:{appendChild(){}}}
const ubicarAuto=(c,x,z,a)=>Object.assign(c,{x,z,a})
const {casas,cupo,CASAS}=cargar('casas',{...prendas,localStorage,arsenal,document,ubicarAuto,
 cars:[],perfilesCarro:[['Swift',0,0,0,0,0,'swift']]},'casas,cupo,CASAS')
const casa=CASAS.find(c=>c.id==='chico'),p=cupo(casa,2)
const carro=()=>({...p,real:'swift',perfilGeometria:0,salud:63,obj:{visible:true},
 pintura:{color:{getHex:()=>0x112233,setHex(n){assert.equal(n,0x112233)}}}})
const crear=()=>casas({p,hud:{appendChild(){}},say(){},gente:{crear:q=>q},
 parqueo:{prestar(q){assert.equal(q.modelo,'swift');return {...carro(),salud:100}}}})
datos.set('bogotown.casas','{"propias":true,"garajes":1}')
assert.equal(crear().tiene,false)
datos.set('bogotown.casas','{"propias":["chico"]}')
const casa1=crear(),original=carro()
casa1.estacionar({...original,avion:true})
assert.equal(casa1.vivos.size,0)
casa1.estacionar(original)
assert.equal(casa1.estado().garajes.chico[2],original.garaje)
const casa2=crear()
casa2.actualizar(1)
const [c]=casa2.vivos.values()
assert.equal(c.salud,63)
assert.equal(c.real,'swift')
p.seat=c;c.x+=24
casa2.actualizar(1)
assert.equal(c.garaje,null)
p.seat=null
c.x-=24
casa2.actualizar(1)
assert.equal(casa2.vivos.size,0)
assert.equal(crear().estado().garajes.chico[2],null)
console.log('Ropa, persistencia, modelo, daños y liberación de cupos correctos.')

// Un reinicio durante el fundido no debe terminar la entrada ni cambiar la casa guardada.
datos.set('bogotown.casas','{"propias":["niza","chico"],"ultima":"chico"}')
const porteros=[],esperas=[]
const pruebas=cargar('casas',{...prendas,localStorage,arsenal,ubicarAuto,cars:[],perfilesCarro:[],
 document:{...document,createElement:()=>({style:{},addEventListener(){}})},
 setTimeout:f=>esperas.push(f)},'casas')
const hogar=pruebas.casas({p,hud:{appendChild(){}},gente:{crear(q){porteros.push(q);return q},soltar(){}},
 mundo:{puede:()=>null},say(){}})
porteros.find(q=>q.casa.id==='niza').alHablar()
assert.equal(hogar.ocupado,true)
assert.equal(hogar.usar(),true)
hogar.cancelar()
for(const terminar of esperas)terminar()
await new Promise(resolve=>setImmediate(resolve))
assert.equal(hogar.estado().ultima,'chico')
assert.equal(hogar.adentro,false)
assert.equal(hogar.ocupado,false)
assert.equal(hogar.usar(),false)
console.log('El reinicio cancela la entrada sin cambiar la partida.')

// Una visita por enlace puede recorrer la casa sin adquirirla ni mudarse.
const entorno=await preparar()
try{
 const {T,scene,mats}=entorno
 const guardada='{"propias":["chico"],"ultima":"chico"}'
 datos.set('bogotown.casas',guardada)
 const {casas:crearVisita,puertaVisita}=cargar('casas',{...prendas,localStorage,arsenal,ubicarAuto,cars:[],perfilesCarro:[],
  document:{...document,createElement:()=>({style:{},addEventListener(){}})}},'casas,puertaVisita')
 assert.equal(puertaVisita('chico'),null)
 assert.equal(puertaVisita('desconocida'),null)
 const p=puertaVisita('niza'),piso={alojar(r){this.alojado=r},instalar(){this.alojar(null)}}
 const visita=crearVisita({p,hud:{appendChild(){}},gente:{crear:q=>q,soltar(){}},say(){},
  curar(){assert.fail('Un visitante no puede descansar')},
  mundo:{T,mats,scene,piso,altura:()=>0,jugador:{reiniciar(){},retratar(){}}}})
 await visita.visitar('niza')
 assert.ok(visita.adentro&&piso.alojado)
 const {niza}=await import('../dist/interiorNiza.js')
 for(const id of ['cama','llaves','puerta']){
  const punto=niza.usos.find(u=>u.id===id)
  Object.assign(p,{x:niza.sitio.x+punto.u,z:niza.sitio.z+punto.v})
  if(id!=='puerta')assert.equal(visita.etiqueta(),'Solo para propietarios')
  assert.ok(visita.usar())
  if(id!=='puerta')assert.equal(visita.ocupado,false)
 }
 await new Promise(r=>setTimeout(r,450))
 assert.equal(visita.adentro,false)
 assert.deepEqual([p.x,p.z],[puertaVisita('niza').x,puertaVisita('niza').z])
 assert.equal(datos.get('bogotown.casas'),guardada)
 assert.equal(arsenal.plata,0)
 console.log('Visita de Niza sin compra, curación ni cambio de casa correcta.')
}finally{await entorno.limpiar()}
