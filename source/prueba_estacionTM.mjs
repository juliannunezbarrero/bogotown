// Levanta las 152 estaciones sin DOM y revisa cotas, presupuesto y entradas.
//   node source/prueba_estacionTM.mjs [id]
import * as T from '../dist/three.module.min.js'
import {contiene,cotaPiso,estacionesTM} from '../dist/pisoTM.js'
import {fabricaEstacionTM,puertasEstacion,gruposPuertas,ocupacionAtlasTM} from '../dist/estacionTM.js'
// Tiempo de CPU del hilo: no depende de qué tan ocupada esté la máquina.
const cpu=()=>{const {user,system}=process.threadCpuUsage();return (user+system)/1000}
const {abs,cos,hypot,max,min,sin}=Math
// Terreno sintético con pendiente, ondas largas y ruido de decímetros.
const altura=(x,z)=>.018*x-.011*z+1.6*sin(x/210)*cos(z/170)+.12*sin(x/9)*sin(z/7)
const fallas=[],crear=fabricaEstacionTM(T),solo=Number(process.argv[2])||0
const fallar=(e,t)=>fallas.push(`${e.id} ${e.nombre}: ${t}`)
if(ocupacionAtlasTM()>2048)fallas.push('El atlas no cabe: '+ocupacionAtlasTM())
const lista=estacionesTM.filter(e=>!solo||e.id===solo),tiempos=[],asientos=[],frios=[],datos=[]
let pisos=0,peorPiso=0,peorPaso=9,interior=9
// Triángulos de la estación en coordenadas del mundo.
function triangulos(e,grupo){
 const r=[]
 grupo.traverse(m=>{
  if(!m.isMesh)return
  const p=m.geometry.attributes.position.array,i=m.geometry.index.array
  for(let k=0;k<i.length;k+=3)r.push([0,1,2].map(j=>{const o=i[k+j]*3;return [p[o]+e.x,p[o+1],p[o+2]+e.z]}))
 })
 return r
}
// Con una vuelta basta para revisar la geometría. Las dos que calientan el compilador antes de
// medir la velocidad sólo hacen falta a fondo (`probar.mjs --todo`).
// Triángulos repartidos en celdas de 2 m, para mirar sólo los que cubren un punto.
function rejilla(ts){
 const r=new Map()
 for(const q of ts)for(let i=Math.floor(q[1]/2),I=Math.floor(q[2]/2);i<=I;i++)for(let j=Math.floor(q[3]/2),J=Math.floor(q[4]/2);j<=J;j++){const k=i*65536+j,l=r.get(k);if(l)l.push(q);else r.set(k,[q])}
 return (x,z)=>r.get(Math.floor(x/2)*65536+Math.floor(z/2))??[]
}
// Triángulos repartidos por metro de avance desde la boca: un corte sólo ve los que lo cruzan.
function rebanadas(ts,ex,ez,ix,iz,largo){
 const r=Array.from({length:Math.ceil(largo)+1},()=>[])
 for(const q of ts){
  let a=1e9,b=-1e9;for(const v of q[0]){const s=(v[0]-ex)*ix+(v[2]-ez)*iz;if(s<a)a=s;if(s>b)b=s}
  for(let k=max(0,Math.floor(a-.01)),K=min(r.length-1,Math.floor(b+.01));k<=K;k++)r[k].push(q)
 }
 return s=>r[Math.floor(s)]
}
const vueltas=process.env.PROBAR_A_FONDO?3:1
for(let vuelta=0;vuelta<vueltas;vuelta++)for(const e of lista){
 const t=cpu(),o=crear(e),t1=cpu()
 o.asentar(altura)
 if(!vuelta)frios.push([t1-t,e]);if(vuelta<vueltas-1)continue // las primeras vueltas calientan el compilador
 tiempos.push([t1-t,e]);asientos.push([cpu()-t1,e])
 let llamadas=0,lejos=0
 o.grupo.traverse(m=>{
  if(!m.isMesh)return
  llamadas++
  if(m.parent===o.grupo)lejos++
  for(const k in m.geometry.attributes){const a=m.geometry.attributes[k].array;for(let i=0;i<a.length;i++)if(!Number.isFinite(a[i])){fallar(e,'valor no finito en '+k);break}}
  const n=m.geometry.attributes.position.count;for(const i of m.geometry.index.array)if(i>=n){fallar(e,'índice fuera de rango');break}
  if(!Number.isFinite(m.geometry.boundingSphere.radius))fallar(e,'esfera')
 })
 datos.push([e,o.triangulos,o.triangulosLejos,llamadas,lejos])
 // Los conjuntos con varias plataformas pasan de 3.000 lejos; ninguno llega a 4.500.
 if(o.triangulos>40000)fallar(e,'triángulos '+o.triangulos)
 if(o.triangulosLejos>(e.piezas.filter(p=>p.tipo===5).length>1?4500:3000))fallar(e,'triángulos lejos '+o.triangulosLejos)
 if(llamadas>6||lejos>2)fallar(e,'llamadas '+llamadas)
 const ts=triangulos(e,o.grupo)
 if(!e.abierta)continue
 // Piso: caras horizontales a ras. Las franjas y losetas van a lo sumo 2,1 cm encima.
 const cerca=ts.map(t=>{const [[a,b,c],[d,f,g],[h,i,j]]=t;return [t,min(a,d,h),max(a,d,h),min(c,g,j),max(c,g,j),min(b,f,i),max(b,f,i)]}),sobre=rejilla(cerca)
 const obra=o.grupo.children.find(m=>m.isMesh),pos=obra.geometry.attributes.position.array,nor=obra.geometry.attributes.normal.array
 const arriba=[];for(let i=0,k=0;i<pos.length;i+=3,k+=4)if(nor[k+1]>120)arriba.push(i)
 for(const p of e.piezas){
  // Piso bajo los pies: vértices del contorno y veinte puntos interiores.
  const puntos=p.puntos.map(q=>[...q,1])
  for(let i=0,n=0;n<20&&i<200;i++){
   const [a,b,c,d]=p.caja,x=a+(c-a)*((i*.6180339+.11)%1),z=b+(d-b)*((i*.7548776+.37)%1)
   if(contiene(p.puntos,x,z)){puntos.push([x,z,0]);n++}
  }
  for(const [x,z,vertice] of puntos){
   const y=cotaPiso(e,p,x,z,altura);let mejor=9
   if(vertice){for(const i of arriba)if(abs(pos[i]+e.x-x)<.02&&abs(pos[i+2]+e.z-z)<.02)mejor=min(mejor,abs(pos[i+1]-y))}
   else for(const [t,a,b,c,d,f,g] of sobre(x,z)){
    if(x<a||x>b||z<c||z>d||f>y+.1||g<y-.1)continue
    const [A,B,C]=t,k=(B[0]-A[0])*(C[2]-A[2])-(C[0]-A[0])*(B[2]-A[2]);if(abs(k)<1e-4)continue
    const u=((x-A[0])*(C[2]-A[2])-(C[0]-A[0])*(z-A[2]))/k,v=((B[0]-A[0])*(z-A[2])-(x-A[0])*(B[2]-A[2]))/k
    if(u>=0&&v>=0&&u+v<=1)mejor=min(mejor,abs(A[1]+(B[1]-A[1])*u+(C[1]-A[1])*v-y))
   }
   pisos++;peorPiso=max(peorPiso,mejor)
   if(mejor>.02)fallar(e,`piso a ${mejor.toFixed(3)} m en la pieza ${p.i}${vertice?'':' (interior)'}`)
  }
  // Paso libre en la entrada: cortes cada 25 cm desde la boca hasta pasar los torniquetes.
  if(!p.entrada||p.tipo===0)continue
  const [ex,ez,r,w]=p.entrada,ix=-sin(r),iz=cos(r),dx=cos(r),dz=sin(r)
  const fondo=max(...p.puntos.map(([u,v])=>(u-ex)*ix+(v-ez)*iz)),hasta=min(fondo-.1,max(9,p.rampa+3)),boca=max(.9,p.entrada[3])
  const vecinos=rebanadas(cerca.filter(q=>q[1]<max(ex,ex+ix*hasta)+20&&q[2]>min(ex,ex+ix*hasta)-20&&q[3]<max(ez,ez+iz*hasta)+20&&q[4]>min(ez,ez+iz*hasta)-20),ex,ez,ix,iz,hasta),todos=rebanadas(cerca,ex,ez,ix,iz,fondo+2)
  // Lado de adentro: dos metros más allá del fondo, sobre la pieza vecina.
  const dentro=e.piezas.filter(o=>o!==p),lat=p.puntos.map(([u,v])=>[(u-ex)*ix+(v-ez)*iz,(u-ex)*dx+(v-ez)*dz]).filter(v=>v[0]>fondo-.6).map(v=>v[1])
  if(lat.length>1&&max(...lat)-min(...lat)<9)for(let s=fondo+.15;s<fondo+2;s+=.25){
   const m=(min(...lat)+max(...lat))/2,cx=ex+ix*s,cz=ez+iz*s,o=dentro.find(o=>contiene(o.puntos,cx+dx*m,cz+dz*m));if(!o)break
   const [g]=libre(todos(s),o,cx,cz,min(...lat),max(...lat))
   interior=min(interior,g)
   if(g<.9){fallar(e,`boca interior de la pieza ${p.i}: ${g.toFixed(2)} m libres a ${(s-fondo).toFixed(2)} m del fondo`);break}
  }
  function libre(corte,o,cx,cz,u,fin){
   const y=cotaPiso(e,o,cx+dx*(u+fin)/2,cz+dz*(u+fin)/2,altura),ocupado=[]
   for(const [t,x0,x1,z0,z1,a,b] of corte){
    if(b<y-.5||a>y+2.5||x0>cx+9||x1<cx-9||z0>cz+9||z1<cz-9)continue
    const q=[]
    for(let i=0;i<3;i++){
     const A=t[i],B=t[(i+1)%3],f=(A[0]-cx)*ix+(A[2]-cz)*iz,g=(B[0]-cx)*ix+(B[2]-cz)*iz
     if(f>0===g>0)continue
     const k=f/(f-g),u=A[0]+(B[0]-A[0])*k,v=A[2]+(B[2]-A[2])*k;q.push([(u-cx)*dx+(v-cz)*dz,A[1]+(B[1]-A[1])*k-cotaPiso(e,o,u,v,altura)])
    }
    if(q.length<2||max(q[0][1],q[1][1])<.1||min(q[0][1],q[1][1])>2)continue
    ocupado.push([min(q[0][0],q[1][0]),max(q[0][0],q[1][0])])
   }
   ocupado.sort((a,b)=>a[0]-b[0]);let hueco=0
   for(const [a,b] of ocupado){hueco=max(hueco,min(a,fin)-u);u=max(u,b)}
   return [max(hueco,fin-u)]
  }
  for(let s=.1;s<hasta;s+=.25){
   const ocupado=[],cx=ex+ix*s,cz=ez+iz*s,y=cotaPiso(e,p,cx,cz,altura)
   for(const [t,,,,,a,b] of vecinos(s)){
    if(b<y-.5||a>y+2.5)continue
    // Corte con el plano transversal, en alto sobre el piso de ese mismo punto.
    const q=[]
    for(let i=0;i<3;i++){
     const A=t[i],B=t[(i+1)%3],f=(A[0]-cx)*ix+(A[2]-cz)*iz,g=(B[0]-cx)*ix+(B[2]-cz)*iz
     if(f>0===g>0)continue
     const k=f/(f-g),u=A[0]+(B[0]-A[0])*k,v=A[2]+(B[2]-A[2])*k;q.push([(u-cx)*dx+(v-cz)*dz,A[1]+(B[1]-A[1])*k-cotaPiso(e,p,u,v,altura)])
    }
    if(q.length<2)continue
    if(max(q[0][1],q[1][1])<.1||min(q[0][1],q[1][1])>2)continue
    ocupado.push([min(q[0][0],q[1][0]),max(q[0][0],q[1][0])])
   }
   // Hueco más ancho dentro del contorno.
   const corte=[]
   for(let i=0,j=p.puntos.length-1;i<p.puntos.length;j=i++){
    const A=p.puntos[j],B=p.puntos[i],f=(A[0]-cx)*ix+(A[1]-cz)*iz,g=(B[0]-cx)*ix+(B[1]-cz)*iz
    if(f>0===g>0)continue
    const k=f/(f-g);corte.push((A[0]+(B[0]-A[0])*k-cx)*dx+(A[1]+(B[1]-A[1])*k-cz)*dz)
   }
   if(corte.length<2||max(...corte)-min(...corte)<boca*.8)continue // ya cruzó a la pieza vecina
   let u=min(...corte),hueco=0;const fin=max(...corte)
   ocupado.sort((a,b)=>a[0]-b[0])
   for(const [a,b] of ocupado){hueco=max(hueco,min(a,fin)-u);u=max(u,b)}
   hueco=max(hueco,fin-u)
   const pide=s<1?.9:.8
   if(hueco<pide&&fin-min(...corte)>1.6){fallar(e,`entrada de la pieza ${p.i}: ${hueco.toFixed(2)} m libres a ${s.toFixed(2)} m de la boca`);if(solo)console.log(s,min(...corte),fin,ocupado.map(v=>v.map(x=>x.toFixed(2)).join('~')).join(' '));break}
   peorPaso=min(peorPaso,hueco)
  }
 }
 const v=puertasEstacion(e),g=gruposPuertas(e)
 if(!e.portal&&!v.length)fallar(e,'sin puertas')
 for(const q of v)if(!Number.isFinite(q.x+q.z+q.a)||q.s<.8)fallar(e,'vano')
 // Reasentar y mover puertas no acumula error.
 const antes=pos.slice();o.asentar(()=>7);o.abrir(0,1);o.abrir(0,0);o.asentar(altura)
 for(let i=0;i<pos.length;i++)if(abs(antes[i]-pos[i])>1e-3){fallar(e,'reasentar no es repetible');break}
 o.liberar()
}
const orden=a=>[...a].sort((x,y)=>y[0]-x[0]),ver=(n,a)=>{const s=orden(a);console.log(n,'mediana',s[s.length>>1][0].toFixed(2),'ms · peores',s.slice(0,5).map(([t,e])=>`${e.nombre.slice(0,18)} ${t.toFixed(1)}`).join(', '))}
if(tiempos.some(([,e])=>!e.portal))ver('crear estaciones',tiempos.filter(([,e])=>!e.portal));if(tiempos.some(([,e])=>e.portal))ver('crear portales',tiempos.filter(([,e])=>e.portal))
ver('primera vuelta, en frío',frios);ver('asentar',asientos)
const por=i=>[...datos].sort((a,b)=>b[i]-a[i])
console.log('triángulos cerca: mediana',por(1)[datos.length>>1][1],'máx',por(1).slice(0,4).map(d=>d[0].nombre.slice(0,16)+' '+d[1]).join(', '))
console.log('triángulos lejos: mediana',por(2)[datos.length>>1][2],'máx',por(2).slice(0,6).map(d=>d[0].nombre.slice(0,16)+' '+d[2]).join(', '))
console.log('llamadas: máx',max(...datos.map(d=>d[3])),'cerca,',max(...datos.map(d=>d[4])),'lejos · piso peor',(peorPiso*100).toFixed(2),'cm en',pisos,'puntos · paso libre mínimo',peorPaso.toFixed(2),'m, boca interior',interior.toFixed(2),'m · atlas usado',ocupacionAtlasTM(),'px')
if(fallas.length){const g={};for(const f of fallas){const k=f.replace(/^.*?: /,'').replace(/[\d.]+/g,'#');(g[k]??=[]).push(f)};console.error(fallas.length+' fallas');for(const k in g)console.error(g[k].length+' × '+k+'\n  '+g[k].slice(0,14).join('\n  '));process.exit(1)}
console.log(lista.length+' estaciones correctas')
