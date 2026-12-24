// Avenida 68 con La Esperanza, con la Calle 26 y con el Canal San Francisco: se recorre todo, por
// arriba y por abajo, en los dos sentidos, en carro, en bus de TransMilenio y a pie, y ninguna losa
// ni pila atraviesa otra.
//
//   node source/prueba_cruces68.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
const dist=new URL('../dist/',import.meta.url),{abs,atan2,ceil,cos,hypot,max,min,sin}=Math
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p).split('?')[0],dist)))
const {tableros,offsetPuente,permitePuente,apoyosViaducto}=await import('../dist/viaductos.js')
const {altura,cargarPagina,cargarRelieve}=await import('../dist/relieve.js')
const {chocaPilar}=await import('../dist/apoyos.js')
const {asignarNiveles}=await import('../dist/desniveles.js')
const {sectorUrbano}=await import('../dist/urbana.js')
const {recorridosTM}=await import('../dist/recorridosTM.js')
const {datosPasarelas}=await import('../dist/pasarelasDatos.js')
await cargarRelieve()
const caja=([x,z],m=0)=>x>-4300-m&&x<-3500+m&&z>4650-m&&z<5930+m
for(let x=-4500;x<=-3300;x+=150)for(let z=4500;z<=6100;z+=150)await cargarPagina(x,z)
const cerca=(eje,x,z)=>eje.reduce((r,[X,Z],i)=>{
 if(!i)return r
 const [a,b]=eje[i-1],u=X-a,v=Z-b,l=u*u+v*v||1,t=max(0,min(1,((x-a)*u+(z-b)*v)/l)),d=hypot(x-a-u*t,z-b-v*t)
 return d<r[0]?[d,i,t]:r
},[Infinity,0,0])

// 1. El suelo es el de IDECA: sin las lomas de SRTM bajo los puentes y con el canal.
for(const [n,x,z,h] of [['26 bajo la 68',-3820,4890,.8],['68 bajo La Esperanza',-3910,5455,-2],['68 junto al puente curvo',-3837,5140,-.2],['borde norte',-3888,4733,1.2],['Canal San Francisco',-4015,5853,-7]])
 assert.ok(abs(altura(x,z)-h)<1.1,`${n}: suelo a ${altura(x,z).toFixed(1)} m y no a ${h}`)

// Todas las calles a ras de la franja del relieve, no sólo las tres avenidas: ninguna se mete en el
// canal ni en otra zanja (1,2 m bajo la cuerda de 28 m a cada lado) y ninguna sube a más del 8 %.
let transversales=0
{
 const [x0,z0,x1,z1]=[-4540,4330,-3260,6210]
 for(let x=x0-60;x<=x1+60;x+=150)for(let z=z0-60;z<=z1+60;z+=150)await cargarPagina(x,z)
 for(let i=-18;i<=-13;i++)for(let j=17;j<=25;j++){
  if(!sectorUrbano(i,j))continue
  const v=JSON.parse(gunzipSync(await readFile(new URL('ciudad/urbana/'+i+'_'+j+'.bin',dist))))[0]
  asignarNiveles(v,i+'_'+j)
  for(const [,,nombre,r,,,nivel] of v){
   if(abs(nivel||0)>1)continue
   const q=[]
   for(let k=1;k<r.length;k++){const [x,z]=r[k-1].map(n=>n/10),[X,Z]=r[k].map(n=>n/10),n=ceil(hypot(X-x,Z-z)/4);for(let m=k>1?1:0;m<=n&&n;m++)q.push([x+(X-x)*m/n,z+(Z-z)*m/n])}
   if(q.length<5||!q.every(([x,z])=>x>x0&&x<x1&&z>z0&&z<z1))continue
   transversales++
   const h=q.map(p=>altura(...p))
   for(let k=0;k<q.length;k++){
    const A=max(0,k-7),B=min(q.length-1,k+7),hondo=h[A]+(h[B]-h[A])*(k-A)/(B-A)-h[k]
    assert.ok(hondo<1.2,`${nombre} se hunde ${hondo.toFixed(1)} m en ${q[k].map(Math.round)}`)
    if(k<2)continue
    const g=abs(h[k]-h[k-2])/max(4,hypot(q[k][0]-q[k-2][0],q[k][1]-q[k-2][1]))
    // En la orilla manda ya el relieve de siempre, con sus propias cuestas.
    if(q[k][0]>-4470&&q[k][0]<-3330&&q[k][1]>4400&&q[k][1]<6140)assert.ok(g<.09,`${nombre} con rampa del ${(g*100).toFixed(1)} % en ${q[k].map(Math.round)}`)
   }
  }
 }
 assert.ok(transversales>300,'calles revisadas: '+transversales)
}

// 2. Están las estructuras.
const de=(g,n='')=>tableros.map((t,i)=>[t,i]).filter(([t])=>t[0]===g&&t[1].startsWith(n))
for(const [g,n,k] of [['Avenida 68 · La Esperanza','Avenida La Esperanza',2],['Avenida 68 · Calle 26','Avenida 68',2],['Avenida 68 · Calle 26','TransMilenio',2],['Avenida 68 · Calle 26','Ciclorruta',2],['Avenida 68 · Canal San Francisco','Avenida 68',2]])
 assert.equal(de(g,n).length,k,`${g}, ${n}: tableros`)
const zona=tableros.filter(t=>t[7].some(p=>caja(p))),losa=t=>t[0]==='Troncal'||t[5]?.95:1.35

// 3. Losa contra losa: donde se cruzan en planta, a la misma altura o con paso libre.
let encuentros=0,cercanas=0
for(const a of zona)for(const [k,p] of a[7].entries()){
 const q=a[7][max(0,k-1)],r=a[7][min(a[7].length-1,k+1)],l=hypot(r[0]-q[0],r[1]-q[1]),h=p[2]
 if(h<.3)continue
 for(const lado of [-1,0,1]){
  const x=p[0]-(r[1]-q[1])/l*a[3]*lado,z=p[1]+(r[0]-q[0])/l*a[3]*lado
  for(const b of zona){
   if(a===b)continue
   const [d,i,t]=cerca(b[7],x,z)
   if(d<b[3]+2)cercanas++
   if(d>b[3])continue
   const H=b[7][i-1][2]+(b[7][i][2]-b[7][i-1][2])*t,X=b[7][i-1][0]+(b[7][i][0]-b[7][i-1][0])*t,Z=b[7][i-1][1]+(b[7][i][1]-b[7][i-1][1])*t
   if(H<.3)continue
   const dy=abs(altura(p[0],p[1])+h-altura(X,Z)-H);encuentros++
   assert.ok(dy<.5||dy>4.5+losa(h>H?a:b),`${a[0]} · ${a[1]} y ${b[0]} · ${b[1]} se tocan en ${x.toFixed(0)},${z.toFixed(0)} (${h.toFixed(1)} y ${H.toFixed(1)} m)`)
  }
 }
}

// 4. Calzadas a ras: ninguna repetida bajo su puente, y con 4,5 m libres.
const vias=[]
for(let i=-17;i<=-14;i++)for(let j=19;j<=23;j++){
 const v=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+(sectorUrbano(i,j)?'urbana/':'')+i+'_'+j+'.bin',dist))))[0]
 asignarNiveles(v,i+'_'+j)
 for(const q of v)vias.push({w:q[0]/100,nombre:q[2],nivel:abs(q[6]||0),p:q[3].map(r=>[r[0]/10,r[1]/10])})
}
const aRas=vias.filter(v=>v.nivel<2),pisables=[]
for(const v of aRas)for(let k=1;k<v.p.length;k++){
 const [a,b]=v.p[k-1],[X,Z]=v.p[k],l=hypot(X-a,Z-b)
 for(let d=1;d<l;d+=2){
  const x=a+(X-a)*d/l,z=b+(Z-b)*d/l
  if(!caja([x,z]))continue
  for(const t of zona){
   const [e,i,f]=cerca(t[7],x,z)
   if(e>t[3])continue
   const A=t[7][i-1],B=t[7][i],h=A[2]+(B[2]-A[2])*f,cruza=abs(((X-a)*(B[0]-A[0])+(Z-b)*(B[1]-A[1]))/l/hypot(B[0]-A[0],B[1]-A[1]))<.8
   if(!cruza&&e<1)assert.ok(h<.35||h>5,`${v.nombre} se repite a ras bajo ${t[1]} en ${x.toFixed(0)},${z.toFixed(0)}`)
   if(cruza&&h>.5)assert.ok(h+.186-losa(t)>=4.5,`${v.nombre} pasa con ${(h+.186-losa(t)).toFixed(1)} m bajo ${t[0]} · ${t[1]} en ${x.toFixed(0)},${z.toFixed(0)}`)
  }
 }
}
// El tráfico toma la cota del tablero en toda vía cubierta, y las que se partieron en el pie siguen empalmadas.
for(const v of vias.filter(v=>v.nivel===2&&v.p.some(q=>caja(q))))for(let k=1;k<v.p.length;k++){
 const [x,z]=v.p[k-1],[X,Z]=v.p[k],l=hypot(X-x,Z-z)
 for(let d=0;d<=l;d+=3){
  const u=x+(X-x)*d/l,w=z+(Z-z)*d/l,h=min(...zona.filter(t=>!t[5]&&t[3]>2).map(t=>[cerca(t[7],u,w),t]).filter(([c])=>c[0]<1).map(([[,i,f],t])=>t[7][i-1][2]+(t[7][i][2]-t[7][i-1][2])*f))
  assert.ok(h<Infinity,`${v.nombre} quedó sin calzada en ${u.toFixed(0)},${w.toFixed(0)}`)
  assert.ok(abs(offsetPuente(u,w,atan2(X-x,z-Z),NaN)-h)<.45,`el tráfico no sube en ${u.toFixed(0)},${w.toFixed(0)}`)
 }
 for(const q of [v.p[0],v.p.at(-1)])assert.ok(vias.some(o=>o!==v&&[o.p[0],o.p.at(-1)].some(r=>hypot(r[0]-q[0],r[1]-q[1])<.15))||abs((q[0]+128)%256)<.2||abs((q[1]+243)%256)<.2,`${v.nombre} suelta en ${q}`)
}
// 4b. Bordillos: ninguno, ni su franja de andén de 2,57 m, cruza un carril de TransMilenio (los que van al lado, a
// menos de 17°, sí lo rozan: la losa los recorta en el sombreador), y ninguno queda dentro de una
// calzada a ras; bajo los puentes no sobra el de la vía vieja y las calles que siguen a ras lo tienen completo.
const {losasTM}=await import('../dist/carrilTM.js'),{bordillosEnSuperficie}=await import('../dist/desniveles.js')
const lineas=[],carrilesTM=losasTM().filter(s=>caja(s.p)&&caja(s.q)),arriba=vias.filter(v=>v.nivel===2)
for(let i=-17;i<=-14;i++)for(let j=19;j<=23;j++){
 const id=i+'_'+j,d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+(sectorUrbano(i,j)?'urbana/':'')+id+'.bin',dist))))
 for(const r of bordillosEnSuperficie(d[4],id,d[8]))lineas.push(r.map(p=>[p[0]/10,p[1]/10]))
}
const corta=(a,b,c,d)=>{const f=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return f(a,b,c)*f(a,b,d)<0&&f(c,d,a)*f(c,d,b)<0}
for(const r of lineas)for(let k=1;k<r.length;k++){
 const a=r[k-1],b=r[k],l=hypot(b[0]-a[0],b[1]-a[1]);if(l<.05||!caja(a)||!caja(b))continue
 const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,fondo=[a,b].map(p=>[p[0]-2.57*v,p[1]+2.57*u])
 for(const s of carrilesTM)if(abs(u*(s.q[1]-s.p[1])-v*(s.q[0]-s.p[0]))/hypot(s.q[0]-s.p[0],s.q[1]-s.p[1])>.3)for(const [c,d] of [[a,b],fondo])assert.ok(!corta(c,d,s.p,s.q),`un bordillo cruza un carril de TransMilenio en ${c.map(Math.round)}`)
 for(let d=.25;d<l;d+=1){
  const x=a[0]+u*d,z=a[1]+v*d
  for(const t of zona)if(t[0].startsWith('Avenida 68')&&t[3]>2){
   const [e,i]=cerca(t[7],x-1.3*v,z+1.3*u)
   assert.ok(e>t[3]-.3||min(t[7][i-1][2],t[7][i][2])>2,`un andén se monta en la rampa de ${t[1]} en ${x.toFixed(0)},${z.toFixed(0)}`)
  }
  // Donde la vía vieja se separaba de su conector el andén tampoco pisa la otra calzada.
  if(arriba.some(o=>cerca(o.p,x,z)[0]<o.w+3))assert.ok(!aRas.some(o=>cerca(o.p,x-1.3*v,z+1.3*u)[0]<o.w-.5),`un andén pisa una calzada en ${x.toFixed(0)},${z.toFixed(0)}`)
  const cual=aRas.find(o=>o.w-cerca(o.p,x,z)[0]>.45)
  assert.ok(!cual,`un bordillo quedó dentro de ${cual?.nombre} en ${x.toFixed(0)},${z.toFixed(0)}`)
  if(arriba.some(o=>cerca(o.p,x,z)[0]<o.w+.4))assert.ok(aRas.some(o=>abs(cerca(o.p,x,z)[0]-o.w)<.6),`bordillo de la vía vieja en ${x.toFixed(0)},${z.toFixed(0)}`)
 }
}
for(const v of aRas)for(let k=1;k<v.p.length;k++){
 const [a,b]=v.p[k-1],[X,Z]=v.p[k],l=hypot(X-a,Z-b)
 for(let d=.5;d<l;d+=1)for(const g of [-1,1]){
  const x=a+(X-a)*d/l-(Z-b)/l*v.w*g,z=b+(Z-b)*d/l+(X-a)/l*v.w*g
  if(!caja([x,z])||!arriba.some(o=>cerca(o.p,x,z)[0]<o.w-.3)||aRas.some(o=>o!==v&&cerca(o.p,x,z)[0]<o.w+.1))continue
  // En la cuña entre la rampa y el conector la franja no cabe.
  const alLado=w=>[x-(Z-b)/l*w*g,z+(X-a)/l*w*g]
  if([0,.9,1.7,2.6,3.6].some(w=>zona.some(t=>{const [e,i]=cerca(t[7],...alLado(w));return e<t[3]+.1&&min(t[7][i-1][2],t[7][i][2])<2.6})||w&&aRas.some(o=>o!==v&&cerca(o.p,...alLado(w))[0]<o.w+.1)))continue
  assert.ok(lineas.some(r=>cerca(r,x,z)[0]<.4),`a ${v.nombre} le falta el bordillo en ${x.toFixed(0)},${z.toFixed(0)}`)
 }
}
// 5. Pilas fuera de calzadas y de los carriles de los buses.
const deBus=recorridosTM.map(r=>r.puntos).filter(p=>p.some(q=>caja(q)))
const nuestras=apoyosViaducto.filter(a=>zona.includes(tableros[a.tablero])&&a.elevado>2)
for(const a of nuestras){
 for(const t of zona)if(t!==tableros[a.tablero]){
  const [d,i]=cerca(t[7],a.x,a.z)
  assert.ok(d>t[3]+.5||max(t[7][i-1][2],t[7][i][2])<.3&&d>t[3]||t[7][i][2]>a.elevado+4,`pila dentro de ${t[0]} · ${t[1]}: ${a.x.toFixed(0)},${a.z.toFixed(0)}`)
 }
 for(const v of aRas)assert.ok(cerca(v.p,a.x,a.z)[0]>v.w+.6,`pila en ${v.nombre}: ${a.x.toFixed(0)},${a.z.toFixed(0)}`)
 for(const p of deBus){
  const [d,i,t]=cerca(p,a.x,a.z)
  if(d>1.4+.6)continue
  // Bajo la propia losa el bus va por encima.
  const [x,z]=p[i-1],[X,Z]=p[i]
  assert.ok(offsetPuente(x+(X-x)*t,z+(Z-z)*t,atan2(X-x,z-Z),a.elevado)>a.elevado-1,`pila en carril de TransMilenio: ${a.x.toFixed(0)},${a.z.toFixed(0)}`)
 }
}

// 6. Recorridos. Nivel y choque juntos, con la carrocería completa.
function recorrer(nombre,eje,{ancho=.94,punta=1.33,lados=[0],semi=0,pie=false,arriba}){
 let cima=0
 for(const sentido of [1,-1])for(const lado of lados){
  const e=sentido>0?eje:[...eje].reverse();let n=0,previo=null
  for(let k=1;k<e.length;k++){
   const [x,z]=e[k-1],[X,Z]=e[k],l=hypot(X-x,Z-z);if(l<.01)continue
   const a=atan2(X-x,z-Z),lat=lado*max(0,semi-ancho-.4)
   for(let d=0;d<l;d+=.4){
    const u=x+(X-x)*d/l-lat*(Z-z)/l,v=z+(Z-z)*d/l+lat*(X-x)/l,donde=`${nombre} (${sentido>0?'ida':'vuelta'}) en ${u.toFixed(0)},${v.toFixed(0)}, nivel ${n.toFixed(1)}`
    assert.ok(permitePuente(u,v,a,n,pie),'se cae: '+donde)
    for(const q of [0,1,-1])assert.ok(!chocaPilar(u+sin(a)*q*punta,v-cos(a)*q*punta,ancho,n),'choca: '+donde)
    n=offsetPuente(u,v,a,n,pie);cima=max(cima,n)
    const y=altura(u,v)+n
    if(previo!==null)assert.ok(abs(y-previo)<.4*.16+.03,`escalón de ${(y-previo).toFixed(2)} m: ${donde}`)
    previo=y
   }
  }
  assert.ok(n<.3,`${nombre} termina a ${n.toFixed(1)} m`)
 }
 assert.ok(arriba?cima>arriba:cima<.3,`${nombre}: cima a ${cima.toFixed(1)} m`)
}
const largo=(t,m=14)=>{
 const e=t[7],[a,b]=e,[c,d]=e.slice(-2),k=m/hypot(b[0]-a[0],b[1]-a[1]),q=m/hypot(d[0]-c[0],d[1]-c[1])
 return [[a[0]-(b[0]-a[0])*k,a[1]-(b[1]-a[1])*k],...e,[d[0]+(d[0]-c[0])*q,d[1]+(d[1]-c[1])*q]]
}
for(const t of zona){
 if(!t[0].startsWith('Avenida 68'))continue
 const alto=t[0].endsWith('Francisco')?3:5.5,ciclo=t[3]<1.6
 recorrer(t[0]+' · '+t[1],largo(t,ciclo?3:14),ciclo?{ancho:.3,punta:0,pie:true,arriba:alto}:t[5]?{ancho:1.3,punta:0,arriba:alto}:{lados:[-.65,0,.65],semi:t[3],arriba:alto})
}
// Por debajo, a ras: la 68 bajo La Esperanza y las cuatro calzadas de la 26.
for(const [n,e] of [
 ['68 occidental bajo La Esperanza',[[-3903.5,5352],[-3941.6,5552.4]]],['68 oriental bajo La Esperanza',[[-3913.2,5552.8],[-3874.5,5376]]],
 ['26 lenta norte',[[-3773.3,4867.8],[-3863.3,4816.7]]],['26 rápida norte',[[-3712,4931],[-3968,4783.3]]],
 ['26 rápida sur',[[-3968,4820],[-3716.1,4965.7]]],['26 lenta sur',[[-3845.8,4918.9],[-3743.7,4980.3]]],
 ['68 oriental bajo el puente curvo',[[-3847.1,5245.1],[-3839.4,5169.7],[-3834.8,5115.2],[-3833,5080]]]])recorrer(n,e,{lados:[-.6,0,.6],semi:3.6})
// 7. Los buses siguen su ruta entera, sin escalones, sobre el puente curvo y sobre el canal.
// (La estación El Tiempo, al occidente en la 26, no es de este punto.)
const corredor=p=>caja(p)&&(p[0]>-3960||p[1]>5000)
let subidas=0
for(const r of recorridosTM){
 let n=0,previo=null,cima=0
 for(let k=1;k<r.puntos.length;k++){
  const [x,z]=r.puntos[k-1],[X,Z]=r.puntos[k],l=hypot(X-x,Z-z)
  if(l<.01)continue
  const a=atan2(X-x,z-Z)
  for(let d=0;d<l;d+=.5){
   const u=x+(X-x)*d/l,v=z+(Z-z)*d/l
   if(!corredor([u,v])){n=0;previo=null;continue}
   n=offsetPuente(u,v,a,n);cima=max(cima,n)
   const y=altura(u,v)+n
   if(previo!==null)assert.ok(abs(y-previo)<.12,`${r.nombre}: escalón de ${(y-previo).toFixed(2)} m en ${u.toFixed(0)},${v.toFixed(0)}`)
   assert.ok(n>.3||!chocaPilar(u,v,1.25,n),`${r.nombre} choca en ${u.toFixed(0)},${v.toFixed(0)}`)
   previo=y
  }
 }
 if(cima>6.5)subidas++
}
assert.ok(subidas>=4,'los buses no suben al puente curvo: '+subidas)
// 8. Puentes peatonales: apoyos fuera de lo que pasa por debajo.
// Los de Maloka y Sauzalito, sobre la 24 y la 24A, los revisa prueba_esperanza.mjs.
const peatonales=datosPasarelas.filter(p=>/La Esperanza ·|Av\. Esperanza ·/.test(p[0])&&!/Maloka|Sauzalito/.test(p[0]))
assert.equal(peatonales.length,4,'puentes peatonales')
const {nivelPasarela}=await import('../dist/perfilPasarela.js'),{cotaPasarela}=await import('../dist/pasarelasDatos.js')
for(const [n,,refs,piezas] of peatonales)for(const [,ancho,puntos] of piezas){
 const alto=cotaPasarela(refs,altura);let previo=null
 for(const q of puntos){
  const y=nivelPasarela(q,alto,.32,altura)
  if(previo){const g=abs(y-previo[0])/max(.01,hypot(q[0]-previo[1],q[1]-previo[2]));assert.ok(g<.16||hypot(q[0]-previo[1],q[1]-previo[2])<.1,`${n}: rampa del ${(g*100).toFixed(0)} % en ${q[0]},${q[1]}`)}
  previo=[y,q[0],q[1]]
  for(const t of zona){const [d]=cerca(t[7],q[0],q[1]);if(d<t[3]+ancho/2+.2){const H=t[7].reduce((a,b)=>hypot(b[0]-q[0],b[1]-q[1])<hypot(a[0]-q[0],a[1]-q[1])?b:a)
   assert.ok(abs(altura(H[0],H[1])+H[2]-y)>3.4,`${n} roza ${t[0]} · ${t[1]} en ${q[0]},${q[1]}`)}}
  for(const v of aRas)if(cerca(v.p,q[0],q[1])[0]<v.w)assert.ok(y-altura(q[0],q[1])>4.8,`${n}: ${(y-altura(q[0],q[1])).toFixed(1)} m sobre ${v.nombre} en ${q[0]},${q[1]}`)
 }
}
for(const [n,,,piezas] of peatonales)for(const [,,puntos,apoyos] of piezas)for(const k of apoyos){
 const [x,z]=puntos[k]
 for(const v of aRas)assert.ok(cerca(v.p,x,z)[0]>v.w+.3,`${n}: apoyo en ${v.nombre}, ${x},${z}`)
 for(const p of deBus)assert.ok(cerca(p,x,z)[0]>1.4+.4,`${n}: apoyo en carril de TransMilenio, ${x},${z}`)
}
// Se caminan de punta a punta, en los dos sentidos, y se pasa por debajo.
const T=await import('../dist/three.module.min.js'),{pasarelas}=await import('../dist/pasarelas.js'),paso=pasarelas(T,new T.Scene(),altura)
for(const [n,,refs,piezas] of peatonales){
 const cota=cotaPasarela(refs,altura)
 for(const [x,z] of refs)assert.equal(paso.piso(x,z,0),0,`${n}: no se pasa por debajo en ${x},${z}`)
 for(const [,,puntos] of piezas)for(const e of [puntos,[...puntos].reverse()]){
  const [x,z,f]=e[0];let y=.32+f*max(0,cota-altura(x,z)-.32)
  for(let i=1;i<e.length;i++){
   const [x,z]=e[i-1],[X,Z]=e[i],m=ceil(hypot(X-x,Z-z)/.16)
   for(let j=1;j<=m;j++){
    const u=x+(X-x)*j/m,v=z+(Z-z)*j/m,s=paso.piso(u,v,y)
    assert.ok(paso.permite(u,v,y)&&abs(s-y)<.23,`${n}: salto de ${(s-y).toFixed(2)} m en ${u.toFixed(0)},${v.toFixed(0)}`);y=s
   }
  }
 }
}
// 9. Carriles de TransMilenio a ras: uno por sentido, sin pedazos montados, con bordes que empalman y fuera de la calzada mixta.
const {plantasTM}=await import('../dist/plantaTM.js')
const lado=(s,q,n,k)=>[q[0]+n[0]*s.ancho*k,q[1]+n[1]*s.ancho*k]
const losas=losasTM().filter(s=>s.p[0]>-4025&&s.p[0]<-3830&&min(s.p[1],s.q[1])>5185&&max(s.p[1],s.q[1])<5892.1).map(s=>({...s,r:[lado(s,s.p,s.normalA,-1),lado(s,s.p,s.normalA,1),lado(s,s.q,s.normalB,1),lado(s,s.q,s.normalB,-1)]}))
// Metros que un punto entra en la losa (negativo: fuera).
const dentro=(r,x,z)=>min(...r.map(([a,b],i)=>{const [X,Z]=r[(i+1)%4];return ((Z-b)*(x-a)-(X-a)*(z-b))/hypot(X-a,Z-b)}))
const pintadas=losas.filter(s=>!s.lisa)
assert.ok(pintadas.length>150,'faltan carriles')
let extremos=0
for(const s of pintadas){
 for(const k of [-.9,-.45,0,.45,.9]){
  const A=lado(s,s.p,s.normalA,k),B=lado(s,s.q,s.normalB,k),x=(A[0]+B[0])/2,z=(A[1]+B[1])/2
  assert.ok(!pintadas.some(o=>o!==s&&dentro(o.r,x,z)>.05),`dos carriles de TransMilenio montados en ${x.toFixed(0)},${z.toFixed(0)}`)
  for(const v of aRas)if(v.nombre==='Avenida Carrera 68')assert.ok(cerca(v.p,x,z)[0]>v.w-.05,`carril de TransMilenio dentro de la 68 en ${x.toFixed(0)},${z.toFixed(0)}`)
 }
 const ancho=2*s.ancho*s.escala;assert.ok(ancho>3.3&&ancho<6.7,`carril de ${ancho.toFixed(1)} m en ${s.p}`)
 const o=losas.find(o=>o!==s&&hypot(o.p[0]-s.q[0],o.p[1]-s.q[1])<.01)
 if(!o){extremos++;continue}
 for(const k of [-1,1]){const A=lado(s,s.q,s.normalB,k),B=lado(o,o.p,o.normalA,k);assert.ok(hypot(A[0]-B[0],A[1]-B[1])<.08,`la línea salta en ${s.q}`)}
}
assert.ok(extremos<=6,`carriles cortados: ${extremos} extremos`)
for(const ruta of ['Z63','K63']){
 const r=recorridosTM.find(r=>r.ruta===ruta),sobre=(x,z,m)=>losas.some(s=>dentro(s.r,x,z)>m)||tableros.some(t=>t[0]==='Troncal'&&cerca(t[7],x,z)[0]<.6)
 for(let k=1;k<r.puntos.length;k++){
  const [x,z]=r.puntos[k-1],[X,Z]=r.puntos[k],l=hypot(X-x,Z-z)
  for(let d=0;d<l;d++){const u=x+(X-x)*d/l,v=z+(Z-z)*d/l;if(u>-4025&&u<-3830&&v>5200&&v<5891.5)assert.ok(sobre(u,v,-.02),`${ruta} se sale de la losa en ${u.toFixed(0)},${v.toFixed(0)}`)}
 }
 // Arrimado al andén, el bus entero cabe en la losa y no toca la plataforma.
 for(const q of r.paradas.filter(q=>q.id===11009))assert.ok(sobre(q.x,q.z,1.2),`${ruta}: la bahía no alcanza en ${q.x},${q.z}`)
}
for(const [,r] of plantasTM.find(e=>e.id===11009).piezas)for(const [i,[a,b]] of r.entries())for(let t=0;t<1;t+=.1){
 const [X,Z]=r[(i+1)%r.length],x=a+(X-a)*t,z=b+(Z-b)*t
 assert.ok(!losas.some(s=>dentro(s.r,x,z)>.06),`la losa se mete en la estación en ${x.toFixed(0)},${z.toFixed(0)}`)
}
// Lo que dibuja ciudad.js: ningún respaldo de andén (cara vertical del material «solid») por dentro de un carril de buses.
{
 const {preparar}=await import('./prueba_carga.mjs'),{cargar,construirSector,mats,limpiar}=await preparar(false),{invasionTM}=await cargar('carrilTM')
 const cortar=Object.assign(()=>{},{despejar:d=>{d[0].invasionTM=invasionTM}}),malas=new Set()
 for(const id of ['-15_20','-15_21','-15_22','-16_23','-14_20']){
  const g=await construirSector(id,2,undefined,undefined,cortar)
  g.traverse(o=>{
   if(!o.isMesh||o.isInstancedMesh||o.material!==mats.solid)return
   const {position:p,normal:n}=o.geometry.attributes,ix=o.geometry.index;o.updateMatrixWorld()
   const e=o.matrixWorld.elements
   for(let k=0;k<(ix?ix.count:p.count);k+=3){
    const t=[0,1,2].map(j=>ix?ix.getX(k+j):k+j),x=t.reduce((s,i)=>s+p.getX(i),0)/3+e[12],z=t.reduce((s,i)=>s+p.getZ(i),0)/3+e[14]
    if(abs(n.getY(t[0]))>.3||!caja([x,z])||!invasionTM(x,z,-.35))continue
    const y=t.map(i=>p.getY(i)-altura(p.getX(i)+e[12],p.getZ(i)+e[14]))
    // Alto de la franja: de 9 cm bajo el piso a 29 cm. Los postes y los muros van más arriba.
    if(max(...y)<.32&&max(...y)>.24&&min(...y)<0&&hypot(p.getX(t[0])-p.getX(t[1]),p.getZ(t[0])-p.getZ(t[1]))+hypot(p.getX(t[1])-p.getX(t[2]),p.getZ(t[1])-p.getZ(t[2]))>1)malas.add(Math.round(x)+','+Math.round(z))
   }
  })
 }
 await limpiar()
 assert.equal(malas.size,0,'respaldo de andén por dentro del carril de TransMilenio: '+[...malas].slice(0,6).join(' '))
}
assert.ok(losas.every(s=>s.faldon),'losas sin canto')
// 10. Mástil del puente atirantado: patas en el separador, por fuera del tablero.
const patas=peatonales.find(p=>/atirantado/.test(p[0]))[4]
assert.equal(patas?.length,2,'mástil en A')
for(const [x,z] of patas){
 assert.ok(chocaPilar(x,z,.3,0),'la pata no choca')
 for(const v of aRas)assert.ok(cerca(v.p,x,z)[0]>v.w+.5,'pata en '+v.nombre)
 assert.ok(!losas.some(s=>dentro(s.r,x,z)>-.5),'pata en carril de TransMilenio')
}
// 11. Ciclorruta de la 26 bajo el carril que sale del puente curvo.
const {offsetPaso,permitePaso,excavado,pasoDeRuta}=await import('../dist/desniveles.js'),{pasos}=await import('../dist/cruces68.js')
const [,,,entrada,salida,hoyo]=pasos[0][1][0]
for(const e of [hoyo,[...hoyo].reverse()]){
 let n=0,fondo=0
 for(let k=1;k<e.length;k++){
  const [x,z]=e[k-1],[X,Z]=e[k],l=hypot(X-x,Z-z),a=atan2(X-x,z-Z)
  for(let d=0;d<l;d+=.2){const u=x+(X-x)*d/l,v=z+(Z-z)*d/l;assert.ok(permitePaso(u,v,a,n,true),`el paso se corta en ${u.toFixed(0)},${v.toFixed(0)} a ${n.toFixed(1)} m`);const m=offsetPaso(u,v,a,n,true);assert.ok(abs(m-n)<.1,'escalón en el paso');n=m;fondo=min(fondo,n)}
 }
 assert.ok(fondo<-3&&n>-.2,'el paso no baja y vuelve a subir')
}
for(const r of deBus)for(let k=1;k<r.length;k++){
 const [x,z]=r[k-1],[X,Z]=r[k],l=hypot(X-x,Z-z)
 for(let d=0;d<l;d+=1){const u=x+(X-x)*d/l,v=z+(Z-z)*d/l;if(hypot(u+3575,v-5028)<60)assert.ok(!excavado(u,v,1.3)&&!pasoDeRuta(u,v,atan2(X-x,z-Z),true),`un bus cae al paso en ${u.toFixed(0)},${v.toFixed(0)}`)}
}
console.log(`Cruces de la 68: ${zona.length} tableros, ${cercanas} bordes de losa vecinos y ${encuentros} montados a igual cota, ${nuestras.length} pilas y ${subidas} rutas de bus por el puente curvo; ${transversales} calles sin hundirse`)
