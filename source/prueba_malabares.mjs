// node source/prueba_malabares.mjs
// La cascada del malabarista: cada clava sale de una mano y llega a la otra, ninguna mano sostiene ni lanza dos a la vez,
// y las manos están donde deben cuando la clava sale y cuando llega.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {alOtroLado,ALTO,BOCANADA,CLAVAS,MINIMO,PULSO,TURNO,VUELO,baile,clava,conMalabarista,enLinea,metros,pose,primero,regreso,sigue,siguienteCarro,ventanilla} from '../dist/malabares.js'

const manos=new Array(CLAVAS).fill(null),lanzamientos=[]
let aire=0
for(let k=0;k<60*30;k++){
 const t=k/60,en=[0,0]
 let vuelan=0
 for(let i=0;i<CLAVAS;i++){
  const {mano,w}=clava(i,t)
  assert.ok(mano===0||mano===1);assert.ok(w===-1||w>=0&&w<1)
  if(w<0)en[mano]++;else vuelan++
  const antes=manos[i]
  if(antes?.w>=0&&w<0)assert.equal(mano,1-antes.mano,'la recibe la otra mano')
  if(antes?.w<0&&w>=0){assert.equal(mano,antes.mano,'la lanza quien la tenía');lanzamientos.push([t,mano])}
  manos[i]={mano,w}
 }
 assert.ok(en[0]<2&&en[1]<2,'una clava por mano')
 assert.ok(vuelan>=1);aire=Math.max(aire,vuelan)
}
assert.equal(aire,3,"por un instante van las tres en el aire")
// Las manos se turnan, con un lanzamiento por pulso.
for(let i=1;i<lanzamientos.length;i++){
 assert.notEqual(lanzamientos[i][1],lanzamientos[i-1][1])
 assert.ok(Math.abs(lanzamientos[i][0]-lanzamientos[i-1][0]-PULSO)<.04)
}
// La mano lanza adentro y arriba, recibe afuera y no da saltos.
for(const h of [0,1]){
 const lanza=pose(h,h*PULSO+1e-6),{fuera,sube}=lanza
 assert.ok(fuera<.01&&sube>.99)
 assert.ok(pose(h,(h+VUELO-1)*PULSO).fuera>.99)
 let q={...pose(h,0)}
 for(let k=1;k<600;k++){const r=pose(h,k/60);assert.ok(Math.abs(r.fuera-q.fuera)<.2&&Math.abs(r.sube-q.sube)<.2);q={...r}}
}
assert.ok(ALTO>1.3&&ALTO<1.7,'metro y medio sobre las manos')
// El primer carro de la fila: sólo el que viene por esa calzada, hacia la línea y a nivel.
{
 const l={x:100,z:50,u:1,v:0,ancho:5,cruce:{}},carro=(x,z,a,mas)=>({x,z,a,marcha:0,obj:{visible:true},...mas}),este=Math.PI/2
 const uno=carro(97,52,este),dos=carro(90,52,este),contra=carro(98,47,-este),otra=carro(97,58,este),arriba=carro(98,50,este,{nivel:5}),oculto=carro(98,50,este,{obj:{visible:false}}),paso=carro(108,50,este)
 const m=primero(l,[dos,contra,otra,arriba,oculto,paso,uno,null])
 assert.equal(m.a,uno);assert.ok(Math.abs(m.frente-.76)<1e-9);assert.equal(m.la,2,'positivo hacia el andén derecho')
 assert.equal(primero(l,[contra,otra,arriba,oculto,paso]),null)
 // Reparto: en un momento dado, pocos cruces; a lo largo del día, todos. En un mismo turno no aparece y desaparece,
 // y nunca en calles angostas ni en cruces peatonales.
 const N=1500,alguna=new Set(),porTurno=[]
 for(let t=0;t<40;t++){let hay=0
  for(let k=0;k<N;k++){const c={x:k*17.3,z:-k*9.1},accesos=[[0,9],[9,0],[0,-9],[-9,0]].map(([a,b])=>({...l,cruce:c,x:c.x+a,z:c.z+b})),con=accesos.filter(q=>conMalabarista(q,t*TURNO))
   if(con.length){hay++;alguna.add(k);assert.ok(!conMalabarista({...con[0],ancho:2.5},t*TURNO)&&!conMalabarista({...con[0],peatonal:true},t*TURNO))}
  }
  porTurno.push(hay/N)
 }
 assert.ok(porTurno.every(n=>n>.14&&n<.28),'cruces con malabarista a la vez: '+porTurno.map(n=>n.toFixed(2)))
 assert.ok(alguna.size/N>.99,'cruces que lo tienen alguna vez: '+alguna.size/N)
 let cambios=0;for(let s=0;s<3600;s+=5)if(conMalabarista({...l,cruce:{x:17.3,z:-9.1}},s*1e3)!==conMalabarista({...l,cruce:{x:17.3,z:-9.1}},s*1e3+5e3))cambios++
 assert.ok(cambios<=8,'cambia por turnos: '+cambios)
}
// La colecta: a la ventanilla del andén; si ahí hay otro carro, a la del conductor; luego el de atrás y de vuelta sin
// atravesar ninguno.
{
 const l={x:0,z:0,u:0,v:-1,ancho:6,cruce:{}},carro=(al,la,mas)=>{const [x,z]=enLinea(l,al,la);return {x,z,a:0,marcha:0,obj:{visible:true},contorno:{largo:2.24,ancho:.95,centro:0},...mas}}
 const uno=carro(4,3),dos=carro(10.5,3.2),pegado=carro(4,5.2),lejos=carro(28,3),fila=[uno,dos,lejos],c=primero(l,fila)
 assert.equal(c.a,uno)
 const v=ventanilla(l,fila,c);assert.ok(v.lado===1&&v.la>3.95&&v.la<4.7&&v.al>c.frente&&v.al<uno.contorno.largo*2+c.frente)
 assert.equal(ventanilla(l,[...fila,pegado],c).lado,-1);assert.equal(ventanilla(l,[...fila,pegado,carro(4,.8)],c),null)
 // El recorrido: primero el de al lado, luego el de atrás, luego la otra fila por delante, y nunca dos veces al mismo.
 const otraFila=[carro(4.6,-.8),carro(11,-.7)],todos=[uno,dos,...otraFila],pedidos=[];let al=.8,la=3
 for(let k=0;k<4;k++){const n=siguienteCarro(l,todos,todos,al,la,pedidos);assert.ok(n&&!pedidos.includes(n.a),'le falta '+k);if(k<2)assert.equal(n.a,[uno,dos][k]);assert.ok(n.largo<22);pedidos.push(n.a);al=n.v.al;la=n.v.la}
 assert.equal(siguienteCarro(l,todos,todos,al,la,pedidos),null)
 assert.equal(siguienteCarro(l,todos,todos,.8,3,[],a=>a===dos).a,dos,'los que se mueven no');assert.equal(siguienteCarro(l,[lejos],[lejos],.8,3,[]),null)
 // Con una moto atravesada a ese costado llega por el otro, y visita la fila completa.
 {const [x,z]=enLinea(l,8.3,4.4),cola=[uno,dos,carro(16.5,3.1)],bultos=[...cola,{tipo:'moto',activo:true,x,z,a:0}],ya=[];let al=.8,la=3;for(let k=0;k<3;k++){const n=siguienteCarro(l,cola,bultos,al,la,ya);assert.ok(n,'se rinde en '+k);ya.push(n.a);al=n.v.al;la=n.v.la}}
 // Una moto colada junto a la ventanilla lo manda para el otro lado.
 {const [x,z]=enLinea(l,3.6,4.6);assert.equal(ventanilla(l,[...fila,{tipo:'moto',activo:true,x,z,a:0}],c).lado,-1)}
 const [x,z]=enLinea(l,2,8),libre=regreso(l,fila,v.al,v.la,x,z);assert.equal(libre.length,1)
 // Con carros pegados rodea por delante; si hay hueco entre dos, cruza por ahí, que es más corto.
 const muro=[...fila,...[0,1,2,3].map(k=>carro(1.6+4.5*k,5.4))],rodea=regreso(l,muro,v.al,1.9,x,z);assert.equal(rodea.length,3)
 const hueco=[carro(2.2,3),carro(8.6,3)],corto=regreso(l,hueco,8.2,1.5,...enLinea(l,3,8));assert.equal(corto.length,3);assert.ok(metros(...enLinea(l,8.2,1.5),corto)<14.5,'por el hueco')
}
// El acto cabe en el rojo: siempre lanza algo, bota fuego si alcanza y termina pidiendo con tiempo de devolverse.
for(const rojo0 of [11,14,17,21,27]){
 let estado='malabar',hizo=false,desde=0,pide=null;const uno=6,varios=9.5
 for(let t=0;t<rojo0;t+=.25){
  if(estado==='bocanada'){if(t-desde>BOCANADA){pide=t;break}continue}
  const q=sigue(rojo0-t,uno,varios,t,hizo);if(q==='cobra'){pide=t;break}
  if(q==='bocanada'){estado=q;hizo=true;desde=t;assert.ok(t>=MINIMO-.01)}
 }
 assert.ok(pide!==null&&rojo0-pide>uno-.6,'alcanza a pedir y a devolverse con '+rojo0+' s de rojo')
 if(rojo0>=14)assert.ok(hizo,'bota fuego con '+rojo0+' s')
 if(rojo0>=21)assert.ok(rojo0-pide>=varios,'y le alcanza para varios carros con '+rojo0+' s')
}
// Balanceo: arranca en cero, vuelve al mismo sitio cada cuatro pulsos y nunca sube la cadera.
for(let t=0;t<4;t+=.05){const a=baile(t,1),b=baile(t+4*PULSO,1,{});assert.ok(Math.abs(a.x-b.x)<1e-9&&a.y>=-1e-9&&a.y<.07&&Math.abs(a.x)<.09);assert.ok(baile(t,0,{}).x===0||Math.abs(baile(t,0,{}).x)<1e-12)}
// Al mirar al jugador no gira los pies: encararse una vez y dejarlo quieto.
const fuente=readFileSync(new URL('../dist/malabarista.js',import.meta.url),'utf8');assert.match(fuente,/if\(!q\.plantado\)\{g\.rotation\.y/)
assert.match(readFileSync(new URL('../dist/vendedores.js',import.meta.url),'utf8'),/if\(q\.malabar\)mira\.yaw=max\(-1\.2,min\(1\.2,mira\.yaw\)\)/)
console.log({lanzamientos:lanzamientos.length,alto:+ALTO.toFixed(2)})
