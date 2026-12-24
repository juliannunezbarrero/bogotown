// El Virrey: puentes apoyados y cruzables, faroles y árboles fuera del canal, de sendas y de
// calzadas, y conteo del censo por tramo. node source/prueba_virreyParque.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
import {apoyoVirrey,bloqueaVirrey,enCauceVirrey,ejesPeatonalesVirrey,sendaVirrey} from '../dist/virrey.js'
import * as P from '../dist/plazasVirrey.js'
import {murosSurVirrey,surVirrey} from '../dist/surVirrey.js'
import {hileras,altos,torresLinea,murosFaroles} from '../dist/farolesVirrey.js'
const base=new URL('../dist/',import.meta.url)
globalThis.fetch=async r=>new Response(await readFile(new URL(r,base)))
await cargarRelieve()
await Promise.all([-768,0,768].flatMap(x=>[653,-115].map(z=>cargarPagina(x,z))))
const {dentro,tramosParque}=P

// 1. Seis pasos peatonales fuera de las plazas. Se recorren de orilla a orilla por el centro.
const puentes=ejesPeatonalesVirrey.map(([a,b])=>({a,b,x:(a[0]+b[0])/2,z:(a[1]+b[1])/2}))
for(const x of [-303.5,-102.1,4.6,180.4,344.9,912]){
 const q=puentes.find(p=>Math.abs(p.x-x)<1)
 assert.ok(q,'Falta el puente de x='+x)
 const l=Math.hypot(q.b[0]-q.a[0],q.b[1]-q.a[1]),u=(q.b[0]-q.a[0])/l,v=(q.b[1]-q.a[1])/l
 let agua=0,previo=0
 for(let s=-1;s<=l+1;s+=.05){
  const X=q.a[0]+u*s,Z=q.a[1]+v*s
  assert.equal(bloqueaVirrey(X,Z,.29),false,`Paso cerrado en ${X.toFixed(1)}, ${Z.toFixed(1)}`)
  const piso=apoyoVirrey(X,Z)+altura(X,Z)
  if(s>-1)assert.ok(Math.abs(piso-previo)<.09,`Escalón de ${(piso-previo).toFixed(2)} m en ${X.toFixed(1)}, ${Z.toFixed(1)}`)
  previo=piso;agua+=enCauceVirrey(X,Z)
 }
 assert.ok(agua>50,'El puente cruza el cauce')
 for(const [X,Z] of [q.a,q.b])assert.ok(!enCauceVirrey(X,Z,.4),'Estribo en tierra firme')
 // Al lado del tablero sí hay canal: no se camina por el aire.
 assert.equal(bloqueaVirrey(q.x-v*2.4,q.z+u*2.4,.29),true)
}

// 2. Cada plaza llega hasta su antepecho y el muro queda sobre suelo firme.
for(const muro of P.antepechos)for(let i=1;i<muro.length;i++)for(let f=0;f<=1;f+=.1){
 const x=muro[i-1][0]+(muro[i][0]-muro[i-1][0])*f,z=muro[i-1][1]+(muro[i][1]-muro[i-1][1])*f
 assert.ok(!enCauceVirrey(x,z)||x>=P.occidental-.1&&x<=P.oriental+.2,'Antepecho en el aire en '+x+','+z)
}

// 3. Celdas: calzadas, sendas, predios y árboles.
const segmentos=[],predios=[],arboles=[],aguas=[]
for(let i=-3;i<=4;i++)for(let j=1;j<=3;j++){
 const id=i+'_'+j,[vias,lotes,zonas,copas]=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+id+'.bin',base))))
 const linea=(r,w,t)=>{for(let k=1;k<r.length;k++)segmentos.push([...r[k-1].map(v=>v/10),...r[k].map(v=>v/10),w,t])}
 for(const [w,,,r] of vias)linea(r,w/100,'calzada')
 for(const [t,r] of zonas){
  if(t===6||t===7)linea(r,t===6?.87:1.18,'senda')
  if(t===9)aguas.push(r.map(q=>q.map(v=>v/10)))
 }
 for(const l of lotes)predios.push(l[3].map(q=>q.map(v=>v/10)))
 for(const [x,z,h,t,k] of copas)arboles.push([x/10,z/10,h,t,k])
}
const lejos=(x,z,extra,que)=>{
 for(const [a,b,c,d,w,t] of segmentos){
  const u=c-a,v=d-b,l=u*u+v*v
  if(!l||x<Math.min(a,c)-9||x>Math.max(a,c)+9||z<Math.min(b,d)-9||z>Math.max(b,d)+9)continue
  const s=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/l)),e=Math.hypot(x-a-u*s,z-b-v*s)
  assert.ok(e>w+extra,`${que} sobre ${t} en ${x}, ${z}`)
 }
}
for(const r of aguas)if(r.every(([x,z])=>z>441&&z<542&&x>-563&&x<1156))assert.ok(sendaVirrey(9,r),'El agua plana queda reemplazada por la quebrada')
const cuenta=[0,0,0],especies=new Set()
const rutas=P.rutasPlaza.flatMap(r=>r.slice(1).map((q,i)=>[...r[i],...q]))
for(const [x,z,h,t,k] of arboles){
 const i=tramosParque.findIndex(r=>dentro(r,x,z))
 if(i<0)continue
 cuenta[i]++;especies.add(k)
 assert.ok(!enCauceVirrey(x,z,.35),`Árbol en el canal en ${x}, ${z}`)
 lejos(x,z,.35,'Árbol')
 assert.ok(!predios.some(r=>dentro(r,x,z)),`Árbol dentro de un predio en ${x}, ${z}`)
 for(const [a,b,c,d] of rutas){
  const u=c-a,v=d-b,s=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)))
  assert.ok(Math.hypot(x-a-u*s,z-b-v*s)>1.6,`Árbol en la ciclorruta de la plaza en ${x}, ${z}`)
 }
}
// Censo del Jardín Botánico: 797, 533 y 424 ejemplares desde 1,35 m.
for(const [i,minimo] of [760,510,405].entries())assert.ok(cuenta[i]>=minimo&&cuenta[i]<=[797,533,424][i],`Tramo ${i+1}: ${cuenta[i]} árboles`)
assert.ok(especies.size>=20)
assert.ok(!arboles.some(([x,z])=>x>84&&x<100&&z>434&&z<528),'Andén y calzada de la 15 sin árboles')

// 4. Faroles, postes altos y línea eléctrica en tierra firme, con su choque.
const faroles=Object.values(hileras).flat()
assert.ok(faroles.length>=250&&altos.length===8&&torresLinea.length===12)
for(const [x,z] of [...faroles,...altos,...P.farolesPlaza,...torresLinea]){
 assert.ok(!enCauceVirrey(x,z,.2)||x>P.occidental&&x<P.oriental,`Poste en el canal en ${x}, ${z}`)
 assert.ok(!predios.some(r=>dentro(r,x,z)),`Poste dentro de un predio en ${x}, ${z}`)
}
for(const [x,z] of [...faroles,...altos])lejos(x,z,.15,'Poste')
for(const [x,z] of torresLinea)lejos(x,z,.25,'Torre')
for(const [x,z] of P.farolesPlaza)assert.ok(!rutas.some(([a,b,c,d])=>{
 const u=c-a,v=d-b,s=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)));return Math.hypot(x-a-u*s,z-b-v*s)<1.45}),'Farol en la ciclorruta '+x+','+z)
let muros=0
for(let i=-2;i<=5;i++)for(const j of [2,3])murosFaroles(i+'_'+j,()=>muros++)
assert.equal(muros,faroles.length+altos.length+torresLinea.length+P.arcosVirrey.length)
// 5. Quien vende y quien compra en las floristerías: en su sitio, sin pisar baldes, muebles ni el paso.
const {floristas,locales,enLocal}=P,baldes=[],choques=[]
for(const _ of surVirrey({box(){},face(){},rod(m,c,a,b,r,R,n){if(a[1]<1&&b[1]-a[1]>.26&&b[1]-a[1]<.28)baldes.push([a[0],a[2],Math.max(r,R)])}},{},2)){}
murosSurVirrey((x,z,w,l,a)=>choques.push([x,z,w,l,a]))
assert.ok(baldes.length>150,'baldes medidos')
assert.ok(floristas.length>=4&&floristas.length<=6,'Entre 4 y 6 personas en las floristerías')
assert.ok(floristas.filter(q=>q.delantal).length>=3&&floristas.some(q=>!q.delantal)&&floristas.some(q=>q.gesto==='arma'),'Venden, arman y compran')
assert.equal(new Set(floristas.map(q=>q.modelo)).size,floristas.length,'Personas distintas')
for(const q of floristas){
 const aqui='en '+q.x.toFixed(1)+','+q.z.toFixed(1),[,,,,,,L,W]=locales[q.local]
 assert.ok(dentro(P.plazas[0],q.x,q.z)&&!predios.some(r=>dentro(r,q.x,q.z)),'De pie en la plaza '+aqui)
 for(const [x,z,r] of baldes)assert.ok(Math.hypot(x-q.x,z-q.z)>r+.22,'Pisa un balde '+aqui)
 // Bajo el toldo o su borde: libre el corredor entre los dos locales.
 assert.ok(q.s>.4&&q.s<L-.4&&q.d>W+.3&&q.d<W+1.4,'Fuera de su puesto '+aqui)
 for(const [x,z,,concreto] of P.bancas)assert.ok(Math.hypot(x-q.x,z-q.z)>(concreto?1.5:1.4),'Sobre una banca '+aqui)
 for(const [x,z] of [...P.farolesPlaza,P.tablero,...P.materasFloristeria])assert.ok(Math.hypot(x-q.x,z-q.z)>.8,'Contra un poste '+aqui)
 for(const o of floristas)assert.ok(o===q||Math.hypot(o.x-q.x,o.z-q.z)>.8,'Dos personas encima '+aqui)
 // Los tubos del toldo salen a 10 cm de cada columna.
 const w=(L-3)/6,c=((q.s-1.5)%w+w)%w
 assert.ok(q.s>L-1.5||Math.min(c,w-c)>.3,'Contra el tubo del toldo '+aqui)
 assert.equal(choques.filter(([x,z])=>Math.hypot(x-q.x,z-q.z)<.01).length,1,'Choque '+aqui)
}
// La mesa no toca a quien arma el ramo y queda un corredor de más de 3 m entre las filas.
const [mi,ms,md]=P.mesaFlorista,arma=floristas.find(q=>q.gesto==='arma')
assert.ok(arma.local===mi&&Math.abs(arma.s-ms)<.3&&md-.25-arma.d>.2)
for(const a of floristas)for(const b of floristas)if(a.local<b.local)assert.ok(Math.hypot(a.x-b.x,a.z-b.z)>3)
assert.ok(enLocal(mi,ms,md)[0]<84,'La mesa no llega al andén')
console.log('El Virrey: 6 puentes cruzables, árboles por tramo',cuenta,'y',faroles.length+altos.length+P.farolesPlaza.length,'luminarias,',floristas.length,'personas en las floristerías.')
// Las floristerías tenían además un modelo hecho desde fotos: se dibujaban los dos, uno dentro del otro.
const codigoFotos=await readFile(new URL('../dist/edificiosFoto.js',import.meta.url),'utf8')
assert.match(codigoFotos,/aMano=new Set\(\[\.\.\.reemplazosSur[\s\S]*edificios\[p\[0\]\]&&!aMano\.has\(p\[0\]\)/,'Floristerías dibujadas dos veces')
