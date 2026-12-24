// node source/prueba_subidaMonserrate.mjs
// A pie, con el control y los pisos del juego: el sendero entero de abajo a arriba y de vuelta, y el viaje de ida y
// vuelta en teleférico y en funicular, desde el patio de la Circunvalar hasta la puerta de cada estación de arriba.
import assert from 'node:assert/strict'
import {copyFile,mkdtemp,readFile,readdir,rm,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
const base=new URL('../dist/',import.meta.url),tmp=await mkdtemp(join(tmpdir(),'monserrate-')),importar=n=>import(pathToFileURL(join(tmp,n+'.js')))
const {abs,atan2,ceil,hypot,max}=Math
const render=`import * as T from './three.module.min.js'
export {T}
export const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,-9,9),renderer={shadowMap:{}},mobile=true
export class Batch{constructor(g){this.g=g} face(){} box(){} rod(){} finish(){return this.g}}
export const mats={follaje:{}},PI=Math.PI,clamp=T.MathUtils.clamp,hour=0,V=(...p)=>new T.Vector3(...p),col=c=>new T.Color(c),tone=(c,v)=>col(c).multiplyScalar(v),rnd=Math.random,rand=(a,b)=>a+(b-a)*rnd(),pick=a=>a[0],addMat=()=>{},semillaArbolado=()=>{}`
try{
 await Promise.all((await readdir(base)).filter(n=>n.endsWith('.js')&&n!=='render.js').map(n=>copyFile(new URL(n,base),join(tmp,n))))
 await Promise.all([writeFile(join(tmp,'package.json'),'{"type":"module"}'),writeFile(join(tmp,'render.js'),render)])
 globalThis.fetch=async p=>new Response(await readFile(new URL(String(p).split('?')[0],base)))
 const [gfx,control,relieve,pasos,comun]=await Promise.all(['render','control','relieve','pisos','monserrateComun'].map(importar))
 await relieve.cargarRelieve()
 const p=control.actor,piso=pasos.infraestructura(gfx.T,gfx.scene,p,true),{altura}=relieve
 assert.ok('enCerro' in piso,'pisos.js conoce los pisos del cerro')
 const senda=await importar('monserrateSendero'),L=await importar('monserrateLineas'),cota=()=>altura(p.x,p.z)+piso.offset+(piso.enCerro?0:piso.apoyo())
 await piso.preparar(2960,7710)
 // Las celdas de las entradas y las salidas, con sus predios, árboles y carros quietos.
 const espacio=await importar('espacio'),{descomprimir}=await importar('chico')
 for(const id of ['norte/11_30','norte/11_31','norte/12_31','urbana/13_28','urbana/13_29','urbana/14_29']){
  const [vias,predios,zonas,arboles]=await descomprimir(await readFile(new URL('ciudad/'+id+'.bin',base)))
  for(const q of [...vias.map(v=>v[3]),...predios.map(v=>v[3]),...zonas.map(v=>v[1]),arboles].flat()){q[0]/=10;q[1]/=10}
  espacio.registrar(id.split('/')[1],[vias,predios,zonas,arboles])
 }
 const llegar=(x,z,a=0)=>{Object.assign(p,{x,z,a,seat:null,v:0});piso.instalar()}
 // Un paso del juego hacia el punto; devuelve si chocó.
 function paso(x,z,dt=.03,corre=true){p.a=atan2(x-p.x,p.z-z);return control.step(dt,1,0,false,corre,piso)}
 function ir(x,z,que,cerca=.12){
  const n=ceil(hypot(x-p.x,z-p.z)/.05)+40;let y=cota()
  for(let i=0;i<n&&hypot(x-p.x,z-p.z)>cerca;i++){
   const d=hypot(x-p.x,z-p.z),hit=paso(x,z,Math.min(.016,d/5.25))
   assert.ok(!hit,`${que}: choca en (${p.x.toFixed(1)}, ${p.z.toFixed(1)}) a ${cota().toFixed(1)}`)
   assert.ok(abs(cota()-y)<.35,`${que}: escalón de ${(cota()-y).toFixed(2)} m en (${p.x.toFixed(1)}, ${p.z.toFixed(1)})`);y=cota()
  }
  assert.ok(hypot(x-p.x,z-p.z)<=cerca+.01,`${que}: no llega a (${x.toFixed(1)}, ${z.toFixed(1)})`)
 }

 // 1. Sendero, corriendo por un carril y volviendo por el otro.
 const LARGO=senda.LARGO,en=(s,d)=>{const [x,z,u,v]=senda.punto(s);return [x-v*d,z+u*d]}
 assert.ok(LARGO>2100&&LARGO<2300,'El camino mide unos 2,2 km')
 llegar(...en(.5,0));assert.ok(piso.enCerro,'El portón empieza sobre la losa')
 let sube=0
 for(const sentido of [1,-1]){
  const inicio=cota();let previa=cota()
  for(let s=2;s<LARGO-1;s+=1.5){const t=sentido>0?s:LARGO-s;ir(...en(t,0),`Sendero, metro ${t.toFixed(0)}`,.2);assert.ok(piso.enCerro,'Se pierde el piso en el metro '+t.toFixed(0));sube=max(sube,abs(cota()-previa));previa=cota()}
  assert.ok(abs(cota()-inicio)>440,'Sube y baja los 450 m')
 }
 assert.ok(sube<1.3,'Ninguna rampa imposible: '+sube.toFixed(2)+' m en 1,5 m')
 // La llegada empalma con la cumbre a ras.
 const fin=comun.llegadaSendero;assert.ok(abs(senda.cotaSendero(LARGO)-altura(...fin)-.25)<.06,'Entrega a la cota acordada')
 // Nadie se cae por el borde: empujar contra los dos lados en cada tramo.
 for(let s=5;s<LARGO-5;s+=9)for(const l of [-1,1]){llegar(...en(s,0));const y=cota();for(let i=0;i<22;i++)paso(...en(s,l*30),.03);assert.ok(piso.enCerro&&abs(cota()-y)<1.2,`Se sale por el borde en el metro ${s}`)}

 // Se entra caminando por el portón y arriba se sale al terreno.
 {const [x,z,u,v]=senda.punto(0);llegar(x-u*3,z-v*3);assert.ok(!piso.enCerro);ir(...en(3,0),'Entrada por el portón');assert.ok(piso.enCerro,'Pasa del andén a la losa')
  const [X,Z,U,V]=senda.punto(LARGO);llegar(...en(LARGO-3,0));ir(X+U*1.5,Z+V*1.5,'Salida a la cumbre');assert.ok(!piso.enCerro,'Pasa de la losa al terreno')}

 // 2. Las dos líneas, ida y vuelta.
 const {T,F,tel,fun}=L,cuadro=(dt=.05)=>{piso.actualizar(dt);control.step(dt,0,0,false,false,piso)}
 function viajar(q,puerta,anden,arriba){
  const nombre=q.id+(arriba?' subiendo':' bajando')
  // En el andén, esperar a que haya coche con las puertas abiertas.
  let c=null,t=0
  for(;t<400;t+=.05){cuadro();c=q.coches.find(c=>(c.t<L.CRUCE)===arriba);if(q.marcha<0&&q.apertura>.95&&q.reloj>5)break}
  assert.ok(t<400,nombre+': no llega el coche')
  const [,d]=q.L.td(p.x,p.z),s=q.L.xz(puerta(c),d);ir(...s,nombre+', andén');ir(...q.L.xz(puerta(c),c.d),nombre+', puerta')
  piso.actualizar(.02);assert.equal(L.aBordo()?.c,c,nombre+': queda a bordo')
  const y0=cota();let quieto=0,maximo=0,duracion=0,previo=cota()
  for(t=0;t<260;t+=.05){
   cuadro();const b=L.aBordo();assert.ok(b,nombre+': se cae del coche a los '+t.toFixed(0)+' s')
   if(q.marcha>=0){duracion+=.05;maximo=max(maximo,abs(cota()-previo));quieto=max(quieto,hypot(b.t,b.d-c.d))}
   previo=cota();if(q.marcha<0&&duracion>10&&q.apertura>.95)break
  }
  assert.ok(duracion>100&&duracion<200,`${nombre}: ${duracion.toFixed(0)} s de viaje`)
  assert.ok(maximo<.35,nombre+': sin saltos de cota');assert.ok(abs(cota()-y0)>420,nombre+': cambia de estación')
  piso.arrastrar([0,0,0,0])
  const e=anden(c);ir(...q.L.xz(puerta(c),c.d),nombre+', a la puerta');ir(...e,nombre+', baja al andén');piso.actualizar(.02)
  assert.equal(L.aBordo(),null,nombre+': ya no va a bordo');assert.ok(piso.enCerro,nombre+': de pie en el andén')
 }
 // Teleférico: del patio, por la escalera, al andén; arriba, por el corredor, a la puerta de la cumbre.
 llegar(2953.4,7731.8);assert.ok(!piso.enCerro);ir(...T.xz(-2.6,2.5),'Del andén de la calle a la escalera');ir(...T.xz(4.3,.94),'Escalera de abajo');ir(...T.xz(16.8,0),'Escalera de abajo')
 viajar(tel,c=>c.t,c=>T.xz(c.t,0),true);assert.ok(p.z<7300,'Termina en la estación de arriba')
 for(const [t,d] of [[620.3,0],[622.3,2],[622.3,5.4],[618,5.4],[612.2,6]])ir(...T.xz(t,d),'Salida del teleférico')
 assert.ok(abs(cota()-altura(p.x,p.z)-.25)<.25,'La puerta empalma con el terreno de la cumbre')
 ir(...T.xz(611.9,7.9),'Del corredor a la cumbre');assert.ok(!piso.enCerro,'Sale del teleférico al terreno');ir(...T.xz(612.2,6),'Vuelve a entrar');assert.ok(piso.enCerro)
 for(const [t,d] of [[618,5.4],[622.3,5.4],[622.3,2],[620.3,0],[617.8,0]])ir(...T.xz(t,d),'Regreso al andén')
 viajar(tel,c=>c.t,c=>T.xz(c.t,0),false);assert.ok(p.z>7690,'Vuelve a la estación de abajo')
 // Funicular: por el ramal de la escalera, al andén escalonado; arriba, al rellano y la puerta.
 for(const q of [T.xz(16.8,0),T.xz(15.1,-.6),T.xz(15.1,-6.2),F.xz(8.6,2.2)])ir(...q,'Ramal del funicular')
 viajar(fun,c=>c.t+1.05/hypot(1,c.m),c=>F.xz(c.t+1.05/hypot(1,c.m),-2.2),true)
 for(const [t,d] of [[632.5,-2.2],[635.5,-6],[635.8,-8.3]])ir(...F.xz(t,d),'Rellano del funicular')
 assert.ok(hypot(p.x-comun.funicular.puerta[0],p.z-comun.funicular.puerta[1])<.6&&abs(cota()-altura(...comun.funicular.puerta)-.25)<.06,'En la puerta de la cumbre')
 ir(...F.xz(635.8,-11),'Del rellano a la cumbre');assert.ok(!piso.enCerro,'Sale del funicular al terreno');ir(...F.xz(635.8,-8.3),'Vuelve al rellano');assert.ok(piso.enCerro)
 for(const [t,d] of [[635.5,-6],[632.5,-2.2],[629,-2.2]])ir(...F.xz(t,d),'Regreso al funicular')
 viajar(fun,c=>c.t+1.05/hypot(1,c.m),c=>F.xz(c.t+1.05/hypot(1,c.m),2.2),false);assert.ok(p.z>7690,'Vuelve a la estación de abajo')
 // El salto de las fotos lleva al jugador con la cabina.
 llegar(...T.xz(18,0));for(let i=0;i<9000&&!(tel.marcha<0&&!tel.arriba&&tel.apertura>.95);i++)cuadro()
 llegar(...T.xz(22,-2.75));piso.actualizar(.02);assert.ok(L.aBordo(),'Aparece dentro de la cabina quieta')
 L.adelantar('teleferico',75);cuadro();assert.ok(L.aBordo()&&cota()-altura(p.x,p.z)>20,'A media altura, a bordo')
 // 3. El matorral llena la ladera y no se mete en la losa, en la vía ni en el paso de las cabinas.
 const M=await importar('monserrateMonte'),{sitioLibre}=await importar('subidaMonserrate'),libre=sitioLibre(altura),dentro={losa:0,riel:0,cabina:0};let matas=0,hojas=0
 const revisar=(m,q)=>{for(const [x,y,z] of q){
  hojas++
  const s=senda.cercano(x,z,y);if(s&&Math.abs(s[1])<senda.MEDIO-.15&&y>senda.losa(s[0])+.1&&y<senda.losa(s[0])+1.9)dentro.losa++
  const [t,d]=F.td(x,z);if(t>24&&t<400&&abs(d)<1.3+L.desvio(t)&&y>L.cotaRiel(t)+.1&&y<L.cotaRiel(t)+3.5)dentro.riel++
  const [a,b]=T.td(x,z);if(a>30&&a<604&&abs(b)<4.1&&y>L.cable(a)-L.COLGANTE-1)dentro.cabina++
 }}
 for(const [i,j] of M.losetas())matas+=M.dibujarMonte({face:revisar},i,j,2,altura,libre).matas
 assert.ok(matas>20000,'Matorral cerrado: '+matas);assert.deepEqual(dentro,{losa:0,riel:0,cabina:0},'Hojas que estorban')
 console.log(`Monserrate: ${LARGO.toFixed(0)} m de sendero y ${senda.peldaños} peldaños en los dos sentidos; teleférico y funicular, ida y vuelta; ${matas} matas sin estorbar`)
}finally{await rm(tmp,{recursive:true,force:true})}
process.exit(0)
