// Física y puntaje del tejo, sin gráficos: un gesto entra y sale el tiro completo, siempre igual para el mismo gesto.
// Ejes en metros: x hacia la derecha, y hacia arriba, z desde la línea hacia el blanco. El bocín queda en x=0, z=17,5.
// Medidas: reglamento de Intercolegiados (largo de 19,5 m) y enColombia (caja, bocín, tejo y mecha).
const {sin,cos,tan,hypot,sqrt,max,min,abs,PI,floor}=Math
export const BLANCO=17.5,CAJA=.5,FRENTE=.05,ATRAS=.35,TABLERO=1.5,FONDO=20.3
// El tablero es redondo arriba: su borde a x metros del centro.
export const tope=x=>TABLERO-.5+Math.sqrt(Math.max(0,.25-x*x))
export const BOCIN={dentro:.055,fuera:.075},TEJO={base:.045,arriba:.0275,alto:.04}
export const PUNTOS={mecha:3,embocinada:6,moñona:9},TIROS=10
const PENDIENTE=(ATRAS-FRENTE)/(2*CAJA),LARGO=hypot(1,PENDIENTE),N=[0,1/LARGO,-PENDIENTE/LARGO]
export const PASO=1/240,GRAVEDAD=9.8
const ANGULO=33*PI/180,SALIDA=[.24,1.12,.45]
// Cuatro mechas repartidas sobre el aro. El reglamento no fija cuántas son.
export const MECHAS=[.25,.75,1.25,1.75].map(k=>({x:.066*cos(k*PI),b:.066*sin(k*PI),giro:k*PI}))
// Soltar a destiempo corre el tejo a lo largo: 3 m por cada segundo de error. El pulso, a los lados y a lo largo.
export const ERROR={tiempo:3,pulso:.054}
// Altura de la greda a z metros de la línea.
export const greda=z=>FRENTE+(z-BLANCO+CAJA)*PENDIENTE
export function azar(s){
 s=s>>>0
 return ()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}
}
const normal=r=>sqrt(-2*Math.log(max(1e-9,r())))*cos(2*PI*r())
// Del punto en planta al plano inclinado de la greda: b es la distancia al bocín por la pendiente.
export const enGreda=(x,z)=>[x,(z-BLANCO)*LARGO]

// gesto: {x,z} a dónde se apunta, medido desde el bocín; tiempo: segundos antes (-) o después (+) del punto justo;
// pulso: 1 firme, más si se demoró; semilla. mechas: cuáles siguen puestas.
// Devuelve el recorrido (x,y,z por paso), lo que fue tocando y la jugada.
export function lanzar({x=0,z=0,tiempo=0,pulso=1,semilla=1},mechas=[true,true,true,true]){
 const r=azar(semilla),tx=x+normal(r)*ERROR.pulso*pulso+tiempo*.35,tz=BLANCO+z+tiempo*ERROR.tiempo+normal(r)*ERROR.pulso*pulso
 const [x0,y0,z0]=SALIDA,D=tz-z0,ty=(tz<BLANCO-CAJA?0:greda(min(tz,BLANCO+CAJA)))+TEJO.alto/2
 const vh=D*sqrt(GRAVEDAD/(2*(D*tan(ANGULO)-(ty-y0)))),t=D/vh
 const v=[(tx-x0)/t,vh*tan(ANGULO),vh],q=[x0,y0,z0],medio=TEJO.alto/2
 const recorrido=[x0,y0,z0],eventos=[],vivas=mechas.slice()
 let golpes=0,invalido=null,explotadas=0,embocinada=false,quieto=false,primero=null
 for(let i=1;i<240*6&&!quieto;i++){
  v[1]-=GRAVEDAD*PASO
  for(let k=0;k<3;k++)q[k]+=v[k]*PASO
  const paso=i,sobre=abs(q[0])<=CAJA&&q[2]>=BLANCO-CAJA
  if(q[2]>=BLANCO+CAJA-medio&&v[2]>0&&abs(q[0])<=CAJA&&q[1]<tope(q[0])){
   // Tablero: devuelve el tejo sin fuerza y anula el tiro.
   q[2]=BLANCO+CAJA-medio;v[2]*=-.16;v[0]*=.4;v[1]*=.4
   invalido??='tablero';eventos.push({paso,tipo:'tablero',x:q[0],y:q[1],z:q[2]})
  }else if(sobre&&q[1]-medio<=greda(q[2])){
   q[1]=greda(q[2])+medio
   const [a,b]=enGreda(q[0],q[2]),d=hypot(a,b),hueco=d<.047,aro=!hueco&&d<BOCIN.fuera+.03
   const tipo=hueco?'hueco':aro?'aro':'greda'
   primero??=tipo;golpes++
   eventos.push({paso,tipo,x:q[0],y:q[1],z:q[2]})
   if(hueco||aro)for(let k=0;k<4;k++){
    if(!vivas[k]||hypot(a-MECHAS[k].x,b-MECHAS[k].b)>TEJO.base+(hueco?-.007:.018))continue
    vivas[k]=false
    // Un rebote desde la greda o el tablero no la hace válida; uno desde el aro, sí.
    if(!invalido&&primero!=='greda')explotadas++
    eventos.push({paso,tipo:'mecha',cual:k,x:q[0],y:q[1],z:q[2]})
   }
   if(hueco){
    embocinada=!invalido&&golpes===1
    q[0]*=.35;q[2]=BLANCO+(q[2]-BLANCO)*.35;q[1]=greda(q[2])-.022;quieto=true
   }else if(aro&&golpes<4){
    const c=v[1]*N[1]+v[2]*N[2]
    for(let k=0;k<3;k++)v[k]=(v[k]-1.24*c*N[k])*.34
    v[0]+=a*7;v[1]+=.35
   }else{
    // En la greda se clava y resbala unos centímetros. El aro lo frena.
    const largo=aro?0:min(.09,hypot(v[0],v[2])*(.0028+.0022*r())),h=hypot(v[0],v[2])||1,ux=v[0]/h,uz=v[2]/h
    for(let s=0;s<largo;s+=.004){
     const X=q[0]+ux*.004,Z=q[2]+uz*.004,[A,B]=enGreda(X,Z)
     if(hypot(A,B)<BOCIN.fuera+.04||Z>BLANCO+CAJA-.05||abs(X)>CAJA-.04)break
     q[0]=X;q[2]=Z;q[1]=greda(Z)+medio
     recorrido.push(...q);i++
    }
    q[1]-=.012;quieto=true
   }
  }else if(q[2]>FONDO&&v[2]>0){
   q[2]=FONDO;v[2]*=-.2;v[0]*=.5
   invalido??='afuera';eventos.push({paso,tipo:'pared',x:q[0],y:q[1],z:q[2]})
  }else if(q[1]<=medio&&!sobre){
   q[1]=medio;invalido??='afuera';golpes++
   eventos.push({paso,tipo:'piso',x:q[0],y:q[1],z:q[2]})
   if(q[2]>BLANCO-CAJA-.06&&q[2]<BLANCO-CAJA+.05){q[2]=BLANCO-CAJA-.06;quieto=true}
   v[1]=-v[1]*.22;v[0]*=.55;v[2]*=.55
   if(golpes>4||abs(v[1])<.25)quieto=true
  }
  recorrido.push(...q)
 }
 const [a,b]=enGreda(q[0],q[2]),enCaja=abs(q[0])<=CAJA&&q[2]>=BLANCO-CAJA
 const jugada=embocinada&&explotadas?'moñona':embocinada?'embocinada':explotadas?'mecha':null
 return {recorrido:new Float32Array(recorrido),pasos:recorrido.length/3,eventos,mechas:vivas,jugada,puntos:PUNTOS[jugada]??0,
  invalido:jugada?null:invalido,
  // Del borde del tejo al borde interno del bocín. null: no quedó en la greda y no opta por la mano.
  distancia:invalido||!enCaja?null:max(0,hypot(a,b)-BOCIN.dentro-TEJO.base)}
}
// Posición en el instante t (segundos) sin crear objetos.
export function en(tiro,t,o){
 const f=max(0,min(tiro.pasos-1.001,t/PASO)),i=floor(f)*3,k=f-floor(f),R=tiro.recorrido
 for(let j=0;j<3;j++)o[j]=R[i+j]+(R[i+j+3]-R[i+j])*k
 return o
}

// El brazo: va atrás, vuelve y sube. Se suelta al pasar por JUSTO. Si no se suelta, sigue columpiándose y el pulso empeora.
export const VAIVEN=1.5,JUSTO=1.02,ANTES=.24,DESPUES=.24
const suave=k=>k*k*(3-2*k)
// Ángulo del brazo en radianes: positivo atrás, negativo adelante.
export function brazoEn(t){
 const f=t%VAIVEN
 if(f<.58)return .95*suave(f/.58)
 if(f<1.14)return .95-2.25*suave((f-.58)/.56)
 return -1.3*(1-suave((f-1.14)/(VAIVEN-1.14)))
}
// Segundos entre soltar y el punto justo, o null si el brazo no iba para adelante: ahí no se lanza.
export function destiempo(t){
 const e=t%VAIVEN-JUSTO
 return e<-ANTES||e>DESPUES?null:e
}
export const temblor=t=>1+.35*floor(t/VAIVEN)

// --- Partido contra un rival -------------------------------------------------------
// El rival lanza con el mismo modelo que el jugador: apunta con error de mano y suelta a destiempo. Sin trampas.
// premio: lo que regala la primera victoria. Quien cobra apuesta la dobla.
export const RIVALES=[
 {id:'marlen',nombre:'Doña Marlén',modelo:'mujer68',nivel:'Fácil',apuesta:0,premio:5000,sesgo:.03,tiempo:.105,mano:.10},
 {id:'wilson',nombre:'Wilson',modelo:'hombre12',nivel:'Medio',apuesta:5000,sesgo:.01,tiempo:.06,mano:.055},
 {id:'alvaro',nombre:'Don Álvaro',modelo:'hombre03',nivel:'Difícil',apuesta:20000,sesgo:0,tiempo:.034,mano:.027}
]
export const METAS=[9,27]
export function gestoRival({sesgo,tiempo,mano},semilla){
 const r=azar(semilla^0x5bd1e995),c=(v,a)=>max(-a,min(a,v))
 return {x:c(normal(r)*mano,.42),z:c(normal(r)*mano,.42),tiempo:c(sesgo+normal(r)*tiempo,.22),pulso:1,semilla}
}
// Quien va primero es 0 (jugador) o 1 (rival). Cada mano: un tiro cada uno, con las mismas cuatro mechas.
export const nuevoPartido=(meta,empieza=0)=>({meta,puntos:[0,0],turno:empieza,mano:1,tiros:[null,null],ganador:null})
// Anota el tiro de quien tiene el turno. punto: quién se lleva la mano cuando nadie hizo jugada.
export function anotar(P,{puntos,distancia,jugada}){
 const q=P.turno,otro=P.tiros[1-q];P.tiros[q]={puntos,distancia,jugada};P.puntos[q]+=puntos
 if(!otro){P.turno=1-q;return {quien:q,cerrada:false,punto:null}}
 const d=P.tiros.map(t=>t.distancia??Infinity);let punto=null
 if(!P.tiros[0].puntos&&!P.tiros[1].puntos&&d[0]!==d[1]){punto=d[0]<d[1]?0:1;P.puntos[punto]++}
 // Empieza la siguiente quien ganó esta; si quedó pareja, quien iba de segundo.
 const a=P.tiros[0].puntos,b=P.tiros[1].puntos
 P.turno=punto??(a>b?0:b>a?1:q);P.tiros=[null,null];P.mano++
 // El partido se decide con la mano completa: los dos lanzan lo mismo.
 if(max(...P.puntos)>=P.meta&&P.puntos[0]!==P.puntos[1])P.ganador=P.puntos[0]>P.puntos[1]?0:1
 return {quien:q,cerrada:true,punto}
}

// --- La serie del ranking ------------------------------------------------------------
// Diez tiros solo, con las mismas mechas para todos: se reponen las cuatro cuando queda una. La usan el juego y servidor-tejo/.
export const reponerEnSerie=mechas=>mechas.filter(Boolean).length<2?[true,true,true,true]:mechas
// tiros: [x,z,tiempo,pulso] de cada lanzamiento. Devuelve los puntos, o null si alguno no pudo salir de una mano.
export function contarSerie(tiros,semilla){
 if(!Array.isArray(tiros)||tiros.length!==TIROS)return null
 let mechas=[true,true,true,true],puntos=0
 for(let i=0;i<TIROS;i++){
  const t=tiros[i];if(!Array.isArray(t)||t.length!==4||!t.every(Number.isFinite))return null
  const [x,z,tiempo,pulso]=t,vaivenes=(pulso-1)/.35
  if(abs(x)>.9||abs(z)>.9||tiempo<-ANTES||tiempo>DESPUES||vaivenes<-1e-6||vaivenes>1e3||abs(vaivenes-Math.round(vaivenes))>1e-6)return null
  const r=lanzar({x,z,tiempo,pulso,semilla:semilla+i+1},mechas)
  puntos+=r.puntos;mechas=reponerEnSerie(r.mechas)
 }
 return puntos
}
