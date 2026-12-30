import {cierre} from './calzadaCerrada.js'
import {R} from './nivelGrafico.js'
import {acabadoBus} from './loteTM.js'
import {altura} from './relieve.js'
import {reflejar} from './metal.js'
// Los vehículos trazan su reflejo a resolución completa: son curvos, están
// cerca y se mueven; a 1/4 de resolución sus vidrios se ven en bloques.
const reflejarAuto=(material,sonda,barniz=false)=>reflejar(material,sonda,barniz,true)
import {ambulancias} from './ambulancias.js'
import {autoReal,autoListo,placasReales,placasTaxi,patrullaReal,texturaTaxi,texturaServicio,texturaBus,datosAuto,dosTintas,teñir,ordenarAutos,apurados} from './autosReales.js'
import {pintarBus} from './rotulosBus.js'
import {plan} from './planificador.js'
import {T,scene,camera,Batch,V,pick,mats,PI,clamp,hour,mobile} from './render.js'
export const cars=[],traffic=[]
const negro=0x101316,goma=0x202126,acero=0xb5babd,blanco=0xffffff
const {cos,sin,abs,pow,hypot}=Math
const punto=(x,y,r,g)=>{g.beginPath();g.arc(x,y,r,0,PI*2);g.fill()}
const lienzo=(w,h)=>{
 const c=document.createElement('canvas');c.width=w;c.height=h
 return c.getContext('2d',{willReadFrequently:true})
}
function textura(g){
 const t=new T.CanvasTexture(g.canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 return t
}
function degradado(g,y,h,...colores){
 const r=g.createLinearGradient(0,y,0,y+h)
 colores.forEach((c,i)=>r.addColorStop(i/(colores.length-1),c))
 return r
}
// En un solo mapa por auto van las dos placas, el aviso y las puertas.
// tipo: 'taxi' añade el aviso y la tinta de las puertas; 'servicio', el
// letrero verde; 'bus', el rutero y el letrero del costado (rotulosBus.js).
// La tinta va sobre fondo transparente: deja ver la pintura.
function decal(str,yellow,tipo=false,bus){
 const taxi=tipo==='taxi',servicio=tipo==='servicio',deBus=tipo==='bus'
 // El letrero del servicio especial mide casi dos metros: lleva más resolución.
 const k=servicio||deBus?4/3:2/3,g=lienzo(Math.round(384*k),taxi?294:servicio?320:deBus?Math.round(512*texturaBus.alto):119)
 g.scale(k,k)
 g.fillStyle=yellow?'#ffcd18':'#ebede5';g.fillRect(0,0,384,179)
 g.strokeStyle='#1e201e';g.lineWidth=6
 g.beginPath();g.roundRect(9,9,366,160,13);g.stroke()
 g.fillStyle='#181915';g.font='bold 112px Arial';g.textAlign='center'
 const [letras,num]=str.split(' ')
 g.fillText(letras,100,121,148);g.fillText(num,282,121,148)
 punto(192,84,7.3,g)
 g.font='bold 27px Arial';g.fillText('BOGOTÁ D.C.',192,155,180)
 for(const x of [60,324])for(const y of [22,148]){
  g.fillStyle='#373931';punto(x,y,5,g);g.fillStyle='#b6b297';punto(x-1,y-1,3.4,g)
 }
 if(taxi){
  // El aviso reglamentario es blanco con letras negras.
  g.fillStyle=degradado(g,179,111,'#ffffff','#f4f4ee','#deded6')
  g.fillRect(0,179,384,111);g.fillStyle='#0a100f';g.font='bold 100px Arial'
  g.fillText('T A X I',192,270,297)
  // Puertas delanteras: recuadro de la empresa y leyenda del servicio.
  g.strokeStyle=g.fillStyle='#0c0d0e';g.lineWidth=8;g.strokeRect(14,297,164,138)
  g.font='bold 46px Arial';g.fillText('TAXIS',96,352,140)
  g.font='bold 56px Arial';g.fillText('LA 93',96,414,140)
  g.font='bold 30px Arial';g.fillText('SERVICIO PÚBLICO',286,378,184)
 }
 if(servicio){
  g.fillStyle='#1f7a3d';g.font='bold 52px Arial';g.fillText('SERVICIO ESPECIAL',192,227,372)
 }
 if(deBus)pintarBus(g,g.canvas.width,g.canvas.height,bus)
 const t=textura(g)
 return new T.MeshLambertMaterial({map:t,emissiveMap:t,emissive:0x424242,alphaTest:tipo?.5:0})
}
// Tres bandas en una sola textura compartida. Los faros siguen la curva
// del guardabarros, con proyectores, guías de luz y catadióptricos.
function opticas(){
 const g=lienzo(512,512)
 g.fillStyle='#18191d';g.fillRect(0,0,512,512)
 for(let j=0;j<3;j++){
  g.save();g.translate(0,128*j)
  const l=j===2
  g.fillStyle=degradado(g,0,128,'#14181f','#485058','#16242f','#818a94','#24272c')
  g.fillRect(0,0,256,128)
  for(const x of l?[100]:[86,169]){
   const r=l?52:j?36:32,y=j?61:68
   g.fillStyle=degradado(g,y-r,2*r,'#efffff','#575b5b','#c4d0db','#3a434b')
   punto(x,y,r,g)
   const a=g.createRadialGradient(x-5,y+4,3,x,y,r*.87)
   ;['#f3fbff','#a1bbce','#394350','#0e131a','#646e76'].forEach((c,k)=>a.addColorStop(k/4,c))
   g.fillStyle=a;punto(x,y,r*.83,g)
   g.fillStyle='#f4fcff';punto(x-8,y-8,r*.159,g)
  }
  g.fillStyle=degradado(g,24,84,'#9d5920','#ffdc8b','#ca6017')
  for(let x=l?195:218;x<244;x+=7)g.fillRect(x,24,5,77)
  g.strokeStyle='#f5ffff';g.lineWidth=l?6:10;g.lineCap='round';g.lineJoin='round'
  g.beginPath()
  if(j===1){g.moveTo(198,104);g.lineTo(22,104);g.lineTo(22,21);g.lineTo(202,21)}
  else{g.moveTo(15,88);g.lineTo(49,109);g.lineTo(197,109);g.lineTo(230,88)}
  g.stroke()
  g.fillStyle=degradado(g,0,128,'#4e0e19','#c43932','#7d0c13','#2d0b17')
  g.fillRect(256,0,256,128)
  g.fillStyle='#990f1f'
  for(let x=263;x<512;x+=9)g.fillRect(x,18,3,87)
  g.fillStyle=degradado(g,62,31,'#844539','#f4e9d9','#a2978d')
  g.fillRect(283,62,l?195:91,31)
  g.strokeStyle='#ff3730';g.lineWidth=j===1?14:11
  g.beginPath();g.moveTo(275,34);g.lineTo(488,34);g.lineTo(469,103);g.lineTo(387,103);g.stroke()
  g.strokeStyle='#ff7d65';g.lineWidth=3;g.stroke()
  g.restore()
 }
 // Rejillas perforadas con borde biselado.
 for(let j=0;j<10;j++)for(let i=0;i<24;i++){
  const x=i*22-j%2*11,y=j*13+389
  g.fillStyle='#0b0d0f';g.fillRect(x,y,19,10)
  g.fillStyle='#3a3d3d';g.fillRect(x,y,19,2)
 }
 return textura(g)
}
// Los radios, el disco y las tuercas se ven sobre la concavidad del rin.
// Tres patrones comparten un atlas. Los neumáticos conservan el volumen.
function rines(){
 const g=lienzo(768,256)
 for(let j=0;j<3;j++){
  g.save();g.translate(128+j*256,128)
  const disco=(r,c)=>{g.fillStyle=c;punto(0,0,r,g)}
  g.fillStyle='#15161a';g.fillRect(-128,-128,256,256)
  disco(125,'#36393b');disco(121,'#131415');disco(115,'#292c2c');disco(110,'#1f2123')
  const taxi=j===2,n=taxi?8:j===1?5:6
  const c=degradado(g,-93,186,'#f4f6f9','#8b8d8e','#d5d9da','#777b80')
  disco(95,'#101216');disco(93,c);disco(89,'#55595e');disco(85,'#111317');disco(73,'#343638')
  for(let r=50;r<72;r+=4){
   g.lineWidth=1;g.strokeStyle='#474a4c';g.beginPath();g.arc(0,0,r,0,2*PI);g.stroke()
  }
  for(let i=0;i<n;i++){
   g.rotate(2*PI/n)
   const radio=(a,b,d,e,col)=>{
    g.beginPath();g.moveTo(-a,17);g.lineTo(-b,90);g.lineTo(d,90);g.lineTo(e,17);g.fillStyle=col;g.fill()
   }
   radio(19,taxi?18:31,taxi?18:24,19,'#585b5f')
   radio(13,taxi?14:28,taxi?10:18,14,c)
   if(!taxi){
    g.fillStyle='#23262a';g.beginPath();g.moveTo(0,j===1?44:29);g.lineTo(-17,87);g.lineTo(9,87);g.fill()
   }
   g.fillStyle='#56595d';g.fillRect(-2,98,4,10)
  }
  disco(32,c);disco(14,'#343639');disco(10,'#7d868c')
  for(let k=0;k<(taxi?4:5);k++){
   g.rotate(2*PI/(taxi?4:5));g.fillStyle='#24282c';punto(0,22,5.5,g)
   g.fillStyle='#abb0ad';punto(-1,21,3.4,g)
  }
  g.restore()
 }
 return textura(g)
}
// Relieve común para ojos, cejas y labios. El color de la piel se aplica
// en cada malla, y la esquina blanca se reserva para la ropa y el pelo.
function caraConductor(){
 const g=lienzo(256,256)
 g.fillStyle='#fff';g.fillRect(0,0,256,256)
 const sombra=(x,y,r,c)=>{
  const a=g.createRadialGradient(x,y,0,x,y,r)
  a.addColorStop(0,c);a.addColorStop(1,'rgba(105,59,45,0)')
  g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r)
 }
 const curva=(x,y,u,v,a,b,tono,w)=>{
  g.strokeStyle=tono;g.lineWidth=w;g.lineCap='round'
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(u,v,a,b);g.stroke()
 }
 for(const k of [-1,1]){
  g.save();g.translate(128,0);g.scale(k,1)
  sombra(41,120,32,'#957761')
  sombra(16,149,17,'#c09672')
  sombra(71,156,28,'#ffe2dc')
  curva(20,108,40,97,63,109,'#634835',6)
  curva(22,108,40,98,67,110,'#342c25',3)
  g.fillStyle='#fffce9';g.beginPath();g.moveTo(25,128)
  g.quadraticCurveTo(39,115,55,125);g.quadraticCurveTo(39,135,25,128);g.fill()
  g.fillStyle='#473321';punto(39,126,5.3,g)
  g.fillStyle='#211b1a';punto(39,126,3.4,g)
  g.fillStyle='#ffe9c1';punto(37,124,1.6,g)
  curva(24,128,40,115,56,125,'#473127',2.8)
  curva(26,132,41,136,54,131,'#927260',1.1)
  curva(6,155,11,151,15,154,'#78513f',3.4)
  g.restore()
 }
 sombra(128,181,36,'#ddac9d')
 curva(101,181,128,190,155,181,'#c18880',5.6)
 curva(101,180,129,184,155,180,'#653d38',2.4)
 return new T.MeshPhongMaterial({map:textura(g),vertexColors:true,side:T.DoubleSide,specular:0x0b0b0a})
}

// El eje local -Z va hacia el frente. La cabina de un taxi compacto
// empieza antes que la de un sedán y su portón llega casi vertical.
const modelos=[
 // altura, radio, media vía exterior, pie y cabeza del parabrisas,
 // comienzo y fin de la luneta, altura de capó, cintura y tapa trasera.
 [1.451,.323,.914,-.998,-.16,.932,1.827,.738,.91,.989],
 [1.708,.369,.954,-1.02,-.27,1.493,2.064,.902,1.068,1.094],
 [1.563,.302,.90,-1.248,-.294,1.485,2.093,.703,.884,1.006]
]
// Modelos del tráfico, por ventas en Colombia de 2016 a 2026. Cada uno usa su
// malla real (clave en dist/autos, ver source/autos/README.md). Si la malla no
// carga se dibuja la carrocería generada de su familia con estas proporciones.
// Datos: nombre, familia (0 baja, 1 alta), escalas x y z, estilo, clave de la
// malla y peso en el reparto (más alto, más carros de ese modelo en la calle).
export const perfilesCarro=[
 ['Renault Duster',1,.99,1.06,1.02,'suv','duster1',9],['Renault Logan',0,1.02,.98,1.08,'sedan','logan2',8],
 ['Kia Picanto',0,.85,.91,.89,'micro','picanto3',8],['Toyota Corolla Cross',1,1.01,1.01,1.06,'crossover','corollacross',5],
 ['Mazda 3',0,1.01,.99,1.07,'sedan','mazda3',4],['Suzuki Swift',0,.89,.93,.92,'hatch','swift',4],
 ['Toyota Hilux',1,1.06,1.04,1.10,'pickup','hilux8',4],['Renault Twingo',0,.84,.9,.86,'micro','twingo',4],
 ['Kia Sportage',1,1,1.02,1.04,'suv','sportage4',3],['Toyota Prado',1,1.08,1.08,1.10,'suv','prado150',3],
 ['Toyota Fortuner',1,1.05,1.06,1.10,'suv','fortuner',3],['Hyundai Tucson',1,1,1.02,1.04,'suv','tucson',3],
 ['Nissan Frontier',1,1.06,1.04,1.10,'pickup','frontier',3],['Hyundai HB20',0,.92,.95,.95,'hatch','hb20',2],
 ['Suzuki Vitara',1,.95,1,.99,'crossover','vitara',2],['Hyundai H1',1,1.08,1.16,1.12,'van','h1',1],
 ['Chevrolet Damas',1,.82,1.14,.8,'microvan','n300',1],['Chevrolet NPR',1,1.1,1.2,1.12,'camion','nhr',1],
 ['Fiat Ducato',1,1.08,1.3,1.08,'van','ducato',1],
 ['Mazda CX-5',1,1.01,1.03,1.08,'suv','cx5',3],
 ['Tesla Model Y',1,1.04,1,1.1,'crossover','modely',3],
 ['Ford EcoSport',1,.96,1,1,'crossover','ecosport',3],['VW Polo',0,.95,.96,1,'hatch','polo',2],
 ['BYD Dolphin',0,.95,1,.98,'hatch','dolphin',3],['Chevrolet Corsa Evolution',0,.95,.96,1,'sedan','corsa',3],
 ['Ford Ranger',1,1.06,1.06,1.12,'pickup','ranger',2],['Renault Symbol',0,.98,.96,1.04,'sedan','symbol',3],
 ['Renault Kangoo',1,.92,1.14,.95,'van','kangoo',1],['Mercedes-Benz Sprinter',1,1.1,1.5,1.5,'minibus','sprinter',1],
 ['Chevrolet Spin',1,.98,1.1,1,'crossover','spin',2],['Renault Trafic',1,1.05,1.3,1.1,'van','trafic',1],
 ['Hyundai Grand i10',0,.9,.95,.92,'hatch','grandi10',2],
 // Buses del SITP: peso 0, no entran al reparto; ver busesTrafico.
 ['Padrón SITP',1,1,1,1,'bus','padron',0],['Padrón dual',1,1,1,1,'bus','dual',0],
 ['Buseta SITP',1,1,1,1,'bus','buseta',0],['Padrón GNV',1,1,1,1,'bus','padrongnv',0],
 // Los del patio del Terminal (salitreDBuses.js): se visten sobre la reserva de parqueados.
 ['Bus intermunicipal',1,1,1,1,'bus','intermunicipal',0],
 // Una sola en circulación, fuera del reparto (createCars).
 ['Ambulancia',1,1.1,1.5,1.12,'camion','ambulancia',0]
]
// Uno por cada veinte carros, más o menos. Los del núcleo hacen el circuito del
// carril derecho de la 15 (r=3) y paran en sus refugios; los demás solo
// circulan afuera, cada uno por su corredor (ver transito.js).
// Datos: clave, servicio, color, ruta, destino, número interno, placa, metros en r=3 y peso.
// Los del núcleo llevan rutas que sí suben por la 15; afuera cada bus toma una
// de la avenida en que aparece (rutasBus.js).
// Con peso 0 no salen: los intermunicipales están listos para las avenidas, sin activar.
const busesTrafico=[
 ['padron','zonal',0x00658e,'B906','Toberín','Z63-7041','SKF 742',536],
 ['buseta','zonal',0x00658e,'C134','Tibabuyes','Z67-4122','WMP 418',200],
 ['padrongnv','zonal',0x00658e,'A117','Chapinero','Z45-7318','TMZ 615'],
 ['dual','dual',0xe31837,'K86','Portal ElDorado','N0538','SKE 239'],
 ['intermunicipal','intermunicipal',0xf0f0ec,'','Tunja','8023','SXT 318',undefined,0]
].filter(([clave,,,,,,,,peso=1])=>peso&&perfilesCarro.some(p=>p[6]===clave))
// Puertas delanteras frente a los refugios de la 15 (barrio.js).
const paraderos15=[-91,-197]
// Baraja del reparto: cada modelo aparece tantas veces como su peso y se
// recorre con un paso primo, así los modelos quedan mezclados y el orden no
// depende del azar.
const especiales=new Set(['sprinter','h1'])
const baraja=perfilesCarro.flatMap((p,i)=>especiales.has(p[6])?[]:Array(p[7]??1).fill(i))
const pasoBaraja=[37,41,43,47,53,59,61,67].find(n=>baraja.length%n)
// Taxis: el Picanto (Ekotaxi) lidera las ventas de la década y el Grand i10
// (Grand Metro) las de 2026. Se alternan.
const perfilesTaxi=['picanto3','grandi10'].map(k=>perfilesCarro.findIndex(p=>p[6]===k))
// Desplazamiento del remate de techo, caída trasera y elevación de
// los extremos de las ópticas. Las dos distancias comparten el mismo patrón.
const remates=[
 [.17,.018,.027],[-.11,-.015,-.018],[.51,.058,.026],[.6,.132,-.014],
 [.09,.031,.015],[-.09,-.032,-.044],[.53,.027,.018],[.36,-.035,.039],
 [.19,-.003,-.036],[-.014,.024,.032],[.68,.097,.038],[-.12,-.052,.052],
 [-.08,-.057,.063],[.45,-.02,.057],[-.13,-.108,.03],[.03,-.062,.013],
 [-.07,-.018,-.026],[.26,.055,.006],[-.56,0,.021],[.65,.07,-.035]
]
const perfilesFamilia=[[],[]],filasPerfil=[]
for(const [perfil,[,familia]] of perfilesCarro.entries())filasPerfil[perfil]=perfilesFamilia[familia].push(perfil)-1
function aplicarPerfil(p,perfil,definicion,inicioRuedas,finRuedas,pieza,platon){
 const [,,sx,sy,sz,estilo]=definicion
 const compacto=estilo==='hatch'||estilo==='micro',alto=estilo==='suv'||estilo==='crossover'
 const [remate,caida,optica]=remates[perfil%remates.length]
 const techo=definicion[1]?1.068:.91
 const frenteY=(perfil-9.5)*.0017,frenteX=1+((perfil%5)-2)*.016
 for(let i=0;i<p.length;i+=3){
  const x=p[i],y=p[i+1],z=p[i+2]
  let px=x,py=y,pz=z
  // Las ruedas conservan su forma alrededor del eje en los dos LOD.
  if(i<inicioRuedas||i>=finRuedas){
   if(i>=platon){
    if(estilo!=='pickup'){p[i]=p[i+1]=p[i+2]=0;continue}
    p[i]=x*sx;p[i+1]=y*sy;p[i+2]=z*sz
    continue
   }
   const parteAlta=clamp((y-techo)/.48,0,1),trasera=clamp((z-.31)/(definicion[1]?1.17:.61),0,1)
   // Llevar la luneta hasta el portón en compactos y acortar la cabina
   // en la camioneta. El contorno de rueda permanece sobre su eje.
   pz+=parteAlta*trasera*remate
   py+=parteAlta*trasera*caida
   if(estilo==='sedan'&&z>1.15)py-=.073*clamp((z-1.15)/.9,0,1)*clamp((y-.54)/.31,0,1)
   if(compacto)py+=.062*parteAlta
   if(alto)py+=.045*parteAlta
   if(estilo==='micro')px*=1-.06*parteAlta
   if(estilo==='pickup'){
    // Trasladar solo el cristal, los pilares y el techo. La caja,
    // los guardabarros y los pilotos mantienen el largo de la carrocería.
    pz=z
    if(y>1.184||pieza==='luna'&&y>1.01){
     const fondo=clamp((z-.35)/1.14,0,1)
     pz-=fondo*(.52+.38*(1-parteAlta))
    }
   }
   if(z< -1.75){
    const peso=clamp((-z-1.75)*2.8,0,1)*clamp((y-.25)*5,0,1)
    py+=peso*(frenteY+optica*clamp((abs(x)-.25)*2,0,1))
    px*=1+peso*(frenteX-1)
   }
  }
  p[i]=px*sx;p[i+1]=py*sy;p[i+2]=pz*sz
 }
}
// Para medir: ?autos=no vuelve a las carrocerías generadas y ?autos=<clave>
// pone esa malla real en todos los perfiles. ?taxis=todos vuelve taxi a
// cada carro, para revisar el aviso y los rótulos sobre cualquier malla.
const consulta=new URLSearchParams(globalThis.location?.search)
const autosPrueba=consulta.get('autos'),taxisPrueba=consulta.get('taxis')==='todos'
function plantilla(id,detalle,perfil=0,generada=false){
 // La malla real sustituye a la generada cuando ya está cargada.
 const malla=!generada&&(autosPrueba==='no'?null:autosPrueba||perfilesCarro[perfil][6])
 const real=malla&&autoReal(malla,detalle)
 if(real)return real
 const base=(detalle?3:0)+id
 const geometria=basesAutos[base]??(basesAutos[base]=modelo(id,detalle))
 if(id===2)return geometria
 const clave=perfil*6+base
 if(plantillas[clave])return plantillas[clave]
 const definicion=perfilesCarro[perfil],partes={}
 const {dimensiones,ruedas}=geometria,[,,sx,sy,sz]=definicion
 for(const [pieza,original] of Object.entries(geometria.partes)){
  const geo=new T.BufferGeometry()
  geo.setIndex(original.index)
  for(const [nombre,atributo] of Object.entries(original.attributes)){
   if(nombre!=='normal')geo.setAttribute(nombre,nombre==='position'?atributo.clone():atributo)
  }
  // Los índices, colores y UV de la familia son los mismos en cada perfil.
  const p=geo.attributes.position.array
  const [inicio,fin]=pieza==='rin'?[0,p.length]:!detalle&&pieza==='moldura'?ruedas:[0,0]
  aplicarPerfil(p,perfil,definicion,inicio,fin,pieza,pieza==='moldura'?geometria.platon:Infinity)
  geo.computeVertexNormals()
  if(pieza==='luna'||pieza==='persona'||pieza==='rin')suavizar(geo,false)
  partes[pieza]=geo
 }
 return plantillas[clave]={partes,dimensiones:new T.Vector4(dimensiones.x*sx,dimensiones.y*sy,dimensiones.z*sz,dimensiones.w*sz)}
}
const interp=(a,b,t)=>a+(b-a)*t
function modelo(id,detalle){
 const [Y,R,W,A,P,Q,C,capo,base,cola]=modelos[id]
 const suv=id===1,taxi=id===2,corto=suv||taxi
 const batch=new Batch(new T.Group(),false,false)
 const pintura='chapa',mate='moldura',luna='luna'
 const bajo=suv?.207:.168,del=-2.295,tras=2.249
 const ejes=[taxi?-1.442:-1.387,taxi?1.465:1.369]
 const largo=taxi?.965/.886:1
 const diam=(R+(suv?.069:.048))*largo,via=W-.133
 const frenteY=suv?.54:.435,trasY=suv?.729:taxi?.592:.647
 const caja=(c,...p)=>batch.box(mate,c,...p)
 const linea=(c,p,q,r=.008,m=mate,n=4)=>{
  if(r>=.011)return batch.rod(m,c,p,q,r,r,n)
  // Las juntas finas siguen el paño que las recibe. No necesitan un
  // cilindro entero para un rebaje de pocos milímetros.
  const costado=abs(p[0])>W*.935&&abs(q[0])>W*.935
  const u=q[1]-p[1],v=costado?q[2]-p[2]:q[0]-p[0],f=r/hypot(u,v)
  const borde=(a,k)=>[a[0]+(costado?0:k*u*f),a[1]-k*v*f,a[2]+(costado?k*u*f:0)]
  batch.face(m,[borde(p,1),borde(p,-1),borde(q,-1),borde(q,1)],c)
 }
 const capa=(m,a,b,c,uv)=>{
  for(let j=1;j<a.length;j++)batch.face(m,[a[j-1],a[j],b[j],b[j-1]],c,uv)
 }
 const lomo=z=>interp(base,cola+.035,(clamp(z,A,C)-A)/(C-A))
 const Wp=W*.778
 const canto=z=>z<A?interp(capo,base,1-pow((z-A)/(del-A),1.49)):z>C?interp(lomo(C),cola,pow((z-C)/(tras-C),1.19)):lomo(z)
 const ancho=z=>W-(z<A?.116:suv?.085:.109)*pow(clamp(z<A?(z-A)/(del-A):(z-C)/(tras-C),0,1),2.59)
 const curva=(z,x,y)=>{
  const f=z<0,desv=clamp(f?(z+1.887)/(del+1.887):(z-2.099)/(tras-2.099),0,1)
  return z+(f?1:-1)*desv*((f?.18:.138)*pow(abs(x)/ancho(z),3)+.27*pow(y-(f?.47:.691),2))
 }
 const extremo=(k,x,y,d=0)=>[x,y,curva(k<0?del:tras,x,y)+k*d]
 // El labio y la bóveda del paso de rueda siguen el arco hasta el estribo.
 // Los extremos interiores de cada paso se cierran para tapar el suelo.
 const tramos=new Map([[del,bajo],[tras,bajo],[A,bajo],[C,bajo],[.22,bajo]])
 if(detalle)for(const z of [-2.204,-2.021,-1.887,-.82,.743,1.908,2.118,2.198])tramos.set(z,bajo)
 for(const z0 of ejes){
  const n=detalle?13:6
  for(const z of tramos.keys())if(abs(z-z0)<=diam+.023)tramos.delete(z)
  for(let j=0;j<=n;j++)tramos.set(z0-diam*cos(PI*j/n),R+diam*sin(PI*j/n))
  for(let k of [-1,1])tramos.set(z0+k*(diam+.021),bajo)
 }
 const franjas=[...tramos.keys()].sort((a,b)=>a-b)
 function lateral(z,k){
  const w=ancho(z),s=canto(z),h=tramos.get(z),d=s-h
  const punto=(f,y)=>[k*w*f,y,curva(z,w*f,y)]
  const a=punto(.963,h),b=punto(.991,h+.124*d),c=punto(.988,s-.202*d)
  const p=punto(1,s-.099*d),q=punto(.994,s-.044*d),r=punto(.907,s)
  return detalle?[a,b,c,p,q,r]:[a,p,r]
 }
 for(const k of [-1,1]){
  let iz
  for(const z of franjas){
   const der=lateral(z,k)
   if(iz){
    const hueco=iz[0][1]>bajo+.001||der[0][1]>bajo+.001
    for(let j=1;j<der.length;j++){
     const oscuro=j===1&&detalle&&(suv||hueco)
     const quad=[iz[j-1],iz[j],der[j],der[j-1]]
     batch.face(oscuro?mate:pintura,k>0?quad:quad.reverse(),oscuro?goma:blanco)
    }
    if(hueco&&detalle){
     const a=iz[0],b=der[0]
     batch.face(mate,[a,b,[k*(via-.18),b[1],b[2]],[k*(via-.18),a[1],a[2]]],0x0f0f11)
    }
   }
   iz=der
  }
 }
 caja(negro,0,bajo+.062,0,via*2-.222,.132,4.166)
 // Parachoques. La cara continúa hasta el labio sin el abanico de
 // triángulos coplanares sobre el que se solían montar las luces.
 for(const k of [-1,1]){
  const z=k<0?del:tras,arista=lateral(z,1)
  const filas=arista.map(([x,y],i)=>{
   const n=detalle?8:4
   return Array.from({length:n+1},(_,j)=>extremo(k,x*(1-2*j/n),y))
  })
  for(let i=1;i<filas.length;i++)
   capa(i===1&&detalle&&suv?mate:pintura,filas[i-1],filas[i],i===1&&detalle&&suv?goma:blanco)
 }
 // Cierre del capó y de la tapa del baúl. Las líneas tensas de cada
 // aleta se funden en el borde bajo del parabrisas.
 const bajos=(z,u)=>{
  const w=ancho(z),f=abs(u)
  const borde=z<0?(z-del)/(A-del):(tras-z)/(tras-C)
  const h=canto(z)+(.042*(1-f*f)+.012*(1-Math.min(1,abs(.75-f)*4)))*clamp(borde*3,0,1)
  return [u*w*.907,h,curva(z,u*w*.907,h)]
 }
 const altos=(z,u)=>{
  const centro=(P+Q)/2,t=(z-centro)/((Q-P)/2)
  return [u*(Wp-.026*t*t),Y-.026*t*t-.051*u*u,z]
 }
 const fila=(fn,z,n)=>Array.from({length:n+1},(_,i)=>fn(z,1-2*i/n))
 const n=detalle?8:4
 for(const k of [-1,1]){
  const estaciones=k<0?[...franjas.filter(z=>z<A),A]:[C,...franjas.filter(z=>z>C)]
  let ant
  for(const z of estaciones){
   const sig=fila(bajos,z,n)
   if(ant)capa(pintura,ant,sig,blanco)
   ant=sig
  }
 }
 const techo=detalle?[P,P+.175,.32,Q-.135,Q]:[P,.32,Q]
 let ant
 for(const z of techo){
  const sig=fila(altos,z,n)
  if(ant)capa(pintura,ant,sig,blanco)
  ant=sig
 }
 const vidrio=(k,u,t)=>{
  const a=bajos(k<0?A:C,u),b=altos(k<0?P:Q,u)
  return [interp(a[0],b[0],t),interp(a[1],b[1],t)+t*(1-t)*.102,interp(a[2],b[2],t)+k*.119*t*(1-t)*(1-u*u)]
 }
 for(const k of [-1,1]){
  for(const [i,j] of (detalle?[[0,.5],[.5,1]]:[[0,1]])){
   const u=fila((t,x)=>vidrio(k,x,t),i,n),v=fila((t,x)=>vidrio(k,x,t),j,n)
   const s=k<0?1.5:2.5,r0=k<0?i:j,r1=k<0?j:i
   capa(luna,k<0?u:v,k<0?v:u,k<0?0x273946:0x182532,[s,r0,s,r0,s,r1,s,r1])
  }
  if(detalle){
   const marco=fila(altos,k<0?P:Q,n)
   for(let j=0;j<n;j++)linea(negro,marco[j],marco[j+1],.018)
   for(const d of [-1,1]){
    linea(negro,vidrio(k,d,0),vidrio(k,d,.5),.036)
    linea(negro,vidrio(k,d,.5),vidrio(k,d,1),.036)
    if(k<0){
     const wiper=(x,t)=>{const p=vidrio(k,x,t);p[1]+=.017;return p}
     linea(negro,wiper(d*.06,.055),wiper(d*.79,.106),.011)
    }
   }
   if(k>0&&corto){
    const l=vidrio(k,-.42,.094),r=vidrio(k,.29,.146)
    linea(negro,[l[0],l[1],l[2]+.028],[r[0],r[1],r[2]+.028],.014)
   }
  }
 }
 // Los montantes A y C siguen la inclinación de las lunas, sin extremos
 // flotantes. B divide las dos puertas y queda un pequeño cristal fijo.
 const B=.232,E=corto?1.242:1.177
 for(const k of [-1,1]){
  const abajo=z=>bajos(z,k),arriba=z=>altos(z,k)
  const paño=(a,b,c,d,m,t)=>{
   const q=[a,b,c,d]
   batch.face(m,k>0?q:q.reverse(),t)
  }
  const a=abajo(A),f=abajo(A+.092),p=arriba(P),q=arriba(P+.081)
  const r=arriba(Q),s=arriba(Q-(corto?.116:.143)),u=abajo(C-(corto?.223:.363)),v=abajo(C)
  paño(a,p,q,f,pintura,blanco)
  paño(f,q,arriba(B+.02),abajo(B-.053),luna,0x273946)
  paño(abajo(B-.053),arriba(B+.02),arriba(B+.135),abajo(B+.053),mate,negro)
  paño(abajo(B+.053),arriba(B+.135),s,u,luna,0x17212a)
  paño(u,s,r,v,pintura,blanco)
  if(!detalle){
   const espejo=(x,y,z)=>[k*(W+x),base+y,A+z]
   batch.face(mate,[espejo(-.094,.021,.21),espejo(.171,.064,.207),espejo(.17,.155,.242),espejo(-.031,.143,.242)],goma)
   batch.face(mate,[espejo(-.031,.143,.242),espejo(.17,.155,.242),espejo(.17,.109,.346),espejo(-.031,.097,.36)],0x4f5358)
   linea(negro,a,p,.024,mate,3)
   linea(negro,r,v,.023,mate,3)
  }
  if(detalle){
   linea(negro,f,q,.015)
   linea(negro,s,u,.025)
   linea(suv?acero:negro,abajo(A),abajo(C),suv?.019:.014)
   for(let j=1;j<techo.length;j++)linea(taxi?negro:acero,arriba(techo[j-1]),arriba(techo[j]),.014)
   if(corto)linea(negro,abajo(E),arriba(1.09),.017)
   if(suv){
    linea(0x606569,[k*.632,Y+.014,-.081],[k*.632,Y+.007,1.468],.027,mate,6)
    for(const z of [-.045,1.407])caja(goma,k*.632,Y-.028,z,.078,.093,.157)
   }
  }
 }
 if(corto){
  batch.box(pintura,blanco,0,Y-.066,Q+.073,Wp*2,.061,.18)
  caja(goma,0,Y-.099,Q+.114,Wp*1.94,.033,.137)
 }

 // Ruedas con hombro redondeado. Solo el dibujo visible del rin gira,
 // en la misma pasada para las cuatro ruedas, sin actualizar vértices.
 const inicioRuedas=batch.chunks[mate]?.pos.length??0
 for(const z of ejes)for(const k of [-1,1]){
  const rueda=(x,r,a)=>[k*(via+x),R+sin(a)*R*r,z+cos(a)*R*r*(detalle?1:largo)]
  const secciones=detalle?24:10,radio=taxi?.855:suv?.954:.977
  const uv=(r,a)=>[(id+.5+.5*r*cos(a))/3,.5+.5*r*sin(a)]
  for(let i=0;i<secciones;i++){
   const a=2*PI*i/secciones,b=2*PI*(i+1)/secciones
   if(detalle){
    const pt=(x,r)=>[rueda(x,r,a),rueda(x,r,b)]
    const neutro=[.002,.002,.002,.002,.002,.002,.002,.002]
    batch.face('rin',[...pt(-.096,1),...pt(.084,1).reverse()],0xd2d1ce,neutro)
    batch.face('rin',[...pt(.084,1),...pt(.112,radio).reverse()],blanco,neutro)
    const h=radio*.722
    batch.face('rin',[...pt(.112,radio),...pt(.117,h).reverse()],blanco,[...uv(.973,a),...uv(.973,b),...uv(.729,b),...uv(.729,a)])
    batch.face('rin',[rueda(.094,0,0),...pt(.117,h)],blanco,[...uv(0,0),...uv(.729,a),...uv(.729,b)])
    batch.face('rin',[rueda(-.096,0,0),...pt(-.096,1)],goma,neutro)
   }else{
    const p=rueda(.111,1,a),q=rueda(.111,1,b)
    batch.face(mate,[p,q,rueda(-.1,1,b),rueda(-.1,1,a)],negro)
    batch.face(mate,[rueda(.111,0,0),p,q],0x1a1a1b)
    batch.face(mate,[rueda(.117,0,0),rueda(.117,.67,a),rueda(.117,.67,b)],0x878a8c)
   }
  }
 }
 const finRuedas=batch.chunks[mate]?.pos.length??0
 // Extremos de cada reflector en coordenadas de la defensa.
 for(const k of [-1,1]){
  const rear=k>0,h=rear?cola:capo
  for(const d of [-1,1]){
   const xs=rear?(taxi?[.539,.64,.721,.771]:[.336,.48,.654,.792]):suv?[.443,.572,.704,.791]:taxi?[.356,.497,.631,.736]:[.349,.492,.665,.764]
   const y=rear?(taxi?[.159,.226,.24,.184]:[.136,.154,.166,.124]):taxi?[.17,.215,.232,.182]:suv?[.156,.165,.163,.136]:[.087,.127,.136,.108]
   const arriba=rear?(taxi?[.119,.075,.044,.051]:[.085,.077,.042,.05]):suv?[.084,.066,.058,.073]:taxi?[.148,.101,.061,.062]:[.101,.08,.054,.067]
   const arista=(i,b,v)=>extremo(k,d*xs[i],h-arriba[i]-y[i]*b,v)
   const max=xs.length-1
   if(detalle){
    for(let i=0;i<max;i++){
     const a=arista(i,0,.026),b=arista(i+1,0,.026),c=arista(i+1,1,.026),e=arista(i,1,.026)
     const u=rear?.507:.007,r=u+.486*i/max,s=u+.486*(i+1)/max,t=.992-.25*id
     batch.face('faro',[a,b,c,e],d>0?blanco:0xfeffff,[r,t,s,t,s,t-.234,r,t-.234])
     batch.face(mate,[a,b,arista(i+1,0,-.023),arista(i,0,-.023)],negro)
     batch.face(mate,[e,c,arista(i+1,1,-.023),arista(i,1,-.023)],0x23252b)
     linea(rear?0x5a0b16:negro,a,b,.008)
     linea(rear?0x64141a:negro,e,c,.009)
    }
    for(const j of [0,max])batch.face(mate,[arista(j,0,.026),arista(j,1,.026),arista(j,1,-.024),arista(j,0,-.024)],negro)
   }else batch.face(mate,[arista(0,0,.04),arista(max,0,.04),arista(max,1,.04),arista(0,1,.04)],rear?0xbd1f19:0xe1e7e8)
  }
  const borde=extremo(k,0,rear?trasY:frenteY,.057)
  if(!detalle){
   const y=rear?trasY:frenteY
   const franja=(a,b,h,t,d,c)=>{
    for(const dir of [-1,1])batch.face(mate,[extremo(k,0,h,d),extremo(k,dir*a,h,d),extremo(k,dir*b,t,d),extremo(k,0,t,d)],c)
   }
   if(!rear){
    franja(.393,suv?.438:.309,bajo+.082,suv?.804:.633,.025,negro)
    franja(.638,.535,bajo+.031,bajo+.101,.042,0x373737)
    franja(.318,.339,y+.098,y+.126,.059,acero)
   }
   franja(.214,.214,y-.098,y+.098,.051,negro)
   franja(.196,.196,y-.085,y+.085,.065,taxi?0xeae9dc:0xffc229)
  }
  if(detalle){
   caja(negro,borde[0],borde[1],borde[2],.416,.196,.036)
   const parrilla=(x0,x1,y0,y1,c,rejilla=false)=>{
    const caras=(i,m)=>extremo(k,(m?x1:x0)*(i*.25-1),m?y1:y0,.018)
    for(let i=0;i<8;i++){
     const p=[caras(i,1),caras(i+1,1),caras(i+1,0),caras(i,0)]
     batch.face(rejilla?'faro':mate,p,c,[i/8,.232,(i+1)/8,.232,(i+1)/8,.011,i/8,.011])
    }
   }
   if(!rear){
    const alto=suv?.839:taxi?.564:.662
    parrilla(.337,suv?.437:.359,suv?.378:.355,alto,blanco,true)
    parrilla(suv?.616:.514,.438,bajo+.062,suv?.366:.354,blanco,true)
    for(let j=0;j<(suv?4:2);j++){
     const y=alto-.023-j*(suv?.069:.059),s=(suv?.443:.368)-.014*j
     for(const d of [-1,1])linea(j?0x5e666b:acero,extremo(-1,0,y,.034),extremo(-1,d*s,y,.029),j===0?.014:.009)
    }
    for(const d of [-1,1]){
     const a=extremo(-1,d*.566,.246,.029),b=extremo(-1,d*.738,.267,.026)
     const c=extremo(-1,d*.716,.414,.026),e=extremo(-1,d*(suv?.513:.576),.401,.025)
     batch.face(mate,[a,b,c,e],goma)
     linea(acero,a,b,.007)
     linea(0x9da5a5,extremo(-1,d*.607,.344,.029),extremo(-1,d*.696,.348,.029),.014)
    }
   }else{
    parrilla(.646,.714,bajo,bajo+.101,goma)
    for(const d of [-1,1]){
     linea(0xa60f13,extremo(k,d*.501,.343,.028),extremo(k,d*.686,.371,.028),.019)
     const z=extremo(k,d*.487,bajo+.057,.029)
     if(!taxi||d===-1){
      caja(acero,...z,.141,.051,.038)
      caja(negro,z[0],z[1],z[2]+.021,.126,.037,.015)
     }
    }
    linea(0x414448,extremo(k,-.265,trasY+.134,.028),extremo(k,.265,trasY+.134,.028),.011)
    for(const d of [-1,1]){
     const a=extremo(k,0,bajo+.228,.009),b=extremo(k,.445*d,bajo+.228,.01)
     const c=extremo(k,.535*d,bajo+.33,.017),e=extremo(k,.535*d,cola-.163,.013)
     linea(0x383838,a,b,.005)
     linea(0x373536,b,c,.005)
     linea(goma,c,e,.005)
    }
   }
   // Emblema abstracto en el eje de la parrilla.
   const c=extremo(k,0,rear?cola-.119:suv?.744:.584,.056)
   caja(0x364049,...c,.107,.058,.028)
   for(const d of [-1,1])linea(acero,[0,c[1]-.019,c[2]+k*.021],[d*.05,c[1]+.019,c[2]+k*.021],.009)
  }
 }
 // Los rótulos siguen formando una única malla. La placa lateral queda
 // embutida en la puerta, con el mismo código delante y atrás.
 const plano=(x,y,z,w,h,a,v0,v1)=>{
  const u=cos(a)*w/2,v=-sin(a)*w/2
  batch.face('placa',[[x-u,y-h/2,z-v],[x+u,y-h/2,z+v],[x+u,y+h/2,z+v],[x-u,y+h/2,z-v]],blanco,[0,v0,1,v0,1,v1,0,v1])
 }
 const corte=taxi?texturaTaxi.corte:0
 if(detalle)for(const k of [-1,1]){
  plano(...extremo(k,0,k>0?trasY:frenteY,.078),.391,.179,k>0?0:PI,corte,1)
 }
 if(taxi){
  caja(negro,0,Y+.012,.117,.661,.044,.242)
  if(!detalle)caja(0xffdf56,0,Y+.088,.117,.545,.137,.183)
  for(const k of [-1,1]){
   caja(negro,k*(W-.005),.564,.588,.02,.263,.557)
   if(detalle){
    // Casquete del aviso, con laterales redondeados y base magnética.
    const perfil=d=>[[.316,.03],[.299,.104],[.278,.148],[.251,.161],[-.251,.161],[-.278,.148],[-.299,.104],[-.316,.03]].map(([x,y])=>[x,Y+y,.117+d*.096])
    const a=perfil(k),b=perfil(-k)
    if(k>0)capa(mate,a,b,0xf7d44b)
    for(let j=1;j<a.length;j++)batch.face(mate,[a[j-1],a[j],[0,Y+.03,.117+k*.096]],0xfce16a)
    plano(k*(W+.008),.564,.588,.542,.251,k*PI/2,corte,1)
    plano(0,Y+.096,.117+k*.099,.514,.126,k>0?0:PI,texturaTaxi.tinta+.002,corte-.014)
    for(let j=0;j<9;j++)caja(negro,k*(W-.002),.603+j%2*.046,-.523+j*.046,.017,.046,.046)
   }
  }
 }
 if(detalle)for(const k of [-1,1]){
  // La junta trasera rodea el arco de la rueda y evita atravesar el neumático.
  const a=(z,y,f=.993)=>[k*W*f,y,z]
  const junta=(z,p)=>{
   const borde=a(z,lomo(z)-.038,1.003),centro=a(z,lomo(z)-.16)
   linea(0x343435,borde,centro,.0048)
   linea(0x343435,centro,p,.0048)
  }
  const z1=taxi?-.956:-.912,z2=taxi?1.207:1.148
  junta(z1,a(z1+.031,bajo+.089))
  junta(B,a(B-.013,bajo+.089))
  junta(z2,a(z2-.052,.755))
  linea(goma,a(z2-.052,.755),a(.928,.541),.005)
  linea(goma,a(.928,.541),a(.862,bajo+.089),.005)
  for(const z of [.034,.953]){
   const p=a(z,lomo(z)-.137)
   caja(0x363837,...p,.017,.039,.135)
   linea(taxi?goma:acero,[p[0]+k*.017,p[1]+.01,z-.071],[p[0]+k*.017,p[1]+.01,z+.071],.016,mate,6)
   for(const d of [-1,1])linea(taxi?goma:acero,[p[0]+k*.017,p[1]+.01,z+d*.071],[p[0],p[1],z+d*.089],.016)
  }
  linea(suv?acero:goma,a(-.912,bajo+.053),a(.902,bajo+.053),.011)
  const t=franjas.filter(z=>z<A).concat(A)
  for(let j=1;j<t.length;j++){
   const borde=(z,d)=>{const u=bajos(z,k*(.75+d*.0033));u[1]+=.002;return u}
   batch.face(mate,[borde(t[j-1],1),borde(t[j-1],-1),borde(t[j],-1),borde(t[j],1)],0x464645)
  }
  // Espejos con carcasa envolvente y junta de caucho al pie del montante.
  const z=A+.277,y=base+.117
  linea(negro,a(z,base+.021,.886),a(z+.058,y-.016,1.106),.037,mate,6)
  const p=(x,h,d)=>[k*(W+x),y+h,z+d-(x-.102)*.135]
  const contorno=(xs,ys,d)=>[[.103+xs,.039],[.103+xs,-.025],[.072,-ys],[-.009,-ys],[-.002,ys*.91],[.084,ys],[.103+xs,.039]].map(([x,h])=>p(x,h,d))
  const g=contorno(.105,.063,.081),f=contorno(.114,.064,.042),u=contorno(.076,.051,-.048)
  capa(mate,g,f,negro);capa(pintura,f,u,blanco)
  for(let j=1;j<g.length;j++){
   const vidrio=[g[j-1],g[j],p(.113,0,.084)]
   batch.face(luna,k<0?vidrio:vidrio.reverse(),0x637786,[3.5,0,3.5,0,3.5,0])
   batch.face(pintura,[u[j-1],u[j],p(.1,0,-.09)],blanco)
  }
 }
 if(detalle)habitaculo(batch,Y,W,base,A,C,id)
 // Reservar la misma topología en el atlas de la familia alta.
 const platon=batch.chunks[mate].pos.length
 if(suv){
  caja(0x22272b,0,1.126,1.599,1.66,.088,1.067)
  for(const k of [-1,1])caja(0x394146,k*.823,1.154,1.601,.051,.079,1.082)
  if(detalle)for(let i=0;i<9;i++)caja(0x373c3e,0,1.173,1.135+i*.114,1.59,.008,.018)
 }
 const entradas=Object.keys(batch.chunks)
 // Los materiales del coche se asignan al instanciar. No se registran
 // los lotes temporales en el catálogo de materiales de la ciudad.
 for(const o of Object.values(batch.chunks))o.m='solid'
 const g=batch.finish(),salida={}
 for(const [i,m] of g.children.entries()){
  const pieza=entradas[i]
  if(pieza===pintura||pieza===luna||pieza==='persona'||pieza==='rin')suavizar(m.geometry,pieza===pintura)
  if(pieza===mate||pieza===pintura||!detalle)m.geometry.deleteAttribute('uv')
  salida[pieza]=m.geometry
 }
 return {partes:salida,dimensiones:new T.Vector4(via,R,ejes[0],ejes[1]),platon,ruedas:[inicioRuedas,finRuedas]}
}

// Interior completo solo junto al jugador. El parabrisas deja ver la
// cabina abierta entre los cristales sin dibujar dorsos transparentes.
function habitaculo(b,Y,W,h,A,C,id){
 const base='moldura',piloto='persona'
 const union=(p,q,c,r,m=base,n=5)=>b.rod(m,c,p,q,r,r,n)
 const caja=(c,...a)=>b.box(base,c,...a)
 const cuero=0x1c2023,costura=0x424644
 const asiento=.391
 caja(0x191c20,0,h-.408,0,1.514,.418,2.484)
 caja(cuero,0,h-.107,A+.251,1.565,.211,.51)
 caja(negro,0,h-.049,A+.519,1.507,.064,.055)
 caja(cuero,0,h-.057,C-.31,1.509,.127,.566)
 caja(cuero,0,h-.109,1.291,1.421,.417,.218)
 // Tapizado interior, respaldos y cabeceros.
 for(const k of [-1,1]){
  caja(cuero,k*W*.876,h-.24,.254,.044,.426,2.598)
  const x=k*asiento
  caja(cuero,x,h-.102,.351,.491,.62,.128)
  caja(0x343a3a,x,h+.134,.343,.393,.194,.124)
  for(const z of [.387,1.364]){
   const y=h+(z>1?.179:.235)
   for(const d of [-1,1])caja(costura,x+.075*d,y-.063,z,.016,.124,.016)
   caja(z>1?cuero:0x27292b,x,y+.051,z,.273,.186,.133)
  }
 }
 const centro=-asiento,angulo=.378,espejo=interp(A,modelos[id][4],.87)+.098
 const volante=a=>[centro+.182*cos(a),h+.025+.182*sin(a),-.354-.182*sin(a)*angulo]
 for(let j=0;j<16;j++)union(volante(j*PI/8),volante((j+1)*PI/8),negro,.015,base,4)
 caja(goma,centro,h+.025,-.364,.14,.122,.066)
 union([centro-.169,h+.023,-.35],[centro+.169,h+.023,-.35],goma,.021)
 union([centro,h,-.37],[centro,h-.116,A+.42],negro,.064)
 caja(negro,centro,h+.027,-.368,.133,.089,.052)
 caja(0x202527,0,Y-.108,espejo,.237,.064,.048)
 union([0,Y-.083,espejo],[0,Y-.039,espejo+.012],negro,.01)
 // El conductor se activa solo en circulación, también al tomar el volante.
 const piel=id===0?0xae7353:id===1?0xc48d6b:0xbc7751
 const tela=[0x394c62,0x5b4034,0x234669][id],pelo=id===1?0x332922:0x191516
 const cara=Y-.267
 function ovalo(y,z,rx,ry,rz,c,x=centro,n=8,m=5){
  const p=(i,j)=>{
   const a=PI*2*i/n,t=(j/m-.5)*PI
   return [x+rx*cos(a)*cos(t),y+ry*sin(t),z+rz*sin(a)*cos(t)]
  }
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const a=p(i,j),d=p(i+1,j),e=p(i,j+1),f=p(i+1,j+1)
   b.face(piloto,j===0?[a,e,f]:j===m-1?[a,e,d]:[a,e,f,d],c)
  }
 }
 // La nuca se apoya cerca del asiento. Los anillos de mandíbula, pómulos,
 // sienes y línea del cabello comparten la malla y el material de la ropa.
 const X=centro-.008,Z=.137
 const niveles=[
  // Altura, semiancho, profundidad y desplazamiento hacia la nariz.
  [-.114,.037,.048,-.038],[-.095,.061,.074,-.028],[-.056,.079,.097,-.014],
  [-.035,.089,.099,-.01],[-.021,.093,.101,-.007],[.007,.096,.103,-.005],
  [.058,.096,.104,.001],[.089,.086,.092,.006],[.123,.047,.048,.012]
 ]
 const ang=[0,.146,.37,.652,1.034,1.45,1.93,2.49,PI]
 ang.push(...ang.slice(1,-1).reverse().map(t=>2*PI-t),2*PI)
 const pCara=(j,i)=>{
  const [y,x,r,d]=niveles[j],a=ang[i],t=x*sin(a)
  const nariz=(i===0||i===16)?(j===4?.021:j===5?.007:j===3?.006:0):0
  const frente=j===6?.015*cos(a)-.012*sin(a)**2:0
  return [X+t,cara+y+frente,Z+d-r*cos(a)+.077*t-nariz]
 }
 const uvCara=(j,i)=>[.5+.424*sin(ang[i]),.49+(pCara(j,i)[1]-cara)*3.58]
 const tinte=j=>id===2&&j<4?[0x573e35,0x794d3c,0xab644a,0xba7550][j]:piel
 const blancoUV=[0,0,0,0,0,0,0,0]
 for(let i=0;i<16;i++){
  const lado=Math.min(i,15-i)
  for(let j=0;j<8;j++){
   const cabello=j>=6||j>=5&&lado>=4||j>=3&&lado>5
   const color=cabello?pelo:[tinte(j),tinte(j+1),tinte(j+1),tinte(j)]
   const coords=cabello||lado>=5?blancoUV:[...uvCara(j,i),...uvCara(j+1,i),...uvCara(j+1,i+1),...uvCara(j,i+1)]
   b.face(piloto,[pCara(j,i),pCara(j+1,i),pCara(j+1,i+1),pCara(j,i+1)],color,coords)
  }
  b.face(piloto,[pCara(8,i),[X,cara+.133,Z+.011],pCara(8,i+1)],pelo,blancoUV)
  b.face(piloto,[pCara(0,i+1),[X,cara-.114,Z-.038],pCara(0,i)],tinte(0),blancoUV)
 }
 const fin=b.chunks[piloto].u.length
 ovalo(cara-.423,.169,.232,.279,.158,tela,centro,10,5)
 b.rod(piloto,piel,[centro,cara-.217,.166],[X,cara-.069,Z],.061,.048,8)
 ovalo(cara-.191,.155,.112,.036,.094,0x162539,centro,8,4)
 for(const k of [-1,1]){
  ovalo(cara-.013,Z+.003,.014,.026,.018,piel,X+k*.096,6,3)
  const izq=k<0
  const hombro=[centro+k*.164,cara-.229,.131]
  const codo=[centro+k*(izq?.252:.201),cara-(izq?.385:.426),izq?-.093:-.066]
  const mano=volante(izq?PI-.653:-.081)
  ovalo(hombro[1],hombro[2],.085,.081,.096,tela,hombro[0],7,4)
  b.rod(piloto,tela,hombro,codo,.079,.055,7)
  b.rod(piloto,tela,codo,mano,.057,.032,7)
  ovalo(codo[1],codo[2],.054,.053,.058,tela,codo[0],6,4)
  ovalo(mano[1],mano[2],.037,.047,.042,piel,mano[0],6,4)
  ovalo(mano[1]+.014,mano[2]-.013,.018,.026,.021,piel,mano[0]-k*.034,5,3)
 }
 // La correa cruza el pecho y se ancla al montante izquierdo.
 const cinturon=[[-.375,-.146,.241],[-.219,-.152,.085],[-.178,-.184,.029],[-.066,-.316,-.009],[.154,-.572,.021]]
 let prev
 for(const [x,y,z] of cinturon){
  const f=[-.022,.022].map(t=>[centro+x+t,cara+y+t*.36,z])
  if(prev)b.face(piloto,[...prev,f[1],f[0]],0x17191c)
  prev=f
 }
 b.chunks[piloto].u.fill(0,fin)
}
// Agrupar las normales vecinas de la carrocería sin suavizar nervios.
function suavizar(geo,compacta){
 const {position:p,normal:n}=geo.attributes,grupos=new Map()
 // Los tres ejes locales caben en un entero exacto de 53 bits con una
 // tolerancia de 0,06 mm. Se comparten también los vértices de la costura.
 for(let j=0;j<p.count;j++){
  const k=Math.round(p.getX(j)*16384)+65536*(Math.round(p.getY(j)*16384)+65536*Math.round(p.getZ(j)*16384))
  const grupo=grupos.get(k)
  if(grupo===undefined)grupos.set(k,j)
  else if(typeof grupo==='number')grupos.set(k,[grupo,j])
  else grupo.push(j)
 }
 const acumulada=V(),normales=[],unidos=compacta?new Uint16Array(p.count):null
 for(const grupo of grupos.values()){
  if(typeof grupo==='number')continue
  for(let i=0;i<grupo.length;i++)(normales[i]??=V()).fromBufferAttribute(n,grupo[i])
  for(let i=0;i<grupo.length;i++){
   acumulada.set(0,0,0)
   const v=normales[i]
   for(let k=0;k<grupo.length;k++)if(v.dot(normales[k])>.56)acumulada.add(normales[k])
   acumulada.normalize()
   const actual=grupo[i]
   n.setXYZ(actual,acumulada.x,acumulada.y,acumulada.z)
   if(compacta)for(let k=0;k<i;k++){
    const q=grupo[k]
    if(n.getX(q)!==n.getX(actual)||n.getY(q)!==n.getY(actual)||n.getZ(q)!==n.getZ(actual))continue
    if(p.getX(q)!==p.getX(actual)||p.getY(q)!==p.getY(actual)||p.getZ(q)!==p.getZ(actual))continue
    unidos[actual]=q+1;break
   }
  }
 }
 // La pintura tiene un solo color por coche y carece de mapa UV. Fusionar
 // únicamente los vértices con idéntica posición y normal ya calculada.
 if(compacta){
  const color=geo.attributes.color
  let total=0
  for(let i=0;i<p.count;i++){
   if(unidos[i])unidos[i]=unidos[unidos[i]-1]
   else{
    if(i!==total){
     p.copyAt(total,p,i);n.copyAt(total,n,i);color.copyAt(total,color,i)
    }
    unidos[i]=total++
   }
  }
  const idx=geo.index.array
  for(let i=0;i<idx.length;i++)idx[i]=unidos[idx[i]]
  for(const nombre of ['position','normal','color']){
   const valores=geo.attributes[nombre].array.slice(0,total*3)
   geo.setAttribute(nombre,new T.BufferAttribute(valores,3))
  }
 }
}

// Se conservan las coordenadas locales de cada rueda. El giro y la dirección
// llegan en dos pares seno/coseno para las cuatro ruedas en una sola malla.
function ruedas(q,centros){
 // Las ruedas de malla real traen su color por vértice y no usan el atlas.
 const m=new T.MeshPhongMaterial({map:q.real?null:atlasRin,side:T.DoubleSide,vertexColors:true,specular:0x202226,shininess:61})
 const perfil=perfilesCarro[q.perfilGeometria]
 const forma=q.taxi||q.real?new T.Vector3(1,1,1):new T.Vector3(perfil[2],perfil[3],perfil[4])
 m.customProgramCacheKey=()=> 'rodadura-aire'
 m.onBeforeCompile=s=>{
  s.uniforms.ejes={value:centros};s.uniforms.escalaZ={value:q.obj.scale.y/q.obj.scale.z}
  s.uniforms.formaRueda={value:forma}
  s.uniforms.rodar={value:q.giro}
  s.uniforms.desinflado={value:q.llantas??=new T.Vector4()}
  s.vertexShader='uniform vec4 ejes,rodar,desinflado;uniform float escalaZ;uniform vec3 formaRueda;\n'+s.vertexShader
    .replace('#include <beginnormal_vertex>',`
     #include <beginnormal_vertex>
     mat2 avance=mat2(rodar.y,rodar.x,-rodar.x,rodar.y);
     mat2 rumbo=mat2(rodar.w,rodar.z,-rodar.z,rodar.w);
     objectNormal*=formaRueda;
     objectNormal.yz=avance*objectNormal.yz;
     if(position.z<0.)objectNormal.xz=rumbo*objectNormal.xz;
     objectNormal/=formaRueda;
    `).replace('#include <begin_vertex>',`
     #include <begin_vertex>
     vec3 centro=vec3(sign(position.x)*ejes.x,ejes.y,position.z<0.?ejes.z:ejes.w);
     transformed=(transformed-centro)/formaRueda;
     transformed.yz=avance*transformed.yz;
     if(position.z<0.)transformed.xz=rumbo*transformed.xz;
     transformed.z*=escalaZ;
     // Sin aire la goma se aplasta contra el piso y se abre hacia los lados; el rin queda casi en el suelo.
     vec2 lado=position.x<0.?desinflado.xz:desinflado.yw;
     float aire=position.z<0.?lado.x:lado.y;
     transformed=transformed*formaRueda+centro;
     if(aire>0.){
      float suelo=ejes.y*.34*aire,hundido=max(0.,suelo-transformed.y);
      transformed.y+=hundido;
      transformed.x+=sign(transformed.x-centro.x)*(hundido*.42+aire*.02*smoothstep(ejes.y,0.,transformed.y));
     }
    `)
 }
 return m
}
// Luces de malla real. La coordenada u marca el tipo (0 delantera, 1 freno,
// 2 direccional, 3 reversa, 4 y 5 balizas de emergencia) y v el lado de la direccional.
// Las balizas comparten un solo reloj: 1 enciende las de tipo 4, -1 las de tipo 5 y 0 ninguna.
const baliza={value:0},destellos=[1,0,1,0,-1,0,-1,0]
let relojBaliza=0
// Luz roja de las balizas en la calle, de noche: una mancha que va de un lado al otro sin apagarse,
// porque un destello de ese tamaño molesta. Aclara cada cosa según su color, como la luz: las llantas siguen negras. Alcanza para la que se maneja y la del tráfico; no hay luces de verdad.
const manchasBaliza=[]
let manchasUsadas=0
function crearManchas(){
 const g=lienzo(128,128),r=g.createRadialGradient(64,64,0,64,64,64)
 for(const [t,v] of [[0,1],[.15,.8],[.3,.5],[.5,.21],[.75,.05],[1,0]])r.addColorStop(t,`rgb(${v*255|0},${v*255|0},${v*255|0})`)
 g.fillStyle=r;g.fillRect(0,0,128,128)
 const m=new T.MeshBasicMaterial({map:new T.CanvasTexture(g.canvas),transparent:true,depthWrite:false,fog:false,
  blending:T.CustomBlending,blendSrc:T.DstColorFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor})
 const plano=new T.PlaneGeometry(15,18).rotateX(-PI/2)
 for(let i=0;i<2;i++){
  const o=new T.Mesh(plano,m)
  o.name='luz de balizas';o.visible=false;scene.add(o);manchasBaliza.push(o)
 }
}
function alumbrarCalle(q){
 const noche=clamp((hour-.35)/.4,0,1)
 if(!noche||manchasUsadas===2)return
 if(!manchasBaliza.length)crearManchas()
 const o=manchasBaliza[manchasUsadas++],fase=2*PI*(relojBaliza-.18)/.96
 o.position.copy(q.obj.position);o.quaternion.copy(q.obj.quaternion)
 // Del lado de la baliza prendida (las de tipo 4 van a la izquierda) y por encima del andén, que si no la corta en el sardinel.
 o.position.y+=.19;o.translateX(-2.2*cos(fase))
 const luz=noche*(20+4*cos(2*fase))
 o.material.color.setRGB(luz,luz*.05,luz*.04);o.visible=true
}
function farosReales(q){
 q.urgencia??={value:0}
 const m=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true})
 m.defines={USE_UV:1}
 m.customProgramCacheKey=()=> 'pilotos-reales'
 m.onBeforeCompile=s=>{
  s.uniforms.encendido={value:q.luz};s.uniforms.baliza=baliza;s.uniforms.urgencia=q.urgencia
  s.fragmentShader='uniform vec3 encendido;uniform float baliza,urgencia;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   float tipoLuz=floor(vUv.x+.5);
   if(tipoLuz<.5)outgoingLight*=.62+encendido.x*1.9;
   else if(tipoLuz<1.5)outgoingLight*=.46+encendido.y*1.9+.3*encendido.x;
   else if(tipoLuz<2.5)outgoingLight*=encendido.z*(vUv.y>.5?1.:-1.)>.5?2.6:.62;
   else if(tipoLuz<3.5)outgoingLight*=.8;
   else outgoingLight=baliza*urgencia*(tipoLuz<4.5?1.:-1.)>.5?outgoingLight*3.+.14:outgoingLight*.13;
   #include <opaque_fragment>
  `)
 }
 return m
}
// Enlazar el primer carro cercano antes de la entrega de la cámara.
// Sólo hacen falta los uniformes y los materiales, sin crear el modelo.
export function programasAutos(){
 const q={real:true,obj:{scale:{y:1,z:1}},luz:new T.Vector3(),giro:new T.Vector4()}
 // Los lotes lejanos usan instancias. El primer auto cercano necesita
 // además las variantes individuales de la pintura y la moldura.
 return [mats.auto,acabado,cristal,farosReales(q),ruedas(q,new T.Vector4())]
}
// Una malla mínima por pieza del lote de carros reales (piezasReales): el lote cambia la clave del programa.
export function mallasAutos(){
 const q=[...traffic,...cars].find(q=>q.real&&q.lejos)
 return q?[0,1,2].map(i=>{
  const material=i?q.lejos[i].material:mats.auto,b=new T.BatchedMesh(1,3,3,materialesLote.get(material)??material)
  if(!i)b.setColorAt(b.addInstance(b.addGeometry(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(9,3)).setIndex([0,1,2]))),new T.Color())
  b.receiveShadow=true
  return b
 }):[]
}
function faros(q){
 const m=new T.MeshBasicMaterial({map:atlasFaro,side:T.DoubleSide,vertexColors:true})
 m.customProgramCacheKey=()=> 'pilotos'
 m.onBeforeCompile=s=>{
  s.uniforms.encendido={value:q.luz}
  s.fragmentShader='uniform vec3 encendido;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   if(vMapUv.y>.25){
    if(vMapUv.x<.5)outgoingLight*=.91+encendido.x*2.4;
    else outgoingLight*=vec3(.68+encendido.y*2.36+.32*encendido.x,.86,.82);
    if(encendido.z*(vColor.r<.996?-1.:1.)>.5&&fract(vMapUv.x*2.)>.787)
     outgoingLight=vec3(2.34,.371,.012);
   }
   #include <opaque_fragment>
  `)
 }
 return m
}
const esmalteAuto=material=>reflejarAuto(dosTintas(material),mats.sonda,true)
let sombra,atlasFaro,atlasRin,cristal,acabado,conductor,materialesLote
const plantillas=[],basesAutos=[]
function materiales(){
 const ambiente={vertexColors:true,envMap:mats.env,combine:T.MixOperation,shininess:103,side:T.DoubleSide}
 const esmalte=opciones=>reflejarAuto(new T.MeshPhongMaterial({...ambiente,...opciones}),mats.sonda)
 mats.auto=esmalteAuto(new T.MeshPhongMaterial({...ambiente,reflectivity:.021,specular:0x303134,shininess:152}))
 mats.windows=esmalte({reflectivity:.254,specular:0x525456})
 acabado=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:36,specular:0x171717})
 // Una sola cara por cristal. El interior se ve de frente, el reflejo de
 // la calle gana intensidad hacia los bordes durante todo el movimiento.
 cristal=esmalte({reflectivity:.286,transparent:true,side:T.FrontSide,depthWrite:false,specular:0x29323b})
 cristal.defines={USE_UV:1}
 const preparar=cristal.onBeforeCompile
 cristal.customProgramCacheKey=()=> 'luna-calle'
 cristal.onBeforeCompile=function(s,r){
  preparar.call(this,s,r)
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   float lateral=1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);
   // Vidrio laminado con tinte y una banda más oscura bajo el techo.
   // La compresión suave evita que un reflejo del sol blanquee el interior.
   vec3 tinte=mix(vec3(.43,.53,.59),vec3(.79,.86,.92),lateral);
   outgoingLight=tinte*outgoingLight/(1.+.87*outgoingLight);
   diffuseColor.a=mix(vColor.r<.014?.71:.489,.954,lateral*lateral);
   if(vUv.x>3.){
    // Los espejos laterales reutilizan la misma sonda a cada fotograma.
    outgoingLight*=2.07;
    diffuseColor.a=1.;
   }else if(vUv.x>1.25){
    float borde=smoothstep(.82,1.,vUv.y);
    if(vUv.x<2.){
     outgoingLight*=vec3(.82,.85,.90)/(1.+outgoingLight*2.95);
     diffuseColor.a=mix(.348,.917,lateral*lateral);
    }
    outgoingLight*=1.-.62*borde;
    diffuseColor.a+=borde*(.89-diffuseColor.a);
    if(vUv.x>2.){
     float escala=11.*fwidth(vUv.y);
     float hilo=abs(fract(vUv.y*11.)-.5);
     float red=(1.-smoothstep(.006,.019+escala,hilo))*(1.-smoothstep(.035,.161,escala));
     outgoingLight=mix(outgoingLight,vec3(.088,.047,.022),.32*red);
    }
   }
   #include <opaque_fragment>
  `)
 }
 // Oclusión blanda bajo los ejes. La sombra direccional y los reflejos
 // continúan usando la misma silueta de cada vehículo a cada fotograma.
 const g=lienzo(128,256)
 for(let i=0;i<=24;i++){
  g.fillStyle='rgba(0,0,0,'+(.014+i*.0028)+')'
  g.beginPath();g.roundRect(6+i,6+1.42*i,116-2*i,244-2.84*i,21);g.fill()
 }
 for(const x of [28,100])for(const y of [69,187]){
  const a=g.createRadialGradient(x,y,0,x,y,16)
  a.addColorStop(0,'rgba(0,0,0,.92)');a.addColorStop(1,'rgba(0,0,0,0)')
  g.fillStyle=a;g.fillRect(x-16,y-16,32,32)
 }
 const mancha=new T.CanvasTexture(g.canvas),materialSombra=()=>mats.contacto?.material(mancha)??new T.MeshBasicMaterial({map:mancha,transparent:true,depthWrite:false})
 sombra=new T.Mesh(mats.contacto?.plano()??new T.PlaneGeometry(2.92,5.93),materialSombra())
 sombra.rotation.x=-PI/2;sombra.position.y=.029
 // Three almacena la variante activa en el material. Separar la de los
 // lotes del coche individual sin duplicar texturas ni programas.
 materialesLote=new Map([
  [acabado,acabado.clone()],
  [mats.windows,reflejarAuto(mats.windows.clone(),mats.sonda)],
  [mats.auto,esmalteAuto(mats.auto.clone())],
  [sombra.material,materialSombra()]
 ])
}
function pieza(q,geo,material,nombre,tipo){
 const m=new T.Mesh(geo,material)
 m.name=nombre;m.userData.pieza=tipo
 m.receiveShadow=true;m.updateMatrix();m.matrixAutoUpdate=false
 q.obj.add(m);return m
}
// El vehículo es hijo directo de la escena fija. Solo cambia de pose al
// ubicarlo, al montar otra carrocería o al subir o bajar el conductor.
// Una nueva cámara no requiere multiplicar otra vez las matrices de
// cada pieza estacionada. Las ruedas del cupé viajan con el mismo grupo.
class Vehiculo extends T.Group{
 updateMatrixWorld(forzar){
  if(!this.matrixWorldNeedsUpdate&&this.parent===scene)return
  super.updateMatrixWorld(forzar)
 }
}
// El conductor de una malla real es el de la familia generada, sentado en su
// puesto: a la izquierda, bajo el borde del techo y entre los ejes según el
// tipo de cabina. Un corrimiento escrito en la configuración del modelo manda.
// Servicio especial: blanco con franjas verdes bajo los vidrios. Cada banda va
// de tantos metros a tantos metros por debajo del antepecho, con su color.
const blancoServicio=0xf1f1ec
const perfilServicio=['h1','sprinter'].map(k=>perfilesCarro.findIndex(p=>p[6]===k))
const avanceCabina={van:.2,minibus:.28,microvan:.05,camion:.02}
// Reusar solo el conductor del modelo procedural. Generar una carrocería
// detallada completa para extraer su ocupante bloqueaba el primer acercamiento.
const conductores=[]
function pilotoReal(id){
 if(conductores[id])return conductores[id]
 const b=new Batch(new T.Group(),false,false),[Y,,W,A,,,C,,h]=modelos[id]
 habitaculo(b,Y,W,h,A,C,id)
 const ocupante=b.chunks.persona
 ocupante.m='solid';b.chunks={persona:ocupante}
 const g=b.finish().children[0].geometry
 suavizar(g,false)
 return conductores[id]=g
}
function personaReal(base,q){
 if(base.persona)return base.persona
 const g=pilotoReal(+q.suv).clone(),c=base.conductor,puesto=datosAuto(base.real)?.bus?.puesto
 // En el bus, la cadera (lo más bajo del torso, en x=-.391) va al puesto medido.
 if(puesto){g.computeBoundingBox();g.translate(puesto[0]+.391,puesto[1]-g.boundingBox.min.y,puesto[2]-.2)}
 else if(c[0]||c[1]||c[2])g.translate(c[0],c[1],c[2])
 else{
  g.computeBoundingBox()
  const b=g.boundingBox,{x:via,z:zd,w:zt}=base.dimensiones,avance=avanceCabina[perfilesCarro[q.perfilGeometria][5]]??.47
  g.translate(-.48*via-(b.min.x+b.max.x)/2,base.techo-.06-b.max.y,zd+avance*(zt-zd)-(b.min.z+b.max.z)/2)
 }
 return base.persona=g
}
function prepararAuto(q){
 const {id}=q,base=plantilla(id,true,q.perfilGeometria),{dimensiones}=base
 let {partes}=base
 if(base.real){
  partes={...partes,persona:personaReal(base,q)}
  if(q.taxi)partes.placa=placasTaxi(base.real,texturaTaxi.corte)
  else if(q.especial)partes.placa=placasTaxi(base.real,texturaServicio.corte)
  else if(q.bus)partes.placa=placasTaxi(base.real,texturaBus.corte)
  else if(base.placas)partes.placa=placasReales(base.real,0)
 }
 if(!base.real){atlasRin??=rines();atlasFaro??=opticas()}
 conductor??=caraConductor()
 q.giro=new T.Vector4(0,1,0,1)
 q.luz=new T.Vector3();q.intermitente=0
 const materiales={chapa:q.pintura,moldura:acabado,luna:cristal,placa:decal(q.num,!q.taxi&&!q.especial&&!q.bus&&!q.publico,q.taxi?'taxi':q.especial&&base.real?'servicio':q.bus&&base.real?'bus':false,q.bus),rin:ruedas(q,dimensiones),faro:base.real?farosReales(q):faros(q),persona:conductor}
 // El intermunicipal trae sus bodegas y franjas en la malla: usa la pintura del carro tal cual.
 if(q.bus&&base.real&&!datosAuto(base.real).bus.intermunicipal){
  // El modelo lejano sigue en su lote sin textura. Las coordenadas se
  // preparan una sola vez por carrocería de detalle.
  materiales.chapa=reflejarAuto(q.pintura.clone(),mats.sonda,true)
  mats.marcarActor?.(materiales.chapa)
  materiales.chapa.map=acabadoBus(T,partes.chapa)
 }
 q.detalles=[]
 for(const [nombre,geo] of Object.entries(partes)){
  const m=pieza(q,geo,materiales[nombre],nombre,'detalle')
  if(nombre==='persona')q.persona=m
  q.detalles.push(m)
 }
}
// Al iniciar lejos del núcleo puede no haberse dibujado aún ningún auto cercano.
// Modelos que usa la Policía en Bogotá, según el inventario del Distrito.
const modelosPatrulla=['duster1','frontier','logan2','trafic'],donantes=[]
let turnoPatrulla=0,tintaPolicia
export function basePatrulla(){
 // La patrulla copia las piezas cercanas de un carro. Los donantes de los
 // modelos de la Policía se turnan, empezando por la Duster; su malla cercana
 // se pide aquí y, mientras llega, sirve un carro que ya tenga los detalles.
 const apto=o=>!o.sport&&!o.taxi&&!o.especial&&!o.pool&&(!o.real||autoListo(o.real,false))
 for(const o of donantes)autoListo(o.real)
 const listos=donantes.filter(o=>autoListo(o.real,false))
 const q=listos.length?listos[turnoPatrulla++%listos.length]:cars.find(o=>apto(o)&&o.detalles?.length)||cars.find(apto)
 if(q&&!q.detalles){
  prepararAuto(q)
  for(const m of q.detalles)m.visible=m.matrixWorldAutoUpdate=false
 }
 return q
}
// Distintivos de la patrulla sobre una malla real: franja y letrero pegados a
// la lámina y el techo para la baliza. Son recursos compartidos: no liberarlos.
export function distintivosPatrulla(q){
 const d=q.real&&patrullaReal(q.real)
 if(!d)return null
 if(d.letrero&&!tintaPolicia){
  const g=lienzo(512,96)
  g.fillStyle='#17693a';g.textAlign='center';g.font='bold 88px Arial';g.fillText('P O L I C Í A',256,80,470)
  tintaPolicia=new T.MeshLambertMaterial({map:textura(g),alphaTest:.5})
 }
 return {...d,tinta:tintaPolicia}
}
// Mantener el detalle alrededor del jugador y extenderlo en el encuadre.
// La esfera da margen al girar la cámara, incluso antes de ver la trompa.
const radioBase=mobile?22:33,radioFijo=mobile?64:90,pedidoAutos=()=>R.autos>42?R.autos:0
let radioVista=radioFijo
// Mantener la descarga amplia incluso si no queda tiempo de montaje.
// El límite de entrada sólo cambia tras una racha de cuadros costosos.
// La salida independiente impide que un pico retire un modelo ya visible.
let radioEntrada=radioVista,presion=0,velX=0,velZ=0
function enVista(q){
 volumenAuto.center.copy(q.obj.position);volumenAuto.radius=q.bus?7.6:6
 return vistaAutos.intersectsSphere(volumenAuto)
}
// Dos vehículos de frente se cruzan mucho antes que dos que se siguen.
// Usar sólo su velocidad de cierre, sin ampliar toda la escena.
function alcanceDetalle(q,p,d2){
 const x=q.x-p.x,z=q.z-p.z,w=q.marcha||0
 const cierre=(x*velX+z*velZ-(w?x*sin(q.a)-z*cos(q.a):0)*w)/Math.sqrt(d2||1)
 // Si el equipo lleva varios cuadros saturado, reservar el mayor
 // alcance para el tráfico de frente. En un parqueado el mismo tiempo
 // de anticipación exige menos metros. La descarga no cambia.
 const segundos=radioEntrada<radioVista?(mobile?.82:.76):(mobile?.9:1.24)
 return Math.max(pedidoAutos(),Math.min(radioEntrada,(mobile?30:42)+Math.max(0,cierre)*segundos))
}
function detalle(q,p,d2){
 if(p.seat===q)return true
 if(!q.real&&!q.sport)return d2<(radioBase+(q.cerca?5:0))**2
 const margen=q.cerca?6:0
 if(d2<(radioBase+margen)**2){if(!q.cerca)q.hastaDetalle=radioBase;return true}
 if(d2>=(radioVista+margen)**2||!enVista(q))return false
 if(!q.cerca){
  q.hastaDetalle=alcanceDetalle(q,p,d2)
  return d2<q.hastaDetalle**2
 }
 // Al salir del círculo cercano ya puede corresponder el radio
 // frontal. No bajar de detalle un cuadro para volver a subir al siguiente.
 if(d2<((q.hastaDetalle||radioBase)+margen)**2)return true
 q.hastaDetalle=alcanceDetalle(q,p,d2)
 return d2<(q.hastaDetalle+margen)**2
}
// Un mismo turno de montaje para el tráfico y los parqueados. Pedir primero
// los modelos necesarios y luego los que aún tienen tiempo de llegar.
const pendientesAuto=[]
function anticiparAutos(lista,p,moviles){
 const radio=radioVista+(moviles?94:66)
 const avance=p.seat?(p.v||0)*2:0,alcance=radio+abs(avance)
 const dx=velX*2,dz=velZ*2
 for(const q of lista){
  if(!q.real||q.detalles||!q.obj.visible)continue
  const d2=(q.x-p.x)**2+(q.z-p.z)**2
  if(d2>=alcance**2&&q!==p.seat)continue
  const previsto=avance&&(q.x-p.x-dx)**2+(q.z-p.z-dz)**2<Math.min(d2,radio**2)
  if(d2>=radio**2&&!previsto&&q!==p.seat)continue
  const visible=enVista(q)
  if(!visible&&!previsto&&d2>=(radioBase+(moviles?57:34))**2&&q!==p.seat)continue
  const urgente=d2<radioBase**2||visible&&d2<alcanceDetalle(q,p,d2)**2
  q.ordenMontaje=q===p.seat?-1:(urgente?0:radioVista**2)+d2
  pendientesAuto.push(q)
 }
}
// Carros a menos de 45 m que ya deberían verse con todo su detalle y todavía no lo tienen.
export const autosPorVer=()=>pendientesAuto.some(q=>!q.detalles&&q.ordenMontaje<45**2)
function montarAuto(p){
 pendientesAuto.length=0
 anticiparAutos(traffic,p,true)
 anticiparAutos(cars,p,false)
 anticiparAutos(invitados,p,true)
 pendientesAuto.sort((a,b)=>a.ordenMontaje-b.ordenMontaje)
 let elegido
 // Durante la carga sólo se piden los que se van a ver de cerca: los demás se dibujan con su malla lejana.
 const urgentes=apurados()
 for(const q of pendientesAuto)if(autoListo(q.real,!urgentes||q.ordenMontaje<45**2)&&!elegido)elegido=q
 ordenarAutos(pendientesAuto)
 if(!elegido||elegido.ordenMontaje>=radioVista**2&&plan.libre()<2.5)return 0
 plan.medir(()=>prepararAuto(elegido))
 for(const m of elegido.detalles)m.visible=m.matrixWorldAutoUpdate=false
 return 1
}
// La pose procede de la física, una sola vez después de todos los subpasos.
// A distancia se dibujan tres mallas compartidas por modelo. La histéresis
// evita alternar en el límite y conserva los detalles ya montados.
function mostrar(q,p,dt,conductor){
 if(!q.obj.visible)return
 const d2=(q.x-p.x)**2+(q.z-p.z)**2
 if(q.sport)return mostrarDeportivo(q,detalle(q,p,d2))
 const cerca=(!q.real||!!q.detalles)&&detalle(q,p,d2)
 if(cerca!==q.cerca){
  if(cerca&&!q.detalles)prepararAuto(q)
  q.cerca=cerca
  q.obj.matrixWorldNeedsUpdate=true
  for(const m of q.detalles)m.visible=m.matrixWorldAutoUpdate=cerca
  q.ultimoX=q.x;q.ultimoZ=q.z;q.ultimoA=q.a;q.vel=0
 }
 // El grupo original sigue disponible para la sonda y las colisiones.
 // La cámara principal comparte las tres piezas exteriores por modelo.
 const individual=!cerca&&d2<48*48
 if(q.sombra.visible!==(individual||cerca)||q.lejos[0].visible!==individual){
  for(const m of q.lejos)m.visible=m.matrixWorldAutoUpdate=individual
  q.sombra.visible=individual||cerca
  q.obj.matrixWorldNeedsUpdate=true
 }
 if(!cerca){
  if(!individual&&d2<(mobile?340:530)**2){
   // Estos lotes solo dibujan la vista. Las sombras y la sonda conservan
   // sus propias siluetas incluso cuando el vehículo queda detrás.
   if(enVista(q))agrupar(q)
  }
  return
 }
 if(q.caido&&q!==p.seat)conductor=true
 if(q.inclinar?.(T,q,q.caido&&q!==p.seat))q.obj.matrixWorldNeedsUpdate=true
 if(q.persona.visible!==conductor)q.obj.matrixWorldNeedsUpdate=true
 q.persona.visible=q.persona.matrixWorldAutoUpdate=conductor
 if(q.real==='ambulancia'){
  // La del tráfico las prende si va en emergencia; la que se maneja, con la sirena (juego.js); la parqueada, nunca.
  const prendida=conductor&&!!(q===p.seat?q.sirena:q.emergencia)
  q.urgencia.value=prendida?1:0
  if(prendida)alumbrarCalle(q)
 }
 if(!conductor){q.luz.set(0,0,0);return}
 const dx=q.x-q.ultimoX,dz=q.z-q.ultimoZ
 const d=dx*sin(q.a)-dz*cos(q.a)
 const v=dt>0&&abs(d)<3?d/dt:0
 // Si se teletransporta no se aplica un giro acumulado a las ruedas.
 if(dt>0&&abs(d)<3){
  const delta=sin(q.a-q.ultimoA)
  const giro=p.seat===q?(p.volante??(p.steer||0)*.55/(1+.069*abs(v))):abs(d)>.0001?clamp(Math.atan(2.67*delta/d),-.475,.475):0
  q.rodadura=(q.rodadura-d/((q.dimensiones?.y??modelos[q.id][1])*q.obj.scale.y))%(2*PI)
  q.giro.set(sin(q.rodadura),cos(q.rodadura),sin(giro),cos(giro))
  if(abs(q.vel)-abs(v)>dt*3.7)q.frenada=.3
  else q.frenada=Math.max(0,q.frenada-dt)
 }
 const recogida=(q.recogiendo||q.enParada)&&!q.tomado&&conductor
 const girando=recogida||abs(q.giro.z)>.184&&conductor
 q.intermitente=girando?(q.intermitente+dt)%.81:0
 q.luz.set(conductor?(hour>.55?1:.157):0,conductor&&(q.frenada>0||abs(v)<.05)?1:0,
  girando&&q.intermitente<.44?(recogida?1:Math.sign(q.giro.z)):0)
 q.vel=v;q.ultimoX=q.x;q.ultimoZ=q.z;q.ultimoA=q.a
}
// Tres lotes por modelo visible y una única sombra de contacto compartida.
const vistaAutos=new T.Frustum(),vpAutos=new T.Matrix4(),volumenAuto=new T.Sphere(new T.Vector3(),6)
const grupos={},lotes=[],cantidades={},transformacion=new T.Matrix4(),posesLejanas=new WeakMap(),cambiosLote=new Set()
const posesSuelo=[]
const loteSuelo=[]
let suelo,revisionPose=0
function instancias(geo,material,capacidad,matrices){
 const m=new T.InstancedMesh(geo,materialesLote.get(material)??material,matrices?0:capacidad)
 if(matrices)m.instanceMatrix=matrices
 else m.instanceMatrix.setUsage(T.DynamicDrawUsage)
 m.count=0;m.frustumCulled=false;m.receiveShadow=material!==sombra.material
 scene.add(m);lotes.push(m)
 return m
}
function redimensionar(atributo,capacidad){
 const nuevo=new T.InstancedBufferAttribute(new Float32Array(capacidad*atributo.itemSize),atributo.itemSize)
 nuevo.array.set(atributo.array)
 return nuevo.setUsage(atributo.usage)
}
function ampliarLote(mallas,capacidad){
 const lote=mallas[0],matrices=redimensionar(lote.instanceMatrix,capacidad)
 const color=lote.instanceColor&&redimensionar(lote.instanceColor,capacidad)
 const perfil=lote.geometry.attributes.perfilAuto
 const perfiles=perfil&&redimensionar(perfil,capacidad)
 for(const m of mallas){
  m.dispose()
  m.instanceMatrix=matrices
  if(perfiles){m.geometry.dispose();m.geometry.setAttribute('perfilAuto',perfiles)}
 }
 lote.instanceColor=color
}
function variantesLejanas(familia,pieza,original,material,perfiles){
 const geo=new T.BufferGeometry()
 geo.setIndex(original.index)
 for(const [nombre,atributo] of Object.entries(original.attributes))geo.setAttribute(nombre,atributo)
 geo.setAttribute('perfilAuto',perfiles)
 const paso=original.attributes.position.count*2,ancho=256
 const variantes=perfilesFamilia[familia],alto=Math.ceil(paso*variantes.length/ancho)
 const datos=new Float32Array(ancho*alto*4)
 for(const [fila,perfil] of variantes.entries()){
  const parte=plantilla(familia,false,perfil,true).partes[pieza]
  const p=parte.attributes.position.array,n=parte.attributes.normal.array
  for(let i=0,j=fila*paso*4;i<p.length;i+=3,j+=8){
   datos[j]=p[i];datos[j+1]=p[i+1];datos[j+2]=p[i+2]
   datos[j+4]=n[i];datos[j+5]=n[i+1];datos[j+6]=n[i+2]
  }
 }
 // Las variantes comparten topología. Leer sus vértices exactos permite
 // dibujar toda la familia en una llamada por material, también sin multi-draw.
 const atlas=new T.DataTexture(datos,ancho,alto,T.RGBAFormat,T.FloatType)
 atlas.needsUpdate=true
 const m=material.clone(),clave=material.customProgramCacheKey()
 m.customProgramCacheKey=()=>clave+'-perfiles'
 m.onBeforeCompile=function(s,r){
  material.onBeforeCompile.call(this,s,r)
  s.uniforms.perfilesAuto={value:atlas};s.uniforms.pasoPerfil={value:paso}
  s.vertexShader=`attribute float perfilAuto;
uniform highp sampler2D perfilesAuto;
uniform int pasoPerfil;
vec3 leerPerfil(int i){return texelFetch(perfilesAuto,ivec2(i%256,i/256),0).xyz;}
`+s.vertexShader.replace('#include <beginnormal_vertex>',`
   int verticePerfil=int(perfilAuto)*pasoPerfil+2*gl_VertexID;
   vec3 objectNormal=leerPerfil(verticePerfil+1);
  `).replace('#include <begin_vertex>','vec3 transformed=leerPerfil(verticePerfil);')
 }
 return {geo,material:m}
}
function mismoVector(a,b){return Object.is(a.x,b.x)&&Object.is(a.y,b.y)&&Object.is(a.z,b.z)}
function poseLejana(o){
 const {position:p,quaternion:r,scale:s}=o
 let pose=posesLejanas.get(o)
 if(!pose){
  pose={p:p.clone(),r:r.clone(),s:s.clone(),revision:++revisionPose}
  posesLejanas.set(o,pose)
 }else if(!mismoVector(p,pose.p)||!mismoVector(r,pose.r)||!Object.is(r.w,pose.r.w)||!mismoVector(s,pose.s)){
  pose.p.copy(p);pose.r.copy(r);pose.s.copy(s);pose.revision=++revisionPose
 }
 return pose.revision
}
function cambioInstancia(atributo,i){
 const cantidad=atributo.itemSize,j=i*cantidad
 // Mantener un solo intervalo. Three lo borra después de subirlo y, si
 // aún no dibujó entre dos llamadas, ambos cambios siguen pendientes.
 const rango=atributo.updateRanges[0]
 if(rango){
  const inicio=Math.min(rango.start,j)
  rango.count=Math.max(rango.start+rango.count,j+cantidad)-inicio;rango.start=inicio
 }else atributo.addUpdateRange(j,cantidad)
 cambiosLote.add(atributo)
}
// Lotes lejanos de los modelos reales: un BatchedMesh por pieza (carrocería,
// bajos y vidrio) con la geometría lejana de todos los modelos. Dibuja con
// una llamada (multi-draw) por pieza en vez de tres por modelo visible. Cada
// carro conserva sus tres instancias; solo cambian su pose, su color y si se
// ve en este cuadro. Los generados siguen en instancias por familia.
const loteReal={piezas:null,modelos:new Map(),fuera:new Set(),cuadro:0,ahora:[],antes:[]}
function piezasReales(){
 const reales=[...traffic,...cars].filter(q=>q.real&&q.lejos),total=reales.length
 const formas=new Map()
 for(const q of reales)if(!formas.has(q.real))formas.set(q.real,q.lejos.map(m=>m.geometry))
 // Todas las geometrías de una pieza deben traer los mismos atributos.
 const firma=g=>Object.keys(g.attributes).sort().join()+'|'+!!g.index
 const base=[0,1,2].map(i=>firma([...formas.values()][0][i]))
 for(const [k,geos] of formas)if(geos.some((g,i)=>firma(g)!==base[i]))loteReal.fuera.add(k)
 return [0,1,2].map(i=>{
  let nv=0,ni=0
  for(const [k,geos] of formas)if(!loteReal.fuera.has(k)){nv+=geos[i].attributes.position.count;ni+=geos[i].index.count}
  const material=i?reales[0].lejos[i].material:mats.auto
  const b=new T.BatchedMesh(Math.ceil(total*1.25)+16,Math.ceil(nv*1.25)+4096,Math.ceil(ni*1.25)+12288,materialesLote.get(material)??material)
  // Los carros ya llegan recortados por la vista. Sin orden: el vidrio de
  // los lotes tampoco se ordenaba por instancia.
  b.frustumCulled=b.perObjectFrustumCulled=b.sortObjects=false
  b.receiveShadow=true;b.visible=false
  scene.add(b)
  return b
 })
}
function geometriaReal(q,i){
 const b=loteReal.piezas[i]
 let ids=loteReal.modelos.get(q.real)
 if(!ids)loteReal.modelos.set(q.real,ids=[])
 if(ids[i]===undefined){
  const g=q.lejos[i].geometry
  // Un modelo que llega después puede no caber: ampliar el lote.
  const libresV=b._maxVertexCount-b._nextVertexStart,libresI=b._maxIndexCount-b._nextIndexStart
  if(g.attributes.position.count>libresV||g.index.count>libresI)
   b.setGeometrySize(b._maxVertexCount+Math.max(g.attributes.position.count,4096),b._maxIndexCount+Math.max(g.index.count,12288))
  ids[i]=b.addGeometry(g)
 }
 return ids[i]
}
function agruparReal(q,revision){
 const lote=loteReal.piezas
 let ids=q.idsLote
 if(!ids){
  ids=q.idsLote=[0,1,2].map(i=>{
   const b=lote[i],g=geometriaReal(q,i)
   if(b.instanceCount>=b.maxInstanceCount)b.setInstanceCount(b.maxInstanceCount*2)
   return b.addInstance(g)
  })
  q.poseLote=q.colorLote=-1;q.visibleLote=true
 }
 if(q.cuadroLote!==loteReal.cuadro){q.cuadroLote=loteReal.cuadro;loteReal.ahora.push(q)}
 if(!q.visibleLote){q.visibleLote=true;for(let i=0;i<3;i++)lote[i].setVisibleAt(ids[i],true)}
 // El color de dos tonos pasa de 1: getHex no lo distingue.
 const {r,g,b}=q.pintura.color,hex=r+g*97+b*9409
 if(q.colorLote!==hex){q.colorLote=hex;lote[0].setColorAt(ids[0],q.pintura.color)}
 if(q.poseLote!==revision){
  q.poseLote=revision
  for(let i=0;i<3;i++)lote[i].setMatrixAt(ids[i],transformacion)
 }
}
function agrupar(q){
 if(q.real&&!loteReal.fuera.has(q.real)){
  loteReal.piezas??=piezasReales()
  if(!loteReal.fuera.has(q.real))return agruparSuelo(q,true)
 }
 let grupo=grupos[q.grupo]
 if(!grupo){
  const capacidad=cantidades[q.grupo]
  const perfiles=q.taxi||q.real?null:new T.InstancedBufferAttribute(new Float32Array(capacidad),1).setUsage(T.DynamicDrawUsage)
  let matrices
  const mallas=q.lejos.map((m,i)=>{
   const material=i?m.material:mats.auto
   const variante=perfiles?variantesLejanas(q.id,i===0?'chapa':i===1?'moldura':'luna',m.geometry,material,perfiles):null
   const lote=instancias(variante?.geo??m.geometry,variante?.material??material,capacidad,matrices)
   matrices??=lote.instanceMatrix
   return lote
  })
  grupo=grupos[q.grupo]={mallas,poses:[]}
 }
 return agruparSuelo(q,false,grupo)
}
function agruparSuelo(q,real,grupo){
 if(!suelo){suelo=instancias(sombra.geometry,sombra.material,traffic.length+cars.length+invitados.length);loteSuelo[0]=suelo}
 const j=suelo.count++,revision=poseLejana(q.obj)
 if(j===suelo.instanceMatrix.count)ampliarLote(loteSuelo,traffic.length+cars.length+invitados.length)
 if(real){
  const cambioSuelo=posesSuelo[j]!==revision
  if(q.poseLote!==revision||cambioSuelo)transformacion.compose(q.obj.position,q.obj.quaternion,q.obj.scale)
  agruparReal(q,revision)
  if(cambioSuelo){posesSuelo[j]=revision;suelo.setMatrixAt(j,transformacion.multiply(q.sombra.matrix));cambioInstancia(suelo.instanceMatrix,j)}
  return
 }
 const {mallas,poses}=grupo,lote=mallas[0],i=lote.count
 if(i===lote.instanceMatrix.count)ampliarLote(mallas,cantidades[q.grupo])
 for(const m of mallas)m.count++
 if(!q.taxi&&!q.real){
  const perfiles=lote.geometry.attributes.perfilAuto,fila=filasPerfil[q.perfilGeometria]
  if(perfiles.array[i]!==fila){perfiles.array[i]=fila;cambioInstancia(perfiles,i)}
 }
 const color=q.pintura.color,datos=lote.instanceColor?.array,k=i*3
 if(!datos||!Object.is(datos[k],Math.fround(color.r))||!Object.is(datos[k+1],Math.fround(color.g))||!Object.is(datos[k+2],Math.fround(color.b))){
  lote.setColorAt(i,color)
  cambioInstancia(lote.instanceColor,i)
 }
 const cambioAuto=poses[i]!==revision,cambioSuelo=posesSuelo[j]!==revision
 if(!cambioAuto&&!cambioSuelo)return
 transformacion.compose(q.obj.position,q.obj.quaternion,q.obj.scale)
 if(cambioAuto){
  poses[i]=revision;lote.setMatrixAt(i,transformacion)
  cambioInstancia(lote.instanceMatrix,i)
 }
 if(cambioSuelo){
  // La matriz local de la sombra es fija. Su posición y su inclinación
  // dependen de la misma pose que las tres mallas de la carrocería.
  posesSuelo[j]=revision;suelo.setMatrixAt(j,transformacion.multiply(q.sombra.matrix))
  cambioInstancia(suelo.instanceMatrix,j)
 }
}
// Carros que manejan los demás jugadores en línea (multijugador.js). Son carros completos, con su detalle, su sombra y su
// conductor, pero nadie se puede subir a ellos ni chocarlos: los mueve el otro computador.
export const invitados=[]
let crearInvitado=()=>null
export const autoInvitado=()=>crearInvitado()
export function mostrarAutos(p,dt){
 radioVista=Math.max(radioFijo,pedidoAutos())
 relojBaliza=(relojBaliza+dt)%.96;baliza.value=destellos[relojBaliza/.12|0]
 camera.updateMatrixWorld()
 vistaAutos.setFromProjectionMatrix(vpAutos.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 for(const m of lotes)m.count=0
 if(plan.activo){
  presion=clamp(presion+(plan.fijo>plan.objetivo-.8?2:-1),0,48)
  if(presion===48)radioEntrada=mobile?52:68
  else if(!presion)radioEntrada=radioVista
 }
 const v=p.seat?p.v||0:0
 velX=v?sin(p.a)*v:0;velZ=v?-cos(p.a)*v:0
 const montados=montarAuto(p)
 loteReal.cuadro++;manchasUsadas=0
 for(const q of traffic)mostrar(q,p,dt,!q.tomado||q===p.seat)
 for(const q of cars)mostrar(q,p,dt,p.seat===q||!!q.guiado)
 for(const q of invitados)mostrar(q,p,dt,true)
 for(let i=manchasUsadas;i<manchasBaliza.length;i++)manchasBaliza[i].visible=false
 for(const m of lotes)m.visible=m.count>0
 // Los carros que salieron del lote en este cuadro dejan de dibujarse.
 if(loteReal.piezas){
  const {antes,ahora,piezas}=loteReal
  for(const q of antes)if(q.cuadroLote!==loteReal.cuadro&&q.visibleLote){
   q.visibleLote=false
   for(let i=0;i<3;i++)piezas[i].setVisibleAt(q.idsLote[i],false)
  }
  for(const b of piezas)b.visible=ahora.length>0
  loteReal.antes=ahora;loteReal.ahora=antes;antes.length=0
 }
 for(const atributo of cambiosLote)atributo.needsUpdate=true
 cambiosLote.clear()
 return montados
}
let ajustarNivel
export function enlazarNivel(fn){ajustarNivel=fn}
export function ubicarAuto(c,x,z,a){
 c.x=x;c.z=z;c.a=a
 // Cuatro cotas del MDT bajo los neumáticos. El plano de apoyo respeta
 // la batalla de cada carro y el voladizo asimétrico del deportivo.
 const escala=c.obj.scale,u=sin(a),v=cos(a)
 // Guardar el contorno escalado sólo cuando se monta o se ajusta la malla.
 // El centro del rectángulo no siempre coincide con el centro entre ejes.
 if(c.sport)c.contorno=null
 else if(c.semilargo&&(c.contorno?.sx!==escala.x||c.contorno?.sz!==escala.z)){
  const ancho=c.semiancho*escala.x,largo=c.semilargo*escala.z,centro=c.centroZ*escala.z
  c.contorno={ancho,largo,centro,sx:escala.x,sz:escala.z,eje:largo-ancho}
 }
 const via=(c.sport?.806:c.dimensiones?.x??modelos[c.id][2]-.133)*escala.x
 const f=(c.sport?1.1553:-(c.dimensiones?.z??(c.taxi?-1.442:-1.387)))*escala.z
 const r=(c.sport?1.4963:c.dimensiones?.w??(c.taxi?1.465:1.369))*escala.z
 const xf=x+f*u,zf=z-f*v,xr=x-r*u,zr=z+r*v
 const dx=via*v,dz=via*u
 const fd=altura(xf+dx,zf+dz),fi=altura(xf-dx,zf-dz)
 const rd=altura(xr+dx,zr+dz),ri=altura(xr-dx,zr-dz)
 const frente=(fd+fi)/2,cola=(rd+ri)/2
 const cabeceo=Math.atan2(frente-cola,f+r)
 const alabeo=Math.atan2((fd-fi+rd-ri)*cos(cabeceo),4*via)
 c.obj.position.set(x,(r*frente+f*cola)/(f+r)+.187+(c.bahia?.146:0),z)
 c.obj.rotation.set(cabeceo,-a,alabeo,'YXZ')
 ajustarNivel?.(c,x,z,a,via,f,r)
 const L=c.llantas
 if(L&&c.pinchadas){
  // Sobre la llanta sin aire baja esa esquina: un tercio del radio.
  const h=.34*(c.sport?.357:c.dimensiones?.y??.33)*escala.y,d=(L.x+L.y)/2,t=(L.z+L.w)/2
  c.obj.position.y-=h*(r*d+f*t)/(f+r)
  c.obj.rotation.x-=h*(d-t)/(f+r)
  c.obj.rotation.z-=h*(L.y+L.w-L.x-L.z)/(4*via)
 }
 c.obj.matrixWorldNeedsUpdate=true
}
// Las piezas rígidas conservan su transformada local. El grupo padre sigue
// moviendo el vehículo y las ruedas del deportivo giran en grupos propios.
function fijarPiezas(g){
 g.traverse(m=>{
  if(!m.isMesh)return
  m.updateMatrix()
  m.matrixAutoUpdate=false
 })
}
export function createCars(){
 materiales()
 let places=[[2.06,-135.85,0,0x8c1720,1],[-2.21,-178,PI,0xc2c4c4,0],[2.22,-203,0,0x1e3040,1],[-2.62,-85,PI,0x263440,1],[2.39,-55,0,0xd8d7d1,0],[-2.57,-29,PI,0x474842,0],[-87.02,-119,0,0x82201e,0],[-91.38,-174,PI,0x2a3743,1],[-92.52,-78,PI,0xdddddc,1],[-71,-227.04,PI/2,0x4d5d66,1],[52,-1.87,-PI/2,0xe7e3db,0],[34,-226.81,PI/2,0x315477,0]]
 let code=['KRY 416','DMP 893','JWN 932','LHN 135','CCX 183','VFR 307','MSL 825','KVM 052','NRM 870','JFN 548','DAT 319','HMT 818']
 let proximoPerfil=0,proximoTaxi=0
 function add(x,z,a,C,suv,num,taxi=false,servicio=-1,fijo=-1){
  if(taxisPrueba&&fijo<0){taxi=true;C=0xf8ba00}
  const perfil=fijo>=0?fijo:taxi?perfilesTaxi[proximoTaxi++%perfilesTaxi.length]:servicio>=0?perfilServicio[servicio]:baraja[proximoPerfil++*pasoBaraja%baraja.length]
  const id=taxi?2:perfilesCarro[perfil][1],obj=new Vehiculo()
  const perfilGeometria=perfil
  suv=id===1
  const base=plantilla(id,false,perfilGeometria),{partes,dimensiones,real}=base
  // Cada modelo real forma su propio lote lejano; los generados, uno por familia.
  const grupo=real?'real:'+real:id
  const pintura=esmalteAuto(mats.auto.clone())
  mats.marcarActor?.(pintura)
  const especial=!taxi&&(real?especiales.has(real):servicio>=0)
  pintura.color.setHex(especial?blancoServicio:C)
  const q={x,z,a,id,taxi,especial,suv,perfilGeometria,dimensiones,obj,pintura,num,rodadura:0,frenada:0,cerca:false,real,grupo}
  cantidades[grupo]=(cantidades[grupo]||0)+1
  obj.userData.auto=true
  // La sonda y el mapa de sombras reutilizan esta silueta incluso cuando
  // el jugador ve el interior detallado. No hay doble carrocería reflejada.
  q.lejos=[pieza(q,partes.chapa,pintura,'carrocería','body'),
           pieza(q,partes.moldura,acabado,'bajos','tire'),
           pieza(q,partes.luna,mats.windows,'vidrio','glass')]
  q.sombra=sombra.clone(false);obj.add(q.sombra)
  // La sombra de contacto sigue el tamaño de cada malla real.
  if(real){
   q.semiancho=base.ancho/2
   q.semilargo=base.largo/2
   q.centroZ=base.centroZ
  }
  if(real){q.sombra.scale.set(base.ancho*1.54/2.92,base.largo*1.29/5.93,1);if(datosAuto(real)?.bus)q.sombra.position.z=base.centroZ}
  fijarPiezas(obj)
  if(taxi&&!real)obj.scale.set(.928,.965,.886)
  ubicarAuto(q,x,z,a);scene.add(obj)
  return q
 }
 for(let i=0;i<places.length;i++)cars.push(add(...places[i],code[i]))
 // Un carro oculto de cada modelo de la Policía sirve de donante a las
 // patrullas, sin depender de cuáles quedaron parqueados ni tocar el reparto.
 donantes.length=0
 for(const k of modelosPatrulla){
  const perfil=perfilesCarro.findIndex(p=>p[6]===k)
  if(perfil<0||!autoReal(k,false))continue
  const q=add(0,0,0,0xf2f4f1,1,'POL 123',false,-1,perfil)
  q.obj.visible=false;donantes.push(q)
 }
 for(let [i,k] of [[0,7],[1,4],[2,1],[3,11],[4,8],[5,3]]){
   const x=[405.2,411.6,418.1,430.5,443.45,476.3][i],z=-135.57+.003*(x-405),a=PI/2+.003
   const num=['BFD 836','KJP 632','IPU 719','MDA 240','KXV 831','JOP 183'][i]
   cars.splice(cars.length-1,0,add(x,z,a,places[k][3],places[k][4],num))
 }
 // Dos sedanes en la bahía elevada de la 17. El andén queda libre hacia el oeste.
 for(const [z,a,c,num] of [[-179.82,-PI/2,0xc3c7c8,'DRV 415'],[-176.87,PI/2,0x445266,'KNA 906']]){
  const q=add(-80.18,z,a,c,0,num)
  q.obj.scale.set(.955,1,.908)
  q.bahia=true;ubicarAuto(q,-80.18,z,a);cars.splice(cars.length-1,0,q)
 }
 // Estacionamiento en calzada, dejando libres los vados y la salida
 // del cupé. El último auto se reserva para el viaje con el mapa.
 const borde=[
  [2.17,-189,0,0x545755,1,'KPD 658'],[-2.63,-160,PI,0xd9dcdb,0,'LBR 290'],
  [-2.58,-113,PI,0x273848,1,'JHL 512'],[-2.56,-98,PI,0x8b2630,0,'FRN 174'],
  [2.24,-90,0,0xc2c7cd,1,'MGH 926'],[2.29,-72,0,0x35373b,0,'IKC 235'],
  [-2.51,-45,PI,0xe7e2df,1,'DUA 701'],[2.36,-23,0,0x21454c,0,'KNC 480'],
  [-91.03,-202,PI,0xd9d2c6,0,'FZR 338'],[-86.58,-152,0,0x414347,1,'BGF 113'],
  [-92.16,-99,PI,0x8f2021,0,'MFP 764'],[-87.94,-46,0,0xb2bfcb,1,'JMW 638'],
  [-54,-3.05,-PI/2+.0105,0xf2f0e9,0,'HAD 325'],[72,-1.67,-PI/2+.0105,0x333034,1,'KLN 857'],
  [-51,-227.04,PI/2+.004,0x25344e,1,'LZM 569'],[62,-226.69,PI/2+.004,0xc1bdb2,0,'DUT 130']
 ]
 cars.splice(cars.length-1,0,...borde.map(row=>add(...row)))
 // Cada ruta parte de separaciones en metros. Los colores adicionales
 // no avanzan la semilla de la ciudad. Conservar las seis extracciones
 // originales también mantiene el arbolado y las fachadas reproducibles.
 const rutas=[
  [4,[16,58,100,143,179,216,252,295,329,368,412,459,498,549,603]],
  [5,[35,240,415,655]],
  [0,[310,445,576,710,810,62,186]],[3,[288,473,600,734,854,129]],
  [1,[48,149,227,353]],[2,[130,222,302,381]]
 ]
 const tonos=[0x31343a,0xd7d6d2,0xa4a5a9,0xd8d8d5,0x334f66,0x742324,0x272930,0xefe9de,0x496056]
 let sorteos=6
 for(const [r,metros] of rutas)for(const d of metros){
  // Por cada veinte vehículos en circulación, tres taxis y dos vans.
  // Separar los turnos de los pesos de ventas y de los cupos de parqueo.
  const i=traffic.length,j=i%20,taxi=j===0||j===7||j===13
  const servicio=j===4?0:j===16?1:-1
  const color=taxi?0xf8ba00:sorteos>0?(sorteos--,pick(tonos)):tonos[(i*7+(i>>2))%tonos.length]
  const q=add(0,0,0,color,!taxi&&i%2,['WKL','GVR','HBF','SXP','MJE'][i%5]+' '+(108+i*21),taxi,servicio)
  q.r=r;q.t=r>=4?d:d/escalasCircuito[r]
  traffic.push(q)
 }
 // Los buses no consumen sorteos de color ni turnos de la baraja.
 for(const [clave,servicio,color,ruta,destino,numero,placa,metros] of busesTrafico){
  // Sin el catálogo real, no asignar paradas ni recorridos de bus a un automóvil.
  if(!datosAuto(clave)?.bus)continue
  const perfil=perfilesCarro.findIndex(p=>p[6]===clave)
  const q=add(0,0,0,color,1,placa,false,-1,perfil),puerta=q.real&&datosPuerta(q)
  q.bus={servicio,ruta,destino,numero,puerta:puerta??3,propia:[ruta,destino]}
  if(metros!==undefined)q.paraderos=paraderos15
  q.r=3;q.t=(metros??0)/escalasCircuito[3]
  // Sin metros en el circuito: solo circula afuera (transito.js lo activa).
  if(metros===undefined){q.soloExterior=q.inactivo=true;q.obj.visible=false;q.x=q.z=1e5}
  traffic.push(q)
 }
 // Las ambulancias no consumen sorteos ni turnos de la baraja. Sólo circulan afuera y cuando les toca (ambulancias.js).
 const ambulancia=perfilesCarro.findIndex(p=>p[6]==='ambulancia')
 if(ambulancia>=0&&datosAuto('ambulancia')){
  ambulancias.length=0
  for(const placa of mobile?['OKZ 123','OLM 407']:['OKZ 123','OLM 407','OBG 915']){
   const q=add(0,0,0,0xf1f1ec,1,placa,false,-1,ambulancia)
   q.r=5;q.t=530;q.ambulancia=q.soloExterior=q.inactivo=true;q.obj.visible=false;q.x=q.z=1e5
   ambulancias.push(q)
  }
  // A media lista: afuera salen primero los de adelante y rara vez todos (transito.js).
  traffic.splice(12,0,...ambulancias)
 }
 moveTraffic(0,{x:900,z:900})
 invitados.length=0
 const perfilInvitado=Math.max(0,perfilesCarro.findIndex(p=>p[6]==='logan2'))
 crearInvitado=()=>{
  const q=add(0,0,0,0xd8d8d5,0,'BOG 093',false,-1,perfilInvitado)
  q.salud=100;q.inactivo=true;q.obj.visible=false;q.x=q.z=1e5
  invitados.push(q)
  return q
 }
 const pool=[]
 const colores=[0xe3e0d8,0x62656a,0x333439,0xbec3c6,0x617989,0x773b39,0xa4a6aa,0x26242a,
  0xd6d5ca,0x314252,0xa99d86,0x5b605a,0xd1cfca,0x3b3e4c,0x8f2634,0x194947]
 return cupo=>{
  const nuevos=[]
  for(let i=pool.length;i<cupo;i++){
   const prefijo=['CRZ','GDT','KDM','JVP','NFY','JTS','HXQ','LNS'][i%8]
   const num=prefijo+' '+(100+(i*67)%900)
   const q=add(0,0,0,colores[(i*7+(i>>3))%colores.length],i%5===1||i%5===4,num)
   q.pool=true;q.salud=100;q.obj.visible=false;q.x=q.z=1e5
   nuevos.push(q)
  }
  cars.splice(-1,0,...nuevos)
  pool.push(...nuevos)
  return pool
 }
}

// Un carro de la reserva toma el modelo, el color y la placa del que estaba quieto
// en el cupo. Las geometrías y los programas ya existen: sólo cambian de dueño, y las
// piezas de cerca se arman después en el turno normal de montarAuto.
// publico: placa blanca de servicio público. Un intermunicipal toma además su destino.
const destinos=['Tunja','Villavicencio','Ibagué','Girardot','Medellín','Cali','Bucaramanga','Neiva','Duitama','Manizales','Pereira','Cúcuta','Yopal','Sogamoso']
export function revestirAuto(q,clave,color,num,taxi=false,publico=false){
 if(!q.real||q.sport)return false
 const ficha=datosAuto(clave)?.bus,cifra=+num.slice(-3)||0
 if(q.real!==clave||!!q.taxi!==taxi||q.especial){
  const perfil=perfilesCarro.findIndex(p=>p[6]===clave)
  if(perfil<0)return false
  const id=taxi?2:perfilesCarro[perfil][1],base=plantilla(id,false,perfil)
  if(base.real!==clave)return false
  if(q.detalles){
   for(const m of q.detalles){
    q.obj.remove(m)
    // Materiales por carro. La geometría, el conductor y la pintura se comparten.
    if(m.name==='placa')m.material.map?.dispose()
    if(m.name==='placa'||m.name==='rin'||m.name==='faro')m.material.dispose()
   }
   q.detalles=q.persona=null
  }
  const {partes}=base
  cantidades[q.grupo]--
  Object.assign(q,{id,taxi,suv:id===1,especial:false,perfilGeometria:perfil,dimensiones:base.dimensiones,real:clave,grupo:'real:'+clave,
   semiancho:base.ancho/2,semilargo:base.largo/2,centroZ:base.centroZ,contorno:null,cerca:false,hastaDetalle:0,bus:undefined})
  if(ficha)q.bus={servicio:'intermunicipal',ruta:'',puerta:datosPuerta(q)??3,ojo:ficha.ojo}
  cantidades[q.grupo]=(cantidades[q.grupo]||0)+1
  for(const [i,g] of [partes.chapa,partes.moldura,partes.luna].entries())q.lejos[i].geometry=g
  q.sombra.scale.set(base.ancho*1.54/2.92,base.largo*1.29/5.93,1);q.sombra.position.z=ficha?base.centroZ:0;q.sombra.updateMatrix()
  if(q.idsLote&&!loteReal.fuera.has(clave))for(let i=0;i<3;i++)loteReal.piezas[i].setGeometryIdAt(q.idsLote[i],geometriaReal(q,i))
  q.poseLote=q.colorLote=-1
  q.obj.matrixWorldNeedsUpdate=true
 }
 if(ficha)Object.assign(q.bus,{destino:destinos[cifra%destinos.length],numero:String(1000+cifra*7)})
 if((q.num!==num||!!q.publico!==publico)&&q.detalles){
  const m=q.detalles.find(m=>m.name==='placa'),previo=m?.material
  if(m){m.material=decal(num,!taxi&&!publico&&!ficha,taxi?'taxi':ficha?'bus':false,q.bus);previo.map?.dispose();previo.dispose()}
 }
 q.num=num;q.publico=publico
 teñir(q.pintura.color,color)
 return true
}

// Cambia el letrero de un bus del SITP. La textura solo se rehace si ya estaba montada.
export function rotularBus(q,[ruta,destino]){
 if(q.bus.ruta===ruta&&q.bus.destino===destino)return
 q.bus.ruta=ruta;q.bus.destino=destino
 const m=q.real&&q.detalles?.find(m=>m.name==='placa')
 if(!m)return
 const previo=m.material
 m.material=decal(q.num,false,'bus',q.bus);previo.map?.dispose();previo.dispose()
}

// Aproximación longitudinal en metros, común a las cuatro vías del núcleo.
// El que llega por la transversal cede antes del punto de cruce cuando
// la otra trayectoria lo va a alcanzar casi al mismo tiempo.
function avance(q,p,dt,libre){
 if(!dt)return 0
 if(q.huye>p.movilidad?.reloj)libre*=1.5
 if(q.pinchadas)libre*=.45
 const u=sin(q.a),v=cos(q.a)
 let tope=Math.min(libre,p.movilidad?.regular(q)??Infinity),limite=Infinity
 function frenar(d){
  limite=Math.min(limite,d)
  tope=Math.min(tope,Math.max(0,d*1.19))
 }
 const dx=p.x-q.x,dz=p.z-q.z,dist=dx*u-dz*v,extra=sobraFrente(q)
 if(dist>0&&dist<23+extra&&abs(dx*v+dz*u)<(p.seat?2.11:1.51)+(q.bus?.35:0)&&abs((p.nivel||0)-(q.nivel||0))<2.4){
  const separacion=(p.seat?(abs(p.v||0)<.8?7.15:6.21):4.04)+extra
  frenar(dist-separacion)
 }
 const i0=Math.floor((q.x-23)/pasoCircuito),i1=Math.floor((q.x+23)/pasoCircuito)
 const j0=Math.floor((q.z-23)/pasoCircuito),j1=Math.floor((q.z+23)/pasoCircuito)
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){
  const vecinos=estacionadosCircuito.get(i*1024+j)
  if(!vecinos)continue
  for(const o of vecinos){
   const x=o.x-q.x,z=o.z-q.z
   if(abs(x)>23||abs(z)>23||!otroCircuito(q,o))continue
   const f=x*u-z*v
   const lateral=abs(x*v+z*u)
   if(f>0&&lateral<1.96+1.13*abs(sin(o.a-q.a)))frenar(f-(lateral<1.4?7.15:5.81)-extra)
  }
 }
 for(const o of traffic){
  const x=o.x-q.x,z=o.z-q.z
  if(abs(x)>34||abs(z)>34||!otroCircuito(q,o))continue
  const f=x*u-z*v,l=x*v+z*u,s=sin(o.a-q.a)
  if(abs(s)<.59||o.desplazado===true||o.maniobra){
   if(f>0&&abs(l)<2.028+1.52*abs(s)){
    const hueco=Math.max(5.5,(q.contorno?.largo??2.24)+(o.contorno?.largo??2.24)+1.6+(q.bus||o.bus?(o.contorno?.centro??0)-(q.contorno?.centro??0):0))
    if(o.enFila&&f<hueco+4)q.enFila=true
    frenar(f-(o.desplazado&&abs(l)<1.4?7.15+extra+sobraCola(o):hueco))
   }
  }else{
   const otro=-l/s,cruce=f+otro*cos(o.a-q.a)
   if(otro< -3.65-sobraCola(o)||cruce<3.7||cruce>19+extra)continue
   const preferencia=q.r===0||q.r===3||q.r===1&&o.r>=4||q.r===4&&o.r===5
   if(otro<4.35||!preferencia&&otro<(o.marcha||0)*(cruce/libre+1.26)+3.93)frenar(cruce-5.26-extra)
  }
 }
 const anterior=q.marcha??libre
 q.marcha=Math.min(anterior+dt*(q.bus?2.98:3.85),Math.max(tope,anterior-dt*8.08))
 const paso=Math.min(q.marcha*dt,Math.max(0,limite),q.hastaRojo??Infinity)
 if(!paso)q.marcha=0
 return paso
}
// Distancia del centro a la puerta delantera, hacia el frente.
function datosPuerta(q){
 const puertas=datosAuto(q.real)?.bus?.puertas?.filter(p=>p[2]>0)
 return puertas?.length?-(puertas[0][0]+puertas[0][1])/2:null
}
// Lo que un vehículo largo sobresale hacia adelante y hacia atrás más que un
// carro de 2,24 m de semilargo. Las distancias fijas del núcleo lo suman.
const sobraFrente=q=>q.bus&&q.contorno?Math.max(0,q.contorno.largo-q.contorno.centro-2.24):0
const sobraCola=q=>q.bus&&q.contorno?Math.max(0,q.contorno.largo+q.contorno.centro-2.24):0
const pasoCircuito=32,estacionadosCircuito=new Map(),gruposCircuito=[]
function indexarEstacionados(p){
 estacionadosCircuito.clear()
 let grupos=0
 for(const lista of listasEstacionados)for(const o of lista){
  if(o===p.seat||o.inactivo||o.obj?.visible===false)continue
  const k=Math.floor(o.x/pasoCircuito)*1024+Math.floor(o.z/pasoCircuito)
  let grupo=estacionadosCircuito.get(k)
  if(!grupo){
   grupo=gruposCircuito[grupos]??=[]
   grupos++
   grupo.length=0
   estacionadosCircuito.set(k,grupo)
  }
  grupo.push(o)
 }
}
// El circuito se reinicia fuera del tramo principal. Ante una fila
// detenida se espera a que el punto de reentrada esté libre.
function reentrada(q,p,x,z){
 const dx=x-p.x,dz=z-p.z
 if(abs(dx)<8&&abs(dz)<8)return false
 // También al cerrar una vuelta normal, no reaparecer frente a la cámara.
 if(dx*dx+dz*dz<165**2){
  const rumbo=(p.a||0)+(p.aim||0)
  if(dx*sin(rumbo)-dz*cos(rumbo)+8>hypot(dx,dz)*.45)return false
 }
 const e=sobraFrente(q)+sobraCola(q)
 for(const o of traffic)if(otroCircuito(q,o)&&abs(o.x-x)<7+e+sobraFrente(o)+sobraCola(o)&&abs(o.z-z)<7+e+sobraFrente(o)+sobraCola(o))return false
 for(const lista of listasEstacionados)for(const o of lista)if(otroCircuito(q,o)&&abs(o.x-x)<6+e&&abs(o.z-z)<6+e)return false
 return true
}
function colocarEnCircuito(q,p,pintar,t,x,z,a){
 if(q.reincorporar){
  if(!reentrada(q,p,x,z))return
  q.reincorporar=false;q.obj.visible=true
 }
 q.t=t
 if(pintar)ubicarAuto(q,x,z,a)
 else{q.x=x;q.z=z;q.a=a}
}
// De la 93 hacia el norte por la 16 o la 17, y salida al oriente
// por la 93B. El eje de la 17 sigue el de barrio.js entre los dos giros.
// La línea de la 93B divide los 7,68 m de la calzada de barrio.js.
const calle93B=x=>-229.24+x*.004-1.92
const calle93=x=>.96+x*.0105+Math.max(0,x-100)*.0415
const rumbo93=x=>-PI/2+(x>100?.052:.0105)
const velocidades=[10.53,7.809,6.576,8.505]
const escalasCircuito=[870,411,411,870,1,1]
const radioGiro=6,giroCompleto=radioGiro*PI/2
const curvas=[false,true].map(otra=>{
 const radio=radioGiro,giro=giroCompleto
 const x0=otra?-90.94:-.06,x1=otra?-88.1:-.06
 const z0=calle93(x0+radio)-radio,z1=calle93B(x1+radio)+radio
 const inicio=207-x0-radio,norte=inicio+giro,salida=norte+z0-z1,fin=salida+giro
 return {x0,x1,z0,z1,inicio,norte,salida,fin,largo:fin+204-x1-radio}
})
function posicionCircuito(r,t,out){
 if(r<4){
  const X=-207+t*411
  if(r===0||r===3){
   // Prolongar el circuito por la calzada de la 15 más allá del borde
   // de Chicó. El relevo ahora ocurre detrás de la zona de transición.
   const z=435-escalasCircuito[r]*t
   const pendiente=z< -334?.00375:z<71?.00402:z<269?-.0063:.003
   const base=z< -334?95.78-(z+334)*pendiente:z<269?94.15+(71-z)*pendiente:95.3974+(269-z)*pendiente
   out.x=base+(r===3?3.31:0);out.z=z;out.a=pendiente
  }else if(r===1){
   out.x=X;out.z=calle93B(X);out.a=PI/2+.004
  }else{
   out.x=-X;out.z=calle93(-X);out.a=rumbo93(-X)
  }
  return
 }
 const {x0,x1,z0,z1,inicio,norte,salida,fin}=curvas[r-4],radio=radioGiro
 if(t<inicio){
  out.x=207-t;out.z=calle93(out.x);out.a=rumbo93(out.x)
 }else if(t<norte){
  const giro=(t-inicio)/radio
  out.x=x0+radio-radio*sin(giro);out.z=z0+radio*cos(giro);out.a=giro-PI/2
 }else if(t<salida){
  out.z=z0-(t-norte);out.x=interp(x0,x1,(t-norte)/(salida-norte));out.a=r===5?.013:0
 }else if(t<fin){
  out.a=(t-salida)/radio
  out.x=x1+radio-radio*cos(out.a);out.z=z1-radio*sin(out.a)
 }else{
  out.x=x1+radio+t-fin;out.z=calle93B(out.x);out.a=PI/2+.004
 }
}
// Los pilotos usan las mismas curvas que los autos de las carreras 16 y
// 17 y sus empalmes con la 93 y la 93B, sin copiar la geometría del giro.
export function circuitoLigero(q,d){
 const r=q.circuito
 if(cierre.rutas?.[r])return false
 if(d<0||d>(r<4?escalasCircuito[r]:curvas[r-4].largo)-2)return false
 posicionCircuito(r,d/escalasCircuito[r],poseCircuito)
 q.X=poseCircuito.x;q.Z=poseCircuito.z;q.A=poseCircuito.a
 const bici=q.tipo==='bike'
 q.minimo=r===0?-2.1:-1.9
 q.maximo=r===0?5.08:r===2?1.92:2.25
 q.lado=bici?(r===0?5.08:1.86):r===0?1.65:1.57
 return true
}
// Qué circuitos del núcleo pasan por una calzada cerrada.
export function circuitosCerrados(dentro){
 const pose={x:0,z:0,a:0},r=[0,1,2,3,4,5].map(r=>{
  const largo=r<4?1:curvas[r-4].largo;let n=0
  for(let i=0;i<=40;i++){posicionCircuito(r,largo*i/40,pose);if(dentro(pose.x,pose.z))n++}
  return n>8
 })
 return r.some(Boolean)?r:null
}
function velocidadCircuito(r,t){
 if(r<4)return velocidades[r]
 const {inicio,norte,salida,fin}=curvas[r-4]
 if(t>inicio-5&&t<norte+5||t>salida-5&&t<fin+5)return 4.2
 return t>norte&&t<salida?5.15:7.12
}
let cabeManiobra
const listasEstacionados=[cars]
export function enlazarManiobra(fn,patrullas){
 cabeManiobra=fn
 listasEstacionados.length=1;listasCircuito.length=2
 if(patrullas){listasEstacionados.push(patrullas);listasCircuito.push(patrullas)}
}
const poseCircuito={},poseManiobra={},listasCircuito=[cars,traffic]
function posicionManiobra(q,m,d,out){
 posicionCircuito(q.r,d/escalasCircuito[q.r],out)
 if(m.reversa)return
 const ida=clamp((d-m.inicio)/m.transicion,0,1)
 const vuelta=clamp((m.fin-d)/m.transicion,0,1)
 const t=Math.min(ida,vuelta),lateral=m.lado*t*t*(3-2*t)
 out.x+=lateral*cos(out.a);out.z+=lateral*sin(out.a)
 out.a+=Math.atan((ida<vuelta?1:-1)*m.lado*6*t*(1-t)/m.transicion)
}
function otroCircuito(q,o){
 return o!==q&&!o.inactivo&&o.obj?.visible!==false&&abs((o.nivel||0)-(q.nivel||0))<2.4
}
function espacioManiobra(q,p,{x,z,a}){
 if(p.movilidad?.invade(q,x,z,a))return false
 const nivel=q.nivel||0,u=sin(a),v=cos(a)
 if(!p.seat&&abs((p.nivel||0)-nivel)<2.4&&
  abs((p.x-x)*u-(p.z-z)*v)<2.75&&abs((p.x-x)*v+(p.z-z)*u)<1.28)return false
 for(const lista of listasCircuito)for(const o of lista){
  const dx=o.x-x,dz=o.z-z
  if(abs(dx)>5.1||abs(dz)>5.1||!otroCircuito(q,o))continue
  const s=abs(sin(o.a-a)),c=abs(cos(o.a-a)),ancho=.98*(1+c)+2.29*s,largo=2.29*(1+c)+.98*s
  if(abs(dx*u-dz*v)>=largo||abs(dx*v+dz*u)>=ancho)continue
  const U=sin(o.a),V=cos(o.a)
  if(abs(dx*U-dz*V)<largo&&abs(dx*V+dz*U)<ancho)return false
 }
 return !cabeManiobra?.(x,z,a,q)
}
function bloqueoAdelante(q,p){
 const u=sin(q.a),v=cos(q.a),nivel=q.nivel||0
 let distancia=Infinity
 function obstaculo(x,z,a,ancho){
  const X=x-q.x,Z=z-q.z,delante=X*u-Z*v
  if(delante>1&&delante<9.5&&abs(X*v+Z*u)<ancho+1.1*abs(sin(a-q.a)))distancia=Math.min(distancia,delante)
 }
 if(!p.seat&&abs((p.nivel||0)-nivel)<2.4&&(p.velocidad||0)<.9)obstaculo(p.x,p.z,q.a,1.51)
 for(const lista of listasCircuito)for(const o of lista){
  if(abs(o.x-q.x)>12||abs(o.z-q.z)>12||!otroCircuito(q,o))continue
  if(o===p.seat?abs(p.v||0)>.8:(o.marcha||0)>.6&&!o.desplazado)continue
  obstaculo(o.x,o.z,o.a,2.02)
 }
 return distancia
}
function prepararManiobra(q,p,d,largo){
 const distancia=bloqueoAdelante(q,p)
 if(!Number.isFinite(distancia))return null
 // Evitar volver al carril dentro de una fila. Mirar también el segundo
 // y el tercer carro en los tramos rectos y comprobar todo el recorrido.
 let ultimo=distancia
 const u=sin(q.a),v=cos(q.a)
 for(const o of traffic){
  if(!otroCircuito(q,o)||abs(o.marcha||0)>1.3)continue
  const dx=o.x-q.x,dz=o.z-q.z,f=dx*u-dz*v
  if(f>0&&f<26&&abs(dx*v+dz*u)<2.02)ultimo=Math.max(ultimo,f+sobraFrente(o))
 }
 // Se comprueba la trayectoria de salida y de vuelta antes de adelantar.
 // La reversa da espacio para girar cuando el carro ya está junto a la fila.
 const m={inicio:d,transicion:5.5,lado:0,fin:0,reversa:false,cancelar:false,espera:0}
 for(const retroceso of [0,1.2,2.55,4.35]){
  m.inicio=d-retroceso
  if(m.inicio<.1)break
  if(retroceso){
   let libre=true
   for(let s=.35;s<=retroceso+.25;s+=.35){
    posicionCircuito(q.r,Math.max(m.inicio,d-s)/escalasCircuito[q.r],poseManiobra)
    if(!espacioManiobra(q,p,poseManiobra)){libre=false;break}
   }
   if(!libre)break
  }
  m.fin=d+ultimo+5.25+m.transicion
  if(m.fin>largo-.1)break
  for(const lado of [-2.45,2.45,-2.25,2.25,-2.76,2.76]){
   m.lado=lado
   let libre=true
   for(let s=m.inicio;s<=m.fin+.11;s+=.12){
    posicionManiobra(q,m,Math.min(s,m.fin),poseManiobra)
    if(!espacioManiobra(q,p,poseManiobra)){libre=false;break}
   }
   if(libre){m.reversa=retroceso>0;return m}
  }
 }
 return null
}
function ejecutarManiobra(q,p,dt,pintar){
 const m=q.maniobra,e=escalasCircuito[q.r],d=q.t*e
 if(!dt){
  posicionManiobra(q,m,d,poseManiobra)
  colocarEnCircuito(q,p,pintar,q.t,poseManiobra.x,poseManiobra.z,poseManiobra.a)
  return
 }
 const atras=m.reversa||m.cancelar
 const permiso=atras?Infinity:p.movilidad?.regular(q)??Infinity
 const v=Math.min(permiso,atras?1.65:4.45,(q.marcha||0)+dt*2.65)
 const siguiente=atras?Math.max(m.inicio,d-v*dt):Math.min(m.fin,d+Math.min(v*dt,q.hastaRojo??Infinity))
 posicionManiobra(q,m,siguiente,poseManiobra)
 if(!espacioManiobra(q,p,poseManiobra)){
  q.marcha=0;m.espera+=dt
  if(m.espera>1.4){
   if(m.reversa||d-m.inicio<.01){q.maniobra=null;q.esperaCircuito=.53}
   else if(!m.cancelar){
    m.cancelar=true
    for(let s=d;s>m.inicio-.34;s-=.35){
     posicionManiobra(q,m,Math.max(s,m.inicio),poseManiobra)
     if(!espacioManiobra(q,p,poseManiobra)){m.cancelar=false;break}
    }
   }
   m.espera=.9
  }
  if(pintar)ubicarAuto(q,q.x,q.z,q.a)
  return
 }
 q.marcha=v;m.espera=0
 colocarEnCircuito(q,p,pintar,siguiente/e,poseManiobra.x,poseManiobra.z,poseManiobra.a)
 if(m.reversa&&siguiente===m.inicio){m.reversa=false;q.marcha=0}
 else if(siguiente===m.fin||m.cancelar&&siguiente===m.inicio){q.maniobra=null;q.esperaCircuito=0}
}
export function moveTraffic(dt,player,pintar=true){
 if(dt)indexarEstacionados(player)
 for(const q of traffic){
  // Ciclovía por la calzada de este circuito: esos carros esperan guardados y vuelven a salir lejos de la vista.
  // De noche, igual con los que duermen (pulsoCiudad.js).
  if((q.duerme||cierre.rutas?.[q.r])&&!q.exterior&&!q.inactivo&&q.desplazado!==true&&q!==player.seat){
   if(q.x<9e4){q.maniobra=null;q.obj.visible=false;q.x=q.z=1e5;q.reincorporar=true}
   continue
  }
  if(q.exterior||q.desplazado===true||q.reincorporar||q.inactivo){
   q.maniobra=null;q.esperaCircuito=0
   if(q.exterior||q.desplazado===true||q.inactivo)continue
  }
  if(q.maniobra){ejecutarManiobra(q,player,dt,pintar);continue}
  const r=q.r,e=escalasCircuito[r],largo=r<4?1:curvas[r-4].largo
  let t=q.t
  if(dt&&!q.reincorporar){
   const metros=avance(q,player,dt,q.bus?Math.min(7.2,velocidadCircuito(r,t)):velocidadCircuito(r,t)),sig=t+metros/e
   if(!q.bus&&!q.enFila&&q.marcha<.42&&sig<largo){
    q.esperaCircuito=(q.esperaCircuito||0)+dt
    if(q.esperaCircuito>=1.45+(q.r%3)*.22){
     q.maniobra=prepararManiobra(q,player,t*e,largo*e)
     q.esperaCircuito=.53
     if(q.maniobra){ejecutarManiobra(q,player,dt,pintar);continue}
    }
   }else q.esperaCircuito=0
   if(sig<largo)t=sig
   else{
    posicionCircuito(r,0,poseCircuito)
    if(reentrada(q,player,poseCircuito.x,poseCircuito.z))t=sig-largo
    else q.marcha=0
   }
  }
  posicionCircuito(r,t,poseCircuito)
  if(player.movilidad&&(q.taxi||q.bus)&&r===3){
   // El taxi se arrima en la 93A; el bus, con la puerta frente a su refugio.
   const puerta=q.bus?poseCircuito.z-q.bus.puerta:0
   const w=q.bus?puerta-paraderos15.reduce((m,p)=>abs(puerta-p)<abs(puerta-m)?p:m):poseCircuito.z+103
   // Acercarse al borde y reincorporarse progresivamente tras la recogida.
   const t=clamp((15-abs(w))/12,0,1)
   poseCircuito.x+=.68*t*t*(3-2*t)
   poseCircuito.a+=Math.sign(w)*.34*t*(1-t)
  }
  // Cada subpaso necesita x,z,a para colisiones. Solo el último se dibuja.
  if(dt&&player.movilidad?.invade(q,poseCircuito.x,poseCircuito.z,poseCircuito.a)){
   q.marcha=0
   if(pintar)ubicarAuto(q,q.x,q.z,q.a)
   continue
  }
  colocarEnCircuito(q,player,pintar,t,poseCircuito.x,poseCircuito.z,poseCircuito.a)
 }
}
// La silueta ya está construida en el paquete. Las vistas comparten
// los datos entre sí pero no retienen el flujo comprimido de primer plano.
function silueta(buffer){
 const [n,l]=new Uint32Array(buffer,4,2)
 const g=new T.BufferGeometry()
 let offset=12
 for(const a of ['position','normal','color']){
  g.setAttribute(a,new T.BufferAttribute(new Float32Array(buffer,offset,3*n),3))
  offset+=12*n
 }
 g.setIndex(new T.BufferAttribute(new Uint16Array(buffer,offset,l),1))
 return g
}
function mostrarDeportivo(q,cerca){
 if(cerca===q.cerca)return
 q.cerca=cerca
 q.silueta.visible=!cerca
 for(const m of q.detalles)m.visible=cerca
}
export function sports({piezas,perfil}){
 const q=cars[0],g=q.obj,wheels=[]
 // Solo se conserva la malla de sombra, cuyo centro ya sigue al auto.
 for(const m of g.children.slice())if(m.material!==sombra.material){
  if(m.name==='placa'){m.material.map.dispose();m.material.dispose()}
  if(m.name==='rin'||m.name==='faro')m.material.dispose()
  g.remove(m)
 }
 q.suv=false;q.sport=true;q.wheels=wheels
 q.sombra.scale.set(1,1,1);q.sombra.updateMatrix()
 ubicarAuto(q,q.x,q.z,q.a)
 q.cerca=true;q.lejos=null;q.persona=null
 q.pintura.dispose();q.pintura=null
 q.silueta=pieza(q,silueta(perfil),mats.auto,'cupé','body')
 q.silueta.visible=false
 const phong=(color,k=.12,specular=0x8c8c8c,extra={},barniz=false)=>reflejarAuto(new T.MeshPhongMaterial({color,envMap:mats.env,reflectivity:k,combine:T.MixOperation,shininess:96,specular,...extra}),mats.sonda,barniz)
 const body=phong(0xb01005,.027,0x4a463f,{shininess:158},true),alloy=phong(0xa8a8a6,.49),tyre=phong(0x19191a,.012,0x191919),rough=phong(0x272826,.04,0x272727)
 // El cupé no usa el lote de los demás carros. Su silueta conserva el
 // color de la chapa en los vértices, junto a vidrios, llantas y luces.
 q.pintura=body
 q.repintar=hex=>{
  const colores=q.silueta.geometry.attributes.color
  const r=Math.fround(body.color.r),v=Math.fround(body.color.g),b=Math.fround(body.color.b)
  body.color.setHex(hex)
  for(let i=0;i<colores.count;i++){
   if(colores.getX(i)===r&&colores.getY(i)===v&&colores.getZ(i)===b)
    colores.setXYZ(i,body.color.r,body.color.g,body.color.b)
  }
  colores.needsUpdate=true
 }
 const mapping={body,alloy,rough,lights:phong(0xb10a08,.08,0xff5040,{emissive:0x8c0000}),leds:phong(0xffffff,.24,0xffffff,{emissive:0xeeeeee}),glass:phong(0x0f1618,.14),lights_red:phong(0xa30404,.12,0xff7755,{emissive:0x710500}),yellow_trim:phong(0xf9b910,.07),brake:phong(0x47433c),tire:tyre}
 // Sólo estos materiales tenían cada triángulo dos veces con normales
 // opuestas. DoubleSide vuelve a invertir la normal al mirar desde dentro.
 for(const m of [mapping.body,mapping.glass,mapping.lights_red])m.side=T.DoubleSide
 const ejes=new Map()
 for(const {eje,mat,y,z,pos,normal,index} of piezas){
  if(eje&&!ejes.has(eje)){
   const grupo=new T.Group()
   grupo.position.set(0,y,z)
   ejes.set(eje,grupo);wheels.push(grupo);g.add(grupo)
  }
  const parent=eje?ejes.get(eje):g
  const geo=new T.BufferGeometry()
  geo.setIndex(new T.BufferAttribute(index,1))
  geo.setAttribute('position',new T.BufferAttribute(pos,3))
  geo.setAttribute('normal',new T.BufferAttribute(normal,3))
  const m=new T.Mesh(geo,mapping[mat])
  m.userData.pieza='detalle';m.receiveShadow=true;parent.add(m)
 }
 const aro=new T.TorusGeometry(.081,.014,8,32),ledRojo=new T.MeshBasicMaterial({color:0xff2611})
 for(let side of [-1,1]){
  const led=new T.Mesh(aro,ledRojo)
  led.userData.pieza='detalle';led.position.set(.768*side,.875,2.049);g.add(led)
 }
 const p=new T.Mesh(new T.PlaneGeometry(.45,.194),decal('KRY 416',true))
 p.position.set(0,.615,2.255);g.add(p)
 q.detalles=g.children.filter(m=>m!==q.silueta&&m.material!==sombra.material)
 fijarPiezas(g)
}
