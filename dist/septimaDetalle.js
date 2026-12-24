import {entrepiso} from './edificios.js'
import {altura} from './relieve.js'
// Refuerzo geométrico LOD2 de los frentes de la Carrera Séptima entre las
// calles 69 y 120. Las mallas catastrales, alturas y fachadas base permanecen
// a cargo de edificios.js; este módulo sólo superpone piezas de primer plano.
const ruta=[
 [837.8,2730],[860.5,2505],[852.5,2280],[871.9,2055],[906.4,1830],
 [979.6,1605],[1049.7,1380],[1109.2,1155],[1178.5,930],[1180.8,705],
 [1173.2,480],[1164,255],[1163.2,30],[1178,-195],[1263.8,-420],
 [1224.2,-645],[1259.1,-870],[1285,-1095],[1277.5,-1320],[1268,-1545],
 [1245.6,-1770],[1174.2,-1995],[1126.6,-2220],[1097.8,-2445],
 [1068.1,-2670],[1083,-2895]
]
const abs=Math.abs, min=Math.min, max=Math.max, hypot=Math.hypot
const paleta=[0x272b2d,0x343638,0x635348,0x87745f,0x43535a,0x68706d]
const materialVidrio=[0x52646b,0x46565d,0x687b80,0x3d4b50]

function distanciaRuta(x,z){
 let mejor={d:Infinity,ux:0,uz:1}
 for(let i=0;i<ruta.length-1;i++){
  const a=ruta[i],c=ruta[i+1],dx=c[0]-a[0],dz=c[1]-a[1],l2=dx*dx+dz*dz
  const q=max(0,min(1,((x-a[0])*dx+(z-a[1])*dz)/l2))
  const d=hypot(x-a[0]-q*dx,z-a[1]-q*dz)
  if(d<mejor.d){const l=Math.sqrt(l2);mejor={d,ux:dx/l,uz:dz/l}}
 }
 return mejor
}

// Los ids de reemplazo se dejan vacíos: todos los detalles son aditivos y
// se apoyan en la silueta original del predio.
export const reemplazosSeptima=new Set()

export function* septimaDetalle(lote,t,n,d){
 if(n!==2||!d?.[1]?.length||t.i<3||t.i>5||t.j< -11||t.j>11)return
 const semilla=id=>((Math.imul(id>>>0,0x45d9f3b)>>>0)%997)/997
 let piezas=0
 for(const predio of d[1]){
  const [id,pisos,uso,ring,frentes]=predio
  if(!ring||ring.length<3||!frentes?.length||pisos<1)continue
  const puntos=ring
  const variacion=semilla(id),area=puntos.reduce((s,p,k)=>{
   const q=puntos[(k+1)%puntos.length];return s+p[0]*q[1]-q[0]*p[1]
  },0)
  const sentido=area>=0?1:-1,paso=entrepiso(id,uso)
  // Las piezas deben seguir las plantas horizontales, incluso en ladera.
  let b
  for(const indice of frentes){
   const a=puntos[indice],c=puntos[(indice+1)%puntos.length]
   if(!a||!c)continue
   const dx=c[0]-a[0],dz=c[1]-a[1],L=hypot(dx,dz)
   if(L<5)continue
   const tx=dx/L,tz=dz/L,mx=(a[0]+c[0])*.5,mz=(a[1]+c[1])*.5
   const nrx=sentido*tz,nrz=-sentido*tx
   // El frente se reconoce por su proximidad y paralelismo con el trazado
   // muestreado; así las fachadas de las calles transversales no se alteran.
   const eje=distanciaRuta(mx,mz)
   if(eje.d>31||abs(tx*eje.ux+tz*eje.uz)<.72)continue
   if(!b){
    const cotas=ring.map(([x,z])=>altura(x,z)),lo=min(...cotas),hi=max(...cotas)
    const medio=(lo+hi)/2,planta=max(3.4,min(pisos*2.9,hi-lo+1.4))
    b=Object.create(lote)
    b.face=(m,q,c,uv)=>lote.face(m,q.map(([x,y,z])=>[x,y+(medio-altura(x,z))*min(1,max(0,(y-.16)/planta)),z]),c,uv)
   }
   const negocios=(d[6]||[]).filter(([x,z])=>{
    const u=max(-L/2,min(L/2,(x-mx)*tx+(z-mz)*tz))
    return hypot(x-mx-u*tx,z-mz-u*tz)<2.8
   })
   const accesos=(b.accesos||[]).filter(([x,z,u,v])=>{
    const s=(x-mx)*tx+(z-mz)*tz
    return abs(s)<L/2+.2&&abs((x-mx)*nrx+(z-mz)*nrz)<.58&&abs(u*tx+v*tz)>.88
   })
   const P=(s,y,o)=>[mx+tx*s+nrx*o,y,mz+tz*s+nrz*o]
   const caja=(color,s,y,o,w,h,prof,ang=0)=>b.box('solid',color,...P(s,y,o),w,h,prof,Math.atan2(tz,tx)+ang)
   const paño=(s,y,w,h,o,color,mat='solid')=>{
    if(w<.08||h<.08)return
    let q=[P(s-w/2,y-h/2,o),P(s+w/2,y-h/2,o),P(s+w/2,y+h/2,o),P(s-w/2,y+h/2,o)]
    const nx=-(q[1][2]-q[0][2]),nz=q[1][0]-q[0][0]
    if(nx*nrx+nz*nrz<0)q.reverse()
    b.face(mat,q,color)
   }
   const losa=(s,y,w,fondo,o,color)=>{
    const q=[P(s-w/2,y,o),P(s+w/2,y,o),P(s+w/2,y,o+fondo),P(s-w/2,y,o+fondo)]
    const nx=-(q[1][2]-q[0][2]),nz=q[1][0]-q[0][0]
    if(nx*nrx+nz*nrz>0)q.reverse()
    b.face('paving',q,color)
   }
   const oscuro=0x292d2e,marco=variacion>.54?0x383b3b:0x6b6258
   const bays=max(1,Math.min(9,Math.floor(L/(pisos>=7?4.2:3.35)))),bw=L/bays
   // Planta baja: acceso, escaparate, persiana o vestíbulo de oficina.
   if(uso===2||uso===3||uso===4||uso===7){
    const banda=uso===2?0x343b3d:uso===4?0x6c675d:uso===7?0x59645d:paleta[Math.floor(variacion*paleta.length)]
    const altoRotulo=uso===2?3.22:3.05
    // Los comercios censados ya tienen escaparate, rótulo y carpintería
    // propios en locales.js; conservar ese paño libre para sus marcas.
    if(!negocios.length)paño(0,altoRotulo,L-.18,.42,.095,banda)
    paño(0,.30,L-.15,.19,.105,0x59564f)
    for(let k=0;k<bays;k++){
      const s=-L/2+(k+.5)*bw,w=bw-.34
      if(!negocios.length){
       // Montantes en los paños acristalados, sin inventar puertas: la hoja
       // real la determina el modelo catastral y el acceso peatonal validado.
       for(const x of [-.5,.5])caja(marco,s+x*w*.48,1.39,.151,.052,2.02,.065)
       caja(0xaaa18e,s,.36,.16,w+.05,.075,.19)
      }
    }
    // Vestíbulo real del predio: sólo se marca si edificios.js registró un
    // acceso peatonal en este mismo lindero; no se añaden puertas ficticias.
    for(const [x,z,u,v,w] of accesos){
     const s=(x-mx)*tx+(z-mz)*tz,ancho=min(1.7,max(.95,2*w))
     losa(s,.333,ancho,.68,.19,0xc4bcad)
     losa(s,.338,ancho,.07,.80,0xa89d8b)
    }
    // Alero o marquesina con soportes finos; cada frente elige su color.
    if(!negocios.length&&variacion>.19&&L>8){
     const color=[0x9d392c,0xc4b69d,0x4c625b,0x343b3d][Math.floor(variacion*4)]
     caja(color,0,3.31,.66,L-.42,.12,.88)
     for(const s of [-L*.36,L*.36])caja(0x454541,s,2.94,.54,.055,.73,.055)
     for(let k=-4;k<=4;k++)if(abs(k)<4)caja(color,k*(L/10),3.31,.666,L/22,.124,.91)
    }
    // Fachada de oficina: jambas y viseras horizontales que rompen el paño.
    if(uso===2&&pisos>=4){
     const tope=Math.min(pisos,11)
     for(let f=1;f<tope;f++){
      const y=.16+f*paso
      caja(f%3===0?0xa9a291:marco,0,y,.13,L-.22,.075,.22)
      if(f%2===0)for(let k=0;k<=bays;k++)caja(0x77786f,-L/2+k*bw,y+1.22,.14,.055,2.43,.065)
     }
    }
   }else if(uso===1||uso===5){
    // Vivienda: balcones cortos y diferenciados, no una retícula corrida.
    const cantidad=Math.min(5,bays),separacion=L/cantidad,fachada=variacion>.5?0x8a5140:0x837968
    for(let f=1;f<Math.min(pisos,9);f++){
     const y=.16+f*paso
     for(let k=0;k<cantidad;k++){
      if(((k+f+Math.floor(variacion*11))%3)!==0)continue
      const s=-L/2+(k+.5)*separacion,w=Math.min(2.25,separacion*.68),o=.42
      caja(fachada,s,y-.12,o,w,.105,.82)
      paño(s,y+.78,w-.12,1.34,.115,materialVidrio[(id+k+f)&3],'glass')
      caja(marco,s,y+.16,o+.43,w,.065,.07)
      caja(marco,s,y+.79,o+.43,w,.055,.07)
      for(let j=0;j<=3;j++)caja(marco,s-w*.5+j*w/3,y+.48,o+.43,.034,.59,.04)
     }
    }
    // Cornisa o bajante para individualizar cada bloque de ladrillo/piedra.
    if(pisos>1){
     const tono=variacion>.5?0xa88c71:0xbbb5a8
     caja(tono,0,.44,.13,L-.12,.11,.22)
     for(const s of [-L*.47,L*.47])caja(0x594e45,s,Math.min(13,pisos*2.86),.095,.075,Math.min(13,pisos*2.86),.095)
    }
   }else{
    // Cerramiento institucional, hotelero o de equipamiento: zócalo y pilastras.
    paño(0,.43,L-.1,.48,.105,0x777267)
    const columnas=Math.max(2,Math.floor(L/4.8))
    for(let k=0;k<=columnas;k++){
     const s=-L/2+L*k/columnas
     caja(variacion>.5?0xb3aa98:0x675f53,s,Math.min(5,pisos*2.8)*.5,.19,.18,Math.min(5,pisos*2.8),.19)
    }
    caja(0x4b4c49,0,3.04,.24,L,.16,.31)
   }
   // Dos hitos de la ruta: una torre de oficinas sobria cerca de la 90 y
   // el bloque de ladrillo escalonado del remate sur, con silueta propia.
   if(id===884426816&&pisos>=6){
    const alto=pisos*paso
    caja(0xb8b3a7,0,4.25,.47,L+.24,.24,1.18)
    for(let k=0;k<=Math.min(8,bays+2);k++){
     const s=-L/2+L*k/Math.min(8,bays+2)
     caja(k%3===0?0x77756e:0xc2bdad,s,alto*.52,.12,.16,alto,.20)
    }
    for(let f=1;f<Math.min(pisos,8);f++)caja(0xa9a495,0,.16+f*paso,.13,L,.075,.23)
   }
   if(id===1845555984&&pisos>=5){
    const alto=pisos*paso
    caja(0x743d30,0,.55,.18,L+.12,.28,.35)
    for(let k=0;k<=Math.max(2,bays);k++){
     const s=-L/2+L*k/Math.max(2,bays)
     caja(0x713d30,s,alto*.51,.17,.22,alto,.31)
    }
    for(let f=1;f<Math.min(pisos,7);f++){
     const y=.16+f*paso
     caja(0xb78d70,0,y,.58,L-.2,.095,.83)
     caja(0x693c31,0,y+.16,.61,L-.22,.055,.12)
    }
    caja(0x443a32,0,alto+.14,.24,L+.25,.24,.45)
   }
   piezas++;yield
  }
 }
 return piezas
}
