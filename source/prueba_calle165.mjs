// Calle 165 entre las carreras 54 y 55A: lotes sustituidos, calzada y andenes libres, porterías con paso y carros en sus bahías.
import assert from 'node:assert/strict'
import {comprobar,altura,T} from './calle166/comprobar.mjs'
import {pieles} from '../dist/casasPieles.js'
const {mod,celdas,datos,muros,caras,turno,enVia,choca}=await comprobar('calle165',{tope:[1500,8000,32000]}),{G,sobre165}=mod

// Los lotes prometidos los dibuja este módulo de cerca y a media distancia; de lejos queda el genérico.
const prometidos=[2212554386,2212554385,2212554383,2212554382,2212554380,2212554381,2212554377,2212554378,2212554379,2212554313,2212554314,2212554310,2212554311,2212554312,2213013013,2213013010]
const celdaLote=new Map(celdas.flatMap(id=>datos[id][1].map(l=>[l[0],id])))
for(const id of prometidos){
 assert.ok(celdaLote.has(id),'No está en las celdas del módulo: '+id)
 for(const n of [1,2])assert.ok(mod.sustituye(id,celdaLote.get(id),n),'Sin sustituir en el nivel '+n+': '+id)
 assert.ok(!mod.sustituye(id,celdaLote.get(id),0))
}
assert.equal(mod.propios.size,prometidos.length,'Se sustituye un lote que no se anunció')

// Cada lote sustituido tiene algo dibujado encima, para no dejar huecos; y ninguna piel se usa como material suelto.
const dentro=(x,z,r)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
for(const n of [1,2]){
 const puntos=[],mira=m=>assert.ok(!pieles[m],'Piel usada como material: '+m)
 for(const id of celdas)for(const _ of mod.dibujar({face(m,p){mira(m);for(const q of p)if(q[1]>2)puntos.push(q)},box:mira,rod:mira},{id},n,datos[id],altura,T,{corriente:{}}));
 for(const id of prometidos){
  const ring=datos[celdaLote.get(id)][1].find(l=>l[0]===id)[3],m=ring.reduce((s,p)=>[s[0]+p[0]/ring.length,s[1]+p[1]/ring.length],[0,0]),grande=ring.map(([x,z])=>[m[0]+(x-m[0])*1.03,m[1]+(z-m[1])*1.03])
  assert.ok(puntos.filter(([x,,z])=>dentro(x,z,grande)).length>=8,'Lote sin dibujo en el nivel '+n+': '+id)
 }
}

// Andén: de punta a punta de cada costado se camina con 1,2 m libres entre setos, árboles, postes y porterías.
const troncos=celdas.flatMap(id=>datos[id][3].map(a=>[a[0],a[1],a[3]===8?.15:.3])).filter(([x,z])=>{const [s,o]=sobre165(x,z);return s>80&&s<345&&Math.abs(o)<14})
const libre=(s,o,r)=>{const p=G(s,o);return !choca(p,r)&&!troncos.some(([x,z,t])=>Math.hypot(x-p[0],z-p[1])<t+r)}
for(const l of [1,-1]){
 const paso=.25,filas=[];for(let o=3.65+.6;o<=7.4;o+=paso)filas.push(o)
 let vivos=filas.map(o=>libre(92,l*o,.6))
 for(let s=92;s<=330;s+=paso){
  const hay=filas.map(o=>libre(s,l*o,.6)),sig=hay.map((h,i)=>h&&(vivos[i]||vivos[i-1]||vivos[i+1]))
  for(let i=1;i<sig.length;i++)if(hay[i]&&sig[i-1])sig[i]=true
  for(let i=sig.length-2;i>=0;i--)if(hay[i]&&sig[i+1])sig[i]=true
  assert.ok(sig.some(Boolean),`Andén ${l>0?'norte':'sur'} cerrado en s=${s}`);vivos=sig
 }
}
// Porterías: de la calzada al patio se entra derecho por la hoja abierta, a pie y con holgura.
assert.equal(mod.entradas.length,10)
for(const {s,l,ancho,fondo} of mod.entradas){
 assert.ok(ancho>1.4,'Portería angosta en s='+s)
 for(let o=3.8;o<fondo;o+=.2)assert.ok(libre(s,l*o,.5),`Portería cerrada en s=${s.toFixed(1)}, o=${(l*o).toFixed(1)}`)
}
// Los árboles propios quedan fuera de la calzada y de los lotes; el parque conserva los suyos.
for(const id of celdas)for(const [x,z] of datos[id][3]){const [s,o]=sobre165(x,z);if(s>6&&s<332&&Math.abs(o)<14)assert.ok(!enVia(x,z,.2),'Árbol en la calzada: '+[s,o])}
// Carros quietos: enteros fuera de la calzada y sin tocar muros.
let carros=0
for(const [q] of mod.quietos){
 carros++;const u=Math.sin(q.a),v=-Math.cos(q.a)
 for(const f of [-2.25,-1,0,1,2.25])for(const g of [-.85,.85]){const p=[q.x+u*f-v*g,q.z+v*f+u*g];assert.ok(!enVia(...p),'Carro en la calzada '+p);assert.ok(!choca(p,0),'Carro contra un muro '+sobre165(...p));for(const id of celdas)for(const lote of datos[id][1])assert.ok(!dentro(...p,lote[3]),'Carro dentro del lote '+lote[0]+' '+sobre165(...p))}
}
assert.equal(mod.pisoVia('Calle 166',...G(200,0)),null);assert.equal(mod.pisoVia('Calle 165',...G(200,0))[0],'road')
console.log(`Calle 165: ${prometidos.length} lotes, ${mod.entradas.length} porterías con paso, ${carros} carros quietos, ${muros.length} choques; caras ${JSON.stringify(caras['-15_-26'])} y ${JSON.stringify(caras['-14_-26'])}; turno mayor ${turno}`)
