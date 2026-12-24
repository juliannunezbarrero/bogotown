// node source/prueba_carrera13.mjs — Carrera 13 de la 82 a la 87: frentes, andenes, paso libre, avisos, gente y peso.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
const {cargar,construirSector,mats,limpiar}=await preparar()
try{
 const {carrera13,reemplazos13,obstaculosTerrazas,sustituye}=await cargar('carrera13'),{reemplazosRosa}=await cargar('zonaRosa'),{abrir}=await cargar('ciudad')
 const {SUR,MEDIO,NORTE,en,PASO,gente13,bancas}=await cargar('carrera13Plano'),{enMarco,aMarco,aforoT}=await cargar('zonaTPlano'),{marcasT,caras}=await cargar('zonaTMarcas')
 const celdas=['1_3','1_4','1_5'],datos={},huellas=new Map(),rects=[]
 for(const id of celdas){
  datos[id]=abrir(JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+id+'.bin',import.meta.url)))),id)
  for(const p of datos[id][1])huellas.set(p[0],p[3])
  obstaculosTerrazas(id,(...r)=>rects.push(r))
 }
 const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])s=!s;return s}
 const enPredio=(x,z)=>{for(const [id,r] of huellas)if(dentro(r,x,z))return id;return 0}
 const toca=(x,z,r=.24)=>rects.some(([X,Z,w,d,a])=>{const u=x-X,v=z-Z;return Math.abs(u*Math.cos(a)+v*Math.sin(a))<w/2+r&&Math.abs(v*Math.cos(a)-u*Math.sin(a))<d/2+r})
 assert(reemplazos13.size>=24&&[...reemplazos13].every(id=>huellas.has(id)&&sustituye(id)&&!reemplazosRosa.has(id)),'Predios sin dueño o con dos')
 // Paso libre en cada andén, y nada en los carriles. La calzada: medio ancho a cada lado del eje.
 const via=[[SUR,2.95,-3.45],[MEDIO,3.5,-3.5],[NORTE,3.4,-3.4]],enVia=(x,z)=>via.some(([m,a,b])=>{const [s,d]=aMarco(m,x,z);return s>0&&s<m.l&&d<a&&d>b})
 for(const [m,a,b,d0,d1] of PASO)for(let z=a;z>b;z-=.4)for(let d=d0+.25;d<d1-.2;d+=.35){const p=enMarco(m,en(m,z),d);assert(!toca(...p),`Andén ocupado en z ${z.toFixed(1)}, d ${d.toFixed(1)}`);assert(!enPredio(...p),`El paso entra al predio ${enPredio(...p)} en z ${z.toFixed(1)}`)}
 for(const [x,z] of rects)assert(!enVia(x,z),`Obstáculo en la calzada ${x},${z}`)
 // Lo que dibuja el módulo, cara por cara.
 const T=await import('../dist/three.module.min.js'),{Batch}=await cargar('render'),propias={}
 for(const id of celdas){
  const b=new Batch(new T.Group(),false),vista=b.face,l=propias[id]=[]
  b.face=function(m,p,c,uv,n){l.push([m,p.map(q=>[...q])]);return vista.call(this,m,p,c,uv,n)}
  for(const _ of carrera13(b,{id},2,datos[id]));
 }
 let piso=0
 for(const l of Object.values(propias))for(const [m,p] of l){
  assert(p.length<5&&p.flat().every(Number.isFinite),'Cara mala en '+m)
  const x=p.reduce((s,q)=>s+q[0],0)/p.length,z=p.reduce((s,q)=>s+q[2],0)/p.length,y=Math.min(...p.map(q=>q[1]))
  if(y>.45&&y<4)assert(!enVia(x,z),`${m} sobre la calzada en ${x.toFixed(1)},${y.toFixed(1)},${z.toFixed(1)}`)
  // El adoquín sólo se ve por arriba.
  if(m==='baldosaT'){piso++;const [A,B,C]=p;assert((B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2])>0,'Adoquín boca abajo')}
 }
 assert(piso>400,'Falta adoquín: '+piso)
 for(const [m,z,d] of [[SUR,1090,-5],[SUR,1060,5],[SUR,960,6],[MEDIO,800,0],[MEDIO,740,6],[MEDIO,730,-5.5],[NORTE,640,6]]){
  const [x,Z]=enMarco(m,en(m,z),d);assert(Object.values(propias).some(l=>l.some(([k,p])=>k==='baldosaT'&&dentro(p.map(q=>[q[0],q[2]]),x,Z))),'Hueco en el piso, z '+z)
 }
 // Avisos: cada uno con sus cintas a la vista y una placa o un muro a menos de 35 cm por detrás.
 const muros=Object.values(propias).flat().filter(([m])=>!['calMonserrate','glass','vitrina93','warm'].includes(m))
 for(const [k,x,z] of [['brasserie',297.7,783.2],['belle',295.2,766.9],['agadon',297.9,726.8],['cimi',298.3,734.8],['lucca',320.6,786.8],['crossfit',311.8,592.7],['rigoletto',312.1,616.7],['hooters',313.1,989.6],['storia',310.1,1077.3]]){
  assert(marcasT[k]?.length,'Sin aviso '+k);for(const c of marcasT[k])for(const [,q] of caras(c))assert(q.length===4&&q.flat().every(Number.isFinite))
  const letras=Object.values(propias).flat().filter(([m,p])=>m==='calMonserrate'&&p.every(q=>Math.hypot(q[0]-x,q[2]-z)<2.6)&&Math.abs(p[0][1]-p[2][1])<1.3)
  assert(letras.length>9,`El aviso ${k} no está en su fachada: ${letras.length}`)
  assert(muros.some(([,p])=>{const X=p.map(q=>q[0]),Z=p.map(q=>q[2]);return Math.min(...X)<x+.1&&Math.max(...X)>x-.4&&Math.min(...Z)<z&&Math.max(...Z)>z}),'Aviso sin placa: '+k)
 }
 // Sofitel: el nombre va en los dos costados de la marquesina y se lee desde afuera, no por la espalda.
 for(const lado of [1,-1])assert(propias['1_3'].filter(([m,p])=>{const [A,B,C]=p;return m==='calMonserrate'&&p.every(q=>q[0]<321.4&&q[1]>2.6&&q[1]<3.1&&Math.abs(q[2]-725.5-lado*1.68)<.06)&&((B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]))*lado>0}).length>20,'Sofitel al revés '+lado)
 // Gente: fuera de muros y muebles, con tope por celda y según la hora.
 const gente=gente13(),por={}
 for(const q of gente){
  const puntos=q.ruta?q.ruta.flatMap(([x,z],i,l)=>{if(!i)return [];const [X,Z]=l[i-1],n=Math.ceil(Math.hypot(x-X,z-Z)/.5);return Array.from({length:n+1},(_,k)=>[X+(x-X)*k/n,Z+(z-Z)*k/n])}):[[q.x,q.z]]
  for(const [x,z] of puntos){assert(!enPredio(x,z)&&!enVia(x,z),`${q.clase} en mal sitio ${x.toFixed(1)},${z.toFixed(1)}`);if(!q.banca)assert(!toca(x,z,.05),`${q.clase} sobre un mueble ${x.toFixed(1)},${z.toFixed(1)}`)}
  const [x,z]=puntos[puntos.length>>1],c='1_'+Math.floor((z+243)/256);por[c]=(por[c]??0)+1
 }
 assert(Object.values(por).every(n=>n<=75),'Demasiada gente '+JSON.stringify(por))
 const cuantos=h=>gente.filter(q=>q.clase==='fila'?h>=19:q.desde<=aforoT(h)).length
 assert(cuantos(21)>cuantos(16)&&cuantos(16)>cuantos(5)&&bancas.length>15)
 // Peso: +10 % de cerca y nada más a media distancia ni lejos, frente a la Zona T ya terminada (a6b7d15c).
 const antes={'1_3':[5632,20222,68056],'1_4':[30439,87637,416316],'1_5':[28552,85334,327903]},fotos=await cargar('edificiosFoto'),peso={}
 for(const id of celdas){
  await fotos.prepararFotos(id)
  for(const n of [0,1,2]){
   const g=await construirSector(id,n,null,null,null,fotos);let t=0
   g.traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)})
   // De cerca, el sector del juego trae el adoquín: el módulo está enganchado en sedes.js.
   if(n===2)assert(g.children.some(o=>o.material===mats.baldosaT),'Sin andén nuevo en '+id)
   ;(peso[id]??=[]).push(Math.round(t));assert(t<=antes[id][n]*(n===2?1.1:1),`Peso de ${id} a distancia ${n}: ${Math.round(t)} contra ${antes[id][n]}`)
  }
 }
 console.log('Carrera 13:',JSON.stringify({predios:reemplazos13.size,obstaculos:rects.length,gente:por,noche:cuantos(21),tarde:cuantos(16),madrugada:cuantos(5),peso}))
}finally{await limpiar()}
