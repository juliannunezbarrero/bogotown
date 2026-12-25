// Busca losas de andén donde no van. Arma el suelo de cada celda con el generador del juego y mira sólo las caras del andén.
//   node source/auditar_andenes.mjs [parte de] [celda ...] [--json salida.json] [--ciudad otro_ciudad.js] [--nivel 0|1|2]
// «encima»: puntos de la calzada (uno por metro, en el eje y a los lados) tapados por una losa a más de 3,5 cm del asfalto.
// «remate»: calle con carros que termina contra un camino peatonal con el andén levantado de lado a lado.
// «ciega»: lo mismo, sin camino al otro lado: es una calle ciega y su andén da la vuelta. Sólo se cuenta.
// «invertido»: metros de bordillo con el andén del lado de la calzada.
// Con --json guarda además una huella por celda del andén y otra del resto del suelo, para comparar antes y después.
import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs'),{sectorUrbano}=await import('../dist/urbana.js')
const {abs,floor,hypot,max,min,round,sqrt}=Math,D=new URL('../dist/',import.meta.url)
const arg=process.argv.slice(2),opcion=n=>{const k=arg.indexOf(n);return k<0?null:arg.splice(k,2)[1]}
const salida=opcion('--json'),nivel=+(opcion('--nivel')??2),otra=opcion('--ciudad'),parte=/^\d+$/.test(arg[0])?+arg.shift():0,de=/^\d+$/.test(arg[0])?+arg.shift():1
const fuente=String(readFileSync(otra??new URL('ciudad.js',D)))
const inicio=' let trabajoAnden=0\n',fin=' // Esténcil pintado en los tramos largos.'
if(fuente.split(inicio).length!==2||fuente.split(fin).length!==2)throw Error('Cambió el bucle del andén en ciudad.js')
const ciudad=fuente.replace(inicio,inicio+' b.marcar?.(0)\n').replace(fin,' b.marcar?.(1)\n'+fin)+'\nexport {fasesSuelo}\n'
const {cargar,mats,T}=await preparar(false,null,{ciudad})
const {abrir,fasesSuelo}=await cargar('ciudad'),{prepararSede}=await cargar('sedes'),{cargarPagina}=await cargar('relieve'),{invasionTM}=await cargar('carrilTM'),{Batch}=await cargar('render')
const ruta=id=>{const [i,j]=id.split('_').map(Number);return 'ciudad/'+(sectorUrbano(i,j)?'urbana/':max(abs(i),abs(j))>11?'norte/':'')+id+'.bin'}
let lista=arg
if(!lista.length){
 const todas=['ciudad/','ciudad/norte/','ciudad/urbana/'].flatMap(c=>readdirSync(new URL(c,D)).filter(f=>/^-?\d+_-?\d+\.bin$/.test(f)).map(f=>c+f))
 lista=todas.filter(f=>ruta(f.split('/').at(-1).slice(0,-4))===f).map(f=>f.split('/').at(-1).slice(0,-4)).sort().filter((_,k)=>k%de===parte)
}
const alSegmento=(x,z,[a,b],[c,d])=>{const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return hypot(x-a-t*u,z-b-t*v)}
const alEje=(x,z,r)=>{let d=1e9;for(let k=1;k<r.length;k++)d=min(d,alSegmento(x,z,r[k-1],r[k]));return d}
const res={},total={celdas:0,encima:0,remate:0,ciega:0,borde:0,invertido:0,rotas:0,triangulos:0,vertices:0}
for(const id of lista){
 const [i,j]=id.split('_').map(Number)
 let bytes;try{bytes=readFileSync(new URL(ruta(id),D))}catch{continue}
 await Promise.all([prepararSede(id),cargarPagina(i*256,j*256-115)])
 const d=abrir(JSON.parse(gunzipSync(bytes)),id);d[0].invasionTM=invasionTM
 const b=new Batch(new T.Group(),false),cortes=[{},{}];b.alCompletar=()=>{}
 b.marcar=k=>{for(const m in b.chunks)cortes[k][m]=[b.chunks[m].pos.length,b.chunks[m].i.length]}
 // Los turnos largos no importan aquí: se arma la celda de una vez.
 try{for(const _ of fasesSuelo(b,i,j,d,nivel,null)){}}catch(e){console.log('sin armar',id,String(e.message).slice(0,160));continue}
 total.celdas++
 for(const q of Object.values(b.chunks)){total.triangulos+=q.i.length/3;total.vertices+=q.pos.length/3}
 const caras=[],anden=createHash('md5'),resto=createHash('md5')
 for(const m of Object.keys(b.chunks).sort()){
  const q=b.chunks[m],pos=Array.from(q.pos.array?q.pos.array.subarray(0,q.pos.length):q.pos),ix=q.i.array?q.i.array.subarray(0,q.i.length):q.i
  const [p0,i0]=cortes[0][m]??[0,0],[p1,i1]=cortes[1][m]??[p0,i0]
  anden.update(m+Float32Array.from(pos.slice(p0,p1)).join());resto.update(m+Float32Array.from([...pos.slice(0,p0),...pos.slice(p1)]).join())
  const roto=pos.findIndex(v=>!Number.isFinite(v));if(roto>=0){total.rotas++;console.log('vértice roto',id,m,pos.slice(roto-roto%3,roto-roto%3+3).join())}
  if(m==='road'||m==='paint')continue
  for(let k=i0;k<i1;k+=3){
   const [A,B,C]=[0,1,2].map(n=>{const v=ix[k+n]*3;return [pos[v],pos[v+1],pos[v+2]]}),det=(B[2]-C[2])*(A[0]-C[0])+(C[0]-B[0])*(A[2]-C[2])
   if(abs(det)>1e-4&&max(A[1],B[1],C[1])>.22)caras.push([A,B,C,det])
  }
 }
 const X0=i*256-128,Z0=j*256-243,G=8,casilla=new Map()
 for(const c of caras){const [A,B,C]=c;for(let u=floor((min(A[0],B[0],C[0])-X0)/G);u<=floor((max(A[0],B[0],C[0])-X0)/G);u++)for(let v=floor((min(A[2],B[2],C[2])-Z0)/G);v<=floor((max(A[2],B[2],C[2])-Z0)/G);v++){const k=u*999+v;casilla.has(k)?casilla.get(k).push(c):casilla.set(k,[c])}}
 const losa=(x,z)=>{let y=-9;for(const [A,B,C,det] of casilla.get(floor((x-X0)/G)*999+floor((z-Z0)/G))??[]){const w=((B[2]-C[2])*(x-C[0])+(C[0]-B[0])*(z-C[2]))/det,v=((C[2]-A[2])*(x-C[0])+(A[0]-C[0])*(z-C[2]))/det;if(w>=0&&v>=0&&w+v<=1)y=max(y,w*A[1]+v*B[1]+(1-w-v)*C[1])}return y}
 // A ras del suelo: los puentes y los pasos hundidos llevan su propio borde.
 const vias=d[0].filter(v=>!v[6]),hallados=[]
 for(const v of vias){
  const w=v[0]/100;let n=0,donde
  for(let k=1;k<v[3].length;k++){const [a,c]=v[3][k-1],[e,f]=v[3][k],l=hypot(e-a,f-c);if(l<.5)continue
   for(let s=.5;s<l;s++)for(const o of [-.85,-.5,0,.5,.85]){const x=a+(e-a)*s/l-(f-c)/l*o*w,z=c+(f-c)*s/l+(e-a)/l*o*w;if(losa(x,z)>.22){n++;donde??=[round(x),round(z)]}}}
  if(n){hallados.push(['encima',v[2],n,...donde]);total.encima+=n}
 }
 // Bordillo trazado al revés: la losa cae sobre el asfalto y no sobre la acera.
 const en=(x,z)=>vias.some(v=>alEje(x,z,v[3])<v[0]/100-.1);let largo=0,mal=0,donde
 for(const r of d[4]){let L=0,M=0;for(let k=1;k<r.length;k++){const [a,c]=r[k-1],[e,f]=r[k],l=hypot(e-a,f-c);if(l<2)continue;const x=(a+e)/2,z=(c+f)/2,p=-(f-c)/l*.6,q=(e-a)/l*.6;L+=l;if(en(x+p,z+q)&&!en(x-p,z-q))M+=l}
  if(M>4&&M>L*.6){mal+=M;donde??=[round(r[0][0]),round(r[0][1])]}}
 if(mal){hallados.push(['invertido','',round(mal),...donde]);total.invertido++}
 const sendas=d[2].filter(q=>q[0]===6||q[0]===8).map(q=>q[1])
 for(const v of vias)for(const fin of [0,1]){
  const r=fin?v[3]:[...v[3]].reverse(),E=r.at(-1),w=v[0]/100;let k=r.length-2;while(k>0&&hypot(E[0]-r[k][0],E[1]-r[k][1])<.5)k--
  const l=hypot(E[0]-r[k][0],E[1]-r[k][1]);if(l<.5)continue
  const u=(E[0]-r[k][0])/l,q=(E[1]-r[k][1])/l
  if(vias.some(o=>o!==v&&alEje(...E,o[3])<o[0]/100+.2))continue
  // Pegado al límite de la celda la calle sigue en la vecina.
  if(min(E[0]-X0,X0+256-E[0],E[1]-Z0,Z0+256-E[1])<.25)continue
  const cierra=[-.3,0,.3].filter(o=>losa(E[0]+u*(sqrt(1-o*o)*w+.25)-q*o*w,E[1]+q*(sqrt(1-o*o)*w+.25)+u*o*w)>.24).length>1
  if(!cierra){if(min(E[0]-X0,X0+256-E[0],E[1]-Z0,Z0+256-E[1])<w+2.57)total.borde++;continue}
  const senda=min(1e9,...sendas.map(s=>alEje(...E,s))),tipo=senda<1?'remate':'ciega'
  total[tipo]++;hallados.push([tipo,v[2],+min(senda,99).toFixed(1),+E[0].toFixed(1),+E[1].toFixed(1),+u.toFixed(3),+q.toFixed(3),w])
 }
 res[id]={anden:anden.digest('hex'),resto:resto.digest('hex'),caras:caras.length,triangulos:Object.values(b.chunks).reduce((s,q)=>s+q.i.length/3,0),hallados}
 if(arg.length)for(const h of hallados)console.log(id,...h)
}
if(salida)writeFileSync(salida,JSON.stringify(res))
console.log(JSON.stringify(total));process.exit(0)
