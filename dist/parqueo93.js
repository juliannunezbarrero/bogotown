import {DoubleSide} from './three.module.min.js'
import {grafica} from './frentes.js'
import {cupo} from './cupos.js'

// Borde sur de la 93 en el sector 1_0. Los primeros 2,57 m de andén
// pertenecen a ciudad.js. El acceso sigue la normal del vado.
const ang=Math.atan2(3.2,60.7),u=Math.cos(ang),v=Math.sin(ang)
const xVado=168.45,zVado=6.6+(xVado-128)*3.2/60.7
export const vadoParqueo93=[xVado,zVado,u,v,2.19]

// Los cinco cajones entre las líneas del patio, de frente al muro del fondo.
export const parqueaderos=[{id:'parque93.patio',suelo:.31,cupos:[-3.685,-1.155,1.375,3.905,6.435].map((s,i)=>
 cupo(xVado+s*u-14.85*v,zVado+s*v+14.85*u,Math.atan2(-v,-u),{ocupado:i!==1&&i!==4}))}]

export function parqueo93({b,pad,circle,sign}){
 const P=(s,y,d)=>[xVado+s*u-d*v,y,zVado+s*v+d*u]
 const caja=(m,c,s,y,d,w,h,p)=>b.box(m,c,...P(s,y,d),w,h,p,ang)
 const piso=(m,c,s,d,w,p,y,rep)=>{
  const [x,,z]=P(s,y,d)
  pad(m,c,x,z,w,p,y,rep,ang)
 }
 const frente=(m,c,s,y,d,w,h)=>b.face(m,[
  P(s,y,d),P(s,y+h,d),P(s+w,y+h,d),P(s+w,y,d)
 ],c,[0,0,0,1,1,1,1,0])
 const aviso=(t,bg,fg,s,y,d,w,h,size)=>sign(t,bg,fg,...P(s,y,d),w,h,ang+Math.PI,'bold',size)
 const muro=(x,z,X,Z,r)=>{
  const n=Math.ceil(Math.hypot(X-x,Z-z)/(1.7*r))
  for(let j=0;j<=n;j++){
   const [a,,d]=P(x+(X-x)*j/n,0,z+(Z-z)*j/n)
   circle(a,d,r)
  }
 }
 const gris=0x292d2f,metal=0x1d2224,blanco=0xe6e4df
 const oeste=-5.95,este=9.65,local=17.3,porton=5.66,fondo=17.65

 // Pavimento a partir del respaldo del andén y juntas de acceso.
 piso('paving',0xc1c6c9,(oeste+local)/2,3.93,local-oeste,2.74,.291,3.05)
 piso('old',0xa6a6a1,(oeste+este)/2,11.45,este-oeste,12.38,.302,4.1)
 piso('paving',0xb6b5b0,(este+local)/2,6.19,local-este,1.83,.315,2.4)
 for(const d of [3.52,4.55]){
  piso('solid',0x8a8b86,0,d,4.43,.028,.299,1)
 }
 piso('solid',0x3a3e3d,0,porton,4.54,.092,.311,1)
 for(let s=-2.14;s<2.14;s+=.148){
  piso('solid',0x6f716e,s,porton,.055,.075,.314,1)
 }

 // Cerramiento superior. El plano es traslúcido y los dos soportes
 // se leen ante el acristalamiento y bajo la cenefa continua.
 const centro=(oeste+este)/2,ancho=este-oeste,dPantalla=porton+.21
 const pantalla=aviso(' ','#dddeda','#dddeda',centro,4.64,dPantalla,ancho,2.78,.55)
 if(pantalla?.material){
  const material=pantalla.material.clone()
  material.name='vidrio esmerilado'
  material.map=null
  material.emissiveMap=null
  material.color.setHex(0xcdd2d3)
  material.emissive.setHex(0x363a3b)
  material.transparent=true
  material.opacity=.82
  material.depthWrite=false
  material.side=DoubleSide
  pantalla.material=material
 }
 caja('solid',0xe0e0da,centro,6.105,dPantalla,ancho+.20,.215,.24)
 caja('solid',0x969b98,centro,5.965,dPantalla-.115,ancho+.03,.055,.058)
 caja('solid',gris,centro,3.253,dPantalla-.02,ancho+.12,.095,.193)
 for(let j=1;j<7;j++){
  frente('solid',0xa3a9aa,oeste+ancho*j/7-.0125,3.2575,dPantalla-.042,.025,2.755)
 }
 for(const s of [oeste+.10,este-.09]){
  caja('solid',metal,s,3.176,dPantalla-.11,.173,5.73,.248)
  const [x,,z]=P(s,0,dPantalla-.11)
  circle(x,z,.16)
 }

 // Las hojas del portón quedan recogidas a ambos lados del paso.
 for(const [a,c] of [[oeste+.16,-2.2],[2.2,este-.14]]){
  for(const y of [.438,1.25,2.36])caja('solid',metal,(a+c)/2,y,porton,c-a,.055,.095)
  const n=Math.ceil((c-a)/.19)
  for(let j=0;j<=n;j++){
   const s=a+(c-a)*j/n
   const w=j===0||j===n?.078:.027
   frente('solid',metal,s-w/2,.43,porton-.022,w,1.94)
   b.face('solid',[P(s+w/2,.43,porton-.022),P(s+w/2,2.37,porton-.022),
    P(s+w/2,2.37,porton+.032),P(s+w/2,.43,porton+.032)],gris)
  }
  muro(a,porton,c,porton,.203)
 }
 const dTope=porton+1.47
 caja('solid',gris,3.83,.407,dTope,2.14,.198,.21)
 for(let j=0;j<6;j++){
  const s=2.85+j*.34
  b.face('solid',[P(s,.309,dTope-.107),P(s+.12,.505,dTope-.107),
   P(s+.27,.505,dTope-.107),P(s+.15,.309,dTope-.107)],0xe4be49)
 }
 muro(2.79,dTope,4.86,dTope,.13)

 // Muretes y pintura de puestos. La circulación continúa hacia el patio.
 caja('cement',0xa8a6a0,(oeste+este)/2,1.47,fondo,ancho,2.49,.24)
 muro(oeste,fondo,este,fondo,.20)
 for(const s of [oeste+.10,este-.10]){
  caja('cement',0xb1ada4,s,1.08,12.28,.20,1.56,10.67)
  muro(s,6.945,s,17.615,.18)
 }
 for(const s of [-4.95,-2.42,.11,2.64,5.17,7.7]){
  piso('paint',0xd3d0bb,s,14.96,.065,4.9,.308,1)
 }
 caja('solid',gris,4.72,1.41,10.95,.071,2.20,.09)
 const [x,,z]=P(4.72,0,10.95)
 circle(x,z,.11)
 aviso('P  PARQUEADERO','#245a40','#f2f3e3',4.72,2.12,10.88,1.76,.46,.41)

 // Volumen bajo de esquina, con la vitrina y el paño multimarca a la calle.
 const fachada=7.21,finLocal=13.88,medio=(este+local)/2
 caja('cement',blanco,medio,3.41,(fachada+finLocal)/2,local-este,.27,finLocal-fachada)
 caja('cement',blanco,este+.10,1.78,(fachada+finLocal)/2,.20,2.99,finLocal-fachada)
 caja('cement',blanco,local-.10,1.78,(fachada+finLocal)/2,.20,2.99,finLocal-fachada)
 caja('cement',0xd1d0ca,medio,1.78,finLocal-.13,local-este,2.99,.26)
 caja('cement',blanco,medio,.565,fachada,local-este,.48,.25)
 caja('cement',blanco,medio,2.83,fachada,local-este,.91,.25)
 for(const s of [este+.34,local-.33])caja('cement',blanco,s,1.7,fachada,.66,1.97,.27)
 frente('glass',0x525659,este+.67,.752,fachada+.044,local-este-1.32,1.72)
 for(const s of [este+.67,11.95,13.22,14.41,15.45,local-.65]){
  caja('solid',gris,s,1.60,fachada+.02,.055,1.78,.072)
 }
 caja('solid',gris,medio,2.35,fachada+.01,local-este-1.22,.045,.07)
 caja('solid',0xece9df,medio,3.24,fachada-.19,local-este+.05,.153,.53)
 caja('solid',0x202222,medio,2.823,fachada-.151,local-este-.53,.76,.08)
 grafica(aviso('Café · Deli · Postres','#242526','#ece8dd',medio,2.823,fachada-.195,local-este-.60,.711,.48),
  '#242526',(g,w,t)=>{
   t('café',w*.18,47,47,'#eae8df',w*.26,'italic','Georgia')
   t('DELI',w*.41,46,39,'#e8a269',w*.16)
   t('postres',w*.62,50,38,'#eee8da',w*.22,'italic','Georgia')
   t('COCINA',w*.85,47,31,'#e0d4be',w*.19)
   for(const s of [.295,.515,.737]){
    g.fillStyle='#656365'
    g.fillRect(w*s,21,1.6,55)
   }
  })
 muro(este,fachada,local,fachada,.185)
 muro(local-.10,fachada,local-.10,finLocal,.19)
 muro(este,finLocal,local,finLocal,.19)
}
