// Bosques de la Cañada, Rincón de la Cañada y La Reserva, arriba de la Séptima por la Calle 142: bloques de ladrillo entre el bosque,
// edificios escalonados, torres, las dos porterías y el seto de la entrada. Las fichas salen de source/bosquesCanada/datos.py. Sólo exteriores por tipo de edificio. Las piezas comunes son de barriosLadera.js.
import * as datos from './bosquesCanadaDatos.js'
import {barrio} from './barriosLadera.js'
const {cos,sin,round}=Math,b=barrio(datos),{porterias}=datos,LAD='ladrilloFoto'
const celdaDe=([x,z])=>round(x/256)+'_'+round((z+115)/256),C142=celdaDe(porterias.calle142),CR=celdaDe(porterias.reserva)
export const celdasBosquesCanada=[...new Set([...b.celdas,...Object.keys(datos.islas),C142,CR])],{sustituye,arboladoOnce}=b
// Patas de la pérgola, a los dos lados del carril de salida.
const PATAS=[-4.3,-11.3]
const en=([x,z,t])=>(s,o)=>[x+cos(t)*s-sin(t)*o,z+sin(t)*s+cos(t)*o]
// Caseta de ladrillo con vidrio a los cuatro lados. `aguas`: faldones claros con alero (142); si no, losa blanca (La Reserva). Feb 2025.
function caseta(l,n,p,aguas,altura,T){
 const [x,z,t,w,f]=p,q=en(p),base=altura(x,z)+.2,rgb=c=>new T.Color(c),m=n?'solid':'urbano',uv=n?[0,0,0,1,1,1,1,0]:[0,-2,0,-2,0,-2,0,-2],muro=rgb('#b5623f'),K=[[-1,-1],[1,-1],[1,1],[-1,1]]
 const P=(s,y,o)=>{const [X,Z]=q(s,o);return [X,base+y-altura(X,Z),Z]},H=2.75
 for(let k=0;k<4;k++){
  const [a,e]=K[k],[A,E]=K[(k+1)%4],lado=(r,y,Y,mat,c,u=uv)=>l.face(mat,[P(A*w/2*r,y,E*f/2*r),P(A*w/2*r,Y,E*f/2*r),P(a*w/2*r,Y,e*f/2*r),P(a*w/2*r,y,e*f/2*r)],c,u)
  if(n<2)lado(1,-1.2,H,'urbano',muro)
  else{lado(1,-1.2,1,LAD,muro,[0,0,0,.7,1.5,.7,1.5,0]);lado(.985,1,2.35,'glass',rgb('#56656d'),[k+2,-1024,k+2,-1023,k+1,-1023,k+1,-1024]);lado(1,2.35,H,aguas?LAD:'solid',aguas?muro:rgb('#d9d6cd'),aguas?[0,0,0,.13,1.5,.13,1.5,0]:uv)}
  if(aguas){const W=w/2+1.5,F=f/2+1.3,c=rgb('#a9a294').multiplyScalar(.86+.07*(k%3));l.face(m,[P(A*W,H-.12,E*F),P(0,H+1.75,0),P(a*W,H-.12,e*F)],c,n?[0,0,.5,1,1,0]:[0,-2,0,-2,0,-2]);if(n===2)l.face('solid',[P(A*W,H-.36,E*F),P(A*W,H-.12,E*F),P(a*W,H-.12,e*F),P(a*W,H-.36,e*F)],rgb('#6a4a38'),uv)}
 }
 if(aguas){if(n===2)for(const [a,e] of K){const [X,Z]=q(a*(w/2+1.1),e*(f/2+.95)),y=base+H-.2-altura(X,Z);l.box(LAD,muro,X,y/2-.2,Z,.42,y+.4,.42,t)}return}
 // Losa blanca que vuela sobre la entrada, y la pérgola de vigas oscuras encima del carril.
 const blanco=rgb('#e6e4dc'),gris=rgb('#3a4046'),W=w/2+.9,F=f/2+.8,pt=(a,e,y)=>P(a*W,y,e*F)
 l.face(m,[pt(-1,-1,H+.3),pt(-1,1,H+.3),pt(1,1,H+.3),pt(1,-1,H+.3)],blanco,uv);if(n)l.face(m,[pt(-1,1,H),pt(-1,-1,H),pt(1,-1,H),pt(1,1,H)],blanco.clone().multiplyScalar(.55),uv)
 for(let k=0;k<4;k++){const [a,e]=K[k],[A,E]=K[(k+1)%4];l.face(m,[pt(A,E,H),pt(A,E,H+.3),pt(a,e,H+.3),pt(a,e,H)],blanco.clone().multiplyScalar(.9),uv)}
 if(n<2)return
 for(let i=0;i<5;i++){const s=-1.6+i*.8,[X,Z]=q(s,-6.4);l.box('solid',gris,X,base+4.3-altura(X,Z),Z,.12,.26,10.4,t)}
 for(const s of [-1.6,1.6])for(const o of PATAS){const [X,Z]=q(s,o),y=base+4.2-altura(X,Z);l.box('solid',gris,X,y/2-.1,Z,.16,y+.2,.16,t)}
}
// Isla entre los carriles de una portería: losa continua a la altura del andén y bordillo hasta la calzada.
function piso(l,m,lista=[],y,c,rep){for(let i=0;i<lista.length;i+=6){const p=[0,2,4].map(k=>[lista[i+k],y,lista[i+k+1]]);l.face(m,p,c,p.flatMap(([x,,z])=>[x/rep,z/rep]))}}
function isla(l,n,[losa,canto,falda,orilla],T){
 const gris=new T.Color('#a7a7a2')
 piso(l,'paving',losa,.287,new T.Color('#d6d4cd'),2.9);if(!n)return
 piso(l,'solid',canto,.295,gris,1)
 for(let i=0;i<orilla.length;i+=2){const j=(i+2)%orilla.length,[x,z,X,Z]=[orilla[i],orilla[i+1],orilla[j],orilla[j+1]];l.face('solid',[[x,-.1,z],[x,.295,z],[X,.295,Z],[X,-.1,Z]],gris,[0,0,0,1,1,1,1,0])}
 // En las puntas, los tramos rectos de la vía dejaban ver el pasto.
 if(n===2)piso(l,'road',falda,.165,new T.Color(0xbcbcbf),6.3)
}
export function murosInstitucionales(id,rect){
 b.murosInstitucionales(id,rect)
 for(const [c,p,aguas] of [[C142,porterias.calle142,1],[CR,porterias.reserva,0]])if(id===c){
  const [x,z,t,w,f]=p,q=en(p);rect(x,z,w,f,t)
  if(aguas)for(const a of [-1,1])for(const e of [-1,1])rect(...q(a*(w/2+1.1),e*(f/2+.95)),.42,.42,t)
  else for(const s of [-1.6,1.6])for(const o of PATAS)rect(...q(s,o),.16,.16,t)
 }
}
export function* dibujar(l,t,n,d,altura,T,mats){
 yield* b.dibujar(l,t,n,d,altura,T,mats)
 for(const q of datos.islas[t.id]??[])isla(l,n,q,T)
 // Bajo las losas del mapa, para que no se vea el pasto donde se abren.
 if(n===2){piso(l,'paving',datos.relleno[t.id],.255,new T.Color('#d6d4cd'),2.9);piso(l,'road',datos.asfalto[t.id],.165,new T.Color(0xbcbcbf),6.3)}
 if(n===2){const verde=new T.Color(0x688967);for(const [x,z,X,Z,u,v] of datos.bermas[t.id]??[]){const p=[[x,.27,z],[x+u*.95,.01,z+v*.95],[X+u*.95,.01,Z+v*.95],[X,.27,Z]];l.face('grass',p,verde,p.flatMap(([a,,e])=>[a/5,e/5]))}}
 if(t.id===C142)caseta(l,n,porterias.calle142,1,altura,T)
 if(t.id===CR)caseta(l,n,porterias.reserva,0,altura,T)
}
