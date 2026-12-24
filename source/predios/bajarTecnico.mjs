// Baja a source/predios/datos/ lo que hace falta para la PTAR El Salitre y el patio férreo de la Cra 68.
//   node source/predios/bajarTecnico.mjs
// OpenStreetMap por Overpass (ODbL, © colaboradores de OpenStreetMap): vías con geometría completa.
// Si un servicio falla se conserva el archivo anterior.
import {writeFileSync,existsSync} from 'node:fs'
import {RAIZ,aGeo} from '../parques/comun.mjs'
const D=RAIZ+'source/predios/datos/'
const sitios={ptar:[-10330,-2830,-9380,-1700],ferreo:[-4150,5730,-2880,6950]}
for(const [n,[x0,z0,x1,z1]] of Object.entries(sitios)){
 const lo=[],la=[]
 for(const x of [x0,x1])for(const z of [z0,z1]){const [a,b]=aGeo(x,z);lo.push(a);la.push(b)}
 const s=Math.min(...la),w=Math.min(...lo),N=Math.max(...la),e=Math.max(...lo)
 const q=`[out:json][timeout:90];way(${[s,w,N,e].map(v=>v.toFixed(5)).join(',')});out geom;`
 let ok=false
 for(let k=0;k<4&&!ok;k++){
  try{
   const r=await fetch('https://overpass-api.de/api/interpreter',{method:'POST',body:'data='+encodeURIComponent(q),
    headers:{'content-type':'application/x-www-form-urlencoded','user-agent':'bogotown-predios/1.0'},signal:AbortSignal.timeout(90000)})
   const t=await r.text()
   if(r.ok&&t.startsWith('{')){
    const j=JSON.parse(t)
    writeFileSync(D+'osm_'+n+'.json',JSON.stringify(j.elements.map(({id,tags,geometry})=>({id,tags,g:geometry.map(p=>[p.lon,p.lat])}))))
    ok=true
   }
  }catch{}
  if(!ok)await new Promise(r=>setTimeout(r,8000*(k+1)))
 }
 console.log('OSM',n,ok?'bajado':existsSync(D+'osm_'+n+'.json')?'falló; se conserva el anterior':'FALTA')
}
