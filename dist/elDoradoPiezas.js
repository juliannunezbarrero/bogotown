// Colores, medidas y carteles que comparten los módulos del interior de la T1.
import {fachada} from './elDoradoPlano.js'
const {PI,cos,sin,hypot}=Math
export const blanco=0xe6e4dd,crema=0xd8d3c6,acero=0xb4b9ba,oscuro=0x33373a,carbon=0x1d2023,porcelana=0xc3beb2,lamas=0x474b4d,oro=0xb98a35
export const marcas={
 'avianca':0xd4132c,'LATAM':0x2a1f8f,'wingo':0x5e2a96,'JetSMART':0x1b4f9c,'SATENA':0x174a9c,'Copa Airlines':0x0c3f7d,'IBERIA':0xc8102e,
 'AIR FRANCE':0x142a63,'Lufthansa':0x0b1f4d,'TURKISH AIRLINES':0xc8102e
}
export const cinta={'avianca':0xc81a30,'LATAM':0x3a2fa6,'wingo':0x6b35a8,'JetSMART':0x1b4f9c}
export const mirar={n:-PI/2,s:PI/2,e:0,o:PI}

// Cartel plano con centro (u,y,v) que mira hacia a. dos: también por detrás.
export function cartel(o,u,y,v,a,w,h,uv,dos=true,brillo=0xffffff,saliente=0){
 const n=[cos(a),0,sin(a)],r=[n[2],-n[0]],U=u+n[0]*saliente,V=v+n[2]*saliente
 const p=(s,t)=>[U+r[0]*s,y+t,V+r[1]*s],q=[p(-w/2,-h/2),p(w/2,-h/2),p(w/2,h/2),p(-w/2,h/2)]
 o.cara('rotulo',q,n,brillo,{luz:[1,1,1,1],uv:[uv[0],uv[1],uv[2],uv[1],uv[2],uv[3],uv[0],uv[3]]})
 if(dos){
  const e=n.map(k=>-k*.05),f=q.map(k=>[k[0]+e[0],k[1],k[2]+e[2]])
  o.cara('rotulo',f,[-n[0],0,-n[2]],brillo,{luz:[1,1,1,1],uv:[uv[2],uv[1],uv[0],uv[1],uv[0],uv[3],uv[2],uv[3]]})
 }
}
export const sentidoFachada=i=>{const a=fachada[i-1],b=fachada[i],l=hypot(b[0]-a[0],b[1]-a[1]);return {a,b,l,nu:-(b[1]-a[1])/l,nv:(b[0]-a[0])/l}}
export const vidrioClaro={alfa:.07},niebla={alfa:.62}
// Óvalos de las bandas de equipaje: [u0,u1,v].
export const bandasEquipaje=[
 ...[[59,82],[97,131],[145,179]].flatMap(([a,b])=>[[a,b,-71.5],[a,b,-54.5]]),
 ...[-42,-24,-6,11.5,29.5,48,66.5].map(v=>[-43,-25,v])
]
