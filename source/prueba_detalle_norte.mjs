// node source/prueba_detalle_norte.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {detalleNorte,portonNorte} from '../dist/detalleNorte.js'

const [predios]=JSON.parse(await readFile(new URL('../dist/barrio.json',import.meta.url),'utf8'))
const esperados=new Map([
 ['11002:0',1],['11003:0',1],['12023:1',1],['13013:0',2],['13014:0',1],['13024:0',1],['13024:1',1]
])
const firmados=['Burger','GARAJE NO PARQUEAR','SHOW DOGS']
const pisoOficina=new Set([12023,12024])
const cerca=(a,b)=>Math.abs(a-b)<1e-7
const area=([a,b,c])=>[
 (b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),
 (b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),
 (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
]
function dentro([x,,z],r){
 let interior=false
 for(let i=0;i<r.length;i++){
  const [a,b]=r[i],[c,d]=r[(i+1)%r.length]
  if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))interior=!interior
 }
 return interior
}
function revisar(mobile){
 const activos=new Map(),rotulos=[],pavimentos=[]
 let triangulos=0,vidrios=0,unidades=0
 for(const [id,lo,hi,ring] of predios)for(let i=0;i<ring.length;i++){
  const [x,z]=ring[i],[x1,z1]=ring[(i+1)%ring.length]
  const L=Math.hypot(x1-x,z1-z)
  if(L<.06)continue
  const u=(x1-x)/L,v=(z1-z)/L,ang=Math.atan2(v,u)
  const midX=(x+x1)/2,midZ=(z+z1)/2
  const Y=f=>f?f*(pisoOficina.has(id)?3.25:3.01)+.9:.11
  const P=(s,y,o)=>[x+u*s+v*o,y,z+v*s-u*o]
  const previo=triangulos
  function puntos(p){
   for(const [a,y,c] of p){
    assert.ok([a,y,c].every(Number.isFinite))
    const s=(a-x)*u+(c-z)*v,o=(a-x)*v-(c-z)*u
    assert.ok(s>=-.07&&s<=L+.07,`La fachada del ${id} invade su lateral por ${s}`)
    assert.ok(Math.abs(c+229.24-a*.004)>=7,`La fachada del ${id} invade el andén de paso`)
    assert.ok(y>=.09&&y<=Y(hi)+1.3)
    if(y>Y(hi)+.02&&o<-.31)assert.ok(dentro([a,y,c],ring),`La cubierta del ${id} sale de su huella`)
   }
  }
  function cara(mat,p){
   puntos(p)
   assert.ok(Math.hypot(...area(p))>1e-7,`Cara degenerada en ${id}`)
   triangulos+=p.length-2
   if(mat==='paving'){
    assert.ok(area(p)[1]>0,'El umbral debe mirar hacia arriba')
    assert.ok(p.every(([,y])=>y>=.327&&y<=.38))
    pavimentos.push(id)
   }
   if(mat==='glass')vidrios++
  }
  const activa=detalleNorte({
   id,lo,hi,L,ang,midX,midZ,Y,P,
   b:{face:cara,rod(mat,c,a,d,r,R,n){puntos([a,d]);assert.ok(r>0&&R>0);triangulos+=2*n}},
   face(mat,c,s,y,w,h,o){
    assert.ok(w>0&&h>0)
    cara(mat,[P(s,y,o),P(s,y+h,o),P(s+w,y+h,o),P(s+w,y,o)])
   },
   box(c,s,y,o,w,h,d){
    assert.ok(w>0&&h>0&&d>0)
    puntos([P(s-w/2,y-h/2,o+d/2),P(s+w/2,y+h/2,o-d/2)])
    triangulos+=12
    if(y>Y(hi)+.51&&o< -3)unidades++
   },
   sign(t,bg,fg,a,y,c,w,h,angulo){
    rotulos.push(t)
    assert.ok(w>1&&w<4&&h>.12&&h<.65)
    assert.ok(cerca(angulo,ang+Math.PI))
    puntos([[a,y,c]])
   }
  },mobile)
  if(activa){
   assert.ok(triangulos>previo)
   const k=id+':'+lo
   activos.set(k,(activos.get(k)||0)+1)
  }else assert.equal(triangulos,previo)
 }
 assert.deepEqual(activos,esperados)
 assert.deepEqual(rotulos.sort(),firmados)
 assert.ok([11002,11003,13013,13014,13024].every(id=>pavimentos.includes(id)))
 assert.equal(unidades,4)
 return {triangulos,vidrios,accesos:pavimentos.length}
}
const escritorio=revisar(false),movil=revisar(true)
assert.equal(escritorio.vidrios,movil.vidrios)
assert.equal(escritorio.accesos,movil.accesos)
assert.ok(movil.triangulos<escritorio.triangulos)
assert.ok(escritorio.triangulos<3750)
// El vado tiene pendiente positiva hacia el portón y deja libre el andén.
const barreras=[],adoquin=[]
portonNorte({
 box(mat,c,x,y,z,w,h,d){
  assert.ok([x,y,z,w,h,d].every(Number.isFinite))
  assert.ok(w>0&&h>0&&d>0)
  assert.ok(z-d/2> -218)
 },
 face(mat,p){
  assert.ok(Math.hypot(...area(p))>1e-7)
  if(mat==='paving'){
   assert.ok(area(p)[1]>0)
   assert.ok(p[0][1]<p[1][1]&&p[0][2]<p[1][2])
   adoquin.push(p)
  }
 }
},(x,z,r)=>barreras.push([x,z,r]))
assert.equal(adoquin.length,4)
assert.ok(barreras.length>=12)
const barreraEn=(x,z)=>barreras.some(([a,b,r])=>Math.hypot(x-a,z-b)<=r)
for(let x=-43.2;x< -38.8;x+=.04)assert.ok(barreraEn(x,-215.06))
for(let z=-222;z< -215.5;z+=.1)assert.ok(!barreraEn(-41,z))
console.log({frentes:[...esperados.values()].reduce((a,b)=>a+b),escritorio,movil,porton:barreras.length})
