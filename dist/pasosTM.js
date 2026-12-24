// Plano a pie de cada estación troncal: por dónde se camina, dónde se espera,
// dónde se recuesta la gente y qué camino une dos puntos. Sin mallas ni azar
// global: la misma estación da siempre el mismo plano.
import {contiene,cotaPiso,piezaEn} from './pisoTM.js'
import {puertasEstacion} from './estacionTM.js'
const {abs,atan2,ceil,cos,floor,hypot,max,min,sin,PI}=Math
export const LADO=.5            // celda del plano, m
const MURO=.42,MUEBLE=.29       // distancia del centro de quien camina a un muro o a un mueble
export function azar(s){
 return ()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}
}
function alSegmento(x,z,a,b,c,d){
 const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)))
 return hypot(x-a-t*u,z-b-t*v)
}
// Mobiliario con volumen: rectángulos orientados [x,z,tx,tz,medio largo,medio
// fondo] y pasos de torniquete [x,z,tx,tz] (dirección de entrada). Repite las
// medidas de estacionTM.js (acceso, plataforma, edificio y vagón).
export function mueblesTM(e){
 const cajas=[],pasos=[],bancas=[],apoyos=[]
 const X=(F,s,d)=>F[0]+F[2]*s-F[3]*d,Z=(F,s,d)=>F[1]+F[3]*s+F[2]*d
 const rect=(F,s0,s1,d0,d1)=>{const s=(s0+s1)/2,d=(d0+d1)/2;return [X(F,s,d),Z(F,s,d),F[2],F[3],abs(s1-s0)/2,abs(d1-d0)/2]}
 const largo=(p,F)=>{let a=1e9,b=-1e9;for(const [x,z] of p.puntos){const s=(x-F[0])*F[2]+(z-F[1])*F[3];a=min(a,s);b=max(b,s)}return [a,b]}
 const ancho=(p,F,s)=>{
  let a=1e9,b=-1e9;const ps=p.puntos
  for(let i=0,j=ps.length-1;i<ps.length;j=i++){
   const x=ps[j][0]-F[0],z=ps[j][1]-F[1],u=ps[i][0]-F[0],v=ps[i][1]-F[1],s0=x*F[2]+z*F[3]-s,s1=u*F[2]+v*F[3]-s
   if(s0>0===s1>0)continue
   const t=s0/(s0-s1),d=-(x+(u-x)*t)*F[3]+(z+(v-z)*t)*F[2];a=min(a,d);b=max(b,d)
  }
  return a>b?null:[a,b]
 }
 const cruce=(p,F,s,m)=>{const w=ancho(p,F,s);if(!w||w[1]-w[0]<=2*m+.4)return null
  const x=X(F,s,w[0]+m),z=Z(F,s,w[0]+m),u=X(F,s,w[1]-m),v=Z(F,s,w[1]-m),l=hypot(u-x,v-z)||1e-6;return [x,z,(u-x)/l,(v-z)/l,l]}
 const area=p=>{let a=0;for(let i=0,j=p.puntos.length-1;i<p.puntos.length;j=i++)a+=p.puntos[j][0]*p.puntos[i][1]-p.puntos[i][0]*p.puntos[j][1];return abs(a)/2}
 const eje=p=>{
  let l=0,r;p.puntos.forEach(([x,z],i)=>{const [u,v]=p.puntos[(i+1)%p.puntos.length],k=hypot(u-x,v-z);if(k>l){l=k;r=[x,z,(u-x)/k,(v-z)/k]}})
  const a=e.grupos[p.grupo][2];if(r[2]*sin(a)-r[3]*cos(a)<0){r[2]*=-1;r[3]*=-1}
  return r
 }
 for(const p of e.piezas){
  if(p.entrada&&p.tipo!==0&&p.tipo!==5){
   const [bx,bz,g]=p.entrada,F=[bx,bz,-sin(g),cos(g)],[,fin]=largo(p,F),plano=fin-p.rampa
   const s=p.rampa?min(p.rampa+max(.9,min(2,plano*.4)),fin-.75):fin<4?fin/2:min(6.5,fin*.45)
   const t=ancho(p,F,s),l=t?t[1]-t[0]:0,G=cruce(p,F,s,.12)
   if(G){
    const caseta=l>=4.15&&fin>3.2?1.42:0,b=G[4]-(caseta?caseta+.04:0),hueco=.27,n=min(12,floor((b-hueco)/1.14))
    if(n>=1){
     const libre=n===12?.95:(b-hueco*(n+1))/n
     for(let i=0;i<=n;i++){const u=i*(libre+hueco);cajas.push(rect(G,u,u+hueco,-.6,.6));if(i<n)pasos.push([X(G,u+hueco+libre/2,0),Z(G,u+hueco+libre/2,0),F[2],F[3],p.i,i,n])}
     const total=n*libre+(n+1)*hueco;if(b-total>.5)cajas.push(rect(G,total,b,-.05,.05))
    }
    if(caseta){const f=min(1.05,s-.2,fin-s-.1);cajas.push(rect(G,G[4]-caseta,G[4],-f,f))}
   }
   if(area(p)/fin>9.5){const c=p.rampa?max(0,min(p.rampa-1.5,fin-3.6)):0,k=max(1,ceil((fin-c-3)/9-1e-6))
    for(let i=0;i<k;i++){const s=c+3+(fin-c-3)*(i+.5)/k,q=ancho(p,F,s);if(q)for(const f of [.25,.75])cajas.push(rect(F,s-.2,s+.2,q[0]+(q[1]-q[0])*f-.2,q[0]+(q[1]-q[0])*f+.2))}}
  }else if(p.tipo===5){
   const F=eje(p),[a,b]=largo(p,F),W=area(p)/(b-a),filas=W>17?[-.42,.42]:[0],k=max(1,ceil((b-a)/12-1e-6))
   for(let i=0;i<k;i++){
    const s=a+(b-a)*(i+.5)/k,w=ancho(p,F,s);if(!w)continue
    const c=(w[0]+w[1])/2,r=(w[1]-w[0])/2
    for(const f of filas){
     const d=c+f*r;if(!contiene(p.puntos,X(F,s,d),Z(F,s,d)))continue
     cajas.push(rect(F,s-.34,s+.34,d-.34,d+.34))
     if(W>7){
      for(const j of [-1,1]){cajas.push(rect(F,s-1,s+1,d+j*.78-.25,d+j*.78+.25));for(const q of [-.55,.05,.6])bancas.push([X(F,s+q,d+j*.86),Z(F,s+q,d+j*.86),-F[3]*j,F[2]*j,p.i])}
      if(i%3===1)cajas.push(rect(F,s+1.48,s+2.72,d-.18,d+.18),rect(F,s-3.1,s-1.6,d-.08,d+.08))
     }
    }
   }
  }
 }
 return {cajas,pasos,bancas}
}

// Generador: devuelve el plano y cede el control entre tandas.
export function* planoTM(e,altura,conRutas=true){
 const u=sin(e.a),v=-cos(e.a),r=azar(e.id*7919+17)
 let s0=1e9,s1=-1e9,t0=1e9,t1=-1e9
 for(const p of e.piezas)for(const [x,z] of p.puntos){const s=(x-e.x)*u+(z-e.z)*v,t=-(x-e.x)*v+(z-e.z)*u;s0=min(s0,s);s1=max(s1,s);t0=min(t0,t);t1=max(t1,t)}
 s0-=LADO;t0-=LADO
 const n=ceil((s1-s0)/LADO)+2,m=ceil((t1-t0)/LADO)+2,total=n*m
 const cx=k=>{const s=s0+(k%n)*LADO,t=t0+floor(k/n)*LADO;return e.x+s*u-t*v},cz=k=>{const s=s0+(k%n)*LADO,t=t0+floor(k/n)*LADO;return e.z+s*v+t*u}
 const celda=(x,z)=>{const s=(x-e.x)*u+(z-e.z)*v,t=-(x-e.x)*v+(z-e.z)*u,i=Math.round((s-s0)/LADO),j=Math.round((t-t0)/LADO);return i<0||j<0||i>=n||j>=m?-1:j*n+i}
 // Muros y muebles en cubetas de 2 m para la distancia exacta.
 const muros=[],cubetas=new Map(),clave=(x,z)=>floor(x/2)*65536+floor(z/2)
 const meter=(a,b,c,d,i)=>{for(let x=floor(a/2);x<=floor(c/2);x++)for(let z=floor(b/2);z<=floor(d/2);z++){const k=x*65536+z;let l=cubetas.get(k);if(!l)cubetas.set(k,l=[]);l.push(i)}}
 for(const [tipo,a,b,c,d,p] of e.bordes)if(tipo!==1&&e.piezas[p]){
  // Los tramos oblicuos se parten para no llenar cubetas ajenas.
  const k=max(1,ceil(hypot(c-a,d-b)/6))
  for(let i=0;i<k;i++){
   const q=[a+(c-a)*i/k,b+(d-b)*i/k,a+(c-a)*(i+1)/k,b+(d-b)*(i+1)/k]
   meter(min(q[0],q[2])-1.2,min(q[1],q[3])-1.2,max(q[0],q[2])+1.2,max(q[1],q[3])+1.2,muros.push(q)-1)
  }
 }
 const nm=muros.length,{cajas,pasos:vias,bancas}=mueblesTM(e)
 for(const c of cajas){const h=hypot(c[4],c[5])+1.1;meter(c[0]-h,c[1]-h,c[0]+h,c[1]+h,muros.push(c)-1)}
 // Metros que sobran hasta el muro o mueble más cercano (negativo: no cabe).
 const nada=[]
 const holgura=(x,z)=>{
  let h=1
  for(const i of cubetas.get(clave(x,z))??nada){
   const q=muros[i];let d
   if(i<nm)d=alSegmento(x,z,q[0],q[1],q[2],q[3])-MURO
   else{const X=x-q[0],Z=z-q[1],a=max(0,abs(X*q[2]+Z*q[3])-q[4]),b=max(0,abs(Z*q[2]-X*q[3])-q[5]);d=Math.sqrt(a*a+b*b)-MUEBLE}
   if(d<h)h=d
  }
  return h
 }
 // Un torniquete con una columna delante no sirve de paso.
 const pasos=vias.filter(q=>[-1.05,-.7,-.35,0,.35,.7,1.05].every(k=>holgura(q[0]+q[2]*k,q[1]+q[3]*k)>-.05))
 const alMuro=(x,z)=>{let h=2;for(const i of cubetas.get(clave(x,z))??nada)if(i<nm){const q=muros[i];h=min(h,alSegmento(x,z,q[0],q[1],q[2],q[3]))}return h}
 yield
 const pieza=new Int16Array(total).fill(-1),libre=new Float32Array(total).fill(-1)
 for(const p of e.piezas){
  let a=1e9,b=-1e9,c=1e9,d=-1e9
  for(const [x,z] of p.puntos){const s=(x-e.x)*u+(z-e.z)*v,t=-(x-e.x)*v+(z-e.z)*u;a=min(a,s);b=max(b,s);c=min(c,t);d=max(d,t)}
  for(let j=max(0,floor((c-t0)/LADO));j<=min(m-1,ceil((d-t0)/LADO));j++){
   for(let i=max(0,floor((a-s0)/LADO));i<=min(n-1,ceil((b-s0)/LADO));i++){const k=j*n+i;if(pieza[k]<0&&contiene(p.puntos,cx(k),cz(k)))pieza[k]=p.i}
   if(j%6===5)yield
  }
 }
 // Celdas que caen en la junta de pocos centímetros entre dos piezas.
 for(let k=n+1;k<total-n-1;k++){
  if(pieza[k]<0&&(pieza[k-1]>=0&&pieza[k+1]>=0||pieza[k-n]>=0&&pieza[k+n]>=0))pieza[k]=piezaEn(e,cx(k),cz(k))?.i??-1
  if(k%9000===0)yield
 }
 for(let k=0;k<total;k++){if(pieza[k]>=0)libre[k]=holgura(cx(k),cz(k));if(k%2500===0)yield}
 // Junto al borde de las piezas la celda no basta: se mira la planta exacta.
 const orilla=new Uint8Array(total)
 for(let k=n+1;k<total-n-1;k++)if(pieza[k]>=0)orilla[k]=+(pieza[k-1]<0||pieza[k+1]<0||pieza[k-n]<0||pieza[k+n]<0||pieza[k-n-1]<0||pieza[k-n+1]<0||pieza[k+n-1]<0||pieza[k+n+1]<0)
 const dentro=(x,z)=>{const c=celda(x,z);return c>=0&&pieza[c]>=0&&(!orilla[c]||!!piezaEn(e,x,z))}
 const cercana=(x,z,radio=3)=>{
  const c=celda(x,z);if(c<0)return -1
  let mejor=-1,dm=1e9
  for(let j=-radio;j<=radio;j++)for(let i=-radio;i<=radio;i++){
   const k=c+j*n+i;if(k<0||k>=total||libre[k]<0||abs(k%n-c%n)>radio)continue
   let d=hypot(cx(k)-x,cz(k)-z);if(d>=dm)continue
   if(!recto(x,z,cx(k),cz(k),-.25))d+=5;if(d<dm){dm=d;mejor=k}
  }
  return mejor
 }
 // ¿Se puede ir en línea recta con esa holgura?
 function recto(x,z,X,Z,h=0){
  const l=hypot(X-x,Z-z),k=ceil(l/.3)
  for(let i=1;i<=k;i++){const a=x+(X-x)*i/k,b=z+(Z-z)*i/k,fuera=!dentro(a,b);if(fuera||holgura(a,b)<h)return false}
  return true
 }
 yield
 // ---- Lugares de espera -----------------------------------------------------
 const lugares=[],puertas=puertasEstacion(e).map(q=>({...q,gana:.25+r()**2}))
 const ocupada=new Map(),cl=(x,z)=>floor(x)*65536+floor(z)
 const cabe=(x,z,d)=>{for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(const q of ocupada.get((floor(x)+i)*65536+floor(z)+j)??nada)if(hypot(q.x-x,q.z-z)<d)return false;return true}
 const poner=q=>{q.pieza??=pieza[celda(q.x,q.z)];const k=cl(q.x,q.z);if(!ocupada.has(k))ocupada.set(k,[]);ocupada.get(k).push(q);q.quien=null;q.orden=lugares.length;lugares.push(q)}
 // Pasos de bocas y torniquetes que no se pueden tapar.
 const despejado=(x,z)=>!e.entradas.some(q=>hypot(q[0]-x,q[1]-z)<4)&&!pasos.some(q=>hypot(q[0]-x,q[1]-z)<2.6)
 for(const [i,w] of puertas.entries()){
  const nx=sin(w.a),nz=-cos(w.a),tx=-nz,tz=nx,p=e.piezas[w.pieza]
  // Fondo libre hacia adentro: la espera deja siempre un corredor de 1,2 m.
  let fondo=.5;while(fondo<9&&contiene(p.puntos,w.x-nx*fondo,w.z-nz*fondo))fondo+=.25
  const tope=fondo>6?2.9:fondo*.5-.5
  // Fila de adelante a los lados del vano, atrás en tresbolillo; el centro
  // queda libre para quien baja.
  const filas=[[.80,[-.54,.54,-1.2,1.2]],[1.24,[-.87,.87]],[1.70,[-.54,.54,-1.2,1.2]],[2.2,[-.87,.87]],[2.7,[-.54,.54]]]
  filas.forEach(([d,ls],fila)=>{
   if(d>tope+.02)return
   for(const l of ls){
    const L=l+(r()-.5)*.1,D=d+(r()-.5)*.08,x=w.x-nx*D+tx*L,z=w.z-nz*D+tz*L
    if(!contiene(p.puntos,x,z)||holgura(x,z)<-.02||!cabe(x,z,.54)||!despejado(x,z))continue
    const g=r(),mira=g<.7?(r()-.5)*.7:g<.88?(l>0?-1:1)*(.8+.5*r()):(r()<.5?-1:1)*(1.2+.8*r())
    poner({x,z,a:atan2(nx,nz)+mira,tipo:0,puerta:i,fila,gana:w.gana*(1-.17*fila)*(.55+.9*r())})
   }
  })
  if(i%3===2)yield
 }
 // Recostados contra cerramientos largos de vagones, pasillos y accesos.
 for(const [tipo,a,b,c,d,ip] of e.bordes){
  if(tipo!==0)continue
  const p=e.piezas[ip],l=hypot(c-a,d-b);if(!p||p.tipo>4||l<2.6)continue
  let nx=-(d-b)/l,nz=(c-a)/l;if(!contiene(p.puntos,(a+c)/2+nx*.4,(b+d)/2+nz*.4)){nx=-nx;nz=-nz}
  let fondo=.5;while(fondo<8&&contiene(p.puntos,(a+c)/2+nx*fondo,(b+d)/2+nz*fondo))fondo+=.25
  if(fondo<2.6)continue
  yield
  const k=min(6,floor(l/2.2))
  for(let i=0;i<k;i++){
   const s=(i+.5+(r()-.5)*.5)*l/k,D=p.tipo===0?.44:.38,x=a+(c-a)*s/l+nx*D,z=b+(d-b)*s/l+nz*D
   if(s<.6||l-s<.6||alMuro(x,z)<D-.03||!cabe(x,z,.75)||!despejado(x,z)||cajas.some(q=>hypot(q[0]-x,q[1]-z)<max(q[4],q[5])+.5))continue
   poner({x,z,a:atan2(nx,nz)+(r()-.5)*.12,tipo:1,puerta:-1,fila:0,gana:.16+.5*r()*r()})
  }
 }
 for(const [x,z,nx,nz,p] of bancas)if(despejado(x,z)&&cabe(x,z,.5))poner({x,z,a:atan2(nx,nz),pieza:p,tipo:2,puerta:-1,fila:0,gana:.5+.5*r()})
 yield
 for(const [i,q] of lugares.entries()){const p=e.piezas[q.pieza];q.y=cotaPiso(e,p,q.x,q.z,altura);if(i%150===149)yield}
 // Orden de llenado: primero los sitios más buscados, en grupos por puerta.
 const orden=lugares.map((_,i)=>i).sort((a,b)=>lugares[b].gana-lugares[a].gana)
 const base={e,n,m,total,pieza,libre,cx,cz,celda,dentro,holgura,alMuro,recto,lugares,orden,puertas,cajas,pasos}
 if(!conRutas)return base
 yield
 // ---- Árbol de caminos desde las bocas ---------------------------------------
 const padre=new Int32Array(total).fill(-1),coste=new Int32Array(total).fill(2147483647),zona=new Int16Array(total).fill(-1),pena=new Uint8Array(total)
 for(let k=0;k<total;k++)if(libre[k]>=0)pena[k]=libre[k]<.12?4:libre[k]<.35?2:1
 for(const q of lugares){const c=celda(q.x,q.z);for(const k of [c,c-1,c+1,c-n,c+n])if(k>=0&&k<total&&pena[k]&&hypot(cx(k)-q.x,cz(k)-q.z)<.62)pena[k]=min(9,pena[k]+3)}
 // Cada torniquete une la celda de antes con la de después.
 const saltos=new Map(),via=new Map()
 pasos.forEach((q,i)=>{
  const A=cercana(q[0]-q[2]*1.25,q[1]-q[3]*1.25),B=cercana(q[0]+q[2]*1.25,q[1]+q[3]*1.25)
  if(A<0||B<0||A===B)return
  for(const [a,b] of [[A,B],[B,A]]){if(!saltos.has(a))saltos.set(a,[]);saltos.get(a).push([b,i])}
 })
 const bocas=e.entradas.map((q,i)=>{const x=q[0]-sin(q[2])*.6,z=q[1]+cos(q[2])*.6;return {i,x,z,k:cercana(x,z),pieza:q[5],puente:q[4]}}).filter(q=>q.k>=0)
 yield
 const B=64,pila=Array.from({length:B},()=>[]),vecinos=[[1,0,2],[-1,0,2],[0,1,2],[0,-1,2],[1,1,3],[1,-1,3],[-1,1,3],[-1,-1,3]]
 let zonas=0,busca=0,cuenta=0
 for(;;){
  let raiz=bocas.find(q=>zona[q.k]<0)?.k??-1
  if(raiz<0){while(busca<total&&(libre[busca]<.05||zona[busca]>=0))busca++;if(busca>=total)break;raiz=busca}
  const z=zonas++;coste[raiz]=1;zona[raiz]=z;pila[1].push(raiz)
  for(let c=1,vacias=0;vacias<B;c++){
   const l=pila[c%B];if(!l.length){vacias++;continue}
   vacias=0
   for(let i=0;i<l.length;i++){
    const k=l[i];if(coste[k]!==c)continue
    const x=k%n
    for(const [a,b,w] of vecinos){
     const h=k+b*n+a;if(h<0||h>=total||x+a<0||x+a>=n||libre[h]<0)continue
     if(a&&b&&(libre[k+a]<0||libre[k+b*n]<0))continue
     const d=c+w*pena[h];if(d<coste[h]){coste[h]=d;padre[h]=k;zona[h]=z;via.delete(h);pila[d%B].push(h)}
    }
    const s=saltos.get(k);if(s)for(const [h,i] of s){const d=c+14;if(d<coste[h]){coste[h]=d;padre[h]=k;zona[h]=z;via.set(h,i);pila[d%B].push(h)}}
    if(++cuenta%1200===0)yield
   }
   l.length=0
  }
  if(zonas>40)break
 }
 for(const [i,q] of lugares.entries()){q.k=cercana(q.x,q.z,2);q.zona=q.k<0?-1:zona[q.k];if(i%25===24)yield}
 for(const q of bocas)q.zona=zona[q.k]
 yield
 for(const w of puertas){w.k=cercana(w.x-sin(w.a)*1,w.z+cos(w.a)*1);w.zona=w.k<0?-1:zona[w.k]}
 const porGrupo=new Map();pasos.forEach((q,i)=>{if(!porGrupo.has(q[4]))porGrupo.set(q[4],[]);porGrupo.get(q[4]).push(i)})
 // Camino entre dos celdas por el árbol: [x,z,tipo,...]; tipo 1 es la boca de
 // un torniquete y 2 su salida. Se entra por la derecha y se sale por la otra.
 const ida=[],vuelta=[]
 function camino(A,B,azar=Math.random){
  if(A<0||B<0||zona[A]!==zona[B]||zona[A]<0)return null
  ida.length=vuelta.length=0
  let a=A,b=B
  while(a!==b){
   if(coste[a]>=coste[b]){ida.push(a);const s=via.get(a);if(s!==undefined)ida.push(-1-s);a=padre[a]}
   else{const s=via.get(b);vuelta.push(b);if(s!==undefined)vuelta.push(-1-s);b=padre[b]}
   if(ida.length+vuelta.length>6000)return null
  }
  ida.push(a);for(let i=vuelta.length;i--;)ida.push(vuelta[i])
  const r=[]
  for(let i=0;i<ida.length;i++){
   const k=ida[i]
   if(k>=0){r.push(cx(k),cz(k),0);continue}
   // El árbol siempre nace en la calle: bajar por él es salir.
   const previo=ida[i-1],sig=ida[i+1],q0=pasos[-1-k],entra=(cx(sig)-cx(previo))*q0[2]+(cz(sig)-cz(previo))*q0[3]>0
   const g=porGrupo.get(q0[4]),mitad=g.length>1?floor(g.length/2):0,de=entra?g.slice(mitad):g.slice(0,max(1,mitad))
   const w=pasos[de[floor(azar()*de.length)]],s=entra?1:-1
   r.push(w[0]-w[2]*s*1.05,w[1]-w[3]*s*1.05,entra?1:3,w[0]+w[2]*s*1.05,w[1]+w[3]*s*1.05,2)
  }
  return r
 }
 return {...base,padre,coste,zona,bocas,camino}
}
export function planoCompleto(e,altura,conRutas=true){const g=planoTM(e,altura,conRutas);for(;;){const r=g.next();if(r.done)return r.value}}

// ---- Cuánta gente ------------------------------------------------------------
const campana=(h,c,s)=>Math.exp(-.5*((h-c)/s)**2)
// Factor por hora (0..1 del día) con el mediodía en 1: madrugada casi vacía,
// picos de 6 a 8 y de 17 a 19.
export function afluenciaTM(hora){
 const h=((hora%1)+1)%1*24
 const dia=1/(1+Math.exp(-(h-5.1)*3))*(1-1/(1+Math.exp(-(h-21.3)*1.6)))
 return .06+.94*dia+1.7*campana(h,7,1.05)+1.8*campana(h,17.8,1.25)
}
export const intercambio=e=>!!e.portal||e.viajes>=3600||e.piezas.some(p=>p.tipo===5)
export function aforoTM(e,hora=.5){
 const t=(a,b)=>max(0,min(1,(e.viajes-a)/(b-a)))
 const n=intercambio(e)?60+50*t(1700,4600):12+28*t(466,3200)**.75
 return Math.round(n*afluenciaTM(hora))
}
