// El bus que termina en un portal es el mismo que sale de vuelta. Parado en su última parada ya muestra la ruta que
// sigue: con el letrero de llegada parecía que del Portal Sur no salía ninguna hacia el norte.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {fabricaBus} from '../dist/articulado.js'
import {flotaTM} from '../dist/flotaTM.js'
import {servicio} from '../dist/marchaTM.js'
import {guionTM} from '../dist/sonidosTM.js'
import {claveRuta} from '../dist/avisosTM.js'
import {viajeTM} from '../dist/viajeTM.js'
import {tablero} from '../dist/rotulosArticulado.js'

const obj=()=>({visible:false,parent:null,removeFromParent(){},position:{set(){}},rotation:{set(){}}})
let mallas=0
const F=flotaTM({add(){}},(n,visto)=>{mallas++;const m={grupo:obj(),visto,animar(){},interior(){},rotular(t){m.visto=t}};return m},()=>0,()=>0)

// 1. Lo que se lee desde el andén, con las puertas abiertas, en los portales donde la vuelta no tiene parada propia
// y en el de Usme, donde sale de otra plataforma.
const resumen={}
for(const [id,salen] of [[7000,['4 Héroes','B12 Portal Norte','K53 Portal Eldorado','S45 San Mateo']],
 [4000,['6 Calle 72','H20 Portal Usme']],[5000,['5 Avenida Jiménez','A60 Calle 72','B28 Portal Norte','J23 Las Aguas']],[8000,['3 Corferias']],
 [9000,['B72 Toberín','M83 Museo Nacional','C17 Portal Suba','D20 Portal 80','B75 Portal Norte']]]){
 const salida=F.red.find(r=>`${r.ruta} ${r.destino}`===salen.at(-1)),ultima=(salida.paradas[0].id===id?salida:salida.anterior).paradas.at(salida.paradas[0].id===id?0:-1)
 const p={x:ultima.x+4,z:ultima.z,nivel:3},vistos=new Set(),llegan=new Set();let s=0
 for(;s<15*60*5&&!salen.every(r=>vistos.has(r));s++){
  F.actualizar(p,1/15,[])
  for(const {estacion,abierta,bus} of F.detenidos)if(estacion===id&&abierta&&bus.modelo)vistos.add(bus.modelo.visto)
  for(const q of F.vehiculos)if(q.modelo&&q.p<=0&&q.r.paradas[q.indice]?.id===id)llegan.add(q.modelo.visto)
 }
 const faltan=salen.filter(r=>!vistos.has(r))
 assert.ok(!faltan.length,`${ultima.nombre}: en cinco minutos no sale ${faltan.join(', ')}; se leyó ${[...vistos].join(', ')}`)
 if(id===7000)for(const r of ['4 Portal Sur','G12 Portal Sur','G53 Portal Sur','G45 Portal Sur'])assert.ok(llegan.has(r),'Llega con otro letrero: '+r)
 // Las mallas de los buses que se van sirven para los que llegan, con cualquier letrero.
 assert.ok(mallas<30,`${mallas} mallas de bus`)
 resumen[ultima.nombre]=Math.round(s/15)+' s'
}

// 2. A bordo: el tablero y la voz anuncian la ruta que sigue, y las paradas que vienen.
{
 const r=F.red.find(r=>r.ruta==='G12'),grupo={visible:true,position:{y:0},rotation:{x:0}}
 const q={r,indice:r.paradas.length,d:r.paradas.at(-1).d,x:0,z:0,a:0,b:0,p:10,apertura:1,v:0,modelo:{grupo}},v=viajeTM()
 assert.equal(servicio({r,indice:r.paradas.length-1}),r);assert.equal(servicio(q).ruta,'B12')
 v.revisar({x:-1.25,z:-4.35},[q],1.26,()=>false)
 assert.equal(v.bus,q)
 const h=v.itinerario()
 assert.deepEqual([h.ruta,h.destino,...h.paradas.slice(0,2)],['B12','Portal Norte','Portal Sur',r.siguiente.paradas[0].nombre])
 assert.equal(v.itinerario(),h,'La misma hoja mientras no cambie la parada')
 assert.equal(v.letrero(),'B12 · Portal Norte · Portal Sur')
 const g=guionTM(()=>.9);g(q,0,false)
 assert.deepEqual(g(q,2,false),[[claveRuta('B12','Portal Norte')]])
 q.p=0
 assert.deepEqual(v.itinerario().paradas,r.siguiente.paradas.slice(0,4).map(s=>s.nombre))
 assert.equal(v.itinerario().faltan,r.siguiente.paradas.length)
}

// 3. El cambio reescribe el tablero de la malla que ya existe: mismas mallas y mismo número de bus.
{
 const crear=fabricaBus(T),m=crear(6012,'G12 Portal Sur'),placa=m.grupo.children[1],{geometry}=placa,uv=geometry.attributes.uv,antes=[...uv.array]
 m.rotular('B12 Portal Norte')
 assert.equal(placa.geometry,geometry)
 // Queda igual a un bus que sale de fábrica con ese letrero; el tablero curvo del frente también.
 const nuevo=crear(6012,'B12 Portal Norte').grupo.children[1].geometry.attributes.uv,[a,b,c,d]=tablero('B12 Portal Norte')
 const cerca=(p,q)=>p.length===q.length&&p.every((v,i)=>Math.abs(v-q[i])<1e-6)
 assert.ok(cerca([...uv.array],[...nuevo.array]),'Se lee como el letrero nuevo')
 assert.ok(cerca([uv.getX(0),uv.getY(0),uv.getX(21),uv.getY(21)],[a,b,c,d]))
 const cambian=antes.findLastIndex((v,i)=>v!==uv.array[i])
 assert.ok(cambian>=0&&cambian<60,'El número no cambia')
}
console.log('Letreros de vuelta en',resumen)
