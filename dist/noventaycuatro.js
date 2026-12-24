// Piezas de escala arquitectónica para la Calle 94. Los predios llegan del
// catálogo catastral y sólo se intervienen perfiles con eje 94, ya limpiados
// por compilar_norte.mjs contra las tres exclusiones de las carreras.
import {entrepiso} from './edificios.js'
import {perfilNorte} from './fachadasNorte.js'
export const reemplazos94=new Set()
const {hypot,min,max}=Math

// Torres y edificios de 6–11 plantas repartidos en varios tramos visibles.
// La lista permite darles siluetas propias sin tocar el resto del tejido.
const hitos=new Map([
 [1082105410,'muroCortina'], [986306374,'ladrilloEscalonado'],
 [672837352,'torreEsquina'], [1211873441,'balcones'],
 [2083652275,'bandas'], [1842160885,'coronacion'],
 [760837798,'aletas'], [1620581963,'portico'],
 [725701753,'terraza'], [1552812746,'muroCortina'],
 [1296743312,'balcones'], [154271075,'bandas']
])
function caja(b,m,c,x,y,z,w,h,d,angle=0){
 if(w>.025&&h>.025&&d>.025)b.box(m,c,x,y,z,w,h,d,angle)
}
function pieza(b,arista,nx,nz,s,y,w,h,profundidad,color,angulo,mat='solid',offset=0){
 const x=(arista[0][0]+arista[1][0])*.5+angulo[0]*s+nx*(offset+profundidad*.5)
 const z=(arista[0][1]+arista[1][1])*.5+angulo[1]*s+nz*(offset+profundidad*.5)
 caja(b,mat,color,x,y,z,w,h,profundidad,Math.atan2(angulo[1],angulo[0]))
}
function barrasAltas(b,A,B,nx,nz,u,v,L,pisos,base,alto,tono,ancho=.28,vuelo=.42){
 // Aletas de toda altura, con sus tapas y remate: proyectan sombras largas
 // y se leen desde las cámaras de la 94 sin cambiar la planta del predio.
 const n=min(9,max(4,Math.floor(L/4.4)))
 for(let k=0;k<=n;k++){
  const s=(k/n-.5)*L*.91
  pieza(b,[A,B],nx,nz,s,(base+alto)*.5,ancho,alto-base,vuelo,tono,[u,v],'cement')
  pieza(b,[A,B],nx,nz,s,alto-.12,ancho+.22,.24,vuelo+.13,tono,[u,v],'solid')
 }
 for(let j=1;j<pisos;j++){
  const y=base+j*(alto-base)/pisos
  pieza(b,[A,B],nx,nz,0,y,L*.94,.105,.20,0x333d40,[u,v],'steel')
 }
}
function barandas(b,A,B,nx,nz,u,v,L,base,alto,tono,paso,prof=1.18){
 const tramado=(s,y,w,h,d,o,color,m)=>pieza(b,[A,B],nx,nz,s,y,w,h,d,color,[u,v],m,o)
 for(let j=1;j<=(alto-base)/paso-1;j++){
  const y=base+j*paso,l=L*(j===1?.83:.61)
  tramado(0,y-.07,l,.20,prof,0,tono,'cement')
  tramado(0,y+.5,l-.16,.82,.036,prof-.115,0x687b80,'glass')
  tramado(0,y+.96,l,.07,.075,prof-.105,0x343b3c,'steel')
  const m=max(3,Math.floor(l/1.65))
  for(let k=0;k<=m;k++)tramado((k/m-.5)*(l-.11),y+.48,.045,.96,.075,prof-.10,0x42494a,'steel')
  for(const t of [-1,1])tramado(t*(l-.1)/2,y+.96,.062,.07,prof-.08,0,0x343b3c,'steel')
 }
}

export function noventaycuatro(b,t,n,d){
 if(n<2||!d?.[1]?.length)return
 for(const p of d[1]){
  const [id,pisos,,ring]=p,perfil=perfilNorte(id),estilo=hitos.get(id)
  // Perfil eje=94 implica que el compilador ya descontó las esquinas 7, 11,
  // y 15. No generar carpintería ni accesos residenciales aquí.
  if(!estilo||!perfil||perfil.eje!==94||pisos<5||!ring||ring.length<4)continue
  const i=perfil.frente
  if(!Number.isInteger(i)||i<0||i>=ring.length)continue
  const A=[ring[i][0],ring[i][1]],B=[ring[(i+1)%ring.length][0],ring[(i+1)%ring.length][1]]
  const dx=B[0]-A[0],dz=B[1]-A[1],L=hypot(dx,dz)
  if(L<8)continue
  const u=dx/L,v=dz/L,nx=v,nz=-u
  // La normal y la altura de planta provienen del mismo frente que edificios.js.
  const plantas=Math.round(pisos),base=.16,pasoReal=entrepiso(id,p[2]),alto=base+plantas*pasoReal
  const acento=perfil.acento??0xc9c5ba,color=perfil.color??0x8a8e8b,metal=0x30393c
  if(estilo==='muroCortina'){
   // Muro cortina de oficinas: marco exterior ancho, montantes de escala
   // urbana, líneas de losas y coronación limpia sobre todo el paño.
   barrasAltas(b,A,B,nx,nz,u,v,L,plantas,base,alto,metal,.34,.58)
   for(let k=-2;k<=2;k++)pieza(b,[A,B],nx,nz,k*L*.145,base+(alto-base)*.48,L*.075,(alto-base)*.88,.22,acento,[u,v],'cement')
   for(let j=1;j<plantas;j++){
    const y=base+j*pasoReal
    for(let a=0;a<7;a++){
     const centro=L*((a+.5)/7-.5)
     pieza(b,[A,B],nx,nz,centro,y+pasoReal*.48,L/7-.08,pasoReal*.72,.06,
      [0x425e68,0x526770,0x334751,0x60737b][(a+j)%4],[u,v],'glass',.31)
     pieza(b,[A,B],nx,nz,centro,y+pasoReal*.10,L/7,.15,.39,metal,[u,v],'steel')
    }
   }
   pieza(b,[A,B],nx,nz,0,base+2.91,L*.88,.12,1.42,acento,[u,v],'cement')
   pieza(b,[A,B],nx,nz,0,alto+.12,L*1.015,.34,.68,metal,[u,v],'steel')
  }else if(estilo==='balcones'||estilo==='terraza'){
   // Logias profundas: losas enteras, vidrio ahumado y costillas laterales.
   const cantidad=estilo==='terraza'?5:4,ancho=L*(estilo==='terraza'?.76:.62)
   for(let j=1;j<=cantidad;j++){
    const y=base+j*pasoReal
    pieza(b,[A,B],nx,nz,0,y,ancho,.25,1.42,acento,[u,v],'cement')
    pieza(b,[A,B],nx,nz,0,y+.49,ancho-.24,.78,.055,0x66787d,[u,v],'glass',1.27)
    pieza(b,[A,B],nx,nz,0,y+.89,ancho-.18,.075,.075,metal,[u,v],'steel',1.27)
    const m=max(4,Math.floor(ancho/1.65))
    for(let k=0;k<=m;k++)pieza(b,[A,B],nx,nz,(k/m-.5)*(ancho-.18),y+.47,.05,.79,.076,metal,[u,v],'steel',1.29)
   }
   for(const s of [-.43,.43])pieza(b,[A,B],nx,nz,s*L,(base+alto)*.5,.46,alto-base,.43,color,[u,v],'cement')
   pieza(b,[A,B],nx,nz,0,alto+.27,L*.92,.32,1.64,acento,[u,v],'cement')
  }else if(estilo==='bandas'){
   // Brise-soleil horizontal con bandas salientes continuas, textura de
   // oficinas y un último marco alto que define el remate de cubierta.
   barrasAltas(b,A,B,nx,nz,u,v,L,plantas,base,alto,metal,.20,.28)
   for(let j=1;j<=plantas;j++){
    const y=base+j*(alto-base)/plantas
    pieza(b,[A,B],nx,nz,0,y,L*1.035,.31,.78,j%2?acento:color,[u,v],'cement')
    pieza(b,[A,B],nx,nz,0,y-.19,L*.99,.07,.83,metal,[u,v],'steel')
   }
   pieza(b,[A,B],nx,nz,0,alto+.14,L*1.06,.34,1.05,acento,[u,v],'cement')
  }else if(estilo==='ladrilloEscalonado'){
   // Ventanales en bay-window y balcones alternados, con dinteles pesados y
   // una corona escalonada que separa el volumen residencial de su cubierta.
   const paso=(alto-base)/plantas,m=max(4,Math.floor(L/5.1)),w=L/m
   for(let j=1;j<plantas;j++){
    const y=base+j*paso
    pieza(b,[A,B],nx,nz,0,y-.13,L*1.015,.25,.52,acento,[u,v],'cement')
    for(let k=0;k<m;k++)if((k+j)%3===0){
     const s=(k+.5)*w-L/2
     pieza(b,[A,B],nx,nz,s,y+.62,w*.66,1.05,.63,0x51636a,[u,v],'glass')
     pieza(b,[A,B],nx,nz,s,y+.06,w*.72,.18,.74,metal,[u,v],'steel')
     pieza(b,[A,B],nx,nz,s,y+1.18,w*.74,.14,.74,acento,[u,v],'cement')
    }
   }
   for(let k=0;k<3;k++)pieza(b,[A,B],nx,nz,0,alto+.18+k*.31,L*(1+.035*k),.19,.7+.14*k,acento,[u,v],'cement')
  }else if(estilo==='torreEsquina'||estilo==='coronacion'){
   // Piezas de torre: bandas de balcón en tramos y jaula de coronación
   // abierta, más visible desde las visuales longitudinales de la calle.
   barandas(b,A,B,nx,nz,u,v,L,base,alto,acento,pasoReal)
   barrasAltas(b,A,B,nx,nz,u,v,L,plantas,base,alto,metal,.22,.36)
   for(const s of [-.38,.38])pieza(b,[A,B],nx,nz,s*L,alto+.70,.48,1.35,.56,acento,[u,v],'cement')
   pieza(b,[A,B],nx,nz,0,alto+1.46,L*.82,.14,.68,metal,[u,v],'steel')
   pieza(b,[A,B],nx,nz,0,alto+1.64,L*.74,.18,.54,acento,[u,v],'cement')
  }else if(estilo==='aletas'||estilo==='portico'){
   // Acceso institucional de doble altura más pantalla vertical que toma
   // toda la fachada y da profundidad a los paños acristalados existentes.
   barrasAltas(b,A,B,nx,nz,u,v,L,plantas,base,alto,acento,.42,.74)
   const lobby=L*.39
   for(const lado of [-1,1]){
    pieza(b,[A,B],nx,nz,lado*lobby*.45,base+1.72,.35,3.30,1.52,metal,[u,v],'solid')
    pieza(b,[A,B],nx,nz,lado*lobby*.45,base+1.72,.14,3.30,1.54,0xa48b67,[u,v],'steel')
   }
   pieza(b,[A,B],nx,nz,0,base+3.34,lobby*.92,.16,1.72,acento,[u,v],'cement')
   for(const s of [-.5,.5])pieza(b,[A,B],nx,nz,s*lobby,base+1.60,.18,3.35,1.28,0x84979a,[u,v],'glass')
   pieza(b,[A,B],nx,nz,0,alto+.12,L*1.04,.34,.88,metal,[u,v],'steel')
  }
  // Umbral lineal y jardineras bajas exclusivas de los edificios de oficinas:
  // el ancho del podio supera el acceso peatonal sin invadir el andén.
  if(p[2]===2){
   pieza(b,[A,B],nx,nz,0,.20,L*.72,.28,.92,0x77766e,[u,v],'cement')
   pieza(b,[A,B],nx,nz,-L*.39,.62,1.55,.80,.88,0x777d70,[u,v],'cement')
   pieza(b,[A,B],nx,nz,L*.39,.62,1.55,.80,.88,0x777d70,[u,v],'cement')
   for(const s of [-.39,.39])for(let k=-2;k<=2;k++)pieza(b,[A,B],nx,nz,s*L+k*.24,1.16,.11,.55,.12,0x65775c,[u,v],'solid')
  }
 }
}
