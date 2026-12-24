// Puesto policial CAI Virrey, reconstruido a partir de la vista pública de
// Fotos de calle de enero de 2026 y de la ortofoto distrital de 2025, que fija su
// sitio y su tamaño: cubierta de 6,6 por 5,7 m. Coordenadas en metros del atlas.
const X=73.4,Z=457.1
const ANG=-Math.PI/2 // eje largo norte-sur; el frente mira hacia +X
const COTA=.245
const p=(s,y,d)=>[X+d,y+COTA,Z-s]

function caja(b,s,d,y,w,h,l,c,m='solid',angle=ANG){
 const [x,,z]=p(s,y,d)
 b.box(m,c,x,y+COTA,z,w,h,l,angle)
}

function placa(b,m,pts,color,uv){b.face(m,pts,color,uv)}

// Letras en trazo vectorial, con uniones a inglete y curvas en tramos cortos. Unidades: alto 1.
const curva=(x,y,r,R,a,e,n=8)=>Array.from({length:n+1},(_,i)=>{const t=(a+(e-a)*i/n)*Math.PI/180;return [x+r*Math.cos(t),y+R*Math.sin(t)]})
export const letras={
 C:[.68,curva(.36,.5,.3,.5,48,312,14)],A:[.74,[[0,0],[.31,1],[.41,1],[.72,0]],[[.12,.3],[.6,.3]]],I:[.2,[[.1,0],[.1,1]]],
 E:[.56,[[.54,0],[.06,0],[.06,1],[.54,1]],[[.06,.52],[.48,.52]]],L:[.52,[[.06,1],[.06,0],[.5,0]]],V:[.7,[[0,1],[.3,0],[.4,0],[.7,1]]],
 R:[.64,[[.06,0],[.06,1],[.34,1],...curva(.34,.75,.24,.25,80,-90),[.06,.5]],[[.32,.5],[.6,0]]],Y:[.68,[[0,1],[.34,.48],[.68,1]],[[.34,.48],[.34,0]]],
 T:[.62,[[0,1],[.62,1]],[[.31,1],[.31,0]]],N:[.68,[[.06,0],[.06,1],[.62,0],[.62,1]]],O:[.76,curva(.38,.5,.33,.5,0,360,18)],
 G:[.74,[...curva(.38,.5,.32,.5,48,340,14),[.68,.46],[.42,.46]]],
 e:[.5,[[.04,.33],[.46,.33],...curva(.25,.32,.21,.32,5,310,10)]],l:[.16,[[.08,0],[.08,1]]],'.':[.16,[[.08,0],[.08,.1]]],' ':[.32],
 0:[.62,curva(.31,.5,.25,.5,0,360,16)],1:[.4,[[.06,.78],[.26,1],[.26,0]]],4:[.64,[[.46,0],[.46,1],[.03,.3],[.62,.3]]],
 7:[.58,[[.02,1],[.56,1],[.2,0]]],9:[.6,curva(.3,.7,.24,.3,0,360,14),[[.54,.7],...curva(.24,.6,.3,.6,-8,-75,6)]]
}
const avance=.14
// p(u,v) lleva el plano del letrero al mundo, con u hacia la derecha de quien lee.
export function letrero(b,texto,p,ancho,alto,grosor,color,normal,tabla=letras){
 let total=-avance
 for(const l of texto)total+=tabla[l][0]+avance
 const k=ancho/total,m=grosor/2
 let x=-ancho/2
 for(const l of texto){
  const [w,...trazos]=tabla[l]
  // Los quiebres muy agudos se cortan en dos trazos: a inglete harían un pico.
  const partes=trazos.flatMap(r=>{
   const q=[[r[0]]]
   for(let i=1;i<r.length;i++){
    q.at(-1).push(r[i])
    const s=r[i+1]
    if(!s)break
    const a=(r[i][0]-r[i-1][0])*k,c=(r[i][1]-r[i-1][1])*alto,d=(s[0]-r[i][0])*k,e=(s[1]-r[i][1])*alto
    if(a*d+c*e<-.2*Math.hypot(a,c)*Math.hypot(d,e))q.push([r[i]])
   }
   return q
  })
  for(const r of partes){
   const q=r.map(([u,v])=>[x+u*k,v*alto]),n=q.length-1,cerrado=Math.hypot(q[0][0]-q[n][0],q[0][1]-q[n][1])<1e-6
   const dir=i=>{const [a,c]=q[i],[d,e]=q[i+1],L=Math.hypot(d-a,e-c)||1;return [-(e-c)/L,(d-a)/L]}
   const lado=q.map(([u,v],i)=>{
    const A=dir(i?i-1:cerrado?n-1:0),B=dir(i<n?i:cerrado?0:n-1),f=m/Math.max(.45,1+A[0]*B[0]+A[1]*B[1])
    const du=(A[0]+B[0])*f,dv=(A[1]+B[1])*f
    return [p(u+du,v+dv),p(u-du,v-dv)]
   })
   for(let i=0;i<n;i++){
    const c=[lado[i][1],lado[i+1][1],lado[i+1][0],lado[i][0]],[A,B,C]=c
    const u=B.map((t,j)=>t-A[j]),v=C.map((t,j)=>t-A[j])
    const giro=(u[1]*v[2]-u[2]*v[1])*normal[0]+(u[2]*v[0]-u[0]*v[2])*normal[1]+(u[0]*v[1]-u[1]*v[0])*normal[2]
    b.face('solid',giro<0?c.reverse():c,color)
   }
  }
  x+=(w+avance)*k
 }
}

function* banderas(b){
 const tonos=[[0xf4c423,0xc72930,0xc72930],[0xf4c423,0x1554a0,0xc72930],[0xf1f0e8,0x19964c,0x19964c]]
 for(let i=0;i<3;i++){
  const s=2.75-i*.72,d=-2.85+(i%2)*.1
  const [mx,,mz]=p(s,0,d)
  const base=[mx,2.38+COTA,mz],top=[mx,5.43+COTA,mz]
  b.rod('steel',0x747a79,base,top,.046,.035,7)
  // Los paños salen del mástil, con caras por ambos lados.
  for(let k=0;k<3;k++)for(let j=0;j<4;j++){
   const q=(u,v)=>p(s-.89*u,5.38-.89*v-.09*u,d+.14*Math.sin(5*u))
   const puntos=[q(j/4,k/3),q(j/4,(k+1)/3),q((j+1)/4,(k+1)/3),q((j+1)/4,k/3)]
   placa(b,'solid',puntos,tonos[i][k])
   placa(b,'solid',puntos.slice().reverse(),tonos[i][k])
  }
  yield
 }
}

function* moto(b){
 // Motocicleta policial junto al extremo norte del frente, bajo la marquesina.
 // Los cilindros transversales aproximan los neumáticos y el escape visible.
 const x=74.6,y=.33+COTA,z=452.9
 for(const zz of [z,z+1.28]){
  b.rod('solid',0x171b1c,[x-.17,y,zz],[x+.17,y,zz],.315,.315,12)
  b.rod('steel',0x969b98,[x-.185,y,zz],[x+.185,y,zz],.105,.105,10)
  b.rod('steel',0x3e4647,[x-.195,y,zz],[x+.195,y,zz],.034,.034,8)
 }
 // Horquilla, basculante y chasis expuesto.
 for(const [a,c] of [[[x,y+.38,z+.04],[x,y+.94,z+.47]],[[x,y+.38,z+1.25],[x,y+.91,z+.73]],[[x,y+.9,z+.46],[x,y+.84,z+1.04]]])
  b.rod('steel',0x555f5f,a,c,.052,.042,7)
 b.rod('steel',0x9ca29e,[x-.19,.55+COTA,z+.12],[x+.22,.55+COTA,z+.12],.033,.033,8)
 // Depósito, carenado, asiento negro, faro y guardabarros.
 b.box('solid',0x80ad2f,x,.81+COTA,z+.69,.46,.36,.69)
 b.box('solid',0x202728,x,1.25+COTA,z+.77,.55,.17,.63)
 b.box('solid',0x92d52c,x,1.00+COTA,z+.42,.38,.21,.32)
 b.box('solid',0xb5c837,x,.78+COTA,z+.91,.38,.11,.49)
 b.rod('steel',0x31383a,[x-.23,1.06+COTA,z+.52],[x+.23,1.06+COTA,z+.52],.038,.038,7)
 b.rod('steel',0x404749,[x,1.01+COTA,z+.48],[x,1.42+COTA,z+.58],.024,.024,7)
 b.box('solid',0xe9e6ca,x,1.41+COTA,z+.50,.12,.12,.12)
 for(const side of [-1,1])b.rod('steel',0x343b3c,[x+side*.21,1.37+COTA,z+.67],[x+side*.38,1.67+COTA,z+.57],.018,.018,6)
 // Maleta policial lateral, escape y distintivo azul pequeño.
 b.box('solid',0x222b2d,x,.78+COTA,z+.86,.17,.28,.34)
 b.rod('steel',0xaaa9a1,[x+.22,.48+COTA,z+.81],[x+.31,.48+COTA,z+1.12],.055,.055,7)
 b.box('solid',0x174b83,x,1.01+COTA,z+.80,.025,.14,.16)
 yield
 // Cono naranja de advertencia al costado del caballete.
 const cx=75.35,cz=454.75
 b.rod('solid',0xd84b21,[cx,.12+COTA,cz],[cx,.64+COTA,cz],.18,.035,8)
 b.rod('solid',0xf3e7d1,[cx,.32+COTA,cz],[cx,.39+COTA,cz],.105,.081,8)
 b.box('solid',0xb83e1e,cx,.16+COTA,cz,.42,.09,.42)
}

export function obstaculosCaiVirrey(rectangulo){
 // Huella amurallada con la misma orientación que el edificio (largo sobre Z).
 rectangulo(X-.1,Z+.28,4.4,4.5,ANG)
}

// Cubierta de concreto: losa delgada cuyo canto oriental se levanta sobre la fachada.
function cubierta(b){
 const S=[-3.35,3.5],perfil=[[-2.45,2.52],[1.6,2.5],[3.25,2.72],[3.25,2.98],[-2.45,2.84]]
 const q=(s,[d,y])=>p(s,y,d),tonos=[0x9b958a,0xa8a196,0xc6bfb2,0xb3ada1,0xb9b2a6]
 for(let i=0;i<5;i++){
  const A=perfil[i],B=perfil[(i+1)%5]
  placa(b,'solid',[q(S[0],A),q(S[1],A),q(S[1],B),q(S[0],B)].reverse(),tonos[i])
 }
 // El canto tiene cinco puntos y las caras son de tres o cuatro: va en dos piezas.
 for(const k of [[0,1,2,3],[0,3,4]]){
  placa(b,'solid',k.map(i=>q(S[0],perfil[i])).reverse(),0xbdb6a9)
  placa(b,'solid',k.map(i=>q(S[1],perfil[i])),0xaaa498)
 }
}

export function* caiVirrey(T,mats,b,nivel){
 if(nivel!==2){
  caja(b,-.28,-.1,1.24,4.35,2.4,4.4,0xb4a68c)
  caja(b,-.28,2.12,1.55,4.1,1.1,.12,0x30434b,'glass')
  cubierta(b)
  return
 }
 const concreto=0xaba99f,marco=0x33291f,piedra=[0xc7ab77,0xbd9f6b,0xcfb585,0xb89968,0xc4a670]
 caja(b,-.28,-.1,.08,4.5,.16,4.6,0x7b7d77)
 caja(b,-.28,-.1,1.3,4.3,2.42,4.36,0x8b877c)
 // Muro sur en piedra arenisca, que pasa por encima de la cubierta en el fondo.
 for(let f=0;f<8;f++)for(let k=0;k<4;k++){
  const w=.72,d=-2.2+w*(k+.5)+(f%2?.12:0),y=.2+.35*(f+.5)
  caja(b,-2.47,Math.min(d,.42),y,.09,.338,w-.012,piedra[(f*3+k*7)%5])
 }
 caja(b,-2.36,-1.35,2.98,.2,.42,1.75,0xc0a26e)
 yield
 // Ventanilla de atención, puerta y el arranque del vidrio en la misma cara.
 caja(b,-2.53,.05,1.66,.05,.78,.76,0x8d9088)
 for(let k=0;k<5;k++)caja(b,-2.56,.05,1.36+k*.15,.02,.02,.74,0x70756e)
 caja(b,-2.5,1,1.24,.07,2.1,.72,0x3a2a22)
 caja(b,-2.545,1,1.62,.02,1.05,.5,0x4d5f63,'glass')
 caja(b,-2.56,1.24,1.15,.05,.2,.05,0xc4c0b2,'steel')
 caja(b,-2.49,1.75,.56,.09,.94,.76,concreto)
 caja(b,-2.49,1.75,1.7,.05,1.24,.74,0x3b4e52,'glass')
 // Frente a la 15: antepecho de concreto y vidrio con marcos oscuros.
 caja(b,-.28,2.1,.56,4.35,.94,.1,concreto)
 caja(b,-.28,2.15,.56,.014,.92,.02,0x85837a)
 caja(b,-.28,2.1,1.7,4.3,1.24,.05,0x3b4e52,'glass')
 for(const s of [-2.42,-1.36,-.28,.8,1.86])caja(b,s,2.14,1.7,.075,1.3,.07,marco)
 for(const y of [1.06,2.02,2.34])caja(b,-.28,2.14,y,4.36,.07,.07,marco)
 for(const d of [1.4,2.1])caja(b,-2.51,d,1.7,.07,1.3,.075,marco)
 // Nombre y teléfono sobre el vidrio superior.
 const frente=(s,y)=>(u,v)=>p(s+u,y+v,2.185)
 letrero(b,'CAI',frente(.4,2.06),.5,.24,.05,0xf2f1ea,[1,0,0])
 letrero(b,'EL VIRREY',frente(1.35,2.225),.6,.065,.012,0xf2f1ea,[1,0,0])
 letrero(b,'Tel.4414709',frente(1.25,2.06),1.02,.115,.02,0xf2f1ea,[1,0,0])
 yield
 // Muro del fondo del parqueadero de motos, con sus bajantes.
 caja(b,2.75,-2.05,1.3,1.5,2.3,.16,0xc9bfa8)
 for(const s of [2.3,2.75,3.2])caja(b,s,-1.93,1.45,.07,1.5,.07,0x6d6a61)
 cubierta(b)
 // Reflector y antena sobre la cubierta.
 b.rod('steel',0x7b8280,p(-1.6,2.9,-1.6),p(-1.6,4.5,-1.6),.025,.02,6)
 yield
 yield* banderas(b)
 yield* moto(b)
}
