// El anillo y las colisiones se conservan en ciudad. Los índices corresponden
// a cada frente de calle, en orden de prioridad para colocar el acceso.
import {letrero} from './letrasTrazo.js'
import {T,mats} from './render.js'
import {ejesComercio} from './andino.js'
import {arbustoOnce} from './arborizacion.js'
import {frenteT,frentesT,obstaculosT,peatonalT} from './zonaT.js'
// ZARA: capitales estrechas y casi pegadas, de trazos muy gruesos y muy finos. Alto h, centrada en (x,y).
const letrasZara={
 Z:[.76,[[[0,.95],[.76,.95],[.76,1],[0,1]],[[.5,.96],[.76,.96],[.26,.04],[0,.04]],[[0,0],[.76,0],[.76,.05],[0,.05]],[[0,1],[.05,1],[.02,.72]],[[.76,0],[.71,0],[.75,.3]]]],
 A:[.86,[[[.1,0],[.14,0],[.45,.96],[.39,1]],[[.36,1],[.46,1],[.8,0],[.57,0]],[[.2,.3],[.66,.3],[.65,.345],[.215,.345]],[[0,0],[.25,0],[.25,.035],[0,.035]],[[.48,0],[.88,0],[.88,.035],[.48,.035]]]],
 R:[.82,[[[.1,0],[.31,0],[.31,1],[.1,1]],[[0,0],[.41,0],[.41,.035],[0,.035]],[[0,.965],[.42,.965],[.42,1],[0,1]],[[.31,.96],[.5,.96],[.62,.9],[.5,1],[.31,1]],[[.48,1],[.66,.92],[.7,.75],[.66,.58],[.48,.49],[.53,.58],[.52,.9]],[[.31,.49],[.48,.49],[.5,.53],[.31,.53]],[[.36,.51],[.55,.51],[.86,0],[.62,0]]]]
}
function marcaZara(g,x,y,h){
 let u=x-h*(.76+.86+.82+.86-.24)/2
 for(const c of 'ZARA'){
  const [w,l]=letrasZara[c]
  for(const p of l){g.beginPath();for(const [i,[a,b]] of p.entries())i?g.lineTo(u+a*h,y+h/2-b*h):g.moveTo(u+a*h,y+h/2-b*h);g.closePath();g.fill()}
  u+=(w-.08)*h
 }
}

const locales=new Map([
 [992087462,['ZARA',[2,1],'moda']],
 [1064592641,['',[2],'moda']],
 [2146367246,['PULL&BEAR',[3],'moda']],
 [214105348,['',[2],'moda']],
 [408348611,['Stradivarius',[5],'moda']],
 [1838557696,['',[3],'moda']],
 [1610109199,['',[2,3],'moda']],
 [1048792050,['PSYCHO BUNNY',[3,2],'moda']],
 [1584078495,['adidas',[1],'moda']],
 [1868461856,['',[3],'moda']],
 [2145980858,['NIKE',[3,2],'moda']],
 [2084147019,['',[1],'moda']],
 [2032477431,['',[2],'moda']],
 [281552438,['',[2],'moda']],
 [629330485,['',[3],'moda']],
 [442394611,['',[2],'moda']],
 [627023432,['',[1,2],'terraza']],
 [1637749007,['',[6,2],'terraza']],
 [1363913662,['',[2,7,5,3],'terraza']],
 [1326781346,['',[6],'terraza']],
 [1569028296,['',[8,2],'terraza']],
 [1530557517,['',[0],'moda']],
 [621912679,['Massimo Dutti',[14,1],'moda']],
 [1533099458,['Bershka',[0],'moda']],
 [1069498470,['BIMBA Y LOLA',[1,0],'moda']],
 [1341822765,['',[2,3,5,0],'moda']],
 [1899362971,['',[1],'moda']],
 [889695749,['',[1],'moda']],
 [1005116789,['',[1],'moda']],
 [1678181701,['',[3,8,10,12,13,1],'moda']],
 [765041647,['',[0,1],'moda']],
 [679914549,['',[0],'moda']],
 [1750139911,['',[0],'moda']],
 [313833067,['',[1],'moda']],
 [386598390,['',[2],'moda']],
 [1953096273,['',[1,0],'terraza']],
 [2021907370,['',[1],'terraza']],
 [292351480,['',[0],'terraza']],
 [1656283302,['',[3],'terraza']],
 [1385326686,['',[0],'terraza']],
 [2127157634,['',[1],'terraza']],
 [190104727,['MINISO',[0,1],'moda']],
 [156215397,['',[1],'terraza']],
 [1293227400,['',[2],'terraza']],
 [1568193155,['',[2],'terraza']],
 [664937168,['',[2],'terraza']],
 [1038878094,['',[1],'terraza']],
 [1044999989,['',[1],'terraza']],
 [390983214,['',[2],'moda']],
 [2064417424,['',[2],'moda']],
 [257051822,['',[2],'moda']],
 [828101925,['',[1],'terraza']],
 [1330178220,['',[2],'terraza']],
 [573938353,['',[2],'terraza']],
 [133279454,['',[2],'terraza']],
 [1001597463,['',[2],'terraza']],
 [3047440,['',[5],'terraza']],
 [1186396720,['Crepes & Waffles',[1],'terraza']],
 [1004977522,['',[3],'terraza']],
 [1944704764,['',[1],'terraza']],
 [1072805032,['',[0],'terraza']],
 [1459171201,['',[3],'terraza']],
 [7306898,['STUDIO F',[0],'moda']],
 [55840087,['',[0],'moda']],
 [1189948381,['',[7],'moda']],
 [1772502619,['',[0],'terraza']],
 [867748605,['',[0],'terraza']],
 [1673064498,['',[1],'terraza']],
 [1824485394,['',[1],'terraza']],
 [25329352,['',[5],'terraza']],
 [658912500,['',[12],'terraza']],
])
const atlantis=841219340,retiro=2014804331,patios=[751728450,1329004028]
export const reemplazosRosa=new Set([atlantis,retiro,...patios,...locales.keys()])

// Las rampas de acceso de Atlantis y El Retiro sólo existen con su modelo a mano.
// Cuando el predio se dibuja desde fotos no llega aquí y el paso queda a nivel.
const conEscalera=new Set()
// El modelo de fotos de Atlantis dejaba la entrada a ras: aquí van su escalinata y sus muros de granito con seto
// sobre la Calle 81. s=0 en el centro de la escalera y d hacia la calle, en el rumbo de la fachada norte.
let conGrada=false
const ATL={x:263.45,z:1220.8,u:.99498,v:.09999},MUROS_ATL=[[-18,-7],[7,27]],GRADA=3.6
const enAtl=(s,d)=>[ATL.x+ATL.u*s+ATL.v*d,ATL.z+ATL.v*s-ATL.u*d]
function gradaAtlantis(b){
 const a=Math.atan2(ATL.v,ATL.u),caja=(c,s,y,d,w,h,l,m='solid')=>{const [x,z]=enAtl(s,d);b.box(m,c,x,y+h/2,z,w,h,l,a)}
 for(let k=0;k<5;k++)caja(k%2?0x6d6b68:0x787672,0,-.1,(GRADA-k*.34-2)/2,13.6,.54+k*.15,GRADA-k*.34+2,k===4?'cement':'solid')
 for(const [e,f] of MUROS_ATL){
  const s=(e+f)/2,w=f-e
  caja(0x3a3a3c,s,-.1,1.1,w,1.15,2.2);caja(0x4d4d4f,s,1.05,1.1,w+.1,.07,2.3)
  for(let q=e+.5;q<f;q+=.95){const [x,z]=enAtl(q,1.5);arbustoOnce(b,x,z,.62,1.06)}
  for(let q=e+1.5;q<f;q+=1.5){const [x,z]=enAtl(q,2.215);b.box('solid',0x2a2a2c,x,.5,z,.02,1.05,.02,a)}
 }
 // Pasamanos amarillos, como en la foto.
 for(const s of [-6.5,-2.2,2.2,6.5]){
  const p=(d,y)=>{const [x,z]=enAtl(s,d);return [x,y,z]}
  b.rod('solid',0xd9a520,p(3.5,1.28),p(1.7,2),.028,.028,5);b.rod('solid',0xd9a520,p(3.5,.36),p(3.5,1.28),.025,.025,5);b.rod('solid',0xd9a520,p(1.7,1.04),p(1.7,2),.025,.025,5)
 }
}
export function* zonaRosa(b,t,n,d){
 // Una construcción cancelada debe conservar el apoyo del sector visible.
 const acceso=t.id==='1_5'?atlantis:t.id==='2_5'?retiro:null
 if(acceso){
  const activo=n===2&&d[1].some(p=>p[0]===acceso)
  const publicar=()=>{if(activo)conEscalera.add(acceso);else conEscalera.delete(acceso);if(acceso===atlantis)conGrada=n===2&&!activo}
  if(acceso===atlantis&&n===2&&!activo)gradaAtlantis(b)
  if(b.alCompletar)b.alCompletar(publicar)
  else publicar()
 }
 if(n!==2)return
 const ejes=ejesComercio(b)
 for(const [id,pisos,,ring] of d[1]){
  if(!reemplazosRosa.has(id))continue
  const datos={T,mats,b,ring,nivel:n,ejes}
  if(id===atlantis)yield* atlantisRosa(datos)
  else if(id===retiro)yield* retiroRosa(datos)
  else if(patios.includes(id))yield* patioAndino(b,ejes,ring)
  else if(frentesT.has(id))yield* frenteT(b,id,ring)
  else yield* localRosa(b,ejes,ring,id,pisos)
  yield
 }
 if(t.id==='2_5'){
  const e=ejes(548.7,1039,-37.8/Math.hypot(37.8,29.5),29.5/Math.hypot(37.8,29.5))
  for(const [s,d,w] of jardinesPasaje){
   e.caja(0x56504a,s,.15,d-.72,w,.65,1.44,'cement',true)
   e.caja(0xb8a582,s,.8,d-.85,w+.2,.107,1.7,'cement',true)
   e.caja(0x372e23,s,.91,d-.59,w-.21,.033,1.18)
   for(let j=0;j<w-.1;j+=.59){
    const [a,,z]=e.p(s-w*.5+.34+j,0,d+.26*Math.cos(j*2))
    arbustoOnce(b,a,z,.71+.21*Math.sin(j),.94)
   }
   const [x,,z]=e.p(s,0,d)
   b.rod('solid',0x574738,[x,.86,z],[x+.06,4.32,z],.113,.063,7)
   for(let j=0;j<5;j++){
    const [a,,c]=e.p(s+.84*Math.cos(j*2.51),0,d+.71*Math.sin(j*2.51))
    b.rod('solid',0x5a4838,[x,2.5+j*.18,z],[a,3.82+j*.32,c],.064,.034,6)
    arbustoOnce(b,a,c,1.95+j*.085,3.19+j*.26)
   }
   yield
  }
 }
 yield* terrazasT(b,t,n,d)
}

// Un atlas por distrito evita crear un material por letrero.
const avisos=['entrada 1','DECATHLON','DOLLARCITY','JUMBO','McDonald’s','RUNLAB',...new Set([...locales.values()].map(a=>a[0]).filter(Boolean))]
function inscripcion(e,nombre,s,y,w,h,d){
 if(!mats.letrasRosa){
  const c=document.createElement('canvas');c.width=768;c.height=avisos.length*96
  const g=c.getContext('2d');g.textBaseline='middle';g.textAlign='center'
  avisos.forEach((a,i)=>{
   g.fillStyle=a==='BIMBA Y LOLA'?'#ffee4f':'#fff8ed'
   g.font=a==='Crepes & Waffles'?'italic 80px Georgia':a==='Massimo Dutti'?'75px Georgia':'bold 87px Arial'
   letrero(g,a,384,48+i*96,744)
  })
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  mats.letrasRosa=new T.MeshBasicMaterial({map,alphaTest:.36})
 }
 const i=avisos.indexOf(nombre),a=1-(i+.015)/avisos.length,f=a-.97/avisos.length
 e.pa('letrasRosa',0xffffff,s,y,w,h,d,1,[1,f,1,a,0,a,0,f])
}
function* localRosa(b,ejes,ring,id,pisos){
 if(!mats.rosaVidrio)mats.rosaVidrio=new T.MeshPhongMaterial({vertexColors:true,envMap:mats.env,reflectivity:.44,transparent:true,opacity:.26,depthWrite:false})
 const [nombre,frentes,tipo]=locales.get(id),bar=tipo==='terraza'
 const destacado={NIKE:9.4,adidas:15.6,ZARA:11.8}[nombre]
 const niveles=Math.min(8,Math.max(2,pisos)),H=destacado||4.57+(niveles-1)*3.36
 const serie=(id%7),tono=[0xd6bba4,0xc9b597,0xefede5,0x565450,0xd5c6b9,0xbea596,0xd4a385][serie]
 const marco=[0x332c27,0x344442,0x1b1c1d,0x372923,0x584735,0x2a3434,0x453933][serie]
 const material=serie===0||serie===5?'clay':'cement'
 const puntos=ring.map(([x,z])=>new T.Vector2(x,z))
 for(const [k,j,i] of T.ShapeUtils.triangulateShape(puntos,[])){
  b.face('solid',[i,j,k].map(l=>[ring[l][0],H,ring[l][1]]),0x76746e)
 }
 for(let i=0;i<ring.length;i++){
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],L=Math.hypot(X-x,Z-z)
  if(L<.005)continue
  const e=ejes(x,z,(X-x)/L,(Z-z)/L),{pa,caja,p}=e,m=L/2
  const activo=frentes.includes(i)&&L>2.4,principal=frentes[0]===i
  if(!activo){
   pa(material,destacado?0x514e49:tono,m,-.17,L,H+.17,0,3.4)
   if(L>6)pa('solid',marco,m,H-.19,L,.2,.06)
   continue
  }
  if(destacado){
   pa('solid',0x262729,m,-.23,L,H+.23,-1.02)
   yield* tiendaInsignia({T,mats,b,marca:nombre,eje:e,L,H,principal,retorno:!principal})
   continue
  }
  const vanos=Math.max(1,Math.round(L/(bar?2.5:3.35))),w=L/vanos
  const puerta=Math.floor(vanos*(serie%3===1?.25:serie%3===2?.75:.5))
  pa('solid',0x332b28,m,-.25,L,4.74,-1.35)
  pa(material,tono,m,4.35,L,H-4.35,0,3.6)
  caja(marco,m,3.39,-1.37,L,1.04,1.73)
  caja(0x292828,m,H-.16,-.18,L,.2,.48)
  for(let j=0;j<vanos;j++){
   if(j&&j%4===0)yield
   const s=(j+.5)*w,acceso=j===puerta,base=acceso?.26:.52
   caja(0x746556,s,.05,-1.37,w,base-.05,1.56,'cement')
   caja(marco,s-w/2+.075,base,-1.35,.15,3.42-base,1.59)
   pa('glass',bar?0x453c32:0x5f6261,s,base,w-.13,3.41-base,-.98)
   if(acceso){
    for(const a of [-1,1]){
     caja(0x262323,s+a*.055,base,.05,.074,3.41-base,.13)
     caja(0xbaab8a,s+a*.19,1.16,.17,.052,.68,.11)
    }
    pa('glass',0x584d44,s,2.82,w-.15,.54,.10)
   }else{
    const madera=bar?0x77513c:0xb9aa98
    caja(madera,s,base,-.94,w*.78,.48,.61)
    if(bar){
     caja(marco,s,1.02,-.19,w,.09,.3)
     for(const t of [-1,1]){
      caja(0x363332,s+t*w*.22,2.6,-.5,.035,.82,.036)
      caja(0xc69154,s+t*w*.22,2.39,-.58,.39,.22,.29)
      pa('warm',0xffe6aa,s+t*w*.22,2.34,.29,.07,-.28)
     }
    }else{
     const c=[0xa0452c,0xc3aea1,0xd3ad64,0x253742,0xe4e1d8][(id+j)%5]
     for(const a of [-1,1])caja(0x25272d,s+a*.115,base+.52,-.64,.18,.7,.15)
     caja(c,s,base+1.22,-.7,.55,.76,.27)
     caja(0xdfc9af,s,base+2.01,-.63,.21,.26,.17)
     for(const a of [-1,1])caja(c,s+a*.34,base+1.59,-.64,.13,.37,.16)
    }
    pa('rosaVidrio',0xa6c1c6,s,base,w-.16,3.41-base,.1)
   }
   for(let k=1;k<niveles;k++){
    const y=4.48+(k-1)*3.36,B=serie===1||serie===3||serie===6
    const vent=B?w-.13:w*.69
    pa('glass',(j+k+serie)%5?0x47535a:0x8b8480,s,y+.27,vent,B?2.82:2.19,.06)
    pa('solid',marco,s,y+.27,.068,B?2.82:2.19,.12)
    if(!B)caja(marco,s,y+.16,.01,vent+.23,.12,.31)
    if(k===1&&bar){
     caja(0x343333,s,y,.01,w,.16,1.13)
     for(let l=0;l<w/.31;l++)pa('solid',marco,s-w/2+l*.31,y+.15,.047,.92,1.13)
     caja(marco,s,y+1.06,1.04,w,.064,.12)
    }
   }
  }
  if(nombre==='Crepes & Waffles'){
   caja(0xe4d9c9,m,4.35,0,L,H-4.36,.16,'cement')
   for(let j=1;j<L;j+=1.45){
    caja(0x674737,j,3.12,.09,.091,.1,2.68)
    caja(0x413833,j,2.68,2.29,.038,.47,.038)
    caja(0xffefb4,j,2.5,2.16,.27,.24,.27,'warm')
   }
  }
  if(bar||serie===4){
   const D=bar?1.83:1.06
   for(let j=0;j<vanos*3;j++){
    const color=j%2&&serie%2?0xebdec6:[0x6d302b,0x304336,0x202326,0x594438][id%4]
    const a=j*w/3,f=a+w/3
    b.face('solid',[p(a,3.06,D),p(a,3.57,.16),p(f,3.57,.16),p(f,3.06,D)],color)
    pa('solid',color,(a+f)/2,2.89,f-a,.18,D)
   }
  }else caja(0xd2c6aa,m,3.38,.25,L,.095,.62)
  if(nombre)inscripcion(e,nombre,m,3.61,Math.min(L*.89,8.7),.65,.39)
  else for(let j=0;j<vanos;j++)pa('warm',0xffd993,(j+.5)*w,3.79,.59,.043,.4)
  yield
 }
}
function* patioAndino(b,ejes,ring){
 // Jardineras de granito y lucernarios sobre las dos huellas de la plazoleta.
 for(let j=0;j<ring.length;j++){
  const [x,z]=ring[j],[X,Z]=ring[(j+1)%ring.length],L=Math.hypot(X-x,Z-z)
  const e=ejes(x,z,(X-x)/L,(Z-z)/L)
  e.caja(0x54504a,L/2,.09,-.57,L,.76,.61,'cement',true)
  e.caja(0xa29785,L/2,.85,-.63,L,.12,.82,'cement')
  for(let k=.5;k<L;k+=1.25){
   const [a,,d]=e.p(k,0,-.49)
   arbustoOnce(b,a,d,1+.35*Math.sin(k),.83)
  }
  yield
 }
 const [x,z]=ring[1],[X,Z]=ring[2],L=Math.hypot(X-x,Z-z),e=ejes(x,z,(X-x)/L,(Z-z)/L)
 e.caja(0x41443c,L/2,.71,-5.41,L-.56,.23,5.04)
 for(let j=0;j<8;j++){
  const s=.9+j*1.41
  e.caja(0x616f74,s,.94,-4.51,1.37,.14,3.7,'glass')
  e.caja(0xa6aaa4,s-.68,1.08,-4.51,.064,.07,3.71)
 }
 for(const s of [2.3,L-2.3]){
  const [a,,d]=e.p(s,0,-2.72)
  b.rod('solid',0x6d5544,[a,.86,d],[a,4.54,d],.17,.104,8)
  arbustoOnce(b,a,d,3.1,2.89)
  arbustoOnce(b,a+.39,d+.46,2.32,4.11)
 }
}
export function apoyoRosa(x,z){
 if(x<300&&conGrada){
  const s=(x-ATL.x)*ATL.u+(z-ATL.z)*ATL.v,d=(x-ATL.x)*ATL.v-(z-ATL.z)*ATL.u
  return Math.abs(s)<6.8&&d<GRADA&&d>-2?Math.min(.75,(GRADA-d)*.441):0
 }
 if(!conEscalera.has(x<300?atlantis:retiro))return 0
 if(x<300){
  const s=(x-263.45)*.99498+(z-1220.8)*.09999,d=(x-263.45)*.09999-(z-1220.8)*.99498
  if(d>=0&&Math.abs(s)<4.8&&d<6.28)return Math.min(1.07,(6.28-d)*.242)
  if(d>=0&&s> -6.8&&s< -5.15&&d<8.3)return Math.max(0,Math.min(1.07,(8.3-d)*1.2/8.25-.13))
  return 0
 }
 const s=(461-x)*.9974+(1207.9-z)*.072,d=(461-x)*.072+(z-1207.9)*.9974
 if(Math.abs(s-29.82)<3.45&&d>=0&&d<5.04)return Math.min(3.5,(5.04-d)*.739)
 return 0
}

// Fachadas completas de las tres tiendas insignia sobre la Calle 82.
// eje.p usa d>0 hacia la acera; los interiores y escaparates se sitúan detrás.
function* tiendaInsignia({T,mats,b,marca,eje,L,H,principal,retorno}){
 const retiroMarca=String(marca||'').toUpperCase()
 if(!['NIKE','ADIDAS','ZARA'].includes(retiroMarca)||!eje||L<.5||H<2)return
 const retiroClave=retiroMarca==='NIKE'?'nike':retiroMarca==='ADIDAS'?'adidas':'zara'
 // Agrupar los acabados opacos iguales. Mantener los vidrios separados
 // para conservar el orden de transparencia, y los letreros y muros propios.
 const retiroMat=pieza=>pieza==='Muro'||pieza==='Logo'||pieza==='Vidrio'
  ?`marca${retiroClave}${pieza}`:`comercio${pieza}`
 if(!mats[retiroMat('Muro')]){
  const retiroTextura=(ancho,alto,pintar)=>{
   const c=document.createElement('canvas');c.width=ancho;c.height=alto
   pintar(c.getContext('2d'),ancho,alto)
   const mapa=new T.CanvasTexture(c);mapa.colorSpace=T.SRGBColorSpace
   mapa.wrapS=mapa.wrapT=T.RepeatWrapping;mapa.anisotropy=4
   return mapa
  }
  const retiroPiel=retiroTextura(512,512,(g,w,h)=>{
   if(retiroMarca==='NIKE'){
    g.fillStyle='#454747';g.fillRect(0,0,w,h)
    for(let y=0;y<h;y+=128)for(let x=0;x<w;x+=128){
     const tono=['#9c9f9d','#919696','#929694','#9ba09e'][(x/128+y/128*3)%4]
     g.fillStyle=tono;g.fillRect(x+2,y+2,124,124)
     g.fillStyle='rgba(255,255,255,.06)';g.fillRect(x+7,y+7,114,2)
     g.fillStyle='rgba(0,0,0,.20)';g.fillRect(x+122,y+2,4,124);g.fillRect(x+2,y+122,124,4)
    }
   }else if(retiroMarca==='ADIDAS'){
    g.fillStyle='#17191b';g.fillRect(0,0,w,h)
    for(let x=0;x<w;x+=64){g.fillStyle=x%128?'#1d2022':'#25282a';g.fillRect(x,0,60,h);g.fillStyle='#101214';g.fillRect(x+60,0,4,h)}
    for(let y=0;y<h;y+=128){g.fillStyle='rgba(230,230,230,.055)';g.fillRect(0,y,w,2)}
   }else{
    g.fillStyle='#352a23';g.fillRect(0,0,w,h)
    for(let x=0;x<w;x+=20){
     const tonos=['#624938','#765942','#4d3a2e','#866649','#573f31']
     g.fillStyle=tonos[(x/20)%tonos.length];g.fillRect(x+1,0,16,h)
     g.fillStyle='rgba(12,9,7,.52)';g.fillRect(x+17,0,3,h)
     g.fillStyle='rgba(243,211,174,.12)';g.fillRect(x+2,0,2,h)
    }
   }
  })
  mats[retiroMat('Muro')]=new T.MeshPhongMaterial({map:retiroPiel,vertexColors:true,specular:retiroMarca==='ZARA'?0x211911:0x232323,shininess:retiroMarca==='ZARA'?16:23})
  mats[retiroMat('Piedra')]??=new T.MeshLambertMaterial({vertexColors:true})
  mats[retiroMat('Marco')]??=new T.MeshPhongMaterial({vertexColors:true,specular:0x84827d,shininess:62})
  mats[retiroMat('Vidrio')]=new T.MeshPhongMaterial({vertexColors:true,envMap:mats.env,reflectivity:.54,transparent:true,opacity:.31,depthWrite:false,specular:0x849092,shininess:88})
  mats[retiroMat('Interior')]??=new T.MeshPhongMaterial({vertexColors:true,emissive:0x181512,specular:0x453c32,shininess:28})
  mats[retiroMat('Luz')]??=new T.MeshPhongMaterial({vertexColors:true,emissive:0xb39357,specular:0xffe3a6,shininess:65})
  // Marca en textura independiente: alto contraste y rótulo legible desde la calle.
  const retiroLogo=retiroTextura(768,360,(g,w,h)=>{
   g.clearRect(0,0,w,h)
   g.textAlign='center';g.textBaseline='middle'
   if(retiroMarca==='NIKE'){
    g.fillStyle='#f7f7f3'
    g.beginPath();g.moveTo(148,92);g.bezierCurveTo(102,204,166,238,265,207)
    g.lineTo(703,83);g.lineTo(225,278)
    g.bezierCurveTo(69,342,31,223,148,92);g.fill()
   }else if(retiroMarca==='ADIDAS'){
    g.fillStyle='#fff'
    for(let i=0;i<3;i++){
     const x=245+i*96,y=202,h=56+i*62
     g.beginPath();g.moveTo(x,y);g.lineTo(x+68,y)
     g.lineTo(x+68-h*.6,y-h);g.lineTo(x+14-h*.6,y-h+31);g.closePath();g.fill()
    }
    g.font='bold 75px Arial';letrero(g,'adidas',386,278)
   }else{
    g.fillStyle='#f5f2e9';marcaZara(g,w/2,h/2,132)
   }
  })
  mats[retiroMat('Logo')]=new T.MeshPhongMaterial({map:retiroLogo,emissiveMap:retiroLogo,emissive:retiroMarca==='ZARA'?0x171513:0x272727,transparent:true,depthWrite:false,vertexColors:true,shininess:38})
 }
 const {p,pa,caja}=eje, retiroW=L, retiroAlto=H
 const retiroSuelo=.14,retiroRemate=Math.max(.24,Math.min(.62,H*.045))
 const retiroCristalY=.72,retiroCristalTop=Math.min(4.08,H-.42),retiroCristalH=Math.max(.55,retiroCristalTop-retiroCristalY)
 const retiroCentro=retiroW*.52
 const retiroPuerta=Math.max(1.12,Math.min(2.55,retiroW*.14))
 const retiroNiveles=Math.max(0,Math.max(1,Math.round((H-4.25)/3.55)))
 const retiroLogoUv=[1,0,1,1,0,1,0,0]
 const retiroSign=(s,y,w,h,d)=>pa(retiroMat('Logo'),0xffffff,s,y,w,h,d,1,retiroLogoUv)
 // Bastidor y base de toda la arista: el retorno conserva identidad sin repetir cartelería.
 pa(retiroMat('Piedra'),retiroMarca==='NIKE'?0x303334:retiroMarca==='ADIDAS'?0x111315:0x29231f,retiroW/2,.14,retiroW,.54,.12)
 pa(retiroMat('Muro'),0xffffff,retiroW/2,4.08,retiroW,Math.max(.25,retiroAlto-4.08),.012,retiroMarca==='ZARA'?.75:1.35)
 pa(retiroMat('Piedra'),retiroMarca==='ZARA'?0x1c1b1a:0x202224,retiroW/2,retiroAlto-retiroRemate,retiroW,retiroRemate,.18)
 // Paños de venta a nivel de calle, interrumpidos solo por la puerta principal.
 if(principal){
  const izquierda=Math.max(.08,retiroCentro-retiroPuerta*.62),derecha=retiroW-(retiroCentro+retiroPuerta*.62)
  if(izquierda>.3)pa(retiroMat('Vidrio'),retiroMarca==='ZARA'?0xb2a998:0x778486,izquierda/2,retiroCristalY,izquierda,retiroCristalH,.095)
  if(derecha>.3)pa(retiroMat('Vidrio'),retiroMarca==='ZARA'?0xb2a998:0x778486,(retiroCentro+retiroPuerta*.62+retiroW)/2,retiroCristalY,derecha,retiroCristalH,.095)
  // Portal negro profundo, hojas de vidrio, tiradores y umbral pétreo.
  caja(retiroMarca==='ZARA'?0x25211e:0x17191a,retiroCentro,retiroSuelo,-.42,retiroPuerta*1.38,retiroCristalTop-.10,.48,retiroMat('Piedra'))
  pa(retiroMat('Vidrio'),0x8b9694,retiroCentro,retiroSuelo+.10,retiroPuerta*1.03,retiroCristalTop-.33,.102)
  for(const k of [-1,0,1])caja(0x303234,retiroCentro+k*retiroPuerta*.34,retiroSuelo+.12,.122,.052,retiroCristalTop-.40,.11,retiroMat('Marco'))
  for(const k of [-1,1])caja(0xd7c69c,retiroCentro+k*.16,.98,-.08,.035,.79,.10,retiroMat('Luz'))
  caja(retiroMarca==='ZARA'?0x78614a:0x64615a,retiroCentro,.14,.12,retiroPuerta*1.46,.12,.56,retiroMat('Piedra'))
 }else{
  pa(retiroMat('Vidrio'),retiroMarca==='ZARA'?0xb2a998:0x778486,retiroW/2,retiroCristalY,retiroW,retiroCristalH,.095)
 }
 // Trama de escaparate, marcos metálicos y divisiones finas, sin cubrir la puerta.
 const retiroModulo=Math.max(1.55,Math.min(3.05,retiroW/Math.ceil(retiroW/2.35)))
 for(let s=.18;s<retiroW;s+=retiroModulo){
  if(principal&&Math.abs(s-retiroCentro)<retiroPuerta*.78)continue
  caja(retiroMarca==='ZARA'?0x55483b:0x37393a,s,retiroCristalY,.12,.075,retiroCristalH,.18,retiroMat('Marco'))
 }
 pa(retiroMat('Marco'),0x292a2b,retiroW/2,retiroCristalY+retiroCristalH,retiroW,.075,.16)
 // Escaparate iluminado: maniquíes, prendas, mesas y estantes a distinta profundidad.
 function retiroManiqui(s,y,d,ropa,pantalon){
  const q=(u,v)=>p(s+u,y+v,d)
  const torso=[q(-.25,.78),q(-.32,1.36),q(-.48,1.57),q(-.34,1.72),q(-.15,1.66),q(0,1.72),q(.15,1.66),q(.34,1.72),q(.48,1.57),q(.32,1.36),q(.25,.78)]
  for(let j=1;j<torso.length-1;j++)b.face('solid',[torso[0],torso[j],torso[j+1]],ropa)
  b.face('solid',[q(-.11,1.76),q(-.13,2.02),q(.13,2.02),q(.11,1.76)],0xc9b29c)
  b.face('solid',[q(-.13,2.02),q(-.11,2.27),q(.11,2.27),q(.13,2.02)],0xcab6a3)
  for(const t of [-1,1]){
   caja(pantalon,s+t*.11,y+.10,d,.15,.68,.12,'solid')
   caja(0x18191a,s+t*.12,y+.015,d+.015,.22,.085,.21,'solid')
  }
  // Camisa a contraluz y una línea de hombro fina.
  b.face('solid',[q(-.16,1.64),q(0,1.58),q(.16,1.64),q(0,1.52)],0xf2eee5)
 }
 if(retiroCristalH>1.55){
  pa(retiroMat('Interior'),retiroMarca==='NIKE'?0xa09284:retiroMarca==='ADIDAS'?0x726e68:0xb5a189,retiroW/2,retiroCristalY+.04,retiroW*.96,retiroCristalH-.08,-.93)
  const retiroFiguras=Math.max(1,Math.floor(retiroW/3.2))
  for(let k=0;k<retiroFiguras;k++){
   const s=(k+.5)*retiroW/retiroFiguras
   if(principal&&Math.abs(s-retiroCentro)<retiroPuerta*.72)continue
   retiroManiqui(s,retiroCristalY+.08,-.69,
    retiroMarca==='NIKE'?(k%2?0xe8e9e7:0xd95424):retiroMarca==='ADIDAS'?(k%2?0xe6e5df:0x264a9e):(k%2?0xeeeae1:0x37302a),
    retiroMarca==='ZARA'?0x282422:0x292a2b)
  }
  // Calzado y cajas de producto, todos al interior del plano de vidrio.
  for(let fila=0;fila<3;fila++){
   const y=retiroCristalY+.30+fila*.54
   caja(retiroMarca==='ADIDAS'?0xc3beb3:0x8e8578,retiroW*.79,y,-.63,retiroW*.25,.065,.51,'solid')
   for(let k=0;k<Math.max(2,Math.floor(retiroW/6));k++){
    const s=retiroW*.70+k*.43
    b.face('solid',[p(s,y+.08,-.56),p(s+.31,y+.08,-.56),p(s+.40,y+.20,-.56),p(s+.08,y+.20,-.56)],fila%2?0xe6e2d9:0x9fa4a2)
   }
  }
 }
 // Losa marquesina corta y luminarias de escaparate.
 const retiroAlero=principal?Math.min(1.28,Math.max(.48,retiroW*.065)):.23
 caja(retiroMarca==='ZARA'?0x34291f:0x202224,retiroW/2,retiroCristalTop+.16,.10,retiroW,.15,retiroAlero,retiroMat('Piedra'))
 for(let s=.5;s<retiroW;s+=Math.max(1.3,retiroModulo))pa(retiroMat('Luz'),0xffdda0,s,retiroCristalTop+.01,retiroModulo*.20,.026,retiroAlero*.74)
 // Niveles superiores completamente revestidos, con ventanas y juntas según marca.
 const retiroPaso=retiroNiveles?Math.max(3.0,(retiroAlto-4.2)/retiroNiveles):3.6
 for(let nivel=0;nivel<retiroNiveles;nivel++){
  const y=4.32+nivel*retiroPaso,alto=Math.min(2.35,retiroPaso*.70),w=Math.max(1.6,retiroModulo*.93)
  if(retiroW<2.8||retiroMarca!=='ADIDAS')continue
  for(let s=w*.58;s<retiroW;s+=w){
   const ancho=Math.min(w*.70,retiroW-s+.2)
   pa(retiroMat('Vidrio'),retiroMarca==='NIKE'?0x687274:retiroMarca==='ADIDAS'?0x798487:0x81786d,s,y,ancho,alto,.105)
   caja(retiroMarca==='ZARA'?0x7b654f:0x4b4b48,s,y-.08,.12,ancho+.18,.12,.22,retiroMat('Marco'))
   caja(retiroMarca==='ZARA'?0x87705a:0x4b4b48,s,y+alto,.14,ancho+.18,.12,.25,retiroMat('Marco'))
   if(retiroMarca!=='ZARA')for(const t of [-1,1])caja(0x383a3c,s+t*ancho*.5,y,.13,.055,alto+.06,.17,retiroMat('Marco'))
  }
  pa(retiroMat('Piedra'),retiroMarca==='NIKE'?0x303233:retiroMarca==='ADIDAS'?0x17191a:0x322920,retiroW/2,y+alto+.11,retiroW,retiroPaso-alto-.16,.12)
 }
 // Identidad visual principal: Nike Swoosh, adidas mountain, Zara serif.
 if(principal||retorno){
  const y=Math.max(retiroCristalTop+.42,retiroAlto*.61),h=Math.min(retiroAlto*.27,5.1),ww=Math.min(retiroW*.81,Math.max(2.4,h*2.63))
  const d=.41
  if(retiroMarca==='ADIDAS')caja(0x17191a,retiroCentro,y,d,ww+1.08,h+.66,.22,retiroMat('Piedra'))
  retiroSign(retiroCentro,y+.28,ww,h,d+.25)
  if(retiroMarca==='ADIDAS'){
   // Rótulo RUNLAB y llamadas de la tienda de cuatro pisos.
   caja(0x111314,retiroW*.77,.28,.20,Math.min(3.2,retiroW*.19),.42,.22,retiroMat('Piedra'))
   inscripcion(eje,'RUNLAB',retiroW*.77,.39,2.23,.23,.45)
  }
  if(retiroMarca==='ZARA'){
   // Remates verticales de las lamas y alféizares discretos en la tienda minimalista.
   const yLamas=retiroCristalTop+.42
   for(let s=.20;s<retiroW;s+=.31)caja(0x8d7357,s,yLamas,.14,.035,Math.max(.12,retiroAlto-yLamas-retiroRemate),.20,retiroMat('Marco'))
  }
 }
 // Pilastras de borde, juntas de módulo y tapa superior; no modela cubierta.
 for(const s of [0,retiroW])caja(retiroMarca==='ZARA'?0x574533:0x2b2c2d,s,.15,.04,.17,retiroAlto-.1,.23,retiroMat('Piedra'))
 for(let s=0;s<=retiroW+.01;s+=Math.max(1.4,retiroModulo)){
  caja(retiroMarca==='ZARA'?0x695441:0x38393a,s,retiroAlto-retiroRemate,.10,.055,retiroRemate,.26,retiroMat('Marco'))
 }
 yield
}

// El Retiro Shopping Center: doble fachada urbana (calles 81 y 82).
// La calle 81 llega a un nivel interior superior por el desnivel del predio.
function* retiroRosa({T,mats,b,ring,nivel,ejes}){
 if(nivel!==2||!ring||ring.length<3)return
 let area=0
 for(let i=0;i<ring.length;i++){
  const a=ring[i],q=ring[(i+1)%ring.length];area+=a[0]*q[1]-q[0]*a[1]
 }
 const retiroAnillo=area<0?[...ring].reverse():ring
 const retiroCentroZ=(Math.min(...retiroAnillo.map(p=>p[1]))+Math.max(...retiroAnillo.map(p=>p[1])))/2
 const retiroLados=retiroAnillo.map((a,i)=>{
  const q=retiroAnillo[(i+1)%retiroAnillo.length],dx=q[0]-a[0],dz=q[1]-a[1],L=Math.hypot(dx,dz)
  return {i,a,q,L,u:dx/(L||1),v:dz/(L||1),z:(a[1]+q[1])/2}
 })
 const retiroCalle82=retiroLados.filter(e=>Math.abs(e.u)>.48&&e.z<retiroCentroZ).sort((a,q)=>q.L-a.L)[0]
 const retiroCalle81=retiroLados.filter(e=>Math.abs(e.u)>.48&&e.z>=retiroCentroZ).sort((a,q)=>q.L-a.L)[0]
 if(!mats.retiroPiedra){
  const retiroTextura=(w,h,dibujo)=>{
   const c=document.createElement('canvas');c.width=w;c.height=h
   dibujo(c.getContext('2d'),w,h)
   const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4
   return t
  }
  const retiroCantera=retiroTextura(512,512,(g,w,h)=>{
   g.fillStyle='#302f2d';g.fillRect(0,0,w,h)
   const tonos=['#3a3936','#484641','#333331','#55524b','#41403d']
   for(let y=0;y<h;y+=64)for(let x=0;x<w;x+=128){
    g.fillStyle=tonos[(x/128+y/64*3)%tonos.length];g.fillRect(x+2,y+2,124,60)
    g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x+6,y+6,112,2)
   }
   for(let y=0;y<h;y+=64){g.fillStyle='rgba(10,10,10,.75)';g.fillRect(0,y, w,3)}
  })
  mats.retiroPiedra=new T.MeshLambertMaterial({map:retiroCantera,vertexColors:true})
  mats.retiroMarco=new T.MeshPhongMaterial({vertexColors:true,specular:0x77736a,shininess:55})
  mats.retiroCristal=new T.MeshPhongMaterial({vertexColors:true,envMap:mats.env,reflectivity:.55,transparent:true,opacity:.34,depthWrite:false,specular:0x747c80,shininess:82})
  mats.retiroVerde=new T.MeshLambertMaterial({vertexColors:true})
  mats.retiroLuz=new T.MeshPhongMaterial({vertexColors:true,emissive:0x735b37,specular:0xf2d39b,shininess:45})
  const retiroMarca=retiroTextura(768,256,(g,w,h)=>{
   g.fillStyle='#101113';g.fillRect(0,0,w,h)
   g.fillStyle='#eeeae1';g.textAlign='center';g.textBaseline='middle';g.font='bold 104px Arial'
   letrero(g,'el retiro',w/2,105)
   g.font='34px Arial';g.letterSpacing='11px';letrero(g,'SHOPPING CENTER',w/2,204)
   g.fillStyle='#d7d8d7';for(let i=0;i<7;i++)g.beginPath(),g.arc(85+i*18,37,4,0,Math.PI*2),g.fill()
  })
  mats.retiroLogo=new T.MeshPhongMaterial({map:retiroMarca,emissiveMap:retiroMarca,emissive:0x252525,vertexColors:true,shininess:25})
  const retiroPantalla=retiroTextura(512,512,(g,w,h)=>{
   const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#16232b');gr.addColorStop(.48,'#5a4151');gr.addColorStop(1,'#b89b76')
   g.fillStyle=gr;g.fillRect(0,0,w,h)
   g.fillStyle='rgba(255,255,255,.92)';g.textAlign='center';g.textBaseline='middle';g.font='bold 52px Arial';letrero(g,'DISEÑO',w/2,h*.7)
   g.font='25px Arial';letrero(g,'BOGOTÁ · MODA · ARTE',w/2,h*.83)
   g.fillStyle='rgba(232,205,168,.55)';g.beginPath();g.ellipse(w*.53,h*.35,76,112,-.24,0,Math.PI*2);g.fill()
  })
  mats.retiroPantalla=new T.MeshPhongMaterial({map:retiroPantalla,emissiveMap:retiroPantalla,emissive:0x24201e,vertexColors:true,shininess:18})
 }
 const retiroH=17.9,retiroTecho=retiroH+.18
 // Losas superior e inferior cierran la envolvente sin alterar el MDT.
 const retiroTri=T.ShapeUtils.triangulateShape(retiroAnillo.map(q=>new T.Vector2(q[0],q[1])),[])
 for(const [d,c,a] of retiroTri){
  b.face('solid',[[retiroAnillo[a][0],retiroTecho,retiroAnillo[a][1]],[retiroAnillo[c][0],retiroTecho,retiroAnillo[c][1]],[retiroAnillo[d][0],retiroTecho,retiroAnillo[d][1]]],0x242526)
  b.face('solid',[[retiroAnillo[d][0],.12,retiroAnillo[d][1]],[retiroAnillo[c][0],.12,retiroAnillo[c][1]],[retiroAnillo[a][0],.12,retiroAnillo[a][1]]],0x353431)
 }
 const retiroModulo=(L)=>Math.max(2.15,Math.min(3.35,L/Math.max(1,Math.ceil(L/2.75))))
 for(const lado of retiroLados){
  if(lado.L<1.1)continue
  const retiroEje=ejes(lado.a[0],lado.a[1],lado.u,lado.v),{p,pa,caja}=retiroEje,L=lado.L,m=L/2
  pa('solid',0x514c46,m,-.18,L,retiroTecho+.18,-.44)
  if(L>6){
   for(let j=1;j<L-1;j+=2.65){
    pa('solid',Math.floor(j)%2?0xb8a690:0x827460,j,1.13,1.75,2.43,-.38)
    caja(0x514539,j,1.14,-.37,1.31,.35,.38)
    caja(0x222a2e,j,1.74,-.29,.16,.83,.23)
    caja(0xdbcbb7,j,2.53,-.28,.53,.59,.22)
    pa('warm',0xffffff,j,3.37,.93,.05,-.02)
   }
  }
  const es82=lado===retiroCalle82,es81=lado===retiroCalle81
  const ancho=retiroModulo(L),n=Math.max(1,Math.ceil(L/ancho)),w=L/n
  // Zócalo comercial, vidrieras altas y bastidores de piedra oscura.
  pa('retiroPiedra',0x242526,m,.12,L,1.08,.09,2.8)
  pa('retiroCristal',0x7a8584,m,1.21,L,2.48,.105)
  pa('retiroPiedra',0x343431,m,3.69,L,.62,.12,2.8)
  pa('retiroMarco',0x4a4843,m,4.27,L,.11,.17)
  // Tres niveles de comercio/oficinas con vanos profundos y losas marcadas.
  for(let piso=0;piso<3;piso++){
   const y=4.48+piso*4.28,alto=piso===2?2.35:2.48
   pa('retiroPiedra',0x33322f,m,y-0.16,L,.26,.14,2.8)
   pa('retiroPiedra',0x393834,m,y+alto,L,1.54,.11,2.8)
   for(let j=0;j<n;j++){
    if(j&&j%6===0)yield
    const s=j*w+w/2,ww=w-.42
    pa('retiroCristal',piso===2?0x66777c:0x727d7e,s,y,ww,alto,.105)
    // Jamba, dintel, alféizar y divisor vertical de cada vano.
    caja(0x4c4944,s-ww/2-.09,y-.02,.16,.18,alto+.13,.24,'retiroMarco')
    caja(0x4c4944,s+ww/2+.09,y-.02,.18,.18,alto+.13,.24,'retiroMarco')
    caja(0x5c5850,s,y+alto,.17,ww+.36,.15,.28,'retiroMarco')
    caja(0x28292a,s,y+alto*.53,.179,.055,.07,.12,'retiroMarco')
    if(alto>2.4){
     pa('retiroMarco',0x343536,s,y+.14,ww,.055,.18)
     for(const t of [-1,1])caja(0x373839,s+t*ww*.24,y+.12,.17,.045,alto-.24,.12,'retiroMarco')
    }
   }
   if(piso<2)pa('retiroMarco',0x242527,m,y+alto+.11,L,.075,.2)
  }
  // Corredor acristalado de remate, barandillas y cornisa continua.
  pa('retiroPiedra',0x343431,m,16.84,L,.72,.09,2.8)
  for(let s=0;s<=L+.01;s+=2.65){
   pa('retiroMarco',0x57554f,s,.12,.13,16.7,.23)
   pa('retiroMarco',0x3e3c38,s,17.53,.12,.37,.25)
  }
  pa('retiroPiedra',0x201f20,m,retiroTecho,L,.2,.36,2.8)
  // Vitrinas individuales, zócalos de granito y montantes regulares.
  for(let j=0;j<n;j++){
   const s=j*w+w/2
   caja(0x353330,s,.12,.08,w-.10,.14,.22,'retiroMarco')
   caja(0x4c4a46,s,1.18,.10,.07,2.49,.17,'retiroMarco')
   if(j%2===0)pa('retiroMarco',0xb5a785,s,3.54,.34,.055,.205)
  }
  // Acceso principal visible desde calle 82: pantalla, marca y jardín vertical.
  if(es82&&L>8){
   const s=L*.51,ww=Math.min(6.9,L*.32)
   pa('retiroCristal',0x768080,s,.22,ww,3.18,-.22)
   caja(0x252628,s,.12,.33,ww+.32,3.38,.22,'retiroPiedra')
   pa('retiroCristal',0x929998,s,.40,ww*.96,2.96,.59)
   for(const t of [-1,0,1])caja(0x333536,s+t*ww*.225,.4,.62,.052,2.95,.10,'retiroMarco')
   caja(0x171819,s,3.92,.22,ww+1.6,.15,1.38,'retiroPiedra')
   // Muro vegetal enmarcado encima de la entrada, inspirado en el acceso 1.
   pa('retiroVerde',0x45603d,s,4.18,ww*.89,2.83,.51)
   for(let k=0;k<32;k++){
    const x=s-ww*.27+(k%8)*(ww*.54/7),y=4.3+Math.floor(k/8)*.56
    pa('retiroVerde',[0x557246,0x718450,0x364c35,0x8a9156][(k*7)%4],x,y,.47,.56,.54)
   }
   caja(0x191a1b,s,7.06,.24,ww+1.4,3.05,.25,'retiroPiedra')
   pa('retiroPantalla',0xffffff,s,7.13,ww+1.2,2.89,.515,1,[1,0,1,1,0,1,0,0])
   caja(0x151617,s,10.24,.18,Math.min(9.6,L*.7),1.69,.37,'retiroPiedra')
   pa('retiroLogo',0xffffff,s,10.27,Math.min(9.35,L*.68),1.55,.57,1,[1,0,1,1,0,1,0,0])
   caja(0x191816,s,3.54,1.19,ww+2.03,.76,1.27)
   inscripcion(retiroEje,'entrada 1',s,3.65,4.6,.54,2.5)
   for(let k=0;k<65;k++){
    const xx=s-ww*.41+(k%13)*ww*.068,yy=4.32+Math.floor(k/13)*.49
    const [a,,z]=p(xx,yy,.61)
    arbustoOnce(b,a,z,.44+.14*Math.sin(k*3.2),yy)
   }
   // Marquesina del acceso y luminarias empotradas.
   caja(0x262729,s,3.82,.77,ww+1.1,.15,1.42,'retiroPiedra')
   for(let k=-3;k<=3;k++)pa('retiroLuz',0xffe2ac,s+k*.78,3.68,ww*.07,.025,1.16)
   // Acceso 2 a parqueadero/servicios en un extremo, sin invadir el paso.
   const pg=Math.min(L*.14,3.1),sp=L-pg*.62
   caja(0x1a1b1c,sp,.22,.13,pg,3.25,.11,'retiroPiedra')
   pa('retiroMarco',0x77746a,sp,3.48,pg,.12,.23)
  }
  // Acceso de calle 81 al nivel superior, ligado a la diferencia de cota.
  if(es81&&L>8){
   const s=L*.52,ww=Math.min(5.8,L*.29),base=3.66
   caja(0x252628,s,base,.16,ww+.55,3.55,.20,'retiroPiedra')
   pa('retiroCristal',0x82908e,s,base+.12,ww,3.24,.48)
   for(const t of [-1,0,1])caja(0x343536,s+t*ww*.24,base+.12,.49,.05,3.22,.12,'retiroMarco')
   caja(0x18191a,s,base+3.58,.44,ww+1.25,.16,1.05,'retiroPiedra')
   pa('retiroLogo',0xffffff,s,base+3.82,ww+1.05,1.2,.77,1,[1,0,1,1,0,1,0,0])
   for(const dir of [-1,1]){
    const borde=ww/2+.53
    for(let l=0;l<6;l++){
     const d=.44+l*.89
     caja(0x88847e,s+dir*borde,3.71-(d-.27)*.736,d,.048,.97,.062)
    }
    b.rod('solid',0xbab6a7,p(s+dir*borde,4.56,.44),p(s+dir*borde,1.24,4.94),.04,.04,7)
   }
   // Plazoleta y escalones anchos ascienden desde la calle hasta la puerta.
   for(let k=0;k<21;k++){
    const y=.16+k*.17,d=4.8-k*.23
    caja(k%2?0x76736b:0x89857a,s,.09,d,ww+1.1,y+.08,.24,'retiroPiedra')
   }
   caja(0x68665f,s,3.66,-.68,ww+1.22,.13,1.13,'retiroPiedra')
  }
  // Pantallas secundarias pequeñas de información y luz de marquesina.
  if(es82&&L>13){
   for(const s of [Math.max(3,L*.18),Math.min(L-3,L*.82)]){
    caja(0x191a1b,s,4.08,.22,2.35,1.08,.22,'retiroPiedra')
    pa('retiroPantalla',0xffffff,s,4.14,2.19,.96,.47,1,[1,0,1,1,0,1,0,0])
   }
  }
  yield
 }
}

// Centro Comercial Atlantis: fachada principal sobre Calle 81 y acceso secundario en Calle 80.
// La envolvente sigue el anillo catastral; la fachada norte se unifica sobre sus vértices dentados.
function* atlantisRosa({T,mats,b,ring,nivel,ejes}){
 const atlantisRing=ring||[]
 if(atlantisRing.length<3)return
 const atlantisH=22.4,atlantisEave=21.35,atlantisFloor=3.48
 const atlantisDark=0x202326,atlantisMetal=0x303438,atlantisStone=0x343638
 const atlantisGlass=0x47535a
 // El anillo real de la manzana 248 tiene área positiva (CCW); d positivo de ejesComercio
 // queda hacia fuera. La franja norte es 21, 22 y 0..13; la de Calle 80 es i=15.
 let atlantisArea=0
 for(let i=0;i<atlantisRing.length;i++){
  const a=atlantisRing[i],q=atlantisRing[(i+1)%atlantisRing.length]
  atlantisArea+=a[0]*q[1]-q[0]*a[1]
 }
 const atlantisReverse=atlantisArea<0,atlantisLoop=atlantisReverse?[...atlantisRing].reverse():atlantisRing
 const atlantisEjes=(x,z,u,v)=>ejes(x,z,u,v)
 const atlantisLine=(e,s,y,w,h,d,c,mat='solid',uv)=>e.pa(mat,c,s,y,w,h,d,1,uv)
 const atlantisBox=(e,s,y,d,w,h,q,c,mat='solid')=>e.caja(c,s,y,d,w,h,q,mat)
 const atlantisLogoUv=[1,0,1,1,0,1,0,0]
 if(!mats.atlantisAcceso){
  const c=document.createElement('canvas');c.width=768;c.height=256
  const g=c.getContext('2d')
  g.clearRect(0,0,c.width,c.height)
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f5f4ef'
  g.font='bold 108px Arial';letrero(g,'ATLANTIS',384,112)
  g.fillStyle='#c5d7d7';g.font='bold 30px Arial';g.letterSpacing='8px';letrero(g,'PLAZA  ·  BOGOTÁ',384,204)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  mats.atlantisAcceso=new T.MeshBasicMaterial({map,transparent:true,alphaTest:.18,side:T.DoubleSide})
 }
 const atlantisEdges=[]
 for(let i=0;i<atlantisLoop.length;i++){
  const a=atlantisLoop[i],q=atlantisLoop[(i+1)%atlantisLoop.length]
  const dx=q[0]-a[0],dz=q[1]-a[1],L=Math.hypot(dx,dz)
  if(L<.04)continue
  const originalI=atlantisReverse?(atlantisRing.length-2-i+atlantisRing.length)%atlantisRing.length:i
  atlantisEdges.push({i:originalI,x:a[0],z:a[1],u:dx/L,v:dz/L,L})
 }


 const atlantisNorthStart=atlantisRing[21],atlantisNorthEnd=atlantisRing[14]
 const atlantisNorthDx=atlantisNorthEnd[0]-atlantisNorthStart[0],atlantisNorthDz=atlantisNorthEnd[1]-atlantisNorthStart[1]
 const atlantisNorthL=Math.hypot(atlantisNorthDx,atlantisNorthDz)
 const atlantisNorthAxis=atlantisEjes(atlantisNorthStart[0],atlantisNorthStart[1],atlantisNorthDx/atlantisNorthL,atlantisNorthDz/atlantisNorthL)
 const atlantisNorthEntryS=atlantisNorthL*.50

 // Envolvente continua sobre cada tramo del polígono: no se omiten los segmentos cortos.
 // Las lamas se limitan a dos bandas y las marcas a los dos accesos para no tapar las puertas.
 for(const e of atlantisEdges){
  const atlantisEje=atlantisEjes(e.x,e.z,e.u,e.v),L=e.L,m=L/2
  const atlantisStreet80=e.i===15
  const atlantisBays=Math.max(1,Math.ceil(L/3.0)),atlantisBay=L/atlantisBays
  atlantisLine(atlantisEje,m,.13,L,atlantisH-.13,.045,atlantisDark)
  // Zócalo mineral con escaparate corrido al nivel peatonal.
  atlantisLine(atlantisEje,m,.14,L,.48,.14,atlantisStone)
  atlantisLine(atlantisEje,m,.68,L-.08,2.72,.085,atlantisGlass,'glass')
  atlantisLine(atlantisEje,m,3.43,L,.25,.17,atlantisMetal)
  // Cinco bandas de comercio, vidrio ahumado detrás de parasoles metálicos horizontales.
  for(let f=0;f<5;f++){
   if(f&&atlantisBays>5)yield
   const y=4.04+f*atlantisFloor
   if(y+2.8>atlantisEave-.08)break
   atlantisLine(atlantisEje,m,y-.17,L,.18,.15,atlantisMetal)
   atlantisLine(atlantisEje,m,y,L,2.28,.105,atlantisGlass,'glass')
   atlantisLine(atlantisEje,m,y+2.34,L,.15,.16,atlantisMetal)
   for(let j=0;j<=atlantisBays;j++){
    const s=atlantisBay*j
    atlantisBox(atlantisEje,s,y-.015,.21,.055,2.36,.075,0x9ca5a4)
   }
  }
  // Banda alta de malla metálica: bastidores y diagonales en acero oscuro.
  atlantisLine(atlantisEje,m,19.04,L,.11,.22,0xc8ceca)
  atlantisLine(atlantisEje,m,21.1,L,.12,.22,0xc8ceca)
  const meshN=Math.max(1,Math.ceil(L/2.4))
  for(let j=0;j<=meshN;j++){
   const s=L*j/meshN
   atlantisBox(atlantisEje,s,19.12,.29,.045,1.94,.045,0xd5d9d5)
  }
  for(let j=0;j<meshN;j++){
   const s0=L*j/meshN,s1=L*(j+1)/meshN
   for(const ys of [[19.15,21.03],[21.03,19.15]]){
    const y0=ys[0],y1=ys[1],dx=s1-s0,dy=y1-y0,n=Math.hypot(dx,dy),hs=.022,ps=-dy/n*hs,py=dx/n*hs
    b.face('solid',[atlantisEje.p(s0+ps,y0+py,.32),atlantisEje.p(s1+ps,y1+py,.32),atlantisEje.p(s1-ps,y1-py,.32),atlantisEje.p(s0-ps,y0-py,.32)],0xbac1be)
   }
  }
  // Lamas de sombra. Mantener enteros los extremos de todos los paños.
  const louvers=58
  for(let r=0;r<louvers;r++){
   if(r%16===0)yield
   const y=4.02+r*.255
   if(y>18.8)break
   atlantisBox(atlantisEje,m,y,.39,L,.055,.22,r%5===0?0x353a3c:0x171b1d)
  }
  const fins=Math.max(1,Math.ceil(L/3.6))
  for(let j=0;j<=fins;j++){
   const s=L*j/fins
   atlantisBox(atlantisEje,s,3.98,.45,.105,14.9,.18,0x292d2f)
  }
  // Montantes de tienda a ritmo amplio, sin enseñas ni materas en cada arista.
  for(let j=0;j<=atlantisBays;j++){
   const s=atlantisBay*j
   atlantisBox(atlantisEje,s,.57,.22,.085,2.85,.15,0x33383a)
  }
  for(let j=0;j<atlantisBays;j++){
   const s=atlantisBay*(j+.5),w=atlantisBay-.15
   atlantisBox(atlantisEje,s,.69,.22,w,2.73,.055,0x555d60,'glass')
   atlantisBox(atlantisEje,s,.96,.286,.045,2.25,.042,0xbac3c4)
   atlantisBox(atlantisEje,s,.67,.31,w,.075,.06,0x92918a)
  }
  // La cara de Calle 80 recibe una segunda entrada, al nivel del andén.
  if(atlantisStreet80){
   const s=L*.50,w=Math.min(5.5,L*.18)
   atlantisBox(atlantisEje,s,.21,.35,w+1.0,3.4,.24,0x191c1e)
   atlantisLine(atlantisEje,s,.3,w,3.16,.63,0x556164,'glass')
   for(let j=-1;j<=1;j++)atlantisBox(atlantisEje,s+j*w*.34,.3,.67,.065,3.16,.09,0xc2cbca)
   atlantisBox(atlantisEje,s,3.62,.13,w+1.45,1.64,1.13,0x24282a)
   atlantisLine(atlantisEje,s,3.67,w+1.22,1.52,1.29,0xffffff,'atlantisAcceso',atlantisLogoUv)
   atlantisBox(atlantisEje,s,.16,.18,w+1.18,.14,.72,0x7a7b76)
  }
  yield
 }

 // Pantalla de la esquina sobre la carrera 13 y directorio superior.
 const cara13=atlantisEdges.find(e=>e.i===14)
 const pantalla=ejes(cara13.x,cara13.z,cara13.u,cara13.v)
 const anuncios=['DECATHLON','DOLLARCITY','JUMBO','McDonald’s']
 for(const [e,m] of [[pantalla,13.1],[atlantisNorthAxis,atlantisNorthL-12.3]]){
  e.caja(0x1d242a,m,5.12,-1,20.9,9.8,2.48)
  e.caja(0x154eae,m,5.35,1.49,20.45,7.18,.045)
  e.pa('atlantisAcceso',0xffffff,m,6.28,15.9,5.73,1.56,1,atlantisLogoUv)
  for(let i=0;i<4;i++){
   const x=m+(1.5-i)*5.1
   e.caja([0x1552c3,0x246139,0x89ac41,0xa53025][i],x,12.77,1.49,5.05,1.92,.082)
   inscripcion(e,anuncios[i],x,13.22,4.93,1.03,1.62)
  }
 }
 // Umbral central de la fachada norte (Calle 81), un solo portal en el centro del paño.
 const atlantisDoorW=Math.min(8.6,atlantisNorthL*.145),atlantisDoorY=1.36,atlantisDoorTop=3.54
 atlantisBox(atlantisNorthAxis,atlantisNorthEntryS,.18,-1.66,atlantisDoorW+1.5,atlantisDoorTop-.18,3.03,0x171a1c)
 atlantisLine(atlantisNorthAxis,atlantisNorthEntryS,atlantisDoorY,atlantisDoorW,atlantisDoorTop-atlantisDoorY,1.41,0x586568,'glass')
 for(let j=-2;j<=2;j++)atlantisBox(atlantisNorthAxis,atlantisNorthEntryS+j*atlantisDoorW/4,atlantisDoorY,1.45,.052,atlantisDoorTop-atlantisDoorY,.075,0xc5cecd)
 for(const s of [-1,1]){
  atlantisBox(atlantisNorthAxis,atlantisNorthEntryS+s*(atlantisDoorW/2+.17),.18,.38,.34,atlantisDoorTop-.18,1.23,0x53595a)
 }
 atlantisBox(atlantisNorthAxis,atlantisNorthEntryS,3.54,-.47,atlantisDoorW+2.1,2.32,2.65,0x25292b)
 atlantisLine(atlantisNorthAxis,atlantisNorthEntryS,3.68,atlantisDoorW+1.76,2.12,2.23,0xffffff,'atlantisAcceso',atlantisLogoUv)
 // Escalinata de ocho contrahuellas: andén Y=.16, umbral Y=1.36; cada huella sube hacia el edificio.
 const atlantisStepCount=8,atlantisRise=.15,atlantisRun=.62,atlantisStepW=9.6
 for(let k=0;k<atlantisStepCount;k++){
  const y=.16+k*atlantisRise,d=5.62-k*atlantisRun
  atlantisBox(atlantisNorthAxis,atlantisNorthEntryS,.075,d,atlantisStepW,y+.075,.66,k%2?0xc5c6c1:0xd2d0c8)
 }
 // Descanso continuo que conecta la última huella con las puertas correderas.
 atlantisBox(atlantisNorthAxis,atlantisNorthEntryS,1.24,-.48,atlantisStepW+1.0,.12,2.06,0xc9c8c0)
 // Rampa paralela por el flanco oeste: ascenso continuo de Y=.16 a Y=1.36, exterior d=8.3 a d=.05.
 const rampW=1.65,rampRun=8.25,rampRise=1.20,rampOuterD=8.30
 const rampS=atlantisNorthEntryS-atlantisStepW/2-rampW-.35
 const rampA=atlantisNorthAxis.p(rampS,.16,rampOuterD),rampB=atlantisNorthAxis.p(rampS,1.36,rampOuterD-rampRun)
 const rampC=atlantisNorthAxis.p(rampS+rampW,1.36,rampOuterD-rampRun),rampD=atlantisNorthAxis.p(rampS+rampW,.16,rampOuterD)
 b.face('solid',[rampA,rampB,rampC,rampD],0xb8b9b5)
 // Pasamanos paralelos a la pendiente, con apoyos verticales sobre la losa.
 for(const side of [0,rampW]){
  for(let k=0;k<=5;k++){
   const t=k/5,d=rampOuterD-t*rampRun,y=.16+t*rampRise
   const foot=atlantisNorthAxis.p(rampS+side,y,d),top=atlantisNorthAxis.p(rampS+side,y+.92,d)
   b.face('solid',[foot,top,atlantisNorthAxis.p(rampS+side+.045,y+.92,d),atlantisNorthAxis.p(rampS+side+.045,y,d)],0x8c9290)
  }
  const ta=atlantisNorthAxis.p(rampS+side,.16+.92,rampOuterD),tb=atlantisNorthAxis.p(rampS+side,1.36+.92,rampOuterD-rampRun)
  const tc=atlantisNorthAxis.p(rampS+side+.055,1.36+.92,rampOuterD-rampRun),td=atlantisNorthAxis.p(rampS+side+.055,.16+.92,rampOuterD)
  b.face('solid',[ta,tb,tc,td],0xb6bcba)
 }
 // Cubierta triangulada en la elevación relativa del lote; normales invertidas como en el lote original.
 for(const [a,c,d] of T.ShapeUtils.triangulateShape(atlantisLoop.map(q=>new T.Vector2(q[0],q[1])),[])){
  b.face('solid',[[atlantisLoop[d][0],atlantisH,atlantisLoop[d][1]],
   [atlantisLoop[c][0],atlantisH,atlantisLoop[c][1]],
   [atlantisLoop[a][0],atlantisH,atlantisLoop[a][1]]],0x282c2e)
 }
 // Parapeto corrido rematado, con piezas pequeñas cerrando todas las aristas.
 for(const e of atlantisEdges){
  const eje=atlantisEjes(e.x,e.z,e.u,e.v)
  atlantisBox(eje,e.L/2,atlantisH,.04,e.L,.82,.50,0x373b3c)
  atlantisBox(eje,e.L/2,atlantisH+.82,.035,e.L,.10,.57,0xa6afac)
 }
 yield
}


// La peatonal (zonaT.js) se ancla entera en 1_4 para conservar una sola copia aunque cruce cuatro celdas.
const zonaTId='1_4'
export function* terrazasT(b,t,n){
 if(t.id===zonaTId&&n===2)yield* peatonalT(b)
}
const jardinesPasaje=[[12.86,13.4,4.25],[23.25,14.92,4.87],[11.22,4.24,3.46]]
export function obstaculosTerrazas(id,rect){
 if(id==='2_5'){
  const giro=Math.atan2(29.5,-37.8),u=Math.cos(giro),v=Math.sin(giro)
  for(const [s,d,w] of jardinesPasaje)rect(548.7+u*s+v*d,1039+v*s-u*d,w+.2,1.7,giro)
 }
 if(id==='1_5')for(const [e,f] of MUROS_ATL)rect(...enAtl((e+f)/2,1.1),f-e,2.2,Math.atan2(ATL.v,ATL.u))
 if(id===zonaTId)obstaculosT(rect)
}
