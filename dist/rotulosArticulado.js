import {telefono} from './telefono.js'
// Atlas común. Las coordenadas están en medios píxeles para que los bordes
// de rotulación y las luces se filtren bien a distancia.
import {recorridosTM} from './recorridosTM.js'
import {trazar} from './letraTM.js'
export const destinos=['Autonorte','Caracas','NQS','Suba','Calle 80','TransMilenio']
const ALTO=1024,ANGOSTA='"Arial Narrow","Roboto Condensed","Helvetica Neue",Arial',LED='#fff3d6'
// El número interno empieza por la letra de su operador, que va escrito debajo.
export const operadores={B:'Connexion Móvil',N:'Consorcio Express',T:'Bogotá Móvil'}
const LETRAS=Object.keys(operadores)
export const region=(a,b,c,d)=>[a/1024,1-d/ALTO,c/1024,1-b/ALTO]
// Tableros «código + destino» de cada recorrido, en la mitad baja del atlas:
// tres columnas de 17. La última franja queda libre para el texel blanco.
const servicios=[...new Set(recorridosTM.map(r=>`${r.ruta} ${r.destino}`))].slice(0,51)
const {floor}=Math
const casilla=i=>[i%3*341,514+floor(i/3)*28]
export function tablero(rotulo){
  const i=servicios.indexOf(rotulo)
  if(i>=0){const [x,y]=casilla(i);return region(x+3,y+1,x+338,y+27)}
  const f=destinos.indexOf(rotulo),y=(f<0?destinos.length-1:f)*56
  return region(6,y+1,506,y+55)
}
// Glifos del número interno, en casillas de la misma proporción (32 × 65).
const casillaGlifo=g=>{const i=LETRAS.indexOf(g);return i<0?31+50*g:716+46*i}
export const glifo=g=>region(casillaGlifo(g)-16,418,casillaGlifo(g)+16,483)
export const operador=letra=>{const i=LETRAS.indexOf(letra);return region(2+158*i,995,158+158*i,1019)}
export const blanco=region(275,492,545,506)
export const marca=region(2,344,507,412)
export const logo=region(937,364,1021,448)
export const placaBlanca=region(527,167,753,263)
export const constructor=region(528,419,696,441)
export function rotulosBus(T){
  if(typeof document==='undefined')return null
  const lienzo=document.createElement('canvas')
  // En celular, a la mitad: enteros este atlas y el de las estaciones eran 32 MB de lienzo y otros 32 de textura.
  const k=telefono?1:2
  lienzo.width=1024*k;lienzo.height=k*ALTO
  const c=lienzo.getContext('2d')
  c.scale?.(k,k)
  c.textBaseline='middle';c.textAlign='center'
  const rect=(color,...p)=>{c.fillStyle=color;c.fillRect(...p)}
  const texto=(color,font,...p)=>{c.fillStyle=color;c.font=font;c.fillText(...p)}
  destinos.forEach((destino,i)=>{
    rect('#07090b',0,i*56,512,56)
    texto(LED,'bold 47px "Arial Narrow","Roboto Condensed",Arial',destino.toUpperCase(),256,i*56+30,470)
    for(let j=0;j<56;j+=3)rect('#07090b90',0,i*56+j,512,1)
    for(let j=0;j<512;j+=3)rect('#07090b90',j,i*56,1,56)
  })
  servicios.forEach((s,i)=>{
    const [x,y]=casilla(i),k=s.indexOf(' ')
    rect('#07090b',x,y,340,28)
    texto(LED,`bold 26px ${ANGOSTA}`,s.slice(0,k),x+38,y+15,64)
    texto(LED,`bold 24px ${ANGOSTA}`,s.slice(k+1).toUpperCase(),x+206,y+15,256)
    for(let j=0;j<28;j+=2)rect('#07090b70',x,y+j,340,.5)
    for(let j=0;j<340;j+=2)rect('#07090b70',x+j,y,.5,28)
  })
  rect('#fff',480,996,64,28)
  const letrero=(...p)=>{if(c.bezierCurveTo){c.fillStyle='#fff';trazar(c,...p)}}
  // Nombre del sistema y números, con la letra propia de letraTM.js.
  letrero('TransMilenio',254.5,410,63,14,1.15)
  for(const g of [...LETRAS,...'0123456789'])letrero(g,casillaGlifo(g),479,56)
  LETRAS.forEach((l,i)=>texto('#fff','bold 19px Arial',operadores[l],80+158*i,1008,152))
  c.save();c.letterSpacing='3px';texto('#fff','bold 19px Arial','Marcopolo',612,431,166);c.restore()
  rect('#fff',260,486,300,26) // texel neutro de los reflectores
  rect('#131a1e',0,486,252,26)
  texto('#ffb83c','bold 20px monospace','BOGOTÁ',126,500,220)
  if(c.beginPath&&c.createLinearGradient){
    // Rejilla del motor, broches y tornillos de la tapa.
    rect('#1b1d20',526,6,488,148)
    for(let i=0;i<13;i++){
      const y=11+i*11
      rect('#0b1013',530,y,480,9);rect('#525558',530,y,480,2)
      rect('#2e3335',530,y+2,480,3)
      for(let x=557;x<1000;x+=42)rect('#34373b',x,y+4,3,7)
    }
    for(const x of [532,998])for(const y of [10,141])rect('#bcc1bc',x,y,5,5)
    // Placa de servicio público: blanca, con filo y letras negras.
    rect('#ffffff',527,167,226,96);rect('#101214',531,171,218,88);rect('#ffffff',534,174,212,82)
    c.fillStyle='#101214';trazar(c,'TMX',592,226,43,10)
    c.beginPath();c.arc(640,205,3.4,0,7);c.fill()
    texto('#101214','bold 15px Arial','BOGOTÁ D.C.',640,244)
    // Emblema: la T de brazo alargado dentro de su marco.
    const forma=(...q)=>{c.beginPath();q.forEach((d,i)=>d.length>2?c.quadraticCurveTo(...d):i?c.lineTo(...d):c.moveTo(...d));c.closePath()}
    c.fillStyle=c.strokeStyle='#fff'
    const brazo=()=>forma([941.5,383],[985,381.5,1016,376],[1011,387],[975,387,941.5,385.5])
    // Un solo filo rodea el marco y el brazo, que se sale por los dos lados.
    c.lineWidth=2;c.strokeRect(949,373,68,66);brazo();c.lineWidth=9;c.stroke()
    c.globalCompositeOperation='destination-out';c.fillRect(950,374,66,64);brazo();c.lineWidth=5.4;c.stroke();c.fill()
    c.globalCompositeOperation='source-over';brazo();c.fill()
    c.save();c.translate(980.5,408);c.rotate(.23);c.beginPath();c.ellipse?.(0,0,4,18.5,0,0,7);c.fill();c.restore()
    texto('#fff','bold 10px "Arial Narrow",Arial','TRANSMILENIO',983,433.5,62)
    rect('#111516',765,167,249,96);rect('#ffc839',769,171,241,88)
    texto('#141719','900 28px Arial','PRECAUCIÓN',889,198,225)
    texto('#141719','900 27px Arial','GIRO AMPLIO',889,235,220)
    rect('#dc2632',528,274,310,36)
    texto('#fff','bold 23px Arial','SALIDA DE EMERGENCIA',683,294,298)
    // Piloto trasero de LED: columnas rojas continuas y direccional al medio.
    rect('#0c0d10',849,274,76,225)
    const tubo=(x,y,w,h,borde,centro)=>{
      const g=c.createLinearGradient(x,0,x+w,0)
      g.addColorStop(0,borde);g.addColorStop(.5,centro);g.addColorStop(1,borde);rect(g,x,y,w,h)
    }
    tubo(856,281,17,211,'#8d0a12','#ff3b34');tubo(900,281,17,211,'#8d0a12','#ff3b34')
    for(const [y,a,b] of [[281,'#6d070d','#e01c22'],[357,'#8a4204','#ff9a20'],[433,'#70757a','#d9dee2']])tubo(877,y,19,59,a,b)
    // Óptica delantera: fondo negro, dos proyectores y la luz diurna corrida
    // por el borde de abajo y el de afuera.
    rect('#090b0d',528,322,310,88)
    for(const [x,r] of [[640,27],[728,27]]){
      const v=c.createRadialGradient(x,360,1,x,360,r)
      for(const [t,color] of [[0,'#ffffff'],[.34,'#e9f3ff'],[.5,'#53626e'],[.72,'#1a2026'],[.86,'#8b98a2'],[1,'#0b0e11']])v.addColorStop(t,color)
      c.fillStyle=v;c.beginPath();c.arc(x,360,r,0,Math.PI*2);c.fill()
    }
    rect('#f4faff',540,394,288,9);rect('#f4faff',818,330,10,70)
    rect('#a8641a',776,336,30,7)
    rect('#165198',940,282,76,76)
    c.fillStyle='#fff';c.font='bold 61px Arial';c.fillText('♿︎',978,323,66)
  }
  const mapa=new T.CanvasTexture(lienzo)
  mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4
  return mapa
}
