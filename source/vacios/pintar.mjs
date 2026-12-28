// Pinta de pasto (u otra cobertura) las manchas de vacío aprobadas y genera dist/sueloPintado.js.
//   node source/vacios/pintar.mjs [raíz del repo]
//   node source/vacios/pintar.mjs --contorno 915,1245 <carpeta>   (vista de revisión, ver contorno.mjs)
// Lee source/vacios/datos/aprobadas.json: [{id, cobertura:'pasto'|'tierra', motivo, x, z, area, recorte?}].
// recorte: polígono [[x,z],...] en metros del juego, o lista de polígonos. Sólo se pinta el núcleo que
// cae dentro de alguno; x, z y area siguen siendo los de la mancha entera. Sin recorte va completa.
// La id es la de clasificacion.json (orden de recorrido del raster sin pintar, ver raster.mjs).
// Si una entrada no trae x, z y area, se completan desde el raster y se reescribe el JSON;
// si los trae y no coinciden, el guion se detiene: el mapa cambió y la id ya es otra mancha.
// Idempotente: el raster se calcula siempre sin pintar, así que correrlo dos veces da lo mismo.
//
// Regla por bloque de 16 m (el paso más grueso del piso base; los niveles finos lo subdividen):
// - La mancha completa es la apertura morfológica del vacío: su núcleo (a más de 8 m de todo)
//   dilatado otra vez 8 m sobre el concreto por defecto. Llega hasta andenes y muros, pero no se
//   cuela por rendijas de menos de 16 m al parqueadero o al patio del vecino, como sí haría
//   el componente conexo del concreto.
// - El bloque se marca si más de la mitad de su concreto visible (lo que el piso base no tiene
//   tapado por vías, andenes, edificios o zonas) es de una mancha aprobada.
//
// Afueras: donde hay poco construido, el piso por defecto es pasto y no concreto, sin lista de manchas.
// Una celda es de las afueras si está en el borde de la ciudad y tiene menos del 10 % construido, o menos
// del 18 % en promedio con sus vecinas a dos celdas (lo que queda fuera del mapa cuenta como vacío).
// Adentro, aunque haya poco construido (Salitre, el CAN), el suelo libre son andenes y plazoletas: una
// celda está adentro si en 14 de 16 rumbos hay ciudad (20 % construido) a menos de 3 km. Un vacío que cruza el límite se
// pinta entero si la mayor parte queda afuera, para no cortar un potrero en línea recta. Siguen en
// concreto los predios de pendientes.json que desde el aire son sobre todo pavimento, y el mapa hecho
// a mano (grupos nucleo y norte).
import {readFileSync,writeFileSync} from 'node:fs'
import {rasterVacios,P} from './raster.mjs'
import {contornos,dentro} from './contorno.mjs'
import {fileURLToPath} from 'node:url'
// Revisión de una tanda: --contorno id1,id2 carpeta dibuja sobre un recorte de Esri el núcleo de cada
// mancha (rojo) y los bloques de 16 m que se pintarían si se aprobara (verde). No toca nada del juego.
// Las ids son las del catálogo. Si la mancha ya está en aprobadas.json con recorte, lo dibuja (amarillo)
// y el verde sale recortado: se escribe el recorte en el JSON, se mira así y luego se genera.
const args=process.argv.slice(2),k=args.indexOf('--contorno')
const revisar=k<0?null:{ids:args[k+1].split(',').map(Number),carpeta:args[k+2]}
if(k>=0)args.splice(k,3)
const raiz=args[0]||fileURLToPath(new URL('../..',import.meta.url)).replace(/\/$/,'')
const rutaLista=raiz+'/source/vacios/datos/aprobadas.json',salida=raiz+'/dist/sueloPintado.js'
// Código de 2 bits por bloque. 0 = sin cambio (lo decide el juego).
// Barrios de casa con jardín (San José de Bavaria, Guaymaral): el lote es pasto aunque esté más construido.
const JARDINES=new Set(JSON.parse(readFileSync(raiz+'/source/casas/familias/conjuntos_celdas.json','utf8')).conjuntosBavaria)
const CODIGOS={pasto:1,tierra:2}
const lista=JSON.parse(readFileSync(rutaLista,'utf8'))
// Las zonas de source/urbana/completar_zonas.mjs no cuentan: así da igual cuál guion corra primero.
const {celdas,G,M,manchas,W,H,X0,Z0,i0,j0}=await rasterVacios(raiz,{pintado:false,sin:'cobertura'})
let reescribir=false
const vistas=new Set()
// La id de aprobadas.json es la del catálogo (clasificacion.json). El orden de recorrido del raster
// cambia en cuanto otra parte del mapa cambia (un parque nuevo, una celda regenerada), así que la
// mancha se busca por su centro y su área; la id del raster actual sólo se usa aquí dentro.
const porCentro=new Map(manchas.map(m=>[Math.round(m.x)+','+Math.round(m.z),m]))
const actual=new Map()
// Si otra obra tapó parte de una mancha aprobada (un parque que le puso zonas encima), la mancha
// encogió o se partió: se pinta lo que quede de ella, ubicado con los puntos de muestra del catálogo.
// Nunca se acepta una mancha que haya crecido: podría haberse unido a suelo sin aprobar. Con recorte sí, porque no se pinta por fuera de él.
const catalogo=new Map(JSON.parse(readFileSync(raiz+'/source/vacios/datos/clasificacion.json','utf8')).map(m=>[m.id,m]))
function restos(a){
 const ids=new Set()
 for(const p of catalogo.get(a.id)?.puntos||[]){
  const c=Math.floor((p.x-X0)/P),r=Math.floor((p.z-Z0)/P)
  if(c>=0&&c<W&&r>=0&&r<H&&M[r*W+c])ids.add(M[r*W+c])
 }
 const suma=[...ids].reduce((t,id)=>t+manchas[id-1].area,0)
 if(!a.recorte&&suma>a.area*1.05)throw Error(`la mancha ${a.id} creció de ${a.area} a ${Math.round(suma)} m²: revísala antes de pintarla.`)
 return [...ids]
}
// Mancha del raster que coincide en centro y área con la entrada, o undefined.
function exacta(a){
 for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
  const n=porCentro.get((a.x+dx)+','+(a.z+dz))
  if(n&&a.area===Math.round(n.area))return n
 }
}
// recorte admite un polígono o una lista de polígonos; devuelve siempre una lista (o null).
function poligonos(a){
 if(a.recorte==null)return null
 const l=Array.isArray(a.recorte[0]?.[0])?a.recorte:[a.recorte]
 for(const p of l)if(p.length<3||!p.every(q=>q.length===2&&q.every(Number.isFinite)))throw Error('recorte inválido en la mancha '+a.id)
 return l
}
if(revisar){
 const pedidas=[]
 for(const id of revisar.ids){
  const a=lista.find(q=>q.id===id&&q.area!=null)||catalogo.get(id)
  if(!a){console.log('FALTA',id);continue}
  const m=exacta(a)
  pedidas.push({ids:m?[m.id]:restos(a),rotulo:id,recorte:poligonos(a)})
 }
 await contornos({G,M,manchas,W,H,X0,Z0,P},pedidas,revisar.carpeta);process.exit(0)
}
for(const a of lista){
 if(vistas.has(a.id))throw Error('mancha '+a.id+' repetida en aprobadas.json')
 vistas.add(a.id)
 if(!CODIGOS[a.cobertura])throw Error('cobertura desconocida '+a.cobertura+' en la mancha '+a.id)
 let m=manchas[a.id-1]
 if(a.x==null||a.z==null||a.area==null){
  if(!m||m.id!==a.id)throw Error('mancha '+a.id+' no existe en el raster')
  Object.assign(a,{x:Math.round(m.x),z:Math.round(m.z),area:Math.round(m.area)});reescribir=true
 }else{
  m=exacta(a)
  if(!m){
   const ids=restos(a)
   console.log(`mancha ${a.id}: cambió desde que se aprobó (${a.area} m²); se pintan sus restos: ${ids.length?ids.map(id=>Math.round(manchas[id-1].area)+' m²').join(', '):'ninguno, ya está cubierta'}`)
   actual.set(a.id,ids);continue
  }
 }
 actual.set(a.id,[m.id])
}
if(reescribir)writeFileSync(rutaLista,'[\n'+lista.map(o=>' '+JSON.stringify(o)).join(',\n')+'\n]\n')
// Etiqueta por píxel: código de cobertura de la mancha aprobada, sólo dentro de su recorte si lo trae.
let L=new Uint8Array(W*H),nucleo=0
for(const a of lista){
 const ids=actual.get(a.id),l=poligonos(a),usados=new Set();let suyos=0
 for(const id of ids){
  const [c0,r0,c1,r1]=manchas[id-1].caja
  for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){
   const q=r*W+c
   if(M[q]!==id)continue
   if(l){
    const n=l.findIndex(p=>dentro(p,X0+(c+.5)*P,Z0+(r+.5)*P))
    if(n<0)continue
    usados.add(n)
   }
   if(!L[q]){nucleo++;suyos++}
   L[q]=CODIGOS[a.cobertura]
  }
 }
 if(!l)continue
 // Un polígono que no toca la mancha es un error de coordenadas, salvo que otra obra ya la haya cambiado.
 const fuera=l.findIndex((_,n)=>!usados.has(n))
 if(fuera>=0&&exacta(a))throw Error(`el polígono ${fuera+1} del recorte de la mancha ${a.id} no toca la mancha`)
 console.log(`mancha ${a.id}: recorte de ${(suyos*P*P/1e4).toFixed(1)} de ${(a.area/1e4).toFixed(1)} ha`)
}
// Dilatación de 4 píxeles en cruz (la misma forma que la erosión de raster.mjs), sólo sobre concreto.
for(let p=0;p<4;p++){
 const n=L.slice()
 for(let r=1;r<H-1;r++)for(let c=1;c<W-1;c++){
  const q=r*W+c
  if(n[q]||G[q]!==8)continue
  const v=L[q-1]||L[q+1]||L[q-W]||L[q+W]
  if(v)n[q]=v
 }
 L=n
}
let completa=0;for(let q=0;q<W*H;q++)if(L[q])completa++
// Para comparar: el concreto por defecto conectado a los núcleos (lo que se descartó).
{
 const visto=new Uint8Array(W*H),pila=[];let conectado=0
 for(let q=0;q<W*H;q++)if(L[q]&&!visto[q]){visto[q]=1;pila.push(q)}
 while(pila.length){const q=pila.pop();conectado++
  for(const v of [q-1,q+1,q-W,q+W])if(v>=0&&v<W*H&&!visto[v]&&G[v]===8){visto[v]=1;pila.push(v)}}
 console.log('núcleos',(nucleo*P*P/1e6).toFixed(2),'km2; mancha completa (apertura)',(completa*P*P/1e6).toFixed(2),'km2; concreto conectado (descartado)',(conectado*P*P/1e6).toFixed(2),'km2')
}
const AFUERAS=new Set()
{
 const construido=new Map(),N=128
 for(const {i,j} of celdas){
  let n=0
  for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(G[((j-j0)*N+r)*W+(i-i0)*N+c]===3)n++
  construido.set(i+'_'+j,n/N/N)
 }
 const adentro=(i,j)=>{
  let rumbos=0
  for(let a=0;a<16;a++)for(let d=1;d<=12;d++){
   const x=Math.round(i+Math.cos(a*Math.PI/8)*d),z=Math.round(j+Math.sin(a*Math.PI/8)*d)
   if(construido.get(x+'_'+z)>=.20){rumbos++;break}
  }
  return rumbos>=14
 }
 for(const {i,j,grupo} of celdas)if(grupo==='urbana'){
  if(JARDINES.has(i+'_'+j)&&construido.get(i+'_'+j)<.26){AFUERAS.add(i+'_'+j);continue}
  if(adentro(i,j))continue
  let suma=0
  for(let a=-2;a<3;a++)for(let b=-2;b<3;b++)suma+=construido.get((i+a)+'_'+(j+b))||0
  if(construido.get(i+'_'+j)<.10||suma/25<.18)AFUERAS.add(i+'_'+j)
 }
 // Pavimento comprobado, con los mismos 8 m de borde que lleva una mancha aprobada.
 const firmes=JSON.parse(readFileSync(raiz+'/source/vacios/datos/pendientes.json','utf8')).filter(a=>a.verde<.5),firme=new Set()
 for(const a of firmes){
  const m=exacta(a)
  if(m)firme.add(m.id)
  else for(const p of catalogo.get(a.id)?.puntos||[]){const id=M[Math.floor((p.z-Z0)/P)*W+Math.floor((p.x-X0)/P)];if(id)firme.add(id)}
 }
 // Vacíos con la mayor parte en las afueras: van completos.
 const suyo=new Uint8Array(W*H),area=new Uint32Array(manchas.length+1),fuera=new Uint32Array(manchas.length+1)
 for(const c of AFUERAS){
  const [i,j]=c.split('_').map(Number)
  for(let r=0;r<N;r++){const q=((j-j0)*N+r)*W+(i-i0)*N;suyo.fill(1,q,q+N)}
 }
 for(let q=0;q<W*H;q++)if(M[q]){area[M[q]]++;fuera[M[q]]+=suyo[q]}
 // 1 = pasto, 2 = pavimento comprobado; se dilatan juntos, igual que las manchas aprobadas.
 let K=new Uint8Array(W*H),km=0
 for(let q=0;q<W*H;q++){const id=M[q];if(id)K[q]=firme.has(id)?2:fuera[id]*2>area[id]?1:0}
 for(let p=0;p<4;p++){
  const n=K.slice()
  for(let r=1;r<H-1;r++)for(let c=1;c<W-1;c++){
   const q=r*W+c
   if(n[q]||G[q]!==8)continue
   n[q]=Math.max(K[q-1],K[q+1],K[q-W],K[q+W])
  }
  K=n
 }
 for(let q=0;q<W*H;q++)if(G[q]===8&&!L[q]&&K[q]!==2&&(K[q]===1||suyo[q])){L[q]=1;km++}
 console.log('afueras:',AFUERAS.size,'celdas,',(km*P*P/1e6).toFixed(1),'km2 más de pasto;',firmes.length,'predios de pavimento sin tocar')
}
// Bloques de 16 m = 8×8 píxeles. Índice bx*16+bz, como el recorrido de losas de fasesSuelo.
// Bloques en pasto que ya se revisaron en foto en los barrios de la ladera y en Guaymaral. Las vías internas y los
// edificios nuevos parten la mancha y el raster ya no la reconoce, pero el suelo que queda entre ellos sigue siendo pasto.
const conservadas=JSON.parse(readFileSync(raiz+'/source/vacios/datos/conservadas.json','utf8'))
const datos={},hechas=new Set()
let bloques=0
for(const {i,j} of celdas){
 const clave=i+'_'+j
 if(hechas.has(clave))continue
 hechas.add(clave)
 const b=new Uint8Array(256),c0=(i-i0)*128,r0=(j-j0)*128
 let alguno=false
 for(let k=0;k<256;k++){
  const bx=k>>4,bz=k&15,cuenta=[0,0,0,0];let visible=0
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){
   const q=(r0+bz*8+r)*W+c0+bx*8+c
   if(G[q]!==8)continue
   visible++;cuenta[L[q]]++
  }
  for(let v=1;v<4;v++)if(cuenta[v]*2>visible){b[k]=v;alguno=true;bloques++}
 }
 for(const k of conservadas[clave]??[])if(!b[k]){b[k]=CODIGOS.pasto;alguno=true;bloques++}
 if(!alguno)continue
 datos[clave]=b
}
// Tramos por cobertura: se recorre el mapa por columnas de bloques, de occidente a oriente y de norte
// a sur, y se anotan en alternancia cuántos bloques se saltan y cuántos van seguidos. Cada cantidad va
// en cifras de 5 bits, de menor a mayor; las letras a partir de la 32 indican que sigue otra cifra.
const LETRAS='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-'
const pares=Object.keys(datos).map(k=>k.split('_').map(Number))
const caja=[0,1].flatMap(n=>[Math.min(...pares.map(p=>p[n])),Math.max(...pares.map(p=>p[n]))])
const [I0,I1,J0,J1]=caja,alto=(J1-J0+1)*16,tramos={}
for(const v of new Set(Object.values(CODIGOS))){
 let t='',cuenta=0,puesto=false
 const cifra=()=>{do{const resto=cuenta>>5;t+=LETRAS[cuenta&31|(resto?32:0)];cuenta=resto}while(cuenta)}
 for(let x=0;x<(I1-I0+1)*16;x++)for(let z=0;z<alto;z++){
  const b=datos[(I0+(x>>4))+'_'+(J0+(z>>4))],si=!!b&&b[(x&15)<<4|z&15]===v
  if(si!==puesto){cifra();puesto=si}
  cuenta++
 }
 if(puesto)cifra()
 if(t)tramos[v]=t
}
const texto=`// Generado por source/vacios/pintar.mjs a partir de source/vacios/datos/aprobadas.json y de la regla de las afueras. No editar a mano.
// Cobertura del piso base por bloques de 16 m: cada celda de 256 m tiene 16×16 bloques, índice
// bx*16+bz desde la esquina noroccidental (x=i*256-128, z=j*256-243). 0 = sin cambio, 1 = pasto, 2 = tierra.
// TRAMOS guarda, por cobertura, cuántos bloques se saltan y cuántos van seguidos, en alternancia, al
// recorrer el mapa por columnas desde la celda (${I0},${J0}). Cifras de 5 bits; de la letra 32 en adelante, sigue otra.
// Se lee completo al cargar el módulo: ninguna celda puede dibujarse antes de tener su cobertura.
const TRAMOS=${JSON.stringify(tramos)}
const LETRAS='${LETRAS}'
// Primera celda y número de celdas de norte a sur de la caja recorrida.
const I0=${I0},J0=${J0},NJ=${J1-J0+1}
const celdas=Array(${I1-I0+1}*NJ).fill(null)
for(const v in TRAMOS){
 let q=0,n=0,e=0,puesto=false
 for(const letra of TRAMOS[v]){
  const c=LETRAS.indexOf(letra)
  n|=(c&31)<<e;e+=5
  if(c>31)continue
  // Un tramo puede cruzar varias celdas: se llena de a una.
  if(puesto)for(let k=q,m;k<q+n;k+=m){
   const x=Math.floor(k/(NJ*16)),z=k%(NJ*16),b=celdas[(x>>4)*NJ+(z>>4)]??=new Uint8Array(256),a=(x&15)<<4|z&15
   m=Math.min(q+n-k,16-(z&15))
   b.fill(+v,a,a+m)
  }
  q+=n;n=e=0;puesto=!puesto
 }
}
export function coberturaSuelo(i,j){
 return j>=J0&&j<J0+NJ&&celdas[(i-I0)*NJ+j-J0]||null
}
export function coberturaEn(x,z){
 const i=Math.floor((x+128)/256),j=Math.floor((z+243)/256),b=coberturaSuelo(i,j)
 return b?b[Math.floor((x-i*256+128)/16)<<4|Math.floor((z-j*256+243)/16)]:0
}
// Recorre los bloques pintados: [x, z de la esquina noroccidental, código].
// El atlas agrupa bloques consecutivos de una columna para pintar menos rectángulos.
export function* bloquesPintados(agrupar=false){
 for(let k=0;k<celdas.length;k++){
  const b=celdas[k],i=I0+Math.floor(k/NJ),j=J0+k%NJ
  if(b)for(let n=0;n<256;n++)if(b[n]){
   const x=i*256-128+(n>>4)*16,z=j*256-243+(n&15)*16,c=b[n]
   if(!agrupar){yield [x,z,c];continue}
   const a=n
   while((n&15)<15&&b[n+1]===c)n++
   yield [x,z,c,(n-a+1)*16]
  }
 }
}
`
writeFileSync(salida,texto)
console.log('aprobadas',lista.length,'| celdas',pares.length,'| bloques pintados',bloques,'=',(bloques*256/1e6).toFixed(2),'km2 |',salida,Buffer.byteLength(texto),'bytes')
