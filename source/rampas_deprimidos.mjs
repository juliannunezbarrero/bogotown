// Rasante de los deprimidos genéricos: rampas de pendiente acotada con
// acuerdos verticales, en vez del smoothstep de desniveles.py (12,6 % de
// máxima en accesos de 62 m). Posproceso de dist/desnivelesDatos.js:
//  1. Prolonga en planta los accesos que en la realidad empiezan antes (la
//     Novena en la Calle 100), siguiendo las vías OSM de
//     source/datos/accesos_deprimidos_osm.json (bajar_accesos_osm.mjs).
//  2. Recalcula las cotas h de cada eje contra una rasante absoluta
//     (disenar): parábola, recta y parábola desde la cota de calle de cada
//     boca hasta un fondo recto a la profundidad de diseño como mínimo. La
//     pendiente es la menor que deja 4,5 m libres bajo la losa y llega al
//     fondo a lo sumo 25 m dentro del tramo cubierto. h=y-altura(x,z). Si el
//     perfil relativo anterior diera menos pendiente absoluta, se usa ése.
//  3. Agrega a excavacionesCiudad la huella abierta nueva (la zanja sólo crece).
// Los peatonales (escalinatas) no se tocan. Es idempotente.
// Corre dos veces en la cadena: antes de
// los rellenos (planta) y después (rasante sobre el MDT rellenado).
// Uso: node source/rampas_deprimidos.mjs [--medir]
import {readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {dirname,join} from 'node:path'

const RAIZ=join(dirname(fileURLToPath(import.meta.url)),'..')
const ARCHIVO=join(RAIZ,'dist/desnivelesDatos.js')
const medir=process.argv.includes('--medir')
const ACUERDO=12          // longitud de cada parábola (m)
const LIBRE=4.5+.366      // gálibo 4,5 m: rasante a +.186 y losa a -.18
const DENTRO=25           // máximo avance del fondo de la rampa bajo la losa (m)
// Prolongaciones: vía OSM y, si se da, largo máximo de la rampa abierta.
const PROLONGAR={
 'Calle 100 · Avenida Carrera 9':[
  {ruta:0,extremo:'inicio',via:1015987847},
  {ruta:0,extremo:'fin',via:913418855},
  {ruta:1,extremo:'inicio',via:1157067603,largo:88},
  {ruta:1,extremo:'fin',via:1015987848},
 ],
}

const texto=readFileSync(ARCHIVO,'utf8')
const lineas=texto.split('\n')
const datos={}
for(const l of lineas){
 const m=l.match(/^export const (\w+)=(.*)$/)
 if(m)datos[m[1]]=JSON.parse(m[2])
}
const vias=JSON.parse(readFileSync(join(RAIZ,'source/datos/accesos_deprimidos_osm.json'),'utf8'))
const r3=v=>{const r=Math.round(v*1000)/1000;return r===0?0:r}

function recorrido(p){
 const s=[0]
 for(let i=1;i<p.length;i++)s.push(s[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))
 return s
}
function proyectar(p,[x,z]){
 const s=recorrido(p);let mejor=Infinity,t=0
 for(let i=1;i<p.length;i++){
  const [a,b]=p[i-1],[c,d]=p[i],dx=c-a,dz=d-b,L=Math.hypot(dx,dz)||1
  const u=Math.max(0,Math.min(L,((x-a)*dx+(z-b)*dz)/L)),e=Math.hypot(x-a-u*dx/L,z-b-u*dz/L)
  if(e<mejor){mejor=e;t=s[i-1]+u}
 }
 return [t,mejor,s.at(-1)]
}
function punto(p,t){
 const s=recorrido(p)
 for(let i=1;i<p.length;i++)if(t<=s[i]||i===p.length-1){
  const f=(t-s[i-1])/((s[i]-s[i-1])||1)
  return [p[i-1][0]+f*(p[i][0]-p[i-1][0]),p[i-1][1]+f*(p[i][1]-p[i-1][1])]
 }
}
// Estaciones cada ≤2,5 m entre t0 y t1 sobre la vía, sin el extremo t1.
function tramo(p,t0,t1){
 const n=Math.ceil(Math.abs(t1-t0)/2.5),r=[]
 for(let k=0;k<n;k++)r.push(punto(p,t0+(t1-t0)*k/n))
 return r
}

// Caída de la rasante a la distancia s de la boca.
function caida(s,g,D,Lc){
 if(D/g<Lc)Lc=D/g
 const S=D/g+Lc
 if(s<=0)return 0
 if(s<Lc)return g*s*s/(2*Lc)
 if(s<S-Lc)return g*(s-Lc/2)
 if(s<S)return D-g*(S-s)**2/(2*Lc)
 return D
}
function pendiente(Lo,C,D){
 const Lc=Math.min(ACUERDO,Lo/3)
 const necesaria=Math.min(LIBRE,D-1e-5)
 // (a) gálibo en el portal: caída monótona en g, bisección.
 let a=.005,b=1
 for(let k=0;k<60;k++){const g=(a+b)/2;if(caida(Lo,g,D,Lc)>=necesaria)b=g;else a=g}
 // (b) fondo a lo sumo DENTRO m bajo la losa.
 const llenar=D/(Lo+Math.min(DENTRO,C/2-1)-Lc)
 return [Math.max(b,llenar),Lc]
}

// Profundidad de diseño (OBRAS de desniveles.py): mínima bajo el tramo cubierto.
const PROFUNDIDAD={
 'Calle 100 · Avenida Carrera 9':5.2,'Calle 72 · Avenida Caracas':5.5,'NQS · Calle 92':4.9,
 'Avenida Carrera 6 · El Refugio':4.9,'TransMilenio · NQS y Calle 80':4.8,'TransMilenio · Héroes':4.8,
 'Calle 80 · Paso mixto de Héroes':4.8,
}
// El MDT del juego (relieve.js) leído del disco: la rasante absoluta se apoya
// en el terreno ya rellenado, así que este guion corre después de los rellenos.
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async p=>new Response(readFileSync(new URL(String(p).split('?')[0],dist)))
const {altura,cargarPagina,cargarRelieve}=await import('../dist/relieve.js')
await cargarRelieve()
for(const [,rutas] of datos.pasosInferiores)for(const r of rutas)for(const [x,z] of r[5])await cargarPagina(x,z)

// Rasante absoluta y(s): cota de calle en cada boca, parábola, recta y
// parábola hasta empalmar con el fondo; el fondo del tramo cubierto es una
// recta (sin las ondulaciones del terreno de encima) a la profundidad de
// diseño D como mínimo. Para cada rampa, la menor pendiente que deja 4,5 m
// libres bajo la losa en todo el tramo cubierto que recorre y llega al fondo
// a lo sumo DENTRO m bajo la losa. Devuelve h=y-altura, nunca sobre el terreno.
function disenar(s,T,entrada,salida,D){
 const n=s.length,total=s.at(-1),a=s[entrada],b=s[salida]
 // Fondo: recta entre los portales, bajada hasta quedar a D bajo todo el tramo.
 let y0=T[entrada]-D,y1=T[salida]-D,baja=0
 const recta=d=>y0+(y1-y0)*(d-a)/((b-a)||1)
 for(let i=entrada;i<=salida;i++)baja=Math.max(baja,recta(s[i])-(T[i]-D))
 const fondo=d=>recta(d)-baja
 const libre=Math.min(LIBRE,D-1e-5)
 function rampa(boca,d0,sentido,Lo){
  // d0: distancia de la estación al portal medida desde la boca.
  const Lc=Math.min(ACUERDO,Lo/3),dist=i=>sentido>0?s[i]:total-s[i]
  const perfil=g=>{
   // Punto de empalme con el fondo: iteración de punto fijo (el fondo casi no inclina).
   let S=Lo
   for(let k=0;k<20;k++){const hondo=T[boca]-fondo(sentido>0?S:total-S);S=Math.max(.1,hondo)/g+Lc}
   const hondo=Math.max(.1,T[boca]-fondo(sentido>0?S:total-S))
   return {S,y:d=>d>=S?null:T[boca]-caida(d,g,hondo,Lc)}
  }
  const cumple=g=>{
   const {S,y}=perfil(g)
   if(S>Lo+Math.min(DENTRO,(b-a)/2-1))return false
   for(let i=0;i<n;i++){
    const d=dist(i);if(d<Lo-.01||d>=S)continue
    if(y(d)-T[i]>-libre)return false
   }
   return true
  }
  let lo=.005,hi=1.2
  for(let k=0;k<60;k++){const g=(lo+hi)/2;if(cumple(g))hi=g;else lo=g}
  return perfil(hi)
 }
 const ent=rampa(0,a,1,a),sal=rampa(n-1,b,-1,total-b)
 return s.map((d,i)=>{
  const yi=ent.y(d),ys=sal.y(total-d)
  const y=Math.max(yi??fondo(d),ys??fondo(d))
  return Math.min(0,y-T[i])
 })
}

const informe=[]
for(const [nombre,rutas] of datos.pasosInferiores){
 if(rutas.every(r=>r[7]))continue
 rutas.forEach((ruta,k)=>{
  let [ancho,,,entrada,salida,eje]=ruta
  const maximaDe=e=>{const s=recorrido(e);let m=0;for(let i=1;i<e.length;i++){const d=s[i]-s[i-1];if(d>.3)m=Math.max(m,Math.abs(e[i][2]-e[i-1][2])/d)}return m}
  const previa=maximaDe(eje)
  for(const ext of PROLONGAR[nombre]||[]){
   if(ext.ruta!==k)continue
   const p=vias[ext.via].puntos
   let s=recorrido(eje)
   if(ext.extremo==='inicio'){
    const [t,error]=proyectar(p,eje[0])
    if(error>1)throw Error(`${nombre}: la boca no está sobre la vía ${ext.via} (${error.toFixed(2)} m)`)
    const extra=Math.min(t,ext.largo?ext.largo-s[entrada]:t)
    if(extra>.5){
     const nuevos=tramo(p,t-extra,t).map(([x,z])=>[r3(x),r3(z),0])
     eje=[...nuevos,...eje];entrada+=nuevos.length;salida+=nuevos.length
    }
   }else{
    const [t,error,L]=proyectar(p,eje.at(-1))
    if(error>1)throw Error(`${nombre}: la boca no está sobre la vía ${ext.via} (${error.toFixed(2)} m)`)
    const extra=Math.min(L-t,ext.largo?ext.largo-(s.at(-1)-s[salida]):L-t)
    if(extra>.5){
     // tramo() va de t+extra hacia t sin incluir t: invertido queda en orden de marcha.
     eje=[...eje,...tramo(p,t+extra,t).reverse().map(([x,z])=>[r3(x),r3(z),0])]
    }
   }
  }
  const s=recorrido(eje),total=s.at(-1),D=PROFUNDIDAD[nombre]
  const Li=s[entrada],Ls=total-s[salida],C=s[salida]-s[entrada]
  const T=eje.map(([x,z])=>altura(x,z))
  const absoluta=disenar(s,T,entrada,salida,D)
  // El perfil relativo anterior (h contra el terreno de cada estación) queda
  // como respaldo si el absoluto no lo mejora.
  const [gi,ci]=pendiente(Li,C,D),[gs,cs]=pendiente(Ls,C,D)
  const relativa=s.map(d=>-Math.min(D,caida(d,gi,D,ci),caida(total-d,gs,D,cs)))
  const pendienteAbs=h=>{let m=0;for(let i=1;i<h.length;i++){const d=s[i]-s[i-1];if(d>.3)m=Math.max(m,Math.abs(T[i]+h[i]-T[i-1]-h[i-1])/d)}return m}
  const usar=pendienteAbs(absoluta)<=pendienteAbs(relativa)?absoluta:relativa
  for(let i=0;i<eje.length;i++)eje[i]=[eje[i][0],eje[i][1],r3(usar[i])]
  const g=pendienteAbs(eje.map(q=>q[2]))
  ruta[3]=entrada;ruta[4]=salida;ruta[5]=eje
  // Medida real sobre las cotas escritas.
  const maxima=maximaDe(eje)
  const libre=-eje[entrada][2]-.366,libre2=-eje[salida][2]-.366
  informe.push(`${nombre} ruta ${k}: accesos ${Li.toFixed(0)}/${Ls.toFixed(0)} m, cubierto ${C.toFixed(0)} m; `+
   `rasante ${usar===absoluta?'absoluta':'relativa'}, pendiente absoluta máx ${(100*g).toFixed(1)} %, relativa ${(100*maxima).toFixed(1)} % `+
   `(antes ${(100*previa).toFixed(1)} %), gálibo en portales ${libre.toFixed(2)}/${libre2.toFixed(2)} m`)
 })
}
console.log(informe.join('\n'))

// Huella abierta (rampas con h<-.07) en máscaras de 0,25 m por sector de 256 m.
function abiertos(ruta){
 const [ancho,,,entrada,salida,eje]=ruta
 return [eje.slice(0,entrada+1),eje.slice(salida)].map(t=>t.filter(p=>p[2]<-.07).map(p=>[p[0],p[1]]))
  .filter(t=>t.length>1).map(t=>({t,w:ancho+.12}))
}
// Buffer con extremos planos: dentro si algún segmento está a ≤w con la
// proyección dentro del segmento, o si está a ≤w de un vértice interior.
function dentro(x,z,{t,w}){
 for(let i=1;i<t.length;i++){
  const [a,b]=t[i-1],[c,d]=t[i],dx=c-a,dz=d-b,L2=dx*dx+dz*dz
  if(!L2)continue
  const u=((x-a)*dx+(z-b)*dz)/L2
  if(u>=0&&u<=1&&Math.abs((x-a)*dz-(z-b)*dx)/Math.sqrt(L2)<=w)return true
  if(i<t.length-1&&Math.hypot(x-c,z-d)<=w)return true
 }
 return false
}
const sectores=new Map()
for(const [,rutas] of datos.pasosInferiores){
 if(rutas.every(r=>r[7]))continue
 for(const ruta of rutas)for(const pol of abiertos(ruta)){
  const xs=pol.t.map(p=>p[0]),zs=pol.t.map(p=>p[1])
  const a=Math.min(...xs)-pol.w,b=Math.min(...zs)-pol.w,c=Math.max(...xs)+pol.w,d=Math.max(...zs)+pol.w
  for(let i=Math.floor((a+128)/256);i<=Math.floor((c+128)/256);i++)for(let j=Math.floor((b+243)/256);j<=Math.floor((d+243)/256);j++){
   const id=`${i}_${j}`
   if(!sectores.has(id))sectores.set(id,[])
   sectores.get(id).push([pol,a,b,c,d])
  }
 }
}
let agregados=0
for(const [id,pols] of sectores){
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243,N=1024
 const m=new Uint8Array(N*N),viejo=datos.excavacionesCiudad[id]
 if(viejo){
  const [x0,z0,w,h,tiras]=viejo,ci=Math.round((x0-X)*4),cj=Math.round((z0-Z)*4)
  for(let k=0;k<tiras.length;k+=2)for(let q=tiras[k];q<tiras[k]+tiras[k+1];q++)m[(cj+Math.floor(q/w))*N+ci+q%w]=1
 }
 for(const [pol,a,b,c,d] of pols){
  for(let r=Math.max(0,Math.floor((b-Z)*4));r<=Math.min(N-1,Math.ceil((d-Z)*4));r++)
   for(let q=Math.max(0,Math.floor((a-X)*4));q<=Math.min(N-1,Math.ceil((c-X)*4));q++){
    const k=r*N+q
    if(!m[k]&&dentro(X+(q+.5)/4,Z+(r+.5)/4,pol)){m[k]=1;agregados++}
   }
 }
 let i0=N,j0=N,i1=-1,j1=-1
 for(let r=0;r<N;r++)for(let q=0;q<N;q++)if(m[r*N+q]){i0=Math.min(i0,q);i1=Math.max(i1,q);j0=Math.min(j0,r);j1=Math.max(j1,r)}
 if(i1<0)continue
 const w=i1-i0+1,h=j1-j0+1,tiras=[]
 for(let r=0;r<h;r++){
  let q=0
  while(q<w){
   if(!m[(j0+r)*N+i0+q]){q++;continue}
   const ini=q
   while(q<w&&m[(j0+r)*N+i0+q])q++
   tiras.push(r*w+ini,q-ini)
  }
 }
 datos.excavacionesCiudad[id]=[X+i0/4,Z+j0/4,w,h,tiras]
}
console.log('píxeles de excavación agregados:',agregados,'en',sectores.size,'sectores')

if(!medir){
 const salida=lineas.map(l=>{
  const m=l.match(/^export const (\w+)=/)
  return m&&datos[m[1]]?`export const ${m[1]}=`+JSON.stringify(datos[m[1]]):l
 })
 writeFileSync(ARCHIVO,salida.join('\n'))
}
