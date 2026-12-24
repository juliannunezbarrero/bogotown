// Al caminar no se traspasan personas en espera ni se queda atrapado
// el jugador al aparecer una figura o al pasar por un piso distinto.
import assert from 'node:assert/strict'
import {pasajerosTM} from '../dist/pasajerosTM.js'
import {estacionesTM} from '../dist/pisoTM.js'
const e=estacionesTM.find(q=>q.abierta&&!q.portal)
let visible=true
const figuras={claves:['a','b','c','d','e','f'],modelos:[],CERCA:4,MEDIA:14,completo:true,ocultar(){},dibujar(l,n,nc){return visible?nc:0}}
const g=pasajerosTM(null,null,()=>0,{figuras,movil:false,semilla:13})
const p={x:e.x,z:e.z,a:0},tick=()=>g.actualizar(p,1/30,[],.5)
for(let i=0;i<18;i++)tick()
const st=g.activas.find(s=>s.e===e),q=st.gente.find(a=>a.lugar&&a.v===0&&a.alfa>.8)
assert.ok(q,'Hay una persona esperando')
p.x=q.x+.3;p.z=q.z;tick()
assert.ok(g.bloqueo(q.x,q.z,.24,q.y))
assert.ok(!g.bloqueo(q.x,q.z,.24,q.y+4))
p.x=q.x;p.z=q.z;tick()
assert.ok(!g.bloqueo(q.x+.03,q.z,.24,q.y),'Se puede retroceder')
p.x=q.x+.3;visible=false;tick()
assert.ok(!g.bloqueo(q.x,q.z,.24,q.y),'Sin muros invisibles al cargar las figuras')
console.log('Andén, retroceso y figuras visibles OK')
