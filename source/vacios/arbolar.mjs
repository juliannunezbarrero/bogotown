// Puebla las laderas y cerros que pintar.mjs dejó en pasto pelado: árboles donde la imagen aérea
// muestra copas, arbustos y árboles bajos donde muestra matorral, y el potrero se queda como está.
//   node source/vacios/arbolar.mjs            pone (o vuelve a poner) lo suyo
//   node source/vacios/arbolar.mjs --quitar   lo retira y deja las celdas como estaban
//   node source/vacios/arbolar.mjs --seco     sólo cuenta
// Todo lo que añade va etiquetado en la propia celda: zonas [2, puntos, 'ladera'] y árboles
// [x, z, altura, variante, perfil, 'ladera']. Antes de poner quita sólo eso, así que es idempotente
// y da igual correrlo antes o después de otros guiones; raster.mjs ignora sus zonas.
// Entrada: datos/cobertura_laderas.json (coberturaLaderas.mjs) y dist/sueloPintado.js. Sólo planta
// en bloques pintados de pasto, lejos de vías, andenes, senderos, edificios, canchas y agua.
//
// Fluidez: un bosque de verdad tiene miles de árboles por celda y aquí caben TOPE. La separación sale
// del presupuesto de cada celda (más masa, copas más anchas y separadas) y el fondo tipo 2 (bosque)
// oscurece el suelo entre copas. Sin materiales ni mallas nuevas.
import {writeFileSync} from 'node:fs'
import {Rejilla,leerCelda,escribirCelda,caja,celdaDe,azar} from '../parques/comun.mjs'
import {leerCoberturaLaderas,PASO} from './coberturaLaderas.mjs'
import {coberturaSuelo,coberturaEn} from '../../dist/sueloPintado.js'
// Percentil 95 de árboles por celda del mapa antes de este guion, contando los que ya había.
const TOPE=258
const ETIQUETA='ladera'
const quitar=process.argv.includes('--quitar'),seco=process.argv.includes('--seco')
// Perfil de dist/arborizacion.js, variante, ancho de copa sobre altura, alturas mínima y máxima.
const E={eucalipto:[2,4,.226,14,24],pino:[14,7,.246,12,21],cipres:[13,7,.165,11,19],acacia:[6,5,.385,7,15],roble:[4,5,.369,9,16],
 sangregado:[11,3,.371,7,13],aliso:[12,3,.329,8,15],yarumo:[10,3,.393,8,14]}
// Masas por sector. Los cerros del norte y orientales mezclan plantaciones de eucalipto, pino y ciprés
// con bosque andino bajo; el sur es más seco: eucalipto y acacia.
const ORIENTE=[['eucalipto','eucalipto','acacia'],['sangregado','aliso','roble','yarumo'],['pino','pino','cipres','eucalipto'],['roble','sangregado','eucalipto','aliso']]
const SUR=[['eucalipto','acacia','eucalipto'],['acacia','aliso','sangregado'],['eucalipto','acacia','pino'],['acacia','acacia','roble']]
const BAJOS=[[6,5],[11,3],[12,3],[23,3]] // acacia, sangregado, arrayán y sauco jóvenes
// Revisado a ojo: residuos negros junto a la cantera de las laderas 49671 y 49875, que la textura toma por copa.
const EXCLUIR=[[[-4307,16602],[-4096,16668],[-4038,16768],[-3936,16826],[-4026,16909],[-4038,16986],[-4224,17127],[-4252,17101],[-4188,16960],[-4188,16819]]]
const coberturas=leerCoberturaLaderas()
// Mancha de especie: ruido de valor con celdas de 90 m, para que las masas salgan agrupadas.
const nudo=(i,j)=>azar(Math.imul(i,73856093)^Math.imul(j,19349663))()
function masa(x,z){
 const u=x/90,v=z/90,i=Math.floor(u),j=Math.floor(v),s=t=>t*t*(3-2*t),a=s(u-i),b=s(v-j)
 const n=(nudo(i,j)*(1-a)+nudo(i+1,j)*a)*(1-b)+(nudo(i,j+1)*(1-a)+nudo(i+1,j+1)*a)*b
 return Math.max(0,Math.min(3,Math.floor((n-.2)/.6*4)))
}
const cache=new Map()
const celda=id=>{
 if(!cache.has(id)){
  const d=leerCelda(id)
  if(d){d[2]=d[2].filter(z=>z[2]!==ETIQUETA);d[3]=d[3].filter(a=>a[5]!==ETIQUETA)}
  cache.set(id,d)
 }
 return cache.get(id)
}
const metros=r=>r.map(([x,z])=>[x/10,z/10])
const puestos=new Map() // cubos de 24 m, también con los árboles que ya había
const cubo=(x,z)=>Math.floor(x/24)+','+Math.floor(z/24)
const anotar=(x,z,r)=>{const k=cubo(x,z);if(!puestos.has(k))puestos.set(k,[]);puestos.get(k).push([x,z,r])}
const libre=(x,z,r)=>{
 const a=Math.floor(x/24),b=Math.floor(z/24)
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(const q of puestos.get((a+i)+','+(b+j))??[])if(Math.hypot(q[0]-x,q[1]-z)<Math.max(r,q[2]))return false
 return true
}
const orden=[...coberturas.keys()].filter(celda).sort((a,b)=>{const [p,q]=a.split('_').map(Number),[r,s]=b.split('_').map(Number);return p-r||q-s})
for(const id of orden)for(const [x,z] of celda(id)[3])anotar(x/10,z/10,3.5)
const cuenta=[],total={copa:0,matorral:0,arboles:0,matas:0}
for(const id of orden){
 const d=celda(id),[i,j]=id.split('_').map(Number),[X,Z]=caja(id)
 const nuevo={zonas:[],arboles:[]}
 if(!quitar){
  // Suelo libre a 2 m, con las celdas vecinas para no pegarse a lo que hay al otro lado del borde.
  const vecinas=[];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)vecinas.push((i+a)+'_'+(j+b))
  const R=new Rejilla(vecinas,2);R.g.fill(1)
  for(const v of vecinas){
   const c=celda(v);if(!c)continue
   const nada=k=>R.g[k]=0
   for(const e of c[1])if(Array.isArray(e[3])&&e[3].length>2)R.poligono([metros(e[3])],nada)
   for(const [t,r] of c[2])if(t>=1&&t<=5)R.poligono([metros(r)],nada);else R.banda(metros(r),[.9,1.2,2.5,1.3,3.3][t-6]+1,nada)
   for(const q of c[0])R.banda(metros(q[3]),q[0]/200+3.6,nada) // calzada y andén
   for(const r of c[4]??[])if(Array.isArray(r)&&Array.isArray(r[0]))R.banda(metros(r),3.6,nada)
  }
  for(const r of EXCLUIR)R.poligono([r],k=>R.g[k]=0)
  const D=R.distancia(),holgura=(x,z)=>{const k=R.en(x,z);return k<0?0:D[k]*2}
  // Clase por píxel de 4 m dentro de la celda.
  const clase=coberturas.get(id),F=new Rejilla([id],PASO),copa=[],mata=[]
  for(let k=0;k<F.g.length;k++){
   const [x,z]=F.centro(k);if(coberturaEn(x,z)!==1)continue
   const c=clase[k];if(c<2||holgura(x,z)<2)continue
   F.g[k]=1;(c===2?copa:mata).push([x,z])
  }
  total.copa+=copa.length*16;total.matorral+=mata.length*16
  F.cerrar(1).abrir(1)
  nuevo.zonas=F.contornos(id,400,2.5).map(r=>[2,r,ETIQUETA])
  // Presupuesto: un árbol por 80 m² de copa y uno por 70 m² de matorral, o lo que quepa.
  const cupo=Math.max(0,TOPE-d[3].length),pide=[copa.length*16/80,mata.length*16/70],f=Math.min(1,cupo/(pide[0]+pide[1]||1))
  const rnd=azar(Math.imul(i,83492791)^Math.imul(j,19349663)),sur=Z>12000
  const plantar=(puntos,n,bajo)=>{
   if(n<1||!puntos.length)return
   // Dardos con separación mínima: los puntos en orden al azar llenan cerca de 0,7/s² por m².
   const s=Math.max(bajo?5:6,Math.sqrt(.7*puntos.length*16/n))
   for(let k=puntos.length-1;k>0;k--){const q=Math.floor(rnd()*(k+1));[puntos[k],puntos[q]]=[puntos[q],puntos[k]]}
   let quedan=Math.min(Math.ceil(n),cupo-nuevo.arboles.length)
   for(const [px,pz] of puntos){
    if(quedan<=0)break
    const x=Math.round((px+(rnd()-.5)*3.6)*10)/10,z=Math.round((pz+(rnd()-.5)*3.6)*10)/10
    if(celdaDe(x,z)!==id)continue
    let h,t,perfil,r
    // La variante 8 es una copa sin tronco que llega al piso (perfiles 12 y 23, los más anchos): de
    // 3 a 9 m es matorral y de 5 a 11 m es la masa del bosque, que tapa el suelo a la vista. Entre
    // ella salen los árboles con tronco. Es además la forma con menos triángulos.
    if(rnd()<(bajo?.82:.55)){
     h=bajo?Math.max(3.5,Math.min(8,s*.65))*(.72+.5*rnd()):Math.max(6.5,Math.min(10,s*.9))*(.75+.4*rnd())
     t=8;perfil=rnd()<.5?12:23;r=h*.5
    }else if(bajo){[perfil,t]=BAJOS[Math.floor(rnd()*4)];h=5+rnd()*3.4;r=h*.38}
    else{
     const lista=(sur?SUR:ORIENTE)[masa(x,z)],[p,v,ancho,a,b]=E[lista[Math.floor(rnd()*lista.length)]]
     // La copa crece con la separación, dentro de las alturas de la especie.
     h=Math.max(a,Math.min(b,s*.56/ancho))*(.82+.3*rnd());t=v;perfil=p;r=h*ancho
    }
    // Agrupados: la separación va de 0,6 a 1,5 veces la media según una segunda mancha de ruido.
    const e=s*(.6+.3*masa(z+5e3,x-5e3))
    if(holgura(x,z)<Math.max(3,r*.75)||!libre(x,z,e))continue
    anotar(x,z,e);quedan--
    nuevo.arboles.push([Math.round(x*10),Math.round(z*10),Math.round(h*2)/2,t,perfil,ETIQUETA])
    total[t===8?'matas':'arboles']++
   }
  }
  // Primero la franja de BORDE junto a lo transitable, más tupida: es la que cierra la vista desde
  // la calle y hace leer como bosque lo que hay detrás. Lo que sobra se reparte adentro.
  const BORDE=32,PESO=2.2
  for(const [lista,n,bajo] of [[copa,pide[0]*f,false],[mata,pide[1]*f,true]]){
   const a=lista.filter(p=>holgura(...p)<BORDE),b=lista.filter(p=>holgura(...p)>=BORDE)
   const w=a.length*PESO/(a.length*PESO+b.length||1),na=Math.min(n*w,a.length*16/45)
   plantar(a,na,bajo);plantar(b,n-na,bajo)
  }
 }
 const n=nuevo.arboles.length
 cuenta.push([id,d[3].length,n,d[3].length+n,nuevo.zonas.length])
 nuevo.listo=()=>{const c=leerCelda(id);c[2]=[...c[2].filter(z=>z[2]!==ETIQUETA),...nuevo.zonas];c[3]=[...c[3].filter(a=>a[5]!==ETIQUETA),...nuevo.arboles];return escribirCelda(id,c)}
 if(!seco)cuenta.at(-1).push(nuevo.listo())
}
const con=cuenta.filter(c=>c[2]),suma=con.reduce((a,c)=>a+c[3],0)
console.log(JSON.stringify({celdas:cuenta.length,conArboles:con.length,cambiadas:cuenta.filter(c=>c[5]).length,puestos:con.reduce((a,c)=>a+c[2],0),
 maximoPorCelda:Math.max(0,...con.map(c=>c[3])),promedioPorCelda:+(suma/(con.length||1)).toFixed(1),copaHa:+(total.copa/1e4).toFixed(1),matorralHa:+(total.matorral/1e4).toFixed(1),arboles:total.arboles,matas:total.matas}))
if(process.env.DETALLE)writeFileSync(process.env.DETALLE,JSON.stringify(cuenta))
