// node source/prueba_cierreCCI.mjs
// Cubierta del CCI sobre la Cra 13A (cierreCCI.js): la vía y la Calle 26A
// siguen a nivel con gálibo para el tráfico, ninguna pieza invade calzadas ni
// la vía abierta de la Calle 28, y a pie se recorre abajo (entre pilares) y
// arriba (escalera nororiental y plaza) con las reglas de pisos.js.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import {sectorUrbano} from '../dist/urbana.js'
import {asignarNiveles,excavado,offsetPaso,pasoDeRuta,permitePaso} from '../dist/desniveles.js'
import * as m from '../dist/cierreCCI.js'
import * as bav from '../dist/cierreBavaria.js'
import {pasarelas} from '../dist/pasarelas.js'

const archivo=p=>readFile(new URL('../dist/'+p,import.meta.url))
const fetchReal=globalThis.fetch
globalThis.fetch=async p=>new Response(await archivo(p))
const {abs,hypot,max,min,atan2,sin,cos}=Math
const celda=async id=>{
 const [i,j]=id.split('_').map(Number)
 return JSON.parse(gunzipSync(await archivo('ciudad/'+(sectorUrbano(i,j)?'urbana':'norte')+'/'+id+'.bin')))
}
// Ejes OSM de la celda 5_28 con nombre.
const ejes=async nombre=>(await celda('5_28'))[0].filter(v=>v[2]===nombre).map(v=>v[3].map(([x,z])=>[x/10,z/10]))
const distLinea=(x,z,lineas)=>{
 let mejor=Infinity
 for(const p of lineas)for(let i=1;i<p.length;i++){
  const [a,b]=[p[i-1],p[i]],ex=b[0]-a[0],ez=b[1]-a[1],L2=ex*ex+ez*ez||1,t=max(0,min(1,((x-a[0])*ex+(z-a[1])*ez)/L2))
  mejor=min(mejor,hypot(x-a[0]-ex*t,z-a[1]-ez*t))
 }
 return mejor
}
try{
 await cargarPagina(1318,7010);await cargarPagina(1290,6790)
 const c=m.cotas(altura),e=m.datosEscalera(altura)

 // 1. Las vías siguen a nivel: ningún paso nuevo ni vía con nivel cambiado en 5_28.
 {
  const d=await celda('5_28'),antes=d[0].map(v=>v[6])
  asignarNiveles(d[0],'5_28')
  const ccI=d[0].filter((v,i)=>v[6]!==antes[i]&&/13A|26A/.test(v[2]))
  assert.equal(ccI.length,0,'ninguna vía del CCI cambia de nivel')
 }
 const cra13A=await ejes('Carrera 13A'),c26A=await ejes('Calle 26A'),c28=await ejes('Calle 28')
 assert.ok(cra13A.length&&c26A.length&&c28.length)

 // 2. Vehículos: tráfico y jugador a nivel bajo la losa, sin bloqueos, y gálibo.
 const npr=3.22
 let galiboMin=Infinity,pasos=0
 for(const [sentido,d] of [[1,-1.8],[1,0],[-1,1.8],[-1,0]]){
  let previo=0,bloqueos=0
  for(let s=sentido>0?m.sNorte-15:m.largo;sentido>0?s<=m.largo:s>=m.sNorte-15;s+=sentido*.5){
   const [x,z]=m.punto(s,d),[X,Z]=m.punto(s+sentido*.5,d),a=atan2(X-x,-(Z-z))
   const h=offsetPaso(x,z,a,previo),ruta=pasoDeRuta(x,z,a)
   assert.equal(h,0,'el jugador sigue a nivel');assert.equal(ruta,0,'el tráfico sigue a nivel')
   if(!permitePaso(x,z,a,h))bloqueos++
   if(m.enLosa(x,z))galiboMin=min(galiboMin,c.viga(m.local(x,z).s)-(altura(x,z)+m.rodadura))
   previo=h;pasos++
  }
  assert.equal(bloqueos,0,'calzada bloqueada')
 }
 // Gálibo en todo el ancho de las dos calzadas bajo la losa.
 for(let s=m.sNorte;s<=m.largo;s+=.5)for(let d=-m.semiCalzada;d<=m.semiCalzada;d+=.4){
  const [x,z]=m.punto(s,d)
  if(m.enLosa(x,z))galiboMin=min(galiboMin,c.viga(m.local(x,z).s)-(altura(x,z)+m.rodadura))
 }
 for(let x=1296;x<=1334;x+=.5)for(let dz=-m.semiCalzada;dz<=m.semiCalzada;dz+=.4){
  const z=7077.7+dz
  if(m.enLosa(x,z)&&distLinea(x,z,c26A)<=m.semiCalzada)galiboMin=min(galiboMin,c.viga(m.local(x,z).s)-(altura(x,z)+m.rodadura))
 }
 assert.ok(galiboMin-npr>=.6,'gálibo libre '+galiboMin.toFixed(2))
 console.log('vehículos a nivel en ambos sentidos,',pasos,'muestras, 0 bloqueos; gálibo mínimo bajo las vigas',galiboMin.toFixed(2),'m sobre la rodadura (13A y 26A); NPR',npr,'m')

 // 3. Caras: ninguna dentro de las calzadas por debajo de las vigas, ni sobre
 // la Calle 28 (vía abierta entre Bavaria y el CCI), y todas finitas.
 const caras=[]
 for(const n of [0,1,2]){
  const lista=[]
  for(const _ of m.dibujarCCI({face(mt,p,col){lista.push({mt,p})}},n,altura));
  caras.push(lista)
 }
 // Sobre las calzadas sólo hay piezas por encima de la viga, salvo el frente
 // (0,15 m más bajo) y los bombillos: se mide el gálibo efectivo contra la
 // pieza más baja y debe dejar 0,6 m sobre el NPR.
 let invasiones=0,sobre28=0,efectivo=Infinity
 for(const lista of caras)for(const {p} of lista){
  for(const [x,y,z] of p){
   assert.ok([x,y,z].every(Number.isFinite))
   const enCalzada=distLinea(x,z,cra13A)<m.semiCalzada-.02||distLinea(x,z,c26A)<m.semiCalzada-.02
   if(enCalzada){
    const libre=y-(altura(x,z)+m.rodadura)
    if(libre>.1)efectivo=min(efectivo,libre)
    else invasiones++
   }
   if(distLinea(x,z,c28)<m.semiCalzada+2)sobre28++
  }
 }
 assert.equal(invasiones,0,'caras a ras de las calzadas: '+invasiones)
 assert.ok(efectivo-npr>=.6,'gálibo efectivo '+efectivo.toFixed(2))
 console.log('gálibo efectivo bajo la pieza más baja (frentes y bombillos):',efectivo.toFixed(2),'m')
 assert.equal(sobre28,0,'caras sobre la Calle 28: '+sobre28)
 assert.ok(caras[0].length<caras[1].length&&caras[2].length<6000,'presupuesto de caras')
 console.log('caras por nivel',caras.map(l=>l.length).join(' / '),'; 0 en las calzadas de la 13A y la 26A, 0 sobre la Calle 28')

 // 4. Árboles y bordillos: ningún árbol de la ciudad bajo la losa ni en la
 // escalera; la losa no excava nada (el terreno queda intacto).
 {
  const d=await celda('5_28')
  for(const [x0,z0] of d[3]){
   const x=x0/10,z=z0/10,{s,d:l}=m.local(x,z)
   assert.ok(!m.enLosa(x,z),'árbol bajo la losa '+x+' '+z)
   assert.ok(!(s>=e.s0-1&&s<=m.sNorte&&l>=m.escalera.d0-1&&l<=m.escalera.d1+1),'árbol en la escalera')
  }
  for(let s=m.sNorte;s<m.sSur;s+=3)for(const d of [-10,-5,0,5])assert.ok(!excavado(...m.punto(s,d)),'excavación bajo la losa')
 }

 // 5. Colisiones a ras: pilares, machón y escalera; ninguna en las calzadas.
 const solidos=m.solidos(altura)
 await m.prepararCelda('5_28')
 {
  const rects=[]
  m.obstaculosTerrazas('5_28',(...r)=>rects.push(r))
  assert.equal(rects.length,solidos.length)
  const otros=[];m.obstaculosTerrazas('5_27',(...r)=>otros.push(r))
  assert.equal(otros.length,0)
  for(const [x,z,ancho,largo,giro] of rects)for(const [u,v] of [[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5],[0,0]]){
   const px=x+cos(giro)*u*ancho-sin(giro)*v*largo,pz=z+sin(giro)*u*ancho+cos(giro)*v*largo
   // El murete occidental de la escalera va junto al sardinel (cara a 3,75 m del eje).
   assert.ok(distLinea(px,pz,cra13A)>m.semiCalzada+.1&&distLinea(px,pz,c26A)>m.semiCalzada+.1,'colisión en una calzada '+px.toFixed(1)+' '+pz.toFixed(1))
  }
  console.log('colisiones',rects.length,'rectángulos (',m.pilares.length,'pilares, machón y muretes de la escalera ), ninguno en las calzadas')
 }

 // 6. A pie, con las reglas de pisos.js y la instancia real de pasarelas.
 const scene={add(){},remove(){}},peaton=pasarelas(T,scene,altura)
 const choca=(x,z,r=.29)=>solidos.some(([cx,cz,ancho,largo,giro])=>{
  const u=cos(giro),v=sin(giro),dx=x-cx,dz=z-cz,a=dx*u+dz*v,b=-dx*v+dz*u
  return abs(a)<ancho/2+r&&abs(b)<largo/2+r
 })
 function caminar(x,z,X,Z,{nivel=0,pasarela=0}={}){
  const pasos=Math.ceil(hypot(X-x,Z-z)/.08),a=atan2(X-x,-(Z-z))
  let bloqueado=false,peorSalto=0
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
  }
  return {x,z,nivel,pasarela,pie,bloqueado,peorSalto}
 }
 const P=(s,d)=>m.punto(s,d),recorridos=[]
 const anotar=(nombre,r)=>{recorridos.push([nombre,r]);return r}
 const seguir=(puntos,inicio={})=>{
  let [x,z]=P(...puntos[0]),r={x,z,nivel:0,pasarela:0,...inicio},peor=0
  for(const q of puntos.slice(1)){
   r=caminar(r.x,r.z,...P(...q),r);peor=max(peor,r.peorSalto)
   if(r.bloqueado)return {...r,donde:q,peorSalto:peor}
  }
  return {...r,peorSalto:peor}
 }
 // Abajo: por la calzada y por el andén occidental entre pilares, ida y vuelta,
 // sin subir a la losa.
 for(const d of [0,-3.95])for(const orden of [[m.sNorte-12,m.largo+2],[m.largo+2,m.sNorte-12]]){
  const pts=[];for(let s=orden[0];orden[0]<orden[1]?s<=orden[1]:s>=orden[1];s+=orden[0]<orden[1]?4:-4)pts.push([s,d])
  const r=seguir(pts)
  assert.ok(!r.bloqueado,'abajo bloqueado d='+d+' en '+r.donde)
  assert.ok(r.pasarela<.01&&r.nivel===0&&abs(r.pie-altura(r.x,r.z))<.01,'abajo sigue a ras')
  assert.ok(r.peorSalto<.15,'salto abajo '+r.peorSalto.toFixed(2))
  anotar(`bajo la losa d=${d} ${orden[0]<orden[1]?'norte→sur':'sur→norte'}`,r)
 }
 // Arriba: del andén de la Calle 28 por la escalera a la plaza, hasta el cruce
 // con la 26A, y de vuelta a la calle.
 const dm=(m.escalera.d0+m.escalera.d1)/2
 const subida=[[e.s0-3,dm],[e.s0+.2,dm],[m.sNorte-.5,dm],[m.sNorte+3,dm],[m.sNorte+8,0],[80,-3],[120,-3],[m.largo-6,-8]]
 for(const orden of [subida,subida.slice().reverse()]){
  let [x,z]=P(...orden[0]),r={x,z,nivel:0,pasarela:orden===subida?0:c.losa(orden[0][0])-altura(x,z)}
  for(const q of orden.slice(1)){
   r=caminar(r.x,r.z,...P(...q),r)
   assert.ok(!r.bloqueado,'recorrido superior bloqueado en '+q)
   assert.ok(r.peorSalto<.49,'escalón '+r.peorSalto.toFixed(2))
   if(q[0]>m.sNorte+1)assert.ok(abs(r.pie-c.losa(m.local(r.x,r.z).s))<.02,'sobre la losa '+(r.pie-c.losa(m.local(r.x,r.z).s)).toFixed(2))
  }
  if(orden!==subida)assert.ok(r.pasarela<.01&&abs(r.pie-altura(r.x,r.z))<.01,'baja a ras de la Calle 28')
  anotar(orden===subida?'Calle 28 → escalera → plaza → cruce con la 26A':'cruce con la 26A → plaza → escalera → Calle 28',r)
 }
 // Bloqueos: nadie se cae de la losa ni atraviesa pilares, machón o escalera.
 const arriba=s=>({pasarela:c.losa(s)-altura(...P(s,0))})
 const bloqueos=[
  ['losa hacia la boca norte',[m.sNorte+4,0],[m.sNorte-6,0],arriba(m.sNorte+4)],
  ['losa hacia el frente poniente (obra de Atrio)',[110,-6],[110,-18],arriba(110)],
  ['losa hacia la entrada de la Calle 27',[85,-8],[85,-20],arriba(85)],
  ['losa hacia el frente oriental de la 26A',[m.local(1320,7079).s,8],[m.local(1320,7079).s,16],arriba(m.local(1320,7079).s)],
  ['losa hacia la fachada oriental',[60,0],[60,9],arriba(60)],
  ['losa hacia una farola',[m.local(...m.farolas[1]).s,-2],[m.local(...m.farolas[1]).s,-5.2],arriba(m.local(...m.farolas[1]).s)],
  ['andén hacia un pilar',[m.pilares[2].s,-2],[m.pilares[2].s,m.pilares[2].d],{}],
  ['andén hacia el machón de la boca norte',[m.sNorte+1,-2],[m.sNorte+1,-6],{}],
  ['andén bajo el tramo alto de la escalera',[m.sNorte-2,9],[m.sNorte-2,1],{}]
 ]
 for(const [nombre,a,b,estado] of bloqueos){
  const r=caminar(...P(...a),...P(...b),estado)
  assert.ok(r.bloqueado,'debía bloquearse: '+nombre)
  anotar('bloqueado: '+nombre,r)
 }
 for(const [nombre,r] of recorridos)console.log(' ',nombre,r.bloqueado?'(se detiene)':'',`escalón máx ${r.peorSalto.toFixed(2)} m`)

 // 7. Escalera: contrahuellas cómodas y llegada exacta a la cota de la plaza.
 assert.ok(e.r>.14&&e.r<=.175,'contrahuella '+e.r)
 assert.ok(abs(e.cota(m.sNorte)-c.losa(m.sNorte))<1e-9)
 console.log('escalera nororiental:',e.n,'contrahuellas de',e.r.toFixed(3),'m, de',e.pie.toFixed(2),'a',e.tope.toFixed(2),'m; plaza a',(c.losa(70)-c.via(70)).toFixed(2),'m sobre la vía')

 // 8. Los pisos de Bavaria y del CCI no se solapan y la vía de la Calle 28
 // entre ambos queda abierta (sin piso elevado ni excavación).
 for(let z=bav.cajaPiso[3];z<m.cajaPiso[2];z+=1)for(let x=1290;x<1330;x+=1){
  assert.equal(m.pisoCCI(x,z,0,altura),0);assert.equal(bav.pisoBavaria(x,z,0,altura),0)
 }
 for(let z=6840;z<6948;z+=2)assert.ok(!excavado(1297.2+(z-6840)*.2,z)||z<6836,'vía abierta entre los pasos')

 // 9. Coste: pasos del generador y consultas de piso.
 {
  const cpu=[]
  for(let vuelta=0;vuelta<5;vuelta++)for(const n of [1,2]){
   const g=m.dibujarCCI({face(){}},n,altura)
   for(;;){const u0=process.cpuUsage(),r=g.next(),u=process.cpuUsage(u0);cpu.push((u.user+u.system)/1000);if(r.done)break}
  }
  cpu.sort((a,b)=>a-b)
  const p99=cpu[Math.floor(cpu.length*.99)]
  let t=performance.now(),k=0
  for(let x=1298;x<1332;x+=.5)for(let z=6948;z<7090;z+=.5){m.pisoCCI(x,z,0,altura);k++}
  const porConsulta=(performance.now()-t)/k*1000
  console.log(`generador: ${cpu.length} pasos, p99 de CPU ${p99.toFixed(3)} ms; piso: ${porConsulta.toFixed(2)} µs por consulta`)
  assert.ok(p99<4,'p99 de CPU por paso '+p99)
  assert.ok(porConsulta<60,'consulta de piso '+porConsulta)
 }
 console.log('cubierta del CCI: ok')
}finally{globalThis.fetch=fetchReal}
