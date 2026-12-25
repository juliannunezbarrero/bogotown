// Patio de Corabastos (source/casas/patio_mercado.py): camiones contra el muelle, bahías pintadas y
// arrumes de costales, cajas y canastillas. El asfalto lo pone ciudad.js y las naves, casasPlana.js.
import {patios} from './patioMercadoDatos.js'
import {cupo,registrarLote} from './cupos.js'
import {instanciarAutos} from './autosQuietos.js'
import {autoReal,prepararModeloAuto} from './autosReales.js'
import {arrume} from './casasCalle.js'
import {camiones as deLaPlaza,arrumes,bultos} from './plazasMercadoDatos.js'
// El asfalto de plazasMercado.js tapa el de la celda: a la cota vieja quedaban las llantas y las rayas enterradas.
const PISO=.2,colores=[0xe9e9e6,0xe9e9e6,0xd9dadb,0x27405f,0x8e1f1f,0x3f6b4c,0xc9a23a,0xa5a9ac]
// Los dos módulos ponen camiones en los mismos muelles: donde ya hay uno, no va el otro.
const encimado=(x,z)=>deLaPlaza.some(c=>Math.hypot(c[0]-x,c[1]-z)<3)
const tapada=([x,z])=>[...arrumes,...bultos].some(c=>Math.hypot(c[0]-x,c[1]-z)<1.6)
const cuposDe={},pedidas=new Map()
export function prepararCelda(id){
 if(!pedidas.has(id))pedidas.set(id,(async()=>{
  const l=patios[id].camiones.filter(([x,z])=>!encimado(x,z))
  if(!cuposDe[id]){
   cuposDe[id]=l.map(([x,z,a,modelo],i)=>cupo(x,z,a,{modelo,color:colores[Math.abs(Math.floor(x*7+z*3))%colores.length]}))
   if(l.length)registrarLote({id:'mercado.'+id,suelo:PISO,cupos:cuposDe[id]})
  }
  await Promise.all([...new Set(l.map(e=>e[3]))].map(prepararModeloAuto))
 })().catch(e=>{pedidas.delete(id);console.warn(e)}))
 return pedidas.get(id)
}
// Polígonos de asfalto para el piso base de la celda, en el formato de las zonas de ciudad.js.
export const patioAsfalto=id=>patios[id]?.suelo.map(p=>[5,p,'asfalto'])
export function* dibujar(b,t,n,d,altura,T,mats){
 const p=patios[t.id];if(!p||!n)return
 if(n===2){
  const c=new T.Color('#c9a94e'),g=.06
  for(const [x,z,X,Z] of p.rayas){
   const L=Math.hypot(X-x,Z-z),u=(X-x)/L*g,v=(Z-z)/L*g
   let q=[[x-v,PISO+.022,z+u],[X-v,PISO+.022,Z+u],[X+v,PISO+.022,Z-u],[x+v,PISO+.022,z-u]];b.face('solid',q,c)
  }
  yield
  let k=0;if(mats['carpinteria-calle'])for(const e of p.pilas.filter(e=>!tapada(e))){arrume(b,e,PISO,altura,T,mats);if(++k%12===0)yield}
 }
 const autos=[];for(const q of cuposDe[t.id]??[])if(q.ocupado&&autoReal(q.modelo,false))autos.push([q.x,q.z,q.a,PISO,q.modelo,q.color,0,q])
 if(autos.length)yield* instanciarAutos(b,T,mats,altura,autos,n,null,'Patio del mercado')
}
