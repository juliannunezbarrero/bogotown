// node source/calle6/construir.mjs → dist/calle6Datos.js
// Edificios, separador de pasto, árboles, potreros y patio de la Calle 6. Insumos en insumos.json: lotes y construcciones de
// Catastro (UAECD, CC BY 4.0) y copas y suelos leídos en la ortoimagen 2025 (SDP e IDECA, CC BY 4.0). Los ejes salen de las celdas.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {zanjas} from '../../dist/calle6Canal.js'
import {fileURLToPath} from 'node:url'
const base=fileURLToPath(new URL('../../',import.meta.url))
const {lotes,construcciones,copas,potreros,bordePatio}=JSON.parse(readFileSync(new URL('insumos.json',import.meta.url)))
const {hypot,abs,max,min,round,floor,ceil}=Math,r1=v=>round(v*10)/10,r2=v=>round(v*100)/100
const area=r=>r.reduce((s,[x,z],i)=>s+x*r[(i+1)%r.length][1]-z*r[(i+1)%r.length][0],0)/2
const centro=r=>r.reduce(([x,z],[u,v])=>[x+u/r.length,z+v/r.length],[0,0])
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
function dentro(x,z,r){let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[e,f]=r[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
function simple(r,tol){
 r=r.map(p=>[...p])
 for(let q=.12;;q=min(tol,q+.1)){
  for(let i=0;i<r.length&&r.length>4;){
   const a=r[(i+r.length-1)%r.length],p=r[i],b=r[(i+1)%r.length],l=hypot(b[0]-a[0],b[1]-a[1])||1e-6
   if(abs((p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0]))/l<q||hypot(p[0]-a[0],p[1]-a[1])<.2)r.splice(i,1);else i++
  }
  if(q>=tol)break
 }
 r=r.map(([x,z])=>[r1(x),r1(z)]);return area(r)>0?r:r.reverse()
}
// --- Celdas ---------------------------------------------------------------------------------------------------------
const celdas={}
for(let i=-12;i<=12;i++)for(let j=30;j<=40;j++){
 const f=['urbana/','norte/',''].map(c=>`${base}dist/ciudad/${c}${i}_${j}.bin`).find(existsSync);if(f)celdas[i+'_'+j]=JSON.parse(gunzipSync(readFileSync(f)))
}
const predios=new Map(),vias=[]
for(const d of Object.values(celdas)){
 for(const p of d[1])predios.set(p[0],p[3].map(q=>q.map(v=>v/10)))
 for(const v of d[0]){const r=v[3].map(q=>q.map(e=>e/10));for(let k=1;k<r.length;k++)vias.push([r[k-1],r[k],v[0]/100,v[2]])}
}
// --- Edificios con fachada propia -------------------------------------------------------------------------------------
// [clave, pisos, lote, cuerpo, opciones]. cuerpo: 'lote', el número de la construcción (de mayor a menor), {juego:id} o una huella.
// quita: predios del juego que reemplaza. sobre: metros a los que arranca, encima de su basamento.
const R=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]]
const cuerpos=[
 // Conjunto institucional de la Caracas: sólo volúmenes y ritmo de ventanas vistos desde la calle.
 ['caracas6p',6,'004104002001',1,{quita:[2219578901],tol:.8}],['caracas3p',3,'004104002001',0,{tol:1}],['caracas3p',3,'004104002001',2,{tol:.8}],['caracas2p',2,'004104002001',3,{tol:.6}],
 ['curvo',11,'004105001012',0,{quita:[2219583002],tol:.35}],['curvoBase',1,'004105001012',1,{tol:.7}],
 ['franjas18',17,'004104026001',1,{quita:[2219259519,2219259518,2219259517],tol:1.1}],['franjas18',21,'004104026001',2,{tol:1.1}],
 ['avantiBase',4,'004101030025',{juego:2217907749},{quita:[2217907749],tol:.5}],['avanti',19,'004101030025',[[-507.6,9269.4],[-458.2,9277.6],[-460.6,9293.4],[-505.4,9286]],{sobre:13.6}],
 ['amaro',22,'004101049042',1,{quita:[2217547326,2217547325],tol:1.6}],['amaroBase',3,'004101049042',2,{tol:.8}],
 ['balcones31',10,'004202004024',0,{quita:[2217186859],tol:.9}],
 ['idic',7,'004202024017',0,{quita:[2216818272],tol:.8}],['idic',7,'004202024017',1,{tol:.8}],
 ['muroRojo',2,'004201042012',0,{quita:[2216441359],tol:.8}],
 ['mural45',2,'004207024005',{juego:2214880834},{quita:[2214880834],tol:.8}],['mural45',2,'004207024012','lote',{quita:[2214880840],tol:.6}],['mural45',2,'004207024011',0,{quita:[2214880839],tol:.6}],['bodega45',2,'004207024011',1,{tol:.6}],
 ['madecentro',2,'004101039001','lote',{quita:[2217907752],tol:.4}],
 ['exit',2,'004104007008','lote',{quita:[2219578980],tol:.4}],['exit',2,'004104007007','lote',{quita:[2219578979],tol:.4}],
 ['envia',2,'004104035010','lote',{quita:[2218923566],tol:.25}],
 ['tolete24',3,'004111037001','lote',{quita:[2218260111],tol:.5}],
 ['bancolombia',2,'004104050010','lote',{quita:[2218595865],tol:.4}],['piedra4p',4,'004104050008',0,{quita:[2218595863],tol:.5}],
 ['rojo31',2,'004202016012','lote',{quita:[2216818187],tol:.4}],
 ['enObra',9,'003203048084',0,{quita:[2220869326],tol:.5}],
 ...[R(1981.4,9690,1993,9756.5),R(1993,9687,2009,9700),R(2021,9687,2041,9700),R(2042,9690,2056.5,9757),R(1995,9747.5,2041,9761)].map(r=>['novo',6,'003203020001',r,{tol:.01}]),
 ['mural8',2,'003203041058',[[1545.8,9785.3],[1589.3,9789.8],[1597,9790.6],[1595.9,9817.2],[1543.1,9813.8]],{quita:[2220406400,2220406401],tol:.1}],
 ['gaitan',4,'003205006023',0,{quita:[2221491740],tol:.5}],
 ['vinotinto',3,'004208023002','lote',{quita:[2215667278],tol:.5}],
 ['conjunto38',5,'004205004001',{juego:2215667217},{quita:[2215667217],tol:1.4}],['conjunto38',5,'004205004001',{juego:2215667218},{quita:[2215667218],tol:1.4}],
]
let serie=4191000000
const preparados=cuerpos.map(([clave,pisos,lote,parte,{quita=[],sobre=0,tol=.4}={}])=>{
 const cruda=Array.isArray(parte)?parte:parte==='lote'?lotes[lote]:parte?.juego?predios.get(parte.juego):construcciones[lote][parte][1],r=simple(cruda,tol),[x,z]=centro(r)
 return {clave,pisos,quita,sobre,r,x,z,id:quita[0]??++serie,uso:pisos>4?1:2}
})
const edificios={}
for(const l of preparados){
 const med=[]
 l.r.forEach((a,i)=>{
  const b=l.r[(i+1)%l.r.length],q=hypot(b[0]-a[0],b[1]-a[1]),x=(a[0]+b[0])/2+(b[1]-a[1])/q*.8,z=(a[1]+b[1])/2-(b[0]-a[0])/q*.8
  if(preparados.some(o=>o!==l&&o.sobre<=l.sobre&&(o.sobre||!l.sobre)&&o.pisos>=l.pisos&&dentro(x,z,o.r)))med.push(i)
 })
 ;(edificios[celdaDe(l.x,l.z)]??=[]).push([l.id,l.quita,l.pisos,l.uso,l.r,med,l.clave,l.sobre])
}
const calles=[],vistas=new Set(),avenida=[...new Map(vias.filter(v=>v[3]==='Avenida Calle 6').map(([a,b,w])=>[[...a,...b].join(),[...a.map(r1),...b.map(r1),r2(w)]])).values()]
for(const [a,b,w,n] of vias){
 const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],clave=[...a,...b].join()
 if(vistas.has(clave)||!preparados.some(l=>hypot(l.x-m[0],l.z-m[1])<hypot(b[0]-a[0],b[1]-a[1])/2+75))continue
 vistas.add(clave);calles.push([...a.map(r1),...b.map(r1),r2(w),n==='Avenida Calle 6'?1:0])
}
// --- Cortes de la avenida: dónde queda lo que hay entre las dos calzadas ----------------------------------------------------
const eje=[[2562,9563],[2432,9598],[2364,9606],[2310,9640],[2250,9690],[2182,9740],[2063,9784],[1920,9828],[1838,9854],[1726,9857],[1664,9847],[1600,9836],[1550,9822],[1500,9785],[1462,9745],[1440,9600],[1400,9545],[1313,9540],[1152,9530],[941,9500],[896,9502],[640,9480],[451,9454],[278,9430],[128,9408],[-128,9373],[-384,9336],[-640,9290],[-827,9250],[-950,9225],[-1049,9207],[-1218,9190],[-1408,9137],[-1664,9037],[-1920,8865],[-2105,8680],[-2255,8490],[-2378,8330],[-2488,8180],[-2688,7895],[-2770,7785]]
const la6=vias.filter(v=>v[3]==='Avenida Calle 6'),otras=vias.filter(v=>v[3]!=='Avenida Calle 6'&&v[3]!=='Conector')
function corte(x,z,u,v){ // u,v: dirección; la normal (-v,u) queda a la izquierda de quien va
 const l=[]
 for(const [a,b,w] of la6){
  const f=p=>(p[0]-x)*u+(p[1]-z)*v,A=f(a),B=f(b);if(A*B>0||A===B)continue
  const t=A/(A-B),X=a[0]+(b[0]-a[0])*t,Z=a[1]+(b[1]-a[1])*t,o=-(X-x)*v+(Z-z)*u,g=abs(((b[0]-a[0])*u+(b[1]-a[1])*v)/hypot(b[0]-a[0],b[1]-a[1]));if(abs(o)<45&&g>.6)l.push([o,w/g])
 }
 if(l.length<2)return null
 l.sort((a,b)=>a[0]-b[0]);const [p,q]=[l[0],l.at(-1)];return q[0]-p[0]>p[1]+q[1]+.5?[p[0]+p[1],q[0]-q[1]]:null
}
const aVia=(x,z,l=vias)=>{let m=99;for(const [a,b,w] of l){const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));m=min(m,hypot(x-a[0]-t*u,z-a[1]-t*v)-w)}return m}
const recorrer=(paso,f)=>{let s=0;for(let i=1;i<eje.length;i++){const [a,b]=eje[i-1],[c,d]=eje[i],L=hypot(c-a,d-b),u=(c-a)/L,v=(d-b)/L;for(let q=0;q<L;q+=paso)f(a+u*q,b+v*q,u,v,s+q);s+=L}}
// Pasto entre calzadas: [punto norte, punto sur] cada tantos metros.
const cuadros=[];let previo=null
recorrer(12,(x,z,u,v)=>{const c=corte(x,z,u,v),p=c&&[[x-v*c[0],z+u*c[0]],[x-v*c[1],z+u*c[1]]].map(q=>q.map(r1));if(p&&previo&&hypot(p[0][0]-previo[0][0],p[0][1]-previo[0][1])<26)cuadros.push([previo[0],previo[1],p[1],p[0]]);previo=p})
// --- Separador de los Comuneros: secciones cada 4 m, [x, z, dirección, medio ancho] ---------------------------------------
// El borde de andén lo dibuja ciudad.js; calle6.js sólo le dice que ahí va pasto y de qué ancho.
const separador=[],cosg=Math.cos(.35),sing=Math.sin(.35)
recorrer(4,(x,z,u,v)=>{
 if(x<1396)return
 const c=corte(x,z,u,v)??corte(x,z,...(k=>[u*cosg-v*sing*k,v*cosg+u*sing*k])(1))??corte(x,z,...(k=>[u*cosg-v*sing*k,v*cosg+u*sing*k])(-1));if(!c||c[1]-c[0]>14)return
 const m=(c[0]+c[1])/2;separador.push([r2(x-v*m),r2(z+u*m),r2(u),r2(v),r2((c[1]-c[0])/2)])
})
// --- Árboles leídos en la ortoimagen: [x, z, alto, especie] ----------------------------------------------------------------
const enMedio=(x,z)=>cuadros.some(q=>dentro(x,z,q)),enZanja=(x,z,m=.6)=>Object.values(zanjas).flat().some(r=>[[0,0],[m,0],[-m,0],[0,m],[0,-m]].some(([a,b])=>dentro(x+a,z+b,r)))
const arboles={};let n=0,fuera=0
const huellas=[...predios.values(),...preparados.map(l=>l.r)]
for(const [x,z,r,medio] of copas){
 const m=enMedio(x,z)
 if(aVia(x,z)<(r<1.45&&x>1396?.2:.55)||enZanja(x,z)||huellas.some(q=>dentro(x,z,q))||!m&&Object.values(celdas).some(d=>d[3].some(a=>hypot(a[0]/10-x,a[1]/10-z)<4.5))){fuera++;continue}
 const alto=r<1.45?1.5+r*.7:min(x>1396&&m?4.2:11,2.4+r*2)
 ;(arboles[celdaDe(x,z)]??=[]).push([x,z,r1(alto),r<1.45?1:[0,2,0,4][n%4],alto<5||x<-900&&n%5<(x<-1480&&x>-1950?4:2)?2:alto<7?1:n%2]);n++
}
// --- Rejas y muros bajos: [puntos, tipo] ----------------------------------------------------------------------------------
const cerca=[],LP=potreros
for(const r of LP)r.forEach((a,i)=>{const b=r[(i+1)%r.length],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(hypot(b[0]-a[0],b[1]-a[1])>5&&aVia(...m)<4.5&&m[1]<9610)cerca.push([[a,b],'alambre'])})
const losaPatio=[[504,9493.5],[560,9502.5],[620,9510.5],[694,9521],[706,9528],[703,9540],[640,9542.5],[560,9538.5],[483,9534.5],[484,9499],[490,9494]]
const rejaPatio=[[497,9488.4],[504,9488.6],[560,9497.4],[620,9505.4],[694,9516.9]].filter(p=>aVia(...p)>2.7)
cerca.push([rejaPatio,'barrotes'])
const j=v=>JSON.stringify(v)
writeFileSync(base+'dist/calle6Datos.js',`// Lo escribe source/calle6/construir.mjs: no editar aquí. Metros del juego.
// Cuerpos por celda: [predio, predios que reemplaza, pisos, uso, huella, medianeras, estilo, metros a los que arranca].
export const edificios={
${Object.entries(edificios).map(([c,l])=>` '${c}':[\n${l.map(f=>'  '+j(f)).join(',\n')}\n ]`).join(',\n')}
}
// Vías junto a esos predios: [x, z, X, Z, medio ancho, es la Calle 6].
export const calles=${j(calles)}
// Toda la avenida: [x, z, X, Z, medio ancho].
export const avenida=${j(avenida)}
// Lo que hay entre las dos calzadas, en cuadros: ahí mandan los árboles de la ortoimagen.
export const cuadros=${j(cuadros)}
// Separador de pasto de los Comuneros, cada 4 m: [x, z, dirección en x y en z, medio ancho].
export const separador=${j(separador)}
// Árboles por celda: [x, z, alto, especie, nivel desde el que se dibuja].
export const arboles=${j(arboles)}
export const potreros=${j(potreros)}
export const losaPatio=${j(losaPatio)}
export const bordePatio=${j(bordePatio)}
export const cercas=${j(cerca)}
`)
console.log(preparados.length,'cuerpos en',Object.keys(edificios).join(' '),'·',separador.length,'secciones de separador, medio ancho',[min,max].map(f=>f(...separador.map(q=>q[4]))).join(' a '),'·',n,'árboles,',fuera,'descartados ·',cuadros.length,'cuadros ·',calles.length,'vías ·',cerca.length,'cercas')
