// Completa las celdas existentes con las áreas de OSM que el generador no pintaba: etiquetas
// que clasificar() no conocía (humedales, centros deportivos, cultivos) y relaciones multipolígono,
// que red.py no leía.
//   node source/urbana/completar_zonas.mjs [--revisar]
// datos/cobertura_trazos.json añade a ojo lo que OSM no tiene. Datos: datos/cobertura_osm.json.gz (bajar_cobertura.mjs, © OpenStreetMap, ODbL) y la tabla de
// decisiones coberturas.json, la misma que usa sectores.py.
// Regla, celda por celda y en una rejilla de 1 m:
//  - De cada área se toma lo que hoy no es otra zona, pasto por regla ni suelo pintado. Sólo los
//    humedales van también encima del suelo pintado, y el agua encima de todo pasto o bosque. Igual que
//    en el generador, la zona pasa por debajo de vías, andenes y edificios, que se dibujan encima.
//  - Sólo quedan los trozos con al menos MINIMO m² de concreto por defecto a la vista.
//  - Bajo el agua va un lecho de pasto con el mismo contorno: el espejo es translúcido.
// Las zonas llevan 'cobertura' en el tercer campo; al repetir se quitan esas y se recalculan, así
// que correrlo dos veces deja los mismos bytes y se puede correr antes o después de los guiones
// de source/parques/ y de vacios/pintar.mjs (lo mejor es de último, para no dejar trozos debajo).
// También actualiza las áreas verdes del atlas (dist/ciudad/urbana/atlas.bin).
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {rasterVacios} from '../vacios/raster.mjs'
import {RAIZ,aGeo,aJuego,caja,rutaCelda,escribirCelda} from '../parques/comun.mjs'
import {areas,clasificar} from './coberturas.mjs'
import {L,rellenar,vecinos,componente,trozos,contorno,simplificar} from './poligonos.mjs'
import {coberturaSuelo} from '../../dist/sueloPintado.js'
const ETIQUETA='cobertura',MINIMO=150,revisar=process.argv.includes('--revisar')
// Lo que OSM no trae, trazado a ojo: píxeles de un recorte norte arriba a metros del juego.
// Un trazo con 'dentro' se limita a esa área de OSM.
const aMano=JSON.parse(readFileSync(new URL('datos/cobertura_trazos.json',import.meta.url),'utf8')),osm=areas()
const porId=new Map(osm.map(a=>[a.id,a]))
const trazos=aMano.trazos.map(t=>{
 const [lon,lat]=aGeo(...t.centro),m=2*t.medio/t.px,juego=r=>r.map(([u,v])=>aJuego(lon+(u-t.px/2)*m/110954,lat-(v-t.px/2)*m/110585))
 return {id:t.id,tipo:t.tipo,P:[[juego(t.puntos),...(t.huecos||[]).map(juego)]],limite:t.dentro&&porId.get(t.dentro).P}
})
// Lagos viejos que en realidad son humedal: se quita toda zona de agua sin etiqueta cuyo centro
// caiga en estas áreas.
const lagos=aMano.reemplazar_agua.areas.flatMap(id=>porId.get(id).P.map(P=>P[0]))
const dentro=(r,x,z)=>{let s=false;for(let a=0,b=r.length-1;a<r.length;b=a++)if((r[a][1]>z)!==(r[b][1]>z)&&x<(r[b][0]-r[a][0])*(z-r[a][1])/(r[b][1]-r[a][1])+r[a][0])s=!s;return s}
const esLago=z=>{
 if(z[0]!==3||z[2])return false
 let x=0,y=0,A=0;const r=z[1];for(let k=0;k<r.length;k++){const [a,b]=r[k],[c,d]=r[(k+1)%r.length],f=a*d-c*b;A+=f;x+=(a+c)*f;y+=(b+d)*f}
 return A&&lagos.some(l=>dentro(l,x/(30*A),y/(30*A)))
}
const {celdas,G,W,X0,Z0}=await rasterVacios(RAIZ.replace(/\/$/,''),{sin:z=>z[2]===ETIQUETA||esLago(z)})
// Campus con prados entre edificios: polígonos derivados de la imagen aérea (campus.mjs).
const campus=JSON.parse(readFileSync(new URL('datos/campus.json',import.meta.url),'utf8')).zonas.map(([id,tipo,r])=>({id,tipo,encima:true,P:[[r.map(([x,z])=>[x/10,z/10])]]}))
// Áreas por celda.
const porCelda=new Map()
for(const a of [...osm,...trazos,...campus]){
 const tipo=a.tipo??clasificar(a.t,a.id);if(!tipo)continue
 for(const P of a.P){
  let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity
  for(const [x,z] of P[0]){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}
  for(let i=Math.floor((x0+128)/256);i<=Math.floor((x1+128)/256);i++)for(let j=Math.floor((z0+243)/256);j<=Math.floor((z1+243)/256);j++){
   const id=i+'_'+j;if(!porCelda.has(id))porCelda.set(id,[]);porCelda.get(id).push({tipo,P,limite:a.limite,humedo:!a.t||a.t.natural==='water'||a.t.natural==='wetland',regla:!!a.encima})
  }
 }
}
// Relleno par-impar de anillos en metros sobre la rejilla de la celda.
const total={},atlas=[],cambiadas=[];let antes=0,despues=0
for(const {i,j,d} of celdas.sort((a,b)=>a.i-b.i||a.j-b.j)){
 const id=i+'_'+j,[X,Z]=caja(id),propias=d[2].some(z=>z[2]===ETIQUETA||esLago(z)),lista=porCelda.get(id)
 if(!lista&&!propias)continue
 d[2]=d[2].filter(z=>z[2]!==ETIQUETA&&!esLago(z))
 const suelo=k=>G[(Math.floor((Z+((k/L)|0)-Z0)/2))*W+Math.floor((X+k%L-X0)/2)]
 const ocupado=new Uint8Array(L*L),nuevas=[]
 // 1 zona que manda, 2 pasto por regla, 3 zona de pasto o bosque: el agua tapa las dos últimas.
 for(const alto of [0,1])for(const [t,r] of d[2])if(t<=5&&(t>2)===!!alto)rellenar(ocupado,[r.map(([x,z])=>[x/10,z/10])],X,Z,alto?1:3)
 const gris=new Uint8Array(L*L);for(let k=0;k<L*L;k++){const g=suelo(k);gris[k]=g===8?1:0;if(g===7&&!ocupado[k])ocupado[k]=2}
 // De la cobertura que se dibuja más arriba a la más baja; cada una respeta las anteriores.
 for(const [tipo,humedo] of [[5],[4],[3],[2,true],[2],[1,true],[1]]){
  // En el núcleo el agua sale de aguaDatos.js, no de las zonas.
  if(tipo===3&&!/\/(urbana|norte)\//.test(rutaCelda(id)))continue
  const area=new Uint8Array(L*L);let hay=false
  for(const a of lista||[])if(a.tipo===tipo&&(tipo>2||a.humedo===!!humedo)){
   hay=true
   if(!a.limite){rellenar(area,a.P,X,Z);continue}
   const b=new Uint8Array(L*L),l=new Uint8Array(L*L);rellenar(b,a.P,X,Z);for(const P of a.limite)rellenar(l,P,X,Z)
   for(let k=0;k<L*L;k++)if(b[k]&&l[k])area[k]=1
  }
  if(!hay)continue
  // Un campus se pinta entero, también sobre el pasto por regla: si no, quedan dos verdes en escalera.
  const regla=(lista||[]).some(a=>a.tipo===tipo&&a.regla&&humedo)
  const m=new Uint8Array(L*L),suelos=tipo===3||humedo?null:coberturaSuelo(i,j)
  if(suelos)for(let k=0;k<L*L;k++)if(suelos[(k%L)>>4<<4|(k/L)>>4])ocupado[k]||=1
  for(let k=0;k<L*L;k++)m[k]=area[k]&&(!ocupado[k]||tipo===3&&ocupado[k]>1||regla&&ocupado[k]===2)?1:0
  // Se mete 2 m bajo o sobre el suelo vecino para que no quede una rendija de concreto.
  for(let n=0;n<2;n++){
   const borde=[];for(let k=0;k<L*L;k++)if(area[k]&&!m[k])vecinos(k,r=>{if(m[r])borde.push(k)})
   for(const k of borde)m[k]=1
  }
  const visto=new Uint8Array(L*L)
  for(let s=0;s<L*L;s++){
   if(!m[s]||visto[s])continue
   const comp=componente(m,s,visto);let g=0;for(const k of comp)g+=tipo===3||regla?1:gris[k]
   if(g<MINIMO)continue
   for(const k of comp)ocupado[k]=1
   // Ningún árbol del relleno anterior queda en medio del agua.
   if(tipo===3){const agua=new Uint8Array(L*L);for(const k of comp)agua[k]=1;d[3]=d[3].filter(([x,z])=>!agua[Math.floor(z/10-Z)*L+Math.floor(x/10-X)])}
   for(const t of trozos(comp)){
    let g=0,n=0;for(let k=0;k<L*L;k++)if(t[k]){n++;g+=tipo===3||regla?1:gris[k]}
    if(n<14||g<10)continue
    const r=simplificar(contorno(t));if(r.length<3)continue
    // La zona va unos centímetros más alta que el piso: junto a una celda de pasto por regla sale
    // 2 m de la suya, o desde allá se vería el concreto por debajo del borde.
    const p=r.map(([u,v])=>{
     const pasto=(x,z)=>G[Math.floor((z-Z0)/2)*W+Math.floor((x-X0)/2)]===7,x=X+Math.min(L-.5,Math.max(.5,u)),z=Z+Math.min(L-.5,Math.max(.5,v))
     const dx=u===0&&pasto(X-1,z)?-2:u===L&&pasto(X+L+1,z)?2:0,dz=v===0&&pasto(x,Z-1)?-2:v===L&&pasto(x,Z+L+1)?2:0
     return [Math.round((X+u+dx)*10),Math.round((Z+v+dz)*10)]
    })
    if(tipo===3)nuevas.push([1,p,ETIQUETA])
    nuevas.push([tipo,p,ETIQUETA])
    const T=total[tipo]??={zonas:0,ha:0,concreto:0};T.zonas++;T.ha+=n/1e4;T.concreto+=g/1e4
    if(n>430)atlas.push([tipo,p.map(([x,z])=>[Math.round(x/10),Math.round(z/10)]),ETIQUETA])
   }
  }
 }
 if(!nuevas.length&&!propias)continue
 d[2].push(...nuevas)
 const ruta=rutaCelda(id),a=readFileSync(ruta).length
 antes+=a
 if(revisar)despues+=gzipSync(JSON.stringify(d),{level:9}).length
 else{if(escribirCelda(id,d))cambiadas.push(id);despues+=readFileSync(ruta).length}
}
const A=RAIZ+'dist/ciudad/urbana/atlas.bin',crudo=gunzipSync(readFileSync(A)).toString(),datos=JSON.parse(crudo)
datos[1]=[...datos[1].filter(z=>z[2]!==ETIQUETA&&!(z[0]===3&&esLago([3,z[1].map(([x,y])=>[x*10,y*10])]))),...atlas]
if(!revisar&&JSON.stringify(datos)!==crudo)writeFileSync(A,gzipSync(JSON.stringify(datos),{level:9}))
for(const [t,v] of Object.entries(total))console.log('tipo',t,'zonas',v.zonas,'ha',v.ha.toFixed(1),t==='3'?'':'de ellas concreto a la vista '+v.concreto.toFixed(1))
console.log('celdas reescritas',cambiadas.length,'| peso de las celdas con zonas propias',(antes/1024).toFixed(0),'->',(despues/1024).toFixed(0),'KiB | atlas +'+atlas.length)
