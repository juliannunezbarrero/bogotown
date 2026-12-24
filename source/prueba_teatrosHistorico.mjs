// node source/prueba_teatrosHistorico.mjs
// Teatros del centro histórico: cada predio existe y tiene un solo dueño, el volumen queda en su
// lote, nada invade la calzada, el detalle crece con la cercanía y el suelo propio lleva a las entradas.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import * as teatros from '../dist/teatrosHistorico.js'
const otros=await Promise.all(['candelaria','candelariaTejido','centroHitos','oro','chorro'].map(m=>import('../dist/'+m+'.js')))

const dist=new URL('../dist/',import.meta.url),leer=p=>readFile(new URL(p,dist)),fetchReal=globalThis.fetch
globalThis.fetch=async p=>new Response(await leer(String(p).split('?')[0]))
const materiales=/^(cement|solid|glass|brick|ladrilloFoto|concretoFoto|clay|paving|warm|grass|steel)$/
// [celda, x, z, radio, altura mínima, qué]
const señales=[
 ['8_36',1932.5,9035.5,18,15.5,'Remate del Colón'],['8_36',1932.5,9037.8,8,4,'Marquesina del Colón'],
 ['8_36',1907,8927,12,11,'Caja del Centro Nacional de las Artes'],['8_36',1967,9035,14,6,'Casona de la Carrera 5'],
 ['7_36',1908,9032,8,12,'Hotel vecino'],
 ['10_33',2591,8241,13,18,'Torres de La Media Torta'],['10_33',2607,8271,3,-1,'Gradería de La Media Torta'],
 ['9_35',2296,8848,8,5,'Tejado de La Candelaria'],['9_35',2288.5,8843.9,1.2,5,'Figura de la Corporación'],
 ['8_36',1987,9161,4,14,'Espadaña del Camarín'],['8_36',1992.3,9157.6,1.6,3,'Camarín de madera']
]
// Tope de caras de cada celda, de lejos y de cerca.
const topes={'7_36':[60,1500],'8_36':[420,8000],'9_35':[60,3000],'10_33':[260,6500]}
const tramo=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return Math.hypot(a[0]+u*t-x,a[1]+v*t-z)}
try{
 const vistos=new Set(),cuentas={}
 for(const id of teatros.celdasTeatros){
  const [i,j]=id.split('_').map(Number)
  for(const a of [-140,140])for(const c of [-260,40])await cargarPagina(i*256+a,j*256+c)
  let d
  for(const c of ['urbana','norte'])try{d=JSON.parse(gunzipSync(await leer('ciudad/'+c+'/'+id+'.bin')));break}catch(e){if(e.code!=='ENOENT')throw e}
  for(const p of d[1])p[3]=p[3].map(([x,z])=>[x/10,z/10])
  for(const v of d[0])v[3]=v[3].map(([x,z])=>[x/10,z/10])
  for(const v of d[2])v[1]=v[1].map(([x,z])=>[x/10,z/10])
  for(const a of d[3]){a[0]/=10;a[1]/=10}
  const ids=new Set(d[1].map(p=>p[0]))
  for(const k of teatros.reemplazosTeatros[id]){
   assert.ok(ids.has(k),id+' carece de '+k);assert.ok(teatros.sustituye(k,id))
   for(const o of otros)assert.ok(!o.sustituye?.(k,id),'Dos módulos dibujan '+k)
  }
  const arboles=d[3].length;teatros.arboladoOnce?.(id,d)
  // Sólo calzadas de carros: en las peatonales el atrio sí pisa.
  const vias=d[0].filter(v=>v[1]!==3),cn=[]
  for(const n of [0,1,2]){
   let total=0,ant=0,paso=0
   const b={face(m,p,c,uv){
    total++
    assert.match(m,materiales);assert.match(c,/^#[0-9a-f]{6}$/i)
    assert.ok(p.length===3||p.length===4,'cara de '+p.length);assert.equal(uv.length,p.length*2)
    for(const v of p){
     assert.ok(v.every(Number.isFinite));assert.ok(v[1]>-45&&v[1]<60,id+' altura '+v)
     for(const [s,x,z,r,h,q] of señales)if(s===id&&Math.hypot(v[0]-x,v[2]-z)<r&&v[1]>=h)vistos.add(q+n)
     if(v[1]>.25&&v[1]<4)for(const w of vias)for(let k=1;k<w[3].length;k++){
      const e=tramo(v[0],v[2],w[3][k-1],w[3][k]);assert.ok(e>w[0]/100,q(id,v,w[2],e))
     }
    }
   },rod(m,c,a,e,r){total++;assert.ok([...a,...e].every(Number.isFinite)&&r>0)}}
   const q=(...a)=>'Sobre la calzada '+a.join(' ')
   for(const _ of teatros.dibujar(b,{id},n,d,altura,T)){paso=Math.max(paso,total-ant);ant=total}
   assert.ok(paso<2600,id+' n'+n+' paso '+paso);cn.push(total)
  }
  assert.ok(cn[2]>cn[1]&&cn[1]>cn[0],id+' '+cn)
  assert.ok(cn[0]<=topes[id][0]&&cn[2]<=topes[id][1],id+' pesa '+cn)
  cuentas[id]=cn.join('/')
 }
 for(const s of señales)for(const n of [0,2])if(n||s[4]>5&&!/^Figura/.test(s[5]))assert.ok(vistos.has(s[5]+n),'Falta '+s[5]+' n'+n)
 // El atrio del Colón: a ras de las tres puertas centrales, con peldaños que se pueden subir, sin invadir más allá.
 const en=(u,s)=>[1915+.9963*u-.086*s,9034.1+.086*u+.9963*s]
 const alto=(u,s)=>{const p=en(u,s);return altura(...p)+(teatros.pisoMuelle(...p)??0)}
 assert.ok(Math.abs(alto(13.5,.8)-alto(22,.8))<.02,'Atrio ladeado')
 let previo=null
 for(let s=6;s>.4;s-=.08){const y=alto(13.5,s);if(previo!=null)assert.ok(y-previo<.34,'Escalón de '+(y-previo).toFixed(2));previo=y}
 // La gradería sube fila por fila, sin huecos ni escalones de más de 60 cm, y se pisa donde se ve.
 previo=null
 for(let r=20.6;r<58;r+=.1){
  const g=.12,x=2588+.889*r*Math.sin(g)+.4579*r*Math.cos(g),z=8233.7-.4579*r*Math.sin(g)+.889*r*Math.cos(g),y=altura(x,z)+(teatros.pisoMuelle(x,z)??-9)
  if(previo!=null)assert.ok(y-previo<.6&&y-previo>-.1,'Grada a '+r.toFixed(1)+' m: '+(y-previo).toFixed(2));previo=y
 }
 assert.equal(teatros.pisoMuelle(1700,9000),null)
 console.log(JSON.stringify(cuentas))
}finally{globalThis.fetch=fetchReal}
