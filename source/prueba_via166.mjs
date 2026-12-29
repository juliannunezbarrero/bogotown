// La Calle 166 a ras de suelo: pintura dentro de la calzada, bultos fuera de ella, andén con paso libre y el monte del parque.
import assert from 'node:assert/strict'
import {comprobar,T,altura} from './calle166/comprobar.mjs'
import {via166,via54C,via55A,dentro,celdaDe} from '../dist/calle166Piezas.js'
const r=await comprobar('via166',{tope:[700,5000,20000]}),{PARQUE,DROGUERIA,ARBOLES,bultos,pisoVia}=r.mod,{hypot,min,max,abs}=Math

// Pintura: toda a ras de calzada y dentro de ella; nada con bulto entre la calzada y los 4 metros (eso lo mira `comprobar`).
let pintadas=0,altas=0
for(const id of r.celdas)for(const n of [1,2]){
 const lote={rod(){},box(){},face(m,p){if(m!=='paint')return;pintadas++
  for(const [x,y,z] of p){assert.ok(y>.205&&y<.24,'Pintura a cota '+y);assert.ok(r.enVia(x,z,.08),`${id} pintura fuera de la calzada en ${x.toFixed(1)},${z.toFixed(1)}`)}}}
 for(const _ of r.mod.dibujar(lote,{id},n,r.datos[id],altura,T,{corriente:{}}));
}
assert.ok(pintadas>1200,'Falta pintura: '+pintadas)
// Lo que se levanta sobre el andén (hasta 2 m) no pisa la calzada, ni un centímetro.
for(const id of r.celdas){const mira=(m,p)=>{if(m==='hilo'||m==='paint')return;for(const [x,y,z] of p)if(y>.36&&y<4){altas++;assert.ok(!r.enVia(x,z,-.02),m+' estorba la calzada en '+[x,y,z])}}
 for(const _ of r.mod.dibujar({face:mira,rod(m,c,a,b){mira(m,[a,b])},box(){}},{id},2,r.datos[id],altura,T,{corriente:{}}));}

// Monte del parque: tupido, y ninguno sobre andén, calzada o cancha.
const cancha=[[-4030.3,-6771.4],[-4021.2,-6749.3],[-4009.3,-6754.4],[-4018.6,-6776.4]],todos=r.datos['-16_-26'][3],aParque=([x,z])=>{const [a,b]=[PARQUE.a,PARQUE.b],X=x-PARQUE.C[0],Z=z-PARQUE.C[1],D=a[0]*b[1]-a[1]*b[0];return [(X*b[1]-Z*b[0])/D,(a[0]*Z-a[1]*X)/D]}
const monte=todos.filter(([x,z])=>x>-4030&&x<-3990&&z>-6799&&z<-6758)
assert.ok(monte.length>=25,'Pocos árboles en la esquina del parque: '+monte.length)
assert.ok(monte.every(a=>a[2]>=11),'Hay árboles bajos en la esquina')
for(const a of todos){const [u,v]=aParque(a);if(u<0||v<0||u>62||v>66)continue
 assert.ok(u>3.2&&v>3.6,'Árbol sobre el andén: '+a);assert.ok(!r.enVia(a[0],a[1],.3),'Árbol en la calzada');assert.ok(!dentro(a[0],a[1],cancha),'Árbol en la cancha: '+a)}
// Las copas se tocan: ninguno queda a más de 7 m de otro.
for(const a of monte)assert.ok(todos.some(b=>b!==a&&hypot(a[0]-b[0],a[1]-b[1])<7),'Árbol suelto: '+a)
assert.equal(todos.length,new Set(todos.map(a=>a[0]+','+a[1])).size)

// Paso libre: en cada bulto, del sardinel o de la fachada queda al menos 1,2 m; se mide a lo ancho del andén.
const pasos=[];for(const [p,l,w,[u,v]] of bultos){
 const lineas=[[via166,'166'],[via54C,'54C'],[via55A,'55A']].map(([e])=>({e,q:e.de(...p)})).filter(({q})=>abs(q.o)>3.5&&abs(q.o)<9).sort((a,b)=>a.q.d-b.q.d);assert.ok(lineas.length,'Bulto lejos del andén '+p)
 const {e,q}=lineas[0],g=Math.sign(q.o);let libre=0,seguido=0
 // El andén va de 3,7 m del eje hasta el lote más cercano o hasta donde empieza la tierra del parque.
 for(let o=3.7;o<9;o+=.05){const x=e.F(q.s,o*g),c=r.choca(x,0)||r.datos[celdaDe(p)][1].some(k=>dentro(x[0],x[1],k[3]));if(aParque(x)[0]>2.9&&aParque(x)[1]>3.2)break;seguido=c?0:seguido+.05;libre=max(libre,seguido)}
 pasos.push(libre);assert.ok(libre>=1.2,`Andén cerrado en ${p.map(v=>v.toFixed(1))}: ${libre.toFixed(2)} m`)}
assert.equal(r.muros.length,bultos.length)

// Esquinas redondeadas en el sardinel de la celda, y el asfalto sólo en la 55A.
const sardinel=r.datos['-16_-26'][4].flat();for(const E of [PARQUE,DROGUERIA]){assert.ok(!sardinel.some(p=>hypot(p[0]/10-E.C[0],p[1]/10-E.C[1])<.3),'Quedó la punta del sardinel');assert.ok(E.arco().every(q=>sardinel.some(p=>hypot(p[0]/10-q[0],p[1]/10-q[1])<.01)))}
assert.equal(pisoVia('Calle 166',-3900,-6839),null);assert.equal(pisoVia('Carrera 55A',-3996,-6804)[0],'road')
assert.equal(pisoVia('Carrera 55A',-3955,-6663),null);assert.equal(pisoVia('Carrera 55A',-4084,-7142),null) // cambia en los cruces
console.log(`Calle 166 a ras de suelo: ${monte.length} árboles en la esquina del parque (${ARBOLES.length} sembrados), ${pintadas} caras de pintura en su sitio, paso libre mínimo ${min(...pasos).toFixed(2)} m, turno ${r.turno}, caras ${JSON.stringify(r.caras)}.`)
