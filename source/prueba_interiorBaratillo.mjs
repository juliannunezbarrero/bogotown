// node source/prueba_interiorBaratillo.mjs
// El Baratillo por dentro: malla, colisiones, usos, compra, salida al mismo
// andén, viaje en plena visita y compra afuera cuando no se puede entrar.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {preparar} from './prueba_carga.mjs'
import {interiorCasa} from '../dist/casaInterior.js'
import ingles from '../dist/ingles.js'
import {visita,atender,volverAlAnden} from '../dist/visita.js'
import {tr} from '../dist/idioma.js'

// Sin navegador, las láminas de casasPopulares.js se simulan.
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {T,mats,scene,construirSector,cargar:cargarModulo,limpiar}=await preparar()
const espera=ms=>new Promise(r=>setTimeout(r,ms))
try{
 const camera=new T.PerspectiveCamera(),altura=()=>8
 const p={x:112,z:1525,a:1,seat:null},piso={alojar(r){this.alojado=r},instalar(){this.alojar(null)}}
 let retrato=null,vestida=null
 const jugador={reiniciar(){},retratar(f){retrato=f}}
 const mundo={T,mats,scene,camera,altura,piso,jugador}

 // --- El local ---
 const casa=interiorCasa({...mundo,p}),c=await casa.cargar('baratillo'),{plano,g}=c
 let triangulos=0
 for(const m of g.children){
  triangulos+=m.geometry.index.count/3
  for(const a of Object.values(m.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
 }
 assert.ok(triangulos<20000,`${triangulos} triángulos`)
 casa.entrar(c)
 const {x,z}=g.position,choca=(u,v)=>piso.alojado.choca(x+u,z+v,.3)
 assert.equal(choca(plano.entrada.u,plano.entrada.v),false)
 for(const [u,v] of [[0,4],[1.9,1.8],[5,.4],[5.3,3.2],[5.5,6.1],[1,5.5],[7.9,1],[7.9,5.5],[8.3,3.2]])assert.ok(choca(u,v),`atraviesa ${u},${v}`)
 assert.equal(choca(plano.retrato.u,plano.retrato.v),false)
 // Desde la entrada se llega a pie a todos los usos.
 const paso=.1,clave=(i,j)=>i+'_'+j,vistos=new Set(),cola=[[plano.entrada.u,plano.entrada.v].map(n=>Math.round(n/paso))]
 while(cola.length){
  const [i,j]=cola.pop()
  if(vistos.has(clave(i,j))||choca(i*paso,j*paso))continue
  vistos.add(clave(i,j));cola.push([i+1,j],[i-1,j],[i,j+1],[i,j-1])
 }
 for(const q of plano.usos){
  assert.ok(vistos.has(clave(Math.round(q.u/paso),Math.round(q.v/paso))),'sin paso: '+q.id)
  Object.assign(p,{x:x+q.u,z:z+q.v})
  assert.equal(casa.cercano().id,q.id)
  assert.ok(ingles[q.etiqueta],'sin traducir: '+q.etiqueta)
 }
 casa.salir(112,1525,1)
 // Ningún edificio de las celdas vecinas llega a la altura del local.
 let cima=-Infinity
 const {altura:relieve}=await cargarModulo('relieve'),suelo=relieve(x+plano.ancho/2,z+plano.fondo/2),punto=new T.Vector3()
 for(const id of ['0_6','0_7']){
  const sector=await construirSector(id,2);sector.updateMatrixWorld(true)
  sector.traverse(o=>{
   if(!o.isMesh||o.isInstancedMesh)return
   const q=o.geometry.attributes.position
   for(let i=0;i<q.count;i++){punto.fromBufferAttribute(q,i).applyMatrix4(o.matrixWorld);if(Math.abs(punto.x-x-4)<20&&Math.abs(punto.z-z-3)<20)cima=Math.max(cima,punto.y-suelo)}
  })
 }
 assert.ok(Number.isFinite(cima),'no hay edificios que comparar')
 console.log(`${Math.round(triangulos)} triángulos en ${g.children.length} mallas · cima vecina ${cima.toFixed(1)} m`)
 assert.ok(cima<plano.sitio.sobre-3,`un edificio llega a ${cima}`)

 // --- La visita, con la ropa real y un arsenal de prueba ---
 const cargar=(nombre,deps,api)=>{
  const js=readFileSync(new URL(`../dist/${nombre}.js`,import.meta.url),'utf8')
   .replace(/^import .*$/gm,'').replace(/^export /gm,'')
  return new Function(...Object.keys(deps),js+';return {'+api+'}')(...Object.values(deps))
 }
 const arsenal={alCambiar(){},plata:20000,pagar(n){this.plata-=n;return true}},pesos=String
 const prendas=cargar('ropero',{arsenal,pesos,PERSONA:'hombre20',localStorage:{getItem:()=>null,setItem(){}}},'ropero,PINTAS,TIENDAS,pinta,personaDe')
 const boton=()=>({dataset:{}}),paneles=[]
 const document={getElementById:()=>null,head:{appendChild(){}},createElement(){
  const o={addEventListener(){},appendChild(){},hidden:false,botones:[],
   querySelector:()=>boton(),
   querySelectorAll(s){const k=s.slice(6,-1);return o.botones=[...String(o.innerHTML).matchAll(new RegExp(`data-${k}="(\\w+)"`,'g'))].map(m=>o[k+m[1]]={dataset:{[k]:m[1]}})}}
  paneles.push(o);return o
 }}
 const vendedores=[],gente={crear(q){const o={...q,g:new T.Group(),marca:{visible:true}};Object.defineProperty(o,'alHablar',{value:q.alHablar});o.g.position.set(q.x,8,q.z);vendedores.push(o);return o},abrir(d){this.abierto=d},soltar(){this.abierto=null}}
 let impedimento=null
 Object.assign(globalThis.document,{getElementById:()=>null})
 const {ropa}=cargar('ropa',{...prendas,visita,atender,volverAlAnden,arsenal,pesos,tr,document,doble:a=>a,glifo:a=>a,puntoMini(){}},'ropa')
 const tienda=ropa({hud:{appendChild(){}},say(){},gente,vestir:id=>vestida=id,p,mundo:{...mundo,puede:()=>impedimento}})
 const panel=paneles.at(-1),nubia=vendedores.find(q=>q.tienda.id==='unilago'),ir=id=>{const q=plano.usos.find(q=>q.id===id);Object.assign(p,{x:x+q.u,z:z+q.v})}
 const entrar=async()=>{Object.assign(p,{x:112,z:1525,a:1});nubia.alHablar();for(let i=0;i<200&&(!tienda.adentro||tienda.ocupado);i++)await espera(20);assert.ok(tienda.adentro)}
 assert.equal(tienda.usar(),false)
 await entrar()
 assert.equal(nubia.g.position.y,piso.alojado.y)
 assert.equal(piso.alojado.choca(nubia.g.position.x,nubia.g.position.z,.25),false)
 // Cada perchero muestra solo lo suyo; el espejo y la caja, todo.
 const cuantas={calle:4,dotaciones:2,caja:6,espejo:6}
 for(const [id,n] of Object.entries(cuantas)){
  ir(id);assert.ok(tienda.etiqueta());assert.ok(tienda.usar()&&tienda.ocupado)
  assert.equal(panel.innerHTML.match(/data-ver=/g).length,n,id)
  assert.equal(!!retrato,id==='espejo')
  tienda.actualizar(.1);assert.ok(tienda.ocupado,id+' se cierra solo')
  assert.ok(tienda.usar());assert.equal(tienda.ocupado,false);assert.equal(retrato,null)
 }
 // Probar no compra y al cerrar vuelve la pinta propia; comprar sí queda.
 ir('espejo');tienda.usar();panel.verobrero01.onclick()
 assert.equal(vestida,'hombre20+obrero01');tienda.usar();assert.equal(vestida,'hombre20');assert.equal(arsenal.plata,20000)
 ir('calle');tienda.usar();panel.pintaobrero01.onclick()
 assert.equal(arsenal.plata,4000);assert.equal(prendas.ropero.puesta,'obrero01')
 // Al alejarse se cierra.
 ir('puerta');tienda.actualizar(.1);assert.equal(tienda.ocupado,false)
 tienda.usar();await espera(500)
 assert.equal(tienda.adentro,false);assert.deepEqual([p.x,p.z],[112,1525]);assert.equal(piso.alojado,null)
 assert.deepEqual([nubia.g.position.x,nubia.g.position.z,nubia.cota],[nubia.x,nubia.z,null])
 // Un viaje saca al jugador con el panel del espejo abierto.
 await entrar();ir('espejo');tienda.usar();tienda.cancelar();piso.instalar();tienda.actualizar(.1)
 assert.equal(tienda.adentro||tienda.ocupado,false);assert.equal(retrato,null);assert.equal(nubia.cota,null);assert.ok(nubia.marca.visible)
 // Con la policía detrás, y en los almacenes sin interior, se atiende en el andén.
 impedimento='No';nubia.alHablar();assert.equal(tienda.adentro,false);assert.equal(panel.hidden,false);assert.ok(gente.abierto)
 gente.abierto.e();impedimento=null
 vendedores.find(q=>q.tienda.id==='andino').alHablar();assert.equal(tienda.adentro,false);assert.equal(panel.hidden,false)
 console.log('El Baratillo: recorrido, percheros, espejo, compra, salida y viaje correctos.')
}finally{await limpiar()}
