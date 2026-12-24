// La gente de TransMilenio entre la ciudad y la estación, con el relieve, los
// puentes, los edificios y las cebras del juego.
//   node source/prueba_caminosTM.mjs [--solo texto] [--detalle] [--rapida]
// 1. Todos los caminos: pasos por el tablero sin saltos, andén libre y calzada
//    solo sobre una cebra. 2. Vida en estaciones de varias troncales: gente en
//    los dos sentidos, de la calle al andén y al revés, pies en el piso, nadie
//    aparece ni desaparece a la vista y nadie se mete frente a un carro.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {calzada,cargarZona,enCebra,espacio,relieve,solido} from './transmilenio/ciudad_a_pie.mjs'
const {caminosTM}=await import('../dist/caminosTM.js'),{estacionesTM,piezaEn,sueloSalida}=await import('../dist/pisoTM.js'),{pasarelas}=await import('../dist/pasarelas.js')
const {ALTO,ANDEN,CALZADA,ESTACION,FUERA,LEJOS,PUENTE,SEESFUMA,anchoEn,cotaCamino,hayPaso,punto,rutasTM,tramoDe}=await import('../dist/afueraTM.js')
const {offsetPuente,permitePuente}=await import('../dist/viaductos.js')
const {ocupantesBus,pasajerosTM}=await import('../dist/pasajerosTM.js'),{gruposPuertas}=await import('../dist/estacionTM.js'),{aforoTM}=await import('../dist/pasosTM.js')
const {abs,atan2,cos,hypot,max,min,sin}=Math,altura=relieve.altura
const arg=(k,d)=>{const i=process.argv.indexOf(k);return i<0?d:process.argv[i+1]},solo=arg('--solo',''),detalle=process.argv.includes('--detalle'),rapida=process.argv.includes('--rapida'),aFondo=!!process.env.PROBAR_A_FONDO||!!solo
const fallas=[],falla=t=>{fallas.push(t)}
const puente=pasarelas(T,new T.Scene(),altura),abiertas=estacionesTM.filter(e=>e.abierta&&(!solo||e.nombre.includes(solo)))
async function cargarEstacion(e){
 let x0=e.x,x1=e.x,z0=e.z,z1=e.z
 for(const [,ramas] of caminosTM[e.id]??[])for(const [,,q] of ramas)for(let i=0;i<q.length;i+=3){const x=e.x+q[i]/10,z=e.z+q[i+1]/10;x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z)}
 for(let x=x0-40;x<x1+240;x+=200)for(let z=z0-40;z<z1+240;z+=200)await relieve.cargarPagina(min(x,x1+40),min(z,z1+40))
 return [x0,z0,x1,z1]
}
// Cerca de una vuelta la losa sigue en la cuña de la esquina, que no es de ningún tramo.
const enVuelta=(R,s,i)=>[i,i+1].some(j=>j>0&&j<R.n-1&&abs(R.S[j]-s)<1.6&&abs(R.T[j-1][0]*R.T[j][1]-R.T[j-1][1]*R.T[j][0])>.17)
const cercaCebra=(x,z)=>[[0,0],[.7,0],[-.7,0],[0,.7],[0,-.7]].some(([a,b])=>enCebra(x+a,z+b))
const correr=g=>{for(;;){const r=g.next();if(r.done)return r.value}}
// ¿Pisa una losa quien va por encima de un puente vial? Se le pregunta al piso del jugador.
const enLosa=(x,z,a,y,antes=y)=>{const g=altura(x,z);return permitePuente(x,z,a,antes-g,true)&&abs(offsetPuente(x,z,a,antes-g,true)+ALTO[CALZADA]-y+g)<=.2}
// ---- Cruce con carros: casos sueltos ------------------------------------------
{
 const A=[0,0],B=[8,0],c=(x,z,a,marcha,mas={})=>[{lista:[{x,z,a,marcha,...mas}]}]
 assert.ok(hayPaso(A,B,1.3,[]))
 assert.ok(!hayPaso(A,B,1.3,c(4,30,0,10)),'carro a 3 s')
 assert.ok(hayPaso(A,B,1.3,c(4,-30,0,10)),'el carro ya pasó')
 assert.ok(hayPaso(A,B,1.3,c(4,74,0,6)),'carro lejos')
 assert.ok(!hayPaso(A,B,1.3,c(4,.5,0,0)),'carro quieto sobre la cebra')
 assert.ok(!hayPaso(A,B,1.3,c(4,6,0,0)),'carro que puede arrancar')
 assert.ok(hayPaso(A,B,1.3,c(4,6,0,0),6),'carro detenido que cede')
 assert.ok(!hayPaso(A,B,1.3,[{lista:[{x:4,z:-50,a:Math.PI,v:11}],tm:true}]),'bus que viene del otro lado')
 assert.ok(hayPaso(A,B,1.3,c(4,30,0,10,{nivel:-5})),'carro por el paso inferior')
 assert.ok(!hayPaso(A,B,1.3,c(4,30,0,10,{nivel:6}),0,6),'cebra sobre un puente: carro del puente')
 assert.ok(hayPaso(A,B,1.3,c(4,30,0,10),0,6),'cebra sobre un puente: carro de abajo')
}
// ---- 1. Caminos ------------------------------------------------------------------
const cuenta={estaciones:0,conPuente:0,conCebra:0,transbordo:0,caminos:0,km:0,sinCalle:[],perdidos:0}
for(const e of rapida?[]:abiertas){
 cuenta.estaciones++
 const datos=caminosTM[e.id];if(!datos){cuenta.sinCalle.push(e.nombre);continue}
 await cargarZona(...await cargarEstacion(e))
 const rutas=correr(rutasTM(e,altura,puente)),hojas=datos.flatMap(([,r])=>r).filter(r=>r[1]).length
 if(rutas.length<hojas){cuenta.perdidos+=hojas-rutas.length;falla(`${e.nombre}: ${hojas-rutas.length} caminos con el tablero roto`)}
 const calle=rutas.filter(R=>R.hasta<0)
 if(calle.some(R=>R.K.includes(PUENTE)))cuenta.conPuente++
 if(calle.some(R=>!R.K.includes(PUENTE)))cuenta.conCebra++
 if(rutas.some(R=>R.hasta>=0))cuenta.transbordo++
 if(!calle.length)cuenta.sinCalle.push(e.nombre)
 const lugar=[0,0],mal={}
 const nota=(k,x,z)=>{mal[k]??=[0,x.toFixed(1),z.toFixed(1)];mal[k][0]++}
 for(const R of rutas){
  // A diario todos por el eje y uno de cada cinco también por los bordes.
  const lados=aFondo||cuenta.caminos%5===0?[-1,0,1]:[0]
  cuenta.caminos++;cuenta.km+=R.largo/1000
  for(const f of lados){
   let previa=null,i=0
   for(let s=.02;s<R.largo;s+=.5){
    i=tramoDe(R,s,i);punto(R,s,f*anchoEn(R,s,i),i,lugar)
    const [x,z]=lugar,k=R.K[i],y=cotaCamino(e,R,s,i,x,z,altura,puente,previa??undefined)
    if(previa!==null&&abs(y-previa)>(enVuelta(R,s,i)||enVuelta(R,max(.02,s-.5),i)?1.1:k===PUENTE||R.K[max(0,i-1)]===PUENTE?.7:.35)){nota('salto de cota',x,z);if(detalle)console.log('salto',e.nombre,(y-previa).toFixed(2),'s',s.toFixed(1),'lado',f,'vueltas en',R.S.map((v,j)=>[v,j]).filter(([v])=>abs(v-s)<4).map(([v,j])=>v.toFixed(1)+':'+(j&&j<R.n-1?(R.T[j-1][0]*R.T[j][1]-R.T[j-1][1]*R.T[j][0]).toFixed(2):'')).join(' '))}
    if(k===PUENTE&&!(puente.piso(x,z,y-altura(x,z))>0)&&!piezaEn(e,x,z)&&s<R.pie-.3&&!enVuelta(R,s,i))nota('fuera del tablero',x,z)
    // Por encima de un puente vial los pies van donde los llevaría el jugador: sobre una losa de verdad.
    if(s<R.sobre&&k!==ESTACION&&!enLosa(x,z,atan2(R.T[i][0],-R.T[i][1]),y,previa??y))nota('sin losa bajo los pies',x,z)
    if(k===CALZADA&&f===0&&s>3&&!cercaCebra(x,z))nota('calzada sin cebra',x,z)
    if(k===ANDEN&&f===0&&espacio.calleCercana(x,z)[0]<-.35&&!cercaCebra(x,z))nota('andén sobre la calzada',x,z)
    if(k>=ANDEN&&f===0&&s>R.pie+1.5&&s<R.largo-1&&solido(x,z,.12,max(.29,y-altura(x,z))))nota('obstáculo',x,z)
    previa=y
   }
  }
 }
 for(const [k,[n,x,z]] of Object.entries(mal))falla(`${e.nombre}: ${k} (${n}) en ${x},${z}`)
}
cuenta.km=+cuenta.km.toFixed(1)
console.log(cuenta)
// Una página del relieve que llega tarde mueve el tablero: los pies lo siguen.
if(!solo){
 const e=estacionesTM.find(e=>e.nombre.startsWith('CAN - '));await cargarEstacion(e)
 let alza=0,rev=1;const suelo=(x,z)=>altura(x,z)+alza*(1+.2*sin(x*.05)),tablero=pasarelas(T,new T.Scene(),suelo)
 const figuras={claves:['a'],modelos:[],CERCA:4,MEDIA:14,completo:true,ocultar(){},dibujar(){}}
 const g=pasajerosTM(null,null,suelo,{figuras,movil:false,semilla:3,tanda:1e9,puente:tablero,revision:()=>rev}),p={x:e.x,z:e.z,a:0}
 for(let c=0;c<200;c++){if(c===40){alza=1.4;rev++}g.actualizar(p,1/20,[],.5)}
 const st=g.activas.find(s=>s.e===e);let n=0
 for(const q of st.fuera)if(q.R.K[q.seg]===PUENTE&&q.s>1&&q.s<q.R.pie-1&&!enVuelta(q.R,q.s,q.seg)){n++;const h=tablero.piso(q.x,q.z,q.y-suelo(q.x,q.z));assert.ok(h>0&&abs(h+suelo(q.x,q.z)-q.y)<.03,'pies en la cota vieja a '+q.s.toFixed(0)+' m')}
 assert.ok(n>5,'nadie en el puente');console.log('relieve tardío:',n,'personas en el tablero')
}
// ---- 2. Vida --------------------------------------------------------------------
const figuras=()=>({claves:['a','b','c','d','e','f'],modelos:[],CERCA:4,MEDIA:14,completo:true,construir:()=>true,ocultar(){},dibujar(l,n){this.n=n}})
// A diario: puente, varias cebras, hora pico y portal. Las demás (Ricaurte, con transbordo), a fondo.
// El tercer dato son los segundos; con menos de 330 no se exige completar el viaje.
const diarios=[['Minuto De Dios',.5],['Country Sur',.5],['Restrepo',.74,90],['Portal Norte',.5,60]]
const casos=!aFondo?diarios:solo?abiertas.map(e=>[e.nombre,.5]):[['Alcalá',.5],['Calle 100 - ',.32],['Ricaurte',.74],['CAN - ',.5],['General Santander',.5],['Banderas',.5],['Avenida Chile',.74],['Minuto De Dios',.5],
 ['Calle 72 - ',.5],['Puentelargo',.5],['Flores',.5],['Restrepo',.74],['Country Sur',.5],['Zona Industrial',.5],['Av. 39',.32],['Portal Norte',.5]]
const dt=1/15,medidas=[]
for(const [nombre,hora,corto] of casos){
 const e=estacionesTM.find(e=>e.abierta&&e.nombre.startsWith(nombre))??estacionesTM.find(e=>e.abierta&&e.nombre.includes(nombre));assert.ok(e,nombre)
 await cargarEstacion(e)
 const gente=pasajerosTM(null,null,altura,{figuras:figuras(),movil:false,semilla:e.id,tanda:1e9,puente}),abordo=ocupantesBus(gente)
 const p={x:e.x+3,z:e.z,a:e.a},grupos=gruposPuertas(e)
 // Carros que pasan por cada cebra, uno cada 9 s por sentido.
 const carros=[],calle={vehiculos:[{lista:carros}],peatones:[],conduce:0}
 gente.actualizar(p,dt,[],hora,calle)
 const st=gente.activas.find(s=>s.e===e);assert.ok(st?.listo,nombre+' sin plano')
 for(let i=gente.activas.length;i--;)if(gente.activas[i]!==st)gente.activas.splice(i,1)
 const cebras=[],lugar=[0,0]
 for(const R of st.rutas)for(const [a,b] of R.cruces){
  const i=tramoDe(R,a),x=(punto(R,a,0,i,lugar)[0]+punto(R,b,0,tramoDe(R,b),lugar)[0])/2,A=[...punto(R,a,0,i,lugar)],B=[...punto(R,b,0,tramoDe(R,b),lugar)],m=[(A[0]+B[0])/2,(A[1]+B[1])/2]
  if(hypot(B[0]-A[0],B[1]-A[1])>4&&!cebras.some(c=>hypot(c.m[0]-m[0],c.m[1]-m[1])<9))cebras.push({m,nivel:a<R.sobre?sueloSalida(e,altura)(...m)-altura(...m):0,a:Math.atan2(-(B[1]-A[1]),-(B[0]-A[0]))})
 }
 const vistos=new Map(),n={entraron:0,salieron:0,aparecen:0,desaparecen:0,roces:0,sinPiso:0,fueraDeRuta:0,atropellos:0,minVan:1e9,enPuente:[],minVienen:1e9},tiempos=[],segundos=corto??(rapida?120:330),flota=[]
 const historia=new Map();let turno=0,cerca=1e9
 for(let c=0,activa=true;c<segundos/dt&&activa;c++){
  const t=c*dt
  // El jugador espera en la estación, sale por el puente o la cebra y mira a los lados.
  if(t>60&&st.deCalle.length){const R=st.deCalle[0],s=min(R.largo-1,R.pie+45,(t-60)*1.6),i=tramoDe(R,s);punto(R,s,0,i,lugar);p.x=lugar[0];p.z=lugar[1];p.a=Math.atan2(R.T[i][0],-R.T[i][1])+.6*sin(t*.4)+(t>190&&t%60<12?Math.PI:0)}
  if(grupos.length&&t>=turno*14){const g=grupos[turno*5%grupos.length];if(!flota.some(b=>hypot(b.x-g.x,b.z-g.z)<24)){const u=sin(g.a+Math.PI/2),v=-cos(g.a+Math.PI/2);flota.push({turno,x:g.x+u*1.45,z:g.z+v*1.45,a:g.a,b:g.a,desde:t+3,porLlegar:30,ladoParada:-1,g})}turno++}
  const detenidos=[]
  for(let i=flota.length;i--;){const b=flota[i],k=t-b.desde;b.porLlegar=k<1?8-k*8:NaN;if(k>11)flota.splice(i,1);else if(k>1&&k<9.5)detenidos.push({id:b.turno,pieza:b.g.pieza,x:b.x,z:b.z,a:b.a,b:b.b,abierta:min(1,(k-1)/.6,(9.5-k)/.6),resta:9.5-k,bus:b})}
  if(c%135===0)for(const q of cebras.slice(0,6))carros.push({x:q.m[0]-sin(q.a)*70,z:q.m[1]+cos(q.a)*70,a:q.a,marcha:9,nace:t,nivel:q.nivel})
  for(let i=carros.length;i--;){
   const q=carros[i]
   // Frenan como movilidad.js: solo por quien ya va sobre su carril.
   let tope=9;for(const o of gente.cruzando){const x=o.x-q.x,z=o.z-q.z,f=x*sin(q.a)-z*cos(q.a);if(f>0&&f<25&&abs(x*cos(q.a)+z*sin(q.a))<1.5)tope=min(tope,f<3.3?0:Math.sqrt(6.5*(f-3.3)))}
   q.marcha=max(tope,q.marcha-8*dt);if(tope>q.marcha)q.marcha=min(tope,q.marcha+3*dt)
   q.x+=sin(q.a)*q.marcha*dt;q.z-=cos(q.a)*q.marcha*dt;if(t-q.nace>40)carros.splice(i,1)
  }
  const u0=process.cpuUsage();abordo.actualizar(p,dt,flota,hora);gente.actualizar(p,dt,detenidos,hora,calle);const u=process.cpuUsage(u0);tiempos.push((u.user+u.system)/1000)
  activa=gente.activas.includes(st)
  const ahora=new Set()
  const aLaVista=(x,z)=>{const X=x-p.x,Z=z-p.z,d=hypot(X,Z);return d<LEJOS-3&&(d<13||X*sin(p.a)-Z*cos(p.a)>-3)}
  let van=0,vienen=0,sobre=0
  for(const q of st.fuera){
   ahora.add(q);if(q.g>0)van++;else vienen++
   if(!vistos.has(q)&&c&&!st.gente.includes(q)&&!vistos.get(q)&&aLaVista(q.x,q.z)&&!historia.has(q)){n.aparecen++;n.donde??=[q.x-p.x,q.z-p.z,t]}
   let h=historia.get(q);if(!h||h.id!==q.nace_)historia.set(q,h={calle:false,dentro:false,id:q.nace_})
   const R=q.R;if(q.s>R.pie+15&&q.g<0)h.calle=true
   if(h.dentro&&q.g>0&&q.s>R.pie+15&&!h.salio){h.salio=true;n.salieron++}
   if(q.estado!==FUERA)continue
   const g=altura(q.x,q.z),k=R.K[q.seg]
   if(k===PUENTE){sobre++;const piso=puente.piso(q.x,q.z,q.y-g);if(!piso&&!piezaEn(e,q.x,q.z)&&q.s<R.pie-.3&&!enVuelta(R,q.s,q.seg)||piso&&abs(piso+g-q.y)>(enVuelta(R,q.s,q.seg)?.6:.12))n.sinPiso++}
   else if(k!==ESTACION&&q.s<R.sobre-.5){if(!enLosa(q.x,q.z,atan2(R.T[q.seg][0],-R.T[q.seg][1]),q.y))n.sinPiso++}
   else if(k!==ESTACION&&(q.y-g<.12||q.y-g>.5)&&abs(q.s-R.pie)>1)n.sinPiso++
   if(q.s>3&&abs(q.l)>anchoEn(R,q.s,q.seg)+.45||q.s<0||q.s>R.largo){n.fueraDeRuta++;n.fuera1??=[q.s,q.l,anchoEn(R,q.s,q.seg),q.v,q.R.boca,R.S[q.seg],R.S[q.seg+1]].map(v=>+v.toFixed(2)).join()}
   if(q.activo)for(const v of carros){const X=q.x-v.x,Z=q.z-v.z;if(v.marcha>1&&abs(X*cos(v.a)+Z*sin(v.a))<1&&abs(X*sin(v.a)-Z*cos(v.a))<2.3){n.atropellos++;if(detalle)console.log('atropello',t.toFixed(1),q.id,q.g,q.s.toFixed(1),q.l.toFixed(2),q.v.toFixed(2),'cruza',q.cruza,'carro',v.marcha.toFixed(1),(X*sin(v.a)-Z*cos(v.a)).toFixed(1),(X*cos(v.a)+Z*sin(v.a)).toFixed(1),q.demora.toFixed(1))}}
  }
  if(activa&&c%15===0&&st.bocas.some(b=>b.puente))n.enPuente.push(sobre)
  if(activa){n.minVan=min(n.minVan,van);n.minVienen=min(n.minVienen,vienen)}
  if(c%10===0)for(const a of st.fuera)for(const b of st.fuera)if(a.id<b.id&&abs(a.y-b.y)<1.5){const d=hypot(a.x-b.x,a.z-b.z);cerca=min(cerca,d);if(d<.24){n.roces++;if(detalle)console.log('roce',t.toFixed(1),d.toFixed(2),...[a,b].map(q=>[q.id,q.g,q.estado,q.s.toFixed(1),q.l.toFixed(2),q.v.toFixed(2),q.par?.id??'',q.permiso>0?'permiso':'',q.R.K[q.seg]].join('/')))}}
  for(const q of st.gente){
   ahora.add(q);let h=historia.get(q);if(!h)historia.set(q,h={calle:false,dentro:false})
   if(h.calle&&!h.dentro&&q.estado===1&&q.lugar)n.entraron++
   if(q.estado===1||q.estado===7)h.dentro=true
  }
  for(const [q,v] of vistos)if(!ahora.has(q)&&!q.bus){if(v.fuera&&aLaVista(v.x,v.z)&&abs(t-60.5)>.6){ // a los 60 s la prueba salta de sitio
    n.desaparecen++;n.donde2??=[v.x-p.x,v.z-p.z,v.estado,t]}historia.delete(q);vistos.delete(q)}
  for(const q of ahora)vistos.set(q,{x:q.x,z:q.z,fuera:q.afuera,estado:q.estado})
 }
 tiempos.sort((a,b)=>a-b)
 if(n.enPuente.length){const l=n.enPuente.sort((a,b)=>a-b),b=st.bocas.filter(b=>b.puente).length;n.enPuente=`mín ${l[0]} mediana ${l[l.length>>1]} máx ${l.at(-1)} en ${b} puente(s)`;if(l[l.length>>1]<(aforoTM(e,hora)<12?1:8))falla(`${nombre}: ${n.enPuente}`)}else n.enPuente='no hay'
 const deCalle=st.deCalle.length>0,f=gente.estado(),cpu=+tiempos[tiempos.length>>1].toFixed(3)
 medidas.push(cpu)
 console.log(e.nombre,{hora,espera:aforoTM(e,hora),caminos:st.rutas.length,puente:st.rutas.some(R=>R.K.includes(PUENTE)),cebra:cebras.length,fuera:st.fuera.length,dentro:f.personas,...n,cerca:+cerca.toFixed(2),p50:cpu,p95:+tiempos[Math.floor(tiempos.length*.95)].toFixed(3),max:+tiempos.at(-1).toFixed(1)})
 if(deCalle&&(!n.minVan||!n.minVienen))falla(nombre+': en algún momento no hay gente en los dos sentidos')
 if(deCalle&&!rapida&&!corto&&(!n.entraron||!n.salieron))falla(`${nombre}: ${n.entraron} llegaron de la calle al andén y ${n.salieron} del andén a la calle`)
 for(const k of ['aparecen','desaparecen','sinPiso','fueraDeRuta','atropellos'])if(n[k])falla(`${nombre}: ${k} ${n[k]}`)
 // Se admite que en un apretón dos se rocen: menos de 3 % de las muestras.
 if(n.roces>segundos*1.5*.03)falla(`${nombre}: ${n.roces} roces`)
 // Cuadros de 1/15 s y jugador andando: holgado frente al límite de 1 ms a 30 cuadros.
 if(cpu>2)falla(`${nombre}: ${cpu} ms de mediana`)
}
if(fallas.length)console.log(fallas.length+' fallas\n'+fallas.join('\n'))
assert.equal(fallas.length,0)
console.log('Caminos y gente entre la ciudad y las estaciones OK')
