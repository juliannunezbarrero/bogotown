// Fachadas de la Calle 166 entre las carreras 54C y 55A: lotes propios, puertas y ventanas en cada casa, voladizos altos y antejardín con paso.
import assert from 'node:assert/strict'
import {comprobar,T,altura} from './calle166/comprobar.mjs'
import {via166,frente,bordes,dentro,dist} from '../dist/calle166Piezas.js'
const r=await comprobar('casas166Occidente',{tope:[1500,8000,32000]}),{mod,celdas,datos,caras}=r,{fichas,sustituye,dibujar}=mod
// Lotes que dan a la calle entre las dos carreras, menos las casas del parque (casas166Oriente.js) y el colegio.
const ajenos=new Set([2212554246,2212554247,2212554244,2212554245,2212554269,2212554270]),mios=[]
for(const id of celdas)for(const l of datos[id][1]){
 const f=frente(l[3],via166),mio=!!f&&f.d<16&&f.s>155&&f.s<342&&!ajenos.has(l[0])
 for(const n of [1,2])assert.equal(sustituye(l[0],id,n),mio,l[0]+' en nivel '+n)
 assert.equal(sustituye(l[0],id,0),false,'De lejos queda la casa genérica')
 if(mio)mios.push([id,l])
}
assert.equal(mios.length,34);assert.equal(Object.keys(fichas).length,34)
const aRing=(x,z,ring)=>dentro(x,z,ring)?0:Math.min(...bordes(ring).map(([a,b])=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v)));return Math.hypot(x-a[0]-u*t,z-a[1]-v*t)}))
let avisos=0
for(const [id,l] of mios){
 const c=fichas[l[0]],p=[...c.p,...c.reja?[c.reja.p]:[]].flat(),puertas=p.filter(q=>'PRL'.includes(q[0])),ventanas=[...p,...(c.altillos??[]).flatMap(q=>q[6]??[])].filter(q=>q[0]==='V')
 assert.ok([...puertas,...(c.calle?.p.flat()??[]).filter(q=>'PRL'.includes(q[0]))].length,l[0]+' sin puerta');assert.ok(ventanas.length||l[0]===2212554303,l[0]+' sin ventanas') // la bodega gris no tiene
 assert.equal(c.p.length,c.h.length,l[0]+' pisos')
 // Ninguna puerta ni ventana se encima con otra ni se sale de la fachada.
 const L=frente(c.ring??l[3],via166).L
 for(const piso of c.p){const v=piso.filter(q=>'VPRL'.includes(q[0])).map(q=>[q[1],q[2],...q[0]==='V'?[q[3],q[4]]:[0,q[3]]]);for(const [i,q] of v.entries()){assert.ok(q[0]>=0&&q[1]<=L+(c.calle?.6:.02),l[0]+' se sale: '+q);for(const w of v.slice(i+1))assert.ok(q[1]<=w[0]||w[1]<=q[0]||q[3]<=w[2]||w[3]<=q[2],l[0]+' encimados: '+q+' | '+w)}}
 avisos+=p.filter(q=>q[0]==='A'&&['cerdito','cerdito2','evol','difuso','redondo','rojizo'].includes(q[5])).length
 // Lo que sale más de 40 cm del lote queda a más de 2,3 m del andén; sólo la reja de la casa blanca baja al piso.
 let caras1=0,alto=0
 for(const n of [1,2]){caras1=0;const ve=(x,y,z)=>{const d=aRing(x,z,l[3]);alto=Math.max(alto,y);assert.ok(d<(c.reja?.o??0)+1.6||l[0]===2212554252&&d<2.8,l[0]+' lejos del lote: '+d);if(d>.4&&y<2.58)assert.ok(c.reja?.o>0,`${l[0]} estorba el andén: ${[x,y,z]} a ${d}`)}
  const b={face(m,q){caras1+=q.length-2;if(m!=='grass'&&m!=='follaje')q.forEach(v=>ve(...v))},box(){},rod(m,_,a,e){ve(...a);ve(...e);caras1+=8}}
  for(const _ of dibujar(b,{id:id+'x'},n,[[],[l]],altura,T,{corriente:{}}));}
 assert.ok(caras1>60,l[0]+' vacía');assert.ok(alto>c.h.reduce((a,h)=>a+h,0),l[0]+' baja')
}
assert.ok(avisos>=6)
// El muro blanco ciego de la 2212554250 asoma dos pisos o más sobre la casa del lado.
const suma=q=>q.h.reduce((a,h)=>a+h,0);assert.ok(suma(fichas[2212554250])>suma(fichas[2212554248])+5&&fichas[2212554250].der)
// La reja de la casa blanca choca y deja 1,2 m de andén.
assert.ok(r.muros.length===3);for(const [x,z] of r.muros)assert.ok(via166.de(x,z).d>4.8,'Andén angosto: '+via166.de(x,z).d)
console.log(`casas166Occidente: ${mios.length} casas propias; caras por celda ${celdas.map(c=>c+' '+caras[c].join('/')).join(', ')}; turno mayor ${r.turno}`)
