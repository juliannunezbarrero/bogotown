// Avenida La Esperanza, de la Carrera 40 a la Boyacá.  node source/prueba_esperanza.mjs [carpeta de celdas]
// Con las celdas de antes falla: la ciclorruta del separador era un sendero y había árboles en la calzada.
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {esperanza} from '../dist/esperanzaDatos.js'
import * as av from '../dist/esperanza.js'
import {pasarelas} from '../dist/crucesEsperanza.js'
const base=process.argv[2]?pathToFileURL(resolve(process.argv[2])+'/'):new URL('../dist/ciudad/urbana/',import.meta.url)
const {hypot,max,min,abs}=Math
const dseg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-t*u,z-a[1]-t*v)}
const vias=[],bordes=[],ciclos=[],cebras=[],arboles=[]
const seg=(p,f)=>{for(let k=1;k<p.length;k++)f([p[k-1][0]/10,p[k-1][1]/10],[p[k][0]/10,p[k][1]/10])}
for(let i=-22;i<=-6;i++)for(let j=17;j<=26;j++){
 const id=i+'_'+j,f=new URL(id+'.bin',base)
 if(!existsSync(f))continue
 const d=JSON.parse(gunzipSync(readFileSync(f)))
 for(const v of d[0])if(!v[6])seg(v[3],(a,b)=>vias.push([a,b,v[0]/100,/^Avenida Calle 24A?$/.test(v[2])]))
 d[0].sinAnden=undefined
 for(const p of av.celdasEsperanza.includes(id)?av.sinBordillo(d[4]):d[4])seg(p,(a,b)=>bordes.push([a,b]))
 for(const [t,p] of d[2])if(t===7)seg(p,(a,b)=>ciclos.push([a,b]))
 for(const [x,z,a,w] of d[7]??[])cebras.push([x/10,z/10,w/100])
 for(const [x,z] of d[3])arboles.push([x/10,z/10])
}
const enVia=(x,z,g)=>vias.some(([a,b,w])=>dseg(x,z,a,b)<w+g)
const puente=x=>x>-4040&&x<-3725
const franjas=Object.values(esperanza).flatMap(c=>c.l.flatMap(f=>[...av.panos(f)].map(p=>[f[0],p]))),med=Object.values(esperanza).flatMap(c=>c.m.map(av.separador))
const centro=p=>[0,1].map(k=>p.reduce((s,q)=>s+q[k],0)/4)

// 1. Nada del suelo nuevo ni del separador cae sobre una calzada.
for(const [t,p] of franjas)assert.ok(!enVia(...centro(p),-.35)||t===3,'andén en calzada '+centro(p))
for(const s of med)assert.ok(!enVia(...centro(s.q),-.35),'separador en calzada '+centro(s.q))

// 2. Andén continuo a los dos lados: junto a cada calzada hay losa, franja o separador, salvo en los cruces.
let muestras=0,vacias=0
const cerca=(x,z,l,r)=>l.some(([a,b])=>dseg(x,z,a,b)<r)
for(const [a,b,w,propia] of vias)if(propia&&a[0]<-1600&&a[0]>-5340){
 const l=hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l
 for(let s=5;s<l-5;s+=10)for(const k of [1,-1]){
  const x=a[0]+u*s-v*k*(w+1.3),z=a[1]+v*s+u*k*(w+1.3)
  if(puente(x)||enVia(x,z,.4))continue
  muestras++
  if(!cerca(x,z,bordes,3)&&!av.enSeparador(x,z)&&!franjas.some(([,p])=>hypot(p[0][0]-x,p[0][1]-z)<9))vacias++
 }
}
assert.ok(muestras>500&&vacias/muestras<.02,`andén con huecos: ${vacias} de ${muestras}`)

// 3. Separador sin huecos: cada paño termina donde empieza otro, o tiene su remate.
for(const s of med)if(!(s.remates&8))assert.ok(med.some(o=>hypot(o.q[0][0]-s.q[1][0],o.q[0][1]-s.q[1][1])<.05&&hypot(o.q[3][0]-s.q[2][0],o.q[3][1]-s.q[2][1])<.05),'hueco en el separador '+s.q[1])
const largo=t=>med.filter(s=>t.includes(s.tipo)).reduce((n,s)=>n+hypot(s.q[1][0]-s.q[0][0],s.q[1][1]-s.q[0][1]),0)
assert.ok(largo([0,1])>1100&&largo([2])>1400&&largo([3])>380,'separadores cortos')

// 4. Árboles y postes fuera de la calzada.
const juntoA=(x,z)=>vias.some(([a,b,,p])=>p&&dseg(x,z,a,b)<16)
const mal=arboles.filter(([x,z])=>x<-1600&&x>-5340&&!puente(x)&&juntoA(x,z)&&vias.some(([a,b,w,p])=>p&&dseg(x,z,a,b)<w+.3))
assert.equal(mal.length,0,'árboles en la calzada: '+mal.slice(0,4).join(' · '))
for(const c of Object.values(esperanza))for(const [x,z] of c.f)assert.ok(!enVia(x/100,z/100,.5),'poste en la calzada')
assert.ok(arboles.filter(([x,z])=>av.enSeparador(x,z)).length>330,'separador sin su arbolado')

// 5. Ciclorruta continua por el paseo del separador, de la Carrera 60 a la 66.
for(let x=-3335;x>-3710;x-=5)assert.ok(ciclos.some(([a,b])=>{const [p,q]=a[0]<b[0]?[a,b]:[b,a];return p[0]<=x&&q[0]>=x&&abs(p[1]+(q[1]-p[1])*(x-p[0])/(q[0]-p[0]||1)-(5700+(x+3324)*.42))<9}),'ciclorruta cortada en '+x)

// 6. Tráfico en los dos sentidos en cada cuadra.
for(const x of [-1700,-1900,-2150,-2350,-2650,-2900,-3100,-3450,-3650,-4200,-4450,-4900,-5250]){
 const s=vias.filter(([a,b,,p])=>p&&min(a[0],b[0])<=x&&max(a[0],b[0])>=x).map(([a,b])=>Math.sign(b[0]-a[0]))
 assert.ok(s.includes(1)&&s.includes(-1),'falta un sentido en x '+x)
}

// Las bahías y los bolardos no se repiten en la calzada de al lado (24 y 24A comparten x).
for(const [t,p] of franjas)if(t===3){const [x,z]=centro(p);assert.ok(!(x<-4600&&x>-4720&&z>5100)&&!(x<-4360&&x>-4500&&z>5250),'bahía en la calzada equivocada '+[x,z])}

// Puentes peatonales: los cinco, con columnas y patas fuera de la calzada y rampas de menos del 15 %.
assert.equal(pasarelas.length,5)
for(const [nombre,,,piezas,patas=[]] of pasarelas){
 for(const [x,z] of patas)assert.ok(!enVia(x,z,.4),'pata en calzada: '+nombre)
 for(const [,,q,ap] of piezas){
  for(const k of ap)assert.ok(!enVia(q[k][0],q[k][1],.6),'columna en calzada: '+nombre)
  for(let i=1;i<q.length;i++)assert.ok(abs(q[i][2]-q[i-1][2])*5.72<.15*hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]),'rampa empinada: '+nombre)
 }
}

// 7. Geometría finita, sin materiales nuevos y con presupuesto.
const cuenta=[0,0,0],mats=new Set()
const b=n=>({chunks:{},face(m,p,c,uv){mats.add(m);cuenta[n]+=p.length-2;assert.ok(p.flat().every(Number.isFinite)&&(!uv||uv.length===2*p.length))},
 box(m,c,...v){mats.add(m);cuenta[n]+=12;assert.ok(v.every(Number.isFinite))},rod(m,c,p,q,r,R,l=6){mats.add(m);cuenta[n]+=2*l;assert.ok([...p,...q].every(Number.isFinite))}})
let tope=0
for(const id of av.celdasEsperanza)for(const n of [0,1,2]){const a=cuenta[n];for(const _ of av.dibujar(b(n),{id},n));if(n===2)tope=max(tope,cuenta[2]-a)}
for(const m of mats)assert.ok(['paving','grass','road','pavers','paint','solid','cement','follaje'].includes(m),'material nuevo '+m)
assert.ok(tope<16000,'celda pesada: '+tope)
for(const id of av.celdasEsperanza)av.murosInstitucionales(id,(...r)=>assert.ok(r.length===5&&r.every(Number.isFinite)))
console.log('La Esperanza: andenes, separadores, árboles, ciclorruta y sentidos correctos. Triángulos lejos/medio/cerca',cuenta.join(' / '),'· celda mayor',tope,'· andén',muestras-vacias+'/'+muestras)
