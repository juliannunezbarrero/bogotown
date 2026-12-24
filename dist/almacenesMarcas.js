// Piezas comunes de los grandes almacenes sueltos (Alkosto, Éxito, Jumbo, Easy, Homecenter, PriceSmart, Makro y
// Decathlon). Aquí están los logos, los colores, el tótem, los carritos y el parqueadero; cada tienda, con su
// huella y su fachada, va en su propio módulo (almacenesOccidente.js es el ejemplo).
//
// Logos: función marca(n) → lista de piezas [color, [[x,y],…], capa]. Las piezas son convexas, de tres o cuatro puntos,
// con y hacia arriba, centradas en x y apoyadas en y=0; `capa` separa lo que va encima. n es el nivel de detalle:
// 2 trae todo, 1 quita los renglones chicos y 0 deja sólo la placa (o el nombre, si va suelto sobre el muro).
//   ponerEnMuro(k,e,u,y,alto,logo(k.n))   sobre un borde de fachada (borde() de nacional.js); u es el centro
//   totem(k,s,{p,giro,...})               aviso de dos caras en la avenida
//   filaCarritos / corralCarritos         carritos de mercado con la manija de la marca
//   lote({...}) y dibujarLote(...)        parqueadero a cielo abierto con cupos que el juego usa
//   sede({predios,lotes,...})             celdas, reemplazo de predios y árboles de un grupo de tiendas
//   cara(k,a,b,c,y)                       una fachada medida desde a: paños, logos, vitrinas y volúmenes
//   gasolinera(k,quad,color,franja)       cubierta de estación de servicio con surtidores
// k son las herramientas() de nacional.js con T y n; s, las tools() de parquesSalitre.js. Sin materiales nuevos.
import {borde,centro,desde,horario,entre,recta} from './nacional.js'
import {explanada} from './predioPolicia.js'
import {cupo} from './cupos.js'
import {instanciarAutos} from './autosQuietos.js'
import {autoReal} from './autosReales.js'
const {hypot,cos,sin,PI,max,min,abs,floor,round,atan2}=Math

export const marcas={
 alkosto:{color:'#c5232d',segundo:'#23356f',manija:'#c5232d'},
 exito:{color:'#f3c911',segundo:'#161513',manija:'#d8a90f'},
 jumbo:{color:'#3f9e3a',segundo:'#ffffff',manija:'#3f9e3a'},
 easy:{color:'#c9252b',segundo:'#f3d02c',manija:'#c9252b'},
 homecenter:{color:'#2a7fc4',segundo:'#f1b61c',manija:'#24479a'},
 pricesmart:{color:'#1f3a68',segundo:'#c9b98f',manija:'#1f3a68'},
 makro:{color:'#cf2027',segundo:'#dcdcd8',manija:'#cf2027'},
 decathlon:{color:'#1b78bd',segundo:'#ffffff',manija:'#1b78bd'}
}

// ---------- Trazos (mismas formas de rotulosSalitre.js) ----------
// Cinta continua de ancho g: las esquinas se cortan a inglete, sin picos ni traslapos.
export function cinta(p,g,cerrada=false){
 const n=p.length,r=[],lado=[]
 for(let i=0;i<n;i++){
  const a=p[i?i-1:cerrada?n-1:0],b=p[i],c=p[i<n-1?i+1:cerrada?0:n-1]
  let u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]]
  if(!hypot(...u))u=v;if(!hypot(...v))v=u
  const L=hypot(...u),M=hypot(...v),x=-u[1]/L-v[1]/M,y=u[0]/L+v[0]/M,k=g/2*2/max(.5,x*x+y*y)
  lado.push([x*k,y*k])
 }
 for(let i=cerrada?0:1;i<n;i++){
  const j=i?i-1:n-1,[a,b,s,t]=[p[j],p[i],lado[j],lado[i]]
  r.push([[a[0]-s[0],a[1]-s[1]],[b[0]-t[0],b[1]-t[1]],[b[0]+t[0],b[1]+t[1]],[a[0]+s[0],a[1]+s[1]]])
 }
 return r
}
export const arco=(x,y,rx,ry,a,b,n=5)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return [x+rx*cos(t),y+ry*sin(t)]})
// Letras de palo seco con las proporciones de cada rótulo: ancho w y alto h a eje de trazo, grueso g y radio r.
export function letra(c,w,h,g,r){
 const e=g/2,q=5,rr=Math.min(r,w/2,h/4)
 const izq=[...arco(w-rr,h-rr,rr,rr,0,90,q),...arco(rr,h-rr,rr,rr,90,180,q),...arco(rr,rr,rr,rr,180,270,q),...arco(w-rr,rr,rr,rr,270,360,q)]
 const barra=(x0,x1,y)=>[[x0,y-e],[x1,y-e],[x1,y+e],[x0,y+e]],palo=x=>[[x-e,-e],[x+e,-e],[x+e,h+e],[x-e,h+e]]
 const panza=(y0,y1,x=w)=>cinta([[e,y1],...arco(x-rr,y1-Math.min(rr,(y1-y0)/2),rr,Math.min(rr,(y1-y0)/2),90,0,q),...arco(x-rr,y0+Math.min(rr,(y1-y0)/2),rr,Math.min(rr,(y1-y0)/2),0,-90,q),[e,y0]],g)
 switch(c){
  case 'O':return [w,cinta(izq,g,true)]
  case 'B':return [w,[palo(0),...panza(h*.52,h,w*.92),...panza(0,h*.52)]]
  case 'C':return [w,cinta([[w,h*.66],...izq,[w,h*.34]],g)]
  case 'D':return [w,[palo(0),...panza(0,h)]]
  case 'E':return [w*.86,[palo(0),barra(e,w*.86,h),barra(e,w*.8,h*.52),barra(e,w*.86,0)]]
  case 'F':return [w*.84,[palo(0),barra(e,w*.84,h),barra(e,w*.76,h*.5)]]
  case 'G':return [w,[...cinta([[w,h*.7],...izq.slice(0,-1),[w,rr],[w,h*.46]],g),barra(w*.5,w+e,h*.46)]]
  case 'I':return [0,[palo(0)]]
  case 'L':return [w*.8,[palo(0),barra(e,w*.8,0)]]
  case 'T':return [w*.94,[barra(-e*.4,w*.94+e*.4,h),[[w*.47-e,-e],[w*.47+e,-e],[w*.47+e,h-e],[w*.47-e,h-e]]]]
  case 'R':return [w,[palo(0),...panza(h*.46,h),[[w*.42-e*.4,h*.46-e],[w*.42+g*.9,h*.46-e],[w+e*1.1,-e],[w-g*1.05,-e]].reverse()]]
  case 'P':return [w,[palo(0),...panza(h*.44,h)]]
  case 'N':return [w,[palo(0),palo(w),[[-e,h+e],[-e+g*1.15,h+e],[w+e,-e],[w+e-g*1.15,-e]].reverse()]]
  case 'M':return [w*1.3,[palo(0),palo(w*1.3),[[-e,h+e],[-e+g*1.15,h+e],[w*.65+e*1.1,h*.2],[w*.65-e*1.1,h*.2]].reverse(),[[w*1.3+e-g*1.15,h+e],[w*1.3+e,h+e],[w*.65+e*1.1,h*.2],[w*.65-e*1.1,h*.2]].reverse()]]
  case 'A':return [w*1.06,[[[-e,-e],[e*1.1,-e],[w*.53+e*.55,h+e],[w*.53-e*1.1,h+e]],[[w*1.06-e*1.1,-e],[w*1.06+e,-e],[w*.53+e*1.1,h+e],[w*.53-e*.55,h+e]],barra(w*.2,w*.86,h*.26)]]
  case 'S':{const k=h*.5;return [w,cinta([[w,h*.74],...arco(w-rr,h-rr,rr,rr,0,90,q),...arco(rr,h-rr,rr,rr,90,180,q),...arco(rr,k+rr,rr,rr,180,270,q),...arco(w-rr,k-rr,rr,rr,90,0,q),...arco(w-rr,rr,rr,rr,0,-90,q),...arco(rr,rr,rr,rr,270,180,q),[0,h*.26]],g)]}
  case 'V':return [w*1.06,[[[-e,h+e],[w*.53-e*1.1,-e],[w*.53+e*.55,-e],[e*1.1,h+e]],[[w*1.06+e,h+e],[w*1.06-e*1.1,h+e],[w*.53-e*.55,-e],[w*.53+e*1.1,-e]]]]
  case 'W':return [w*1.4,[[[-e,h+e],[e*.5,-e],[e*2.6,-e],[e,h+e]],[[e*.6,-e],[e*2.6,-e],[w*.7+e*.8,h+e],[w*.7-e*.8,h+e]],[[w*1.4-e*2.6,-e],[w*1.4-e*.6,-e],[w*.7+e*.8,h+e],[w*.7-e*.8,h+e]],[[w*1.4-e*2.6,-e],[w*1.4-e*.5,-e],[w*1.4+e,h+e],[w*1.4-e,h+e]]]]
  case 'H':return [w,[palo(0),palo(w),barra(e,w-e,h*.5)]]
  case 'J':return [w*.72,[[[w*.72-e,h*.3],[w*.72+e,h*.3],[w*.72+e,h+e],[w*.72-e,h+e]],...cinta([[w*.72,h*.32],...arco(w*.36,rr,w*.36,rr,0,-180,q)],g)]]
  case 'K':return [w,[palo(0),[[e,h*.36],[e,h*.68],[w-g*.75,h+e],[w+g*.55,h+e]],[[g*1.1,h*.66],[w*.34,h*.42],[w-g*.65,-e],[w+g*.75,-e]].reverse()]]
  case 'U':return [w,cinta([[0,h+e],...arco(rr,rr,rr,rr,180,270,q),...arco(w-rr,rr,rr,rr,270,360,q),[w,h+e]],g)]
  case 'Y':return [w,[[[w/2-e,-e],[w/2+e,-e],[w/2+e,h*.5],[w/2-e,h*.5]],[[-e*1.1,h+e],[w/2-e,h*.34],[w/2+e,h*.5],[g*.75,h+e]],[[w+e*1.1,h+e],[w/2+e,h*.34],[w/2-e,h*.5],[w-g*.75,h+e]]]]
  case 'X':return [w,[[[-e,-e],[g*.75,-e],[w+e,h+e],[w-g*.75,h+e]],[[-e,h+e],[g*.75,h+e],[w+e,-e],[w-g*.75,-e]].reverse()]]
  case 'Z':return [w,[barra(-e,w+e,h),barra(-e,w+e,0),[[-e,e],[g*.9,e],[w+e,h-e],[w-g*.9,h-e]]]]
  case '&':return [w,[...cinta(arco(w*.44,h*.76,w*.27,h*.24,-60,240,8),g),...cinta([[w*.3,h*.56],[w,0]],g),...cinta([[w*.56,h*.56],...arco(w*.42,h*.24,w*.42,h*.26,120,300,8),[w,h*.42]],g)]]
 }
 return [w*.5,[]]
}
export function palabra(t,color,{w,h,g,r=w*.4,aire=g*.75,curva=0}){
 const piezas=[];let x=0
 for(const c of t){
  if(c===' '){x+=w*.75;continue}
  const [a,l]=letra(c,w,h-g,g,r)
  piezas.push([x+g/2,l]);x+=a+g+aire
 }
 const total=x-aire
 return piezas.flatMap(([d,l])=>l.map(p=>[color,p.map(([u,v])=>{const X=u+d-total/2;return [X,v+g/2+curva*(1-(2*X/total)**2)]})]))
}


// Minúsculas de palo seco: x es la altura de la letra corriente, g el grueso y w el ancho de la «o».
export function minuscula(c,w,x,g){
 const e=g/2,rx=w/2-e,ry=x/2-e,X=w/2,Y=x/2,asc=x*1.42,q=6
 const aro=(a,b,n=12)=>cinta(arco(X,Y,rx,ry,a,b,n),g),lleno=()=>cinta(arco(X,Y,rx,ry,0,330,11),g,true)
 const palo=(u,a=0,b=x)=>[[u,a],[u+g,a],[u+g,b],[u,b]]
 const puente=(u,v,cola=0)=>cinta([[v+e,cola],...arco((u+v)/2+e,x-e-(v-u)/2,(v-u)/2,(v-u)/2,0,180,q)],g)
 switch(c){
  case 'o':return [w,lleno()]
  case 'a':return [w,[...lleno(),palo(w-g)]]
  case 'b':return [w,[...lleno(),palo(0,0,asc)]]
  case 'd':return [w,[...lleno(),palo(w-g,0,asc)]]
  case 'p':return [w,[...lleno(),palo(0,-x*.42,x)]]
  case 'g':return [w,[...lleno(),palo(w-g,-x*.1,x),...cinta([[w-e,0],...arco(X,-x*.1,rx,x*.24,0,-150,q)],g)]]
  case 'c':return [w*.94,aro(48,312)]
  case 'e':return [w,[...aro(0,318,13),[[g*.7,Y-g*.38],[w,Y-g*.38],[w,Y+g*.38],[g*.7,Y+g*.38]]]]
  case 'h':return [w*.94,[palo(0,0,asc),...puente(0,w*.94-g)]]
  case 'n':return [w*.94,[palo(0),...puente(0,w*.94-g)]]
  case 'm':{const m=w*.8-g*.3;return [2*m+g,[palo(0),...puente(0,m),...puente(m,2*m)]]}
  case 'u':return [w*.94,[palo(w*.94-g),...cinta([[e,x],...arco(w*.47,e+w*.47-e,w*.47-e,w*.47-e,180,360,q)],g)]]
  case 'r':return [w*.62,[palo(0),...cinta(arco(w*.5,x-e-w*.42,w*.5-e,w*.42,150,62,4),g)]]
  case 'i':return [g,[palo(0),palo(0,x*1.18,x*1.18+g)]]
  case 'l':return [g,[palo(0,0,asc)]]
  case 'f':return [w*.62,[palo(w*.16,0,x*1.1),[[0,x-g*.9],[w*.62,x-g*.9],[w*.62,x],[0,x]],...cinta(arco(w*.16+e+w*.26,x*1.1,w*.26,asc-x*1.1-e,180,80,4),g)]]
  case 't':return [w*.64,[palo(w*.16,x*.25,asc*.96),[[0,x-g*.9],[w*.62,x-g*.9],[w*.62,x],[0,x]],...cinta(arco(w*.16+e+w*.24,x*.27,w*.24,x*.27-e,180,290,4),g)]]
  case 'k':return [w*.96,[palo(0,0,asc),[[g,x*.32],[g,x*.72],[w*.56,x],[w*.96,x]],[[g*1.2,x*.62],[w*.42,x*.62],[w,0],[w-g*1.3,0]].reverse()]]
  case 's':{const m=w*.4,r=(x-g)/4;return [w*.8,cinta([...arco(m,x-e-r,m-e,r,30,270,8),...arco(m,e+r,m-e,r,90,-150,8)],g)]}
  case 'y':return [w,[[[0,x],[g*1.12,x],[w*.5+g*.55,0],[w*.5-g*.55,0]],[[w-g*1.12,x],[w,x],[w*.36+g*.5,-x*.42],[w*.36-g*.62,-x*.42]].reverse()]]
  case 'v':return [w,[[[0,x],[g*1.12,x],[w*.5+g*.55,0],[w*.5-g*.55,0]],[[w-g*1.12,x],[w,x],[w*.5+g*.55,0],[w*.5-g*.55,0]].reverse()]]
  case '.':return [g,[palo(0,0,g)]]
  case 'w':{const r=w*.24,p=[[e,x-e*.4],...arco(e+r,e+r,r,r,180,360,q),[e+2*r,x-g*.9],[e+2*r,e+r],...arco(e+3*r,e+r,r,r,180,360,q),[e+4*r,x-e*.4]];return [4*r+g,cinta(p,g)]}
  case '!':return [g*1.1,[palo(0,0,g),palo(0,g*1.7,asc)]]
 }
 return [w*.4,[]]
}
/** Palabra en minúsculas (las mayúsculas salen de letra()). x es la altura de la «o»; el renglón se apoya en y=0. */
export function frase(t,color,{w,x,g,aire=g*.6,H=x*1.42}){
 const l=[];let u=0
 for(const c of t){
  if(c===' '){u+=w*.55;continue}
  if(c>='A'&&c<='Z'){const [a,p]=letra(c,w*1.02,H-g,g,w*.4);l.push([u+g/2,g/2,p]);u+=a+g+aire;continue}
  const [a,p]=minuscula(c,w,x,g);l.push([u,0,p]);u+=a+aire
 }
 const m=(u-aire)/2
 return l.flatMap(([d,v,p])=>p.map(q=>[color,q.map(([a,b])=>[a+d-m,b+v])]))
}
export const mover=(l,x,y,k=1,capa=0)=>l.map(([c,p,z=0])=>[c,p.map(([u,v])=>[u*k+x,v*k+y]),z+capa])
export const inclinar=(l,t)=>l.map(([c,p,z])=>[c,p.map(([x,y])=>[x+y*t,y]),z])
export const placa=(c,x0,x1,y0,y1,capa=0)=>[c,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],capa]
// Placa de esquinas cortadas: tres franjas.
const chaflan=(c,x0,x1,y0,y1,r,capa=0)=>[placa(c,x0,x1,y0+r,y1-r,capa),[c,[[x0+r,y0],[x1-r,y0],[x1,y0+r],[x0,y0+r]],capa],[c,[[x0,y1-r],[x1,y1-r],[x1-r,y1],[x0+r,y1]],capa]]
export const disco=(c,x,y,r,n=14,capa=0)=>Array.from({length:n/2-1},(_,i)=>{const P=k=>[x+r*cos(k*2*PI/n+PI/n),y+r*sin(k*2*PI/n+PI/n)];return [c,[P(i),P(i+1),P(n-2-i),P(n-1-i)],capa]})

// ---------- Logos ----------
/** ALKOSTO HiperAhorro: placa roja y azul con marco blanco. Mide 4,3 × 2,1. */
export function logoAlkosto(n=2){
 const o=[...chaflan('#23262b',-2.2,2.2,0,2.14,.12),...chaflan('#f4f4f2',-2.14,2.14,.06,2.08,.1,1),placa('#c5232d',-2.02,2.02,.8,1.96,2),placa('#23356f',-2.02,2.02,.18,.74,2)]
 if(!n)return o
 // La K baja su pierna por debajo del renglón.
 const nombre=c=>[...palabra('ALKOSTO',c,{w:.38,h:.62,g:.165,r:.14,aire:.012}),[c,[[-.62,.1],[-.42,.2],[-.16,-.1],[-.42,-.1]]]]
 if(n===2)o.push(...mover(nombre('#1b1c20'),.035,1.055,1,3))
 o.push(...mover(nombre('#f6f6f4'),0,1.09,1,n===2?4:3))
 if(n===2)o.push(...mover(frase('HiperAhorro','#f6f6f4',{w:.27,x:.27,g:.085,aire:.035}),0,.3,1,3))
 return o
}
/** «éxito»: la misma forma de rotulosSalitre.js. Mide 3,4 × 1,5; el punto de la i cuelga debajo, en rojo. */
export function logoExito(n=2,c='#161513'){
 const g=.23,r=.29,o=[],f=n===2?1:.5,a=i=>max(5,round(i*f))
 const pon=(x,l)=>o.push(...l.map(p=>[c,p.map(([u,v])=>[u+x,v])]))
 const rect=(x0,x1,y0,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]]
 pon(0,[...cinta(arco(.31,.4,r,r+.01,0,318,a(16)),.22),rect(.06,.71,.31,.46)]);pon(0,[[[.26,.86],[.44,.86],[.62,1.13],[.38,1.13]]])
 pon(.74,[[[0,0],[.29,0],[.76,.8],[.47,.8]],[[.47,0],[.76,0],[.29,.8],[0,.8]]])
 pon(1.62,[rect(0,g,0,.8)])
 pon(1.98,[rect(.1,.33,.28,1.06),...cinta(arco(.42,.31,.205,.2,180,290,a(6)),g),rect(-.02,.58,.61,.8)])
 pon(2.68,cinta(arco(.36,.4,.3,.3,0,342,a(18)),g,true))
 o.push(...disco('#d3202b',1.735,-.2,.15,n===2?14:8))
 return mover(o,-1.7,.36)
}
/** «éxito wow!», el de los hipermercados grandes: el mismo nombre con wow! en rojo, inclinado, debajo de «to». Mide 3,6 × 1,8. */
export function logoExitoWow(n=2){
 const o=mover(logoExito(n),-.05,.3),r='#c9242d'
 if(n)o.push(...mover(inclinar(frase('wow!',r,{w:.5,x:.37,g:.115,aire:.02}),.22),1.08,.1,1,1))
 return o
}
// Disco de Cencosud: aro gris y, arriba a la derecha, el satélite del mismo color.
function discoCencosud(c,aro,n){
 const m=n===2?32:n?18:10,o=[...disco(aro,0,1,1,m),...disco(c,0,1,.92,m,1)]
 if(n)o.push(...disco(aro,.67,1.74,.21,n===2?14:8,2),...disco(c,.67,1.74,.12,n===2?12:6,3))
 return o
}
/** Jumbo de Cencosud. Mide 2 × 2. */
export function logoJumbo(n=2){
 const o=discoCencosud('#3f9e3a','#c9cdcc',n)
 if(n)o.push(...mover(palabra('JUMBO','#f6f7f5',{w:.215,h:.36,g:.072,r:.1,aire:.035}),0,.86,1,2))
 if(n===2)o.push(...mover(frase('cencosud','#f6f7f5',{w:.135,x:.125,g:.026,aire:.022}),.06,.56,1,2))
 return o
}
/** Easy de Cencosud. Mide 2 × 2. */
export function logoEasy(n=2){
 const o=discoCencosud('#c9252b','#dfe0de',n),a='#f3d02c'
 if(n)o.push(...mover(frase('easy',a,{w:.36,x:.38,g:.105,aire:.03}),0,.94,1,2),[a,[[-.68,.7],[.5,.74],[.56,.8],[-.66,.75]],2])
 if(n===2)o.push(...mover(frase('cencosud','#f6f7f5',{w:.135,x:.125,g:.026,aire:.022}),.08,.46,1,2))
 return o
}
/** Metro de Cencosud: disco amarillo. Mide 2 × 2. */
export function logoMetro(n=2){
 const o=discoCencosud('#f0b51d','#dfe0de',n),a='#c9252b'
 if(n)o.push(...mover(inclinar(frase('Metro',a,{w:.3,x:.34,g:.095,aire:.025,H:.52}),.16),-.04,.86,1,2))
 if(n===2)o.push(...mover(frase('cencosud',a,{w:.135,x:.125,g:.026,aire:.022}),.06,.5,1,2))
 return o
}
// La casa de Sodimac: aguilón amarillo, faldón azul, muro rojo y muro blanco. Mide 1,5 × 1,5.
function casita(n){
 const N='#1d1d21',o=[[N,[[-.72,.02],[.72,.02],[.72,.9],[-.72,.9]],0],[N,[[-.8,.8],[.8,.8],[.4,1.5],[-.28,1.5]],0],placa(N,-.42,-.2,1.2,1.62)]
 o.push(placa('#c4252c',-.62,-.06,.12,.72,1),placa('#f4f4f2',.04,.62,.12,.72,1),['#f0b81e',[[-.62,.86],[-.04,.86],[-.3,1.32]],1],['#2450a5',[[.1,.86],[.62,.86],[.34,1.4],[-.16,1.4]],1])
 return o
}
/** HOMECENTER con su casa, «SODIMAC corona» debajo. Mide 6,9 × 1,6. */
export function logoHomecenter(n=2){
 const c='#24479a',o=mover(casita(n),-2.75,0)
 if(!n)return [...o,placa(c,-1.75,3.4,.66,1.3)]
 o.push(...mover(palabra('HOMECENTER',c,{w:.36,h:.84,g:.17,r:.14,aire:.045}),.83,.58,.98))
 if(n===2)o.push(...mover(palabra('SODIMAC','#c4252c',{w:.17,h:.34,g:.075,r:.07,aire:.03}),.88,.1),...mover(frase('corona',c,{w:.23,x:.25,g:.07,aire:.03}),2.68,.1))
 return o
}
/** CONSTRUCTOR, el patio de materiales de Homecenter: negro sobre amarillo. Mide 5,5 × 1,3. */
export function logoConstructor(n=2){
 const c='#1d1d21';if(!n)return [placa(c,-2.7,2.7,.55,1.2)]
 const o=mover(palabra('CONSTRUCTOR',c,{w:.32,h:.74,g:.15,r:.13,aire:.04}),0,.52)
 if(n===2)o.push(...mover(palabra('SODIMAC','#c4252c',{w:.17,h:.3,g:.07,r:.07,aire:.03}),.72,.06),...mover(frase('corona','#24479a',{w:.2,x:.22,g:.06,aire:.03}),2.3,.06),...mover(casita(n),-.46,.02,.26))
 return o
}
/** PriceSmart: placa azul, nombre en cursiva con SMART más grande y arco de puntos rojos. Mide 4,4 × 1,75. */
export function logoPriceSmart(n=2){
 const b='#f4f5f6',o=[placa('#1f3a68',-2.2,2.2,0,1.75)]
 if(!n)return o
 o.push(...mover(inclinar(palabra('PRICE',b,{w:.25,h:.48,g:.095,r:.09,aire:.035}),.24),-1.12,.74,1,1),...mover(inclinar(palabra('SMART',b,{w:.3,h:.5,g:.12,r:.1,aire:.035}),.24),.78,.56,1,1))
 if(n===2){
  for(let i=0;i<9;i++){const t=(168-i*17)*PI/180;o.push(['#c4252c',mover([[0,[[-.05,-.03],[.05,-.03],[.07,.03],[-.03,.03]]]],-.62+.62*cos(t),1.22+.34*sin(t))[0][1],1])}
  o.push(...mover(inclinar(frase('Membership Shopping',b,{w:.125,x:.115,g:.03,aire:.018}),.2),.68,.24,1,1))
 }
 return o
}
/** PriceSmart de ahora: placa azul, «Price» delgado, «Smart» grueso y medio sol dentado rojo sobre la i. Mide 6 × 2,3. */
export function logoPriceSmartSol(n=2){
 const b='#f4f5f6',r='#d5333a',o=[placa('#1f3f82',-3,3,0,2.3)]
 if(!n)return o
 o.push(...mover(frase('Price',b,{w:.36,x:.42,g:.08,aire:.05,H:.6}),-1.31,.62,1,1),...mover(frase('Smart',b,{w:.44,x:.42,g:.14,aire:.04,H:.62}),.79,.62,1,1))
 o.push(...cinta(arco(-1.31,1.44,.2,.2,-40,220,n===2?10:6),.12).map(q=>[r,q,1]))
 if(n===2)for(let i=0;i<8;i++){const t=(-32+i*35)*PI/180,u=[cos(t),sin(t)];o.push([r,[[.24,-.055],[.36,-.03],[.36,.03],[.24,.055]].map(([a,d])=>[-1.31+u[0]*a-u[1]*d,1.44+u[1]*a+u[0]*d]),1])}
 return o
}
/** makro, en letras rojas sueltas sobre el muro. Mide 4,6 × 1,35. */
export function logoMakro(n=2,c='#cf2027'){
 if(!n)return [placa(c,-2.2,2.2,.15,.95)]
 const o=frase('makro',c,{w:.86,x:.92,g:.27,aire:.07})
 return n===2?[...mover(o,.05,-.05).map(([,p])=>['#8f171c',p,0]),...mover(o,0,0,1,1)]:o
}
/** DECATHLON sobre placa azul. Mide 4,6 × 1,1. */
export function logoDecathlon(n=2){
 const o=[placa('#1b78bd',-2.3,2.3,0,1.1)]
 if(n)o.push(...mover(inclinar(palabra('DECATHLON','#f5f7f8',{w:.33,h:.6,g:.125,r:.1,aire:.03}),.08),0,.27,1,1))
 return o
}
/** smart fit: blanco y amarillo sobre negro. Mide 4,2 × 1,6. */
export function logoSmartFit(n=2){
 const o=[placa('#26272b',-2.1,2.1,0,1.6)]
 if(n)o.push(...mover(frase('smart','#f3f3f1',{w:.4,x:.42,g:.12,aire:.03}),-.62,.55,1,1),...mover(frase('fit','#f2a71d',{w:.56,x:.5,g:.17,aire:.04}),1.18,.5,1,1))
 return o
}
/** Dollarcity: letras amarillas sobre placa verde. Mide 3,6 × 1. */
export function logoDollarcity(n=2){
 const o=[placa('#1d4a35',-1.8,1.8,0,1)]
 if(n)o.push(...mover(frase('Dollarcity','#efc51f',{w:.32,x:.32,g:.115,aire:.025}),0,.3,1,1))
 return o
}
/** Los tres elefantes rosados, de menor a mayor. Mide 4,6 × 1,5. */
export function logoElefantes(n=2){
 const c='#d6529a',o=[],m=n===2?16:8
 for(const [x,k] of [[-1.55,.72],[-.32,.86],[1.15,1]]){
  const p=[...disco(c,0,.86,.5,m).map(([q,r])=>[q,r.map(([u,v])=>[u*1.12,v])]),...disco(c,.62,1.04,.33,m),placa(c,-.5,-.24,0,.7),placa(c,.16,.42,0,.7),
   ...cinta([[.8,1],[.98,.86],[1.06,.62],[1.2,.52]],.13).map(q=>[c,q])]
  o.push(...mover(p,x,0,k))
 }
 return o
}

// ---------- Colocación ----------
/** Pone un logo con P(s,y,salida): s crece hacia la derecha de quien mira. (s,y) es el centro del borde de abajo. */
export function poner(b,logo,P,s,y,k){
 for(const [c,p,capa=0] of logo){
  const a=p.reduce((t,[u,v],i)=>{const [m,n]=p[(i+1)%p.length];return t+u*n-m*v},0)
  if(abs(a)<1e-5)continue
  b.face('solid',(a>0?p:[...p].reverse()).map(([u,v])=>P(s+u*k,y+v*k,capa*.025)),parseInt(c.slice(1),16))
 }
}
/** Logo centrado en u sobre el borde e de una fachada; y es la cota absoluta de su base y k, los metros por unidad. */
export function ponerEnMuro(k,e,u,y,escala,logo,salida=.1){
 poner(k.b,logo,(s,h,d)=>k.punto(desde(e,u-s,salida+d),h),0,y,escala)
}

// ---------- Tótem ----------
/** Aviso de dos caras: poste o zócalo, caja del color de la marca y logo por los dos lados.
 *  {p:[x,z], giro, alto, ancho, fondo, color, base, logo:n=>piezas, escala, y0} · y0: altura del logo dentro del tótem. */
export function totem(k,{p,giro=0,alto=9,ancho=3,fondo=.7,color='#e8e9e7',base=0,logo,escala=1,y0=alto*.7}){
 const u=[cos(giro),sin(giro)],v=[-u[1],u[0]],Q=(a,c)=>[p[0]+u[0]*a+v[0]*c,p[1]+u[1]*a+v[1]*c],y=k.altura(...p)
 const caja=(l,w)=>[Q(-l/2,-w/2),Q(l/2,-w/2),Q(l/2,w/2),Q(-l/2,w/2)]
 if(base){const g=min(.5,ancho*.2);for(const s of [-1,1]){const c=Q(s*(ancho/2-g),0);k.prisma([[-g/2,-g/2],[g/2,-g/2],[g/2,g/2],[-g/2,g/2]].map(([a,d])=>[c[0]+u[0]*a+v[0]*d,c[1]+u[1]*a+v[1]*d]),y-.4,base+.4,'#6f7476')}}
 k.prisma(caja(ancho,fondo),y+(base||-.4),alto-(base||-.4),color)
 if(!logo)return
 for(const s of [-1,1]){const e=borde(Q(-s*ancho/2,-s*fondo/2),Q(s*ancho/2,-s*fondo/2));ponerEnMuro(k,e,ancho/2,y+y0,escala,logo(k.n),.03)}
}

// ---------- Carritos ----------
/** Una fila de carritos encajados que empieza en p y avanza hacia giro (0 mira a +x). Sólo de cerca. */
export function* filaCarritos(k,p,giro,cuantos,manija='#c5232d',suelo=.2){
 if(k.n<2)return
 const u=[cos(giro),sin(giro)],v=[-u[1],u[0]],y=k.altura(...p)+suelo
 for(let i=0;i<cuantos;i++){
  const P=(a,c,h)=>{const s=i*.3+a;return k.punto([p[0]+u[0]*s+v[0]*c,p[1]+u[1]*s+v[1]*c],y+h)}
  const cara=(q,c)=>{k.b.face('solid',q,c);k.b.face('solid',[...q].reverse(),c)}
  // Canasta en cuña: más alta y ancha del lado de la manija.
  const A=[[0,-.27,.52],[0,.27,.52],[.82,.2,.6],[.82,-.2,.6]],B=[[-.04,-.29,1],[-.04,.29,1],[.92,.23,.92],[.92,-.23,.92]]
  for(const [m,n] of [[1,2],[2,3],[3,0]])if(m!==2||i===cuantos-1)cara([P(...A[m]),P(...A[n]),P(...B[n]),P(...B[m])],i%2?'#a9afb2':'#b7bcbe')
  k.b.face('solid',[P(...A[0]),P(...A[1]),P(...A[2]),P(...A[3])],'#8d9396')
  k.b.rod('solid',manija,P(-.12,-.27,1.02),P(-.12,.27,1.02),.028,.028,4)
  for(const c of [-.24,.24]){k.b.rod('solid','#8d9396',P(-.08,c,1),P(.08,c,.12),.016,.016,3);if(i===cuantos-1)k.b.rod('solid','#8d9396',P(.08,c,.12),P(.8,c*.8,.12),.016,.016,3)}
  if(i%4===3)yield
 }
}
/** Corral del parqueadero: barandas en U, aviso de la marca y carritos adentro. Mide 5 × 2 m. */
export function* corralCarritos(k,p,giro,marca,suelo=.2){
 if(!k.n)return
 const u=[cos(giro),sin(giro)],v=[-u[1],u[0]],Q=(a,c)=>[p[0]+u[0]*a+v[0]*c,p[1]+u[1]*a+v[1]*c],y=k.altura(...p)+suelo,c='#8f9698'
 for(const h of k.n===2?[.45,.95]:[.95]){k.rod(Q(-2.5,-1),Q(2.5,-1),y+h,y+h,.03,c);k.rod(Q(-2.5,1),Q(2.5,1),y+h,y+h,.03,c);k.rod(Q(2.5,-1),Q(2.5,1),y+h,y+h,.03,c)}
 for(const [a,d] of [[-2.5,-1],[-2.5,1],[2.5,-1],[2.5,1]])k.rod(Q(a,d),Q(a,d),y-.2,y+(a>0?2.2:.98),.035,c)
 k.prisma([Q(2.45,-1),Q(2.55,-1),Q(2.55,1),Q(2.45,1)],y+1.6,.6,marcas[marca].color)
 yield
 yield* filaCarritos(k,Q(-1.6,-.45),giro,8,marcas[marca].manija,suelo);yield* filaCarritos(k,Q(-1.2,.45),giro,6,marcas[marca].manija,suelo)
}

// ---------- Parqueadero ----------
const modelos=['duster1','logan2','picanto3','swift','mazda3','corollacross','twingo','grandi10','hb20','sportage4','tucson','cx5','corsa','polo','symbol','ecosport','vitara','hilux8','prado150','dolphin','spin']
const pinturas=[0xe9e9e6,0xe9e9e6,0xd9dadb,0xa5a9ac,0xa5a9ac,0x5b6064,0x2a2c2f,0x2a2c2f,0x17181a,0x8e1f1f,0x27405f,0x6b5a45,0x7c1f27]
const azar=(x,z,k)=>{const h=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return h-floor(h)}
export const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
export function dentro(r,x,z){
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}
 return d
}
/** Datos de un parqueadero.
 *  pisos: polígonos de asfalto. filas: [a, b, lados, lleno] · a→b es la línea que separa las dos hileras (lados 2) o el
 *  fondo de una sola: 1 la pone a la derecha de a→b vista en el mapa y -1 a la izquierda; lleno va de 0 a 1.
 *  Devuelve {id,pisos,cajones,cupos,raya}; pásalo en `parqueaderos` para que el juego registre los cupos. */
export function lote({id,pisos,filas,raya='#e4e4dc',suelo=.2,tono='#b3b3b7',postes=[],paso=2.5,largo=5}){
 const cajones=[]
 for(const [a,b,lados,lleno=.6] of filas){
  const l=hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],v=[-u[1],u[0]],m=floor(l/paso+.01)
  for(const f of lados===2?[-1,1]:[lados])for(let i=0;i<m;i++){
   const s=(i+.5)*paso,x=a[0]+u[0]*s+v[0]*largo/2*f,z=a[1]+u[1]*s+v[1]*largo/2*f,g=azar(x,z,8)<.8?f:-f
   const R=d=>[[a[0]+u[0]*d,a[1]+u[1]*d],[a[0]+u[0]*d+v[0]*largo*f,a[1]+u[1]*d+v[1]*largo*f]]
   cajones.push({x,z,a:atan2(-v[0]*g,v[1]*g),ocupado:azar(x,z,1)<lleno,rayas:i===m-1?[R(i*paso),R((i+1)*paso)]:[R(i*paso)],tope:[a[0]+u[0]*s+v[0]*.7*f,a[1]+u[1]*s+v[1]*.7*f,atan2(u[1],u[0])]})
  }
 }
 const cupos=cajones.map(c=>cupo(c.x,c.z,c.a,{ocupado:c.ocupado,modelo:modelos[floor(azar(c.x,c.z,2)*modelos.length)],color:pinturas[floor(azar(c.x,c.z,3)*pinturas.length)]}))
 return {id,suelo,cupos,pisos,cajones,raya,tono,postes}
}
/** Piso, postes de luz, carros quietos y, de cerca, rayas y topellantas del lote que caen en la celda. */
export function* dibujarLote(k,s,L,celda,mats){
 for(const p of L.pisos)if(celdaDe(p.reduce((a,q)=>[a[0]+q[0]/p.length,a[1]+q[1]/p.length],[0,0]))===celda)yield* explanada(s,p,L.suelo,L.tono,'road')
 const mios=L.cajones.filter(c=>celdaDe([c.x,c.z])===celda)
 if(k.n===2)for(const [i,c] of mios.entries()){
  for(const r of c.rayas)s.strip(...r,.11,L.suelo+.02,L.raya,'solid',true)
  const [x,z,g]=c.tope,y=k.altura(x,z)+L.suelo+.04;k.b.rod('solid','#c9ab3f',k.punto([x-cos(g)*.8,z-sin(g)*.8],y),k.punto([x+cos(g)*.8,z+sin(g)*.8],y),.1,.1,3)
  if(i%10===9)yield
 }
 if(k.n)for(const q of L.postes)if(celdaDe(q)===celda){
  const [x,z,h=9]=q,y=k.altura(x,z);k.rod([x,z],[x,z],y,y+h,.09,'#8d9392')
  for(let i=0;i<4;i++){const t=i*PI/2+.4;k.rod([x,z],[x+cos(t)*.9,z+sin(t)*.9],y+h-.1,y+h+.1,.03,'#8d9392');k.b.box('solid','#d9dcdb',x+cos(t)*1.05,y+h+.08-k.altura(x+cos(t)*1.05,z+sin(t)*1.05),z+sin(t)*1.05,.5,.1,.26,t)}
  yield
 }
 const autos=[]
 for(const q of L.cupos)if(q.ocupado&&celdaDe([q.x,q.z])===celda&&autoReal(q.modelo,false))autos.push([q.x,q.z,q.a,L.suelo,q.modelo,q.color,0,q])
 if(autos.length&&mats&&k.b.g)yield* instanciarAutos(k.b,k.T,mats,k.altura,autos,k.n,null,'Parqueadero de '+L.id)
}

// ---------- Cuerpos ----------
export const lados=p=>p.map((a,i)=>borde(a,p[(i+1)%p.length]))
/** Nave de un almacén: muros con zócalo y remate, y cubierta hundida tras el antepecho.
 *  {p, h, muro, material, techo, antepecho, zocalo, lucernas:[a,b,paso]} · devuelve los bordes de sus caras. */
export function* nave(k,{p,h,muro='#d9d9d4',material='solid',techo='#d5d7d6',antepecho=.9,zocalo='#8d8f8e',remate=muro,y}){
 const q=horario(p),y0=y??k.altura(...q.reduce((a,c)=>[a[0]+c[0]/q.length,a[1]+c[1]/q.length],[0,0]))+.18,L=lados(q)
 // El suelo del juego tiene lomas que allá no existen: el muro baja hasta el punto más hondo del borde.
 const pie=min(y0,...q.map(c=>k.altura(...c)))-.4
 for(const e of L){
  k.paño(e,0,e.largo,pie,y0+h-pie,muro,material)
  if(k.n&&zocalo)k.paño(e,0,e.largo,pie,y0+.5-pie,zocalo,'solid',.04)
  if(k.n&&e.largo>1.2){
   // Cara interior y grueso del antepecho.
   const a=desde(e,0,-.3),c=desde(e,e.largo,-.3)
   k.b.face('solid',[k.punto(a,y0+h-antepecho),k.punto(c,y0+h-antepecho),k.punto(c,y0+h),k.punto(a,y0+h)],'#b9bbb9')
   k.b.face('solid',[k.punto(e.q,y0+h),k.punto(e.a,y0+h),k.punto(a,y0+h),k.punto(c,y0+h)],remate)
  }
  yield
 }
 k.piso(q,techo,()=>y0+h-(k.n?antepecho:0));yield
 return {q,L,y:y0}
}
/** Franjas de una cubierta (juntas, tejas claras o lucernas) entre dos lados opuestos: a→b y d→c. */
export function* franjas(k,[a,b,c,d],y,cuantas,ancho,color){
 if(k.n)for(let i=1;i<cuantas;i++){
  const p=entre(a,b,i/cuantas),q=entre(d,c,i/cuantas),l=hypot(b[0]-a[0],b[1]-a[1])||1,w=[(b[0]-a[0])/l*ancho/2,(b[1]-a[1])/l*ancho/2]
  k.piso([[p[0]-w[0],p[1]-w[1]],[p[0]+w[0],p[1]+w[1]],[q[0]+w[0],q[1]+w[1]],[q[0]-w[0],q[1]-w[1]]],color,()=>y)
  if(i%8===7)yield
 }
}
/** Ventanal con parales: de u a v, desde y hasta y+h, con montantes cada `paso`. */
export function ventanal(k,e,u,v,y,h,{paso=2.4,cruces=1,vidrio='#4d626b',marco='#d6d9d8',salida=.05}={}){
 k.paño(e,u,v,y,h,vidrio,k.n?'glass':'solid',salida)
 if(k.n<2)return
 const m=max(1,round((v-u)/paso));for(let i=0;i<=m;i++){const a=u+(v-u)*i/m;k.paño(e,max(u,a-.05),min(v,a+.05),y,h,marco,'solid',salida+.05)}
 for(let i=0;i<=cruces+1;i++)k.paño(e,u,v,y+(h-.09)*i/(cruces+1),.09,marco,'solid',salida+.05)
}

// ---------- Sitio ----------
/** Lo que un módulo de tiendas necesita para sembrarse en la ciudad.
 *  predios: id → huella (null lo quita) · pisos: id → pisos · lotes: los de lote() · otras: celdas donde sólo se quitan predios. */
export function sede({predios,pisos={},lotes,nombre,otras=[],quitar=[]}){
 const suelos=[...lotes.flatMap(l=>l.pisos),...quitar],huellas=Object.entries(predios).filter(([,p])=>p),deId=new Map(huellas.map(([id,p])=>[+id,celdaDe(centro(p))]))
 const celdas=[...new Set([...otras,...deId.values(),...suelos.map(p=>celdaDe(centro(p))),...lotes.flatMap(l=>l.cajones.map(c=>celdaDe([c.x,c.z])))])]
 const cerca=(x,z,r)=>r.some((a,i)=>{const b=r[(i+1)%r.length],u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)<1.6})
 // El predio conserva su número con la huella corregida; así ningún otro sistema le pone edificio encima.
 function arboladoOnce(id,d){
  if(!celdas.includes(id)||d[2].some(z=>z[3]===nombre))return
  const antes=new Map(d[1].map(p=>[p[0],p]))
  d[1]=d[1].filter(p=>!(p[0] in predios))
  for(const [n,c] of deId)if(c===id){const v=antes.get(n);d[1].push([n,pisos[n]??v?.[1]??2,v?.[2]??6,horario(predios[n]).map(q=>[...q]),[]])}
  d[3]=d[3].filter(([x,z])=>!suelos.some(p=>dentro(p,x,z))&&!huellas.some(([,p])=>dentro(p,x,z)||cerca(x,z,p)))
  const previo=d[0].sinAnden
  // Cinco metros hacia adentro: la retícula del suelo va en cuadros grandes y dejaba dientes de pasto en los bordes.
  d[0].sinAnden=(x,z)=>previo?.(x,z)||suelos.some(p=>dentro(p,x-5,z-5)&&dentro(p,x+5,z-5)&&dentro(p,x+5,z+5)&&dentro(p,x-5,z+5))
  d[2].push([5,[],'mapa',nombre])
 }
 return {celdas,deId,arboladoOnce,sustituye:id=>deId.has(id)}
}
// Borde a→b con la cara hacia el lado contrario del punto c.
export const frente=(a,b,c)=>{const e=borde(a,b);return (a[0]-c[0])*e.uz-(a[1]-c[1])*e.ux>0?e:borde(b,a)}
export const caja=(k,p,y,h,c,t=c,m='solid')=>k.prisma(horario(p),y,h,c,t,m)
/** Fachada de a hacia b que da la espalda a c. u se mide desde a y las alturas desde y. */
export function cara(k,a,b,c,y){
 const e=frente(a,b,c),W=e.largo,d=hypot(e.a[0]-a[0],e.a[1]-a[1])<.1,U=u=>d?u:W-u,lados=(u,v)=>[max(0,min(U(u),U(v))),min(W,max(U(u),U(v)))]
 return {e,W,y,
  paño:(u,v,h0,h1,col,z=.1,m='solid')=>k.paño(e,...lados(u,v),y+h0,h1-h0,col,m,z),
  vidrio:(u,v,h0,h1,z=.1,col='#46565d')=>k.paño(e,...lados(u,v),y+h0,h1-h0,col,k.n?'glass':'solid',z),
  vitrina:(u,v,h0,h1,o)=>ventanal(k,e,...lados(u,v),y+h0,h1-h0,o),
  logo:(u,h,s,f,z=.12)=>ponerEnMuro(k,e,U(u),y+h,s,f(k.n),z),
  caja:(u,s,w,l,h0,h1,col,techo=col,m='solid')=>caja(k,recta(e,U(u),s,w,l),y+h0,h1-h0,col,techo,m),
  en:(u,s=0)=>desde(e,U(u),s)}
}
/** Cubierta de una estación de servicio sobre cuatro columnas, con franja de color y surtidores. quad: a,b a lo largo. */
export const columnasDe=([a,b,c,d])=>[.2,.8].map(t=>entre(entre(a,b,t),entre(d,c,t),.5))
export function gasolinera(k,quad,color='#e8e9e7',franja='#c9252b'){
 const y=max(...quad.map(q=>k.altura(...q)))+4.7
 caja(k,quad,y,.75,color,'#d3d6d4')
 if(k.n)for(const [i,q] of quad.entries()){const e=frente(q,quad[(i+1)%4],centro(quad));k.paño(e,0,e.largo,y+.12,.3,franja,'solid',.03)}
 for(const q of columnasDe(quad)){
  const g=k.altura(...q);k.rod(q,q,g-.2,y,.2,'#c9cccb')
  if(k.n){const e=borde(quad[0],quad[1]),s=borde(q,[q[0]+e.ux,q[1]+e.uz]);caja(k,recta(s,0,0,4.4,1.1),g-.3,.45,'#bdb9ae');for(const u of [-1.4,1.4])caja(k,recta(s,u,0,.95,.55),g+.1,1.75,color,franja)}
 }
}
