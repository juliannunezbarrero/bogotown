// Coches del tren de la Línea 1, hechos en código: caja y techo rojos, frente con la banda roja en Y sobre negro, ventanas con
// marco negro fino, cuatro puertas dobles por lado (crema por fuera, blancas por dentro), salón blanco con sillas rojas y azules
// y pasamanos plateados, y la cabina abierta al salón con el pupitre de mando bajo una tapa con bisagra (los trenes andan sin
// conductor; el mando manual es excepcional). Ejes del coche: x adelante, y arriba desde el riel, z a la derecha.
import {Batch} from './render.js'
import * as motor from './render.js'
import {LARGO_COCHE,ANCHO,ALTO,PISO,PUERTAS,VANO} from './metroLinea.js'
const {cos,sin,PI,max}=Math
// El techo es rojo, como la caja (techoGris conserva el nombre), un poco más oscuro porque recibe el sol de lleno y así se ve
// igual a los costados; los equipos encima van en negro.
const rojo='#d81f26',rojoOscuro='#8f1520',negro='#1d2023',vidrio='#26343a',blanco='#eeeae0',dorado='#d4a542',gris='#6a7073',
 techoGris='#b3161d',salon='#dfe1de',pisoSalon='#7b7f80',banca='#2a5fa8',asientoRojo='#e1242a',asientoAzul='#1f63b5',forroCabina='#d4d6d4',barraColor='#c3c7cb',puertaColor='#dcc46a',faro='#fff6d8',ambar='#ffb43a'
const L=LARGO_COCHE/2,W=ANCHO/2,ALTO_PUERTA=PISO+2
// Pantallas: centro en x y lado (z). Son 1,2 m por 0,35 m y cuelgan de la cornisa del techo mirando hacia abajo, al pasillo:
// el borde de abajo junto a la pared y el de arriba hacia adentro. esquinasPantalla da sus cuatro esquinas en el orden de lectura
// desde adentro (abajo a la izquierda, abajo a la derecha, arriba a la derecha, arriba a la izquierda), agrandadas 'borde' y
// corridas 'atras' detrás de la cara (hacia arriba y hacia la pared).
export const PANTALLAS=[[-5.4,-1],[0,-1],[5.4,-1],[-5.4,1],[0,1],[5.4,1]]
export function esquinasPantalla(x,m,borde=0,atras=0){
 const a=.6+borde,y0=3.12-borde*.7+atras,y1=3.44+borde*.7+atras,z0=m*(W-.1+borde*.5+atras),z1=m*(W-.42-borde*.5+atras)
 const der=-m  // mirando hacia la pared m, la derecha queda hacia -m·x
 return [[x-der*a,y0,z0],[x+der*a,y0,z0],[x+der*a,y1,z1],[x-der*a,y1,z1]]
}
// Perfil de la caja (z, y) del lado derecho, de abajo hacia arriba.
const perfil=[[W,.78],[W,3.3],[W-.22,3.72],[W-.85,ALTO],[0,ALTO]]
// El salón y la cabina por dentro van en 'salonMetro': alumbrados por las luces del techo, casi sin depender del sol ni de las
// sombras que corren por el interior con el tren en marcha (armar() crea el material). Se reconocen por el color.
const luzTecho='#fffdf8'
const INTERIOR=new Set([salon,pisoSalon,asientoRojo,asientoAzul,forroCabina,barraColor,luzTecho,'#f2f2ef','#8c9196','#5f6364',
 '#eeefed','#e6e7e4','#c9cbc8','#8e9398','#5c6166','#1f4f7a','#20262a','#d9342b','#3fbf5a'])
let salonListo=false
const f=(b,c,pts)=>b.face(salonListo&&INTERIOR.has(c)?'salonMetro':'solid',pts,c)
function caja(b,c,x0,x1,y0,y1,z0,z1){
 const p=(x,y,z)=>[x,y,z]
 f(b,c,[p(x0,y1,z0),p(x1,y1,z0),p(x1,y1,z1),p(x0,y1,z1)]);f(b,c,[p(x0,y0,z1),p(x1,y0,z1),p(x1,y0,z0),p(x0,y0,z0)])
 f(b,c,[p(x0,y0,z0),p(x1,y0,z0),p(x1,y1,z0),p(x0,y1,z0)]);f(b,c,[p(x1,y0,z1),p(x0,y0,z1),p(x0,y1,z1),p(x1,y1,z1)])
 f(b,c,[p(x1,y0,z0),p(x1,y0,z1),p(x1,y1,z1),p(x1,y1,z0)]);f(b,c,[p(x0,y0,z1),p(x0,y0,z0),p(x0,y1,z0),p(x0,y1,z1)])
}
// Tubo redondo (pasamanos) entre dos puntos alineados con un eje (x, y o z): ocho caras.
function tubo(b,c,p0,p1,r){
 const eje=p0[0]!==p1[0]?0:p0[1]!==p1[1]?1:2,[i,j]=[[1,2],[0,2],[0,1]][eje]
 const pt=(p,g)=>{const q=[...p];q[i]+=r*cos(g);q[j]+=r*sin(g);return q}
 for(let i=0;i<8;i++){const g0=i*PI/4,g1=(i+1)*PI/4;f(b,c,[pt(p0,g0),pt(p0,g1),pt(p1,g1),pt(p1,g0)])}
}
// Ventana de costado: vidrio claro (se ve el salón) con un marco negro fino alrededor.
const MARCO=.05,vidrioClaro='#5a6e7c'
function ventana(b,m,a,d,y0,y1,z){
 const q=(a,d,y0,y1,zz)=>[[a,y0,zz],[d,y0,zz],[d,y1,zz],[a,y1,zz]]
 for(const r of [[a,d,y0,y0+MARCO],[a,d,y1-MARCO,y1],[a,a+MARCO,y0,y1],[d-MARCO,d,y0,y1]])f(b,negro,q(...r,z+m*.002))
 b.face(VIDRIO(),q(a+MARCO,d-MARCO,y0+MARCO,y1-MARCO,z),vidrioClaro)
}
// Un costado (lado m) entre x0 y x1, con los vanos de las puertas abiertos.
function costado(b,m,x0,x1,n){
 const z=m*W,cortes=[x0]
 for(const d of PUERTAS)if(d-VANO>x0&&d+VANO<x1)cortes.push(d-VANO,d+VANO)
 cortes.push(x1)
 const banda=(a,d,y0,y1,c,zz=z)=>f(b,c,[[a,y0,zz],[d,y0,zz],[d,y1,zz],[a,y1,zz]])
 for(let k=0;k+1<cortes.length;k++){
  const a=cortes[k],d=cortes[k+1],puerta=k%2===1
  banda(a,d,.78,.98,blanco);banda(a,d,.98,1.06,dorado)
  // De lejos (n 0) no van las hojas: la puerta se pinta cerrada sobre el costado.
  if(puerta&&!n)banda(a,d,1.06,ALTO_PUERTA,puertaColor)
  if(puerta){banda(a,d,ALTO_PUERTA+.1,3.3,rojo);banda(a,d,ALTO_PUERTA,ALTO_PUERTA+.1,negro);if(n){banda(a,d,ALTO_PUERTA,3.45,salon,z-m*.07);for(const x of [a,d])f(b,salon,[[x,PISO,z],[x,PISO,z-m*.07],[x,ALTO_PUERTA,z-m*.07],[x,ALTO_PUERTA,z]]);f(b,salon,[[a,ALTO_PUERTA,z],[d,ALTO_PUERTA,z],[d,ALTO_PUERTA,z-m*.07],[a,ALTO_PUERTA,z-m*.07]])}continue}
  banda(a,d,1.06,1.75,rojo);banda(a,d,2.95,3.3,rojo)
  // Ventanas sueltas con parantes rojos, como en el tren real.
  const nv=Math.max(1,Math.round((d-a)/1.9)),pv=(d-a)/nv
  for(let v=0;v<nv;v++){const e0=a+v*pv,e1=e0+pv,p=Math.min(.22,pv*.12);banda(e0,e0+p,1.75,2.95,rojo);banda(e1-p,e1,1.75,2.95,rojo);ventana(b,m,e0+p,e1-p,1.75,2.95,z)
   // Por dentro los parantes son blancos, como el resto del forro.
   if(n){banda(e0,e0+p,1.75,2.95,salon,z-m*.07);banda(e1-p,e1,1.75,2.95,salon,z-m*.07)
    // Derrame de la ventana: cierra el espesor de la pared para que por dentro no se vea el rojo de afuera.
    for(const x of [e0+p,e1-p])f(b,salon,[[x,1.75,z],[x,1.75,z-m*.07],[x,2.95,z-m*.07],[x,2.95,z]])
    for(const y of [1.75,2.95])f(b,salon,[[e0+p,y,z],[e1-p,y,z],[e1-p,y,z-m*.07],[e0+p,y,z-m*.07]])}}
  // Forro del salón por dentro: claro, con la banda de ventanas.
  if(n){banda(a,d,PISO,1.75,salon,z-m*.07);banda(a,d,2.95,3.45,salon,z-m*.07)}
 }
 // Remate redondeado del techo.
 for(let i=1;i<perfil.length-1;i++){
  const [z0,y0]=perfil[i],[z1,y1]=perfil[i+1]
  f(b,i===1?rojo:techoGris,[[x0,y0,m*z0],[x1,y0,m*z0],[x1,y1,m*z1],[x0,y1,m*z1]])
 }
}
// Hojas de las puertas de un lado: `h` -1 la hoja de atrás, 1 la de adelante. Se mueven a lo largo de x al abrir.
export function dibujarHojas(b,m,h){
 // Cada hoja tiene dos caras con la misma forma: crema por fuera y blanca por dentro, con el hueco de la ventana (se ve a
 // través) y el burlete negro donde se juntan las dos hojas.
 const z=m*(W+.012),zi=m*(W-.05),wy0=1.55,wy1=ALTO_PUERTA-.2
 for(const d of PUERTAS){
  const a=h<0?d-VANO:d,e=h<0?d:d+VANO,va=a+.14,ve=e-.14
  for(const [zz,c,o] of [[z,puertaColor,1],[zi,'#f2f2ef',-1]]){
   const q=(x0,x1,y0,y1)=>f(b,c,[[x0,y0,zz],[x1,y0,zz],[x1,y1,zz],[x0,y1,zz]])
   q(a,e,PISO,wy0);q(a,e,wy1,ALTO_PUERTA);q(a,va,wy0,wy1);q(ve,e,wy0,wy1)
   const zb=zz+o*m*.008
   f(b,negro,[[h<0?e-.05:a,PISO,zb],[h<0?e:a+.05,PISO,zb],[h<0?e:a+.05,ALTO_PUERTA,zb],[h<0?e-.05:a,ALTO_PUERTA,zb]])
  }
  ventana(b,m,va,ve,wy0,wy1,z+m*.006)
  // Canto de la hoja alrededor de la ventana, para que no se vea hueca.
  for(const x of [va,ve])f(b,'#f2f2ef',[[x,wy0,z],[x,wy0,zi],[x,wy1,zi],[x,wy1,z]])
  for(const y of [wy0,wy1])f(b,'#f2f2ef',[[va,y,z],[ve,y,z],[ve,y,zi],[va,y,zi]])
 }
}
// Caja del coche. `cabina`: true si lleva la cabina en la punta de +x.
export function dibujarCoche(b,cabina,n=2){
 const x1=cabina?L-1.1:L,x0=-L
 for(const m of [-1,1])costado(b,m,x0,x1,n)
 // Bajo el piso: faldón, bogies y ruedas.
 caja(b,gris,x0+.3,x1-.3,.5,.78,-W+.08,W-.08)
 for(const c of [-L+3.4,L-3.4])if(c<x1){caja(b,negro,c-1.4,c+1.4,.2,.62,-1.2,1.2);if(n)for(const r of [-.9,.9])for(const m of [-1,1])caja(b,'#2b2b2b',c+r-.42,c+r+.42,.08,.62,m*.78-.06,m*.78+.06)}
 // Equipos del techo.
 if(n)for(const c of [-6,0,6])caja(b,'#2a2d30',c-1.6,c+1.6,ALTO,ALTO+.28,-.8,.8)
 // Salón: piso, cielo raso, bancas, barras y luces.
 f(b,pisoSalon,[[x0,PISO,-W+.06],[x1,PISO,-W+.06],[x1,PISO,W-.06],[x0,PISO,W-.06]])
 // Placas del fuelle hasta la mitad del espacio entre coches, y piso de la cabina hasta la nariz: no se ve la vía por debajo.
 for(const x of cabina?[x0]:[x0,x1]){const e=x<0?-1:1;f(b,'#5f6364',[[x,PISO+.004,-.82],[x+e*.34,PISO+.004,-.82],[x+e*.34,PISO+.004,.82],[x,PISO+.004,.82]])}
 if(cabina){f(b,pisoSalon,[[x1,PISO,-W+.1],[x1+.82,PISO,-W+.1],[x1+.82,PISO,W-.1],[x1,PISO,W-.1]]);caja(b,negro,x1+.74,x1+.79,PISO,2.0,-W+.15,W-.15)}
 f(b,salon,[[x0,3.5,W-.08],[x1,3.5,W-.08],[x1,3.5,-W+.08],[x0,3.5,-W+.08]])
 // Pantallas de información en la cornisa del techo, inclinadas hacia el pasillo: aquí el marco negro; el contenido (próxima
 // estación y recorrido) lo pone metroMarcha.js en el tren del jugador.
 if(n)for(const [x,m] of PANTALLAS)f(b,negro,esquinasPantalla(x,m,.06,.012))
 if(n){
  const tramos=[[x0+.4,PUERTAS[0]-VANO-.15],[PUERTAS[0]+VANO+.15,PUERTAS[1]-VANO-.15],[PUERTAS[1]+VANO+.15,PUERTAS[2]-VANO-.15],[PUERTAS[2]+VANO+.15,PUERTAS[3]-VANO-.15],[PUERTAS[3]+VANO+.15,x1-.4]]
  // Bancas longitudinales de sillas sueltas sobre un zócalo gris: rojas, y azules las de las puntas (preferenciales), con
  // separadores blancos; como en los coches reales.
  for(const [a,d] of tramos)if(d-a>.6)for(const m of [-1,1]){
   caja(b,'#8c9196',a,d,PISO,PISO+.38,m*(W-.45),m*(W-.07))
   const k=Math.max(1,Math.round((d-a)/.47)),w=(d-a)/k
   for(let i=0;i<k;i++){
    const s0=a+i*w,s1=s0+w,c=i===0||i===k-1?asientoAzul:asientoRojo
    caja(b,'#f2f2ef',s0,s1,PISO+.38,PISO+.42,m*(W-.55),m*(W-.07))
    caja(b,c,s0+.03,s1-.03,PISO+.42,PISO+.48,m*(W-.53),m*(W-.09))
    caja(b,c,s0+.03,s1-.03,PISO+.5,PISO+1.02,m*(W-.16),m*(W-.09))
    if(n===2&&i)caja(b,'#f2f2ef',s0-.012,s0+.012,PISO+.42,PISO+1.02,m*(W-.2),m*(W-.08))
   }
  }
  if(n===2){
   // Pasamanos plateados: postes a la orilla de las bancas junto a las puertas y a mitad de cada banca, con la baranda baja
   // que cierra la banca al lado de la puerta, y dos barras altas a lo largo (sin manijas colgando: eran un tercio de las caras del coche).
   for(const d of PUERTAS)for(const k of [-1,1])for(const m of [-1,1]){
    const x=d+k*(VANO+.12)
    tubo(b,barraColor,[x,PISO,m*(W-.6)],[x,3.2,m*(W-.6)],.02)
    tubo(b,barraColor,[x,PISO+1.05,m*(W-.06)],[x,PISO+1.05,m*(W-.6)],.018)
   }
   for(const [a,d] of tramos)if(d-a>2.4)for(const m of [-1,1])tubo(b,barraColor,[(a+d)/2,PISO,m*(W-.62)],[(a+d)/2,3.2,m*(W-.62)],.02)
   for(const m of [-1,1]){
    const z=m*(W-.62)
    tubo(b,barraColor,[x0+.4,3.2,z],[x1-.4,3.2,z],.018)
   }
   for(let x=x0+2;x<x1-1;x+=3.2)f(b,luzTecho,[[x,3.49,-.35],[x+1.6,3.49,-.35],[x+1.6,3.49,.35],[x,3.49,.35]])
  }
 }
 // Fuelle de intercirculación en la punta de atrás (y adelante si no es cabina).
 for(const x of cabina?[x0]:[x0,x1]){
  const s=x<0?-1:1
  // Testero: la pared de la punta con el vano del pasillo, y el fuelle que lo une al coche vecino.
  caja(b,salon,x-.04,x+.04,PISO,3.5,-W+.06,-.78);caja(b,salon,x-.04,x+.04,PISO,3.5,.78,W-.06);caja(b,salon,x-.04,x+.04,3.15,3.5,-.78,.78)
  caja(b,rojo,x-.05,x+.05,.78,PISO,-W,W);caja(b,techoGris,x-.05,x+.05,3.5,ALTO,-W+.3,W-.3)
  for(const z of [-.82,.78])caja(b,negro,x,x+s*.32,PISO-.05,3.2,z,z+.04)
  caja(b,negro,x,x+s*.32,3.16,3.2,-.82,.82)
 }
 if(cabina)frente(b,x1,n)
}
// Frente de los trenes CRRC de la Línea 1, medido sobre una foto de frente (dist/vistaTrenRef.svg, sin la grúa): caja negra
// con una banda roja en Y que baja de las esquinas del techo, bordea el parabrisas, se junta en una barra bajo el logo y se abre
// en dos patas hasta el faldón; a cada lado, entre la Y y una franja roja baja, el bolsillo negro de los faros.
// La nariz se tiende hacia atrás (`fondo(y)`) y se recoge hacia los costados. Medidas del frente en (a, v): a=|z|/medio ancho,
// v de 0 en la base (y=.5) a 1 en el techo.
const NARIZ=[[.38,1.5],[.78,1.66],[1.3,1.8],[1.9,1.74],[2.45,1.5],[3.0,1.08],[3.5,.62],[ALTO,.18]]
const tramo=(l,t)=>{if(t<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(t<=l[i][0]){const [t0,a0]=l[i-1],[t1,a1]=l[i];return a0+(a1-a0)*(t-t0)/(t1-t0)}return l.at(-1)[1]}
const fondo=y=>tramo(NARIZ,y)
const max0=t=>t<0?0:t>1?1:t
const anchoEn=y=>{if(y<=3.3)return W;for(let i=2;i<perfil.length;i++){const [z0,y0]=perfil[i-1],[z1,y1]=perfil[i];if(y<=y1)return z0+(z1-z0)*(y-y0)/(y1-y0)}return perfil.at(-1)[0]}
const recoge=u=>1-.5*Math.abs(u)**2.6
const Vy=v=>.5+v*3.4,vY=y=>(y-.5)/3.4
// Borde interior de la Y (medido), su ancho, las patas, la franja roja baja y el parabrisas.
const yInterior=v=>tramo([[.274,.35],[.457,.6],[.6,.68],[.789,.76],[.926,.8]],v),BANDA=.2
const pataIn=v=>tramo([[0,.5],[.171,.4]],v),pataOut=v=>tramo([[0,.62],[.171,.55]],v)
const lateral=v=>1-.24*max0((.371-v)/.12)*(v<.03?max0(v/.03):1)
const parabrisas=v=>tramo([[.503,.62],[.829,.745]],v)
// Cortes de una fila de la malla: [hasta a, color]. El tipo de fila lo decide la altura del medio.
function fila(v,tipo){
 const yi=yInterior(v),ye=Math.min(1,yi+BANDA),lat=v>.011&&v<.371?lateral(v):1,r=[]
 const pon=(a,c)=>r.push([Math.min(1,Math.max(r.at(-1)?.[0]??0,a)),c])
 if(tipo==='base'){pon(pataIn(v),negro);pon(pataOut(v),rojo);pon(lat,negro);pon(1,rojo)}
 else if(tipo==='barra'){pon(.55,rojo);pon(lat,negro);pon(1,rojo)}
 else if(tipo==='vidrio'){pon(parabrisas(v),'vidrio');pon(yi,negro);pon(ye,rojo);pon(1,negro)}
 else if(tipo==='marco'){pon(parabrisas(v),negro);pon(yi,negro);pon(ye,rojo);pon(1,negro)}
 else if(tipo==='y'){pon(yi,negro);pon(ye,rojo);pon(lat,negro);pon(1,rojo)}
 else pon(1,negro)
 return r
}
// La ventana va del marco gris de abajo (v .503) hasta el letrero ámbar (v .79); arriba del letrero, negro hasta el marco.
const tipoFila=v=>v<.171?'base':v<.274?'barra':v<.503?'y':v<.79?'vidrio':v<.829?'marco':v<.926?'y':'techo'
function frente(b,x,n){
 const Y=[.38,.5,.537,.8,1.082,1.25,1.432,1.6,1.761,2.0,2.21,2.5,2.8,3.05,3.186,3.319,3.5,3.648,3.78,ALTO]
 const hw=y=>y<.5?W-.12:anchoEn(y)
 const P=(u,y,d=0)=>[x+fondo(y)*recoge(u)+d,y,u*hw(y)]
 for(let j=0;j+1<Y.length;j++){
  const y0=Y[j],y1=Y[j+1],ym=(y0+y1)/2
  if(ym<.5){for(const m of [-1,1])f(b,gris,[P(0,y0),P(m,y0),P(m,y1),P(0,y1)]);continue}
  const tipo=tipoFila(vY(ym)),F0=fila(vY(y0),tipo),F1=fila(vY(y1),tipo)
  let a0=0,a1=0
  for(let k=0;k<F0.length;k++){
   const b0=F0[k][0],b1=F1[k][0],c=F0[k][1],piezas=Math.max(1,Math.ceil(Math.max(b0-a0,b1-a1)/.1))
   for(let i=0;i<piezas;i++)for(const m of [-1,1]){
    const t0=i/piezas,t1=(i+1)/piezas
    const q=[P(m*(a0+(b0-a0)*t0),y0),P(m*(a0+(b0-a0)*t1),y0),P(m*(a1+(b1-a1)*t1),y1),P(m*(a1+(b1-a1)*t0),y1)]
    if(c==='vidrio')b.face(VIDRIO(),q,'#5a6e7c')
    else{f(b,c,q);if(n)f(b,forroCabina,q.map(([px,py,pz])=>[px-.05,py,pz*.98]))}
   }
   a0=b0;a1=b1
  }
 }
// Costados de la nariz: del perfil de la caja (en x) a la orilla de la malla.
 for(let j=0;j+1<Y.length;j++)for(const m of [-1,1]){
  const a=P(m,Y[j]),d=P(m,Y[j+1]),ym=(Y[j]+Y[j+1])/2,c=ym<.5?gris:fila(vY(ym),tipoFila(vY(ym))).at(-1)[1]
  // A la altura del parabrisas el costado de la nariz es una ventana lateral: vidrio con marco negro fino, como las demás.
  if(tipoFila(vY(ym))==='vidrio'){
   const M=.05
   const xa=a[0]-M,xd=d[0]-M
   f(b,negro,[[x,Y[j],a[2]],[x+M,Y[j],a[2]],[x+M,Y[j+1],d[2]],[x,Y[j+1],d[2]]])
   f(b,negro,[[xa,Y[j],a[2]],a,d,[xd,Y[j+1],d[2]]])
   b.face(VIDRIO(),[[x+M,Y[j],a[2]],[xa,Y[j],a[2]],[xd,Y[j+1],d[2]],[x+M,Y[j+1],d[2]]],'#5a6e7c')
   for(const [yb,s] of [[Vy(.503),1],[Vy(.79),-1]])if(Math.abs(Y[j]-yb)<1e-6||Math.abs(Y[j+1]-yb)<1e-6){
    const y0=yb,y1=yb+s*M,e=P(m,y0),g=P(m,y1)
    f(b,negro,[[x,y0,e[2]+m*.002],[e[0],y0,e[2]+m*.002],[g[0],y1,g[2]+m*.002],[x,y1,g[2]+m*.002]])
   }
  }
  else f(b,c,[[x,Y[j],a[2]],a,d,[x,Y[j+1],d[2]]])
 }
 // Techo de la nariz hasta el eje, la cubierta negra de la cabina y el faldón.
 f(b,negro,[[x,ALTO,-(W-.85)],P(-1,ALTO),P(1,ALTO),[x,ALTO,W-.85]])
 caja(b,negro,x-3.2,x-.5,ALTO,ALTO+.24,-.95,.95)
 f(b,negro,[[x-.5,ALTO+.24,-.95],[x-.5,ALTO+.24,.95],[x+.1,ALTO,.95],[x+.1,ALTO,-.95]])
 for(const m of [-1,1])f(b,negro,[[x-.5,ALTO,m*.95],[x+.1,ALTO,m*.95],[x-.5,ALTO+.24,m*.95]])
 f(b,gris,[P(-1,.38),P(1,.38),[x,.38,W-.12],[x,.38,-(W-.12)]])
 // Calcomanía sobre la nariz: el cuadrilátero (a, v) se parte para que siga la curva y no se hunda en ella.
 const sobre=([p0,p1,p2,p3],c,d=.025,n=4)=>{const L=(A,B,t)=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t],Q=(s,t)=>{const [a,v]=L(L(p0,p1,s),L(p3,p2,s),t);return P(a,Vy(v),d)}
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)f(b,c,[Q(i/n,j/n),Q((i+1)/n,j/n),Q((i+1)/n,(j+1)/n),Q(i/n,(j+1)/n)])}
 if(n){
  // Dos luces redondas sobre el parabrisas, el destino en ámbar tras el vidrio y el logo sobre la barra roja.
  for(const m of [-1,1])sobre([[m*.04,.85],[m*.12,.85],[m*.12,.885],[m*.04,.885]],faro)
  sobre([[-.3,.79],[.3,.79],[.3,.81],[-.3,.81]],ambar,.03,6)
  // Visto de frente, z positivo queda a la izquierda: la M va en a>0 y el texto a su derecha (a<0).
  for(const [a0,a1,v0,v1] of [[.13,.15,.3,.35],[.05,.07,.3,.35],[.1,.13,.335,.35],[.05,.08,.335,.35],[.09,.11,.315,.34],[-.16,.02,.33,.345],[-.16,.02,.305,.32]])sobre([[a0,v0],[a1,v0],[a1,v1],[a0,v1]],blanco,.03,2)
  // Faros: lentes alargadas e inclinadas en el bolsillo negro, paralelas a la Y.
  for(const m of [-1,1]){const l=[];for(const v of [.29,.35,.42,.49])l.push(v);const ext=l.map(v=>[m*(Math.min(1,yInterior(v)+BANDA)+.05),v]),int=l.map(v=>[m*(Math.min(1,yInterior(v)+BANDA)+.11),v]).reverse()
   for(let i=0;i+1<l.length;i++)sobre([ext[i],ext[i+1],int[l.length-2-i],int[l.length-1-i]],'#dfe4e7')}
  // Filete plateado en el borde entre el rojo y el negro de abajo: bajo la barra y por dentro de las patas.
  const pl='#b9bec2',g=.024,vb=.171
  sobre([[-pataIn(vb),vb-g],[pataIn(vb),vb-g],[pataIn(vb),vb],[-pataIn(vb),vb]],pl,.025,8)
  for(const m of [-1,1])for(let i=0;i<4;i++){const v0=vb*i/4,v1=vb*(i+1)/4
   sobre([[m*(pataIn(v0)-g),v0],[m*(pataIn(v1)-g),Math.min(v1,vb-g)],[m*pataIn(v1),Math.min(v1,vb-g)],[m*pataIn(v0),v0]],pl,.025,1)}
  // Marco gris del parabrisas.
  for(let i=0;i<6;i++){const v0=.503+(.829-.503)*i/6,v1=.503+(.829-.503)*(i+1)/6
   for(const m of [-1,1])sobre([[m*parabrisas(v0),v0],[m*parabrisas(v1),v1],[m*(parabrisas(v1)+.025),v1],[m*(parabrisas(v0)+.025),v0]],'#4a5157',.02,1)}
  for(const v of [.503,.829])sobre([[-parabrisas(v),v-.006],[parabrisas(v),v-.006],[parabrisas(v),v+.006],[-parabrisas(v),v+.006]],'#4a5157',.02,8)
  // Enganche y rompe-obstáculos.
  caja(b,'#8d9296',x+fondo(.5)-.1,x+fondo(.5)+.3,.44,.72,-.3,.3)
  caja(b,'#3a3d40',x+fondo(.4)-.35,x+fondo(.4)-.15,.12,.42,-1.1,1.1)
 }
 // La ventanilla de la cabina, en los costados, es una ventana más del costado (vidrio con marco negro fino).
 // Cabina abierta al salón, sin pared, como en los trenes sin conductor: por dentro todo en gris claro; el pupitre ocupa el
 // ancho bajo el parabrisas, con el frente blanco en gabinetes y la consola en el centro (bajo la tapa).
 if(n){
  // Forro de los costados de la nariz, menos donde va la ventana lateral.
  for(const m of [-1,1])for(let j=0;j+1<Y.length;j++){
   const ya=Y[j],yb=Y[j+1];if(yb<=PISO||tipoFila(vY((ya+yb)/2))==='vidrio')continue
   const y0=Math.max(PISO,ya),A=P(m,y0,-.05),B=P(m,yb,-.05),zi=v=>v-m*.06
   f(b,forroCabina,[[x,y0,zi(A[2])],[A[0],y0,zi(A[2])],[B[0],yb,zi(B[2])],[x,yb,zi(B[2])]])
  }
  f(b,'#eeefed',[[x,3.5,-(W-.1)],[x+fondo(3.5)-.2,3.5,-(W-.3)],[x+fondo(3.5)-.2,3.5,W-.3],[x,3.5,W-.1]])
 }
 caja(b,'#e6e7e4',x+.12,x+.78,PISO,PUPITRE-.06,-(W-.2),W-.2)
 for(const z of [-.9,-.3,.3,.9])caja(b,'#c9cbc8',x+.11,x+.12,PISO+.1,PUPITRE-.12,z-.005,z+.005)
 caja(b,'#8e9398',x+.08,x+1.0,PUPITRE-.06,PUPITRE,-(W-.18),W-.18)
 caja(b,'#5c6166',x+.15,x+.75,PUPITRE,PUPITRE+.004,-1.05,1.05)
 caja(b,'#1f4f7a',x+.32,x+.62,PUPITRE,PUPITRE+.02,-.7,-.1)
 caja(b,'#20262a',x+.3,x+.66,PUPITRE,PUPITRE+.015,.05,.85)
 caja(b,'#d9342b',x+.42,x+.5,PUPITRE+.015,PUPITRE+.05,.6,.68)
 caja(b,'#3fbf5a',x+.42,x+.5,PUPITRE+.015,PUPITRE+.05,.42,.5)
}
export const PUPITRE=PISO+1
// Manipulador de tracción y freno: gira sobre su base (en el pupitre) hacia adelante al acelerar y hacia atrás al frenar.
export function dibujarPalanca(b){
 caja(b,'#2b3033',-.05,.05,0,.04,-.05,.05)
 caja(b,negro,-.022,.022,0,.22,-.022,.022)
 caja(b,'#d9342b',-.04,.04,.2,.26,-.04,.04)
}
// Marcador de las casetas: el logo del metro (aro rojo con la M de dos montañas sobre blanco), que gira sobre la caseta y se ve
// desde lejos. Va por las dos caras, la de atrás en espejo para que se lea igual desde ambos lados.
const M_FUERA=[[57,463],[268,170],[388,322],[460,230],[637,463]],M_DENTRO=[[135,578],[312,316],[412,458],[490,343],[610,515]]
export function dibujarMarcador(b){
 const R=1,n=36,rojoLogo='#e41b0b',P=([x,y])=>[(x-347.5)/347.5*R,-(y-347.5)/347.5*R]
 for(const lado of [1,-1]){
  const q=(x,y,e)=>[x*lado,y,e*lado]
  for(let i=0;i<n;i++){
   const a0=i*2*PI/n,a1=(i+1)*2*PI/n,c0=cos(a0),s0=sin(a0),c1=cos(a1),s1=sin(a1)
   f(b,'#ffffff',[q(0,0,.004),q(c0*.87,s0*.87,.004),q(c1*.87,s1*.87,.004)])
   f(b,rojoLogo,[q(c0*.86,s0*.86,.01),q(c0,s0,.01),q(c1,s1,.01),q(c1*.86,s1*.86,.01)])
  }
  for(let i=0;i+1<M_FUERA.length;i++){
   const [a,d]=[P(M_FUERA[i]),P(M_FUERA[i+1])],[e,g]=[P(M_DENTRO[i]),P(M_DENTRO[i+1])]
   f(b,rojoLogo,[q(...a,.008),q(...d,.008),q(...g,.008),q(...e,.008)])
  }
 }
}
// Tapa del pupitre: placa con bisagra en el borde de adelante. El origen del dibujo es la bisagra; gira sobre z.
export function dibujarTapa(b){
 // Una cubierta con faldones que tapa pantalla, botones y manipulador; cerrada no deja ver nada del mando.
 caja(b,'#c7cbc9',-.62,0,.26,.3,-1.07,1.07)
 for(const z of [-1.07,1.03])caja(b,'#c7cbc9',-.62,0,0,.3,z,z+.04)
 caja(b,'#c7cbc9',-.62,-.58,0,.3,-1.07,1.07)
 caja(b,rojo,-.5,-.12,.3,.305,-.5,.5)
 caja(b,'#2b3033',-.36,-.26,.305,.31,-.12,.12)
}
// Vidrio ahumado de ventanas, puertas y parabrisas: deja ver la ciudad desde el salón y la vía desde la cabina.
let vidrioListo=false
const VIDRIO=()=>vidrioListo?'vidrioMetro':'solid'
export function armar(T,mats){
 if(!mats.vidrioMetro)motor.addMat?.('vidrioMetro',null,{transparent:true,opacity:.38,depthWrite:false,side:T.DoubleSide,envMap:mats.env,combine:T.MixOperation,reflectivity:.14,specular:0x5a5f63,shininess:70})
 vidrioListo=!!mats.vidrioMetro
 // Luz propia del salón: 80 % de la luz de los paneles del techo (blanca, un poco cálida; algo más baja de noche, cuando el ojo está adaptado a lo oscuro) y 20 % de la de afuera, que conserva algo
 // del día y de las sombras sin que titilen. También de noche el salón queda alumbrado, como en los trenes reales.
 if(!mats.salonMetro)motor.addMat?.('salonMetro',null,{side:T.DoubleSide},'outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(.97,.96,.92)*mix(1.,.8,timeOfDay),.8);')
 salonListo=!!mats.salonMetro
 if(salonListo)Batch.sinUV.add('salonMetro')
 const montar=(fn,sombra=true)=>{const g=new T.Group(),b=new Batch(g,false);fn(b);b.finish();for(const o of g.children){o.castShadow=o.receiveShadow=sombra;o.matrixAutoUpdate=true}return g}
 // Mientras se arma el modelo lejano, vidrio y salón van en 'solid' (el vidrio, con su color oscuro).
 const lejos=fn=>{const v=vidrioListo,sl=salonListo;vidrioListo=salonListo=false;try{return fn()}finally{vidrioListo=v;salonListo=sl}}
 return {
  cabina:montar(b=>dibujarCoche(b,true)),medio:montar(b=>dibujarCoche(b,false)),
  // De lejos: sin salón, vidrios opacos y un solo material (una llamada de dibujo por coche), sin sombras.
  ...lejos(()=>({cabinaLejos:montar(b=>dibujarCoche(b,true,0),false),medioLejos:montar(b=>dibujarCoche(b,false,0),false)})),
  hojas:[-1,1].map(m=>[-1,1].map(h=>montar(b=>dibujarHojas(b,m,h)))),
  tapa:montar(dibujarTapa),palanca:montar(dibujarPalanca),marcador:montar(dibujarMarcador)
 }
}
export {cos,sin,PI}
