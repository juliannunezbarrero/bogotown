// Obras de Rogelio Salmona (dist/salmona.js): volumen en su lote, escalones, patios abiertos y nada sobre la calzada.
//   node source/prueba_salmona.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p),dist)))
const S=await import('../dist/salmona.js').catch(()=>null)
assert.ok(S,'Las obras de Salmona no tienen módulo: siguen los volúmenes anteriores')
const D=await import('../dist/salmonaDatos.js'),sedes=await readFile(new URL('sedes.js',dist),'utf8')
const materiales=new Set(['ladrilloFoto','solid','glass','pavers','cement','estanque','steel','grass'])
const dentro=(p,x,z)=>{let d=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if(p[i][1]>z!==p[j][1]>z&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])d=!d;return d}
const aSeg=([x,z],a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*w)/(u*u+w*w||1)));return Math.hypot(x-a[0]-u*t,z-a[1]-w*t)}
const aBorde=(p,q)=>p.reduce((m,a,i)=>Math.min(m,aSeg(q,a,p[(i+1)%p.length])),1e9)
async function celda(id){
 for(const c of ['urbana/','norte/',''])try{
  const d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+c+id+'.bin',dist))))
  for(const p of [...d[0],...d[1]])p[3]=p[3].map(q=>[q[0]/10,q[1]/10])
  // Sólo lo que carga el juego: la página de la celda y las que pide el módulo.
  const [i,j]=id.split('_').map(Number);await cargarPagina(i*256,j*256-115);await S.prepararCelda(id)
  return d
 }catch(e){if(e.code!=='ENOENT')throw e}
}
// Caras de una celda en cotas absolutas.
function caras(id,n,d){
 const r=[],b={face(m,p,c,uv){
  assert.ok(materiales.has(m),m);assert.ok(p.length===3||p.length===4);assert.ok(p.flat().every(Number.isFinite),id);assert.ok(!uv||uv.length===p.length*2)
  r.push([m,p.map(([x,y,z])=>[x,y+altura(x,z),z])])
 }}
 for(const _ of S.dibujar(b,{id},n,d,altura,T));return r
}
const tri=r=>r.reduce((s,[,p])=>s+p.length-2,0)
const cima=(r,p,m=0)=>r.reduce((h,[,q])=>{const x=q.reduce((s,v)=>s+v[0]/q.length,0),z=q.reduce((s,v)=>s+v[2]/q.length,0);return dentro(p,x,z)||m&&aBorde(p,[x,z])<m?Math.max(h,...q.map(v=>v[1])):h},-1e9)
const calzadas=d=>d[0].filter(v=>v[1]>0&&!/servicio/.test(v[2])).flatMap(v=>v[3].slice(1).map((b,i)=>[v[3][i],b,v[0]/100]))
function libreDeCalle(r,d,margen=.9,alto=5){
 const vias=calzadas(d)
 for(const [,q] of r)for(const [x,y,z] of q)if(y-altura(x,z)<alto)for(const [a,b,w] of vias)assert.ok(aSeg([x,z],a,b)>w+margen,'sobre la calzada o el andén '+[x,z].map(v=>v.toFixed(1)))
}
// El juego no dibuja la espalda de una cara: pisos y cubiertas miran hacia arriba; sólo los cielos rasos, hacia abajo.
const cielos=new Set(['#a08a7c','#8f7157','#6d6a62','#77766c','#a5968a','#9d968a','#8c6a55','#aaa497','#8d684b','#9c5b3c','#a0603f','#59656a','#d3cfc4'])
function deFrente(id,n,d){
 let abajo=0;const mal=new Map(),b={face(m,p,c){
  const q=p.slice(0,3).map(([x,y,z])=>[x,y+altura(x,z),z]),u=q[1].map((v,k)=>v-q[0][k]),v=q[2].map((w,k)=>w-q[0][k])
  const N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],L=Math.hypot(...N)
  if(L>1e-9&&N[1]/L<-.25){if(cielos.has(c))abajo++;else mal.set(m+' '+c,q[0].map(w=>w.toFixed(1))+'')}
 }}
 for(const _ of S.dibujar(b,{id},n,d,altura,T));assert.equal(mal.size,0,'de espaldas en '+id+': '+JSON.stringify([...mal]));return abajo
}
for(const id of ['7_28','7_37',...D.santaFe.map(m=>m.celda),'-3_3','6_28','6_27','5_4','-5_24','8_35','-10_15']){const d=await celda(id);for(const n of [0,1,2])deFrente(id,n,d)}
// La celda como la arma el juego: visto desde arriba, en toda la escalinata manda un peldaño y no el pasto ni un sendero.
{
 globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
 globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
 const {preparar}=await import('./prueba_carga.mjs'),{construirSector,mats,limpiar}=await preparar(false),{eje}=D.escalinata,puntos=[]
 for(let i=1;i<eje.length;i++){const [a,b]=[eje[i-1],eje[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let u=1;u<l-3;u+=.9)for(const v of [-2,-.8,.8,2])puntos.push({x:a[0]+(b[0]-a[0])*u/l+(b[1]-a[1])/l*v,z:a[1]+(b[1]-a[1])*u/l+(a[0]-b[0])/l*v,y:-1e9})}
 for(const o of (await construirSector('7_28',2)).children){
  if(!o.isMesh||o.isInstancedMesh||[mats.follaje,mats.trunk].includes(o.material))continue
  const p=o.geometry.attributes.position.array,ix=o.geometry.index.array
  for(let k=0;k<ix.length;k+=3){
   const [a,b,c]=[ix[k]*3,ix[k+1]*3,ix[k+2]*3];if(p[a]<1766||p[a]>1842||p[a+2]<7150||p[a+2]>7186)continue
   const D2=(p[b+2]-p[a+2])*(p[c]-p[a])-(p[b]-p[a])*(p[c+2]-p[a+2]);if(D2<=1e-9)continue // de espaldas o vertical
   for(const q of puntos){
    const v=((q.x-p[a])*-(p[c+2]-p[a+2])+(q.z-p[a+2])*(p[c]-p[a]))/D2,w=((q.x-p[a])*(p[b+2]-p[a+2])-(q.z-p[a+2])*(p[b]-p[a]))/D2
    if(v<0||w<0||v+w>1)continue
    const y=p[a+1]+v*(p[b+1]-p[a+1])+w*(p[c+1]-p[a+1]);if(y>q.y&&y<altura(q.x,q.z)+1.5){q.y=y;q.m=o.material}
   }
  }
 }
 const tapados=puntos.filter(q=>q.m!==mats.pavers);assert.equal(tapados.length,0,tapados.length+' de '+puntos.length+' puntos de la escalinata sin peldaño a la vista')
 for(const q of puntos)assert.ok(q.y-altura(q.x,q.z)<.36,'peldaño muy alto')
 console.log('Escalinata a la vista en',puntos.length,'puntos');await limpiar()
}
// --- Torres del Parque
{
 const id='7_28',d=await celda(id);assert.ok(sedes.includes("-10_15 -3_3 -5_24 5_4 6_27 6_28 7_28 7_37 7_38 8_35 8_37 8_38'),()=>import('./salmona.js')"),'celda')
 const {parqueA:A,parqueB:B,parqueC:C}=D
 for(const t of [A,B,C]){
  assert.ok(S.sustituye(t.id,id)&&!S.sustituye(t.id,'0_0'))
  const real=d[1].find(p=>p[0]===t.id)[3],aqui=t.p
  for(const q of aqui.slice(0,60))assert.ok(dentro(real,...q)||aBorde(real,q)<.45,'planta fuera de Catastro '+t.id+' '+q)
 }
 const cuentas=[]
 for(const n of [0,1,2]){
  const r=caras(id,n,d);cuentas.push(tri(r));libreDeCalle(r,d)
  // Los módulos de B y C bajan de a dos pisos hacia el parque; la torre A no se adelgaza.
  for(const t of [B,C]){
   const y0=altura(...t.suelo),alturas=t.modulos.map(([,fr])=>{const [a,b]=[t.p[fr[0][0]],t.p[fr[0][1]]],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];return Math.max(...r.filter(([k,q])=>k==='ladrilloFoto'&&q.length===4&&q.some(v=>Math.hypot(v[0]-a[0],v[2]-a[1])<.05)&&q.some(v=>Math.hypot(v[0]-b[0],v[2]-b[1])<.05)).flatMap(([,q])=>q.map(v=>v[1])))-y0})
   for(let i=2;i<alturas.length;i++)assert.ok(alturas[i-1]-alturas[i]>4&&alturas[i-1]-alturas[i]<7,'escalón '+t.id+' '+alturas.map(v=>v.toFixed(0)))
   assert.ok(alturas[0]/alturas.at(-1)>2.3,'silueta sin escalonar '+t.id)
  }
  const alto=cima(r,A.p,1)-altura(...A.suelo);assert.ok(alto>100&&alto<118,'torre A de '+alto)
  // El patio de la C queda abierto: sólo la fuente, a menos de un metro y medio.
  for(const [,q] of r)for(const v of q)if(Math.hypot(v[0]-C.patio[0],v[2]-C.patio[1])<6)assert.ok(v[1]-altura(...C.patio)<1.5,'patio ocupado')
 }
 // Tope: con Santamaría, de lejos y a media distancia pesa menos que el módulo anterior (11.654 y 18.852).
 assert.ok(cuentas[0]<8000&&cuentas[1]<13000&&cuentas[2]<30000,cuentas+'')
 // Peldaños por encima del suelo y a menos de un palmo de los pies.
 const r=caras(id,2,d);let h=0
 for(const [m,q] of r)if(m==='pavers'){const x=q.reduce((s,v)=>s+v[0]/4,0),z=q.reduce((s,v)=>s+v[2]/4,0),y=q.reduce((s,v)=>s+v[1]/4,0),e=y-altura(x,z);assert.ok(e>-.03&&e<.4,'peldaño a '+e);h++}
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 for(const z of d[2])z[1]=z[1].map(q=>[q[0]/10,q[1]/10])
 S.arboladoOnce(id,d);const antes=JSON.stringify(d);S.arboladoOnce(id,d);assert.equal(JSON.stringify(d),antes,'suelos idempotentes')
 // Ni el sendero ni el bosque tapan los peldaños.
 {const {eje}=D.escalinata;for(let i=1;i<eje.length;i++)for(let k=1;k<10;k++){
  const q=[0,1].map(c=>eje[i-1][c]+(eje[i][c]-eje[i-1][c])*k/10)
  if(Math.hypot(q[0]-1769.3,q[1]-7178)<4)continue // al pie se juntan los demás senderos
  for(const [t,r,m] of d[2])if(m!=='mapa'){if(t>=6)for(let j=1;j<r.length;j++)assert.ok(aSeg(q,r[j-1],r[j])>2.6,'sendero sobre la escalinata '+q);else if(r.length>2)assert.ok(!dentro(r,...q)&&aBorde(r,q)>2.6,'pasto sobre la escalinata '+q)}
 }}
 const e=D.escalinata,muros=[];S.murosInstitucionales(id,(...m)=>muros.push(m))
 for(const [x,z] of d[3])for(let i=1;i<e.eje.length;i++)assert.ok(aSeg([x,z],e.eje[i-1],e.eje[i])>e.semi,'árbol en la escalinata '+[x,z])
 // El eje de la escalinata queda libre y sus muros bajos sí estorban.
 const choca=(x,z)=>muros.some(([a,b,w,l,f])=>{const u=x-a,v=z-b,p=u*Math.cos(f)+v*Math.sin(f),q=v*Math.cos(f)-u*Math.sin(f);return Math.abs(p)<w/2+.3&&Math.abs(q)<l/2+.3})
 for(let i=1;i<e.eje.length;i++)for(let k=0;k<=10;k++){const [a,b]=[e.eje[i-1],e.eje[i]],q=[a[0]+(b[0]-a[0])*k/10,a[1]+(b[1]-a[1])*k/10];assert.ok(!choca(...q),'escalinata tapada '+q)}
 assert.ok(muros.length>=8&&choca(...C.patio))
 assert.ok(h>100,'sin escalinata')
 console.log('Torres del Parque',cuentas.join(' / ')+' triángulos, '+h/2+' peldaños')
}
// --- Archivo General de la Nación
{
 const id='7_37',d=await celda(id),A=D.archivo,g=A.giro,mundo=([e,n])=>[A.centro[0]+e*Math.cos(g)+n*Math.sin(g),A.centro[1]+e*Math.sin(g)-n*Math.cos(g)]
 const norte=A.norte.map(mundo),sur=A.sur.map(mundo),real=d[1].filter(p=>A.ids.includes(p[0])).map(p=>p[3])
 assert.equal(real.length,A.ids.length);for(const i of A.ids)assert.ok(S.sustituye(i,id))
 for(const q of [...norte,...sur])assert.ok(real.some(p=>dentro(p,...q)||aBorde(p,q)<2.9),'fuera de los lotes del Archivo '+q.map(v=>v.toFixed(1)))
 for(const p of d[1])if(!A.ids.includes(p[0]))for(const q of [...norte,...sur])assert.ok(!dentro(p[3],...q),'encima del predio '+p[0])
 // Se entra a pie desde la Carrera 6 por la ochava hasta el centro del patio; el resto del anillo es muro.
 const solidos=A.ids.flatMap(i=>S.huellasCentro(i)),libre=(q,m)=>solidos.every(p=>!dentro(p,...q)&&aBorde(p,q)>m)
 for(let t=0;t<=1;t+=.05)assert.ok(libre(mundo([20*(1-t),20*(1-t)]),t>.95?1:.45),'pasadizo cerrado en '+t)
 for(const a of [0,2,3,4,5])assert.ok(!libre(mundo([14*Math.cos(a),14*Math.sin(a)]),.1),'anillo abierto en '+a)
 const cuentas=[]
 for(const n of [0,1,2]){
  const r=caras(id,n,d);cuentas.push(tri(r));libreDeCalle(r,d,.2) // la Carrera 6 del mapa pasa a menos de un metro del lote de Catastro
  const suelo=altura(...mundo([20,22])),alto=cima(r,sur)-suelo;assert.ok(alto>11&&alto<14.5,'Archivo de '+alto) // antes: torres de catorce pisos
  // Patio a cielo abierto: nada por encima del piso.
  for(const [,q] of r)for(const v of q)if(Math.hypot(v[0]-A.centro[0],v[2]-A.centro[1])<A.patio-.6)assert.ok(v[1]-altura(v[0],v[2])<.4,'patio cubierto')
 }
 assert.ok(cuentas[0]<1300&&cuentas[1]<2600&&cuentas[2]<14000,cuentas+'')
 console.log('Archivo General',cuentas.join(' / ')+' triángulos')
}
// --- Nueva Santa Fe: tres manzanas de barras con patios abiertos (antes, bloques macizos)
for(const m of D.santaFe){
 const d=await celda(m.celda),lote=d[1].find(p=>p[0]===m.id)[3],huellas=S.huellasCentro(m.id);assert.ok(S.sustituye(m.id,m.celda))
 assert.ok(sedes.includes(m.celda))
 for(const h of huellas.slice(0,m.barras.length))for(const q of h.slice(0,2))assert.ok(dentro(lote,...q)||aBorde(lote,q)<1.6,'barra fuera del lote '+m.celda+' '+q)
 for(const p of d[1])if(p[0]!==m.id)for(const h of huellas)for(const q of h)assert.ok(!dentro(p[3],...q),'encima del predio '+p[0])
 for(const [a,b,c,e] of m.patios)assert.ok(huellas.slice(0,m.barras.length).every(h=>!dentro(h,(a+c)/2,(b+e)/2)),'patio macizo')
 const cuentas=[];for(const h of huellas)for(const q of h)assert.ok(altura(...q)>50,'relieve sin cargar '+q)
 for(const n of [0,1,2]){
  const r=caras(m.celda,n,d);cuentas.push(tri(r));libreDeCalle(r,d,.5,2.6) // los balcones vuelan sobre el andén desde el segundo piso
  for(const h of huellas.slice(0,m.barras.length)){const alto=cima(r,h)-Math.max(...h.map(q=>altura(...q)));assert.ok(alto>9&&alto<18,'barra de '+alto)} // va escalonada: se mide en su esquina alta
  if(n)for(const [a,b,c,e] of m.patios)assert.ok(r.some(([k,q])=>k==='grass'&&q.some(v=>v[0]>a&&v[0]<c&&v[2]>b&&v[2]<e)),'patio sin pasto')
 }
 assert.ok(cuentas[0]<2000&&cuentas[1]<8500&&cuentas[2]<25000,cuentas+'')
 console.log('Nueva Santa Fe',m.celda,cuentas.join(' / ')+' triángulos')
}
// --- El Polo: hilera curva y hilera escalonada en su lote, con el patio de parqueo libre
{
 const P=D.polo,d=await celda(P.celda),lotes=P.ids.map(i=>d[1].find(p=>p[0]===i)[3]);
 for(const i of P.ids)assert.ok(S.sustituye(i,P.celda))
 for(const [i,[p]] of P.cuerpos.entries())for(const q of p)assert.ok(dentro(lotes[i<P.porCurva?0:1],...q)||aBorde(lotes[i<P.porCurva?0:1],q)<1.6,'cuerpo fuera del lote '+q)
 assert.deepEqual(P.ids.map(i=>S.huellasCentro(i).length),[6,5])
 const cuentas=[]
 for(const n of [0,1,2]){
  const r=caras(P.celda,n,d);cuentas.push(tri(r));libreDeCalle(r,d)
  for(const [p] of P.cuerpos){const q=[(p[0][0]+p[2][0])/2,(p[0][1]+p[2][1])/2],alto=cima(r,p)-altura(...q);assert.ok(alto>10&&alto<14,'El Polo de '+alto)}
 }
 assert.ok(cuentas[0]<1000&&cuentas[1]<1600&&cuentas[2]<6000,cuentas+'')
 console.log('El Polo',cuentas.join(' / ')+' triángulos')
}
// --- Sociedad Colombiana de Arquitectos: torre girada con ventanas en las esquinas, fuera de las escaleras de la calle 27
{
 const A=D.sca,d=await celda(A.celda),lote=d[1].find(p=>p[0]===A.id)[3];assert.ok(S.sustituye(A.id,A.celda))
 for(const h of S.huellasCentro(A.id))for(const q of h){
  assert.ok(dentro(lote,...q)||aBorde(lote,q)<.9,'fuera del lote '+q)
  assert.ok(aSeg(q,[1587.8,7099.9],[1610.1,7092.5])>2.45,'sobre las escaleras de la calle 27 '+q)
 }
 const cuentas=[]
 for(const n of [0,1,2]){
  const r=caras(A.celda,n,d);cuentas.push(tri(r));libreDeCalle(r,d)
  const alto=Math.max(...r.flatMap(([,q])=>q.map(v=>v[1])))-altura(...A.suelo);assert.ok(alto>55&&alto<68,'torre de '+alto)
  assert.ok(r.filter(([m])=>m==='glass').length>=A.pisos*9,'sin ventanas de esquina')
 }
 assert.ok(cuentas[0]<700&&cuentas[1]<1500&&cuentas[2]<3500,cuentas+'')
 console.log('Sociedad de Arquitectos',cuentas.join(' / ')+' triángulos')
}
// --- Centro Cultural García Márquez: plaza redonda abierta bajo el anillo y segundo patio con agua (antes, un bloque macizo)
{
 const A=D.garciaMarquez,d=await celda(A.celda),lote=d[1].find(p=>p[0]===A.id)[3],h=S.huellasCentro(A.id);assert.ok(S.sustituye(A.id,A.celda))
 for(const p of h)for(const q of p)assert.ok(dentro(lote,...q)||aBorde(lote,q)<1.5||Math.abs(Math.hypot(q[0]-A.c1[0],q[1]-A.c1[1])-A.R1)<1,'fuera del lote '+q)
 // Desde la esquina de la Calle 11 con Carrera 6 se camina hasta el centro de la plaza y su anillo.
 const columnas=[];S.murosInstitucionales(A.celda,(x,z)=>columnas.push([x,z]));assert.equal(columnas.length,15)
 for(let k=0;k<=20;k++){const q=[1899.5+(A.c1[0]-1899.5)*k/20,8913.3+(A.c1[1]-8913.3)*k/20];assert.ok(columnas.every(c=>Math.hypot(c[0]-q[0],c[1]-q[1])>.9),'columna en el paso');assert.ok(h.every(p=>!dentro(p,...q)&&aBorde(p,q)>.5),'plaza cerrada '+q)}
 const cuentas=[]
 for(const n of [0,1,2]){
  const r=caras(A.celda,n,d);cuentas.push(tri(r));libreDeCalle(r,d,.4)
  for(const [,q] of r)for(const v of q)if(Math.hypot(v[0]-A.c1[0],v[2]-A.c1[1])<A.r1-.5)assert.ok(v[1]-altura(v[0],v[2])<1.2,'plaza cubierta')
  for(const [m,q] of r)if(m!=='glass')for(const v of q)if(Math.hypot(v[0]-A.c2[0],v[2]-A.c2[1])<A.r2-.5)assert.ok(v[1]-altura(v[0],v[2])<1.6,'patio de agua tapado')
 }
 assert.ok(cuentas[0]<900&&cuentas[1]<2700&&cuentas[2]<8000,cuentas+'')
 console.log('García Márquez',cuentas.join(' / ')+' triángulos')
}
// --- Biblioteca Virgilio Barco: tambor con pérgola, corona alta y linterna (antes, un disco de menos de nueve metros)
{
 const B=D.barco,d=await celda(B.celda),lote=d[1].find(p=>p[0]===2214811136)[3],cuentas=[]
 for(const p of [B.sala,B.auditorio,B.vestibulo])for(const q of p)assert.ok(dentro(lote,...q)||aBorde(lote,q)<3.6,'ala fuera de la huella '+q)
 for(const n of [0,1,2]){
  const r=caras(B.celda,n,d);cuentas.push(tri(r));libreDeCalle(r,d)
  const y0=altura(...B.c),enAnillo=(a,b,h)=>r.some(([,q])=>q.every(v=>{const R=Math.hypot(v[0]-B.c[0],v[2]-B.c[1]);return R>a&&R<b&&v[1]-y0>h&&v[2]<B.c[1]}))
  assert.ok(enAnillo(16,28,12)&&enAnillo(31,37,9.5)&&enAnillo(40,44,7)&&!enAnillo(44.5,62,3),'silueta sin escalones')
 }
 assert.ok(cuentas[0]<2200&&cuentas[1]<2800&&cuentas[2]<8000,cuentas+'')
 console.log('Virgilio Barco',cuentas.join(' / ')+' triángulos')
}
console.log('Salmona: correcto')
