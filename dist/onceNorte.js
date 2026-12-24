import {T} from './render.js'
import {entrepiso} from './edificios.js'
import {arbustoOnce} from './arborizacion.js'

// Fachadas de las manzanas de Carrera 11 entre calles 107 y 119.
// Cada id corresponde a una huella catastral del costado inmediato de la vía.
export const reemplazosOnceNorte=new Set([
 1233965212,2068987381,482206980,98158772,2110044050,1239168599,
 1438856934,1572492910,500632761,525768979,570623123,
 474640427,708248903,138393027,502383413,273224658,1340998062,1894452223,
 650234587,1726872664,
 360607753,185611857,1236635656,1564961057,355094830,176848581,
 474883441,90344833,833875831,1599405721,910051702,
 2103872939,454416449,1141625718,1883979903,525924951,2059251537,
 1941975861,2144415405,554784445,987672091,253967590,1061384287,
 1164947982,1895804901
])

const min=Math.min,max=Math.max,hypot=Math.hypot
const fachadas=[
 // caliza bogotana y carpintería oscura
 {muro:0xc9c0ae,zocalo:0x776c5c,marco:0x514d47,vidrio:0x52636a,remate:0xddd4c3,tipo:0},
 // estuco marfil, balcones de concreto y vidrio gris verdoso
 {muro:0xd9d4c8,zocalo:0x9b958a,marco:0x626763,vidrio:0x596c70,remate:0xbeb8ab,tipo:1},
 // ladrillo oscuro de tono vino, juntas y dinteles de piedra clara
 {muro:0x824b3c,zocalo:0x5e4a40,marco:0x393b3b,vidrio:0x4b5c63,remate:0xb39c82,tipo:2},
 // bloque moderno de piedra gris y ventanas corridas
 {muro:0xaaa99f,zocalo:0x5a5d5b,marco:0x44494b,vidrio:0x4d6168,remate:0xd0cfc6,tipo:3},
 // estuco arena y balcones de baranda metálica
 {muro:0xc9b49a,zocalo:0x776756,marco:0x514a42,vidrio:0x59666a,remate:0xe0d1bd,tipo:4},
 // ladrillo claro, cuerpos blancos y ventanería vertical
 {muro:0xb78363,zocalo:0x66584e,marco:0x4b4c49,vidrio:0x53676b,remate:0xe0d4c5,tipo:5},
 // oficina en vidrio azulado con bandas de concreto
 {muro:0x858e8d,zocalo:0x4a5151,marco:0x343b3d,vidrio:0x49636d,remate:0xbfc8c5,tipo:6}
]

function semilla(id){let x=Math.imul(id>>>0,0x45d9f3b)>>>0;x=Math.imul(x^(x>>>16),0x45d9f3b)>>>0;return (x^(x>>>16))>>>0}

function paño(b,material,color,q,signo,uv){
 if(signo>0){
  q.reverse()
  if(uv)uv=[...uv.slice(6),...uv.slice(4,6),...uv.slice(2,4),...uv.slice(0,2)]
 }
 b.face(material,q,color,uv)
}

export function* onceNorte(b,t,n,d){
 if(n!==2||!d?.[1]?.length)return
 for(const predio of d[1]){
  const [id,pisos,uso,ring,frentes]=predio
  if(!reemplazosOnceNorte.has(id)||!ring||ring.length<3)continue
  if(id===1233965212||id===987672091){
   yield* esquina119(b,predio)
   continue
  }
  const seed=semilla(id),apariencia=fachadas[seed%fachadas.length],{muro,zocalo,marco,vidrio,remate,tipo}=apariencia
  const nPisos=max(1,Math.round(pisos)),planta=entrepiso(id,uso)
  const techo=.43+planta*nPisos
  const pol=ring.map(([x,z])=>new T.Vector2(x,z))
  const signo=T.ShapeUtils.area(pol)>=0?1:-1
  const indices=[...(frentes??[])]
  for(let i=0;i<ring.length;i++){
   const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length]
   if(!indices.includes(i)&&hypot(x-X,z-Z)>5&&
    (signo*(Z-z)*(635-(x+X)*.5)>0||Math.abs(x-X)>8))indices.push(i)
  }
  let entrada=-1,ancho=0
  // El montador aplica el relieve al final, también a jambas y cubiertas.
  for(let k=0;k<ring.length;k++){
   const j=(k+1)%ring.length,[x,z]=ring[k],[X,Z]=ring[j],L=hypot(X-x,Z-z)
   if(L<.001)continue
   if(indices.includes(k)&&L>ancho){entrada=k;ancho=L}
   const piel=tipo===2?'clay':tipo===5?'brick':'cement'
   const mat=tipo===2?0xb9a798:tipo===5?0xdac4b0:muro
   const paso=tipo===2||tipo===5?3.04:6.6
   paño(b,piel,mat,[[x,-.48,z],[X,-.48,Z],[X,techo,Z],[x,techo,z]],signo,[0,0,L/paso,0,L/paso,techo/paso,0,techo/paso])
  }
  for(const tri of T.ShapeUtils.triangulateShape(pol,[])){
   b.face('solid',tri.reverse().map(i=>[ring[i][0],techo,ring[i][1]]),remate)
  }
  yield
  for(const k of indices){
   if(k<0||k>=ring.length)continue
   const [x,z]=ring[k],[X,Z]=ring[(k+1)%ring.length],dx=X-x,dz=Z-z,L=hypot(dx,dz)
   // Los frentes catastrales largos miran a la carrera; las testeras cortas
   // sólo reciben ventanas, sin marquesinas ni balcones que invadan la acera.
   if(L<2.8)continue
   const tx=dx/L,tz=dz/L,nx=signo*tz,nz=-signo*tx
   const P=(s,y,o=0)=>[x+tx*(s+L/2)+nx*o,y,z+tz*(s+L/2)+nz*o]
   const cara=(mat,color,s0,s1,y0,y1,o=.055)=>{
    const q=[P(s0,y0,o),P(s1,y0,o),P(s1,y1,o),P(s0,y1,o)]
    paño(b,mat,color,q,signo)
   }
   const caja=(mat,c,a,y,o,w,h,d)=>{
    const [X,,Z]=P(a,y,o)
    b.box(mat,c,X,y,Z,w,h,d,Math.atan2(tz,tx))
   }
   const bays=max(1,min(13,Math.round(L/([3.08,3.86,3.45,4.1,3.74,2.84,4.46][tipo])))),w=L/bays
   const principal=k===entrada&&L>3.2,puerta=Math.floor(bays*(seed%2?.35:.6))
   if(nPisos>1){
    caja('cement',remate,0,techo,.08,L,.26,.44)
    caja('solid',marco,0,techo+.16,.11,L,.064,.51)
    if([1,3,4].includes(tipo))for(let j=0;j<=bays;j+=2)
     caja('cement',tipo===3?marco:remate,j*w-L/2,techo/2,.13,.23,techo-.12,.29)
   }
   // Zócalo pétreo y cornisa de cada predio; no se tiende por las esquinas.
   cara('solid',zocalo,-L/2,L/2,.16,.48,.09)
   if(nPisos>2)cara('solid',remate,-L/2-.02,L/2+.02,techo-.2,techo+.06,.12)
   for(let f=0;f<nPisos;f++){
    const lo=.57+f*planta,hi=min(techo-.24,lo+(uso===2?1.62:1.48))
    for(let bay=0;bay<bays;bay++){
     const s=-L/2+(bay+.5)*w,windowW=min(w-.17,max(.62,w*[.62,.72,.58,.88,.65,.51,.94][tipo]))
     if(f===0&&principal&&bay===puerta){
      const ancho=min(w-.23,3.2)
      cara('glass',0x304551,s-ancho/2,s+ancho/2,.23,2.6,.18)
      for(const j of [-1,1]){
       caja('cement',zocalo,s+j*ancho/2,1.42,.25,.18,2.64,.48)
       caja('steel',0xb9a776,s+j*.09,1.34,.28,.036,.68,.08)
      }
      caja('solid',marco,s,1.39,.21,.052,2.42,.08)
      caja('solid',marco,s,2.73,.53,ancho+.4,.19,1.16)
      caja('solid',0x96755b,s,2.62,.57,ancho+.18,.054,1.03)
      for(const j of [-1,1])caja('solid',0xf3dfb4,s+j*ancho*.33,2.587,.76,.14,.025,.14)
      continue
     }
     const isShop=f===0&&(uso===2||uso===3||uso===4||uso===7)
     const isGlass=tipo===6||tipo===3
     const y0=isShop?.49:lo+(isGlass?-.12:.16),y1=isShop?planta-.21:isGlass?lo+planta-.61:hi+.12
     cara('glass',vidrio,s-windowW/2,s+windowW/2,y0,y1,.11)
     // Jambas, dintel y alféizar grueso de piedra o concreto.
     const border=tipo===6?marco:remate
     cara('solid',border,s-windowW/2-.045,s-windowW/2+.035,y0-.035,y1+.045,.14)
     cara('solid',border,s+windowW/2-.035,s+windowW/2+.045,y0-.035,y1+.045,.14)
     cara('solid',border,s-windowW/2-.04,s+windowW/2+.04,y0-.035,y0+.035,.15)
     cara('solid',border,s-windowW/2-.04,s+windowW/2+.04,y1-.035,y1+.04,.15)
     const montantes=isGlass?4:tipo===5?2:3
     for(let m=1;m<montantes;m++){
      const u=s-windowW/2+windowW*m/montantes
      cara('solid',marco,u-.022,u+.022,y0,y1,.155)
     }
     // Balcones alternados en vivienda. Las barandas son de concreto o
     // vidrio ahumado y cambian entre predios, evitando una retícula repetida.
     const balcon=(tipo===1||tipo===2||tipo===4||tipo===5)&&f>0&&((bay+f+(seed%3))%3!==0)&&nPisos<=8
     if(balcon){
      const bw=min(2.15,windowW*.86),a=s-bw/2,e=s+bw/2,y=lo+.12,o=.78
      caja('cement',remate,s,y,.41,bw+.09,.145,.84)
      for(const lado of [-1,1]){
       caja('solid',marco,s+lado*bw/2,y+.82,.42,.046,.055,.79)
       caja('solid',marco,s+lado*bw/2,y+.45,.41,.038,.74,.037)
      }
      if((seed+bay*3+f)%7===0){
       caja('solid',0x745844,s,y+.19,.57,.9,.27,.32)
       for(const u of [-.25,.23]){
        const [X,,Z]=P(s+u,0,.57)
        arbustoOnce(b,X,Z,.52,y+.31)
       }
      }
      if(tipo!==4)cara('glass',vidrio,a,e,y+.1,y+.82,o+.03)
      cara('solid',marco,a,e,y+.79,y+.84,o+.05)
      const postes=max(2,Math.floor(bw/(tipo===4?.16:.68)))
      for(let m=0;m<=postes;m++){
       const u=a+bw*m/postes
       cara('solid',marco,u-.018,u+.018,y+.06,y+.83,o+.06)
      }
     }else if(f>0&&tipo!==6){
      // Alféizar en relieve y antepecho opaco para separar las plantas.
      cara('solid',zocalo,s-windowW/2-.08,s+windowW/2+.08,lo+.04,lo+.19,.19)
     }
    }
    if(f%2===1)yield
    // Banda de losa continua en los edificios de oficina; en vivienda queda
    // interrumpida por los balcones y por el ritmo individual de cada vano.
    if(tipo===6&&f<nPisos-1)cara('solid',remate,-L/2,L/2,lo+1.83,lo+2.02,.20)
   }
   // Pilastras sólo en los cuerpos bajos de uso comercial y portales legibles.
   if(nPisos<=3&&(uso===2||uso===3||uso===4||uso===7)){
    for(let bay=0;bay<=bays;bay++){
     const s=-L/2+bay*w
     cara('solid',marco,s-.045,s+.045,.2,min(techo,3.1),.19)
    }
    cara('solid',remate,-L/2-.08,L/2+.08,min(techo,3.12),min(techo,3.22),.22)
   }
  }
  yield
 }
}

// Calle 119, vista hacia los cerros. El edificio norte gira los miradores
// hacia la esquina y retrocede en la cubierta. El del sur tiene ventanas
// corridas sobre un portal retranqueado y una terraza ligera.
function* esquina119(b,[id,,,ring]){
 const norte=id===1233965212,pisos=norte?8:5,paso=norte?3.03:3.14
 const pol=ring.map(p=>new T.Vector2(...p)),signo=T.ShapeUtils.area(pol)>0?1:-1
 const claro=0xf4f3ed,oscuro=0x37363b,piedra=0x787575,marco=0x342d2b
 const pieza=(x,y,z,w,h,d,c,m='solid',ang=0)=>b.box(m,c,x,y,z,w,h,d,ang)
 const techo=pisos*paso+.3
 for(const tri of T.ShapeUtils.triangulateShape(pol,[]))
  b.face('solid',tri.reverse().map(i=>[ring[i][0],techo,ring[i][1]]),piedra)
 for(let i=0;i<ring.length;i++){
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=hypot(X-x,Z-z)
  if(l<.02)continue
  const u=(X-x)/l,v=(Z-z)/l
  const P=(s,h,d)=>[x+u*s+signo*v*d,h,z+v*s-signo*u*d]
  const panel=(a,e,y,Y,o,c,m='solid')=>paño(b,m,c,[P(a,y,o),P(e,y,o),P(e,Y,o),P(a,Y,o)],signo,
   [0,0,(e-a)/3,0,(e-a)/3,(Y-y)/3,0,(Y-y)/3])
  const saliente=(s,y,o,w,h,d,c,m='solid')=>pieza(...P(s,y,o),w,h,d,c,m,Math.atan2(v,u))
  const gris=norte&&(i%4===1||i===22||i===16)
  panel(0,l,-.45,techo,0,norte?(gris?piedra:claro):0xdfb6a6,norte?'solid':'clay')
  saliente(l/2,techo,.035,l,.16,.21,gris?oscuro:piedra)
  if(l<1.45)continue
  for(let f=0;f<pisos;f++){
   const y=.3+paso*f,margen=norte?min(.16,l*.1):1.26
   const a=margen,e=l-margen
   const alto=f===0?2.39:norte?1.61:1.38
   const base=y+(f===0?.02:.57)
   const vanos=norte?1:2
   for(let j=0;j<vanos;j++){
    const s=a+(e-a)*j/vanos+(j?.55:0),t=a+(e-a)*(j+1)/vanos-(j===0&&!norte?.55:0)
    const count=Math.ceil((t-s)/(norte?1.78:2.19))
    panel(s-.06,t+.06,base-.08,base+alto+.08,.047,marco)
    for(let r=0;r<count;r++){
     const w=(t-s)/count
     panel(s+w*r+.035,s+w*(r+1)-.035,base,base+alto,.075,
      [0x484243,0x595152,0x504b4b,0x615b57][(r+i+f*3)%4],'glass')
    }
    saliente((s+t)/2,base-.1,.11,t-s+.1,.084,.24,oscuro)
   }
   if(gris&&f>0){
    saliente(l/2,y+.04,.18,l,1.08,.38,piedra)
    for(let r=0;r<6;r++)panel(0,l,y-.43+.17*r,y-.40+.17*r,.378,0x514f50)
   }
  }
  if(norte&&l>9){
   const s=l*.44
   saliente(s,techo/2,.38,2.65,techo,.83,oscuro)
   for(let f=0;f<pisos;f++)panel(s-1.17,s+1.17,.52+f*paso,3.06+f*paso,.82,0x343034,'glass')
  }
  if(i%5===0)yield
 }
 if(norte){
  for(const [x,z] of [[663,-2917],[662.7,-2964]]){
   for(let k=0;k<3;k++){
    const y=techo+k*1.25,w=14.4-k*3.6
    pieza(x,y+.64,z,w,1.28,w,0x544f50,'glass',.76)
    pieza(x,y+.05,z,w+.36,.14,w+.36,oscuro,'solid',.76)
    for(const j of [-1,1])for(let r=0;r<6;r++){
     const a=w*j*.5,c=w*(r/5-.5)
     pieza(x+.725*a-.689*c,y+.65,z+.689*a+.725*c,.085,1.34,.085,marco)
    }
   }
  }
  // Jardín sobre el antepecho, con verja doblada en chaflán.
  pieza(657,.193,-2904.8,17.8,.092,8.3,0x61753c)
  pieza(649.54,.194,-2924.2,4.35,.086,30.4,0x61753c)
  for(const [x,z,X,Z] of [[647,-2942,647.6,-2905],[647.6,-2905,652,-2900.8],[652,-2900.8,674,-2901.4]]){
   const l=hypot(X-x,Z-z),a=Math.atan2(Z-z,X-x)
   const barra=(y,w,h,d,c)=>pieza((x+X)/2,y,(z+Z)/2,w,h,d,c,'solid',a)
   barra(.37,l,.41,.29,0x775548)
   for(const y of [.64,1.84,2.04])barra(y,l,.065,.073,oscuro)
   for(let j=0;j<l/.164;j++){
    const s=j*.164/l
    pieza(x+(X-x)*s,1.34,z+(Z-z)*s,.038,1.61,.038,0x222522)
   }
   for(let j=1;j<l;j+=2.35)arbustoOnce(b,x+(X-x)*j/l+1.51,z+(Z-z)*j/l-1.43,1.68+.4*Math.cos(j))
   yield
  }
 }else{
  for(let k=0;k<7;k++){
   pieza(651+2.91*k,techo+1.11,-2878.2,.09,2.25,.09,oscuro)
   pieza(651+2.91*k,techo+2.23,-2876.7,.1,.1,3.14,oscuro)
  }
  pieza(659.73,techo+2.31,-2876.7,17.63,.072,3.25,0xd3ccbc)
  pieza(658.9,3.19,-2879.7,6,.21,2.37,0xb9b1a3)
  for(let i=0;i<4;i++)pieza(658.9,.21+i*.085,-2881.56+i*.36,4.2,.16,.365,0xbab6ae)
  for(let j=0;j<11;j++)if(j<4||j>6)arbustoOnce(b,650+j*1.86,-2880.7,.94)
 }
}
