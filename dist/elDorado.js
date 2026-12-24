// El Dorado. Coordenadas del atlas en metros; las cotas se asientan en ciudad.js.
import {puertas,andenN,aMundo,aLocal,GIRO,F1,F2} from './elDoradoPlano.js'
import {autoReal,datosAuto,prepararModeloAuto} from './autosReales.js'
import {instanciarAutos} from './autosQuietos.js'
import {cupo} from './cupos.js'
import {cotaT1} from './elDoradoT1.js'
import {materiales} from './elDoradoAire.js'
import {porticoT1,letreroT2,PORTICO} from './elDoradoLetrero.js'
import {llegadas as carrilLlegadas,bahiasSalidas,TAXIS} from './elDoradoAccesoVias.js'

const t1=2202560000,t2=2203878914
const hangares=new Set([2203878912,2204218881,2202564097])
const auxiliares=new Set([2202879489,2202879490,2202883584,2202883585,2202883587,2202883589,2202883590,2202883591,2202883593])
const cal=0xd9dbd8,aluminio=0xb6bec0,gris=0x737a7c,marco=0x343e44
const muroT2=0xe2e2dc,verdes=[0x46625a,0x3f5b54,0x4c6961,0x435f58]
const amarillo=0xe5b624,blanco=0xe5e5db
const rotulos=[
 ['','#e0a832',1],['Luis Carlos Galán Sarmiento','#2b3034',1],
 ['SALIDAS / DEPARTURES','#ffffff',1],['LLEGADAS / ARRIVALS','#ffffff',1],['TERMINAL 2 · PUENTE AÉREO','#ffffff',1],
 ['PARQUEADERO CENTRAL','#ffffff',1],['PARQUEADERO SUR','#ffffff',1],['PARQUEADERO T2','#ffffff',1],
 ['TAXIS','#ffe13b',1],['BUS SATÉLITE / TERMINAL 2','#ffffff',1],
 ...Array.from({length:9},(_,i)=>[String(i+1),'#ffffff',1]),
 ['PARQUEADERO NORTE','#ffffff',1],['ENTRADA / ENTRY','#ffffff',1],['SALIDA / EXIT','#ffffff',1],
 ['10','#ffffff',1],['11','#ffffff',1]
]
const proporción=[]
function rotular(T,mats){
 if(mats.rotulosDorado||typeof document==='undefined')return
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=rotulos.length*64
 const g=canvas.getContext('2d')
 if(!g)return
 g.textAlign='center';g.textBaseline='middle'
 for(const [i,[leyenda,color]] of rotulos.entries()){
  g.font='bold 59px Arial';g.fillStyle=color
  // Dorado liso de los letreros en volumen.
  if(!i){g.fillRect(0,0,1024,64);continue}
  const natural=g.measureText(leyenda).width,escala=(i>=10&&i<=18?87:i>21?150:924)/natural
  // Hasta dónde se puede ensanchar la placa sin deformar las letras.
  if(escala*natural>900)proporción[i]=1.12*natural/64*1024/924
  g.save();g.translate(512,i*64+31);g.scale(escala,1);g.fillText(leyenda,0,0);g.restore()
 }
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 mats.rotulosDorado=new T.MeshBasicMaterial({map,alphaTest:.42,side:T.DoubleSide})
}
const abs=Math.abs
function rótulo(b,mats,e,i,x,y,z,w,h){
 if(!mats.rotulosDorado)return
 w=Math.min(w,h*(proporción[i]??Infinity))
 const a=1-i/rotulos.length,c=a-1/rotulos.length
 b.face('rotulosDorado',[e.p(x+w/2,y,z),e.p(x-w/2,y,z),e.p(x-w/2,y+h,z),e.p(x+w/2,y+h,z)],blanco,[0,c,1,c,1,a,0,a])
}
function eje(b,x,z,u,v,altura){
 const a=Math.atan2(v,u)
 return {
  p(s,y,d){return [x+s*u+d*v,y,z+s*v-d*u]},
  caja(m,c,s,y,d,w,h,l){
   const X=x+s*u+d*v,Z=z+s*v-d*u
   b.box(m,c,X,y,Z,w,h,l,a)
  },
  piso(m,c,s,y,d,w,l){
   const q=(i,j)=>[x+(s+i*w/2)*u+(d+j*l/2)*v,y,z+(s+i*w/2)*v-(d+j*l/2)*u]
   b.face(m,[q(-1,-1),q(1,-1),q(1,1),q(-1,1)],c,[0,0,w/4,0,w/4,l/4,0,l/4])
  },
  nivel(s,d,base){return base-altura(x+s*u+d*v,z+s*v-d*u)}
 }
}
function aristas(r){
 const area=r.reduce((total,[x,z],i)=>{
  const [X,Z]=r[(i+1)%r.length]
  return total+x*Z-X*z
 },0)
 return r.map(([x,z],i)=>{
  const [X,Z]=r[(i+1)%r.length],w=Math.hypot(X-x,Z-z)
  const signo=area>=0?1:-1
  return {x:signo>0?x:X,z:signo>0?z:Z,u:w?(X-x)*signo/w:0,v:w?(Z-z)*signo/w:0,w}
 })
}
function* cubierta(b,T,r,c,y,altura,base){
 const pts=r.map(([x,z])=>new T.Vector2(x-r[0][0],z-r[0][1]))
 const tri=T.ShapeUtils.triangulateShape(pts,[])
 const vertices=r.map(([x,z])=>[x,y+base-altura(x,z),z])
 for(let i=0;i<tri.length;i++){
  const f=tri[i].map(j=>vertices[j])
  const [a,d,e]=f
  if((d[2]-a[2])*(e[0]-a[0])-(d[0]-a[0])*(e[2]-a[2])<0)f.reverse()
  b.face('solid',f,c)
  if(i%64===63)yield
 }
}
function contiene(r,x,z){
 let dentro=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [a,b]=r[i],[c,d]=r[j]
  if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)dentro=!dentro
 }
 return dentro
}
function franja(b,e,m,c,x,z,w,y,h,fondo=0){
 const espacio=fondo?y+e.nivel(x,z,fondo):y
 e.caja(m,c,x,espacio+h/2,z,w,h,.13)
}
function vidrio(b,e,s,d,w,a,h,c,m='cristalDorado'){
 b.face(m,[e.p(s+w/2,a,d),e.p(s-w/2,a,d),e.p(s-w/2,a+h,d),e.p(s+w/2,a+h,d)],c)
}
// Puertas de cada tramo de la fachada pública: el lado 99+k del predio es el
// tramo k de elDoradoPlano.js. Once en Llegadas y nueve en Salidas.
const accesosDe=i=>puertas.filter(p=>p.tramo===i-99)
const accesosOeste=accesosDe(107).map(p=>[p.s]),accesosNorte=accesosDe(100).map(p=>[p.s])
const tramosBaranda=Array.from({length:33},(_,i)=>3+i*2.5).filter(s=>!accesosOeste.some(([p])=>Math.abs(s+1.25-p)<4.8))
const ejeOeste=[-9847,2443.9,-.1631,.9866]
// Dintel con el número y su letrero. Las hojas las pone elDoradoInterior.js.
function portal(b,e,mats,{s,num,ancho},nivel,piso){
 const n=num[nivel],W=ancho/2,x=W-2.5
 e.caja('solid',0x202d37,s,piso+3.06,.40,ancho+.54,.48,.43)
 rótulo(b,mats,e,n<10?9+n:12+n,s-W+.34,piso+2.89,.622,3.4,.34)
 rótulo(b,mats,e,nivel===2?2:3,s+.26,piso+2.93,.622,4.04+2*x,.25)
 for(const lado of [-1,1]){
  e.caja('solid',aluminio,s+lado*(W+.13),piso+1.4,.33,.2,2.8,.5)
  if(ancho>4)e.caja('solid',0x9c9d90,s+lado*2.27,piso+.02,1.08,.58,.044,1.16)
 }
 e.caja('solid',0x6e7373,s,piso+.012,1.02,3.86+2*x,.024,1.16)
}
function vestíbuloOeste(b,e,mats){
 const piso=6.375
 for(const s of tramosBaranda){
  const d=3.25
  b.rod('solid',0xaeb6b5,e.p(s,piso,d),e.p(s,piso+1.04,d),.037)
  for(const h of [.39,.70,1.02])b.rod('solid',0xbdc1bd,e.p(s,piso+h,d),e.p(s+2.5,piso+h,d),.027)
 }
}
// Coordenadas de la baldosa. El corte cada 90 m se toma del primer vértice para
// toda la cara: si cada punto lo toma aparte, la que cruza el límite se estira.
const baldosa=q=>{const X=Math.floor(q[0][0]/90)*90,Z=Math.floor(q[0][1]/90)*90;return q.flatMap(([x,z])=>[(x-X)/3,(z-Z)/3])}
// Andén de Salidas del ala norte: une la fachada con el tablero.
function* andénNorte(b,T,altura){
 // Andén de Llegadas, a ras de las puertas del piso 1.
 const bajo=[[215.9,-32.7],[32.6,-32.6],[26.4,-31.8],[19.2,-29.3],[8.9,-21.6],[13,-17],[21,-23.4],[33,-26],[215.9,-26]]
 // La curva sigue hasta el andén del ala sur, frente a las puertas 7 y 8.
 const curva=[[8.9,-21.6],[3.4,-13.4],[.8,-6.05],[0,0],[3.7,0],[5,-5.2],[8.4,-11.6],[13,-17]]
 for(const [a,c,d,e] of [...[1,2,3].map(i=>[bajo[i],bajo[i+1],bajo[7-i],bajo[8-i]]),...[0,1,2].map(i=>[curva[i],curva[i+1],curva[6-i],curva[7-i]])]){const q=[a,c,d,e].map(p=>aMundo(...p));if((q[1][1]-q[0][1])*(q[2][0]-q[0][0])-(q[1][0]-q[0][0])*(q[2][1]-q[0][1])<0)q.reverse();b.face('paving',q.map(([x,z])=>[x,.196,z]),0xb7b5ae,baldosa(q))}
 for(let u=32.6;u<215.8;u+=6.11){const q=[[u,-32.6],[u+6.11,-32.6],[u+6.11,-25.3],[u,-25.3]].map(p=>aMundo(...p));if((q[1][1]-q[0][1])*(q[2][0]-q[0][0])-(q[1][0]-q[0][0])*(q[2][1]-q[0][1])<0)q.reverse();b.face('paving',q.map(([x,z])=>[x,.196,z]),0xb7b5ae,baldosa(q))}
 yield
 // De ese andén al sardinel de las bahías, una pendiente suave en vez del pasto:
 // el andén de la calle queda 9 cm más alto.
 const pendiente=(a,c,d,e)=>{const q=[[...aMundo(...a),.196],[...aMundo(...c),.196],[...aMundo(...d),.29],[...aMundo(...e),.29]];if((q[1][1]-q[0][1])*(q[2][0]-q[0][0])-(q[1][0]-q[0][0])*(q[2][1]-q[0][1])<0)q.reverse();b.face('paving',q.map(([x,z,y])=>[x,y,z]),0xb7b5ae,baldosa(q))}
 for(let u=45;u<215.8;u+=6.1)pendiente([u,-26],[u+6.1,-26],[u+6.1,-23.2],[u,-23.2])
 const adentro=[[45,-26],[33,-26],[21,-23.4],[13,-17],[8.4,-11.6],[5,-5.2],[3.7,0],[3.6,6]],largo=[0]
 for(let i=1;i<adentro.length;i++)largo.push(largo[i-1]+Math.hypot(adentro[i][0]-adentro[i-1][0],adentro[i][1]-adentro[i-1][1]))
 const s0=carrilLlegadas.cerca(45,-16.6),s1=carrilLlegadas.cerca(10.6,10),orilla=[]
 for(let k=0;k<=16;k++){
  const o=carrilLlegadas.en(s0+(s1-s0)*k/16,{}),l=largo.at(-1)*k/16,i=Math.max(1,largo.findIndex(e=>e>=l-1e-6)),f=(l-largo[i-1])/(largo[i]-largo[i-1]),[a,c]=adentro[i-1],[d,e]=adentro[i]
  orilla.push([[a+(d-a)*f,c+(e-c)*f],[o.u-Math.sin(o.r)*6.45,o.v+Math.cos(o.r)*6.45]])
  if(k)pendiente(orilla[k-1][0],orilla[k][0],orilla[k][1],orilla[k-1][1])
 }
 yield
 const p=andenN,tri=T.ShapeUtils.triangulateShape(p.map(([u,v])=>new T.Vector2(u,v)),[])
 for(const t of tri){
  // Paños de 12 m como máximo, para que el relieve no los tuerza.
  const pendientes=[t.map(i=>p[i])]
  while(pendientes.length){
   const f=pendientes.pop(),l=f.map((a,i)=>Math.hypot(f[(i+1)%3][0]-a[0],f[(i+1)%3][1]-a[1])),k=l.indexOf(Math.max(...l))
   if(l[k]>12){const a=f[k],c=f[(k+1)%3],d=f[(k+2)%3],m=[(a[0]+c[0])/2,(a[1]+c[1])/2];pendientes.push([a,m,d],[m,c,d]);continue}
   const q=f.map(([u,v])=>aMundo(u,v)),area=(q[1][1]-q[0][1])*(q[2][0]-q[0][0])-(q[1][0]-q[0][0])*(q[2][1]-q[0][1])
   if(area<0)q.reverse()
   b.face('paving',q.map(([x,z])=>[x,F2-altura(x,z),z]),0xb7b5ae,baldosa(q))
   b.face('solid',q.toReversed().map(([x,z])=>[x,F2-.5-altura(x,z),z]),0x8d9090)
  }
  yield
 }
}
function* terminal(b,r,n,altura,T,mats,principal){
 const h=principal?17.1:8.3,H=principal?17.3:9
 const base=principal?cotaT1(altura):altura(...r[0])
 if(!principal)yield* cubierta(b,T,r,0xb9bebd,H,altura,base)
 for(const [i,{x,z,u,v,w}] of aristas(r).entries()){
  if(w<.12)continue
  const e=eje(b,x,z,u,v,altura)
  const público=principal?i===100||i>=101&&i<=109:i===48
  if(principal&&!público)continue
  const distancia=público?.04:0
  const y=n===0?e.nivel(w/2,0,base):0
  franja(b,e,'solid',cal,w/2,distancia,w,h+y,H-h)
  if(!n||!público&&w<3.5){
   franja(b,e,'solid',público?0x6f8995:0x9ea8ab,w/2,0,w,0,h+y)
   yield
   continue
  }
  const pisos=principal?[[.45,4.42],[6.32,5.42],[12.1,4.8]]:público?[[.33,3.05],[5.3,2.3]]:[[4.9,2.2]]
  const paso=n===2?público?2.76:6.6:11
  const cantidad=Math.ceil(w/paso)
  const muro=w/cantidad
  if(!principal)franja(b,e,'solid',público?gris:muroT2,w/2,0,w,0,público?.45:4.9)
  for(const [j,[a,k]] of pisos.entries()){
   franja(b,e,'solid',principal?j===0?marco:aluminio:muroT2,w/2,0,w,a+k,(pisos[j+1]?.[0]??h)-a-k)
   if(principal){
    // Paños de vidrio con el hueco de cada puerta hasta 2,72 m.
    const huecos=j>1?[]:accesosDe(i).filter(q=>q.num[j+1]).map(q=>[q.s-q.ancho/2,q.s+q.ancho/2]).sort((m,q)=>m[0]-q[0])
    const cortes=[...Array.from({length:cantidad+1},(_,l)=>l*muro),...huecos.flat()].sort((m,q)=>m-q)
    let pie=0
    if(j===0)for(const [m,q] of [...huecos,[w,w]]){if(m>pie)franja(b,e,'solid',gris,(pie+m)/2,0,m-pie,0,.45);pie=q}
    for(let l=1;l<cortes.length;l++){
     const m=cortes[l-1],q=cortes[l],s=(m+q)/2,W=q-m;if(W<.04)continue
     const puerta=huecos.some(p=>s>p[0]&&s<p[1]),piso=j?6.38:.2,A=puerta?piso+2.72:a
     vidrio(b,e,s,.12,W,A,a+k-A,verdes[(l+j*2+i)%verdes.length],'cristalFachada')
     if(puerta)vidrio(b,e,s,.12,W,piso,2.72,0x2f4442,'cristalFachada')
     if(n===2){
      franja(b,e,'solid',aluminio,m,.14,.095,A,a+k-A)
      for(let f=1;f<4;f++)if(a+k*f/4>A)franja(b,e,'solid',aluminio,s,.13,W,a+k*f/4,.055)
     }
     if(l%28===27)yield
    }
    continue
   }
   for(let l=0;l<cantidad;l++){
    const s=muro*(l+.5)
    const puerta=público&&n===2&&j<2&&(j===0||i!==107)&&(l%12===4||l%12===5)&&i>=104
    const c=puerta?0x2f4442:verdes[(l+j*2+i)%verdes.length]
    vidrio(b,e,s,distancia+.08,muro,a,k,c)
    if(n===2){
     franja(b,e,'solid',aluminio,s-muro/2,.14,.095,a,k)
     for(let f=1;f<4;f++)franja(b,e,'solid',aluminio,s,.13,muro,a+k*f/4,.055)
     if(puerta){
      franja(b,e,'solid',marco,s,.15,.07,a,2.85)
      franja(b,e,'solid',aluminio,s,.17,muro,2.74+a,.08)
      franja(b,e,'solid',cal,s-.13,.19,.27,1.27+a,.08)
     }
    }
    if(l%28===27)yield
   }
  }
  if(principal&&n===2)for(const q of accesosDe(i))for(const nivel of q.niveles){const [x,,z]=e.p(q.s,0,0);portal(b,e,mats,q,nivel,(nivel===1?F1:F2)-altura(x,z))}
  if(principal&&i===100){
   yield* andénNorte(b,T,altura)
  }
  if(principal&&i===107){
   e.caja('solid',cal,w/2,6.244,2.94,w,.26,5.88)
   e.caja('paving',0xb1b1ab,w/2,.10,1.85,w,.20,3.70)
   if(n===2){
    for(let s=.3;s<w;s+=1.48){
     e.caja('solid',0x7a827d,s,6.379,2.94,.018,.01,5.83)
     if(Math.floor(s/1.48)%7===0)e.caja('paint',amarillo,s,6.391,4.56,.34,.012,1.34)
    }
    vestíbuloOeste(b,e,mats)
   }
  }
  if(público&&(w>=24||i>=103&&i<=106)){
   const fondo=principal?i===100?7:9:6
   const cubierta=principal?17.36:5.15
   if(!principal){
    e.caja('solid',0x4a5054,w/2,cubierta,fondo/2,w,.56,fondo)
    e.caja('solid',aluminio,w/2,cubierta-.1,fondo-.1,w,.9,.35)
    e.caja('solid',gris,w/2,cubierta+.34,fondo-.18,w,.21,.24)
   }
   if(n===2){
    for(let s=2.1;s<w;s+=3.1){
     e.caja('solid',0x666967,s,cubierta-.288,fondo*.5,.027,.021,fondo)
     if(Math.floor(s/3.1)%3===0)for(const d of [2.8,fondo-1.65])
      e.caja('solid',0xffeacf,s,cubierta-.305,d,.85,.045,.25)
    }
    for(let q=7;q<w-2;q+=13.8){
     // Las columnas se corren si caen frente a una puerta.
     const s=principal&&(i===100||i===107)&&(i===100?accesosNorte:accesosOeste).some(([p])=>abs(p-q)<3.4)?q+3.7:q
     // Ni contra el pórtico del letrero.
     if(principal&&i===107&&abs(s-PORTICO.v)<PORTICO.luz/2+1.4)continue
     const y=principal?6.37:0,d=Math.min(fondo-1,2.4),h=cubierta-.30-y
     if(principal){
      // Columnas grises inclinadas hacia el borde del alero.
       b.rod('solid',0x8f989c,e.p(s,y,1.5),e.p(s,17.2+e.nivel(s,fondo-2.4,base),fondo-2.4),.46,.34,12)
      e.caja('solid',0x747977,s,y+.13,1.5,1.1,.26,1.1)
     }else b.rod('solid',0x2b2f32,e.p(s,y,d),e.p(s,y+h,d),.24,.24,10)
    }
   }
   if(principal&&i===107){
    yield* porticoT1(b,e,T,(s,y,d,w,h)=>rótulo(b,mats,e,1,s,y,d,w,h),
     mats.rotulosDorado&&(q=>b.face('rotulosDorado',q,0xffffff,q.flatMap(()=>[.5,1-.5/rotulos.length]))))
   }
   if(!principal&&i===48){
    e.caja('solid',marco,127,5.72,fondo-.12,22,1.19,.46)
    rótulo(b,mats,e,4,127,5.17,fondo+.14,64,1.03)
    e.caja('solid',0xb2a395,163,.2,10.3,14,.4,1.5)
    yield* letreroT2(b,e,T,163,.4,10.5,2.4)
   }
  }
  if(público&&w>32&&i!==100)for(let s=12,j=0;s<w-4;s+=24,j++){
   for(const [piso,num] of principal?(i===107?[[.2,3]]:[[.2,3],[6.27,2]]):[[.25,2]]){
    e.caja('solid',0x293b43,s,piso+1.28,2.12,.86,2.55,.32)
    e.caja('solid',amarillo,s,piso+.07,2.12,1.10,.11,.66)
    rótulo(b,mats,e,10+((j+(i===109?4:0))%9),s,piso+1.76,2.30,3.0,.62)
    e.caja('solid',0x23333e,s,piso+3.35,.34,7,.64,.47)
    rótulo(b,mats,e,num,s,piso+3.16,.60,6.6,.383)
   }
  }
  yield
 }
}
export function* nave(b,r,n,altura,T,auxiliar,h=auxiliar?3.8:8.4,chapa=auxiliar?0x878988:0xb3b9b8){
 yield* cubierta(b,T,r,chapa,h,altura,altura(...r[0]))
 for(const {x,z,u,v,w} of aristas(r)){
  if(w<.15)continue
  const e=eje(b,x,z,u,v,altura)
  franja(b,e,'solid',auxiliar?0xbeb9aa:0x9ba2a3,w/2,0,w,0,h)
  franja(b,e,'solid',gris,w/2,.08,w,h-.47,.49)
  if(n&&w>5){
   const m=Math.min(40,Math.ceil(w/(auxiliar?4:7))),l=w/m
   for(let j=0;j<m;j++){
    vidrio(b,e,(j+.5)*l,.085,l*.68,h-.91-(auxiliar?1.42:1.12),auxiliar?1.42:1.12,verdes[j%verdes.length])
    if(!auxiliar&&j%4===1)franja(b,e,'solid',0x677478,(j+.5)*l,.07,l*.78,.12,Math.min(h-2.2,h>11?8.4:4.32))
    if(n===2)franja(b,e,'solid',aluminio,j*l,.1,.11,.28,h-.56)
   }
  }
  yield
 }
}

function poste(b,e,s,d,tipo=0){
 const a=e.p(s,0,d),h=tipo===0?7.2:4.6
 b.rod('solid',0x797e80,a,e.p(s,h-.85,d),.079,.056,7)
 if(tipo===0){
  b.rod('solid',aluminio,e.p(s,h-.85,d),e.p(s+.36,h-.22,d),.056,.045,7)
  b.rod('solid',aluminio,e.p(s+.36,h-.22,d),e.p(s+1.04,h,d),.045,.04,7)
 }
 e.caja('solid',0x85898a,s+(tipo===0?1.13:0),h,d,.74,.096,.35)
 e.caja('solid',0xf5e8cc,s+(tipo===0?1.13:0),h-.055,d,.61,.02,.29)
}
function bicis(b,e,s,d){
 for(let i=0;i<5;i++){
  const x=s+1.1*i
  b.rod('solid',aluminio,e.p(x,.1,d-.35),e.p(x,.85,d-.35),.033)
  b.rod('solid',aluminio,e.p(x,.1,d+.35),e.p(x,.85,d+.35),.033)
  b.rod('solid',aluminio,e.p(x,.85,d-.35),e.p(x,.85,d+.35),.033)
 }
}
function cruce(e,s,d,l,w,y=.105){
 for(let x=-w/2+.35;x<w/2;x+=.62)e.piso('paint',blanco,s+x,y,d,.30,l)
}
function flecha(b,e,s,d,signo,y=.103,c=blanco,t=1){
 const p=(x,z)=>e.p(s+x*t,y,d+z*t*signo)
 b.face('paint',[p(-.12,-.7),p(.12,-.7),p(.12,.19),p(-.12,.19)],c)
 b.face('paint',[p(-.39,.11),p(.39,.11),p(0,.74)],c)
}
function símbolo(b,e,s,d,y=.118){
 const segmentos=14,radio=.60
 for(let j=0;j<segmentos;j++){
  const a=j*2*Math.PI/segmentos,q=(j+1)*2*Math.PI/segmentos
  if(j<3)continue
  const p=(t,r)=>e.p(s+Math.cos(t)*r,y,d+Math.sin(t)*r)
  b.face('paint',[p(a,radio),p(q,radio),p(q,radio-.075),p(a,radio-.075)],blanco)
 }
 e.piso('paint',blanco,s+.04,y,d+.27,.12,.78)
 e.piso('paint',blanco,s+.32,y,d+.47,.58,.095)
 e.piso('paint',blanco,s+.27,y,d+.70,.44,.073)
 e.piso('paint',blanco,s+.03,y,d+.88,.19,.18)
}
function automóvil(b,e,s,d,c,taxi=false){
 // Una sola piel por nivel de carrocería, sin caras internas. La silueta
 // distingue taxis, compactos y camionetas aun vista desde el viaducto.
 const utilitario=!taxi&&Math.round(s*4+d)%3===0
 const alto=utilitario?1.60:1.37,largo=utilitario?2.23:2.09
 const planta=(y,w,frente,fondo)=>[
  e.p(s-w,y,d-frente),e.p(s+w,y,d-frente),e.p(s+w,y,d+fondo),e.p(s-w,y,d+fondo)]
 const nivel=(a,cima,m,color)=>{
  for(let i=0;i<4;i++){
   const j=(i+1)%4
   b.face(m,[a[i],a[j],cima[j],cima[i]],color)
  }
 }
 const pie=planta(.21,.82,largo-.1,largo-.08)
 const base=planta(.52,.91,largo,largo),capo=planta(.86,.86,largo-.11,largo-.08)
 const vidrio=planta(.861,.83,1.19,utilitario?1.94:1.53)
 const techo=planta(alto,.69,.59,utilitario?1.66:1.03)
 nivel(pie,base,'solid',0x37393b)
 nivel(base,capo,'solid',c)
 b.face('solid',capo,c)
 nivel(vidrio,techo,'glass',0x425866)
 b.face('solid',techo,c)
 for(const v of [-1,1]){
  for(const q of [-1.29,1.3]){
   const x=s+v*.921
   // Tapas octogonales y banda de rodamiento bajo el faldón.
   const rueda=(i,r,l)=>e.p(x+v*l,.31+r*Math.sin(i*Math.PI/4),d+q+r*Math.cos(i*Math.PI/4))
   for(let i=0;i<8;i++){
    const j=i+v
    b.face('solid',[rueda(i,.3,0),rueda(j,.3,0),rueda(j,.16,0),rueda(i,.16,0)],0x242428)
    if(i%2===0)b.face('solid',[rueda(i,.16,0),rueda(j,.16,0),rueda(i+v*2,.16,0),rueda(i,0,0)],0x919594)
   }
  }
  e.caja('solid',0xa32a26,s+v*.64,.68,d+largo-.015,.38,.14,.062)
  e.caja('solid',0xf1ead5,s+v*.64,.68,d-largo+.018,.38,.12,.062)
 }
 if(taxi)e.caja('solid',amarillo,s,alto+.08,d,.55,.13,.26)
}
function respaldo(b,[x,z,a,,,c],base,altura){
 const e=eje(b,x,z,Math.cos(a),Math.sin(a),altura)
 automóvil(b,{...e,p:(s,h,d)=>e.p(s,h+base,d),caja:(m,c,s,h,d,w,k,l)=>e.caja(m,c,s,h+base,d,w,k,l)},0,0,c,c===0xf6bd24)
}
function aviso(b,mats,e,i,s,d,w){
 for(const u of [-1,1])e.caja('solid',gris,s+u*(w/2-.31),1.21,d,.11,2.42,.11)
 e.caja('solid',0x2e4250,s,2.31,d,w,1.06,.13)
 e.caja('solid',amarillo,s,2.82,d,w,.054,.17)
 rótulo(b,mats,e,i,s,2.01,d+.08,w*.93,.57)
}
// Medidas del patrón de cajones y calle de circulación. El giro y el
// extremo de cada bloque siguen el recinto visible en la ortofoto.
const cajón=2.65,fondoCajón=4.95,circulación=6.15,módulo=2*fondoCajón+circulación
const parqueos={
 '-38_10':[
  [-9699,2488,Math.PI+.173,4,42,5],
  [-9706,2557,Math.PI+.173,1,45,5]
 ],
 '-38_11':[[-9721,2629,Math.PI+.171,1,43,6]],
 '-37_10':[[-9506,2458,Math.PI+.173,2,28,19]],
 '-35_10':[[-8785,2602,Math.PI+.169,1,27,7]],
 '-34_10':[[-8705,2650,Math.PI+.166,1,14,7]]
}
const coloresAutos=[0xe8e7e5,0xaeb6bb,0x607989,0x57595b,0xbab1a3,0x99534b,0xf3f2e9]
const modelosAutos=['cx5','corollacross','corsa','duster1','ecosport','hb20','mazda3']
function ocupado(i,j,f){return i>1&&(i*11+j*7+f*4)%17<8}
function ficha(i,j,f){
 const variante=i*11+j*53+f*25
 return [modelosAutos[variante%modelosAutos.length],coloresAutos[(variante*3+j+i%2)%coloresAutos.length]]
}
// Un parqueadero por bloque de filas: todos sus cajones, con el carro que amanece en
// cada uno. parqueados.js pone ahí un carro de verdad cuando el jugador se acerca.
function bloque(datos,sector,k){
 const [x,z,a,filas,cajones,id]=datos
 const e=eje(null,x,z,Math.cos(a),Math.sin(a)),cupos=[],largo=cajones*cajón
 for(let j=0;j<filas;j++)for(const f of [0,1]){
  const d=j*módulo+f*(fondoCajón+circulación)+fondoCajón/2
  for(let i=0;i<cajones;i++){
   const [X,,Z]=e.p((i+.5)*cajón,0,d),[modelo,color]=ficha(i,j,f)
   cupos.push(cupo(X,Z,a+f*Math.PI,{ocupado:ocupado(i,j,f),modelo,color,reservado:!j&&!f&&i<2}))
  }
 }
 const evitar=[]
 for(let j=0;j<filas;j++)for(const s of [-.95,largo+.95])for(const d of [j*módulo+2.45,(j+1)*módulo-2.45]){
  const [X,,Z]=e.p(s,0,d);evitar.push([X,Z,1.76,4.56,a])
 }
 // La gente entra y sale por el recorrido peatonal junto a la calle transversal.
 const entrada=x<-9700&&id===5?-3:largo+3,[X,,Z]=e.p(entrada,0,filas*módulo-1.2)
 return {id:'dorado'+sector+'.'+k,cupos,evitar,peatonal:[X,Z],suelo:.21}
}
const bloques=new Map(Object.entries(parqueos).map(([sector,lista])=>[sector,lista.map((datos,k)=>bloque(datos,sector,k))]))
export const parqueaderos=[...bloques.values()].flat()
function* autosDelSector(sector){
 for(const {cupos} of bloques.get(sector)??[])for(const c of cupos)
  if(c.ocupado)yield [c.x,c.z,c.a,.209,c.modelo,c.color,0,c]
}
// Los carros de los andenes de la T1 los mueve elDoradoAcceso.js, que sólo existe
// con el interior armado. Desde más lejos se ven estos, quietos en los mismos
// puestos, y se ocultan cuando entran los otros. No chocan: nadie llega hasta
// ellos sin haber armado antes el interior.
function* autosDelAnden(){
 const giro=r=>Math.atan2(Math.cos(r+GIRO),-Math.sin(r+GIRO))
 for(const [i,s] of TAXIS.puestos.entries())if(i!==2){
  const o=carrilLlegadas.en(s,{}),[x,z]=aMundo(o.u-Math.sin(o.r)*TAXIS.d,o.v+Math.cos(o.r)*TAXIS.d)
  yield [x,z,giro(o.r),.187,'grandi10',0xf8ba00,0]
 }
 for(const [i,b] of bahiasSalidas.entries())if(i%3===1){const [x,z]=aMundo(b.u,b.v);yield [x,z,giro(b.r),.187,i%2?'cx5':'grandi10',i%2?0xb7bcbf:0xf8ba00,6.2]}
}
export async function prepararCelda(sector){
 if(sector!=='-38_10')return
 let plazo
 try{
  await Promise.race([
   Promise.all(['cx5','grandi10'].map(prepararModeloAuto)),
   new Promise(resolve=>{plazo=setTimeout(resolve,1000)})
  ])
 }finally{clearTimeout(plazo)}
}
export function obstaculosDorado(sector,rectangulo){
 if(sector==='-39_10'){
  const e=eje(null,...ejeOeste),giro=Math.atan2(ejeOeste[3],ejeOeste[2])
  for(const s of tramosBaranda){
   const [x,,z]=e.p(s+1.25,0,3.25)
   rectangulo(x,z,2.5,.13,giro,6.2)
  }
 }
 for(const [x,z,a,,clave,,nivel,c] of autosDelSector(sector)){
  const caja=datosAuto(clave)?.caja
  rectangulo(x,z,caja?caja[1][0]-caja[0][0]:1.9,caja?caja[1][2]-caja[0][2]:4.2,a,nivel,undefined,c)
 }
}
export {instanciarAutos,respaldo,obstaculosDorado as murosInstitucionales}
function* autosEstacionados(b,T,mats,altura,sector,n){
 yield* instanciarAutos(b,T,mats,altura,autosDelSector(sector),n,respaldo)
 if(sector!=='-38_10'||!b.g||!autoReal('cx5',false)||!autoReal('grandi10',false))return
 const g=new T.Group(),estado=mats.accesoT1??={activo:false,lejanos:null}
 yield* instanciarAutos({g},T,mats,altura,autosDelAnden(),n,respaldo)
 // ciudad.js recorre las mallas del sector una por una: van sueltas, no en un grupo.
 const mallas=[...g.children];for(const o of mallas)b.g.add(o)
 estado.lejanos={get visible(){return mallas[0]?.visible},set visible(v){for(const o of mallas)o.visible=v}}
 estado.lejanos.visible=!estado.activo
}
function* estacionamiento(b,mats,altura,datos,n){
 const [x,z,a,filas,cajones,id]=datos
 const e=eje(b,x,z,Math.cos(a),Math.sin(a),altura)
 const largo=cajones*cajón,ancho=filas*módulo
 // Calzada continua con calles transversales en los extremos de las filas.
 const metros=7,tono=0xa5a7a8
 // Lotes y calles quedan intercalados en la misma rasante. Paños pequeños
 // conservan la cota del MDT y evitan que el adoquín del atlas los atraviese.
 const rasante=(s,d,w,l,c,y=.202)=>{
  const columnas=Math.ceil(w/metros),bandas=Math.ceil(l/metros)
  for(let i=0;i<columnas;i++)for(let j=0;j<bandas;j++){
   e.piso('road',c,s+w*((i+.5)/columnas-.5),y,d+l*((j+.5)/bandas-.5),w/columnas,l/bandas)
  }
 }
 for(let j=0;j<filas;j++){
  rasante(largo/2,(j+.5)*módulo,largo+12,módulo,tono)
  yield
 }
 for(let j=0;j<filas;j++){
  const d=j*módulo
  for(const f of [0,1]){
   const fila=d+f*(fondoCajón+circulación),centro=fila+fondoCajón/2
   rasante(largo/2,centro,largo,fondoCajón,0x969898,.207)
   for(let i=0;i<=cajones;i++){
    const s=i*cajón
    e.piso('paint',0xcccec8,s,.229,centro,.115,fondoCajón)
    if(n===2&&j===0&&!f&&i<2){
     e.piso('paint',0x2f6197,s+cajón/2,.232,centro,2.54,fondoCajón-.2)
     símbolo(b,e,s+cajón/2,centro,.25)
    }
    if(i%12===11)yield
   }
   for(let s=0;s<largo;s+=metros){
    const w=Math.min(metros,largo-s)
    e.piso('paint',blanco,s+w/2,.228,fila+(f?0:fondoCajón),w,.093)
   }
  }
  if(n===2){
   const centro=d+fondoCajón+circulación/2
   for(let s=9;s<largo-2;s+=19){
    const giro=j%2?Math.PI/2:-Math.PI/2
    const [X,,Z]=e.p(s,0,centro)
    flecha(b,eje(b,X,Z,Math.cos(a+giro),Math.sin(a+giro),altura),0,0,1,.232,blanco,1.24)
   }
   // Isletas que rematan la hilera y protegen los peatones de cada giro.
   for(const s of [-.95,largo+.95])for(const dFila of [d+2.45,d+módulo-2.45]){
    e.caja('paving',0xb1aca0,s,.287,dFila,1.76,.21,4.56)
    e.caja('solid',0x65755b,s,.413,dFila,1.38,.08,4.10)
   }
  }
  yield
 }
 if(n!==2)return
 const entrada=datos[0]<-9700&&id===5?-3:largo+3
 // Recorrido peatonal junto a la calle transversal, separado por las islas.
 cruce(e,entrada,ancho-7,3.2,5.4,.232)
 e.piso('paint',blanco,entrada,.233,ancho-1.65,5.8,.22)
 e.piso('paint',0xe5be52,entrada,.232,ancho*.5,.1,ancho-8)
 for(let s=5;s<largo;s+=30)poste(b,e,s,-1.05)
 if(entrada<0)return
 aviso(b,mats,e,id,largo*.59,-2.7,6.45)
 e.caja('paving',0xb9b6a8,largo+6.7,.14,ancho+2.5,1.26,.25,4.5)
 e.caja('solid',0xcecdc4,largo+6.7,1.28,ancho+2.5,1.24,2.1,2.70)
 e.caja('solid',0x526775,largo+6.7,1.64,ancho+3.87,1.06,.69,.08)
 e.caja('solid',0xbfc0b6,largo+6.7,2.45,ancho+2.5,1.66,.19,3.20)
 e.caja('solid',amarillo,largo+4.1,.55,ancho+2.3,.23,1.10,.29)
 e.caja('solid',blanco,largo+2.95,1.08,ancho+2.3,2.38,.11,.09)
 for(let i=0;i<5;i++)e.caja('paint',i%2?0xa83b36:0xece9cb,largo+2+.43*i,1.081,ancho+2.248,.21,.107,.008)
 aviso(b,mats,e,20,largo+4,ancho+4.5,4.2)
 bicis(b,e,largo-7,-3.1)
}

// Mobiliario y marcas en el nivel de llegadas, dentro del lazo de la T1.
function* llegadas(b,mats,altura){
 const e=eje(b,-9844.7,2453.7,-.163,.9866,altura)
 for(let s=7;s<116;s+=9){
  e.caja('solid',amarillo,s,.59,-2.5,.17,1.14,.16)
  e.caja('solid',marco,s,.87,-2.50,.183,.13,.17)
  e.piso('paint',amarillo,s,.094,.3,5,.10)
  if(s%2===1)flecha(b,e,s,5.6,-1)
  yield
 }
 for(const s of [23,61,101])cruce(e,s,3.96,6.7,3.4)
 // Sobre el borde del andén: los carros usan la franja que va hasta la calzada.
 aviso(b,mats,e,8,1.4,1.75,3.6)
 aviso(b,mats,e,9,84,1.75,5.45)
 // Corridas para no tapar las puertas 9 y 11.
 for(const s of [24.5,62,112]){
  const d=-2.8
  e.caja('solid',gris,s,.42,d,2.4,.11,.51)
  e.caja('solid',aluminio,s,.81,d-.225,2.4,.5,.07)
  for(const k of [-.85,.85])e.caja('solid',marco,s+k,.20,d,.11,.39,.56)
  e.caja('solid',cal,s+2.1,.53,d,.41,1.06,.51)
  e.caja('solid',gris,s+2.1,1.08,d,.43,.07,.55)
  yield
 }
}
function* intercambiador(b,mats,altura){
 const e=eje(b,-9554,2534,.986,.166,altura)
 aviso(b,mats,e,5,12,5,6.5)
 for(const x of [-10,22,47]){
  poste(b,e,x,7)
  cruce(e,x,2.3,4.8,3.5)
  yield
 }
}
// Señales elevadas verdes de la entrada. Salidas no lleva postes: la luz sale de la marquesina.
function* accesos(b,mats,altura,sector,n){
 const señal=(x,z,a,y,textos,w=6.6)=>{
  const [ci,cj]=sector.split('_').map(Number)
  if(Math.round(x/256)!==ci||Math.round((z+115)/256)!==cj)return
  const e=eje(b,x,z,Math.cos(a),Math.sin(a),altura)
  b.rod('solid',aluminio,e.p(w/2+3.4,-.1,0),e.p(w/2+3.4,y+1.1*textos.length,0),.2,.15,8)
  for(const h of [.35,1.1*textos.length-.35])b.rod('solid',aluminio,e.p(w/2+3.4,y+h,0),e.p(-w/2+.4,y+h,0),.09,.07,6)
  e.caja('solid',0x1c6b46,0,y+.55*textos.length,.16,w,1.1*textos.length+.12,.12)
  for(const [k,i] of textos.entries())rótulo(b,mats,e,i,0,y+.24+1.1*(textos.length-1-k),.24,w*.95,.66)
 }
 señal(-9356,2521,Math.PI/2+.19,5.6,[2,3]);señal(-9410,2540,Math.PI/2+.19,5.4,[3,5]);señal(-9660,2508,Math.PI/2+.17,5.2,[5])
 yield
}
function* cgac(b,r,n,altura,T){
 yield* cubierta(b,T,r,0xb4ada0,10.4,altura,altura(...r[0]))
 for(const {x,z,u,v,w} of aristas(r)){
  if(w<.15)continue
  const e=eje(b,x,z,u,v,altura)
  franja(b,e,'solid',cal,w/2,0,w,0,10.4)
  for(const y of [1.9,5.3,8.5]){
   vidrio(b,e,w*.5,.08,w,y,1.48,0x5e6e77)
   if(n)for(let s=.49;s<w;s+=.97)franja(b,e,'solid',0x858989,s,.148,.115,y,1.49)
  }
  yield
 }
}
function* torre(b,n){
 const x=-11316.2,z=2206.3,nervios=n===2?14:10
 const p=(a,y,r)=>[x+Math.cos(a)*r,y,z+Math.sin(a)*r]
 const aro=(material,c,y0,r0,y1,r1)=>{
  for(let j=0;j<nervios*2;j++){
   const a=j*Math.PI/nervios,q=(j+1)*Math.PI/nervios
   b.face(material,[p(a,y0,r0),p(a,y1,r1),p(q,y1,r1),p(q,y0,r0)],c)
  }
 }
 aro('solid',0x858986,0,3,75,3)
 aro('solid',0x8c9191,0,13,6.2,13)
 aro('solid',0x6d7476,6.2,13,6.45,5)
 for(let i=0;i<7;i++){
  const y=6+9.9*i,r=12.3-1.04*i+(i>=5?2*(i-4):0)
  const alto=y+9.9,q=12.3-1.04*(i+1)+(i>=4?2*(i-3):0)
  for(let j=0;j<nervios;j++){
   const a=(j+i*.5)*Math.PI*2/nervios,delta=Math.PI/nervios
   for(const signo of [-1,1])b.rod('solid',aluminio,p(a,y,r),p(a+signo*delta,alto,q),.36,.28,5)
  }
  yield
 }
 aro('solid',0x959b9c,74.9,6,77,11.6)
 aro('solid',aluminio,77,11.6,79.6,13.9)
 aro('glass',0x637d8c,79.6,13.9,83.8,15.7)
 aro('solid',0xbdc4c3,83.8,15.7,84.2,15.7)
 aro('solid',0x929797,84.2,15.7,84.35,0)
 for(let j=0;j<nervios*2;j++){
  const a=j*Math.PI/nervios
  b.rod('solid',marco,p(a,79.6,13.92),p(a,83.8,15.72),.065,.065,5)
 }
 for(let j=0;j<5;j++)b.rod('solid',gris,p(j*1.26,84.3,5.6),p(j*1.26,88.5,5.6),.072)
 b.rod('solid',gris,p(0,84.2,0),p(0,88.9,0),.18)
 yield
}
const porSector=new Map([
 ['-39_10',new Set([t1])],
 ['-38_10',new Set([2202879489,2202879490])],
 ['-38_11',new Set([2202883584,2202883585,2202883587,2202883589,2202883590,2202883591,2202883593])],
 ['-37_10',new Set()],
 ['-35_10',new Set([2203878912,t2])],
 ['-34_10',new Set([2204218881])],
 ['-39_11',new Set([2202564097])],
 ['-44_9',new Set([2201122305])]
])
export function sustituye(id,sector,n){
 return porSector.get(sector)?.has(id)??false
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const sector=t.id
 if(!porSector.has(sector))return
 materiales(T,mats)
 if(n)rotular(T,mats)
 for(const [id,,,r] of d[1]){
  if(!sustituye(id,sector,n))continue
  if(id===t1||id===t2)yield* terminal(b,r,n,altura,T,mats,id===t1)
  else if(id===2201122305)yield* cgac(b,r,n,altura,T)
  else if(auxiliares.has(id)||hangares.has(id))yield* nave(b,r,n,altura,T,auxiliares.has(id))
 }
 if(sector==='-44_9')yield* torre(b,n)
 if(n)for(const datos of parqueos[sector]??[])yield* estacionamiento(b,mats,altura,datos,n)
 if(n)yield* autosEstacionados(b,T,mats,altura,sector,n)
 if(n)yield* accesos(b,mats,altura,sector,n)
 if(n===2&&sector==='-38_10')yield* llegadas(b,mats,altura)
 if(n===2&&sector==='-37_10')yield* intercambiador(b,mats,altura)
}

// Los árboles del atlas se midieron al nivel del suelo. Retirar sólo las
// copas que atraviesan el tablero de Salidas o su isla central.
export function arboladoOnce(id,d){
 if(id==='-38_10'||id==='-39_10')bahiasT1(id,d)
 const ejes=d[0].filter(v=>v[2]==='Salidas'&&v[6]===1)
 if(!ejes.length)return
 d[3]=d[3].filter(([x,z])=>!ejes.some(([w,,,p])=>{
  for(let j=1;j<p.length;j++){
   const [a,b]=p[j-1],u=p[j][0]-a,v=p[j][1]-b
   const t=Math.min(1,Math.max(0,((x-a)*u+(z-b)*v)/(u*u+v*v||1)))
   if((x-a-t*u)**2+(z-b-t*v)**2<(w/100+2.1)**2)return true
  }
  return false
 }))
}
// Bahías de Llegadas. La calle de abajo tenía ahí andén y pasto; la calzada se
// ensancha hacia la terminal con franjas que siguen el carril de elDoradoAccesoVias.js.
// Cada franja mide menos de 56 m y no comparte nodos con la red, así que el
// tráfico del juego ni nace en ella ni la toma: sólo cambia el pavimento.
// Los dos recorridos de peatones del frente pasaban por la fila de taxis: ese
// andén ya lo ocupan los viajeros. Los puntos de aceras vienen en decímetros.
function bahiasT1(id,d){
 const enFrente=([x,z])=>{const [u,v]=aLocal(x,z);return u>-1&&u<250&&v>-27&&v<120&&(v<-1&&u>8||u<16)}
 d[4]=d[4].filter(p=>!p.every(([x,z])=>enFrente([x/10,z/10])))
 // El paradero queda en el andén de las bahías, junto a los buses.
 d[5]=d[5].filter(([,x,z])=>!enFrente([x/10,z/10]))
 if(id!=='-38_10')return
 const franja=(a,b,desvio,cm)=>{
  const p=[];for(let s=a;;s=Math.min(b,s+3.5)){const o=carrilLlegadas.en(s,{});p.push(aMundo(o.u-Math.sin(o.r)*desvio,o.v+Math.cos(o.r)*desvio));if(s>=b)break}
  d[0].push([cm,0,'Llegadas',p,1,undefined,undefined])
 }
 const c=carrilLlegadas,tramos=[[c.cerca(226,-16.6),c.cerca(47,-16.6),1.8,232],[c.cerca(49,-16.6),c.cerca(10.4,14),1.45,240],[c.cerca(10.4,12),c.cerca(10.3,104),2.25,205]]
 for(const [desde,hasta,desvio,cm] of tramos){
  const n=Math.ceil((hasta-desde)/46),l=(hasta-desde)/n
  for(let i=0;i<n;i++)franja(desde+i*l-(i?.6:0),desde+(i+1)*l+.6,desvio,cm)
 }
}
