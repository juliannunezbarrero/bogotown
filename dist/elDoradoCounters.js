// Interior de la T1 · operación: counters, islas, filas, quioscos, filtros,
// migración, tabiques, módulos y bandas de Llegadas.
// El volumen grande va siempre; lo menor de 30 cm va en `fino` y sólo se dibuja cerca.
import {F1,F2,F3,LOSA,NORTE,COUNTER_N,mostradores,islas,quioscos,vidrioIntl,torniquetes,salidas1,vallas,modulos1,cajeros,filas,pendonesOp,medidoresOp,carritosOp} from './elDoradoPlano.js'
import {blanco,crema,acero,oscuro,carbon,marcas,cinta,cartel,vidrioClaro,niebla} from './elDoradoPiezas.js'
import {llegadas as vuelosLlegada} from './elDoradoRotulos.js'
import {ACABADO as A} from './elDoradoLuz.js'
const {PI,cos,sin,hypot,max,min,round,floor,abs}=Math
const ORO=0xbd9150,BEIGE=0xb9a88c,GRIS=0x9aa1a3,INOX=0xc3c8c9,GOMA=0x222527,BLANCO=0xecebe6,HUESO=0xdedbd2
const claro={luz:[1,1,1,1]}

// Marco local de un mueble: x a la derecha de quien lo mira de frente, z hacia
// esa persona, y desde el piso. espejo invierte x sin voltear los letreros.
function marco(o,u,y,v,a,espejo=1){
 const f0=cos(a),f1=sin(a),r0=f1,r1=-f0
 const P=(x,h,z)=>{x*=espejo;return [u+r0*x+f0*z,y+h,v+r1*x+f1*z]},N=(x,h,z)=>{x*=espejo;return [r0*x+f0*z,h,r1*x+f1*z]}
 const M={P,N,
  cara:(m,q,n,c,ex)=>o.cara(m,q.map(p=>P(...p)),N(...n),c,ex),
  // sin: caras que se omiten · f frente, e espalda, i izquierda, d derecha, t techo, a abajo.
  caja(x0,x1,y0,y1,z0,z1,c,sin='a',ex){
   const k=(m,...q)=>{if(!sin.includes(m[0]))M.cara('muro',q,m[1],c,ex)}
   k(['f',[0,0,1]],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);k(['e',[0,0,-1]],[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0])
   k(['i',[-1,0,0]],[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);k(['d',[1,0,0]],[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0])
   k(['t',[0,1,0]],[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]);k(['a',[0,-1,0]],[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1])
  },
  // Perfil convexo [z,y] extruido entre x0 y x1.
  prisma(x0,x1,perfil,c,tapas=true,ex){
   const n=perfil.length,cz=perfil.reduce((s,p)=>s+p[0],0)/n,cy=perfil.reduce((s,p)=>s+p[1],0)/n
   for(let i=0;i<n;i++){
    const [a,b]=perfil[i],[d,e]=perfil[(i+1)%n];if(b<.001&&e<.001)continue
    let nz=e-b,ny=a-d;const l=hypot(nz,ny)||1;if(nz*((a+d)/2-cz)+ny*((b+e)/2-cy)<0){nz=-nz;ny=-ny}
    M.cara('muro',[[x0,b,a],[x1,b,a],[x1,e,d],[x0,e,d]],[0,ny/l,nz/l],c,ex)
   }
   if(tapas)for(const [x,s] of [[x0,-1],[x1,1]])M.cara('muro',perfil.map(([z,h])=>[x,h,z]),[s,0,0],c,ex)
  },
  // Letrero que mira al frente; atras inclina el borde superior hacia el fondo.
  letrero(x,h,z,w,al,uv,atras=0,brillo=0xffffff){
   const [U,Y,V]=P(x,h,z),q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,t])=>[U+r0*s*w/2-f0*t*atras/2,Y+t*al/2,V+r1*s*w/2-f1*t*atras/2])
   o.cara('rotulo',q,[f0,.01,f1],brillo,{uv:[uv[0],uv[1],uv[2],uv[1],uv[2],uv[3],uv[0],uv[3]]})
  },
  tubo:(p,q,r,c,k=4)=>o.barra(P(...p),P(...q),r,c,k),
  poste(x,z,r,y0,y1,c,k=6,r1=r,tapa=false){const [U,,V]=P(x,0,z);o.cilindro(U,V,r,y+y0,y+y1,c,k,r1,undefined,tapa)}
 }
 return M
}

// --- Letras corpóreas ----------------------------------------------------------
const arco=(x,y,r,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return [x+r*cos(t),y+r*sin(t)]})
const LETRAS={ // trazos por letra y su avance, en alturas de mayúscula
 C:[[arco(.46,.5,.43,48,312,9)],.86],h:[[[[.07,0],[.07,1]],[...arco(.31,.42,.24,180,0,5),[.55,0]]],.72],
 e:[[[[.08,.33],[.62,.33]],arco(.35,.33,.28,0,315,9)],.76],c:[[arco(.35,.33,.28,50,310,7)],.68],
 k:[[[[.07,0],[.07,1]],[[.09,.26],[.48,.63]],[[.22,.36],[.52,0]]],.62],i:[[[[.07,0],[.07,.64]],[[.07,.84],[.07,.98]]],.26],
 n:[[[[.07,0],[.07,.66]],[...arco(.31,.40,.24,180,0,5),[.55,0]]],.66],' ':[[],.34]
}
function letras(M,texto,alto,h,z,fondo=.09,grueso=.13){
 let x=0;for(const c of texto)x-=LETRAS[c][1]*alto/2
 for(const c of texto){
  for(const t of LETRAS[c][0])for(let i=1;i<t.length;i++){
   const a=t[i-1].map(e=>e*alto),b=t[i].map(e=>e*alto),dx=b[0]-a[0],dy=b[1]-a[1],l=hypot(dx,dy),w=grueso*alto/2,nx=-dy/l*w,ny=dx/l*w
   const p=[[a[0]+nx,a[1]+ny],[b[0]+nx,b[1]+ny],[b[0]-nx,b[1]-ny],[a[0]-nx,a[1]-ny]].map(([e,f])=>[x+e,h+f])
   for(const [s,d] of [[1,z],[-1,z-fondo]])M.cara('muro',p.map(e=>[...e,d]),[0,0,s],s>0?0xd9b263:0x7d6433)
   for(let k=0;k<4;k++){const e=p[k],f=p[(k+1)%4],m=k%2?[dx/l,dy/l]:[nx/w,ny/w],s=k===2||k===3?-1:1;if(k%2&&i>1&&i<t.length-1)continue;M.cara('muro',[[...e,z],[...f,z],[...f,z-fondo],[...e,z-fondo]],[m[0]*s,m[1]*s,0],0x8f7238)}
  }
  x+=LETRAS[c][1]*alto
 }
}

export function* counters(T,o,R){
 const pinta=(a,fino=false)=>{o.acabado=a;o.fino=fino}
 const alto=(u,v,U,V,y0,y1,c,lado=1,ex)=>o.pared('muro',u,v,U,V,y0,y1,c,lado,4,ex)
 const color=m=>marcas[m.aerolinea]??0x444444
 const horizontal=(q,y,uv)=>o.cara('rotulo',q.map(([a,b])=>[a,y,b]),[0,1,0],0xffffff,{uv:[uv[0],uv[1],uv[2],uv[1],uv[2],uv[3],uv[0],uv[3]]})
 // Boca de la banda: marco de acero, fondo oscuro y tiras de caucho.
 const boca=(M,x0,x1,z,y0=.40,y1=.98)=>{
  pinta(A.metal);M.caja(x0-.08,x1+.08,y1,y1+.16,z,z+.12,INOX,'e');for(const x of [x0-.08,x1])M.caja(x,x+.08,.05,y1,z,z+.12,INOX,'ate')
  pinta(A.goma);M.cara('muro',[[x0,y0-.05,z+.02],[x1,y0-.05,z+.02],[x1,y1,z+.02],[x0,y1,z+.02]],[0,0,1],0x101214)
  pinta(A.goma,true);const n=round((x1-x0)/.09),w=(x1-x0)/n
  for(let i=0;i<n;i++){const d=z+.07+(i%2)*.015,b=y0+.03+(i*7%3)*.012;M.cara('muro',[[x0+i*w+.004,b,d+.02],[x0+(i+1)*w-.004,b,d+.02],[x0+(i+1)*w-.004,y1,d],[x0+i*w+.004,y1,d]],[0,0,1],i%2?0x34383b:0x2a2e31)}
 }
 // Maleta quieta sobre una banda o una báscula.
 const maleta=(M,x,z,y,w,h,l,c)=>{
  pinta(A.panel,true);M.caja(x-w/2,x+w/2,y,y+h,z-l/2,z+l/2,c);pinta(A.goma,true)
  M.caja(x-w*.12,x+w*.12,y+h,y+h+.035,z-l*.1,z+l*.1,carbon);M.cara('muro',[[x-w/2,y+h*.48,z+l/2+.004],[x+w/2,y+h*.48,z+l/2+.004],[x+w/2,y+h*.53,z+l/2+.004],[x-w/2,y+h*.53,z+l/2+.004]],[0,0,1],0x15171a)
 }
 const tonos=[0x2b2f38,0x8a2430,0x274a75,0x46464a,0x6b5b45,0x1f6157,0x9c9fa3,0x5a3b73]

 // --- Counters. Al frente, el pasajero; el agente está parado en z=-1,15.
 const mostrador=(m,i)=>{
  const s=m.cara,c=color(m),norte=m.v<-60,M=marco(o,m.u,F2,m.v,s*PI/2,s),fin=norte?-2.45:-2.04,techo=norte?3.55:3.4,entrega=m.n%4===1
  // Cuerpo, frente alto y repisa del pasajero.
  pinta(A.laminado);M.caja(-.78,.66,.1,.92,-.72,-.06,BLANCO);M.caja(-.74,.62,.92,1.08,-.14,-.08,HUESO,'at')
  pinta(A.piedra);M.caja(-.84,.72,1.08,1.125,-.32,.05,0x3b3f42,'')
  pinta(A.liso);M.letrero(-.06,.66,-.045,1.24,.248,R.opLogo(m.aerolinea,c))
  // Báscula y banda que se lleva la maleta.
  pinta(A.metal);M.caja(.78,1.46,0,.24,-.62,.05,GRIS);M.caja(.80,1.44,.04,.36,fin,-.62,0x868d90,'ae')
  pinta(A.goma);M.cara('muro',[[.85,.365,fin],[1.39,.365,fin],[1.39,.365,-.62],[.85,.365,-.62]],[0,1,0],GOMA)
  boca(M,.84,1.40,fin)
  // Monitor colgado del dosel, con la placa del número debajo.
  pinta(A.metal);M.caja(-.61,.61,2.29,2.97,.08,.15,carbon,'');M.caja(-.61,.61,2.10,2.26,.09,.14,0x1a1c1e,'')
  M.letrero(0,2.63,.156,1.13,.60,R.opMonitor(m.aerolinea,c,entrega?'Entrega de equipaje':'Check in',entrega?'Baggage drop':'Documentos listos · Have your ID ready'));M.letrero(s*.43,2.18,.146,.21,.14,R.numero(m.n))
  M.caja(1.50,2.17,.16,.96,-.30,-.26,HUESO,'a')
  // --- Detalle
  // Desde el hall no se ve la espalda de nada: se ahorra.
  const tinta=(x0,x1,y0,y1,z0,z1,k,sin='ae',ex)=>M.caja(x0,x1,y0,y1,z0,z1,k,sin,ex)
  pinta(A.metal,true);tinta(-.74,.62,0,.1,-.68,-.10,0x4b5052,'at');tinta(-.79,.67,.90,.925,-.73,-.05,GRIS,'at')
  for(const x of [-.34,.34])M.tubo([x,2.97,.115],[x,techo,.115],.016,INOX,4)
  tinta(-.78,-.735,.92,1.10,-.72,-.08,GRIS);tinta(.615,.66,.92,1.10,-.72,-.08,GRIS)
  for(const x of [1.48,2.18])M.poste(x,-.28,.024,0,1.0,INOX,5)
  tinta(1.50,2.17,.96,.985,-.31,-.25,INOX,'a')
  for(const x of [.775,1.43])tinta(x,x+.035,.24,.42,fin+.1,-.02,INOX,'a')
  pinta(A.goma,true);tinta(.82,1.42,.24,.265,-.58,.02,0x2c3033);tinta(.78,1.46,.10,.16,.05,.075,0x17191b,'ea')
  // Junta de los paneles, zócalo de color y luz bajo la repisa.
  pinta(A.liso,true);for(const x of [-.40,.30])M.cara('muro',[[x-.004,.1,-.056],[x+.004,.1,-.056],[x+.004,.5,-.056],[x-.004,.5,-.056]],[0,0,1],0x9b9a94)
  M.cara('muro',[[-.78,.12,-.054],[.66,.12,-.054],[.66,.2,-.054],[-.78,.2,-.054]],[0,0,1],c)
  pinta(A.luminoso,true);tinta(-.72,.60,1.06,1.078,-.079,-.05,0xfff0d2,'ea')
  // Puesto del agente: pantalla, teclado, impresoras, lector y teléfono.
  pinta(A.panel,true);tinta(-.40,-.18,.92,.935,-.52,-.36,carbon);tinta(-.31,-.27,.93,1.16,-.42,-.39,carbon,'at');tinta(-.56,-.02,1.13,1.46,-.40,-.365,0x24282b)
  tinta(-.50,-.08,.922,.94,-.69,-.55,0x2f3336);tinta(-.03,.03,.922,.945,-.66,-.57,0x2f3336)
  tinta(.10,.31,.92,1.09,-.56,-.32,0x3a3f43);tinta(.13,.28,1.09,1.10,-.48,-.40,0x0e1012);tinta(.40,.56,.92,1.17,-.60,-.32,0xcfd2d0);tinta(.42,.54,1.09,1.10,-.62,-.60,0x0e1012)
  M.prisma(-.73,-.55,[[-.64,.92],[-.42,.92],[-.42,.945],[-.64,.99]],0x34383b);tinta(-.735,-.685,.985,1.02,-.63,-.43,0x1c1f21)
  M.prisma(.34,.44,[[-.20,1.125],[-.08,1.125],[-.09,1.21],[-.17,1.24]],0x23272a)
  pinta(A.luminoso,true);M.cara('muro',[[-.53,1.155,-.402],[-.05,1.155,-.402],[-.05,1.435,-.402],[-.53,1.435,-.402]],[0,0,-1],0x9dc3dc);M.cara('muro',[[.36,1.15,-.078],[.42,1.15,-.078],[.42,1.18,-.081],[.36,1.18,-.081]],[0,0,1],0xe8352e)
  tinta(.55,.61,1.95,2.0,-.70,-.64,i%4===2?0xe5483c:0x39e07a,'');tinta(-.30,.30,2.972,2.985,.09,.14,0xfff3da,'')
  // Papelería: pases, etiquetas y calcomanías de equipaje de mano.
  pinta(A.liso,true);tinta(.14,.27,1.10,1.17,-.442,-.438,0xf7f6f1,'at');tinta(-.66,-.38,1.126,1.15,-.27,-.06,0x4d5357);tinta(-.63,-.42,1.15,1.165+(i%3)*.012,-.25,-.09,0xf4f2ea)
  tinta(-.20,-.12,1.126,1.16+(i%2)*.02,-.24,-.12,[0xe8b72e,0x3d8b57,0xd1493b][i%3]);tinta(-.09,-.03,1.126,1.15,-.22,-.12,0xf4f2ea)
  M.letrero(.10,1.20,-.10,.20,.15,R.opMedidor(),.05)
  // Visor de la báscula en su poste y semáforo del puesto.
  pinta(A.metal,true);M.poste(.58,-.67,.014,.92,1.95,INOX,5);M.poste(.745,-.02,.016,1.12,1.24,INOX,5);tinta(.65,.85,1.23,1.35,-.05,-.01,carbon,'')
  M.letrero(.75,1.29,-.004,.17,.08,R.opKilos(['0.0','23.1','18.4','0.0'][i%4]))
  // Silla del agente.
  pinta(A.metal,true);M.poste(.32,-1.62,.20,0,.05,0x3b3f42,7,.03);M.poste(.32,-1.62,.025,.03,.62,INOX,4)
  pinta(A.tela,true);M.poste(.32,-1.62,.19,.62,.70,0x25292d,7,.20,true);tinta(.16,.48,.84,1.12,-1.86,-1.81,0x25292d,'')
  if(!(i%5)||i%7===3)maleta(M,1.12,-.28,.27,.42,.30+(i%3)*.08,.5,tonos[i%8]);if(i%3===1)maleta(M,1.12,-1.45,.37,.40,.32,.6,tonos[(i+3)%8])
 }
 for(const [i,m] of mostradores.entries()){mostrador(m,i);yield}

 // --- Fondo dorado: panel bajo, repisa con luz y panel perforado que se curva
 // hasta el dosel. n módulos de ancho paso desde u0, vistos desde el lado s.
 const fondo=function*(u0,n,paso,v,s,muro,techo,labio){
  const pared=muro+.05,alto=techo-.03,k=labio-pared,H=alto-2.02
  const curva=[[pared,2.02],[pared+k*.03,2.02+H*.33],[pared+k*.13,2.02+H*.60],[pared+k*.34,2.02+H*.82],[pared+k*.64,2.02+H*.95],[labio,alto]]
  for(let i=0;i<n;i++){
   const M=marco(o,u0+(i+.5)*paso,F2,v,s*PI/2,s),w=paso/2
   pinta(A.laminado);M.cara('muro',[[-w+.006,.12,pared],[w-.006,.12,pared],[w-.006,1.92,pared],[-w+.006,1.92,pared]],[0,0,1],BEIGE)
   pinta(A.metal);M.caja(-w,w,1.92,1.955,pared-.02,pared+.17,0x8a7146,'eid')
   pinta(A.luminoso);M.cara('muro',[[-w,1.957,pared+.03],[w,1.957,pared+.03],[w,1.99,pared+.13],[-w,1.99,pared+.13]],[0,.95,.3],0xffd48c)
   for(let j=1;j<curva.length;j++){
    const [a,b]=curva[j-1],[c,d]=curva[j],l=hypot(d-b,c-a),q=[0,-(c-a)/l,(d-b)/l]
    pinta(A.perforado);M.cara('muro',[[-w+.008,b,a],[w-.008,b,a],[w-.008,d,c],[-w+.008,d,c]],q,ORO)
    // Junta entre módulos: una sombra dos centímetros atrás.
    pinta(A.liso);M.cara('muro',[[w-.03,b,a-.02],[w+.03,b,a-.02],[w+.03,d,c-.02],[w-.03,d,c-.02]],q,0x6f5228)
   }
   pinta(A.goma,true);M.caja(-w,w,0,.12,pared-.02,pared+.015,0x3a3b3a,'aeid')
   pinta(A.metal,true);M.cara('muro',[[-w,1.0,pared+.004],[w,1.0,pared+.004],[w,1.02,pared+.004],[-w,1.02,pared+.004]],[0,0,1],0x8a7146)
   // Focos bajo el dosel y su moldura.
   for(const x of [-.5,.5]){
    const g=Array.from({length:8},(_,j)=>[x*paso*.5+.075*cos(j*PI/4),labio+.55+.075*sin(j*PI/4)]),r=g.map(([a,b])=>[x*paso*.5+(a-x*paso*.5)*1.35,labio+.55+(b-labio-.55)*1.35])
    pinta(A.metal,true);M.cara('muro',r.map(([a,b])=>[a,techo-.004,b]),[0,-1,0],0xf2f1ec);pinta(A.luminoso,true);M.cara('muro',g.map(([a,b])=>[a,techo-.008,b]),[0,-1,0],0xfff1d6)
   }
   if(i%3===2)yield
  }
 }
 yield* fondo(53.9,50,3.05,COUNTER_N,1,-3.8,3.55,-.5)
 // Canto del dosel norte: moldura, tira de luz y juntas.
 for(let u=45,i=0;u<215.9;u+=6.1,i++){
  const U=min(216,u+6.1),z=-63.9
  pinta(A.metal);o.caja(u,z,U,z+.035,F2+3.53,F2+3.60,0xb89a5e,'');o.pared('muro',u,z+.02,U,z+.02,F2+4.44,F2+4.5,0xb89a5e,-1,7)
  pinta(A.luminoso);o.cara('muro',[[u,F2+3.545,z-.16],[U,F2+3.545,z-.16],[U,F2+3.545,z-.08],[u,F2+3.545,z-.08]],[0,-1,0],0xffe3b0)
  pinta(A.liso,true);o.caja(U-.008,z,U+.008,z+.006,F2+3.6,F2+4.44,0xa09d94,'at')
  if(i%8===7)yield
 }
 pinta(A.metal);for(const u of [86,154]){const M=marco(o,u,F2+4.5,-63.95,PI/2);letras(M,'Check in',1.12,.1,0);for(const h of [.05,.42])M.tubo([-2.9,h,-.12],[2.9,h,-.12],.018,0x6f7476,4);yield}
 // Banda colectora detrás de los agentes, por módulos, con sus bocas en los extremos.
 for(let i=0;i<50;i++){
  const M=marco(o,54+(i+.5)*3.04,F2,COUNTER_N,PI/2),w=1.52
  pinta(A.metal);M.cara('muro',[[-w,.05,-2.5],[w,.05,-2.5],[w,.42,-2.5],[-w,.42,-2.5]],[0,0,1],GRIS);M.cara('muro',[[-w,.42,-2.56],[w,.42,-2.56],[w,.42,-2.5],[-w,.42,-2.5]],[0,1,0],INOX);M.caja(-w,w,.36,.66,-3.38,-3.32,INOX,'aeid')
  pinta(A.goma);M.cara('muro',[[-w,.37,-3.32],[w,.37,-3.32],[w,.37,-2.56],[-w,.37,-2.56]],[0,1,0],GOMA)
  if(i*7%5<2)maleta(M,(i*5%7)*.3-.9,-2.94,.375,.62,.24+(i%3)*.06,.42,tonos[i*3%8])
  if(i%6===5)yield
 }
 for(const [u,a] of [[53.4,0],[206.7,PI]])boca(marco(o,u,F2,COUNTER_N-2.94,a),-.38,.38,0,.42,1.05)
 yield

 // --- Islas nacionales: fondo dorado por ambos lados, dosel, cabecera de baños
 for(const [i,[u0,v0,u1,v1]] of islas.entries()){
  const a=v0+5.5,b=v1-5.5,y=F2,H=i?F3-.5:y+4.15
  pinta(A.panel);o.pared('muro',u0,a,u1,a,y,y+3.4,BEIGE,1,4);o.pared('muro',u1,b,u0,b,y,y+3.4,BEIGE,1,4)
  alto(u1,a,u1,b,y,y+3.4,crema);pinta(A.liso);o.caja(u0,v0+2.7,u1+.4,v1-2.7,y+3.4,min(H,y+4.15),blanco,'')
  yield
  yield* fondo(u0+1,11,(u1-u0-1.4)/11,v0+3.4,-1,-2.1,3.4,-.35);yield* fondo(u0+1,11,(u1-u0-1.4)/11,v1-3.4,1,-2.1,3.4,-.35)
  // Remate del extremo del fondo, para que la curva no quede abierta.
  for(const [v,s] of [[v0+3.4,-1],[v1-3.4,1]]){
   const M=marco(o,u1,F2,v,s*PI/2,s);pinta(A.panel);M.caja(-.38,-.30,0,3.4,-2.1,-1.55,BLANCO,'a');M.caja(-.38,-.30,2.75,3.4,-1.55,-.35,BLANCO,'')
   pinta(A.laminado);M.caja(-.34,-.30,.12,1.0,-1.50,-.72,HUESO,'');pinta(A.metal,true);M.caja(-.35,-.29,1.0,1.03,-1.5,-.72,INOX,'a');for(const z of [-1.5,-.74])M.poste(-.32,z,.022,0,1.03,INOX,6)
  }
  // Moldura y juntas del dosel por los tres lados.
  for(const [v,s] of [[v0+2.7,-1],[v1-2.7,1]])for(let u=u0;u<u1+.3;u+=6.1){
   const U=min(u1+.4,u+6.1);pinta(A.metal);o.caja(u,min(v,v+s*.035),U,max(v,v+s*.035),y+3.38,y+3.45,0xb89a5e,'');pinta(A.luminoso);o.cara('muro',[[u,y+3.392,v-s*.16],[U,y+3.392,v-s*.16],[U,y+3.392,v-s*.08],[u,y+3.392,v-s*.08]],[0,-1,0],0xffe3b0)
   pinta(A.liso,true);o.caja(U-.008,min(v,v+s*.006),U+.008,max(v,v+s*.006),y+3.45,min(H,y+4.15),0xa09d94,'at')
  }
  pinta(A.metal);o.caja(u1+.4,v0+2.7,u1+.435,v1-2.7,y+3.38,y+3.45,0xb89a5e,'')
  yield
  if(!i)for(const [v,s] of [[v0+2.75,-1],[v1-2.75,1]]){letras(marco(o,(u0+u1)/2,y+4.15,v,s*PI/2),'Check in',1.0,.06,0);yield}
  pinta(A.metal)
  yield
  // Testero: dos cajas de luz, puerta de servicio y zócalo.
  const E=marco(o,u1,y,(a+b)/2,0),largo=b-a;cartel(o,u1+.46,y+3.78,(v0+v1)/2,0,9,.62,R.letrero('Check in nacional · Domestic',0x2a2c2e,'#f0c462',620,56),false)
  for(const [x,q] of [[-1,['Cartagena','Vuela al Caribe','#0d6f8f','#ee8a55']],[1,['Eje Cafetero','Café, montaña y pueblos','#5a2e18','#c98b4b']]]){
   const w=min(3.6,largo*.36),c=x*(largo*.5-w*.5-.5);pinta(A.metal);E.caja(c-w/2-.07,c+w/2+.07,.75,.75+w*.56+.14,0,.10,0x3a3e41,'ae');E.letrero(c,.82+w*.28,.104,w,w*.56,R.anuncio(...q))
  }
  pinta(A.goma);E.caja(-largo/2,largo/2,0,.14,0,.02,0x3a3b3a,'ae');puerta(E,0,1.05)
  // Cabecera: paneles, zócalo, baños con sus pictogramas y sala de lactancia.
  pinta(A.panel);o.caja(u0-9.4,v0+1,u0,v1-1,y,min(H,y+4.1),crema,'a')
  pinta(A.goma);for(const [p,q,r,t] of [[u0-9.42,v0+.98,u0+.0,v0+1],[u0-9.42,v1-1,u0+.0,v1-.98],[u0-9.42,v0+1,u0-9.4,v1-1]])o.caja(p,q,r,t,y,y+.16,0x3a3b3a,'a')
  pinta(A.metal);for(const h of [2.75,4.02])for(const [p,q,r,t] of [[u0-9.415,v0+.985,u0,v0+1],[u0-9.415,v1-1,u0,v1-.985],[u0-9.415,v0+1,u0-9.4,v1-1]])o.caja(p,q,r,t,y+h,y+h+(h>3?.08:.025),0xa8926a,'')
  yield
  const B=marco(o,u0-9.4,y,(v0+v1)/2,PI),L=v1-v0-2
  for(const [x,tipo] of [[.32,'hombre'],[.14,'mujer'],[-.04,'familia'],[-.27,'lactancia']]){
   const c=x*L;vano(B,c,1.25,tipo)
   pinta(A.metal);B.caja(c+.86,c+1.30,1.45,1.89,0,.03,carbon,'ae');B.letrero(c+1.08,1.67,.034,.40,.40,R.opPicto(tipo))
  }
  B.letrero(.14*L,3.38,.05,3.3,.76,R.señal('Baños','Restrooms'));B.letrero(-.27*L,3.38,.05,3.3,.76,R.señal('Sala de lactancia','Nursing room'))
  pinta(A.metal);for(const c of [.14*L,-.27*L])B.caja(c-1.7,c+1.7,2.96,3.80,0,.045,carbon,'e')
  // Bebedero, extintor y banca de espera de los baños.
  pinta(A.metal,true);B.caja(-.47*L-.3,-.47*L+.3,.78,.92,0,.36,INOX,'e');B.caja(-.47*L-.22,-.47*L+.22,.2,.78,0,.2,GRIS,'ea');B.tubo([-.47*L,.92,.2],[-.47*L,1.04,.14],.012,INOX)
  pinta(A.panel,true);const [ex,,ev]=B.P(.44*L,0,.13);o.cilindro(ex,ev,.075,y+.55,y+1.02,0xc4252b,8,.075,undefined,true);B.caja(.44*L-.14,.44*L+.14,1.35,1.55,0,.012,0xc4252b,'ea')
  yield
  // Costados de la cabecera: puertas técnicas y rejillas.
  for(const [v,s] of [[v0+1,-1],[v1-1,1]]){
   const C=marco(o,u0-4.7,y,v,s*PI/2,s);puerta(C,-2.6,1.0);puerta(C,2.4,1.0)
   pinta(A.metal,true);for(let j=0;j<7;j++)C.prisma(-.55,.55,[[0,3.1+j*.075],[.035,3.1+j*.075],[0,3.155+j*.075]],0x8f979a,false)
   pinta(A.metal);C.caja(-.62,.62,3.04,3.08,0,.05,GRIS,'e');C.caja(-.62,.62,3.64,3.68,0,.05,GRIS,'e')
  }
  yield
 }
 function puerta(M,x,w){
  pinta(A.metal);M.caja(x-w/2-.07,x-w/2,0,2.17,0,.05,GRIS,'ae');M.caja(x+w/2,x+w/2+.07,0,2.17,0,.05,GRIS,'ae');M.caja(x-w/2,x+w/2,2.10,2.17,0,.05,GRIS,'eid')
  pinta(A.laminado);M.cara('muro',[[x-w/2,0,.012],[x+w/2,0,.012],[x+w/2,2.1,.012],[x-w/2,2.1,.012]],[0,0,1],0x767d80)
  pinta(A.metal,true);M.caja(x-w/2+.03,x+w/2-.03,.02,.26,.012,.018,INOX,'ae');M.tubo([x+w/2-.10,.98,.06],[x+w/2-.24,.98,.06],.012,INOX);M.caja(x+w/2-.12,x+w/2-.07,.9,1.1,.012,.03,INOX,'e')
 }
 // Vano de baño: nicho en mosaico, puerta con placa de empuje y luz cenital.
 function vano(M,x,w,tipo){
  pinta(A.metal);for(const s of [-1,1])M.caja(x+s*(w/2+.05)-.05,x+s*(w/2+.05)+.05,0,2.5,0,.10,0x6b6250,'ae');M.caja(x-w/2-.1,x+w/2+.1,2.4,2.5,0,.10,0x6b6250,'e')
  pinta(A.piedra);M.cara('muro',[[x-w/2,2.12,.01],[x+w/2,2.12,.01],[x+w/2,2.4,.01],[x-w/2,2.4,.01]],[0,0,1],0x55606a)
  pinta(A.madera);M.cara('muro',[[x-w/2,.02,.016],[x+w/2,.02,.016],[x+w/2,2.12,.016],[x-w/2,2.12,.016]],[0,0,1],tipo==='lactancia'?0xb48a94:0x8a6a48)
  pinta(A.metal,true);M.caja(x-w/2+.02,x+w/2-.02,.02,.30,.016,.024,INOX,'ae');M.caja(x+w/2-.22,x+w/2-.08,.95,1.35,.016,.026,INOX,'ae');M.caja(x-w/2,x+w/2,2.10,2.14,.0,.05,INOX,'e')
  for(const h of [.5,1.1,1.8])M.caja(x-w/2-.01,x-w/2+.03,h,h+.1,.0,.04,GRIS,'e')
  pinta(A.luminoso,true);M.cara('muro',[[x-w/2+.1,2.395,.02],[x+w/2-.1,2.395,.02],[x+w/2-.1,2.395,.08],[x-w/2+.1,2.395,.08]],[0,-1,0],0xfff1d6)
 }

 // --- Filas: postes, cintas con la aerolínea y letreros sobre los postes
 const deFila=q=>{let m=mostradores[0],d=1e9;const v=q.cara>0?q.v0:q.v1;for(const e of mostradores){const h=hypot(e.u-(q.u0+q.u1)/2,e.v-v);if(e.cara===q.cara&&h<d){d=h;m=e}}return m}
 for(const [k,q] of filas.entries()){
  const m=deFila(q),propia=cinta[m.aerolinea],c=propia??0x1c1f22,uv=R.opCinta(propia?m.aerolinea:'El Dorado',c)
  for(const [j,[a,b,e]] of q.lineas.entries()){
   const n=max(1,round((e-a)/2.1)),fuera=j===(q.cara>0?q.lineas.length-1:0)
   for(let i=0;i<=n;i++){
    const u=a+(e-a)*i/n;pinta(A.metal);o.cilindro(u,b,.028,F2+.03,F2+.92,INOX,6)
    pinta(A.metal,true);o.cilindro(u,b,.17,F2,F2+.05,INOX,9,.035);pinta(A.goma,true);o.cilindro(u,b,.04,F2+.82,F2+.95,carbon,5,.04,undefined,true)
    if(i===n)continue
    const U=a+(e-a)*(i+1)/n;for(const s of [1,-1]){const z=b+s*.003,[p,r]=s>0?[u,U]:[U,u];o.cara('rotulo',[[p,F2+.845,z],[r,F2+.845,z],[r,F2+.905,z],[p,F2+.905,z]],[0,0,s],0xffffff,{uv:[uv[0],uv[1],uv[2],uv[1],uv[2],uv[3],uv[0],uv[3]]})}
   }
   if(fuera){
    // Disco «Comienza aquí» en la boca de la fila y tablero de servicio en el centro.
    const abre=abs(a-q.u0)<.1?e:a,M=marco(o,abre,F2,b,q.cara*PI/2),D=R.opDisco(propia?m.aerolinea:'El Dorado',c),r=.25
    pinta(A.metal);M.tubo([0,.95,0],[0,1.72,0],.014,INOX,5)
    for(const s of [1,-1]){
     const g=Array.from({length:14},(_,t)=>t/14*2*PI),W=.40
     o.cara('rotulo',g.map(t=>M.P(r*cos(t)*s,1.95+r*sin(t),s*.012)),M.N(0,0,s),0xffffff,{uv:g.flatMap(t=>[(D[0]+D[2])/2+(D[2]-D[0])*W*1.12*cos(t)*(s>0?1:1),(D[1]+D[3])/2+(D[3]-D[1])*W*1.12*sin(t)])})
    }
    const u=a+(e-a)*round(n/2)/n,S=marco(o,u,F2,b,q.cara*PI/2),t=[['Entrega de equipaje','Baggage drop',''],['Prioritario','Priority','estrella'],['Sin equipaje','Hand luggage only','sin']][k%3],F=R.opFila(t[0],t[1],c,t[2])
    pinta(A.metal);S.tubo([0,.95,0],[0,1.24,0],.014,INOX,5);S.caja(-.33,.33,1.22,1.54,-.012,.012,INOX,'');S.letrero(0,1.38,.015,.63,.30,F);cartel(o,u,F2+1.38,b-q.cara*.015,-q.cara*PI/2,.63,.30,F,false)
    // Tapete de bienvenida delante de la boca.
    pinta(A.tela,true);const l=q.cara*.25,z0=b+l,z1=b+q.cara*1.35,x0=abre===e?e+.1:a-1.25,x1=x0+1.15;o.cara('muro',[[x0,F2+.008,z0],[x1,F2+.008,z0],[x1,F2+.008,z1],[x0,F2+.008,z1]],[0,1,0],propia??0x3a3f44)
   }
   yield
  }
 }
 // Pendones rodantes y medidores de equipaje de mano.
 for(const [u,v,s,i] of pendonesOp){
  const m=deFila(filas[i]),c=color(m),M=marco(o,u,F2,v,s*PI/2),uv=R.opPendon(m.aerolinea,c,i%2?'Vuelos|nacionales e|internacionales':'Si tu equipaje|supera estas|medidas,|entrégalo aquí',i%2?'Domestic and|international flights':'If your bag exceeds|these sizes,|please check it',i%2?'23 kg':'10 kg')
  pinta(A.panel);M.caja(-.31,.31,.16,1.86,-.03,.03,HUESO,'');M.letrero(0,1.02,.034,.585,1.56,uv);cartel(o,...M.P(0,1.02,-.034),(-s)*PI/2,.585,1.56,uv,false)
  pinta(A.metal,true);M.caja(-.33,.33,.09,.13,-.24,.24,INOX,'');for(const x of [-.28,.28])for(const z of [-.19,.19])M.poste(x,z,.03,0,.09,carbon,6)
  for(const x of [-.2,.2]){M.tubo([x,.13,.2],[x,.30,.2],.010,INOX);M.tubo([x,.30,.2],[x,.30,.03],.010,INOX)}
  if(i%4===3)yield
 }
 yield
 for(const [u,v,s] of medidoresOp){
  const M=marco(o,u,F2,v,s*PI/2),uv=R.opMedidor()
  pinta(A.metal);M.caja(-.31,.31,.08,.12,-.48,.48,INOX,'');pinta(A.panel);M.caja(-.29,.29,.12,1.42,-.46,-.42,0x22303c,'a')
  // Dos cajones abiertos por arriba, donde se prueba la maleta.
  for(const [z0,z1,h] of [[-.42,-.04,.86],[0,.44,.52]]){for(const x of [-.29,.27])M.caja(x,x+.02,.12,h,z0,z1,HUESO,'a');M.caja(-.27,.27,.12,h,z1-.02,z1,0x22303c,'a')}
  M.letrero(0,1.14,-.414,.54,.405,uv);M.letrero(0,.32,.445,.50,.36,uv)
  pinta(A.goma,true);for(const x of [-.26,.26])for(const z of [-.42,.42])M.poste(x,z,.035,0,.08,carbon,6)
  yield
 }

 // --- Quioscos: cuerpo inclinado, pantalla, lector, ranura y base
 for(const [k,[u,v,a]] of quioscos.entries()){
  const M=marco(o,u,F2,v,a?-PI/2:PI/2),cuerpo=[[-.22,.05],[.20,.05],[.20,.86],[.02,1.50],[-.12,1.52],[-.22,1.30]]
  pinta(A.laminado);M.prisma(-.27,.27,cuerpo,BLANCO);pinta(A.metal);M.caja(-.29,.29,0,.05,-.25,.24,0x3b3f42)
  // Pantalla sobre el plano inclinado y vinilo de la puerta.
  M.letrero(0,1.205,.1185,.42,.36,R.opQuiosco(),.102);M.letrero(0,.36,.204,.42,.10,R.opDorado())
  pinta(A.panel,true);M.cara('muro',[[-.24,.98,.169],[.24,.98,.169],[.24,1.44,.040],[-.24,1.44,.040]],[0,.27,.96],0x202427)
  M.cara('muro',[[-.23,.09,.202],[.23,.09,.202],[.23,.74,.202],[-.23,.74,.202]],[0,0,1],0x23303a);M.letrero(0,1.475,.034,.36,.06,R.opDorado(),.016)
  // Espalda: puerta de servicio con rejilla y el nombre, porque el hall la ve primero.
  cartel(o,...M.P(0,1.02,-.224),(a?1:-1)*PI/2,.40,.094,R.opDorado(),false);pinta(A.panel,true);M.cara('muro',[[-.22,.12,-.223],[.22,.12,-.223],[.22,.88,-.223],[-.22,.88,-.223]],[0,0,-1],0xcfd2cf)
  for(let j=0;j<4;j++)M.cara('muro',[[-.14,.20+j*.035,-.226],[.14,.20+j*.035,-.226],[.14,.216+j*.035,-.226],[-.14,.216+j*.035,-.226]],[0,0,-1],0x3b3f42);M.cara('muro',[[.15,.5,-.226],[.18,.5,-.226],[.18,.6,-.226],[.15,.6,-.226]],[0,0,-1],0x3b3f42)
  // Lector de pasaporte, ranura del pase, datáfono y luz.
  M.prisma(-.21,-.02,[[.18,.80],[.30,.80],[.30,.83],[.18,.90]],0x1b1e20);M.caja(.05,.22,.77,.84,.20,.235,0x1b1e20,'ea');pinta(A.luminoso,true);M.caja(.07,.20,.80,.812,.235,.238,0x58c8ff,'ea');M.cara('muro',[[-.19,.872,.225],[-.04,.872,.225],[-.04,.845,.285],[-.19,.845,.285]],[0,.9,.4],0xd9402f)
  pinta(A.liso,true);if(k%3===0)M.caja(.09,.18,.70,.79,.236,.24,0xf7f6f1,'ea')
  pinta(A.metal,true);M.poste(-.16,-.16,.012,1.45,1.82,INOX,5);pinta(A.luminoso,true);M.caja(-.19,-.13,1.82,1.87,-.19,-.13,k%7===4?0xe5483c:0x39e07a,'')
  yield
 }
 yield

 // --- Filtros de seguridad: vidrio esmerilado curvo con herrajes
 for(let i=1;i<vidrioIntl.length;i++){
  const [a,b]=vidrioIntl[i-1],[c,d]=vidrioIntl[i],l=hypot(c-a,d-b),n=max(1,round(l/1.6))
  pinta(A.liso);o.pared('tabique',a,b,c,d,F2+.12,F2+2.05,0xbfd8d4,1,2,{...claro,...niebla});o.pared('tabique',a,b,c,d,F2+2.05,F2+2.7,0xa9bdba,1,2,{...claro,...vidrioClaro})
  pinta(A.metal);o.barra([a,F2+2.72,b],[c,F2+2.72,d],.035,INOX,5);o.barra([a,F2+.06,b],[c,F2+.06,d],.06,GRIS,4)
  for(let j=0;j<=n;j++){
   const u=a+(c-a)*j/n,v=b+(d-b)*j/n;pinta(A.metal);if(j===0||j===n)o.caja(u-.045,v-.045,u+.045,v+.045,F2,F2+2.75,INOX);else o.barra([u,F2+.1,v],[u,F2+2.7,v],.013,0x7d8a88,4)
   pinta(A.metal,true);for(const h of [.3,1.95])o.caja(u-.055,v-.055,u+.055,v+.055,F2+h,F2+h+.08,GRIS,'')
  }
  yield
 }
 // Torniquetes: gabinete de acero, tapa de vidrio negro, hojas, lector y flecha.
 for(const [k,[u,v,e]] of torniquetes.entries()){
  const M=marco(o,u,F2,v,e==='u'?0:PI/2),cerrado=k%5===3,luz=cerrado?0xff4a43:0x49f07c
  pinta(A.metal);M.prisma(-.12,.12,[[-.65,.03],[.65,.03],[.65,.88],[.56,1.0],[-.56,1.0],[-.65,.88]],INOX);pinta(A.piedra);M.caja(-.115,.115,1.0,1.03,-.55,.55,carbon,'a')
  pinta(A.goma,true);M.caja(-.13,.13,0,.06,-.67,.67,0x34383a,'at')
  // Hoja de vidrio a cada lado, con canto verde.
  pinta(A.liso);for(const s of [-1,1]){M.cara('tabique',[[s*.13,.25,0],[s*.70,.25,0],[s*.66,1.25,0],[s*.13,1.35,0]],[0,0,1],0xa9d3cc,{...claro,alfa:.30});pinta(A.metal,true);M.caja(s>0?.12:-.16,s>0?.16:-.12,.22,1.36,-.02,.02,GRIS);pinta(A.liso)}
  pinta(A.luminoso);M.caja(-.123,.123,.90,.915,-.5,.5,luz,'aefet')
  M.letrero(0,.74,.654,.17,.17,R.opPicto(cerrado?'alto':'flecha'))
  // Lector de pases sobre la tapa, inclinado hacia quien llega.
  pinta(A.panel,true);M.prisma(-.09,.09,[[.24,1.03],[.50,1.03],[.50,1.07],[.24,1.17]],0x15181a);pinta(A.luminoso,true);M.cara('muro',[[-.06,1.083,.47],[.06,1.083,.47],[.06,1.157,.28],[-.06,1.157,.28]],[0,.93,.36],cerrado?0x7a2521:0x2fae5c)
  pinta(A.metal,true);for(const h of [.3,.6])M.cara('muro',[[.1215,h,-.5],[.1215,h,.5],[.1215,h+.008,.5],[.1215,h+.008,-.5]],[1,0,0],0x6f7678)
  if(k%5===4)yield
 }
 yield
 // Línea de rayos X: mesa de bandejas, rodillos, túnel, monitor y salida.
 const linea=(u,v,a,l,cerca,i)=>{
  const M=marco(o,u,F2,v,a),z=l/2
  pinta(A.metal);M.caja(-.42,.42,.60,.70,-z,z,GRIS,'');for(const s of [-1,1])M.caja(s*.44-.02,s*.44+.02,.68,.80,-z,z,INOX,'')
  for(const p of [-z+.2,-z*.45,z*.45,z-.2])for(const s of [-.38,.38])M.caja(s-.03,s+.03,0,.6,p-.03,p+.03,0x5c6366,'at')
  pinta(A.goma);M.cara('muro',[[-.38,.715,-1.5],[.38,.715,-1.5],[.38,.715,1.9],[-.38,.715,1.9]],[0,1,0],GOMA)
  // Túnel: caja biselada, franja azul, aro de la boca y cortina de plomo.
  pinta(A.panel);M.prisma(-.62,.62,[[-1.05,.28],[1.05,.28],[1.05,1.42],[.85,1.58],[-.85,1.58],[-1.05,1.42]],0xe2e4e1);pinta(A.laminado);for(const s of [-1,1])M.cara('muro',[[s*.625,1.02,-1.0],[s*.625,1.02,1.0],[s*.625,1.20,1.0],[s*.625,1.20,-1.0]],[s,0,0],0x2f6fa8)
  for(const s of [-1,1]){pinta(A.goma);M.cara('muro',[[-.40,.72,s*1.054],[.40,.72,s*1.054],[.40,1.32,s*1.054],[-.40,1.32,s*1.054]],[0,0,s],0x0f1113);for(let j=0;j<6;j++){const x=-.40+j*.134,d=s*(1.07+(j%2)*.014);M.cara('muro',[[x,.76,d+s*.03],[x+.126,.76,d+s*.03],[x+.126,1.32,d],[x,1.32,d]],[0,0,s],j%2?0x33383b:0x272b2e)}}
  // Consola del operador y bandejas grises.
  pinta(A.panel);M.caja(.72,1.12,.0,.98,-.75,-.15,0xcfd2cf);M.prisma(.76,1.08,[[-.34,1.05],[-.28,1.05],[-.38,1.46],[-.44,1.46]],carbon);pinta(A.luminoso);M.cara('muro',[[.79,1.09,-.279],[1.05,1.09,-.279],[1.05,1.43,-.366],[.79,1.43,-.366]],[0,.23,.97],0xd98b3a)
  for(const [p,n] of [[z-.45,5+i%3],[-z+.4,3]])for(let j=0;j<n;j++){pinta(A.liso,!cerca);M.prisma(-.24,.24,[[p-.19,.72+j*.055],[p+.19,.72+j*.055],[p+.22,.80+j*.055],[p-.22,.80+j*.055]],j%2?0x8d9499:0x9ba2a6)}
  if(cerca){
   pinta(A.metal,true);for(let j=0;j<12;j++)M.tubo([-.40,.70,1.98+j*.10],[.40,.70,1.98+j*.10],.03,INOX,5)
   for(let j=0;j<7;j++)M.tubo([-.40,.70,-1.62-j*.12],[.40,.70,-1.62-j*.12],.03,INOX,5)
   pinta(A.liso,true);M.caja(-.14,.10,.80,.90,z-1.05,z-.80,0x27435f);M.prisma(-.22,.22,[[z-1.15,.72],[z-.72,.72],[z-.70,.80],[z-1.17,.80]],0x9ba2a6);pinta(A.luminoso,true);M.caja(-.5,-.38,1.58,1.66,.4,.52,0xff9a2e,'a')
  }
  // Arco detector o escáner corporal, en el paso del costado.
  const x=-1.75,p=.2
  if(i%3===1){ // cabina de escáner: dos medias cañas de vidrio
   pinta(A.panel);M.caja(x-.62,x+.62,0,.05,p-.55,p+.55,0x4b5154);M.caja(x-.66,x+.66,2.12,2.28,p-.55,p+.55,0xe2e4e1,'');for(const s of [-1,1]){M.caja(x+s*.60-.05,x+s*.60+.05,.05,2.12,p-.42,p-.30,0xe2e4e1,'at');M.caja(x+s*.60-.05,x+s*.60+.05,.05,2.12,p+.30,p+.42,0xe2e4e1,'at');pinta(A.liso);M.cara('tabique',[[x+s*.60,.05,p-.3],[x+s*.60,.05,p+.3],[x+s*.60,2.12,p+.3],[x+s*.60,2.12,p-.3]],[s,0,0],0x9fc0c4,{...claro,alfa:.35});pinta(A.panel)}
  }else{
   pinta(A.panel);for(const s of [-1,1])M.caja(x+s*.46-.07,x+s*.46+.07,0,2.2,p-.30,p+.30,0xe2e4e1,'at');M.caja(x-.53,x+.53,2.2,2.36,p-.30,p+.30,0xd3d6d3,'')
   pinta(A.luminoso);M.cara('muro',[[x-.2,2.25,p+.304],[x+.2,2.25,p+.304],[x+.2,2.31,p+.304],[x-.2,2.31,p+.304]],[0,0,1],0x49f07c);for(const s of [-1,1])M.cara('muro',[[x+s*.46-.02,.3,p+.304],[x+s*.46+.02,.3,p+.304],[x+s*.46+.02,2.0,p+.304],[x+s*.46-.02,2.0,p+.304]],[0,0,1],0x5aa9d6)
  }
 }
 for(let i=0;i<8;i++){linea(-44+i*5,-54-i*3.45,2.18+PI/2,6.4,false,i);yield}
 for(let i=0;i<4;i++){linea(-78+i*4.6,-30,PI/2,6.4,true,i);yield}
 cartel(o,16.6,F2+3.5,-60.6,0,9,1.05,R.señal('Salidas Internacionales','International Departures','arriba'))
 cartel(o,-72.4,F2+3.5,-13,PI/2,8.4,1.0,R.señal('Salidas Nacionales','Domestic Departures','arriba'));yield
 // Preparación antes de los rayos X: mesas con bandejas apiladas y avisos.
 const liquidos=R.opAviso('Líquidos','Liquids',[[1,'Hasta 100 ml','Up to 100 ml'],[1,'Bolsa de 1 litro','1 litre clear bag'],[0,'Botellas de agua','Water bottles'],[0,'Aerosoles','Sprays']],0x1d6fa5),aparatos=R.opAviso('Electrónicos','Electronics',[[1,'Portátil afuera','Laptop out'],[1,'Tableta afuera','Tablet out'],[1,'Bolsillos vacíos','Empty pockets'],[0,'Baterías sueltas','Loose batteries']],0x7a4a9a)
 for(let i=0;i<4;i++){
  const M=marco(o,-78+i*4.6,F2,-24.4,PI/2)
  pinta(A.metal);M.caja(-.6,.6,.80,.85,-1.2,1.2,INOX,'');for(const x of [-.54,.54])for(const z of [-1.1,1.1])M.caja(x-.03,x+.03,0,.8,z-.03,z+.03,0x5c6366,'at');M.caja(-.5,.5,.26,.29,-1.1,1.1,GRIS,'')
  pinta(A.liso);for(let j=0;j<9-i;j++)M.prisma(-.24,.24,[[-.95,.85+j*.05],[-.55,.85+j*.05],[-.52,.93+j*.05],[-.98,.93+j*.05]],j%2?0x8d9499:0x9ba2a6)
  for(const [x,z,uv] of [[1.15,-1.1,i%2?aparatos:liquidos],[1.15,8.2,i%2?liquidos:aparatos]]){pinta(A.metal);M.caja(x-.40,x+.40,.62,1.78,z-.03,z+.02,0x3b3f42,'');M.poste(x,z,.03,.02,.62,INOX,6);M.poste(x,z,.24,0,.025,GRIS,10,.22,true);M.letrero(x,1.20,z+.025,.75,1.10,uv)}
  yield
 }
 // Mural del filtro nacional.
 {const M=marco(o,-70.4,F2,-43.9,PI/2);pinta(A.metal);M.caja(-8.7,8.7,2.35,6.85,-.08,.06,0x3a3e41,'e');M.letrero(0,4.6,.07,17,4.2,R.anuncio('Buen viaje','Have a nice trip','#123c5a','#e7a33c'))}
 // Migración: casetas en línea detrás del vidrio curvo, cada una con su número encendido.
 for(let i=0;i<8;i++){
  const M=marco(o,3.6,F2,-71.5+i*3.3,0),abierta=i%3!==2
  pinta(A.laminado);M.caja(-.95,.55,0,1.05,-.9,.75,HUESO,'a');pinta(A.piedra);M.caja(-1.0,.60,1.05,1.10,.35,.95,0x3b3f42,'');pinta(A.laminado);M.caja(-.95,.55,.12,.30,.75,.757,0x1c4f7c,'ea')
  pinta(A.metal);for(const [x,z] of [[-.92,-.87],[.52,-.87],[-.92,.72],[.52,.72]])M.caja(x-.03,x+.03,1.05,2.35,z-.03,z+.03,GRIS,'at');pinta(A.panel);M.caja(-1.02,.62,2.35,2.85,-.95,.85,0x1b2f40,'')
  pinta(A.liso);M.cara('tabique',[[-.90,1.10,.72],[.50,1.10,.72],[.50,2.3,.72],[-.90,2.3,.72]],[0,0,1],0xa9c4c0,{...claro,alfa:.16})
  M.letrero(-.42,2.6,.856,1.08,.30,R.opPlaca('Migración',0x1b2f40));pinta(A.luminoso);M.caja(.20,.56,2.40,2.80,.85,.88,abierta?0x2fae5c:0x8c2a25,'e');M.letrero(.38,2.6,.884,.30,.24,R.numero(i+1))
  pinta(A.panel,true);M.caja(-.62,-.12,1.18,1.50,-.02,.02,carbon,'');M.caja(-.40,-.34,1.05,1.2,-.02,.02,carbon,'at');M.caja(.10,.34,1.10,1.22,.40,.62,0x2b2f32);M.tubo([.42,1.1,.8],[.42,1.42,.8],.012,INOX);M.caja(.38,.46,1.42,1.49,.77,.83,carbon,'')
  // Barrera entre casetas.
  pinta(A.metal);M.tubo([.62,.95,.5],[1.35,.95,.5],.025,INOX,5);M.poste(1.35,.5,.03,0,.97,INOX,6);pinta(A.liso);M.cara('tabique',[[1.4,.2,.5],[2.2,.2,.5],[2.2,1.1,.5],[1.4,1.1,.5]],[0,0,1],0xa9d3cc,{...claro,alfa:.3})
  yield
 }

 // --- Llegadas: tabiques con vinilo, zócalo y perfiles
 const tabique1=(a,b,c,d)=>{
  const l=hypot(c-a,d-b),n=max(1,round(l/3)),v=a===c
  pinta(A.liso);o.pared('tabique',a,b,c,d,F1+.14,F1+.82,0xc4d5d2,1,3,{...claro,alfa:.40});o.pared('tabique',a,b,c,d,F1+.82,F2-LOSA,0xa9bdba,1,3,{...claro,...vidrioClaro})
  pinta(A.metal);const g=(h0,h1,k,col)=>v?o.caja(a-k,min(b,d),a+k,max(b,d),F1+h0,F1+h1,col,''):o.caja(min(a,c),b-k,max(a,c),b+k,F1+h0,F1+h1,col,'')
  g(0,.14,.045,GRIS);g(2.6,2.66,.035,0x8f979a);g(5.55,5.63,.05,0x8f979a)
  for(let i=0;i<=n;i++){const u=a+(c-a)*i/n,w=b+(d-b)*i/n;o.caja(u-.05,w-.05,u+.05,w+.05,F1,F2-LOSA,0x8f979a)}
  // Vinilo bajo y filetes a la altura de los ojos: no tapan las bandas del fondo.
  pinta(A.liso);for(const h of [.82,1.40,1.46])for(const s of [1,-1])o.pared('muro',v?a+s*.006:a,v?b:b+s*.006,v?c+s*.006:c,v?d:d+s*.006,F1+h,F1+h+.022,0xb89a5e,(v?b<d:c<a)===(s>0)?1:-1,6)
 }
 for(const t of [[29.5,-44.9,80.5,-44.9],[80.5,-44.9,134.6,-44.9],[145.4,-44.9,184.8,-44.9],[-14.8,31,-14.8,55],[-14.8,-18,-14.8,8],[-14.8,16,-14.8,19.6]]){tabique1(...t);yield}
 pinta(A.panel)
 for(const [a,b,c,d] of [[-14.8,-47.6,-14.8,-42],[24,-47.6,27.5,-47.6],[27.5,-47.6,29.5,-44.9],[184.8,-44.9,184.8,-42.8],[184.8,-42.8,215.9,-42.8],[215.9,-42.8,215.9,NORTE],[-14.8,81.4,-14.8,87.6],[-14.8,87.6,0,87.6],[-14.8,-30,-14.8,-18],[-14.8,-47.6,-6,-47.6]])for(const l of [1,-1])o.pared('muro',a,b,c,d,F1,F2-LOSA,crema,l,3)
 yield
 // Fondos de las salas de equipaje, con franja y cajas de luz.
 for(const [a,b,c,d] of [[30,-76,184.4,-76],[30,-76,30,-47],[184.4,-76,184.4,-45],[-62,-47.6,-62,87.4],[-62,87.4,-17,87.4],[-62,-47.6,-17,-47.6]]){for(const l of [1,-1])o.pared('muro',a,b,c,d,F1,F2-LOSA,0xc9c6bc,l,6);yield}
 {
  const lema=[['Bogotá','2.600 metros más cerca de las estrellas','#1b4f8c','#e4a63a'],['Colombia','El país de la belleza','#0f6b4f','#f0c23c'],['Bienvenidos','Welcome to Bogotá','#7a1f3d','#f0b23c']]
  for(const [i,[u,v,a]] of [[52,-75.9,PI/2],[90,-75.9,PI/2],[138,-75.9,PI/2],[-61.9,-33,0],[-61.9,-6,0],[-61.9,20,0],[-61.9,48,0],[-61.9,72,0]].entries()){const M=marco(o,u,F1,v,a);pinta(A.metal);M.caja(-3.1,3.1,1.5,4.95,0,.12,0x3a3e41,'e');M.letrero(0,3.22,.125,5.9,3.2,R.anuncio(...lema[i%3]))}
  pinta(A.panel);o.caja(30,-75.99,184.4,-75.9,F1,F1+.9,0x8f8a7d,'a');o.caja(-61.99,-47.6,-61.9,87.4,F1,F1+.9,0x8f8a7d,'a');yield
 }
 // --- Salidas de pasajeros: portal con dintel, hojas abiertas y prohibido el regreso
 for(const s of salidas1){
  const v=s.eje==='v',M=marco(o,s.u,F1,s.v,v?0:PI/2),l=v?4:5.4,p=v?1.78:2.4,H=F2-LOSA-F1
  pinta(A.metal);for(const x of [-l,-p,p,l])M.caja(x-.1,x+.1,0,H,-.1,.1,0x7f878a,'at');for(const x of [-p,p])M.caja(x-.16,x+.16,0,2.72,-.24,.24,INOX,'a')
  pinta(A.panel);M.caja(-l,l,2.7,H,-.2,.2,oscuro,'t');M.letrero(0,3.5,.215,v?7:8.4,v?.95:1.05,R.señal(s.texto,s.texto.includes('Inter')?'International Arrivals':'Domestic Arrivals'))
  pinta(A.metal);{const a=(v?7:8.4)/2+.06,b=(v?.95:1.05)/2+.06;M.caja(-a,a,3.5-b,3.5+b,.2,.21,0x7d8587,'eaidt')}
  pinta(A.metal);M.caja(-p,p,2.52,2.72,-.32,.32,INOX,'');M.caja(-l,l,4.62,4.68,.2,.23,0xb89a5e,'');pinta(A.luminoso);M.cara('muro',[[-p+.2,2.515,-.05],[p-.2,2.515,-.05],[p-.2,2.515,.05],[-p+.2,2.515,.05]],[0,-1,0],0xfff1d6);M.caja(-.25,.25,2.58,2.64,.32,.33,0xe5483c,'e')
  for(const q of [-1,1]){
   const a=q*p,b=q*l,[x0,x1]=[min(a,b),max(a,b)];pinta(A.liso);M.cara('tabique',[[x0,.12,0],[x1,.12,0],[x1,2.7,0],[x0,2.7,0]],[0,0,1],0xc4d5d2,{...claro,alfa:.34});M.cara('tabique',[[x0,1.0,.01],[x1,1.0,.01],[x1,1.6,.01],[x0,1.6,.01]],[0,0,1],0xe3ecea,{...claro,alfa:.7})
   // Hoja corrediza recogida sobre el fijo.
   pinta(A.metal);const h=[min(a+q*.2,a+q*1.5),max(a+q*.2,a+q*1.5)];M.caja(h[0],h[1],2.42,2.5,-.14,-.09,GRIS,'');M.caja(h[0],h[1],.02,.12,-.14,-.09,GRIS,'');for(const x of h)M.caja(x-.03,x+.03,.02,2.5,-.14,-.09,GRIS,'at');M.caja(x0,x1,0,.12,-.05,.05,GRIS,'a')
   M.letrero((a+b)/2,1.3,.02,.46,.46,R.opPicto('noentrar'));M.letrero((a+b)/2,1.86,.02,1.1,.31,R.opPlaca('No regresar',0xc4252b))
  }
  pinta(A.liso,true);M.caja(-p,p,0,.008,.55,.70,0xf3c12c,'a')
  yield
 }
 // Vallas de espera con vidrio, pasamanos y pies.
 for(const [[a,b],[c,d]] of vallas){
  pinta(A.metal);o.barra([a,F1+.98,b],[c,F1+.98,d],.03,INOX,6);o.barra([a,F1+.12,b],[c,F1+.12,d],.018,INOX,4);pinta(A.liso);o.pared('tabique',a,b,c,d,F1+.14,F1+.92,0xa9bdba,1,3,{...claro,alfa:.14})
  for(let i=0;i<=3;i++){const u=a+(c-a)*i/3,v=b+(d-b)*i/3;pinta(A.metal);o.caja(u-.025,v-.025,u+.025,v+.025,F1,F1+.98,INOX);pinta(A.metal,true);o.cilindro(u,v,.09,F1,F1+.02,GRIS,8,.09,undefined,true)}
 }
 yield
 // --- Módulos de taxis, alquiler y turismo
 const oferta={
  Taxis:{c:0xf3c12c,t:'#1b1d1f',marcas:[['Taxi Imperial',0xf3c12c,'#1b1d1f'],['Tarifa fija',0x1b1d1f],['Bogotá',0xf3c12c,'#1b1d1f'],['Sabana',0x1b1d1f]]},
  Alquiler:{c:0x2d3c47,t:'#fff',marcas:[['Hertz',0xf2c500,'#111'],['AVIS',0xc8102e],['Localiza',0x0a7a3e],['Alamo',0x1c4f9c]]},
  Hoteles:{c:0x2d3c47,t:'#fff',marcas:[['Hoteles',0x7a4a2a],['Tours',0x0f6b4f],['Traslados',0x1d6fa5],['Monserrate',0x7a1f3d]]}
 }
 for(const [a,b,c,d,t] of modulos1){
  const M=marco(o,(a+c)/2,F1,(b+d)/2,PI/2),w=(c-a)/2,h=(d-b)/2,q=oferta[t.split(' ')[0]],n=4,p=2*w/n
  pinta(A.laminado);M.caja(-w,w,.1,1.0,-h,h-.12,BLANCO,'a');pinta(A.piedra);M.caja(-w-.05,w+.05,1.0,1.05,-h-.05,h-.05,0xe2ddd0,'');pinta(A.madera);M.caja(-w,w,1.16,1.20,h-.34,h+.02,0x8a6a48,'')
  pinta(A.goma);M.caja(-w+.04,w-.04,0,.1,-h+.04,h-.18,0x2c2e30,'at')
  // Banda luminosa superior sobre cuatro postes.
  pinta(A.metal);for(const x of [-w+.2,w-.2])for(const z of [-h+.12,h-.28])M.caja(x-.035,x+.035,1.05,2.72,z-.035,z+.035,INOX,'at');pinta(A.panel);M.caja(-w,w,2.72,3.34,-h+.05,h-.18,q.c,'')
  pinta(A.metal);for(const z of [h-.18,-h+.04])M.caja(-min(3.26,w-.44),min(3.26,w-.44),2.75,3.33,z,z+.004+(z<0?.006:0),0x4b5154,z>0?'eaidt':'faidt')
  M.letrero(0,3.04,h-.172,min(6.4,2*w-1),.50,R.letrero(t,q.c,q.t==='#fff'?'#ffffff':q.t,420,56));cartel(o,...M.P(0,3.04,-h+.034),-PI/2,min(6.4,2*w-1),.50,R.letrero(t,q.c,q.t==='#fff'?'#ffffff':q.t,420,56),false)
  pinta(A.luminoso);M.cara('muro',[[-w+.3,2.715,-.25],[w-.3,2.715,-.25],[w-.3,2.715,-.13],[-w+.3,2.715,-.13]],[0,-1,0],0xfff1d6)
  yield
  for(let i=0;i<n;i++){
   const x=-w+(i+.5)*p,[nombre,fc,ti]=q.marcas[i]
   pinta(A.laminado);M.caja(x-p/2+.05,x+p/2-.05,.16,.94,h-.12,h-.09,fc,'e');M.letrero(x,.55,h-.084,p-.16,.72,R.opPlaca(nombre,fc,ti))
   pinta(A.metal);for(const s of [-.9,.9])M.caja(x+s*p/2-.02,x+s*p/2+.02,1.05,1.16,h-.2,h-.16,INOX,'at');M.caja(x+p/2-.02,x+p/2+.02,1.05,1.5,-h+.2,h-.1,GRIS,'a')
   // Equipo de cada puesto.
   pinta(A.panel,true);M.caja(x-.55,x-.03,1.24,1.56,-.10,-.06,carbon,'');M.caja(x-.32,x-.26,1.05,1.25,-.10,-.06,carbon,'at');M.caja(x-.50,x-.10,1.052,1.07,-.42,-.28,0x2f3336);M.caja(x+.25,x+.55,1.05,1.22,-.40,-.12,0x4a5054);M.prisma(x+.70,x+.80,[[.30,1.20],[.44,1.20],[.44,1.23],[.30,1.29]],0x23272a)
   pinta(A.liso,true);M.caja(x-.95,x-.62,1.20,1.32,h-.28,h-.20,0xb9d0d6,'a');for(let j=0;j<3;j++)M.caja(x-.93+j*.105,x-.84+j*.105,1.22,1.42,h-.255+j*.006,h-.25+j*.006,[0xd9542b,0x1d6fa5,0xe8b72e][(i+j)%3],'a');M.caja(x+.30,x+.50,1.22,1.225,-.36,-.16,0xf4f2ea)
   pinta(A.metal,true);M.poste(x+.1,-h-.55,.20,0,.05,0x3b3f42,8,.03);M.poste(x+.1,-h-.55,.022,.03,.66,INOX,5);pinta(A.tela,true);M.poste(x+.1,-h-.55,.19,.66,.73,0x25292d,8,.19,true)
   yield
  }
 }
 // --- Cajeros automáticos bajo una misma marquesina
 {
  const bancos=[['Bancolombia',0xf3c12c,'#1b1d1f'],['Davivienda',0xc8202f],['BBVA',0x1c4f9c],['Banco de Bogotá',0x123f8a],['Servibanca',0x2a8a4c]]
  const v0=cajeros[0][1],v1=cajeros.at(-1)[1],C=marco(o,-13.75,F1,(v0+v1)/2,0);pinta(A.panel);C.caja(-4.0,4.0,2.32,2.86,-1.05,.12,0x22272b,'');C.caja(-4.0,4.0,0,2.32,-1.05,-.22,0x3a4045,'at')
  C.letrero(0,2.59,.125,4.6,.42,R.letrero('Cajeros automáticos · ATM',0x22272b,'#ffffff',420,40));pinta(A.luminoso);C.cara('muro',[[-3.8,2.315,-.05],[3.8,2.315,-.05],[3.8,2.315,.05],[-3.8,2.315,.05]],[0,-1,0],0xfff1d6)
  yield
  for(const [i,[,v]] of cajeros.entries()){
   const M=marco(o,-13.75,F1,v,0),[n,c,t]=bancos[i]
   // Cuerpo con la consola saliente y la cabecera del banco encendida.
   pinta(A.metal);M.prisma(-.42,.42,[[-.30,0],[.0,0],[.0,.92],[-.10,1.72],[-.30,1.72]],0xc9cdce);M.prisma(-.40,.40,[[-.02,.74],[.16,.80],[.16,.86],[-.03,.98]],0x3a4045);pinta(A.laminado);M.caja(-.44,.44,1.72,2.0,-.30,-.02,GRIS,'e');M.letrero(0,1.86,-.014,.84,.24,R.opPlaca(n,c,t));M.cara('muro',[[-.42,.08,.004],[.42,.08,.004],[.42,.62,.004],[-.42,.62,.004]],[0,0,1],c)
   M.letrero(-.08,1.32,-.044,.44,.33,R.opCajero(n,c),.042)
   pinta(A.panel,true);M.cara('muro',[[-.33,1.12,-.0215],[.17,1.12,-.0215],[.17,1.52,-.0715],[-.33,1.52,-.0715]],[0,.12,.99],0x15181a);M.caja(.22,.38,1.22,1.29,-.04,-.012,0x15181a,'ea');M.caja(-.30,.10,.93,.965,-.02,.02,0x0e1012,'e');M.caja(.20,.38,1.38,1.46,-.06,-.02,0x15181a,'e')
   for(let f=0;f<3;f++)for(let k=0;k<4;k++)M.caja(-.13+k*.065,-.08+k*.065,.90+f*-.022+.012,.915+f*-.022+.012,.045+f*.036,.072+f*.036,k===3?[0xd2232a,0xf3c12c,0x2a8a4c][f]:0xb9bec0,'ae')
   pinta(A.luminoso,true);M.caja(.24,.36,1.245,1.258,-.012,-.008,0x4be38a,'e');M.caja(-.28,.08,.968,.974,-.0,.021,0x58c8ff,'e')
   // Aletas de privacidad y poste de la fila.
   pinta(A.laminado);for(const s of [-1,1])M.caja(s*.70-.015,s*.70+.015,.75,2.32,-.22,.10,0xaeb6b8,'at')
   yield
  }
 }
 // --- Bandas de equipaje: placas de caucho traslapadas, faldón y borde de acero
 for(const [k,[u0,u1,v]] of R.bandas.entries()){
  const w=1.35,h=.43,borde=[],recta=u1-u0,n=round(recta/.5),g=8
  for(let i=0;i<n;i++)borde.push([u0+recta*i/n,v-w,u0+recta*i/n,v-h]);for(let i=0;i<g;i++){const a=i/g*PI;borde.push([u1+w*sin(a),v-w*cos(a),u1+h*sin(a),v-h*cos(a)])}
  for(let i=0;i<n;i++)borde.push([u1-recta*i/n,v+w,u1-recta*i/n,v+h]);for(let i=0;i<g;i++){const a=i/g*PI;borde.push([u0-w*sin(a),v+w*cos(a),u0-h*sin(a),v+h*cos(a)])}
  const N=borde.length
  pinta(A.goma)
  for(let i=0;i<N;i++){
   const [a,b,c,d]=borde[i],[e,f,p,q]=borde[(i+1)%N]
   // Cada placa sube un centímetro y monta sobre la siguiente.
   o.cara('muro',[[a,F1+.415,b],[e,F1+.43,f],[p,F1+.51,q],[c,F1+.495,d]],[0,1,0],i%2?0x2c3033:0x1f2224)
  }
  yield
  // Contorno a trazos largos: zócalo hundido, faldón de acero y labio redondeado.
  const largo=[...Array.from({length:2},(_,i)=>[u0+recta*i/2,v-1,0,-1]),...Array.from({length:g+1},(_,i)=>{const a=i/g*PI;return [u1+sin(a),v-cos(a),sin(a),-cos(a)]}),...[[u1-recta/2,v+1,0,1]],...Array.from({length:g+1},(_,i)=>{const a=i/g*PI;return [u0-sin(a),v+cos(a),-sin(a),cos(a)]})]
  const P=([a,b,x,z],r,y)=>[a+x*(r-1),F1+y,b+z*(r-1)]
  for(let i=0;i<largo.length;i++){
   const s=largo[i],t=largo[(i+1)%largo.length],m=[s[2]+t[2],0,s[3]+t[3]],l=hypot(m[0],m[2])||1;m[0]/=l;m[2]/=l;if(hypot(s[0]-t[0],s[1]-t[1])<.01)continue
   const anillo=(r0,y0,r1,y1,q,c)=>o.cara('muro',[P(s,r0,y0),P(t,r0,y0),P(t,r1,y1),P(s,r1,y1)],[m[0]*q[0],q[1],m[2]*q[0]],c)
   pinta(A.goma);anillo(1.38,0,1.38,.12,[1,0],0x26292b);pinta(A.metal);anillo(1.46,.12,1.46,.36,[1,0],INOX);anillo(1.46,.36,1.42,.43,[.87,.5],0xd5d9da);anillo(1.42,.43,1.34,.425,[0,1],0xd5d9da)
   anillo(.45,.49,.45,.66,[1,0],GRIS);anillo(.45,.66,.40,.70,[.7,.7],INOX);
  }
  o.cara('muro',largo.map(s=>P(s,.41,.695)),[0,1,0],0x8b9193);pinta(A.luminoso);for(const s of [-1,1])o.pared('muro',u0,v+s*1.462,u1,v+s*1.462,F1+.135,F1+.15,0xf3c12c,s<0?1:-1,12)
  yield
  // Poste con dos pantallas y el cubo encendido del número, y la boca central.
  const norte=k<6,vuelos=[0,1,2].map(i=>vuelosLlegada[(k*2+i*5)%vuelosLlegada.length]),uv=R.opBanda(norte?k+8:k-5,vuelos)
  for(const f of norte?[.25,.75]:[.5,.92]){
   const u=u0+recta*f,a=norte?PI/2:0,M=marco(o,u,F1,v,a)
   pinta(A.metal);M.caja(-.05,.05,.69,2.95,-.05,.05,0x4b5154,'at');M.caja(-.24,.24,.69,.73,-.24,.24,0x4b5154,'a');pinta(A.panel);M.caja(-.75,.75,1.95,2.80,-.09,.09,carbon,'')
   M.letrero(0,2.375,.095,1.40,.79,uv);cartel(o,...M.P(0,2.375,-.095),a+PI,1.40,.79,uv,false);pinta(A.luminoso);M.caja(-.22,.22,2.95,3.39,-.22,.22,0xf3c12c,'')
   for(let j=0;j<4;j++)cartel(o,u+.224*cos(j*PI/2),F1+3.17,v+.224*sin(j*PI/2),j*PI/2,.40,.36,R.opPlaca(String(norte?k+8:k-5),0xf3c12c,'#1b1d1f',40),false)
  }
  const M=marco(o,u0+recta*(norte?.5:.25),F1,v,norte?PI/2:0);pinta(A.metal);M.caja(-.9,.9,.69,1.35,-.30,.30,0xa4abad,'a');pinta(A.panel);M.caja(-.95,.95,1.35,1.42,-.34,.34,0x3a3e41,'')
  yield
 }
 // --- Carritos portaequipaje, anidados
 const carrito=(u,y,v,a,cerca)=>{
  const M=marco(o,u,y,v,a)
  pinta(A.metal);M.caja(-.24,.24,.15,.18,-.42,.38,INOX,'');for(const x of [-.25,.25]){M.tubo([x,.12,-.40],[x,.98,-.52],.016,INOX,4);M.tubo([x,.12,-.40],[x,.12,.42],.016,GRIS,4)}
  M.cara('muro',[[-.23,.50,-.46],[.23,.50,-.46],[.23,.70,-.485],[-.23,.70,-.485]],[0,.1,.99],0x1c4f7c);M.cara('muro',[[-.23,.50,-.465],[.23,.50,-.465],[.23,.70,-.49],[-.23,.70,-.49]],[0,-.1,-.99],0xe2e4e1)
  pinta(A.goma,true);M.tubo([-.27,1.0,-.53],[.27,1.0,-.53],.024,0x9c2229,6);for(const [x,z] of [[-.22,-.36],[.22,-.36],[0,.34]])M.caja(x-.02,x+.02,0,.12,z-.055,z+.055,carbon,'a')
  if(cerca){pinta(A.metal,true);M.tubo([-.25,.78,-.49],[.25,.78,-.49],.010,INOX);M.tubo([-.24,.36,-.44],[.24,.36,-.44],.010,INOX);M.tubo([-.22,.18,.38],[-.22,.30,.42],.010,INOX);M.tubo([.22,.18,.38],[.22,.30,.42],.010,INOX);M.tubo([-.22,.30,.42],[.22,.30,.42],.010,INOX)}
 }
 for(const [u,v,n] of carritosOp){
  for(let i=0;i<n;i++){carrito(u+i*.26,F1,v,PI,true);if(i%5===4)yield}
  pinta(A.metal);const L=n*.26;for(const s of [-1,1])o.barra([u-.5,F1+.05,v+s*.33],[u+L+.4,F1+.05,v+s*.33],.02,GRIS,4)
  const M=marco(o,u+L+.42,F1,v,PI/2);M.poste(0,-.06,.03,0,2.2,INOX,6);M.caja(-.62,.62,1.85,2.20,-.02,.02,carbon,'');M.letrero(0,2.025,.025,1.2,.31,R.opPlaca('Carritos · Trolleys',0x1b1d1f,'#f3c12c'));yield
 }
 for(const [u,v,a,n] of [[60,-48.2,0,7],[112,-48.2,0,7],[-19.4,-8,PI/2,7],[-19.4,40,PI/2,7]]){for(let i=0;i<n;i++)carrito(u+cos(a)*i*.26,F1,v+sin(a)*i*.26,a+PI,false);yield}
 pinta(A.liso)
}
