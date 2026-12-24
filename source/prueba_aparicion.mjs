// node source/prueba_aparicion.mjs
import assert from 'node:assert/strict'
import {ZONAS,dentro,puntoEn,zonaAlAzar,aparicion} from '../dist/aparicion.js'

let semilla=7
const azar=()=>(semilla=Math.imul(semilla,1664525)+1013904223>>>0)/2**32
// Las tres zonas salen con frecuencia parecida y los puntos caen dentro.
const veces=new Map(ZONAS.map(z=>[z,0]))
for(let i=0;i<3000;i++){const z=zonaAlAzar(azar);veces.set(z,veces.get(z)+1);assert.ok(dentro(...puntoEn(z,azar),z.contorno))}
for(const n of veces.values())assert.ok(n>850&&n<1150)
assert.equal(zonaAlAzar(()=>.999999),ZONAS.at(-1))

// Una manzana de 80 × 60 rodeada por calzadas de 7,2 m.
const zona={contorno:[[2,2],[78,2],[78,58],[2,58]]},A=3.6
const fuera=(x,z)=>{
 const dx=Math.max(-x,0,x-80),dz=Math.max(-z,0,z-60),d=Math.hypot(dx,dz)
 return d?(d<7.2?-Math.min(d,7.2-d):d-7.2):Math.min(x,80-x,z,60-z)
}
const eje=(x,z)=>{
 const l=[[Math.abs(z+A),Math.PI/2],[Math.abs(z-60-A),Math.PI/2],[Math.abs(x+A),0],[Math.abs(x-80-A),0]].sort((a,b)=>a[0]-b[0])[0]
 return {rumbo:l[1],unica:false,ancho:A}
}
const arbol=(x,z,r)=>Math.hypot(x-20,z-6)<1+r
const base={calle:fuera,eje,cabe:()=>true,bloqueado:arbol},{buscar,cupe}=aparicion(base)
const costados=new Set()
for(let i=0;i<400;i++){
 const q=buscar(zona,azar),c=q.cupe,d=Math.hypot(q.x-c.x,q.z-c.z)
 assert.ok(dentro(q.x,q.z,zona.contorno)&&!arbol(q.x,q.z,.45))
 assert.ok(d>=3.6&&d<=12.01,'El cupé queda a pocos pasos: '+d)
 // Pegado al andén y sobre la calzada.
 assert.ok(Math.abs(fuera(c.x,c.z)+.8)<.06)
 // En dos sentidos, el andén queda a su derecha.
 assert.ok(Math.cos(c.a)*(q.x-c.x)+Math.sin(c.a)*(q.z-c.z)>0)
 // El jugador lo tiene al frente, sin taparlo con el cuerpo.
 const u=c.x-q.x,v=c.z-q.z,frente=(Math.sin(q.a)*u-Math.cos(q.a)*v)/d
 assert.ok(frente>.93&&frente<.97)
 costados.add(c.z<0?'n':c.z>60?'s':c.x<0?'o':'e')
}
assert.equal(costados.size,4)
// Ni en vías de un carril, ni donde no cabe, ni junto a una esquina.
assert.equal(aparicion({...base,eje:(x,z)=>({...eje(x,z),unica:true,ancho:2.5})}).buscar(zona,azar),null)
assert.equal(aparicion({...base,cabe:()=>false}).buscar(zona,azar),null)
const conCruce=(x,z)=>x>36&&x<44&&z>-1&&z<8?-1:fuera(x,z),cruce=aparicion({...base,calle:conCruce})
for(let i=0;i<100;i++){const q=cruce.buscar(zona,azar);if(q.cupe.z<0)assert.ok(Math.abs(q.cupe.x-40)>12)}
assert.equal(cupe(40,30),null,'Sin una calle cerca no hay dónde dejarlo')
console.log('Aparición: tres zonas, cupé a pasos, al frente y sin trancar la calle.')
