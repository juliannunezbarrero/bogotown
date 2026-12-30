// node source/prueba_boyacaNorte.mjs
// Avenida Boyacá de la Calle 183 a la 201: se llega manejando desde la Boyacá actual, el tráfico la recorre en los dos
// sentidos, la calzada va a nivel y sin escalones, nada la tapa, y el andén, la ciclorruta y los árboles quedan por fuera.
import {cierre,tocaSolido,esperaPaso} from '../dist/calzadaCerrada.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {numeroCarriles} from '../dist/demarcacion.js'
import {viasTransito94} from '../dist/sentidos94.js'
import {crearMovilidad} from '../dist/movilidad.js'
import {preparar} from './prueba_carga.mjs'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {hypot,abs,max,min,floor,round}=Math
const ids=['-21_-33','-21_-34','-21_-35','-22_-34','-22_-35','-22_-36','-22_-38','-23_-34','-23_-35','-23_-36','-23_-37','-23_-38']
const crudo=id=>JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
const codigo=readFileSync(new URL('../dist/transito.js',import.meta.url),'utf8').replace(/^import .*$/gm,'').replace(/^export /gm,'')
const {mats,cargar,construirSector,limpiar}=await preparar(false)
try{
 const {abrir}=await cargar('ciudad'),datos=ids.map(id=>abrir(crudo(id),id))
 // --- Red: caminos reales por los nodos del tráfico, respetando sentidos ---
 const autos=Array.from({length:30},()=>({x:1e5,z:1e5,a:0,exterior:true,obj:{visible:false,rotation:{}},contorno:{largo:2.24,centro:0}}))
 const deps={cierre,tocaSolido,esperaPaso,pasoDeRuta:()=>null,offsetPuente:()=>0,offset94:()=>0,traffic:autos,cars:[],numeroCarriles,viasTransito94,ubicarAuto:(q,x,z,a)=>Object.assign(q,{x,z,a,nivel:0}),
  enCarrilTM:()=>false,cabeAuto:()=>false,ambulancias:[],darTurnos(){},acabarTurno(){},reiniciarTurnos(){},permiteParqueoEnDosSentidos:()=>false,prefiereCiclorruta:()=>false,rutaCiclo:()=>false,muestraCiclo:()=>false,moveTraffic(){},mostrarAutos(){}}
 const red=new Function(...Object.keys(deps),codigo+';return {transito,construir,nodos:()=>nodos}')(...Object.values(deps))
 red.construir(datos)
 const nodos=[...red.nodos().values()],cerca=(x,z)=>nodos.reduce((m,n)=>hypot(n.x-x,n.z-z)<hypot(m.x-x,m.z-z)?n:m)
 function camino(a,b){
  const d=new Map([[a,0]]),previo=new Map(),cola=[a]
  while(cola.length){
   cola.sort((p,q)=>d.get(p)-d.get(q));const n=cola.shift();if(n===b)break
   for(const s of n.salidas){const l=d.get(n)+s.l;if(l<(d.get(s.b)??1e9)){d.set(s.b,l);previo.set(s.b,s);cola.push(s.b)}}
  }
  assert.ok(d.has(b),`no se llega de ${a.x},${a.z} a ${b.x},${b.z}`)
  const r=[];for(let n=b;n!==a;n=previo.get(n).a)r.unshift(previo.get(n));return r
 }
 const nudo201N=cerca(-5834.5,-9834.1),nudo201S=cerca(-5874.5,-9816.5)
 assert.ok(hypot(nudo201N.x+5834.5,nudo201N.z+9834.1)<.3&&hypot(nudo201S.x+5874.5,nudo201S.z+9816.5)<.3,'la vía no llega a la Calle 201')
 const rutas={norte:camino(cerca(-5313.9,-8691),nudo201N),sur:camino(nudo201S,cerca(-5330.1,-8694.4)),
  polo:camino(cerca(-5313.9,-8691),cerca(-5645.3,-9917.1)),desde183:camino(cerca(-5275.3,-8782.5),nudo201N),hacia183:camino(nudo201S,cerca(-5339.4,-8734.7))}
 for(const [n,r] of Object.entries(rutas)){
  const l=r.reduce((s,t)=>s+t.l,0);assert.ok(l>1000&&l<1600,`${n}: ${l.toFixed(0)} m`)
  for(let k=1;k<r.length;k++)assert.ok(r[k].u*r[k-1].u+r[k].v*r[k-1].v>.72,`${n}: quiebre en ${r[k].a.x},${r[k].a.z}`)
 }
 // Con las calles vecinas cargadas y la regulación del juego, nadie se queda pegado en la boca de la 201.
 const red201=[...datos,...['-22_-39','-23_-39','-21_-39','-24_-38'].map(id=>abrir(crudo(id),id))],mov=crearMovilidad(autos,[]);let espera=0
 {
  const p={x:-5853,z:-9800,a:0,aim:0,movilidad:mov},quieto=new Map();red.construir(red201);mov.reconstruir(red.nodos())
  for(let f=0;f<900;f++){mov.avanzar(p,.1);red.transito(p,.1,red201);for(const q of autos){if(!q.obj.visible||abs(q.marcha)>.3||hypot(q.x-p.x,q.z-p.z)>70){quieto.delete(q);continue}const t=(quieto.get(q)??0)+.1;quieto.set(q,t);espera=max(espera,t)}}
  assert.ok(espera<35,`trancón en la 201: ${espera.toFixed(0)} s`)
 }
 // --- Rasante: de lado y a lo largo, con el relieve del juego ---
 const {altura,cargarPagina}=await cargar('relieve')
 for(const x of [-6100,-5700,-5250])for(const z of [-9900,-9300,-8700])await cargarPagina(x,z)
 let ladeo=0,cuesta=0,escalon=0
 const puntos=[]
 for(const r of [rutas.norte,rutas.sur,rutas.polo]){
  let previa=null,d=0,cotas=[]
  for(const s of r)for(let t=0;t<s.l;t+=2){
   const x=s.a.x+t*s.u,z=s.a.z+t*s.v,w=s.ancho,h=altura(x,z)
   if(z<-8740){ladeo=max(ladeo,abs(altura(x-w*s.v,z+w*s.u)-altura(x+w*s.v,z-w*s.u))/(2*w))}
   puntos.push([x,z,s.u,s.v,w]);cotas.push(h)
   if(previa!==null)escalon=max(escalon,abs(h-previa));previa=h
  }
  for(let k=8;k<cotas.length;k++)cuesta=max(cuesta,abs(cotas[k]-cotas[k-8])/16)
 }
 assert.ok(ladeo<.05,`ladeo ${(ladeo*100).toFixed(1)} %`);assert.ok(cuesta<.05,`pendiente ${(cuesta*100).toFixed(1)} %`);assert.ok(escalon<.12,'escalón '+escalon)
 // --- Lo dibujado: ninguna cara de pasto, andén o tierra por encima del asfalto ---
 const G=4,rejilla=new Map(),nombre=new Map(Object.entries(mats).map(([k,m])=>[m,k])),peso={}
 for(const id of ids.slice(1)){
  const g=await construirSector(id,2);let n=0
  g.traverse(o=>{
   if(!o.isMesh)return
   const m=nombre.get(o.material),p=o.geometry.attributes.position,ix=o.geometry.index;n+=(ix?.count??p.count)/3*(o.isInstancedMesh?o.count:1)
   if(!['road','grass','paving','old','pavers'].includes(m)||o.isInstancedMesh)return
   for(let k=0;k<ix.count;k+=3){
    const t=[0,1,2].map(j=>{const i=ix.getX(k+j);return [p.getX(i),p.getY(i),p.getZ(i)]}),x=t.map(q=>q[0]),z=t.map(q=>q[2])
    if((t[1][2]-t[0][2])*(t[2][0]-t[0][0])-(t[1][0]-t[0][0])*(t[2][2]-t[0][2])<=0)continue
    for(let i=floor(min(...x)/G);i<=floor(max(...x)/G);i++)for(let j=floor(min(...z)/G);j<=floor(max(...z)/G);j++){const c=i*65536+j;if(!rejilla.has(c))rejilla.set(c,[]);rejilla.get(c).push([m,t])}
   }
  })
  peso[id]=round(n)
 }
 const alto=(x,z)=>{
  const r={}
  for(const [m,[a,b,c]] of rejilla.get(floor(x/G)*65536+floor(z/G))??[]){
   const D=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]),u=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(z-c[2]))/D,v=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(z-c[2]))/D
   if(u<0||v<0||u+v>1)continue
   r[m]=max(r[m]??-1e9,u*a[1]+v*b[1]+(1-u-v)*c[1])
  }
  return r
 }
 // Peso: las celdas estaban casi vacías. Tope, el promedio de las cinco vecinas construidas (43.107); la -22_-38 ya traía 53.552.
 for(const id in peso)assert.ok(peso[id]<=(id==='-22_-38'?59000:43500),`peso ${id}: ${peso[id]}`)
 let muestras=0,tapadas=0,sin=0
 for(const [x,z,u,v,w] of puntos){
  if(z>-8740)continue
  for(const o of [-.85,-.45,0,.45,.85]){
   const h=alto(x-v*w*o,z+u*w*o);muestras++
   if(h.road===undefined)sin++
   else if(max(h.grass??-1e9,h.paving??-1e9,h.old??-1e9,h.pavers??-1e9)>h.road){tapadas++;if(process.env.VER)console.log(x.toFixed(1),z.toFixed(1),o,Object.entries(h).map(([k,q])=>k+' '+q.toFixed(3)).join(' '))}
  }
 }
 assert.ok(sin<=muestras*.002,`${sin} de ${muestras} puntos sin asfalto`);assert.ok(tapadas<=muestras*.001,`calzada tapada en ${tapadas} de ${muestras}`)
 // --- Espacio público y árboles, por fuera de la calzada ---
 const eje=(x,z)=>{let d=99;for(const [a,b,,,w] of puntos)if(abs(a-x)<20&&abs(b-z)<20)d=min(d,hypot(a-x,b-z)-w);return d}
 let ciclo=0,senda=0
 for(const d of datos)for(const [t,r] of d[2])if(t===7||t===6)for(let k=1;k<r.length;k++){
  const [a,b]=r[k-1],[c,e]=r[k],l=hypot(c-a,e-b)
  for(let s=1;s<l;s+=2){const q=eje(a+(c-a)*s/l,b+(e-b)*s/l);if(t===7&&q>3&&q<5.2)ciclo+=2;if(t===6&&q>5&&q<9.2)senda+=2}
 }
 assert.ok(ciclo>2000&&senda>4000,`ciclorruta ${ciclo} m, andén ${senda} m`)
 for(const d of datos)for(const [x,z] of d[3])assert.ok(eje(x,z)>.6,'árbol en la calzada '+x+','+z)
 const m=await cargar('boyacaNorte')
 assert.ok(m.viaNueva(-5893,-9474)&&!m.viaNueva(-5360,-8400),'marca de vía nueva')
 assert.ok(m.separadorVerde(-5861.2,-9490)&&!m.separadorVerde(-5700,-9400),'separador sin pasto')
 // Linderos: por fuera del andén, con paso libre donde cruza el vallado.
 const {tramos}=JSON.parse(readFileSync(new URL('./predios/cerramientos/boyacaNorte.json',import.meta.url))),{bocas}=await cargar('boyacaNorteDatos')
 let cerca2=0
 for(const {puntos:r} of tramos)for(let k=1;k<r.length;k++){
  const [a,b]=r[k-1],[c,e]=r[k],l=hypot(c-a,e-b);cerca2+=l
  for(let s=0;s<=l;s+=3){const x=a+(c-a)*s/l,z=b+(e-b)*s/l;assert.ok(eje(x,z)>9,'lindero sobre el andén '+x+','+z);for(const [u,v] of bocas)assert.ok(hypot(u-x,v-z)>1.5,'lindero en el paso de agua y fauna')}
 }
 assert.ok(cerca2>1800,'faltan linderos: '+cerca2)
 // Vallado: el agua va por debajo del dintel de los cabezales (60 cm) y nunca sobre la calzada ni el andén.
 let agua=0
 for(const id of ids)for(const _ of [m.dibujar({box(){},face(q,p,c){if(c!==0x2f3a30)return;agua++;for(const [x,y,z] of p){assert.ok(y<.2,'agua alta');assert.ok(eje(x,z)>2.9,'agua sobre la vía '+x+','+z)}}},{id},2)]);
 assert.ok(agua>50,'sin agua en el vallado')
 // Semáforos: la Red Semafórica no trae ninguno entre la 183 y la 201 sobre la avenida.
 const {haySemaforo,sobraSemaforo}=await cargar('semaforosDatos')
 for(const id of ids.slice(3))for(const [t,x,z] of crudo(id)[5])if(t===1&&eje(x/10,z/10)<4)assert.ok(sobraSemaforo(x/10,z/10)&&!haySemaforo(x/10,z/10),`semáforo que no está en la red oficial ${x/10},${z/10}`)
 // --- Tráfico con alguien parado en el separador, mirando al norte y luego al sur: circula por las dos calzadas ---
 // El retorno no puede llamarse como la avenida: el tráfico lo tomaba como seguir derecho y nadie bajaba al sur.
 for(const n of [cerca(-5888.9,-9448.3),cerca(-5828.1,-9357.6)]){assert.equal(n.salidas.length,2);assert.notEqual(n.salidas[0].nombre,n.salidas[1].nombre,'retorno con nombre de avenida')}
 const va=[0,0]
 for(const a of [0,Math.PI]){
  const p={x:-5850,z:-9330,a,aim:0}
  for(let f=0;f<500;f++){red.transito(p,.1,datos);if(f>200&&f%10===0)for(const q of autos)if(q.obj.visible&&q.marcha>2&&eje(q.x,q.z)<.5)va[Math.cos(q.a)>0?0:1]++}
 }
 assert.ok(va[0]>200&&va[1]>200,'tráfico al norte y al sur '+va)
 console.log(`183 a 201 en los dos sentidos; ladeo ${(ladeo*100).toFixed(1)} %, pendiente ${(cuesta*100).toFixed(1)} %; ${muestras} puntos de calzada, ${tapadas} tapados; ciclorruta ${ciclo} m; tráfico ${va}, espera mayor en la 201 ${espera.toFixed(0)} s`)
 console.log('triángulos de cerca',JSON.stringify(peso))
}finally{await limpiar()}
process.exit(0)
