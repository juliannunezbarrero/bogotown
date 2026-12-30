// Instrumentos de vuelo dibujados en un lienzo: horizonte, cintas de velocidad
// y altitud, rumbo, variómetro, potencia y posición de los mandos.
import {tr} from './idioma.js'
const {PI,abs,round,floor,max,min}=Math
const ROTULOS={perdida:tr('PÉRDIDA'),nudos:tr('NUDOS'),pies:tr('PIES'),potencia:tr('POT'),mando:tr('MANDO'),freno:tr('FRENO'),
 oeste:tr('O')}
const AN=520,AL=196
export function tableroVuelo(hud){
 // Evitar que la invitación a iniciar misiones tape el horizonte y los
 // instrumentos en ventanas estrechas. Conservar los objetivos en curso.
 const estilo=document.createElement('style')
 estilo.textContent=`
  #hud:has(#panelVuelo:not([hidden])) #mision:not(.activa){display:none}
  #hud:has(#panelVuelo:not([hidden])) #place{max-width:calc(27vw - var(--mx) - 8px)}
  #hud:has(#panelVuelo:not([hidden])) #place :is(.micro,#road,#cota){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  @media(max-width:1100px){#hud:has(#panelVuelo:not([hidden])) #place .micro{display:none}}
  @media(pointer:coarse){#hud:has(#panelVuelo:not([hidden])) :is(#speed,#trabajo,#plata,#abrirSala){display:none!important}#tableroAvioneta{font-size:14px!important}}
  @media(pointer:coarse) and (max-width:610px){#panelVuelo{left:auto!important;right:var(--mx);top:calc(var(--top) + 50px)!important;transform:none!important;width:calc(100vw - 2*var(--mx) - 124px)!important}
   #hud:has(#panelVuelo:not([hidden])) #place{max-width:50vw}}
 `
 document.head.appendChild(estilo)
 const caja=document.createElement('div')
 caja.id='panelVuelo'
 caja.style.cssText='left:50%;top:12px;transform:translateX(-50%);width:min(520px,46vw);pointer-events:none'
 const c=document.createElement('canvas'),esc=min(2,window.devicePixelRatio||1)
 c.width=AN*esc;c.height=AL*esc;c.style.cssText='display:block;width:100%'
 const aviso=document.createElement('pre')
 aviso.id='tableroAvioneta'
 aviso.style.cssText='margin:6px auto 0;width:max-content;max-width:100%;padding:6px 13px;border-radius:12px;background:#0d1a1fcc;color:#ffe08a;font:600 13px/1.4 system-ui,sans-serif;white-space:pre-wrap;text-align:center'
 caja.append(c,aviso);hud.append(caja)
 const g=c.getContext('2d')
 const texto=(t,x,y,tam=12,color='#eef4f2',al='center')=>{g.font='600 '+tam+'px ui-monospace,Menlo,monospace';g.textAlign=al;g.textBaseline='middle';g.fillStyle=color;g.fillText(t,x,y)}
 const marco=(x,y,w,h,r=8)=>{g.beginPath();g.roundRect(x,y,w,h,r)}
 // Cinta vertical con el valor en una ventana central.
 function cinta(x,w,valor,px,cada,izquierda,rotulo){
  g.save();marco(x,14,w,146);g.fillStyle='#0b1418d9';g.fill();g.clip()
  const y=87
  g.strokeStyle='#dfe9e6';g.lineWidth=1.4
  for(let k=floor((valor-80/px)/cada);k<=(valor+80/px)/cada;k++){
   const v=k*cada,Y=y+(valor-v)*px,grande=k%2===0
   if(v<0)continue
   g.beginPath();g.moveTo(izquierda?x+w:x,Y);g.lineTo(izquierda?x+w-(grande?9:5):x+(grande?9:5),Y);g.stroke()
   if(grande)texto(String(v),izquierda?x+w-13:x+13,Y,11,'#c8d6d2',izquierda?'right':'left')
  }
  g.restore()
  marco(x-3,y-13,w+6,26,6);g.fillStyle='#05090b';g.fill();g.strokeStyle='#ffd45e';g.lineWidth=1.5;g.stroke()
  texto(String(round(valor)),x+w/2,y+1,16,'#fff')
  texto(rotulo,x+w/2,6,10,'#cfe0db')
 }
 function pintar(d){
  g.setTransform(esc,0,0,esc,0,0);g.clearRect(0,0,AN,AL)
  marco(0,0,AN,AL,16);g.fillStyle='#101c21c4';g.fill()
  // Horizonte.
  const X=150,W=220,cx=X+W/2,cy=87,P=3.1
  g.save();marco(X,14,W,146,10);g.clip()
  g.translate(cx,cy);g.rotate(-d.alabeo)
  const y=d.cabeceo*180/PI*P
  let f=g.createLinearGradient(0,y-150,0,y);f.addColorStop(0,'#1f5fae');f.addColorStop(1,'#6db4ea');g.fillStyle=f;g.fillRect(-260,y-500,520,500)
  f=g.createLinearGradient(0,y,0,y+130);f.addColorStop(0,'#8d6033');f.addColorStop(1,'#4b3019');g.fillStyle=f;g.fillRect(-260,y,520,500)
  g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(-260,y);g.lineTo(260,y);g.stroke()
  g.lineWidth=1.3
  for(let a=-40;a<=40;a+=5)if(a){
   const Y=y-a*P,l=a%10?14:30
   if(abs(Y)>60)continue
   g.beginPath();g.moveTo(-l,Y);g.lineTo(l,Y);g.stroke()
   if(a%10===0){texto(String(abs(a)),-l-11,Y,10,'#fff');texto(String(abs(a)),l+11,Y,10,'#fff')}
  }
  // Escala de alabeo: gira con el horizonte.
  for(const a of [-60,-45,-30,-20,-10,0,10,20,30,45,60]){const r=a*PI/180;g.save();g.rotate(r);g.beginPath();g.moveTo(0,-66);g.lineTo(0,a%30?-61:-57);g.stroke();g.restore()}
  g.restore()
  g.fillStyle='#ffd45e';g.beginPath();g.moveTo(cx,cy-57);g.lineTo(cx-6,cy-47);g.lineTo(cx+6,cy-47);g.fill()
  g.strokeStyle='#101010';g.lineWidth=6;const ave=()=>{g.beginPath();g.moveTo(cx-48,cy);g.lineTo(cx-18,cy);g.lineTo(cx-10,cy+8);g.moveTo(cx+48,cy);g.lineTo(cx+18,cy);g.lineTo(cx+10,cy+8);g.moveTo(cx-2,cy);g.lineTo(cx+2,cy);g.stroke()}
  ave();g.strokeStyle='#ffd45e';g.lineWidth=3;ave()
  if(d.perdida){marco(cx-52,cy+30,104,24,6);g.fillStyle='#d3202c';g.fill();texto(ROTULOS.perdida,cx,cy+43,15,'#fff')}
  cinta(78,58,d.vel,1.5,10,true,ROTULOS.nudos)
  cinta(384,66,d.alt,.28,50,false,ROTULOS.pies)
  // Variómetro.
  marco(462,14,44,146);g.fillStyle='#0b1418d9';g.fill()
  g.strokeStyle='#8fa5a0';g.lineWidth=1.2
  for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(462,87+k*31);g.lineTo(470,87+k*31);g.stroke()}
  const vy=87-max(-2,min(2,d.vario/500))*31
  g.strokeStyle='#5fe39a';g.lineWidth=3;g.beginPath();g.moveTo(504,87);g.lineTo(468,vy);g.stroke()
  texto('V/S',484,6,10,'#cfe0db');texto(String(round(d.vario/10)*10),484,150,10,'#fff')
  // Potencia y mandos.
  marco(14,14,20,146,6);g.fillStyle='#0b1418d9';g.fill()
  const h=142*d.gas;g.fillStyle=d.gas>.9?'#ffb42e':'#5fe39a';marco(16,158-h,16,max(1,h),4);g.fill()
  texto(ROTULOS.potencia,24,6,10,'#cfe0db');texto(round(d.gas*100)+'%',24,172,11,'#fff')
  const m=d.mandos;marco(41,64,30,30,5);g.fillStyle='#0b1418d9';g.fill();g.strokeStyle='#ffffff40';g.lineWidth=1;g.beginPath();g.moveTo(56,66);g.lineTo(56,92);g.moveTo(43,79);g.lineTo(69,79);g.stroke()
  g.fillStyle='#ffd45e';g.beginPath();g.arc(56+m.alabeo*10,79+m.cabeceo*10,4,0,7);g.fill()
  marco(41,100,30,9,4);g.fillStyle='#0b1418d9';g.fill();g.fillStyle='#ffd45e';g.fillRect(54+m.timon*11,101,4,7)
  texto(ROTULOS.mando,56,56,8,'#cfe0db');if(m.freno)texto(ROTULOS.freno,56,120,9,'#ff7b6b')
  // Rumbo.
  g.save();marco(X,166,W,24,7);g.fillStyle='#0b1418d9';g.fill();g.clip()
  for(let k=floor((d.rumbo-45)/10);k<=(d.rumbo+45)/10;k++){
   const v=((k*10)%360+360)%360,x=cx+(k*10-d.rumbo)*2.7
   if(k%3===0)texto({0:'N',90:'E',180:'S',270:ROTULOS.oeste}[v]??String(v/10).padStart(2,'0'),x,178,12,v%90?'#c8d6d2':'#ffd45e')
   else{g.strokeStyle='#8fa5a0';g.beginPath();g.moveTo(x,166);g.lineTo(x,172);g.stroke()}
  }
  g.restore();g.fillStyle='#ffd45e';g.beginPath();g.moveTo(cx,170);g.lineTo(cx-5,163);g.lineTo(cx+5,163);g.fill()
  texto(String(round(d.rumbo)%360).padStart(3,'0')+'°',104,178,13,'#fff')
  texto(tr('SUELO {n} m',{n:round(d.suelo)}),444,178,12,'#fff')
 }
 return {caja,aviso,pintar}
}
