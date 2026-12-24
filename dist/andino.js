import {letrero} from './letrasTrazo.js'
import {altura} from './relieve.js'
import {reflejar} from './metal.js'

// Coordenadas de la escalinata. El eje s crece hacia la carrera 12 y d hacia
// la esquina. Geometría, apoyo del caminante y colisiones comparten las cotas.
const X=430.6,Z=1090.65,U=-.496,V=-Math.sqrt(1-U*U)
const descanso=9.30,pie=14,ancho=7.93,peldanos=12,huella=(pie-descanso)/peldanos
const jardineras=[[.95,11.51,2.42,1.53],[7.52,12.56,2.30,2.42],[-7.52,11.79,2.46,2.42]]
const nivelPuerta=()=>altura(X,Z)+1.51
function baseEscalera(s){
 return altura(X+U*s+V*pie,Z+V*s-U*pie)+.304
}
function nivelPaso(s,d){
 const piso=nivelPuerta()-.026*Math.max(0,Math.min(d,descanso))
 return d<=descanso?piso:piso+(baseEscalera(s)-piso)*(d-descanso)/(pie-descanso)
}
export function apoyoAndino(x,z){
 if(z<1031){
  const h=apoyoNorte(x,z)
  if(h>0)return h
 }
 // Las gradas de las dos galerías laterales se resuelven como rampas
 // continuas para la cámara. Las huellas visibles son piezas separadas.
 if(x>410&&x<449&&z>1015&&z<1052){
  const s=(x-427.8)*.273+(z-1057.7)*(-.962),d=-(x-427.8)*.962-(z-1057.7)*.273
  if(s>17.5&&s<30.5&&d>=0&&d<5.35)return Math.min(.58,(5.35-d)*.221)
 }
 if(x>505&&x<555&&z>1035&&z<1074){
  const s=-(x-548.7)*.788+(z-1039)*.615,d=(x-548.7)*.615+(z-1039)*.788
  if(d>1.62&&d<13.02&&s>3.42&&s<8.45)return Math.min(.51,(s-3.42)*.253,(8.45-s)*.276)
  if(s>14.7&&s<28.1&&d>0&&d<3.46)return Math.min(.56,Math.max(0,(3.46-d)*.268-.04))
 }
 const s=(x-X)*U+(z-Z)*V,d=(x-X)*V-(z-Z)*U
 if(Math.abs(s)>10.7||d< -3.6||d>(Math.abs(s)<=ancho?pie+huella*.5:descanso))return 0
 // La cámara sigue el plano de paso continuo. Al final se funde con el
 // andén para no heredar la discontinuidad de las contrahuellas.
 const fase=Math.max(descanso,d-huella*.5)
 const alto=nivelPaso(s,d<=descanso?d:fase)-altura(x,z)-.29
 return Math.max(0,alto)
}
export function obstaculosAndino(agregar,ring){
 const a=Math.atan2(V,U)
 const muro=(s,d,w,l)=>agregar(X+U*s+V*d,Z+V*s-U*d,w,l,a)
 muro(0,-.24,6.93,.14)
 for(const k of [-1,1]){
  muro(k*4.02,-1.23,1.14,4.36)
  muro(k*7.61,-3.52,6.17,.16)
  muro(k*10.61,2.8,.18,12.88)
  muro(k*9.87,5.08,1.60,8.18)
  muro(k*9.31,9.21,2.79,.18)
  muro(k*(ancho-.027),11.65,.06,4.7)
 }
 muro(5.48,11.52,.08,5.22)
 for(const j of jardineras)muro(...j)
 const lateral=(i,s,d,w,l)=>{
  const [x,z]=ring[i],[x1,z1]=ring[i+1],t=Math.atan2(z1-z,x1-x),u=Math.cos(t),v=Math.sin(t)
  agregar(x+u*s+v*d,z+v*s-u*d,w,l,t)
 }
 lateral(14,9.65,4.9,19.2,1.3)
 for(const pos of [15.5,32.8,39.7])lateral(30,pos,4.09,pos===15.5?3.9:4.48,.96)
 for(const pos of columnasCine)lateral(30,pos,2.51,.7,.7)
 lateral(30,31.7,.95,3.4,1.95);lateral(30,5.1,.85,1.5,1.7);lateral(30,2,1.5,4.7,3);lateral(30,48.6,2.9,5.4,.96)
 lateral(15,11.27,17.66,.41,.37)
 for(const s of [9.7,29.6,36.5])lateral(15,s,2.47,.17,.17)
 for(const d of [3.2,6.35,10.8])lateral(15,4.62,d,2.29,.071)
 for(const s of [17.7,30.26])lateral(30,s,3.55,.064,2.76)
 lateral(21,8.9,2.67,17.5,1.26)
 lateral(29,12.25,1.6,22.1,3.2)
 for(const s of [11.8,20.2])lateral(0,s,1.55,1.2,3.1)
 obstaculosNorte(agregar)
 for(const [i,k,w] of escaparates){
  const l=Math.hypot(ring[i][0]-ring[i+1][0],ring[i][1]-ring[i+1][1])
  lateral(i,l*k,.52,w,1.08)
 }
}
const escaparates=[[21,.76,6.84,0],[21,.34,6.97,1],[29,.57,7.4,2]]
// Centro comercial en la 82. El zócalo sigue los desniveles de la manzana.
// La entrada diagonal tiene un sistema local distinto de las dos alas.
const rojo=0xc4ae9f,antracita=0x2f3034,caliza=0xd0c9b7
function insignia(T,mats){
 if(mats.oroAndino)return
 const c=document.createElement('canvas');c.width=c.height=512
 const g=c.getContext('2d'),oro=g.createLinearGradient(0,40,240,385)
 oro.addColorStop(0,'#ffeab6');oro.addColorStop(.34,'#cf9839');oro.addColorStop(.62,'#ffe59c');oro.addColorStop(1,'#d09845')
 g.fillStyle=oro;g.shadowBlur=6;g.shadowOffsetY=6;g.shadowOffsetX=-3;g.shadowColor='#171718'
 g.beginPath();g.moveTo(272,65);g.bezierCurveTo(300,76,341,271,419,294)
 g.lineTo(380,299);g.bezierCurveTo(324,300,298,188,270,133)
 g.bezierCurveTo(222,273,175,322,111,291);g.bezierCurveTo(44,254,143,157,261,205)
 g.lineTo(281,229);g.bezierCurveTo(174,189,82,253,148,267)
 g.bezierCurveTo(227,279,253,118,272,65);g.fill()
 g.textAlign='center';g.font='65px Georgia';letrero(g,'ANDINO',255,382,372)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 mats.oroAndino=new T.MeshPhongMaterial({map,emissiveMap:map,emissive:0x8e6935,alphaTest:.4,specular:0xfbdc8a,shininess:32})
}
// Directorio dibujado en una única textura local. La valla editorial
// cambia con las campañas del centro, aquí lleva una composición original.
function comercio82(T,mats){
 if(mats.vitrinas82)return
 const c=document.createElement('canvas');c.width=512;c.height=800
 const g=c.getContext('2d')
 g.textAlign='center';g.textBaseline='middle'
 g.fillStyle='#e8e2d6';g.fillRect(0,0,512,64)
 g.fillStyle='#24242a';g.font='bold 39px Georgia';letrero(g,'COACH',256,32)
 g.fillStyle='#40443c';g.fillRect(0,64,512,64)
 g.fillStyle='#fffbe9';g.font='34px Georgia';letrero(g,'L O N G C H A M P',256,96)
 g.fillStyle='#272523';g.fillRect(0,128,512,64)
 g.fillStyle='#f2efe8';g.font='bold 37px Arial';letrero(g,'ARTURO CALLE',256,160,453)
 g.fillStyle='#f6f1db';g.font='bold 33px Arial';letrero(g,"McDonald’s",273,224)
 g.strokeStyle='#f5b529';g.lineWidth=6
 for(const x of [143,158]){
  g.beginPath();g.moveTo(x-7.5,237);g.bezierCurveTo(x-7.5,198,x+7.5,198,x+7.5,237);g.stroke()
 }
 g.fillStyle='#262522';g.font='bold 31px Arial';letrero(g,'82 - 71',255,783,112)
 g.shadowBlur=3;g.shadowColor='#0b0e35';g.shadowOffsetY=5
 g.strokeStyle='#202e70';g.lineWidth=22
 for(let i=0;i<2;i++){
  g.beginPath();g.arc(205+102*i,327,53,i?0:.1*Math.PI,i?2*Math.PI:1.86*Math.PI);g.stroke()
 }
 g.fillStyle='#212863';g.font='bold 43px Arial';letrero(g,'CINE COLOMBIA',256,418)
 g.shadowBlur=0;g.shadowOffsetY=0
 const fondo=g.createLinearGradient(0,472,511,750)
 fondo.addColorStop(0,'#f3dddb');fondo.addColorStop(.54,'#bac0dc');fondo.addColorStop(1,'#eed7b8')
 g.fillStyle=fondo;g.fillRect(0,452,512,316)
 g.fillStyle='#393345';g.font='36px Georgia';letrero(g,'KÉRASTASE',151,525,246)
 g.font='16px Arial';letrero(g,'P A R I S',151,554)
 g.font='21px Georgia';letrero(g,'ELIXIR ULTIME',151,644)
 for(let k=0;k<3;k++){
  const x=305+k*69,y=563+Math.cos(k*3)*43
  const brillo=g.createLinearGradient(x,0,x+56,0)
  brillo.addColorStop(0,'#7c441d');brillo.addColorStop(.45,'#ffce6e');brillo.addColorStop(1,'#b9712e')
  g.fillStyle=brillo;g.fillRect(x,y,56,137);g.fillRect(x+9,y-30,38,29)
  g.fillStyle='#423138';letrero(g,'K',x+28,y+42)
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 mats.vitrinas82=new T.MeshPhongMaterial({map,emissiveMap:map,emissive:0x65635d,alphaTest:.41})
 const vidrio=new T.MeshPhongMaterial({vertexColors:true,envMap:mats.env,reflectivity:.72,
  transparent:true,opacity:.32,depthWrite:false,specular:0x404348,shininess:65})
 vidrio.onBeforeCompile=shader=>{
  // El paño de la insignia está laminado sobre un respaldo casi negro.
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
   'if(vColor.r<.016)outgoingLight*=.26;\n#include <opaque_fragment>')
 }
 mats.cristal82=reflejar(vidrio,mats.sonda)
}
export function andino(T,mats,b,id,ring,nivel,diferir=false){
 const pasos=fasesAndino(T,mats,b,id,ring,nivel)
 if(diferir)return pasos
 for(const _ of pasos){}
}
function* fasesAndino(T,mats,b,id,ring,nivel){
 const oficina=id===1021602355,det=nivel===2,H=oficina?34.8:16.34
 if(!oficina&&nivel){avisosAndino(T,mats);insignia(T,mats);comercio82(T,mats)}
 const techo=oficina?0xa7a59e:0x8f8d87
 if(!oficina){
  // El ladrillo del centro comercial es largo y delgado, de 8 cm por hilada.
  const base=b
  b={face(m,p,c,uv,n){base.face(m,p,c,m==='clay'&&uv?uv.map((k,i)=>k*(i&1?2:1.45)):uv,n)}}
 }
 for(const [i,j,k] of T.ShapeUtils.triangulateShape(ring.map(r=>new T.Vector2(...r)),[])){
  b.face('solid',[k,j,i].map(t=>[ring[t][0],H,ring[t][1]]),techo)
 }
 const ejes=ejesComercio(b)
 // Invertir la corrección de ciudad.js en las piezas que han de encajar en
 // una cota exacta. Altura de la boca, rellano y peldaños quedan vinculados al
 // MDT, en vez de acumular también la pendiente media del predio de 130 m.
 const cotas=ring.map(q=>altura(q[0],q[1]))
 const min=Math.min(...cotas),max=Math.max(...cotas),centro=(min+max)*.5
 const planta=Math.max(3.4,Math.min(4*2.9,max-min+1.4)),entrada=nivelPuerta()
 function vertical(x,y,z){
  const base=altura(x,z)
  if(y<=base+.16)return y-base
  if(y>=centro+planta+.16)return y-centro
  return .16+(y-base-.16)*planta/(planta+centro-base)
 }
 const nivelado=(x,y,z)=>vertical(x,y+centro,z)
 function local(x,y,z){
  if(y<=.16||y>=4.89)return y
  const t=Math.max(0,(4.89-y)/(4.89-1.65))
  return vertical(x,y+centro+t*(entrada-centro-1.65),z)
 }
 // Cajones de escaparate abiertos en el volumen del edificio. Las hojas
 // son transparentes y comparten la captura de reflejos de la calle.
 function boutique({pa,p,caja},s,w,k,emblema){
  const coach=k===0,verde=k===1,moda=k===2
  const metal=coach?0x726553:verde?0x424539:0x2a2929
  const banco=coach?0xd1bfad:verde?0xb58960:0x99958d
  const fondo=coach?0x89272a:verde?0x365744:0x645b55
  const lado=w/2, y=1.75
  pa('solid',fondo,s,y,w,2.58,-2.31)
  caja(banco,s,y-.08,-2.31,w,.087,2.29)
  caja(0x383533,s,4.115,-2.31,w,.052,2.46)
  for(const t of [-1,1]){
   caja(banco,s+t*(lado-.022),y,-2.31,.064,2.372,2.286)
   caja(metal,s+t*(lado-.076),y,-.021,.16,2.42,.248)
   caja(metal,s+t*.839,y,.025,.067,2.38,.156)
   pa('steel',0xb39e7d,s+t*.812,1.84,.019,2.19,.188)
   pa('warm',0xffffff,s+t*lado*.59,4.028,lado*.73,.05,-.29)
  }
  pa('cristal82',0x535751,s,y,w-.19,2.38,.067)
  pa('solid',metal,s,y,w,.065,.098)
  pa('steel',0xaea38e,s,y,.036,2.36,.093)
  caja(metal,s,4.13,.04,w,.69,.18)
  emblema(s,4.15,w-.09,.64,.233,64*k+2,64*k+62)
  // Basamento pétreo con canto de piedra, juntas y una ranura drenante.
  caja(0x514e4b,s,.086,0,w-.042,1.54,1.03)
  caja(0xb8ac98,s,1.609,-.012,w,.141,1.09)
  pa('solid',0x353333,s,1.536,w,.034,1.034)
  for(let j=1;j<6;j++)pa('solid',0x393838,s+w*(j/6-.5),.177,.013,1.352,1.037)
  // Los dos bolsos tienen siluetas distintas, con solapa y asa levantada.
  function bolso(x,h,d,c){
   const ancho=verde?.21:.175,alto=verde?.19:.23
   const pie=verde?.79:.96
   b.face('solid',[p(x-ancho*pie,h,d),p(x-ancho,h+alto,d),p(x+ancho,h+alto,d),p(x+ancho*pie,h,d)],c)
   pa('solid',verde?0x784330:0x452f2c,x,h+alto*.77,verde?.18:.326,.043,d+.004)
   pa('steel',0xe9b667,x,h+alto*.71,.041,.031,d+.009)
   for(let j=0;j<4;j++){
    const arco=(n,r)=>p(x+.092*r*Math.cos(n*Math.PI/4),h+alto+(verde?.16:.10)*r*Math.sin(n*Math.PI/4),d)
    b.face('solid',[arco(j,1),arco(j,.83),arco(j+1,.83),arco(j+1,1)],0x633722)
   }
  }
  function traje(x,h,d,c,vestido){
   // Maniquí y solapas de la sastrería, centrado en su tarima.
   const q=(u,v,o=0)=>p(x+u,h+v,d+o)
   const franja=(a,e,l,r,tono,z=0)=>b.face('solid',[q(-l,a,z),q(-r,e,z),q(r,e,z),q(l,a,z)],tono)
   for(const t of [-1,1]){
    caja(0x333030,x+t*.073,h,d-.105,.103,.705,.118)
    caja(c,x+t*.227,h+.66,d-.127,.073,.455,.128)
   }
   franja(vestido?.26:.56,.783,vestido?.303:.18,.144,c)
   franja(.783,1.164,.144,.263,c)
   franja(1.164,1.218,.263,.092,c)
   franja(.916,1.216,.003,.101,vestido?0x9e805c:0xd6cbba,.009)
   if(!vestido){
    for(const t of [-1,1]){
     const ala=[q(t*.086,1.214,.013),q(t*.158,1.143,.013),q(.014*t,.891,.013)]
     b.face('solid',t<0?ala.reverse():ala,0x47484b)
    }
    pa('solid',0x383237,x,1.02,.034,.175,d+.015)
   }
   caja(0xb2a690,x,h+1.211,d-.125,.082,.089,.109)
   franja(1.281,1.392,.058,.096,0xc1b9a7)
   franja(1.392,1.478,.096,.062,0xc9c3b7)
  }
  const colores=[0xe6bf83,0xb14d32,0x323933,0xe1cfbc,0x758866,0x80353c]
  for(const t of [-1,1]){
   const x=s+t*(lado+.81)*.5
   if(moda){
    pa('solid',0x928474,x,1.9,1.98,2.12,-1.96)
    caja(0x393739,x,1.757,-1.32,1.82,.20,1.01)
    traje(x-.35,1.958,-.81,0x262933,t===1)
    traje(x+.35,1.958,-.66,t===1?0x78604e:0xe5dcc9,t===-1)
    for(const q of [-.86,.86])pa('warm',0xffffff,x+q,2.04,.022,1.83,-1.81)
   }else{
    pa('solid',coach?0xe4d6be:0x52744e,x,1.91,1.87,2.07,-2.28)
    for(let j=0;j<3;j++){
     const y=2.16+j*.57
     caja(banco,x,y,-2.26,1.86,.06,.38)
     pa('warm',0xffffff,x,y-.025,1.83,.029,-1.905)
     for(let i=-1;i<=1;i++)bolso(x+.55*i,y+.061,-2.06,colores[(j*2+i+t+6)%6])
    }
    const h=t===1?.55:.75
    caja(verde?0x916044:0xe6ddd1,x,1.757,-1.29,1.55,h,.82)
    caja(banco,x,1.757+h,-1.31,1.61,.045,.86)
    for(const i of [-1,1])bolso(x+.34*i,1.802+h,-.69,colores[2+i+t])
    if(verde){
     caja(metal,x,3.67,-1.054,.023,.45,.03)
     caja(0xecc990,x,3.55,-1.17,.33,.147,.24)
     pa('warm',0xffffff,x,3.543,.281,.039,-.918)
    }
   }
  }
 }
 for(let i=0;i<ring.length;i++){
  if(nivel||!(i%12))yield
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],L=Math.hypot(X-x,Z-z),m=L/2
  // Compensar la nivelación de la cubierta en ambas bocas. Las gradas
  // siguen el andén inmediato, a distinta cota en cada lado de la manzana.
  const galeria=(a,y,h)=>y>3.8?y:y+(vertical(a,altura(a,h)+y,h)-y)*Math.min(1,(3.8-y)/2.4)
  const ajuste=oficina?null:i>=21&&i<=29?local:i===30||i===15?galeria:null
  const eje=ejes(x,z,(X-x)/L,(Z-z)/L,ajuste)
  const {pa,caja}=eje
  if(oficina?det:i<21||i>29){
   const datos={T,mats,b,eje,ring,i,L,m,det,nivel,H,rojo:oficina?0xd0ada0:rojo,antracita,caliza,oficina}
   if(oficina)yield* frenteEmpresarial(datos)
   else if(i===30)yield* cineAndino({...datos,nivelada:ejes(x,z,(X-x)/L,(Z-z)/L,nivelado)})
   else if(i===14||i===15)yield* pasajeAndino(datos)
   else yield* ladoAndino({...datos,eje:ejes(x,z,(X-x)/L,(Z-z)/L,nivelado)})
   continue
  }
  if(i===29)terrazaDoce(piezasAndino(b,ejes(x,z,(X-x)/L,(Z-z)/L,nivelado)),nivel,L)
  if(oficina){
   pa('clay',0xe6ad97,m,.14,L,H-.14,0,3.42)
   if(L<4.9)continue
   const n=Math.ceil(L/4.32),w=L/n
   if(!nivel){pa('glass',0x585657,m,3.6,L*.8,29,.06);continue}
   for(let j=0;j<n;j++){
    const s=w*(j+.5),pilar=i===5&&j>0&&j<n-1
    if(pilar)caja(0xbab4a8,j*w,.18,.015,.32,H-.2,.44)
    for(let k=0;k<10;k++){
     const y=.35+k*3.4
     pa('glass',0x454147,s,y+.37,w*(pilar?.89:.61),pilar?2.87:1.7,.04)
     if(det&&pilar)pa('solid',antracita,s,y+.37,.061,2.87,.074)
    }
   }
   continue
  }
  pa('solid',0x403c39,m,.13,L,1.62,0)
  const locales=det&&(i===21||i===29)?escaparates.filter(q=>q[0]===i).reverse():null
  if(locales){
   let a=0
   for(const [,fr,w] of locales){
    const inicio=L*fr-w*.5
    pa('glass',0x534e49,(a+inicio)/2,1.75,inicio-a,3.14,0)
    a=inicio+w
   }
   pa('glass',0x534e49,(a+L)/2,1.75,L-a,3.14,0)
  }else pa('glass',0x534e49,m,1.75,L,3.14,0)
  pa('clay',rojo,m,4.89,L,7.4,0,3.3)
  pa('glass',0x544e52,m,12.29,L,3.86,0)
  pa('solid',caliza,m,16.15,L,.19,0)
  if(!nivel){
   // Los cajones de concreto y la valla se leen desde varias cuadras.
   if(i===29||i===21)caja(caliza,m+(i===21?-2:2),7.06,.1,10.3,3.68,1.69)
   if(i===28)caja(0xd9d0d4,m,5.31,0,L*.94,6.37,.58)
   continue
  }
  caja(0x5b5150,m,4.82,0,L,.18,.39)
  caja(0xa9a48d,m,16.06,0,L,.28,.48)
  const emblema=(s,y,w,h,d,a,t)=>pa('vitrinas82',0xffffff,s,y,w,h,d,1,[.998,1-t/800,.998,1-a/800,.002,1-a/800,.002,1-t/800])
  if(det){
   // Las juntas de piedra del zócalo siguen los comercios y las dos entradas.
   if(i>=21&&i<=29){
    const n=Math.ceil(L/1.56)
    pa('solid',0x272728,m,1.599,L,.087,.009)
    pa('steel',0x8c7352,m,1.691,L,.046,.012)
    for(let j=1;j<n;j++)pa('solid',0x373635,j*L/n,.18,.016,1.412,.013)
   }
   if(locales)for(const [,fr,w,k] of locales){
    yield
    boutique(eje,L*fr,w,k,emblema)
   }
   if(i===29)for(const [s,w,k] of [[19.3,4.6,4],[6.4,4.6,5],[2.4,2.6,6]]){
    caja(0x232224,s,4.13,.04,w,.69,.18)
    avisoAndino(eje,k,s,4.22,k===4?4.3:w,.5,.235)
   }
  }
  if(i===23){
   emblema(m,6.05,L*.79,2.66,.082,258,448)
   emblema(m,12.68,L*.84,.64,.099,194,254)
  }
  if(i===28){
   caja(0x242329,m,5.24,.04,L*.97,6.53,.52)
   emblema(m,5.31,L*.94,6.37,.584,455,765)
  }
  if(L<4)continue
  const n=Math.ceil(L/1.92)
  for(let k=0;k<n;k++){
   const s=L*k/n
   pa('solid',antracita,s,12.26,.073,3.87,.047)
   if(locales?.some(([,fr,w])=>Math.abs(s-L*fr)<w*.5+.12))continue
   if(k%3===0){
    // Pilar adosado entre el antepecho y el dintel, sin tapas ocultas.
    pa('solid',0x353437,s,1.75,.24,3.12,.29)
    for(const j of [-1,1]){
     const a=s+j*.12,A=j<0?0:.29,B=j<0?.29:0
     b.face('solid',[eje.p(a,1.75,A),eje.p(a,4.87,A),eje.p(a,4.87,B),eje.p(a,1.75,B)],0x343437)
    }
   }
   if(det&&k%3!==0)pa('solid',antracita,s,1.73,.092,3.13,.05)
  }
  pa('solid',antracita,m,13.85,L,.09,.041)
  if(L>12){
   caja(rojo,m,4.98,0,L,1.41,.21,'clay')
   caja(rojo,m,10.65,0,L,1.64,.21,'clay')
   for(const s of [1.11,L-1.11])caja(rojo,s,6.39,0,2.22,4.26,.21,'clay')
   if(i===29||i===21){
    const w=Math.min(10.63,L*.46),s=m+(i===21?-2:2)
    caja(0x77736a,s,7.18,.01,w-.08,3.58,.62)
    for(const y of [7.06,10.09])caja(caliza,s,y,.46,w,.65,1.33)
    for(let j=-2.5;j<=2.5;j++)caja(caliza,s+j*(w-.34)/5,7.71,.51,.34,2.38,1.24)
   }
  }
 }
 yield
 if(oficina)return
 yield* volumenesAndino({T,b,ejes,nivelado,ring,nivel})
 yield* antejardinesAndino({T,b,ejes,nivelado,nivel})
 // Volumen técnico retranqueado y fachada de dos pisos de altura sobre la plaza.
 const {pa,caja,p}=ejes(X,Z,U,V,local)
 caja(0xb5b4ac,0,15.83,-26,26,3.02,18)
 caja(0xbab9b0,0,18.82,-22,21,.59,11)
 caja(rojo,0,5.1,-3.41,6.98,10.68,4.06,'clay')
 for(const s of [-4.02,4.02])caja(rojo,s,.155,-3.41,1.14,15.9,4.36,'clay')
 caja(0x19191d,0,5.87,.65,6.96,7.63,.18)
 pa(det?'cristal82':'solid',det?0x1b1919:0x19191d,0,6.05,6.79,7.28,.85)
 if(!nivel)return
 insignia(T,mats)
 for(const j of [-1,0,1]){
  pa('solid',0x343331,j*1.72,6.1,.037,7.26,.88)
  pa('solid',0x343331,0,9.68+j*1.81,6.8,.039,.88)
 }
 pa('oroAndino',0xffffff,0,6.3,6.83,6.82,.97,1,[.998,.002,.998,.998,.002,.998,.002,.002])
 yield
 caja(0x9f9a8d,0,5.01,.58,6.91,.78,.42)
 // Vestíbulo bajo el dintel. Receso de 1,94 m detrás de los paños.
 if(det){
  caja(0x242223,0,.12,-2.32,6.93,4.93,.18)
  pa('vitrinas82',0xffffff,0,5.20,1.42,.303,1.016,1,[.622,1-799/800,.622,1-769/800,.377,1-769/800,.377,1-799/800])
  for(const j of [-1,1]){
   caja(0x756451,j*2.57,1.66,-2.09,1.67,2.70,.193)
   caja(0xa18d6e,j*2.33,1.65,-1.89,.42,3.03,.706)
   for(let i=0;i<5;i++)pa('solid',0x504535,j*(2.85+i*.105),1.81,.027,2.45,-1.87)
   pa('warm',0xffffff,j*2.53,2.06,.038,2.19,-1.16)
   pa('warm',0xffffff,j*1.69,2.08,.057,2.35,-2.02)
   caja(0xa7987a,j*1.42,1.65,-1.95,.078,2.46,.12)
   pa('solid',0x76746a,j*3.997,1.58,1.04,.18,.955)
   for(const y of [6,13.46,15.71])caja(0x9c6a54,j*4.02,y,.949,1.18,.081,.052,'clay')
  }
  for(const d of [-1.96,-1.05,-.54]){
   caja(0x92876e,0,4.476,d,6.71,.078,.103)
   pa('warm',0xffffff,0,4.445,d===-1.96?3.04:5.87,.042,d+.07)
  }
  pa('cristal82',0x5b5b58,0,1.65,6.8,3.05,-.185)
  for(const j of [-1,0,1])for(const i of [-1,1]){
   const x=j*2.18+i*.10
   caja(0xc4b899,x,2.32,-.162,.042,.77,.155,'steel')
   for(const y of [2.83,2.88])pa('solid',0xd1cbb6,j*2.18+i*.546,y,.94,.017,-.166)
   for(const y of [2.358,3.018])caja(0x676262,x,y,-.186,.072,.061,.082,'steel')
  }
  for(const y of [1.685,3.934])caja(0x5b564f,0,y,-.19,6.86,.077,.117)
 }else{
  caja(0x222226,0,.14,-2.26,6.93,4.9,2.03)
  pa('glass',0x322c37,0,1.58,6.8,3.1,-.19)
 }
 caja(0x3a3839,0,4.72,-.44,7.92,.18,2.49)
 for(let j=-3;j<=3;j++)caja(0x494746,j*1.09,1.58,-.19,.081,3.15,.109)
 yield
 // Plataforma y escalones de piedra. Cada contrahuella termina al nivel
 // del siguiente peldaño, incluso donde cambia la rasante exterior.
 const umbral=entrada-.026*descanso
 const terraza=ejes(X,Z,U,V,(x,y,z,s,d)=>y<=-4?.045:vertical(x,y+entrada-.026*Math.max(0,d),z))
 const F=terraza.p,C=terraza.caja
 const bandas=[-ancho,-5.3,-2.65,0,2.65,5.3,6.25,7.02,ancho]
 function losa(a,e,d,D,h,m='paving',c=0x7d7d80){
  b.face(m,[F(a,h,d),F(e,h,d),F(e,h,D),F(a,h,D)],c,[a/2,d/2,e/2,d/2,e/2,D/2,a/2,D/2])
 }
 C(0x3d3c3f,0,-4,-3.6,21.4,3.995,3.6,'solid',true)
 C(0x3d3c3f,0,-4,0,21.4,3.995,descanso,'solid')
 for(const [d,D] of [[-3.6,0],[0,descanso]])losa(-10.7,10.7,d,D,0)
 const colores=[0x69696c,0x707073,0x666669]
 const peldaño=(s,d,j,v=0)=>{
  const x=X+U*s+V*d,z=Z+V*s-U*d
  return [x,j===peldanos&&v===-1?.05:vertical(x,umbral+(baseEscalera(s)-umbral)*j/peldanos+v,z),z]
 }
 for(let k=1;k<bandas.length;k++){
  if(k%3===1)yield
  const s=bandas[k-1],t=bandas[k]
  for(let j=0;j<peldanos;j++){
   const d=descanso+j*huella,D=d+huella
   const a=peldaño(s,d,j),e=peldaño(t,d,j),f=peldaño(t,D,j),g=peldaño(s,D,j)
   const A=peldaño(s,D,j+1,j+1===peldanos?-1:0),E=peldaño(t,D,j+1,j+1===peldanos?-1:0)
   b.face('paving',[a,e,f,g],colores[(j+k)%3],[s/2,d/2,t/2,d/2,t/2,D/2,s/2,D/2])
   b.face('solid',[A,g,f,E],0x414144)
   if(det){
    const O=.004
    b.face('solid',[peldaño(s,D+O,j,-.029),peldaño(s,D+O,j),peldaño(t,D+O,j),peldaño(t,D+O,j,-.029)],0x9c9b98)
    b.face('solid',[peldaño(s,D-.078,j,O),peldaño(t,D-.078,j,O),peldaño(t,D-.057,j,O),peldaño(s,D-.057,j,O)],0x434341)
   }
   if(k===1||k===bandas.length-1){
    const lado=(l,r)=>b.face('solid',[l,[l[0],.04,l[2]],[r[0],.04,r[2]],r],0x52504d)
    if(k===1)lado(g,a)
    if(k===bandas.length-1)lado(e,f)
   }
  }
 }
 yield
 // Empalme con la cara interior del sardinel de la 12 y de la 82.
 // El despiece corto mantiene el nivel de la plaza sobre la ladera. La
 // textura y las juntas continúan en el mismo eje a ambos lados del chaflán.
 function* plaza(){
  const anillo=[[411.97,1107.68],[420.32,1108.05],[464,1112.02],[464,1106.58],
   [446,1104.26],[445.28,1098.14],[441,1092.4],[432,1086.2],
   [425.46,1080.49],[428.02,1057.75],[421.62,1057.75]]
  const punto=([x,z])=>[x,vertical(x,altura(x,z)+.304,z),z]
  const uv=([x,z])=>[(x*.995+z*.1)/3.66,(z*.995-x*.1)/3.66]
  const dist=(a,d)=>(a[0]-d[0])**2+(a[1]-d[1])**2
  function pieza(a,d,e){
   const A=dist(a,d),B=dist(d,e),C=dist(e,a)
   if(Math.max(A,B,C)>16){
    if(B>A&&B>=C)[a,d,e]=[d,e,a]
    else if(C>A&&C>=B)[a,d,e]=[e,a,d]
    const m=[(a[0]+d[0])*.5,(a[1]+d[1])*.5]
    pieza(a,m,e);pieza(m,d,e)
   }else b.face('paving',[punto(a),punto(d),punto(e)],0xbbb3ad,[...uv(a),...uv(d),...uv(e)])
  }
  for(const [i,j,k] of T.ShapeUtils.triangulateShape(anillo.map(r=>new T.Vector2(...r)),[])){
   pieza(anillo[k],anillo[j],anillo[i])
   yield
  }
  if(!det)return
  for(const [x,z] of [[416.9,1085.7],[421.7,1062.3],[423.4,1106],[436.7,1109],[447.2,1109],[454.3,1111],[463.2,1111.7]]){
   const norte=x<423
   const p=ejes(x,z,norte?.19:.995,norte?-.982:.1,(a,y,h)=>vertical(a,altura(a,h)+y,h)).p
   const tapa=(s,t,d,D,h,c)=>b.face('solid',[p(s,h,d),p(t,h,d),p(t,h,D),p(s,h,D)],c)
   tapa(-.51,.51,-.51,.51,.353,0x67645d)
   tapa(-.475,.475,-.475,.475,.359,0x3a342c)
   for(let i=-5;i<=5;i++){
    const u=i*.086
    if(Math.abs(i)>2)tapa(u-.017,u+.017,-.47,.47,.365,0x78756b)
    else for(const v of [-.47,.236])tapa(u-.017,u+.017,v,v+.234,.365,0x78756b)
   }
  }
 }
 yield* plaza()
 yield
 if(!det)return
 // Pasamanos tubulares con postes, zócalos de anclaje y retorno a la grada.
 function baranda(s,fin=pie){
  const rail=ejes(X,Z,U,V,(x,y,z,s,d)=>vertical(x,y+nivelPaso(s,Math.min(pie,d)),z))
  const q=rail.p
  const tramos=fin===pie?4:1
  for(let k=0;k<=tramos;k++){
   const d=descanso+.12+k*(fin-descanso-.26)/tramos
   rail.caja(0x959388,s,-.027,d-.044,.075,1.018,.088,'steel',true)
   rail.caja(0x595856,s,-.04,d-.071,.128,.14,.142,'steel',true)
  }
  const partes=[[descanso-.35,descanso],[descanso,fin]]
  if(fin===pie)partes.push([pie,pie+.19])
  for(const y of [.6,.974])for(const [d,D] of partes){
   rail.caja(0xaaa69a,s,y,d,.064,.058,D-d,'steel',d<descanso)
  }
 }
 baranda(5.48)
 for(const k of [-1,1]){
  yield
  baranda(k*(ancho-.027),k>0?11.36:10.59)
  C(0x39383b,k*10.61,-.01,-3.6,.20,.45,12.87,'solid',true)
  C(0x9f9c91,k*10.61,.44,-3.6,.21,.068,12.87,'steel',true)
  C(0x6f6964,k*7.61,0,-3.59,6.17,.81,.16,'solid',true)
  C(0x8d8c83,k*7.61,.81,-3.59,6.17,.06,.16,'steel',true)
  C(0x5c584f,k*9.31,-.01,9.12,2.79,.74,.18,'solid',true)
  C(0xc0b5a3,k*9.31,.73,9.11,2.8,.055,.19,'steel',true)
 }
 yield
 // Juntas pétreas, rejilla de desagüe y felpudo bajo la marquesina.
 for(let i=-8;i<=8;i++)losa(i*1.17-.006,i*1.17+.006,.04,descanso,.004,'solid',0x575652)
 for(let i=1;i<=8;i++)losa(-10.69,10.69,i*1.03,i*1.03+.013,.006,'solid',0x595652)
 losa(-3.31,3.31,0,1.79,.012,'solid',0x353435)
 for(let i=0;i<4;i++)losa(-3.33,3.33,2.08+i*.039,2.104+i*.039,.011,'solid',0x484645)
 // Bordes biselados y macizos de helechos en grupos, con altura irregular.
 function jardin(e,s,d,w,l,h,n,base){
  const caja=e.caja,q=e.p
  caja(0x39383b,s,base,d-l/2,w,h-base,l,'solid',true)
  caja(0x5b5a5c,s,h-.045,d-l/2-.019,w+.036,.046,l+.038,'solid',true)
  caja(0x354329,s,h,d-l/2+.08,w-.15,.092,l-.16,'solid',true)
  for(let i=0;i<n;i++){
   const a=i*2.399,t=.5+.5*Math.cos(1.52*i)
   const x=s+Math.sin(a)*(w/2-.13),z=d+Math.cos(1.78*a)*(l/2-.14)
   const u=.58*Math.sin(a),v=.58*Math.cos(a),y=h+.46+.44*t
   b.face('ash',[q(x-u,h+.048,z-v),q(x+u,h+.048,z+v),q(x+u+v*.55,y,z+v-u*.55),q(x-u+v*.6,y,z-v-u*.6)],
    [0xadcf7c,0xa6c478,0x829d59,0x9fbc7c][i%4])
  }
 }
 for(const s of [-9.87,9.87])jardin(terraza,s,5.09,1.6,8.18,.64,90,-.02)
 for(const [s,d,w,l] of jardineras){
  yield
  const piso=nivelPaso(s,d-l/2)+.166
  const e=ejes(X,Z,U,V,(x,y,z)=>y<=-4?.036:vertical(x,y+piso,z))
  jardin(e,s,d,w,l,0,63,-4)
 }
 // Lamas de protección y helechos en el borde de calle 82. Mantener
 // abierta la visual a la altura de las mesas de las dos marroquinerías.
 const ala=ejes(444.8,1104.9,-.993,-.117)
 ala.caja(0x77716c,-8.8,.13,2.04,17.5,.89,1.26,'cement',true)
 ala.caja(0x948979,-8.8,1.02,2.023,17.55,.05,1.303)
 ala.caja(0x394127,-8.8,1.07,2.08,17.43,.11,1.17)
 for(let j=0;j<76;j++){
  if(j%24===0)yield
  const s=-.15-j*.23
  ala.pa('solid',0x453936,s,1.15,.065,1.03,2.352)
  const v=2.77+.22*Math.cos(j*1.55),q=ala.p
  b.face('solid',[q(s+.0325,1.15,2.352),q(s+.0325,2.18,2.352),q(s+.0325,2.18,2.26),q(s+.0325,1.15,2.26)],0x756558)
  for(const k of [-1,1]){
   const t=1.69+.22*Math.sin(j*.44+k*1.25)
   b.face('ash',[q(s-.43,1.07,v),q(s-.36+k*.26,t,v+.32*k),q(s+.49+k*.26,t+.07,v+.3*k),q(s+.43,1.07,v)],j%3?0x88a461:0xb2b76b)
  }
 }
 ala.caja(0x474038,-8.8,2.17,2.25,17.5,.047,.13)
 for(let k=0;k<6;k++)caja(0xcebea0,0,4.676,-.29+k*.4,6.8,.046,.047)
}

export function ejesComercio(b){
 function ejes(x,z,u,v,ajuste){
  const p=(s,y,d)=>{
   const a=x+u*s+v*d,h=z+v*s-u*d
   return [a,ajuste?ajuste(a,y,h,s,d):y,h]
  }
  const pa=(m,c,s,y,w,h,d,t=1,uv)=>b.face(m,[p(s-w/2,y,d),p(s-w/2,y+h,d),p(s+w/2,y+h,d),p(s+w/2,y,d)],c,uv||[0,0,0,h/t,w/t,h/t,w/t,0])
  function caja(c,s,y,d,w,h,q,m='solid',cerrar=false){
   const a=s-w*.5,e=s+w*.5,D=d+q,f=y+h
   // La caja tiene ocho esquinas. Reutilizar sus cotas entre las caras,
   // incluso cuando el acceso exige corregir la pendiente del terreno.
   const A=p(a,y,D),B=p(a,f,D),C=p(e,f,D),F=p(e,y,D)
   const G=p(a,y,d),J=p(a,f,d),K=p(e,f,d),R=p(e,y,d)
   const t=m==='clay'?3.3:m==='cement'?2.5:1
   b.face(m,[A,B,C,F],c,[0,0,0,h/t,w/t,h/t,w/t,0])
   if(cerrar)b.face('solid',[G,R,K,J],c)
   b.face('solid',[J,K,C,B],c)
   b.face('solid',[A,F,R,G],c)
   const lateral=[0,0,0,h/3.3,q/3.3,h/3.3,q/3.3,0]
   b.face(m,[G,J,B,A],c,lateral)
   b.face(m,[F,C,K,R],c,lateral)
  }
  return {p,pa,caja}
 }
 return ejes
}

// La boca occidental mira al brazo de la calle 83. En la 11 se entra por
// el pasaje diagonal, no por el escaparate de la esquina.
const firmasAndino=['CINE COLOMBIA','Juan Valdez Café','TIFFANY & CO.','ROLEX','Bauer','TAG Heuer','CENTRO EMPRESARIAL ANDINO','ANDINO','223A00']
function letreroAndino(T,mats,e,k,s,y,w,h,d){
 if(!mats.rotulosAndino){
  const c=document.createElement('canvas');c.width=1024;c.height=128*firmasAndino.length
  const g=c.getContext('2d');g.textAlign='center';g.textBaseline='middle'
  firmasAndino.forEach((nombre,i)=>{
   g.font=['bold 91px Arial','italic bold 94px Georgia','86px Georgia','bold 105px Georgia','italic 111px Georgia','bold 108px Arial','bold 80px Arial','bold 107px Georgia','bold 100px Arial'][i]
   g.fillStyle=i===3?'#8affaa':i===7?'#f4cd80':'#fffaf0'
   letrero(g,nombre,512,64+128*i,980)
  })
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
  mats.rotulosAndino=new T.MeshBasicMaterial({map:t,alphaTest:.34})
 }
 const a=1-(k+.01)/firmasAndino.length,z=1-(k+.99)/firmasAndino.length
 e.pa('rotulosAndino',0xffffff,s,y,w,h,d,1,[1,z,1,a,0,a,0,z])
}
function mataAndino(b,e,s,d,w,y,h=.62){
 e.caja(0x544b43,s,.14,d-.48,w,y-.14,.96,'cement',true)
 e.caja(0x393c2a,s,y,d-.45,w,.06,.9)
 const k=h>1?2.1:1
 for(let j=0;j<w*3.3;j++){
  const t=s-w/2+.16+j*.3,H=y+h*(.55+.45*Math.cos(j*5.1))
  for(const dir of [-1,1]){
   const z=d+.24*dir*Math.sin(j)
   b.face('ash',[e.p(t-.31*k,y,z),e.p(t-.44*k,H,z+.25*dir*k),e.p(t+.27*k,H+.09,z-.28*dir*k),e.p(t+.27*k,y,z)],j%2?0x86a862:0x688c4b)
  }
 }
}
// Cada pareja de hojas tiene largueros, tiradores, franjas de seguridad
// y un segundo plano de vidrio que enmarca el vestíbulo.
function hojasAndino(e,s,y,d,w){
 const {caja,pa}=e
 caja(0x292a2b,s,y+2.68,d,w,.15,.17)
 pa('glass',0x333e43,s,y+.015,w-.08,2.64,d-1.15)
 for(const k of [-1,1]){
  for(const a of [.036,w*.5-.04])caja(0x323334,s+k*a,y,d,.067,2.71,.12)
  caja(0xaba89d,s+k*.17,y+.78,d+.12,.042,.69,.093,'steel')
  caja(0x514c45,s+k*w*.25,y,d,w*.48,.088,.084)
  for(let j=1;j<=6;j++)pa('solid',0xc5b390,s+k*w*.071*j,y+1.23,.074,.048,d+.14)
 }
}
const columnasCine=[12.4,26.3,44]
function* cineAndino({T,mats,b,eje:e,L,nivel,nivelada}){
 const q=piezasAndino(b,e),{pa,caja,p,tela,bloque}=q,det=nivel>1,gris=0xa9adaf,negro=0x25292a
 const logo=(...a)=>letreroAndino(T,mats,e,...a)
 // El remate sur es de ladrillo, como el resto de la esquina.
 pa('solid',0x3b3633,2.2,-.3,4.6,5.2,-.7)
 tela('clay',rojo,.02,2.6,-.3,4.89,-.45)
 tela('clay',rojo,0,4.5,4.89,12.29)
 pa('glass',0x544e52,2.25,12.29,4.5,3.86,0)
 caja(caliza,2.25,16.06,0,4.5,.28,.48)
 ventanaAndino(e,nivel,2.5,7.7,1.35,1.75)
 // La terraza de granito dobla la esquina hasta el muro de piedra.
 piezasAndino(b,nivelada).bloque('solid',granito,-.3,4.35,-2.5,.62,0,3,0x5d5d60)
 // Dos muros de piedra encierran el atrio y sostienen la cubierta blanca.
 bloque('cement',0xbdb29d,45.8,L,-.3,16.7,-6,.3,0xa39a85)
 bloque('cement',0x8d8574,41.5,45.8,-.3,4.3,-1.8,-1.55,0x7d7666)
 bloque('cement',0xbdb29d,4.4,5.8,-.3,17.3,-6,1.7,0xa39a85)
 pa('solid',0x3a3431,25.8,-.3,40,17,-6)
 pa('solid',0x211f1e,28,-.23,35.6,4.6,-1.74)
 for(const y of [5.6,10.2]){
  pa('glass',0x4a4d4e,25.8,y,40,y>9?6:2.4,-5.9)
  if(nivel)for(let s=6.6;s<45.6;s+=1.86)pa('solid',negro,s,y,.07,y>9?6:2.4,-5.86)
 }
 // Losas blancas independientes, con baranda de vidrio en el borde.
 for(const [s,y,w,h,d,tramos=[[s-w/2,s+w/2]]] of [[38,4.3,15.6,1,3,[[30.2,36.7],[43.3,45.8]]],[34.1,8.1,23.4,1,4.2],[8,7.9,4.4,.8,2.7],[26,16.66,43.2,.55,4.7]]){
  caja(0xdcdbd6,s,y,-5.9,w,h,d+5.9,'solid',true)
  if(y>15){caja(0x8d9090,s,y+.55,-5.9,w+.1,.09,d+6);continue}
  for(const [a,z] of tramos){
   const m=(a+z)/2,l=z-a
   pa(det?'cristal82':'glass',0x7babc6,m,y+h,l,1.2,d-.07)
   if(!nivel)continue
   if(det)for(let j=0;j<=l;j+=1.42)caja(0x819095,a+j,y+h,d-.09,.042,1.2,.054)
   caja(0xbcbec1,m,y+h+1.18,d-.12,l,.055,.094)
  }
  if(!nivel)continue
  for(let j=1;j<w/2;j++)pa('solid',0xb9b8b3,s-w/2+j*2,y,.014,h,d+.012)
  if(det)for(let j=.5;j<w-.3;j+=1.43)b.face('warm',[p(s-w/2+j,y-.015,d-.8),p(s-w/2+j+.13,y-.015,d-.8),p(s-w/2+j+.13,y-.015,d-.66),p(s-w/2+j,y-.015,d-.66)],0xffe4ac)
 }
 yield
 // Quiebrasoles: tubos de barro separados, sobre montantes de acero.
 function tubos(s,w,base,alto,atras,frente,tonos,fondo){
  caja(fondo,s,base,atras,w,alto-base,frente-atras-.26)
  if(!nivel){pa('solid',tonos[2],s,base,w,alto-base,frente);return}
  if(det)for(let j=0;j<=w/1.5;j++)caja(0x8a8986,s-w/2+.1+j*(w-.2)/Math.floor(w/1.5),base,frente-.24,.055,alto-base,.14)
  const paso=det?.27:.54
  for(let y=base+.06,j=0;y<alto-.12;y+=paso,j++){
   const c=tonos[(j*7+(j>>2))%2],g=paso*.48,k=.05*Math.sin(j*2.3)
   pa('solid',c,s+k,y,w+.1,g,frente)
   if(det)b.face('solid',[p(s+k-w/2,y,frente),p(s+k+w/2,y,frente),p(s+k+w/2,y,frente-.12),p(s+k-w/2,y,frente-.12)],0x4c2a1f)
   if(det&&w<5)for(const t of [-1,1])b.face('solid',[p(s+k+t*w/2,y,frente),p(s+k+t*w/2,y+g,frente),p(s+k+t*w/2,y+g,frente-1.6),p(s+k+t*w/2,y,frente-1.6)],c)
  }
 }
 const barro=[0xb08560,0x96694a,0x84604a]
 tubos(16.6,13.4,4.5,16.6,-1.6,1.25,barro,0x2d211d)
 yield
 tubos(31.7,3.3,.16,16.6,-1.6,1.95,barro,0x2d211d)
 tubos(39.2,7,9.4,16.6,-5.8,-2.2,barro,0x2d211d)
 tubos(40,6.4,5.35,8.05,-3,2.3,[0x2b2d31,0x232529,0x1f2023],0x111214)
 yield
 for(const s of columnasCine){
  const n=det?14:8,r=.36,o=a=>p(s+r*Math.cos(a),.18,2.51+r*Math.sin(a))
  for(let j=0;j<n;j++){
   const a=o(j*2*Math.PI/n),c=o((j+1)*2*Math.PI/n)
   b.face('solid',[a,[a[0],16.66,a[2]],[c[0],16.66,c[2]],c],j%2?gris:0x9da2a5)
  }
 }
 if(!nivel)return
 avisoAndino(e,1,40,6.2,6.6,.82,2.44)
 avisoAndino(e,2,31.7,14.3,9.6,1.2,2.1)
 caja(0xe9e7e2,15.2,5.1,1.25,2.6,3.5,.12);avisoAndino(e,'polo',15.2,5.17,2.46,3.36,1.39)
 avisoAndino(e,3,17.4,12.4,6,.75,1.42)
 // Penacho tricolor de la marca, en tres cuñas.
 for(const [x,y,c] of [[-.75,0,0x2f4ba0],[0,.2,0xf2f1ec],[.75,0,0xc23b36]]){
  const s=17.4-x
  b.face('solid',[p(s-.5,13.3,1.43),p(s-.2,14.2+y,1.43),p(s+.35,14.4+y,1.43),p(s+.5,13.3,1.43)],c)
 }
 logo(0,48.9,11.2,5.7,.71,.34)
 for(const s of [48.15,49.65])for(let k=1;k<21;k++){
  const pt=(j,r)=>p(s-Math.cos(j*.285)*r,13.35+Math.sin(j*.285)*r,.36)
  b.face('solid',[pt(k,1.03),pt(k+1,1.03),pt(k+1,.69),pt(k,.69)],0xe4e2da)
 }
 // Insignia luminosa junto a la ventana de la esquina.
 caja(0xbdbab0,2.5,5.6,0,2.1,.6,.3)
 if(det)letreroAndino(T,mats,e,7,2.5,5.68,1.7,.43,.32)
 // Local de mármol junto al muro sur.
 caja(0xd8d2c4,7.9,.15,-1.72,4.1,7.7,1.3)
 for(const s of [6.75,8.7]){caja(negro,s,.7,-.43,1.35,3.7,.06);pa('glass',0x5c6a5e,s,.78,1.2,3.5,-.35)}
 logo(2,7.9,5.2,3.3,.42,-.38)
 // Hiladas de los muros de piedra.
 if(det)for(let y=.6;y<16.6;y+=.78){
  pa('solid',0x9a907b,48.95,y,6.3,.022,.31);pa('solid',0x9a907b,5.1,y,1.4,.022,1.71)
 }
 // Acceso de la 83 bajo la terraza, con vestíbulo iluminado y escaleras.
 for(let k=0;k<5;k++)caja(0x4f4e50,24,.145,4.46-k*.53,13,.25+.117*k,.55,'cement',true)
 caja(0x5d5c5e,24,.15,-1.7,13,.72,4.07,'cement')
 if(!det)return
 for(const s of [14.9,21.42,28.65,36.55]){
  caja(0x5c4f42,s,.84,-1.6,5.96,3.37,.14)
  pa('warm',0xffdd96,s,3.94,5.7,.095,-1.4)
  for(let k=-2;k<=2;k++){
   pa('cristal82',0x87a4b6,s+k*1.11,.85,1.08,3,-.09)
   caja(negro,s+k*1.11-.55,.84,-.11,.065,3.12,.1)
  }
  for(const t of [-1,1])caja(gris,s+t*.54,1.56,.03,.045,1.18,.09)
 }
 for(const s of [19.65,22.04,28.65])hojasAndino(e,s,.87,.067,2.31)
 caja(0x282624,21.05,3.72,.04,6.34,.58,.71)
 logo(7,21.05,3.76,4.33,.48,.78)
 for(const s of [17.7,30.26]){
  for(let j=0;j<=4;j++)caja(0x4b4843,s,.39+j*.117,4.72-j*.53,.052,.89,.058,'steel')
  const r=(d,a)=>p(s,1.27+(4.72-d)*.221+a,d)
  b.face('solid',[r(4.89,0),r(4.89,.061),r(2.18,.061),r(2.18,0)],0xc3b9aa)
 }
 for(const s of [15.5,32.8,39.7])mataAndino(b,e,s,4.09,s===15.5?3.9:4.48,.6,1.35)
 mataAndino(b,e,48.6,2.9,5.4,1.05,1.35)
 yield
}
function* pasajeAndino({T,mats,b,eje:e,i,L,m,H,nivel}){
 const {pa,caja,p}=e
 const negro=0x272626,gris=0x63696c,marfil=0xbeb9ab
 const q=piezasAndino(b,e),alto=i===14?14.9:H
 q.tela('clay',rojo,0,L,4.47,alto)
 caja(negro,m,4.38,-.05,L,.17,.61)
 if(i===14){
  // Un cajón de concreto sobre la carrera 11 y el último piso de vidrio.
  cornisaAndino(q,nivel,0,L,alto)
  lucernaAndino(q,nivel,0,L,alto,17.1,-.24)
  cajonAndino(q,nivel,3.2,14.4,5.6,9.3,4)
 }else{
  caja(0x504c4a,m,H-.21,0,L,.23,.67)
  pa('glass',0x464c53,m,H-1.77,L,1.55,.055)
  if(nivel)for(let j=.32;j<L;j+=1.5)caja(negro,j,H-1.76,.057,.06,1.59,.066)
 }
 if(nivel<2){
  pa('solid',negro,m,-.3,L,1.3,.02);pa('glass',0x534e49,m,.95,L,3.45,.02)
  if(i===15){
   for(let j=0;j<14;j++)pa('glass',0x36383a,2.2+j*3.28,5.87,1.38,1.43,.16)
   for(let j=0;j<8;j++)caja(0x68717a,11.2+3.63*j,9.5,.02,.32,.92,19.3,'solid',true)
   caja(0x43484b,23.9,9.32,17.42,26.32,.46,.48,'solid',true)
   caja(0x707476,11.27,.13,17.48,.4,9.22,.37,'solid',true)
  }else caja(0x292725,m,.17,.31,L,.78,4.31,'cement',true)
  return
 }
 const n=i===14?3:7,w=L/n
 for(let j=0;j<n;j++){
  const s=w*(j+.5),k=i===14?[4,4,3][j]:[4,5,7,7,7,7,7][j]
  caja(negro,s,-.14,-1.51,w,4.59,.15)
  caja(0x333231,s,.14,-1.5,w,.72,1.77,'cement')
  caja(negro,s,3.64,-1.51,w,.81,1.77)
  if(i===14||j<2||j>4)letreroAndino(T,mats,e,k,s,3.78,5.01,.49,.29)
  for(const t of [-1,1]){
   caja(negro,s+t*(w/2-.14),.84,-1.46,.28,2.87,1.7)
   caja(0xb49d72,s+t*(w/2-.31),.85,.085,.039,2.77,.16)
  }
  for(let a=-1;a<=1;a++){
   const x=s+a*w*.297
   if(i===14||j<2){
    caja(0xa9936f,x,.86,-.95,1.18,.64,.67)
    caja(0xe6d2be,x,1.51,-.88,.54,.4,.31)
    caja(0xffdea1,x,1.63,-.58,.21,.15,.06,'warm')
   }
   pa('cristal82',0x69868c,x,.87,w*.295,2.78,.09)
   caja(0x413e37,x-w*.148,.87,.09,.055,2.78,.065)
   caja(0xffe5bc,x,3.51,-.66,.42,.06,.37,'warm')
  }
 }
 if(i===14){
  caja(0x292725,m,.17,.31,L,.78,4.31,'cement',true)
  for(let j=0;j<96;j++)caja(0x38322e,.16+j*.198,.92,4.42,.068,1.02,.09)
  caja(negro,m,1.93,4.41,L,.067,.11)
  mataAndino(b,e,m,5.12,L,.52)
  yield
  return
 }
 for(let j=0;j<14;j++){
  const s=2.2+j*3.28
  caja(marfil,s,5.73,0,1.63,1.72,.13)
  pa('glass',0x36383a,s,5.87,1.38,1.43,.16)
  caja(0x65584e,s,5.76,0,1.65,.12,.34)
 }
 // El pasaje se abre a lo largo del edificio. La estructura elevada
 // atraviesa el vacío, entre la galería comercial y la torre de oficinas.
 for(let j=0;j<8;j++){
  const s=11.2+3.63*j
  caja(0x68717a,s,9.5,.02,.32,.86,19.3,'solid',true)
  caja(0x9b9fa5,s,10.35,.02,.4,.075,19.3)
  caja(0x44484b,s,9.43,.02,.42,.08,19.3)
  for(const d of [2,6,10,14,18])caja(0xb5b4a8,s,9.36,d,.33,.09,.41)
  if(j%2===0)yield
 }
 // Viga de borde y apoyo en la esquina achaflanada de la torre.
 caja(0x43484b,23.9,9.32,17.42,26.32,.46,.48,'solid',true)
 caja(0x707476,11.27,.13,17.48,.4,9.22,.37,'solid',true)
 for(const d of [1.24,6.5,12.25,17.8])caja(gris,23.94,10.36,d,26.14,.12,.115)
 // El andén da paso a la plazoleta de adoquines. Las guías metálicas
 // se apoyan sobre las cuatro huellas y el descanso, con bajada al pasaje.
 for(let j=0;j<4;j++)caja(0xbfa790,3.86+j*.49,.12,1.62,.5,.29+.13*j,11.4,'paving',true)
 caja(0xc3b39e,6.1,.12,1.62,1.06,.68,11.4,'paving',true)
 for(let j=0;j<4;j++)caja(0xbba893,6.86+j*.48,.12,1.62,.49,.55-.13*j,11.4,'paving',true)
 for(const d of [4.23,4.98]){
  for(const [a,y,A,Y] of [[3.3,.33,5.54,.83],[5.54,.83,6.61,.83],[6.61,.83,8.52,.31]]){
   b.face('solid',[p(a,y,d),p(A,Y,d),p(A,Y,d+.22),p(a,y,d+.22)],0x94938e)
   for(const k of [0,.21])b.face('solid',[p(a,y,d+k),p(a,y+.057,d+k),p(A,Y+.057,d+k),p(A,Y,d+k)],0x7b8185)
  }
 }
 for(const d of [3.2,6.35,10.8]){
  for(let k=0;k<4;k++)caja(negro,3.58+k*.69,.27+k*.15,d,.054,.88,.056)
  for(let k=0;k<14;k++)caja(negro,3.57+k*.16,1.14+k*.035,d,.18,.049,.062)
 }
 for(const s of [9.7,29.6,36.5]){
  caja(negro,s,.21,2.41,.119,4.38,.12)
  caja(negro,s,3.86,1.82,.114,.109,1.33)
  for(const d of [1.84,2.42,3.06])caja(0xffeccd,s,d===2.42?4.56:3.98,d,.29,.35,.3,'warm')
 }
 // Puertas bajo el primer módulo de la galería, entre jambas de metal negro.
 caja(negro,21.4,4.16,.26,14.5,.66,1.24)
 letreroAndino(T,mats,e,7,21.4,4.24,6.7,.5,1.54)
 for(let j=0;j<4;j++)caja(0xcbb9a0,21.4,.16,1.2+j*.56,13.4,.69-j*.15,.57,'cement')
 caja(0xbcb6a4,21.4,.16,-1.48,13.4,.69,2.69)
 for(let j=-2;j<=2;j++){
  hojasAndino(e,21.4+j*2.37,.85,.28,2.34)
  caja(0xe3d9c6,21.4+j*2.37,4.08,.38,.67,.04,.87,'warm')
 }
 yield
}

// Cotas de la manzana norte en metros sobre el nivel medio del predio,
// medidas en las panorámicas de la 84A, la 12 y la 82 con la huella proyectada.
const hormigon=0xc6c1b4,granito=0x302f31,enlosado=0x66666a,canto=0x99583f,cornisa=0xb9ab98
const firmasNorte=['soloio','DOLCE & GABBANA','BOSS','le coq sportif','ARTURO CALLE','CHEVIGNON','E S P R I T','POLO']
// Un solo atlas para vallas, mural y rótulos. Las piezas gráficas son
// composiciones propias con las palabras que se leen en cada panorámica.
function avisosAndino(T,mats){
 if(mats.avisosAndino)return
 const c=document.createElement('canvas');c.width=c.height=1024
 const g=c.getContext('2d')
 g.textBaseline='middle';g.textAlign='left'
 // Valla de la esquina de la 84A con 12.
 g.fillStyle='#0f1713';g.fillRect(0,0,1024,485)
 for(let k=0;k<44;k++){
  g.fillStyle=['#12241b','#17402a','#10201a','#1d5a33'][(k*7)%4]
  g.fillRect(k*24,0,13+k*5%9,485)
 }
 g.fillStyle='#e9ecdf';g.font='bold 45px Georgia';letrero(g,'Schick & Barber',40,52,390)
 g.beginPath();g.ellipse(134,258,82,122,0,0,7);g.fill()
 g.fillStyle='#20241f'
 g.fillRect(98,162,72,58);g.fillRect(80,216,108,11)
 g.beginPath();g.ellipse(134,254,33,42,0,0,7);g.fill()
 g.beginPath();g.moveTo(98,275);g.lineTo(170,275);g.lineTo(134,352);g.fill()
 g.fillStyle='#8ed22f'
 for(let k=0;k<5;k++)g.fillRect(296+k%2*18,108+k*21,58,14)
 g.fillStyle='#f4f6ec';g.font='bold 62px Arial';letrero(g,'Schick',252,270,190)
 g.fillStyle='#8ed22f';g.fillRect(252,312,184,43);g.fillStyle='#102016';g.font='bold 34px Arial';letrero(g,'BARBER',274,335,140)
 g.fillStyle='#e4ea32';g.font='bold 57px Arial'
 for(const [k,t] of ['Espera','muy pronto','nuestra','barbería'].entries())letrero(g,t,520,102+k*61,280)
 g.fillStyle='#8ed22f';g.fillRect(520,338,190,34)
 for(let k=0;k<3;k++){
  const x=812+k*62
  g.fillStyle='#0a1510';g.fillRect(x,128+k%2*45,50,244)
  g.fillStyle='#8bdd3b';g.fillRect(x+9,162+k%2*45,32,74);g.fillStyle='#dfe6e2';g.fillRect(x+15,134+k%2*45,20,25)
 }
 // Pantalla del costado oriental.
 g.fillStyle='#8c1f31';g.fillRect(0,490,640,250)
 g.fillStyle='#39408e';g.fillRect(276,490,240,220);g.fillStyle='#c2492f'
 g.beginPath();g.ellipse(352,648,92,70,-.4,0,7);g.ellipse(452,662,70,58,.3,0,7);g.fill()
 g.fillStyle='#26203a';g.fillRect(300,506,86,72);g.fillStyle='#d87a43';g.fillRect(318,520,52,42)
 g.fillStyle='#17171b';g.fillRect(516,490,124,220);g.fillRect(0,708,640,32)
 g.fillStyle='#fff';g.font='bold 33px Arial';letrero(g,'INSIGNIA',64,542,180)
 g.font='32px Arial';letrero(g,'eleva tu forma',44,596,215);letrero(g,'de volar',44,631)
 g.font='bold 34px Arial';letrero(g,'Avianca',530,520,104)
 // Mural de tinta azul en el patio de la 84A.
 g.fillStyle='#e9edf0';g.fillRect(640,490,230,250)
 for(let k=0;k<17;k++){
  // Lavados y trazos circulares, con la tinta cargada en la mitad baja.
  const x=[700,752,806,838,728,785][k%6]+k,y=[690,640,684,612,716,702][k%6]-k
  g.save();g.beginPath();g.rect(640,490,230,250);g.clip()
  g.fillStyle=['rgba(120,170,220,.16)','rgba(62,112,186,.17)'][k%2];g.beginPath();g.ellipse(x,y,30+k*5%46,24+k*9%38,k,0,7);g.fill()
  g.strokeStyle=['rgba(37,78,155,.62)','rgba(74,126,196,.5)','rgba(26,56,122,.68)'][k%3];g.lineWidth=2+k*7%9
  g.beginPath();g.ellipse(x,y,26+k*7%40,18+k*5%34,k*.8,k,k+3.6);g.stroke();g.restore()
 }
 // Vitrina de Polo.
 g.fillStyle='#748079';g.fillRect(874,490,150,250);g.fillStyle='#a7aca1';g.fillRect(874,490,150,132)
 g.fillStyle='#d8c7b1';g.beginPath();g.ellipse(950,560,20,27,0,0,7);g.fill()
 g.fillStyle='#343b3c';g.fillRect(912,590,76,88)
 g.fillStyle='#eceee8';g.textAlign='center';g.font='46px Georgia';letrero(g,'POLO',949,700,120)
 g.font='14px Georgia';letrero(g,'RALPH LAUREN',949,726,116)
 firmasNorte.forEach((t,i)=>{
  g.font=['bold 46px Arial','44px Arial','bold 58px Arial','bold 46px Arial','bold 48px Arial','bold 47px Georgia','46px Georgia','50px Georgia'][i]
  g.fillStyle=i===5?'#d9a56b':'#f5f3ec'
  letrero(g,t,256+512*(i%2),776+64*(i>>1),490)
 })
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 mats.avisosAndino=new T.MeshPhongMaterial({map,emissiveMap:map,emissive:0x5a5a5a,specular:0x111111,alphaTest:.36})
}
const recortesAviso={valla:[0,0,1024,485],pantalla:[0,490,640,740],mural:[640,490,870,740],polo:[874,490,1024,740]}
function avisoAndino(e,k,s,y,w,h,d,a=0,z=1){
 const [x,t,X,v]=recortesAviso[k]??[512*(k%2),745+64*(k>>1),512*(k%2)+512,807+64*(k>>1)]
 const A=(x+(X-x)*a+1)/1024,B=(x+(X-x)*z-1)/1024,C=1-(v-1)/1024,D=1-(t+1)/1024
 // Mirando la fachada desde la calle, el eje s crece hacia la izquierda.
 e.pa('avisosAndino',0xffffff,s,y,w,h,d,1,[B,C,B,D,A,D,A,C])
}
// Piezas con canto. La fábrica usa cotas absolutas en la textura para que
// las hiladas continúen entre un paño y el volumen que sale por la cubierta.
function piezasAndino(b,e){
 const {p,pa,caja}=e
 const tela=(m,c,s,S,y,Y,d=0,t=3.3)=>b.face(m,[p(s,y,d),p(s,Y,d),p(S,Y,d),p(S,y,d)],c,[s/t,y/t,s/t,Y/t,S/t,Y/t,S/t,y/t])
 const lado=(m,c,s,y,Y,d,D,t=3.3)=>b.face(m,[p(s,y,d),p(s,Y,d),p(s,Y,D),p(s,y,D)],c,[d/t,y/t,d/t,Y/t,D/t,Y/t,D/t,y/t])
 const plano=(c,s,S,d,D,y,m='solid')=>b.face(m,[p(s,y,d),p(S,y,d),p(S,y,D),p(s,y,D)],c,[s/3,d/3,S/3,d/3,S/3,D/3,s/3,D/3])
 function bloque(m,c,s,S,y,Y,d,D,tapa=canto,fondo=tapa){
  const t=m==='clay'?3.3:2.5
  tela(m,c,s,S,y,Y,D,t);lado(m,c,s,y,Y,d,D,t);lado(m,c,S,y,Y,D,d,t)
  plano(tapa,s,S,d,D,Y);b.face('solid',[p(s,y,D),p(S,y,D),p(S,y,d),p(s,y,d)],fondo)
 }
 const cara=(m,pts,c)=>b.face(m,pts.map(q=>p(...q)),c)
 return {p,pa,caja,tela,lado,plano,bloque,cara}
}
// Tubo entre dos puntos ya transformados, con las tapas abiertas.
function varilla(b,m,c,a,z,r,R,n){
 const w=[z[0]-a[0],z[1]-a[1],z[2]-a[2]],l=Math.hypot(...w),[x,y,h]=w.map(k=>k/l)
 const k=Math.abs(y)>.9?[1,0,0]:[0,1,0]
 let u=[y*k[2]-h*k[1],h*k[0]-x*k[2],x*k[1]-y*k[0]]
 const g=Math.hypot(...u);u=u.map(t=>t/g)
 const v=[y*u[2]-h*u[1],h*u[0]-x*u[2],x*u[1]-y*u[0]]
 const o=(q,t,i)=>q.map((e,j)=>e+t*(u[j]*Math.cos(i*2*Math.PI/n)+v[j]*Math.sin(i*2*Math.PI/n)))
 for(let i=0;i<n;i++)b.face(m,[o(a,r,i),o(a,r,i+1),o(z,R,i+1),o(z,R,i)],c)
}
// Retiro de los locales bajo el vuelo de ladrillo, con las esquinas a inglete.
function ingleteAndino(ring,i,r){
 const eje=j=>{
  const [x,z]=ring[(j+ring.length)%ring.length],[X,Z]=ring[(j+1+ring.length)%ring.length],l=Math.hypot(X-x,Z-z)
  return [(X-x)/l,(Z-z)/l,l]
 }
 const [u,v,l]=eje(i),corte=j=>{const [a,c]=eje(j);return r*(-c*u+a*v)/Math.max(.35,1+a*u+c*v)}
 return [corte(i-1),l+corte(i+1)]
}
function ventanaAndino(e,nivel,s,y,w=1.35,h=1.45,d=0){
 if(!nivel){e.pa('solid',0x5b5650,s,y,w,h,d+.06);return}
 e.caja(0x82796a,s,y,d-.05,w,h,.18)
 e.pa('glass',0x454b50,s,y+.17,w-.34,h-.34,d+.137)
 if(nivel>1){e.pa('solid',0x575249,s,y+.17,.05,h-.34,d+.146);e.caja(0x948b7b,s,y-.06,d-.02,w+.12,.09,.22)}
}
function cornisaAndino(e,nivel,s,S,y,d=0){
 const m=(s+S)/2,w=S-s
 e.pa('solid',cornisa,m,y-.62,w,.15,d+.03)
 if(!nivel)return
 e.caja(canto,m,y-.2,d-.03,w,.2,.13)
 e.pa('solid',0x6e3f30,m,y-.38,w,.075,d+.035)
 e.pa('solid',0x6e3f30,m,y-.7,w,.05,d+.035)
}
// Locales retranqueados: antepecho de granito, vidrio, dintel gris, columnas
// negras y machón de ladrillo, sin rótulo donde la foto no deja leerlo.
function localesAndino(q,nivel,s,S,piso,techo,d){
 const {pa,caja,tela}=q,m=(s+S)/2,w=S-s
 pa('solid',0x29272a,m,piso-2.6,w,2.95,d)
 pa('glass',0x4d5355,m,piso+.35,w,techo-piso-1.13,d)
 pa('solid',0x6f6a65,m,techo-.78,w,.78,d)
 if(!nivel||w<1.6)return
 const n=Math.max(1,Math.round(w/4.3)),l=w/n
 for(let j=0;j<n;j++){
  const a=s+l*(j+.5),k=nivel>1
  caja(0x232224,s+l*j+.24,piso-.4,d,.46,techo-piso+.4,.34)
  tela('clay',rojo,s+l*j+.48,s+l*j+.92,piso,techo-.78,d+.12)
  if(!k)continue
  pa('solid',0x7d3c2e,a+.25,piso+.35,l-.98,.08,d+.03)
  pa('solid',0x33312f,a+.25,techo-.86,l-.98,.1,d+.03)
  for(const t of [-.36,.02,.36])pa('solid',0x363536,a+.25+t*(l-1),piso+.4,.05,techo-piso-1.25,d+.025)
  pa('warm',0xffe8c2,a+.25,techo-1.02,l*.55,.045,d+.028)
 }
}
// Muro cortina del último piso, retranqueado sobre el pretil de ladrillo.
function lucernaAndino(q,nivel,s,S,y,Y,d){
 const {pa,caja}=q,m=(s+S)/2,w=S-s
 pa('glass',0x565c60,m,y,w,Y-y,d)
 if(!nivel)return
 const n=Math.max(1,Math.round(w/1.9))
 for(let j=0;j<=n;j++)pa('solid',0x3c3b38,s+j*w/n,y,.075,Y-y,d+.03)
 pa('solid',0x3c3b38,m,y+(Y-y)*.55,w,.06,d+.03)
 caja(0x55564f,m,Y-.16,d-.1,w,.2,.34)
}
// Cajón de concreto a la vista: antepecho, dintel y aletas profundas.
function cajonAndino(q,nivel,s,S,y,Y,n,d=1.15){
 const {pa,bloque}=q,w=S-s,l=w/n
 pa('solid',0x3a3a3b,(s+S)/2,y+.9,w,Y-y-1.4,.04)
 bloque('cement',hormigon,s,S,y,y+1,0,d,0x8f8b80)
 bloque('cement',hormigon,s,S,Y-.62,Y,0,d,0x8f8b80)
 if(!nivel)return
 for(let j=0;j<=n;j++){
  const a=Math.min(S-.17,Math.max(s+.17,s+j*l))
  bloque('cement',hormigon,a-.17,a+.17,y+1,Y-.62,0,d-.04,0x8f8b80)
 }
}
// Los tres accesos comparten el pórtico: machones de ladrillo, paño negro con
// la insignia, dintel de concreto y el número sobre la puerta.
function portalAndino(T,mats,q,nivel,s,w,atras,frente,piso,flancos){
 const {pa,caja,tela,bloque}=q,H=16.32,a=w/2,v=w-2.1,det=nivel>1
 if(flancos)bloque('clay',rojo,s-a,s+a,4.95,H,atras,frente,canto,0x54463e)
 else{tela('clay',rojo,s-a,s+a,4.95,H,frente);q.plano(canto,s-a,s+a,atras,frente,H);q.plano(0x5b4a42,s-a,s+a,atras,frente,4.95)}
 for(const t of [-1,1])bloque('clay',rojo,s+t*(a-.6)-.6,s+t*(a-.6)+.6,piso-2,4.95,flancos?atras:frente-1.7,frente)
 cornisaAndino(q,nivel,s-a,s+a,H,frente)
 pa('solid',0x9b978f,s,6.86,v+.16,7.1,frente+.03)
 if(det)pa('cristal82',0x1b1919,s,6.94,v,6.94,frente+.07)
 pa('solid',0x161619,s,6.94,v,6.94,frente+.05)
 caja(0xa3a198,s,5.98,frente-.1,v,.86,.24)
 if(!nivel)return
 insignia(T,mats)
 for(const j of [-1,0,1]){
  pa('solid',0x3a3937,s+j*v/4,6.94,.035,6.94,frente+.08)
  pa('solid',0x3a3937,s,10.41+j*1.73,v,.035,frente+.08)
 }
 const l=Math.min(v,6.8)*.94
 pa('oroAndino',0xffffff,s,7.2,l,l,frente+.12,1,[.998,.002,.998,.998,.002,.998,.002,.002])
 pa('solid',0x211f20,s,piso-.3,w-2.4,5.3-piso,atras+.06)
 if(!det)return
 pa('vitrinas82',0xffffff,s,5.24,1.9,.42,frente+.02,1,[.622,1-799/800,.622,1-769/800,.377,1-769/800,.377,1-799/800])
 caja(0x4a4744,s,piso+2.86,atras+.3,w-2.4,.4,1.1)
 for(const t of [-1.2,1.2])hojasAndino(q,s+t*(w-2.4)*.235,piso+.02,atras+1.35,2.4)
 for(const t of [-.3,0,.3])pa('warm',0xffe6bd,s+t*w,piso+2.79,.5,.05,atras+1.44)
}
const pisosAndino={31:.8,0:.8,1:.85,2:1,3:1.05,4:1.75,5:1.8,6:1.92,7:1.92,8:1.92,9:1.92,10:1.92,11:1.92,12:1.92,13:1.92}
// Todos los paños de ladrillo de la 84A, la esquina de la 12 y el costado de
// la torre. El mismo recorrido dibuja los tres niveles con menos piezas.
function* ladoAndino({T,mats,b,eje,ejes,nivelado,ring,i,L,nivel}){
 const q=piezasAndino(b,eje),{p,pa,caja,tela,lado,plano,bloque}=q,det=nivel>1
 if(i>=16&&i<=20){yield* pasoAndino(q,i,L,nivel);return}
 const portal=i===10,flanco=i===9||i===11
 const piso=pisosAndino[i],sofito=i<4||i===31?4.35:5.1
 const tope=i===0||i===31?16.34:i<3?16.1:flanco?16.32:14.9
 if(portal){portalAndino(T,mats,q,nivel,L/2,L,-4.1,0,piso,false);yield;return}
 tela('clay',rojo,0,L,sofito,tope)
 if(flanco){
  // El machón llega al piso junto a la portada. El resto queda en sombra.
  const a=i===9?L-1.7:0
  tela('clay',rojo,a,a+1.7,piso-1.5,sofito)
  pa('solid',0x2b2828,L/2,piso-1.5,L,sofito-piso+1.5,-.6)
  if(i===9)ventanaAndino(eje,nivel,1.75,10.4,1.75,1.9)
  cornisaAndino(q,nivel,0,L,tope)
  return
 }
 const r=1.65,[s0,s1]=ingleteAndino(ring,i,r)
 localesAndino(q,nivel,s0,s1,piso,sofito,-r)
 if(nivel){
  b.face('solid',[p(0,sofito,0),p(L,sofito,0),p(s1,sofito,-r),p(s0,sofito,-r)],0x57483f)
  b.face('solid',[p(0,piso,.02),p(L,piso,.02),p(s1,piso,-r),p(s0,piso,-r)],enlosado)
 }
 if(det)for(let s=1.3;s<L-.6;s+=2.6)b.face('warm',[p(s,sofito-.02,-.7),p(s+.15,sofito-.02,-.7),p(s+.15,sofito-.02,-.55),p(s,sofito-.02,-.55)],0xffffff)
 if(i>3&&i<31)cornisaAndino(q,nivel,i===4?11.6:0,L,tope)
 if(i>=4&&i<31)lucernaAndino(q,nivel,i===4?11.6:0,L,14.9,17.1,-.24)
 if(i===0){
  // El cine es la caja alta. El tramo de la 12 y el de la valla se escalonan.
  cornisaAndino(q,nivel,32,L,16.1)
  pa('solid',canto,8.7,16.2,.12,4,.03)
  caja(0x1c1f1d,32.85,8.8,0,12.95,6.15,.36)
  if(nivel)avisoAndino(eje,'valla',32.85,8.9,12.75,5.95,.38)
  else pa('solid',0x25432f,32.85,8.9,12.75,5.95,.38)
  for(const s of [22.3,24.4])ventanaAndino(eje,nivel,s,6.35)
  for(const s of [4.1,6.9])ventanaAndino(eje,nivel,s,6.35,1.35,1.6)
  for(const s of [8.2,9.35,10.5])ventanaAndino(eje,nivel,s,11.3,.85,1.15)
  if(nivel){
   for(let k=0;k<3;k++){
    const s=1.7+k*3.1
    caja(0x1c2c62,s,3.55,-r+.1,2.85,.72,.2)
    if(det)avisoAndino(eje,0,s,3.68,3.1,.4,-r+.32)
   }
   tela('clay',rojo,0,.95,piso-.4,sofito,-.5)
  }
  yield
  portalAndino(T,mats,q,nivel,16,9.6,0,3.1,piso,true)
 }
 if(i===31){
  for(const s of [2.7,5.2])for(const y of [6.35,10.95])ventanaAndino(eje,nivel,s,y,1.45,1.6)
  tela('clay',rojo,.4,L-.5,piso-.4,sofito,-.5)
  if(nivel){caja(0xaaa79d,3.6,1.25,-.5,1.8,2.55,.09);pa('solid',0x5c6264,3.6,1.36,1.58,2.33,-.395)}
 }
 if(i===1)for(const s of [3.3,5.4])for(const y of [6.4,10.9])ventanaAndino(eje,nivel,s,y,1.1,1.4)
 if(i===2){
  // Mural entre dos pilastras curvas de concreto, a la entrada del patio.
  for(const s of [1.7,8.7]){
   bloque('cement',hormigon,s-.42,s+.42,3.9,13.2,0,.75,0x8f8b80)
   if(nivel)caja(0x8e897d,s,3.9,.7,.5,5.2,.34,'cement')
  }
  bloque('cement',hormigon,2.1,8.3,12.7,13.4,0,.5,0x8f8b80)
  if(nivel)avisoAndino(eje,'mural',5.2,5.5,6.2,7.2,.16)
  else pa('solid',0xc5d1de,5.2,5.5,6.2,7.2,.16)
  for(const y of [6.5,10.9])ventanaAndino(eje,nivel,12.4,y,1.7,1.5)
  cornisaAndino(q,nivel,0,L,16.1)
 }
 if(i===4){
  // Rejilla de ventilación: marco de concreto con seis celosías.
  bloque('cement',hormigon,5.6,10.5,5.7,16.6,0,.3,0x8f8b80)
  for(const a of [6.95,9.15])for(let k=0;k<3;k++){
   const y=6.1+k*3.5
   pa('solid',nivel?0x3f403e:0x6b6b65,a,y,1.86,3.05,.32)
   if(!nivel)continue
   for(let j=0;j<(det?15:7);j++)pa('solid',0x8b8a81,a,y+.06+j*3/(det?15:7),1.86,det?.1:.22,.35)
  }
  for(const y of [7.9,10.6])ventanaAndino(eje,nivel,14,y,1.15,1.25)
  if(det){
   varilla(b,'steel',0x8c8c88,p(11,17.6,-.5),p(11,18.9,-.5),.17,.17,8)
   varilla(b,'steel',0x8c8c88,p(11,18.8,-.5),p(10.1,19.1,-.1),.17,.2,8)
  }
 }
 if(i===5)for(const y of [7.9,10.6])ventanaAndino(eje,nivel,1.7,y,1.15,1.25)
 if(i===6){
  cajonAndino(q,nivel,5.2,16.2,9.7,13.9,4)
  if(nivel)for(const [s,y,w,h] of [[2.8,13.75,3.9,.1],[.86,11.6,.1,2.2],[4.7,11.6,.1,2.2]])pa('solid',0x71412f,s,y,w,h,.03)
  if(det)caja(0x35506a,L-1.1,5.7,0,.75,.24,.05)
 }
 if(i===5||i===6){
  // Cubierta inclinada y toldos verdes de la terraza de comidas.
  const [a,z]=ingleteAndino(ring,i,6)
  b.face('solid',[p(0,17.1,.02),p(L,17.1,.02),p(z,19.1,-6),p(a,19.1,-6)],0x9a9c95)
  b.face('solid',[p(a,19.1,-6),p(z,19.1,-6),p(z,16.4,-6),p(a,16.4,-6)],0x8b8d87)
  b.face('solid',i===5?[p(0,17.1,.02),p(a,19.1,-6),p(a,17,-6)]:[p(L,17.1,.02),p(z,19.1,-6),p(z,17,-6)],0x8b8d87)
  const S=i===5?L:9
  if(nivel)b.face('solid',[p(0,16.55,.75),p(S,16.55,.75),p(S,17.12,-.1),p(0,17.12,-.1)],0x9cab4e)
 }
 if(i===12||i===13){
  // La pantalla dobla con el quiebre del muro.
  const s=i===12?3.75:2.95,w=i===12?4.9:5.9
  caja(0x141417,s,9.75,0,w,4.5,.3)
  if(nivel)avisoAndino(eje,'pantalla',s,9.85,w-(i===12?.02:.1),4.3,.32,i===12?.546:0,i===12?1:.546)
  else pa('solid',0x642432,s,9.85,w,4.3,.32)
 }
 yield
}
// Costado de la torre: ventanas pequeñas sobre la hilada baja, faja negra de
// comidas, viga de concreto, galería clara y celosía de equipos.
function* pasoAndino(q,i,L,nivel){
 const {p,pa,caja,tela,plano,bloque}=q,det=nivel>1
 if(i<20){tela('clay',rojo,0,L,-1,14.9);if(L>4)cornisaAndino(q,nivel,0,L,14.9);return}
 const c=27,z=33
 tela('clay',rojo,0,c,-1,14.9);tela('clay',rojo,c,z,2.6,14.9);tela('clay',rojo,z,L,2.6,7.55)
 cornisaAndino(q,nivel,0,z,14.9)
 if(nivel)for(let s=8.25;s<z;s+=8.25)pa('solid',0x71412f,s,-1,.09,15.2,.03)
 pa('solid',0x272527,(c+L)/2,-2,L-c,1.5,-1.35)
 pa('glass',0x51534f,(c+L)/2,-.55,L-c,3.15,-1.35)
 if(nivel){
  plano(0x57483f,c,L,-1.35,0,2.6)
  q.lado('clay',rojo,c,-1.5,2.6,0,-1.35)
  for(let s=c+.4;s<L;s+=4.7){
   caja(0x272528,s,-1.6,-1.32,.44,4.2,.3)
   if(det)pa('warm',0xffe6bd,s+2.4,2.35,2.2,.05,-1.3)
  }
 }
 for(let s=5;s<L-1;s+=2.02)ventanaAndino(q,nivel,s,4.95,1.05,1.2)
 yield
 const m=(z+L)/2,w=L-z
 pa('solid',0x242528,m,7.55,w,3.35,.05)
 bloque('cement',hormigon,z,L,10.9,11.9,0,.55,0x8f8b80)
 pa('glass',0x7f8b8d,m,11.9,w,3.3,.08)
 bloque('cement',hormigon,z,L,15.2,16.4,0,.42,0x8f8b80)
 if(!nivel)return
 const n=Math.round(w/1.6)
 for(let j=0;j<=n;j++){
  const s=z+j*w/n
  pa('solid',0x1b1b1d,s,7.55,.07,3.35,.08)
  pa('solid',0xd5d4cb,s,11.9,.085,3.3,.13)
 }
 for(const y of [8.6,9.75])pa('solid',0x1b1b1d,m,y,w,.055,.085)
 for(const y of [12.95,14.3])pa('solid',0xd5d4cb,m,y,w,.07,.135)
 if(det)for(let j=0;j<6;j++)pa('warm',0xffe0a8,z+1.8+j*3.7,10.3,.16,.12,.09)
 yield
}
// Volúmenes que sobresalen de la cubierta general, en coordenadas de la
// ciudad y con el mismo sentido de giro de la huella.
function* volumenesAndino({T,b,ejes,nivelado,ring,nivel}){
 const punto=(i,s,d)=>{
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l
  return [x+u*s+v*d,z+v*s-u*d]
 }
 const esquina=(i,r)=>{const [s]=ingleteAndino(ring,i,r);return punto(i,s,-r)}
 function volumen(pts,y,Y,m,c,tapa){
  for(let j=0;j<pts.length;j++){
   const [x,z]=pts[j],[X,Z]=pts[(j+1)%pts.length],l=Math.hypot(X-x,Z-z)
   const e=ejes(x,z,(X-x)/l,(Z-z)/l,nivelado)
   piezasAndino(b,e).tela(m,c,0,l,y,Y)
   if(m==='clay')cornisaAndino(e,nivel,0,l,Y)
  }
  for(const [i,j,k] of T.ShapeUtils.triangulateShape(pts.map(r=>new T.Vector2(...r)),[]))
   b.face('solid',[k,j,i].map(t=>[pts[t][0],nivelado(pts[t][0],Y,pts[t][1]),pts[t][1]]),tapa)
 }
 const techo=0x9c9a92
 volumen([punto(0,8.7,0),punto(0,32,0),punto(0,32,-24),punto(0,8.7,-24)],16.34,20.9,'clay',rojo,techo)
 volumen([punto(31,.9,0),ring[0],punto(0,8.7,0),punto(0,8.7,-10),punto(31,.9,-9)],16.34,20.2,'clay',rojo,techo)
 volumen([punto(0,32,-1.5),esquina(1,1.5),esquina(2,1.5),punto(2,10,-1.5),punto(2,10,-15),punto(0,32,-19)],16.1,20.3,'clay',rojo,techo)
 yield
 volumen([ring[3],ring[4],punto(4,5.5,0),punto(3,0,-5.5)],14.9,20.4,'clay',rojo,techo)
 volumen([punto(4,5.5,0),punto(4,10.6,0),punto(4,10.6,-4),punto(4,5.5,-4)],14.9,17,'clay',rojo,techo)
 volumen([punto(4,10.6,0),punto(4,11.6,0),punto(4,11.6,-4),punto(4,10.6,-4)],14.9,17.6,'clay',rojo,techo)
 // Último piso acristalado, continuo por detrás de la portada oriental.
 volumen([punto(4,11.6,-.3),esquina(5,.3),esquina(6,.3),esquina(7,.3),punto(8,1.5,-.3),punto(12,3.4,-.3),esquina(13,.3),punto(14,.5,-.3),punto(14,9,-14),punto(4,11,-22)],14.9,17.1,'solid',0x4d5254,0x90938d)
 volumen([punto(20,33,-2.6),punto(20,54,-2.6),punto(20,54,-14),punto(20,33,-14)],16.3,19.2,'solid',0x8d918e,0x7c807d)
 if(!nivel)return
 yield
 const e=(i,s)=>{const [x,z]=ring[i],[X,Z]=ring[i+1],l=Math.hypot(X-x,Z-z);return ejes(x,z,(X-x)/l,(Z-z)/l,nivelado)}
 // Celosía de la planta de equipos.
 const paso=e(20)
 for(let y=16.6;y<19.1;y+=.36)paso.pa('solid',0x666b69,43.5,y,20.9,.1,-2.55)
 // Ojos de buey del torreón y antena parabólica.
 for(const [i,s] of [[3,3.05],[4,2.75]]){
  const {p}=e(i),aro=(a,r,d)=>p(s+r*Math.cos(a),18.05+r*Math.sin(a),d)
  for(let k=0;k<14;k++){
   const a=k*Math.PI/7,A=a+Math.PI/7
   b.face('solid',[aro(a,.92,.05),aro(A,.92,.05),aro(A,.76,.05),aro(a,.76,.05)],0x6e4031)
   b.face('solid',[aro(a,.76,.045),aro(A,.76,.045),aro(0,0,.045)],0x3b3c3c)
  }
  if(nivel>1)for(let k=-3;k<=3;k++)e(i).pa('solid',0x62635f,s,18.02+k*.2,2*Math.sqrt(.56-(k*.2)**2),.06,.06)
 }
 // El plato mira al occidente y hacia arriba. h es su fondo parabólico.
 const {p}=e(4),plato=(a,r)=>{const h=.16*r*r,x=r*Math.cos(a),y=r*Math.sin(a);return p(3+.8*x+.42*h,22.5+.6*x*.7+.64*h+.1*y,-2.4+y-.3*h)}
 for(let k=0;k<16;k++)for(const [r,R] of [[0,1.2],[1.2,2.4]]){
  const a=k*Math.PI/8,A=a+Math.PI/8
  b.face('solid',r?[plato(a,r),plato(a,R),plato(A,R),plato(A,r)]:[plato(a,0),plato(a,R),plato(A,R)],k%2?0xb9b8ae:0xa9a89f)
 }
 varilla(b,'solid',0x85857f,p(3,20.3,-2.4),p(3,22.5,-2.4),.16,.12,7)
 yield
}
// Antejardines. Las terrazas de los accesos quedan a nivel y se suben por
// gradas. El caminante, las colisiones y las piezas comparten estos trazos.
const nivelMedio=()=>(altura(427.8,1057.7)+altura(534.8,1007.1))*.5
const gradasNorte=[
 {y:.8,a:[466.5,973.7],b:[476.4,973.4],n:4,l:1.5},
 {y:.8,a:[442.5,1002.1],b:[438.7,1001.45],n:10,l:3.1},
 {y:1.92,a:[521.2,989.57],b:[532.6,990.76],n:7,l:2.4},
 {y:1.92,a:[541,995],b:[550.3,1004.3],n:7,l:2.7}
]
// Unir los descansos a los mismos vértices del primer peldaño.
const terrazasNorte=[
 {y:.8,borde:[[442.6,1002.1],gradasNorte[1].a,gradasNorte[1].b,[438.4,1001.4],[441.2,993],[443,988],[448.3,988],[461.2,978.4],[466.3,973.7],gradasNorte[0].a,gradasNorte[0].b,[476.5,973.4],[476.5,976.05],[474.8,976],[443.2,999.5]]},
 {y:1.92,borde:[[517.2,994.2],[517.7,989.2],gradasNorte[2].a,gradasNorte[2].b,[533,990.8],[540.5,994.5],gradasNorte[3].a,gradasNorte[3].b,[550.5,1004.5],[552.8,1011],[554.6,1019],[550.8,1019.8],[544.4,1019.1],[540.6,1014.2],[544.2,1011.2],[538.2,1004.6],[534.8,1007.1],[530.8,1002.6],[531.8,995.6]]}
]
// Muros de granito que no se pueden cruzar, [x,z] a [x,z] y altura sobre la terraza.
const murosNorte=[
 [[438.3,1001.5],[441.2,993],.8,.3],[[441.2,993],[443,988],.8,.3],[[443,988],[448.3,988],.8,.12],[[448.3,988],[461.2,978.4],.8,.12],[[461.2,978.4],[466.3,973.7],.8,.12],
 [[517.2,993.9],[517.7,989.1],1.92,.75],[[517.7,989.1],[521.1,989.5],1.92,.75],[[532.7,990.8],[540.9,994.8],1.92,.2],[[550.4,1004.5],[552.8,1011],1.92,.2],[[552.8,1011],[554.6,1019],1.92,.2]
]
// Macizos: borde interior a su cota, borde exterior a ras del andén.
const macizosNorte=[
 {y:.72,dentro:[[443.1,987.9],[448.3,987.9],[455,982.9],[461.2,978.3],[466.2,973.6]],fuera:[[443.2,987.4],[446,980],[452.4,964.2],[459.4,963.3],[466.2,965.8]],n:330},
 {y:1.75,dentro:[[533,990.9],[536.8,992.6],[540.7,994.7]],fuera:[[533.2,989.6],[538.2,990.6],[542.2,992.9]],n:64},
 {y:1.75,dentro:[[550.6,1004.4],[552.8,1011],[554.7,1019]],fuera:[[554.3,1003.4],[557.7,1010.6],[557.3,1019]],n:150},
 {y:1.5,dentro:[[512.5,988.4],[517.6,989],[521.1,989.4]],fuera:[[512.8,985],[517.2,986.2],[521,987.3]],n:60},
 {y:.95,dentro:[[478.3,972.5],[491.3,977],[503.3,981.4],[511.4,984.2]],fuera:[[479,970.6],[492,975.1],[504,979.5],[512.1,982.3]],n:120},
 {y:-.75,dentro:[[421.9,1079.6],[423.2,1069.5],[424.4,1059.8]],fuera:[[418.7,1079.2],[420.3,1069.2],[422.3,1059.5]],n:170},
 {y:1.02,plano:1,dentro:[[439.45,1001.2],[442.4,994.2],[443.9,989.7],[446.6,989.6]],fuera:[[438.7,1001.2],[441.4,993.2],[443.2,988.4],[446.6,988.2]],n:60},
 {y:.5,plano:1,c:0x8d5743,dentro:[[482.1,1100.2],[473.5,1107.1]],fuera:[[483.2,1101.6],[474.6,1108.5]],n:46},
 {y:-.35,dentro:[[444.6,1105.6],[437,1103.2]],fuera:[[444.5,1108.3],[436.2,1107.2]],n:70}
]
function dentroDe(borde,x,z){
 let si=false
 for(let i=0,j=borde.length-1;i<borde.length;j=i++){
  const [a,c]=borde[i],[d,e]=borde[j]
  if(c>z!==e>z&&x<(d-a)*(z-c)/(e-c)+a)si=!si
 }
 return si
}
// La cámara recorre una rampa por los centros de las huellas. Interpolar
// entre las mismas cotas que usa la malla, sin sumar dos veces la pendiente.
for(const tramo of gradasNorte){
 const {a,b}=tramo,dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)
 const pasamanos=tramo.n>9?.35:tramo.n>4?L*.42:.4
 Object.assign(tramo,{L,u:dx/L,v:dz/L,paso:.96*tramo.l/(tramo.n-1),pasamanos})
}
function apoyoNorte(x,z){
 for(const {y,a,l,n,L,u,v,paso} of gradasNorte){
  const s=(x-a[0])*u+(z-a[1])*v,d=(x-a[0])*v-(z-a[1])*u
  if(s<0||s>L||d< -paso*.5||d>=l)continue
  const arriba=y+nivelMedio(),abajo=altura(x+v*(l-d),z-u*(l-d))+.3
  const borde=paso*(n-1)
  const t=d<=borde?(d/paso+.5)/n:1-.5*(l-d)/(l-borde)/n
  return Math.max(0,arriba+(abajo-arriba)*t-altura(x,z)-.3)
 }
 for(const t of terrazasNorte)if(dentroDe(t.borde,x,z))return Math.max(0,t.y+nivelMedio()-altura(x,z)-.3)
 return 0
}
function obstaculosNorte(agregar){
 const tramo=([x,z],[X,Z],w=.22)=>agregar((x+X)/2,(z+Z)/2,Math.hypot(X-x,Z-z),w,Math.atan2(Z-z,X-x))
 for(const [a,b] of murosNorte)tramo(a,b)
 for(const {a,u,v,pasamanos,l} of gradasNorte){
  const x=a[0]+u*(pasamanos+.065),z=a[1]+v*(pasamanos+.065)
  tramo([x-.35*v,z+.35*u],[x+l*v,z-l*u],.19)
 }
 for(const {dentro,fuera} of macizosNorte){
  for(let i=1;i<fuera.length;i++){tramo(fuera[i-1],fuera[i]);if(dentro[0][0]===478.3||dentro[0][0]===421.9)tramo(dentro[i-1],dentro[i])}
  tramo(dentro[0],fuera[0]);tramo(dentro.at(-1),fuera.at(-1))
 }
 for(const [x,z,r] of tamboresNorte)agregar(x,z,r*1.8,r*1.8,.5)
}
const tamboresNorte=[[448.1,990.7,1.25,.8,3.7],[515.3,990.9,1.8,1.2,8.9]]
function* antejardinesAndino({T,b,ejes,nivelado,nivel}){
 const det=nivel>1,P=([x,z],y)=>[x,nivelado(x,y,z),z]
 // Cota del andén expresada en el sistema nivelado.
 const anden=([x,z],h=.31)=>altura(x,z)+h-nivelMedio()
 for(const {y,borde} of terrazasNorte)for(const t of T.ShapeUtils.triangulateShape(borde.map(r=>new T.Vector2(...r)),[]))
  b.face('paving',t.reverse().map(k=>P(borde[k],y)),0x87878b,t.flatMap(k=>[borde[k][0]/3.4,borde[k][1]/3.4]))
 yield
 if(!nivel){
  // De lejos basta la mancha verde.
  for(const {y,dentro,fuera,plano} of macizosNorte)for(let j=1;j<dentro.length;j++){
   const suelo=[P(dentro[j-1],y),P(dentro[j],y),...[fuera[j],fuera[j-1]].map(o=>P(o,plano?y:anden(o,.62)))]
   b.face('grass',suelo,0x7fae72,suelo.flatMap(([x,,z])=>[x/6.3,z/6.3]))
  }
  return
 }
 for(const [a,c,y,alto] of murosNorte){
  const L=Math.hypot(c[0]-a[0],c[1]-a[1]),u=(c[0]-a[0])/L,v=(c[1]-a[1])/L,e=ejes(a[0],a[1],u,v,nivelado)
  const q=piezasAndino(b,e)
  q.bloque('solid',granito,0,L,y-3.2,y+alto,-.13,.09,0x4a494b)
  if(!det)continue
  for(let k=1;k<4;k++)e.pa('solid',0x1f1f21,L/2,y+alto-k*.78,L,.016,.095)
  for(let s=1.2;s<L;s+=1.45)e.pa('solid',0x1f1f21,s,y-3,.016,3+alto-.05,.095)
 }
 yield
 for(const {y,a,n,l,L,u,v,paso,pasamanos} of gradasNorte){
  const e=ejes(a[0],a[1],u,v,nivelado),{p}=e
  const cota=(s,k)=>{const o=[a[0]+u*s+v*l,a[1]+v*s-u*l];return y+(anden(o,.3)-y)*k/n}
  const tramos=Math.max(1,Math.round(L/4))
  for(let j=0;j<tramos;j++)for(let k=1;k<=n;k++){
   const s=L*j/tramos,S=L*(j+1)/tramos,d=(k-1)*paso,D=k===n?l:k*paso
   b.face('solid',[p(s,cota(s,k),d),p(s,cota(s,k-1),d),p(S,cota(S,k-1),d),p(S,cota(S,k),d)],0x4b4a4b)
   if(k<n)b.face('paving',[p(s,cota(s,k),d),p(S,cota(S,k),d),p(S,cota(S,k),D),p(s,cota(s,k),D)],k%2?0x77777b:0x7e7e81,[s/3,d/3,S/3,d/3,S/3,D/3,s/3,D/3])
   if(det)b.face('solid',[p(s,cota(s,k-1)-.03,d+.006),p(s,cota(s,k-1),d+.006),p(S,cota(S,k-1),d+.006),p(S,cota(S,k-1)-.03,d+.006)],0x9b9a97)
  }
  for(const s of [0,L])b.face('solid',[p(s,y,-.02),p(s,y-2.6,-.02),p(s,y-2.6,l),p(s,cota(s,n)+.02,l)],granito)
  if(!det)continue
  // Pasamanos de acero en mitad de la grada y junto al muro.
  const s=pasamanos
  for(const t of [0,.13]){
   varilla(b,'steel',0xb5b4ad,p(s+t,y+.94,-.35),p(s+t,cota(s,n)+.94,l),.028,.028,6)
   if(!t)for(const [d,k] of [[-.35,0],[l*.5,n/2],[l,n]])varilla(b,'steel',0xa6a59f,p(s,cota(s,k)-.1,d),p(s,cota(s,k)+.95,d),.027,.027,6)
  }
  yield
 }
 for(const [x,z,r,y,Y] of tamboresNorte){
  const n=nivel>1?18:10
  for(let k=0;k<n;k++){
   const a=k*2*Math.PI/n,A=(k+1)*2*Math.PI/n,f=t=>[x+r*Math.cos(t),z+r*Math.sin(t)],s=r*a/2.5,S=r*A/2.5
   b.face('cement',[P(f(a),y-2),P(f(a),Y),P(f(A),Y),P(f(A),y-2)],0xaaa69b,[s,0,s,(Y-y+2)/2.5,S,(Y-y+2)/2.5,S,0])
   b.face('solid',[P(f(a),Y),P(f(A),Y),P([x,z],Y)],0x7f7b72)
  }
 }
 yield
 for(const [m,{y,dentro,fuera,n,plano,c=granito}] of macizosNorte.entries()){
  const borde=(o,h)=>plano?y+h-.62:anden(o,h)
  for(let j=1;j<dentro.length;j++){
   const [A,B,C,D]=[dentro[j-1],dentro[j],fuera[j],fuera[j-1]]
   const suelo=[P(A,y),P(B,y),P(C,borde(C,.62)),P(D,borde(D,.62))]
   b.face('grass',suelo,0x8fbf80,suelo.flatMap(([x,,z])=>[x/6.3,z/6.3]))
   b.face('solid',[P(D,borde(D,.7)-(plano?1.3:.8)),P(D,borde(D,.7)),P(C,borde(C,.7)),P(C,borde(C,.7)-(plano?1.3:.8))],c)
   if(det)b.face('solid',[P(A,y-1.6),P(A,y),P(B,y),P(B,y-1.6)],c)
  }
  for(const k of [0,dentro.length-1])b.face('solid',[P(dentro[k],y-2),P(dentro[k],y),P(fuera[k],borde(fuera[k],.66)),P(fuera[k],borde(fuera[k],.66)-1.2)],c)
  yield
  const partes=dentro.length-1,total=det?n:Math.ceil(n/7)
  for(let i=0;i<total;i++){
   if(i&&i%24===0)yield
   const az=(i*.61803+m*.37)%1,t=((i*.75487+.13)%1),h=az*partes,j=Math.min(partes-1,h|0),f=h-j
   const mezcla=(a,c,k)=>[a[0]+(c[0]-a[0])*k,a[1]+(c[1]-a[1])*k]
   const o=mezcla(mezcla(dentro[j],dentro[j+1],f),mezcla(fuera[j],fuera[j+1],f),.07+.86*t)
   const alto=y+(borde(o,.62)-y)*(.07+.86*t),especie=m===0?(t<.35?0:t<.62?1:2):m===5?(t<.7?0:1):m===4?(i%3?0:1):m===6?(i%4?2:0):m===8?i%3:1
   planta(o,alto-.05,i,especie,m)
  }
  yield
 }
 // Arbustos redondeados, gramíneas altas y cubresuelo.
 function planta([x,z],y,i,especie,m){
  const giro=i*2.399,w=[.95,.62,.85][especie]*(det?1:2.1),h=[1.3,1.35,.62][especie]*(.75+.5*((i*.377)%1))*(m===5?1.3:1)
  const tonos=[[0x7d9a5a,0x6b8a50,0x89a560],[0xa9b96a,0x95ab5e,0xb7bf74],[0x8fae5c,0xb3b65a,0x7d9e55]][especie]
  for(let k=0;k<(especie===0&&det?3:2);k++){
   const a=giro+k*Math.PI/(especie===0&&det?3:2),u=w*Math.cos(a),v=w*Math.sin(a),i2=.22*(k?1:-1)
   b.face('ash',[P([x-u,z-v],y),P([x-u*1.1+v*i2,z-v*1.1-u*i2],y+h),P([x+u*1.1+v*i2,z+v*1.1-u*i2],y+h*.94),P([x+u,z+v],y)],tonos[(i+k)%3])
  }
 }
}
// Terraza ciega frente a los locales de la 12: muro de granito y reja de ramas.
function terrazaDoce(q,nivel,L){
 const {pa,caja,cara,bloque}=q,d=3.2,y=.5
 bloque('solid',granito,1.2,L+.3,y-3,y+.12,0,d,0x5d5d60)
 if(!nivel)return
 caja(0x37302d,L/2+.7,y+.12,d-.16,L-1.2,.08,.1)
 caja(0x37302d,L/2+.7,y+1.18,d-.16,L-1.2,.05,.1)
 const n=nivel>1?92:30,l=(L-1.3)/n
 for(let k=0;k<n;k++){
  const s=1.4+l*(k+.5),a=.09*Math.sin(k*2.7),w=l*(.3+.12*Math.cos(k*1.9))
  const Y=y+1.2+.12*Math.sin(k*4.1)
  cara('solid',[[s-w,y+.14,d-.1],[s-w+a,Y,d-.1],[s+w+a,Y,d-.1],[s+w,y+.14,d-.1]],0x3d3532)
 }
 if(nivel>1){
  for(let s=2;s<L;s+=1.5)pa('solid',0x1f1f21,s,y-3,.016,3.05,d+.01)
  for(const h of [.75,1.5])pa('solid',0x1f1f21,L/2+.7,y-h,L-1,.016,d+.01)
 }
}

// Fachadas del Centro Empresarial Andino. Se dibujan sobre el eje de cada
// tramo para que el detalle siga la huella aunque cambie la orientación.
function* frenteEmpresarial({T,mats,b,eje,i,L,m,det,nivel,H,rojo,antracita,caliza,oficina}){
 const {p,pa,caja}=eje
 const ancho=L,medio=m,prof=.075
 const oscuro=0x29292b,metal=0x4c4b49,marco=0x625d56,vidrio=0x49565a
 const ladrillo=rojo||0xb45b42
 const piedra=caliza||0xbab3a6
 const placa=(s,y,w,h,d,c)=>pa('solid',c,s,y,w,h,d)
 const moldura=(s,y,w,h,c,d=.13)=>caja(c,s,y,d,w,h,.12)
 const ventana=(s,y,w,h,d=.095)=>{
  pa('glass',vidrio,s,y,w,h,d)
  // marco perimetral fino y dos montantes: el hueco se lee desde la calle.
  placa(s,y,w,.075,d+.024,marco);placa(s,y+h-.075,w,.075,d+.024,marco)
  placa(s-w/2+.035,y+.04,.07,h-.08,d+.024,marco)
  placa(s+w/2-.035,y+.04,.07,h-.08,d+.024,marco)
  if(w>1.25)placa(s,y+.07,.047,h-.14,d+.031,marco)
 }
 if(oficina){
  // El Centro Empresarial tiene una altura continua de diez plantas; ladrillo
  // a soga en los testeros y muro cortina vertical en el frente principal.
  pa('clay',ladrillo,medio,.14,ancho,H-.28,0,3.42)
  caja(0x6e6254,medio,.13,-.025,ancho,.18,.13)
  caja(0x6e6254,medio,H-.24,-.025,ancho,.15,.14)
  const fachadaVidriada=i===5
  const paso=3.4,filas=Math.max(1,Math.ceil((H-3.65)/paso))
  if(fachadaVidriada){
   // Muro cortina de la fachada larga: bandas de ladrillo entre plantas,
   // montantes oscuros y aletas claras profundas como en las vistas de juego.
   const n=Math.max(2,Math.ceil(ancho/3.38)),bay=ancho/n
   for(let r=0;r<filas;r++){
    const y=.34+r*paso,alto=Math.min(2.55,H-y-.36)
    if(alto<=.25)continue
    for(let j=0;j<n;j++){
     const s=bay*(j+.5),puerta=r===0&&j===Math.floor(n/2)
     if(puerta){
      const acceso=Math.min(2.26,bay*.76)
      ventana(s,.28,Math.min(1.9,bay*.64),2.48,-.34)
      caja(oscuro,s-acceso/2+.045,.18,-.31,.09,3.36,.24)
      caja(oscuro,s+acceso/2-.045,.18,-.31,.09,3.36,.24)
      caja(oscuro,s,3.46,-.31,acceso,.19,.24)
      caja(metal,s,.27,-.389,.055,2.51,.045,'steel')
      moldura(s,2.9,Math.min(2.55,bay*.88),.14,0xb6ad9e,-.24)
      caja(0xc9c3b5,s,3.08,-.13,Math.min(2.8,bay*.94),.31,.37)
      if(det){
       caja(0x202125,s,3.43,-.16,Math.min(3.24,bay*1.12),.43,.18)
       if(typeof insignia==='function'){
        insignia(T,mats)
        pa('oroAndino',0xffffff,s,3.49,Math.min(3.02,bay*1.02),.31,.04,1,[.998,.002,.998,.998,.002,.998,.002,.002])
       }
      }
     }else ventana(s,y,bay*.77,alto,.144)
     // Travesaño de losa entre los pisos y línea de remate de cada vano.
     moldura(s,y+alto+.075,bay,.12,piedra,-.04)
     placa(s,y-.12,bay*.94,.045,-.063,oscuro)
    }
   }
   // Aletas de concreto marfil, espaciadas por crujías, vuelan sobre el vidrio.
   for(let j=0;j<=n;j++){
    const s=j*bay
    caja(0xc8c3b8,s,.16,-.15,.19,H-.32,.39)
    caja(0x8d8981,s,.16,.245,.055,H-.32,.055)
   }
   caja(0xd5cec0,medio,.14,.18,ancho,.18,.54)
  }else{
   // Testeros de ladrillo aparente, huecos profundos y antepechos de concreto.
   const n=Math.max(1,Math.ceil(ancho/3.25)),bay=ancho/n
   for(let r=0;r<filas;r++){
    const y=.41+r*paso,alto=Math.min(1.82,H-y-.42)
    if(alto<=.25)continue
    for(let j=0;j<n;j++){
     const s=bay*(j+.5)
     if(r===0){
      ventana(s,.42,bay*.78,Math.min(2.65,H-.9),.15)
      moldura(s,.32,bay*.91,.14,piedra,-.08)
     }else{
      caja(oscuro,s,y-.08,0,bay*.88,alto+.16,.12)
      ventana(s,y,bay*.66,alto,.144)
      moldura(s,y-.085,bay*.78,.115,piedra,-.04)
     }
    }
   }
  }
  // Esquinas pétreas y capiteles continuos anclan los dos acabados.
  for(const s of [.08,ancho-.08])caja(0x8b4537,s,.15,-.016,.13,H-.3,.16)
  if(nivel&&det&&i===5){
   // Portería protegida bajo la marquesina: jambas, vestíbulo, puerta doble,
   // tiradores, placa corporativa y plafón de luz cálida.
   const s=medio,w=Math.min(3.35,ancho*.32)
   caja(0xaaa292,s-w/2-.08,.18,-.35,.16,3.4,.24)
   caja(0xaaa292,s+w/2+.08,.18,-.35,.16,3.4,.24)
   caja(0xaaa292,s,3.39,-.35,w+.16,.18,.24)
   ventana(s,.31,w*.78,2.49,.22)
   for(const t of [-1,1])caja(0xa99e88,s+t*.13,.52,.26,.034,1.14,.04,'steel')
   caja(0x5b554d,s,2.93,-.21,w+.44,.16,.84)
   caja(0xd2c9b6,s,3.12,-.11,w+.59,.28,.73)
   if(det&&typeof insignia==='function'){
    insignia(T,mats)
    caja(0x202124,s,3.43,.07,7.05,.62,.22)
    letreroAndino(T,mats,eje,6,s,3.54,6.85,.39,.34)
   }
   for(let j=-2;j<=2;j++)caja(0xffe2af,s+j*.43,2.97,.43,.16,.025,.08,'warm')
   moldura(s,3.08,w+.72,.12,piedra,-.20)
  }
  // Cada fachada recibe base y cornisa corrida: sin depender de la cara vecina.
  yield
 }
}
