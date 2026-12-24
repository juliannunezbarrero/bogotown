// Recorrido 6. Planta catastral existente, accesos y parqueaderos sobre ejes OSM.
import {cupo} from './cupos.js'
import {frase,palabra} from './almacenesMarcas.js'
const centroComercial=1547792883, torreEstacionamiento=1516933458
const comercios={
 '-1_-11':[[728672221,'STUDIO F'],[310755768,'COMERCIO'],[2034572699,'TECNOLOGIA'],[564717844,'COMERCIO']],
 '-1_-10':[[1850467103,'COMERCIO'],[1707724268,'EPICENTRO'],[1775601636,'CAFE']],
 '0_-11':[[1472735019,'GALERIA']],
}
const residencias={
 '-1_-12':[622189834,1147096068,100540416,1240948753],
 '0_-11':[409978540,893314665,48053877],
 '0_-10':[495592761,1467899135,55371113,468893238,2048422413,822485953,1266355057,1139162783],
 '1_-11':[1289852733],
}
const sustituciones={
 '-1_-11':new Set([centroComercial,...comercios['-1_-11'].map(p=>p[0])]),
 '0_-11':new Set([torreEstacionamiento,...residencias['0_-11'],...comercios['0_-11'].map(p=>p[0])]),
 '-1_-10':new Set(comercios['-1_-10'].map(p=>p[0])),
 '-1_-12':new Set(residencias['-1_-12']),
 '0_-10':new Set(residencias['0_-10']),
 '1_-11':new Set(residencias['1_-11']),
}
export const celdasUnicentro=['-1_-12','0_-12','-1_-11','0_-11','1_-11','-1_-10','0_-10','0_-9','1_-10','2_-10','3_-11','4_-11','5_-11']
export function sustituye(id,sector){return sustituciones[sector]?.has(id)??false}

const {abs,atan2,ceil,cos,floor,hypot,max,min,PI,sin}=Math
const gris=0x929a99, aluminio=0x8a9091, metal=0x343b3a, sombra=0x303438
const vidrio=0x485c60, marfil=0xe6e4da, blanco=0xf1eee3, rojo=0xa53029
const ladrillos=[0xb98161,0xbf8e6d,0xab7257,0xc28f72,0xb28470]
const junta=0xcdd0ca, naranja=0xbd692e
const angulo=atan2(.404,-.915)
const celda=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const media=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2]
const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
const mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
const area=q=>q.reduce((s,p,i)=>s+p[0]*q[(i+1)%q.length][1]-p[1]*q[(i+1)%q.length][0],0)
const centro=q=>q.reduce(([u,v],[x,z])=>[u+x/q.length,v+z/q.length],[0,0])
function eje(a,b){
 const l=dist(a,b)
 return {a,l,x:(b[0]-a[0])/l,z:(b[1]-a[1])/l}
}
const punto=(e,u,v=0)=>[e.a[0]+e.x*u+e.z*v,e.a[1]+e.z*u-e.x*v]
const tramo=(e,u,v)=>eje(punto(e,u),punto(e,v))
function lados(q){
 const p=area(q)>0?q:[...q].reverse()
 return p.map((a,i)=>eje(a,p[(i+1)%p.length])).filter(e=>e.l>.12)
}
function dentro(q,[x,z]){
 let esta=false
 for(let i=0,j=q.length-1;i<q.length;j=i++){
  const [a,b]=q[i],[c,d]=q[j]
  if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)esta=!esta
 }
 return esta
}
function distanciaEje(e,[x,z]){
 const d=min(e.l,max(0,(x-e.a[0])*e.x+(z-e.a[1])*e.z))
 return dist([x,z],punto(e,d))
}
function utiles(b,altura,T,n){
 const vertice=([x,z],y)=>[x,y-altura(x,z),z]
 const suelo=(q,h=0)=>altura(...q)+h
 const plano=(q,f,c,m='solid')=>{
  const triangulos=T.ShapeUtils.triangulateShape(q.map(([u,v])=>new T.Vector2(u,v)),[])
  for(const tri of triangulos){
   const p=tri.map(i=>q[i])
   if(area(p)>0)p.reverse()
   b.face(m,p.map(r=>vertice(r,f(r))),c,p.flatMap(([x,z])=>[x*.25,z*.25]))
  }
 }
 function cara(e,p,c,v=0,m='solid'){
  if(area(p)>0)p=[...p].reverse()
  b.face(m,p.map(([u,y])=>vertice(punto(e,u,v),y)),c,p.flatMap(([u,y])=>[u*.7,y*.7]))
 }
 function banda(e,u,w,y,h,c,v=0,m='solid'){
  if(w>.015&&h>.015)cara(e,[[u,y],[u+w,y],[u+w,y+h],[u,y+h]],c,v,m)
 }
 function muro(e,y,c,m='solid'){
  const pasos=ceil(e.l/6)
  for(let j=0;j<pasos;j++){
   const a=e.l*j/pasos,u=e.l*(j+1)/pasos
   const p=punto(e,a),q=punto(e,u)
   cara(e,[[a,suelo(p,-.3)],[u,suelo(q,-.3)],[u,y],[a,y]],c,0,m)
  }
 }
 function caja(e,u,v,y,w,h,d,c,m='solid'){
  const [x,z]=punto(e,u,v)
  b.box(m,c,x,y+h/2-altura(x,z),z,w,h,d,atan2(e.z,e.x))
 }
 function barra(a,ay,q,qy,r,c){
  b.rod('solid',c,vertice(a,ay),vertice(q,qy),r,r,5)
 }
 const piso=(e,a,u,v,w,c,h=.023,m='paint')=>{
  const q=[punto(e,a,v),punto(e,u,v),punto(e,u,w),punto(e,a,w)]
  if(v>w)q.reverse()
  // Las losas grandes se cortan antes de llegar aquí para seguir el MDT.
  b.face(m,q.map(([x,z])=>[x,h,z]),c,q.flatMap(([x,z])=>[x*.25,z*.25]))
 }
 return {suelo,plano,cara,banda,muro,caja,barra,piso,n}
}

// Letreros en piezas dibujadas, sin fuentes: h es el alto de la mayúscula. Falabella va en minúsculas, como su marca.
const piezasRotulo=new Map()
function rotulo(k,e,text,u,y,h,c,v=.035){
 if(k.n<2&&!(k.n&&h>1.2))return
 if(!piezasRotulo.has(text))piezasRotulo.set(text,text==='FALABELLA'?frase('falabella','',{w:.62,x:.68,g:.13,aire:.1}):palabra(text,'',{w:.62,h:1,g:text==='UNICENTRO'?.22:.17,r:.22,aire:.1}))
 for(const [,p] of piezasRotulo.get(text))k.cara(e,p.map(([a,b])=>[u-a*h,y+b*h]),c,v)
}
function flor(k,e,u,y,r,v=.07){
 const colores=[0xd6a63b,0xe8bc52,0xbe5e34,0xa82f2e,0xd45a35,0xb7382c,0xdb9e40,0xf0d584]
 for(let i=0;i<8;i++){
  const a=i*PI/4
  const p=(rad,da)=>[u+cos(a+da)*rad,y+sin(a+da)*rad]
  k.cara(e,[p(r*.16,-.14),p(r*.92,-.34),p(r,.12),p(r*.75,.39)],colores[i],v)
 }
}
// El signo de admiración invertido se lee incluso sin cargar el atlas.
function marcaExito(k,e,u,y,ancho){
 const escala=ancho/4.9
 function cara(q,c=0x191a18){
  k.cara(e,q.map(([x,h])=>[u+(2.45-x)*escala,y+h*escala]),c,.135)
 }
 function aro(x,h,r,interior,desde=0,hasta=2*PI,c){
  const punto=(t,d)=>[x+cos(t)*d,h+sin(t)*d]
  for(let i=0;i<20;i++){
   const a=desde+(hasta-desde)*i/20,b=desde+(hasta-desde)*(i+1)/20
   const p=[punto(a,r),punto(b,r),punto(b,interior)]
   if(interior)p.push(punto(a,interior))
   cara(p,c)
  }
 }
 aro(.57,.55,.56,.29,0,PI*1.83)
 cara([[.25,.48],[1.13,.48],[1.13,.62],[.25,.62]])
 cara([[.37,1.21],[.64,1.21],[.96,1.48],[.58,1.48]])
 cara([[1.11,0],[1.48,0],[2.21,1.07],[1.84,1.07]])
 cara([[1.11,1.07],[1.48,1.07],[2.21,0],[1.84,0]])
 cara([[2.39,.42],[2.64,.42],[2.73,1.46],[2.30,1.46]])
 aro(2.515,.16,.192,0,0,2*PI,0xec2735)
 cara([[2.96,.25],[3.28,.25],[3.28,1.37],[2.96,1.25]])
 cara([[2.82,.81],[3.59,.81],[3.59,1.07],[2.82,1.07]])
 cara([[2.96,.26],[3.19,0],[3.56,.01],[3.56,.27]])
 aro(4.21,.55,.56,.265)
}
// Ejes del revestimiento que miran hacia 15, 127 y 13. La misma cubierta
// catastral cierra los entrantes del perímetro sin inventar otra planta.
function* tiendaMayor(k,q,n){
 const y=k.suelo([-186,-3020],.15), techo=y+11.7
 k.plano(q,()=>techo,0xaaa99e,'cement')
 k.plano(q,()=>techo-.22,0xc2bfb4)
 for(const [i,e] of lados(q).entries()){
  const [x,z]=punto(e,e.l/2)
  const oeste=e.z<-.65,norte=e.x>.72
  const mercado=oeste&&x<-280&&z<-3100
  const falabella=(oeste&&z>-2925)||(e.x<-.7&&z>-2898&&x<-145&&x>-195)
  const cine=norte&&x>-200
  const logotipo=(norte&&z<-3145&&x>-260&&x<-230)||cine
  const base=mercado?0xccc9ba:falabella?0xdcded1:cine?0xd6d8d3:marfil
  k.muro(e,techo,base)
  k.banda(e,.01,e.l-.02,techo-.37,.37,blanco,.05)
  if(e.l>6){
   const retiro=mercado?1.55:1.12
   k.banda(e,.06,e.l-.12,y+.15,retiro,0x958b7e,.05)
   if((cine||norte&&x<-232&&z<-3100)&&e.l>12)
    k.banda(e,.6,e.l-1.2,y+.05,3.32,0xb14738,.057)
   // Frente de la 127: vitrinas entre paños rojos, protegidas por una
   // marquesina continua. Todo el relieve queda pegado al perímetro.
   if(n&&norte&&z< -3100&&e.l>12){
    k.banda(e,.55,e.l-1.1,y+3.25,.22,0xc7c6bd,.085)
    for(let u=1.1;u+3.1<e.l-.6;u+=4.05){
     k.banda(e,u,3.05,y+.22,2.73,0x536a6b,.09)
     k.banda(e,u,3.05,y+.22,.08,0xd1d3c8,.105)
     k.banda(e,u,3.05,y+2.87,.08,0xc6ccc5,.105)
     for(const x of [u,u+1.525,u+3.0])k.banda(e,x,.055,y+.22,2.73,0xb8c1bb,.11)
     if(n===2)k.banda(e,u+.12,2.8,y+1.15,.035,0x9caeab,.115)
    }
   }
   if(falabella&&e.l>21){
    const reja=e.l*.26
    k.banda(e,0,reja,y+.55,10.65,0x969c9a,.034)
    if(n)for(let j=.62;j<11.18;j+=.28)k.banda(e,.02,reja-.04,y+j,.022,0xbdc1bb,.046)
   }
   if(n){
    for(let j=.82;j<11.55;j+=.69)k.banda(e,.03,e.l-.06,y+j,.021,junta,.024)
    for(let u=4.5;u<e.l-1;u+=7.8)k.banda(e,u,.022,y+1.42,10.08,0xbabeb6,.026)
   }
  }
  if(e.l>15&&(falabella||mercado||logotipo)){
   const ancho=min(11.2,e.l*.5),u=e.l*(falabella?.61:.51)
   const color=mercado?0xf9db0d:falabella?0x61734c:cine?0xe5dfd1:marfil
   if(mercado||falabella)k.banda(e,u-ancho/2,ancho,y+3.82,5.43,color,.081)
   if(logotipo){
    flor(k,e,u,y+7.85,1.59,.091)
    rotulo(k,e,'UNICENTRO',u,y+5.66,1.26,0x252725,.1)
    rotulo(k,e,'BOGOTA',u,y+5,.38,0x302f2b,.101)
   }else if(mercado)marcaExito(k,e,u,y+5.32,ancho*.82)
   else rotulo(k,e,'FALABELLA',u,y+5.82,1.51,0xeeeae0,.097)
   if(n)for(const [a,b,c] of [[.1,.24,naranja],[.79,.67,0x7b4236],[.91,.80,0x988262]]){
    const p=e.l*a,v=e.l*b
    k.cara(e,[[p,y+1.4],[p+.14,y+1.4],[v+.14,techo-.38],[v,techo-.38]],c,.043)
   }
  }
  if(n&&e.l>10){
   if(oeste&&z<-2980||cine)k.banda(e,1.3,e.l-2.6,y+9.93,.75,sombra,.031)
   if(n===2)for(let u=2;u<e.l-1;u+=3.25)k.banda(e,u,.12,y+10.05,.52,gris,.05)
  }
  if(i%3===2)yield
 }
 const puertas=[
  [[-220.5,-3002.1],18,true], [[-258.4,-3062.4],9,false], [[-178.1,-3159.3],12,false],
  [[-101.6,-3053.6],13,false], [[-192.2,-2952],8,false], [[-211,-3144],13,false],
 ]
 for(const [r,ancho,principal] of puertas){
  const e=lados(q).filter(f=>f.l>=4).sort((a,b)=>distanciaEje(a,r)-distanciaEje(b,r))[0]
  const u=min(e.l-.45,max(.45,(r[0]-e.a[0])*e.x+(r[1]-e.a[1])*e.z))
  const w=min(ancho,2*min(u,e.l-u)-.05)
  const base=k.suelo(punto(e,u,.15))
  k.banda(e,u-w/2,w,base+.1,3.62,vidrio,.115)
  k.caja(e,u,principal?2.5:1.5,base+3.56,w+.58,.34,principal?5.2:3.3,blanco,'cement')
  for(let p=u-w/2;p<u+w/2+.08;p+=n?1.4:2.8)k.banda(e,p,.084,base+.08,3.55,0x9a9b8f,.147)
  if(n&&w>4){
   // Montantes y hojas acristaladas legibles desde la aproximación peatonal.
   for(let p=u-w/2+.7;p<u+w/2;p+=1.4){
    k.banda(e,p,.045,base+.12,3.36,0xabb5b1,.163)
    if(n===2)k.banda(e,p+.12,1.13,base+2.83,.035,0xa6b5b3,.17)
   }
   k.banda(e,u-w/2,w,base+.12,.10,0xb5b6ae,.17)
   k.banda(e,u-w/2,w,base+3.46,.12,0xb9c2bc,.17)
  }
  if(principal){
   k.caja(e,u,1,base+3.76,7.15,10.35,2.1,marfil)
   k.banda(e,u-2.82,5.64,base+7,6.1,0x8ca8a5,2.12)
   k.caja(e,u,1,base+5.4,6.7,1.48,2.2,marfil)
   rotulo(k,e,'UNICENTRO',u,base+5.12,1.34,0x292623,2.13)
   if(n){
    // Fijaciones y juntas del marco del paño de identidad.
    for(const x of [-3.25,3.25])k.banda(e,u+x,.075,base+6.92,6.24,blanco,2.16)
    for(const h of [6.95,13.08])k.banda(e,u-3.25,6.58,base+h,.075,blanco,2.16)
    k.banda(e,u-3.24,6.48,base+4.94,.075,0xb9bbb2,2.16)
   }
   for(let i=-2;i<=2;i++)k.banda(e,u+i*.96,.042,base+7.03,6,0xc1cbc3,2.142)
   for(let j=7.55;j<13;j+=1.07)k.banda(e,u-2.78,5.55,base+j,.048,0xc1cbc3,2.145)
   k.caja(e,u,3.9,base+3.62,w+3,.17,7.6,0xcfd4cf)
   if(n){
    flor(k,e,u,base+10,2.19,2.17)
    for(let j=0;j<13;j++)k.caja(e,u+(j-6)*w/12,3.69,base+3.38,.086,.27,7.33,aluminio)
    for(const s of [-1,1]){
     const p=u+s*w*.23
     k.banda(e,p-1.63,3.26,base+.23,2.85,0x546b73,.18)
     for(const h of [.26,1.28,2.98])k.banda(e,p-1.65,3.3,base+h,.07,marfil,.22)
     for(const x of [p-1.65,p,p+1.6])k.banda(e,x,.065,base+.24,2.8,aluminio,.24)
     for(let j=0;j<3;j++){
      const x=punto(e,u+s*(3.9+j*1.57),8.7),y=k.suelo(x,.16)
      k.barra(x,y,x,y+.87,.103,metal)
      k.barra(x,y+.68,x,y+.77,.108,marfil)
     }
     const v=u+s*(w/2+2.6)
     k.caja(e,v,4.3,base+.13,2.13,.54,4.72,gris,'cement')
     k.caja(e,v,4.3,base+.65,1.92,.38,4.5,0x547144)
    }
    yield
   }
   for(const p of [u-w*.48,u+w*.48])
    k.barra(punto(e,p,7.15),base+.12,punto(e,p,7.15),base+3.62,.16,gris)
  }
  yield
 }
 // La claraboya en zigzag y los equipos de la cubierta están en centrosRevisados.js.
}
function* torre(k,q,n){
 const y=k.suelo([-80,-2890]),techo=y+15.65
 const ejes=lados(q)
 for(const e of ejes){
  k.muro(e,techo,aluminio)
  const base=k.suelo(punto(e,e.l/2))
  k.banda(e,.06,e.l-.12,base+.12,3.26,sombra,.03)
  if(e.l>5){
   const modulo=e.l/ceil(e.l/6.9)
   for(let u=modulo*.48;u<e.l;u+=modulo)
    k.caja(e,u,.08,base-.1,.67,3.65,.64,gris,'cement')
   for(let h=.48;h<12.05;h+=n===2?.34:n===1?.62:3.2)
    k.banda(e,.025,e.l-.05,techo-12.28+h,.038,0xa8aeac,.088)
   if(n&&e.l>22)for(let u=6.2;u<e.l-1;u+=11.3)k.banda(e,u,.035,techo-11.75,11.32,0x636c70,.046)
  }
  k.banda(e,0,e.l,techo-.25,.39,0xa9afad,.06)
  if(e.l>30){
   k.caja(e,.9,.16,base,1.73,techo-base+.20,.57,blanco,'cement')
   k.caja(e,e.l-.9,.16,base,1.73,techo-base+.20,.57,blanco,'cement')
   const escalon=ceil(e.l/(n===2?2.4:6))
   for(let u=0;u<=escalon;u++)k.barra(punto(e,e.l*u/escalon),techo,punto(e,e.l*u/escalon),techo+1.06,.032,gris)
   for(const h of [.54,1.04])k.barra(punto(e,0),techo+h,punto(e,e.l),techo+h,.028,aluminio)
  }
  yield
 }
 k.plano(q,()=>techo,0x8a8a84,'cement')
 const e=eje([-102,-2877],[-75,-2889])
 for(const v of [-3,3]){
  k.caja(e,16,v,techo,26,.23,1.4,0xb0af9f,'cement')
  for(let u=7;u<28;u+=4.4)k.caja(e,u,v,techo+.23,.85,.54,1.06,0x7d8581)
 }
}

// Perímetro de OSM 154255984. Los tramos se interrumpen en los portones,
// el acceso peatonal de la 15 y los rebajes de los carriles.
const cercas=[
 [[-348.8,-3141.1],[-353,-3131.7],[-355.7,-3125.6],[-322.6,-3053.4],[-321.6,-3051.3]],
 [[-311.3,-3029.5],[-290.9,-2986.6]], [[-278.3,-2958.7],[-245.4,-2882]],
 [[-235.2,-2859.8],[-209.3,-2802.9],[-194.1,-2809.9]],
 [[71.7,-2930.5],[78.5,-2933.5],[65.7,-2962.1],[64.8,-2964.3]],
 [[54.2,-2987.8],[53.2,-2990],[3.3,-3099.8],[2.3,-3102]],
 [[-2.4,-3112.3],[-40.2,-3195]], [[-44.2,-3203.6],[-71.3,-3264.5],[-178.3,-3217]],
 [[-203.2,-3205.8],[-280.7,-3171.1],[-348.8,-3141.1]],
]
const cercasPorCelda=new Map()
function registrar(map,id,valor){
 if(!map.has(id))map.set(id,[])
 map.get(id).push(valor)
}
for(const q of cercas)for(let i=1;i<q.length;i++){
 const e=eje(q[i-1],q[i]),n=ceil(e.l/14)
 for(let j=0;j<n;j++){
  const f=tramo(e,e.l*j/n,e.l*(j+1)/n)
  registrar(cercasPorCelda,celda(punto(f,f.l/2)),f)
 }
}
function cerca(k,e,n){
 const A=e.a,B=punto(e,e.l)
 k.barra(A,k.suelo(A,.12),B,k.suelo(B,.12),.13,0x87847a)
 if(n===0)return
 for(const h of [.48,1.46])k.barra(A,k.suelo(A,h),B,k.suelo(B,h),.032,metal)
 const postes=ceil(e.l/(n===2?.26:.61))
 for(let i=0;i<postes;i++){
  const u=i*e.l/postes,p=punto(e,u)
  if(i%8===0)k.barra(p,k.suelo(p,.12),p,k.suelo(p,1.59),.051,metal)
  else k.banda(e,u-.022,.044,k.suelo(p,.13),1.39,metal)
 }
}

const porterias=[
 {n:'1',a:[-321.6,-3051.3],b:[-311.3,-3029.5],c:[-297.8,-3047.4],in:true},
 {n:'2',a:[-245.4,-2882],b:[-235.2,-2859.8],c:[-222.1,-2878.2],in:false},
 {n:'3',a:[-203.2,-3205.8],b:[-178.3,-3217],c:[-181.4,-3191.5],in:false},
 {n:'4',a:[-2.4,-3112.3],b:[2.3,-3102],c:[-11.4,-3100.2],in:true},
 {n:'5',a:[54.2,-2987.8],b:[64.8,-2964.3],c:[37.5,-2966.6],in:false},
]
export const accesosUnicentro=porterias.map(({n,a,b,c})=>({n,boca:media(a,b),interior:c}))
function flechaPiso(k,e,u,v,c,sentido=1){
 const q=[[u-1.85*sentido,v-.12],[u+.6*sentido,v-.12],[u+.6*sentido,v-.55],[u+1.88*sentido,v],
  [u+.6*sentido,v+.55],[u+.6*sentido,v+.12],[u-1.85*sentido,v+.12]].map(([x,z])=>punto(e,x,z))
 k.plano(q,p=>k.suelo(p,.215),c,'paint')
}
function* porteria(k,f,n){
 const e=eje(f.a,f.b),ancho=e.l,medio=punto(e,ancho/2)
 const ingreso=eje(medio,f.c),lado=(f.c[0]-medio[0])*e.z-(f.c[1]-medio[1])*e.x
 const signo=lado>=0?1:-1
 const carril=ancho*.40
 for(let u=-8.2;u<ingreso.l;u+=2.7){
  const fin=min(ingreso.l,u+2.7)
  const q=[punto(ingreso,u,-carril),punto(ingreso,fin,-carril),punto(ingreso,fin,carril),punto(ingreso,u,carril)]
  k.plano(q,p=>k.suelo(p,.195),0x99978d,'road')
 }
 const y=k.suelo(f.c,.13),nombre=f.in?'ENTRADA':'SALIDA'
 // Marquesina y carriles con gálibo completo. Las barreras quedan levantadas.
 const u=ancho*.47,v=signo*5.2
 k.caja(e,u,v,y+3.15,ancho*.88,.32,f.n==='3'?3.6:5.6,f.n==='3'?0xabaeaa:blanco)
 k.caja(e,u,v-signo*1.2,y+3.48,ancho*.82,.12,2.7,aluminio)
 for(const p of [ancho*.065,ancho*.87])
  k.caja(e,p,v,y,.24,3.28,.26,gris)
 for(const [i,p] of [ancho*.29,ancho*.57,ancho*.77].entries()){
  if(p>ancho-2)continue
  k.piso(e,p-.47,p+.47,v-2.5,v+2.5,0xe6b560,.174,'solid')
  k.caja(e,p,v,y,.45,1.08,.58,0xcb9e42)
  k.caja(e,p,v,y+1.06,.37,.23,.49,metal)
  const q=punto(e,p,v),r=punto(e,p+.18,v-.18)
  k.barra(q,y+1.16,r,y+2.69,.055,0xe1e0d9)
  if(n)for(const t of [.32,.69,.89]){
   const a=mezcla(q,r,t)
   k.caja(e,p+.18*t,v-.18*t,y+1.13+1.53*t,.117,.134,.117,rojo)
  }
  if(n)flechaPiso(k,ingreso,2.1,(i-1)*ancho*.26,blanco,f.in?1:-1)
 }
 const m=ancho*.89,base=k.suelo(punto(e,m,v-signo*2.1))
 k.caja(e,m,v-signo*2.1,base,.15,3.22,.15,metal)
 k.caja(e,m,v-signo*2.1,base+2.0,1.63,1.33,.24,0xd9d9ce)
 const f1=signo>0?eje(f.b,f.a):e,u1=signo>0?ancho-m:m,v1=signo>0?-v+1.98:v+2.22
 rotulo(k,f1,f.n,u1,base+2.40,.64,naranja,v1+.025)
 if(n){
  rotulo(k,f1,'PORTERIA',u1,base+3.05,.29,sombra,v1+.025)
  rotulo(k,f1,nombre,u1,base+2.09,.16,sombra,v1+.025)
  for(let j=1;j<ancho-1;j+=.69)k.piso(e,j,j+.37,-.42,.42,0xc7c6bb,.18)
 }
 yield
}

// Filas paralelas a las islas. Las bandas se limitan por los polígonos de
// estacionamiento y no invaden los ejes digitales de circulación.
const estacionamientos=[
 // Carrera 15 sur, costado oriental, 127 frente al cine y 127 oriente.
 {p:[[-218.5,-2997.8],[-206.2,-2969.8],[-188.2,-2962.9],[-199.7,-2931.5],[-195.8,-2929.9],[-209.1,-2893.1],[-220.3,-2897],[-247,-2885.4],[-279.8,-2962.2],[-273.6,-2965.1],[-276.2,-2970.6]],a:[-267,-2966],b:[-231,-2888],filas:[0,15.6,31.2,46.8]},
 {p:[[-312.4,-3058.2],[-322.6,-3053.4],[-355.7,-3125.6],[-348.8,-3141.1],[-280.7,-3171.1],[-203.2,-3205.8],[-181.7,-3160.6],[-194.5,-3165.3],[-203.2,-3140.7],[-209,-3142.9],[-264,-3162.9],[-286.7,-3133.2],[-295.2,-3111.6],[-300.5,-3098.3],[-290.5,-3086.8],[-255.1,-3073.8],[-258.4,-3062.4],[-225.8,-3050.7],[-233.5,-3029.8],[-222,-3005.3],[-279.7,-2978.1],[-289.3,-2982.3],[-310.5,-3027.8],[-300.4,-3032.6]],
 a:[-348,-3131],b:[-272,-2964],filas:[-3,12.6,28.2,43.8,59.4]},
 {p:[[-44.2,-3014.7],[-95.7,-3125.1],[-73.2,-3184.3],[-43.4,-3197.8],[-2.3,-3107.3],[51.6,-2990.9],[34.6,-2983]],a:[-86,-3160],b:[5,-2962],filas:[5,20.6,36.2,51.8,67.4]},
 {p:[[33.6,-2976.1],[54.8,-2986.5],[64,-2966.2],[8.1,-2940.7],[-5.5,-2934.7],[1.9,-2916.2],[-64.5,-2886.3],[-140.3,-2851.8],[-149,-2866],[-208,-2842],[-213,-2880],[-220.3,-2897],[-204.9,-2890.3],[-149.4,-2870.2],[-135.4,-2867.1],[-119.7,-2874.4],[-111.6,-2895.4],[-94.8,-2922.4],[-79.2,-2916.5],[-62.7,-2957.4],[-86.3,-2967],[-68.7,-3014.2]],
 a:[-209,-2856],b:[53,-2976],filas:[-3,12.6,28.2,43.8,59.4]},
]
const carrilesInternos=[
 [[-220.5,-3002.1],[-254,-2987]],
 [[-239.7,-2982.9],[-205.4,-2911.1]],[[-288.6,-3049.9],[-262.9,-2994.2]],
 [[-76.5,-3166],[-40.7,-3089.8]],[[-85.2,-3143.8],[-56.5,-3082.8]],
 [[-50.7,-3068.3],[-23.4,-3009.6]],...porterias.map(f=>[media(f.a,f.b),f.c]),
].map(p=>eje(...p))
const plazasPorCelda=new Map()
for(const [zona,{p,a,b,filas}] of estacionamientos.entries()){
 const e=eje(a,b)
 for(const [fila,v] of filas.entries())for(const d of [-4.65,4.65])for(let u=0;u<e.l-2.55;u+=2.55){
  const vertices=[punto(e,u,v),punto(e,u+2.55,v),punto(e,u,v+d),punto(e,u+2.55,v+d)]
  if(vertices.some(q=>dist(q,[-220.5,-3002.1])<15||!dentro(p,q)||carrilesInternos.some(c=>distanciaEje(c,q)<3.45)))continue
  registrar(plazasPorCelda,celda(punto(e,u+1.27,v+d/2)),{e,u,v,d,zona,fila})
 }
}
// Los cajones se comparten con el catálogo de vehículos; no se dibujan
// carrocerías de cajas como parte de la geometría del sector.
const cuposUnicentro=estacionamientos.map(()=>[])
export const plazasUnicentro=[]
for(const [i,p] of [...plazasPorCelda.values()].flat().entries()){
 const {e,u,v,d}=p,[x,z]=punto(e,u+1.26,v+d*.52),a=Math.atan2(e.z,e.x),ocupado=((i*29+p.fila*17+p.zona)%23)<5
 if(ocupado)plazasUnicentro.push([x,z,a])
 cuposUnicentro[p.zona].push(cupo(x,z,a,{ocupado}))
}
export const parqueaderos=cuposUnicentro.map((cupos,i)=>({id:'unicentro.'+i,cupos,suelo:.21}))
function* aparcamiento(k,id,n){
 for(const [i,p] of (plazasPorCelda.get(id)??[]).entries()){
  const {e,u,v,d,zona,fila}=p,abajo=min(v,v+d),arriba=max(v,v+d)
  k.piso(e,u,u+2.55,abajo,arriba,0x807e79,.205,'road')
  k.piso(e,u,u+.087,abajo,arriba,0xe4dbbd,.219)
  if(d>0)k.piso(e,u,u+2.55,v-.044,v+.044,0xe4dbbd,.219)
  if(i%10===9)yield
 }
}

function ejesCalle(d,nombres){
 const ejes=[]
 for(const v of d[0]){
  if(!nombres.has(v[2]))continue
  const q=v[3]
  for(let i=1;i<q.length;i++)if(dist(q[i-1],q[i])>.25)ejes.push(eje(q[i-1],q[i]))
 }
 return ejes
}
const callesResidenciales=new Set(['Carrera 14B','Carrera 14 A','Carrera 14A','Carrera 14','Carrera 13','Calle 119','Calle 120','Calle 121','Calle 122','Carrera 15A','Calle 127 Bis','Avenida Calle 127'])
const callesComerciales=new Set(['Avenida Carrera 15','Carrera 15A','Calle 122','Calle 119','Calle 120','Carrera 14A'])
function orientacion(q,calles){
 const ejes=lados(q).filter(e=>e.l>2)
 function valor(e){
  const a=punto(e,e.l/2),b=punto(e,e.l/2,1.3)
  let distancia=Infinity
  for(const f of calles){
   const inicial=distanciaEje(f,a),frontal=distanciaEje(f,b)
   distancia=min(distancia,inicial+(frontal>inicial?28:0)-min(e.l,18)*.25+8*(1-abs(e.x*f.x+e.z*f.z)))
  }
  return distancia
 }
 return ejes.sort((a,b)=>valor(a)-valor(b)||b.l-a.l)[0]
}
function escalera(k,e,u,w,fondo,n){
 for(let i=0;i<3;i++){
  const v=fondo-i*.325,base=k.suelo(punto(e,u,v))
  k.caja(e,u,v,base-.05,w,.22+i*.115,.44,ladrillos[1],'brick')
  if(n)k.caja(e,u,v+.18,base+.17+i*.115,w,.045,.10,0xd0c1af)
 }
}
function* cuadra(k,o,calles,n,nombre){
 const [id,pisos,,q]=o,fachada=orientacion(q,calles)
 const base=k.suelo(centro(q),.19),h1=nombre?3.42:3.02,paso=2.68
 const techo=base+h1+max(0,pisos-1)*paso+.28
 const ladrillo=ladrillos[id%ladrillos.length]
 const principal=nombre==='EPICENTRO',piedra=0xd5d0c2
 k.plano(q,()=>techo,0xa7988e,'cement')
 for(const e of lados(q)){
  const caraFrente=fachada&&dist(fachada.a,e.a)<.01
  const c=id%5===2&&!nombre?0xcec7b9:principal?0xc58968:ladrillo
  k.muro(e,techo,c,c===ladrillo||principal?'brick':'cement')
  if(e.l<4)continue
  k.banda(e,.03,e.l-.06,techo-.23,.22,c===ladrillo?0xb4a495:piedra,.033)
  if(!caraFrente&&n===0)continue
  const cantidad=max(1,floor(e.l/(principal?2.75:nombre?3.46:3.12))),modulo=e.l/cantidad
  if((caraFrente||principal&&e.l>14)&&nombre){
   k.banda(e,.05,e.l-.1,base+.1,h1-.08,sombra,.052)
   const liston=principal?0xd8cbb1:[0x354c4e,0x624941,0x6f6955,0xaf4940][id%4]
   k.caja(e,e.l/2,.3,base+h1-.06,e.l,.48,.71,liston)
   rotulo(k,e,nombre,e.l/2,base+h1-(principal?.38:0),principal?.94:.34,principal?0x353333:0xece6d5,.679)
   for(let i=0;i<cantidad;i++){
    const u=(i+.5)*modulo,w=modulo*.9
    k.banda(e,u-w/2,w,base+.38,h1-1, i%3===0?0x60605b:vidrio,.079)
    k.banda(e,u-w/2,w,base+.25,.20,piedra,.088)
    if(n){
     k.banda(e,u,.038,base+.39,h1-1.02,aluminio,.096)
     k.banda(e,u-w/2,w,base+2.32,.048,aluminio,.103)
    }
   }
  }
  for(let piso=1;piso<pisos;piso++){
   const y=base+h1+(piso-1)*paso+.41
   if(principal&&e.l>12)k.banda(e,.9,e.l-1.8,y-.22,2.55,0x343a3c,.067)
   for(let i=0;i<cantidad;i++){
    const u=(i+.5)*modulo,w=modulo*(principal?.89:nombre?.68:.53)
    const marco=id%3===0?0x767b75:piedra
    k.banda(e,u-w/2-.04,w+.08,y-.05,1.72,marco,.034)
    k.banda(e,u-w/2,w,y,principal?2.14:1.62,principal?(i+piso)%4===0?0x747b77:0x495358:vidrio,principal?.079:.052)
    if(n===2){
     k.banda(e,u,.036,y,principal?2.13:1.615,marco,principal?.092:.063)
     k.banda(e,u-w/2,w,y+.47,.044,marco,principal?.092:.063)
    }
    if(n&&caraFrente&&!nombre&&(i+id)%3===0){
     k.caja(e,u,.47,y-.185,w+.55,.145,1.02,0xaca8a0,'cement')
     const d=w/2+.25
     for(const h of [.38,.74])k.barra(punto(e,u-d,.96),y+h,punto(e,u+d,.96),y+h,.023,metal)
     for(let s=-d;s<d+.01;s+=n===2?.19:.65)k.barra(punto(e,u+s,.96),y,punto(e,u+s,.96),y+.75,.014,metal)
    }
   }
   if(piso%2===0)yield
  }
  if(caraFrente&&!nombre){
   const u=e.l*(id%2?.29:.69),w=min(2.15,e.l*.28),inicio=k.suelo(punto(e,u),.33)
   k.banda(e,u-w/2-.21,w+.42,inicio-.07,2.49,piedra,.04)
   k.banda(e,u-w/2,w,inicio,2.27,0x374348,.06)
   k.banda(e,u-.026,.052,inicio,2.27,gris,.079)
   if(n)escalera(k,e,u,w+.30,1.08,n)
   const v=e.l-u
   if(abs(v-u)>4.6){
    k.banda(e,v-1.63,3.26,inicio-.20,2.02,0x686d6b,.042)
    if(n)for(let y=inicio+.09;y<inicio+1.8;y+=.153)k.banda(e,v-1.57,3.14,y,.029,0x969b95,.059)
   }
  }
  yield
 }
}

// Conexión en superficie con la red de calles existente. Piezas colocadas
// fuera de la 116 y sus intersecciones, sin desviar ejes de tránsito.
const luces=[
 [-340,-3093],[-311,-3021],[-297,-2990],[-273,-2938],[-251,-2899],
 [-227,-2826],[-206,-2735],[-182,-2683],[-161,-2635],[-123,-2550],[-87,-2476],
 [-311,-3153],[-261,-3175],[-218,-3192],[-139,-3228],[-83,-3246],
 [-34,-3143],[4,-3062],[49,-2972],[-113,-2838],[-154,-2821],[-223,-2920],
]
const plaza={
 '-1_-11':[
  [[-289.8,-2983.3],[-223,-3001.7],3.45],
  [[-312,-3025],[-268.7,-3057.6],2.45],
  [[-242,-2883],[-209,-2895],2.15],
 ],
 '-1_-12':[[[-350,-3139],[-302,-3110.7],2.16]],
 '0_-11':[[[53,-2990],[-31,-3023],2.15]],
}
function* pavimentar(k,e,w){
 for(let u=0;u<e.l;u+=4.6){
  k.piso(e,u,min(e.l,u+4.6),-w/2,w/2,0xbdb5aa,.061,'paving')
  if(floor(u/4.6)%4===3)yield
 }
}
function farola(k,p,n){
 const y=k.suelo(p),e=eje(p,[p[0]+.912,p[1]-.41]),at=(u,v)=>punto(e,u,v)
 k.caja(e,0,0,y,.41,.41,.41,0xbebcb1,'cement')
 k.barra(p,y+.26,p,y+8.4,.076,gris)
 for(const s of [-1,1]){
  k.barra(p,y+8,at(s*1.46,0),y+8.52,.036,gris)
  if(n)k.caja(e,s*1.47,0,y+8.44,.51,.15,.22,0x5d6766)
 }
}
const itinerario=[
 [[-115,-2505],[-113,-2504],'CALLE 118'],
 [[-93,-2637],[-94,-2639],'CALLE 119'],
 [[145,-2743],[144,-2745],'SANTA BARBARA'],
 [[394,-2662],[396,-2663],'CALLE 118'],
 [[688,-2884],[690,-2884],'HACIENDA'],
 [[1028,-2888],[1030,-2888],'HACIENDA'],
 [[1224,-2842],[1226,-2842],'USAQUEN'],
]
function direccion(k,p,q,texto,n){
 const e=eje(p,q),u=e.l/2,y=k.suelo(p)
 k.barra(p,y,p,y+2.76,.046,gris)
 k.caja(e,u,0,y+2.4,1.75,.34,.09,0x38534e)
 if(n){
  rotulo(k,e,texto,u,y+2.49,.12,0xf0eee2,.05)
  const f=eje(q,p)
  rotulo(k,f,texto,u,y+2.49,.12,0xf0eee2,.05)
 }
}

export function murosInstitucionales(id,rect){
 for(const e of cercasPorCelda.get(id)??[]){
  rect(...punto(e,e.l/2),e.l,.13,atan2(e.z,e.x))
 }
}
export function* dibujar(b,t,n,d,altura,T){
 if(!celdasUnicentro.includes(t.id))return
 const k=utiles(b,altura,T,n)
 for(const o of d[1]){
  const id=o[0]
  if(!sustituye(id,t.id))continue
  if(id===centroComercial)yield* tiendaMayor(k,o[3],n)
  else if(id===torreEstacionamiento)yield* torre(k,o[3],n)
  else{
   const nombre=comercios[t.id]?.find(p=>p[0]===id)?.[1]
   yield* cuadra(k,o,ejesCalle(d,nombre?callesComerciales:callesResidenciales),n,nombre)
  }
  yield
 }
 for(const e of cercasPorCelda.get(t.id)??[]){
  cerca(k,e,n)
  yield
 }
 for(const f of porterias)if(celda(media(f.a,f.b))===t.id)yield* porteria(k,f,n)
 yield* aparcamiento(k,t.id,n)
 for(const [a,c,w] of plaza[t.id]??[])yield* pavimentar(k,eje(a,c),w)
 for(const p of luces)if(celda(p)===t.id){
  farola(k,p,n)
  yield
 }
 for(const [p,q,texto] of itinerario)if(celda(p)===t.id){
  direccion(k,p,q,texto,n)
  yield
 }
}
