// node source/prueba_bulevarNiza.mjs
// Geometría del Bulevar Niza sin contexto gráfico: huella catastral real,
// tambor fuera de la línea de fachada, marquesina sobre sus columnas,
// canchas dentro de la huella, colisiones y arbolado.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {bulevarNiza,vecinosNiza,dibujarVecino,arcoTambor,TAMBOR,frenteSuba,marquesinaPlanta,
 canchas,colisionesBulevar,arboladoBulevar,P,ESQUINA} from '../dist/bulevarNiza.js'

const q=[[-3666.6,-2559.4],[-3651.8,-2565.6],[-3650.1,-2561.5],[-3635.4,-2567.7],[-3637,-2571.7],[-3607.2,-2584],[-3603.9,-2583],[-3604.2,-2583.6],[-3570.3,-2597.6],[-3560.2,-2572.9],[-3571.8,-2568.2],[-3568.2,-2559.4],[-3556.8,-2564.2],[-3548.4,-2543.8],[-3560,-2539],[-3552,-2519.2],[-3547,-2521.2],[-3541.5,-2507.6],[-3546.4,-2505.7],[-3543.6,-2498.8],[-3553.1,-2502.6],[-3559,-2488.2],[-3543.4,-2481.5],[-3544.2,-2479.6],[-3526.4,-2464.1],[-3548.1,-2441],[-3558.3,-2445.1],[-3559.1,-2443.2],[-3592.2,-2456.8],[-3594.9,-2450.2],[-3567,-2438.8],[-3613.4,-2419.6],[-3621.9,-2423.2],[-3641.9,-2400.8],[-3683.2,-2442.8],[-3681.3,-2447.5],[-3695.8,-2488.6],[-3663,-2475.2],[-3659.2,-2484.3],[-3700.2,-2501],[-3699.2,-2503.5],[-3718,-2521.9],[-3692.2,-2540.3],[-3685.3,-2537.4],[-3684.6,-2539.2],[-3669.6,-2533.2],[-3663.9,-2547.2],[-3673.4,-2551],[-3673.6,-2551.8],[-3664.8,-2555.2]]
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const eje=(a,b)=>{const l=dist(a,b);return {a,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}}
const lados=r=>r.map((a,i)=>eje(a,r[(i+1)%r.length])).filter(e=>e.l>.05)
const dentro=(r,[x,z])=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [xi,zi]=r[i],[xj,zj]=r[j];if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)c=!c}return c}
const local=(e,p)=>{const x=p[0]-e.a[0],z=p[1]-e.a[1];return [x*e.dx+z*e.dz,x*e.dz-z*e.dx]}

function kit(){
 const registros=[]
 const k={
  piso:(p,y=0)=>4.5+y,pos:([x,z],y)=>[x,y-4.5,z],
  franja(){},bloque(){registros.push(['box'])},
  barra:(a,b,ya,yb,r)=>{assert.ok([...a,...b,ya,yb,r].every(Number.isFinite),'barra');registros.push(['rod'])},
  cuerpo(r,y){assert.ok(Number.isFinite(y));registros.push(['cuerpo'])},
  plano(r,cota,c,m='solid'){assert.ok(r.length>=3&&r.every(p=>Number.isFinite(cota(p))),'plano');registros.push([m,c])},
  b:{
   face(m,p,c,uv){
    assert.ok((p.length===3||p.length===4)&&p.flat().every(Number.isFinite),'cara '+m)
    assert.ok(!uv||uv.length===p.length*2&&uv.every(Number.isFinite),'uv '+m)
    registros.push([m,c,p])
   },
   box(m,c,...r){assert.ok(r.every(Number.isFinite));registros.push([m,c])},
   rod(){registros.push(['rod'])}
  }
 }
 return {k,registros}
}
const conteos=[]
for(const n of [0,1,2]){
 const {k,registros}=kit()
 let pasos=0
 for(const _ of bulevarNiza(k,q,n,{lados},T,undefined))pasos++
 assert.ok(pasos>20,'generador repartido en pasos')
 // Sin canvas, los rótulos quedan como planos del color de fondo del atlas.
 assert.ok(registros.some(([,c])=>c==='#2a6cb6'),'logo presente en el nivel '+n)
 assert.ok(registros.some(([,c])=>c==='#3aaa35'),'Jumbo presente en el nivel '+n)
 assert.ok(registros.some(([m,c])=>m==='glass'&&c==='#637c79'),'vidrio del tambor en el nivel '+n)
 conteos.push(registros.length)
}
assert.ok(conteos[0]<conteos[1]&&conteos[1]<conteos[2],'niveles de detalle '+conteos.join('/'))

// Tambor: sale de la línea catastral sin pasar de su flecha y sin invadir la calzada.
const arco=arcoTambor(24).map(p=>local(frenteSuba,p))
assert.ok(arco.every(([u,v])=>v>-1e-6&&v<=TAMBOR.flecha+1e-6&&u>=TAMBOR.desde-1e-6&&u<=TAMBOR.hasta+1e-6),'tambor')
assert.ok(Math.abs(Math.max(...arco.map(a=>a[1]))-TAMBOR.flecha)<.05,'flecha del tambor')

// Marquesina: punta fuera de la esquina, todas las cabezas de columna bajo ella.
const planta=marquesinaPlanta()
assert.ok(!dentro(q,planta[0])&&dist(planta[0],ESQUINA)>8,'proa de la marquesina')
for(const [u,v] of [[14,5.6],[30,5.6],[35,5.2],[45,5.4]])assert.ok(dentro(planta,P(frenteSuba,u,v)),'columna bajo la marquesina')

// Canchas de cubierta dentro de la huella.
for(const [c] of canchas())assert.ok(c.every(p=>dentro(q,p)),'cancha dentro de la huella')

// Colisiones: finitas, positivas y cubriendo el tambor.
const rects=[]
colisionesBulevar((...r)=>rects.push(r))
assert.ok(rects.length>30&&rects.every(r=>r.length===5&&r.every(Number.isFinite)&&r[2]>0&&r[3]>0),'colisiones')
for(const p of arcoTambor(6).slice(1,-1))assert.ok(rects.some(([x,z,w])=>dist([x,z],p)<w),'colisión del tambor')

// Arbolado: despeja la marquesina y es idempotente.
const d=[[],[],[],[[...P(frenteSuba,20,4),6,2],[...P(frenteSuba,80,6),6,2],[-3600,-2300,6,2]]]
arboladoBulevar(d)
const una=structuredClone(d[3])
arboladoBulevar(d)
assert.deepEqual(d[3],una,'arbolado idempotente')
assert.equal(d[3].length,2,'sin árboles bajo la marquesina')

// Vecinos.
assert.equal(vecinosNiza.size,5)
const {k}=kit();let cuerpos=0
const caja=[[0,0],[10,0],[10,8],[0,8]]
for(const _ of dibujarVecino({...k,cuerpo(){cuerpos++}},caja,2,2,{lados,p:P}));
assert.equal(cuerpos,1)
console.log('Bulevar: niveles',conteos.join('/'),'· tambor, marquesina, canchas, colisiones y arbolado correctos')
