// Devuelve al MDT la cota de la calle sobre los pasos deprimidos genéricos.
//
// El MDT de IDECA 2025 trae la zanja real de cada deprimido como un valle de
// 3 a 4 m, ensanchado por la rejilla de 8 m y el spline de relieve.js. El
// juego dibuja la rasante del paso como altura(x,z)+h, así que la zanja se
// hundía dos veces y el terreno, los andenes, las calzadas vecinas, los árboles
// y los edificios bajaban en ladera hacia la boca. Aquí se rellena ese valle
// a lo largo de cada eje de desnivelesDatos.js (más una prolongación recta en
// cada boca) con una membrana (Laplace) apoyada en las muestras de fuera del
// corredor. Sólo sube muestras, nunca las baja, y es idempotente: el borde del
// corredor no cambia, así que una segunda pasada da el mismo resultado.
//
// Uso: node source/rellenar_deprimidos.mjs [--medir]
// Con --medir sólo informa cuánto subiría cada paso, sin escribir.
// No toca el intercambiador de la 94 (hundido.js) ni los pasos de módulos
// locales registrados con registrarPaso.
import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
import {dirname,join} from 'node:path'
import {mkdirSync} from 'node:fs'

const RAIZ=join(dirname(fileURLToPath(import.meta.url)),'..')
const {pasosInferiores}=await import(join(RAIZ,'dist/crucesZonas.js'))
const {paginaUrbana}=await import(join(RAIZ,'dist/urbana.js'))
const medir=process.argv.includes('--medir')
// Más allá del muro: el valle del MDT llega a unos 12 m del muro.
const MARGEN=12
// Prolongación recta del corredor fuera de cada boca: el MDT muestra la zanja
// real más larga que las rampas modeladas (en la 100, unos 45 m al occidente).
const PROLONGA=40
const N=103,ESCALA=40

// Página (u,v) ↔ muestra mundial (gx,gz): x=8*gx, z=8*gz-115.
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
// Todas las páginas que contienen la muestra (se solapan 3 a cada lado).
function* donde(gx,gz){
 for(let u=Math.floor((gx-51)/96);u<=Math.ceil((gx+51)/96);u++)for(let v=Math.floor((gz-51)/96);v<=Math.ceil((gz+51)/96);v++){
  const X=gx-u*96+51,Z=gz-v*96+51
  if(X>=0&&X<N&&Z>=0&&Z<N)yield [u,v,Z*N+X]
 }
}
function leer(gx,gz){
 const u=Math.round(gx/96),v=Math.round(gz/96)
 return pagina(u,v).q[(gz-v*96+51)*N+gx-u*96+51]
}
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
// Prolongación recta en cada boca: [boca, punto a PROLONGA m] con la
// tangente tomada a unos 10 m para no seguir un quiebre corto.
function prolongaciones(eje){
 const k=Math.min(eje.length-1,4)
 const tramo=(a,b)=>{const dx=a[0]-b[0],dz=a[1]-b[1],L=Math.hypot(dx,dz)||1;return [a,[a[0]+dx/L*PROLONGA,a[1]+dz/L*PROLONGA]]}
 return [tramo(eje[0],eje[k]),tramo(eje.at(-1),eje.at(-1-k))]
}
// Peso del relleno: 1 sobre la obra; en la prolongación baja a 0 con la
// distancia a la boca, para empalmar con la calle tal como la trae el MDT.
function peso(x,z,ejes){
 let f=0
 for(const ruta of ejes){
  if(sobreObra(x,z,ruta))return 1
  for(const [a,b] of ruta.fuera){
   if(distancia(x,z,[a,b])>ruta.w)continue
   const dx=b[0]-a[0],dz=b[1]-a[1]
   const s=((x-a[0])*dx+(z-a[1])*dz)/PROLONGA
   f=Math.max(f,1-Math.max(0,s)/PROLONGA)
  }
 }
 return f
}
// Dentro del corredor de la obra con el margen de cada estación y lado.
function sobreObra(x,z,{eje,base,margen}){
 for(let i=1;i<eje.length;i++){
  const [a,b]=eje[i-1],[c,d]=eje[i],dx=c-a,dz=d-b,L=Math.hypot(dx,dz)
  if(L<.01)continue
  const t=((x-a)*dx+(z-b)*dz)/(L*L),lado=((x-a)*-dz+(z-b)*dx)/L
  const m=margen[lado<0?0:1]
  if(t>=0&&t<=1&&Math.abs(lado)<=base+m[i-1]+(m[i]-m[i-1])*t)return true
  if(Math.hypot(x-c,z-d)<=base+m[i])return true
 }
 const [a,b]=eje[0],[c,d]=eje.at(-1)
 return Math.hypot(x-a,z-b)<=base+MARGEN||Math.hypot(x-c,z-d)<=base+MARGEN
}
// Cotas originales del MDT dentro de los corredores. La primera pasada las
// guarda; las siguientes parten de ellas, así que el guion es idempotente.
const ORIGINAL=join(RAIZ,'source/datos/mdt_deprimidos_original.json')
let originales={}
try{originales=JSON.parse(readFileSync(ORIGINAL,'utf8'))}catch{}
// Los bordes de la membrana se leen en el MDT original de todos los rellenos
// (source/datos/mdt_*_original.json: 94 y puentes). Este guion va primero
// en la cadena; sin esto leía el relleno de rellenar_puentes como borde y la
// cadena oscilaba entre corridas.
const todos={}
for(const f of readdirSync(join(RAIZ,'source/datos')))if(/^mdt_.*original.*\.json$/.test(f)&&f!=='mdt_deprimidos_original.json')
 Object.assign(todos,JSON.parse(readFileSync(join(RAIZ,'source/datos',f),'utf8')))
const leerOriginal=(gx,gz)=>originales[gx+','+gz]??todos[gx+','+gz]??leer(gx,gz)

// Antes se excluía aquí el suelo bajo los tableros bajos (h<1,5 m): su cota
// era altura+h con h pensada sobre el MDT original y el relleno los volvía
// jorobas. Ya no hace falta: source/rasante_tableros.mjs (que se corre
// después de este guion y de rellenar_puentes) reconstruye el MDT original
// con las cotas guardadas en source/datos/mdt_*_original.json y conserva la
// cota absoluta de cada tablero, así que el relleno debajo no la mueve.
// Ancho del valle del MDT original a cada lado de la obra. Donde el terreno
// sube hacia fuera por los dos lados (un valle, no una ladera natural), el
// margen llega hasta el borde del valle: el primer punto, a 12 m o más del
// muro, que está a 0,4 m de la meseta (máximo hasta 40 m), con tope de 30 m,
// Cada paso usa este corredor ancho sólo si deja menos ladera que el de 12 m.
// Bajo las rampas de TransMilenio en la NQS y en Héroes el valle llega a
// 20-36 m del eje; con 12 m fijos quedaba una ladera de hasta 17 %.
const TOPE=30
function original(x,z){
 const X=x/8,Z=(z+115)/8,i=Math.floor(X),j=Math.floor(Z),t=X-i,u=Z-j
 const q=(a,b)=>leerOriginal(a,b)/ESCALA
 return (q(i,j)*(1-t)+q(i+1,j)*t)*(1-u)+(q(i,j+1)*(1-t)+q(i+1,j+1)*t)*u
}
function margenes(eje,base){
 const crudo=[[],[]]
 for(let i=0;i<eje.length;i++){
  const p=eje[Math.max(0,i-1)],q=eje[Math.min(eje.length-1,i+1)],L=Math.hypot(q[0]-p[0],q[1]-p[1])||1
  const nx=-(q[1]-p[1])/L,nz=(q[0]-p[0])/L,[x,z]=eje[i]
  const perfil=[-1,1].map(s=>{
   const g=o=>original(x+s*o*nx,z+s*o*nz)
   let meseta=-Infinity
   for(let o=base+12;o<=base+40;o+=2)meseta=Math.max(meseta,g(o))
   let borde=base+40
   for(let o=base+12;o<=base+40;o+=2)if(g(o)>=meseta-.4){borde=o;break}
   return {sube:meseta-g(base+2),borde,meseta}
  })
  const valle=perfil.every(p=>p.sube>.8)
  perfil.forEach((p,k)=>crudo[k].push(valle?Math.min(TOPE,Math.max(MARGEN,p.borde-base+2)):MARGEN))
 }
 // Sin escalones: el margen de cada estación es el mayor de sus vecinas.
 return crudo.map(m=>m.map((_,i)=>Math.max(...m.slice(Math.max(0,i-3),i+4))))
}
// Membrana de Laplace (Gauss-Seidel, borde fijo en las muestras de fuera)
// sobre el corredor de un paso; devuelve las cotas ya redondeadas y pesadas.
function corrida(rutas,ensanchar){
 const ejes=rutas.map(r=>{const eje=r[5].map(([x,z])=>[x,z]),base=r[0]+.12
  return {w:base+MARGEN,base,eje,fuera:prolongaciones(eje),margen:ensanchar?margenes(eje,base):[eje.map(()=>MARGEN),eje.map(()=>MARGEN)]}})
 let a=Infinity,b=Infinity,c=-Infinity,e=-Infinity
 for(const {base,eje,fuera} of ejes){const w=base+TOPE;for(const [x,z] of [...eje,...fuera.flat()]){a=Math.min(a,x-w);b=Math.min(b,z-w);c=Math.max(c,x+w);e=Math.max(e,z+w)}}
 const dentro=new Map()
 for(let gx=Math.floor(a/8);gx<=Math.ceil(c/8);gx++)for(let gz=Math.floor((b+115)/8);gz<=Math.ceil((e+115)/8);gz++){
  const f=peso(gx*8,gz*8-115,ejes)
  if(f>0)dentro.set(gx+','+gz,[gx,gz,leerOriginal(gx,gz),f])
 }
 const valor=new Map([...dentro].map(([k,[,,q]])=>[k,q]))
 const vecino=(gx,gz)=>valor.get(gx+','+gz)??leerOriginal(gx,gz)
 for(let it=0;it<4000;it++){
  let maximo=0
  for(const [k,[gx,gz]] of dentro){
   const n=(vecino(gx-1,gz)+vecino(gx+1,gz)+vecino(gx,gz-1)+vecino(gx,gz+1))/4
   maximo=Math.max(maximo,Math.abs(n-valor.get(k)))
   valor.set(k,n)
  }
  if(maximo<.01)break
 }
 for(const [k,[,,q,f]] of dentro)valor.set(k,q+Math.round(f*Math.max(0,valor.get(k)-q)))
 return {ejes,dentro,valor}
}
// Ladera junto al muro (como source/ladera_zanjas.mjs, sobre la rejilla con
// interpolación bilineal): pendiente máxima que cae hacia la zanja entre 2 y
// 20 m del muro.
function ladera({ejes,valor}){
 const q=(i,j)=>(valor.get(i+','+j)??leerOriginal(i,j))/ESCALA
 const g=(x,z)=>{const X=x/8,Z=(z+115)/8,i=Math.floor(X),j=Math.floor(Z),t=X-i,u=Z-j
  return (q(i,j)*(1-t)+q(i+1,j)*t)*(1-u)+(q(i,j+1)*(1-t)+q(i+1,j+1)*t)*u}
 let m=0
 for(const {eje,base} of ejes)for(let i=1;i<eje.length;i++){
  const [a,b]=eje[i-1],[x,z]=eje[i],L=Math.hypot(x-a,z-b)
  if(L<.1)continue
  const u=-(z-b)/L,n=(x-a)/L
  for(const s of [-1,1])for(let d=base+2;d<=base+20;d+=3){
   const X=x+u*s*d,Z=z+n*s*d
   m=Math.max(m,(g(X+u*s*1.5,Z+n*s*1.5)-g(X-u*s*1.5,Z-n*s*1.5))/3)
  }
 }
 return m
}
const informe=[],usadas=new Set()
for(const [nombre,rutas] of pasosInferiores){
 // Los peatonales (La Vieja, NQS) bajan a un cauce o sendero natural: el
 // valle del MDT es terreno real y se conserva.
 if(rutas.every(r=>r[7]))continue
 // Dos corredores: margen fijo de 12 m y ensanchado hasta el borde del valle.
 // Se queda el que deja menos ladera junto al muro (en NQS · Calle 92 el valle
 // está en una ladera con mesetas a cotas distintas y ensanchar la empeoraba:
 // de 7,3 a 10,5 %).
 const corridas=[false,true].map(ensanchar=>corrida(rutas,ensanchar))
 const [fijo,ancho]=corridas.map(r=>ladera(r))
 const {ejes,dentro,valor}=corridas[ancho<fijo?1:0]
 if(process.env.LADERA)console.log(nombre,'ladera con 12 m',(100*fijo).toFixed(1),'% · ensanchado',(100*ancho).toFixed(1),'%')
 for(const [k,[,,q]] of dentro){originales[k]=q;usadas.add(k)}
 let subidas=0,mayor=0,suma=0
 for(const [k,[gx,gz,q,f]] of dentro){
  const nuevo=valor.get(k)
  if(nuevo>q){subidas++;mayor=Math.max(mayor,nuevo-q);suma+=nuevo-q}
  if(!medir)escribir(gx,gz,nuevo)
 }
 if(process.env.MAPA&&nombre.startsWith(process.env.MAPA)){
  const xs=[...dentro.values()].map(v=>v[0]),zs=[...dentro.values()].map(v=>v[1])
  for(let gz=Math.min(...zs);gz<=Math.max(...zs);gz++){
   let fila=String(gz*8-115).padStart(6)+' '
   for(let gx=Math.min(...xs);gx<=Math.max(...xs);gx++){
    const m=dentro.get(gx+','+gz)
    fila+=m?String((valor.get(gx+','+gz)-m[2])/ESCALA).slice(0,4).padStart(5):'    ·'
   }
   console.log(fila)
  }
  console.log('x desde',Math.min(...xs)*8)
 }
 informe.push(`${nombre}: ${dentro.size} muestras en el corredor, ${subidas} suben, máx ${(mayor/ESCALA).toFixed(2)} m, media ${(subidas?suma/subidas/ESCALA:0).toFixed(2)} m`)
}
// Muestras que quedaron fuera de todo corredor (p. ej. tras mover una rampa):
// vuelven a su cota original.
let restauradas=0
for(const [k,q] of Object.entries(originales)){
 if(usadas.has(k))continue
 const [gx,gz]=k.split(',').map(Number)
 if(leer(gx,gz)!==q){restauradas++;if(!medir)escribir(gx,gz,q)}
}
informe.push('muestras restauradas fuera de los corredores: '+restauradas)
// Las muestras de estos corredores (ancho variable) las excluye rellenar_puentes.mjs.
if(!medir)writeFileSync(join(RAIZ,'source/datos/corredores_deprimidos.json'),JSON.stringify([...usadas].sort())+'\n')
console.log(informe.join('\n'))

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
