// Vida de los parqueaderos a cielo abierto: quien llega a pie, se sube y se va, y quien
// entra, parquea y sale caminando. Trabaja sobre los lotes de cupos.js con lo que ya hay:
// la reserva de parqueados.js pone los carros, transito.js los recibe en la calle y
// vida.js dibuja a la gente. Aquí sólo se decide por dónde pasan.
import {lotes,cuposCerca} from './cupos.js'
import {bloqueo,calleCercana,ubicarAuto} from './espacio.js'
import {tieneCarril,carrilCercano,carrilAntes,incorporar,circula,zonaExterior} from './transito.js'
import {llamarGuiado,despedirGuiado,bajarConductor} from './vida.js'
import {cars,traffic} from './cars.js'

const {sin,cos,abs,min,max,hypot,atan2,floor,ceil,PI,sqrt}=Math
const lado=1.25,holgura=1.12,orilla=38,radioGiro=4.1
const giroCorto=a=>atan2(sin(a),cos(a))

// --- Plano del parqueadero ----------------------------------------------------
// Cuadrícula de lo que un carro puede pisar: ni muros, ni cajones, ni isletas. Tres
// campos de distancia, a la salida, a la entrada y a la puerta de la gente, dan el
// camino desde cualquier cajón. Se arma una vez, por turnos cortos.
class Cola{
 constructor(){this.k=[];this.v=[]}
 get largo(){return this.k.length}
 meter(k,v){
  let i=this.k.length
  while(i){const p=i-1>>1;if(this.k[p]<=k)break;this.k[i]=this.k[p];this.v[i]=this.v[p];i=p}
  this.k[i]=k;this.v[i]=v
 }
 sacar(){
  const v=this.v[0],k=this.k.pop(),u=this.v.pop(),n=this.k.length
  if(n){
   let i=0
   for(;;){
    let h=2*i+1
    if(h>=n)break
    if(h+1<n&&this.k[h+1]<this.k[h])h++
    if(this.k[h]>=k)break
    this.k[i]=this.k[h];this.v[i]=this.v[h];i=h
   }
   this.k[i]=k;this.v[i]=u
  }
  return v
 }
}
const vecinas=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2],[-1,1,Math.SQRT2],[-1,-1,Math.SQRT2]]
export function* trazar(lote){
 const X=lote.x0-orilla,Z=lote.z0-orilla,nx=ceil((lote.x1-lote.x0+2*orilla)/lado),nz=ceil((lote.z1-lote.z0+2*orilla)/lado)
 const n=nx*nz,libre=new Uint8Array(n),calle=new Uint8Array(n)
 const plano={X,Z,nx,nz,libre,calle}
 libre.fill(1)
 // Los cajones, ocupados o no, quedan fuera de la circulación.
 const tapar=(x,z,w,l,g,m)=>{
  const u=cos(g),v=sin(g),r=hypot(w,l)/2+m+lado
  for(let j=max(0,floor((z-r-Z)/lado));j<=min(nz-1,floor((z+r-Z)/lado));j++)
  for(let i=max(0,floor((x-r-X)/lado));i<=min(nx-1,floor((x+r-X)/lado));i++){
   const dx=X+(i+.5)*lado-x,dz=Z+(j+.5)*lado-z
   if(abs(dx*u+dz*v)<w/2+m&&abs(dx*v-dz*u)<l/2+m)libre[j*nx+i]=0
  }
 }
 let fila=0
 for(const c of lote.cupos){
  tapar(c.x,c.z,2.5,4.7,c.a,.62)
  if(++fila%32===0)yield
 }
 for(const e of lote.evitar??[])tapar(...e,.95)
 yield
 for(let j=0;j<nz;j++){
  for(let i=0;i<nx;i++){
   if(!libre[j*nx+i])continue
   const x=X+(i+.5)*lado,z=Z+(j+.5)*lado
   if(bloqueo(x,z,holgura,null,false))libre[j*nx+i]=0
   if(i%64===63)yield
  }
  yield
 }
 // Fuera del pavimento de las filas (8 m alrededor de los cajones) se cruza lo mínimo:
 // los carros no atajan por el pasto hasta la calle.
 const lejos=new Uint8Array(n).fill(1)
 for(const c of lote.cupos){
  if(++fila%32===0)yield
  const r=8.5
  for(let j=max(0,floor((c.z-r-Z)/lado));j<=min(nz-1,floor((c.z+r-Z)/lado));j++)
  for(let i=max(0,floor((c.x-r-X)/lado));i<=min(nx-1,floor((c.x+r-X)/lado));i++)lejos[j*nx+i]=0
 }
 yield
 // Quedarse con la pieza que toca más cajones: un patio aislado no lleva a la calle.
 const pieza=new Int32Array(n).fill(-1),conteo=[]
 for(const c of lote.cupos){
  const s=celdaPasillo(plano,c)
  if(s<0||pieza[s]>=0){if(s>=0)conteo[pieza[s]]++;continue}
  const id=conteo.length,pila=[s];conteo[id]=1;pieza[s]=id
  let pasos=0
  while(pila.length){
   const k=pila.pop(),i=k%nx,j=(k-i)/nx
   for(let q=0;q<4;q++){
    const a=i+vecinas[q][0],b=j+vecinas[q][1],h=b*nx+a
    if(a>=0&&b>=0&&a<nx&&b<nz&&libre[h]&&pieza[h]<0){pieza[h]=id;pila.push(h)}
   }
   if(++pasos%450===0)yield
  }
 }
 const mejor=conteo.indexOf(max(0,...conteo))
 if(mejor<0)return plano
 for(let k=0;k<n;k++)if(pieza[k]!==mejor)libre[k]=0
 yield
 // Apartarse de los bordes cuesta menos que rozarlos: el camino va por el centro.
 const margen=new Uint8Array(n)
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
  const k=j*nx+i
  if(!i&&j%3===2)yield
  if(!libre[k])continue
  let m=2
  for(let r=1;r<=2&&m===2;r++)for(const [a,b] of vecinas){
   const p=i+a*r,q=j+b*r
   if(p<0||q<0||p>=nx||q>=nz||!libre[q*nx+p]){m=r-1;break}
  }
  margen[k]=m
 }
 yield
 function* campo(semillas,centrado){
  const d=new Float64Array(n).fill(Infinity),cola=new Cola()
  for(const k of semillas){d[k]=0;cola.meter(0,k)}
  let pasos=0
  while(cola.largo){
   const v0=cola.k[0],k=cola.sacar()
   if(v0>d[k])continue
   const i=k%nx,j=(k-i)/nx
   for(const [a,b,l] of vecinas){
    const p=i+a,q=j+b,h=q*nx+p
    if(p<0||q<0||p>=nx||q>=nz||!libre[h]||a&&b&&(!libre[j*nx+p]||!libre[q*nx+i]))continue
    const v=v0+l*lado*(centrado?1+(2-margen[h])*.55+lejos[h]*2.5:1+lejos[h])
    if(v<d[h]-1e-4){d[h]=v;cola.meter(v,h)}
   }
   if(++pasos%250===0)yield
  }
  return d
 }
 const cerca=(P,r)=>{
  let mejor=-1,d=r*r
  const u=(P[0]-X)/lado-.5,v=(P[1]-Z)/lado-.5,m=r/lado
  for(let j=max(0,ceil(v-m));j<=min(nz-1,v+m);j++)for(let i=max(0,ceil(u-m));i<=min(nx-1,u+m);i++){
   const k=j*nx+i
   if(!libre[k])continue
   const e=(X+(i+.5)*lado-P[0])**2+(Z+(j+.5)*lado-P[1])**2
   if(e<d){d=e;mejor=k}
  }
  return mejor
 }
 // Sin datos, la salida es la calle pública: sólo se busca fuera de las filas.
 // Sólo sirve la calle por donde circula el tránsito.
 const semillasCalle=[],semillasAnden=[],servida=new Map()
 const conCarril=(x,z)=>{
  const k=floor(x/4)*65536+floor(z/4)
  if(!servida.has(k))servida.set(k,tieneCarril(x,z,6))
  return servida.get(k)
 }
 for(let j=0;j<nz;j++){
  for(let i=0;i<nx;i++){
   const k=j*nx+i
   if(i%48===47)yield
   if(!libre[k])continue
   const x=X+(i+.5)*lado,z=Z+(j+.5)*lado,[d]=calleCercana(x,z)
   if(d< -1.1){calle[k]=1;if(conCarril(x,z))semillasCalle.push(k)}
   else if(d>.5&&d<2.6)semillasAnden.push(k)
  }
  yield
 }
 const punto=P=>{const k=P?cerca(P,14):-1;return k<0?null:[k]}
 const salida=punto(lote.salida)??semillasCalle,entrada=punto(lote.entrada)??(lote.salida?salida:semillasCalle)
 plano.salida=salida.length?yield* campo(salida,true):null
 plano.entrada=entrada===salida?plano.salida:entrada.length?yield* campo(entrada,true):null
 const puerta=punto(lote.peatonal)??semillasAnden
 plano.puerta=puerta.length?yield* campo(puerta,false):null
 plano.listo=true
 return plano
}
const centroCelda=({X,Z,nx},k)=>[X+(k%nx+.5)*lado,Z+(floor(k/nx)+.5)*lado]
function celdaDe({X,Z,nx,nz},x,z){
 const i=floor((x-X)/lado),j=floor((z-Z)/lado)
 return i<0||j<0||i>=nx||j>=nz?-1:j*nx+i
}
// Hacia qué lado del cajón queda el pasillo: 1 delante, -1 detrás.
export function frentePasillo(plano,c){
 for(const s of [-1,1])for(const d of [5.4,4.6,6.2]){
  const k=celdaDe(plano,c.x+s*d*c.u,c.z+s*d*c.v)
  if(k>=0&&plano.libre[k])return s
 }
 return 0
}
function celdaPasillo(plano,c){
 const s=frentePasillo(plano,c)
 if(!s)return -1
 for(const d of [5.4,4.6,6.2]){
  const k=celdaDe(plano,c.x+s*d*c.u,c.z+s*d*c.v)
  if(k>=0&&plano.libre[k])return k
 }
 return -1
}
// Bajar por el campo hasta su origen y enderezar lo que se pueda ver en línea recta.
function bajar(plano,campo,desde){
 const {nx,nz,libre}=plano,celdas=[desde]
 let k=desde
 while(campo[k]>0&&celdas.length<900){
  const i=k%nx,j=(k-i)/nx
  let mejor=k,v=campo[k]
  for(const [a,b] of vecinas){
   const p=i+a,q=j+b,h=q*nx+p
   if(p<0||q<0||p>=nx||q>=nz||a&&b&&(!libre[j*nx+p]||!libre[q*nx+i]))continue
   if(campo[h]<v-1e-4){v=campo[h];mejor=h}
  }
  if(mejor===k)break
  celdas.push(k=mejor)
 }
 return celdas.map(k=>centroCelda(plano,k))
}
function aligerar(puntos,cada){
 const r=puntos.filter((_,i)=>i%cada===0)
 if(puntos.length&&r.at(-1)!==puntos.at(-1))r.push(puntos.at(-1))
 // Dos pasadas de promedio quitan los dientes de la cuadrícula.
 for(let t=0;t<2;t++)for(let i=1;i<r.length-1;i++)r[i]=[(r[i-1][0]+2*r[i][0]+r[i+1][0])/4,(r[i-1][1]+2*r[i][1]+r[i+1][1])/4]
 return r
}

// --- Maniobras ----------------------------------------------------------------
// Una trayectoria es una lista de poses [x,z,rumbo,sentido] cada 25 cm.
const tramo=.25
// Entre el cajón y el pasillo: recto hasta librar a los vecinos y un arco cerrado hasta
// quedar con el rumbo h. s es el lado por el que se sale (1 de frente, -1 en reversa).
export function maniobra(c,s,h){
 const pasos=[],recto=s>0?3.1:3.5,radio=s>0?3:2.7
 for(let d=0;d<=recto;d+=tramo)pasos.push([c.x+s*d*c.u,c.z+s*d*c.v,c.a,s])
 const giro=giroCorto(h-c.a),n=max(1,ceil(abs(giro)*radio/tramo))
 let [x,z]=pasos.at(-1)
 for(let i=1;i<=n;i++){
  const a=c.a+giro*(i-.5)/n,d=abs(giro)*radio/n
  x+=s*d*sin(a);z-=s*d*cos(a)
  pasos.push([x,z,c.a+giro*i/n,s])
 }
 return pasos
}
// Seguir una línea con un radio de giro de carro, apuntando unos metros adelante.
function seguir([x,z,a],linea,fin){
 const pasos=[]
 // Seguir de largo unos metros y cortar en el punto más próximo: así llega ya derecho.
 if(fin)linea=linea.concat([[fin[0]+2.5*sin(fin[2]),fin[1]-2.5*cos(fin[2])],[fin[0]+5*sin(fin[2]),fin[1]-5*cos(fin[2])]])
 let i=0,ultimo=0,avance=0,mejor=Infinity
 for(let n=0;n<2600;n++){
  // Tras más de una vuelta sin alcanzar el siguiente punto, descartar el intento.
  const d2=(linea[i][0]-x)**2+(linea[i][1]-z)**2
  if(i!==ultimo||d2<mejor){ultimo=i;avance=n;mejor=d2}
  if(n-avance>160)return null
  while(i<linea.length-1&&hypot(linea[i][0]-x,linea[i][1]-z)<3.6)i++
  const [X,Z]=linea[i],error=giroCorto(atan2(X-x,z-Z)-a)
  if(i===linea.length-1&&(hypot(X-x,Z-z)<.7||abs(error)>1.7&&hypot(X-x,Z-z)<5))break
  const paso=max(-tramo/radioGiro,min(tramo/radioGiro,error*tramo/1.5))
  a+=paso;x+=tramo*sin(a-paso/2);z-=tramo*cos(a-paso/2)
  pasos.push([x,z,a,1])
 }
 if(!fin||!pasos.length)return pasos
 let corte=0,cerca=Infinity
 for(let k=max(0,pasos.length-44);k<pasos.length;k++){
  const e=pasos[k],d=hypot(e[0]-fin[0],e[1]-fin[1])+abs(giroCorto(e[2]-fin[2]))*.5
  if(d<cerca){cerca=d;corte=k}
 }
 pasos.length=corte+1
 // Repartir en los últimos metros lo que falte para la pose exacta.
 const u=pasos.at(-1),dx=fin[0]-u[0],dz=fin[1]-u[1],da=giroCorto(fin[2]-u[2])
 if(hypot(dx,dz)>2.6||abs(da)>.6){fallo.dato=[dx.toFixed(1),dz.toFixed(1),da.toFixed(2),pasos.length].join(' ');return null}
 const m=min(pasos.length,32)
 for(let k=0;k<m;k++){
  const p=pasos[pasos.length-m+k],t=(k+1)/m,w=t*t*(3-2*t)
  p[0]+=dx*w;p[1]+=dz*w;p[2]+=da*w
 }
 return pasos
}
// El carro completo cabe en cada pose frente a lo fijo y a los cajones ajenos.
export function cabe(pasos,c=null){
 for(let i=0;i<pasos.length;i+=4){
  const [x,z,a]=pasos[i],lejos=c?hypot(x-c.x,z-c.z)>7:true
  for(const t of [-1.35,0,1.35])if(bloqueo(x+t*sin(a),z-t*cos(a),lejos?.9:.8,null,false))return false
 }
 return true
}
// Si el pasillo ya es una vía de la red no hay camino que bajar: manda su carril.
function viaPropia(plano,campo,k){
 return campo[k]<4*lado?carrilCercano(...centroCelda(plano,k),8,13,15):null
}
function rumboEn(plano,campo,k){
 const l=bajar(plano,campo,k).slice(0,7)
 return l.length<3?null:atan2(l.at(-1)[0]-l[0][0],l[0][1]-l.at(-1)[1])
}
// Motivo del último intento fallido, para las pruebas.
export const fallo={porque:''}
const no=m=>{fallo.porque=m;return null}
export function rutaSalida(plano,c){
 const s=frentePasillo(plano,c),k=celdaPasillo(plano,c)
 if(!plano.salida||k<0||!(plano.salida[k]<Infinity))return no('sin camino')
 const propia=viaPropia(plano,plano.salida,k),h=propia?propia.pose[2]:rumboEn(plano,plano.salida,k)
 if(h===null)return no('rumbo')
 // El arco se cierra perpendicular al cajón; el resto lo endereza el pasillo.
 const lateral=sin(h-c.a)>=0?1:-1,inicio=maniobra(c,s,c.a+lateral*PI/2)
 const P=inicio.at(-1)
 if(propia){
  const resto=seguir(P,[[propia.posterior[0],propia.posterior[1]]],propia.posterior)
  if(!resto)return no('no empalma')
  const pasos=inicio.concat(resto)
  return cabe(pasos,c)?{pasos,via:propia}:no('no cabe')
 }
 const desde=celdaLibre(plano,P[0]+3*sin(P[2]),P[1]-3*cos(P[2]))??k
 const camino=aligerar(bajar(plano,plano.salida,desde),3),boca=camino.at(-1)
 const via=carrilCercano(boca[0],boca[1])
 if(!via)return no('sin carril')
 // Entrar al carril unos metros más allá de la boca, ya con su rumbo.
 const [x,z,a]=via.pose,ax=sin(a),az=-cos(a)
 while(camino.length>1&&(camino.at(-1)[0]-x)*ax+(camino.at(-1)[1]-z)*az>-1)camino.pop()
 const fin=via.posterior
 camino.push([x+3*ax,z+3*az],[fin[0],fin[1]])
 const resto=seguir(P,camino,fin)
 if(!resto)return no('no empalma')
 const pasos=inicio.concat(resto)
 return cabe(pasos,c)?{pasos,via}:no('no cabe')
}
export function rutaLlegada(plano,c){
 const s=frentePasillo(plano,c),k=celdaPasillo(plano,c)
 if(!plano.entrada||k<0||!(plano.entrada[k]<Infinity))return no('sin camino')
 const propia=viaPropia(plano,plano.entrada,k),h=propia?propia.pose[2]+PI:rumboEn(plano,plano.entrada,k)
 if(h===null)return no('rumbo')
 // Llegar por el pasillo en sentido contrario al que lleva a la calle. Si el pasillo
 // queda delante se entra en reversa: la maniobra es la misma de salida, al revés.
 const viene=h+PI,lateral=sin(viene-c.a)>=0?1:-1,rumbo=c.a+lateral*PI/2
 const salida=maniobra(c,s,rumbo),P=salida.at(-1)
 const camino=propia?[]:aligerar(bajar(plano,plano.entrada,k),3).reverse(),boca=camino[0]
 const via=propia??carrilCercano(boca[0],boca[1])
 if(!via)return no('sin carril')
 const ux=sin(P[2]),uz=-cos(P[2])
 let linea=camino.filter(([X,Z])=>(X-P[0])*ux+(Z-P[1])*uz<-2.5||hypot(X-P[0],Z-P[1])>9)
 // De frente, el último pedazo del pasillo termina donde empieza el arco. En reversa
 // hay que pasarse un poco y volver: el arco invertido ya lo hace.
 linea=linea.concat([[P[0]-2*ux,P[1]-2*uz],[P[0],P[1]]])
 const previo=seguir(via.previa,linea,P)
 if(!previo)return no('no empalma')
 const pasos=previo.concat(salida.toReversed().map(([x,z,a])=>[x,z,a,-s]))
 return cabe(pasos,c)?{pasos,via}:no('no cabe')
}
function celdaLibre(plano,x,z){
 let k=null,d=9
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
  const h=celdaDe(plano,x+i*lado,z+j*lado)
  if(h>=0&&plano.libre[h]&&i*i+j*j<d){d=i*i+j*j;k=h}
 }
 return k
}
// La puerta del conductor, a la izquierda, y de ahí al pasillo y a la salida a pie.
export function rutaPie(plano,c){
 const cache={listas:[[]],x:Infinity,z:Infinity}
 const librePie=(x,z,r,q)=>!bloqueo(x,z,r,q,true,0,false,cache)
 const s=frentePasillo(plano,c),k=celdaPasillo(plano,c)
 if(!plano.puerta||k<0||!(plano.puerta[k]<Infinity))return no('sin camino a pie')
 for(const l of [-1,1]){
  const px=c.x-l*1.3*c.v+.35*c.u,pz=c.z+l*1.3*c.u+.35*c.v,fx=px+s*3.6*c.u,fz=pz+s*3.6*c.v
  let libre=true
  for(let t=0;t<=1&&libre;t+=.125)libre=librePie(px+(fx-px)*t,pz+(fz-pz)*t,.24,c.auto)
  if(!libre)continue
  // Por la derecha del pasillo, no por el centro.
  const eje=aligerar(bajar(plano,plano.puerta,k),2),pasos=[[px,pz],[fx,fz]]
  for(let i=1;i<eje.length;i++){
   const [x,z]=eje[i],dx=x-eje[i-1][0],dz=z-eje[i-1][1],L=hypot(dx,dz)||1
   const q=[x-dz/L*.95,z+dx/L*.95]
   pasos.push(librePie(q[0],q[1],.3,null)?q:[x,z])
  }
  return {pasos,lado:l}
 }
 return no('puerta tapada')
}

// --- Viajes -------------------------------------------------------------------
export function crearParqueaderos({p,parqueo,plan,movil,sonido}){
 const viajes=[],tope=movil?1:3,cerca=[]
 let espera=2,buscarEn=0,obra=null,turno=0,sentido=0,aguarda=false,paciencia=0
 const enVista=(x,z,margen=0)=>{
  const a=p.a+(p.aim||0),dx=x-p.x,dz=z-p.z
  return dx*sin(a)-dz*cos(a)+8>hypot(dx,dz)*(.5-margen)
 }
 const oculto=(x,z,d)=>{const e=hypot(x-p.x,z-p.z);return e>d||e>14&&!enVista(x,z)}
 // Un armado a la vez y sólo de los parqueaderos próximos.
 function preparar(dt){
  if(!obra){
   buscarEn-=dt
   if(buscarEn>0)return
   buscarEn=.35
   let mejor=null,d=110
   for(const l of lotes.values()){
    if(l.plano||l.quieto||!l.cupos.length)continue
    const dx=max(l.x0-p.x,0,p.x-l.x1)
    if(dx>=d)continue
    const e=hypot(dx,max(l.z0-p.z,0,p.z-l.z1))
    if(e<d){d=e;mejor=l}
   }
   if(!mejor)return
   // Los sectores de alrededor deben estar cargados: sin ellos todo parece un muro.
   for(const [x,z] of [[mejor.x0,mejor.z0],[mejor.x1,mejor.z1],[mejor.x0,mejor.z1],[mejor.x1,mejor.z0]])
    if(bloqueo(x,z,.1,null,false)===2)return
   obra={lote:mejor,pasos:trazar(mejor)};buscarEn=0
  }
  const l=obra.lote
  if(p.x<l.x0-165||p.x>l.x1+165||p.z<l.z0-165||p.z>l.z1+165){obra=null;return}
  const inicio=performance.now(),fin=inicio+min(movil?.32:.48,max(.19,plan?.libre?.()??1))
  do{
   const r=obra.pasos.next()
   if(r.done){obra.lote.plano=r.value;obra=null;break}
  }while(performance.now()<fin)
  plan?.gastar?.(performance.now()-inicio)
 }
 function persona(ruta,desde,suelo){
  const [x,z]=ruta[desde],[X,Z]=ruta[min(ruta.length-1,desde+1)]
  const q=llamarGuiado({x,z,rumbo:atan2(X-x,Z-z),suelo})
  return Object.assign(q,{ruta,i:desde+1,piso:suelo})
 }
 // true al llegar al final de su ruta.
 function caminar(q,dt,suelo){
  if(q.reaccion||q.alarma){q.espera=true;return false}
  if(q.i>=q.ruta.length)return true
  const [X,Z]=q.ruta[q.i],dx=X-q.x,dz=Z-q.z,d=hypot(dx,dz)
  if(d<.22){q.i++;return q.i>=q.ruta.length}
  const rumbo=atan2(dx,dz),paso=min(d,q.vel*dt),x=q.x+dx/d*paso,z=q.z+dz/d*paso
  // Se frena ante un carro que pasa o ante el jugador; no lo atraviesa.
  const X2=q.x+dx/d*min(d,.75),Z2=q.z+dz/d*min(d,.75)
  if(bloqueo(X2,Z2,.2,q.suyo??null,true)||!p.seat&&hypot(X2-p.x,Z2-p.z)<.62){
   q.espera=true;q.trabado=(q.trabado||0)+dt
   if(q.trabado>4&&q.i<q.ruta.length-1){q.i++;q.trabado=2}
   return false
  }
  q.espera=false;q.trabado=0
  q.x=q.u=x;q.z=q.v=z;q.rumbo=rumbo
  // La calzada va más baja que el patio. Una consulta cada tanto alcanza.
  if((q.pasos=(q.pasos??0)+1)%12===1)q.piso=calleCercana(x,z)[0]<0?.188:suelo
  q.suelo+=(q.piso-q.suelo)*min(1,dt*6)
  return false
 }
 // Avanza el carro sobre su trayectoria. true al terminarla.
 function rodar(v,dt){
  const {q,pasos}=v,n=pasos.length-1
  if(v.s>=n*tramo)return true
  const i=min(n,floor(v.s/tramo)),sentido=pasos[i][3]
  const enVia=i<(v.enVia??0)-40
  let tope=sentido<0?1.35:enVia?8:4.6
  // Frenar antes de cambiar de sentido y al final.
  let cambio=n
  for(let k=i;k<min(n,i+26);k++)if(pasos[k][3]!==sentido){cambio=k;break}
  if(v.fin==='cajón'||cambio<n)tope=min(tope,.35+(cambio*tramo-v.s)*.75)
  // En las curvas, despacio.
  const j=min(n,i+8);tope=min(tope,(enVia?8:4.6)-4.2*min(.7,abs(giroCorto(pasos[j][2]-pasos[i][2]))))
  // Ceder a lo que haya por delante en su camino.
  const m=q.contorno,largo=(m?.largo??2.2)+(sentido<0?m?.centro??0:-(m?.centro??0))
  for(let k=0;k<=3;k++){
   const e=pasos[min(n,i+4*k)]
   if(k&&e[3]!==sentido)break
   const x=e[0]+sentido*(largo-.55)*sin(e[2]),z=e[1]-sentido*(largo-.55)*cos(e[2])
   if(estorba(q,x,z,.82)){tope=k<2?0:min(tope,.7*(k-1));break}
  }
  if(v.tipo==='sale'&&tope&&vieneAlguien(v))tope=0
  v.v=v.v<tope?min(tope,v.v+1.5*dt):max(tope,v.v-4.5*dt)
  if(v.v<.05){v.quieto+=dt;q.marcha=0;return false}
  // La carrocería completa, no sólo el frente, antes de ocupar el siguiente pedazo.
  const s=min(n*tramo,v.s+v.v*dt)
  const k=min(n-1,floor(s/tramo)),t=s/tramo-k,A=pasos[k],B=pasos[k+1]
  const x=A[0]+(B[0]-A[0])*t,z=A[1]+(B[1]-A[1])*t,a=A[2]+giroCorto(B[2]-A[2])*t
  // Usar la pose interpolada que realmente se va a dibujar. Pueden haber
  // vuelto a aparecer vehículos quietos desde que se calculó el recorrido.
  if(tocaria(q,x,z,a)){v.v=0;v.quieto+=dt;q.marcha=0;return false}
  v.quieto=0;v.s=s
  q.marcha=v.v*sentido
  ubicarAuto(q,x,z,a)
  return v.s>=n*tramo
 }
 // Un contacto que ya existía no impide separarse.
 function tocaria(q,x,z,a){
  const dx=1.6*sin(a),dz=1.6*cos(a)
  if(bloqueo(x-dx,z+dz,.6,q,false)||bloqueo(x,z,.6,q,false)||bloqueo(x+dx,z-dz,.6,q,false))return true
  for(const lista of [cars,traffic])for(const o of lista){
   if(o===q||!o.obj.visible||abs(o.x-x)>9||abs(o.z-z)>9||abs(o.nivel||0)>2.4)continue
   if(contacto(q,x,z,a,o)&&!(contacto(q,q.x,q.z,q.a,o)&&hypot(x-o.x,z-o.z)>hypot(q.x-o.x,q.z-o.z)))return true
  }
  return false
 }
 function contacto(q,x,z,a,o){
  const w=(q.contorno?.ancho??.92)-.05,l=max(1.6,(q.contorno?.largo??2.2)-w),h=q.contorno?.centro??0,m=o.contorno,u=cos(o.a),v=sin(o.a)
  for(const t of [-l-h,-h,l-h]){
   const dx=x+t*sin(a)-o.x,dz=z-t*cos(a)-o.z
   const lateral=max(0,abs(dx*u+dz*v)-(m?.ancho??.95)),frente=max(0,abs(dx*v-dz*u+(m?.centro??0))-(m?.largo??2.24))
   if(lateral*lateral+frente*frente<w*w||lateral<.62&&frente<.62)return true
  }
  return false
 }
 // Ceder el paso antes de asomarse a la calle.
 function vieneAlguien(v){
  const n=v.pasos.length-1,falta=n-v.s/tramo
  if(falta<34||falta>62)return false
  const [x,z]=v.pasos[n-26]
  for(const o of traffic){
   if(!o.obj.visible||!(o.marcha>.5)||abs(o.x-x)>20||abs(o.z-z)>20)continue
   const dx=x-o.x,dz=z-o.z,f=dx*sin(o.a)-dz*cos(o.a)
   if(f>-4&&f<18&&abs(dx*cos(o.a)+dz*sin(o.a))<3)return true
  }
  return false
 }
 // Dos recorridos que se encuentran de frente o de lado, y a la misma hora, no van juntos.
 const hora=(i,desde,enVia)=>(max(0,min(i,enVia)-desde)/7.5+max(0,i-max(desde,enVia))/3)*tramo
 function cruza(pasos,propio,enVia=0){
  for(const o of viajes){
   if(o===propio||o.fase!=='rueda')continue
   const s=floor(o.s/tramo)
   for(let i=0;i<pasos.length;i+=6)for(let j=max(0,s-8);j<o.pasos.length;j+=6){
    const A=pasos[i],B=o.pasos[j]
    if(abs(A[0]-B[0])<3.4&&abs(A[1]-B[1])<3.4&&(A[3]!==B[3]||A[3]<0||abs(giroCorto(A[2]-B[2]))>.6)&&
     abs(hora(i,0,enVia)-hora(j,s,o.enVia??0))<5)return true
   }
  }
  return false
 }
 function estorba(q,x,z,r){
  if(hypot(p.x-x,p.z-z)<(p.seat?0:r+.55))return true
  if(viajes.some(({persona:g})=>g&&abs(g.x-x)<r+.35&&abs(g.z-z)<r+.35))return true
  if(p.movilidad?.peatones?.some(o=>o.g?.visible&&abs(o.px-x)<r+.35&&abs(o.pz-z)<r+.35))return true
  if(p.movilidad?.ligeros?.some(o=>o.activo&&hypot(o.x-x,o.z-z)<r+.8))return true
  return !!bloqueo(x,z,r,q,true)
 }
 const puerta=q=>{if(hypot(q.x-p.x,q.z-p.z)<13)sonido?.(q)}
 function soltarPersona(v){if(v.persona){despedirGuiado(v.persona);v.persona=null}}
 function empezarSalida(lote){
  // Sin repetir cajón ni usar el que el jugador tiene encima.
  const c=elegir(lote,c=>c.auto&&!c.auto.desplazado&&!c.auto.guiado&&c.auto!==p.seat&&!c.usado&&hypot(c.x-p.x,c.z-p.z)>7)
  if(!c)return false
  const ruta=rutaSalida(lote.plano,c),pie=ruta&&rutaPie(lote.plano,c)
  if(!pie)return false
  // Aparece lo más cerca posible, donde nadie lo vea nacer.
  const camino=pie.pasos.toReversed()
  let i=camino.length-3
  while(i>0&&!oculto(...camino[i],42))i--
  if(i<=0&&!oculto(...camino[0],30))return false
  const v={tipo:'sale',c,q:c.auto,lote,pasos:ruta.pasos,via:ruta.via,s:0,v:0,quieto:0,fase:'camina',t:0,persona:persona(camino,max(0,i),lote.suelo??.17)}
  v.persona.suyo=c.auto;c.usado=true
  lote.saldo=(lote.saldo??0)-1
  viajes.push(v)
  return true
 }
 function empezarLlegada(lote){
  if(!parqueo.hayReserva())return false
  const c=elegir(lote,c=>c.vacio&&!c.auto&&!c.robado&&!c.reservado&&!c.usado&&hypot(c.x-p.x,c.z-p.z)>8)
  if(!c)return false
  const ruta=rutaLlegada(lote.plano,c)
  if(!ruta)return false
  // Nace en la calle, donde no se vea, y llega rodando.
  const via=carrilAntes(ruta.via,6,150,tramo)
  let i=via.length-1
  // Probar posiciones cada dos metros. La trayectoria conserva sus pasos de 25 cm.
  while(i>=0&&(!oculto(via[i][0],via[i][1],135)||estorba(null,via[i][0],via[i][1],2.6)))i-=8
  if(i<0)return false
  const pasos=via.slice(i).concat(ruta.pasos),[x,z,a]=pasos[0]
  if(cruza(pasos,null,via.length-i)){aguarda=true;return false}
  const q=parqueo.prestar(c)
  if(!q)return false
  ubicarAuto(q,x,z,a);q.obj.visible=true;q.guiado=true
  c.usado=true
  lote.saldo=(lote.saldo??0)+1
  viajes.push({tipo:'entra',c,q,lote,pasos,enVia:via.length-i,s:0,v:5,quieto:0,fin:'cajón',fase:'rueda',t:0})
  return true
 }
 // Sólo se intentará el mejor candidato. Evitar ordenar todos los cajones y
 // volver a calcular distancia y visibilidad en cada comparación.
 function elegir(lote,admite){
  let mejor=null,valor=Infinity
  for(const c of cerca)if(c.lote===lote&&admite(c)){
   const v=peso(c)
   if(v<valor){valor=v;mejor=c}
  }
  return mejor
 }
 // Delante del jugador y a media distancia se aprecia mejor.
 const peso=c=>{const d=hypot(c.x-p.x,c.z-p.z);return abs(d-24)+(enVista(c.x,c.z)?0:20)+(Math.imul(floor(c.x*7+c.z*13)+turno*7919,2654435761)>>>27)}
 function avanzar(v,dt){
  const {c,lote,persona:g}=v,q=v.q,suelo=lote.suelo??.17
  v.t+=dt
  // El jugador se lo llevó, lo chocó o le disparó: deja de ser asunto de aquí.
  if(v.tipo==='sale'&&(v.fase==='camina'||v.fase==='sube')&&c.auto!==v.q){
   // El carro de la reserva pudo cambiar de dueño antes de que llegara el peatón.
   v.q=g.suyo=c.auto
   if(c.auto)return true
  }
  if(v.tipo==='sale'&&!c.auto&&v.fase==='camina'){
   if(hypot(g.x-p.x,g.z-p.z)>60)return false
   return !caminar(g,dt,suelo)&&v.t<240
  }
  if(v.fase==='sube'&&!c.auto)return false
  if(q&&(q===p.seat||q.desplazado||(q.salud??100)<=0)){
   if(q!==p.seat&&q.guiado&&!q.tomado)bajarConductor(q.x,q.z,q.a,0)
   if(v.fase==='calle'||q.guiado)q.guiado=false
   if(!g)return false
   // Quien iba por su carro se queda sin él y se devuelve por donde vino.
   v.fase='regresa';g.suyo=null
   g.ruta=[[g.x,g.z],...g.ruta.slice(0,max(1,g.i)).toReversed()];g.i=1;v.q=null
   return true
  }
  if(g?.reaccion?.caida||g&&hypot(g.x-p.x,g.z-p.z)>130)return false
  switch(v.fase){
  case 'camina':
   if(!caminar(g,dt,suelo))return v.t<240
   v.fase='sube';v.t=0;g.espera=true;g.edad=.62
   // De cara a la puerta antes de agacharse.
   g.rumbo=atan2(c.x-g.x,c.z-g.z);puerta(q)
   return true
  case 'sube':
   if(v.t>.45)g.edad=max(0,g.edad-dt)
   if(v.t<1.15)return true
   soltarPersona(v);v.fase='arranca';v.t=0;q.guiado=true
   return true
  case 'arranca':
   if(v.t<1.9||cruza(v.pasos,v))return v.t<60||!oculto(q.x,q.z,50)
   v.fase='rueda'
   parqueo.partir(q);c.usado=false;v.liberado=true
   return true
  case 'rueda':
   if(rodar(v,dt)){
    if(v.tipo==='sale'){
     v.via.r.d=v.via.d;incorporar(q,v.via.r,min(4,v.v));v.fase='calle'
    }else{q.marcha=0;q.guiado=true;parqueo.llegar(q,c);v.fase='apaga';v.t=0}
    return true
   }
   // Trancado y sin nadie mirando: retirarlo antes de tapar la salida.
   if(v.quieto>14&&oculto(q.x,q.z,60)||v.quieto>90){parqueo.quitar(q);return false}
   return true
  case 'calle':
   if(circula(q))return true
   if(!q.obj.visible||q.x>9e4)parqueo.quitar(q)
   q.guiado=false
   return false
  case 'apaga':{
   if(v.t<1.4)return true
   q.guiado=false
   const pie=rutaPie(lote.plano,c)
   if(!pie){c.usado=false;return false}
   v.persona=persona(pie.pasos,0,suelo)
   Object.assign(v.persona,{suyo:q,edad:0,espera:true,rumbo:atan2(v.persona.x-c.x,v.persona.z-c.z)})
   v.fase='baja';v.t=0;puerta(q)
   return true}
  case 'baja':
   g.edad+=dt
   if(v.t<.9)return true
   c.usado=false;v.liberado=true;v.q=null;g.suyo=null;v.fase='regresa'
   return true
  case 'regresa':
   if(!g.sale&&!caminar(g,dt,suelo))return v.t<260
   // Al llegar a la puerta entra y se desvanece.
   if(!g.sale){g.sale=true;v.t=0}
   return v.t<.6
  }
  return false
 }
 function terminar(v){soltarPersona(v);if(!v.liberado)v.c.usado=false;if(v.fase==='arranca')v.q.guiado=false}
 return {
  viajes,
  actualizar(dt){
   if(!dt)return
   preparar(dt)
   for(let i=viajes.length-1;i>=0;i--)if(!avanzar(viajes[i],dt)){terminar(viajes[i]);viajes.splice(i,1)}
   espera-=dt
   if(espera>0)return
   if(viajes.filter(v=>v.fase!=='calle').length>=tope){espera=.15;return}
   // Un candidato por sentido y turno. Reintentar con otro en un cuadro posterior.
   espera=.45
   if(p.seat&&abs(p.v)>11||abs(p.nivel||0)>1||!zonaExterior(p.x,p.z))return
   cuposCerca(p.x,p.z,movil?38:62,cerca)
   const cercanos=[...new Set(cerca.map(c=>c.lote))].filter(l=>l.plano?.listo)
   if(!cercanos.length)return
   const lote=cercanos[turno++%cercanos.length]
   // Por turnos, para que el lote ni se vacíe ni se llene. Quien va a entrar espera a
   // que termine de salir el que se le cruza.
   aguarda=false
   const llega=sentido%2===1,saliendo=viajes.filter(v=>v.tipo==='sale'&&v.fase!=='calle').length
   const puedeSalir=(lote.saldo??0)>-5&&(tope===1||saliendo<tope-1)
   let hecho=llega?empezarLlegada(lote):puedeSalir&&empezarSalida(lote)
   if(!hecho&&!(llega&&aguarda&&++paciencia<30))hecho=llega?puedeSalir&&empezarSalida(lote):empezarLlegada(lote)
   if(hecho){sentido++;paciencia=0;espera=(movil?9:4)+turno*2.618%4}
  },
  limpiar(){
   for(const v of viajes){terminar(v);if(v.q?.guiado)v.q.guiado=false}
   viajes.length=0;espera=2;buscarEn=0;obra=null
  }
 }
}
