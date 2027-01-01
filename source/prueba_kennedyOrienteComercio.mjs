// Calles comerciales del oriente de Kennedy: oficios variados sin repetir entre vecinos, vitrina propia para cada aviso, tableros por
// encima de la cabeza, y gente y puestos en el andén o en el parque, con tope por celda.
//   node source/prueba_kennedyOrienteComercio.mjs        VER=1 muestra el resumen por calle
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:2048,height:2048,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs'),{cargar,limpiar}=await preparar(false)
try{
 const [T,casas,{celdasCasas},C,G,K]=await Promise.all(['three.module.min','casasPopulares','casasIndice','kennedyOrienteComercio','kennedyOrienteGente','kennedyOrienteCalles'].map(cargar))
 const base=new URL('../dist/',import.meta.url),datos={}
 const leer=async id=>datos[id]??=await (async()=>{for(const c of ['urbana/','','norte/']){const b=await readFile(new URL('ciudad/'+c+id+'.bin',base)).catch(()=>null);if(!b)continue;const d=JSON.parse(gunzipSync(b));for(const k of [0,1])for(const p of d[k])p[3]=p[3].map(q=>[q[0]/10,q[1]/10]);for(const z of d[2])z[1]=z[1].map(q=>[q[0]/10,q[1]/10]);for(const a of d[3]){a[0]/=10;a[1]/=10}return d}})()
 const celda=(x,z)=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256),celdas=new Set(),plano=()=>0
 for(const k in K.ejes)for(const [a,b,c,d] of K.ejes[k])for(let t=0;t<=1;t+=.1)celdas.add(celda(a+(c-a)*t,b+(d-b)*t))
 // --- Comercio ---
 const cuenta={},fila=[];let n=0
 for(const id of celdas){
  if(!['obKennedy','obVillaRio'].includes(celdasCasas.get(id)?.[1]))continue
  const d=await leer(id);await casas.prepararCelda(id);const caras=[0,0,0]
  for(const nivel of [0,1,2]){const b={face(m,p){caras[nivel]++;for(const q of p)assert.ok(q.every(Number.isFinite),'punto roto en '+id)},box(){},rod(){}};for(const _ of casas.dibujar(b,{id},nivel,{0:d[0],1:d[1],3:[]},plano,T,{carpinteria:{},pielPopular:{}}));}
  assert.ok(caras[0]<caras[1]&&caras[1]<caras[2]*.6,'la versión de lejos de '+id+' pesa casi lo mismo: '+caras)
  for(const p of d[1]){const q={B:{},comercio:1};C.vestirComercio(q,{r:()=>.3,predio:p});if(!q.calle_alqueria)continue;n++;const o=q.comercio?q.oficio_alqueria:'casa';fila.push([q.calle_alqueria+q.puesto_alqueria[1],q.puesto_alqueria[0],o]);(cuenta[q.calle_alqueria]??={})[o]=(cuenta[q.calle_alqueria][o]??0)+1}
 }
 for(const k in C.calles){assert.ok(K.ejes[k]?.length,'sin eje: '+k);assert.ok(cuenta[k],'sin casas en '+k);const m=Object.values(cuenta[k]).reduce((a,b)=>a+b,0);assert.ok(m>=20,'pocas casas en '+k+': '+m);assert.ok(Object.keys(cuenta[k]).length>=5,'pocos oficios en '+k)}
 fila.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]-b[1]);const iguales=fila.filter((f,i)=>i&&f[2]!=='casa'&&f[0]===fila[i-1][0]&&f[2]===fila[i-1][2]).length
 assert.ok(iguales<fila.length*.15,'vecinos con el mismo oficio: '+iguales+' de '+fila.length)
 // --- Vitrinas y letras: cada oficio de una calle tiene su fondo de local propio, y cada letra de sus avisos, trazo ---
 const col=c=>({c,multiplyScalar(){return this},clone(){return this},multiply(){return this}}),dibujado=o=>{const l=[];C.vitrina({n:2,cara:(m,c,a,e,y,h,d)=>l.push(['cara',c.c,a,e,y,h,d]),poner:(p,s,y,d,w,h)=>l.push(['pieza',p,s-w/2,s+w/2,y,y+h,d]),col,lejos:.03},o,0,3,0,77);return l}
 const area=q=>q.reduce((s,[a,b],i)=>{const [c,e]=q[(i+1)%q.length];return s+a*e-b*c},0),firmas=new Map()
 for(const k in C.calles)for(const o of new Set(C.calles[k].rubros.split(' '))){
  assert.ok(C.oficios[o],'oficio sin ficha: '+o);const l=dibujado(o);assert.ok(l.length>=1&&(l.length>=8||l.some(q=>/^(b?ca_|t\d|gr_)/.test(q[1]))),'vitrina vacía: '+o)
  for(const [,q,a,e,y,h] of l)assert.ok(a>-1.62&&e<1.62&&y>-.01&&h<2.36,`la vitrina de ${o} se sale: ${q} ${[a,e,y,h]}`)
  firmas.set(o,JSON.stringify(l.map(q=>q.slice(0,2))))
  for(const w of C.oficios[o].slice(2))for(const c of w.normalize('NFD'))if(c!==' ')assert.ok(C.palabra('I'+(c==='\u0301'||c==='\u0303'?'A':'')+c).trazos.length>1+(c==='\u0301'||c==='\u0303'?3:0),'letra sin trazo: '+c+' en '+w)
  for(const w of C.oficios[o].slice(2))for(const q of C.palabra(w).trazos)assert.ok(area(q)>0,'trazo al revés en '+w)
 }
 for(const [a,b] of [['bar','viveres'],['telas','ropa'],['cortinas','telas'],['panaderia','drogueria'],['billar','bar'],['hierros','ferreteria']])assert.notEqual(firmas.get(a),firmas.get(b),`${a} y ${b} muestran lo mismo`)
 // Cada primer piso, probado solo: tableros sobre 2,2 m, toldos sobre 1,85 y nada más allá de 1,2 m de la pared ni fuera del frente.
 for(const k in C.calles){const [a,b,c,d]=K.ejes[k].reduce((m,q)=>Math.hypot(q[2]-q[0],q[3]-q[1])>Math.hypot(m[2]-m[0],m[3]-m[1])?q:m),l=Math.hypot(c-a,d-b),u=(c-a)/l,v=(d-b)/l
  for(let id=1;id<60;id++){const visto=[],q={calle_alqueria:k,oficio_alqueria:C.calles[k].rubros.split(' ')[0],turno_alqueria:id,lado_alqueria:id&1,comercio:1,tipo:'panete',puerta:'p0',B:{toldos:['#ffffff']}}
   const hecho=C.localComercio({q,n:2,L:7,vuelo:.5,pisos:3,x:a+u*(l/2-3.5),z:b+v*(l/2-3.5),u,v,id,principal:true,lejos:.02,andenEn:plano,col,poner:(p,s,y,o,w,h)=>visto.push([s-w/2,y,o,0],[s+w/2,y+h,o,0]),losa(){},b:{face:(m,p)=>visto.push(...p.map(q=>[...q,1]))},P:(s,y,o=0)=>[s,y,o],cara:(m,c,a,e,y,h,o=0)=>visto.push([a,y,o,1],[e,h,o,1]),cotas:{ANDEN:.16,PISO1:2.6,PISO:2.5}})
   assert.equal(hecho,true,'no arma el primer piso en '+k)
   for(const [s,y,o,m] of visto){assert.ok(s>-.12&&s<7.12&&o<1.3&&y<6.4,`fuera del frente en ${k}: ${[s,y,o]}`);if(o>.5)assert.ok(y>(o<.75?2.3:1.85),`algo a la altura de la cabeza en ${k}: ${[s,y,o]}`)}}}
 // --- Gente y puestos ---
 const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)s=!s}return s}
 const seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return Math.hypot(x-a[0]-u*t,z-a[1]-v*t)}
 const puntos=[...K.puestos.map(q=>['puesto',...q]),...K.gente.flatMap(g=>g.length===5?[['persona',g[0],g[1]]]:[0,.25,.5,.75,1].map(t=>['caminante',g[0]+(g[2]-g[0])*t,g[1]+(g[3]-g[1])*t]))]
 const mio=await cargar('kennedyOrienteDatos'),propios=Object.entries(mio.predios)
 for(const [t,x,z] of puntos)for(const id of new Set([celda(x,z),celda(x-15,z),celda(x+15,z),celda(x,z-15),celda(x,z+15)])){const d=await leer(id);if(!d)continue
  for(const v of d[0])for(let i=1;i<v[3].length;i++)assert.ok(seg(x,z,v[3][i-1],v[3][i])-v[0]/100>.2||/servicio/.test(v[2]),t+' en la calzada '+[x,z,v[2]])
  assert.ok(!d[1].some(p=>!(p[0] in mio.predios)&&dentro(p[3],x,z))&&!propios.some(([,p])=>p&&dentro(p,x,z)),t+' dentro de un predio '+[x,z])}
 const porCelda={};for(const g of K.gente){const c=celda(g[0],g[1]);porCelda[c]=(porCelda[c]??0)+1}
 assert.ok(Math.max(...Object.values(porCelda))<=20,'demasiada gente en una celda')
 const adultos=/^(mujer|hombre|oficina|oficinaf)\d+$/;for(const g of G.genteOriente)assert.ok(adultos.test(g.modelo),'modelo que no es adulto: '+g.modelo)
 if(process.env.VER)console.log(cuenta)
 console.log(`Comercio: ${n} predios en ${Object.keys(cuenta).length} calles (${iguales} vecinos iguales), ${firmas.size} vitrinas, ${G.genteOriente.length} personas (hasta ${Math.max(...Object.values(porCelda))} por celda) y ${G.puestosOriente.length} puestos`)
}finally{limpiar?.()}
process.exit(0)
