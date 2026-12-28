// Superpone sobre un recorte aéreo (de source/vacios/aerea.mjs) lo que hay en las celdas del
// juego y, si se pasan, el lindero del IDRD y vías de agua de OSM. Sólo para revisar a ojo.
//   node source/parques/superponer.mjs <recorte.jpg> <salida.png> [idrd.geojson] [osm.json]
// Colores: verde claro pasto (1), verde oscuro bosque (2), azul agua (3, 9, 10), ocre cancha (4),
// blanco sendero (6), naranja ciclorruta (7), puntos verdes árboles, magenta lindero IDRD,
// cian río y canales de OSM, gris la retícula de celdas.
import {readFileSync,writeFileSync,existsSync,mkdtempSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {spawnSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {aJuego} from '../vacios/aerea.mjs'
import {fileURLToPath} from 'node:url'
const raiz=fileURLToPath(new URL('../../',import.meta.url))
const [img,salida,idrd,osm]=process.argv.slice(2)
const meta=JSON.parse(readFileSync(img+'.json','utf8')),[l0,a0,l1,a1]=meta.cajaLonLat,N=meta.px
// Juego -> píxel: invertir aJuego con su matriz (es su propia inversa) y la caja.
const aPx=(x,z)=>{
 const a=.889*x-.4579*z,b=-.4579*x-.889*z,lon=a/110954-74.0526848,lat=b/110585+4.6771797
 return [(lon-l0)/(l1-l0)*N,(a1-lat)/(a1-a0)*N]
}
const pts=r=>r.map(([x,z])=>aPx(x,z).map(v=>v.toFixed(1)).join(',')).join(' ')
const [cx,cz]=meta.centroJuego,m=meta.medioLadoM*1.5
const capas=[]
const i0=Math.round((cx-m)/256),i1=Math.round((cx+m)/256),j0=Math.floor((cz-m+243)/256),j1=Math.floor((cz+m+243)/256)
for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){
 const X=i*256-128,Z=j*256-243
 capas.push(`<polygon points="${pts([[X,Z],[X+256,Z],[X+256,Z+256],[X,Z+256]])}" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="4 4"/>`)
 const c=aPx(X+128,Z+128);capas.push(`<text x="${c[0]}" y="${c[1]}" fill="#fff" font-size="13" font-family="monospace" text-anchor="middle" opacity=".8">${i}_${j}</text>`)
 const f=['ciudad/urbana','ciudad','ciudad/norte'].map(d=>raiz+'dist/'+d+'/'+i+'_'+j+'.bin').find(existsSync)
 if(!f)continue
 const d=JSON.parse(gunzipSync(readFileSync(f))),dm=r=>r.map(([x,z])=>[x/10,z/10])
 for(const [t,r] of d[2]){
  const R=dm(r)
  if(t<=5)capas.push(`<polygon points="${pts(R)}" fill="${['','#9f9','#284','#39f','#c93','#ccc'][t]}" fill-opacity=".45" stroke="${['','#9f9','#284','#39f','#c93','#ccc'][t]}" stroke-width="1.5"/>`)
  else capas.push(`<polyline points="${pts(R)}" fill="none" stroke="${{6:'#fff',7:'#f80',8:'#ddd',9:'#4af',10:'#06f'}[t]}" stroke-width="${t===10?5:2.5}"/>`)
 }
 for(const [x,z] of d[3]){const [u,v]=aPx(x/10,z/10);capas.push(`<circle cx="${u.toFixed(1)}" cy="${v.toFixed(1)}" r="3" fill="#2f2" stroke="#000" stroke-width=".7"/>`)}
 for(const v of d[0])capas.push(`<polyline points="${pts(dm(v[3]))}" fill="none" stroke="#ff0" stroke-width="1.5" opacity=".7"/>`)
}
if(idrd){
 const g=JSON.parse(readFileSync(idrd,'utf8'))
 for(const f of g.features??[g]){const G=f.geometry??f;for(const p of G.type==='MultiPolygon'?G.coordinates:[G.coordinates])for(const r of p)
  capas.push(`<polygon points="${pts(r.map(([lo,la])=>aJuego(lo,la)))}" fill="none" stroke="#f0f" stroke-width="2.5"/>`)}
}
if(osm){
 for(const e of JSON.parse(readFileSync(osm,'utf8')).elements){
  const t=e.tags||{};if(!e.geometry||!(t.waterway||t.natural==='water'||t.natural==='wetland'||t.man_made==='dyke'))continue
  capas.push(`<polyline points="${pts(e.geometry.filter(Boolean).map(p=>aJuego(p.lon,p.lat)))}" fill="none" stroke="#0ff" stroke-width="2" stroke-dasharray="${t.waterway?'':'6 3'}"/>`)
 }
}
const html=`<html><body style="margin:0"><div style="position:relative;width:${N}px;height:${N}px"><img src="file://${img}" style="position:absolute;width:${N}px"><svg width="${N}" height="${N}" style="position:absolute">${capas.join('')}</svg></div></body></html>`
const dir=mkdtempSync(tmpdir()+'/superponer-'),h=dir+'/v.html'
writeFileSync(h,html)
const r=spawnSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--disable-gpu','--allow-file-access-from-files','--user-data-dir='+dir+'/perfil','--window-size='+N+','+N,'--hide-scrollbars','--screenshot='+salida,'file://'+h],{stdio:'pipe',timeout:60000})
console.log(existsSync(salida)?'ok '+salida:'falla '+r.stderr)
