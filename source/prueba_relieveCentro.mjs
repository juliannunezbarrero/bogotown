// node source/prueba_relieveCentro.mjs
// El suelo del centro occidental es el de IDECA 2025: esquinas a su cota, calles sin ladeo,
// avenidas sin saltos, orilla sin escalón, y los edificios con base en el suelo y ventanas por encima de él.
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
const nada=new Proxy(function(){},{get:(_,k)=>k===Symbol.toPrimitive?()=>0:nada,apply:()=>nada,set:()=>true})
globalThis.createImageBitmap=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas=class{constructor(w,h){this.width=w;this.height=h}getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const inicio=performance.now(),{construirSector,limpiar,cargar}=await preparar(false),{altura,cargarPagina}=await cargar('relieve'),{asignarNiveles}=await cargar('desniveles'),R=await cargar('render')
// Las dos caras del horizonte comparten la diagonal NE-SO.
const {fondo,lejana,cargarRelieve}=await cargar('relieve')
if(!fondo)await cargarRelieve()
const cotas=(await cargar('relieve')).fondo
for(const [i,j] of [[490,410],[372,548],[395,335]]){
 const k=j*701+i,x=(i-400)*48,z=(j-432)*48
 for(const [t,u,a,b,c,d] of [[.25,.25,.5,.25,.25,0],[.5,.5,0,.5,.5,0],[.75,.75,0,.25,.25,.5]]){
  const h=cotas[k]*a+cotas[k+1]*b+cotas[k+701]*c+cotas[k+702]*d
  if(Math.abs(lejana(x+48*t,z+48*u)-h)>1e-5)throw Error('Cota del horizonte fuera de la cara')
 }
}
const {abs,floor,hypot,max,min}=Math,fallas=[],falla=(bien,t)=>{if(!bien)fallas.push(t)}
for(let x=-1100;x<2700;x+=380)for(let z=6700;z<10400;z+=380)await cargarPagina(x,z).catch(()=>{})
// Cota sobre 2.550 en las baldosas de 2 m de IDECA: mediana de un cuadro de 8 m.
for(const [n,x,z,c] of [['Caracas con Jiménez',985,8590,38.3],['Carrera 13 con Jiménez',1120,8615,40.3],['San Victorino',1280,8648,42.3],['Carrera 11 con Jiménez',1360,8630,42.7],['Décima con Jiménez',1445,8580,44.7],
 ['Novena con Jiménez',1562,8506,47],['Octava con Jiménez',1670,8486,50.2],['Séptima con Jiménez',1820,8499,53.9],['Sexta A con Jiménez',1880,8502,54],['Caracas con 19',1127,7927,42.3],['Décima con 19',1430,7970,48.5],
 ['Octava con 19',1690,8010,54.7],['Séptima con 19',1800,8020,57.7],['Décima con 11',1428,8800,45.1],['Plaza de Bolívar, Octava',1655,8950,53.6],['Plaza de Bolívar, Séptima',1755,8950,57.5],['Décima con 9',1395,9100,43.1],
 ['Séptima con 7',1750,9250,53.2],['Tercer Milenio',1200,9250,35.9],['Caracas con 9',930,9100,33.2],['Caracas con Sexta',893,9478,28.4],['Séptima con Sexta',1737,9535,48],['24 con 19',300,7830,27.3],['24 con 13',200,8300,25.1],
 ['24 con Sexta',0,9330,18.3],['27 con 19',-218,7718,20.5],['20 con 13',560,8420,30.9]])falla(abs(altura(x,z)-c)<.5,`${n}: suelo en ${altura(x,z).toFixed(1)} m y no en ${c}`)
// ---- Calles
const leer=n=>{const f=new URL('cruces/datos/'+n,import.meta.url);return existsSync(f)?JSON.parse(gunzipSync(readFileSync(f))):[]}
const filas=leer('relieve_centro.json.gz'),peso=new Map();for(const [gz,g,,p] of filas)p.forEach((w,k)=>peso.set((g+k)+','+gz,w))
falla(filas.length>300,'Falta source/cruces/datos/relieve_centro.json.gz')
const pesoEn=(x,z)=>peso.get(Math.round(x/8)+','+Math.round((z+115)/8))??0,cuenta={plena:[0,0,0],orilla:[0,0,0]},avenidas={}
for(let i=-4;i<=8;i++)for(let j=27;j<=38;j++){
 const id=i+'_'+j,f=['urbana/','','norte/'].map(c=>new URL(`../dist/ciudad/${c}${id}.bin`,import.meta.url)).find(existsSync);if(!f)continue
 const vias=JSON.parse(gunzipSync(readFileSync(f)))[0];asignarNiveles(vias,id)
 for(const v of vias){
  if(v[6]||v[0]<240)continue
  const p=v[3].map(q=>[q[0]/10,q[1]/10]),s=v[0]/100
  if(p.every(([x,z])=>pesoEn(x,z)>=250&&z>7420))(avenidas[v[2]]??=[]).push(p)
  for(let k=1;k<p.length;k++){
   const [a,b]=p[k-1],[c,d]=p[k],L=hypot(c-a,d-b);if(L<.5)continue
   for(let t=0;t<L;t+=5){
    const x=a+(c-a)*t/L,z=b+(d-b)*t/L,w=pesoEn(x,z);if(!w)continue
    const nx=-(d-b)/L*s,nz=(c-a)/L*s,g=abs(altura(x+nx,z+nz)-altura(x-nx,z-nz))/(2*s),q=cuenta[w>=250?'plena':'orilla'];q[0]++;q[1]+=g>.05;q[2]=max(q[2],g)
    if(w>=250&&x>950&&x<1915&&z>7850&&z<9500&&g>.05)falla(false,`${v[2]} ladeada ${(g*100).toFixed(1)} % en ${x|0},${z|0}`)
   }
  }
 }
}
console.log('Puntos de calle con más de 5 % de lado: zona plena',cuenta.plena[1],'de',cuenta.plena[0]+', orilla',cuenta.orilla[1],'de',cuenta.orilla[0])
falla(cuenta.plena[0]>15000&&cuenta.plena[1]<cuenta.plena[0]*.002&&cuenta.plena[2]<.09,'Calles ladeadas en la zona: '+cuenta.plena)
falla(cuenta.orilla[1]<cuenta.orilla[0]*.045,'Calles ladeadas en la orilla: '+cuenta.orilla)
// Avenidas: pendiente y quiebre cada 4 m por el eje de cada tramo.
const recorrer=(n,eje)=>{
 let antes,corte,falta=0
 for(let k=1;k<eje.length;k++){const [a,b]=eje[k-1],[c,d]=eje[k],L=hypot(c-a,d-b);let t=falta;for(;t<L;t+=4){
  const x=a+(c-a)*t/L,z=b+(d-b)*t/L,y=altura(x,z),g=antes===undefined?undefined:100*(y-antes)/4;metros+=4
  if(g!==undefined){falla(abs(g)<8,`${n}: pendiente de ${g.toFixed(1)} % en ${x|0},${z|0}`);if(corte!==undefined)falla(abs(g-corte)<2.5,`${n}: salto en ${x|0},${z|0}`)}
  corte=g;antes=y}falta=t-L}
}
let metros=0
recorrer('Jiménez',[[985,8590],[1120,8615],[1280,8648],[1360,8630],[1445,8580],[1562,8506],[1601,8490],[1670,8486],[1760,8494],[1820,8499],[1905,8502]])
for(const n of ['Avenida Calle 19','Avenida Calle 13','Avenida Carrera 10','Avenida Calle 6'])for(const e of avenidas[n]??[])recorrer(n,e)
falla(metros>12000,'Se recorrieron pocas avenidas: '+metros+' m')
// ---- Orilla: el cambio se apaga sin escalón.
{
 const cambio=new Map();for(const [gz,g,a,v] of leer('base_centro.json.gz'))a.forEach((c,k)=>{if(c!==null)cambio.set((g+k)+','+gz,(v[k]-c)/40)})
 let peor=0;const alSur=k=>{const [x,z]=k.split(',');return x>-73&&z>1210} // x > -584, z > 9565: en los otros lados manda el suelo vecino
 for(const [k,w] of peso)if(w<14&&alSur(k)&&cambio.has(k))peor=max(peor,abs(cambio.get(k)))
 falla(cambio.size>1e5&&peor<.5,'La orilla termina en un escalón de '+peor.toFixed(2)+' m')
 const m=(x,z)=>altura(8*x,8*z-115);for(const [k,w] of peso)if(w>0&&w<250&&alSur(k)){const [x,z]=k.split(',').map(Number),q=max(abs(m(x+1,z)-2*m(x,z)+m(x-1,z)),abs(m(x,z+1)-2*m(x,z)+m(x,z-1)));falla(q<1.8,`Quiebre de ${q.toFixed(1)} m en la orilla, ${8*x},${8*z-115}`)}
}
// ---- Edificios
const vertices=g=>{const V=[],nombre=new Map();for(const [k,d] of Object.entries(Object.getOwnPropertyDescriptors(R.mats)))if(d.value?.isMaterial)nombre.set(d.value,k)
 g.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const p=o.geometry.attributes.position,n=nombre.get(o.material)??'';for(let k=0;k<p.count;k++)V.push([p.getX(k),p.getY(k)-altura(p.getX(k),p.getZ(k)),p.getZ(k),n]);o.geometry.dispose()});return V}
let predios=0
for(const id of ['5_34','6_33','6_34','7_33','7_34','7_36']){
 let d;const V=vertices(await construirSector(id,2,undefined,undefined,Object.assign(()=>{},{despejar:q=>{d=q}}))),cubo=new Map(),vidrio=new Map()
 for(const v of V){
  if(/^(road|grass|paving|pavers|paint|hilo|trunk)$/.test(v[3]))continue
  const c=floor(v[0]/2)+','+floor(v[2]/2);if(!cubo.has(c))cubo.set(c,[]);cubo.get(c).push(v)
  if(v[3]==='glass'){const q=vidrio.get(c)??[9,-9];vidrio.set(c,[min(q[0],v[1]),max(q[1],v[1])])}
 }
 for(const p of d[1]){
  const bajos=p[3].map(([x,z])=>{let m=9;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const v of cubo.get((floor(x/2)+a)+','+(floor(z/2)+b))??[])if(hypot(v[0]-x,v[2]-z)<1.5)m=min(m,v[1]);return m}).filter(m=>m<9)
  if(bajos.length>2){predios++;falla(min(...bajos)<.3,`Predio ${p[0]} (${p[3][0].map(Math.round)}) sin base en el suelo: ${min(...bajos).toFixed(2)} m`)}
 }
 const hondos=[...vidrio].filter(([,[a,b]])=>a<-.6&&b>0).length;falla(hondos<=6,id+': '+hondos+' vidrios enterrados')
}
falla(predios>300,'Se midieron pocos predios: '+predios)
// Capitolio y Palacio de Justicia: la plaza sube cuatro metros de la Octava a la Séptima.
{
 const {dibujar}=await cargar('candelaria'),T=R.T,caras=[]
 for(const id of ['7_35','7_36']){const d=JSON.parse(gunzipSync(readFileSync(new URL(`../dist/ciudad/urbana/${id}.bin`,import.meta.url))));for(const p of d[1])p[3]=p[3].map(q=>[q[0]/10,q[1]/10]);for(const _ of dibujar({face:(m,p,c)=>caras.push([p,c]),rod(){}},{id},1,d,altura,T));}
 const linea=(a,b,s,lados)=>Array.from({length:21},(_,k)=>.02+.96*k/20).filter(t=>!lados||abs(t-.5)>.2).map(t=>{const L=hypot(b[0]-a[0],b[1]-a[1]);return [a[0]+(b[0]-a[0])*t+(b[1]-a[1])/L*s,a[1]+(b[1]-a[1])*t-(b[0]-a[0])/L*s]})
 // Las caras de b.face llegan con la cota menos el terreno: el borde de abajo tiene que quedar bajo el suelo en toda la fachada.
 for(const [n,a,b,s,lados] of [['Capitolio',[1657.8,9024.1],[1746,9029.5],.64],['Palacio de Justicia',[1745.6,8898.6],[1661.7,8893],2.9,true]])for(const [x,z] of linea(a,b,s,lados)){ // el Palacio tiene un paso a cada lado del cuerpo central
  let bajo=99;for(const [p] of caras){const X=p.map(v=>v[0]),Z=p.map(v=>v[2]),x0=min(...X),x1=max(...X);if(x<x0||x>x1||x1-x0<2||min(...Z)-z>1.2||z-max(...Z)>1.2)continue
   const y=p.map(v=>v[1]+altura(v[0],v[2])),i=y.indexOf(min(...y));bajo=min(bajo,y[i]-altura(x,z))}
  falla(bajo<.1,`${n}: basamento a ${bajo.toFixed(1)} m del suelo en ${x|0},${z|0}`)
 }
 for(const [p,c] of caras)if(c==='#3d4140'||c==='#465050')for(const [x,h,z] of p)if(x>1640&&x<1756&&z>9015&&z<9165)falla(h>-.1,`Capitolio: ventana ${h.toFixed(1)} m bajo el suelo en ${x|0},${z|0}`)
}
// La salida de la 34 a la 26 no dibuja pretiles antes de la rampa.
{
 const {pasos}=await cargar('cruces26')
 for(const [n,rutas] of pasos)for(const r of rutas)for(const [x,z,h] of r[5])falla(!(h<0&&hypot(x-198,z-6452)<14),`${n}: tramo hundido en la calzada de la 34, ${x},${z}`)
}
await limpiar()
if(fallas.length){console.error(fallas.length+' fallas:\n- '+[...new Set(fallas)].slice(0,40).join('\n- '));process.exit(1)}
console.log('Relieve del centro: bien.',predios,'predios,',(performance.now()-inicio|0)+' ms');process.exit(0)
