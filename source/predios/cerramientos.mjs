// Junta los cerramientos de todos los predios y genera los datos por celda que dibuja
// dist/cerramientos.js. Idempotente: la salida depende sólo de los JSON.
//
//   node source/predios/cerramientos.mjs [--sin-validar] [--estricto] [archivo.json ...]
//
// Sin archivos lee source/predios/cerramientos/*.json (los que empiezan por "_" se ignoran).
// Con archivos agrega esos a los de la carpeta, para probar un trazado sin guardarlo ahí.
// Escribe dist/cerramientosDatos.js y dist/cerramientosIndice.js. Con --estricto sale con error
// si hay avisos.
//
// Formato de cada JSON, en metros del juego:
// { "predio":"...", "fuente":"...", "dentro":[x,z],
//   "tramos":[{ "tipo":"reja-zocalo", "puntos":[[x,z],...], "alto":2.4, "cerrado":false, ... }],
//   "porterias":[{ "x":0,"z":0,"rumbo":0,"ancho":8,"tipo":"porton","color":"#...","caseta":true }] }
//
// Tramo · obligatorios: tipo, puntos. Opcionales:
//   alto, cerrado, color        color de barrotes, malla, muro, lámina, lona o alambre
//   colorPoste                  postes y travesaños de malla, lámina, polisombra y púas
//   zocalo, altoZocalo          color y altura del zócalo o bordillo (0 = sin zócalo)
//   seto                        true, o {"alto":2.3,"fondo":0.8}: seto podado por dentro
//   concertina, grafiti, maleza true. El grafiti sólo va en muros y mira a la calle: grupos de pintas
//                               distintas con tramos limpios. Todo muro lleva manchas de humedad y lavado
//   ligero                      true: a media distancia se dibuja como de lejos (linderos largos en celdas livianas)
//   columnas                    true, o {"cada":12,"color":"#...","ancho":0.4,"material":"cement|brick"}. Con "fondo" es un
//                               paño de muro de ese grueso, no un pilar cuadrado
//   retiro                      metros que se corre la línea hacia adentro (el lindero cae en el andén)
//   vanoLejos                   metros por paño a media distancia (6 por defecto). Más, sólo en terreno plano
//   dentro                      punto interior del predio, si el general no sirve para este tramo
//   amplio                      true: a media distancia y de lejos, paños del doble de largo y sin rieles, para predios
//                               grandes y planos. 2: también de cerca, para linderos sin andén o tapados por el seto;
//                               de lejos, la malla sin seto no se dibuja
// Portería · obligatorios: x, z, ancho. Opcionales:
//   tipo                        "porton" (por defecto) o "talanquera"
//   rumbo                       radianes como en ?calle= (0 mira a -Z), mirando hacia adentro. Sólo se
//                               usa si no hay un tramo a menos de 8 m; si lo hay manda el tramo
//   abierta                     true por defecto. false la cierra y estorba el paso
//   hojas                       "corrediza" o "batientes" (por defecto, corrediza desde 5,5 m)
//   relleno                     "barrotes", "malla" o "lamina" (por defecto, según el tramo)
//   caseta                      true, "derecha" o "izquierda" (entrando)
//   color, alto, pilares (false los quita), colorPilar, colorCaseta
// El tramo se dibuja completo: la portería abre sola su vano, no hace falta partirlo.
import {readdirSync,readFileSync,writeFileSync,existsSync} from 'node:fs'
import {basename,resolve} from 'node:path'
import {gunzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
const RAIZ=fileURLToPath(new URL('../../',import.meta.url)),DIR=RAIZ+'source/predios/cerramientos/'
const r2=v=>Math.round(v*100)/100||0
const base={
 'reja-zocalo':{alto:2.5,color:'#17191b',zocalo:'#e4e2da',altoZocalo:.5,vano:2.5},
 'malla-eslabonada':{alto:2.3,color:'#a4aaa8',colorPoste:'#8f9694',zocalo:'#a7a59c',altoZocalo:.12,vano:3},
 'muro-ladrillo':{alto:2.5,color:'#ab8272',zocalo:'#b3aea3',vano:4},
 'muro-concreto':{alto:2.5,color:'#b9b6ad',vano:3},
 'lamina-obra':{alto:2.5,color:'#e6e9ea',colorPoste:'#777c7e',zocalo:'#aaa79e',altoZocalo:.35,vano:2.4},
 'polisombra':{alto:2.1,color:'#2f6a48',colorPoste:'#8d7a55',vano:2.8},
 'postes-puas':{alto:1.35,color:'#6d6a64',colorPoste:'#b4b0a5',vano:2.6}
}
const camposTramo=new Set(['tipo','puntos','alto','cerrado','color','colorPoste','zocalo','altoZocalo','piedra','seto','concertina','grafiti','maleza','ligero','columnas','retiro','dentro','amplio','nota','nombre','fuente','vanoLejos'])
const camposPorteria=new Set(['x','z','rumbo','ancho','tipo','color','caseta','abierta','hojas','relleno','alto','pilares','colorPilar','colorCaseta','nota','nombre','fuente'])
export const celdaDe=(x,z)=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const esColor=c=>/^#[0-9a-f]{6}$/i.test(c)
function estiloDe(t,lugar){
 const d=base[t.tipo]
 if(!d)throw Error(lugar+': tipo desconocido "'+t.tipo+'". Hay: '+Object.keys(base).join(', '))
 for(const k in t)if(!camposTramo.has(k))throw Error(lugar+': campo desconocido "'+k+'"')
 const e={tipo:t.tipo,...d}
 for(const k of ['alto','color','colorPoste','zocalo','altoZocalo','vanoLejos'])if(t[k]!==undefined)e[k]=t[k]
 for(const k of ['color','colorPoste','zocalo'])if(e[k]!==undefined&&!esColor(e[k]))throw Error(lugar+': '+k+' debe ser "#rrggbb"')
 if(!(e.alto>=.5&&e.alto<=8))throw Error(lugar+': alto fuera de 0,5 a 8 m')
 if(t.color&&!t.colorPoste&&t.tipo==='malla-eslabonada')e.colorPoste=t.color
 for(const k of ['concertina','grafiti','maleza','piedra','ligero','amplio'])if(t[k])e[k]=t[k]===2?2:true
 if(e.piedra&&t.tipo!=='reja-zocalo')throw Error(lugar+': piedra sólo va en reja-zocalo')
 if(e.grafiti&&!t.tipo.startsWith('muro'))throw Error(lugar+': grafiti sólo va en muros')
 if(t.seto){e.seto=true;e.altoSeto=t.seto.alto??r2(e.alto-.05);e.fondoSeto=t.seto.fondo??.8}
 if(t.columnas){
  const c=t.columnas===true?{}:t.columnas
  e.columnas={cada:c.cada??12,ancho:c.ancho??.4,...c.fondo&&{fondo:c.fondo},material:c.material??(t.tipo==='muro-ladrillo'?'brick':'cement'),color:c.color??e.zocalo??'#b9b6ad'}
  if(!esColor(e.columnas.color)||!['cement','brick','solid'].includes(e.columnas.material))throw Error(lugar+': columnas mal descritas')
 }
 return e
}
// Quitar vértices repetidos y los que se apartan menos de 8 cm de la recta (Douglas-Peucker).
function simplificar(p,tol=.08){
 p=p.filter((q,i)=>!i||dist(q,p[i-1])>.05)
 const quedan=new Set([0,p.length-1]),pila=[[0,p.length-1]]
 while(pila.length){
  const [a,b]=pila.pop();let mayor=tol,k=-1
  const dx=p[b][0]-p[a][0],dz=p[b][1]-p[a][1],l=Math.hypot(dx,dz)
  for(let i=a+1;i<b;i++){
   const d=l<.01?dist(p[i],p[a]):Math.abs((p[i][0]-p[a][0])*dz-(p[i][1]-p[a][1])*dx)/l
   if(d>mayor){mayor=d;k=i}
  }
  if(k>0){quedan.add(k);pila.push([a,k],[k,b])}
 }
 return p.filter((_,i)=>quedan.has(i))
}
const area=p=>p.reduce((s,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return s+x*v-u*z},0)/2
// Con u=(ux,uz) el interior va hacia N=(-uz,ux): área positiva con esta fórmula.
function orientar(p,cerrado,dentro){
 if(cerrado)return area(p.slice(0,-1))>0?p:p.slice().reverse()
 let s=0
 for(let i=1;i<p.length;i++){
  const [x,z]=p[i-1],[X,Z]=p[i],l=dist(p[i-1],p[i])
  s+=Math.sign(-(Z-z)*(dentro[0]-(x+X)/2)+(X-x)*(dentro[1]-(z+Z)/2))*l
 }
 return s>=0?p:p.slice().reverse()
}
function retirar(p,cerrado,d){
 const n=p.length,dir=(i,j)=>{const l=dist(p[i],p[j])||1;return [(p[j][0]-p[i][0])/l,(p[j][1]-p[i][1])/l]}
 let r=p.map((q,i)=>{
  const a=i?dir(i-1,i):cerrado?dir(n-2,n-1):dir(0,1),b=i<n-1?dir(i,i+1):cerrado?dir(0,1):dir(n-2,n-1)
  const x=-(a[1]+b[1]),z=a[0]+b[0],k=2/Math.max(.5,x*x+z*z)
  return {q:[q[0]+x*k*d,q[1]+z*k*d],dir:b}
 })
 // Un lado más corto que el retiro se invierte: reemplazarlo por su punto medio.
 for(let i=0;i<r.length-1&&r.length>4;){
  const [a,b]=[r[i],r[i+1]]
  if((b.q[0]-a.q[0])*a.dir[0]+(b.q[1]-a.q[1])*a.dir[1]>=.05){i++;continue}
  r.splice(i,2,{q:[(a.q[0]+b.q[0])/2,(a.q[1]+b.q[1])/2],dir:b.dir});i=Math.max(0,i-1)
 }
 r=r.map(o=>o.q)
 if(cerrado)r[r.length-1]=[...r[0]]
 return r
}
// Partes [s0,s1] de una línea, en metros desde su comienzo.
function cortar(p,s0,s1){
 const r=[];let s=0
 for(let i=1;i<p.length;i++){
  const l=dist(p[i-1],p[i]),q=t=>[p[i-1][0]+(p[i][0]-p[i-1][0])*t,p[i-1][1]+(p[i][1]-p[i-1][1])*t]
  const a=Math.max(0,(s0-s)/l),b=Math.min(1,(s1-s)/l)
  if(b>a){if(!r.length)r.push(q(a));r.push(q(b))}
  s+=l
 }
 return r
}
const largoDe=p=>p.reduce((s,q,i)=>i?s+dist(q,p[i-1]):0,0)
function cercano(p,x,z){
 let mejor={d:Infinity},s=0
 for(let i=1;i<p.length;i++){
  const [a,b]=p[i-1],dx=p[i][0]-a,dz=p[i][1]-b,l=Math.hypot(dx,dz)
  const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(l*l))),d=Math.hypot(x-a-t*dx,z-b-t*dz)
  if(d<mejor.d)mejor={d,s:s+t*l,x:a+t*dx,z:b+t*dz,ux:dx/l,uz:dz/l}
  s+=l
 }
 return mejor
}
export function compilar(predios){
 const estilos=[],indice=new Map(),celdas={},porterias={},avisos=[],lineas=[]
 const registrar=e=>{const k=JSON.stringify(e);if(!indice.has(k)){indice.set(k,estilos.length);estilos.push(e)}return indice.get(k)}
 for(const {archivo,datos} of predios){
  const nombre=datos.predio??archivo,todos=(datos.tramos??[]).flatMap(t=>t.puntos??[])
  if(!todos.length){avisos.push(nombre+': sin tramos');continue}
  const centro=datos.dentro??[0,1].map(k=>todos.reduce((s,p)=>s+p[k],0)/todos.length)
  const lista=datos.tramos.map((t,k)=>{
   const lugar=nombre+', tramo '+(k+1),e=estiloDe(t,lugar)
   // Las cercas de la obra del metro se quitan cuando la Línea 1 entra en operación (dist/metroEstado.js).
   if(nombre==='metro-obras')e.obraMetro=true
   if(!(t.puntos?.length>1)||t.puntos.some(p=>!p.every(Number.isFinite)))throw Error(lugar+': puntos inválidos')
   let p=t.puntos.map(q=>[q[0],q[1]])
   const cerrado=!!t.cerrado||p.length>3&&dist(p[0],p.at(-1))<.05
   if(cerrado&&dist(p[0],p.at(-1))>.05)p.push([...p[0]])
   if(cerrado)p[p.length-1]=[...p[0]]
   p=orientar(simplificar(p),cerrado,t.dentro??centro)
   if(t.retiro)p=retirar(p,cerrado,t.retiro)
   return {lugar,e,p,cerrado,vanos:[]}
  })
  for(const [k,g] of (datos.porterias??[]).entries()){
   const lugar=nombre+', portería '+(k+1)
   for(const c in g)if(!camposPorteria.has(c))throw Error(lugar+': campo desconocido "'+c+'"')
   const tipo=g.tipo??'porton'
   if(!['porton','talanquera'].includes(tipo))throw Error(lugar+': tipo desconocido "'+tipo+'"')
   if(!(g.ancho>=.8&&g.ancho<=30)||!Number.isFinite(g.x+g.z))throw Error(lugar+': x, z o ancho inválidos')
   let mejor
   for(const t of lista){const c=cercano(t.p,g.x,g.z);if(!mejor||c.d<mejor.c.d)mejor={c,t}}
   let {c,t}=mejor
   if(c.d>8){
    if(!Number.isFinite(g.rumbo))throw Error(lugar+': a '+c.d.toFixed(1)+' m del cerramiento y sin rumbo')
    avisos.push(lugar+': a '+c.d.toFixed(1)+' m del cerramiento más cercano; queda suelta')
    // Entrando con rumbo a se avanza por (sen a, −cos a), que es N=(-uz,ux).
    c={x:g.x,z:g.z,ux:-Math.cos(g.rumbo),uz:-Math.sin(g.rumbo)};t=null
   }
   const e=t?.e??mejor.t.e,pilares=g.pilares===false||tipo==='talanquera'&&!g.pilares?0:typeof g.pilares==='number'?g.pilares:.42
   const corredizo=g.hojas?g.hojas==='corrediza':g.ancho>=5.5,lado=g.caseta==='izquierda'?1:-1
   const relleno=g.relleno??(e.tipo==='malla-eslabonada'?'malla':/reja|puas/.test(e.tipo)?'barrotes':'lamina')
   const largo=t?largoDe(t.p):0,medio=g.ancho/2+pilares
   if(t){
    t.vanos.push([c.s-medio,c.s+medio])
    // La dirección del vano es la cuerda entre sus dos bordes.
    if(!t.cerrado||c.s>medio&&c.s<largo-medio){
     const q=cortar(t.p,Math.max(0,c.s-medio),Math.min(largo,c.s+medio)),l=dist(q[0],q.at(-1))
     if(l>.5){c.ux=(q.at(-1)[0]-q[0][0])/l;c.uz=(q.at(-1)[1]-q[0][1])/l;c.x=(q[0][0]+q.at(-1)[0])/2;c.z=(q[0][1]+q.at(-1)[1])/2}
    }
   }
   // Entrando por N, la derecha es −u. La hoja corre al lado con más cerco, lejos de la caseta.
   const caseta=g.caseta?lado:0
   const recoge=caseta?-caseta:t&&!t.cerrado&&largo-c.s<c.s?-1:1
   const color=g.color??(relleno==='lamina'?e.color:e.colorPoste&&e.tipo!=='reja-zocalo'?e.colorPoste:e.color)
   for(const v of [color,g.colorPilar,g.colorCaseta])if(v!==undefined&&!esColor(v))throw Error(lugar+': color debe ser "#rrggbb"')
   const o={x:r2(c.x),z:r2(c.z),ux:+c.ux.toFixed(4),uz:+c.uz.toFixed(4),ancho:g.ancho,tipo,abierta:g.abierta!==false,
    alto:g.alto??(tipo==='talanquera'?1:Math.max(1.9,e.alto)),color:tipo==='talanquera'?g.color??'#d9b23c':color,
    pilares,colorPilar:g.colorPilar??e.columnas?.color??(e.tipo==='muro-ladrillo'?e.color:e.zocalo??'#b9b6ad')}
   if(e.tipo==='muro-ladrillo'&&!g.colorPilar)o.pilarLadrillo=true
   if(e.amplio)o.amplio=true
   if(tipo==='porton'){if(corredizo){o.corredizo=true;o.recoge=recoge}if(relleno==='lamina')o.lamina=true;if(relleno==='malla')o.malla=true}
   else o.brazos=g.ancho>=5.5?[-1,1]:[-(caseta||-1)]
   if(caseta){o.caseta=caseta;o.colorCaseta=g.colorCaseta??'#d6d3c9'}
   ;(porterias[celdaDe(o.x,o.z)]??=[]).push(o)
   lineas.push({lugar,porteria:o})
  }
  for(const t of lista){
   const L=largoDe(t.p),k=registrar({...t.e})
   // Quitar los vanos. En un anillo pueden pasar por el punto de partida.
   let cortes=t.vanos.flatMap(([a,b])=>!t.cerrado?[[a,b]]:a<0?[[a+L,L],[0,b]]:b>L?[[a,L],[0,b-L]]:[[a,b]]).sort((a,b)=>a[0]-b[0])
   let partes=[],s=0
   for(const [a,b] of cortes){if(a-s>.15)partes.push([s,a]);s=Math.max(s,b)}
   if(L-s>.15)partes.push([s,L])
   partes=partes.map(([a,b])=>({p:cortar(t.p,a,b),ini:!t.cerrado||a>0,fin:!t.cerrado||b<L}))
   if(t.cerrado&&cortes.length&&partes.length>1&&!partes[0].ini&&!partes.at(-1).fin){
    const u=partes.pop();partes[0]={p:[...u.p,...partes[0].p.slice(1)],ini:u.ini,fin:partes[0].fin}
   }else if(t.cerrado&&cortes.length&&partes.length===1){partes[0].ini=partes[0].fin=true}
   for(const parte of partes){lineas.push({lugar:t.lugar,p:parte.p,seto:t.e.seto?t.e.fondoSeto+.3:0});repartir(parte,k)}
  }
 }
 // Una corrida por celda. El corte cae en los bordes x=256i−128 y z=256j−243.
 function repartir({p,ini,fin},k){
  const partes=[];let actual=null
  for(let i=1;i<p.length;i++){
   const [x,z]=p[i-1],[X,Z]=p[i],ts=[0,1]
   for(const [a,b,o] of [[x,X,128],[z,Z,243]]){
    const lo=Math.min(a,b),hi=Math.max(a,b)
    for(let m=Math.ceil((lo+o)/256);m*256-o<hi;m++)if(m*256-o>lo)ts.push((m*256-o-a)/(b-a))
   }
   ts.sort((a,b)=>a-b)
   for(let j=1;j<ts.length;j++){
    if(ts[j]-ts[j-1]<1e-6)continue
    const q=t=>[x+(X-x)*t,z+(Z-z)*t],m=q((ts[j]+ts[j-1])/2),id=celdaDe(...m)
    if(actual?.id!==id){actual={id,p:[q(ts[j-1])]};partes.push(actual)}
    actual.p.push(q(ts[j]))
   }
  }
  const cierra=!ini&&!fin&&dist(p[0],p.at(-1))<.05
  // En un anillo repartido en varias celdas la última corrida continúa en la primera.
  if(cierra&&partes.length>1&&partes[0].id===partes.at(-1).id){const u=partes.pop();partes[0].p=[...u.p,...partes[0].p.slice(1)]}
  partes.forEach((t,i)=>{
   const xy=t.p.filter((q,j)=>!j||dist(q,t.p[j-1])>.02).flatMap(q=>q.map(r2))
   if(xy.length>3)(celdas[t.id]??=[]).push([k,ini&&!i?1:0,fin&&i===partes.length-1?1:0,...xy])
  })
 }
 const ids=[...new Set([...Object.keys(celdas),...Object.keys(porterias)])].sort()
 return {estilos,celdas,porterias,ids,avisos,lineas}
}

// ---------------------------------------------------------------------------
// Validación contra las celdas del juego: calzadas, andenes (2,57 m desde el sardinel), ciclorrutas y
// peatonales, y edificios. Se muestrea cada metro y se agrupan los puntos seguidos.
function abrirCelda(id){
 for(const c of ['urbana/','','norte/']){const f=RAIZ+'dist/ciudad/'+c+id+'.bin';if(existsSync(f))return JSON.parse(gunzipSync(readFileSync(f)))}
}
const distSeg=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz,t=l?Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/l)):0;return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)}
function dentroDe(x,z,r){let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
export function validar(lineas,abrir=abrirCelda){
 const memoria=new Map(),avisos=[]
 const celda=id=>{
  if(memoria.has(id))return memoria.get(id)
  const d=abrir(id);let r=null
  if(d){
   const m=p=>p.map(([x,z])=>[x/10,z/10]),caja=(p,g)=>[Math.min(...p.map(q=>q[0]))-g,Math.min(...p.map(q=>q[1]))-g,Math.max(...p.map(q=>q[0]))+g,Math.max(...p.map(q=>q[1]))+g]
   r=[]
   for(const v of d[0])if(!(Math.abs(v[6]||0)>=1)&&Array.isArray(v[3]))for(let i=1,p=m(v[3]);i<p.length;i++)r.push({que:'vía '+(v[2]||'sin nombre'),a:p[i-1],b:p[i],w:v[0]/100,caja:caja([p[i-1],p[i]],v[0]/100)})
   for(const t of d[4]??[])for(let i=1,p=m(t);i<p.length;i++){
    // El andén ocupa la banda de 2,57 m hacia N=(-v,u) del sardinel.
    const [a,b]=[p[i-1],p[i]],l=dist(a,b);if(l<.05)continue
    const n=[-(b[1]-a[1])/l*2.5,(b[0]-a[0])/l*2.5],q=[a,b,[b[0]+n[0],b[1]+n[1]],[a[0]+n[0],a[1]+n[1]]]
    r.push({que:'andén',poligono:q,caja:caja(q,0)})
   }
   for(const [t,g] of d[2]??[])if(t===7||t===8)for(let i=1,p=m(g);i<p.length;i++)r.push({que:t===7?'ciclorruta':'peatonal',a:p[i-1],b:p[i],w:t===7?1.2:2.5,caja:caja([p[i-1],p[i]],2.5)})
   for(const e of d[1]??[]){const p=m(e[3]);r.push({que:'edificio '+e[0],poligono:p,caja:caja(p,0)})}
  }
  memoria.set(id,r);return r
 }
 const choca=(x,z)=>{
  const [i,j]=celdaDe(x,z).split('_').map(Number),r=new Set()
  if(!celda(i+'_'+j))return new Set(['fuera del mapa'])
  // Los edificios y vías se guardan por centro: mirar también las celdas vecinas.
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const o of celda((i+a)+'_'+(j+b))??[]){
   const c=o.caja;if(x<c[0]||z<c[1]||x>c[2]||z>c[3])continue
   if(o.poligono?dentroDe(x,z,o.poligono):distSeg(x,z,o.a,o.b)<o.w)r.add(o.que)
  }
  return r
 }
 for(const {lugar,p,seto,porteria} of lineas){
  if(porteria){
   const {x,z,ux,uz,ancho}=porteria
   for(const que of choca(x,z))if(que.startsWith('edificio'))avisos.push(`${lugar}: cae sobre ${que} en (${x}, ${z})`)
   continue
  }
  const vivos=new Map(),cerrar=(que,v)=>{if(v.n>=1)avisos.push(`${lugar}: cruza ${que}, ${v.n} m, de (${v.a}) a (${v.b})`)}
  for(let i=1;i<p.length;i++){
   const [a,b]=[p[i-1],p[i]],l=dist(a,b),m=Math.max(1,Math.ceil(l)),n=[-(b[1]-a[1])/l,(b[0]-a[0])/l]
   for(let j=0;j<m;j++){
    const t=(j+.5)/m,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,q=choca(x,z)
    if(seto)for(const que of choca(x+n[0]*seto,z+n[1]*seto))if(que.startsWith('edificio')&&!q.has(que))q.add(que+' (seto)')
    for(const [que,v] of vivos)if(!q.has(que)){cerrar(que,v);vivos.delete(que)}
    for(const que of q){const v=vivos.get(que)??{n:0,a:[r2(x),r2(z)]};v.n++;v.b=[r2(x),r2(z)];vivos.set(que,v)}
   }
  }
  for(const [que,v] of vivos)cerrar(que,v)
 }
 return avisos
}

// ---------------------------------------------------------------------------
const nota='// Generado por source/predios/cerramientos.mjs. No editar a mano.\n'
export function modulos({estilos,celdas,porterias,ids}){
 const fila=(o,k)=>JSON.stringify(k)+':'+JSON.stringify(o[k])
 const tabla=(n,o)=>'export const '+n+'={\n'+Object.keys(o).sort().map(k=>fila(o,k)).join(',\n')+'\n}\n'
 return {
  datos:nota+'// Estilo de cada corrida; por celda, [estilo, comienza, termina, x, z, x, z, …] con el interior\n// hacia (-uz, ux); y las porterías.\nexport const estilos='+JSON.stringify(estilos).replaceAll('},{','},\n{')+'\n'+tabla('celdas',celdas)+tabla('porterias',porterias),
  indice:nota+'// Celdas con cerramientos, para que sedes.js cargue el módulo sólo donde hace falta.\nexport const celdasCerramientos=new Set('+JSON.stringify(ids.join(' '))+'.split(\' \'))\n'
 }
}
if(import.meta.url==='file://'+resolve(process.argv[1]??'')){
 const args=process.argv.slice(2),extra=args.filter(a=>!a.startsWith('--')).map(a=>resolve(a))
 const archivos=[...new Set([...(existsSync(DIR)?readdirSync(DIR).filter(f=>f.endsWith('.json')&&!f.startsWith('_')).sort().map(f=>DIR+f):[]),...extra])]
 const predios=archivos.map(f=>({archivo:basename(f,'.json'),datos:JSON.parse(readFileSync(f,'utf8'))}))
 const r=compilar(predios),m=modulos(r)
 let cambios=0
 for(const [f,s] of [['cerramientosDatos.js',m.datos],['cerramientosIndice.js',m.indice]]){
  const ruta=RAIZ+'dist/'+f
  if(!existsSync(ruta)||readFileSync(ruta,'utf8')!==s){writeFileSync(ruta,s);cambios++}
 }
 const metros=r.lineas.reduce((s,l)=>s+(l.p?largoDe(l.p):0),0)
 console.log(`${predios.length} predios, ${Math.round(metros)} m de cerramiento, ${r.lineas.filter(l=>l.porteria).length} porterías, ${r.ids.length} celdas · ${cambios?cambios+' archivos escritos':'sin cambios'}`)
 const avisos=[...r.avisos,...(args.includes('--sin-validar')?[]:validar(r.lineas))]
 for(const a of avisos)console.log('AVISO',a)
 if(!args.includes('--sin-validar'))console.log(avisos.length?avisos.length+' avisos':'Sin cruces con vías, andenes ni edificios')
 if(cambios)console.log('Falta: python3 source/versionar_modulos.py')
 if(avisos.length&&args.includes('--estricto'))process.exitCode=1
}
