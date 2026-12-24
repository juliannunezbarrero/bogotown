import {parquesDatos} from './parquesDatos.js'

// Mobiliario de escala peatonal; cada pieza tiene un claro dentro del parque.
// El ángulo orienta el eje largo de banca/mesa y el frente de los juegos.
const {cos,sin}=Math
const palos=[0x806044,0x98704d,0x74583f,0xa17a50]
export function* dibujarParques(b,id,n,altura,piezas=parquesDatos[id]||[]){
 if(n!==2)return
 for(let i=0;i<piezas.length;i++){
  const [tipo,x,z,angulo=0,variante=0]=piezas[i]
  if(!Number.isFinite(x)||!Number.isFinite(z)||!Number.isFinite(angulo))continue
  const c=cos(angulo),s=sin(angulo),wood=palos[Math.abs(variante|0)%palos.length]
  const p=(u,v=0,w=0)=>[x+c*u-s*w,v,z+s*u+c*w]
  const box=(mat,col,u,y,w,l,h,d,a=0)=>b.box(mat,col,x+c*u-s*w,y,z+s*u+c*w,l,h,d,angulo+a)
  const rod=(mat,col,a,e,r,t=r,N=7)=>b.rod(mat,col,a,e,r,t,N)
  switch(tipo){
   case 'banca':{
    // Asiento de tablillas, bastidor metálico, patas y respaldo inclinado.
    for(let k=-2;k<=2;k++)box('solid',wood,0,.47,k*.115,1.68,.075,.105)
    for(const u of [-.66,.66]){
     box('solid',0x454844,u,.21,0,.095,.49,.09)
     box('solid',0x454844,u,.405,0,.08,.06,.61)
     box('solid',0x454844,u,.61,-.31,.085,.63,.075,.12)
     if(variante%2===0){
      box('solid',0x454844,u,.68,-.05,.07,.055,.55)
      box('solid',0x454844,u,.56,.18,.045,.225,.05)
      box('solid',wood,u,.72,-.05,.083,.031,.55)
     }
    }
    if(variante%3===2)box('solid',0x69766b,0,.94,-.31,1.63,.055,.045)
    for(let k=0;k<4;k++)box('solid',wood,0,.594+k*.102,-.286,1.68,.087,.063)
    break
   }
   case 'mesa':{
    // Mesa picnic con tablero de listones, dos bancas y apoyos en A.
    for(let k=-2;k<=2;k++)box('solid',wood,0,.78,k*.15,1.48,.065,.135)
    for(const u of [-.52,.52]){
     rod('solid',0x484b45,p(u,0,-.3),p(u,.68,0),.045,.045,5)
     rod('solid',0x484b45,p(u,0,.3),p(u,.68,0),.045,.045,5)
    }
    for(const w of [-.82,.82]){
     box('solid',wood,0,.49,w,1.62,.07,.32)
     for(const u of [-.62,.62])box('solid',0x484b45,u,.22,w,.075,.51,.075)
    }
    break
   }
   case 'cesta':{
    // Cesto perforado con tapa, boca visible y pedestal corto.
    const color=variante%2?0x59685d:0x3e4944
    box('solid',0x39433d,0,.065,0,.25,.18,.25)
    box('solid',color,0,.43,0,.38,.62,.38)
    box('solid',0x66736b,0,.73,0,.43,.07,.43)
    box('solid',0x252d2a,0,.78,0,.22,.025,.22)
    for(let k=0;k<3;k++)box('solid',0x8a978e,0,.27+k*.14,-.205,.24,.025,.018)
    break
   }
   case 'luz':{
    // Poste, brazo curvo facetado y luminaria compacta orientada al sendero.
    rod('solid',0x4b504b,p(0,-.04),p(0,3.05),.055,.055,7)
    rod('solid',0x4b504b,p(0,2.85),p(0,3.2,.32),.05,.045,6)
    rod('solid',0x4b504b,p(0,3.2,.32),p(0,3.13,.48),.04,.055,6)
    box('solid',0xd7d0ae,0,3.08,.48,.27,.13,.3)
    box('solid',0x777668,0,3.17,.48,.24,.045,.28)
    break
   }
   case 'bici':{
    // Tres arcos invertidos para candado de rueda, fijados al pavimento.
    for(const u of [-.8,0,.8]){
     rod('solid',0x555b57,p(u-.19,-.04),p(u-.19,.72),.035,.035,6)
     rod('solid',0x555b57,p(u-.19,.72),p(u+.19,.72),.035,.035,6)
     rod('solid',0x555b57,p(u+.19,.72),p(u+.19,-.04),.035,.035,6)
    }
    break
   }
   case 'juego':{
    // Pórtico infantil con plataforma, escalera y resbaladero.
    const tubo=(a,b,r=.04,color=0x487576)=>rod('solid',color,p(...a),p(...b),r,r,6)
    for(const u of [-.62,.62]){
     for(const w of [-.52,.38])tubo([u,-.035,w],[u,2.17,w],.06,0x946339)
     for(const h of [1.37,1.67])tubo([u,h,-.52],[u,h,.38])
     for(const w of [-.29,-.06,.17])tubo([u,1.14,w],[u,1.65,w],.025)
    }
    box('solid',0xb87943,0,1.12,-.05,1.34,.12,.96)
    for(const u of [-.34,.34])tubo([u,0,-1.06],[u,1.58,-.39])
    for(let k=1;k<=4;k++)tubo([-.34,k*.265,-1.06+k*.112],[.34,k*.265,-1.06+k*.112],.029,0xc5c7bd)
    // Una superficie continua con rebordes, desde la plataforma hasta el suelo.
    const tramos=[[.38,1.18],[.62,1.14],[1.86,.29],[2.22,.21]]
    for(let j=1;j<tramos.length;j++){
     const [w,y]=tramos[j-1],[W,Y]=tramos[j]
     b.face('solid',[p(-.33,y,w),p(-.33,Y,W),p(.33,Y,W),p(.33,y,w)],0x61a9a0)
     for(const u of [-.33,.33])tubo([u,y+.044,w],[u,Y+.044,W],.064,0x28898b)
    }
    box('solid',0x487576,0,.092,2.09,.46,.24,.18)
    box('solid',0xd0a85d,0,2.18,-.06,1.54,.115,1.27)
    break
   }
   case 'gym':{
    // Bicicleta estática exterior y volante, con manubrio y asiento.
    for(const u of [-.39,.39])box('solid',0x454b49,u,.04,0,.1,.15,.52)
    rod('solid',0x75979a,p(-.24,.43,-.065),p(-.24,.43,.065),.21,.21,12)
    for(const k of [-1,1])rod('solid',0x484b45,p(-.24,.43,0),p(-.24,.43+.145*k,.21*k),.036,.036,6)
    rod('solid',0x4a514c,p(-.55,.12),p(.55,.12),.05,.05,6)
    rod('solid',0x4a514c,p(-.28,.14),p(-.12,1.05),.055,.055,6)
    rod('solid',0x4a514c,p(-.12,1.05),p(.38,1.05),.045,.045,6)
    rod('solid',0x4a514c,p(.25,.15),p(.1,.82),.055,.055,6)
    box('solid',wood,.04,.91,0,.42,.08,.25)
    rod('solid',0xb0a77f,p(-.12,1.05,-.31),p(-.12,1.05,.31),.035,.035,7)
    break
   }
   default: continue
  }
  yield
 }
}
