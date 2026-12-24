// node source/prueba_santaAnaCentro.mjs
// Centro Comercial Santa Ana: sustitución del predio, mallas por nivel de
// detalle, rótulos al derecho, colisiones fuera de calzada, suelos sin pisar
// la calzada y carga por pasos de las dos celdas frente al barrio Santa Ana.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {ANILLO,arboladoOnce,celdasSantaAna,dibujar,murosInstitucionales,predioSantaAna,sustituye} from '../dist/santaAnaCentro.js'

globalThis.requestAnimationFrame=setImmediate
const leer=p=>readFile(new URL('../dist/'+p,import.meta.url))
const dentro=(q,[x,z])=>{
 let c=false
 for(let i=0,j=q.length-1;i<q.length;j=i++){
  const [a,b]=q[i],[d,e]=q[j]
  if((b>z)!==(e>z)&&x<(d-a)*(z-b)/(e-b)+a)c=!c
 }
 return c
}
const distanciaVia=(x,z,eje)=>{
 let m=Infinity
 for(let i=1;i<eje.length;i++){
  const [a,b]=eje[i-1],[c,e]=eje[i],dx=c-a,dz=e-b
  const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
  m=Math.min(m,Math.hypot(x-a-t*dx,z-b-t*dz))
 }
 return m
}
const {T,limpiar,cargar,construirSector}=await preparar()
try{
 const {abrir}=await cargar('ciudad')
 const {Batch,mats}=await cargar('render')
 const {altura,cargarPagina}=await cargar('relieve')
 const {santafe,obstaculosSantafe}=await cargar('santafe')
 await Promise.all([cargarPagina(768,-2163),cargarPagina(1024,-2163)])
 // La huella del módulo es la del archivo catastral.
 const crudo=JSON.parse(gunzipSync(await leer('ciudad/3_-8.bin')))
 const predio=crudo[1].find(([id])=>id===predioSantaAna)
 assert.ok(predio)
 assert.deepEqual(predio[3].map(([x,z])=>[x/10,z/10]),ANILLO)
 assert.ok(sustituye(predioSantaAna,'3_-8')&&!sustituye(predioSantaAna,'4_-8')&&!sustituye(1,'3_-8'))
 // santafe.js ya no dibuja el centro comercial ni añade sus columnas.
 const registro=[]
 assert.equal(santafe(T,mats,{face(){registro.push(1)}},predioSantaAna,3,ANILLO,2),false)
 obstaculosSantafe((...r)=>registro.push(r),predioSantaAna,ANILLO)
 assert.equal(registro.length,0)

 const resultados={}
 const vias=[]
 for(const id of ['3_-8','4_-8','3_-7','4_-7','3_-9','4_-9'])vias.push(...abrir(JSON.parse(gunzipSync(await leer('ciudad/'+id+'.bin'))),id)[0])
 for(const id of celdasSantaAna){
  const datos=abrir(JSON.parse(gunzipSync(await leer('ciudad/'+id+'.bin'))),id)
  arboladoOnce(id,datos)
  const filtrado=structuredClone([datos[3],datos[6]])
  arboladoOnce(id,datos)
  assert.deepEqual([datos[3],datos[6]],filtrado,'filtro idempotente')
  for(const [x,z] of datos[3])assert.ok(!dentro(ANILLO,[x,z]),'árbol dentro del edificio '+[x,z])
  for(const l of datos[6]??[])assert.ok(!dentro(ANILLO,[l[0]/10,l[1]/10]),'vitrina dentro del predio')
  // Colisiones: piezas reales, fuera de calzada.
  const figuras=[]
  murosInstitucionales(id,(...r)=>figuras.push(r))
  assert.ok(figuras.length>=(id==='3_-8'?4:5),id)
  for(const [x,z,w,d,a] of figuras){
   assert.ok([x,z,w,d,a].every(Number.isFinite)&&w>0&&d>0)
   for(const [cm,,nombre,eje] of vias)
    assert.ok(distanciaVia(x,z,eje)>cm/200+Math.min(w,d)/2-.05,'pieza sobre '+nombre+' '+[x,z])
  }
  let anterior=0
  resultados[id]=[]
  for(const n of [0,1,2]){
   const grupo=new T.Group(),batch=new Batch(grupo),registros=[]
   let marcas=0,pisando=0
   const verificar={
    face(m,p,c,uv){
     assert.ok(mats[m],'material '+m)
     assert.ok(p.flat().every(Number.isFinite)&&p.length>=3&&p.length<=4)
     assert.ok(uv.length===p.length*2&&uv.every(Number.isFinite))
     const [a,b,c0]=p.map(x=>new T.Vector3(...x))
     const normal=b.clone().sub(a).cross(c0.clone().sub(a))
     assert.ok(normal.lengthSq()>1e-12,'cara degenerada '+JSON.stringify(p))
     if(m==='marcaSantaAna'){
      // El rótulo se lee al derecho desde el lado al que mira la cara.
      normal.normalize()
      const derecha=new T.Vector3(0,1,0).cross(normal)
      const du=b.clone().sub(a)
      assert.ok(Math.abs(normal.y)<.2,'rótulo vertical')
      assert.ok(du.dot(derecha)>0,'rótulo en espejo '+JSON.stringify(p))
      assert.ok(uv[2]>uv[0]&&uv[5]>uv[3],'coordenadas de textura')
      // Mira hacia fuera de la huella, también en el vano hundido de la torre.
      const centro=p.reduce((s,q)=>[s[0]+q[0]/p.length,s[1]+q[2]/p.length],[0,0])
      assert.ok(!dentro(ANILLO,[centro[0]+normal.x*3,centro[1]+normal.z*3]),'rótulo hacia dentro')
      marcas++
     }
     if((m==='paving'||m==='pavers'||m==='grass')&&Math.abs(normal.y)>.9*normal.length()){
      for(const q of p)for(const [cm,,nombre,eje,,,nivel] of vias)
       if(nivel!==2&&distanciaVia(q[0],q[2],eje)<cm/200-.45){
        pisando++
        if(process.argv.includes('detalle'))console.log(nombre,cm,q[0].toFixed(2),q[2].toFixed(2),m)
       }
     }
     registros.push(m)
     batch.face(m,p,c,uv)
    },
    box(m,c,x,y,z,w,h,d,a){
     assert.ok(mats[m]&&[x,y,z,w,h,d,a].every(Number.isFinite)&&w>0&&h>0&&d>0)
     registros.push(m);batch.box(m,c,x,y,z,w,h,d,a)
    },
    rod(m,c,p,q,r,s,k){
     assert.ok(mats[m]&&[...p,...q,r,s,k].every(Number.isFinite)&&r>0&&s>0&&k>=3)
     registros.push(m);batch.rod(m,c,p,q,r,s,k)
    }
   }
   let pasos=0
   for(const _ of dibujar(verificar,{id},n,datos,altura,T,mats))pasos++
   batch.finish()
   if(id==='4_-8'&&n===0){assert.equal(registros.length,0);continue}
   assert.ok(registros.length>anterior,id+' LOD '+n+' '+registros.length)
   assert.ok(registros.length<(id==='3_-8'?16000:4000),id+' LOD '+n+' '+registros.length)
   anterior=registros.length
   const caja=new T.Box3().setFromObject(grupo)
   assert.ok(!caja.isEmpty()&&caja.min.x>780&&caja.max.x<960&&caja.min.z>-2290&&caja.max.z<-2030,JSON.stringify(caja))
   assert.equal(pisando,0,id+' suelo sobre calzada')
   const usados=new Set(registros)
   if(id==='3_-8'){
    assert.ok(usados.has('glass')&&(n===0||usados.has('paving')))
    // Torre oriental: 20 m sobre el piso comercial, con la rasante restada.
    assert.ok(caja.max.y>16&&caja.max.y<26,'altura '+caja.max.y)
    // Banda de la Avenida 9, placa de la torre, ENTRADA y disco de Jumbo.
    assert.equal(marcas,n?4:0,'rótulos del edificio')
   }else{
    assert.ok(caja.max.y<5,'frente oriental sin volumen duplicado')
    assert.equal(marcas,n?3:0,'rótulos del tótem')
   }
   resultados[id].push({figuras:registros.length,pasos,mallas:grupo.children.length})
  }
 }
 // ---- Ajustes del dictamen: perfil de suelo, transitabilidad y vegetación ----
 // El módulo cargado por el arnés comparte relieve.js con altura().
 const {apoyoSantaAna,descensos}=await cargar('santaAnaCentro')
 const eje=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return {a,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}}
 const punto=(e,u,v=0)=>[e.a[0]+e.dx*u+e.dz*v,e.a[1]+e.dz*u-e.dx*v]
 const coord=(e,[x,z])=>{const dx=x-e.a[0],dz=z-e.a[1];return [dx*e.dx+dz*e.dz,dx*e.dz-dz*e.dx]}
 const V=i=>ANILLO[i%ANILLO.length],lado=i=>eje(V(i),V(i+1))
 const E2=lado(2),E4=lado(4),E5=lado(5),PISO=10.1
 // Superficie peatonal: andén sobre la rasante más el apoyo del módulo.
 const suelo=(x,z)=>altura(x,z)+.205+apoyoSantaAna(x,z)
 const piezas={}
 for(const id of celdasSantaAna){piezas[id]=[];murosInstitucionales(id,(...r)=>piezas[id].push(r))}
 const todas=Object.values(piezas).flat()
 const bloqueada=(x,z,r=.29)=>todas.some(([cx,cz,l,w,a])=>{
  const dx=x-cx,dz=z-cz,c=Math.cos(a),s=Math.sin(a)
  // Misma convención que rectangulo() en espacio.js.
  const u=dx*c+dz*s,v=-dx*s+dz*c
  return Math.abs(u)<l/2+r&&Math.abs(v)<w/2+r
 })
 const caras={}
 for(const id of celdasSantaAna){
  const datos=abrir(JSON.parse(gunzipSync(await leer('ciudad/'+id+'.bin'))),id)
  caras[id]={pisos:[],cajas:[],varas:[]}
  const registro={
   face(m,p,col){
    const [a,b,c]=p.map(x=>new T.Vector3(...x)),nrm=b.clone().sub(a).cross(c.clone().sub(a))
    if(Math.abs(nrm.y)>.9*nrm.length())caras[id].pisos.push({m,c:col,arriba:nrm.y>0,p:p.map(([x,y,z])=>[x,y+altura(x,z),z])})
   },
   box(m,c,x,y,z,w,h,d,a){caras[id].cajas.push({c,x,y:y+altura(x,z),z,w,h,d,a})},
   rod(m,c,p,q){caras[id].varas.push({c,p,q})}
  }
  for(const _ of dibujar(registro,{id},2,datos,altura,T,mats));
 }
 // 1. Plataforma de Jumbo plana: ningún vértice al sur de u 43,5 bajo PISO-0,05.
 let plataforma=0
 for(const {m,p} of caras['4_-8'].pisos){
  const centro=p.reduce((s,q)=>[s[0]+q[0]/p.length,s[1]+q[2]/p.length],[0,0]),[u,v]=coord(E4,centro)
  if(m!=='paving'||u<=43.5||u>58.5||v<.15||v>15.6)continue
  plataforma++
  for(const [x,y,z] of p)assert.ok(y>=PISO-.05,'plataforma bajo el piso '+[x,z,y.toFixed(2)])
 }
 assert.ok(plataforma>=8,'caras de plataforma '+plataforma)
 // 2. Perfil de suelo: cada piso peatonal propio coincide con la altura del peatón.
 for(const id of celdasSantaAna)for(const {m,p} of caras[id].pisos){
  if(m!=='paving'&&m!=='pavers'&&m!=='grass')continue
  const [x,y,z]=p.reduce((s,q)=>s.map((t,i)=>t+q[i]/p.length),[0,0,0])
  assert.ok(Math.abs(y-suelo(x,z))<.07,id+' suelo desalineado '+m+' '+[x.toFixed(1),z.toFixed(1),y.toFixed(2),suelo(x,z).toFixed(2)])
 }
 // 3. Transitabilidad: recorridos peatonales sin colisión y sin saltos de más de un peldaño.
 const recorrer=(nombre,tramos,salto=.2)=>{
  let previo=null,n=0
  for(const [e,a,b] of tramos){
   const l=Math.hypot(b[0]-a[0],b[1]-a[1]),pasos=Math.ceil(l/.1)
   for(let j=0;j<=pasos;j++){
    const [x,z]=punto(e,a[0]+(b[0]-a[0])*j/pasos,a[1]+(b[1]-a[1])*j/pasos)
    assert.ok(!bloqueada(x,z),nombre+' bloqueado en '+[x.toFixed(2),z.toFixed(2)])
    const h=suelo(x,z)
    if(previo!==null)assert.ok(Math.abs(h-previo)<=salto,nombre+' salto '+(h-previo).toFixed(3)+' en '+[x.toFixed(2),z.toFixed(2)])
    previo=h;n++
   }
  }
  return n
 }
 const escalera=recorrer('escalera de la Calle 110',[[E5,[-10.75,5],[-10.75,-1.2]],[E4,[57.3,10.75],[57.3,5]],[E4,[57.3,5],[3,5]]])
 // La plataforma queda a la cota del piso comercial también junto a Jumbo.
 // Plana a PISO+0,21; donde el MDT asoma unos centímetros, a ras del andén.
 for(const u of [44,50,56,58]){
  const h=suelo(...punto(E4,u,5))
  assert.ok(h>=PISO+.2&&h<PISO+.26,'cota plataforma u '+u+' '+h.toFixed(3))
 }
 recorrer('corte de la Av. 9',[[lado(6),[12.2,1],[73,1]],[lado(7),[.1,1],[5.1,1]]],.05)
 recorrer('rampa peatonal norte',[[lado(7),[21.7,1],[26.7,1]],[lado(8),[.1,1],[39.2,1]],[lado(9),[.1,1],[22.3,1]]],.05)
 const rampa=recorrer('rampa del sótano',[[E2,[33,20],[35,14.1]],[E2,[35,14.1],[76.5,14.1]]],.06)
 assert.ok(suelo(...punto(E2,76,14.1))<altura(...punto(E2,76,14.1))-2.5,'fondo de la rampa')
 assert.ok(bloqueada(...punto(E2,77.2,14.1)),'portal cerrado')
 assert.ok(bloqueada(...punto(E2,60,11.6))&&bloqueada(...punto(E2,60,16.6)),'muros laterales de la rampa')
 assert.ok(bloqueada(...punto(E4,53.5,15.5))&&bloqueada(...punto(E5,-3,0)),'contención de la plataforma')
 // Recorte del suelo urbano sobre la rampa, dentro de la celda 4_-8.
 assert.equal(descensos.length,1)
 for(const [s,v] of [[0,0],[descensos[0].largo,0]]){
  const x=descensos[0].x+s*descensos[0].ux,z=descensos[0].z+s*descensos[0].uz
  assert.equal(Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256),'4_-8')
 }
 // 4. Vegetación a ras: setos y arbustos podados sin borde en el aire.
 let setos=0
 for(const id of celdasSantaAna)for(const {c,x,y,z,w,h,d,a} of caras[id].cajas){
  if(!['#55733f','#6b7f3c','#4f6d3b','#5b7a43','#4f6b39'].includes(c))continue
  const base=y-h/2,cs=Math.cos(a),sn=Math.sin(a)
  // Esquinas con la misma convención que Batch.box en render.js.
  const bajo=Math.min(...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([i,j])=>suelo(x+i*w/2*cs-j*d/2*sn,z+i*w/2*sn+j*d/2*cs)))
  assert.ok(base<=bajo+.02,id+' seto en el aire '+[x.toFixed(1),z.toFixed(1),(base-bajo).toFixed(3)])
  setos++
 }
 assert.ok(setos>60,'setos '+setos)
 // 5. Sin talud en la punta norte ni en la esquina de vidrio: suelo al ras del andén.
 for(const [i,u] of [[0,5],[0,30],[6,3],[6,10]])assert.ok(Math.abs(apoyoSantaAna(...punto(lado(i),u,1.5)))<.02,'talud en lado '+i+' u '+u)
 // El paso de la esquina SO hacia la estación de Usaquén queda libre.
 recorrer('andén de la Calle 110 hacia la esquina SO',[[E5,[60,6],[79,6]]],.05)
 recorrer('esquina SO hacia el bordillo de la Av. 9',[[lado(6),[4.5,4.3],[4.5,13.5]]],.05)
 // 6. Rampa peatonal de Jumbo en la Calle 110 (PENDIENTE 3 de revision_opus_1).
 const {RAMPA_JUMBO:R,BANDAS_110,terracota}=await cargar('santaAnaCentro')
 const enE5=(u,v)=>punto(E5,u,v),sueloE5=(u,v)=>suelo(...enE5(u,v))
 // Recorrido completo: del andén al pie, toda la rampa y el rellano hasta la puerta.
 const rampaJumbo=recorrer('rampa de Jumbo',[[E5,[.8,6.5],[.8,1.05]],[E5,[.8,1.05],[18.8,1.05]],[E5,[18.8,1.05],[17,.35]]],.05)
 // Y de bajada por el borde de cada baranda, sin rozarlas.
 recorrer('rampa de Jumbo junto a las barandas',[[E5,[15.6,1.45],[1.4,1.45]],[E5,[1.4,1.45],[1.4,.6]],[E5,[1.4,.6],[15,.6]]],.05)
 // Unión inferior: el pie de la losa coincide con el andén en todo el ancho.
 for(let v=.4;v<=1.6;v+=.2){
  const d=sueloE5(R.pie+.02,v)-sueloE5(R.pie-.02,v)
  assert.ok(Math.abs(d)<.015,'escalón en el pie de la rampa v '+v.toFixed(1)+' '+d.toFixed(3))
  assert.ok(Math.abs(apoyoSantaAna(...enE5(R.pie,v)))<.03,'pie de la rampa sobre el andén v '+v.toFixed(1))
 }
 // Pendiente longitudinal accesible (≤ 8 %) en cada metro, y ascenso real hacia el poniente.
 let pendienteMax=0
 for(let u=R.pie;u<R.rellano-.99;u+=.5){
  const s=(sueloE5(u+1,1.05)-sueloE5(u,1.05))
  pendienteMax=Math.max(pendienteMax,Math.abs(s))
  assert.ok(s>=-.001&&s<=.08,'pendiente de la rampa u '+u+' '+s.toFixed(3))
 }
 const subida=sueloE5(R.rellano,1.05)-sueloE5(R.pie,1.05)
 assert.ok(subida>.4&&subida<1.1,'desnivel de la rampa '+subida.toFixed(2))
 // Unión superior: rellano plano de más de 1,5 m al nivel del arranque del vidrio en la puerta.
 assert.ok(R.fin-R.rellano>=1.5)
 const rellano=[]
 for(let u=R.rellano;u<=R.fin-.3;u+=.3)for(let v=.3;v<=1.7;v+=.35)rellano.push(sueloE5(u,v))
 assert.ok(Math.max(...rellano)-Math.min(...rellano)<.01,'rellano inclinado')
 const umbral=altura(...enE5((R.puerta[0]+R.puerta[1])/2,0))+1.45
 assert.ok(Math.abs(rellano[0]-umbral)<.02,'rellano y umbral de la puerta '+rellano[0].toFixed(2)+' '+umbral.toFixed(2))
 // La puerta queda libre: la baranda interior termina en el rellano.
 assert.ok(!bloqueada(...enE5((R.puerta[0]+R.puerta[1])/2,.35)),'puerta de Jumbo bloqueada')
 // Barandas: no se sale de lado, no se cae por el testero ni se entra bajo la losa desde el césped.
 for(const u of [4,9,14])assert.ok(bloqueada(...enE5(u,1.85))&&bloqueada(...enE5(u,2.05))&&bloqueada(...enE5(u,.2)),'baranda en u '+u)
 assert.ok(bloqueada(...enE5(R.fin+.1,1)),'cierre poniente del rellano')
 // Ancho libre entre barandas de al menos 1,2 m.
 assert.ok((R.v1-.08)-.2>=1.2)
 // Losa: caras superiores alineadas con la altura del peatón, nunca bajo el andén.
 let losa=0
 for(const {m,c,p} of caras['3_-8'].pisos){
  if(m!=='cement'||c!=='#b4afa5')continue
  const [x,y,z]=p.reduce((s,q)=>s.map((t,i)=>t+q[i]/p.length),[0,0,0])
  assert.ok(Math.abs(y-suelo(x,z))<.03,'losa desalineada '+[x.toFixed(1),z.toFixed(1),y.toFixed(2),suelo(x,z).toFixed(2)])
  for(const [qx,qy,qz] of p)assert.ok(qy>=altura(qx,qz)+.2,'losa bajo el andén')
  losa++
 }
 assert.ok(losa>=8,'caras de la losa '+losa)
 // Andén de la Calle 110: sin las bandas rojas genéricas. Solo quedan las bandas
 // de ladrillo a ras con el tono de arcilla, en las posiciones de fotos de calle.
 let bandas=0
 for(const {m,c,p} of caras['3_-8'].pisos){
  const centro=p.reduce((s,q)=>[s[0]+q[0]/p.length,s[1]+q[2]/p.length],[0,0]),[u,v]=coord(E5,centro)
  if(v<3.9||v>9.6||u<-15||u>E5.l+3)continue
  // La textura red_brick_pavers teñida daba el rojo saturado: no queda en este andén.
  assert.notEqual(m,'pavers','ladrillo rojo saturado en el andén u '+u.toFixed(1)+' v '+v.toFixed(1))
  if(c!==terracota)continue
  assert.equal(m,'paving')
  assert.ok(BANDAS_110.some(([a,b,c0,d])=>u>=a&&u<=b&&v>=c0&&v<=d),'banda fuera de lugar u '+u.toFixed(1)+' v '+v.toFixed(1))
  for(const [x,y,z] of p)assert.ok(Math.abs(y-(altura(x,z)+.205))<.02,'banda no está a ras')
  bandas++
 }
 assert.ok(bandas>=2,'bandas de ladrillo '+bandas)
 // Mobiliario: ningún farol, arbusto ni árbol de la celda dentro de la rampa.
 for(const {c,p} of caras['3_-8'].varas){
  if(['#f0f0eb','#7f8585'].includes(c))continue
  const [u,v]=coord(E5,[p[0],p[2]])
  assert.ok(!(u>R.pie-.3&&u<R.fin+.3&&v>-.1&&v<R.v1+.3),'mobiliario sobre la rampa '+c+' u '+u.toFixed(1)+' v '+v.toFixed(1))
 }
 resultados.recorridos={escalera,rampa,rampaJumbo,pendienteMax:+pendienteMax.toFixed(3),subida:+subida.toFixed(2),bandas,losa,setos,plataforma}

 // Carga por pasos: generador real del sector con el predio sustituido.
 const medir=async (id)=>{
  const t=[]
  // Tiempo de CPU del hilo por paso: no depende de la carga de la máquina.
  const medicion=(ms,valor,cpu)=>t.push(cpu??ms)
  medicion.cpu=true
  const g=await construirSector(id,2,medicion)
  for(const o of g.children)o.geometry.dispose()
  t.sort((a,b)=>a-b)
  return {pasos:t.length,p99:+t[Math.floor(.99*(t.length-1))].toFixed(3),max:+t.at(-1).toFixed(3)}
 }
 const carga={}
 // Mediana de tres vueltas tras calentar: las pausas aisladas del proceso
 // no deben confundirse con un paso caro del generador.
 for(const id of celdasSantaAna){
  await medir(id)
  const vueltas=[await medir(id),await medir(id),await medir(id)]
  const mediana=k=>vueltas.map(v=>v[k]).sort((a,b)=>a-b)[1]
  carga[id]={pasos:vueltas[0].pasos,p99:mediana('p99'),max:mediana('max')}
  assert.ok(carga[id].p99<8&&carga[id].max<60,'paso largo en '+id+' '+JSON.stringify(carga[id]))
 }
 console.log(JSON.stringify({mallas:resultados,carga}))
}finally{await limpiar()}
