// node source/medir_cotasCentro.mjs [módulo]   (por defecto dist/centroIntegral.js)
// Cotas del Centro Internacional en ladera, para comparar antes y después:
// 1. Frentes de calle: cuánto queda enterrada la planta baja respecto del
//    andén (relieve) en cada tramo, y la de las puertas. Con el módulo actual
//    se leen los tramos que dibuja cuerpo() (registroCotas). Un módulo sin
//    registro es el anterior: todos los frentes arrancaban en la cota mínima
//    de la huella menos 0,22 m, y se mide igual que .evidencia/cotejo/desnivel.mjs.
// 2. Puerta del Hotel Tequendama frente a la cota de su antepatio.
// 3. Pisos a ras de suelo (plazas, patios, parqueaderos, jardineras) cuyo
//    interior queda bajo el relieve, en los tres niveles de detalle.
// 4. Pendientes: desnivel de cada huella y cuánto se elevó su asiento.
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import {sectorUrbano} from '../dist/urbana.js'

const archivo=p=>readFile(new URL('../dist/'+p,import.meta.url))
const fetchReal=globalThis.fetch
globalThis.fetch=async p=>new Response(await archivo(p))
const ruta=process.argv[2]?pathToFileURL(resolve(process.argv[2])).href:new URL('../dist/centroIntegral.js',import.meta.url).href
const M=await import(ruta)
const {dibujar,reemplazosCentro}=M
const reg=M.registroCotas
const entradaHotel=[1504.2,7212.5]
const fichaTipo=new Map([...(await readFile(new URL(ruta),'utf8')).matchAll(/^\s+\[(\d+),"(\w+)",(\d+)/gm)].map(m=>[+m[1],m[2]]))
const conPlantaBaja=new Set(['casa','bloque','torre','conjunto','escalonado','teatro','podio','hotel','colegio','iglesia'])
const pct=(v,q)=>v.length?v.slice().sort((a,b)=>a-b)[Math.min(v.length-1,Math.floor(v.length*q))]:0
try{
 if(reg){reg.asientos=[];reg.plantas=[]}
 const frentes=new Map(),puertas=[],pisos=[[],[],[]],desniveles=[]
 let hotel=null,caras=[0,0,0]
 for(const id of Object.keys(reemplazosCentro)){
  const [i,j]=id.split('_').map(Number)
  const d=JSON.parse(gunzipSync(await archivo('ciudad/'+(sectorUrbano(i,j)?'urbana':'norte')+'/'+id+'.bin')))
  for(const p of d[1])for(const q of p[3]){q[0]/=10;q[1]/=10}
  for(const [x,z] of d[1].flatMap(p=>p[3]))await cargarPagina(x,z)
  const ids=new Set(reemplazosCentro[id])
  for(const predio of d[1]){
   if(!ids.has(predio[0]))continue
   const pl=predio[3],fr=predio[4]||[],tipo=fichaTipo.get(predio[0])
   const hs=pl.map(([x,z])=>altura(x,z))
   desniveles.push(Math.max(...hs)-Math.min(...hs))
   const dd=d.slice();dd[1]=[predio]
   for(const nivel of [0,1,2]){
    if(reg&&nivel===2)reg.lista=[]
    const [na,np]=reg?[reg.asientos.length,reg.plantas.length]:[0,0]
    let peor=0
    for(const _ of dibujar({face(m,p,c){
     caras[nivel]++
     if(nivel===2&&predio[0]===2220365326&&m==='glass'&&c==='#3a3f40'){
      const y=Math.min(...p.map(([x,y,z])=>y+altura(x,z)))
      hotel=Math.min(hotel??1e9,y)
     }
     if(p.length!==3||p.some(v=>v[1]<-.05||v[1]>.6))return
     const ab=p.map(([x,y,z])=>[x,y+altura(x,z),z])
     // Sólo pisos: caras casi horizontales.
     const ux=ab[1][0]-ab[0][0],uy=ab[1][1]-ab[0][1],uz=ab[1][2]-ab[0][2],vx=ab[2][0]-ab[0][0],vy=ab[2][1]-ab[0][1],vz=ab[2][2]-ab[0][2]
     const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
     if(Math.abs(ny)<.95*Math.hypot(nx,ny,nz))return
     for(let a=1;a<8;a++)for(let b=1;a+b<8;b++){
      const u=a/8,v=b/8,w=1-u-v
      const x=w*ab[0][0]+u*ab[1][0]+v*ab[2][0],z=w*ab[0][2]+u*ab[1][2]+v*ab[2][2]
      const y=w*ab[0][1]+u*ab[1][1]+v*ab[2][1]
      peor=Math.max(peor,altura(x,z)-y)
     }
    }},{id},nivel,dd,altura,T));
    pisos[nivel].push([predio[0],peor])
    // Asientos y plantas sólo se cuentan una vez, en el nivel 2.
    if(reg&&nivel!==2){reg.asientos.length=na;reg.plantas.length=np}
   }
   if(!conPlantaBaja.has(tipo))continue
   if(reg){
    for(const r of reg.lista){
     const k=predio[0]+'/'+r.lado,h=r.hi-r.base
     frentes.set(k,Math.max(frentes.get(k)??-1e9,h))
     if(r.puerta)puertas.push([predio[0],(r.eje?.[1]??r.hi)-r.base,r.base-(r.eje?.[0]??r.lo)])
    }
    reg.lista=null
   }else{
    // Módulo anterior: base única en la cota mínima de la huella.
    const y=Math.min(...hs)-.22
    for(const q of fr){
     const a=pl[q],b=pl[(q+1)%pl.length]
     let hi=-1e9
     for(let t=0;t<=1;t+=.05)hi=Math.max(hi,altura(a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])))
     frentes.set(predio[0]+'/'+q,hi-y)
    }
   }
  }
 }
 const f=[...frentes.values()],predios=new Map()
 for(const [k,v] of frentes){const p=k.split('/')[0];predios.set(p,Math.max(predios.get(p)??-1e9,v))}
 const pv=[...predios.values()]
 console.log('módulo',ruta.split('/').slice(-3).join('/'),'·',reg?'tramos registrados por cuerpo()':'base única (modelo anterior)')
 console.log('frentes de calle medidos',f.length,'en',pv.length,'predios')
 console.log('  frentes con la planta baja enterrada >0,3 m:',f.filter(v=>v>.3).length,' >0,6:',f.filter(v=>v>.6).length,' >1,2:',f.filter(v=>v>1.2).length,' >2:',f.filter(v=>v>2).length,' >3:',f.filter(v=>v>3).length,' máx',Math.max(...f).toFixed(2),'m')
 console.log('  peores frentes',[...frentes].sort((a,b)=>b[1]-a[1]).slice(0,12).map(([k,v])=>k+' '+v.toFixed(2)).join(', '))
 console.log('  predios con algún frente >1,2 m:',pv.filter(v=>v>1.2).length,' >2 m:',pv.filter(v=>v>2).length,' >3 m:',pv.filter(v=>v>3).length)
 if(reg)console.log('  puertas',puertas.length,' enterradas >0,3 m:',puertas.filter(p=>p[1]>.3).length,' sobre un zócalo >0,3 m:',puertas.filter(p=>p[2]>.3).length,' p99',pct(puertas.map(p=>p[1]),.99).toFixed(2),'máx',Math.max(...puertas.map(p=>p[1])).toFixed(2),'m')
 const yE=altura(...entradaHotel)
 console.log('hotel: cota del antepatio',yE.toFixed(2),'· base de la puerta',hotel?.toFixed(2),'· diferencia',(hotel-yE).toFixed(2),'m')
 for(const n of [0,1,2]){
  const v=pisos[n].filter(([,h])=>h>.02).sort((a,b)=>b[1]-a[1])
  console.log(`pisos a ras bajo el relieve, nivel ${n}: ${v.length} predios >2 cm; peores`,v.slice(0,5).map(([p,h])=>p+' '+h.toFixed(2)).join(', ')||'ninguno')
 }
 if(reg){
  const a=reg.asientos.filter(v=>v>0)
  console.log('volúmenes asentados en el frente principal:',a.length,'de',reg.asientos.length,'; elevación mediana',pct(a,.5).toFixed(2),'m, p90',pct(a,.9).toFixed(2),'m, máx',Math.max(...a).toFixed(2),'m')
  const pl=reg.plantas.filter(v=>v>0)
  console.log('volúmenes que ganan plantas en ladera:',pl.length,'de',reg.plantas.length,'(1:',pl.filter(v=>v===1).length,' 2:',pl.filter(v=>v===2).length,' 3:',pl.filter(v=>v===3).length,')')
 }
 console.log('caras por nivel',caras.join(' / '))
 console.log('huellas con desnivel >1,2 m:',desniveles.filter(v=>v>1.2).length,' >3 m:',desniveles.filter(v=>v>3).length,' de',desniveles.length,'; mediana',pct(desniveles,.5).toFixed(2),'m, p90',pct(desniveles,.9).toFixed(2),'m')
}finally{globalThis.fetch=fetchReal}
