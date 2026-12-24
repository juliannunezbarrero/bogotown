// Prados y arbolado de campus, cantones y sedes que OSM dibuja como un solo recinto: el polígono
// mezcla césped con patios, así que la forma del verde sale de la imagen aérea.
//   node source/urbana/campus.mjs <carpeta de caché> [--bajar]
// 1. source/parques/cobertura.mjs (en modo estricto, salvo en los potreros secos y los bosques, 'seco' en la tabla) clasifica la imagen de Esri en hierba, copa y lo demás (sólo se
//    mira; la rejilla queda en la caché, no en el repositorio).
// 2. Se quitan parqueaderos y plazas peatonales de OSM (datos/campus_osm.json, ODbL; --bajar) y los
//    pavimentos hechos a mano, y se limpian flecos de menos de 5 m.
// 3. Se escribe datos/campus.json: {zonas:[[id, tipo, puntos en decímetros del juego]]}.
// completar_zonas.mjs los trata como cualquier otra área.
import {readFileSync,writeFileSync,existsSync,mkdirSync,renameSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {RAIZ,Rejilla,aGeo,aJuego,caja,rutaCelda} from '../parques/comun.mjs'
import {areas,campus as sitios} from './coberturas.mjs'
import {L,rellenar,componente,trozos,contorno,simplificar} from './poligonos.mjs'
// Los recintos están en coberturas.json, 'campus'; copa es el tipo de zona donde hay copas cerradas.
// Pavimentos hechos a mano: plaza Che (dist/nacional.js).
const {plazaChe}=await (async()=>{const s=readFileSync(RAIZ+'dist/nacional.js','utf8');return {plazaChe:JSON.parse(/const plazaChe=(\[\[.*?\]\])/.exec(s)[1])}})()
const D=new URL('datos/',import.meta.url),cache=process.argv[2];if(!cache)throw Error('Falta la carpeta de caché')
mkdirSync(cache,{recursive:true})
const lista=areas().filter(a=>sitios[a.id])
if(lista.length!==Object.keys(sitios).length)throw Error('Faltan recintos en cobertura_osm.json.gz')
if(process.argv.includes('--bajar')){
 const cajas=lista.map(a=>{const g=a.P.flatMap(P=>P[0]).map(p=>aGeo(...p)),lo=g.map(p=>p[0]),la=g.map(p=>p[1]);return [Math.min(...la),Math.min(...lo),Math.max(...la),Math.max(...lo)].map(v=>v.toFixed(5)).join(',')})
 const q='[out:json][timeout:60];('+cajas.map(b=>`way["amenity"="parking"](${b});way["highway"="pedestrian"]["area"="yes"](${b});way["place"="square"](${b});`).join('')+');out geom;'
 let t='';for(let k=0;k<8;k++){
  const r=await fetch(['https://overpass-api.de/api/interpreter','https://maps.mail.ru/osm/tools/overpass/api/interpreter'][k%2],{method:'POST',body:'data='+encodeURIComponent(q),headers:{'content-type':'application/x-www-form-urlencoded','user-agent':'bogotown-cobertura/1.0'},signal:AbortSignal.timeout(70000)}).catch(()=>null)
  t=r?.ok?await r.text():'';if(t.startsWith('{'))break;await new Promise(r=>setTimeout(r,5000))
 }
 if(!t.startsWith('{'))throw Error('Overpass sin respuesta')
 writeFileSync(new URL('campus_osm.json',D),JSON.stringify({fuente:'OpenStreetMap por Overpass, © colaboradores de OpenStreetMap, ODbL 1.0',
  pavimentos:JSON.parse(t).elements.filter(e=>e.geometry?.length>3).map(e=>[e.id,e.tags.amenity||e.tags.place||e.tags.highway,e.geometry.map(p=>[p.lon,p.lat])])}))
}
const pavimentos=[...JSON.parse(readFileSync(new URL('campus_osm.json',D),'utf8')).pavimentos.map(([,,g])=>g.map(p=>aJuego(...p))),plazaChe]
const zonas=[]
for(const a of lista){
 const {nombre,copa,seco}=sitios[a.id],celdas=new Set()
 for(const P of a.P){const X=P[0].map(p=>p[0]),Z=P[0].map(p=>p[1])
  for(let i=Math.floor((Math.min(...X)+128)/256);i<=Math.floor((Math.max(...X)+128)/256);i++)for(let j=Math.floor((Math.min(...Z)+243)/256);j<=Math.floor((Math.max(...Z)+243)/256);j++)celdas.add(i+'_'+j)}
 const ids=[...celdas].sort(),copia=cache+'/cobertura_'+nombre+'.json'
 if(!existsSync(copia)){
  const r=spawnSync(process.execPath,[RAIZ+'source/parques/cobertura.mjs','campus-'+nombre,ids.join(','),'--ver',cache+'/'+nombre+'.png',...seco?[]:['--estricto']],{encoding:'utf8',maxBuffer:1<<26})
  if(r.status)throw Error(r.stderr)
  renameSync(RAIZ+'source/parques/datos/cobertura_campus-'+nombre+'.json',copia);console.log(r.stdout.trim().split(' ->')[0])
 }
 const c=JSON.parse(readFileSync(copia,'utf8')),R=new Rejilla(ids,1),clase=new Uint8Array(R.W*R.H)
 let k=0;for(let n=0;n<c.rle.length;n+=2){clase.fill(c.rle[n],k,k+c.rle[n+1]);k+=c.rle[n+1]}
 // 3 es sombra o agua: en estos recintos es sombra de copas o de edificios y sigue al vecino.
 const verde=R.nueva(),bosque=R.nueva()
 for(let n=0;n<clase.length;n++){verde.g[n]=clase[n]?1:0;bosque.g[n]=clase[n]===2?1:0}
 for(const p of pavimentos)verde.poligono([p],n=>{verde.g[n]=0})
 verde.cerrar(2).abrir(2);bosque.cerrar(3).abrir(3)
 let ha=0
 for(const id of ids){
  if(!rutaCelda(id))continue
  const [X,Z]=caja(id),recinto=new Uint8Array(L*L)
  for(const P of a.P)rellenar(recinto,P,X,Z)
  for(const tipo of new Set([copa,1])){
   const m=new Uint8Array(L*L)
   for(let n=0;n<L*L;n++){const q=R.en(X+n%L+.5,Z+((n/L)|0)+.5);m[n]=recinto[n]&&verde.g[q]&&(copa===1||(tipo===2)===!!bosque.g[q])?1:0}
   const visto=new Uint8Array(L*L)
   for(let s=0;s<L*L;s++)if(m[s]&&!visto[s]){
    const comp=componente(m,s,visto);if(comp.length<200)continue
    for(const t of trozos(comp)){const r=simplificar(contorno(t));if(r.length>2){zonas.push([a.id,tipo,r.map(([u,v])=>[Math.round((X+u)*10),Math.round((Z+v)*10)])]);for(const v of t)ha+=v/1e4}}
   }
  }
 }
 console.log(nombre,ids.length,'celdas,',ha.toFixed(1),'ha de verde')
}
writeFileSync(new URL('campus.json',D),JSON.stringify({fuente:'Forma del verde derivada de Esri World Imagery (sólo clasificación); recintos de OpenStreetMap, ODbL 1.0',zonas}))
console.log('zonas',zonas.length)
