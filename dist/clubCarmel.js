// Club El Carmel sobre la Avenida Calle 153, al occidente de la Autopista Norte: malla alta para bolas,
// andén ancho de tablilla, canchas de tenis y baloncesto junto al andén, y separador en pasto.
// La malla con enredadera del lindero va en source/predios/cerramientos/carmel.json.
// Lindero y canchas: OpenStreetMap (ODbL), contrastados con la ortofoto distrital 2025 (CC BY 4.0).
import {tools,cancha} from './parquesSalitre.js'
const {hypot,min,max,floor,round,sin,abs,PI}=Math
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const centro=r=>[0,1].map(k=>r.reduce((s,p)=>s+p[k],0)/r.length)
const dentro=(x,z,r,g=0)=>r.every((a,i)=>{const b=r[(i+1)%r.length],l=dist(a,b);return ((b[0]-a[0])*(z-a[1])-(b[1]-a[1])*(x-a[0]))/l*giro(r)>-g})
const giro=r=>r.reduce((s,[x,z],i)=>{const [u,v]=r[(i+1)%r.length];return s+x*v-u*z},0)>0?1:-1
export const celdasCarmel=['-13_-23','-12_-23','-12_-24','-11_-23','-11_-24']

// --- Trazos ------------------------------------------------------------------------------------
// Sardinel norte de la 153 y lindero del club, de occidente a oriente.
const sardinel=[[-3291.1,-6015],[-3260.5,-6022.1],[-3207.4,-6033],[-3200,-6034.8],[-3034.3,-6074.6],[-2944,-6098.45],[-2884.3,-6114.3]]
const lindero=[[-3269.6,-6025.8],[-3200,-6041.44],[-3032,-6079.2],[-3010,-6084.13],[-2990,-6089.19],[-2968,-6095],[-2948,-6100.28],[-2930,-6107.2],[-2910,-6115.14],[-2892,-6119.4],[-2884.3,-6123.3]]
// La malla alta cubre el campo de golf: del canal a la primera cancha de tenis, metro y medio adentro del cerco.
const malla={a:[-3268,-6028],b:[-3036.5,-6080],alto:15,paso:14}
const canchas=[
 ['arcilla',[[-3028.8,-6081.6],[-3037.9,-6118.9],[-3019.6,-6123.3],[-3010.5,-6086]]],
 ['arcilla',[[-3009.8,-6086.4],[-3018.8,-6123.8],[-3000.5,-6128.2],[-2991.5,-6090.8]]],
 ['basketball',[[-2983.5,-6092.6],[-2990.1,-6121.3],[-2974,-6125],[-2967.4,-6096.6]]]
]
// La segunda cancha de baloncesto queda bajo una carpa blanca de dos cuerpos.
const carpa=[[-2964.6,-6097.6],[-2971.3,-6125.6],[-2955.3,-6129.3],[-2948.7,-6101.6]]
const patios=[...canchas.map(c=>c[1]),carpa]
// Separador de la 153: eje y medio ancho.
const eje=[[-3325,-5993.7,2.4],[-3258,-6009.5,2.4],[-3205,-6021.3,1.55],[-3044.4,-6059.85,1.55],[-3027.3,-6064,1.6],[-2970.2,-6078.5,2.2],[-2886.5,-6100.6,2.2],[-2823,-6117.9,2.5]]
const enLinea=(l,x)=>{for(let i=1;i<l.length;i++)if(x<=l[i][0]&&x>=l[i-1][0]){const t=(x-l[i-1][0])/(l[i][0]-l[i-1][0]);return l[i].map((v,k)=>l[i-1][k]+(v-l[i-1][k])*t)}}
// Lo pregunta ciudad.js por cada losa del borde: medio ancho del separador en ese punto, o 0.
export function separadorVerde(x,z){
 const q=enLinea(eje,x)
 // Los 8 cm de más montan una mitad sobre la otra: si no, asomaba el piso base por el medio.
 return q&&abs(z-q[1])*.97<q[2]?min(2.57,q[2]+.08):0
}

// --- Datos de la celda -------------------------------------------------------------------------
// El mapa traía las cuatro canchas del andén como losas de asfalto; aquí se dibujan las reales.
export function arboladoOnce(id,d){
 if(!celdasCarmel.includes(id))return
 d[2]=d[2].filter(([t,r])=>t!==4||!patios.some(q=>dentro(...centro(r),q)))
 d[3]=d[3].filter(([x,z])=>!patios.some(q=>dentro(x,z,q,1.2)))
}
const postes=(()=>{
 const n=round(dist(malla.a,malla.b)/malla.paso)
 return Array.from({length:n+1},(_,i)=>mix(malla.a,malla.b,i/n))
})()
const apoyosCarpa=[0,.5,1].flatMap(t=>[mix(carpa[0],carpa[1],t),mix(carpa[3],carpa[2],t)])
export function murosInstitucionales(id,rect){
 for(const p of postes)if(celdaDe(p)===id)rect(...p,.34,.34,0)
 for(const p of apoyosCarpa)if(celdaDe(p)===id)rect(...p,.3,.3,0)
}

// --- Dibujo ------------------------------------------------------------------------------------
const VERDE='#2f6a48',CABLE='#3b4a42',LONA='#eceeec'
function* mallaAlta(k){
 const h=malla.alto,niveles=k.n===2?[.14,.3,.46,.62,.8,1]:k.n?[.46,1]:[1]
 for(const [i,p] of postes.entries()){
  if(celdaDe(p)!==k.id)continue
  const y=k.altura(...p),q=postes[i+1]
  k.segment(p,y-.3,p,y+h*.6,.13,VERDE);k.segment(p,y+h*.6,p,y+h+.2,.085,VERDE)
  if(!q)continue
  const Y=k.altura(...q),m=mix(p,q,.5)
  // El cable cuelga un poco entre postes.
  for(const t of niveles){
   if(k.n===2){const c=(y+Y)/2+h*t-.16;k.segment(p,y+h*t,m,c,.013,CABLE);k.segment(m,c,q,Y+h*t,.013,CABLE)}
   else k.segment(p,y+h*t,q,Y+h*t,.016,CABLE)
  }
  if(i%3===2)yield
 }
 yield
}
// Del borde del andén común al cerco: paños de tablilla cortados por franjas claras.
const bandas=(()=>{
 const r=[];let x=-3268.5
 for(let i=0;x<-2885;i++){const X=min(-2884.5,x+(i%2?1.6:6.4));r.push([x,X,i%2===1]);x=X}
 return r
})()
function* anden(k){
 const borde=x=>[x,enLinea(sardinel,x)[1]-2.5*1.03],cerco=x=>[x,enLinea(lindero,x)[1]+.14]
 let n=0
 for(const [x,X,clara] of bandas){
  const q=[borde(x),borde(X),cerco(X),cerco(x)]
  if(celdaDe(centro(q))!==k.id||q[0][1]-q[3][1]<.25&&q[1][1]-q[2][1]<.25)continue
  const cara=(r,m,c,rep)=>k.b.face(m,r.map(p=>k.pos(p,.245+k.cota(p))),c,r.flatMap(([a,b])=>[a/rep,b/rep]))
  // Junto al cerco corre una franja clara; el resto del paño es de tablilla.
  const a=mix(q[3],q[0],min(.5,.9/max(.3,q[0][1]-q[3][1]))),b=mix(q[2],q[1],min(.5,.9/max(.3,q[1][1]-q[2][1])))
  if(clara)cara(q,'paving',0xb9c0c4,2.4)
  else{
   cara([q[0],q[1],b,a],k.n===2?'pavers':'paving',k.n===2?0xc99c8a:0xdc8a76,2.08)
   cara([a,b,q[2],q[3]],'paving',0xb9c0c4,2.4)
  }
  if(++n%12===0)yield
 }
 yield
}
function* techoCarpa(k){
 const [a,b,c,d]=carpa,y=max(...carpa.map(p=>k.altura(...p))),N=k.n===2?10:k.n?6:4,H=5,F=2.6
 for(const p of apoyosCarpa)k.segment(p,k.altura(...p)-.2,p,y+H,.09,'#c9cdcc')
 const P=(u,v)=>{const p=mix(mix(a,b,u),mix(d,c,u),v);return k.absolute(p,y+H+F*sin(PI*v))}
 for(const [u,U] of [[0,.495],[.505,1]]){
  for(let i=0;i<N;i++){
   const f=[P(u,i/N),P(U,i/N),P(U,(i+1)/N),P(u,(i+1)/N)]
   k.b.face('solid',f,LONA);k.b.face('solid',f.slice().reverse(),'#d3d7d6')
  }
  // Tímpanos de lona en las dos puntas de cada cuerpo.
  for(const s of [u,U])for(let i=1;i<N-1;i++){
   const f=[P(s,0),P(s,i/N),P(s,(i+1)/N)]
   k.b.face('solid',f,LONA);k.b.face('solid',f.slice().reverse(),LONA)
  }
  yield
 }
}
// Baloncesto en azul y arcilla más quemada, como en la ortofoto.
const tintes={'#a06e55':'#28598f','#b0694c':'#8a4630'}
const pintado=k=>({...k,ground:(p,h,c,...r)=>k.ground(p,h,tintes[c]??c,...r)})
export function* dibujar(b,t,n,_d,altura,T){
 if(!celdasCarmel.includes(t.id))return
 const k=tools(b,altura,T,n);k.id=t.id
 yield* anden(k)
 yield* mallaAlta(k)
 for(const [tipo,r] of canchas){
  if(celdaDe(centro(r))!==t.id)continue
  yield* cancha(pintado(k),r,tipo)
 }
 if(celdaDe(centro(carpa))===t.id){
  yield* cancha(pintado(k),carpa,'basketball')
  yield* techoCarpa(k)
 }
}
