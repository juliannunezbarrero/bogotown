import {arbustoOnce} from './arborizacion.js'
import {T,mats} from './render.js'

// Esquina de la 88. La rasante se suma al asentar la celda. El muro y su
// colisión se trazan desde la misma esquina, dejando libre el sendero.
const esquina=447.75,frente=627.76,largo=78.25
export function murosVirrey(rect){
 rect(frente-.19,esquina-largo/2,.38,largo)
 rect(frente-11.5,esquina-.19,23,.38)
 rect(630.32,442.88,.64,.82)
}

function lienzo(nombre,w,h,pintar,repetir=false){
 if(mats[nombre])return
 const c=document.createElement('canvas');c.width=w;c.height=h
 pintar(c.getContext('2d'))
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 if(repetir)map.wrapS=T.RepeatWrapping
 mats[nombre]=new T.MeshLambertMaterial({map,side:T.DoubleSide,alphaTest:.32})
}
function piedra(g){
 // Celdas de Voronoi periódicas. Los bordes comparten junta de mortero
 // pero cada laja tiene un bisel iluminado y vetas de color propias.
 let seed=88
 const azar=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const puntos=[]
 for(let j=-1;j<=8;j++)for(let i=0;i<24;i++)puntos.push([(i+azar())*64,(j+azar())*64])
 g.fillStyle='#74695a';g.fillRect(0,0,1536,512)
 for(const [x,y] of puntos){
  let pol=[[-119,-119],[119,-119],[119,119],[-119,119]]
  for(const [a,b] of puntos){
   const u=a-x-1536*Math.round((a-x)/1536),v=b-y,k=(u*u+v*v)/2
   if(k===0||k>17000)continue
   const rest=[]
   for(let i=0;i<pol.length;i++){
    const A=pol[i],B=pol[(i+1)%pol.length]
    const f=A[0]*u+A[1]*v-k,h=B[0]*u+B[1]*v-k
    if(f<=0)rest.push(A)
    if((f<0)!==(h<0)){
     const t=f/(f-h);rest.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t])
    }
   }
   pol=rest
  }
  const color=['#dec89e','#d8c8b2','#e6ddc5','#cbbda3','#dec193','#d2c8b5','#bfae8e','#d6b277'][Math.floor(azar()*8)]
  for(const dx of x<110?[0,1536]:x>1426?[0,-1536]:[0]){
   g.beginPath()
   pol.forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](x+dx+a*.96,y+b*.96))
   g.closePath();g.lineJoin='round';g.fillStyle=color;g.fill()
   g.strokeStyle='#564e4355';g.lineWidth=2;g.stroke()
   for(let i=0;i<pol.length;i++){
    const [a,b]=pol[i],[c,d]=pol[(i+1)%pol.length]
    g.beginPath();g.moveTo(x+dx+a*.9,y+b*.9);g.lineTo(x+dx+c*.9,y+d*.9)
    g.lineWidth=2.6;g.strokeStyle=c>a?'#fff7e481':'#71533155';g.stroke()
   }
  }
 }
 const humedad=g.createLinearGradient(0,325,0,512)
 humedad.addColorStop(0,'#42413000');humedad.addColorStop(.73,'#494d3c50');humedad.addColorStop(1,'#333426ae')
 g.fillStyle=humedad;g.fillRect(0,325,1536,187)
 for(let k=0;k<16000;k++){
  g.fillStyle=k%2?'#ffffff1c':'#59472b20';g.fillRect(azar()*1536,azar()*512,1+azar()*5,1+azar()*2)
 }
}
function placas(g){
 g.fillStyle='#17584a';g.fillRect(0,0,512,192);g.fillStyle='#993242';g.fillRect(402,0,110,192)
 g.strokeStyle='#eee9d7';g.lineWidth=6;g.strokeRect(4,4,504,184)
 g.fillStyle='#fff';g.font='bold 69px Arial';g.fillText('Cra. 11',30,81);g.fillText('Cl. 88',30,161);g.fillText('2',439,154)
 g.fillRect(426,78,59,5);g.font='bold 32px Arial';g.fillText('CH',431,57)
}
function prohibido(g){
 g.beginPath();g.arc(128,128,125,0,2*Math.PI);g.fillStyle='#faf8ec';g.fill()
 g.font='bold 175px Arial';g.fillStyle='#191e20';g.fillText('P',69,189)
 g.strokeStyle='#c7342a';g.lineWidth=22;g.stroke()
 g.beginPath();g.moveTo(49,49);g.lineTo(207,207);g.stroke()
}
function* cerramiento(b,n){
 if(!n)return
 lienzo('lajas88',1536,512,piedra,true)
 yield
 const metal=0x343936
 for(const [x,z,u,v,L] of [[frente,esquina,0,-1,largo],[frente-23,esquina,1,0,23]]){
  const a=Math.atan2(v,u),p=(s,y,d)=>[x+u*s-v*d,y,z+v*s+u*d]
  const caja=(s,y,d,w,h,q,c)=>b.box('solid',c,...p(s,y,d),w,h,q,a)
  const m=Math.ceil(L/3.05),w=L/m
  for(let i=0;i<m;i++){
   const s=i*w,e=s+w
   caja(s+w/2,1.015,-.205,w,1.82,.389,0x948773)
   b.face('lajas88',[p(s,.18,0),p(e,.18,0),p(e,1.92,0),p(s,1.92,0)],0xffffff,[s/5.22,0,e/5.22,0,e/5.22,1,s/5.22,1])
   caja(s+w/2,1.94,-.18,w-.014,.124,.464,0x6c685e)
   caja(s+w/2,2.01,-.18,w-.017,.030,.458,0x948b78)
   caja(s+.048,2.84,-.12,.084,1.74,.09,metal)
   for(const y of [2.19,3.38])caja(s+w/2,y,-.136,w,.044,.054,metal)
   if(n===2){
    for(let j=1;j<19;j++){
     const q=s+w*j/19
     caja(q,2.793,-.093,.032,1.592,.038,metal)
     b.face('solid',[p(q-.016,3.58,-.073),p(q+.016,3.58,-.073),p(q,3.65,-.073)],metal)
    }
    if(!(i%4))yield
   }
  }
 }
 if(n!==2)return
 for(let k=0;k<45;k++)arbustoOnce(b,626.29+.24*Math.sin(k),446.35-k*1.73,3.75+1.5*Math.sin(k*2.2)**2)
 yield
 lienzo('nomenclatura88',512,192,placas)
 lienzo('senal88',256,256,prohibido)
 const cara=(m,x,y,z,w,h)=>b.face(m,[[x,y,z+w/2],[x,y,z-w/2],[x,y+h,z-w/2],[x,y+h,z+w/2]],0xffffff,[0,0,1,0,1,1,0,1])
 cara('nomenclatura88',frente+.038,1.56,esquina-.85,.74,.28)
 const poste=(x,z,h,r)=>b.rod('steel',0x85898a,[x,.26,z],[x,h,z],r,r*.79,9)
 poste(630.83,439.84,2.63,.033);cara('senal88',630.89,2.02,439.84,.68,.68)
 poste(630.63,444.96,7.46,.102)
 const caja=(c,y,w,h,d)=>cajas(b,c,630.32,y,442.88,w,h,d)
 caja(0x706e66,.564,.68,.59,.84);caja(0xa1a19a,.878,.73,.095,.89)
 caja(0x999e9d,1.447,.49,1.10,.69);caja(0x535959,2.017,.52,.063,.73)
 for(let k=0;k<7;k++)cajas(b,0x4a5052,630.57,1.16+k*.029,442.88,.018,.013,.42)
 cajas(b,0xdfd8c3,630.58,1.742,442.96,.018,.286,.31)
 for(let k=0;k<5;k++)cajas(b,0x7c7470,630.594,1.819-k*.043,442.96,.015,.02,.17+(k%3)*.04)
 // Paños modulares de loseta gris entre muro y acera.
 for(let k=0;k<78;k++){
  const z=esquina-k-.5
  cajas(b,k%2?0xb3a99b:0xb8afa1,628.42,.279,z,1.29,.032,.988)
  for(const x of [628.04,628.36,628.68])cajas(b,0x988c7f,x,.297,z,.012,.012,.984)
 }
}

export const reemplazosVirrey=new Set()
const cajas=(b,c,x,y,z,w,h,d,a=0)=>b.box('solid',c,x,y,z,w,h,d,a)

export function* virreyOnce(b,t,n,d){
 if(t.id==='2_2')yield* cerramiento(b,n)
 if(n!==2||!((t.i===2||t.i===3)&&t.j===2))return
 // Cruce peatonal sobre la Avenida Carrera 11, en el encuentro con el
 // parque lineal. Las franjas siguen el eje transversal del paso.
 if(t.i===2){
  const x=635.15,z=467.62
  for(let k=-5;k<=5;k++){
   const zz=z+k*.47, y=.185
   cajas(b,0xe8e5dc,x,y,zz,7.04,.027,.245)
  }
  // Dos bandas de adoquín de transición y losetas táctiles junto a la
  // entrada pública al sendero; la textura del pavimento se mantiene debajo.
  for(const s of [-1,1]){
   const zz=z+s*3.35
   for(let i=0;i<7;i++){
    const xx=627.45+i*.43, yy=.287
    cajas(b,[0x999991,0xa7a59c,0xb1ada2][i%3],xx,yy,zz, .395,.025,.72)
   }
   for(let i=0;i<5;i++){
    const xx=627.68+i*.48, yy=.287
    cajas(b,0xbab6ab,xx,yy,zz+s*.6,.42,.025,.42)
    for(let j=0;j<3;j++)cajas(b,0x777873,xx-.12+j*.12,yy+.025,zz+s*.6,.035,.025,.035)
   }
  }
  // Sardinel bajo, bolardos y remates de esquina; la separación conserva
  // el claro del cruce y la entrada a la senda.
  for(const s of [-1,1]){
   const zz=z+s*5.25
   for(let i=0;i<7;i++){
    const xx=626.2+i*.49, yy=.287
    cajas(b,i%3===0?0x77766f:0x99968e,xx,yy,zz,.43,.19,.22)
   }
   for(const xx of [630.7,639.38]){
    cajas(b,0x454b49,xx,.68,zz,.16,.76,.16)
    cajas(b,0x89877e,xx,1.07,zz,.20,.08,.20)
   }
  }
  yield
 }
 // Sobre el borde caminable del parque: losas de ladrillo, una pequeña
 // estancia con banca pública y cesto. Se dejan libres los árboles y la
 // banca que ya existe junto a z=414.
 if(t.i===2){
  const x=618.5,z=474.6
  for(let r=0;r<5;r++)for(let c=0;c<7;c++){
   const xx=x+c*.48, zz=z+r*.42, yy=.287
   cajas(b,(r+c)%3===0?0x9a7762:(r+c)%3===1?0xa7856c:0x896d59,xx,yy,zz,.448,.025,.39)
  }
  const bx=620.2,bz=478.2,base=.287
  for(const o of [-.63,.63]){
   cajas(b,0x444944,bx+o,base+.24,bz,.085,.47,.09)
   cajas(b,0x444944,bx+o,base+.45,bz-.29,.075,.50,.065,-.12)
  }
  for(let i=-2;i<=2;i++)cajas(b,[0x876446,0x9b7650,0x785a40][(i+5)%3],bx,base+.49,bz+i*.105,1.58,.065,.09)
  for(let i=0;i<4;i++)cajas(b,0x444944,bx,base+.64+i*.105,bz-.28,1.58,.078,.055,-.12)
  // Macizo bajo con bordillo de ladrillo y follaje en pequeñas copas.
  const px=624.55,pz=480.2,py=.287
  cajas(b,0x756d60,px,py+.17,pz,2.35,.32,.86)
  cajas(b,0x514f43,px,py+.34,pz,2.25,.08,.78)
  for(let i=0;i<7;i++){
   const xx=px-.84+i*.28, zz=pz+.03*Math.sin(i*1.8)
   const y=py+.48
   cajas(b,[0x345a36,0x446b3d,0x597443][i%3],xx,y,zz,.25,.46,.24)
  }
  const cx=623.45,cz=478.55,cy=.287
  cajas(b,0x414a45,cx,cy+.33,cz,.38,.57,.38)
  cajas(b,0x69736a,cx,cy+.64,cz,.43,.07,.43)
  cajas(b,0x272f2b,cx,cy+.69,cz,.19,.025,.19)
  yield
 }
 // Línea de acera y separador ajardinado que resuelve el encuentro entre
 // Carrera 11 y el borde norte del parque sin duplicar mobiliario existente.
 if(t.i===3){
  for(let k=0;k<9;k++){
   const z=442.0+k*.93,x=639.22,y=.287
   cajas(b,k%2?0xa7a39a:0x8f8e88,x,y,z,.62,.05,.82)
  }
  for(let k=0;k<5;k++){
   const x=661.2+k*1.05,z=443.2,y=.287
   cajas(b,0x777c70,x,y,z,.86,.46,.88)
   cajas(b,[0x48643f,0x5d7546,0x6a8050][k%3],x,y+.32,z,.58,.40,.59)
  }
  // Los dos bloques se escalonan frente al parque. Medir cada tramo sobre
  // su propio borde evita tender balcones por encima de los patios interiores.
  for(const [id,pisos,,r] of d[1]){
   const aristas=id===1395122637?[0,1,2,14]:id===2054982205?[6,9,12]:[]
   for(const i of aristas){
    const [x,z]=r[i],[X,Z]=r[(i+1)%r.length],L=Math.hypot(X-x,Z-z)
    const a=Math.atan2(Z-z,X-x),u=Math.cos(a),v=Math.sin(a),N=Math.max(1,Math.floor(L/6))
    const pieza=(c,s,y,o,w,h,d)=>cajas(b,c,x+u*s+v*o,y,z+v*s-u*o,w,h,d,a)
    for(let k=0;k<N;k++){
     const centro=(k+.5)*L/N,ancho=Math.min(4.43,L/N*.79)
     for(let j=1;j<pisos;j++){
      const y=.16+j*3.14
      pieza(0xcdbca4,centro,y,.54,ancho,.18,1.14)
      pieza(0x44494a,centro,y+1.09,1.05,ancho,.065,.065)
      pieza(0x44494a,centro,y+.28,1.05,ancho,.042,.052)
      for(let m=0;m<=4;m++)pieza(0x414844,centro+(m/4-.5)*(ancho-.1),y+.57,1.05,.046,1.01,.044)
      for(const t of [-1,1])pieza(0x414844,centro+t*(ancho/2-.034),y+1.09,.54,.065,.065,1.06)
      if((k+j)%3===1){
       pieza(0x86563d,centro-.4,y+.3,.69,1.65,.45,.54)
       for(let q=0;q<5;q++)pieza(q%2?0x46613a:0x607d48,centro-1+q*.3,y+.66,.69,.4,.42+.12*(q%2),.45)
      }
     }
    }
    yield
   }
  }
 }
}
