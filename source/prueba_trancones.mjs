// node source/prueba_trancones.mjs [transito.js de referencia]
// Un minuto de tráfico en cinco barrios: nadie se queda quieto más de 20 s sin semáforo en rojo, las esquinas en T
// quedan unidas y en el puente de la 53 cada carro va por su carril.
import assert from 'node:assert/strict'
import {cierre,tocaSolido,esperaPaso} from '../dist/calzadaCerrada.js'
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {numeroCarriles} from '../dist/demarcacion.js'
import {pasoDeRuta} from '../dist/desniveles.js'
import {offsetPuente} from '../dist/viaductos.js'
import {offset94} from '../dist/hundido.js'
import {viasTransito94} from '../dist/sentidos94.js'
import {crearMovilidad} from '../dist/movilidad.js'
import {preparar} from './prueba_carga.mjs'
const codigo=readFileSync(process.argv[2]??new URL('../dist/transito.js',import.meta.url),'utf8').replace(/^import .*$/gm,'').replace(/^export /gm,'').replace(/^import\('.\/conduccion.*$/m,'media=conduccion')
const conduccion=await import('../dist/conduccion.js')
const {cargar,limpiar}=await preparar()
try{const {abrir}=await cargar('ciudad'),filas=[]
for(const [i,j] of [[-10,14],[-5,13],[-3,18],[2,10],[-30,20]]){
 const datos=[];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const id=(i+a)+'_'+(j+b);for(const c of ['urbana/','']){const u=new URL('../dist/ciudad/'+c+id+'.bin',import.meta.url);if(existsSync(u)){datos.push(abrir(JSON.parse(gunzipSync(readFileSync(u))),id));break}}}
 if(datos.length<9){console.log('sin celdas',i,j,datos.length);continue}
 const traffic=Array.from({length:40},()=>({x:1e5,z:1e5,a:0,nivel:0,exterior:true,obj:{visible:false,rotation:{}},contorno:{largo:2.24,centro:0}}))
 const cabeAuto=(x,z,a,ex,nivel,_,cerca)=>(cerca??traffic).some(c=>{if(c===ex||Math.abs((c.nivel||0)-(nivel||0))>2.4)return false
  const dx=x-c.x,dz=z-c.z;if(Math.abs(dx)>6||Math.abs(dz)>6)return false;const dif=c.a-a,w=.99*(1+Math.abs(Math.cos(dif)))+2.24*Math.abs(Math.sin(dif)),l=2.24*(1+Math.abs(Math.cos(dif)))+.99*Math.abs(Math.sin(dif))
  return Math.abs(dx*Math.cos(a)+dz*Math.sin(a))<w&&Math.abs(dx*Math.sin(a)-dz*Math.cos(a))<l})
 const deps={conduccion,cierre,tocaSolido,esperaPaso,pasoDeRuta,offsetPuente,offset94,traffic,cars:[],numeroCarriles,viasTransito94,ubicarAuto:(q,x,z,a)=>Object.assign(q,{x,z,a,nivel:0}),enCarrilTM:()=>false,cabeAuto,ambulancias:[],darTurnos(){},acabarTurno(){},reiniciarTurnos(){},permiteParqueoEnDosSentidos:()=>false,moveTraffic(){},mostrarAutos(){}}
 const red=new Function(...Object.keys(deps),codigo+';return {indice:()=>indice,transito,construir,nodos:()=>nodos,circulando,limite}')(...Object.values(deps))
 red.construir(datos)
 const tramos=new Set([...red.indice().values()].flat().map(q=>q.s))
 if(i===-3)assert.ok([...tramos].filter(s=>s.nombre==='Avenida Calle 53'&&s.nivelRuta).every(s=>s.segunda&&s.carril<-1.5),'El puente de la 53 tiene dos carriles')
 // La Calle 71 llega a la mitad de un tramo de la Carrera 11: tiene por dónde seguir.
 if(i===2)assert.ok([...tramos].some(s=>s.nombre==='Calle 71'&&Math.hypot(s.b.x-400,s.b.z-2380)<1&&s.b.salidas.length&&!s.ciega),'La Calle 71 sale a la Carrera 11')
 const p={x:i*256,z:j*256-115,a:0,aim:0,nivel:0},m=p.movilidad=crearMovilidad(traffic,[]);m.reconstruir(red.nodos())
 const casos=new Map();let media=0,n=0,quieto=0;const quietos=new Map()
 for(let f=0;f<30*60;f++){m.avanzar(p,1/30);red.transito(p,1/30,datos);if(f%900===0)p.a+=1.57
  if(f%30)continue
  for(const [q,r] of red.circulando){n++;media+=r.v;const libre=(m.regular?.(q,r)??Infinity)>1
   let k=quietos.get(q);if(r.v>.4||!libre||k?.r!==r){k={r,s:0};quietos.set(q,k)}else k.s++
   if(k.s===20){const u=Math.sin(q.a),v=-Math.cos(q.a);let delante=false;for(const [t,b] of red.circulando){const dx=t.x-q.x,dz=t.z-q.z,fr=dx*u+dz*v;if(t!==q&&fr>0&&fr<9&&Math.abs(dx*v-dz*u)<2&&Math.cos(t.a-q.a)>.5){delante=true;break}}
    if(!delante)casos.set([Math.round(q.x),Math.round(q.z)].join(),Math.round(f/30))}
   if(k.s>=20)quieto++}}
 filas.push({celda:i+'_'+j,q:quieto,n,v:media,carros:red.circulando.size,velMedia:+(media/n).toFixed(1),'% quieto >20 s sin rojo':+(100*quieto/n).toFixed(1),raices:casos.size,ej:[...casos.keys()].slice(0,2).join(' | ')})}
for(const {celda,carros,q,n} of filas){
 console.log({celda,carros,trancados:+(100*q/n).toFixed(1)+' %'})
 assert.ok(carros>=30,celda+': la zona no se vacía')
 assert.ok(q/n<.03,celda+': carros quietos sin semáforo ni razón')
}
}finally{await limpiar?.()}
