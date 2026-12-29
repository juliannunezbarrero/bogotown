// Colegio con parque de la Calle 166 y las dos casas vecinas: cerca sin huecos, andén libre, lotes sustituidos y cancha despejada.
import assert from 'node:assert/strict'
import {comprobar,altura,T} from './calle166/comprobar.mjs'
import {arbolesLibres} from '../dist/arbolesLibres.js'
import {pieles} from '../dist/casasPieles.js'
const r=await comprobar('colegio166',{tope:[900,6000,26000]}),{mod,datos,muros,enVia,choca}=r
const CASAS='-15_-26',NORTE='-15_-27',LOTES=[2212554244,2212554245,2212554246,2212554247,2212554269,2212554270]
const mezcla=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),dentro=(x,z,l)=>{let d=false;for(let i=0,j=l.length-1;i<l.length;j=i++){const [a,b]=l[i],[c,e]=l[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}

// 1. Cerca: seis tramos seguidos que cubren las tres calles, y choque cada 10 cm, portones incluidos.
assert.equal(mod.cerca.length,6);let metros=0
for(const [i,{A,B,L,piezas}] of mod.cerca.entries()){
 if(i)assert.ok(Math.hypot(A[0]-mod.cerca[i-1].B[0],A[1]-mod.cerca[i-1].B[1])<.01,'Tramo suelto '+i)
 for(let s=0;s<=L;s+=.1)assert.ok(choca(mezcla(A,B,s/L)),'Hueco en la cerca '+i+' a '+s.toFixed(1)+' m')
 for(let j=1;j<piezas.length;j++)assert.ok(Math.hypot(piezas[j].p[0]-piezas[j-1].q[0],piezas[j].p[1]-piezas[j-1].q[1])<.01,'Paño suelto')
 metros+=L
}
assert.ok(metros>130&&muros.every(m=>m[6]===false||m[2]===.5),'Cerca corta o que se puede saltar')

// 2. Los seis lotes, a media distancia y de cerca; ni los vecinos ni lo lejano.
for(const id of LOTES){assert.ok(mod.sustituye(id,CASAS,1)&&mod.sustituye(id,CASAS,2)&&!mod.sustituye(id,CASAS,0));assert.ok(Array.isArray(mod.huellasCentro(id)))}
for(const id of [2212554248,2212554250,2212554267])assert.ok(!mod.sustituye(id,CASAS,2)&&mod.huellasCentro(id)===undefined)

// 3. Andén: 1,2 m libres entre el sardinel y cualquier choque, huella, carro o pieza a la altura de una persona.
const libre=(x,z,que)=>assert.ok(!enVia(x,z,1.2),que+' angosta el andén de '+enVia(x,z,1.2)+' en '+[x.toFixed(2),z.toFixed(2)])
for(const [x,z,w,l,f] of muros)for(const a of [-1,0,1])for(const b of [-1,1])libre(x+Math.cos(f)*w/2*a-Math.sin(f)*l/2*b,z+Math.sin(f)*w/2*a+Math.cos(f)*l/2*b,'Choque')
for(const id of LOTES)for(const h of mod.huellasCentro(id)){assert.ok(h.length>3);for(const [x,z] of h)libre(x,z,'Huella')}
const carro=mod.parqueaderos[0].cupos[0],cola=[-1,1].map(g=>[carro.x-carro.u*2.13-carro.v*.85*g,carro.z-carro.v*2.13+carro.u*.85*g])
for(const p of cola)assert.ok(!enVia(...p,1),'El carro tapa el andén')
const aSegmento=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v)));return Math.hypot(x-a[0]-u*t,z-a[1]-v*t)}
for(const d of [-1.58,0,1.58]){const p=[carro.x+carro.u*d,carro.z+carro.v*d];assert.ok(!choca(p,1),'El carro no cabe');for(const id of [2212554246,2212554247])for(const h of mod.huellasCentro(id))assert.ok(h.every((q,i)=>aSegmento(...p,q,h[(i+1)%h.length])>1),'El carro toca la casa')}

// 4. La cancha del mapa sale y la nueva queda sin árboles; todo lo sembrado sobrevive al filtro del juego.
const manzana=[[-3870,-6860],[-3826,-6872],[-3840,-6911],[-3866,-6902]],cancha=[[-3860.65,-6896.75],[-3846.8,-6902.1],[-3837.6,-6878.6],[-3851.5,-6873.2]]
for(const id of [CASAS,NORTE]){
 for(const [t,l] of datos[id][2])if(t===4)assert.ok(!dentro(...[0,1].map(k=>l.reduce((s,p)=>s+p[k],0)/l.length),manzana),'Sigue la losa gris')
 const a=datos[id][3];assert.ok(a.every(([x,z])=>!dentro(x,z,cancha)),'Árbol en la cancha')
 const mios=a.filter(([x,z])=>dentro(x,z,manzana));assert.equal(arbolesLibres(id,[...datos[id].slice(0,3),mios]).length,mios.length,'Árbol perdido')
}
assert.ok(datos[CASAS][3].some(([x,z,h])=>Math.hypot(x+3856.9,z+6860.9)<.1&&h>9),'Falta el árbol grande')

// 5. Piezas a la altura de una persona fuera del andén, y las casas conservan alto, frente y carport a media distancia.
const piel=(q,uv)=>q.startsWith('pielPopular')?Object.keys(pieles).find(k=>'pielPopular'+(pieles[k][2]??'')===q&&pieles[k][0]===Math.floor(uv[0]/128)):q
const casas=[[-3886.5,-6847.5],[-3869,-6854.2],[-3872.6,-6864.5],[-3890.2,-6858]],talla=[]
for(const n of [1,2]){
 const m={alto:-9,mat:new Set(),caras:0},p=(x,y,z,q)=>{if(y>.45&&y<2.4)libre(x,z,'Pieza '+q);if(dentro(x,z,casas)){m.alto=Math.max(m.alto,y);m.mat.add(q);m.caras++}}
 for(const id of r.celdas)for(const _ of mod.dibujar({face:(q,l,c,uv)=>l.forEach(v=>p(...v,piel(q,uv))),box:(q,c,x,y,z)=>p(x,y,z,q),rod:(q,c,a,b)=>{p(...a,q);p(...b,q)}},{id},n,datos[id],altura,T,{})??[]);
 talla.push(m)
}
assert.ok(Math.abs(talla[0].alto-talla[1].alto)<.8,'Silueta: '+talla.map(t=>t.alto));for(const q of ['co_arena','co_salmon','panete','eternit','zinc','juntaBlanca'])assert.ok(talla.every(t=>t.mat.has(q)),'Falta '+q+' a media distancia')
console.log('Colegio de la 166: '+metros.toFixed(0)+' m de cerca sin huecos, seis lotes sustituidos, andén libre; caras '+JSON.stringify(r.caras)+', turno '+r.turno+'.')
