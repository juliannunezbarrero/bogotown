// Humedal Córdoba: espejos, río, plantas de orilla, senderos, pasarelas, miradores, aula ambiental y aves.
// Los datos salen de source/humedalCordoba/construir.py.
// El prado, el bosque y los árboles van en las celdas, y la malla en source/predios/cerramientos/humedalCordoba.json.
import {celdas,refs,rios,senderos,aves,estaciones,caseta,planta,reja,barandas} from './humedalCordobaDatos.js'
import {tools} from './parquesSalitre.js'
import {altura,cargarPagina} from './relieve.js'
const {hypot,min,max,floor,ceil,round,cos,sin,atan2,abs,PI}=Math
const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
// Huella de Catastro del aula: la reemplaza el edificio de aquí.
export const sustituye=id=>id===326841917
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const m=r=>r.map(([x,z])=>[x/10,z/10])
const marco=([x,z],f)=>{const u=cos(f),v=sin(f);return (s,d)=>[x+u*s-v*d,z+v*s+u*d]}
const dentro=(x,z,r)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
// Sorteo fijo por lugar: la misma mata sale igual en cada carga.
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
export const celdasHumedal=Object.keys(celdas)
// La losa base asoma en los taludes: con el mismo verde del prado no se le ven los triángulos.
const PRADO=0x99d49d
export function arboladoOnce(id,d){if(celdas[id])d[0].tonoPasto=PRADO}
export function pradoBase(id){
 const r=celdas[id]?.q?.map(m)
 return r&&((x,z,e)=>[-e,0,e].every(u=>[-e,0,e].every(v=>r.some(q=>dentro(x+u,z+v,q)))))
}

// --- Niveles ---------------------------------------------------------------------------------
// Todo sale del relieve cargado, sin cotas guardadas: un espejo queda plano al nivel de sus puntos de
// referencia y el río baja siempre aguas abajo.
let niveles,cargando
const paginas=new Set(),anotar=(x,z)=>paginas.add(round(x/768)+','+round((z+115)/768))
for(const r of refs)for(const p of r)anotar(...p)
for(const r of rios)for(const t of r.tramos)for(const p of t)for(const s of [-8,8]){anotar(p[0]+s,p[1]);anotar(p[0],p[1]+s)}
for(const [,l] of senderos)for(const p of l)anotar(...p)
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number),vecinas=[-1,1].flatMap(u=>[-1,1].map(v=>cargarPagina(i*256+u*140,j*256-115+v*140)))
 cargando??=Promise.all([...paginas].map(p=>{const [u,v]=p.split(',');return cargarPagina(u*768,v*768-115)}))
 // Sin relieve no hay niveles: se deja sin dibujar y se intenta de nuevo con la próxima celda.
 try{await Promise.all([cargando,...vecinas]);calcular()}catch{cargando=null}
}
function calcular(){
 if(niveles)return niveles
 const lagos=refs.map(r=>r.reduce((s,p)=>s+altura(...p),0)/r.length+.16)
 const cauces=rios.map(r=>{
  const filas=r.tramos.map(t=>{
   let s=0
   return t.map(([x,z,w],i)=>{
    // Normal repartida entre los dos tramos vecinos: las orillas no se abren en las curvas.
    const a=t[max(0,i-1)],b=t[min(t.length-1,i+1)],l=dist(a,b)||1,n=[-(b[1]-a[1])/l,(b[0]-a[0])/l]
    if(i)s+=dist(t[i-1],[x,z])
    return {p:[x,z],n,w,s,y:max(...[-.5,0,.5].map(k=>altura(x+n[0]*w*k,z+n[1]*w*k)))+.36}
   })
  })
  // Regresión monótona: el nivel que más se parece al fondo sin subir nunca aguas abajo. Las jorobas que el
  // relieve de 8 m deja en el cauce tapan el agua unos metros, en vez de alzar todo el río.
  const grupos=[]
  for(const q of filas.flat()){grupos.push({y:q.y,e:[q]});while(grupos.length>1&&grupos.at(-1).y>grupos.at(-2).y){const b=grupos.pop(),a=grupos.at(-1);a.y=(a.y*a.e.length+b.y*b.e.length)/(a.e.length+b.e.length);a.e.push(...b.e)}}
  for(const g of grupos)for(const q of g.e)q.y=g.y
  return filas
 })
 // Nivel del agua bajo un punto, o nada si está en seco.
 const aguaEn=p=>{
  let y=-Infinity
  for(const r of cauces)for(const t of r)for(const q of t)if(abs(q.p[0]-p[0])<9&&abs(q.p[1]-p[1])<9&&dist(q.p,p)<q.w+3.5)y=max(y,q.y)
  for(const [n,r] of celdas[celdaDe(p)]?.w??[])if(dentro(p[0]*10,p[1]*10,r))y=max(y,lagos[n])
  return y
 }
 const tablas=[];for(const [tipo,l] of senderos)tablas.push(tipo==='tierra'?null:tablero(tipo,l,tablas,aguaEn))
 return niveles={lagos,cauces,tablas}
}
export const nivelesHumedal=()=>niveles
// Tablero de madera en pasos cortos con su cota absoluta. La rampa de cada punta muere en el prado.
function tablero(tipo,l,previas,aguaEn){
 const e=[];let s=0
 for(let i=1;i<l.length;i++){const d=dist(l[i-1],l[i]),n=max(1,ceil(d/2.4));for(let k=i===1?0:1;k<=n;k++)e.push({p:mix(l[i-1],l[i],k/n),s:s+d*k/n});s+=d}
 const L=s,w=tipo==='mirador'?.75:.8,piso=e.map((q,i)=>{const a=e[max(0,i-1)].p,b=e[min(e.length-1,i+1)].p,d=dist(a,b)||1;q.n=[-(b[1]-a[1])/d,(b[0]-a[0])/d];return max(...[-w,0,w].map(o=>altura(q.p[0]+q.n[0]*o,q.p[1]+q.n[1]*o)))})
 const hasta=(i,r)=>{let v=-Infinity;for(let k=0;k<e.length;k++)if(abs(e[k].s-e[i].s)<=r)v=max(v,piso[k]);return v}
 let alto
 if(tipo==='puente'){const a=piso[0],b=piso.at(-1),linea=q=>a+(b-a)*q.s/L,sube=max(.5,...e.map(q=>aguaEn(q.p)+.45-linea(q)));alto=q=>linea(q)+sube}
 else if(tipo==='mirador'){const v=max(max(...piso.filter((_,i)=>L-e[i].s<4.4)),...e.map(q=>aguaEn(q.p)+.1))+.4;alto=()=>v}
 else{const v=e.map((_,i)=>hasta(i,5)),y=v.map((_,i)=>{const r=v.slice(max(0,i-3),i+4);return r.reduce((a,b)=>a+b)/r.length});alto=(q,i)=>max(y[i],piso[i])+.42}
 // Un mirador que nace de la pasarela arranca a la altura de ella; los demás, en el prado.
 const nace=tipo==='mirador'?sobre(previas.flatMap(t=>t?t.slice(1).map((b,i)=>[t[i],b]):[]),...l[0],0):null
 const sube=max(...e.map((q,i)=>alto(q,i)-piso[i])),rampa=tipo==='mirador'?max(1.2,L-4.05):min(L*.48,max(tipo==='madera'?4:3.4,sube/.24))
 e.forEach((q,i)=>{
  const t=min(1,q.s/rampa),u=tipo==='mirador'?1:min(1,(L-q.s)/rampa),f=min(t,u);q.y=max(piso[i]+.17,(nace??piso[i]+.17)*(1-f)+alto(q,i)*f)
  // La plataforma del mirador es más ancha que su ramal.
  q.w=tipo==='mirador'&&L-q.s<4.05?1.9:w
 })
 return e
}
// Tableros por casillas de 8 m para saber rápido si el jugador va encima.
let casillas
export function pisoMuelle(x,z,r=0){
 if(!niveles||x< -3960||x> -2620||z< -2900||z> -1150)return null
 if(!casillas){
  casillas=new Map()
  for(const t of niveles.tablas)if(t)for(let i=1;i<t.length;i++){
   const a=t[i-1],b=t[i]
   for(let u=floor((min(a.p[0],b.p[0])-3)/8);u<=floor((max(a.p[0],b.p[0])+3)/8);u++)for(let v=floor((min(a.p[1],b.p[1])-3)/8);v<=floor((max(a.p[1],b.p[1])+3)/8);v++){
    const k=u*4096+v;if(!casillas.has(k))casillas.set(k,[]);casillas.get(k).push([a,b])
   }
  }
 }
 const y=sobre(casillas.get(floor(x/8)*4096+floor(z/8))??[],x,z,r)
 return y===null?null:y-altura(x,z)
}
function sobre(pares,x,z,r){
 let y=null
 for(const [a,b] of pares){
  const l=dist(a.p,b.p),u=(b.p[0]-a.p[0])/l,v=(b.p[1]-a.p[1])/l,s=(x-a.p[0])*u+(z-a.p[1])*v,t=abs((z-a.p[1])*u-(x-a.p[0])*v)
  if(s<-.35||s>l+.35||t>max(a.w,b.w)-min(r,.35))continue
  y=max(y??-Infinity,a.y+(b.y-a.y)*max(0,min(1,s/l)))
 }
 return y
}

// --- Dibujo ----------------------------------------------------------------------------------
// Cara con el lado visible hacia `afuera`.
function cara(k,p,afuera,c,material='solid',uv){
 const [A,B,C]=p,a=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],b=[C[0]-A[0],C[1]-A[1],C[2]-A[2]]
 const n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],q=uv??p.flatMap(([x,,z])=>[x/6.3,z/6.3])
 if(n[0]*afuera[0]+n[1]*afuera[1]+n[2]*afuera[2]>=0)k.b.face(material,p,c,q)
 else k.b.face(material,p.slice().reverse(),Array.isArray(c)?c.slice().reverse():c,p.map((_,i)=>[q[2*i],q[2*i+1]]).reverse().flat())
 k.caras++
}
const lleno=k=>k.caras>150&&!(k.caras=0),arriba=[0,1,0]
const LECHO=0x33443c,MOJADO=0x4c5a3c,FANGO=0x84a868
// Mezcla de dos tonos y ondulación suave por lugar: los bordes se funden y no corren rectos.
const entre=(a,b,t)=>[16,8,0].reduce((s,k)=>s|round((a>>k&255)+((b>>k&255)-(a>>k&255))*t)<<k,0)
const onda=(x,z)=>.5+.27*sin(x*.83+1.9*sin(z*.31))+.23*sin(z*1.07-1.3*sin(x*.47))
// Normal de cada punto de orilla, sumada de sus dos lados: las esquinas no se abren ni se montan.
const normales=new Map(),clave=(n,p)=>n+':'+round(p[0]*10)+','+round(p[1]*10)
for(const o of Object.values(celdas))for(const [n,r] of o.o??[]){
 const q=m(r)
 for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],l=dist(a,b);if(l<.05)continue;for(const p of [a,b]){const c=clave(n,p),v=normales.get(c)??[0,0];v[0]+=(b[1]-a[1])/l;v[1]-=(b[0]-a[0])/l;normales.set(c,v)}}
}
const normal=(n,p)=>{const v=normales.get(clave(n,p))??[0,1],l=hypot(...v)||1;return [v[0]/l,v[1]/l]}
function* espejos(k,o){
 const {lagos}=niveles
 for(const [n,r] of o.w??[]){
  const q=m(r),y=lagos[n]
  for(const t of k.T.ShapeUtils.triangulateShape(q.map(([x,z])=>new k.T.Vector2(x,z)),[])){
   const p=t.map(i=>q[i])
   cara(k,p.map(a=>k.absolute(a,y-.05)),arriba,LECHO)
   if(k.agua)cara(k,p.map(a=>k.absolute(a,y)),arriba,0xffffff,'estanque',p.flat())
   if(lleno(k))yield
  }
 }
 yield
 // Orilla: fango que entra al agua en curvas y se vuelve prado sin raya. No lleva filo propio.
 for(const [n,r] of o.o??[]){
  const q=m(r),y=lagos[n]
  for(let i=1;i<q.length;i++){
   const a=q[i-1],b=q[i],l=dist(a,b);if(l<.05)continue
   const N=[normal(n,a),normal(n,b)],t=max(1,ceil(l/[24,12,4][k.n]))
   const corte=f=>{
    const c=mix(a,b,f),v=mix(...N,f),w=onda(...c),P=(s,h)=>k.absolute([c[0]+v[0]*s,c[1]+v[1]*s],h),s=1.3+2.3*w
    return [P(-.45-1.5*onda(c[1],c[0]),y-.1),P(.2,y+.05),P(s,max(k.altura(c[0]+v[0]*s,c[1]+v[1]*s)+.15,y-1.2))]
   }
   let A=corte(0)
   for(let j=1;j<=t;j++){
    const B=corte(j/t)
    cara(k,[A[0],B[0],B[1],A[1]],arriba,[MOJADO,MOJADO,FANGO,FANGO],'grass')
    cara(k,[A[1],B[1],B[2],A[2]],arriba,[FANGO,FANGO,PRADO,PRADO],'grass')
    A=B
   }
   if(lleno(k))yield
  }
 }
}
// Suelo con sombra: cada punto trae cuánto se aparta del borde, de 0 (tono del prado) a 9.
function* mancha(k,r,color,y,lado=[26,14,9][k.n]){
 const q=r.map(([x,z,t])=>[x/10,z/10,t/9])
 for(const t of k.T.ShapeUtils.triangulateShape(q.map(([x,z])=>new k.T.Vector2(x,z)),[])){
  const pila=[t.map(i=>q[i])]
  while(pila.length){
   const p=pila.pop(),l=[dist(p[0],p[1]),dist(p[1],p[2]),dist(p[2],p[0])],j=l.indexOf(max(...l))
   if(l[j]>lado){const a=p[j],b=p[(j+1)%3],c=p[(j+2)%3],e=mix(a,b,.5);pila.push([a,e,c],[e,b,c]);continue}
   cara(k,p.map(a=>k.pos(a,y(a))),arriba,p.map(a=>entre(PRADO,color,a[2])),'grass',p.flatMap(([x,z])=>[x/6.3,z/6.3]))
   if(lleno(k))yield
  }
 }
}
function* cauce(k,r,filas){
 const P=(q,o,y)=>k.absolute([q.p[0]+q.n[0]*o,q.p[1]+q.n[1]*o],y),Y=(q,o)=>k.altura(q.p[0]+q.n[0]*o,q.p[1]+q.n[1]*o)
 for(const t of filas)for(let i=1;i<t.length;i++){
  const a=t[i-1],b=t[i];if(celdaDe(mix(a.p,b.p,.5))!==k.id)continue
  const banda=(o,h,O,H,c,mat='solid',uv)=>cara(k,[P(a,o(a),h(a)),P(b,o(b),h(b)),P(b,O(b),H(b)),P(a,O(a),H(a))],arriba,c,mat,uv)
  banda(q=>-q.w-.5,q=>q.y-.05,q=>q.w+.5,q=>q.y-.05,LECHO)
  if(k.agua)banda(q=>-q.w-.5,q=>q.y,q=>q.w+.5,q=>q.y,0xffffff,'corriente',[a.s,-1,b.s,-1,b.s,1,a.s,1])
  for(const s of [-1,1]){
   const fuera=q=>s*(q.w+1.6+2.2*onda(q.p[0]+s*40,q.p[1])),dentro=q=>s*(q.w+.1-.9*onda(q.p[1],q.p[0]+s*40))
   // Canal: borde de concreto a ras del agua y talud de pasto. Aguas abajo de la 129 queda la orilla de barro.
   if(r.canal&&a.p[1]< -3130){
    banda(q=>s*(q.w+.1),q=>q.y-.2,q=>s*(q.w+.3),q=>q.y+.3,0xa9a69a)
    banda(q=>s*(q.w+.3),q=>q.y+.3,q=>s*(q.w+.75),q=>q.y+.3,0xb9b6a9)
    banda(q=>s*(q.w+.75),q=>q.y+.29,fuera,q=>Y(q,fuera(q))+.15,[FANGO,FANGO,PRADO,PRADO],'grass')
   }else banda(dentro,q=>q.y-.1,fuera,q=>max(Y(q,fuera(q))+.15,q.y-.6),[MOJADO,MOJADO,PRADO,PRADO],'grass')
  }
  if(lleno(k))yield
 }
}
// Tapete de plantas flotantes: a ras del espejo vecino o sobre el prado encharcado.
const tapetes=[0x83c25c,0x78b757,0x90c766]
function* flotantes(k,o){
 // De lejos el suelo del bosque lo tapan las copas.
 if(k.n)for(const r of o.b??[])yield* mancha(k,r,0x6f9f72,p=>.16+k.cota(p),k.n===2?10:22)
 for(const [n,r] of o.f??[]){
  const q=m(r),y=p=>max(.175+k.cota(p),n<0?-9:niveles.lagos[n]+.03-k.altura(...p))
  yield* mancha(k,r,tapetes[floor(azar(...q[0])*3)],y)
  if(k.n<2)continue
  // Matas sueltas: hojas de sombrilla de agua y barbasco.
  const xs=q.map(p=>p[0]),zs=q.map(p=>p[1])
  for(let x=min(...xs);x<max(...xs);x+=4.2)for(let z=min(...zs);z<max(...zs);z+=4.2){
   const p=[x+azar(x,z)*4,z+azar(x,z,1)*4];if(!dentro(...p,q)||azar(x,z,2)>.62)continue
   mata(k,p,k.altura(...p)+y(p),.35+azar(x,z,3)*.45,5,.34,azar(x,z,4)>.86?0xc9a24b:0x7fa044)
   if(lleno(k))yield
  }
 }
}
// Mata de hojas como triángulos que nacen de un punto. Con alto grande y poco vuelo es un junco.
function mata(k,p,y,alto,hojas,vuelo,color){
 const s=azar(p[0],p[1],5)*6.28
 for(let i=0;i<hojas;i++){
  const a=s+i*2.39996,r=vuelo*(.35+.65*azar(p[0],p[1],6+i)),h=alto*(.7+.3*azar(p[0],p[1],16+i)),w=.02+alto*.006,u=cos(a),v=sin(a),b=[p[0]+u*r*.3,p[1]+v*r*.3]
  k.b.face('solid',[k.absolute([b[0]-v*w,b[1]+u*w],y-.1),k.absolute([b[0]+v*w,b[1]-u*w],y-.1),k.absolute([p[0]+u*r,p[1]+v*r],y+h)],i%3?color:tono(color,.82));k.caras++
 }
}
const tono=(c,f)=>round((c>>16)*f)<<16|round((c>>8&255)*f)<<8|round((c&255)*f)
// Juncos en manchones a la orilla. De lejos, menos matas y más anchas.
function* juncal(k,o){
 const paso=k.n===2?.8:4
 for(const [n,r] of o.o??[]){
  const q=m(r),y=niveles.lagos[n]
  for(let i=1;i<q.length;i++){
   const a=q[i-1],b=q[i],l=dist(a,b);if(l<.4)continue
   const u=(b[1]-a[1])/l,v=-(b[0]-a[0])/l
   for(let s=paso*azar(...a);s<l;s+=paso){
    const c=mix(a,b,s/l);if(sin(c[0]*.11+2*sin(c[1]*.07))+.5*sin(c[1]*.19)<-.15)continue
    const f=azar(...c),d=(f*2.6-1.1),p=[c[0]+u*d,c[1]+v*d],totora=azar(...c,9)>.7
    mata(k,p,y,(totora?1.4:1.7)+f*.7,k.n===2?10:4,k.n===2?.36:.8,totora?0x8a8c4c:0x5f7d3c)
    if(lleno(k))yield
   }
  }
 }
}
function* tierra(k,l){
 const g=[l[0]];for(let i=1;i<l.length;i++){const d=dist(l[i-1],l[i]),n=max(1,ceil(d/(k.n?3.4:8)));for(let j=1;j<=n;j++)g.push(mix(l[i-1],l[i],j/n))}
 const N=g.map((_,i)=>{const a=g[max(0,i-1)],b=g[min(g.length-1,i+1)],d=dist(a,b)||1;return [-(b[1]-a[1])/d,(b[0]-a[0])/d]})
 for(let i=1;i<g.length;i++){
  const a=g[i-1],b=g[i];if(celdaDe(mix(a,b,.5))!==k.id)continue
  const w=i=>.72+.14*sin(i*1.7),L=(p,n,s)=>[p[0]+n[0]*s,p[1]+n[1]*s],q=[L(a,N[i-1],-w(i-1)),L(b,N[i],-w(i)),L(b,N[i],w(i)),L(a,N[i-1],w(i-1))]
  cara(k,q.map(p=>k.pos(p,.185+k.cota(p))),arriba,0xb7a17c,'old',q.flatMap(([x,z])=>[x/4.7,z/4.7]))
  if(lleno(k))yield
 }
}
// Pasto alto y hiedra a los lados del camino, sólo de cerca.
function* bordes(k,l){
 for(let i=1;i<l.length;i++){
  const a=l[i-1],b=l[i],d=dist(a,b),u=[-(b[1]-a[1])/d,(b[0]-a[0])/d]
  for(let s=azar(...a);s<d;s+=1.1)for(const o of [-1,1]){
   const c=mix(a,b,s/d),f=azar(...c,o+3),r=o*(1.15+f*2.6),p=[c[0]+u[0]*r,c[1]+u[1]*r]
   if(f>.8||celdaDe(p)!==k.id||mojado(k,p))continue
   mata(k,p,k.altura(...p)+.16,.28+azar(...p)*.5,5,.42,f>.4?0x5d8a3c:0x7c9a48);if(lleno(k))yield
  }
 }
}
const mojado=(k,p)=>k.o.w?.some(([,r])=>dentro(p[0]*10,p[1]*10,r))||niveles.cauces.some(r=>r.some(t=>t.some(q=>abs(q.p[0]-p[0])<8&&dist(q.p,p)<q.w+3)))
const MADERA=[0x8a6d4c,0x7d6244,0x957655],BARANDA=0x6f573c
function* madera(k,tipo,e){
 const P=(q,o,y=q.y)=>k.absolute([q.p[0]+q.n[0]*o,q.p[1]+q.n[1]*o],y)
 for(let i=1;i<e.length;i++){
  const a=e[i-1],b=e[i],medio=mix(a.p,b.p,.5);if(celdaDe(medio)!==k.id)continue
  const w=max(a.w,b.w),l=dist(a.p,b.p),n=k.n===2?max(1,round(l/.3)):1,Q=(t,o,h=0)=>{const q={p:mix(a.p,b.p,t),n:mix(a.n,b.n,t)};return P(q,o,a.y+(b.y-a.y)*t+h)}
  for(let j=0;j<n;j++){const s=j/n+(n>1?.04:0),t=(j+1)/n;cara(k,[Q(s,-w),Q(t,-w),Q(t,w),Q(s,w)],arriba,MADERA[(i*3+j)%3])}
  if(n>1)cara(k,[Q(0,-w,-.05),Q(1,-w,-.05),Q(1,w,-.05),Q(0,w,-.05)],arriba,0x3c3226)
  for(const s of [-1,1])cara(k,[Q(0,s*w,-.2),Q(1,s*w,-.2),Q(1,s*w),Q(0,s*w)],[a.n[0]*s,0,a.n[1]*s],0x5f4a34)
  if(k.n){
   const alto=a.y-k.altura(...a.p)
   for(const s of [-1,1]){
    // Pilotes hasta el terreno y baranda de dos largueros donde el tablero va levantado.
    if(alto>.25){const p=[a.p[0]+a.n[0]*s*(w-.08),a.p[1]+a.n[1]*s*(w-.08)];k.segment(p,k.altura(...p)-.3,p,a.y+1,.055,BARANDA)}
    if(alto>.25||b.y-k.altura(...b.p)>.25)for(const h of k.n===2?[.5,.98]:[.98])k.b.rod('solid',BARANDA,Q(0,s*(w-.08),h),Q(1,s*(w-.08),h),.04,.04,4)
   }
   // Baranda del fondo del mirador, hacia el agua.
   if(tipo==='mirador'&&i===e.length-1)for(const h of [.5,.98])k.b.rod('solid',BARANDA,Q(1,-w+.08,h),Q(1,w-.08,h),.04,.04,4)
  }
  k.caras+=60;if(lleno(k))yield
 }
}
// Tablero de interpretación: dos postes blancos dobles y lámina con el dibujo del humedal, sin texto.
function estacion(k,[x,z],i){
 const f=azar(x,z)*6.28,P=marco([x,z],f),y=k.altura(x,z)
 for(const s of [-.82,-.72,.72,.82])k.segment(P(s,0),y-.2,P(s,0),y+2.2,.035,'#dedad2')
 k.box(P(0,0),y+.75,1.4,1.35,.05,'#e9ebe4',f)
 if(k.n<2)return
 for(const s of [-1,1]){
  const C=(a,h,w,H,c)=>{const q=(u,v)=>k.absolute(P(a+u*w/2,s*.032),y+h+v*H);cara(k,[q(-1,0),q(1,0),q(1,1),q(-1,1)],[-sin(f)*s,0,cos(f)*s],c)}
  C(0,1.3,1.3,.7,0xa9c4cf);C(0,1.3,1.3,.26,0x4f7c86);C(0,1.52,1.3,.1,0x5e7f45);C(-.35+.1*(i%3),1.42,.07,.3,0xf4f4ef);C(-.3+.1*(i%3),1.7,.16,.05,0xe0a63c)
  for(let j=0;j<4;j++)C(-.45+j*.3,.86,.2,.28,[0xc9b88a,0x8fa277,0xb98f5f,0x7f9aa3][(i+j)%4])
 }
}
// Garza real, pato turrio y tingua de pico rojo, quietos.
function ave(k,[t,x,z,a]){
 const P=marco([x,z],a),R=(s,h,S,H,r,q,c)=>k.b.rod('solid',c,k.absolute(P(s,0),h),k.absolute(P(S,0),H),r,q,5)
 const y=nivelEn(x,z)
 if(t==='garza'){
  const b='#f3f3ee',g=max(y,k.altura(x,z)+.1)
  for(const d of [-.05,.05]){const p=P(0,d);k.b.rod('solid','#3b3a34',k.absolute(p,g-.1),k.absolute(p,g+.5),.012,.012,3)}
  R(-.32,g+.52,.16,g+.66,.05,.13,b);R(.12,g+.64,.24,g+.9,.06,.035,b);R(.24,g+.9,.17,g+1.08,.035,.03,b);R(.17,g+1.08,.27,g+1.13,.04,.035,b);R(.27,g+1.13,.42,g+1.1,.018,.004,'#e0a63c')
 }else{
  const p=t==='pato',c=p?'#7a4a2c':'#33383c'
  R(-.2,y+.1,.02,y+.09,.03,.12,c);R(.02,y+.09,.17,y+.07,.12,.05,c);R(.13,y+.1,.17,y+.25,.04,.04,p?'#23211f':c);R(.17,y+.25,.27,y+.24,.028,.008,p?'#6c8fae':'#c33a2c')
 }
 k.caras+=75
}
const nivelEn=(x,z)=>{let n=0,d=Infinity;refs.forEach((r,i)=>r.forEach(p=>{const e=dist(p,[x,z]);if(e<d){d=e;n=i}}));return niveles.lagos[n]}

// --- Aula ambiental y caseta ------------------------------------------------------------------
const ejeAula=(()=>{const [a,b,c,d]=planta,q=mix(a,d,.5),r=mix(b,c,.5);return {c:mix(q,r,.5),f:atan2(r[1]-q[1],r[0]-q[0]),l:dist(q,r),d:(dist(a,d)+dist(b,c))/2}})()
function* aula(k){
 const {c,f,l,d}=ejeAula,P=marco(c,f),y=max(...planta.map(p=>k.altura(...p)))+.2,H=3.5,piso=min(...planta.map(p=>k.altura(...p)))-.3,C=(s,h,t,w,g,e,col,mat)=>k.box(P(s,t),y+h,w,g,e,col,f,mat)
 C(0,piso-y,0,l+.6,y-piso+.02,d+.6,'#a9a59a')
 for(const s of [-1,1])C(s*(l/2-.12),0,0,.24,H+.35,d,'#eceae3')
 C(0,0,0,l-.5,H-.2,d-1.6,0x5b7278,'glass')
 C(0,H-.2,0,l-.3,.3,d,'#e4e1d8');C(0,H+.1,0,l-.5,.1,d-.4,0x6f9a63,'grass')
 yield
 // Listones de madera en las dos fachadas largas, separados del vidrio.
 const n=k.n===2?round(l/.42):k.n?round(l/1.1):0
 for(let i=1;i<n;i++)for(const t of [-1,1]){
  C(-l/2+i*l/n,.02,t*(d/2-.12),k.n===2?.09:.2,H-.2,.2,i%4?'#7a4a34':'#8a563c')
  if(i%12===0)yield
 }
 if(!n)for(const t of [-1,1])C(0,.02,t*(d/2-.12),l-.5,H-.2,.12,'#7a4a34')
 // Terraza y rampa hacia el patio de entrada.
 C(l/2+2.2,-.14,0,4.2,.16,d*.7,'#8a6d4c')
 yield
}
// Reja blanca de varillas quebradas, como juncos, sobre zócalo de concreto; la puerta queda abierta.
const vanoAula=[-2908.5,-1493.3]
function* rejaAula(k){
 for(let i=1;i<reja.length;i++){
  const a=reja[i-1],b=reja[i],l=dist(a,b),n=round(l/2.5),f=atan2(b[1]-a[1],b[0]-a[0])
  for(let j=0;j<n;j++){
   const p=mix(a,b,j/n),q=mix(a,b,(j+1)/n),c=mix(p,q,.5),e=dist(p,q),y=k.altura(...p),Y=k.altura(...q)
   k.box(p,y-.2,.1,2.75,.1,'#eceae4',f)
   if(dist(c,vanoAula)<1.6)continue
   k.box(c,min(y,Y)-.3,e,.62,.22,'#a7a49a',f)
   for(const h of [.42,2.4])k.segment(p,y+h,q,Y+h,.025,'#eceae4')
   if(k.n===2)for(let s=1;s<9;s++){
    let u=s/9,h=.42
    for(let g=1;g<=4;g++){const U=s/9+(azar(c[0]+s,c[1],g)-.5)*.1,T=.42+g*.495;k.segment(mix(p,q,u),y+(Y-y)*u+h,mix(p,q,U),y+(Y-y)*U+T,.016,'#f1efe9');u=U;h=T}
    if(s===4)yield
   }
   yield
  }
 }
}
function* casetaGuarda(k){
 const [x,z,f]=caseta,P=marco([x,z],f),y=k.altura(x,z),C=(s,h,t,w,g,e,c,mat)=>k.box(P(s,t),y+h,w,g,e,c,f,mat)
 C(0,-.4,0,4.6,.6,3.8,'#a9a59a');C(0,.2,0,4,2.4,3.2,'#d9d3c4');C(0,2.6,0,5,.16,4.2,'#8a8d8b');C(-.6,.2,1.61,.9,2,.04,'#5f4a34');C(.9,1.1,1.61,1.3,.9,.04,0x5b7278,'glass')
 yield
}
export function murosInstitucionales(id,rect){
 const {c,f,l,d}=ejeAula
 if(celdaDe(c)===id)rect(...c,l,d-.2,f)
 if(celdaDe(caseta)===id)rect(caseta[0],caseta[1],4,3.2,caseta[2])
 for(const q of estaciones)if(celdaDe(q)===id)rect(...q,1.7,.15,azar(...q)*6.28)
 for(let i=1;i<reja.length;i++){
  const a=reja[i-1],b=reja[i],l=dist(a,b),n=round(l/2.5)
  for(let j=0;j<n;j++){const p=mix(a,b,(j+.5)/n);if(celdaDe(p)===id&&dist(p,vanoAula)>=1.6)rect(...p,l/n,.22,atan2(b[1]-a[1],b[0]-a[0]))}
 }
 for(const [a,b] of barandas){const p=mix(a,b,.5);if(celdaDe(p)===id)rect(...p,dist(a,b),.12,atan2(b[1]-a[1],b[0]-a[0]))}
}
// Baranda gris de tubos del paso de la Calle 129 sobre el canal.
function* barandaCalle(k,[a,b]){
 const n=ceil(dist(a,b)/2)
 for(let i=0;i<=n;i++){
  const p=mix(a,b,i/n),y=k.altura(...p)+.15;k.segment(p,y-.3,p,y+1.1,.035,'#8e979b')
  if(i){const q=mix(a,b,(i-1)/n),Y=k.altura(...q)+.15;for(let j=0;j<(k.n===2?5:2);j++){const h=1.08-j*(k.n===2?.2:.5);k.segment(q,Y+h,p,y+h,.026,'#98a1a5')}}
  if(i%4===3)yield
 }
 yield
}
export function* dibujar(b,t,n,_d,alt,T,mats){
 const o=celdas[t.id]
 if(!o||!niveles)return
 const k=tools(b,alt,T,n);k.id=t.id;k.o=o;k.caras=0;k.agua=!!(mats?.estanque&&mats?.corriente)
 const aqui=p=>celdaDe(p)===t.id
 yield* espejos(k,o)
 for(const [i,r] of rios.entries())yield* cauce(k,r,niveles.cauces[i])
 yield* flotantes(k,o)
 for(const [i,[tipo,l]] of senderos.entries())yield* tipo==='tierra'?tierra(k,l):madera(k,tipo,niveles.tablas[i])
 if(n===2)for(const [tipo,l] of senderos)if(tipo!=='mirador')yield* bordes(k,l)
 if(aqui(ejeAula.c))yield* aula(k)
 if(aqui(caseta))yield* casetaGuarda(k)
 if(!n)return
 yield* juncal(k,o)
 if(aqui(vanoAula))yield* rejaAula(k)
 for(const q of barandas)if(aqui(mix(...q,.5)))yield* barandaCalle(k,q)
 for(const [i,q] of estaciones.entries())if(aqui(q)){estacion(k,q,i);yield}
 if(n===2)for(const q of aves)if(aqui(q.slice(1,3))){ave(k,q);if(lleno(k))yield}
}
