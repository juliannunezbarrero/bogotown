// Alarga la rampa de salida a la Avenida Carrera 19 (boca 7 de plano94.bocas)
// y recalcula la distancia a la boca de toda la red. Uso, tras deprimido.py:
//   node source/extender_boca94.mjs && node source/mascara94.mjs && node source/rellenar_mdt94.mjs
//
// En OSM el túnel de este ramal (vía 627896611, layer -1) termina en la boca y
// sigue a cielo abierto por la vía 1289860183 hacia el sur. deprimido.py
// ponía la rasante a ras sólo 4 m después del portal, así que el retorno de la
// 19 (vía 699667033, que pasa por encima sobre losa) dejaba 2,5 m de gálibo
// y la losa de la Diagonal 92, 4,45 m. Se alarga la zanja abierta ALARGUE
// metros por el mismo eje: hasta donde llega la máscara del recorte
// (z ≥ -640, dist/pisos.js corte94, ampliada para esto). deprimido.py lleva ya el mismo valor.
// Es idempotente: si la boca ya está corrida no hace nada.
import {readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {dirname,join} from 'node:path'

const ARCHIVO=join(dirname(fileURLToPath(import.meta.url)),'..','dist','ramales94.js')
const ALARGUE=35,EXTERIOR=.46
const anchura=n=>Math.max(2.38,n*1.58+.44)
const texto=readFileSync(ARCHIVO,'utf8')
const cabecera=texto.slice(0,texto.indexOf('export const plano94='))
const P=JSON.parse(texto.slice(texto.indexOf('=')+1))
const r3=v=>Math.round(v*1000)/1000

const k=P.rasantes.length-P.bocas.length+6
const [n,,eje]=P.rasantes[k]
const fin=eje.at(-1),previo=eje.at(-2)
if(Math.hypot(fin[0]+286.021,fin[1]+593.082)>.01){
 console.log('Boca de la 19 ya alargada; nada que hacer')
 process.exit(0)
}
const largo=Math.hypot(fin[0]-previo[0],fin[1]-previo[1])
const u=(fin[0]-previo[0])/largo,v=(fin[1]-previo[1])/largo
const nueva=[r3(fin[0]+u*ALARGUE),r3(fin[1]+v*ALARGUE)]
eje.push([...nueva,0])
P.bocas[6]=nueva

// Bordes: el extremo plano de la boca (dos vértices a EXTERIOR del borde de
// calzada) se corre hasta el nuevo extremo.
const lateral=(p,t)=>[r3(p[0]-v*t),r3(p[1]+u*t)]
const w=anchura(n),W=w+EXTERIOR
const anillo=P.bordes.flatMap(p=>p).find(a=>a.some(q=>Math.hypot(q[0]-fin[0],q[1]-fin[1])<W+.2))
const i=anillo.findIndex((q,j)=>{
 const s=anillo[(j+1)%anillo.length]
 const enExtremo=p=>Math.abs((p[0]-fin[0])*u+(p[1]-fin[1])*v)<.05&&Math.hypot(p[0]-fin[0],p[1]-fin[1])<W+.1
 return enExtremo(q)&&enExtremo(s)&&Math.hypot(q[0]-s[0],q[1]-s[1])>2*W-.2
})
if(i<0)throw Error('No se encontró el extremo plano de la boca')
const a=anillo[i],b=anillo[i+1],mover=p=>[r3(p[0]+u*ALARGUE),r3(p[1]+v*ALARGUE)]
anillo.splice(i+1,0,mover(a),mover(b))

// Calzada y cunetas del tramo nuevo.
const tira=(t0,t1)=>{
 const A=lateral(fin,t0),B=lateral(fin,t1),C=mover(B),D=mover(A)
 return [[A,B,C],[A,C,D]]
}
P.pavimento.push(...tira(-w,w))
P.cunetas.push(...tira(w,W),...tira(-W,-w))

// Distancia por la red desde las bocas (Dijkstra sobre los nodos de los ejes).
const clave=p=>Math.round(p[0]*20)+','+Math.round(p[1]*20)
const vecinos=new Map()
for(const [,,e] of P.rasantes)for(let j=1;j<e.length;j++){
 const [p,q]=[e[j-1],e[j]],l=Math.hypot(p[0]-q[0],p[1]-q[1])
 for(const [x,y] of [[p,q],[q,p]]){
  if(!vecinos.has(clave(x)))vecinos.set(clave(x),[])
  vecinos.get(clave(x)).push([clave(y),l])
 }
}
const distancia=new Map(P.bocas.map(p=>[clave(p),0]))
const cola=[...distancia.keys()]
while(cola.length){
 cola.sort((x,y)=>distancia.get(y)-distancia.get(x))
 const actual=cola.pop(),d=distancia.get(actual)
 for(const [otro,l] of vecinos.get(actual)||[]){
  if(d+l<(distancia.get(otro)??Infinity)-1e-9){distancia.set(otro,d+l);cola.push(otro)}
 }
}
let cambios=0
for(const [,,e] of P.rasantes)for(const p of e){
 const d=Math.round(distancia.get(clave(p))*100)/100
 if(Math.abs(d-p[2])>.02)cambios++
 p[2]=d
}
writeFileSync(ARCHIVO,cabecera+'export const plano94='+JSON.stringify(P)+'\n')
console.log(`Boca de la 19 alargada ${ALARGUE} m hasta (${nueva}); ${cambios} distancias cambiadas`)
