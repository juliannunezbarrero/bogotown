// El carro golpea a policías y matones: no los atraviesa ni se quedan adentro.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {test} from 'node:test'

const leer=async n=>(await readFile(new URL('../dist/'+n,import.meta.url),'utf8'))
 .replace(/^import .*$/gm,'').replace(/^export /gm,'')
const fuenteEnemigos=await leer('enemigos.js'),fuenteChoques=await leer('choques.js')
const {sin,cos,abs}=Math,dt=1/60

const {entradaCilindro}=await import('../dist/impactos.js')
function escena({muro=()=>false,vida=95,real=false}={}){
 globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>{},set:()=>true})})}
 class V{constructor(x=0,y=0,z=0){Object.assign(this,{x,y,z})}set(x,y,z){Object.assign(this,{x,y,z})}}
 class Cosa{constructor(){this.position=new V();this.scale=new V();this.material={map:{dispose(){}},dispose(){}}}}
 const T={LineBasicMaterial:Cosa,Vector3:V,Sprite:Cosa,SpriteMaterial:Cosa,CanvasTexture:Cosa}
 const carro={x:0,z:0,a:0,nivel:0,obj:{scale:{x:1,z:1}}}
 const p={x:0,z:0,a:0,v:0,nivel:0,seat:carro}
 const tocaAuto=(q,x,z,r)=>{
  const dx=x-q.x,dz=z-q.z,u=cos(q.a),v=sin(q.a)
  return abs(dx*u+dz*v)<.98+r&&abs(dx*v-dz*u)<2.24+r
 }
 const blocked=(x,z,r,menos,carros)=>muro(x,z,r,carros)||!!carros&&menos!==carro&&tocaAuto(carro,x,z,r)?1:0
 const golpes=[]
 const deps={entradaCilindro:real?entradaCilindro:()=>2,protagonista:()=>({raiz:{position:new V(),rotation:{}},actualizar(){}}),PERSONA:'',ARMAS:[0,1,2].map(id=>({id,cadencia:1})),
  tr:t=>t,blocked,tocaAuto,sueloDePie:()=>0,personajes:[]}
 const crear=new Function(...Object.keys(deps),fuenteEnemigos+';return enemigos')(...Object.values(deps))
 const malos=crear({T,scene:{add(){},remove(){}},p,altura:()=>0,salud:{muerto:false,dañar(){}},alGolpear:(e,muerto)=>golpes.push(muerto)})
 const e=malos.crear({nombre:'Policía',persona:'policia01',x:0,z:-8,vida})
 e.policia=true;e.dispara=()=>false;malos.activar(e,true)
 p.movilidad={armados:malos.lista,peatones:[],registrarCaida(){throw Error('no es peatón de la calle')}}
 const ubicarAuto=(q,x,z,a)=>Object.assign(q,{x,z,a})
 const {conducir}=new Function('cars','traffic','ubicarAuto','bloqueo','chocaPilar','const cierre={},chocaCuerpo=()=>false;'+fuenteChoques+';return {conducir}')([carro],[],ubicarAuto,()=>0,()=>false)
 function andar(n,v){
  if(v!==undefined)p.v=v
  for(let i=0;i<n;i++){
   const x=p.x+sin(p.a)*p.v*dt,z=p.z-cos(p.a)*p.v*dt
   if(p.v&&!conducir(p,x,z,p.a,null,dt)){p.x=x;p.z=z;ubicarAuto(carro,x,z,p.a)}
   malos.actualizar(dt)
  }
 }
 return {p,e,carro,malos,golpes,andar,adentro:()=>tocaAuto(carro,e.x,e.z,0)}
}

test('a velocidad de calle cae, pierde vida, se levanta y sigue',()=>{
 const {p,e,golpes,andar,malos}=escena()
 const z=e.z
 andar(60,7)
 assert.ok(e.tumbo,'cae');assert.ok(e.vida>0&&e.vida<95)
 assert.deepEqual(golpes,[false],'un solo golpe')
 assert.ok(e.z<z-.5,'el carro lo lanza hacia adelante')
 assert.equal(p.golpeUrbano.armado,true);assert.ok(p.impacto>2.3,'suena')
 p.v=0;p.x=30;p.seat.x=30
 andar(260)
 assert.equal(e.tumbo,null,'se levanta');assert.ok(malos.vivo(e))
})
test('a toda velocidad queda fuera de combate una sola vez',()=>{
 const {e,golpes,andar}=escena()
 andar(60,16)
 assert.equal(e.vida,0);assert.deepEqual(golpes,[true]);assert.ok(e.tumbo)
 andar(300,0)
 assert.ok(e.tumbo,'no se levanta')
})
test('despacio lo aparta sin herirlo ni atravesarlo',()=>{
 const {e,golpes,andar,adentro}=escena()
 for(let i=0;i<420;i++){andar(1,1.5);assert.ok(!adentro(),'cuadro '+i)}
 assert.equal(e.vida,95);assert.deepEqual(golpes,[]);assert.equal(e.tumbo,null)
})
test('quien aparece dentro del carro sale por un lado libre',()=>{
 const {e,andar,adentro}=escena({muro:x=>x>1.2})
 e.x=.5;e.z=.3
 andar(2)
 assert.ok(!adentro());assert.ok(e.x<0,'el otro lado tiene muro')
})
test('contra un muro no queda metido ni tendido para siempre',()=>{
 for(const z of [-8.6,-9.1,-9.4,-10,-11]){
  const {p,e,andar}=escena({muro:(x,Z,r)=>Z-r<z})
  andar(60,7);assert.ok(e.tumbo&&e.vida>0)
  const c=e.tumbo,g=e.a+c.giro+(c.lado>0?Math.PI:0)
  if(c.max>1)assert.ok(e.z-1.5*cos(g)>z,'la cabeza queda de este lado del muro '+z)
  p.v=0;p.x=30;p.seat.x=30
  andar(420);assert.equal(e.tumbo,null,'se levanta junto al muro '+z)
 }
})
test('con algo encima se para cerca, sin pasar la pared',()=>{
 let tapado=false
 // Pared delgada en x=.6; algo parqueado encima deja libre sólo el otro lado, o también un rincón de éste.
 for(const rincon of [false,true]){
  tapado=false
  const {p,e,andar}=escena({muro:(x,z,r,carros)=>x+r>.6&&x-r<.7||tapado&&carros&&x<.6&&!(rincon&&z>-7.2)})
  andar(60,7);p.v=0;p.x=30;p.seat.x=30;e.x=0;e.z=-8.5;e.empuje=null;tapado=true
  andar(600);assert.ok(e.x<.6,'cruzó la pared');assert.equal(!e.tumbo,rincon)
 }
})
test('tendido se le da en el piso y no en el aire, sin tiro en la cabeza',()=>{
 const {p,e,malos,andar}=escena({real:true})
 andar(60,7);p.v=0;p.x=30;p.seat.x=30;e.tumbo.th=1.5
 const c=e.tumbo,g=e.a+c.giro+(c.lado>0?Math.PI:0),x=e.x+1.4*sin(g),z=e.z-1.4*cos(g)
 assert.equal(malos.tocar(e.x-5,1.6,e.z,e.x+5,1.6,e.z,.07),null)
 const t=malos.tocar(x-5,.2,z,x+5,.2,z,.07);assert.ok(t);assert.equal(t.cabeza,false)
 // Si lo matan cuando ya se estaba parando, vuelve a caer.
 Object.assign(c,{alzar:.8,quieto:true,th:.4});t.golpe(999);assert.equal(e.vida,0);assert.equal(c.quieto,false);assert.equal(c.alzar,0)
})
test('un tiro lo sacude y lo frena; en la pierna cojea; muere hacia donde iba la bala',()=>{
 const {p,e,malos,andar}=escena({real:true})
 p.v=0;p.x=30;p.seat.x=30;andar(2)
 const tiro=(s,y=1.2)=>{const f=[sin(e.a)*s,-cos(e.a)*s];return malos.tocar(e.x-f[0]*4,y,e.z-f[1]*4,e.x+f[0]*4,y,e.z+f[1]*4,.07)}
 const x=e.x,z=e.z;e.espera=0
 tiro(-1).golpe(10)
 assert.ok(e.herido>.4&&e.espera>=.5,'no contesta mientras se sacude');assert.equal(e.sacude.f,-1);assert.ok(!e.cojo)
 andar(20);assert.ok(Math.hypot(e.x-x,e.z-z)>.1,'la bala lo empuja')
 tiro(1,.4).golpe(10);assert.ok(e.cojo);assert.equal(e.sacude.f,1);andar(30)
 const golpe=tiro(1);assert.equal(golpe.baja,undefined);golpe.golpe(999)
 assert.equal(golpe.baja,true);assert.equal(e.vida,0);assert.ok(e.tumbo.giro||e.tumbo.lado===-1,'por la espalda, de frente')
})
test('sin contacto no pasa nada',()=>{
 const {e,golpes,andar}=escena()
 e.x=1.45
 andar(90,12)
 assert.deepEqual(golpes,[]);assert.equal(e.tumbo,null)
})
