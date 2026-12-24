// El Puente de Guadua con los controles del juego: a pie y en bicicleta de lado a lado, y un carro por debajo.
//   node source/prueba_ciclopuente.mjs
import assert from 'node:assert/strict'
import {copyFile,mkdtemp,readFile,readdir,rm,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
const base=new URL('../dist/',import.meta.url),tmp=await mkdtemp(join(tmpdir(),'ciclopuente-')),importar=n=>import(pathToFileURL(join(tmp,n+'.js')))
const render=`
 import * as T from './three.module.min.js'
 export {T}
 export const scene=new T.Scene(),camera=new T.OrthographicCamera(-1000,1000,1000,-1000,-2000,2000),renderer={shadowMap:{}},mobile=true
 export class Batch{}
 export const mats={},PI=Math.PI,clamp=T.MathUtils.clamp,hour=0
 export const V=(...p)=>new T.Vector3(...p)
 export const col=c=>new T.Color(c),tone=(c,v)=>col(c).multiplyScalar(v)
 export const rnd=Math.random,rand=(a,b)=>a+(b-a)*rnd(),pick=a=>a[0]
 export const addMat=()=>{},semillaArbolado=()=>{}
`
try{
 await Promise.all((await readdir(base)).filter(n=>n.endsWith('.js')&&n!=='render.js').map(n=>copyFile(new URL(n,base),join(tmp,n))))
 await Promise.all([writeFile(join(tmp,'package.json'),'{"type":"module"}'),writeFile(join(tmp,'render.js'),render)])
 globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
 globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
 globalThis.fetch=async r=>new Response(await readFile(new URL(String(r).split('?')[0],base)))
 const [gfx,control,espacio,autos,relieve,pasos,{descomprimir},{rides},sedes,D,C]=await Promise.all(['render','control','espacio','cars','relieve','pisos','chico','rides','sedes','calle80Datos','calle80'].map(importar))
 await relieve.cargarRelieve()
 for(let i=-40;i<=-37;i++)for(let j=-6;j<=-3;j++){
  const id=i+'_'+j;await relieve.cargarPagina(i*256,j*256-115);await sedes.prepararSede(id)
  const d=await descomprimir(await readFile(new URL('ciudad/urbana/'+id+'.bin',base)))
  for(const l of [...d[0].map(v=>v[3]),...d[1].map(p=>p[3]),...d[2].map(z=>z[1]),d[3]])for(const q of l){q[0]/=10;q[1]/=10}
  C.arboladoOnce(id,d);espacio.registrar(id,d)
 }
 const p=control.actor,piso=pasos.infraestructura(gfx.T,gfx.scene,p,true),{hypot,atan2,ceil,max,min,abs}=Math
 function recorrer(puntos,v){
  let tope=piso.offset
  for(const [x,z] of puntos){
   let d=hypot(x-p.x,z-p.z)
   for(let i=0,n=ceil(d/.02)+20;i<n&&d>.05;i++){
    p.a=atan2(x-p.x,p.z-z);if(v)p.v=min(v,d/.016)
    const hit=control.step(min(.016,d/1.7),1,0,false,false,piso)
    assert.ok(!hit,(v?'En vehículo':'A pie')+' choca hacia '+[x,z]+' en '+p.x.toFixed(1)+','+p.z.toFixed(1)+' a '+piso.offset.toFixed(2)+' m')
    tope=max(tope,piso.offset);d=hypot(x-p.x,z-p.z)
   }
   assert.ok(d<=.05,'no llega a '+[x,z]+', queda en '+p.x.toFixed(1)+','+p.z.toFixed(1)+' a '+piso.offset.toFixed(2)+' m')
  }
  return {tope,final:piso.offset}
 }
 const camino=[...[...D.rampaSur].reverse(),...D.tableroGuadua.slice(1),...D.enlace,...D.tableroGemelo.slice(1),...D.rampaNorte.slice(1)].map(q=>q.slice(0,2))
 // Puntos de llegada en el suelo, dos metros más allá de cada pie.
 const mas=(a,b,m)=>{const l=hypot(a[0]-b[0],a[1]-b[1]);return [a[0]+(a[0]-b[0])/l*m,a[1]+(a[1]-b[1])/l*m]},sur=mas(camino[0],camino[1],2),norte=mas(camino.at(-1),camino.at(-2),2)
 const poner=([x,z],a=0)=>{Object.assign(p,{x,z,a,pitch:0,seat:null,v:0,steer:0});piso.instalar()}
 for(const [q,desde] of [[[...camino,norte],sur],[[...[...camino].reverse(),sur],norte]]){
  poner(desde);const pie=recorrer(q);assert.ok(pie.tope>6.5&&abs(pie.final)<.05,'a pie '+JSON.stringify(pie))
 }
 // Nadie puede quedar metido entre los dos muros de una rampa: a ras, todo punto está cerrado o es el arranque que se pisa.
 let cerrados=0
 for(const r of [D.rampaSur,D.rampaNorte])for(let i=1;i<r.length;i++)for(let t=.02;t<1;t+=.05)for(const lado of [-1.2,-.6,0,.6,1.2]){
  const [a,b]=[r[i-1],r[i]],l=hypot(b[0]-a[0],b[1]-a[1]),x=a[0]+(b[0]-a[0])*t-(b[1]-a[1])/l*lado,z=a[1]+(b[1]-a[1])*t+(b[0]-a[0])/l*lado
  poner([x,z]);if(piso.offset>.01)continue
  // Donde la rampa va entre 0,42 y 0,9 m basta con que estén cerrados los dos costados.
  const borde=s=>{const q=(b[0]-a[0])/l*s,o=(b[1]-a[1])/l*s;return espacio.bloqueo(a[0]+(b[0]-a[0])*t-o,a[1]+(b[1]-a[1])*t+q,.28,null,false)}
  assert.ok(espacio.bloqueo(x,z,.28,null,false)||borde(1.55)&&borde(-1.55),'hueco dentro de la rampa en '+x.toFixed(1)+','+z.toFixed(1));cerrados++
 }
 assert.ok(cerrados>300,'puntos cerrados '+cerrados)
 // En bicicleta; a mitad del puente se baja y se vuelve a montar sin caerse.
 const bici={ride:true,id:900,tipo:'bike',modelo:'Urbana paseo',x:sur[0],z:sur[1],a:0,v:0,tomado:false,nivel:0,salud:1,dimensiones:{x:.05,z:-.54,w:.54},obj:new gfx.T.Group()}
 bici.obj.userData={wheels:[0,1].map(()=>{const w=new gfx.T.Group();w.userData={radio:.34};return w}),rider:new gfx.T.Group()};rides.push(bici)
 for(const [q,desde] of [[[...camino,norte],sur],[[...[...camino].reverse(),sur],norte]]){
  poner(desde);Object.assign(bici,{x:desde[0],z:desde[1],nivel:0});assert.equal(control.enter(piso),'');assert.equal(p.seat,bici)
  const m=q.length>>1,a=recorrer(q.slice(0,m),4),h=piso.offset;assert.ok(h>5,'a mitad de camino va a '+h)
  const suelo=relieve.altura(p.x,p.z);assert.ok(abs(bici.obj.position.y-suelo-h)<.2,'la bicicleta se dibuja a '+(bici.obj.position.y-suelo).toFixed(2)+' y va a '+h.toFixed(2))
  p.v=0;assert.equal(control.enter(piso),'');assert.equal(p.seat,null);piso.bajar(bici);assert.ok(abs(piso.offset-h)<.4,'al bajarse queda a '+piso.offset)
  assert.equal(control.enter(piso),'');assert.equal(p.seat,bici)
  const b=recorrer(q.slice(m),4);assert.ok(max(a.tope,b.tope)>6.5&&abs(b.final)<.05,'en bicicleta '+JSON.stringify([a,b]));p.v=0;control.enter(piso);piso.bajar(bici)
 }
 rides.length=0
 // Un carro pasa por debajo sin subirse ni chocar.
 const carro={obj:new gfx.T.Group(),id:0};autos.cars.push(carro);autos.ubicarAuto(carro,-9775,-1192,atan2(-47,21));Object.assign(p,{x:-9775,z:-1190.2,a:0,seat:null,v:0});piso.instalar()
 assert.equal(control.enter(piso),'');assert.equal(p.seat,carro);const abajo=recorrer([[-9800,-1203.2],[-9822,-1213],[-9856,-1228]],8);assert.equal(abajo.tope,0)
 console.log('Puente de Guadua: a pie y en bicicleta en los dos sentidos, y un carro por debajo')
}finally{await rm(tmp,{recursive:true,force:true})}
process.exit(0)
