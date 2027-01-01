// Baja de Overpass (API pública de OSM) los resaltos de Bogotá —lo que aquí llamamos policías acostados— y los deja
// pegados a la calle del juego a la que pertenecen, en decímetros, agrupados por celda.
// Datos © colaboradores de OpenStreetMap, licencia ODbL.
//   node source/bajar_resaltos_osm.mjs
// Sólo los verticales: choker es un estrechamiento y rumble_strip son bandas sonoras, que no levantan el carro.
// De cada uno se guarda dónde está sobre el eje de la calzada, hacia dónde va la calle y qué tan ancha es, porque
// un resalto cruza la vía de lado a lado y hay que dibujarlo perpendicular.
import {readFileSync,readdirSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import {dirname,join} from 'node:path'
import {aMano} from './resaltos_a_mano.mjs'
const RAIZ=join(dirname(fileURLToPath(import.meta.url)),'..'),D=join(RAIZ,'dist','ciudad')
const {round,hypot,min,max}=Math
// Los cuatro que sí se sienten. El número es el que queda en el archivo: mientras menos, más suave.
const TIPOS={mini_bumps:0,table:1,hump:2,yes:2,bump:3}
// Hasta dónde se acepta que el nodo de OSM y el eje de la calle del juego no coincidan. La cartografía del juego
// viene de la misma OSM, así que lo normal es menos de 2 m; 6 deja pasar las calles que se simplificaron.
const PEGA=6
const SERVIDORES=['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter','https://maps.mail.ru/osm/tools/overpass/api/interpreter']
const juego=(lat,lon)=>{const e=(lon+74.0526848)*110954,n=(lat-4.6771797)*110585;return [-.4579*n+.889*e,-.889*n-.4579*e]}
const celdaDe=(x,z)=>round(x/256)+'_'+round((z+115)/256)

const consulta=`[out:json][timeout:180];(node["traffic_calming"](4.47,-74.22,4.84,-73.99););out body;`
let datos
for(let intento=0;intento<6&&!datos;intento++){
 for(const s of SERVIDORES){
  try{
   const r=await fetch(s,{method:'POST',body:new URLSearchParams({data:consulta}),headers:{'User-Agent':'bogotown-resaltos/1.0'}})
   if(r.ok){datos=await r.json();break}
   console.log(s.split('/')[2],'respondió',r.status)
  }catch(e){console.log(s.split('/')[2],e.message)}
 }
 if(!datos)await new Promise(r=>setTimeout(r,(intento+1)*4000))
}
if(!datos)throw Error('Overpass no respondió')

// Las celdas se abren una vez y se guardan: un resalto mira su celda y las ocho de al lado, porque el nodo puede
// caer a un palmo del borde y su calle estar en la vecina.
const cache=new Map()
function vias(id){
 if(cache.has(id))return cache.get(id)
 let v=[]
 for(const sub of ['','norte','urbana']){
  const f=join(D,sub,id+'.bin')
  if(!existsSync(f))continue
  v=JSON.parse(gunzipSync(readFileSync(f)))[0]||[]
  break
 }
 cache.set(id,v);return v
}
// El punto del eje de la calzada más cercano, con la dirección de la calle ahí mismo. Sólo mira las calles donde
// cabe un resalto, así que si el nodo cae junto a una avenida y a la local de al lado, gana la local.
function pegar(x,z){
 const [i,j]=celdaDe(x,z).split('_').map(Number)
 let mejor=null
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const via of vias((i+a)+'_'+(j+b))){
  const [cm,clase,,r,,tunel,nivel]=via
  // La misma regla que calleViva.js usa para los huecos: de clase 2 para arriba la vía ya es demasiado grande.
  if(tunel||nivel||!r||r.length<2||clase>1||cm<200)continue
  for(let k=1;k<r.length;k++){
   const A=r[k-1][0]/10,B=r[k-1][1]/10,C=r[k][0]/10,E=r[k][1]/10
   const L=hypot(C-A,E-B);if(L<.05)continue
   const u=(C-A)/L,v=(E-B)/L,t=min(L,max(0,(x-A)*u+(z-B)*v))
   const px=A+u*t,pz=B+v*t,d=hypot(x-px,z-pz)
   if(!mejor||d<mejor.d)mejor={d,x:px,z:pz,u,v,w:cm/100,clase}
  }
 }
 return mejor&&mejor.d<=PEGA?mejor:null
}

const porCelda={},cuenta={pegados:0,sinCalle:0,fuera:0}
// Los de OSM y los que falten de la lista a mano entran por el mismo sitio: el que se añade a mano no se salta
// ningún filtro, así que si cae donde el juego no tiene calzada se descarta igual que uno del mapa.
const deOSM=(datos.elements||[]).map(e=>({lat:e.lat,lon:e.lon,clase:e.tags?.traffic_calming}))
const deMano=aMano.map(([lat,lon,clase,donde])=>({lat,lon,clase,donde,mano:true}))
for(const e of [...deOSM,...deMano]){
 const t=TIPOS[e.clase]
 if(t===undefined){
  if(e.mano)console.log('  a mano, tipo desconocido:',e.clase,'·',e.donde)
  continue
 }
 const [x,z]=juego(e.lat,e.lon)
 if(!vias(celdaDe(x,z)).length){cuenta.fuera++;if(e.mano)console.log('  a mano, fuera de la ciudad:',e.donde);continue}
 const p=pegar(x,z)
 // Del que se pone a mano sí se avisa: si se descarta en silencio, quien lo añadió cree que quedó puesto.
 if(!p){cuenta.sinCalle++;if(e.mano)console.log('  a mano, sin calle a menos de '+PEGA+' m:',e.donde);continue}
 cuenta.pegados++
 if(e.mano)cuenta.mano=(cuenta.mano??0)+1
 const id=celdaDe(p.x,p.z)
 ;(porCelda[id]??=[]).push([round(p.x*10),round(p.z*10),round(p.u*1000),round(p.v*1000),round(p.w*10),t])
}
for(const id of Object.keys(porCelda))porCelda[id].sort((a,b)=>a[0]-b[0]||a[1]-b[1])
const salida=join(RAIZ,'dist','calle','resaltos.json.gz')
const crudo=Buffer.from(JSON.stringify(porCelda))
writeFileSync(salida,gzipSync(crudo,{level:9}))
// El sello va dentro de resaltos.js para que el navegador no sirva una copia vieja del .gz. El módulo sí lleva
// hash en el mapa de importación, así que al cambiar esta línea cambia también la del módulo, y el que ya jugó
// se trae los resaltos nuevos. Sin esto se quedaba con la copia de la primera vez, para siempre.
const sello=createHash('sha256').update(crudo).digest('hex').slice(0,10)
const modulo=join(RAIZ,'dist','resaltos.js')
const antes=readFileSync(modulo,'utf8')
const despues=antes.replace(/export const SELLO='[0-9a-f]*'/,"export const SELLO='"+sello+"'")
if(despues===antes&&!antes.includes("SELLO='"+sello+"'"))throw Error('no se encontró SELLO en dist/resaltos.js')
if(despues!==antes)writeFileSync(modulo,despues)
console.log('resaltos pegados a una calle:',cuenta.pegados,'en',Object.keys(porCelda).length,'celdas'+(cuenta.mano?' · '+cuenta.mano+' de la lista a mano':''))
console.log('descartados: sin calle cerca',cuenta.sinCalle,'· fuera de la ciudad',cuenta.fuera)
console.log('archivo:',salida,(readFileSync(salida).length/1024).toFixed(1),'KB comprimidos')
