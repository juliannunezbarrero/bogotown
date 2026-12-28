// Antejardines, patios y cierres de los conjuntos de la Calle 80. Lee las calzadas, andenes y ciclorrutas de la cuadra y corre la
// línea del cierre por fuera de ellos; así nada pisa la vía ni el andén. Idempotente.
//   node source/calle80/franjas.mjs && node source/predios/cerramientos.mjs
// Escribe dist/calle80Franjas.js y source/predios/cerramientos/calle80.json. El tipo de cada cierre sale de lo visto en la calle; el sitio exacto de la línea y de los portones es supuesto.
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {alEje,frentes} from '../../dist/calle80Frentes.js'
import {fileURLToPath} from 'node:url'
const raiz=fileURLToPath(new URL('../../',import.meta.url)),{abs,ceil,floor,hypot,max,min,round}=Math
const seto={seto:{alto:1.7,fondo:.8}}
const reja={tipo:'reja-zocalo',alto:2.2,color:'#1c1f21',zocalo:'#a7a49b',altoZocalo:.45}
// [nombre, predios del frente, piso, cierre]. Los que van en pasto llevan piso null: los cubre prados80 (calle80Datos.js) sin gastar caras.
const conjuntos=[
 ['Entrerríos, costado norte',[427195871,250568780,337742352,1347051906],null,{tipo:'muro-ladrillo',alto:.75,color:'#96584a',zocalo:'#96584a',columnas:{cada:4,color:'#cdbb86',ancho:.4,material:'cement'},...seto}],
 ['Entrerríos, costado sur',[1587519717,1601378601,783317127],null,{tipo:'muro-ladrillo',alto:.75,color:'#96584a',zocalo:'#96584a',columnas:{cada:4,color:'#cdbb86',ancho:.4,material:'cement'},...seto}],
 ['Conjunto del canal',[1135595115,1150322833,900836834],null,{...reja,...seto}],
 ['Colegio Juan del Corral',[2213553870],'losa',{...reja,color:'#2c4f86'}],
 ['Afidro 80',[2209666564,2209666584,2209166875,2209166877],null,{tipo:'malla-eslabonada',alto:2.1,color:'#2b3a5c',colorPoste:'#263452',zocalo:'#8c4a3c',altoZocalo:.45}],
 ['Villas de Madrigal',[2206000641,2206000640,2205583001,2205583000],null,reja],
 ['Bloques de la 111C',[2204170048],null,{...reja,alto:2}],
 ['Zona 80',[2203481612,2203481607,2203481602],null,{...reja,...seto}],
 ['Parques de Cortijo y Rondas de San Patricio',[2203149832,2203149829],null,{tipo:'malla-eslabonada',alto:1.5,color:'#4f5a4c',seto:{alto:1.6,fondo:1}}],
 ['La Nacional de Licores',[2203485702],'losa',{...reja,alto:2}],['Bodega de la 116',[2203153921],'losa',{...reja,color:'#2f5a45'}],
 // Sin fachada propia: sólo se les quita la losa clara.
 ['Primax',[2213553803],'asfalto',null],['Texaco y McDonald\'s',[2086879439,845624498],'asfalto',null],['Petromil',[2206000700],'asfalto',null],
 ['Bodegas de la 117',[2203153922,2203153923,2203149839,2203149836,2203149837,2203149838],'asfalto',null],
 // Plazoletas y patios por tramo de avenida: {x: [desde, hasta], lado: -1 norte o 1 sur, fondo: metros desde el eje}. Piso visto en la aérea.
 ['Pie sur de la pasarela del Portal',{x:[-7500,-7425],lado:1,fondo:58},'ladrillo',null],
 ['Frente del patio norte',{x:[-7335,-7150],lado:-1,fondo:62},'asfalto',null],['Patio sur del Portal',{x:[-7330,-7160],lado:1,fondo:75},'asfalto',null],
 ['Lotes de la carrera 28',{x:[-1108,-945],lado:-1,fondo:70},'recebo',null]
]
const lee=id=>{const f=['urbana/','','norte/'].map(d=>raiz+'dist/ciudad/'+d+id+'.bin').find(existsSync);return f?JSON.parse(gunzipSync(readFileSync(f))):null}
const celda=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256),cache=new Map(),dato=id=>{if(!cache.has(id))cache.set(id,lee(id));return cache.get(id)}
const m=q=>[q[0]/10,q[1]/10],r1=v=>round(v*10)/10
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=max(0,min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
const pisa=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
function entorno(x,z){
 const vias=[],predios=[]
 for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){
  const d=dato((floor((x+128)/256)+i)+'_'+(floor((z+243)/256)+j));if(!d)continue
  // Calzadas con su andén, y ciclorrutas y senderos con su medio ancho.
  for(const v of d[0])for(let k=1;k<v[3].length;k++)vias.push([m(v[3][k-1]),m(v[3][k]),v[0]/100+2.4])
  for(const s of d[2])if(s[0]===7||s[0]===6||s[0]===8)for(let k=1;k<s[1].length;k++)vias.push([m(s[1][k-1]),m(s[1][k]),s[0]===7?2.1:1.6])
  for(const p of d[1])predios.push([p[0],p[3].map(m)])
 }
 return {vias,predios}
}
const suelos=[],tramos=[]
for(const [nombre,ids,piso,cierre] of conjuntos){
 let pts=[]
 const tramo=Array.isArray(ids)?null:ids
 if(tramo)for(const x of [tramo.x[0],(tramo.x[0]+tramo.x[1])/2,tramo.x[1]]){let z=0;for(let k=0;k<4;k++)z=alEje(x,z)[1][1];pts.push([x,z+tramo.lado*30])}
 else for(const id of ids){assertPredio(id);const [,r]=buscar(id);pts.push(...r)}
 // Recorrer el eje entre los extremos del conjunto y buscar, hacia los edificios, la primera línea libre.
 const c=pts.reduce((s,p)=>[s[0]+p[0]/pts.length,s[1]+p[1]/pts.length],[0,0]),[,q]=alEje(...c),L=hypot(c[0]-q[0],c[1]-q[1]),n=[(c[0]-q[0])/L,(c[1]-q[1])/L],u=[-n[1],n[0]]
 const t=pts.map(p=>(p[0]-q[0])*u[0]+(p[1]-q[1])*u[1]),t0=min(...t)-2,t1=max(...t)+2,{vias,predios}=entorno(...c),mios=new Set(tramo?[]:ids)
 const linea=[]
 for(let i=0,N=ceil((t1-t0)/(tramo?4:6));i<=N;i++){
  const s=t0+(t1-t0)*i/N,base=alEje(q[0]+u[0]*s,q[1]+u[1]*s)[1]
  let d=8;const P=k=>[base[0]+n[0]*k,base[1]+n[1]*k],libre=k=>!vias.some(([a,b,w])=>aSeg(P(k),a,b)<w)
  // La última franja ocupada antes del edificio manda.
  const tope=(()=>{for(let k=10;k<(tramo?.fondo??75);k+=.5)if(predios.some(([id,r])=>pisa(r,...P(k))))return k;return tramo?.fondo??60})()
  for(let k=8;k<tope;k+=.25)if(!libre(k))d=k
  d+=.5;if(tope-d<1.4||d>48){linea.push(null);continue}
  linea.push({a:P(d),b:P(tramo?tope:min(tope+9,d+26)),ocupado:predios.some(([id,r])=>!mios.has(id)&&pisa(r,...P(d+1)))})
 }
 // Trozos seguidos de más de dos puntos.
 let tira=[];const cerrar=()=>{if(tira.length>2){
  if(piso)suelos.push([piso,[...tira.map(p=>p.a.map(r1)),...tira.map(p=>p.b.map(r1)).reverse()]])
  if(cierre){const l=tira.map(p=>p.a.map(r1)),k=l.length>>1;for(const g of l.length>5?[l.slice(0,k),l.slice(k)]:[l])if(g.length>1)tramos.push({nombre,puntos:g,...cierre,dentro:c.map(r1)})}
 }tira=[]}
 for(const p of linea){if(!p||p.ocupado)cerrar();else tira.push(p)}
 cerrar()
}
function buscar(id){for(let i=-39;i<0;i++)for(let j=-5;j<8;j++){const p=dato(i+'_'+j)?.[1].find(p=>p[0]===id);if(p)return [id,p[3].map(m)]}return null}
function assertPredio(id){if(!buscar(id))throw Error('sin predio '+id)}
writeFileSync(raiz+'dist/calle80Franjas.js','// Generado por source/calle80/franjas.mjs: antejardines y patios de los conjuntos de la Calle 80, [piso, contorno].\nexport const franjas80=[\n'+suelos.map(s=>JSON.stringify(s)).join(',\n')+'\n]\n')
writeFileSync(raiz+'source/predios/cerramientos/calle80.json',JSON.stringify({predio:'Conjuntos de la Calle 80',fuente:'Tipo de cierre visto en fotos de calle, nov-2024 a mar-2026; línea calculada por source/calle80/franjas.mjs.',dentro:tramos[0].dentro,tramos},null,1)+'\n')
console.log(suelos.length,'franjas',tramos.length,'tramos',round(tramos.reduce((s,t)=>s+t.puntos.slice(1).reduce((a,p,i)=>a+hypot(p[0]-t.puntos[i][0],p[1]-t.puntos[i][1]),0),0)),'m')
