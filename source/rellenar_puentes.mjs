// Devuelve al MDT el suelo a ras bajo los tableros de la Calle 100 entre la
// Carrera 19 y la Carrera 11 (puente sobre la glorieta de la 15 y la Novena).
//
// El MDT de IDECA 2025 trae a lo largo del eje de ese puente un surco de 2 a
// 2,8 m confinado a la huella del tablero: en x -90..-20 y x 130..180, z≈-990,
// el terreno baja a 0,7-1,4 m mientras a 30-45 m a cada lado y en las calles
// transversales fuera de la huella (Vía local en x≈2, Carrera 15) está a 3,5-5 m.
// En la realidad bajo el puente está la glorieta a ras de la 15 y las
// calzadas laterales de la 100, sin deprimido: es el hueco que deja el
// filtrado del tablero en el modelo de terreno. El juego pintaba ese surco en
// el suelo, las calzadas y los andenes de debajo (ver source/anomalia_mdt_tableros.mjs).
//
// Igual que source/rellenar_deprimidos.mjs: membrana de Laplace apoyada en las
// muestras de fuera de la huella; sólo sube muestras, guarda las cotas
// originales en source/datos/mdt_puentes_original.json y es idempotente.
// Deja fuera, para que los rellenos toquen muestras disjuntas:
//  - el corredor de cada paso deprimido de desnivelesDatos.js (ancho de la obra
//    + 12 m y 40 m de prolongación en cada boca), que rellena rellenar_deprimidos;
//  - todo lo que esté a 52 m o menos de la máscara hueco94 (intercambiador de la 94).
// En la integración se corre de último (deprimidos, 94, puentes).
//
// Uso: node source/rellenar_puentes.mjs [--medir]
import {readdirSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
import {dirname,join} from 'node:path'

const RAIZ=join(dirname(fileURLToPath(import.meta.url)),'..')
const {pasosInferiores}=await import(join(RAIZ,'dist/crucesZonas.js'))
const {paginaUrbana}=await import(join(RAIZ,'dist/urbana.js'))
const {tablerosOriginales}=await import(join(RAIZ,'dist/viaductos.js'))
const medir=process.argv.includes('--medir')
const N=103,ESCALA=40

// Huellas a rellenar: tableros por grupo y tramo en x, con su ancho más 6 m.
// Sólo los surcos revisados uno a uno; el de la Séptima (x≈1300, -6 m) se
// conserva porque puede ser la vía real bajo el puente (ver el informe).
const HUELLAS=[
 {grupo:'Avenida Calle 100',x0:-170,x1:285,margen:6},
 {grupo:'TransMilenio',x0:-170,x1:285,z0:-1060,z1:-930,margen:6},
]

const paginas=new Map()
const ruta=(u,v)=>join(RAIZ,'dist/ciudad',(paginaUrbana(u,v)?'urbana/mdt/':'mdt/')+u+'_'+v+'.bin')
function pagina(u,v){
 const id=u+','+v
 if(paginas.has(id))return paginas.get(id)
 let b=readFileSync(ruta(u,v))
 if(b[0]===31&&b[1]===139)b=gunzipSync(b)
 const d=new Int16Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)),q=new Int32Array(N*N)
 for(let j=0;j<N;j++){
  let acum=0
  for(let i=0,k=j*N;i<N;i++,k++){acum+=d[k];q[k]=acum+(j?q[k-N]:0)}
 }
 const p={u,v,q,cambio:false}
 paginas.set(id,p);return p
}
function* donde(gx,gz){
 for(let u=Math.floor((gx-51)/96);u<=Math.ceil((gx+51)/96);u++)for(let v=Math.floor((gz-51)/96);v<=Math.ceil((gz+51)/96);v++){
  const X=gx-u*96+51,Z=gz-v*96+51
  if(X>=0&&X<N&&Z>=0&&Z<N)yield [u,v,Z*N+X]
 }
}
const leer=(gx,gz)=>{const u=Math.round(gx/96),v=Math.round(gz/96);return pagina(u,v).q[(gz-v*96+51)*N+gx-u*96+51]}
function escribir(gx,gz,q){
 for(const [u,v,k] of donde(gx,gz)){
  const p=pagina(u,v)
  if(p.q[k]!==q){p.q[k]=q;p.cambio=true}
 }
}
function distancia(x,z,eje){
 let d=Infinity
 for(let i=1;i<eje.length;i++){
  const [a,b]=eje[i-1],[c,e]=eje[i],dx=c-a,dz=e-b,L=dx*dx+dz*dz||1
  const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/L))
  d=Math.min(d,Math.hypot(x-a-t*dx,z-b-t*dz))
 }
 return d
}

// Exclusiones: corredores de los deprimidos (mismo criterio que rellenar_deprimidos).
const corredores=[]
for(const [,rutas] of pasosInferiores)for(const r of rutas){
 const eje=r[5].map(([x,z])=>[x,z]),w=r[0]+.12+12,k=Math.min(eje.length-1,4)
 const prolonga=(a,b)=>{const dx=a[0]-b[0],dz=a[1]-b[1],L=Math.hypot(dx,dz)||1;return [a,[a[0]+dx/L*40,a[1]+dz/L*40]]}
 corredores.push({w,eje},{w,eje:prolonga(eje[0],eje[k])},{w,eje:prolonga(eje.at(-1),eje.at(-1-k))})
}
// Máscara hueco94: basta la caja del intercambiador (x -551..-229,
// z -611..-154, la de pisos.js) con 52 m de margen; la Calle 100 queda lejos.
const caja94=[-551-52,-611-52,-229+52,-154+52]
// rellenar_deprimidos.mjs ensancha su corredor donde el valle del MDT es más
// ancho que 12 m y deja aquí la lista exacta de sus muestras.
const corredoresDeprimidos=new Set(JSON.parse(readFileSync(join(RAIZ,'source/datos/corredores_deprimidos.json'),'utf8')))
const excluida=(x,z)=>corredoresDeprimidos.has(Math.round(x/8)+','+Math.round((z+115)/8))||corredores.some(c=>distancia(x,z,c.eje)<=c.w)||
 x>=caja94[0]&&x<=caja94[2]&&z>=caja94[1]&&z<=caja94[3]

const ORIGINAL=join(RAIZ,'source/datos/mdt_puentes_original.json')
let originales={}
try{originales=JSON.parse(readFileSync(ORIGINAL,'utf8'))}catch{}
// Cota original de las muestras propias (y, si faltara, la de otro relleno).
const todos={}
for(const f of readdirSync(join(RAIZ,'source/datos')))if(/^mdt_.*original.*\.json$/.test(f)&&f!=='mdt_puentes_original.json')
 Object.assign(todos,JSON.parse(readFileSync(join(RAIZ,'source/datos',f),'utf8')))
const leerOriginal=(gx,gz)=>originales[gx+','+gz]??todos[gx+','+gz]??leer(gx,gz)

const dentro=new Map()
for(const {grupo,x0,x1,z0=-Infinity,z1=Infinity,margen} of HUELLAS){
 for(const [g,,,ancho,,,,eje] of tablerosOriginales){
  if(g!==grupo||!eje.some(([x,z])=>x>=x0&&x<=x1&&z>=z0&&z<=z1))continue
  const tramo=eje.filter(([x,z,h])=>x>=x0&&x<=x1&&z>=z0&&z<=z1&&h>=.5).map(([x,z])=>[x,z])
  if(tramo.length<2)continue
  const w=ancho+margen
  let a=Infinity,b=Infinity,c=-Infinity,e=-Infinity
  for(const [x,z] of tramo){a=Math.min(a,x-w);b=Math.min(b,z-w);c=Math.max(c,x+w);e=Math.max(e,z+w)}
  for(let gx=Math.floor(a/8);gx<=Math.ceil(c/8);gx++)for(let gz=Math.floor((b+115)/8);gz<=Math.ceil((e+115)/8);gz++){
   const x=gx*8,z=gz*8-115
   if(distancia(x,z,tramo)>w||excluida(x,z))continue
   dentro.set(gx+','+gz,[gx,gz,leerOriginal(gx,gz)])
  }
 }
}
for(const [k,[,,q]] of dentro)originales[k]=q
const valor=new Map([...dentro].map(([k,[,,q]])=>[k,q]))
// Se corre de último: los bordes toman la cota ya rellenada por deprimidos y la 94.
const vecino=(gx,gz)=>valor.get(gx+','+gz)??leer(gx,gz)
for(let it=0;it<6000;it++){
 let maximo=0
 for(const [k,[gx,gz]] of dentro){
  const n=(vecino(gx-1,gz)+vecino(gx+1,gz)+vecino(gx,gz-1)+vecino(gx,gz+1))/4
  maximo=Math.max(maximo,Math.abs(n-valor.get(k)))
  valor.set(k,n)
 }
 if(maximo<.01)break
}
let subidas=0,mayor=0,suma=0
const tocadas=new Set()
for(const [k,[gx,gz,q]] of dentro){
 const nuevo=q+Math.round(Math.max(0,valor.get(k)-q))
 if(nuevo>q){subidas++;mayor=Math.max(mayor,nuevo-q);suma+=nuevo-q}
 for(const [u,v] of donde(gx,gz))tocadas.add(u+'_'+v)
 if(!medir)escribir(gx,gz,nuevo)
}
console.log(`Calle 100 (Cra 19 a Cra 11): ${dentro.size} muestras en la huella, ${subidas} suben, máx ${(mayor/ESCALA).toFixed(2)} m, media ${(subidas?suma/subidas/ESCALA:0).toFixed(2)} m`)
console.log('páginas de la huella:',[...tocadas].join(', '))
if(!medir){
 let escritas=0
 for(const p of paginas.values()){
  if(!p.cambio)continue
  const d=new Int16Array(N*N)
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){
   const k=j*N+i
   const v=p.q[k]-(i?p.q[k-1]:0)-(j?p.q[k-N]:0)+(i&&j?p.q[k-N-1]:0)
   if(v< -32768||v>32767)throw Error('Desborde en '+p.u+'_'+p.v)
   d[k]=v
  }
  writeFileSync(ruta(p.u,p.v),gzipSync(Buffer.from(d.buffer),{level:9}))
  escritas++
 }
 mkdirSync(dirname(ORIGINAL),{recursive:true})
 writeFileSync(ORIGINAL,JSON.stringify(originales))
 console.log('páginas reescritas:',escritas)
}
