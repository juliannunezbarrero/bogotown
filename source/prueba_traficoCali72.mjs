// Rutas sobre los ejes reales del cruce: un solo giro al atravesar los nodos.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {numeroCarriles} from '../dist/demarcacion.js'
import {enCruceCali72} from '../dist/semaforoCali72.js'

const fuente=readFileSync(new URL('../dist/transito.js',import.meta.url),'utf8')
 .replace(/^import .*$/gm,'').replace(/^export /gm,'')
const deps={traffic:[],cars:[],numeroCarriles,cierre:{dentro:false},
 viasTransito94:function*(datos){for(const sector of datos)yield* sector[0]},
 enCarrilTM:()=>false,permiteParqueoEnDosSentidos:()=>false}
const red=new Function(...Object.keys(deps),fuente+';return {construir,ruta,nodos:()=>nodos}')(...Object.values(deps))
const datos=[]
for(const id of ['-24_4','-25_4','-23_4','-24_3','-24_5']){
 const d=JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
 for(const via of d[0])via[3]=via[3].map(([x,z])=>[x/10,z/10])
 datos.push([d[0]])
}
red.construir(datos)
const accesos=[]
for(const n of red.nodos().values())if(enCruceCali72(n.x,n.z))for(const s of n.entradas)
 if(!enCruceCali72(s.a.x,s.a.z)&&s.tipo>=1)accesos.push(s)
assert.ok(accesos.length>=4,'la red contiene los accesos del cruce')
let giros=0,rectos=0,izquierdaNorte=0,izquierdaSur=0,izquierdaOccidente=0
for(const entrada of accesos)for(let semilla=1;semilla<=30;semilla++){
 const r=red.ruta(entrada,0,semilla,undefined,120)
 let cambios=0
 for(let i=0;i<r.pasos.length-1;i++){
  const a=r.pasos[i].s,b=r.pasos[i+1].s
  if(!enCruceCali72(a.b.x,a.b.z))continue
  const giro=a.v*b.u-a.u*b.v
  if(Math.abs(giro)>.65)cambios++
  if(giro>.65){
   assert.ok(a.u<=.7,'la 72 hacia el oriente no gira hacia el norte')
   if(a.v<-.7)izquierdaNorte++
   if(a.v>.7)izquierdaSur++
   if(a.u<-.7)izquierdaOccidente++
  }
 }
 assert.ok(cambios<=1,'no encadena giros dentro de la misma intersección')
 if(cambios)giros++;else rectos++
}
assert.ok(giros>0&&rectos>0,'hay rutas que giran y otras que siguen de frente')
assert.ok(izquierdaNorte>0&&izquierdaSur>0&&izquierdaOccidente>0,'los tres giros permitidos tienen rutas')
