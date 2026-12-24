// node source/prueba_edificiosNacion.mjs
// Cada edificio reemplaza su predio y sólo el suyo, se queda en su huella, no pisa calzadas, llega a su altura
// real, tiene sus puertas a nivel de la calle y gasta más triángulos sólo de cerca.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import * as M from '../dist/edificiosNacion.js'
import {reemplazosCandelaria} from '../dist/candelaria.js'
import {reemplazosHitos} from '../dist/centroHitos.js'

const dist=new URL('../dist/',import.meta.url),leer=f=>readFile(new URL(f,dist))
globalThis.fetch=async f=>new Response(await leer(f))
const sedes=String(await leer('sedes.js')),linea=sedes.split('\n').find(l=>l.includes('./edificiosNacion.js'))
assert.ok(linea,'sedes.js no carga el módulo')
// Altura mínima y máxima sobre el terreno del punto más alto, y vuelo permitido fuera del predio.
const fichas={
 2220635648:['Casa de Nariño',14,28,4.9],2220635649:['Hacienda San Agustín',28,40,2.6],2220631572:['Congreso',22,33,.8],
 2220394094:['Palacio Echeverry',14,20,1.3],2220639784:['Santa Bárbara',7,16,1.9],2220385844:['Interior',37,45,3.2],
 2220861007:['Financiera',18,28,2.8],1517454555:['Procuraduría',78,86,.3],2219492881:['Defensoría',24,31,1.9],
 2214835729:['Defensa',16,23,.8],2214839808:['Sociedades',17,25,.4]
}
const distancia=(x,z,q)=>{
 let m=Infinity,dentro=false
 q.forEach((a,i)=>{
  const b=q[(i+1)%q.length],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)))
  m=Math.min(m,Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz))
  if(a[1]>z!==b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])dentro=!dentro
 })
 return dentro?0:m
}
// Tope de triángulos del módulo por celda (lejos, medio, cerca): con ellos la cuadra completa queda por debajo
// de +10 % a media distancia y de cerca frente a la V8.0.65. Si hay que subirlos, medir la cuadra otra vez.
const topes={'7_37':[1200,3150,13200],'7_36':[250,1200,7600],'6_36':[300,1000,2450],'7_38':[230,600,1200],'6_34':[440,560,1900],
 '8_37':[600,1850,2450],'8_33':[270,750,4550],'3_16':[470,490,1200],'-10_21':[250,1200,3950],'-10_22':[235,780,1480]}
const tabla=[]
for(const celda of M.celdasNacion){
 assert.ok(linea.includes(celda),celda+' no está en sedes.js')
 const [i,j]=celda.split('_').map(Number)
 for(const a of [-140,140])for(const c of [-260,40])await cargarPagina(i*256+a,j*256+c)
 const d=JSON.parse(gunzipSync(await leer('ciudad/urbana/'+celda+'.bin').catch(()=>leer('ciudad/norte/'+celda+'.bin'))))
 for(const q of d[1])q[3]=q[3].map(([x,z])=>[x/10,z/10])
 const vias=d[0].map(v=>[v[0]/100,v[3].map(([x,z])=>[x/10,z/10]),v[2]])
 for(const id of M.prediosNacion[celda]){
  assert.ok(d[1].some(q=>q[0]===id),celda+' carece de '+id)
  assert.ok(M.sustituye(id,celda),'no sustituye '+id)
  assert.ok(!reemplazosCandelaria[celda]?.includes(id)&&!reemplazosHitos[celda]?.includes(id),id+' tiene dos modelos')
 }
 assert.ok(!M.sustituye(1,celda))
 const cuenta=[]
 for(const n of [0,1,2]){
  let tri=0,cima=-Infinity;const lejos=[],vuelos=[]
  const ficha=fichas[M.prediosNacion[celda].find(k=>fichas[k])]
  // En la celda de Nariño también va Hacienda: se revisa predio por predio.
  for(const id of M.prediosNacion[celda].filter(k=>fichas[k])){
   const [nombre,minimo,maximo,vuelo]=fichas[id];cima=-Infinity
   const propios=nombre.startsWith('Palacio')?[[[1590,9196],[1627.2,9199.5],[1625.6,9237],[1589.4,9235]]]:d[1].filter(q=>nombre==='Santa Bárbara'?M.sustituye(q[0],celda):q[0]===id).map(q=>q[3])
   const punto=(x,y,z,que)=>{
    assert.ok([x,y,z].every(Number.isFinite),nombre+': vértice no finito')
    cima=Math.max(cima,y)
    const s=Math.min(...propios.map(q=>distancia(x,z,q)));if(s>vuelo)lejos.push(`${que} (${x.toFixed(1)}, ${y.toFixed(1)}, ${z.toFixed(1)}) a ${s.toFixed(1)} m`)
    if(y<4.2&&s>.3)for(const [w,r,via] of vias)for(let k=1;k<r.length;k++){
     const [a,b]=[r[k-1],r[k]],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)))
     if(Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)<w/2)vuelos.push(`${que} (${x.toFixed(1)}, ${z.toFixed(1)}) sobre ${via}`)
    }
   }
   const b={
    face(m,q,c,uv){
     assert.match(m,/^(cement|concretoFoto|solid|glass|brick|clay|pavers|grass|steel)$/);assert.match(c,/^#[0-9a-f]{6}$/i)
     assert.ok(q.length===3||q.length===4,'caras de tres o cuatro puntos');assert.equal(uv.length,q.length*2)
     if(m==='concretoFoto'){const [r,g]=[1,3].map(i=>parseInt(c.slice(i,i+2),16));assert.ok(r>=g*1.04,nombre+': piedra verdosa '+c)}
     tri+=q.length-2;for(const v of q)punto(...v,'cara '+c)
    },
    box(m,c,x,y,z,w,h,l,a=0){
     tri+=12;assert.ok(w>0&&h>0&&l>0,nombre+': caja vacía '+[w,h,l])
     for(const s of [-1,1])for(const t of [-1,1])punto(x+Math.cos(a)*w/2*s-Math.sin(a)*l/2*t,y+h/2,z+Math.sin(a)*w/2*s+Math.cos(a)*l/2*t,'caja '+c)
    },
    rod(m,c,a,z){tri+=16;punto(...a,'asta');punto(...z,'asta')}
   }
   for(const _ of M.dibujar(b,{id:celda},n,[0,d[1].filter(q=>q[0]===id)],altura,T)){}
   assert.ok(cima>minimo&&cima<maximo,`${nombre} mide ${cima.toFixed(1)} m`)
   assert.deepEqual(lejos.slice(0,4),[],nombre+': fuera de su predio')
   assert.deepEqual(vuelos.slice(0,4),[],nombre+': sobre la calzada')
  }
  if(ficha)cuenta.push(tri)
 }
 if(cuenta.length){assert.ok(cuenta[0]<cuenta[1]&&cuenta[1]<=cuenta[2],celda+' '+cuenta);cuenta.forEach((v,n)=>assert.ok(v<=topes[celda][n],`${celda} nivel ${n}: ${v} triángulos, tope ${topes[celda][n]}`));assert.ok(cuenta[0]<1800&&cuenta[2]<24000,celda+': demasiada geometría '+cuenta);tabla.push(celda+' '+cuenta.join('/'))}
}
// La plazoleta de la Defensoría queda libre y la torre choca.
const libres=M.huellasCentro(2219492881)
assert.ok(libres.every(q=>distancia(656,3998,q)>0)&&libres.some(q=>distancia(694,3996,q)===0))
// Los vanos del costado de San Carlos quedan delante del testero del ala vecina, que ahí sale del muro.
{
 const {dibujar}=await import('../dist/centroHitos.js'),d=JSON.parse(gunzipSync(await leer('ciudad/urbana/7_36.bin')))
 await cargarPagina(1792,9150);await cargarPagina(1792,8960);await cargarPagina(1930,9060)
 for(const q of d[1])q[3]=q[3].map(([x,z])=>[x/10,z/10])
 const paredes=[],vanos=[],nada=()=>{}
 const b={box:nada,rod:nada,face(m,q,c){
  const X=q.map(v=>v[0]),Z=q.map(v=>v[2]);if(Math.max(...X)>1873.6||Math.min(...X)<1868||Math.max(...Z)-Math.min(...Z)<.8||Math.min(...Z)<9039||Math.max(...Z)>9090)return
  if(c==='#efe9dc')paredes.push(q);if(c==='#3a4547'||c==='#4a382c')vanos.push(q)
 }}
 for(const _ of dibujar(b,{id:'7_36'},2,d,altura,T)){}
 assert.ok(vanos.length>=10,'ventanas del costado de San Carlos')
 for(const v of vanos)for(const w of paredes){
  const z=(Math.min(...v.map(q=>q[2]))+Math.max(...v.map(q=>q[2])))/2,[a,c]=[...w].sort((r,s)=>r[2]-s[2]).filter((_,i,l)=>i===0||i===l.length-1)
  if(z<a[2]||z>c[2])continue
  const muro=a[0]+(c[0]-a[0])*(z-a[2])/(c[2]-a[2]);assert.ok(v[0][0]<muro,'ventana de San Carlos tapada por el muro en z '+z.toFixed(1))
 }
}
const muros=[];M.murosInstitucionales('7_37',(...r)=>muros.push(r));assert.equal(muros.length,1);assert.ok(muros[0].every(Number.isFinite))
console.log('Edificios de la Nación: huellas, alturas, calzadas y niveles correctos · '+tabla.join(' · '))
