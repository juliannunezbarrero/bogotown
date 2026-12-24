// El jugador entra por una puerta abierta, viaja y baja en otra estación.
import assert from 'node:assert/strict'
import {viajeTM} from '../dist/viajeTM.js'
import {PISO_BUS} from '../dist/interiorArticulado.js'
const altura=(x,z)=>.01*x-.02*z,{sin,cos,hypot,PI}=Math
const grupo={visible:true,position:{y:0},rotation:{x:0}}
const q={x:40,z:-25,a:.7,b:.7,p:5,apertura:1,indice:1,modelo:{grupo},r:{destino:'Portal Norte',ruta:'B10',paradas:[{nombre:'Uno'},{nombre:'Dos'}]}}
const asentar=()=>grupo.position.y=altura(q.x,q.z)+.188
asentar()
const v=viajeTM(),p={x:0,z:0,a:.7+PI/2,seat:null}
const ir=(cuerpo,x,z)=>[p.x,p.z]=v.mundo(q,cuerpo,x,z)
for(const estado of [{modelo:null},{modelo:{grupo:{visible:false}}},{tomado:true},{disponible:false},{salud:0}]){
 const bus={...q,...estado}
 ir(0,-1.25,-4.35)
 assert.equal(v.libre(p.x,p.z,.29,[bus],1.26),null)
 v.revisar(p,[bus],1.26,()=>false)
 assert.equal(v.bus,null,'No subir a un articulado invisible o fuera de servicio')
}
// El borde del andén queda a 15 cm del costado: en la rendija ya se está a bordo.
const anden=(x,z)=>{const [u]=v.local(q,0,x,z);return u<-1.44}
// Del andén (2 m a la izquierda) hacia adentro por la segunda puerta.
const paso=(cuerpo,x,z,r=.29)=>{const [X,Z]=v.mundo(q,cuerpo,x,z),l=v.libre(X,Z,r,[q],1.26);if(l===0){p.x=X;p.z=Z;return v.revisar(p,[q],1.26,anden)}return l}
for(let x=-2;x<-.5;x+=.05){assert.notEqual(paso(0,x,-4.35),1,'Cruza el vano en x='+x);assert.ok(v.bus||x<-1.44,'Sin caer en la rendija, x='+x)}
assert.equal(v.bus,q);assert.ok(Math.abs(v.nivel(altura,p.x,p.z)+altura(p.x,p.z)-grupo.position.y-PISO_BUS)<1e-9)
// Puertas cerradas: no se sale. En marcha y en curva, el jugador va con el bus.
q.p=0;q.apertura=0
assert.equal(v.libre(...v.mundo(q,0,-1.6,-4.35),.29,[q],1.26),1,'La puerta cerrada no deja bajar')
v.arrastrar([])
const partida=[p.x,p.z],antes=v.local(q,0,p.x,p.z);let rumbo=p.a
for(let i=0;i<200;i++){q.a+=.004;q.b+=.0035;q.x+=.2*sin(q.a);q.z-=.2*cos(q.a);asentar();v.llevar(p)}
const luego=v.local(q,0,p.x,p.z)
assert.ok(hypot(antes[0]-luego[0],antes[1]-luego[1])<1e-6,'Quieto respecto al bus')
assert.ok(Math.abs(p.a-rumbo-.8)<1e-6,'La vista gira con el bus')
// Lo que avanzó el bus no cuenta como pasos: si no, el personaje va trotando.
const llevado=v.arrastrar([])
assert.ok(hypot(p.x-partida[0],p.z-partida[1])>30)
assert.ok(hypot(p.x-partida[0]-llevado[0],p.z-partida[1]-llevado[1])<1e-6&&Math.abs(llevado[2]-.8)<1e-6,'Arrastre completo')
assert.deepEqual(v.arrastrar([]),[0,0,0],'El arrastre se entrega una sola vez')
// La cámara pasa sobre las sillas, pero no sale de la carrocería.
for(const [x,z,r] of [[.95,-3,0],[-.9,-5.5,0],[0,3,0],[0,6,0],[1.3,-3,1],[-1.3,-3,1],[0,-9.2,1],[0,7.2,1]])
 assert.equal(v.camara(...v.mundo(q,z<0?0:1,x,z),.1),r,`Cámara en ${x}, ${z}`)
assert.ok(v.altoSalon>1.64&&PISO_BUS+v.altoSalon<3,'La cámara cabe bajo el techo')
// Manejar solo se ofrece junto al conductor.
for(const [z,r] of [[-4.35,false],[-6.69,false],[-7.6,false],[-8.6,true]]){ir(0,0,z);v.revisar(p,[q],1.26,()=>false);assert.equal(v.enCabina(),r,'Cabina en '+z)}
ir(0,0,-4.35);v.revisar(p,[q],1.26,()=>false)
// Por el pasillo hasta el cuerpo trasero, a través del fuelle doblado.
let bloqueado=0
for(let z=-3.4;z<3;z+=.05){let ok=false;for(const x of [0,.1,-.1,.2,-.2,-.3])if(paso(z<0?0:1,x,z)!==1){ok=true;break}if(!ok)bloqueado++}
assert.ok(bloqueado<3,'Pasillo continuo por el fuelle: '+bloqueado)
// Otra estación: abre y se baja por la puerta trasera.
q.p=5;q.apertura=1;q.indice=2
let bajo=false
for(let x=-.6;x>-1.9;x-=.05)if(paso(1,x,2.98)===true){bajo=true;break}
assert.ok(bajo&&v.bus===null,'Baja al andén')
console.log('viaje: subir, viajar, cruzar el fuelle y bajar')
