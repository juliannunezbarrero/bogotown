// Casas de la Calle 166 entre las carreras 54 y 54C: qué lotes cambian, puertas y ventanas, voladizos, andén libre y rejas cerradas.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {comprobar,altura,T} from './calle166/comprobar.mjs'
import {via166,frente,celdaDe,dentro} from '../dist/calle166Piezas.js'
const TOPE=[1500,8000,30000],MIAS=['-14_-26','-14_-27','-15_-26','-15_-27'],{abs,max,min}=Math
const {mod,celdas,datos,caras,turno,enVia,choca}=await comprobar('casas166Oriente',{tope:TOPE}),{fichas}=mod

// La casa moderna del costado sur cae en -14_-26: si sedes.js todavía no trae esa celda, se carga aquí para revisarla igual.
const faltan=MIAS.filter(id=>!celdas.includes(id))
for(const id of faltan){
 const d=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
 for(const l of [d[1].map(p=>p[3]),d[2].map(q=>q[1])].flat())for(const p of l){p[0]/=10;p[1]/=10}
 for(const a of d[3]){a[0]/=10;a[1]/=10}
 mod.arboladoOnce(id,d);datos[id]=d
}

// --- Sólo los lotes de la cuadra, en los niveles 1 y 2 ---
const lotes=MIAS.flatMap(id=>datos[id][1].map(p=>({celda:id,id:p[0],ring:p[3],fr:frente(p[3],via166)})))
const cuadra=lotes.filter(({fr})=>fr&&fr.s>5&&fr.s<150&&(abs(fr.o)<8.5||fr.s>35.6&&fr.s<43.6&&fr.o>0&&fr.o<16)).map(l=>l.id)
assert.deepEqual([...new Set(cuadra)].sort(),[...fichas.keys()].sort(),'Las fichas no son los lotes de la cuadra')
assert.equal(fichas.size,35)
for(const n of [1,2])for(const l of lotes)assert.equal(!!mod.sustituye(l.id,l.celda,n),fichas.has(l.id),'Sustitución de '+l.id+' en nivel '+n)

// --- Puerta y ventanas en cada casa ---
const BODEGA=2213008961 // un piso tras el muro de los grafitis: en la foto sólo tiene la puerta del 54-06
const puerta=v=>v.some(q=>'gl'.includes(q[0])&&q[4]>=2),ventana=v=>v.some(q=>q[0]==='v')
for(const [id,c] of fichas){
 assert.ok(c.pisos[0].v.some(q=>q[0]==='g')||c.frente?.porton,id+' sin puerta ni portón')
 if(id!==BODEGA)assert.ok(c.pisos.some(p=>ventana(p.v)),id+' sin ventanas')
 if(c.costado){assert.equal(c.costado.v.length,c.pisos.length,id+' costado incompleto');assert.ok(puerta(c.costado.v[0])&&c.costado.v.every(ventana),id+' costado sin puerta o ventanas')}
 let y=0;for(const p of c.pisos){if(p.o)assert.ok(y>2.3,`${id} vuela a ${y} m`);y+=p.h}
}
assert.deepEqual([2213008958,2212554361,2212554376].filter(id=>!fichas.get(id)?.costado),[],'Esquina sin fachada a la otra calle')

// --- Cada casa sola: se dibuja, y por debajo de 2,3 m no se sale de su frente ---
let bajo=9,libre=9
for(const n of [1,2])for(const l of lotes)if(fichas.has(l.id)){
 let N=0,sale=0;const {fr}=l,g=Math.sign(fr.o)
 // En el norte manda la línea de rejas; en el sur, el lindero (que no es paralelo a la calle).
 const linea=s=>{const a=via166.de(...fr.A),b=via166.de(...fr.B);return g>0?5.4:abs(a.o+(b.o-a.o)*max(0,min(1,(s-a.s)/(b.s-a.s))))}
 // Las caras llegan con la cota sobre el terreno; el andén está a 0,3.
 const punto=([x,Y,z])=>{const y=Y-.3;assert.ok([x,y,z].every(Number.isFinite));const {s,o}=via166.de(x,z),fuera=linea(s)-o*g;
  if(o*g<0||fuera<.02)return // el muro de la esquina de la 54 sale siempre, al otro lado
  if(y<.15)return // losas del piso
  if(fuera>.4)bajo=min(bajo,y);if(y<2.3){sale=max(sale,fuera);if(g>0)libre=min(libre,abs(o)-3.81)}}
 const b={face(m,p){N+=p.length-2;for(const q of p)punto(q)},box(m,c,x,y,z){N+=12;punto([x,y,z])},rod(m,c,p,q,r,R,k=7){N+=2*k;punto(p);punto(q)}}
 for(const _ of mod.dibujar(b,{id:l.celda},n,{...datos[l.celda],1:datos[l.celda][1].filter(p=>p[0]===l.id)},altura,T,{corriente:{}}));
 assert.ok(N>40,l.id+' casi vacío en nivel '+n);assert.ok(sale<=.4,`${l.id} se sale ${sale.toFixed(2)} m al andén por debajo de 2,3 m`)
}
assert.ok(bajo>2.3,'Voladizo a '+bajo.toFixed(2)+' m del andén');assert.ok(libre>=1.2,'Andén norte de '+libre.toFixed(2)+' m')

// --- La celda que falta en sedes.js, con los mismos topes ---
let mayor=turno
for(const id of faltan){caras[id]=[]
 for(const n of [0,1,2]){let N=0,previo=0;const b={face(m,p){N+=p.length-2},box(){N+=12},rod(m,c,p,q,r,R,k=7){N+=2*k}}
  for(const _ of mod.dibujar(b,{id},n,datos[id],altura,T,{corriente:{}})){mayor=max(mayor,N-previo);previo=N}
  mayor=max(mayor,N-previo);caras[id][n]=N;assert.ok(N<=TOPE[n],id+' nivel '+n+': '+N)}
 assert.ok(caras[id][0]<=caras[id][1]&&caras[id][1]<=caras[id][2])
}
assert.ok(mayor<=1500,'Turno pesado: '+mayor)

// --- Las rejas del norte cierran de esquina a esquina, menos el patio abierto; y nada pisa la calzada ---
const solidos=lotes.filter(l=>abs(l.fr?.o??99)<30).map(l=>l.ring)
for(let s=7.5;s<146;s+=.25){
 const p=via166.F(s,5.5);assert.ok(!enVia(...p),'Reja en la calzada, s='+s)
 if(s>35.4&&s<43.8)continue
 assert.ok(choca(p,.12)||[-.06,.06].some(e=>solidos.some(r=>dentro(...via166.F(s+e,5.5),r))),'Hueco en la reja, s='+s)
}
assert.ok(MIAS.every(id=>datos[id][3].every(([x,z])=>{const {s,o,d}=via166.de(x,z);return !(d<8&&s>5&&s<150&&abs(o)<8)})),'Árbol sobre el andén de la cuadra')
console.log(`Casas 166 oriente: ${fichas.size} casas, caras ${JSON.stringify(caras)}, turno ${mayor}, voladizo más bajo ${bajo.toFixed(2)} m, andén norte ${libre.toFixed(2)} m${faltan.length?'. FALTA en sedes.js: '+faltan:''}`)
