// node source/peatones/corabastos.mjs   (unos segundos; escribe dist/corabastosGente.js)
// Vida en los patios de Corabastos: camiones descargando (arrume al lado de la cola, quien cuenta y quien lleva la zorra),
// más cargadores, compradores y arrumes. El sitio de cada uno sale del mapa: libre de bodegas, camiones, arrumes y postes.
// Es un supuesto, como los camiones: sólo el lugar está medido. Con tope por celda y repetible.
import {writeFile} from 'node:fs/promises'
const salida=new URL('../../dist/corabastosGente.js',import.meta.url)
// Se parte de los patios sin lo que este guion puso la vez pasada: si no, se estorbaría solo.
await writeFile(salida,'export const gente=[],arrumes=[],bultos=[]\n')
const {cargarCelda,espacio}=await import('./comun.mjs')
const D=await import('../../dist/plazasMercadoDatos.js'),{patios}=await import('../../dist/patioMercadoDatos.js'),{dentro,cajones}=await import('../../dist/plazasMercado.js')
const {sin,cos,hypot,PI,ceil,round,floor,max,min,abs}=Math
const {marco,rect,giroCo,bodegas,loteCo}=D
export const TOPES={descargas:5,zorras:5,compran:8,pasan:4,arrumes:6}
const celda=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256),r1=v=>round(v*10)/10
const aSeg=(p,a,b)=>{const u=b[0]-a[0],w=b[1]-a[1],t=max(0,min(1,((p[0]-a[0])*u+(p[1]-a[1])*w)/(u*u+w*w||1)));return hypot(p[0]-a[0]-u*t,p[1]-a[1]-w*t)}
for(let i=-35;i<=-30;i++)for(let j=37;j<=41;j++)await cargarCelda(i,j)
const enCo=([x,z])=>dentro(loteCo,x,z)
const largos={nhr:[2.2,6.6],n300:[1.75,4.4],kangoo:[1.85,4.3],hilux8:[1.95,5.4],ducato:[2.15,5.8]}
const camiones=[...D.camiones.filter(enCo),...Object.values(patios).flatMap(p=>p.camiones).filter(c=>!D.camiones.some(q=>hypot(q[0]-c[0],q[1]-c[1])<3))]
const estorbos=[...camiones.map(([x,z,a,m])=>rect(x,z,a,...largos[m]??[2.2,6.4])),...Object.values(patios).flatMap(p=>p.pilas).map(([x,z,u,v])=>rect(x,z,Math.atan2(v,u),1.1,.9)),
 ...D.arrumes.filter(enCo).map(([x,z,f])=>rect(x,z,f,2.6,.9)),...D.bultos.filter(enCo).map(([x,z,f])=>rect(x,z,f,2,1)),...cajones.filter(c=>c.ocupado&&enCo([c.x,c.z])).map(c=>rect(c.x,c.z,c.a,2,4.8))]
const rejilla=new Map(),meter=r=>{const xs=r.map(p=>p[0]),zs=r.map(p=>p[1]);for(let i=floor(min(...xs)/8-.3);i<=floor(max(...xs)/8+.3);i++)for(let j=floor(min(...zs)/8-.3);j<=floor(max(...zs)/8+.3);j++){const k=i+','+j;if(!rejilla.has(k))rejilla.set(k,[]);rejilla.get(k).push(r)}}
estorbos.forEach(meter)
export const libre=(x,z,m)=>dentro(loteCo,x,z)&&!espacio.bloqueo(x,z,m,null,false)&&!(rejilla.get(floor(x/8)+','+floor(z/8))??[]).some(r=>dentro(r,x,z)||r.some((q,k)=>aSeg([x,z],q,r[(k+1)%4])<m))
const cabe=(x,z,f,l,w,m=.3)=>{const p=marco(x,z,f);for(let u=-l/2;u<=l/2+.01;u+=l/4)for(let v=-w/2;v<=w/2+.01;v+=w/2)if(!libre(...p(u,v),m))return false;return true}
const pasa=([a,b,c,d],m=.75)=>{const n=ceil(hypot(c-a,d-b)*2);for(let i=0;i<=n;i++)if(!libre(a+(c-a)*i/n,b+(d-b)*i/n,m))return false;return true}
const suerte=(x,z,k=0)=>{const h=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return h-floor(h)}
const barajar=(l,k)=>l.map(p=>[suerte(p[0],p[1],k),p]).sort((a,b)=>a[0]-b[0]).map(p=>p[1])
const venden=['mujer07','hombre20','mujer14','hombre17','mujer04','hombre05','mujer11','hombre07'],compran=['oficina06','mujer05','oficinaf04','hombre03','mujer09'],cargan=['obrero01','hombre17','hombre20','hombre05']
const gente=[],arrumes=[],bultos=[],cuenta={},rutas=[...D.gentePlazas.filter(g=>g.ruta&&enCo([g.x,g.z])).map(g=>g.ruta)]
const hay=(que,x,z)=>{const k=celda(x,z)+que;if((cuenta[k]??=0)>=TOPES[que])return false;cuenta[k]++;return true}
const queda=(que,x,z)=>(cuenta[celda(x,z)+que]??0)<TOPES[que]
// Dos rutas no se cruzan ni van pegadas.
const cruza=([a,b,c,d],m=1.6)=>{const n=ceil(hypot(c-a,d-b));for(const [e,f,g,h] of rutas)for(let i=0;i<=n;i++)if(aSeg([a+(c-a)*i/n,b+(d-b)*i/n],[e,f],[g,h])<m)return true;return gente.some(q=>!q.ruta&&aSeg([q.x,q.z],[a,b],[c,d])<1)}
const pone=(x,z,a,modelo,gesto,madrugada)=>gente.push({x:r1(x),z:r1(z),a:round(a*100)/100,modelo,gesto,...madrugada&&{madrugada}})
const camina=(ruta,modelo,zorra,madrugada)=>{const r=ruta.map(r1);rutas.push(r);gente.push({x:r[0],z:r[1],a:0,modelo,ruta:r,zorra,...madrugada&&{madrugada}})}
// --- Camiones descargando. f: rumbo del camión (frente = sen, -cos); la carga queda al lado de la cola.
let n=0
for(const [x,z,a,m] of barajar(camiones,1)){
 if(!queda('descargas',x,z)||gente.some(q=>q.gesto==='cuenta'&&hypot(q.x-x,q.z-z)<15))continue
 const [w,l]=largos[m]??[2.2,6.4],en=(u,v)=>[x+cos(a)*u-sin(a)*v,z+sin(a)*u+cos(a)*v] // u a la derecha, v hacia la cola
 for(const s of suerte(x,z,2)<.5?[1,-1]:[-1,1]){
  const pila=en(s*(w/2+1.05),l/2-1.1),quien=en(s*(w/2+1.05),l/2-2.9)
  if(!cabe(...pila,a+PI/2,2,1,.2)||!libre(...quien,.35)||rutas.some(r=>aSeg(pila,[r[0],r[1]],[r[2],r[3]])<1.7))continue
  // La zorra sale junto a quien cuenta y se va por el patio.
  let ruta=null
  for(const L of [20,16,12,9]){for(const o of [1.05,1.5,2]){const r=[...en(s*(w/2+o),l/2-4.6),...en(s*(w/2+o),l/2-4.6-L)];if(pasa(r)&&!cruza(r)){ruta=r;break}}if(ruta)break}
  if(!ruta)continue
  hay('descargas',x,z);bultos.push([r1(pila[0]),r1(pila[1]),round((a+PI/2)*100)/100,4]);meter(rect(...pila,a+PI/2,2,1))
  const dia=n%3===0
  pone(...quien,Math.atan2(pila[0]-quien[0],pila[1]-quien[1]),venden[n%8],'atiende',!dia);gente.at(-1).gesto='cuenta'
  camina(ruta,cargan[n%4],true,!dia);n++;break
 }
}
for(const q of gente)if(q.gesto==='cuenta')q.gesto='atiende'
// --- Más arrumes al borde de los patios, y los cargadores y compradores que pasan.
const sitios=[];for(let x=-8640;x<-7780;x+=5)for(let z=9600;z<10350;z+=5)if(enCo([x,z]))sitios.push([x,z])
n=0
for(const [x,z] of barajar(sitios,3)){
 const f=giroCo+(suerte(x,z,4)<.5?0:PI/2)
 if(!queda('arrumes',x,z)||!cabe(x,z,f,2.6,1.6,.4))continue
 // Contra una bodega, no en mitad del patio.
 const cerca=bodegas.reduce((m,b)=>{const p=marco(b[1],b[2],giroCo),q=rect(b[1],b[2],giroCo,92,21.8);return min(m,...q.map((a,i)=>aSeg([x,z],a,q[(i+1)%4])))},99)
 if(cerca<1.3||cerca>5.5||rutas.some(r=>aSeg([x,z],[r[0],r[1]],[r[2],r[3]])<2.2)||gente.some(q=>hypot(q.x-x,q.z-z)<2.5)||[...arrumes,...bultos].some(q=>hypot(q[0]-x,q[1]-z)<9))continue
 hay('arrumes',x,z);(n%2?arrumes:bultos).push([x,z,round(f*100)/100,4]);meter(rect(x,z,f,2.6,1));n++
}
n=0
for(const [x,z] of barajar(sitios,5)){
 if(!queda('zorras',x,z)&&!queda('pasan',x,z))continue
 const f=giroCo+(suerte(x,z,6)<.6?0:PI/2)
 for(const L of [32,26,20,15]){
  const r=[x,z,x+cos(f)*L,z+sin(f)*L];if(!pasa(r)||cruza(r,3))continue
  const zorra=queda('zorras',x,z);if(!hay(zorra?'zorras':'pasan',x,z))break
  camina(r,zorra?cargan[n%4]:compran[n%5],zorra,n%3!==0);n++;break
 }
}
// --- Compradores frente a un arrume: a un metro, mirándolo.
n=0
for(const [x,z,f] of barajar([...D.arrumes,...D.bultos].filter(enCo).concat(arrumes,bultos),7))for(const s of [1,-1]){
 const [X,Z]=marco(x,z,f)((suerte(x,z,8)-.5)*1.4,s*1.25)
 if(!queda('compran',X,Z)||!libre(X,Z,.34)||rutas.some(r=>aSeg([X,Z],[r[0],r[1]],[r[2],r[3]])<1)||[...gente,...D.gentePlazas].some(q=>hypot(q.x-X,q.z-Z)<1.6))continue
 hay('compran',X,Z);pone(X,Z,Math.atan2(sin(f)*s,-cos(f)*s),compran[n%5],n%2?'escoge':'lleva',n%3!==0);n++;break
}
const fila=l=>l.map(q=>' '+JSON.stringify(q)).join(',\n')
await writeFile(salida,`// Generado por source/peatones/corabastos.mjs. No editar a mano.
// Los que llevan \`madrugada\` sólo están de la medianoche a las nueve: ahí es cuando se mueve la central.
export const gente=[\n${fila(gente)}\n]
export const arrumes=[\n${fila(arrumes)}\n]
export const bultos=[\n${fila(bultos)}\n]\n`)
console.log({gente:gente.length,madrugada:gente.filter(g=>g.madrugada).length,zorras:gente.filter(g=>g.zorra).length,arrumes:arrumes.length,bultos:bultos.length});console.log(cuenta)
