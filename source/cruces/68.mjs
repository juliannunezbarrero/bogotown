// Avenida 68 con La Esperanza, con la Calle 26 y con el Canal San Francisco (punto 2 del backlog).
//
//   node source/cruces/68.mjs            (escribe dist/cruces68.js)
//   node source/rasante_tableros.mjs     (siempre después: les da la cota final)
//
// Los ejes y sus correcciones están en datos/68.json. Tres niveles: la 26 y la 68 a ras, la 68 sobre
// la 26, La Esperanza sobre la 68, y la conexión de TransMilenio (estructuras.py) sobre las dos.
// La cota se fija en absoluto sobre el suelo de IDECA (relieve_ideca.mjs) y se resta el terreno.
import {readFile,writeFile} from 'node:fs/promises'
import {existsSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {sectorUrbano} from '../../dist/urbana.js'
import {sectoresNorte} from '../../dist/extensionNorte.js'
import {recorridosTM,tramosTM} from '../../dist/recorridosTM.js'
import {plantasTM} from '../../dist/plantaTM.js'
import {tablerosTM} from '../../dist/estructurasTM.js'
const {abs,ceil,floor,hypot,max,min,round}=Math
globalThis.fetch=async p=>new Response(await readFile(new URL('../../dist/'+String(p).split('?')[0],import.meta.url)))
const {altura,cargarPagina,cargarRelieve}=await import('../../dist/relieve.js')
await cargarRelieve()
for(let x=-4400;x<=-3500;x+=150)for(let z=4500;z<=6000;z+=150)await cargarPagina(x,z)
const datos=JSON.parse(readFileSync(new URL('datos/68.json',import.meta.url)))
const mm=v=>round(v*1000)/1000
const medir=eje=>eje.reduce((s,p,i)=>(s.push(i?s[i-1]+hypot(p[0]-eje[i-1][0],p[1]-eje[i-1][1]):0),s),[])
function enEje(eje,s,d){
 let i=1
 while(i<eje.length-1&&s[i]<d)i++
 const t=(d-s[i-1])/(s[i]-s[i-1])
 return [eje[i-1][0]+(eje[i][0]-eje[i-1][0])*t,eje[i-1][1]+(eje[i][1]-eje[i-1][1])*t]
}
// Distancia al eje y metros recorridos hasta el punto más próximo.
function cerca(eje,x,z){
 let d=Infinity,s=0,acum=0
 for(let i=1;i<eje.length;i++){
  const [a,b]=eje[i-1],u=eje[i][0]-a,v=eje[i][1]-b,L=hypot(u,v)||1e-9
  const t=max(0,min(1,((x-a)*u+(z-b)*v)/(L*L))),e=hypot(x-a-u*t,z-b-v*t)
  if(e<d){d=e;s=acum+t*L}
  acum+=L
 }
 return [d,s]
}
// Eje paralelo, a la derecha de la marcha.
const correr=(eje,m)=>!m?eje:eje.map((p,i)=>{
 const a=eje[max(0,i-1)],b=eje[min(eje.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])
 return [p[0]-(b[1]-a[1])/l*m,p[1]+(b[0]-a[0])/l*m]
})

// ---------------------------------------------------------------- calzadas del juego
const celdas=new Map(),bordesCelda=new Map()
function celda(id){
 if(!celdas.has(id)){
  const [i,j]=id.split('_').map(Number)
  const f=new URL('../../dist/ciudad/'+(sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':'')+id+'.bin',import.meta.url)
  const d=existsSync(f)?JSON.parse(gunzipSync(readFileSync(f))):[[]]
  celdas.set(id,d[0]);bordesCelda.set(id,d[4]??[])
 }
 return celdas.get(id)
}
function celdasDe(eje){
 const ids=new Set()
 for(const [x,z] of eje)for(const a of [-1,0,1])for(const b of [-1,0,1])ids.add((floor((x+128)/256)+a)+'_'+(floor((z+243)/256)+b))
 return [...ids]
}

// ---------------------------------------------------------------- tableros
// Subida con acuerdos parabólicos de `ac` metros en los dos extremos.
const ac=22
const subida=(d,D,alto)=>{
 const g=alto/(D-ac)
 return d<=0?0:d<ac?g*d*d/(2*ac):d>D?alto:d>D-ac?alto-g*(D-d)**2/(2*ac):g*(d-ac/2)
}
const obras=datos.tableros.map(t=>{
 const original=t.eje,eje=correr(original,t.correr),s=medir(eje)
 const [a,b]=[t.desde,t.hasta].map(p=>cerca(eje,...p)[1]),L=b-a,n=ceil(L/3.8),suelo=d=>altura(...enEje(eje,s,d)),puntos=[]
 const A=suelo(a),B=suelo(b)
 let Y=null,p,q
 if(!t.plano){
  [p,q]=t.libra.map(v=>cerca(eje,...v)[1])
  // La cota plena se mide sobre el punto más alto de lo que pasa por debajo.
  Y=-Infinity;for(let d=p;d<=q;d+=2)Y=max(Y,suelo(d));Y+=t.alto
 }
 for(let k=0;k<=n;k++){
  const d=a+L*k/n,[x,z]=enEje(eje,s,d)
  // Sobre el canal, de orilla a orilla con una flecha pequeña.
  const y=t.plano?A+(B-A)*k/n+.35*4*k/n*(1-k/n):d<p?A+subida(d-a,p-a,Y-A):d>q?B+subida(b-d,b-q,Y-B):Y
  puntos.push([mm(x),mm(z),k&&k<n?mm(max(0,y-altura(x,z))):0])
 }
 return {...t,original,ejeCorrido:eje,s,a,b,puntos}
})

// ---------------------------------------------------------------- niveles: lo cubierto no se pinta a ras
const niveles={},ejes={},cubiertas=new Set()
for(const o of obras)if(o.via){
 const nombres=o.via.split('|'),s=medir(o.original),[a,b]=[o.desde,o.hasta].map(p=>cerca(o.original,...p)[1])
 let propias=0
 for(const id of celdasDe(o.puntos))for(const v of celda(id)){
  const p=v[3].map(([x,z])=>[x/10,z/10]),q=p.map(r=>cerca(o.original,...r))
  if(!nombres.includes(v[2])||q.some(([e])=>e>.35))continue
  const d=q.map(r=>r[1]),lo=min(...d),hi=max(...d)
  if(hi<=a+.5||lo>=b-.5||hi-lo<.5)continue
  propias++;cubiertas.add(v)
  const clave=`${v[0]}/${v[1]}/${v[2]}/${v[3][0]},${v[3].at(-1)}`
  if(lo>=a-.5&&hi<=b+.5){(niveles[id]??={})[clave]=2;continue}
  // La vía sigue más allá del pie: se retira y se parte en ese punto.
  ;(niveles[id]??={})[clave]=3
  const cortes=[a,b].filter(c=>c>lo+.5&&c<hi-.5),puntosVia=v[3].map((r,i)=>[...r,d[i]])
  for(const c of cortes)puntosVia.push([...enEje(o.original,s,c).map(m=>round(m*10)),c])
  puntosVia.sort((r,t)=>d[0]<d.at(-1)?r[2]-t[2]:t[2]-r[2])
  let tramo=[]
  const cerrar=()=>{
   if(tramo.length<2)return
   const medio=(tramo[0][2]+tramo.at(-1)[2])/2,copia=v.slice()
   copia[3]=tramo.map(r=>r.slice(0,2));while(copia.length<7)copia.push(copia.length===4?0:copia.length===5?null:0)
   copia[6]=medio>a&&medio<b?2:0;(ejes[id]??=[]).push(copia)
  }
  for(const r of puntosVia){tramo.push(r);if(cortes.includes(r[2])){cerrar();tramo=[r]}}
  cerrar()
 }
 if(!propias)throw Error(o.nombre+' no encuentra su calzada')
 o.propias=propias
}

// ---------------------------------------------------------------- bordillos y andenes a ras
// La vía que subió al puente ya no se pinta abajo, pero su sardinel y su franja de andén seguían ahí y
// cruzaban el separador. Se quitan donde ya no acompañan a ninguna calzada, y las que siguen a ras
// recuperan el borde continuo donde antes estaba la esquina.
const bordillos=(()=>{
 const ids=new Set(obras.filter(o=>o.via).flatMap(o=>celdasDe(o.puntos))),aRas=[],arriba=[],sueltas=new Set()
 for(const id of ids){
  for(const v of celda(id))if(!cubiertas.has(v))aRas.push([v[0]/100,v[3].map(p=>p.map(n=>n/10))])
  for(const v of ejes[id]??[])(v[6]?arriba:aRas).push([v[0]/100,v[3].map(p=>p.map(n=>n/10))])
 }
 for(const v of cubiertas){
  const id=[...ids].find(id=>celda(id).includes(v))
  if(niveles[id][`${v[0]}/${v[1]}/${v[2]}/${v[3][0]},${v[3].at(-1)}`]===2)arriba.push([v[0]/100,v[3].map(p=>p.map(n=>n/10))])
 }
 const vieja=(x,z,m=.6)=>arriba.some(([w,p])=>cerca(p,x,z)[0]<w+m),orilla=(x,z)=>aRas.some(([w,p])=>abs(cerca(p,x,z)[0]-w)<.3)
 const dm=p=>p.map(n=>round(n*10)),cambios={}
 // Parte una línea según `sirve`, afinando cada corte a 2 cm.
 function partir(r,sirve){
  const sal=[];let t=[]
  const cerrar=()=>{if(t.length>1&&medir(t).at(-1)>.25)sal.push(t);t=[]}
  let previo=r[0],ok=sirve(...previo);if(ok)t.push(previo)
  for(let k=1;k<r.length;k++){
   const [a,b]=r[k-1],[X,Z]=r[k],n=max(1,ceil(hypot(X-a,Z-b)/.4))
   for(let j=1;j<=n;j++){
    const q=[a+(X-a)*j/n,b+(Z-b)*j/n],va=sirve(...q)
    if(va!==ok){
     let d=previo,h=q
     for(let i=0;i<6;i++){const m=[(d[0]+h[0])/2,(d[1]+h[1])/2];if(sirve(...m)===ok)d=m;else h=m}
     if(ok){t.push(d);cerrar()}else t=[h]
     ok=va
    }
    previo=q
   }
   if(ok)t.push(r[k])
  }
  cerrar();return sal
 }
 // Sin la punta que doblaba la esquina hacia la vía retirada.
 function despuntar(t){
  const dobla=(a,b,c)=>{const u=b[0]-a[0],v=b[1]-a[1],x=c[0]-b[0],z=c[1]-b[1];return hypot(u,v)<1&&(u*x+v*z)/(hypot(u,v)*hypot(x,z)||1)<.9}
  t=t.slice()
  while(t.length>2&&dobla(...t))t.shift()
  while(t.length>2&&dobla(t.at(-1),t.at(-2),t.at(-3)))t.pop()
  return t
 }
 // En la cuña entre una rampa y su conector la franja de 2,57 m no cabe y se montaría en la losa o en la calzada de al lado.
 // Sólo cuentan las losas todavía pegadas al piso; bajo las altas el bordillo sigue.
 const bajas=obras.flatMap(o=>{
  const alto=o.puntos.map(p=>p[2]>2),a=alto.indexOf(true),b=alto.lastIndexOf(true)
  return a<0?[[o.ancho,o.puntos]]:[[o.ancho,o.puntos.slice(0,a+1)],[o.ancho,o.puntos.slice(b)]]
 })
 const conFranja=t=>partir(t,(x,z)=>{
  let u=0,v=0,m=Infinity
  for(let k=1;k<t.length;k++){const d=cerca([t[k-1],t[k]],x,z)[0];if(d<m){m=d;const l=hypot(t[k][0]-t[k-1][0],t[k][1]-t[k-1][1])||1;u=(t[k][0]-t[k-1][0])/l;v=(t[k][1]-t[k-1][1])/l}}
  if(!vieja(x,z,3.2))return true
  return [.3,1.4,2.57].every(w=>bajas.every(([ancho,p])=>cerca(p,x-w*v,z+w*u)[0]>ancho-.05))&&
   [.9,1.7,2.57].every(d=>aRas.every(([w,p])=>cerca(p,x-d*v,z+d*u)[0]>w-.1))
 }).filter(q=>medir(q).at(-1)>=1)
 const quedan=[]
 for(const id of ids)bordesCelda.get(id).forEach((r,i)=>{
  const m=r.map(p=>p.map(n=>n/10))
  if(!m.some((p,k)=>k&&arriba.some(([w,q])=>{const l=hypot(p[0]-m[k-1][0],p[1]-m[k-1][1]);for(let t=0;t<=l;t+=1)if(cerca(q,p[0]+(m[k-1][0]-p[0])*t/(l||1),p[1]+(m[k-1][1]-p[1])*t/(l||1))[0]<w+.6)return true;return false}))){quedan.push(m);return}
  const cerrada=hypot(m[0][0]-m.at(-1)[0],m[0][1]-m.at(-1)[1])<.02,partes=partir(m,(x,z)=>!vieja(x,z)||orilla(x,z))
  // Las puntas propias de la línea original no se tocan.
  for(const [k,t] of partes.entries()){const u=despuntar(t);if(t[0]===m[0]&&!cerrada)while(u[0]!==t[0])u.unshift(t[t.indexOf(u[0])-1]);if(t.at(-1)===m.at(-1)&&!cerrada)while(u.at(-1)!==t.at(-1))u.push(t[t.lastIndexOf(u.at(-1))+1]);partes[k]=u}
  partes.splice(0,partes.length,...partes.flatMap(conFranja))
  // Sobras de menos de un metro: el pedazo que doblaba la esquina en una línea cerrada.
  for(let k=partes.length;k--;)if(medir(partes[k]).at(-1)<1&&partes[k].length<m.length)partes.splice(k,1)
  quedan.push(...partes)
  if(partes.length===1&&partes[0].length===m.length&&abs(medir(partes[0]).at(-1)-medir(m).at(-1))<.05)return
  const c=cambios[id]??=[[],[]];c[0].push(i);c[1].push(...partes.map(q=>q.map(dm)))
 })
 // Bordes que faltan. El andén queda a la derecha del sentido de la línea.
 for(const via of aRas){
  const [w,p]=via
  if(!p.some((q,k)=>k&&[0,.25,.5,.75,1].some(t=>vieja(q[0]+(p[k-1][0]-q[0])*t,q[1]+(p[k-1][1]-q[1])*t,w+2))))continue
  for(const lado of [1,-1]){
   const e=correr(p,w*lado);if(lado<0)e.reverse()
   for(const t of partir(e,(x,z)=>vieja(x,z)&&!aRas.some(o=>o!==via&&cerca(o[1],x,z)[0]<o[0]-.05)&&!quedan.some(q=>cerca(q,x,z)[0]<.35))){
    // Se amarra a la punta del bordillo que siguió en pie.
    for(const s of [1,0]){
     const k=s?t.length-1:0;let mejor=null,d=1.6
     for(const q of quedan){const f=s?q[0]:q.at(-1),g=hypot(f[0]-t[k][0],f[1]-t[k][1]);if(g<d){d=g;mejor=f}}
     if(mejor)s?t.push(mejor):t.unshift(mejor)
    }
    // Una línea por sector.
    for(const t0 of conFranja(t)){
    const t=t0;quedan.push(t);let tramo=[t[0]]
    const sector=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256),guardar=()=>{
     const q=tramo.map(dm).filter((v,i,a)=>!i||v[0]!==a[i-1][0]||v[1]!==a[i-1][1])
     if(q.length>1){const a=tramo[0],b=tramo[1];(cambios[sector([(a[0]+b[0])/2,(a[1]+b[1])/2])]??=[[],[]])[1].push(q)}
    }
    for(let k=1;k<t.length;k++){
     const [a,b]=t[k-1],[X,Z]=t[k],c=[]
     for(let i=ceil((min(a,X)+128)/256);i*256-128<max(a,X);i++)c.push((i*256-128-a)/(X-a))
     for(let j=ceil((min(b,Z)+243)/256);j*256-243<max(b,Z);j++)c.push((j*256-243-b)/(Z-b))
     for(const f of c.filter(f=>f>1e-6&&f<1-1e-6).sort((a,b)=>a-b)){const q=[a+(X-a)*f,b+(Z-b)*f];tramo.push(q);guardar();tramo=[q]}
     tramo.push(t[k])
    }
    guardar()
    }
   }
  }
 }
 return cambios
})()

// ---------------------------------------------------------------- pilas
// Libres de todo lo que pasa a ras: calzadas, carriles de TransMilenio, andenes y ciclorrutas propios.
const obstaculos=[]
for(const id of new Set(obras.flatMap(o=>celdasDe(o.puntos))))for(const v of celda(id))if(!cubiertas.has(v))obstaculos.push([v[0]/100,v[3].map(([x,z])=>[x/10,z/10])])
for(const {clase,carriles,puntos} of tramosTM)if(!clase&&puntos.some(([x,z])=>x>-4350&&x<-3450&&z>4600&&z<5950))obstaculos.push([carriles===2?3.3:1.95,puntos])
for(const c of datos.calzadasTM)obstaculos.push([1.95,c.eje])
for(const c of datos.sendas)obstaculos.push([1.2,c.eje])
for(const v of cubiertas){
 // La parte de una vía propia que queda a ras también estorba a los demás tableros.
 const o=obras.find(o=>o.via&&v[3].every(([x,z])=>cerca(o.original,x/10,z/10)[0]<.35))
 if(o.grupo==='Avenida 68 · Canal San Francisco')obstaculos.push([v[0]/100,v[3].map(([x,z])=>[x/10,z/10])])
}
const libre=(x,z,r)=>obstaculos.every(([w,p])=>cerca(p,x,z)[0]>w+r)
function pilas(o){
 const e=o.puntos,s=medir(e),r=[]
 const alto=e.findIndex(p=>p[2]>4.2),bajo=e.findLastIndex(p=>p[2]>4.2)
 if(alto<0||o.plano)return r
 // Lados de la estación k donde cabe la columna: 1 izquierda, 2 derecha, 3 los dos.
 const cabe=k=>{
  const [a,b]=e[k-1],[X,Z]=e[k+1],l=hypot(X-a,Z-b),d=max(.65,o.ancho-.9)
  return [-1,1].reduce((m,g,i)=>m|(libre(e[k][0]-(Z-b)/l*d*g,e[k][1]+(X-a)/l*d*g,.95)?1<<i:0),0)
 }
 const lados=e.map((_,k)=>k&&k<e.length-1?cabe(k):0)
 let ultimo=s[alto]
 while(s[bajo]-ultimo>31){
  // Pórtico completo lo más cerca de 26 m; si no hay entre 12 y 31 m, una sola columna, y si no, el primero que quepa.
  const entre=(m,p,q)=>lados.map((v,k)=>k).filter(k=>k>alto&&k<=bajo&&(lados[k]&m)===m&&s[k]-ultimo>=p&&s[k]-ultimo<=q)
  const cerca26=l=>l.reduce((a,k)=>a<0||abs(s[k]-ultimo-26)<abs(s[a]-ultimo-26)?k:a,-1)
  let k=cerca26(entre(3,12,31))
  if(k<0)k=cerca26([...entre(1,12,31),...entre(2,12,31)])
  if(k<0)k=entre(3,12,1e9)[0]??-1
  if(k<0)break
  r.push([k,lados[k]]);ultimo=s[k]
 }
 o.vano=max(...[s[alto],...r.map(([k])=>s[k]),s[bajo]].map((v,i,a)=>i?v-a[i-1]:0))
 return r
}
const tableros=obras.map(o=>[o.grupo,o.nombre,o.carriles,o.ancho,1,!!o.bus,true,o.puntos,pilas(o)])

// ---------------------------------------------------------------- pasarelas
function pasarela(p){
 const [dx,dz]=p.correr??[0,0]
 const piezas=p.piezas.map(({tipo,ancho,eje})=>{
  const s=medir(eje),f=eje.map(q=>q[2])
  eje.forEach((q,i)=>{
   if(q[2]!==undefined)return
   let a=i,b=i;while(eje[a][2]===undefined)a--;while(eje[b][2]===undefined)b++
   f[i]=eje[a][2]+(eje[b][2]-eje[a][2])*(s[i]-s[a])/(s[b]-s[a])
  })
  const puntos=[]
  for(let i=0;i<eje.length;i++){
   const n=i?ceil((s[i]-s[i-1])/4):1
   for(let k=i?1:0;k<=(i?n:0);k++){
    const t=k/n,a=eje[max(0,i-1)],b=eje[i],m=(u,v)=>u+(v-u)*t
    puntos.push([mm((i?m(a[0],b[0]):b[0])+dx),mm((i?m(a[1],b[1]):b[1])+dz),mm(i?m(f[i-1],f[i]):f[0])])
   }
  }
  const d=medir(puntos),apoyos=[]
  let ultimo=-9
  for(let k=1;k<puntos.length-1;k++){
   if(puntos[k][2]<.43||d[k]-ultimo<13)continue
   if(!libre(puntos[k][0],puntos[k][1],.75)||tablerosTM.some(t=>cerca(t[7],...puntos[k])[0]<1))continue
   apoyos.push(k);ultimo=d[k]
  }
  // Junto al mástil el tablero cuelga de los tirantes: sin columnas en los primeros 28 m.
  return [tipo,ancho,puntos,p.mastil?apoyos.filter(k=>d[k]>28):apoyos]
 })
 // El cuarto dato de una referencia abre las barandas donde se juntan dos piezas (pasarelas.js).
 const refs=p.cruza.map(([x,z])=>[mm(x),mm(z),5.72,1])
 if(!p.mastil)return [p.nombre,false,refs,piezas]
 // Pies del mástil en A: 2,5 m a cada lado del eje a la altura del tablero, abriéndose 0,3 m por metro hacia abajo.
 const [q,b]=piezas[0][2],l=hypot(b[0]-q[0],b[1]-q[1]),alto=max(...refs.map(([x,z,h])=>altura(x,z)+h))-altura(q[0],q[1]),w=2.5+.3*alto
 return [p.nombre,false,refs,piezas,[1,-1].map(s=>[mm(q[0]+(b[1]-q[1])/l*w*s),mm(q[1]-(b[0]-q[0])/l*w*s)])]
}
const pasarelas=datos.pasarelas.map(pasarela)
// Un carril continuo por sentido, sobre el recorrido de los buses. Frente al andén la losa se abre
// hasta el borde de la plataforma, con una transición de 24 m, y sus líneas siguen sin cortes.
const medio=1.69,transicion=24
const {caja,rutas:rutasTM,estacion}=datos.carrilesTM,plataformas=plantasTM.find(e=>e.id===estacion).piezas.map(p=>p[1])
const enCaja=([x,z])=>x>caja[0]&&x<caja[2]&&z>caja[1]&&z<caja[3]
function carriles(ruta){
 const eje=recorridosTM.find(r=>r.ruta===ruta).puntos,s=medir(eje),losas=[]
 let tramo=[]
 const cerrar=()=>{if(tramo.length>6)losas.push(tramo);tramo=[]}
 // Eje promediado en 12 m: redondea los quiebres del recorrido.
 const centro=d=>{let x=0,z=0;for(let k=-6;k<=6;k++){const p=enEje(eje,s,max(0,min(s.at(-1),d+k)));x+=p[0]/13;z+=p[1]/13}return [x,z]}
 // La losa entra 0,4 m bajo cada tablero y llega justo al borde de la caja.
 const sobreTablero=p=>tablerosTM.some(t=>{const [e,q]=cerca(t[7],...p);return e<.4&&q>.4&&q<medir(t[7]).at(-1)-.4})
 const metros=[]
 for(let d=0;d<s.at(-1);d+=.5){
  metros.push(d)
  if(enCaja(centro(d))===enCaja(centro(d+.5)))continue
  let a=d,b=d+.5;const dentro=enCaja(centro(a))
  for(let k=0;k<24;k++){const m=(a+b)/2;if(enCaja(centro(m))===dentro)a=m;else b=m}
  metros.push(dentro?a:b)
 }
 for(const d of metros){
  const p=centro(d)
  if(!enCaja(p)||sobreTablero(p)){cerrar();continue}
  const a=centro(d-2),b=centro(d+2),l=hypot(b[0]-a[0],b[1]-a[1])
  // Normal a la izquierda de la marcha, donde queda el andén.
  const u=(b[1]-a[1])/l,v=-(b[0]-a[0])/l;let g=Infinity
  for(const q of plataformas)for(let i=0;i<q.length;i++){
   const [x,z]=q[i],[X,Z]=q[(i+1)%q.length],D=u*(Z-z)-v*(X-x)
   if(abs(D)<1e-6)continue
   const t=((x-p[0])*(Z-z)-(z-p[1])*(X-x))/D,f=((x-p[0])*v-(z-p[1])*u)/D
   if(t>0&&t<5&&f>=-.001&&f<=1.001)g=min(g,t)
  }
  tramo.push({p,u,v,d,g})
 }
 cerrar()
 return losas.map(t=>{
  // El borde más saliente en 4 m a cada lado: los puntos van cada 4 m y entre ellos la losa es recta.
  const g=t.map((_,i)=>min(...t.slice(max(0,i-8),i+9).map(q=>q.g)));t.forEach((q,i)=>{q.g=g[i]})
  const frente=t.filter(q=>q.g<Infinity),ancho=q=>{
   if(q.g<Infinity)return q.g-.04
   const c=frente.reduce((a,b)=>!a||abs(b.d-q.d)<abs(a.d-q.d)?b:a,null)
   return c?medio+(c.g-.04-medio)*(1-suave(abs(c.d-q.d)/transicion)):medio
  }
  const izq=t.map(ancho),w=t.map((_,i)=>{const v=izq.slice(max(0,i-6),i+7);return min(izq[i],v.reduce((a,b)=>a+b)/v.length)})
  const k=t.map((_,i)=>i).filter(i=>i%8===0&&i<t.length-4||i===t.length-1)
  return [k.map(i=>[mm(t[i].p[0]+t[i].u*(w[i]-medio)/2),mm(t[i].p[1]+t[i].v*(w[i]-medio)/2)]),1,0,k.map(i=>mm((w[i]+medio)/2/medio))]
 })
}
const suave=t=>{t=max(0,min(1,t));return t*t*(3-2*t)}
const calzadas=[...rutasTM.flatMap(carriles),...datos.calzadasTM.map(c=>c.lisa?[c.eje,1,1]:[c.eje,1])]

// Paso de la ciclorruta bajo el carril que sale del puente curvo: dos rampas abiertas y un tramo cubierto.
const paso=(()=>{
 const o=datos.pasoCiclorruta,s=medir(o.eje),[a,b]=[o.desde,o.hasta].map(p=>cerca(o.eje,...p)[1]),[p,q]=o.cubierto.map(v=>cerca(o.eje,...v)[1]),n=ceil((b-a)/2),eje=[]
 for(let k=0;k<=n;k++){
  const d=a+(b-a)*k/n,[x,z]=enEje(o.eje,s,d)
  eje.push([mm(x),mm(z),k&&k<n?mm(-(d<p?subida(d-a,p-a,o.hondo):d>q?subida(b-d,b-q,o.hondo):o.hondo)):0])
 }
 const m=medir(eje).map(v=>v+a),entrada=m.findIndex(v=>v>=p),salida=m.findLastIndex(v=>v<=q)
 // Huella abierta por sector, a 4 puntos por metro: [x,z,ancho,alto,tiras].
 const abierto=(x,z)=>eje.some(([X,Z,h],i)=>{
  if(!i||i>entrada&&i<=salida||min(h,eje[i-1][2])>-.07)return false
  const [u,v]=eje[i-1],dx=X-u,dz=Z-v,l=dx*dx+dz*dz,t=((x-u)*dx+(z-v)*dz)/l
  return t>=-.03&&t<=1.03&&hypot(x-u-dx*t,z-v-dz*t)<=o.ancho+.12
 })
 const excavaciones={},xs=eje.map(e=>e[0]),zs=eje.map(e=>e[1])
 for(const id of new Set(eje.map(([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)))){
  const [i,j]=id.split('_').map(Number),x0=max(i*256-128,floor(min(...xs))-2),z0=max(j*256-243,floor(min(...zs))-2),x1=min(i*256+128,ceil(max(...xs))+2),z1=min(j*256+13,ceil(max(...zs))+2)
  const w=4*(x1-x0),h=4*(z1-z0),tiras=[]
  for(let f=0;f<h;f++)for(let c=0;c<w;c++){
   if(!abierto(x0+(c+.5)/4,z0+(f+.5)/4))continue
   const de=c;while(c<w&&abierto(x0+(c+.5)/4,z0+(f+.5)/4))c++
   tiras.push(f*w+de,c-de)
  }
  if(tiras.length)excavaciones[id]=[x0,z0,w,h,tiras]
 }
 return {pasos:[[o.nombre,[[o.ancho,0,false,entrada,salida,eje,false,true]]]],excavaciones}
})()

const J=v=>JSON.stringify(v),lista=v=>'[\n'+v.map(J).join(',\n')+'\n]'
await writeFile(new URL('../../dist/cruces68.js',import.meta.url),`// Avenida 68 con La Esperanza y con la 26 (punto 2). Lo escribe source/cruces/68.mjs: no editar a mano.
// Mismos formatos de tableros.js y desnivelesDatos.js. Metros del juego. Ejes © colaboradores de OpenStreetMap (ODbL).
export const tableros=${lista(tableros)}
export const reemplazos={}
export const pasos=${J(paso.pasos)}
export const excavaciones=${J(paso.excavaciones)}
export const niveles=${J(niveles)}
export const bordillos={}
export const ejes=${J(ejes)}
// Bordillos por sector: [los que se retiran, los que quedan en su lugar], en decímetros.
export const cambiosBordillo=${J(bordillos)}
// Puentes peatonales, con el formato de pasarelasDatos.js, y carriles de TransMilenio a ras.
export const pasarelas=${lista(pasarelas)}
export const calzadasTM=${lista(calzadas)}
// Dentro de esta caja mandan los carriles de arriba: las losas de los demás archivos se cortan en su borde.
export const cajasCalzadaTM=${J([caja])}
// Aspecto por grupo: vigas a la vista, baranda amarilla y ciclorruta azul.
export const aspectos={
 'Avenida 68 · La Esperanza':{detallado:true,baranda:0xd49a25},
 'Avenida 68 · Calle 26':{detallado:true,baranda:0xd49a25,ciclo:0x4a7f9c}
}
`)
for(const o of obras){
 const s=medir(o.puntos);let g=0
 for(let k=1;k<o.puntos.length;k++){const y=q=>altura(q[0],q[1])+q[2];g=max(g,abs(y(o.puntos[k])-y(o.puntos[k-1]))/(s[k]-s[k-1]))}
 console.log(o.id.padEnd(22),'largo',round(s.at(-1)),'alto',max(...o.puntos.map(p=>p[2])).toFixed(1),'pendiente',(g*100).toFixed(1)+' %','vías',o.propias??'-','vano',o.vano?.toFixed(0)??'-')
}
for(const [id,[a,b]] of Object.entries(bordillos))console.log('bordillos',id,'quita',a.length,'pone',b.length)
for(const c of calzadas)console.log('carril',c[0].length,J(c[0][0]),J(c[0].at(-1)),c[3]?'escala '+min(...c[3])+' a '+max(...c[3]):'')
for(const p of pasarelas)console.log(p[0],p[3].map(q=>[q[2].length,'apoyos',J(q[3])].join(' ')).join(' | '))
