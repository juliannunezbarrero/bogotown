import {grafica} from './frentes.js'
import {Color} from './three.module.min.js'
import {addMat,mats} from './render.js'
// La misma arcilla se aclara en espacio lineal, sin duplicar el mapa de textura.
const canela=new Color(1.36,2.10,2.21)
const arcilla16=new Color(.91,.95,1.29)
const rosado=new Color(1.26,1.43,1.54),tostado=new Color(1.68,2.59,2.31)
const cementoRoto=new Color(.88,1.19,1.95),polvo=new Color(.71,.94,1.53)
const concreto=new Color(1.15,1.49,1.88), losa=new Color(.93,1.12,1.27)
const peatonal=new Color(.62,.81,.99)
const grisMuro=new Color(.99,1.30,1.88)
// Los reflejos siguen la misma cámara y la misma sonda que el resto de la
// calle. En los vidrios metalizados la vegetación pierde saturación.
function cristal16(){
 if(mats.cristal16)return
 const vidrio=addMat('cristal16',null,{shininess:92,specular:0x434850},`
  vec3 ojo16=normalize(vW-cameraPosition);
  vec3 n16=inverseTransformDirection(normal,viewMatrix);
  vec3 calle16=reflejarCalle(vW,n16,reflect(ojo16,n16));
  float frente16=clamp(abs(dot(n16,ojo16)),.001,1.);
  float rasante16=pow(1.-frente16,4.);
  float gris16=dot(calle16,vec3(.252,.659,.089));
  vec3 plata16=mix(vec3(gris16),calle16,.105);
  if(vColor.r<.035){
   // Crowe. La proyección del cielo raso se desplaza por detrás del vidrio
   // al moverse el observador. Las UV siguen la altura de cada oficina.
   vec2 pendiente16=vec2(dot(ojo16.xz,vec2(n16.z,-n16.x)),ojo16.y)/max(frente16,.23);
   vec2 pos16=vec2(vUv.x,mod(vUv.y-4.15,3.25))+pendiente16*.84;
   vec2 borde16=abs(vec2(mod(pos16.x+.54,1.395)-.6975,pos16.y-2.907));
   // Integrar la lámpara sobre el píxel. Su altura de 76 mm puede
   // ocupar una fracción de píxel sin ganar brillo ni parpadear.
   vec2 paso16=max(fwidth(vUv+pendiente16*.84),vec2(.016));
   vec2 radio16=vec2(.358,.038);
   vec2 luz16=clamp(min(2.*radio16,radio16+.5*paso16-borde16)/paso16,0.,1.);
   vec2 ciclo16=vec2(1.395,3.25);
   luz16=mix(luz16,2.*radio16/ciclo16,smoothstep(vec2(.34),vec2(.85),paso16/ciclo16));
   vec3 reflejo16=mix(plata16,calle16,.34)*vec3(.14,.544,1.16);
   outgoingLight=reflejo16*(.66+.31*rasante16)+outgoingLight*.13;
   outgoingLight+=vec3(.004,.021,.067)*(1.-timeOfDay*.86);
   outgoingLight+=vec3(.81,.82,.746)*luz16.x*luz16.y*frente16*(.57+.43*timeOfDay);
  }else if(vColor.r>.61){
   // Paños plateados del retorno que se ve detrás de la reja.
   outgoingLight=outgoingLight*.39+plata16*vec3(.739,.804,.86)*(.88+.16*rasante16);
  }else{
   // Seki. Dos profundidades de grafito entre los paneles opacos claros.
   outgoingLight=outgoingLight*.23+plata16*vec3(.49,.568,.661)*(.5+vColor.r+.39*rasante16);
  }
 `,{sonda:mats.sonda})
 vidrio.defines={USE_UV:1}
}
// Carrera 16. Los paños de cada inmueble se expresan en metros sobre su arista real.
export function dieciseis({id,lo,hi,L,ang,midX,midZ,Y,P,box,face,b,sign}){
 if(![13025,13009,13005,12020,12021,12022,12019,13010,11003,12024].includes(id)||L<4)return false
 cristal16()
 const este=Math.sin(ang)<-.94,oeste=Math.sin(ang)>.94
 const negro=0x242c31,claro=0xdddcd6
 // Fondo en sombra, jambas, cielo raso y dintel de cada acceso vehicular.
 const vano=(s,w,h,d)=>{
  face('solid',[0x282e30,0x090c10,0x090c10,0x282e30],s-w/2,.18,w,h,.32)
  // El intradós se oscurece hacia el fondo y lleva una guía de cierre.
  const a=s-w/2+.12,c=s+w/2-.12,t=h+.126
  b.face('solid',[P(a,t,d),P(c,t,d),P(c,t,.315),P(a,t,.315)],[0x65635c,0x65635c,0x16191d,0x16191d])
  box(0x373e42,s,t-.043,d-.062,w-.22,.081,.107)
  for(let i=0;i<4;i++)face('solid',i%2?0x191e21:0x1f2529,a,t-.31+i*.064,w-.24,.049,.341)
  for(let lado of [-1,1]){
   box(0x35393a,s+lado*(w/2-.07),.18+h/2,d/2,.14,h,d)
   for(let j=0;j<2;j++)box(0xbca268,s+lado*(w/2-.15),.76+j*.27,d*.66,.038,.078,d*.64)
   box(0xd6c7a3,s+lado*w*.32,t-.021,d*.57,.56,.032,.106,'warm')
   box(0x77766d,s+lado*(w/2-.083),1.6,d,.163,2.78,.059)
  }
  box(0x272b2f,s,h+.196,d/2,w,.12,d)
  face('solid',0x323435,s-w/2,.31,w,.088,.35)
 }
 const modulo=(y,alto,n,o=.21,c=0x58606e,mat='glass')=>{
  face(mat,c,0,y,L,alto,o)
  for(let i=0;i<=n;i++)box(negro,L*i/n,y+alto*.5,o+.043,.054,alto,.07)
  for(let k of [0,alto])box(negro,L/2,y+k,o+.04,L,.103,.096)
 }
 // Tres pisos residenciales sobre el muro medianero del lote.
 if(id===13005&&Math.cos(ang)>.96&&midZ< -59){
  face('clay',arcilla16,0,Y(lo),L,Y(hi)-Y(lo),.059,1.86)
  if(!lo){
   const h=L>10?3.34:1.35
   face('cement',grisMuro,0,.13,L,h,.24,3.19)
   box(0x98978e,L/2,h+.16,.17,L,.085,.44)
   for(let s=.4;s<L-.39;s+=3.87){
    box(0x92948b,s,h*.5+.13,.24,.127,h,.13)
    for(let j=0;j<4;j++){
     const a=s+.19+j*.12,d=.11+Math.abs(Math.sin(6*a))*.45
     face('cement',0x9a988b,a,.13+h-d,.117,d,.257)
    }
   }
   return true
  }
  const vanos=[[.17,1.71],[2.33,5.58],[8.83,2.52],[12.39,1.55],[14.38,3.29],[18.92,2.72],[22.75,1.47],[25.58,3.04]]
  for(let f=lo;f<hi;f++)for(let j=0;j<vanos.length;j++){
   const [a,w]=vanos[j],s=a+w/2,y=Y(f)+.29,h=2.11
   if(a+w>L)continue
   box(0x362d29,s,y+h*.5,.12,w+.15,h+.14,.155)
   const col=f===hi-1&&j<2?0x7d654f:(f+j)%4?0xbbb9b1:0x616266
   face('steel',col,a,y,w,h,.212)
   const n=w>4?4:w>2?2:1
   for(let k=1;k<n;k++)box(0x383637,a+k*w/n,y+h*.5,.247,.043,h,.069)
   for(let k of [-1,1])box(0x383637,s+k*(w/2-.21),y+h*.5,.243,.048,h,.07)
   if((j+f)%3===0)for(let k=1;k<6;k++)face('solid',0x6a6863,a,y+h*k/6,w,.015,.224)
   box(0x775648,s,y-.086,.14,w+.23,.084,.35)
  }
  box(0x8f6352,L/2,Y(hi),.154,L,.15,.42)
  for(let s of [1.91,11.93]){
   const h=Y(hi)+1.42
   box(0x996652,s,(h-Y(lo))/2+Y(lo),.24,.61,h-Y(lo),.51)
   face('clay',arcilla16,s-.31,Y(lo),.62,h-Y(lo),.51,1.83)
   for(let k of [0,.22,1.09])box(0x955f4b,s,h-k,.26,.8,.11,.69)
   for(let k of [-1,1])face('solid',0x41352d,s+k*.131-.073,h-.89,.147,.43,.534)
  }
  return true
 }
 // El lateral hacia el lote alterna paños de vidrio y balcones con baranda negra.
 if(id===13025&&Math.cos(ang)<-.95&&midZ> -90){
  if(!lo){
   face('solid',0xc9c8c0,0,.14,L,Y(hi)-.14,.12)
   for(let s=.04;s<L;s+=1.46)face('solid',0xa3a4a0,s,.18,.016,3.88,.125)
   box(0x343e41,L/2,Y(hi)-.11,.12,L,.18,.37)
  }else{
   const h=Y(hi)-Y(lo)
   modulo(Y(lo),h,18,.212,0x264e80,'glass')
   for(let f=lo;f<hi;f++){
    const y=Y(f)
    box(0x27323a,L/2,y+.094,.39,L,.251,.437)
    for(let j=0;j<18;j++)box(0x292f35,(j+.5)*L/18,y+1.68,.351,.058,2.99,.125)
    for(const [s,w] of [[L-9.75,6.87],[L-3.01,5.372]]){
     if(f===1&&s>L-6||f>1&&f%2===0&&s<L-6)continue
     box(0x292f36,s,y+.022,.804,w,.209,1.498)
     for(let j=0;j<3;j++)box(0x242c35,s,y+.527+j*.291,1.516,w,.041,.062)
     for(let j=0;j<=5;j++)box(0x262d33,s+w*(j/5-.5),y+.563,1.516,.047,1.093,.051)
     if(f===1||f%3===0)for(let j=0;j<9;j++){
      const q=s+w*(j/10-.392)
      b.face('ash',[P(q-.49,y+.262,1.219),P(q-.31,y+.949,1.346),P(q+.42,y+.952,1.296),P(q+.56,y+.216,1.272)],0xaab874)
     }
    }
   }
  }
  return true
 }
 if(id===13025&&este&&midX<15){
  if(!lo){
   modulo(.3,3.52,21,.21,0x1a2c35,'steel')
   box(0x283136,L/2,3.72,.89,L,.34,1.83)
   const ingreso=L-3.43
   vano(ingreso,6.53,2.86,1.32)
   box(negro,ingreso,1.72,.64,.17,2.86,1.2)
   // Terminar el muro en la jamba, sin tapar la primera hoja de vidrio.
   const eje=19.78,inicio=eje+2.988,ancho=ingreso-3.258-inicio,centro=inicio+ancho/2
   box(0x8a867b,centro,1.94,.5,ancho,3.45,.614)
   // Las juntas se sitúan fuera del ancho de las letras.
   const lateral=(ancho-4.137)*.5
   face('solid',0xd4d0bd,inicio+lateral,.504,4.137,3.075,.816)
   for(const s of [inicio,inicio+ancho-lateral])face('solid',0xd2cebd,s+.006,.504,lateral-.012,3.075,.816)
   box(0x686963,centro,.417,.783,ancho,.157,.146)
   // Las letras quedan sobre la piedra, sin un rectángulo iluminado de fondo.
   grafica(sign('seki','#d6d3c4','#383837',...P(centro,2.136,.848),3.82,1.945,ang+Math.PI,'normal',.8),null,(g,w,t)=>{
    g.shadowColor='#948e81';g.shadowOffsetX=1.9;g.shadowOffsetY=2.7
    t('torre',w*.193,11,15,'#393937',w*.31,'normal')
    t('seki',w*.475,55,87,'#25252c',w*.93,'italic')
    t('Carrera 16   No. 93 - 86',w*.365,92,9,'#393937',w*.743,'normal')
   })
   for(let k of [-1,1]){
    const s=ingreso+1.61*k
    box(0x282e32,s,3.31,1.05,3.21,.56,.64)
    sign(k>0?'SALIDA':'ENTRADA','#e4e4dc','#303643',...P(s,3.31,1.39),3.16,.44,ang+Math.PI)
   }
   // El acceso acristalado está alineado con el vacío entre las dos jardineras.
   // Dos paños fijos y dos hojas móviles, con un riel sobre el dintel.
   for(const k of [-1,1]){
    face('steel',0x263239,eje+k*2.04-.75,.617,1.5,3.012,.324)
    face('steel',0x384447,eje+k*.645-.645,.617,1.29,3.012,.371)
    box(0x515b5b,eje+k*1.29,2.019,.409,.049,2.749,.097)
    box(0xbebbb0,eje+k*1.72,3.503,1.371,.756,.046,.114,'warm')
   }
   for(let k of [-1,0,1])box(negro,eje+k*2.79,2.119,.395,.071,3.04,.11)
   for(let k of [-1,1]){
    const s=eje+k*1.399
    box(0x9dabad,s,1.538,.443,2.756,.241,.041)
    box(0xc0c3be,s,1.359,.443,2.756,.039,.04)
    box(0x929d9e,s,.673,.44,2.762,.108,.045)
    box(0xadacaa,eje+k*.135,1.67,.482,.042,1.04,.06,'steel')
    box(0x706e63,eje+k*2.884,2.131,.448,.183,3.112,.377)
   }
   box(negro,eje,3.346,.39,5.67,.153,.234)
   box(0x616865,eje,3.4,.526,5.67,.037,.061)
   box(0x262d30,eje,3.229,.498,.354,.101,.171)
   box(0x161a1c,eje,3.215,.584,.212,.069,.051)
   for(let j=0;j<6;j++)box(0x454943,eje,3.539,.639+.181*j,5.67,.033,.045)
   box(0x887e68,eje,3.547,1.793,5.92,.081,.058)
   box(0xa4a7a6,eje,.638,.54,5.514,.059,.422)
  }else{
   const n=25,w=L/n,pal=[0xc8ced5,0xd8e0e7,0x727f90,0xc1cbd6,0x97a5b5,0xe3e7e9,0x8492a0]
   // El muro existente cierra el dorso de todos los paneles. Mantener las
   // juntas y los cuatro retornos, también vistos en el reflejo de enfrente.
   const panel=(c,s,y,w,h,d)=>{
    const a=s-w*.5,z=s+w*.5,t=y+h
    const A=P(a,y,d),B=P(a,t,d),C=P(z,t,d),D=P(z,y,d)
    const E=P(a,y,0),F=P(a,t,0),G=P(z,t,0),H=P(z,y,0)
    b.face('solid',[A,B,C,D],c);b.face('solid',[E,F,B,A],c);b.face('solid',[D,C,G,H],c)
    b.face('solid',[F,G,C,B],c);b.face('solid',[E,A,D,H],c)
   }
   for(let f=lo;f<hi;f++){
    const y=Y(f)-.2,dh=Y(f+1)-Y(f)
    for(let j=0;j<n;j++){
     const s=(j+.5)*w
     const k=(5*j+f*11+(f%3)*j)%23,azul=(j+f*2)%5===0
     panel(pal[(k+f)%7],s,y+.01,w-.013,.92,1.65+(k%3)*.0415)
     if(azul||k===5||k===8){
      panel(negro,s,y+.9375,w-.011,dh-.94,1.525)
      face('cristal16',j%2?0x728193:0x465365,s-w*.47,y+.99,w*.94,dh-1.041,1.554)
     }else panel(pal[(k+j+f)%7],s,y+.9375,w-.012,dh-.94,1.615+(k%4)*.0445)
    }
   }
  }
  return true
 }
 // Retorno de Crowe. La esquina vuela sobre el descenso a sótanos.
 if(id===13009&&Math.cos(ang)<-.96&&midZ> -130){
  const h=Y(hi),a=L-8.47
  face('solid',0x929692,0,.13,L,h-.13,.072)
  for(let f=1;f<hi;f++){
   const y=Y(f),dh=Y(f+1)-y
   face('cristal16',0x195dbb,a,y,8.53,dh,.137)
   for(let x of [a+.15,a+2.48,a+4.84,L-.34])box(0xced0cc,x,y+dh/2,.187,.778,dh,.47)
   box(0x3a444c,a+4.25,y,.173,8.53,.091,.21)
   for(let j=0;j<3;j++)box(0xbec2bf,L-1.28,y+dh*(j+.5)/3,.229,2.69,dh/3-.021,.51)
  }
  for(let j=0;j<42;j++){
   const y=4.14+j*.447
   b.face('ash',[P(a+1.85,y,.53),P(a+1.87,y+.74,.54),P(a+2.43,y+.73,.57),P(a+2.46,y,.56)],0x7c995e)
  }
  return true
 }
 if(id===13009&&este&&midX<12){
  const jardin=7.67
  const pilar=(s,w,y,h,d)=>{
   box(0x99988e,s,y+h/2,d/2,w,h,d)
   for(let j=0;j<4;j++){
    face('solid',j%2?0xd1cec4:0xdad6ca,s-w/2+.006,y+j*h/4,w-.012,h/4-.017,d+.011)
   }
  }
  for(let f=1;f<hi;f++){
   const y=Y(f),dh=Y(f+1)-y
   modulo(y,dh,8,1.447,0x1857bc,'cristal16')
   box(0xadb0ad,L/2,y,.811,L,.122,1.629)
   for(let s of [.46,6.883,8.469,L-.46])pilar(s,.918,y,dh,1.945)
   box(negro,L/2,y+dh*.4,1.5,L,.048,.08)
  }
  // El vestíbulo ocupa el vano que queda bajo la torre en voladizo.
  // El único descenso vehicular arranca al costado, junto a la talanquera.
  box(0xbcbab1,L*.5,3.964,1.009,L+.065,.318,2.056)
  box(0x504f48,L*.5,3.812,1.847,L,.092,.452)
  box(0x8e8a7e,L*.5,3.798,.91,L,.081,1.694)
  for(const [s,w,d] of [[.584,1.148,1.365],[6.27,1.114,1.348],[8.834,.783,1.248],[L-.476,.952,1.24]])pilar(s,w,.279,3.535,d)
  const puerta=3.444
  // Tras las hojas queda un vestíbulo abierto, con zócalo e iluminación
  // indirecta. El reflejo de la calle solo aparece en los vidrios laterales.
  face('solid',[0x4b514f,0x6c675a,0x5e594e,0x3f4441],1.12,.368,4.629,3.394,.089)
  face('solid',[0x39444a,0x5b6866,0x737e78,0x46524f],puerta-1.02,.436,2.04,2.522,.103)
  face('solid',0x263030,puerta-1.02,.436,2.04,.119,.112)
  box(0xf0d9a6,puerta,2.766,.206,1.161,.044,.121,'warm')
  face('steel',0x394459,9.13,.382,L-9.16,3.394,.198)
  for(let s of [9.395,L-1.3])box(negro,s,2.054,.207,.052,3.442,.087)
  for(let k of [-1,1]){
   const s=puerta+k*1.664
   face('steel',0x394a57,s-.612,.416,1.224,3.252,1.081)
   box(negro,puerta+k*1.04,2.075,1.062,.067,3.346,.146)
   box(0x949b98,s,1.41,1.108,1.17,.075,.051)
   // Hoja abatida. Los tiradores siguen el borde libre, hacia el interior.
   const a=puerta+k*1.016,d=puerta+k*.58
   const pts=[P(a,.464,1.063),P(a,2.931,1.063),P(d,2.931,.161),P(d,.464,.161)]
   b.face('steel',k<0?pts:pts.reverse(),0x687779)
   box(0x363b3c,d,1.697,.165,.048,2.47,.058)
   box(0xc8cbc3,d,1.594,.284,.05,.941,.062,'steel')
   for(let y of [1.225,1.973])box(0xbfc4bd,d,y,.222,.041,.045,.14)
   box(0xf2d9ae,s,3.743,1.421,.714,.028,.11,'warm')
  }
  box(0x293238,puerta,2.972,1.082,4.609,.098,.149)
  face('steel',0x3a5058,puerta-1.036,3.015,2.072,.717,1.081)
  box(0xc2bfb0,puerta,.364,.971,4.61,.138,1.928)
  box(0x4f5759,puerta,.447,1.292,1.928,.031,1.102)
  box(0x172f20,jardin,2.04,.69,.762,3.526,1.14)
  box(0x172f20,jardin,(Y(hi)+3.76)/2,1.665,.762,Y(hi)-3.76,.483)
  for(let j=0;j<Math.floor((Y(hi)-.5)/.46);j++){
   for(let k=-1;k<=1;k++){
    const s=jardin+(j<8?.461:.097)*k+.04*Math.sin(13*j+k),a=.35+j*.46,r=(j<8?.62:.31)+.05*Math.sin(5*k+j)
    const o=j<7?1.33:1.975
    b.face(j%3?'ash':'oak',[P(s-r,a,o),P(s-r,a+.96,o+.19),P(s+r,a+.95,o+.06),P(s+r,a,o+.01)],j%4===1?0x99af67:0x84a775)
   }
  }
  // Monolito entre las hojas del jardín vertical. Símbolo de tres facetas
  // en la misma lámina azul, sin bordes entre los dos tamaños de letra.
  box(0x102340,jardin,1.404,1.66,2.372,1.032,.18)
  grafica(sign('Crowe','#142849','#faf6e6',...P(jardin,1.404,1.763),2.35,1.008,ang+Math.PI),'#142849',(g,w,t)=>{
   for(const [a,c,d,col] of [[[12,19],[54,19],[38,33],'#ffd55a'],[[12,21],[35,34],[35,58],'#efa022'],[[38,36],[61,24],[38,59],'#fbb627']]){
    g.beginPath();g.moveTo(...a);g.lineTo(...c);g.lineTo(...d);g.fillStyle=col;g.fill()
   }
   t('Crowe',w*.593,44,58,'#fffdf4',w*.65,'bold')
   t('Crowe Colombia',w*.528,81,16,'#faf9f4',w*.77,'normal')
  })
  return true
 }
 // Retorno de ladrillo hacia la bahía. El jardín vertical de Crowe queda enfrente.
 if(id===13010&&Math.cos(ang)<-.96&&midZ> -146){
  const A=Y(lo),H=Y(hi)
  face('clay',arcilla16,0,A,L,H-A,.107,1.92)
  if(lo){
   for(let f=lo;f<hi;f++){
    const y=Y(f)+1.14
    for(const [s,w] of [[L-2.42,1.93],[L-6.21,2.71],[L-11.33,2.97]]){
     if(s<0)continue
     face('solid',0x282626,s-w/2-.048,y-.049,w+.095,1.935,.156)
     face('glass',0x3f4a56,s-w/2,y,w,1.836,.186)
     box(negro,s,y+.93,.244,.057,1.85,.057)
    }
   }
   box(0x8d5f51,L/2,H+.138,.221,L,.292,.514)
  }
  return true
 }
 // Pasandú, carrera 16. La recepción ocupa el lado norte y el garaje el sur.
 if(id===13010&&este&&midX<12){
  const jambas=[[.71,1.42],[8.2,1.03],[L-.43,.86]]
  if(!lo){
   face('solid',0x151314,7.61,.15,L-7.61,3.79,.13)
   // Galería de acceso con un giro de luz desde la portería a la izquierda.
   const a=1.39,d=7.73,prof=8.65
   face('solid',[0x151415,0x0b0c10,0x191718,0x242021],a,.15,d-a,3.69,-prof)
   for(const [s,c] of [[a,0x372825],[d,0x52403a]]){
    box(c,s,1.81,-prof/2,.16,3.54,prof+.24)
    for(let z of [-.7,-4.21,-7.67]){
     box(0x453534,s,1.85,z,.39,3.54,.41)
     box(0x6f675c,s,.52,z,.44,.37,.46)
    }
   }
   for(let z of [-2.43,-5.96]){
    box(0x252120,4.55,3.12,z,6.35,.26,.37)
    box(0xbeb69a,6.58,2.97,z,.91,.045,.144)
   }
   // Degradado de luz sobre el piso real, de la calle al interior.
   b.face('paving',[P(a,.355,1.19),P(a,.355,-prof),P(d,.355,-prof),P(d,.355,1.19)],[0x967f73,0x1a1919,0x383333,0x9f8d83],[0,0,0,2.8,2,2.8,2,0])
   box(0x302b2b,4.55,3.48,-prof/2,6.4,.34,prof+.05)
   box(0x332d2a,7.23,.528,-prof*.5,.65,.367,prof)
   for(let j=0;j<5;j++){
    const z=-1.03-j*1.47
    box(0x342824,7.47,1.87,z,.28,2.43,1.44)
    box(j>2?0x382f27:0x654d36,7.307,1.887,z,.035,2.13,1.365)
    box(0x191b1c,7.265,1.862,z+.662,.061,2.32,.046)
   }
   box(0x403231,L/2,3.31,.53,L,.13,1.05)
   for(const [a,w] of jambas){
    box(0x825a49,a,1.79,.56,w,3.19,1.12)
    face('clay',arcilla16,a-w/2,.17,w,3.2,1.128,1.91)
   }
   // El receso de la entrada y el portón se leen detrás de las tres jambas.
   for(let k=0;k<6;k++){
    const a=8.74+k*1.11
    face('steel',k<3?0x211f1b:0x382f24,a,.74,1.11,2.48,.226)
    box(negro,a,1.99,.282,.047,2.49,.07)
   }
   for(let k of [-1,1])box(0x9f9990,12.07+k*.12,1.91,.351,.038,.84,.064)
   for(let a of [10.6,13.42])box(0xe7deb9,a,3.228,.64,1.53,.024,.076,'warm')
   face('clay',arcilla16,0,3.37,L,Y(hi)-3.37,1.161,1.91)
   box(0x775343,L/2,3.365,.622,L,.081,1.23)
  }else for(let f=lo;f<hi;f++){
   const y=Y(f),alto=1.14,h=Y(f+1)-y-alto
   box(0x895b4b,L/2,y+alto/2,.97,L,alto,1.94)
   face('clay',arcilla16,0,y,L,alto,1.965,1.91)
   if(f===1){
    grafica(sign('PASANDÚ','#ab8069','#242321',...P(L-3.03,y+.092,1.989),2.068,.587,ang+Math.PI),null,(g,w,t)=>{
     g.shadowColor='#82553e';g.shadowOffsetX=1;g.shadowOffsetY=2
     t('PASANDÚ',w/2,35,66,'#21211f',w*.92,'bold','Georgia,serif')
     t('C A R R E R A   1 6',w/2,82,21,'#242421',w*.8)
    })
   }
   face('steel',0x3c495b,0,y+alto,L,h,1.626)
   for(let a of [.13,.71,1.25,1.83,3.32,5.51,6.19,6.95,9.27,9.9,12.4,13.22,13.89,15.15,15.86])
    box(0x373537,a,y+alto+h/2,1.648,.067,h,.105)
   for(let k of [0,h])box(0x453735,L/2,y+alto+k,1.716,L,.064,.191)
   box(0x956959,.315,y+alto+h/2,.976,.63,h,1.95)
   face('clay',arcilla16,0,y+alto,.63,h,1.965,1.91)
   if(f===hi-1)box(0x885e50,L/2,Y(hi),1.01,L,.32,2.07)
  }
  return true
 }
 // La casa al sur del conjunto queda detrás de una reja baja y un jardín.
 if(id===12022&&oeste&&midX< -13&&!lo){
  face('clay',rosado,0,.245,L,3.673,.071,1.88)
  for(let i=0;i<4;i++){
   const s=L*(i+.5)/4
   box(0x302e2d,s,2.037,.116,2.603,2.347,.147)
   face('glass',0x52646d,s-1.231,.917,2.462,2.231,.204)
   box(0x373d3e,s,2.017,.241,.058,2.232,.086)
   box(0x845d4c,s,.858,.215,2.72,.119,.383)
  }
  box(0xa1735d,L/2,3.861,.405,L,.167,.871)
  return true
 }
 if(id===12020&&oeste&&midX> -16){
  // El cerramiento y el aviso están delante del jardín, en el lindero del andén.
  face('clay',tostado,0,.22,L,3.72,.064,1.67)
  const n=Math.round(L/1.42)
  face('cristal16',0xe3e7e6,.31,.64,L-.62,2.7,.135)
  for(let j=0;j<=n;j++)box(negro,.31+(L-.62)*j/n,1.98,.17,.07,2.78,.089)
  for(let s of [.507,L-.507])for(let k=-3;k<=3;k++)box(0x2e343b,s+k*.127,1.869,.281,.092,3.087,.238)
  box(0x2b3030,L/2,.927,.226,L,.129,.237)
  box(0x383b3b,L/2,3.364,.236,L,.169,.251)
  box(0xaf8655,L/2,3.476,.32,L,.137,.7)
  return true
 }
 // Retorno de ladrillo arena que se ve por encima de Casaloma al mirar al sur.
 if(id===12021&&lo&&Math.cos(ang)>.94&&midZ< -78){
  face('clay',canela,0,Y(lo),L,Y(hi)-Y(lo),.073,1.84)
  const n=7,w=L/n
  for(let k=0;k<n;k++){
   let s=w*(k+.5)
   box(negro,s,(Y(hi)+Y(lo))/2,.109,2.56,Y(hi)-Y(lo),.14)
   for(let f=lo;f<hi;f++){
    const y=Y(f)
    face('glass',f%3?0x425562:0x506068,s-1.21,y+.13,2.42,2.79,.191)
    box(0x4b5151,s,y+1.51,.23,.052,2.84,.072)
    box(0x666a66,s,y+.69,.22,2.42,.067,.057)
   }
  }
  box(0x936f57,L*.5,Y(hi),.06,L,.13,.23)
  return true
 }
 if(id===12021&&oeste&&midX> -12){
  if(!lo){
   face('clay',rosado,0,.24,L,3.7,.087,1.75)
   // El dintel vuela sobre el cuarto interior de cada portón.
   const inicio=4.642,ancho=L-2*inicio
   box(0xb97d65,L/2,3.58,.488,ancho,.938,1.022)
   face('clay',rosado,inicio,3.118,ancho,.931,1.016,1.81)
   box(0x764d3f,L/2,3.106,.541,ancho+.06,.057,1.097)
   box(0xb47f67,L/2,4.039,.511,ancho+.083,.072,1.093)
   // Dos portones bajos de chapa acanalada y sus celosías ventiladas.
   // Chapa plegada. Cada canal sólo necesita la cresta y sus dos retornos
   // inclinados. El dorso y las tapas ocultas están en el bastidor común.
   const canal=(x,y,h,a,d,w,c)=>{
    const puntos=[[-w*.73,a],[-w*.45,d],[w*.45,d],[w*.73,a]]
    for(let i=0;i<3;i++){
     const [l,p]=puntos[i],[r,q]=puntos[i+1]
     b.face('solid',[P(x+l,y,p),P(x+l,y+h,p),P(x+r,y+h,q),P(x+r,y,q)],i===1?c:0x414d54)
    }
   }
   for(const [s,w,n] of [[3.67,4.17,37],[L-3.79,4.28,38]]){
    box(0x20282d,s,1.334,.18,w,2.138,.13)
    for(let k=0;k<n;k++)canal(s+w*((k+.5)/n-.5),.333,2.064,.241,.351,.068,k%5===1?0x606c76:0x667382)
    for(const y of [.373,1.347,2.377])box(negro,s,y,.346,w+.07,.065,.059)
    for(let k of [-1,1])box(negro,s+k*w*.5,1.353,.29,.085,2.164,.17)
    box(0x27313a,s,2.99,.245,w+.21,1.15,.278)
    for(let j=0;j<n+1;j++)canal(s+(w+.2)*(j/n-.5),2.421,1.148,.38,.505,.055,0x687784)
    box(negro,s,2.414,.366,w+.253,.079,.26)
    box(0x383f48,s,3.578,.435,w+.273,.077,.219)
    box(0x232b31,s,1.369,.372,.061,1.983,.068)
    for(let lado of [-1,1]){
     const x=s+lado*(w/2-.044)
     for(let y of [.643,2.137])box(0x6b7377,x,y,.379,.151,.083,.066)
     box(0x484644,s+lado*(w/2+.237),1.572,.15,.194,.322,.152)
     box(0xbfb6a4,s+lado*(w/2+.237),1.579,.227,.123,.201,.041)
    }
    box(0x828a89,s+.108,1.223,.366,.093,.122,.054)
    box(0x2c3035,s+.107,1.226,.402,.032,.069,.035)
    box(0x727370,s,.365,.336,w,.063,.59)
   }
   // Entrada central con jambas de ladrillo y dos vidrios esmerilados independientes.
   box(0x985f44,10.02,2.84,.42,8.26,.516,.879)
   face('clay',rosado,5.88,2.596,8.28,.518,.872,1.84)
   for(const [s,w] of [[7.36,2.23],[13.339,1.615]]){
    box(negro,s,1.684,.19,w,1.91,.214)
    face('solid',[0x737b7b,0xa9a9a8,0xbcbab5,0x8f918d],s-w/2+.055,.811,w-.11,1.78,.304)
   }
   box(0x303e49,10.978,1.442,.226,1.97,2.31,.159)
   for(let k of [-1,1])face('steel',k===1?0x5f7286:0x657887,10.978+k*.46-.456,.563,.912,1.967,.315)
   box(0x23282b,10.978,1.47,.347,.039,2.182,.054)
   for(let k of [-1,1])box(0x36393b,10.98+k*.126,1.42,.388,.039,.676,.08)
   box(0xc7c8bf,10.978,1.383,.334,1.822,.063,.018)
   box(0x4d4440,10.978,.593,.453,1.933,.087,.587)
   box(0xe6cc97,10.978,2.571,.611,1.171,.042,.136,'warm')
   // Placa sin inscripción, rejilla del citófono y pulsador naranja.
   box(0x865440,9.239,1.642,.213,1.448,1.927,.34)
   face('clay',rosado,8.519,.678,1.44,1.934,.397,1.84)
   box(0x725c51,9.225,2.144,.406,.826,.346,.071)
   box(0xf0eadd,9.225,2.144,.453,.779,.306,.041)
   box(0x71787a,9.586,1.563,.445,.267,.473,.126)
   for(let j=0;j<5;j++)face('solid',0x343a3c,9.49,1.576+j*.035,.19,.018,.515)
   box(0x282d30,9.585,1.438,.512,.161,.115,.042)
   box(0xf5872c,9.585,1.436,.542,.103,.074,.037)
   box(0x797f80,12.185,1.636,.24,.178,.312,.367)
   box(0xeba152,12.185,1.583,.432,.096,.072,.036)
  }else for(let f=lo;f<hi;f++){
   let y=Y(f)
   face('clay',rosado,0,y,L,3.015,.17,1.84)
   if(f===hi-1){
    const H=Y(hi),s=L*.471
    box(0xa7674e,L/2,H-.069,.385,L+.371,.417,1.152)
    face('clay',rosado,-.192,H-.267,L+.384,.416,.969,1.92)
    box(0x734636,L/2,H+.149,.46,L+.41,.087,1.196)
    for(let j=.07;j<L;j+=.24)box(0x6e4332,j,H-.119,.992,.11,.134,.073)
    box(0xa36545,s,H+.446,.624,1.187,2.843,1.302)
    face('clay',rosado,s-.597,H-.977,1.194,2.855,1.284,1.926)
    for(let k of [-1,1])box(0x382c29,s+k*.201,H+1.546,1.301,.164,.472,.065)
    for(let y of [.864,1.023,1.18,1.868])box(0x955d44,s,H+y,.64,1.253,.079,1.453)
   }
   for(let j=0;j<4;j++){
    let s=L/4*(j+.5)
    face('glass',0x405765,s-L/8+.39,y+.61,L/4-.78,2.12,.226)
    box(negro,s,y+1.66,.28,.061,2.16,.11)
    box(negro,s,y+.99,.28,L/4-.75,.064,.088)
    box(0x765244,s,y+.56,.24,L/4-.69,.086,.255)
   }
  }
  return true
 }
 if(id===12019&&lo&&Math.cos(ang)<-.94&&midZ> -108){
  face('clay',tostado,0,Y(lo),L,Y(hi)-Y(lo),.094,1.76)
  for(let s=1.86;s<L;s+=4.37){
   for(let f=lo;f<hi;f++){
    face('cristal16',0xe6e9e9,s-1.37,Y(f)+.11,2.74,2.84,.186)
    face('solid',0x242b2d,s-1.37,Y(f)+.123,2.74,.184,.211)
    box(0x292d31,s,Y(f)+.328,.214,2.77,.074,.131)
    box(negro,s,Y(f)+1.52,.227,.061,2.86,.087)
   }
   for(let j=0;j<5;j++)box(0x363e45,s-1.37+j*.121,(Y(lo)+Y(hi))/2,.31,.074,Y(hi)-Y(lo),.24)
  }
  return true
 }
 if(id===12019&&oeste&&midX> -12){
  if(!lo){
   modulo(.31,3.09,8,.219,0x384343,'steel')
   box(0xb3b0a5,L/2,3.6,.31,L,.43,.64)
   if(L>10){
    // Vista al sur frente a Seki. Proteger el arranque y el canto del vidrio.
    box(0x454642,L/2,3.365,.407,L,.057,.533)
    box(0x696960,L*.397,.516,.308,L*.794,.392,.41)
    box(0xa39989,L*.397,.707,.334,L*.794,.061,.466)
    for(let j=0;j<6;j++)face('solid',0x343b3e,j*L/8,2.663,L/8,.044,.254)
   }
   for(const s of [.26,L*.311,L-.26])box(0xafaa9d,s,1.97,.344,.43,3.43,.732)
   box(0x24262b,L-1.88,1.81,.336,2.64,2.96,.173)
   for(let k=0;k<16;k++)box(0x3a3a3c,L-1.88,.437+k*.174,.481,2.635,.113,.135)
  }
  for(let f=Math.max(1,lo);f<hi;f++){
   let y=Y(f)
   modulo(y+.16,2.83,5)
   for(let s of [.49,L*.4,L-.49])face('clay',canela,s-.46,y,.92,3,.51,1.92)
   // Persiana textil clara y un tramo continuo de celosía negra, visibles hacia el sur.
   const s=1.06,w=L*.28
   face('solid',f%3?0xa6aeb5:0x909697,s,y+.224,w,1.984,.266)
   for(let k=0;k<11;k++)face('solid',0x777f84,s,y+.287+k*.171,w,.042,.28)
   for(let t of [.666,1.082,2.201])box(negro,s+w*.5,y+t,.317,w,.067,.105)
   box(negro,s+w*.49,y+.879,.317,.069,.39,.102)
   const a=L*.438,d=L*.915
   face('solid',0x202126,a,y+.14,d-a,2.824,.377)
   // Las lamas comparten fondo y bastidor. Se dibujan sólo las tres
   // caras expuestas al andén, con una caída leve hacia el exterior.
   for(let k=0;k<24;k++){
    const t=y+.207+k*.116
    const perfil=[[t-.018,.372],[t-.039,.513],[t+.023,.513],[t+.043,.372]]
    for(let j=0;j<3;j++){
     const [p,h]=perfil[j],[q,r]=perfil[j+1]
     b.face('solid',[P(a,p,h),P(a,q,r),P(d,q,r),P(d,p,h)],j===1?0x36373d:0x45484b)
    }
   }
   for(let j of [a,d])box(0x2d3035,j,y+1.536,.447,.067,2.812,.17)
   box(0x8e8d84,L/2,y+.028,.176,L,.189,.705)
  }
  return true
 }
 if(id===11003&&Math.cos(ang)<-.93&&midZ> -243){
  for(let f=1;f<hi;f++){
   let y=Y(f)
   modulo(y,3,6,.25,0x23498f)
   box(0xc5ad8e,L/2,y+.14,.36,L,.42,.82)
   for(let k=0;k<=4;k++)box(0xc8af8e,L*k/4,y+1.53,.31,.66,3.12,.68)
  }
  modulo(.27,3.54,5)
  return true
 }
 return false
}
// Lado, límites de las filas sustituidas, vano, profundidad del acceso.
const vados=[
  [1,-155,-143,-152.31,-146.15,9.54],
  [1,-133.4,-121.4,-128.39,-124.23,10.27],
  [1,-119,-109.4,-117.08,-110.72,13.1],
  [-1,-83,-75.8,-80.68,-77.38,9.9],
  [-1,-71,-61.4,-68.73,-64.72,9.9]
 ]
export const vado16=(k,z)=>vados.some(([lado,p,q])=>k===lado&&p<z&&z<q)
export function andenes16({b,sign,pad,circle,streetX}){
 const caja=(...v)=>b.box('solid',...v)
 const tubo=(...v)=>b.rod('solid',...v)
 let seed=76
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 function arbusto(x,z,r,y,h,col,redondo=false){
  for(let j=0;j<10;j++){
   const a=j*2.4,c=r*Math.cos(a),s=r*Math.sin(a)
   const X=x+(rnd()-.5)*r*.44,Z=z+(rnd()-.5)*r*.44
   const f=redondo?.39:.75
   b.face('ash',[[X-c,y,Z-s],[X+c,y,Z+s],[X+c*f,y+h,Z+s*f],[X-c*f,y+h,Z-s*f]],col)
   if(redondo&&j%2===0)b.face('oak',[[X-c*.83,y+.05,Z-s*.83],[X+c*.83,y+.05,Z+s*.83],[X+c*.58,y+h*.83,Z+s*.58],[X-c*.58,y+h*.83,Z-s*.58]],0x84a568)
  }
 }
 const limon=new Color(2.86,2.05,.332),brote=new Color(2.01,1.78,.328)
 // Las ramas usan el mismo atlas de hojas del barrio. Se puede orientar
 // la punta hacia fuera para los helechos o al centro para las coníferas.
 function ramas(x,z,y,r,h,c,apertura,n,m='ash'){
  for(let i=0;i<n;i++){
   const a=x*3.81+z+i*2.39996,u=Math.cos(a),v=Math.sin(a)
   const altura=h*(.85+.14*Math.sin(i*1.91+x)),ancho=r*(.62+.159*Math.cos(2*i+z))
   const p=(t,l,h=0)=>[x+t*r*u-l*v,y+h,z+t*r*v+l*u]
   b.face(m,[p(.049,-ancho),p(.049,ancho),p(apertura,.71*ancho,altura),p(apertura,-.71*ancho,altura)],
    c,[.08,.25,.92,.25,.92,1,.08,1])
  }
 }
 function jardineraClara(x,z,w,d){
  // Anillos redondeados de zócalo, paramento, borde y tierra.
  const anillos=[],r=.298
  for(let j=0;j<4;j++)for(let k=0;k<=3;k++){
   const ang=j*Math.PI/2+k*Math.PI/6,dx=Math.cos(ang),dz=Math.sin(ang)
   const cx=x+(j===0||j===3?1:-1)*(w/2-r),cz=z+(j<2?1:-1)*(d/2-r)
   const p=(a,y)=>[cx+(r+a)*dx,y,cz+(r+a)*dz]
   anillos.push([p(-.019,.298),p(-.019,.398),p(.002,.409),p(.002,.759),p(.025,.768),p(.025,.817),p(-.129,.817)])
  }
  const colores=[0x948e80,0xaaa89d,0xdcdad1,0xbebaae,0xe4e1d8,0xddd9cf]
  for(let i=0;i<anillos.length;i++){
   const a=anillos[i],borde=anillos[(i+1)%anillos.length]
   for(let j=0;j<colores.length;j++)b.face('solid',[a[j],a[j+1],borde[j+1],borde[j]],colores[j])
   b.face('solid',[[x,.811,z],borde[6],a[6]],0x3a3b2c)
  }
  const frente=x-w/2,n=Math.ceil(d/1.82)
  for(let i=1;i<n;i++){
   const Z=z-d/2+i*d/n
   b.face('solid',[[frente-.011,.41,Z],[frente-.011,.41,Z+.012],[frente-.011,.752,Z+.012],[frente-.011,.752,Z]],0x9d9a90)
  }
  for(let k of [-1,1]){
   const Z=z+k*(d/2-.433),X=frente+.281
   tubo(0xd3d4cd,[X,.797,Z],[X,1.124,Z],.068,.062,8)
   tubo(0xf7f6ed,[X,1.124,Z],[X,1.283,Z],.074,.074,8)
   caja(0x9e9e96,X,1.288,Z,.131,.018,.132)
  }
  const grupos=d>8?6:2
  for(let j=0;j<grupos;j++){
   const Z=z+d*((j+.53)/grupos-.5),X=x-.042*w+.239*Math.sin(Z)
   ramas(X,Z,.777,.438,1.141,0x9ac17c,.313,6)
   ramas(X,Z,.786,.588,.927,0xc5db86,.967,9)
   ramas(X,Z,.781,.527,.562,0x8cad5e,1.41,7)
  }
 }
 for(let [x,z,w,d,m] of [[9.91,-91.38,4.748,16.364,0xa6a59c],[9.94,-107.984,4.767,5.259,0xa7a59c],[9.47,-120.83,4.22,5.67,0xa9a69d],[-8.29,-74.51,2.85,3.26,0x9a6451],[-8.3,-115,2.67,7.55,0xb2ad9f],[-7.82,-31,2,4.86,0xccbda9]]){
  if(x>0)jardineraClara(x,z,w,d)
  else{
   caja(m,x,.545,z,w,.5,d)
   caja(0x373b2e,x,.814,z,w-.22,.04,d-.23)
  }
  if(z===-115){
   const X=x+w/2
   caja(0x6b665a,X,.372,z,.03,.11,d)
   caja(0xc2bbad,x,.782,z,w+.086,.074,d+.069)
   for(let j=1;j<5;j++)caja(0x877d6d,X,.584,z+d*(j/5-.5),.022,.324,.018)
  }
  for(let j=0;j<d-.88;j+=.56){
   const punta=x>0?.72+.104*Math.sin(j*1.616):z===-74.51?.614:1
   arbusto(x-w*.27,z-d/2+.51+j,.61,.75,(.52+rnd()*.22)*punta,x<0?0xc9d453:0x9ab679,x>0)
   arbusto(x+w*.15,z-d/2+.63+j,.89,.75,((x>0?.65:.92)+rnd()*.21)*punta,0x779965,x>0)
   for(let k=-.32;k<.4;k+=.22)circle(x+w*k,z-d/2+.53+j,.37)
  }
 }
 // Acceso de Seki. Huellas oscuras estriadas y una cuña de concreto al lado izquierdo.
 const pasoSeki=(x,X,z,Z,y)=>{
  const cx=(x+X)/2,cz=(z+Z)/2,w=X-x,d=Z-z
  caja(0x292d32,cx,(.318+y)/2,cz,w,y-.318,d)
  for(let u=x+.134;u<X-.052;u+=.228)
   for(let j=0;j<3;j++)pad('solid',0x9da5aa,u,z+d*(j+.5)/3,.031,d/3-.146,y+.007)
 }
 pasoSeki(7.519,8.761,-104.232,-99.527,.456)
 pasoSeki(8.76,12.917,-105.377,-99.527,.612)
 for(const [x,z,d,y] of [[7.526,-101.879,4.705,.456],[8.778,-102.452,5.85,.612]]){
  caja(0x787d7c,x,y-.019,z,.054,.038,d)
  caja(0x191c20,x,y-.073,z,.036,.063,d)
 }
 pad('solid',0x171d1e,11.987,-102.501,1.39,2.597,.625)
 for(let i=0;i<14;i++)pad('solid',0x43494a,11.347+i*.098,-102.501,.033,2.51,.632)
 pad('solid',0xd3b46b,8.83,-101.89,.032,4.611,.623)
 const rampa=(u,v)=>[7.519+1.241*u,.353+.267*u,-105.38+1.148*v]
 b.face('paving',[rampa(0,0),rampa(0,1),rampa(1,1),rampa(1,0)],losa)
 for(let j=.153;j<.989;j+=.135){
  for(let v of [0,1])tubo(0x746e66,rampa(j,.5),rampa(j-.148,v),.013,.013,4)
 }
 for(const [x,z,w,d] of [[6.764,-102.54,.713,.591],[6.33,-106.86,.886,.635],[6.33,-106.15,.886,.635]]){
  pad('solid',0x706e69,x,z,w,d,.346)
  pad('paving',0xb4afa5,x,z,w-.037,d-.04,.351)
  for(const k of [-1,1])pad('solid',0x585655,x+w*.361*k,z,.031,.083,.355)
 }
 for(let z of [-115.2,-161.3,-168.5,-38.5]){
  pad('grass',0x9abe85,-4.39,z,1.23,1.69,.335,1)
  for(let k=-2;k<3;k++)arbusto(-4.4,z+.33*k,.46,.32,.35,0x7fa174)
 }
 for(let [x,z] of [[-4.22,-154.24],[4.19,-124.76],[4.24,-87.89]]){
  tubo(0x444b49,[x,.28,z],[x,1.36,z],.04);circle(x,z,.22)
  tubo(0x929b9a,[x,.55,z],[x,1.08,z],.185,.22,12)
  for(let y of [.565,.99,1.06])tubo(0x50585b,[x,y,z],[x,y+.029,z],.226,.226,12)
  for(let j=0;j<14;j++)caja(0x484a49,x+.209*Math.sin(j*.45),.79,z+.209*Math.cos(j*.45),.024,.39,.026)
 }
 // Los brazos de Seki cierran hacia la isleta central, el de Crowe hacia el norte.
 for(let [x,z,dz] of [[11.61,-116.78,2.70],[11.61,-111.02,-2.70],[9.164,-124.517,-3.48]]){
  const crowe=x<10
  caja(0x333636,x,crowe?.513:.399,z,.36,crowe?.177:.137,.34)
  caja(0xcf5727,x,.925,z,.292,1.12,.27)
  caja(0x353839,x,1.494,z,.302,.06,.279)
  caja(0xe8e6da,x-.09,1.358,z+dz/2,.065,.105,Math.abs(dz))
  for(let k=0;k<5;k++)caja(0xc2372c,x-.09,1.358,z+dz*(.14+.182*k),.069,.109,.19)
  tubo(0x46484a,[x-.21,1.356,z],[x-.132,1.356,z],.099,.099,10)
  caja(0x292b2e,x-.211,1.04,z,.117,.224,.143)
  caja(0x59b571,x-.272,1.1,z,.012,.035,.079)
  for(let k=0;k<6;k++)circle(x,z+dz*k/6,.2)
 }
 // Poste lector en el costado del peatón, sin invadir la rampa.
 caja(0x33383b,7.83,.381,-132.21,.26,.104,.24)
 caja(0xc63128,7.83,.944,-132.21,.147,1.13,.135)
 caja(0xa5231c,7.83,1.43,-132.21,.221,.31,.243)
 caja(0x22292b,7.714,1.443,-132.21,.035,.211,.19)
 caja(0x72bc8e,7.693,1.469,-132.21,.012,.035,.128)
 circle(7.83,-132.21,.122)
 caja(0x777872,10.81,.418,-113.9,3.71,.189,.295)
 caja(0xd4cebd,10.79,.499,-113.9,3.7,.052,.3)
 for(let x=9.1;x<12.5;x+=.45)circle(x,-113.9,.145)
 // Al pasar la barrera, el plano desciende dentro del garaje. Se distinguen
 // los bordillos y las juntas transversales hasta perderse en la sombra.
 const acceso=[10.27,12.029,13.237,16.849],nivel=[.53636,.357,.34,.17]
 const suelo=[0xc7c4ba,0x4a4741,0x29292a,0x0d1014],pared=[0xb7b6af,0x676662,0x383733,0x121519]
 const aGaraje=-128.385,bGaraje=-124.211
 caja(0x101316,16.904,1.89,-126.315,.121,3.619,4.335)
 caja(0x4c4d4d,13.425,3.83,-126.31,6.911,.361,4.435)
 caja(0xb9b7ac,10.014,3.859,-126.31,.379,.389,4.507)
 caja(0x686861,10.018,3.647,-126.31,.295,.075,4.45)
 caja(0xbdb9ad,10.043,1.916,-124.15,.44,3.552,.222)
 for(let i=0;i<3;i++){
  const x=acceso[i],X=acceso[i+1],y=nivel[i],Y=nivel[i+1],c=suelo[i],C=suelo[i+1]
  const p=(s,z,d=0)=>[x+s*(X-x),y+s*(Y-y)+d,z]
  b.face('paving',[p(0,bGaraje),p(1,bGaraje),p(1,aGaraje),p(0,aGaraje)],[c,C,C,c],[x/2,0,X/2,0,X/2,2,x/2,2])
  for(let s=.123;s<X-x;s+=.179){
   const t=s/(X-x),h=.032/(X-x)
   b.face('solid',[p(t,-124.434,.009),p(t+h,-124.434,.009),p(t+h,-128.162,.009),p(t,-128.162,.009)],i===0?0x474746:i===1?0x2b2c30:0x161719)
  }
  for(const k of [-1,1]){
   const z=k<0?aGaraje:bGaraje,n=z-k*.149
   const muro=[[x,.126,z],[X,.126,z],[X,3.703,z],[x,3.703,z]]
   const tintes=[pared[i],pared[i+1],suelo[i+1],suelo[i]]
   b.face('solid',k<0?muro:muro.reverse(),k<0?tintes:tintes.reverse())
   const canto=[p(0,n),p(1,n),p(1,n,.107),p(0,n,.107)]
   b.face('solid',k<0?canto:canto.reverse(),i?0x35363b:0x726e62)
   const remate=[p(0,z,.107),p(1,z,.107),p(1,n,.107),p(0,n,.107)]
   b.face('solid',k<0?remate.reverse():remate,i?0x575039:0xc4a059)
  }
 }
 for(const x of [10.84,13.38,15.34]){
  caja(0x48494a,x,3.551,-126.305,.204,.225,4.24)
  for(const z of [-127.58,-125.15])b.box('warm',0xb5b4a0,x,3.422,z,.125,.037,.466)
 }
 for(let X=9.91;X<12.51;X+=.38)circle(X,-124.15,.1)
 for(let i=0;i<5;i++)circle(11.89,-128.13+i*.908,.478)
 // En la medianera sólo el sector inmediato a Seki tiene muro y tablero de tarifas.
 caja(0x91918a,11.94,2.032,-120.722,.188,3.694,6.832)
 caja(0x81817d,11.94,3.889,-120.722,.239,.094,6.91)
 caja(0xc8c9c5,11.79,2.147,-120.722,.055,3.389,.23)
 caja(0x777e7c,11.798,2.181,-123.98,.18,3.72,.247)
 caja(0x19335d,11.777,2.372,-119.562,.079,1.277,2.218)
 caja(0xe3e4e3,11.715,2.372,-119.562,.051,1.242,2.17)
 grafica(sign('TARIFAS','#ececec','#1c4074',11.677,2.372,-119.562,2.132,1.213,Math.PI/2),'#efefe9',(g,w,t,d)=>{
  const azul='#153865'
  t('TARIFAS',w/2,16,22,azul)
  for(let i=0;i<3;i++){
   const y=41+i*22
   g.fillStyle='#a8b8c4';g.fillRect(6,y-11,w-12,.78)
   for(let x of [16,34]){d(x,y+4,i?4:3,azul);d(x,y+4,1.9,'#f8f8f8')}
   if(!i){
    g.fillStyle=azul;g.fillRect(10,y-3,30,6);g.fillRect(17,y-8,15,6)
   }else{
    g.strokeStyle=azul;g.lineWidth=i===1?3:1.4
    g.beginPath();g.moveTo(16,y+4);g.lineTo(21,y-3);g.lineTo(25,y+4);g.closePath()
    g.lineTo(31,y-3);g.lineTo(34,y+4);g.lineTo(29,y-7);g.lineTo(35,y-7);g.stroke()
   }
   t(['AUTOMÓVILES','MOTOS','BICICLETAS'][i],81,y,8.5,azul,69)
   g.fillStyle=azul
   for(let j=0;j<2;j++)g.fillRect(127,y-4+6*j,34-j*9,1.8)
  }
 })
 // La flecha y la placa comparten inclinación y se fijan delante del poste.
 const a=Math.PI*.582,u=Math.cos(a),v=Math.sin(a),giro=.162
 for(const [texto,y,h] of [['P',2.456,.813],['←',1.889,.291]]){
  const t=(y-.277)/2.17,x=4.15+.117*t-.064*v,z=-119.632-.331*t+.064*u
  const senal=sign(texto,'#163676','#ffffff',x,y,z,.659,h,a,'bold',.85)
  if(senal)senal.rotateZ(giro)
  const p=(s,r)=>{
   const d=s*Math.cos(giro)-r*Math.sin(giro)
   return [x+u*d+.014*v,y+s*Math.sin(giro)+r*Math.cos(giro),z+v*d-.014*u]
  }
  b.face('solid',[p(-.33,-h/2),p(-.33,h/2),p(.33,h/2),p(.33,-h/2)],0x797d7b)
  caja(0x787b75,x+.042*v,y,z-.042*u,.066,.068,.262,a+Math.PI/2)
 }
 tubo(0x969997,[4.15,.277,-119.632],[4.267,2.447,-119.963],.032)
 circle(4.15,-119.632,.074)
 // Seto al pie del jardín vertical.
 caja(0x565a4c,8.34,.493,-136.05,.99,.336,3.13)
 for(let j=0;j<6;j++){
  arbusto(8.26,-137.35+j*.512,.57,.58,.52+.18*rnd(),0x95ad62)
  circle(8.25,-137.35+j*.512,.41)
 }
 // El muro de ladrillo separa la bahía de servicio de la acera de Crowe.
 b.box('clay',arcilla16,14.879,2.065,-140.146,10.869,3.51,.31)
 caja(0x8c5945,14.879,3.856,-140.146,10.943,.084,.354)
 for(let x=9.61;x<20.11;x+=.51)circle(x,-140.15,.29)
 b.box('clay',arcilla16,8.043,.755,-140.155,3.063,.884,.247)
 caja(0x95624d,8.04,1.216,-140.15,3.17,.064,.278)
 for(let x=6.57;x<9.49;x+=.383)circle(x,-140.15,.225)
 // Farol de dos globos opalinos ante la recepción de Pasandú.
 tubo(0x2c3031,[6.553,.736,-158.53],[6.553,3.48,-158.53],.068,.047,7)
 tubo(0x383938,[6.553,3.352,-158.834],[6.553,3.352,-158.218],.048,.048,6)
 tubo(0x323336,[6.553,.751,-158.53],[6.553,1.172,-158.53],.134,.084,8)
 for(let z of [-158.803,-158.251])for(let j=0;j<6;j++){
  const r=u=>.183*Math.sin(u*Math.PI/6)
  tubo(0xe5e3db,[6.553,3.357+j*.061,z],[6.553,3.418+j*.061,z],r(j),r(j+1),9)
 }
 circle(6.553,-158.53,.138)
 // Tres peldaños de ladrillo y dos materas acanaladas de concreto.
 for(let j=0;j<3;j++){
  const x=5.79+j*.29,z=-152.36-j*.24,w=9.61-x,d=z+160.54,y=.471+j*.146
  caja(0x906854,x+w/2,y-.069,z-d/2,w,.148,d)
  pad('paving',0xd8ac9f,x+w/2,z-d/2,w,d,y+.008,1.95)
  if(j===2)for(let k=.078;k<d;k+=.138)pad('solid',0x866957,x+w/2,z-k,w,.008,y+.011)
  caja(0x735248,x,y-.009,z-d/2,.051,.032,d)
 }
 for(let [z,r] of [[-159.28,.69],[-153.49,.89]]){
  const x=7.28
  for(let i=0;i<5;i++)caja(i%2?0xb4ada4:0xbeb8ad,x,.845+i*.149,z,.949,.144,.97)
  caja(0x45392c,x,1.522,z,.89,.021,.91)
  arbusto(x,z,r,1.494,r*.94,0x8bab68);circle(x,z,.48)
 }
 for(let z of [-160.68]){
  b.box('clay',arcilla16,7.68,.635,z,4.21,.62,.196)
  caja(0x906651,7.68,.954,z,4.23,.051,.221)
  for(let x=5.73;x<9.62;x+=.43)circle(x,z,.169)
 }
 for(let z of [-154.26,-152.57,-78.01]){
  const x=z< -100?4.87:4.53
  // El cilindro sólo da el canto. Tapar el registro y recortar sus asas.
  const p=(i,r,h)=>[x+Math.cos(i*Math.PI/8)*r,h,z+Math.sin(i*Math.PI/8)*r]
  tubo(0x545452,[x,.319,z],[x,.364,z],.33,.33,16)
  for(let j=0;j<16;j++){
   const a=p(j,.273,.366),d=p(j+1,.273,.366)
   b.face('solid',[p(j,.33,.364),a,d,p(j+1,.33,.364)],0x555450)
   b.face('paving',[[x,.366,z],d,a],0x85857e,[.5,.5,d[0]-x+.5,d[2]-z+.5,a[0]-x+.5,a[2]-z+.5])
  }
  for(let k of [-1,1])pad('solid',0x484644,x+k*.173,z,.04,.108,.371)
 }
 // La cerca de malla se retrasa respecto al andén. Los tensores se
 // representan con tiras planas para evitar centenares de tubos.
 const inicio=-82.47,fin=-65.94,fx=12.35
 // Portillo y paño de reja apoyados en el seto que remata la torre.
 caja(0x989994,9.99,.592,-83.22,5.16,.56,.79)
 for(let j=0;j<10;j++){
  const x=7.7+j*.468
  arbusto(x,-83.22,.59,.831,.64+rnd()*.17,0x749253,true)
  circle(x,-83.22,.33)
 }
 for(let a of [inicio,inicio+1.12])caja(0x283032,fx-.05,1.396,a,.063,2.17,.064)
 for(let a of [.37,2.438])caja(0x343637,fx-.056,a,inicio+.56,.068,.064,1.14)
 for(let i=1;i<9;i++)caja(0x434546,fx-.05,1.412,inicio+i*.124,.024,2.05,.021)
 caja(0x6c6c64,fx-.102,1.39,inicio+.98,.054,.058,.19)
 caja(0xc4ae54,fx-.013,1.558,-78.62,.043,.728,.843)
 caja(0xdfdbbb,fx-.043,1.568,-78.62,.031,.553,.687)
 for(let i=0;i<3;i++)caja(0xafa17a,fx-.066,1.712-i*.14,-78.62,.019,.028,.54)
 // Retorno corto de la malla y el muro ciego de la medianera.
 b.box('cement',grisMuro,14.01,1.946,fin,3.46,3.26,.215)
 b.box('cement',grisMuro,15.41,1.945,-62.898,.539,3.262,6.34)
 caja(0x89867b,15.41,3.584,-62.898,.64,.083,6.39)
 for(let z=fin+.24;z< -59.7;z+=.454)circle(15.24,z,.133)
 for(let x=fx;x<15.38;x+=.47)circle(x,fin,.149)

 for(let i=0;i<=8;i++){
  const z=inicio+(fin-inicio)*i/8
  tubo(0x333639,[fx,.34,z],[fx,2.55,z],.035)
  tubo(0x333639,[fx,2.55,z],[fx+.146,2.95,z],.032)
  circle(fx,z,.134)
  if(i<8)for(let j=1;j<5;j++)circle(fx,z+j*.495,.14)
 }
 for(let y of [.36,2.45,2.86])caja(0x434641,fx+(y>2.6?.111:0),y,(inicio+fin)*.5,.03,.027,fin-inicio)
 for(let k of [-1,1])for(let z=inicio-2.2;z<fin;z+=.149){
  const a=Math.max(inicio,z),d=Math.min(fin,z+2.1)
  if(d<=a)continue
  const m=.36+(k===1?a-z:2.1-a+z),n=m+k*(d-a)
  b.face('solid',[[fx,m,a],[fx,n,d],[fx,n+.011,d],[fx,m+.011,a]],0x474945)
 }
 // Frente del lote. El mapa desgastado continúa a través de las juntas,
 // evitando que se repita el patrón de baldosas de la cuadra vecina.
 const y=.343,paso=2.723
 pad('old',cementoRoto,7.98,-72.64,8.74,20.01,y,4.87)
 for(let j=0;j<8;j++){
  const z=-82.33+j*paso,d=Math.min(paso,-62.65-z)
  pad('solid',0x534f46,7.95,z,8.52,.042,y+.009)
  for(let i=0;i<4;i++){
   const x=4.68+i*2.16
   pad('solid',0x54534a,x+1.07,z+d/2,.033,d,y+.008)
   if((i+j)%3===0&&d>1){
    const a=[x-1.07,y+.019,z+.567],m=[x-.39,y+.019,z+.428],n=[x+.21,y+.019,z+.019]
    tubo(0x4d4a42,a,m,.009,.019,4)
    tubo(0x4d4a42,m,n,.019,.009,4)
    pad('old',polvo,x-.55,z+.72,.67,.47,y+.005,.73,.21)
   }
   if(j%2)pad('solid',0xb1975a,x,z+.063,1.16,.028,y+.012)
   if((i+j)%2)pad('grass',0xc1ce91,x+1.07,z+d*.53,.071,d*.77,y+.013,.69)
  }
  for(let k=0;k<3;k++)pad('grass',0xc6d494,4.83+k*2.48+rnd()*.93,z,.67+rnd()*1.56,.075+rnd()*.091,y+.015,.83)
  if(j<1||j>5)continue
  tubo(0xe5b93d,[6.97,.34,z],[6.97,1.13,z],.033,.028)
  caja(0x59503b,6.97,1.13,z,.059,.023,.061)
  circle(6.97,z,.055)
  if(j<5){
   const curva=t=>[6.97,1.051-(.94+.09*(j%2))*t*(1-t),z+paso*t]
   for(let k=0;k<12;k++)tubo(k%2?0x4d4c46:0x69675d,curva(k/12),curva((k+1)/12),.013,.013,4)
   for(let k=1;k<5;k++)circle(6.97,z+paso*k/5,.035)
  }
 }
 // Huella del predio demolido. Parches de losa, cascajo y maleza baja.
 pad('old',0xb5b6a6,29.03,-72.68,33.41,19.86,.341,6.21)
 pad('cement',losa,30.26,-66.34,29.27,2.83,.349,5.46)
 pad('cement',grisMuro,27.63,-75.3,13.91,2.23,.35,4.76)
 for(let k=0;k<82;k++){
  const x=12.94+rnd()*29.36,z=-81.59+rnd()*17.27,y=.355+.019*rnd()
  const r=.16+rnd()*.89,a=rnd()*3
  pad(k%4?'cement':'grass',k%4?(k%2?losa:grisMuro):0x78875f,x,z,1.86*r,.86*r,y,1.9,a)
  if(k%2===0){
   const m=[x+.09,y+.009,z]
   tubo(0x666459,[x-r,y+.008,z-.16],m,.017,.027,4)
   tubo(0x666459,m,[x+.43*r,y+.008,z+r*.33],.027,.011,4)
  }
  if(k<45){
   arbusto(x,z,r*.47,y,.11+rnd()*.216,0x97a16c)
   b.box('cement',losa,x+.22,.39,z-.12,.17+rnd()*.37,.09+rnd()*.086,.19+rnd()*.23,a)
  }
 }
 // Árboles en el lindero del fondo.
 for(const [x,z,r] of [[39,-72.41,3.81],[42,-78.54,2.08],[34,-69.21,1.53]]){
  b.rod('trunk',0x857b6a,[x,.33,z],[x,r*1.36,z],r*.064,r*.032)
  arbusto(x,z,r,r*.65,1.35*r,0x70935f,true)
  arbusto(x,z,r*.82,r*1.51,.83*r,0x8b9f6e,true)
 }
 // Casaloma. Cerramiento sobre piedra y jardín dejando libre la puerta.
 const piedra=[new Color(1.41,.91,.467),new Color(1.34,.815,.399),new Color(1.52,.98,.577),new Color(1.17,.77,.418)]
 pad('grass',0xa5b974,-9.03,-90.71,2.89,15.38,.397,2.4)
 for(let j=0;j<29;j++){
  const z=-98.22+j*.53
  arbusto(-8.46,z,.61,.39,.91+rnd()*.33,0x96b260)
  if(j%2===0)arbusto(-9.16,z,.83,.39,1.27+rnd()*.56,0x7a965f)
 }
 for(let j=0;j<19;j++)for(let k=0;k<2;k++)
  b.box('cement',piedra[(j*3+k)%4],-7.52,.474+k*.283,-98.24+j*.814,.27,.272,.803)
 caja(0xb49167,-7.52,.913,-90.91,.32,.058,15.54)
 // Barrotes con dos cantos iluminados y sin tapas ocultas en la piedra.
 for(let z=-102.52;z< -83.05;z+=.16){
  const p=z< -98.66?.35:.927,q=3.172
  const puntos=[[-7.525,z+.024],[-7.47,z+.026],[-7.47,z-.026],[-7.525,z-.024],[-7.525,z+.024]]
  for(let j=0;j<4;j++){
   const [a,bz]=puntos[j],[d,dz]=puntos[j+1]
   b.face('solid',[[a,p,bz],[d,p,dz],[d,q,dz],[a,q,bz]],j%2?0xdadbd7:0xbdbfbd)
  }
  b.face('solid',puntos.slice(0,4).map(([x,z])=>[x,q,z]),0xe2e2dc)
 }
 for(let y of [1.021,3.051])caja(0xc3c6c4,-7.51,y,-92.86,.092,.075,19.56)
 for(let z=-102.62;z< -82.9;z+=1.95)caja(0xbec0bb,-7.52,1.749,z,.133,2.835,.082)
 const placa=-87.372
 caja(0x202023,-7.49,3.395,placa,.225,.807,3.521)
 grafica(sign('CASALOMA HOTEL','#242431','#ebe9e6',-7.361,3.395,placa,3.439,.761,-Math.PI/2),null,(g,w,t)=>{
  // Edificio de aristas malva en la misma lámina que las letras.
  for(let i=0;i<3;i++){
   g.lineWidth=6;g.strokeStyle=['#934478','#c4629c','#dc78ae'][i]
   g.beginPath();g.moveTo(11+i*11,78-i*9);g.lineTo(11+i*11,39-i*9)
   g.lineTo(42+i*11,20-i*5);g.lineTo(73+i*11,39-i*5);g.lineTo(73+i*11,79-i*4);g.stroke()
  }
  t('C A S A L O M A',w*.605,39,52,'#fffaf1',w*.739,'normal')
  t('H  O  T  E  L',w*.61,79,22,'#eddbdd',w*.521,'normal')
 })
 for(let z=-102.56;z< -83;z+=.59)circle(-7.5,z,.21)
 // Ladrillo de la jardinera y murete del paso junto al segundo portón.
 const muro=(x,z,w,d,h)=>{
  b.box('clay',rosado,x,.3+h/2,z,w,h,d)
  caja(0xac7861,x,.305+h,z,w+.03,.065,d+.03)
 }
 for(let k=0;k<2;k++)muro(-6.855,-75.35+k*1.65,.12,1.65,.47)
 for(let j=0;j<6;j++)arbusto(-7.39,-75.69+j*.454,.58,.768,.438+rnd()*.145,limon)
 // Seto bajo al frente y a la derecha. Detrás se ven tres puntas
 // escalonadas de follaje oscuro con la base protegida por el seto.
 for(let j=0;j<8;j++)ramas(-7.183,-75.777+.367*j,.804,.418,.462+.04*Math.sin(j),j%2?limon:brote,.558,7,'oak')
 for(let j=0;j<6;j++)ramas(-7.47-.34*j,-75.804,.803,.406,.569,limon,.573,6,'oak')
 for(const [x,z,h,r] of [[-8.358,-74.812,1.937,.717],[-8.835,-75.45,1.454,.472],[-8.652,-74.213,1.515,.55]]){
  b.rod('trunk',0x6b5949,[x,.799,z],[x,.79+h*.935,z],.056,.027,6)
  for(let j=0;j<5;j++){
   const t=j/5,y=.876+t*h*.993,R=r*(1-.817*t)
   ramas(x,z,y,R,h*.334,j%2?0x8b9a72:0x899f79,.587,8)
  }
 }
 for(let j=0;j<4;j++)ramas(-8.15-.331*j,-73.293,.791,.425,.556,limon,.603,8,'oak')
 caja(0xe1e2db,-6.767,.622,-73.959,.035,.171,.511)
 for(let z of [-76.19,-69.23])muro(-8.38,z,3.06,.132,.5)
 pad('pavers',0xa9816a,-8.44,-70.16,3.21,1.73,.349,1.68)
 // Baldosa rojiza con dos tapas de servicio y remates de ladrillo junto al acceso.
 for(let z=-81.62;z< -63.16;z+=.247){
  for(let x=-6.64;x< -4.84;x+=.592){
   if(x> -5.95&&Math.abs(z+75.23)<.64)continue
   pad('paving',[0xc89787,0xc69d8e,0xb28075,0xc5a39a][Math.abs(Math.floor(3*x+7*z))%4],x,z,.581,.236,.342,1.48)
  }
 }
 pad('paving',0xb98e7f,-8.57,-72.504,2.947,2.057,.357,1.49)
 for(let Z of [-76.87,-75.944]){
  caja(0x82685c,-6.02,.348,Z,.714,.026,.74)
  caja(0x989087,-6.02,.363,Z,.636,.021,.663)
 }
 // La rampa lleva al zaguán sin atravesar el antejardín y llega hasta el umbral elevado.
 const rZ=(u,v)=>[-6.83-2.983*u,.363+.26*u,-72.831+v*2.169]
 b.face('paving',[rZ(0,0),rZ(1,0),rZ(1,1),rZ(0,1)],0xbf9781,[0,0,1.1,0,1.1,1,0,1])
 for(let j=0;j<10;j++)tubo(0x996f5b,rZ(j*.098,0),rZ(j*.098,1),.012,.012,4)
 for(let z of [-72.893,-70.595]){
  const p=(t,q)=>[-6.83-t*2.983,.515+t*.412,z+q]
  for(let k of [-1,1]){
   const A=p(0,.061*k),B=p(1,.061*k)
   const lado=[A,B,[B[0],.329,B[2]],[A[0],.329,A[2]]]
   b.face('clay',k===1?lado:lado.reverse(),0xdbac8b,k===1?[0,.13,2,.404,2,0,0,0]:[0,0,2,0,2,.404,0,.13])
  }
  caja(0x995f46,-6.83,.418,z,.035,.189,.124)
  tubo(0x935d44,p(0,0),p(1,0),.075,.075,6)
 }
 // Zócalo de los vidrios y terreno de ingreso, retraído entre dos muretes.
 caja(0x655342,-9.45,.589,-69.888,.491,.408,1.227)
 for(let k=0;k<5;k++)arbusto(-9.405,-70.28+k*.191,.27,.729,.311+.062*Math.sin(k),limon)
 muro(-8.635,-69.894,1.16,1.022,.41)
 caja(0x443d31,-8.638,.745,-69.898,1.021,.023,.935)
 for(let j=0;j<4;j++)ramas(-8.235-.321*j,-69.927,.731,.357,.536,brote,.639,8,'oak')
 for(let j=0;j<3;j++)circle(-8.361-.49*j,-69.889,.355)
 // Cerramiento bajo junto al portón sur. Se conserva el paso libre de la acera.
 const rejaX=-10.103,rejaA=-62.578,rejaD=6.971,centroReja=rejaA+rejaD/2
 muro(rejaX,centroReja,.263,rejaD,.637)
 pad('grass',0xb2ba8f,-12.181,centroReja,3.964,rejaD,.346,2.63)
 for(let j=0;j<=38;j++){
  const z=rejaA+j*rejaD/38
  if(j%19===0)caja(0xd2d2cc,rejaX,1.565,z,.109,1.25,.107)
  else caja(0xe1e1dc,rejaX,1.556,z,.054,1.214,.049)
  if(j%4===0){
   ramas(-11.05,z+.187,.355,.664,1.031,0xb6c177,.756,8,'oak')
   ramas(-12.004,z+.296,.376,.738,1.679,0x8aa36c,.688,6)
  }
 }
 for(let y of [1.049,2.046])caja(0xc6c8c3,rejaX,y,centroReja,.084,.069,rejaD)
 for(let z=rejaA;z<rejaA+rejaD+.06;z+=.43)circle(rejaX,z,.228)
 // Poste de acometida y armario metálico junto a la reja del hotel.
 tubo(0x8c8981,[-4.48,.321,-82.38],[-4.48,8.826,-82.38],.157,.106,8)
 circle(-4.48,-82.38,.158)
 for(let y of [1.01,2.88,5.61])tubo(0xc88256,[-4.48,y,-82.38],[-4.48,y+.088,-82.38],.169,.163,8)
 caja(0x76736e,-4.643,2.75,-82.26,.231,.813,.268)
 for(let z of [-82.63,-82.18])tubo(0x555961,[-4.56,.324,z],[-4.56,6.82,z],.037)
 const px=-4.639,pz=-82.937
 tubo(0x827f78,[px,.299,pz],[px,10.287,pz],.166,.098,8)
 circle(px,pz,.164)
 for(const y of [.921,2.638,4.77,6.637]){
  const r=.178-y*.006
  tubo(0xc17743,[px,y,pz],[px,y+.085,pz],r,r,8)
 }
 // Abrazaderas, herrajes de acometida y dos reservas de cable enrollado.
 for(let y of [5.418,6.372,7.764]){
  caja(0x45484a,-4.405,y,-82.663,.144,.114,.996)
  caja(0x767874,-4.532,y,-82.829,.388,.077,.065)
  for(const z of [-82.327,-82.95])caja(0x646669,-4.366,y+.096,z,.107,.149,.123)
 }
 for(const [z,y,r] of [[-82.346,5.836,.317],[-82.912,5.471,.236]]){
  const p=i=>[-4.301,y+r*Math.sin(i*Math.PI/8),z+r*Math.cos(i*Math.PI/8)]
  for(let j=0;j<16;j++)tubo(0x272c2c,p(j),p(j+1),.023,.023,4)
  tubo(0x2f3436,p(4),[-4.319,6.45,z],.015,.015,4)
 }
 for(let j=0;j<2;j++){
  const p=t=>[-4.357+.097*t,6.46+.101*j+(-.4+.149*j)*t-.462*t*(1-t),-82.94-2.57*t]
  for(let k=0;k<4;k++)tubo(0x2e3132,p(k/4),p((k+1)/4),.017,.017,4)
 }
 const alcorque=(x,z,w,d)=>{
  pad('old',0x70563e,x,z,w,d,.341,1.2)
  for(let i of [-1,1]){
   caja(0x88847a,x+i*w/2,.35,z,.074,.05,d+.074)
   caja(0x88847a,x,.35,z+i*d/2,w,.05,.074)
  }
  for(let k=0;k<7;k++){
   const a=k*2.4,c=Math.cos(a),s=Math.sin(a)
   b.rod('trunk',0xa8957a,[x,.52,z],[x+c*.43,.34,z+s*.47],.078,.014,5)
   arbusto(x+c*.43,z+s*.515,.159,.342,.103+rnd()*.111,0x849757)
  }
 }
 alcorque(-4.45,-75.23,1.14,1.12)
 alcorque(-5,-92.8,1.36,1.47)
 // Los cortes en el andén base coinciden con filas completas de sardinel de 2,4 m.
 // Los dos extremos conservan la cota alta y la depresión sólo ocupa el acceso.
 const borde=(k,z)=>streetX(1,z)+k*3.519
 const corte=k=>k>0?4.93:-5.16
 const banda=(k,a,d,p,q)=>{
  // Paño con caída lineal, de 13 cm a ras de vía, con transición en los costados.
  const u=borde(k,a),v=borde(k,d),x=corte(k)
  const cara=(m,c,A,B,C,D,uv)=>b.face(m,k>0?[A,B,C,D]:[D,C,B,A],c,uv)
  cara('paving',peatonal,[v+k*.22,q,d],[x,.325,d],[x,.325,a],[u+k*.22,p,a],[0,0,.49,0,.49,(d-a)/2.6,0,(d-a)/2.6])
  cara('solid',0xb3aa9d,[v,q,d],[v+k*.22,q,d],[u+k*.22,p,a],[u,p,a])
  cara('solid',0x867d71,[v,.14,d],[v,q,d],[u,p,a],[u,.14,a])
 }
 for(const [k,inicio,fin,a,d,fondo] of vados){
  banda(k,inicio,a-.57,.325,.325)
  banda(k,a-.57,a,.325,.191)
  banda(k,a,d,.191,.191)
  banda(k,d,d+.57,.191,.325)
  banda(k,d+.57,fin,.325,.325)
  let x=corte(k),w=fondo-Math.abs(x),centro=(x+k*fondo)/2,z=(a+d)/2
  pad('paving',k<0?losa:peatonal,centro,z,w,d-a,.334,3.82)
  for(let j of [a,d])pad('old',0x756f65,centro,j,w,.021,.337,1.56)
  for(let j=a+.8;j<d;j+=.8){
   const y=borde(k,j)
   tubo(0x969292,[y+k*.223,.195,j],[x,.326,j],.009,.009,4)
  }
  // Las estrías del vado giran en el centro y continúan sobre el sardinel rebajado.
  if(k>0&&fondo<11){
   for(const lado of [-1,1])for(let U=.223;U<1.38;U+=.192){
    const pd=(u,q)=>{
     const r=(u-.22)/(x-borde(k,q)-.22)
     return [borde(k,q)+u,.2+r*.135,q]
    }
    const m=z+lado*.126,e=z+lado*Math.min((d-a)*.476,(U-.205)/.344)
    if(Math.abs(e-m)>.07)tubo(0x575654,pd(U,m),pd(U-.324*Math.abs(e-m),e),.014,.014,4)
   }
   for(let u=0;u<5;u++){
    const y=.339
    tubo(0x646562,[4.986+u*.231,y,z],[4.946+u*.231,y,z-1.18],.011,.011,4)
   }
  }
  if(inicio===-155){
   pad('paving',0xc2cfdf,7.735,-148.18,4.19,8.77,.351,2.31)
   for(let k=.11;k<8.71;k+=.131)pad('solid',0x777670,7.73,-152.56+k,4.17,.016,.357)
   continue
  }
  const dren=x+k*.27
  const rejilla=k>0?6.23:dren
  pad('solid',0x323737,rejilla,z,.192,d-a,.345)
  for(let j=a+.03;j<d;j+=.085)pad('solid',0x72736f,rejilla,j,.182,.037,.35)
  if(k>0){
   // Rampa en pendiente detrás de la franja peatonal horizontal. Las ranuras
   // en espiga y los bordes siguen su plano, sin introducir otra textura.
   const inicio=rejilla+.095,crowe=fondo<11
   const altura=X=>.347+(crowe?.048:.007)*(X-inicio)
   const pt=(X,Z,h=0)=>[X,altura(X)+h,Z]
   b.face('paving',[pt(inicio,d),pt(fondo,d),pt(fondo,a),pt(inicio,a)],crowe?concreto:losa,[0,0,(fondo-inicio)/7,0,(fondo-inicio)/7,(d-a)/7,0,(d-a)/7])
   for(let lado of [-1,1]){
    const Z=lado<0?a:d
    const borde=[pt(inicio,Z),[inicio,.32,Z],[fondo,.32,Z],pt(fondo,Z)]
    b.face('solid',lado>0?borde:borde.reverse(),0xa7a7a0)
    const j=Z-lado*.13
    b.face('paint',[pt(inicio,j+.039,.006),pt(fondo,j+.039,.006),pt(fondo,j-.039,.006),pt(inicio,j-.039,.006)],0xf3f2e8)
    // Cada carril de Seki lleva su propia espiga. El eje de giro queda
    // entre las huellas de las ruedas y no atraviesa la isleta central.
    const largo=(d-a)*(crowe?.433:.216),caida=(crowe?.22:.388)*largo
    const centros=crowe?[z]:[z-.25*(d-a),z+.25*(d-a)]
    for(let X=inicio+caida+.061;X<fondo-.07;X+=crowe?.262:.224){
     for(const centro of centros){
      const zz=centro+lado*largo
      const ranura=[pt(X,centro,.009),pt(X+.039,centro,.009),pt(X+.039-caida,zz,.009),pt(X-caida,zz,.009)]
      b.face('solid',lado>0?ranura.reverse():ranura,0x595b59)
     }
    }
   }
  }else for(let j of [a+.14,d-.14])pad('pavers',0xd7b9a8,centro,j,w-.37,.23,.346,1.32)
 }
 // La loseta ya contiene las juntas y su relieve. Se mantienen las estrías sólo en los vados.
 const andenes=[[-8.045,-3.795,-161.55,-120.05],[3.785,10.215,-163.77,-125.75],[-10.135,-3.665,-120.05,-53.95],[3.7,12.6,-125.75,-82.81]]
 for(const [x1,x2,a,d] of andenes){
  const k=x1<0?-1:1
  const bloque=(l,r,inicio,fin)=>{
   pad('paving',k>0?peatonal:0xcadbed,(l+r)/2,(inicio+fin)/2,r-l,fin-inicio,.325,3.82)
  }
  let inicio=a
  for(const [lado,p,q] of vados)if(k===lado&&p>=a&&q<=d){
   bloque(x1,x2,inicio,p)
   bloque(k<0?x1:corte(k),k<0?corte(k):x2,p,q)
   inicio=q
  }
  bloque(x1,x2,inicio,d)
 }
}
