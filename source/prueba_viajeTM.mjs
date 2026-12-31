// El jugador entra por una puerta abierta, viaja de pie o sentado y baja en otra estación.
import assert from 'node:assert/strict'
import {viajeTM,ALCANCE_SILLA,TIEMPO_SILLA,FRENTE_SILLA,pisoFuelle,SUEÑO_DESDE,SUEÑO_LLENO} from '../dist/viajeTM.js'
import {PISO_BUS,ALTO_ASIENTO,sillasBus,libreBus} from '../dist/interiorArticulado.js'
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
// Sentarse: sólo con una silla libre a la mano. Sentado no camina ni baja, y va con el bus como la silla.
{
 ir(0,0,-1.35);assert.ok(libreBus(0,0,-1.35,.27));v.revisar(p,[q],1.26,anden)
 assert.equal(v.sillaCerca(),null,'En medio de la zona de pie no hay silla a la mano')
 assert.equal(v.sentar(),-1);assert.equal(v.sentado,null);assert.equal(v.levantar(),false)
 // Desde el pasillo, con la del pasillo ocupada, alcanza la de la ventana.
 ir(1,.1,4.95);v.revisar(p,[q],1.26,anden)
 {
  const pasillo=sillasBus.findIndex(t=>t.cuerpo===1&&t.x===.535&&t.z===4.95),ventana=sillasBus.find(t=>t.cuerpo===1&&t.x===.975&&t.z===4.95)
  assert.equal(v.sillaCerca(),sillasBus[pasillo]);assert.equal(v.sillaCerca(k=>k===pasillo),ventana)
 }
 ir(1,-.1,2);assert.ok(libreBus(1,-.1,2,.27));v.revisar(p,[q],1.26,anden)
 const pie=v.local(q,1,p.x,p.z),s=v.sillaCerca(),i=sillasBus.indexOf(s)
 assert.deepEqual([s.cuerpo,s.x,s.z],[1,.535,1.95],'La más cercana, del lado del pasillo')
 assert.equal(v.sentar(k=>k===i),sillasBus.findIndex(t=>t.cuerpo===1&&t.x===-.975&&t.z===1.95),'Ocupada la del pasillo, toma la siguiente')
 assert.equal(v.levantar(),true)
 for(let n=0;n<60;n++){v.revisar(p,[q],1.26,()=>false);v.llevar(p,1/30)}
 assert.ok(hypot(...v.local(q,1,p.x,p.z).map((n,j)=>n-pie[j]))<1e-6,'Vuelve a donde estaba de pie')
 assert.equal(v.sentar(()=>true),-1,'Con todas ocupadas se queda de pie')
 // No es un salto: da el paso hasta la silla y después baja, en menos de un segundo. Ese paso es suyo, no del bus.
 assert.equal(v.sentar(),i);v.arrastrar([])
 {
  let lejos=hypot(pie[0]-s.x,pie[1]-s.z),peso=0,cuadros=0,frente=false
  assert.equal(v.sentado.peso,0)
  for(;v.sentado.peso<1&&cuadros<90;cuadros++){
   v.llevar(p,1/30)
   const [x,z]=v.local(q,1,p.x,p.z),d=hypot(x-s.x,z-s.z)
   assert.ok(Math.abs(lejos-d)<.13&&v.sentado.peso>=peso,'Se acerca y baja de a poco')
   // Pasa por el frente de la silla, no por encima de la del lado.
   if(Math.abs(x-s.x)<.03&&!frente){frente=true;assert.ok(z<s.z-FRENTE_SILLA+.05,'Llega por el frente '+[x,z])}
   if(d>.4)assert.ok(v.sentado.peso<.3,'No baja antes de llegar frente a la silla')
   if(d>.05&&d<lejos)assert.ok(v.sentado.paso>0,'Da el paso')
   lejos=d;peso=v.sentado.peso
  }
  assert.ok(Math.abs(cuadros/30-TIEMPO_SILLA)<.07,'Sentarse toma '+cuadros/30+' s')
  assert.ok(hypot(...v.arrastrar([]))<1e-9,'El paso hasta la silla no cuenta como arrastre')
 }
 // Sentado siente el bus: al arrancar lo empuja contra el espaldar y al frenar hacia delante, según a dónde mire la silla.
 {
  const x0=q.x,z0=q.z,haciaDelante=cos(q.a-q.b-s.a)
  let vel=0
  const andar=(n,ac)=>{for(let k=0;k<n;k++){vel+=ac/30;q.x+=vel/30*sin(q.a);q.z-=vel/30*cos(q.a);asentar();v.llevar(p,1/30)}}
  andar(8,0);assert.ok(Math.abs(v.sentado.empuje)<.3&&Math.abs(v.sentado.costado)<.3,'Quieto no lo mece')
  andar(60,3);assert.ok(Math.abs(v.sentado.empuje-3*haciaDelante)<.4,'Arranca '+v.sentado.empuje)
  andar(60,-3);assert.ok(Math.abs(v.sentado.empuje+3*haciaDelante)<.4,'Frena '+v.sentado.empuje)
  assert.ok(Math.abs(v.sentado.mirar)<=.6)
  // En un viaje largo le coge el sueño y cabecea; intentar moverse lo espabila y vuelve a empezar.
  assert.equal(v.sentado.sueño,0)
  for(let k=0;k<30*(SUEÑO_DESDE+SUEÑO_LLENO);k++)v.llevar(p,1/30)
  assert.equal(v.sentado.sueño,1);assert.equal(v.sentado.celular,0);assert.equal(v.sentado.mirar,0)
  let hondo=0;for(let k=0;k<300;k++){v.llevar(p,1/30);hondo=Math.max(hondo,v.sentado.cabeceo)}
  assert.ok(hondo>.95&&hondo<=1)
  v.despertar();v.llevar(p,1/30);assert.equal(v.sentado.sueño,0);assert.equal(v.sentado.cabeceo,0)
  q.x=x0;q.z=z0;asentar();v.llevar(p);v.arrastrar([])
 }
 assert.ok(hypot(...v.local(q,1,p.x,p.z).map((n,k)=>n-[s.x,s.z][k]))<1e-9,'La cadera queda en la silla')
 assert.equal(v.sillaCerca(),null,'Sentado no se ofrece otra silla')
 assert.equal(v.sentado.silla,s);assert.equal(v.sentado.alto,ALTO_ASIENTO)
 for(const [x,z] of [[0,1.95],[.535,2.4],[-1.6,2.98]])assert.equal(v.libre(...v.mundo(q,1,x,z),.27,[q],1.26),1,'Sentado no da pasos')
 q.p=5;q.apertura=1
 assert.equal(v.revisar(p,[q],1.26,()=>true),false,'Sentado no se baja aunque abran las puertas')
 q.p=0;q.apertura=0
 for(let n=0;n<120;n++){q.a-=.003;q.b-=.003;q.x+=.2*sin(q.a);q.z-=.2*cos(q.a);asentar();v.llevar(p)}
 assert.ok(hypot(...v.local(q,1,p.x,p.z).map((n,k)=>n-[s.x,s.z][k]))<1e-6,'Va con el cuerpo trasero en la curva')
 assert.ok(Math.abs(v.sentado.a-(q.b+s.a))<1e-9,'El cuerpo mira hacia donde mira la silla')
 assert.equal(v.levantar(),true)
 for(let n=0;n<10;n++)v.llevar(p,1/30)
 assert.ok(v.sentado&&v.sentado.peso<1&&v.sentado.peso>0,'Mientras se levanta sigue en la silla')
 assert.equal(v.libre(...v.mundo(q,1,0,1.95),.27,[q],1.26),1);assert.equal(v.levantar(),true)
 // Cada cuadro el juego mira primero dónde va el jugador y después lo lleva con el bus: de pie queda fuera de la
 // silla, puede caminar y no vuelve a ella.
 const cuadro=()=>{v.revisar(p,[q],1.26,()=>false);v.llevar(p,1/30)}
 for(let n=0;n<60;n++)cuadro()
 assert.equal(v.sentado,null)
 const [x,z]=v.local(q,1,p.x,p.z)
 assert.equal(v.libre(p.x,p.z,.27,[q],1.26),0,'De pie no queda dentro de la silla')
 assert.ok(hypot(x-pie[0],z-pie[1])<1e-6&&libreBus(1,x,z,.27),'Se levanta donde estaba de pie')
 assert.equal(v.sentado,null);assert.equal(v.revisar(p,[q],1.26,anden),false);assert.equal(v.bus,q)
 // Desde cualquier silla hay dónde pararse, y a toda silla se llega desde algún punto libre.
 for(const [k,t] of sillasBus.entries()){
  let llega=false
  for(let x=-1.2;x<=1.2&&!llega;x+=.04)for(let z=t.z-1;z<=t.z+1;z+=.04)if(libreBus(t.cuerpo,x,z,.27)&&hypot(x-t.x,z-t.z)<ALCANCE_SILLA){
   ir(t.cuerpo,x,z);v.revisar(p,[q],1.26,anden)
   if(v.sentar(n=>n!==k)!==k)continue
   v.llevar(p,2);llega=true
   assert.ok(hypot(...v.local(q,t.cuerpo,p.x,p.z).map((n,j)=>n-[t.x,t.z][j]))<1e-9)
   assert.equal(v.levantar(),true,'Hay dónde pararse frente a la silla '+k);v.llevar(p,2);assert.equal(v.sentado,null)
   assert.ok(libreBus(t.cuerpo,...v.local(q,t.cuerpo,p.x,p.z),.27-1e-6));break
  }
  assert.ok(llega,'Se alcanza la silla '+k)
 }
 ir(1,0,2.95);v.revisar(p,[q],1.26,anden);v.arrastrar([])
}
// En el fuelle se sienta en el piso del plato, de espaldas al pasamanos y mirando al centro.
{
 ir(1,.1,.1);v.revisar(p,[q],1.26,()=>false)
 const s=v.sillaCerca();assert.deepEqual([s.x,s.z,s.alto],[.36,0,.1]);assert.ok(pisoFuelle.includes(s))
 assert.ok(v.sentar(()=>true)>=sillasBus.length,'No es una silla: no se le pregunta a los pasajeros')
 v.llevar(p,2)
 const [x,z]=v.local(q,1,p.x,p.z);assert.ok(hypot(x-.36,z)<1e-9)
 assert.equal(v.sentado.alto,.1);assert.ok(Math.abs(v.sentado.a-(q.b-Math.PI/2))<1e-9)
 assert.equal(v.levantar(),true);for(let n=0;n<60;n++){v.revisar(p,[q],1.26,()=>false);v.llevar(p,1/30)}
 assert.equal(v.sentado,null);assert.ok(hypot(...v.local(q,1,p.x,p.z).map((n,j)=>n-[.1,.1][j]))<1e-6)
}
// Otra estación: abre y se baja por la puerta trasera.
q.p=5;q.apertura=1;q.indice=2
let bajo=false
for(let x=-.6;x>-1.9;x-=.05)if(paso(1,x,2.98)===true){bajo=true;break}
assert.ok(bajo&&v.bus===null,'Baja al andén')
console.log('viaje: subir, viajar, cruzar el fuelle, sentarse y bajar')
