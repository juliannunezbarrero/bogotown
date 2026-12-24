import assert from 'node:assert/strict'
import {aceraSur,aceraSurReemplaza} from '../dist/aceraSur.js'

const caras=[],placas=[],cajas=[],postes=[],colisiones=[]
aceraSur({
 b:{face:(m,p,c)=>caras.push({m,p,c})},
 pad:(...a)=>placas.push(a),solid:(...a)=>cajas.push(a),
 rod:(...a)=>postes.push(a),circle:(...a)=>colisiones.push(a)
})

for(const k of [-1,1]){
 for(const x of [-82,-39.5,-37,-34.5,-7,5.5,85.5])assert(aceraSurReemplaza(k,x),[k,x])
 for(const x of [-97,-94.5,-84.5,-4.5,.5,3,88,100.5])assert(!aceraSurReemplaza(k,x),[k,x])
}
assert(!aceraSurReemplaza(0,45.5))

function determina(A,B,C){
 return (B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2])
}
const triangulos=[]
for(const {m,p} of caras){
 for(const [a,b,c] of p.length===3?[[0,1,2]]:[[0,1,2],[0,2,3]]){
  const A=p[a],B=p[b],C=p[c],n=determina(A,B,C)
  if(m==='paving')assert(n>0,JSON.stringify({A,B,C,n}))
  if(n>1e-6)triangulos.push([A,B,C,n])
 }
 assert(p.every(q=>q.every(Number.isFinite)))
}
function altura(x,z){
 const p=[x,0,z]
 let y=-Infinity
 for(const [a,b,c,n] of triangulos){
  const u=determina(p,b,c)/n,v=determina(p,c,a)/n,w=determina(p,a,b)/n
  if(Math.min(u,v,w)>=-1e-6)y=Math.max(y,u*a[1]+v*b[1]+w*c[1])
 }
 return y
}
const z93=(k,x,t)=>x*.0105+k*t
function muestreo(k,x,t,y,tol=.002){
 const Y=altura(x,z93(k,x,t))
 assert(Math.abs(Y-y)<tol,JSON.stringify({k,x,t,y,Y}))
}

// Los dos vados se integran en la calzada, con hombros y una banda
// longitudinal continua a cota de andén detrás de la pendiente.
for(const [lado,centro,ancho] of [[-1,43.8,3.32],[1,58.45,4.7]]){
 const a=centro-ancho/2,d=centro+ancho/2
 for(const x of [a+.13,centro,d-.13]){
  muestreo(lado,x,3.96,.192)
  muestreo(lado,x,4.89,.256,.004)
  muestreo(lado,x,6.43,.316)
 }
 muestreo(lado,a-.30,3.96,.261)
 muestreo(lado,d+.30,3.96,.261)
 muestreo(lado,a-.82,3.96,.33)
 muestreo(lado,d+.82,3.96,.33)
}

// El acceso de la 16 Bis conserva su calzada. El frente norte reutiliza
// la losa de espacioOccidente y el sur la plazoleta de esquinaSur.
for(const x of [-39.5,-38.3,-36.7,-35.9,-34.1]){
 for(const z of [4.85,5.9,6.85,7.4])assert.equal(altura(x,z),-Infinity,[x,z])
}
assert.equal(altura(-51.5,-5.7),-Infinity)
assert.equal(altura(-17.3,5.95),-Infinity)
muestreo(-1,39.6,7.22,.316)
muestreo(-1,44.1,9.41,.316)

// El alcorque accesible al norte de x=32 está recortado de la losa.
// La jardinera de x=-21 queda sobre el plano histórico de occidente.
assert.equal(altura(32,-4.8),-Infinity)
assert(placas.some(([m,,x,z,w,d])=>m==='old'&&x===-21&&Math.abs(z+5.6)<1e-8&&w>2.3&&d>1.4))
assert(placas.some(([,c,x,z])=>c===0xe3e2db&&x<-20&&z<-7.5))
assert.equal(postes.length,1)
assert(colisiones.some(([x,z])=>x===47.28&&z>4.5))
assert(colisiones.every(([,z,r])=>Math.abs(z)>4.4&&r<.5))

// Las superficies están en el mismo lote que los andenes existentes. Las
// rejillas, filetes y tapas aportan geometría puntual y acotada.
assert(caras.length<700,caras.length)
assert(placas.length<260,placas.length)
assert(cajas.length<60,cajas.length)
assert(placas.every(([, ,x,z,w,d,y])=>Math.abs(x)<=95&&Math.abs(z)<10&&w>0&&d>0&&y>=.19))
assert(cajas.every(([, , , ,w,h,d])=>w>0&&h>0&&d>0))
console.log(`Acera de la 93: ${caras.length} caras, ${placas.length} placas, ${cajas.length} piezas y ${colisiones.length} puntos de colisión.`)
