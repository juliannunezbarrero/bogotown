// node source/prueba_cierreBavaria.mjs
// Cierre de la Cra 13A bajo la plaza del Parque Central Bavaria (cierreBavaria.js):
// la vía pasa bajo la losa con la física del juego (offsetPaso, pasoDeRuta,
// permitePaso), las personas caminan sobre ella (pasarelas.piso) y ninguna
// pieza invade la calzada, los andenes ni el suelo de la ciudad.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import {sectorUrbano} from '../dist/urbana.js'
import {asignarNiveles,excavado,offsetPaso,pasoDeRuta,permitePaso,recorteDesniveles} from '../dist/desniveles.js'
import * as m from '../dist/cierreBavaria.js'
import {pasarelas} from '../dist/pasarelas.js'
import {dibujar as dibujarCentro} from '../dist/centroIntegral.js'

const archivo=p=>readFile(new URL('../dist/'+p,import.meta.url))
const fetchReal=globalThis.fetch
globalThis.fetch=async p=>new Response(await archivo(p))
const {abs,hypot,max,min,atan2,sin,cos}=Math
const celda=async id=>{
 const [i,j]=id.split('_').map(Number)
 return JSON.parse(gunzipSync(await archivo('ciudad/'+(sectorUrbano(i,j)?'urbana':'norte')+'/'+id+'.bin')))
}
try{
 await cargarPagina(1290,6790)
 const rumbo=(s,sentido)=>{const [x,z]=m.punto(s),[X,Z]=m.punto(s+sentido*.5);return atan2(X-x,-(Z-z))}
 // Punto del eje prolongado más allá de los extremos (calzadas de superficie).
 const pt=(s,d=0)=>{
  if(s>=0&&s<=m.largo)return m.punto(s,d)
  const [a,b]=s<0?[m.punto(0,d),m.punto(1,d)]:[m.punto(m.largo,d),m.punto(m.largo-1,d)],k=s<0?-s:s-m.largo
  return [a[0]+(a[0]-b[0])*k,a[1]+(a[1]-b[1])*k]
 }

 // 1. Una sola vía pasa a nivel −2: no se dibuja a ras y el tráfico usa pasoDeRuta.
 {
  const d=await celda('5_27'),antes=d[0].map(v=>v[6])
  asignarNiveles(d[0],'5_27')
  const cambiadas=d[0].filter((v,i)=>v[6]!==antes[i])
  assert.equal(cambiadas.length,1,'una sola vía cambia de nivel')
  const [v]=cambiadas
  assert.equal(`${v[0]}/${v[1]}/${v[2]}/${v[3][0]},${v[3].at(-1)}`,m.claveVia)
  assert.equal(v[6],-2)
  assert.deepEqual(v[3].map(([x,z])=>[x/10,z/10]),m.eje,'el eje del módulo es el de la vía')
  assert.ok(!(abs(v[6]||0)<2),'ciudad.js deja de dibujarla a ras (sin duplicar la vía)')
  console.log('vía',m.claveVia,'nivel',v[6],'largo',m.largo.toFixed(2),'m')
 }

 // 2. Rasante: la del módulo, a ras en los extremos, sin tramos sueltos.
 for(const [i,[x,z,h]] of m.estaciones.entries()){
  const s=i===m.estaciones.length-1?m.largo:2*i
  assert.ok(abs(h-(m.rasante(s)-altura(x,z)))<.01,'cota del eje '+s)
 }
 assert.equal(m.estaciones[0][2],0);assert.equal(m.estaciones.at(-1)[2],0)

 // 3. Vehículos en ambos sentidos, con la continuidad de nivel de pisos.js
 // (nivelVial: offsetPaso con la rasante previa) y el tráfico (pasoDeRuta).
 const vehiculos=[]
 for(const sentido of [1,-1])for(const d of [-1.8,0,1.8]){
  let previo=0,peorSalto=0,peorCota=0,peorRuta=0,bloqueos=0,cotaPrevia=null,dondeSalto=null
  const s0=sentido>0?-12:m.largo+12,s1=sentido>0?m.largo+12:-12
  for(let s=s0;sentido>0?s<=s1:s>=s1;s+=sentido*.5){
   const sc=max(0,min(m.largo,s)),[x,z]=pt(s,d)
   const a=rumbo(sc,sentido),h=offsetPaso(x,z,a,previo)
   const ruta=pasoDeRuta(x,z,a)
   if(!permitePaso(x,z,a,h))bloqueos++
   const cota=altura(x,z)+h
   if(cotaPrevia!==null&&abs(cota-cotaPrevia)>peorSalto){peorSalto=abs(cota-cotaPrevia);dondeSalto=s}
   cotaPrevia=cota
   if(s>=0&&s<=m.largo){
    // El tráfico coincide con la calzada dibujada; el jugador conserva la rasante
    // previa al entrar por la boca (desniveles.buscar) y puede diferir unos centímetros.
    peorRuta=max(peorRuta,abs(ruta+altura(x,z)-m.cotaVia(x,z,altura)))
    peorCota=max(peorCota,abs(h+altura(x,z)-m.cotaVia(x,z,altura)))
   }
   previo=h
  }
  vehiculos.push({sentido,d,peorSalto,peorCota,peorRuta,bloqueos})
  assert.equal(bloqueos,0,'calzada bloqueada '+sentido+' '+d)
  // Fuera del corredor manda la pendiente del relieve; dentro, la rasante (1,9 %).
  assert.ok(peorSalto<.08,'salto de cota en 0,5 m '+peorSalto.toFixed(3)+' en s='+dondeSalto)
  assert.ok(peorRuta<.01,'tráfico fuera de la calzada '+peorRuta.toFixed(3))
  assert.ok(peorCota<.05,'jugador fuera de la calzada '+peorCota.toFixed(3))
 }
 console.log('vehículos, ambos sentidos y tres carriles: peor salto de cota en 0,5 m',max(...vehiculos.map(v=>v.peorSalto)).toFixed(3),'m; desvío del tráfico',max(...vehiculos.map(v=>v.peorRuta)).toFixed(3),'m y del jugador',max(...vehiculos.map(v=>v.peorCota)).toFixed(3),'m')

 // 4. Gálibo: el camión NPR del tráfico (3,22 m de malla) sobre el plano de
 // rodadura y ninguna cara de la estructura dentro de la calzada ni del andén.
 const npr=3.22
 assert.ok(m.galibo-npr>=.9,'gálibo '+m.galibo)
 const caras=[]
 for(const n of [0,1,2]){
  const lista=[]
  for(const _ of m.dibujarCierre({face(mt,p,c,uv){lista.push({mt,p,c,uv})}},n,altura));
  caras.push(lista)
 }
 let invasiones=0,horizontales=0,bajoSuelo=0,libreMin=Infinity
 const mascara=m.mascara(),[mx,mz,mw,mh,tiras]=mascara,pixeles=new Uint8Array(mw*mh)
 for(let k=0;k<tiras.length;k+=2)pixeles.fill(1,tiras[k],tiras[k]+tiras[k+1])
 const enMascara=(x,z)=>{const i=Math.floor((x-mx)*4),j=Math.floor((z-mz)*4);return i>=0&&j>=0&&i<mw&&j<mh&&pixeles[j*mw+i]===1}
 for(const lista of caras)for(const {mt,p} of lista){
  for(const [x,y,z] of p){
   assert.ok([x,y,z].every(Number.isFinite))
   const {s,d}=m.local(x,z)
   if(s<0||s>m.largo)continue
   const piso=m.cotaVia(x,z,altura)+.185
   // Calzada: libre entre el asfalto y el gálibo, salvo asfalto y pintura.
   if(abs(d)<m.semiCalzada-.01&&y>piso+.03&&y<m.bajoVigas(s)-.001)invasiones++
   if(abs(d)<m.semiPaso)libreMin=min(libreMin,m.bajoVigas(s)-(m.cotaVia(x,z,altura)+m.rodadura))
   // Andén: 2,3 m libres sobre el ladrillo hasta 5,92 m del eje.
   if(abs(d)>m.semiCalzada+.01&&abs(d)<5.92&&y>piso+.15+.03&&y<piso+.15+2.3)invasiones++
  }
  // Superficies horizontales fuera de la máscara: por encima del suelo de la ciudad.
  const n=new T.Vector3().crossVectors(new T.Vector3(...p[1]).sub(new T.Vector3(...p[0])),new T.Vector3(...p[2]).sub(new T.Vector3(...p[0]))).normalize()
  if(abs(n.y)>.95&&n.y>0){
   horizontales++
   const cx=p.reduce((t,q)=>t+q[0],0)/p.length,cy=p.reduce((t,q)=>t+q[1],0)/p.length,cz=p.reduce((t,q)=>t+q[2],0)/p.length
   if(!enMascara(cx,cz)&&cy-altura(cx,cz)<.24)bajoSuelo++
  }
 }
 assert.equal(invasiones,0,'caras dentro de la calzada o del andén: '+invasiones)
 // Gálibo real sobre el plano de rodadura en todo el ancho, con la pendiente transversal del relieve.
 for(let s=m.bocaNorte;s<=m.bocaSur;s+=.5)for(let d=-m.semiPaso;d<=m.semiPaso;d+=.25){const [x,z]=m.punto(s,d);libreMin=min(libreMin,m.bajoVigas(s)-(m.cotaVia(x,z,altura)+m.rodadura))}
 assert.ok(libreMin-npr>=.6,'gálibo libre '+libreMin.toFixed(2))
 console.log('gálibo libre mínimo bajo las vigas',libreMin.toFixed(2),'m sobre el plano de rodadura; NPR',npr,'m')
 assert.equal(bajoSuelo,0,'superficies al nivel del suelo fuera del recorte: '+bajoSuelo)
 console.log('caras por nivel',caras.map(l=>l.length).join(' / '),'; horizontales',horizontales,'; 0 en la calzada, 0 en los andenes, 0 a ras del suelo de la ciudad')
 assert.ok(caras[0].length<caras[2].length&&caras[2].length<6000,'presupuesto de caras')

 // 5. El recorte sólo retira suelo: ningún volumen de centroIntegral dentro de la máscara.
 {
  const d=await celda('5_27')
  for(const p of d[1])for(const q of p[3]){q[0]/=10;q[1]/=10}
  let suelo=0,volumen=0
  for(const _ of dibujarCentro({face(mt,p){
   if(!p.some(([x,,z])=>enMascara(x,z)))return
   if(p.every(([,y])=>y<.6))suelo++;else volumen++
  }},{id:'5_27'},2,d,altura,T,{urbano:{}}));
  assert.equal(volumen,0,'volúmenes recortados por la máscara: '+volumen)
  console.log('centroIntegral en el corredor:',suelo,'caras de piso recortadas, 0 volúmenes')
  // Árboles: los del corredor salen por excavado(); ninguno queda en la estructura.
  let fuera=0,dentro=0
  for(const [x0,z0] of d[3]){
   const x=x0/10,z=z0/10,{s,d:l}=m.local(x,z)
   if(s<m.bocaNorte||s>m.bocaSur||abs(l)>m.bordeLosa+.5)continue
   if(excavado(x,z))fuera++;else dentro++
  }
  assert.equal(dentro,0,'árboles dentro de la losa');console.log('árboles retirados del corredor',fuera)
 }

 // 6. Máscara del suelo servida por recorteDesniveles para la celda 5_27.
 {
  const materiales={paving:new T.MeshLambertMaterial(),road:new T.MeshLambertMaterial()}
  const grupo=new T.Group(),losa=new T.Mesh(new T.PlaneGeometry(),materiales.paving)
  grupo.add(losa)
  recorteDesniveles(T,materiales)(grupo,5,27)()
  const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'void main() {}'}
  losa.material.onBeforeCompile(shader)
  const {width,height}=shader.uniforms.recorteMascara0.value.image
  assert.deepEqual([width,height],[mw,mh])
  for(let s=m.bocaNorte+5;s<m.bocaSur-5;s+=5)assert.ok(enMascara(...m.punto(s,0))&&excavado(...m.punto(s,0)),'corredor '+s)
 }

 // 7. A pie: mismas reglas que pisos.js (libre y actualizarPiso).
 const scene={add(){},remove(){}},peaton=pasarelas(T,scene,altura)
 const solidos=m.solidos(altura)
 const choca=(x,z,r=.29)=>solidos.some(([cx,cz,ancho,largo,giro])=>{
  const u=cos(giro),v=sin(giro),dx=x-cx,dz=z-cz,a=dx*u+dz*v,b=-dx*v+dz*u
  return abs(a)<ancho/2+r&&abs(b)<largo/2+r
 })
 function caminar(x,z,X,Z,{nivel=0,pasarela=0}={}){
  const pasos=Math.ceil(hypot(X-x,Z-z)/.08),a=atan2(X-x,-(Z-z))
  let bloqueado=false,peorSalto=0,minLibre=Infinity
  let pie=altura(x,z)+(pasarela||nivel)
  for(let k=1;k<=pasos;k++){
   const nx=x+(X-x)*k/pasos,nz=z+(Z-z)*k/pasos
   let libre
   if(pasarela>.01){
    if(!peaton.permite(nx,nz,pasarela))libre=false
    else if(peaton.piso(nx,nz,pasarela)>.01)libre=true
   }else if(nivel>=0&&peaton.piso(nx,nz,0)>0)libre=true
   if(libre===undefined)libre=permitePaso(nx,nz,a,nivel,true)&&!(abs(nivel)<.58&&choca(nx,nz))
   if(!libre){bloqueado=true;break}
   x=nx;z=nz
   pasarela=(!nivel||pasarela)?peaton.piso(x,z,pasarela):0
   nivel=pasarela?0:nivel<=.02?offsetPaso(x,z,a,nivel,true):0
   const nuevo=altura(x,z)+(pasarela||nivel)
   peorSalto=max(peorSalto,abs(nuevo-pie));pie=nuevo
   const {s,d}=m.local(x,z)
   if(nivel<-.3&&s>m.bocaNorte&&s<m.bocaSur)minLibre=min(minLibre,m.bajoVigas(s)-pie)
  }
  return {x,z,nivel,pasarela,pie,bloqueado,peorSalto,minLibre}
 }
 const P=(s,d)=>m.punto(s,d)
 const recorridos=[]
 const anotar=(nombre,r)=>{recorridos.push([nombre,r]);return r}
 // Bajo la losa por los andenes y por la calzada, en los dos sentidos.
 for(const d of [-4.7,0,4.7])for(const [s0,s1] of [[-8,m.largo+8],[m.largo+8,-8]]){
  const [x0,z0]=pt(s0,d)
  let r={x:x0,z:z0,nivel:0,pasarela:0}
  for(let s=s0<0?-6:m.largo+6;s0<0?s<=m.largo+8+1e-6:s>=-8-1e-6;s+=s0<0?2:-2){
   const [X,Z]=pt(s,d)
   r=caminar(r.x,r.z,X,Z,r)
   assert.ok(!r.bloqueado,'bajo la losa bloqueado d='+d+' s='+s)
   assert.ok(r.peorSalto<.15,'salto bajo la losa '+r.peorSalto)
   assert.ok(r.minLibre>=(abs(d)>4?2.3:3.9),'altura libre '+r.minLibre)
   if(s>10&&s<m.largo-10)assert.ok(abs(r.pie-m.cotaVia(r.x,r.z,altura))<.05,'cota bajo la losa '+(r.pie-m.cotaVia(r.x,r.z,altura)).toFixed(2))
  }
  anotar(`bajo la losa d=${d} ${s0<0?'norte→sur':'sur→norte'}`,r)
 }
 // Sobre la plaza: de la franja oriental a ras, por la losa, por las gradas
 // al escenario y a la plaza occidental; y de vuelta.
 const sAnf=m.anfiteatro.s
 let dEste=m.bordeLosa
 while(dEste<m.limiteEste(sAnf)){
  const [x,z]=P(sAnf,dEste)
  if((m.cotaPeatonal(x,z,altura)??-1)<=altura(x,z)+.3)break
  dEste+=.25
 }
 assert.ok(dEste<m.limiteEste(sAnf),'la franja oriental llega a ras del relieve')
 const ruta=[[sAnf,dEste+1.5],[sAnf,dEste-.5],[sAnf,0],[sAnf,-6.4],[sAnf,-8.5],[sAnf,-11],[sAnf,-14.5],[sAnf,-19]]
 for(const orden of [ruta,ruta.slice().reverse()]){
  let [x,z]=P(...orden[0]),r={x,z,nivel:0,pasarela:0}
  for(const q of orden.slice(1)){
   const [X,Z]=P(...q)
   r=caminar(r.x,r.z,X,Z,r)
   assert.ok(!r.bloqueado,'recorrido por la plaza bloqueado en '+q)
   assert.ok(r.peorSalto<.49,'escalón '+r.peorSalto.toFixed(2))
   if(abs(q[1])<m.bordeLosa)assert.ok(abs(r.pie-m.cotaLosa(q[0]))<.02,'sobre la losa '+(r.pie-m.cotaLosa(q[0])).toFixed(2))
  }
  assert.ok(r.pasarela<.5&&r.nivel===0,'termina a ras')
  anotar(orden===ruta?'plaza este → losa → gradas → plaza oeste':'plaza oeste → gradas → losa → plaza este',r)
 }
 // Bloqueos: nadie atraviesa muros, bocas, fuente ni pretiles.
 const bloqueos=[
  ['plaza oeste hacia el muro (s 20)',P(20,-14),P(20,0),{}],
  ['plaza oeste hacia el muro (s 65)',P(65,-13),P(65,0),{}],
  ['suelo al sur hacia la franja',P(m.bocaSur+4,12),P(m.bocaSur-6,12),{}],
  ['suelo al norte hacia la franja',P(m.bocaNorte-4,9),P(m.bocaNorte+6,9),{}],
  ['losa hacia la boca norte',P(30,0),P(-3,0),{pasarela:m.cotaLosa(30)-altura(...P(30,0))}],
  ['losa hacia la boca sur',P(50,0),P(m.largo+3,0),{pasarela:m.cotaLosa(50)-altura(...P(50,0))}],
  ['losa hacia el pretil oeste (s 20)',P(20,0),P(20,-12),{pasarela:m.cotaLosa(20)-altura(...P(20,0))}],
  ['losa hacia la fuente',P(m.local(...m.fuente.c).s,-3),[m.fuente.c[0],m.fuente.c[1]],{pasarela:m.cotaLosa(m.local(...m.fuente.c).s)-altura(...P(m.local(...m.fuente.c).s,-3))}],
  ['bajo la losa hacia el muro oeste',P(40,-4),P(40,-8),{nivel:m.rasante(40)-altura(...P(40,-4))}],
  ['bajo la losa hacia el muro este',P(60,4),P(60,8),{nivel:m.rasante(60)-altura(...P(60,4))}]
 ]
 for(const [nombre,[x,z],[X,Z],estado] of bloqueos){
  const r=caminar(x,z,X,Z,estado)
  assert.ok(r.bloqueado,'debía bloquearse: '+nombre)
  anotar('bloqueado: '+nombre,r)
 }
 // Escalera occidental (pano 2872): estaciones con el relieve del juego y
 // recorrido a pie de la plaza oeste al andén bajo la losa y de vuelta.
 {
  const {s,peldanos:N,fin}=m.escalon,P0=m.punto(s,-6.05),F0=altura(...P0)+m.desnivelEn(...P0)
  const Ft=altura(...m.punto(s,fin)),r=(Ft-F0)/N
  const esperado=[[-6.05,F0],[-6.7,F0+3*r],[-7.9,F0+3*r],[fin,Ft],[-11.6,null]]
  for(const [i,[d,F]] of esperado.entries()){
   const [x,z]=m.punto(s,d),[ex,ez,eh]=m.rutaEscalera[i]
   assert.ok(hypot(ex-x,ez-z)<.01,'estación de la escalera '+i)
   assert.ok(abs(eh-(F===null?0:F-altura(x,z)))<.01,'cota de la escalera '+i)
  }
  const c=m.cotasEscalon(altura)
  assert.ok(c.r>.12&&c.r<.175,'contrahuella '+c.r.toFixed(3))
  const bajada=[[s,-13],[s,-11],[s,-8],[s,-6.2],[s,-4.7],[s+8,-4.7]]
  for(const orden of [bajada,bajada.slice().reverse()]){
   const [x,z]=P(...orden[0])
   let r2={x,z,nivel:orden[0][1]>-6?m.rasante(orden[0][0])-altura(x,z):0,pasarela:0}
   for(const q of orden.slice(1)){
    r2=caminar(r2.x,r2.z,...P(...q),r2)
    assert.ok(!r2.bloqueado,'escalera occidental bloqueada en '+q)
    assert.ok(r2.peorSalto<.49,'escalón de la escalera '+r2.peorSalto.toFixed(2))
   }
   if(orden===bajada)assert.ok(abs(r2.pie-m.cotaVia(r2.x,r2.z,altura))<.05,'llega al andén '+(r2.pie-m.cotaVia(r2.x,r2.z,altura)).toFixed(2))
   else assert.ok(r2.nivel===0&&r2.pasarela<.01&&abs(r2.pie-altura(r2.x,r2.z))<.01,'sale a ras de la plaza oeste')
   anotar(orden===bajada?'escalera occidental: plaza oeste → andén':'escalera occidental: andén → plaza oeste',r2)
  }
  // Por fuera de la escalera la zanja no se cruza a ras.
  const r3=caminar(...P(s-1.6,-13),...P(s-1.6,-4.7),{})
  assert.ok(r3.bloqueado,'la zanja no se atraviesa por su costado')
  anotar('bloqueado: plaza oeste junto a la escalera (costado norte)',r3)
 }
 for(const [nombre,r] of recorridos)console.log(' ',nombre,r.bloqueado?'(se detiene)':'',`escalón máx ${r.peorSalto.toFixed(2)} m`+(r.minLibre<Infinity?`, libre ${r.minLibre.toFixed(2)} m`:''))

 // 8. Gradas: escalones subibles y la última a la cota de la losa.
 {
  const g=m.cotasGradas(altura)
  assert.ok(g.paso>.2&&g.paso<.42,'contrahuella '+g.paso)
  assert.ok(abs(g.tope-m.cotaLosa(sAnf))<1e-9)
 }

 // 9. Colisiones registradas en la celda (sedes.js → murosSector).
 {
  await m.prepararCelda('5_27')
  const rects=[]
  m.obstaculosTerrazas('5_27',(...r)=>rects.push(r))
  assert.equal(rects.length,solidos.length)
  assert.ok(rects.length>40)
  for(const [x,z,ancho,largo,giro] of rects){
   // Ningún rectángulo dentro del ancho transitable bajo la losa.
   for(const [u,v] of [[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5],[0,0]]){
    const px=x+cos(giro)*u*ancho-sin(giro)*v*largo,pz=z+sin(giro)*u*ancho+cos(giro)*v*largo
    const {s,d}=m.local(px,pz)
    if(s>=0&&s<=m.largo)assert.ok(abs(d)>m.semiPaso,'colisión en el paso '+s.toFixed(1)+' '+d.toFixed(2))
   }
  }
  const otros=[]
  m.obstaculosTerrazas('5_28',(...r)=>otros.push(r))
  assert.equal(otros.length,0)
  console.log('colisiones',rects.length,'rectángulos, ninguno en el paso')
 }

 // 10. Coste: pasos del generador y consultas de piso.
 {
  // Pared y CPU por paso, por separado: con la máquina cargada la pared mide
  // la contención; el límite se aplica a la CPU de este proceso.
  const tiempos=[],cpu=[]
  for(let vuelta=0;vuelta<5;vuelta++)for(const n of [1,2]){
   const g=m.dibujarCierre({face(){}},n,altura)
   for(;;){const t=performance.now(),c=process.cpuUsage(),r=g.next(),u=process.cpuUsage(c);tiempos.push(performance.now()-t);cpu.push((u.user+u.system)/1000);if(r.done)break}
  }
  tiempos.sort((a,b)=>a-b);cpu.sort((a,b)=>a-b)
  const p99=tiempos[Math.floor(tiempos.length*.99)],maximo=tiempos.at(-1),p99cpu=cpu[Math.floor(cpu.length*.99)]
  let t=performance.now(),n=0
  for(let x=1268;x<1322;x+=.5)for(let z=6748;z<6832;z+=.5){m.pisoBavaria(x,z,0,altura);n++}
  const porConsulta=(performance.now()-t)/n*1000
  console.log(`generador: ${tiempos.length} pasos, p99 de pared ${p99.toFixed(3)} ms (máximo ${maximo.toFixed(2)} ms), p99 de CPU ${p99cpu.toFixed(3)} ms; piso: ${porConsulta.toFixed(2)} µs por consulta`)
  assert.ok(p99cpu<4,'p99 de CPU por paso '+p99cpu)
  assert.ok(porConsulta<60,'consulta de piso '+porConsulta)
 }
 console.log('cierre de Bavaria: ok')
}finally{globalThis.fetch=fetchReal}
