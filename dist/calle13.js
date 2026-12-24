// La Calle 13, de la Carrera 30 al río Bogotá: el piso de los lotes y los patios de carga del occidente, la línea de energía
// de la franja del Ferrocarril del Sur y la obra del tramo 1 en Puente Aranda, con corte al 15 de
// octubre de 2026 (columnas, dos puentes de tercer nivel a medio hacer, glorieta elevada de TransMilenio, lona y patio).
// Los tableros son sólo dibujo: no entran a tableros.js ni a crucesZonas.js, así que ni carros ni buses suben. Debajo sigue
// el desvío que ya tenía el juego. Datos: source/calle13/obra.py.
import {puentesObra,glorieta,pilas,anchos,cerco,sueloObra,lineas} from './calle13Datos.js'
import {suelo} from './calle13Suelo.js'
import {cupoOrilla} from './calle13Cupo.js'
import {patios,cercas} from './calle13Patios.js'
import {dibujarFrentes,frentes13,murosFrentes,sitios13} from './calle13Frentes.js'
import {barra,bloque} from './metro.js'
import {cupo,registrarLote} from './cupos.js'
import {instanciarAutos} from './autosQuietos.js'
import {autoReal,prepararModeloAuto} from './autosReales.js'
import {cargarPagina} from './relieve.js'
import {cauces,quebradas} from './crucesZonas.js'
const {hypot,sin,cos,max,min,abs,floor,ceil,atan2,PI}=Math
const concreto=['#b4b0a6','#aca89d','#b9b5ab'],sombra='#98948a',oxido='#7d4f3c',amarillo='#d9a22c',azul='#2f5f97',madera='#a5845b',lona='#3f6b4c',acero='#4b5357'
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
// ---------- Ejes medidos en metros ----------
const medir=eje=>{const d=[0];for(let i=1;i<eje.length;i++)d.push(d[i-1]+hypot(eje[i][0]-eje[i-1][0],eje[i][1]-eje[i-1][1]));return {eje,d,largo:d.at(-1)}}
const en=(l,s)=>{let i=1;while(i<l.d.length-1&&l.d[i]<s)i++;const [a,b]=[l.eje[i-1],l.eje[i]],t=(s-l.d[i-1])/(l.d[i]-l.d[i-1]||1);return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
const rumbo=(l,s)=>{const a=en(l,max(0,s-1.5)),b=en(l,min(l.largo,s+1.5));return atan2(b[1]-a[1],b[0]-a[0])}
const ejes=[...puentesObra,glorieta].map(p=>({...p,...medir(p.eje)}))
const PISO=.09,pinturasNhr=[0xe9e9e6,0xe9e9e6,0xd9dadb,0x27405f,0x8e1f1f,0x3f6b4c,0xc9a23a,0xe9e9e6]
// ---------- Alturas sobre el suelo medio de la obra ----------
const ALTO=14.4,GLORIETA=7.7,NACE=2.3,MEDIO=4.4 // cara de arriba de cada nivel; canto en la mitad del vano y sobre la columna
const superior=(k,s)=>k===2?GLORIETA:ALTO-max(0,abs(s-ejes[k].largo/2)-95)*.045
// El canto de un voladizo sucesivo: grueso sobre la columna y delgado en el centro del vano y sobre los apoyos de las puntas.
const canto=(k,s)=>{if(k===2)return 1.9;const d=ejes[k].pilas.reduce((m,p)=>p<25||p>ejes[k].largo-25?m:min(m,abs(p-s)),1e9),t=min(1,d/30);return NACE+(MEDIO-NACE)*(1-t)**2}
export const tablerosObra=ejes.map((l,k)=>({nivel:k===2?2:3,puntos:l.tramos.flatMap(([a,b])=>Array.from({length:ceil((b-a)/6)+1},(_,i)=>{const s=min(b,a+i*6);return [...en(l,s),superior(k,s)-canto(k,s),superior(k,s)]})),ancho:anchos[k]}))
let cota=null
const apoyo=altura=>cota??=cerco.flat().reduce((s,p)=>s+altura(...p),0)/cerco.flat().length
export const cotaObra=apoyo
const paginas=[[-2900,7500],[-2900,7750],[-2550,7500],[-2550,7750],[-3100,7600]]
// Las celdas donde viven los predios con frente propio y los avisos sueltos.
const celdasFrentes=['-10_31','-12_30','-13_30','-18_28','-20_29','-27_24','-29_24','-38_22','-39_20','-40_20','-44_18','-4_32','-5_32','-7_32','-8_31','-9_31',...sitios13.map(p=>celdaDe(...p))]
const postes=lineas.flatMap((l,i)=>l.map((p,j)=>({p,otro:l[j+1],antes:l[j-1],celda:celdaDe(p[0],p[1])})))
export const celdasCalle13=[...new Set([...Object.keys(sueloObra),...postes.map(q=>q.celda),...Object.keys(suelo),...Object.keys(patios),...celdasFrentes,...cercas.flatMap(([,...r])=>r.flatMap((v,i)=>i%2?[]:[celdaDe(v,r[i+1])]))])]
export const sustituye=id=>frentes13.has(id)
// Tapias y mallas de los patios, en paños de una celda: [tapia, a, b].
const paños=cercas.flatMap(([t,...r])=>{const l=[];for(let i=2;i<r.length;i+=2){const a=[r[i-2],r[i-1]],b=[r[i],r[i+1]],L=hypot(b[0]-a[0],b[1]-a[1]),m=max(1,ceil(L/12));for(let j=0;j<m;j++)l.push([t,[a[0]+(b[0]-a[0])*j/m,a[1]+(b[1]-a[1])*j/m],[a[0]+(b[0]-a[0])*(j+1)/m,a[1]+(b[1]-a[1])*(j+1)/m]])}return l})
const pañoEn=([,a,b])=>celdaDe((a[0]+b[0])/2,(a[1]+b[1])/2)
const cuposDe={}
export async function prepararCelda(id){
 const pasos=(sueloObra[id]?paginas:postes.filter(q=>q.celda===id).flatMap(q=>[q.p,q.otro??q.p])).map(p=>cargarPagina(p[0],p[1]))
 const camiones=(patios[id]??[]).filter(q=>q[0]==='nhr')
 if(camiones.length){
  // El carro mira a (sen a, -cos a); el rumbo del patio va por el largo.
  if(!cuposDe[id]){cuposDe[id]=camiones.map(([,x,z,g,c])=>cupo(x,z,atan2(cos(g),-sin(g)),{modelo:'nhr',color:pinturasNhr[c]}));registrarLote({id:'calle13.'+id,suelo:PISO,cupos:cuposDe[id]})}
  pasos.push(prepararModeloAuto('nhr').catch(e=>console.warn(e)))
 }
 await Promise.all(pasos)
}
// ---------- Piso de los lotes, calcado de la ortoimagen de 2025 ----------
// [material, color, metros por repetición, clave, tierra suelta], en el orden de las clases de calle13Suelo.js.
const pisos=[['grass',0x719177,7,'lotePasto'],['grass',0xa9a765,7,'loteSeco'],['old',0xf8efdc,4.7,'loteRecebo',1],['old',0xc2a48c,5.3,'loteTierra',1],['road',0xb3b1aa,6.3,'loteAsfalto']]
const SUELTA=-32768 // la corrida de ciudad.js que pide tierra y no concreto
const superficie=r=>{let s=0;for(let i=0,j=r.length-1;i<r.length;j=i++)s+=r[j][0]*r[i][1]-r[i][0]*r[j][1];return s/2}
// Recorta un convexo contra el semiplano eje<=lim (signo 1) o eje>=lim (signo -1).
function medio(p,eje,lim,signo){
 const o=[];for(let i=0,j=p.length-1;i<p.length;j=i++){const a=(p[j][eje]-lim)*signo,b=(p[i][eje]-lim)*signo;if(a<=0!==b<=0){const t=a/(a-b);o.push([p[j][0]+(p[i][0]-p[j][0])*t,p[j][1]+(p[i][1]-p[j][1])*t])}if(b<=0)o.push(p[i])}
 return o
}
/** Piso base de una celda: el cuadro que un lote cubre del todo cambia de material y en la orilla se tiende el recorte exacto. */
export function pisoLotes(i,j,T){
 const datos=suelo[i+'_'+j];if(!datos)return null
 const X=i*256-128,Z=j*256-243;let clase,paso,lado
 return {
  *preparar(n,b){
   paso=n===2?4:n?8:16;lado=256/paso;clase=new Int8Array(lado*lado).fill(-1)
   const K=pisos.length,area=new Float32Array(lado*lado*K),piezas=new Map();let k=0
   for(const [c,...anillos] of datos){
    const [f,...h]=anillos.map(r=>{const l=[];for(let q=0;q<r.length;q+=2)l.push(new T.Vector2(X+r[q]/2,Z+r[q+1]/2));return l}),v=[f,...h].flat()
    for(const t of T.ShapeUtils.triangulateShape(f,h)){
     const p=t.map(q=>[v[q].x,v[q].y]),xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
     for(let a=max(0,floor((min(...xs)-X)/paso));a<min(lado,ceil((max(...xs)-X)/paso));a++){
      const col=medio(medio(p,0,X+(a+1)*paso,1),0,X+a*paso,-1);if(col.length<3)continue
      for(let e=max(0,floor((min(...zs)-Z)/paso));e<min(lado,ceil((max(...zs)-Z)/paso));e++){
       const r=medio(medio(col,1,Z+(e+1)*paso,1),1,Z+e*paso,-1);if(r.length<3)continue
       const s=abs(superficie(r));if(s<.02)continue
       const q=a*lado+e;area[q*K+c]+=s;let l=piezas.get(q);if(!l)piezas.set(q,l=[]);l.push(c,r)
      }
     }
     if(++k%40===0)yield
    }
   }
   const lleno=paso*paso,astilla=n===2?.05:n?1.6:9 // m²: lo que no se alcanza a ver a esa distancia
   for(const [q,l] of piezas){
    let m=0;for(let c=1;c<K;c++)if(area[q*K+c]>area[q*K+m])m=c
    if(area[q*K+m]>lleno*.5)clase[q]=m // manda la mayoría; las demás clases se tienden encima
    if(area[q*K+m]>lleno*(n===2?.985:n?.96:.93))piezas.delete(q)
    else if(clase[q]>=0&&area.subarray(q*K,q*K+K).reduce((s,v)=>s+v,0)<lleno*(n===2?.97:.9))clase[q]=-1 // toca concreto: el recorte lleva todo
   }
   // Un poco sobre el piso base y por debajo de andenes, zonas y calzadas.
   const y=((cauces.has(i+'_'+j)||quebradas.has(i+'_'+j))&&n===2?.037:.083)+(n===2?.022:.034);k=0
   // De lejos y en media cada celda tiene un cupo: van primero los trozos más grandes; donde no alcanza queda el cuadro.
   let trozos=[];for(const [q,l] of piezas)for(let u=0;u<l.length;u+=2){const s=superficie(l[u+1]);if(l[u]!==clase[q]&&abs(s)>=astilla)trozos.push([abs(s),l[u],s>0?l[u+1].slice().reverse():l[u+1]])}
   if(n<2){trozos.sort((a,b)=>b[0]-a[0]);let gasto=0;const cupo=cupoOrilla[i+'_'+j]?.[n]??1e9;trozos=trozos.filter(([,,p])=>(gasto+=p.length-2)<=cupo)}
   for(const [,c0,p] of trozos){
    const [m,c,rep,,suelta]=pisos[c0]
    for(let e=2;e<p.length;e++){const f=[p[0],p[e-1],p[e]];if(abs(superficie(f))>.01)b.face(m,f.map(([x,z])=>[x,y,z]),c,f.flatMap(([x,z])=>[x/rep,z/rep+(suelta?SUELTA:0)]))}
    if(++k%90===0)yield
   }
  },
  suelo(x,z){const c=clase[((x-X)/paso|0)*lado+((z-Z)/paso|0)];return c>=0?pisos[c]:null}
 }
}
const dentro=(r,x,z)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
// Suelo de la obra y árboles: el recebo entra como piso de la celda.
export function arboladoOnce(id,d){
 if(!sueloObra[id]||d[2].some(z=>z[3]==='calle13'))return
 for(const [tipo,...r] of sueloObra[id])d[2].push(tipo==='pasto'?[1,r,undefined,'calle13']:[5,r,tipo,'calle13'])
 d[3]=d[3].filter(([x,z])=>!cerco.some(r=>dentro(r,x,z)))
}
// ---------- Choques: columnas y lona ----------
const talla=[[2.4,6.4],[2.4,6.4],[2.2,4.4],[1.8,2.6]]
const bordes=cerco.flatMap(r=>r.map((a,i)=>[a,r[(i+1)%r.length]]))
export function murosInstitucionales(id,rect){
 for(const p of paños)if(pañoEn(p)===id){const [,[x,z],[X,Z]]=p;rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),.2,atan2(Z-z,X-x),0,false)}
 murosFrentes(id,rect)
 for(const {p:[x,z,torre],celda} of postes)if(celda===id)rect(x,z,torre?1.5:.62,torre?1.5:.62,0,0,false)
 for(const [q,x,z,g] of patios[id]??[])if(q!=='nhr')rect(x,z,q==='c'?12.2:13.6,2.6,g,0,false)
 for(const [x,z,a,k] of pilas)if(celdaDe(x,z)===id)rect(x,z,...talla[k],a,0,false)
 for(const [[x,z],[X,Z]] of bordes)if(celdaDe((x+X)/2,(z+Z)/2)===id)rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),.2,atan2(Z-z,X-x),0,false)
}
// ---------- Dibujo ----------
function trazos(b,altura,y0){
 const baja=p=>[p[0],p[1]-altura(p[0],p[2]),p[2]],local={face:(m,p,c,uv)=>b.face(m,p.map(baja),c,uv)}
 const cara=(c,...p)=>b.face('solid',p.map(baja),c)
 return {local,cara,y0,vara:(c,p,q,g)=>barra(local,c,p,q,g),caja:(c,x,y,z,w,h,d,a)=>bloque(local,'solid',c,x,y+h/2,z,w,h,d,a)}
}
// Sección de cajón en el metro s: puntos [lado, altura] de la losa, las alas y el fondo.
const corte=(l,k,s,y0)=>{const [x,z]=en(l,s),a=rumbo(l,s),u=-sin(a),v=cos(a),W=anchos[k]/2,B=k===2?2.3:3.1,y=y0+superior(k,s),h=canto(k,s);return (d,e)=>[x+u*d*(abs(d)===2?B:W),y+(e===0?0:e===1?-.42:e===2?.95:-h),z+v*d*(abs(d)===2?B:W)]}
function* tablero(t,l,k,a,b,n,id){
 const paso=n===2?7:n?15:32,m=max(1,ceil((b-a)/paso))
 for(let i=0;i<m;i++){
  const s=a+(b-a)*i/m,e=a+(b-a)*(i+1)/m;if(celdaDe(...en(l,(s+e)/2))!==id)continue
  const P=corte(l,k,s,t.y0),Q=corte(l,k,e,t.y0),c=concreto[n===2?i%3:0]
  // Los lados van como ±1 (borde de la losa) y ±2 (fondo del cajón).
  const F=(d,h)=>{const p=P(d,h);return p},G=(d,h)=>Q(d,h),B=d=>[P(d,0),Q(d,0)]
  t.cara(c,F(-1,0),F(1,0),G(1,0),G(-1,0));t.cara(sombra,F(2,3),F(-2,3),G(-2,3),G(2,3))
  for(const d of [1,-1]){
   const q=(x,y,z,w)=>d>0?t.cara(sombra,x,y,z,w):t.cara(sombra,w,z,y,x)
   q(F(d,0),F(2*d,n?1:3),G(2*d,n?1:3),G(d,0))
   if(n)q(F(2*d,1),F(2*d,3),G(2*d,3),G(2*d,1))
   if(n===2&&k<2){ // baranda de concreto recién fundida
    const [A,C]=B(d),alto=p=>[p[0],p[1]+.95,p[2]];t.cara(c,...(d>0?[A,C,alto(C),alto(A)]:[C,A,alto(A),alto(C)]))
   }
  }
  if(i%8===7)yield
 }
 // Las puntas abiertas del voladizo, con sus hierros.
 for(const [s,q] of [[a,-1],[b,1]]){
  if(celdaDe(...en(l,s))!==id)continue
  const P=corte(l,k,s,t.y0),r=[P(-1,0),P(-2,3),P(2,3),P(1,0)];t.cara(sombra,...(q>0?r:r.slice().reverse()))
  if(n===2){const w=rumbo(l,s);for(let i=-4;i<=4;i++){const p=P(i/4.4,0),y=p[1]-.2;t.vara(oxido,[p[0],y,p[2]],[p[0]+cos(w)*q*.9,y,p[2]+sin(w)*q*.9],.03)}}
 }
 yield
}
// Carro de avance: dos rombos de acero sobre la losa, la viga de adelante y la formaleta colgada.
function* carro(t,l,k,s,q,n){
 const w=rumbo(l,s),[x,z]=en(l,s),y=t.y0+superior(k,s),h=canto(k,s),p=(u,d,e)=>[x+cos(w)*u*q-sin(w)*d,y+e,z+sin(w)*u*q+cos(w)*d]
 if(!n)return
 for(const d of [-3.1,3.1]){
  const A=p(-5.4,d,.3),B=p(0,d,.35),C=p(0,d,4.1),D=p(5,d,.6),g=n===2?.16:.22
  for(const [a,b] of [[A,C],[C,D],[A,B],[B,D],[B,C]])t.vara(amarillo,a,b,g)
 }
 t.vara(amarillo,p(5,-6,.7),p(5,6,.7),.18);t.vara(amarillo,p(0,-3.1,4.1),p(0,3.1,4.1),.14);yield
 const [X,,Z]=p(2.6,0,0);t.caja(azul,X,y-h-.75,Z,4.6,.35,8.4,w)
 if(n<2)return
 for(const d of [-5.8,-3.4,3.4,5.8])for(const u of [.6,4.8])t.vara(acero,p(u,d,.7),p(u,d,-h-.6),.045)
 for(const d of [-1,1]){const a=p(.4,d*3.3,-h-.3),b=p(4.6,d*3.3,-h-.3),c=p(4.6,d*3.3,-.5),e=p(.4,d*3.3,-.5);t.cara(azul,...(d>0?[a,b,c,e]:[e,c,b,a]))}
 for(const d of [-4.3,4.3]){t.vara(naranjaB,p(.4,d,-h+.55),p(4.9,d,-h+.55),.03);t.vara(naranjaB,p(.4,d,-h+.05),p(4.9,d,-h+.05),.03)}
 yield
}
const naranjaB='#df5a26'
function columna(t,altura,[x,z,a,k,s,parte],n){
 const [e,w]=talla[k],piso=altura(x,z),fondo=k===3?t.y0+5.2:t.y0+superior(k,s)-canto(k,s),alto=(fondo-piso)*parte
 if(n)t.caja(sombra,x,piso-.3,z,e+2.6,.62,w+2,a)
 // Fuste y capitel que se abre hacia el tablero.
 const cap=k===2?1.3:k===3?.9:0
 t.caja(concreto[0],x,piso-.3,z,e,alto+.3-(parte<1?0:cap),w,a)
 if(cap&&parte===1){
  const W=(k===2?4.9:3.6)/2,p=(u,d,h)=>[x+cos(a)*u-sin(a)*d,h,z+sin(a)*u+cos(a)*d],y=piso+alto,A=[[-e/2,-w/2],[e/2,-w/2],[e/2,w/2],[-e/2,w/2]],B=[[-e/2,-W],[e/2,-W],[e/2,W],[-e/2,W]]
  for(let i=0,j=3;i<4;j=i++)t.cara(concreto[1],p(...A[i],y-cap),p(...A[j],y-cap),p(...B[j],y),p(...B[i],y))
  if(k===3)t.cara(concreto[2],...B.slice().reverse().map(q=>p(...q,y)))
 }
 if(n<2)return
 // Marcas de cada trepa de formaleta y, donde falta seguir, los hierros parados.
 for(let h=2.6;h<alto-1;h+=2.6)t.caja(sombra,x,piso+h,z,e+.03,.05,w+.03,a)
 if(parte<1||k===3){
  const y=piso+alto,m=w>4?5:3;for(let i=0;i<m;i++)for(const u of [-e/2+.15,e/2-.15]){const d=(i/(m-1)-.5)*(w-.3),X=x+cos(a)*u-sin(a)*d,Z=z+sin(a)*u+cos(a)*d;t.vara(oxido,[X,y-.1,Z],[X,y+(parte<1?2.4:.9),Z],.03)}
 }
 if(parte<1){ // andamio alrededor de la que está creciendo
  const E=e/2+.8,W=w/2+.8,y=piso+alto+1,p=(u,d,h)=>[x+cos(a)*u-sin(a)*d,h,z+sin(a)*u+cos(a)*d],q=[[-E,-W],[E,-W],[E,W],[-E,W]]
  for(const c of q)t.vara(acero,p(...c,piso),p(...c,y),.045)
  for(let h=1.9;h<alto+1;h+=1.9)for(let i=0,j=3;i<4;j=i++)t.vara(acero,p(...q[i],piso+h),p(...q[j],piso+h),.035)
 }
}
// Cimbra: el vano de la glorieta que se está armando, sobre parales.
function* cimbra(t,altura,l,a,b,n,id){
 const m=ceil((b-a)/(n===2?2.6:7))
 for(let i=0;i<m;i++){
  const s=a+(b-a)*(i+.5)/m,[x,z]=en(l,s);if(celdaDe(x,z)!==id)continue
  const w=rumbo(l,s),y=t.y0+GLORIETA-2
  t.caja(madera,x,y-.3,z,(b-a)/m+.05,.3,9,w)
  if(!n)continue
  for(const d of n===2?[-3.8,-1.3,1.3,3.8]:[-3.6,3.6]){const X=x-sin(w)*d,Z=z+cos(w)*d;t.vara(i%2?acero:azul,[X,altura(X,Z),Z],[X,y-.3,Z],.05)}
  if(n===2&&i%2===0){const f=d=>[x-sin(w)*d,z+cos(w)*d],[A,B]=f(-3.8),[C,D]=f(3.8);t.vara(acero,[A,altura(A,B)+.4,B],[C,y-.5,D],.03);t.vara(oxido,[A,y+.35,B],[C,y+.35,D],.04)}
  if(i%6===5)yield
 }
 yield
}
// Poste metálico o torre de celosía, tres crucetas y los conductores hasta el apoyo siguiente.
const crucetas=[[21.4,1],[19.6,-1],[17.8,1]]
function* linea(b,altura,{p:[x,z,torre],otro,antes},n){
 const v=otro??antes,a=atan2(v[1]-z,v[0]-x),ux=-sin(a),uz=cos(a)
 if(!torre)b.rod('solid','#7f6a62',[x,-.2,z],[x,23,z],.34,.15,n===2?8:4)
 else if(n<2)b.rod('solid','#8d9493',[x,-.2,z],[x,24,z],.8,.2,4)
 else{
  const h=[0,6,11,15.5,19.5,24],w=[.95,.72,.55,.42,.34,.2],e=[[1,1],[-1,1],[-1,-1],[1,-1]],q=(i,j)=>[x+e[j%4][0]*w[i],h[i],z+e[j%4][1]*w[i]]
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){b.rod('solid','#8d9493',q(i,j),q(i+1,j),.05,.05,3);b.rod('solid','#9aa09e',q(i,j),q(i+1,j+1),.03,.03,3)}
 }
 if(n)for(const [h,s] of crucetas){
  b.rod('solid','#7b8382',[x,h,z],[x+ux*s*1.7,h+.15,z+uz*s*1.7],.06,.04,n===2?4:3)
  if(n===2)b.rod('solid','#d9d6cc',[x+ux*s*1.7,h+.1,z+uz*s*1.7],[x+ux*s*1.7,h-.9,z+uz*s*1.7],.07,.07,5)
 }
 yield
 if(n<2||!otro)return
 const L=hypot(otro[0]-x,otro[1]-z),y0=altura(x,z),y1=altura(otro[0],otro[1]),m=6
 for(const [h,s] of crucetas){
  const c=i=>{const f=i/m,X=x+(otro[0]-x)*f+ux*s*1.7,Z=z+(otro[1]-z)*f+uz*s*1.7;return [X,y0+(y1-y0)*f+h-.9-L*.075*f*(1-f)-altura(X,Z),Z]}
  for(let i=0;i<m;i++)b.rod('solid','#33383a',c(i),c(i+1),.018,.018,3)
 }
 yield
}
// ---------- Remolques desenganchados, sobre sus patas ----------
const furgones=['#e6e6e1','#dcdcd6','#c9cbc9','#e6e6e1','#b9bdbd','#d8d3c4','#9aa3a8','#e6e6e1'],cajas=['#8c3a2a','#2e5a7c','#3e6b4a','#b05a2a','#7d7f80','#8c3a2a','#c2c2bc','#27405f']
const chasis='#33373a',llanta='#1f2122',plata='#c4c9ca'
// Las alturas van sobre el suelo de cada punto, así el remolque sigue la pendiente del patio y no queda en el aire.
function remolque(b,[tipo,x,z,g,k],n){
 const c=cos(g),s=sin(g),p=(u,h,v)=>[x+c*u-s*v,h,z+s*u+c*v],cara=(m,...q)=>b.face('solid',q,m)
 const caja=(m,u,U,h,H,w,fondo=false)=>{
  const q=[[u,-w],[U,-w],[U,w],[u,w]]
  cara(m,...q.slice().reverse().map(([a,d])=>p(a,H,d)))
  for(let i=0,j=3;i<4;j=i++)cara(m,p(q[j][0],h,q[j][1]),p(q[j][0],H,q[j][1]),p(q[i][0],H,q[i][1]),p(q[i][0],h,q[i][1]))
  if(fondo)cara(m,...q.map(([a,d])=>p(a,h,d)))
 }
 const enPiso=tipo==='c',color=(tipo==='f'?furgones:tipo==='t'?[plata]:cajas),m=color[k%color.length],base=enPiso?.12:tipo==='f'?1.12:1.3,alto=base+(tipo==='f'?2.75:2.59),l=enPiso?6.1:6.8
 if(tipo==='t'){
  const N=n===2?10:n?6:4,R=1.02,y=2.25,o=u=>Array.from({length:N},(_,i)=>{const t=2*PI*(i+.5)/N;return p(u,y+R*sin(t),1.22*cos(t))}),A=o(-6.5),B=o(6.5)
  for(let i=0,j=N-1;i<N;j=i++)cara(m,A[j],A[i],B[i],B[j])
  if(n)for(const r of [A,B])for(let i=1;i+1<N;i++)cara(m,r[0],r[i],r[i+1])
 }else caja(m,-l+(tipo==='p'?.2:0),(tipo==='p'?5.4:l),base,alto,1.24,n>0)
 if(!n||enPiso&&n<2)return
 if(n<2){caja(chasis,-6.2,-2.6,.25,1.1,1.15);return}
 // Costillas del contenedor o cintas reflectivas del furgón, y las puertas de atrás.
 if(tipo!=='t'){
  const L=tipo==='p'?6.6:l
  if(tipo!=='f')for(const v of [-1,1])for(let u=-L+1.1;u<(tipo==='p'?5:l-.6);u+=1.55)cara(chasis,p(u,base+.2,v*1.252),p(u+.09,base+.2,v*1.252),p(u+.09,alto-.18,v*1.252),p(u,alto-.18,v*1.252))
  else for(const v of [-1,1])for(let i=0;i<7;i++)cara(i%2?'#d9d9d4':'#b3372b',p(-6.4+i*1.9,base+.05,v*1.25),p(-5.5+i*1.9,base+.05,v*1.25),p(-5.5+i*1.9,base+.16,v*1.25),p(-6.4+i*1.9,base+.16,v*1.25))
  for(const v of [-.72,-.3,.3,.72])cara(chasis,p(-L-.012,base+.1,v),p(-L-.012,base+.1,v+.05),p(-L-.012,alto-.1,v+.05),p(-L-.012,alto-.1,v))
 }else caja('#8e9496',-1.2,1.2,3.25,3.36,.42)
 if(enPiso)return
 for(const v of [-.46,.46])cara(chasis,p(-6.6,.92,v),p(6.5,.92,v),p(6.5,1.14,v),p(-6.6,1.14,v))
 if(tipo==='p')caja(chasis,-6.8,6.8,1.12,1.3,1.22)
 // Tres ejes atrás y las patas adelante: sin cabezote, en ellas se apoya.
 for(const u of [-5.7,-4.45,-3.2])for(const v of [-1,1]){
  const r=.5,o=w=>Array.from({length:8},(_,i)=>p(u+r*cos(i*PI/4),r+.02+r*sin(i*PI/4),v*w)),A=o(1.22),B=o(.7)
  for(let i=0,j=7;i<8;j=i++)cara(llanta,A[j],A[i],B[i],B[j]);cara(llanta,A[0],A[1],A[2],A[3]);cara(llanta,A[0],A[3],A[4],A[7]);cara(llanta,A[4],A[5],A[6],A[7])
  const h=w=>[[.2,0],[0,.2],[-.2,0],[0,-.2]].map(([a,d])=>p(u+a,r+d,v*w));cara('#9b9f9f',...h(1.232))
 }
 for(const v of [-.82,.82]){for(const e of [-.08,.08])cara('#6d7274',p(4.1,.06,v+e),p(4.26,.06,v+e),p(4.26,1.1,v+e),p(4.1,1.1,v+e));cara('#6d7274',p(3.98,.06,v-.16),p(4.38,.06,v-.16),p(4.38,.06,v+.16),p(3.98,.06,v+.16))}
}
export function* dibujarRemolque(b,q,n){yield remolque(b,q,n)}
function cerca13(b,[tapia,a,c],n){
 const P=(t,h,o=0)=>[a[0]+(c[0]-a[0])*t,h,a[1]+(c[1]-a[1])*t]
 if(tapia){b.face('solid',[P(0,-.3),P(0,2.4),P(1,2.4),P(1,-.3)],'#a9a49a');if(n===2)b.rod('solid','#8d8980',P(0,2.42),P(1,2.42),.1,.1,4);return}
 if(!n)return
 const m=n===2?3:1;for(let i=0;i<m;i++)b.rod('solid','#6d7476',P(i/m,-.2),P(i/m,2.2),.045,.045,n===2?4:3)
 for(const h of n===2?[.35,1,1.65,2.15]:[2.1])b.rod('solid','#8b9294',P(0,h),P(1,h),.022,.022,3)
}
export function* dibujar(b,t,n,d,altura,T,mats){
 for(const p of paños)if(pañoEn(p)===t.id)cerca13(b,p,n)
 yield* dibujarFrentes(b,t,n,d,altura,T)
 let hechos=0;for(const q of patios[t.id]??[])if(q[0]!=='nhr'){remolque(b,q,n);if(++hechos%6===0)yield}
 if(n===2&&T&&mats&&autoReal('nhr',false)){
  const autos=(cuposDe[t.id]??[]).filter(q=>q.ocupado).map(q=>[q.x,q.z,q.a,PISO,q.modelo,q.color,0,q])
  if(autos.length)yield* instanciarAutos(b,T,mats,altura,autos,n,null,'Patios de la Calle 13')
 }
 for(const q of postes)if(q.celda===t.id)yield* linea(b,altura,q,n)
 if(!sueloObra[t.id])return
 const k=trazos(b,altura,apoyo(altura))
 for(const [i,p] of pilas.entries())if(celdaDe(p[0],p[1])===t.id){columna(k,altura,p,n);if(i%4===3)yield}
 yield
 for(const [i,l] of ejes.entries()){
  for(const [a,e] of l.tramos)yield* tablero(k,l,i,a,e,n,t.id)
  for(const [s,q] of l.carros??[])if(celdaDe(...en(l,s))===t.id)yield* carro(k,l,i,s,q,n)
 }
 yield* cimbra(k,altura,ejes[2],...glorieta.cimbra,n,t.id)
 // Lona verde sobre postes. Cada tramo lo dibuja la celda donde cae su mitad.
 for(const [i,[p,q]] of bordes.entries())if(celdaDe((p[0]+q[0])/2,(p[1]+q[1])/2)===t.id){
  // La lona sigue el suelo: un paño por poste (`solid` se ve por los dos lados).
  const L=hypot(q[0]-p[0],q[1]-p[1]),m=n===2?ceil(L/4):n?ceil(L/9):1,f=j=>{const x=p[0]+(q[0]-p[0])*j/m,z=p[1]+(q[1]-p[1])*j/m;return [x,altura(x,z),z]},h=([x,y,z],e)=>[x,y+e,z]
  for(let j=0;j<m;j++){
   const A=f(j),B=f(j+1),c=(i+j)%6===4?'#55815f':lona
   k.cara(c,h(A,.25),h(A,2.1),h(B,2.1),h(B,.25))
   if(n===2)b.rod('solid',acero,[A[0],0,A[2]],[A[0],2.25,A[2]],.045,.045,4)
  }
  if(i%6===5)yield
 }
}
