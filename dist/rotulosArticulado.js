import {telefono} from './telefono.js'
// Atlas común. Las coordenadas están en medios píxeles para que los bordes
// de rotulación y las luces se filtren bien a distancia.
import {recorridosTM} from './recorridosTM.js'
export const destinos=['Autonorte','Caracas','NQS','Suba','Calle 80','TransMilenio']
const ALTO=1024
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
export const marca=region(2,344,507,412)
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
    rect('#10181a',0,i*56,512,56)
    texto('#ffb733','bold 49px monospace',destino.toUpperCase(),256,i*56+30,470)
    for(let j=0;j<56;j+=4)rect('#251e1580',0,i*56+j,512,1)
    for(let j=0;j<512;j+=4)rect('#251e1580',j,i*56,1,56)
  })
  servicios.forEach((s,i)=>{
    const [x,y]=casilla(i),k=s.indexOf(' ')
    rect('#10181a',x,y,340,28)
    texto('#ffb733','bold 25px monospace',s.slice(0,k),x+38,y+15,64)
    texto('#ffb733','bold 23px monospace',s.slice(k+1).toUpperCase(),x+206,y+15,256)
    for(let j=0;j<28;j+=2)rect('#251e1560',x,y+j,340,.5)
  })
  rect('#fff',480,996,64,28)
  texto('#fff','italic 900 60px Arial','TransMilenio',293,381,408)
  for(let i=0;i<10;i++)texto('#fff','bold 58px Arial',String(i),31+i*50,450)
  rect('#fff',260,486,300,26) // texel neutro de los reflectores
  rect('#131a1e',0,486,252,26)
  texto('#ffb83c','bold 20px monospace','BOGOTÁ',126,500,220)
  if(c.beginPath&&c.createLinearGradient){
    for(let i=0;i<3;i++){
      c.save();c.translate(7+6*i,363+15*i);c.fillStyle='#fff'
      c.beginPath();c.moveTo(0,0);c.bezierCurveTo(20,-10,48,-13,75,-9)
      c.bezierCurveTo(44,-7,31,-4,17,9);c.closePath();c.fill();c.restore()
    }
    // Rejilla del motor, broches y tornillos de la tapa.
    rect('#1b1d20',526,6,488,148)
    for(let i=0;i<13;i++){
      const y=11+i*11
      rect('#0b1013',530,y,480,9);rect('#525558',530,y,480,2)
      rect('#2e3335',530,y+2,480,3)
      for(let x=557;x<1000;x+=42)rect('#34373b',x,y+4,3,7)
    }
    for(const x of [532,998])for(const y of [10,141])rect('#bcc1bc',x,y,5,5)
    rect('#16191b',527,167,226,96);rect('#ebe9de',531,171,218,88)
    rect('#252525',536,176,208,78);rect('#edece1',539,179,202,72)
    texto('#171a1c','900 46px Arial','TMX',589,208,93)
    texto('#171a1c','bold 13px Arial','BOGOTÁ D.C.',640,241)
    rect('#111516',765,167,249,96);rect('#ffc839',769,171,241,88)
    texto('#141719','900 28px Arial','PRECAUCIÓN',889,198,225)
    texto('#141719','900 27px Arial','GIRO AMPLIO',889,235,220)
    rect('#dc2632',528,274,310,36)
    texto('#fff','bold 23px Arial','SALIDA DE EMERGENCIA',683,294,298)
    // Piloto combinado con diodos y separadores cromados.
    rect('#202127',849,274,76,225)
    for(let i=0;i<3;i++){
      const y=280+72*i
      rect(['#a6111c','#b64b11','#8e1014'][i],855,y,64,65)
      for(let x=861;x<918;x+=9)for(let v=y+5;v<y+63;v+=9){
        rect(i===1?'#ffb331':'#fa3941',x,v,6,6)
        rect(i===1?'#fffabf':'#ffb99c',x+1,v,3,3)
      }
      rect('#ffffff6a',855,y,64,4)
    }
    // Ópticas, con un reflector por faro.
    const g=c.createLinearGradient(0,322,0,410)
    for(const [t,color] of [[0,'#202930'],[.3,'#bbc6cd'],[.46,'#fff'],[.65,'#c4cfcc'],[1,'#495661']])g.addColorStop(t,color)
    rect('#15191e',528,322,310,88);rect(g,533,327,300,78)
    for(const x of [584,683,782]){
      const v=c.createRadialGradient(x,364,1,x,364,38)
      for(const [t,color] of [[0,'#ffffef'],[.38,'#fbf7da'],[.56,'#94a2a8'],[.78,'#f2f4f3'],[1,'#25343e']])v.addColorStop(t,color)
      c.fillStyle=v;c.beginPath();c.arc(x,366,37,0,Math.PI*2);c.fill()
    }
    rect('#165198',940,282,76,76)
    c.fillStyle='#fff';c.font='bold 61px Arial';c.fillText('♿︎',978,323,66)
  }
  const mapa=new T.CanvasTexture(lienzo)
  mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4
  return mapa
}
