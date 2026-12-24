// Recorte de imagen aérea, norte arriba, centrado en un punto del juego. Sólo para mirar.
//   node source/vacios/aerea.mjs <x> <z> <medio lado en m> <salida.jpg> [esri|catastro] [píxeles]
//   node source/vacios/aerea.mjs --lote clasificacion.json --salida carpeta [--tipo 'texto del tipo'] [--fuente esri]
// esri: World Imagery (reciente). catastro: ortofoto 2017 de UAECD y FAC.
// Junto a cada imagen escribe <salida>.json con la caja geográfica y cómo pasar de píxel a
// coordenadas del juego. Ojo: los ejes del juego están girados unos 27° respecto al norte.
import {writeFileSync,readFileSync,mkdirSync} from 'node:fs'
const servicios={
 esri:'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export',
 catastro:'https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/imagenes/Ortho2017/MapServer/export',
}
// Juego (m) <-> geográficas. La matriz es su propia inversa.
export const aGeo=(x,z)=>{const a=.889*x-.4579*z,b=-.4579*x-.889*z;return [a/110954-74.0526848,b/110585+4.6771797]}
export const aJuego=(lon,lat)=>{const a=(lon+74.0526848)*110954,b=(lat-4.6771797)*110585;return [.889*a-.4579*b,-.4579*a-.889*b]}
export async function recorte(x,z,medio,salida,fuente='esri',px=1024){
 const [lon,lat]=aGeo(x,z),dLat=medio/110585,dLon=medio/110954
 const caja=[lon-dLon,lat-dLat,lon+dLon,lat+dLat]
 const u=servicios[fuente]+'?bbox='+caja.map(v=>v.toFixed(7)).join(',')+'&bboxSR=4326&imageSR=4326&size='+px+','+px+'&format=jpg&f=image'
 const r=await fetch(u,{signal:AbortSignal.timeout(60000)})
 if(!r.ok||!String(r.headers.get('content-type')).startsWith('image'))throw Error('Sin imagen: '+r.status)
 writeFileSync(salida,Buffer.from(await r.arrayBuffer()))
 writeFileSync(salida+'.json',JSON.stringify({fuente,centroJuego:[x,z],medioLadoM:medio,px,cajaLonLat:caja,
  nota:'Norte arriba. Píxel (u,v) desde la esquina superior izquierda: lon=caja[0]+u/px*(caja[2]-caja[0]); lat=caja[3]-v/px*(caja[3]-caja[1]); luego aJuego(lon,lat) de source/vacios/aerea.mjs da [x,z] del juego. Metros por píxel: '+(2*medio/px).toFixed(2)},null,1))
}
if(import.meta.url==='file://'+process.argv[1]){
 const a=process.argv.slice(2),op=k=>{const i=a.indexOf('--'+k);return i<0?undefined:a[i+1]}
 if(op('lote')){
  const dir=op('salida');mkdirSync(dir,{recursive:true})
  const lista=JSON.parse(readFileSync(op('lote'),'utf8')).filter(m=>!op('tipo')||m.tipo.includes(op('tipo')))
  for(const m of lista){
   const medio=Math.min(900,Math.max(m.ancho,m.alto)*.62+80),nombre=dir+'/'+String(m.id)+'.jpg'
   try{await recorte(m.x,m.z,medio,nombre,op('fuente')||'esri');console.log('ok',m.id,Math.round(medio)+' m')}catch(e){console.log('FALLA',m.id,e.message)}
  }
 }else{
  const [x,z,medio,salida,fuente,px]=a
  await recorte(+x,+z,+medio,salida,fuente||'esri',+(px||1024));console.log('ok',salida)
 }
}
