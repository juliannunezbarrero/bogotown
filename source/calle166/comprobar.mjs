// Comprobación común de los módulos de la Calle 166 y la Calle 165: dibuja cada celda en los tres niveles con un lote de mentira
// y revisa que todo sea finito, que quede cerca, que nada estorbe la calzada, que los turnos sean cortos y que lo lejano pese menos.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../../dist/three.module.min.js'
import {altura,cargarPagina} from '../../dist/relieve.js'
globalThis.fetch=async ruta=>new Response(await readFile(new URL('../../dist/'+String(ruta).split('?')[0],import.meta.url)))
const {hypot,min,max,cos,sin}=Math
const aTramo=(x,z,[a,b],[c,e])=>{const u=c-a,v=e-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-b-v*t)}
export {T,altura}
export async function comprobar(nombre,{tope=[1500,9000,40000],turnoMayor=1500,caja=[-4110,-3630,-7010,-6560],altoMayor=24,permitido=()=>false}={}){
 const mod=await import('../../dist/'+nombre+'.js'),sedes=await readFile(new URL('../../dist/sedes.js',import.meta.url),'utf8')
 const linea=sedes.split('\n').find(l=>l.includes('./'+nombre+'.js'));assert.ok(linea,nombre+' no está en sedes.js')
 const celdas=linea.match(/enCeldas\('([^']+)'/)[1].split(' '),vias=[],muros=[],datos={},caras={}
 for(const id of celdas){
  const [i,j]=id.split('_').map(Number);for(const h of [-1,0,1])for(const k of [-1,0,1])await cargarPagina((i+h)*256,(j+k)*256-115)
  const d=JSON.parse(gunzipSync(await readFile(new URL('../../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
  for(const l of [d[0].map(v=>v[3]),d[1].map(p=>p[3]),d[2].map(q=>q[1])].flat())for(const p of l){p[0]/=10;p[1]/=10}
  for(const a of d[3]){a[0]/=10;a[1]/=10}
  for(const v of d[0])if(!(Math.abs(v[6]||0)>=1))vias.push([v[0]/100,v[3],v[2]])
  mod.arboladoOnce?.(id,d);datos[id]=d
  mod.murosInstitucionales?.(id,(...q)=>{assert.ok(q.slice(0,5).every(Number.isFinite)&&q[2]>0&&q[3]>0,id+' muro '+q);muros.push([...q,id])})
 }
 const enVia=(x,z,g=0)=>vias.find(([w,l])=>l.some((p,i)=>i&&aTramo(x,z,l[i-1],p)<w+g))?.[2]
 const choca=([x,z],g=.02)=>muros.some(([a,b,w,l,f])=>{const u=cos(f),v=sin(f),X=x-a,Z=z-b;return Math.abs(X*u+Z*v)<=w/2+g&&Math.abs(Z*u-X*v)<=l/2+g})
 for(const [x,z,w,l,f] of muros)for(let k=0;k<=8;k++){const s=(k/8-.5)*w,p=[x+cos(f)*s,z+sin(f)*s];if(!permitido(...p,'muro'))assert.ok(!enVia(...p,-.05),'Choque sobre '+enVia(...p,-.05)+' en '+p)}
 for(const id of celdas)for(const [x,z] of datos[id][3])if(mod.arboladoOnce&&x>caja[0]&&x<caja[1]&&z>caja[2]&&z<caja[3]&&!permitido(x,z,'arbol'))assert.ok(!enVia(x,z,-.4),'Árbol en '+enVia(x,z,-.4)+': '+[x,z])
 let turno=0
 for(const id of celdas){caras[id]=[0,0,0];for(const n of [0,1,2]){
  let actual=0,previo=0
  const punto=p=>{assert.ok(p.every(Number.isFinite),id+' punto '+p);assert.ok(p[1]>-6&&p[1]<altoMayor,id+' cota '+p);assert.ok(p[0]>caja[0]&&p[0]<caja[1]&&p[2]>caja[2]&&p[2]<caja[3],id+' lejos: '+p)}
  const pie=(m,x,y,z)=>{if(y>.45&&y<4.2&&!permitido(x,z,m))assert.ok(!enVia(x,z,-.05),m+' sobre '+enVia(x,z,-.05)+' en '+[x,y,z])}
  const lote={
   face(m,p,c,uv){assert.ok(p.length===3||p.length===4,'cara de '+p.length);assert.ok(c!=null,m+' sin color');assert.ok(!uv||uv.length===2*p.length&&uv.every(Number.isFinite),id+' uv '+m+' '+uv);for(const q of p){punto(q);pie(m,...q)}actual+=p.length-2},
   box(m,c,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z]);pie(m,x,y,z);actual+=12},
   rod(m,c,a,b,r,R,k=7){for(const p of [a,b]){punto(p);if(m!=='hilo')pie(m,...p)}assert.ok(hypot(...a.map((v,i)=>v-b[i]))>1e-4,'barra sin largo');actual+=2*k}}
  for(const _ of mod.dibujar(lote,{id},n,datos[id],altura,T,{corriente:{}})??[]){turno=max(turno,actual-previo);previo=actual}
  turno=max(turno,actual-previo);caras[id][n]=actual
  assert.ok(actual<=tope[n],`${id} nivel ${n}: ${actual} caras, tope ${tope[n]}`)
 }
 assert.ok(caras[id][0]<=caras[id][1]&&caras[id][1]<=caras[id][2],id+' no se simplifica: '+caras[id])}
 assert.ok(turno<=turnoMayor,'Turno pesado: '+turno)
 return {mod,celdas,datos,muros,vias,caras,turno,enVia,choca}
}
