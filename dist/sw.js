// Guarda en el equipo los archivos del juego para no volver a bajarlos en cada entrada.
// Los que llevan huella en la dirección (?m=, ?v=…) no cambian nunca: salen de la copia. Las imágenes y
// Three salen de la copia y se renuevan por detrás. La página y lo demás van siempre a la red.
const CAJA='bogotown-1'
const HUELLA=/[?&][a-z0-9]+=[0-9a-f]{8,}/i,QUIETOS=/\.(webp|png|svg)$|\/three(\.\w+)?\.min\.js$/
addEventListener('install',()=>skipWaiting())
addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k!==CAJA)await caches.delete(k)
 await clients.claim()
})()))
async function bajar(caja,pedido){
 const r=await fetch(pedido)
 if(r.status===200){
  // De cada archivo se guarda sólo la última versión. Sin espacio, se sigue jugando sin guardar.
  const copia=r.clone()
  caja.delete(pedido,{ignoreSearch:true}).then(()=>caja.put(pedido,copia)).catch(()=>{})
 }
 return r
}
addEventListener('fetch',e=>{
 const pedido=e.request,url=new URL(pedido.url)
 if(pedido.method!=='GET'||url.origin!==location.origin||pedido.headers.has('range'))return
 const fijo=HUELLA.test(url.search)
 if(!fijo&&!QUIETOS.test(url.pathname))return
 e.respondWith((async()=>{
  const caja=await caches.open(CAJA),guardado=await caja.match(pedido)
  if(!guardado)return bajar(caja,pedido)
  if(!fijo)e.waitUntil(bajar(caja,pedido).catch(()=>{}))
  return guardado
 })())
})
