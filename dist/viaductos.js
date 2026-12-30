import {tablerosBoyaca,grupoRincon} from './boyaca.js'
import {tableros as baseVial} from './tableros.js'
import {tablerosTitan} from './titanVial.js'
import {tablerosPortalNorte} from './portalVial.js'
import {tablerosBorde} from './bordeVial.js'
import {tablerosSoacha} from './soachaVial.js'
import {ferrocarrilPorSector} from './crucesEspecialesDatos.js'
import {altura as terreno} from './relieve.js'
import {cargaVial,geometriaVial} from './cargaVial.js'
import {rasantes} from './rasantesTableros.js'
import {rasantesTM,tablerosTM} from './estructurasTM.js'
import {reemplazos,tablerosNuevos,tablerosOrejas} from './accesosViales.js'
import {ajenaTM,aspectosZonas,reemplazosZonas,tablerosZonas} from './crucesZonas.js'

const {abs,cos,floor,hypot,max,min,sin}=Math
const celda=48,rejilla=new Map()
const clave=(i,j)=>i*2048+j
const rielesCarrera11=[]
for(const lineas of Object.values(ferrocarrilPorSector))for(const linea of lineas){
 if(!linea.some(([x,z])=>x>580&&x<670&&z>-2150&&z<-1700))continue
 for(let i=1;i<linea.length;i++){
  const [x,z]=linea[i-1],[X,Z]=linea[i]
  rielesCarrera11.push({x,z,dx:X-x,dz:Z-z,l2:(X-x)**2+(Z-z)**2})
 }
}
function distanciaRiel(x,z){
 let menor=Infinity
 for(const r of rielesCarrera11){
  const t=limite(((x-r.x)*r.dx+(z-r.z)*r.dz)/r.l2,0,1)
  menor=min(menor,hypot(x-r.x-r.dx*t,z-r.z-r.dz*t))
 }
 return menor
}
const limite=(a,b,c)=>max(b,min(c,a))
const mezcla=(a,b,t)=>a+(b-a)*t
const suave=t=>limite(t,0,1)**2*(3-2*limite(t,0,1))
// Salidas T1. Eje entre las dos trazas de Salidas de urbana, con semiancho
// variable para la bifurcación, la dársena y la confluencia de la rampa sur.
function salidasDorado(){
 const guias=[
  [-9346.4,2523.7,3.8],[-9399.3,2505.8,3.8],[-9445.1,2498.5,3.8],[-9512.4,2488.7,5.6],
  [-9541.2,2484.3,8.7],[-9568,2481.2,11.6],[-9580,2479.7,12.3],[-9600,2476.2,12.3],
  [-9806,2440,12],[-9811,2440,12],[-9816,2441,12],[-9820,2442.8,12],[-9825,2446,12],
  [-9828.4,2449.5,12],[-9830.6,2453,12],[-9832,2456.5,12],[-9848,2548.5,12],
  [-9850,2562,12],[-9849.5,2566,12],[-9848,2569.7,12],[-9845.4,2573.5,11.7],
  [-9841,2577,10.5],[-9835,2580.4,7.8],[-9816.3,2584.4,4.5],
  [-9700.5,2604.8,3.8],[-9672.9,2613.5,3.8],[-9643.6,2625.6,3.8]
 ]
 const eje=[],pilares=[]
 let s=0
 for(let i=1;i<guias.length;i++){
  const [x,z,w]=guias[i-1],[X,Z,W]=guias[i],l=hypot(x-X,z-Z),n=Math.ceil(l/3.8)
  for(let j=i===1?0:1;j<=n;j++){
   const t=j/n
   eje.push([mezcla(x,X,t),mezcla(z,Z,t),s+t*l,mezcla(w,W,t)])
  }
  s+=l
 }
 for(const e of eje)e[2]=6.2*suave(min(e[2]/135,(s-e[2])/135))
 // Las columnas interiores siguen los separadores de Llegadas, evitando
 // el carril exterior y los cambios de calzada en los dos extremos.
 for(let i=18;i<eje.length&&eje[i][2]>2.6;i+=6){
  const mascara=i>=48&&i<66?2:i===174?2:i>174&&i<192?1:3
  pilares.push([i,mascara,i>=66&&i<174?mezcla(6.7,7.8,suave((i-122)/20)):null])
 }
 return ['Aeropuerto El Dorado','Salidas',6,12.3,1,false,true,eje,pilares]
}
export const claveTablero=([grupo,nombre,,,,,,eje])=>grupo+'|'+nombre+'|'+eje[0][0]+','+eje[0][1]
export const tablerosOriginales=[...baseVial.filter(t=>reemplazosZonas[claveTablero(t)]!==null).map(t=>reemplazosZonas[claveTablero(t)]??reemplazos[claveTablero(t)]??t),salidasDorado(),...tablerosBoyaca,...tablerosTitan,...tablerosPortalNorte,...tablerosBorde,...tablerosSoacha,...tablerosTM.filter(t=>ajenaTM(t[7])),...tablerosOrejas,...tablerosNuevos,...tablerosZonas]
// Rasante suavizada, accesos y estribos (source/rasante_tableros.mjs). Si el
// eje cambió y ya no coincide con el posproceso se conserva el perfil original.
const estribos=[]
export const tableros=tablerosOriginales.map(t=>{
 const r=rasantes[claveTablero(t)]??rasantesTM[claveTablero(t)],eje=t[7]
 if(!r||r[0].length!==eje.length){estribos.push(null);return t}
 // lados: bordes sin baranda donde una oreja entrega al tablero.
 const [h,a,b,nuevas,lados,peraltes]=r
 // Un extremo que entra en la zanja de un deprimido llega recortado (null):
 // el tablero termina en la boca y sigue la rasante del deprimido.
 const desde=h.findIndex(v=>v!==null),hasta=h.findLastIndex(v=>v!==null)
 const muro=h.map((v,k)=>a>=0&&k<=a||b>=0&&k>=b?v:-1).slice(desde,hasta+1)
 estribos.push(muro.some(v=>v>=0)?muro:null)
 // Las pilas que quedan dentro del terraplén las sustituye el estribo.
 const pilares=(nuevas??t[8]).filter(([k])=>k>desde&&k<hasta&&muro[k-desde]<0).map(([k,...m])=>[k-desde,...m])
 return [...t.slice(0,7),eje.slice(desde,hasta+1).map((p,k)=>{
  const q=[p[0],p[1],h[k+desde],...p.slice(3)],l=lados?.[k+desde]
  if(l){q[3]??=t[3];q[4]=q[4]|l}
  if(peraltes?.[k+desde]){q[3]??=t[3];q[4]??=0;q[5]=peraltes[k+desde]}
  return q
 }),pilares]
})
export const estribosViaducto=i=>estribos[i]
const uniones=new Map()
const claveUnion=(capa,[x,z,h])=>[capa,x,z,h].join(',')
for(const [,,,ancho,capa,bus,,eje] of tableros){
 if(bus)continue
 for(const i of [0,eje.length-1]){
  const p=eje[i]
  if(p[2]<.28)continue
  const q=eje[i===0?1:i-1],dx=i===0?q[0]-p[0]:p[0]-q[0],dz=i===0?q[1]-p[1]:p[1]-q[1]
  const k=claveUnion(capa,p),union=uniones.get(k)
  if(union){union.ancho=max(ancho,union.ancho);union.piezas++}
  else uniones.set(k,{ancho,dx,dz,piezas:1})
 }
}
const puentes=tableros.map(([grupo,nombre,carriles,ancho,capa,bus,sentido,eje,pilares],tablero)=>{
 const muro=estribos[tablero]
 const inicio=bus?null:uniones.get(claveUnion(capa,eje[0]))
 const fin=bus?null:uniones.get(claveUnion(capa,eje.at(-1)))
 const distancias=[0]
 for(let i=1;i<eje.length;i++){
  const [x,z]=eje[i-1],[X,Z]=eje[i]
  distancias.push(distancias[i-1]+hypot(X-x,Z-z))
 }
 const largo=distancias.at(-1)
 const estaciones=eje.map(([x,z,elevado],i)=>{
  const a=eje[max(i-1,0)],b=eje[min(i+1,eje.length-1)]
  let dx=b[0]-a[0],dz=b[1]-a[1],L=hypot(dx,dz)||1
  const u=-dz/L,v=dx/L
  const union=i===0?inicio:i===eje.length-1?fin:null
  if(union?.piezas>1){
   const signo=dx*union.dx+dz*union.dz>=0?1:-1
   dx=signo*union.dx;dz=signo*union.dz;L=hypot(dx,dz)||1
  }
  const s=distancias[i],izq=inicio?.piezas>1?1-suave(s/21):0,der=fin?.piezas>1?1-suave((largo-s)/21):0
  const borde=eje[i][3]??max(mezcla(ancho,inicio?.ancho??ancho,izq),mezcla(ancho,fin?.ancho??ancho,der))
  const ramal=inicio?.piezas>2&&s<5||fin?.piezas>2&&largo-s<5
  return {x,z,elevado,s,u:-dz/L,v:dx/L,borde,ramal,peralte:eje[i][5]??0,lados:eje[i][4]??0,uPilar:u,vPilar:v,terraplen:!!muro&&muro[i]>=0}
 })
 // El eje de tráfico de los tres ramales termina en el mismo nodo.
 // En la malla la embocadura se reparte en dos carriles y uno.
 if(grupo===grupoRincon&&carriles<3){
  const entrada=fin?.piezas===3,salida=inicio?.piezas===3
  if(entrada||salida){
   const guia=entrada?[...estaciones].reverse():estaciones
   const distancia=e=>entrada?largo-e.s:e.s
   const inicioRama=guia.findIndex(e=>distancia(e)>=(entrada?16:22))
   const a=guia[0],b=guia[inicioRama],w=a.borde*carriles/3
   const d=carriles===1?a.borde-w:w-a.borde
   const x=a.x+d*a.u,z=a.z+d*a.v
   // Ambas ramas acaban el borde interior en el mismo vértice.
   const [X,Z]=entrada?[-4306.3,-1888.7]:[-4305.8,-1868.6]
   const signo=carriles===1?-1:1
   const finX=X-signo*b.borde*b.u,finZ=Z-signo*b.borde*b.v
   for(const e of guia.slice(0,inicioRama+1)){
    const t=distancia(e)/distancia(b)
    const borde=mezcla(w,b.borde,t)
    e.bifurcacion={x:mezcla(x,finX,t),z:mezcla(z,finZ,t),borde,
     u:mezcla(a.u*w,b.u*b.borde,t)/borde,v:mezcla(a.v*w,b.v*b.borde,t)/borde,
     interior:e===b?0:signo}
   }
  }
 }
 const apoyos=[]
 for(const [i,mascara,interior] of pilares){
  const {x:u,z:v,elevado,uPilar,vPilar}=estaciones[i]
  for(const [bit,signo] of [[1,-1],[2,1]])if(mascara&bit){
   const d=interior&&signo<0?-interior:max(.65,(eje[i][3]??ancho)-.9)*signo
   const x=u+d*uPilar,z=v+d*vPilar
   // Mantiene libre la envolvente ferroviaria bajo el tablero de la Novena.
   if(grupo==='Avenida Carrera 11'&&distanciaRiel(x,z)<2.4)continue
   apoyos.push({x,z,u,v,elevado,tablero,estacion:i,seccion:grupo===grupoRincon?estaciones[i]:undefined})
  }
 }
 const caja=[Infinity,Infinity,-Infinity,-Infinity]
 for(let i=1;i<eje.length;i++){
  const [x,z,h]=eje[i-1],[X,Z,H]=eje[i]
  const dx=X-x,dz=Z-z,L=hypot(dx,dz)
  if(L<.002)continue
  const a=min(x,X),b=min(z,Z),c=max(x,X),d=max(z,Z)
  caja[0]=min(caja[0],a);caja[1]=min(caja[1],b);caja[2]=max(caja[2],c);caja[3]=max(caja[3],d)
  const A=estaciones[i-1].borde,B=estaciones[i].borde,margen=max(A,B)
  // Donde una oreja se monta sobre su tablero manda la losa del tablero.
  const tramo={x,z,h,H,dx,dz,L,A,B,bus,estaciones,i,cede:grupo==='Orejas'?6:0}
  const dorado=grupo==='Aeropuerto El Dorado'
  if(dorado&&x< -9831&&z>=2455&&Z<=2531&&Z>z)tramo.andénDorado=true
  if(dorado||grupo===grupoRincon)tramo.curva=[estaciones[i-1],estaciones[i]]
  for(let u=floor((a-margen)/celda);u<=floor((c+margen)/celda);u++){
   for(let v=floor((b-margen)/celda);v<=floor((d+margen)/celda);v++){
    const k=clave(u,v)
    if(!rejilla.has(k))rejilla.set(k,[])
    rejilla.get(k).push(tramo)
   }
  }
 }
 return {grupo,nombre,carriles,bus,sentido,estaciones,apoyos,caja}
})
export const apoyosViaducto=puentes.flatMap(p=>p.apoyos)
// Tramos en terraplén con muros: los autos a ras no pueden atravesarlos.
export const terraplenesViaducto=puentes.flatMap(({estaciones})=>estaciones.slice(1).flatMap((b,i)=>{
 const a=estaciones[i]
 if(!a.terraplen||!b.terraplen||max(a.elevado,b.elevado)<.7)return []
 return [{x:a.x,z:a.z,dx:b.x-a.x,dz:b.z-a.z,A:a.borde+.15,B:b.borde+.15,ha:a.elevado,hb:b.elevado}]
}))
export function cotaApoyoViaducto(apoyo,altura=terreno){
 const {x,z,u,v,elevado}=apoyo
 return {base:altura(x,z)+.04,cima:altura(u,v)+elevado+.186-.83}
}

function pendienteEstacion(e,k){
 const a=e[max(0,k-1)],b=e[min(e.length-1,k+1)]
 return (terreno(b.x,b.z)+b.elevado-terreno(a.x,a.z)-a.elevado)/(b.s-a.s||1)
}

// La cota del cuadro anterior identifica el tablero cuando coinciden dos
// trazas en planta. Desde la calle solo se entra por la parte baja de la rampa.
// trafico: un carro que ya va por puente. Donde se cruzan dos losas, la de
// TransMilenio queda de última para que el carro no brinque a ella.
function buscar(x,z,a,anterior,peatonal,plano,trafico){
 const lista=rejilla.get(clave(floor(x/celda),floor(z/celda)))
 if(!lista)return -1
 const ux=sin(a),uz=-cos(a),nuevo=!Number.isFinite(anterior)
 const elevado=!nuevo&&anterior>.28
 let mejor=Infinity,resultado=-1,tramo,t,suelo
 for(const s of lista){
  const dx=x-s.x,dz=z-s.z
  const avance=(dx*s.dx+dz*s.dz)/s.L
  let fraccion=limite(avance/s.L,0,1)
  if(s.curva){
   // En el retorno de T1 los autos circulan hasta 7 m fuera del eje.
   // Usar las mismas secciones transversales que la malla evita saltos
   // de altura entre dos segmentos en la cara interna de la curva.
   const [a,b]=s.curva
   const u=dx*a.v-dz*a.u,v=(dx-s.dx)*b.v-(dz-s.dz)*b.u
   if(u<-.001||v>.001)continue
   fraccion=limite(u/(u-v||1),0,1)
  }
  const rx=dx-s.dx*fraccion,rz=dz-s.dz*fraccion,distancia2=rx*rx+rz*rz
  const ancho=mezcla(s.A,s.B,fraccion)
  const haciaTerminal=s.andénDorado&&dz*s.dx>dx*s.dz
  // El andén conecta el tablero con la fachada. El sardinel separa la
  // rodadura; el límite peatonal sigue el vidrio inclinado de la T1.
  const límite=haciaTerminal&&elevado?(peatonal?ancho+4.1:ancho-1.82):ancho
  if(distancia2>(límite-.36)**2)continue
  const alineacion=abs((ux*s.dx+uz*s.dz)/s.L)
  if(!elevado&&alineacion<(nuevo?.54:.56))continue
  // Comparar con el nivel anterior ya en el punto de contacto. En una
  // ladera el desnivel en el eje y en un carril puede diferir varios metros.
  let altura=mezcla(s.h,s.H,fraccion)
  if(altura>0){
   suelo??=terreno(x,z)
   const base=mezcla(terreno(s.x,s.z),terreno(s.x+s.dx,s.z+s.dz),fraccion)
   altura=max(0,altura+(s.bus?1:suave(altura/.65))*(base-suelo))
  }
  if(s.estaciones[s.i-1].peralte||s.estaciones[s.i].peralte){
   const p=mezcla(s.estaciones[s.i-1].peralte,s.estaciones[s.i].peralte,fraccion)
   altura+=p*(dz*s.dx-dx*s.dz)/s.L
  }
  if(elevado&&abs(altura-anterior)>.86||!nuevo&&!elevado&&altura>anterior+.30)continue
  const peso=s.cede+(trafico&&s.bus?100:0)+Math.sqrt(distancia2)+(1-alineacion)*.7+(!nuevo?abs(altura-anterior)*.3:0)
  if(peso>=mejor)continue
  mejor=peso;resultado=altura;tramo=s;t=fraccion
 }
 // Plano tangente de la misma losa para las cuatro ruedas. Suavizar la
 // pendiente en torno a cada junta sin consultar otra vía junto al borde.
 if(plano&&resultado>0){
  const {estaciones:e,i}=tramo
  const g=mezcla(pendienteEstacion(e,i-1),pendienteEstacion(e,i),t)
  const dx=mezcla(e[i-1].v,e[i].v,t),dz=-mezcla(e[i-1].u,e[i].u,t)
  const p=mezcla(e[i-1].peralte,e[i].peralte,t)
  const frente=ux*dx+uz*dz,lado=ux*dz-uz*dx
  plano.frente=g*frente-p*lado
  plano.lado=g*lado+p*frente
  plano.y=suelo+resultado
 }
 return resultado
}

export function offsetPuente(x,z,a,anterior=0,peatonal=false,plano){
 return max(0,buscar(x,z,a,anterior,peatonal,plano))
}
// Rasante de una calle marcada como puente. En la glorieta de TransMilenio de
// la NQS con Calle 6 la losa de los buses pasa por encima de la Carrera 30:
// sin esto los carros brincaban a ella al cruzar por debajo.
export function rasanteTrafico(x,z,a,plano){
 return max(0,buscar(x,z,a,NaN,false,plano,true))
}
// Losas a menos de r metros: que(alto, distancia al borde; negativa si el punto queda debajo).
export function losasCerca(x,z,r,que){
 const vistas=new Set()
 let suelo
 for(let i=floor((x-r)/celda);i<=floor((x+r)/celda);i++)for(let j=floor((z-r)/celda);j<=floor((z+r)/celda);j++){
  for(const s of rejilla.get(clave(i,j))??[]){
   if(vistas.has(s))continue
   vistas.add(s)
   const t=limite(((x-s.x)*s.dx+(z-s.z)*s.dz)/(s.L*s.L),0,1)
   const d=hypot(x-s.x-t*s.dx,z-s.z-t*s.dz)-mezcla(s.A,s.B,t)
   if(d>=r)continue
   let alto=mezcla(s.h,s.H,t)
   if(alto>0){
    suelo??=terreno(x,z)
    const base=mezcla(terreno(s.x,s.z),terreno(s.x+s.dx,s.z+s.dz),t)
    alto=max(0,alto+(s.bus?1:suave(alto/.65))*(base-suelo))
   }
   que(alto,d)
  }
 }
}

export function permitePuente(x,z,a,anterior=0,peatonal=false){
 return !(anterior>.28)||buscar(x,z,a,anterior,peatonal)>=0
}

function* levantar(T,datos,altura,material){
 const {grupo,nombre,carriles,estaciones:base,apoyos,sentido,bus}=datos
 const vertices=[],colores=[],indices=[]
 const color=new T.Color()
 const aspecto=aspectosZonas[grupo]
 const calzada=bus?0x4d4445:nombre.startsWith('Separador')?0x8d897f:aspecto?.ciclo&&nombre.startsWith('Ciclorruta')?aspecto.ciclo:0x484d51,concreto=0xa5a198,viga=0x706d65
 const surco=0x33393b,metal=aspecto?.baranda??0x788589,pintura=0xe1ded3,amarillo=0xd7bb60
 // En el 116 las pilas de la Autopista llevan zócalos pintados. En la
 // 92 y la 100 quedan en concreto. Se conserva el gálibo de cada tablero.
 const autopista116=grupo==='Avenida Calle 116'&&base[0].x> -1600&&base[0].x< -1100
 // Al sol, el concreto de los muros se ve blanco en una superficie tan ancha y plana: la berma va más oscura.
 const cicloCentral=autopista116&&nombre==='Ciclorruta central',berma=0x66655f
 const cruce80=grupo==='Avenida Calle 80'&&base[0].x< -2850
 const cruce68=cruce80&&base[0].x> -3250
 const puenteCarrera11=grupo==='Avenida Carrera 11'&&base.some(e=>e.x>600&&e.x<645&&e.z>-2110&&e.z<-1830)
 const dorado=grupo==='Aeropuerto El Dorado'
 const rincon=grupo===grupoRincon
 const detallado=aspecto?.detallado||grupo==='Orejas'||rincon||dorado||autopista116||cruce80||grupo==='NQS · Calle 92'||grupo==='Avenida Calle 100'||
   grupo==='Avenida Carrera 30'||grupo==='Avenida Carrera 68'||grupo==='Avenida Carrera 15'||puenteCarrera11
 const estaciones=base.map(e=>({...e,...e.bifurcacion,suelo:altura(e.x,e.z),ras:bus?0:1-suave(e.elevado/.65)}))
 function vertice([x,y,z]){
  vertices.push(x,y,z)
  colores.push(color.r,color.g,color.b)
 }
 function cara(a,b,c,d,tono){
  const i=vertices.length/3
  color.setHex(tono)
  vertice(a);vertice(b);vertice(c);vertice(d)
  indices.push(i,i+1,i+2,i,i+2,i+3)
 }
 function punto(e,l,h=0){
  const x=e.x+l*e.u,z=e.z+l*e.v
  const suelo=e.ras?mezcla(e.suelo,altura(x,z),e.ras):e.suelo
  return [x,suelo+e.elevado+l*e.peralte+.186+h,z]
 }
 function franja(a,b,desde,hasta,h,tono,desdeB=desde,hastaB=hasta){
  cara(punto(a,desde,h),punto(a,hasta,h),punto(b,hastaB,h),punto(b,desdeB,h),tono)
 }
 function larguero(a,b,signo,desde,hasta,h0,h1,tono){
  const A=(a.borde+desde)*signo,B=(a.borde+hasta)*signo,C=(b.borde+desde)*signo,D=(b.borde+hasta)*signo
  franja(a,b,A,B,h1,tono,C,D)
  cara(punto(a,A,h0),punto(a,A,h1),punto(b,C,h1),punto(b,C,h0),tono)
  cara(punto(b,D,h0),punto(b,D,h1),punto(a,B,h1),punto(a,B,h0),tono)
 }
 function caja(x,y,z,w,alto,l,tono){
  const a=[x-w,y,z-l],b=[x+w,y,z-l],c=[x+w,y,z+l],d=[x-w,y,z+l]
  const A=[a[0],y+alto,a[2]],B=[b[0],y+alto,b[2]],C=[c[0],y+alto,c[2]],D=[d[0],y+alto,d[2]]
  cara(A,D,C,B,tono);cara(a,A,B,b,tono);cara(b,B,C,c,tono);cara(c,C,D,d,tono);cara(d,D,A,a,tono)
 }
 function interpolar(a,b,t){
  return {x:mezcla(a.x,b.x,t),z:mezcla(a.z,b.z,t),u:mezcla(a.u,b.u,t),v:mezcla(a.v,b.v,t),
   peralte:mezcla(a.peralte,b.peralte,t),elevado:mezcla(a.elevado,b.elevado,t),suelo:mezcla(a.suelo,b.suelo,t),ras:mezcla(a.ras,b.ras,t),borde:mezcla(a.borde,b.borde,t)}
 }
 // La última celda de terreno corta el intercambio por la mitad.
 // Completar el suelo visual de los apoyos y las dos calzadas de la 68
 // más allá del borde jugable. Solo lo genera el tablero hacia el este.
 if(cruce68&&base[0].x<base.at(-1).x){
  const suelo=(x,z,h)=>[x,altura(x,z)+h,z]
  for(let x=-3168;x< -2944;x+=8)for(let z=352;z<1000;z+=8){
   cara(suelo(x,z,.015),suelo(x,z+8,.015),suelo(x+8,z+8,.015),suelo(x+8,z,.015),0x687747)
  }
  for(const inicio of [641.2,707.7]){
   for(let k=0;k<52;k++){
    const p=(i,l,h=.15)=>suelo(-2944-3*i,inicio+6.8*i+l,h)
    const franja=(a,b,h,c)=>cara(p(k,a,h),p(k,b,h),p(k+1,b,h),p(k+1,a,h),c)
    franja(-12.86,12.86,.15,calzada)
    for(const lado of [-1,1]){
     franja(12.86*lado,16.5*lado,.22,0x998f7e)
     franja(11.7*lado,11.97*lado,.17,pintura)
     if(k%2===0)franja(4.1*lado,4.36*lado,.17,pintura)
    }
   }
  }
 }
 for(let i=1;i<estaciones.length;i++){
  if(i%16===0)yield
  const a=estaciones[i-1],b=estaciones[i]
  franja(a,b,-a.borde,a.borde,0,calzada,-b.borde,b.borde)
  const fondoA=-min(.91,a.elevado+.2),fondoB=-min(.91,b.elevado+.2)
  const ladoA=a.borde+.15,ladoB=b.borde+.15
  cara(punto(a,-ladoA,fondoA),punto(b,-ladoB,fondoB),punto(b,ladoB,fondoB),punto(a,ladoA,fondoA),viga)
  // En un terraplén cerrado las vigas quedarían enterradas.
  if(detallado&&!(a.terraplen&&b.terraplen)&&min(a.elevado,b.elevado)>5.45){
   // Almas y patines inferiores. Transiciones continuas incluso en curva.
   const vigas=max(2,carriles+1)
   for(let j=0;j<vigas;j++){
    const q=(j/(vigas-1)-.5)*1.46,x=a.borde*q,X=b.borde*q
    const ala=(d,h,D,H,c)=>cara(punto(a,x+d,h),punto(a,x+D,H),punto(b,X+D,H),punto(b,X+d,h),c)
    ala(-.109,-.905,-.109,-1.24,0x595852)
    ala(.109,-1.24,.109,-.905,0x69655d)
    ala(-.236,-1.24,-.109,-1.24,0x85837c)
    ala(.109,-1.24,.236,-1.24,0x85837c)
    ala(-.236,-1.24,-.236,-1.35,0x87837a)
    ala(.236,-1.35,.236,-1.24,0x87837a)
    ala(-.236,-1.35,.236,-1.35,0x77746e)
   }
   if(floor(a.s/14)!==floor(b.s/14)){
    const c=interpolar(a,b,min(1,.29/(b.s-a.s)))
    const w=a.borde*.83
    cara(punto(a,-w,-.91),punto(a,w,-.91),punto(a,w,-1.33),punto(a,-w,-1.33),concreto)
    cara(punto(c,-w,-1.33),punto(c,w,-1.33),punto(c,w,-.91),punto(c,-w,-.91),concreto)
    cara(punto(a,-w,-1.33),punto(a,w,-1.33),punto(c,w,-1.33),punto(c,-w,-1.33),viga)
   }
  }
  if(a.terraplen!==b.terraplen){
   // Frente del estribo donde termina el terraplén y empieza el vano.
   const e=a.terraplen?a:b,f=-min(.91,e.elevado+.2),l=e.borde+.15
   const pie=q=>{const p=punto(e,q);p[1]=altura(p[0],p[2])-.12;return p}
   cara(punto(e,-l,f),punto(e,l,f),pie(l),pie(-l),concreto)
   cara(punto(e,-l-.2,f),punto(e,l+.2,f),punto(e,l+.2,f-.55),punto(e,-l-.2,f-.55),viga)
  }
  const anden=dorado&&a.x< -9829&&a.z>=2456&&a.z<2531
  // Andén de Salidas del ala norte, frente a las puertas 1 a 4: un sardinel bajo
  // en vez del muro, para poder bajarse del carro y entrar. El muro termina en un
  // cabezote a cada lado y el borde exterior conserva su baranda.
  const andenNorte=e=>dorado&&e.x> -9797&&e.x< -9639&&e.z>2434&&e.z<2470
  if(dorado&&a.borde>=11.5){
   // Isla central amarilla interrumpida por cebras frente a la terminal.
   const paso=anden&&(abs(a.z-2475)<2||abs(a.z-2512)<2)
   if(paso){
    for(let d=-11;d<10;d+=.95)franja(a,b,d,d+.47,.021,pintura)
   }else{
    franja(a,b,-.65,.65,.028,0xe6b534)
    franja(a,b,-.49,.49,.032,0xada79a)
   }
   if(i%2===0){
    for(const d of [-.45,.45]){
     const l=d*a.borde
     franja(a,interpolar(a,b,.52),l-.125,l+.125,-.934,0xfff4d2)
    }
   }
  }
  if(cicloCentral){
   // Bordes de concreto hasta los muros de las calzadas y línea amarilla, como en el sendero del separador.
   const A=min(1.18,a.borde-.08),B=min(1.18,b.borde-.08)
   franja(a,b,A,a.borde,.012,berma,B,b.borde);franja(a,b,-a.borde,-A,.012,berma,-b.borde,-B)
   // Al arrancar todavía no la tapan los muros: cerrar los costados hasta el pasto.
   if(min(a.elevado,b.elevado)<1.6)for(const signo of [-1,1]){
    const pie=(e,l)=>{const p=punto(e,l);p[1]=altura(p[0],p[2])-.12;return p}
    const u=a.borde*signo,v=b.borde*signo;cara(punto(a,u),punto(b,v),pie(b,v),pie(a,u),berma)
   }
   if(i%2)franja(a,b,-.046,.046,.012,0xdabb71)
  }
  for(const signo of [-1,1]){
   const u=a.borde*signo,v=b.borde*signo
   if(a.interior===signo||b.interior===signo)continue
   // Empalme con otro tablero de la troncal: sin baranda entre los dos.
   if((a.lados|b.lados)&(signo<0?1:2))continue
   cara(punto(a,u),punto(b,v),punto(b,ladoB*signo,fondoB),punto(a,ladoA*signo,fondoA),concreto)
   franja(a,b,u-signo*.38,u-signo*.28,.012,signo<0&&!sentido?amarillo:pintura,v-signo*.38,v-signo*.28)
   if(rincon){
    // Los estribos de las rampas se cierran hasta el terreno.
    if(max(a.elevado,b.elevado)<2.65){
     const pie=(e,l)=>{const p=punto(e,l);p[1]=altura(p[0],p[2])-.12;return p}
     const l=ladoA*signo,r=ladoB*signo
     cara(punto(a,l,fondoA),punto(b,r,fondoB),pie(b,r),pie(a,l),i%2?0x998d7d:0x948878)
    }else{
     larguero(a,b,signo,.095,.18,-1.11,-.35,0x844a36)
     larguero(a,b,signo,-.12,.23,-1.16,-1.09,0x5b3930)
    }
   }else if(a.terraplen&&b.terraplen){
    // Acceso en terraplén: muro de tierra armada desde la viga hasta el
    // terreno, en paneles de un tono por tramo (rasante_tableros.mjs).
    const pie=(e,l)=>{const p=punto(e,l);p[1]=altura(p[0],p[2])-.12;return p}
    const l=ladoA*signo,r=ladoB*signo
    if(max(a.elevado,b.elevado)>.7)cara(punto(a,l,fondoA),punto(b,r,fondoB),pie(b,r),pie(a,l),floor(a.s/6)%2?0xa39e93:0x9a958a)
   }
   if(min(a.elevado,b.elevado)<.28||!rincon&&(a.ramal||b.ramal))continue
   if(anden&&signo>0){
    larguero(a,b,signo,-1.8,.08,0,.135,0xb9b4a8)
    larguero(a,b,signo,-1.82,-1.63,0,.145,0xf3bc23)
    franja(a,b,u-1.27,u-1.01,.145,0xc3872a,v-1.27,v-1.01)
    continue
   }
   if(signo>0&&andenNorte(a)&&andenNorte(b)){
    larguero(a,b,signo,-.5,.08,0,.135,0xb9b4a8)
    larguero(a,b,signo,-.52,-.34,0,.145,0xf3bc23)
    continue
   }
   if(signo>0&&andenNorte(a)!==andenNorte(b)){
    const e=andenNorte(a)?b:a,l=(e.borde-.04)*signo
    cara(punto(e,l-.19,0),punto(e,l+.19,0),punto(e,l+.19,.97),punto(e,l-.19,.97),0xe4af29)
   }
   if(dorado)larguero(a,b,signo,-.24,.16,.476,.57,0xe4af29)
   larguero(a,b,signo,-.23,.15,0,.48,concreto)
   larguero(a,b,signo,-.075,.012,.89,.965,metal)
   if(detallado){
    larguero(a,b,signo,-.09,.002,.637,.696,metal)
    if(floor(a.s/9)!==floor(b.s/9)){
     const [x,y,z]=punto(a,u-signo*.242,.29)
     caja(x,y,z,.072,.112,.063,signo<0?0xf1b647:0xefede4)
    }
   }
   if(i%2===0){
    const [x,y,z]=punto(a,u-signo*.034,.47)
    caja(x,y,z,.055,.435,.055,metal)
   }
  }
  const distancia=b.s-a.s
  for(let inicio=floor(a.s/7)*7;inicio<b.s;inicio+=7){
   const t0=max(0,(inicio-a.s)/distancia),t1=min(1,(inicio+3.1-a.s)/distancia)
   if(t1<=t0)continue
   const desde=interpolar(a,b,t0),hasta=interpolar(a,b,t1)
   const cantidad=dorado?(a.borde<7?2:a.borde<11.5?4:6):carriles
   for(let carril=1;carril<cantidad;carril++){
    if(dorado&&cantidad===6&&carril===3)continue
    const q=2*carril/cantidad-1,x=desde.borde*q,X=hasta.borde*q
    franja(desde,hasta,x-.045,x+.045,.014,pintura,X-.045,X+.045)
   }
  }
  if(bus){
   if(floor(a.s/23)!==floor(b.s/23))franja(a,interpolar(a,b,.037),-a.borde,a.borde,.015,surco)
  }else if(floor(a.s/23)!==floor(b.s/23)){
   const avance=(floor(b.s/23)*23-a.s)/distancia
   const desde=interpolar(a,b,max(0,avance-.24/distancia)),hasta=interpolar(a,b,avance)
   franja(desde,hasta,-desde.borde,desde.borde,.015,surco,-hasta.borde,hasta.borde)
  }
 }
 // El puente de la Carrera 11 sobre la Novena es extradosado: los dos
 // pilonos bajos quedan en la mediana y sus tirantes se anclan al tablero.
 // Se dibuja uno por calzada, en el punto de cruce de la Av. 9.
 if(puenteCarrera11){
  const cruce=estaciones.reduce((mejor,e)=>abs(e.z+1865)<abs(mejor.z+1865)?e:mejor,estaciones[0])
  if(abs(cruce.z+1865)<4){
  const otro=puentes.filter(p=>p!==datos&&p.grupo==='Avenida Carrera 11')
   .flatMap(p=>p.estaciones).reduce((mejor,e)=>abs(e.z-cruce.z)<abs(mejor.z-cruce.z)?e:mejor,estaciones[0])
  const adentro=[-1,1].reduce((mejor,lado)=>{
   const [x,,z]=punto(cruce,lado*(cruce.borde+.16),.14)
   return hypot(x-otro.x,z-otro.z)<mejor.distancia?{lado,distancia:hypot(x-otro.x,z-otro.z)}:mejor
  },{lado:-1,distancia:Infinity}).lado
  const lateral=adentro*(cruce.borde+.35)
  const torreH=9.5,anchoBase=3,anchoCima=1.9,anchoTransversal=.68
  const local=(e,ds,dl,h)=>[
   e.x+e.v*ds+e.u*(lateral+dl),
   e.suelo+e.elevado+.186+h,
   e.z-e.u*ds+e.v*(lateral+dl)
  ]
  const anchos=[anchoBase/2,anchoCima/2],medios=[.34,.29]
  const esquinas=anchos.map((largo,i)=>[
   local(cruce,-largo,-medios[i],.04),local(cruce,largo,-medios[i],.04),
   local(cruce,largo,medios[i],.04),local(cruce,-largo,medios[i],.04)
  ])
  const coronacion=anchos.map((largo,i)=>[
   local(cruce,-largo,-medios[i],torreH),local(cruce,largo,-medios[i],torreH),
   local(cruce,largo,medios[i],torreH),local(cruce,-largo,medios[i],torreH)
  ])
  const [baseP,topP]=esquinas,[baseT,topT]=coronacion
  cara(baseP[0],baseP[1],baseT[1],baseT[0],concreto)
  cara(baseP[1],baseP[2],baseT[2],baseT[1],0xb2afa6)
  cara(baseP[2],baseP[3],baseT[3],baseT[2],0x99968e)
  cara(baseP[3],baseP[0],baseT[0],baseT[3],0xa5a198)
  cara(topT[0],topT[1],topT[2],topT[3],0x8c8980)
  // Acanaladuras estrechas sobre los dos frentes longitudinales.
  for(const lado of [-1,1])for(const ds of [-.66,-.22,.22,.66]){
   const t=ds/(anchoBase/2),dt=.025
   const A=local(cruce,ds-dt,lado*medios[0],.18),B=local(cruce,ds+dt,lado*medios[0],.18)
   const C=local(cruce,t*(anchoCima/2)+dt,lado*medios[1],torreH-.1)
   const D=local(cruce,t*(anchoCima/2)-dt,lado*medios[1],torreH-.1)
   cara(A,B,C,D,0x85827a)
  }
  // Seis tirantes en cada extremo longitudinal, anclados a distintas cotas.
  for(const lado of [-1,1])for(let i=0;i<6;i++){
   const d=7+i*5.2,alturaTirante=torreH-.75-i*.76
   const ancla=estaciones.reduce((mejor,e)=>abs(e.s-(cruce.s+lado*d))<abs(mejor.s-(cruce.s+lado*d))?e:mejor,cruce)
   const [tx,ty,tz]=local(cruce,lado*.52,0,alturaTirante)
   const [ax,ay,az]=punto(ancla,lateral,.13)
   cara([tx-.025,ty,tz],[tx+.025,ty,tz],[ax+.025,ay,az],[ax-.025,ay,az],0x777a77)
  }
  }
 }
 for(const [i,apoyo] of apoyos.entries()){
  if(i%32===0)yield
  const {x,z}=apoyo,{base,cima}=cotaApoyoViaducto(apoyo,altura)
  if(cima-base<1.35)continue
  if(autopista116){
   const pie=min(1.22,(cima-base)*.38)
   caja(x,base,z,.61,pie,.72,0x517451)
   caja(x,base+pie,z,.61,cima-base-pie,.72,0xd3ad45)
  }else caja(x,base,z,.61,cima-base,.72,concreto)
  if(rincon){
   // Capitel ensanchado transversal al eje, sin invadir la calzada inferior.
   const e=apoyo.seccion
   const p=(s,l,w,y)=>[x+e.u*s*w-e.v*l*.78,y,z+e.v*s*w+e.u*l*.78]
   const w=min(e.borde-.6,3.8),y=cima-1.82
   for(const s of [-1,1]){
    cara(p(-1,s,.63,y),p(1,s,.63,y),p(1,s,w,cima),p(-1,s,w,cima),concreto)
    cara(p(s,-1,.63,y),p(s,1,.63,y),p(s,1,w,cima),p(s,-1,w,cima),viga)
   }
  }
  if(detallado){
   caja(x,cima-.59,z,.79,.31,.83,0x89867c)
   caja(x,cima+.11,z,.58,.13,.54,0x484946)
  }
  caja(x,cima-.28,z,.91,.39,.92,viga)
 }
 yield
 const geo=yield* geometriaVial(T,vertices,colores,indices)
 const m=new T.Mesh(geo,material)
 m.name=grupo+' · '+nombre
 m.receiveShadow=true;m.castShadow=true
 m.matrixAutoUpdate=false
 return m
}

export function viaductos(T,scene,altura){
 const conjunto=new T.Group(),material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 // La losa a ras coincide con la calzada donde empalma: gana la losa, sin parpadeo.
 material.polygonOffset=true;material.polygonOffsetFactor=-1;material.polygonOffsetUnits=-2
 conjunto.name='Viaductos viales';scene.add(conjunto)
 return {...cargaVial(conjunto,puentes,altura,q=>levantar(T,q,altura,material),444,27),material}
}
