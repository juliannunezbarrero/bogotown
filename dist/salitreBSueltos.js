// Edificios sueltos de Salitre occidental vistos en fotos de calle (2012 a 2025): El Tiempo, ETB, el parqueadero con
// locales de los Arrayanes, McDonald's, McCafé, Farmatodo, los avisos del Hotel Capital, las bodegas de la Carrera 69D y
// la caseta del parque. Las huellas partidas las pone
// salitreBConjuntos.js.
import {predios} from './salitreBDatos.js'
import {LAD,PAN,negro,dist,horario,centro,celdaDe,tono,taller} from './salitreBPiezas.js'
import {palabra,arcosM} from './salitreBTrazos.js'

const VUELTA=2**32,raiz=id=>id%VUELTA
const suyos=new Set([...predios.suelto,...predios.etb,...predios['lote-69d']])
export const celdasSueltos=new Set(['-17_19','-17_21','-18_18','-18_19','-19_18','-19_20','-20_20','-21_18'])
export const sustituye=(id,sector,n)=>n>0&&suyos.has(raiz(id))
export const obstaculos=[]
export function murosInstitucionales(){}
export function arboladoOnce(){}

// Cara de la huella más cercana a un punto, con la distancia a lo largo.
function haciaPunto(k,ring,[x,z]){
 let m
 const r=horario(ring)
 for(let i=0;i<r.length;i++){
  const f=k.cara(r[i],r[(i+1)%r.length]),A=r[i],s=Math.max(0,Math.min(f.L,(x-A[0])*f.u+(z-A[1])*f.v)),d=dist([A[0]+f.u*s,A[1]+f.v*s],[x,z])
  if(!m||d<m.d)m={f,s,d}
 }
 return m
}
// Vidrio pardo en bandas de piso a piso sobre dos niveles de granito rojo.
function* elTiempo(k,ring,pisos){
 const alto=3.45,base=7.2,H=base+(pisos-2)*alto,{n}=k
 for(const f of k.volumen(ring,H,'solid',0x8d8f94,0x77797b)){
  if(f.L<1)continue
  f.pa(PAN,0xa2604c,0,-.3,f.L,base+.3,.12)
  for(let p=0;p<pisos-2;p++)f.pa('glass',p%3===1?0x6d5850:0x7a625a,0,base+p*alto+.75,f.L,alto-.75,.06)
  if(n===2){
   for(let p=0;p<pisos-2;p++)f.pa('solid',0xb9bbbe,0,base+p*alto+.66,f.L,.09,.12)
   if(f.L>12){
    f.saliente('solid',0x8b5040,0,base-.35,f.L,.35,.3)
    // Ranuras verticales de un lado y vitrina con puertas del otro.
    for(let s=3;s<f.L*.35;s+=1.9)f.pa('solid',0x4b2e27,s,.6,.35,4.6,.15)
    f.pa('glass',0x4c5a5f,f.L*.55,.2,f.L*.3,3.2,.16);f.pa('solid',0x8b5040,f.L*.55-.2,3.4,f.L*.3+.4,.3,.2)
   }
  }
  yield
 }
}
// Muros altos de ladrillo casi ciegos, franja de concreto y dos hileras cortas de ventanas.
function* etb(k,ring){
 for(const f of k.volumen(ring,8.2,LAD,0xb56a4c,0x9a9b98)){
  if(f.L<2)continue
  f.pa('solid',0xb4b0a4,0,7.6,f.L,.6,.06)
  if(f.L>30){
   f.pa('solid',0xaaa79b,f.L*.42,3.3,f.L*.24,2.9,.1);f.pa('solid',0x3b4448,f.L*.42,.2,f.L*.24,2.7,.05)
   for(let j=0;j<6;j++)f.vano(f.L*.42+1+j*f.L*.24/6,4.6,1.3,.75,0x55646b,0x7e7b72,.13,false)
   for(const s of [.12,.24,.74,.88])f.vano(f.L*s,4.2,2.6,1.6,0x6c7b83,0x5b4a42,.05)
  }
  if(k.n===2)for(let s=.4;s<f.L*.4;s+=1.05)f.pa('solid',0x9b5a41,s,.3,.1,7.2,.05)
  yield
 }
}
// Dos niveles de parqueo abiertos bajo una viga verde. Hacia la Carrera 69B, el primer piso son locales.
const vitrinas=[0x8fb2b5,0xc98f2f,0xd6d8d4,0xa8322c,0x3b4246,0xc9c3b4,0x4b6a4d]
function* galeria(k,ring){
 for(const f of k.volumen(ring,5.9,LAD,0xb0624a,0x4d5052)){
  if(f.L<2)continue
  const {n}=k,calle=-f.v*-.87+f.u*-.49>.8&&f.L>20
  f.pa('solid',0x1d2123,0,3.9,f.L,.85,.05);f.pa('solid',0x3b5a3f,0,4.7,f.L,1.2,.12)
  if(!calle){f.pa('solid',0x24282b,0,1.25,f.L,1.2,.05);f.pa('solid',0x3b5a3f,0,2.45,f.L,.4,.09)}
  if(n===2)for(let s=0;s<f.L-.3;s+=6.2)f.pa('solid',0x35523a,s,3.2,.35,1.6,.14)
  if(calle){
   const m=Math.round(f.L/5),w=f.L/m
   for(let j=0;j<m;j++){
    f.pa('solid',vitrinas[(j*3+2)%7],j*w+.25,.05,w-.5,2.85,.06);f.pa('glass',0x3f4c52,j*w+.55,.15,w-1.1,1.95,.09)
    if(j%5===4)yield
   }
   // Alero oscuro inclinado, corrido sobre todos los locales.
   k.b.face('solid',[f.Q(0,2.75,1.5),f.Q(f.L,2.75,1.5),f.Q(f.L,3.5,.1),f.Q(0,3.5,.1)],0x3f4345)
   k.b.face('solid',[f.Q(f.L,2.75,1.5),f.Q(0,2.75,1.5),f.Q(0,3.5,.1),f.Q(f.L,3.5,.1)],0x2a2d2e)
  }
  yield
 }
}
const letrero=(f,s,y,alto,n,d,mas={})=>palabra(f.lamina(s,y),"McDonald's",{alto,peso:.2,sep:.07,color:0xf4f4f0,n,d,...mas})
function* mcdonalds(k,ring,pisos){
 const {n}=k,carro=[-4322,5238]
 if(pisos===2){
  // Caja negra de dos pisos con cinta blanca; ventanas hacia la Carrera 68B y nombre en la cornisa.
  const frente=haciaPunto(k,ring,carro).f
  for(const f of k.volumen(ring,7.3,'solid',0x2b2d30,0x55585a)){
   f.pa('solid',0xe6e7e6,0,5.15,f.L,.5,.12);f.pa('solid',0xb99a72,0,0,f.L,2.9,.04)
   if(f.L<3){yield;continue}
   f.pa('glass',0x46545b,.6,.3,f.L-1.2,2.3,.07);f.pa('glass',0x4d4038,f.L*.12,3.5,f.L*.7,1.4,.06)
   if(f.u===frente.u&&f.v===frente.v){
    letrero(f,f.L*.5,6,Math.min(.75,f.L/9),n,.05)
    arcosM(f.lamina(f.L-1.2,3.7),0,0,1.1,0xf3b51d,.14,n)
   }
   yield
  }
  return
 }
 if(raiz(k.id)===2211759622){
  // Quiosco de postres: cajón blanco sobre columnas de madera. El aviso trae los arcos; lo demás no se dibuja.
  for(const f of k.volumen(ring,3.7,'solid',0xb99a72,0x8d8f8d)){
   f.pa('solid',0xe9eae8,-.15,2.55,f.L+.3,1.15,.2);f.pa('glass',0x55646b,.6,.95,f.L-1.2,1.5,.06)
   arcosM(f.lamina(f.L/2,2.75),0,0,.75,0xf3b51d,.23,n)
   yield
  }
  return
 }
 // Cocina y autoservicio: muro negro bajo con aleros blancos y puertas rojas.
 for(const f of k.volumen(ring,4.1,'solid',0x2e3034,0x65686a)){
  if(f.L>8)for(const s of [.25,.6]){f.pa('solid',0xb5292a,f.L*s,.1,1.1,2.1,.05);f.saliente('solid',0xe6e7e6,f.L*s-.9,2.4,2.9,.3,.9)}
  yield
 }
}
function* farmatodo(k,ring){
 const {n}=k,r=horario(ring),{f:lado}=haciaPunto(k,ring,[-4237,5230])
 for(const f of k.volumen(ring,5,'solid',0xc6ccd4,0x2f4c93)){
  f.saliente('solid',0xe4e4df,-.3,4.75,f.L+.6,.4,.7)
  f.pa('solid',0x9aa1a9,0,0,f.L,.35,.04)
  if(f.u===lado.u&&f.v===lado.v){
   // Aviso azul noche, vidriera angosta y cuatro afiches; las fotos de los afiches no se copian.
   f.pa('solid',0x232a52,1,3.35,8.4,1.2,.12);palabra(f.lamina(4.7,3.62),'FARMATODO',{alto:.62,peso:.22,sep:.06,ancho:.95,color:0xf2f3f5,n,d:.15})
   f.pa('glass',0x20262c,4,.35,1.6,1.9,.06)
   ;[0xb7c531,0x2b2f6e,0x2f9b8d,0x3d3a7c].forEach((c,j)=>f.pa('solid',c,6.2+j*1.65,.35,1.65,1.9,.06))
  }
  yield
 }
 // Faldón azul de la cubierta metálica.
 const c=centro(r);r.forEach((a,i)=>k.b.face('solid',[k.pos(r[(i+1)%r.length],5.15),k.pos(a,5.15),k.pos(c,6)],0x2f4c93))
}
// Cobertizos de teja metálica oxidada.
function* bodega(k,ring){
 for(const f of k.volumen(ring,3.1,'solid',0x8f8488,0x86695a)){if(k.n===2)for(let s=.6;s<f.L;s+=1.2)f.pa('solid',0x7b7074,s,0,.08,3.1,.03);yield}
}
// Caseta del parque: muros bajos pintados sobre un talud de concreto. Los dibujos de la pared no se copian.
function* caseta(k,ring){
 const color=[0x8a8f93,0x3f4f63,0xb7b2a6,0x7d4038]
 let i=0
 for(const f of k.volumen(ring,2.3,PAN,0x9a9a94,0x77787a)){f.pa('solid',color[i++%4],0,.5,f.L,1.6,.03);yield}
}
// El Hotel Capital lo dibuja salitreBConjuntos.js; aquí van su marquesina de vidrio y los dos avisos de la entrada.
// La entrada es un rincón curvo entre dos frentes rectos: la marquesina lo cruza y los avisos van a cada lado.
function* hotel(k,ring){
 const {n}=k,A=[-4533.02,4669.14],B=[-4519.79,4677.01],f=k.cara(A,B),m=f.L/2
 f.saliente('solid',0x34383c,m-4.5,3.9,9,.28,1.5,-1.6);f.pa('glass',0x7f949b,m-4.3,3.55,8.6,.35,1.45)
 for(const x of [m-3.9,m+3])f.saliente('solid',0xd9d2bf,x,0,.9,3.9,.1,-.8)
 for(const [a,b,x] of [[[-4543.75,4662.94],A,10.2],[[-4519.79,4677.01],[-4509.13,4683.13],2.1]]){
  const g=k.cara(a,b)
  g.pa('solid',0xe8e8e2,x-1.35,.95,2.7,1.5,.12);g.pa('solid',0x1f2c49,x-1.25,1.05,2.5,1.3,.14)
  palabra(g.lamina(x,1.88),'HOTEL',{alto:.24,peso:.15,sep:.32,color:0xe8e8e2,n,d:.16})
  palabra(g.lamina(x,1.3),'Capital',{alto:.46,peso:.17,sep:.07,color:0xf0f0ea,n,d:.16})
 }
 yield
}
const cual={2211751427:elTiempo,2209740288:etb,2210756096:galeria,2211759620:mcdonalds,2211759622:mcdonalds,2211759621:farmatodo,2210252291:caseta}
export function* dibujar(b,t,n,d,altura,T){
 if(!n||!celdasSueltos.has(t.id))return
 for(const [id,pisos,,r] of d[1]){
  const p=raiz(id),h=p===2211259928&&id===p?hotel:suyos.has(p)?cual[p]??bodega:undefined
  if(!h)continue
  const k=taller(b,altura,T,n,altura(...centro(r)));k.id=id
  yield* h(k,r,pisos);yield
 }
}
