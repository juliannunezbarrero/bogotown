// Dibujo del teleférico y del funicular de Monserrate: estaciones, pilona, cables, riel, túnel, cabinas y vagones.
// Las medidas y los pisos son los de monserrateLineas.js.
import {T,F,CARRIL,COLGANTE,PILONA,CRUCE,cable,cotaRiel,desvio,cintas,losasEstacion,macizos,tel,fun,EXIT_T} from './monserrateLineas.js'
import {FUNICULAR,TELEFERICO} from './monserrateLineasDatos.js'
const {abs,atan,atan2,ceil,cos,floor,hypot,max,min,sin,PI}=Math
const BLANCO=0xf1eee6,ZOCALO=0xb5532f,TEJA=0xa65d45,INOX=0xb9bfc1,ACERO=0xc9cdcd,BALDOSA=0xb0705a,CONCRETO=0xa9a79e,VIDRIO=0x26343a
const [ABAJO,ARRIBA]=TELEFERICO.piso,RELLANO=FUNICULAR.rellano
// Utilidades en el sistema de una línea: t a lo largo, d a la derecha, y absoluta.
function obra(b,L,altura){
 const p=(t,d,y)=>{const [x,z]=L.xz(t,d);return [x,y,z]},giro=atan2(L.v,L.u)
 const caja=(m,c,t0,t1,d0,d1,y0,y1)=>{const [x,z]=L.xz((t0+t1)/2,(d0+d1)/2);b.box(m,c,x,(y0+y1)/2,z,t1-t0,y1-y0,d1-d0,giro)}
 const barra=(c,a,e,r,n=6)=>b.rod('solid',c,p(...a),p(...e),r,r,n)
 // Cara vista por los dos lados: `solid` ya se pinta así; en las demás va dos veces.
 const cara=(m,c,q,uv)=>{const v=q.map(a=>p(...a));b.face(m,v,c,uv);if(m!=='solid'&&m!=='pavers')b.face(m,v.slice().reverse(),c,uv)}
 // Baranda de acero inoxidable entre dos puntos [t,d,y].
 function baranda(a,e,h=1.05,c=INOX){
  const l=hypot(e[0]-a[0],e[1]-a[1]),n=max(1,ceil(l/1.4)),q=(k,s)=>[a[0]+(e[0]-a[0])*k/n,a[1]+(e[1]-a[1])*k/n,a[2]+(e[2]-a[2])*k/n+s]
  for(let k=0;k<=n;k++)barra(c,q(k,-.05),q(k,h),.026)
  for(const s of [h,h*.55,h*.2])barra(c,q(0,s),q(n,s),s===h?.032:.016,5)
 }
 // Losa con canto y faldón hasta el terreno.
 function losa(t0,t1,d0,d1,y0,y1,m='pavers',c=BALDOSA,hondo=.2){
  const uv=[t0*.4,d0*.4,t0*.4,d1*.4,t1*.4,d1*.4,t1*.4,d0*.4]
  cara(m,c,[[t0,d0,y0],[t0,d1,y0],[t1,d1,y1],[t1,d0,y1]],uv)
  const n=max(1,ceil((t1-t0)/3)),f=(t,d)=>min(y0+(y1-y0)*(t-t0)/(t1-t0)-hondo,altura(...L.xz(t,d))-.4)
  for(const [d,s] of [[d0,0],[d1,1]])for(let i=0;i<n;i++){
   const a=t0+(t1-t0)*i/n,e=t0+(t1-t0)*(i+1)/n,ya=y0+(y1-y0)*i/n,ye=y0+(y1-y0)*(i+1)/n,q=[[a,d,f(a,d)],[e,d,f(e,d)],[e,d,ye],[a,d,ya]]
   cara('cement',CONCRETO,s?q:q.reverse())
  }
  for(const [t,y,s] of [[t0,y0,0],[t1,y1,1]]){const q=[[t,d0,f(t,d0)],[t,d1,f(t,d1)],[t,d1,y],[t,d0,y]];cara('cement',CONCRETO,s?q.reverse():q)}
 }
 // Escalones a la vista entre t0 y t1, tendidos sobre la misma rasante del piso.
 function escalones(t0,t1,d0,d1,y0,y1,c=CONCRETO,huella=.16){
  const n=max(1,Math.round(abs(y1-y0)/huella))
  for(let i=0;i<n;i++){const a=t0+(t1-t0)*i/n,e=t0+(t1-t0)*(i+1)/n,y=max(y0,y1)===y1?y0+(y1-y0)*(i+1)/n:y0+(y1-y0)*i/n;caja('cement',i%2?c:0x9b998f,a,e,d0,d1,min(y0+(y1-y0)*i/n,y0+(y1-y0)*(i+1)/n)-.5,y)}
 }
 return {p,caja,barra,cara,baranda,losa,escalones,suelo:(t,d)=>altura(...L.xz(t,d))}
}
// Muro de ladrillo pintado de blanco, con las hiladas apenas marcadas a la altura de la vista.
function muro(o,t0,t1,d0,d1,y0,y1,zocalo=null){
 o.caja('solid',BLANCO,t0,t1,d0,d1,y0,y1)
 const e=.006,b=max(y0,y1-9.2);for(let y=b+.3;y<y1;y+=.3)o.caja('solid',0xdcd8cc,t0-e,t1+e,d0-e,d1+e,y,y+.018)
 if(zocalo!==null)o.caja('solid',ZOCALO,t0-.02,t1+.02,d0-.02,d1+.02,y0,zocalo)
}
// Muro de contención al borde de un corte: de la base hasta el terreno. Se ve por los dos lados.
function contener(o,a,e,base,c=0x9a968b){
 const n=max(1,ceil(hypot(e[0]-a[0],e[1]-a[1])/2)),q=i=>[a[0]+(e[0]-a[0])*i/n,a[1]+(e[1]-a[1])*i/n]
 for(let i=0;i<n;i++){const [t,d]=q(i),[T1,D1]=q(i+1),h=o.suelo(t,d)+.3,g=o.suelo(T1,D1)+.3;if(max(h,g)<base)continue
  const v=[[t,d,base-.3],[T1,D1,base-.3],[T1,D1,max(base,g)],[t,d,max(base,h)]];o.cara('cement',c,v);o.cara('cement',c,v.slice().reverse())}
}
function tejado(o,t0,t1,d0,d1,y,alto,vuelo=.6){
 t0-=vuelo;t1+=vuelo;d0-=vuelo;d1+=vuelo
 const largo=t1-t0>d1-d0,m=largo?(d0+d1)/2:(t0+t1)/2,k=min(largo?(t1-t0)/2:(d1-d0)/2,(largo?d1-d0:t1-t0)/2)*.75
 const A=[t0,d0,y],B=[t1,d0,y],C=[t1,d1,y],D=[t0,d1,y],E=largo?[t0+k,m,y+alto]:[m,d0+k,y+alto],G=largo?[t1-k,m,y+alto]:[m,d1-k,y+alto],uv=[0,0,5,0,4,2,1,2],tri=[0,0,3,0,1.5,2]
 if(largo){o.cara('clay',TEJA,[E,G,B,A],uv);o.cara('clay',TEJA,[D,C,G,E],uv);o.cara('clay',TEJA,[A,D,E],tri);o.cara('clay',TEJA,[C,B,G],tri)}
 else{o.cara('clay',TEJA,[A,D,G,E],uv);o.cara('clay',TEJA,[E,G,C,B],uv);o.cara('clay',TEJA,[B,A,E],tri);o.cara('clay',TEJA,[D,C,G],tri)}
 o.cara('solid',0x7b5a45,[A,B,C,D])
}
function ventanas(o,t0,t1,d,y,n,s){
 for(let i=0;i<n;i++){const t=t0+(t1-t0)*(i+.5)/n;o.caja('solid',0x6d4a38,t-.75,t+.75,d-.05*s,d+.05*s,y,y+1.5);o.caja('solid',VIDRIO,t-.65,t+.65,d-.07,d+.07,y+.1,y+1.4)}
}
// Silueta del cerro en verde, naranja y azul: la marca de las cabinas. Sin las letras.
function marca(cara,x,y,k){
 const v=[[-.5,0],[-.42,.28],[-.3,.52],[-.22,.86],[-.12,.8],[-.05,0]],n=[[-.05,0],[-.12,.8],[-.02,.72],[.06,.6],[.02,.3],[.08,0]],a=[[.08,0],[.02,.3],[.06,.6],[.1,.78],[.14,1],[.18,.78],[.26,.5],[.38,.28],[.5,0]]
 for(const [f,c] of [[v,0x7fae3c],[n,0xe2641f],[a,0x24529c]])for(let i=1;i<f.length-1;i++)cara([f[0],f[i],f[i+1]].map(q=>[x+q[0]*k,y+q[1]*k]),c)
}

// ---------- Estación de abajo ----------
export function dibujarAbajo(b,altura){
 const o=obra(b,T,altura),y=ABAJO,h=y+8.6
 for(const ruta of cintas)for(let i=1;i<ruta.length;i++){
  // Escalera de baldosa: cada tramo en su propio eje.
  const [x,z,ya,w]=ruta[i-1],[X,Z,ye]=ruta[i],l=hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l,L={u,v,xz:(t,d)=>[x+u*t-v*d,z+v*t+u*d]},e=obra(b,L,altura)
  const n=max(1,Math.round(abs(ye-ya)/.16))
  for(let k=0;k<n;k++){const a=l*k/n,c=l*(k+1)/n,s=ya+(ye-ya)*(k+1)/n;e.caja('pavers',k%2?BALDOSA:0xa5674f,a,c+.02,-w,w,s-.9,s)}
  for(const d of [-w,w]){const m=i>1&&ruta===cintas[1]?.7:0;if(l>2)e.baranda([.5+m,d,ya+(ye-ya)*(.5+m)/l],[l-.6,d,ye-(ye-ya)*.6/l])}
 }
 o.losa(16.4,25.4,-1.56,1.56,y,y);o.losa(16.4,19.4,-4.6,-1.56,y,y);o.losa(16.4,19.4,1.56,4.6,y,y)
 // Foso de las cabinas.
 for(const s of [-1,1])o.caja('cement',0x8f8d86,19.4,28,min(s*1.56,s*4.6),max(s*1.56,s*4.6),y-1.6,y-1.45)
 for(const s of [-1,1])muro(o,16.2,27,min(s*4.6,s*4.95),max(s*4.6,s*4.95),y-3.2,h)
 for(const [a,e] of [[-4.95,-1.5],[1.5,4.95]])muro(o,16.1,16.4,a,e,y-3,h-.2)
 o.caja('solid',BLANCO,16.1,16.4,-1.5,1.5,y+2.6,h-.2)
 o.caja('solid',0xe7e4dc,15.9,22.6,-5.1,5.1,h-.2,h+.1);tejado(o,16.2,22.4,-4.9,4.9,h+.1,1.5,.5)
 contener(o,[27.95,-4.8],[27.95,4.8],y-1.5);for(const s of [-1,1])contener(o,[26.9,s*4.72],[28,s*4.72],y-1.5)
 // Boca abierta al cerro: pórtico blanco con travesaño, como en la foto.
 for(const d of [-1.62,1.62])o.caja('solid',0xe9ebe9,26.6,26.9,d-.14,d+.14,y-2.6,h)
 for(const a of [h-.35,y+3.4])o.caja('solid',0xe9ebe9,26.6,26.9,a>y+5?-4.7:-1.62,a>y+5?4.7:1.62,a,a+.3)
 for(const s of [-1,1]){o.baranda([19.5,s*1.5,y],[21.3,s*1.5,y]);o.baranda([22.7,s*1.5,y],[25.3,s*1.5,y]);o.baranda([19.42,s*1.7,y],[19.42,s*4.5,y])}
 o.baranda([25.35,-1.5,y],[25.35,1.5,y])
 castillete(o,24.2,cable(24.2),y-1.4)
 // Funicular: foso, andén escalonado y cobertizo de arcos naranja.
 const f=obra(b,F,altura),piso=t=>cotaRiel(t)+FUNICULAR.alza
 f.escalones(3.6,14.4,1.3,3.1,piso(3.6),piso(14.4));f.baranda([3.6,3.05,piso(3.6)],[7.3,3.05,piso(7.3)]);f.baranda([10,3.05,piso(10)],[14.4,3.05,piso(14.4)]);f.baranda([3.6,1.4,piso(3.6)],[3.6,3.05,piso(3.6)]);f.baranda([14.4,1.4,piso(14.4)],[14.4,3.05,piso(14.4)])
 for(const s of [-1,1])for(let t=2.6;t<27;t+=3.05)f.cara('cement',0x8a887f,[[t,s*1.42,cotaRiel(t)-.6],[t+3.05,s*1.42,cotaRiel(t+3.05)-.6],[t+3.05,s*1.42,max(cotaRiel(t+3.05),f.suelo(t+3.05,s*1.5)+.2)],[t,s*1.42,max(cotaRiel(t),f.suelo(t,s*1.5)+.2)]].slice()[s>0?'slice':'reverse']())
 f.caja('cement',0x8a887f,2.4,2.7,-1.45,1.45,cotaRiel(2.6)-.6,piso(2.6)+.1)
 cobertizo(f,2.8,15,-1.7,3.5,piso)
}
// Torre de celosía que sostiene los cables en cada andén.
function castillete(o,t,y,base){
 for(const s of [-1,1]){
  const d=s*CARRIL
  for(const a of [-.45,.45])for(const e of [-.9,.9])o.barra(ACERO,[t+a,d+e*1.35,base],[t+a*.6,d+e*.35,y-.25],.075)
  for(let k=0;k<4;k++){const f=k/4,g=(k+1)/4,q=(f,e)=>[t,d+e*(1.21-.9*f),base+(y-base)*f];o.barra(ACERO,q(f,-1),q(g,1),.04,5);o.barra(ACERO,q(f,1),q(g,-1),.04,5)}
  o.caja('solid',ACERO,t-1,t+1,d-.3,d+.3,y-.28,y-.05)
 }
}
function cobertizo(f,t0,t1,d0,d1,piso){
 const n=3,c=(d0+d1)/2,w=(d1-d0)/2
 for(let i=0;i<=n;i++){
  const t=t0+(t1-t0)*i/n,y=piso(t)
  for(const d of [d0,d1])f.caja('solid',0xb0522f,t-.12,t+.12,d-.12,d+.12,y-1.4,y+2.7)
  for(let k=0;k<6;k++){const q=a=>[t,c-w*cos(a),y+2.65+1.05*sin(a)];f.barra(0xb0522f,q(k*PI/6),q((k+1)*PI/6),.1,5)}
  if(!i)continue
  const a=t0+(t1-t0)*(i-1)/n,ya=piso(a)
  for(let k=0;k<6;k++){const q=(t,y,g)=>[t,c-(w+.3)*cos(g),y+2.78+1.08*sin(g)];f.cara('solid',k===2||k===3?0xd9e2e2:0x9c5a43,[q(a,ya,k*PI/6),q(a,ya,(k+1)*PI/6),q(t,y,(k+1)*PI/6),q(t,y,k*PI/6)])}
 }
}

// ---------- Estación de arriba del teleférico ----------
export function dibujarTelArriba(b,altura){
 const o=obra(b,T,altura),y=ARRIBA,h=y+8.7,[,,,,,sy]=losasEstacion().find(q=>q[0]===T&&q[1]===613.1)
 // Los andenes son macizos hasta el fondo del foso: por debajo no queda nada en el aire.
 o.losa(613.2,622,-1.56,1.56,y,y,'pavers',BALDOSA,2.4);o.losa(619,626.7,-4.15,6.45,y,y,'pavers',BALDOSA,2.4)
 o.escalones(613.1,619.05,4.3,6.45,sy,y);o.losa(EXIT_T,613.2,4.5,6.45,sy,sy,'paving',0xb7ae9c,2.2)
 // Zócalo de concreto de la boca: del piso del foso hasta dentro de la ladera, a todo lo ancho.
 o.caja('cement',CONCRETO,612.7,613.1,-4.55,4.5,y-7,y-1.72);o.caja('cement',CONCRETO,612.9,613.15,4.3,6.75,y-7,sy-.03)
 // Foso: a nivel bajo las cabinas y tendido hasta la ladera en la boca.
 o.caja('cement',0x8f8d86,613,619,-4.2,4.2,y-1.9,y-1.75)
 for(let d=-4.3;d<6.6;d+=2.2)o.cara('cement',0x8f8d86,[[609.4,d,o.suelo(609.4,d)-.15],[609.4,d+2.2,o.suelo(609.4,d+2.2)-.15],[613.2,d+2.2,y-1.75],[613.2,d,y-1.75]])
 for(const d of [-4.35,6.7])contener(o,[609.4,d],[613,d],y-5)
 contener(o,[609.42,-4.35],[609.42,6.7],y-7)
 // Muros altos de la boca, corredor de salida y fondo.
 muro(o,612.6,627,-4.55,-4.2,y-7,h);muro(o,612.6,621,4.02,4.3,y-7,h);muro(o,623.6,627,4.02,4.3,y-1,h);o.caja('solid',BLANCO,621,623.6,4.02,4.3,y+2.3,h)
 muro(o,612.8,627,6.45,6.75,sy-5,y+3.4,y-.1);muro(o,626.7,627,-4.4,6.7,y-1,h)
 o.caja('solid',0xe7e4dc,612.8,626.9,4.1,6.7,y+2.75,y+2.95);o.caja('solid',0xe7e4dc,617.5,627,-4.5,4.3,h-.25,h)
 tejado(o,617.4,627,-4.5,4.3,h,1.5,.5);tejado(o,612.8,627,4.3,6.9,y+2.95,.8,.35)
 // Marco de la puerta del corredor hacia la cumbre.
 for(const d of [4.45,6.4])o.caja('solid',0x6a4433,612.75,613,d-.09,d+.09,sy,sy+2.35)
 o.caja('solid',0x6a4433,612.75,613,4.36,6.49,sy+2.35,sy+2.55);o.caja('solid',BLANCO,612.75,613,4.3,6.6,sy+2.55,y+2.8)
 for(const s of [-1,1]){o.baranda([613.6,s*1.5,y],[615.7,s*1.5,y]);o.baranda([616.95,s*1.5,y],[618.9,s*1.5,y]);o.baranda([619.05,s*1.7,y],[619.05,s*4.05,y])}
 o.baranda([613.25,-1.5,y],[613.25,1.5,y]);o.baranda([EXIT_T+.1,4.6,sy],[EXIT_T+.1,5.4,sy])
 castillete(o,620.4,cable(616.3),y)
 // Cuerpo de la casa ladera arriba y la vecina (OSM 99625009 y 679538020).
 cuerpo(o,627,641.2,-4.4,4.3,h-.6,3);cuerpo(o,613,626.2,6.75,15.3,y+5.4,4);ventanas(o,628,640.5,-4.42,612.3,5,-1);ventanas(o,628,640.5,4.32,612.3,5,1)
}
function cuerpo(o,t0,t1,d0,d1,y,n){
 let s=1e9,m=-1e9;for(let i=0;i<=4;i++)for(let j=0;j<=4;j++){const h=o.suelo(t0+(t1-t0)*i/4,d0+(d1-d0)*j/4);s=min(s,h);m=max(m,h)}
 y=max(y,m+3.2)
 o.caja('solid',BLANCO,t0,t1,d0,d1,s-1,y);tejado(o,t0,t1,d0,d1,y,1.9,.7)
 ventanas(o,t0+.6,t1-.6,d1+.02,y-2.3,n,1)
 for(let i=0;i<n;i++){const d=d0+(d1-d0)*(i+.5)/n;o.caja('solid',0x6d4a38,t0-.05,t0+.03,d-.7,d+.7,y-2.3,y-.8);o.caja('solid',VIDRIO,t0-.07,t0+.03,d-.6,d+.6,y-2.2,y-.9)}
}

// ---------- Estación de arriba del funicular ----------
export function dibujarFunArriba(b,altura){
 const o=obra(b,F,altura),y=RELLANO,piso=t=>cotaRiel(t)+FUNICULAR.alza,a=622.2,e=FUNICULAR.remate
 o.escalones(a,e+.05,-3.1,-1.3,piso(a),piso(e));o.losa(e,638,-9,-1.2,y,y,'paving',0xb7ae9c)
 contener(o,[637.95,-9],[637.95,-2.3],y);contener(o,[e-.05,-9],[e-.05,-3.1],y)
 o.losa(e+.05,637.7,-1.2,1.75,y,y,'paving',0xb7ae9c)
 // Muros del foso: contienen la ladera a los dos lados del vagón.
 for(const [d,c] of [[-3.25,-3.1],[1.5,1.65]])for(let t=618.5;t<632;t+=2.25){const q=[[t,(d+c)/2,cotaRiel(t)-1],[t+2.25,(d+c)/2,cotaRiel(t+2.25)-1],[t+2.25,(d+c)/2,y+1.2],[t,(d+c)/2,y+1.2]];o.cara('cement',0xa19c90,d<0?q:q.reverse())}
 o.caja('solid',BLANCO,618.2,618.55,-3.4,1.8,piso(618.5)+2.6,y+4.6)
 for(const d of [-3.3,1.6])o.caja('solid',BLANCO,618.2,632,d-.14,d+.14,y+.6,y+4.6)
 tejado(o,618.2,632.2,-3.45,1.75,y+4.6,1.5,.5)
 // Barandas del rellano; se sale por el costado norte, hacia el santuario.
 o.baranda([e+.1,-3.2,y],[e+.1,-8.85,y],1,0xb03a2a);o.baranda([637.6,-8.85,y],[637.6,-1.3,y],1,0xb03a2a);o.baranda([e+.12,-1.25,y],[e+.12,1.6,y],1,0xb03a2a);o.baranda([e+.2,-1.15,y],[637.6,-1.15,y],1,0xb03a2a);o.baranda([e+.1,-8.9,y],[634,-8.9,y],1,0xb03a2a)
 cuerpo(o,637.9,657,-2.4,6.4,y+4.2,4);cuerpo(o,634,663,6.6,31,y+3.6,6);o.caja('solid',ZOCALO,637.8,657.1,-2.5,6.4,y-6,y+1)
}

// ---------- Pilona y cables ----------
export function dibujarPilona(b,altura){
 const o=obra(b,T,altura),t=PILONA.t,y=PILONA.y,s=o.suelo(t,0)-.6
 const pata=(f,i,j)=>[t+i*(2.6-1.7*f),j*(2.7-1.75*f),s+(y-1.6-s)*f],n=7
 for(const i of [-1,1])for(const j of [-1,1])o.barra(0xd3d7d7,pata(0,i,j),pata(1,i,j),.13)
 for(let k=0;k<n;k++){const f=k/n,g=(k+1)/n
  for(const e of [-1,1]){for(const q of [1,-1]){o.barra(ACERO,pata(f,e,-q),pata(g,e,q),.06,5);o.barra(ACERO,pata(f,-q,e),pata(g,q,e),.06,5)}
   o.barra(ACERO,pata(g,e,-1),pata(g,e,1),.055,5);o.barra(ACERO,pata(g,-1,e),pata(g,1,e),.055,5)}}
 // Brazo y zapatas curvas donde se apoyan los cables.
 for(const e of [-.8,.8]){o.barra(0xd3d7d7,[t+e,-3.7,y-1],[t+e,3.7,y-1],.12);for(const q of [-1,1])o.barra(ACERO,[t+e,q*3.4,y-1],[t+e,q*.9,y-3.6],.09)}
 for(const q of [-1,1])for(let k=-4;k<4;k++){const z=k=>PILONA.y-.12-(k*k)*.045-(k<0?-k*.42:-k*.2)+(k<0?0:0);o.caja('solid',0xb3b8b9,t+k*1.05,t+k*1.05+1.07,q*CARRIL-.22,q*CARRIL+.22,min(cable(t+k*1.05),cable(t+(k+1)*1.05))-.5,min(cable(t+k*1.05),cable(t+(k+1)*1.05))-.06)}
 // Pasarela de mantenimiento y plumas de arriba.
 o.caja('solid',0x9fa5a6,t-1.6,t+1.6,-3.9,3.9,y-1.25,y-1.17);for(const e of [-1.55,1.55])o.baranda([t+e,-3.8,y-1.2],[t+e,3.8,y-1.2],1,ACERO)
 for(const e of [-1,1]){o.barra(ACERO,[t,e*.9,y-1],[t,e*3,y+3.1],.09);o.barra(ACERO,[t,e*.9,y-1],[t,e*.6,y+3.1],.09)}
 o.barra(ACERO,[t,-3.3,y+3.1],[t,3.3,y+3.1],.1)
 for(const i of [-1,1])for(const j of [-1,1])o.caja('cement',CONCRETO,t+i*2.6-.7,t+i*2.6+.7,j*2.7-.7,j*2.7+.7,s-1.5,s+1)
}
export function dibujarCables(b,altura){
 const o=obra(b,T,altura),[t0,t1]=[17,620.5]
 for(const s of [-1,1])for(const [d,y,r] of [[-.16,0,.03],[.16,0,.03],[0,-.55,.018]])for(let t=t0;t<t1;){const e=min(t1,t+(abs(t-PILONA.t)<14?2:14));o.barra(0x3c4144,[t,s*CARRIL+d,cable(t)+y],[e,s*CARRIL+d,cable(e)+y],r,4);t=e}
}

// ---------- Vía del funicular ----------
export const TRAMO_RIEL=48,TRAMOS_RIEL=ceil(FUNICULAR.remate/TRAMO_RIEL)
export function dibujarRiel(b,k,altura){
 const o=obra(b,F,altura),a=max(2.7,k*TRAMO_RIEL),z=min(FUNICULAR.remate,(k+1)*TRAMO_RIEL),y=cotaRiel
 const paso=(t,f)=>{for(let e=t;e<z;e=min(z,e+2.4)){f(e,min(z,e+2.4));if(e+2.4>=z)break}}
 // Balasto con faldones, durmientes y riel de 1 m; doble en el cruce.
 paso(a,(t,e)=>{
  const tunel=t>=FUNICULAR.boca-1,w=t=>tunel?2:1.15+desvio(t),ds=tunel?0:1
  o.cara('cement',0x857f73,[[t,-w(t),y(t)-.16],[t,w(t),y(t)-.16],[e,w(e),y(e)-.16],[e,-w(e),y(e)-.16]])
  if(ds)for(const s of [-1,1]){const g=t=>min(y(t)-.3,o.suelo(t,s*(w(t)+.35))-.4),q=[[t,s*(w(t)+.25),g(t)],[e,s*(w(e)+.25),g(e)],[e,s*w(e),y(e)-.16],[t,s*w(t),y(t)-.16]];o.cara('cement',0x7a7468,s>0?q:q.reverse())}
  for(const s of [-1,1])if(s<0||desvio(t)>.05||desvio(e)>.05)for(const r of [-.5,.5])o.barra(0x6b5648,[t,s*desvio(t)+r,y(t)],[e,s*desvio(e)+r,y(e)],.045,4)
  o.barra(0x2e3133,[t,0,y(t)-.02],[e,0,y(e)-.02],.02,4)
  for(let i=t+.4;i<e;i+=.8)o.caja('solid',0x5c5046,i-.1,i+.1,-.85-desvio(i),.85+desvio(i),y(i)-.17,y(i)-.05)
 })
 // Escalerilla de servicio al costado, y postes cada 24 m.
 for(let t=max(30,ceil(a/24)*24);t<min(z,FUNICULAR.boca-8);t+=24){const s=o.suelo(t,3.4);o.barra(0x2c3a35,[t,3.4,s-.5],[t,3.4,s+5.2],.07);o.barra(0x2c3a35,[t,3.4,s+5],[t,2.3,s+5.1],.04,5);o.caja('solid',0x3f6d66,t-.2,t+.2,2.1,2.5,s+4.92,s+5.05)}
 if(z>FUNICULAR.boca)tubo(o,max(a,FUNICULAR.boca),min(z,618.4),altura)
 if(a<=FUNICULAR.boca&&z>FUNICULAR.boca)boca(o)
}
const ARCO=9,arco=(k,w,h)=>{const g=k*PI/ARCO;return [-w*cos(g),h+w*.86*sin(g)]}
function tubo(o,a,z){
 for(let t=a;t<z-.01;t=min(z,t+3)){
  const e=min(z,t+3),q=(t,d,h)=>[t,d,cotaRiel(t)+h]
  for(const s of [-1,1]){const c=[q(t,s*1.95,-.4),q(e,s*1.95,-.4),q(e,s*1.95,2.5),q(t,s*1.95,2.5)];o.cara('cement',0x6e6a62,s>0?c:c.reverse())}
  for(let k=0;k<ARCO;k++){const [d0,h0]=arco(k,1.95,2.5),[d1,h1]=arco(k+1,1.95,2.5);o.cara('cement',k%2?0x676359:0x716c62,[q(t,d0,h0),q(e,d0,h0),q(e,d1,h1),q(t,d1,h1)])}
  // Lomo del falso túnel mientras asoma sobre la ladera.
  if(t<424){const w=2.45,h=4.55,c=[q(t,-w,h),q(t,w,h),q(e,w,h),q(e,-w,h)];o.cara('cement',0x8d8574,c);for(const s of [-1,1]){const g=[q(t,s*w,-1),q(e,s*w,-1),q(e,s*w,h),q(t,s*w,h)];o.cara('cement',0x958b78,s>0?g:g.reverse())}}
  if(floor(t/3)%4===0)o.caja('warm',0xffffff,t+.3,t+1.1,-.06,.06,cotaRiel(t)+4.05,cotaRiel(t)+4.12)
 }
}
// Boca de piedra con arco. Alrededor, el corte del cerro con muros de contención.
function boca(o){
 const t=FUNICULAR.boca,y=cotaRiel(t),W=4.2,H=6.2
 const c=i=>[0x9a8f7b,0xa89c85,0x8c826f,0xb0a48c][i%4]
 for(let k=0;k<ARCO;k++){
  const [d0,h0]=arco(k,1.95,2.5),[d1,h1]=arco(k+1,1.95,2.5),f=k*PI/ARCO,g=(k+1)*PI/ARCO,b=a=>[max(-W,min(W,-cos(a)*9)),min(H,2.5+sin(a)*9)]
  const [e0,j0]=b(f),[e1,j1]=b(g);o.cara('cement',c(k*3),[[t-.05,d0,y+h0],[t-.05,d1,y+h1],[t-.05,e1,y+j1],[t-.05,e0,y+j0]].reverse())
 }
 for(const s of [-1,1]){const q=[[t-.05,s*1.95,y-.5],[t-.05,s*W,y-.5],[t-.05,s*W,y+2.5],[t-.05,s*1.95,y+2.5]];o.cara('cement',c(s+2),s>0?q.reverse():q)}
 o.caja('cement',0x857b69,t-.3,t+.4,-W-.2,W+.2,y+H,y+H+.35)
 for(const s of [-1,1])for(let a=395;a<t;a+=2.5){const e=min(t,a+2.5),h=t=>max(cotaRiel(t)+.1,o.suelo(t,s*2.6)+.35),q=[[a,s*2.35,cotaRiel(a)-.6],[e,s*2.35,cotaRiel(e)-.6],[e,s*2.35,h(e)],[a,s*2.35,h(a)]];o.cara('cement',c(a|0),s>0?q:q.reverse())}
}

// ---------- Cabina y vagón ----------
// En su propio sistema: x hacia arriba de la línea, z a la derecha, origen en el centro del piso.
function local(b){
 const caja=(c,x0,x1,z0,z1,y0,y1,m='solid')=>b.box(m,c,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0)
 const barra=(c,a,e,r,n=6)=>b.rod('solid',c,a,e,r,r,n)
 return {caja,barra}
}
export function dibujarCabina(b){
 const {caja,barra}=local(b),A=2.08,W=1.16,H=2.25,AZUL=0x2f86a8,NEGRO=0x1f2426
 caja(0x7d8284,-A,A,-W,W,-.16,-.01);caja(0x4e5355,-A+.05,A-.05,-W+.05,W-.05,-.012,0)
 // Faldón claro, franja de ventanas sin vidrio y techo azul de esquinas redondeadas.
 for(const s of [-1,1]){
  for(const [a,e] of [[-A,-.56],[.56,A]]){caja(0xeceeec,a,e,min(s*(W-.05),s*W),max(s*(W-.05),s*W),-.12,.82);caja(NEGRO,a,e,min(s*(W-.05),s*(W+.004)),max(s*(W-.05),s*(W+.004)),.82,.9)}
  for(const x of [-A+.04,-1.32,-.6,.6,1.32,A-.04])caja(NEGRO,x-.045,x+.045,min(s*(W-.07),s*W),max(s*(W-.07),s*W),.82,H-.12)
  caja(NEGRO,-A,A,min(s*(W-.07),s*W),max(s*(W-.07),s*W),H-.2,H-.02)
  caja(0xeceeec,s*A-.03,s*A+.03,-W,W,-.12,.82);caja(NEGRO,s*A-.035,s*A+.035,-W,W,.82,.9);caja(NEGRO,s*A-.03,s*A+.03,-W,W,H-.2,H-.02)
  for(const z of [-W+.04,-.38,.38,W-.04])caja(NEGRO,s*A-.03,s*A+.03,z-.045,z+.045,.82,H-.12)
  marca((q,c)=>b.face('solid',q.map(([u,v])=>[s*(A+.036),v,s*u]),c,[0,0,1,0,.5,1]),0,.08,.62)
  barra(INOX,[-A+.15,1,s*(W-.17)],[-.62,1,s*(W-.17)],.022);barra(INOX,[.62,1,s*(W-.17)],[A-.15,1,s*(W-.17)],.022);barra(INOX,[s*(A-.17),1,-W+.2],[s*(A-.17),1,W-.2],.022)
 }
 caja(AZUL,-A-.05,A+.05,-W-.05,W+.05,H-.04,H+.1);caja(AZUL,-A+.12,A-.12,-W+.12,W-.12,H+.1,H+.24);caja(0xdfe3e2,-A+.1,A-.1,-W+.1,W-.1,H-.06,H-.04)
 for(const x of [-1,1])barra(INOX,[x*1.15,0,x*.6],[x*1.15,H-.05,x*.6],.024)
 // Brazo de celosía y carro de rodadura. El brazo va del lado de afuera del cable.
 const y=COLGANTE,q=(f,i,j)=>[i*(1.25-.95*f),H+.2+(y-.45-H-.2)*f,j*(.75-.55*f)]
 for(const i of [-1,1])for(const j of [-1,1])barra(ACERO,q(0,i,j),q(1,i,j),.055)
 for(let k=0;k<4;k++)for(const s of [-1,1])for(const e of [-1,1]){barra(ACERO,q(k/4,s,-e),q((k+1)/4,s,e),.028,4);barra(ACERO,q(k/4,-e,s),q((k+1)/4,e,s),.028,4)}
 caja(0x8b9193,-1.7,1.7,-.2,.2,y-.5,y-.12);for(const x of [-1.45,-.95,-.45,.45,.95,1.45])for(const z of [-.16,.16])barra(0x3a3f41,[x,y+.12,z-.05],[x,y+.12,z+.05],.15,10)
}
export function dibujarPuertaCabina(b,s){
 const {caja}=local(b),W=1.16
 caja(0xeceeec,-.27,.27,min(s*(W+.02),s*(W+.06)),max(s*(W+.02),s*(W+.06)),-.1,.82);for(const x of [-.25,.25])caja(0x1f2426,x-.03,x+.03,min(s*(W+.02),s*(W+.06)),max(s*(W+.02),s*(W+.06)),.82,2.12);caja(0x1f2426,-.27,.27,min(s*(W+.02),s*(W+.06)),max(s*(W+.02),s*(W+.06)),2.06,2.14)
}
// El vagón va inclinado con la vía (se gira entero): su piso es una escalera de peldaños bajos entre cinco filas de bancas.
export function dibujarVagon(b){
 const {caja,barra}=local(b),A=4.45,W=1.2,H=2.35,GRIS=0xe4e5e0,NEGRO=0x23282a
 caja(0x4b4f50,-A,A,-W+.1,W-.1,-.62,-.1);caja(0x7a7d7a,-A,A,-W,W,-.24,-.16)
 const t0=.62,w=W-.06,sube=(x,h)=>[x-h*sin(atan(t0)),h*cos(atan(t0))]
 // Peldaños a nivel con la pendiente media de la vía, y una fila de bancas en cada paño.
 const n=18,p=(x,y,z)=>[x,y,z],h=A/n*t0
 for(let i=0;i<n;i++){const a=-A+2*A*i/n,e=a+2*A/n;b.face('solid',[p(a,h,-w),p(a,h,w),p(e,-h,w),p(e,-h,-w)],i%2?0x86857c:0x7b7a72);b.face('solid',[p(e,-h,w),p(e,h,w),p(e,h,-w),p(e,-h,-w)],0x4f504c)}
 for(const x of [-3.2,3.2])for(const z of [-.5,.5])barra(0x303436,[x,-.72,z-.06],[x,-.72,z+.06],.24,10)
 const DENTRO=0x6d7375,TECHO=0x4c5255,de=(c,x0,x1,s,z0,z1,y0,y1)=>caja(c,x0,x1,min(s*z0,s*z1),max(s*z0,s*z1),y0,y1)
 for(const s of [-1,1]){
  // Costado: cuatro puertas y cinco paños, cada paño con antepecho, ventana de marco negro y dintel.
  let x=-A;for(const p of [...fun.puertas,A+.5]){
   const e=min(A,p-.5)
   if(e>x){
    de(GRIS,x,e,s,W-.05,W,-.45,.95);de(DENTRO,x,e,s,W-.07,W-.05,-.2,.95);de(NEGRO,x,e,s,W-.075,W+.004,.95,1.02);de(NEGRO,x,e,s,W-.075,W+.004,1.78,1.85)
    for(const o of [x,e-.07])de(NEGRO,o,o+.07,s,W-.075,W+.004,.95,1.85)
   }
   x=p+.5
  }
  de(GRIS,-A,A,s,W-.06,W,1.85,H+.06);de(DENTRO,-A,A,s,W-.08,W-.06,1.85,H+.02);de(0xd8d9d4,-A,A,s,W-.085,W-.08,1.97,2.03)
  // Riel de las puertas y pasamanos corrido por dentro.
  de(0x3a3f41,-A,A,s,W,W+.05,1.86,1.93);barra(INOX,[-A+.3,2.08,s*(W-.3)],[A-.3,2.08,s*(W-.3)],.02)
  // Testero: antepecho, parabrisas de una pieza con marco negro redondeado y frente alto.
  const c=(k,z0,z1,y0,y1,g=.045)=>caja(k,s*A-g,s*A+g,z0,z1,y0,y1)
  c(GRIS,-W,W,-.45,.96);caja(DENTRO,s*(A-.06)-.012,s*(A-.06)+.012,-W+.07,W-.07,-.2,.96);c(GRIS,-W,W,1.98,H+.06)
  for(const g of [-1,1]){c(GRIS,min(g*W,g*(W-.13)),max(g*W,g*(W-.13)),.96,1.98);c(NEGRO,min(g*(W-.13),g*(W-.2)),max(g*(W-.13),g*(W-.2)),.96,1.98,.05);for(const y of [1.02,1.9])b.face('solid',[[s*(A+.05),y+(y>1.5?.03:-.03),g*(W-.13)],[s*(A+.05),y+(y>1.5?.03:-.03),g*(W-.36)],[s*(A+.05),y+(y>1.5?-.2:.2),g*(W-.13)]],NEGRO,[0,0,1,0,0,1])}
  c(NEGRO,-W+.13,W-.13,.96,1.03,.05);c(NEGRO,-W+.13,W-.13,1.91,1.98,.05);barra(INOX,[s*(A-.16),1.05,-W+.25],[s*(A-.16),1.05,W-.25],.022)
  marca((q,c)=>b.face('solid',q.map(([u,v])=>[s*(A+.05),v,s*u]),c,[0,0,1,0,.5,1]),0,.05,.8)
  for(const g of [-.85,.85])caja(0xf6ecc8,s*(A+.05)-.02,s*(A+.05)+.02,g-.12,g+.12,.2,.36)
 }
 // Techo arqueado: costillas oscuras, faldas cerradas a los lados y claraboyas abiertas en el centro.
 const arco=[[-W,.04],[-.78,.22],[-.42,.32],[.42,.32],[.78,.22],[W,.04]]
 for(let i=1;i<arco.length;i++){
  const [z0,h0]=arco[i-1],[z1,h1]=arco[i],cuad=(c,x0,x1,o)=>b.face('solid',[[x0,H+h0+o,z0],[x0,H+h1+o,z1],[x1,H+h1+o,z1],[x1,H+h0+o,z0]],c)
  if(i!==3){cuad(GRIS,-A-.05,A+.05,.02);cuad(TECHO,-A,A,-.015)}
  for(let k=0;k<=8;k++){const x=-A+k*A/4,g=.045;cuad(NEGRO,x-g,x+g,-.05);for(const e of [-g,g])b.face('solid',[[x+e,H+h0-.05,z0],[x+e,H+h1-.05,z1],[x+e,H+h1+.03,z1],[x+e,H+h0+.03,z0]],NEGRO)}
  for(const e of [-A,A])b.face('solid',[[e,H+.04,z0],[e,H+.04,z1],[e,H+h1,z1],[e,H+h0,z0]],GRIS)
 }
 for(const z of [-.42,.42])caja(NEGRO,-A,A,z-.035,z+.035,H+.24,H+.32)
 for(const x of [-2.2,0,2.2])caja(0xf4f1e2,x-.3,x+.3,-.75,-.6,H+.2,H+.215)
 for(const x of [-2.05,0,2.05])for(const q of [-1,1]){
  const z0=min(q*.45,q*1.1),z1=max(q*.45,q*1.1),[a,c]=sube(x,.44),k=(d,y)=>[a+d*cos(atan(t0))-y*sin(atan(t0)),c-d*sin(atan(t0))+y*cos(atan(t0))]
  const cuad=(m,d0,y0,d1,y1)=>{const [g,i]=k(d0,y0),[u,v]=k(d1,y1);b.face('solid',[p(g,i,z0),p(g,i,z1),p(u,v,z1),p(u,v,z0)],m)}
  cuad(0x9a6b45,-.22,0,.22,0);cuad(0x7d5535,.22,0,.27,.45);cuad(0x3c4143,-.2,0,-.2,-.42);cuad(0x3c4143,.2,0,.2,-.42)
 }
 for(const [x,z] of [[-3.6,.4],[-1.55,-.4],[1.55,.4],[3.6,-.4]]){const [u,v]=sube(x,H+.1);barra(INOX,[x,0,z],[u,v,z],.022)}
}
// Las cuatro hojas de un costado, en una sola pieza que corre sobre el riel.
export function dibujarPuertasVagon(b,s){
 const {caja}=local(b),W=1.2,de=(c,x0,x1,z0,z1,y0,y1)=>caja(c,x0,x1,min(s*z0,s*z1),max(s*z0,s*z1),y0,y1)
 for(const p of fun.puertas){
  de(0xe4e5e0,p-.54,p+.54,W+.01,W+.045,-.44,.95)
  for(const y of [.95,1.78])de(0x23282a,p-.54,p+.54,W+.005,W+.05,y,y+.07)
  for(const x of [p-.54,p+.47])de(0x23282a,x,x+.07,W+.005,W+.05,.95,1.85)
 }
}
