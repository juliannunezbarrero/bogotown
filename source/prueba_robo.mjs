// node source/prueba_robo.mjs
// Robo de vehículos sin navegador: la seguridad de cada carro, las agujas, el rastreador y los pasos completos.
import assert from 'node:assert/strict'
const almacen=new Map()
const nodo=()=>{
 const hijos={}
 return {hidden:false,style:{},dataset:{},textContent:'',innerHTML:'',addEventListener(){},appendChild(){},setAttribute(){},
  querySelector(k){return hijos[k]??=nodo()},querySelectorAll(k){return k==='svg'?hijos[k]??=[nodo(),nodo()]:[]}}
}
const teclas=[]
Object.assign(globalThis,{localStorage:{getItem:k=>almacen.get(k)??null,setItem:(k,v)=>almacen.set(k,v)},
 document:{head:nodo(),createElement:nodo},addEventListener:(n,f)=>teclas.push(f)})
const {robos,ficha,agujas,rastreador,herramientas,LENTO}=await import('../dist/robo.js')

// La misma placa siempre trae la misma seguridad; las gamas se distinguen.
const de=(real,n)=>ficha({real,num:'ABC '+n})
assert.deepEqual(de('logan2',123),de('logan2',123))
const cien=real=>Array.from({length:200},(_,i)=>de(real,100+i))
assert.ok(cien('twingo').some(f=>f.cerradura==='abierta')&&cien('twingo').some(f=>f.cerradura==='llave'))
assert.ok(cien('twingo').every(f=>!f.rastreador))
assert.ok(cien('modely').every(f=>f.cerradura==='inteligente'&&f.alarma))
assert.ok(cien('modely').some(f=>f.rastreador)&&cien('modely').some(f=>!f.rastreador))
// El precio sigue al valor del carro y a su estado, y robado paga menos de lo que vale.
const precio=(real,salud)=>ficha({real,num:'A',salud})
assert.equal(precio('logan2').vale,34e6);assert.equal(precio('logan2').valor,17e6);assert.equal(precio('logan2',50).valor,8.5e6)
assert.ok(precio('prado150').valor>precio('twingo').valor*10&&precio('hilux8').valor>precio('mazda3').valor)

// Las agujas sólo cargan en su punto, y soltarlas no lo pierde todo.
const llevar=g=>{for(let i=0;i<900;i++){g.mover(...g.v.map((v,k)=>Math.max(-.03,Math.min(.03,g.meta[k]-v))));if(g.paso(1/60))return i/60}return null}
for(const o of [{},{ejes:2,saltos:0},{ejes:2,saltos:2}]){const t=llevar(agujas(o));assert.ok(t>1&&t<9,'tarda '+t)}
{const g=agujas({saltos:0});for(let i=0;i<300;i++)assert.equal(g.paso(1/60),false);assert.equal(g.carga,0)
 g.mover(g.meta[0]-g.v[0]);for(let i=0;i<30;i++)g.paso(1/60);const c=g.carga;g.mover(g.meta[0]>0?-1:1);g.paso(1/60);assert.ok(g.carga<c&&g.carga>c*.9)}

// El rastreador avisa andando despacio y se apaga andando rápido.
{const r=rastreador();let s=0,q=null;while(!q&&s<60){q=r.paso(.1,0);s+=.1}assert.equal(q,'aviso');assert.ok(s>9&&s<20)}
{const r=rastreador();let s=0,q=null;while(!q&&s<90){q=r.paso(.1,LENTO+2);s+=.1}assert.equal(q,'libre')}

function escena({azar=()=>.4,arma=0}={}){
 const p={x:-3,z:0,a:0,v:0,seat:null,movilidad:{reloj:0}},delitos=[],dichos=[],conductores=new Set(),sacados=[],tirones=[]
 let abierto=null
 const robo=robos({hud:nodo(),p,gente:{abrir(d){abierto=d},soltar(d){if(abierto===d)abierto=null}},say:t=>dichos.push(t),
  ley:{estrellas:0,crimen:t=>delitos.push(t)},ruidos:{pito(){},vidrio(){},arranque(){}},jugador:{estado:{arma},ocupar(){},golpe(){},tirar:k=>tirones.push(k)},
  sacar(c,q){sacados.push(q);conductores.delete(c);if(!c.ride)c.tomado=true},
  altura:()=>0,alarmar:()=>true,ocupado:c=>conductores.has(c)&&(c.ride||!c.tomado),azar,
  tomar(c,q){if(q)delitos.push('robo');p.seat=c;p.x=c.x;p.z=c.z;return true},salir(){p.seat=null;p.x=-2}})
 const pasar=(s,cada)=>{for(let i=0;i<s*60;i++){
  cada?.();robo.actualizar(1/60);p.movilidad.reloj+=1/60
  if(robo.activo&&!p.seat){const {f,side}=robo.control;p.x+=(Math.sin(p.a)*f+Math.cos(p.a)*side)*1.7/60;p.z+=(-Math.cos(p.a)*f+Math.sin(p.a)*side)*1.7/60}
 }}
 return {p,robo,delitos,dichos,conductores,sacados,tirones,pasar}
}
const carro=(o={})=>({x:0,z:0,a:0,semiancho:.9,obj:{visible:true},real:'twingo',num:'',salud:100,...o})
const placaCon=(real,vale)=>{for(let i=0;;i++){const c=carro({real,num:'P'+i});if(vale(ficha(c)))return c}}

// Sin seguro: abre, y sin hacer el puente no prende.
{
 const q=escena(),c=placaCon('twingo',f=>f.cerradura==='abierta')
 assert.equal(q.robo.intentar(c),true);q.pasar(3)
 assert.equal(q.p.seat,c);assert.equal(c.robo.apagado,true);assert.equal(q.robo.activo,true);assert.equal(q.robo.jugando,true)
 // Desistir lo saca del carro, que queda abierto pero apagado.
 q.robo.usar();assert.equal(q.p.seat,null);assert.equal(q.robo.activo,false);assert.equal(c.robo.forzado,true)
 assert.ok(!c.robo.abierto);assert.ok(q.robo.reparo(c))
 // Con azar fijo los dos puntos quedan en -.16: se llevan las agujas hasta allá y se sostienen.
 assert.equal(q.robo.intentar(c),true);q.pasar(3)
 q.robo.leer(.74/1.05,-1.06/1.05,1);q.pasar(2)
 assert.equal(c.robo.abierto,true,'prende');assert.equal(q.robo.activo,false);assert.equal(q.robo.reparo(c),null)
 q.p.seat=null;assert.equal(q.robo.intentar(c),false,'el ya robado se usa como propio');assert.deepEqual(q.delitos,[])
}
// Con llave y sin ganzúa sólo queda el vidrio. La alarma llama a la policía si no se prende a tiempo.
{
 const q=escena(),c=placaCon('mazda3',f=>f.alarma)
 assert.equal(q.robo.intentar(c),true);assert.equal(q.robo.activo,false,'sólo está abierta la ficha')
 q.p.x=-20;q.pasar(.1);assert.equal(q.p.seat,null)
}
// El que lleva conductor: cede, forcejea o se vuela. Un arma lo decide.
{
 const q=escena(),c=carro();q.conductores.add(c)
 assert.equal(q.robo.intentar(c),true);q.pasar(3);assert.equal(q.p.seat,c);assert.deepEqual(q.delitos,['robo']);assert.equal(c.robo.robado,true)
}
{
 const q=escena({azar:()=>.95}),c=carro();q.conductores.add(c);q.robo.intentar(c);q.pasar(3)
 assert.equal(q.p.seat,null);assert.ok(c.huye>0);assert.equal(c.forcejeo,0);assert.deepEqual(q.delitos,[])
}
{
 const q=escena({azar:()=>.95,arma:1}),c=carro();q.conductores.add(c);q.robo.intentar(c);q.pasar(3);assert.equal(q.p.seat,c)
 assert.equal(q.sacados[0].animo,'huye','con un arma encima nadie reclama')
}
{
 const q=escena({azar:()=>.8}),c=carro();q.conductores.add(c);q.robo.intentar(c);q.pasar(1.9)
 assert.equal(q.p.seat,null);for(let i=0;i<6;i++)q.robo.usar();q.pasar(1.5);assert.equal(q.p.seat,c)
}
// Primero sale el conductor por el lado del jugador y sólo después queda libre la silla.
{
 const q=escena(),c=carro();q.conductores.add(c);q.robo.intentar(c)
 for(let i=0;i<300&&!q.sacados.length;i++)q.pasar(1/60)
 assert.equal(q.sacados.length,1);assert.equal(q.sacados[0].lado,-1);assert.equal(q.p.seat,null);assert.equal(c.forcejeo,0)
 q.robo.usar();q.pasar(.5);assert.equal(q.p.seat,null,'E no lo interrumpe');q.pasar(.7);assert.equal(q.p.seat,c)
 assert.equal(q.sacados.length,1);assert.ok(Math.max(...q.tirones)>.9&&Math.min(...q.tirones)>=0,'hala')
}
// De la moto y la bicicleta se tumba hacia el otro lado, de un empujón. La bicicleta nunca se vuela; la moto a veces.
for(const tipo of ['moto','bike']){
 const q=escena(),c=carro({ride:true,tipo,tomado:true});q.conductores.add(c)
 assert.equal(q.robo.intentar(c),true);q.pasar(3)
 assert.equal(q.p.seat,c,tipo);assert.equal(q.sacados[0].lado,1)
 assert.ok(Math.min(...q.tirones)<-.9,'empuja');assert.deepEqual(q.delitos,['robo'])
 const h=escena({azar:()=>.95}),o=carro({ride:true,tipo,tomado:true});h.conductores.add(o);h.robo.intentar(o);h.pasar(3)
 assert.equal(h.p.seat,tipo==='moto'?null:o)
}
{
 const q=escena(),c=carro({ride:true,tipo:'moto',vuelco:{}});q.conductores.add(c);assert.equal(q.robo.intentar(c),false,'el caído se levanta como siempre')
}
// Lo propio, lo público y las bicicletas siguen como siempre.
{
 const q=escena()
 for(const o of [{garaje:{}},{sport:true},{tomado:true},{bus:{}},{tm:true},{avion:true},{ride:true,tipo:'bike'},{ride:true,tipo:'moto',delTrafico:true}])
  assert.equal(q.robo.intentar(carro(o)),false,JSON.stringify(o))
 assert.equal(q.robo.intentar(null),false)
}
assert.equal(herramientas.tiene('ganzua'),false);herramientas.guardar('ganzua');assert.equal(herramientas.tiene('ganzua'),true)
assert.equal(almacen.get('bogotown.herramientas'),'["ganzua"]')
console.log('fichas, agujas, rastreador, vidrio, puente, forcejeo y conductores afuera OK')
