// Conjunto Residencial Arboleda de Sotileza, Cl. 128B #60-57 (Niza, Suba).
// Las tres torres de ladrillo conservan la huella catastral y su colisión.
// La portería se ubica sobre el andén sur de la calle 128B, entre la torre
// occidental y la oriental, según fotos de calle (enero de 2025).
const torres={'-17_-11':[2211649037,2211649038],'-16_-11':[2212144694]}
export const celdasArboleda=['-16_-11','-17_-11']
export function sustituye(id,sector){return torres[sector]?.includes(id)??false}
const sector=q=>Math.floor((q[0]+128)/256)+'_'+Math.floor((q[1]+243)/256)

const cruz=([x,z],[a,b],[c,d])=>(a-x)*(d-z)-(b-z)*(c-x)
const area=p=>p.reduce((ac,q,i)=>ac+cruz(p[0],q,p[(i+1)%p.length]),0)
const media=p=>p.reduce(([x,z],q)=>[x+q[0]/p.length,z+q[1]/p.length],[0,0])
function eje(a,b){
 const l=Math.hypot(b[0]-a[0],b[1]-a[1])
 return {a,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}
}
const p=(e,u,v=0)=>[e.a[0]+e.dx*u+e.dz*v,e.a[1]+e.dz*u-e.dx*v]
const orienta=q=>area(q)>0?q:[...q].reverse()
const lados=q=>orienta(q).map((a,i,r)=>eje(a,r[(i+1)%r.length])).filter(e=>e.l>.05)

// Marco de la entrada: origen en el sardinel sur de la calle 128B frente a la
// portería; u crece hacia el occidente (derecha de quien mira desde la calle)
// y v hacia el interior del conjunto. El sardinel es recto entre la Tv. 60 y
// la Av. Boyacá: (-4170.4,-2911.6) a (-4317.3,-2938.5).
const F=(()=>{const e=eje([-4170.4,-2911.6],[-4317.3,-2938.5]);return {...e,a:[-4216.38,-2920.01]}})()
export const P=(u,v)=>p(F,u,v)
// Una línea entre dos puntos locales. Su lado +v mira hacia la calle si se
// recorre de occidente a oriente (u decreciente).
const linea=(a,b)=>eje(P(...a),P(...b))
export const giroCalle=Math.atan2(F.dz,F.dx)
// Puntos de referencia para misiones y vehículos.
export const puertaPeatonal=P(4.7,11.35)
export const andenEntrada=P(1.5,2.2)
export const parqueo=[...P(-10.5,-1.35),Math.PI-Math.asin(-F.dx)]

function util(b,h,T){
 const pos=([x,z],y)=>[x,y-h(x,z),z]
 const piso=(q,y=0)=>h(...q)+y
 function plano(q,cota,c,m='solid',s=.25){
  for(const ijk of T.ShapeUtils.triangulateShape(q.map(([x,z])=>new T.Vector2(x,z)),[])){
   const t=ijk.map(i=>q[i])
   if(area(t)>0)t.reverse()
   b.face(m,t.map(r=>pos(r,cota(r))),c,t.flatMap(([x,z])=>[x*s,z*s]))
  }
 }
 function cara(e,q,v,c,m='solid',s=.4){
  const t=area(q)>0?[...q].reverse():q
  b.face(m,t.map(([u,y])=>pos(p(e,u,v),y)),c,t.flatMap(([u,y])=>[u*s,y*s]))
 }
 function franja(e,u,w,y,alto,v,c,m,s){
  if(w>.015&&alto>.015)cara(e,[[u,y],[u+w,y],[u+w,y+alto],[u,y+alto]],v,c,m,s)
 }
 function bloque(e,u,v,y,w,d,alto,c,m='solid'){
  const [x,z]=p(e,u,v)
  b.box(m,c,x,y+alto/2-h(x,z),z,w,alto,d,Math.atan2(e.dz,e.dx))
 }
 function barra(a,c,ya,yb,r,color,s=r,m='solid'){
  b.rod(m,color,pos(a,ya),pos(c,yb),r,s,5)
 }
 return {b,pos,piso,plano,cara,franja,bloque,barra}
}

// Ladrillo naranja de las torres y del cerramiento, con su tinte para la
// textura red_brick (material clay) y el tono plano de piezas pequeñas.
const ladrillo='#fff3ea',ladrilloPlano='#b8694c',ladrilloOscuro='#7a4434'
const concreto='#a9a59c',losa='#c9c5bb',marco='#ecebe6',vidrio='#5e737a'
const hierro='#2c302f',placa='#cbc6b9',aluminio='#d4d5d0'

// Atlas del letrero y vidrio transparente de la portería. Se crean una vez
// sobre el mapa de materiales del motor; sin documento (pruebas sin canvas
// real) se usan materiales planos del motor.
let letrero='solid',cristal='glass'
function materiales(T,mats){
 if(!T||!mats)return
 if(mats.letreroArboleda&&mats.vidrioArboleda){letrero='letreroArboleda';cristal='vidrioArboleda';return}
 if(typeof document==='undefined')return
 const canvas=document.createElement('canvas')
 canvas.width=2048;canvas.height=1024
 const g=canvas.getContext('2d')
 // Placa de piedra gris clara con vetas suaves y bisel.
 g.fillStyle='#d2cdc1';g.fillRect(0,0,2048,880)
 for(let i=0;i<900;i++){
  const x=(i*977)%2048,y=(i*613)%880,r=1+(i%5)
  g.fillStyle=i%3?'rgba(120,112,98,.07)':'rgba(255,255,250,.10)'
  g.beginPath();g.arc(x,y,r*2,0,Math.PI*2);g.fill()
 }
 g.strokeStyle='rgba(90,84,74,.35)';g.lineWidth=10;g.strokeRect(5,5,2038,870)
 g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=4;g.strokeRect(16,16,2016,848)
 // Logo: tesela cuadrada de bronce con un árbol de copa redonda.
 const L=110,T0=180,S=420
 const grad=g.createLinearGradient?.(L,T0,L+S,T0+S)
 if(grad?.addColorStop){grad.addColorStop(0,'#94704a');grad.addColorStop(1,'#5a3e26');g.fillStyle=grad}else g.fillStyle='#7a5a3a'
 g.fillRect(L,T0,S,S)
 g.strokeStyle='#c6a273';g.lineWidth=10;g.strokeRect(L+18,T0+18,S-36,S-36)
 g.strokeStyle='#3b2817';g.lineWidth=6;g.strokeRect(L+4,T0+4,S-8,S-8)
 const cx=L+S/2,cy=T0+S/2
 g.fillStyle='#3e2a19'
 g.beginPath();g.moveTo(cx-16,T0+S-48);g.lineTo(cx-9,cy+20);g.lineTo(cx+9,cy+20);g.lineTo(cx+16,T0+S-48);g.fill()
 g.lineWidth=9;g.strokeStyle='#3e2a19'
 for(const [dx,dy] of [[-60,-40],[55,-50],[-20,-80],[25,-95]]){g.beginPath();g.moveTo(cx,cy+30);g.lineTo(cx+dx,cy+dy);g.stroke()}
 for(const [dx,dy,r,c] of [[0,-70,92,'#b48a58'],[-70,-30,62,'#a47c4c'],[72,-34,64,'#a77f4f'],[-34,-110,56,'#c09661'],[38,-112,54,'#bb915d'],[0,-20,58,'#9a7245']]){
  g.beginPath();g.arc(cx+dx,cy+dy,r,0,Math.PI*2);g.fillStyle=c;g.fill()
  g.strokeStyle='rgba(50,34,20,.55)';g.lineWidth=5;g.stroke()
 }
 g.fillStyle='#3e2a19';g.fillRect(L+60,T0+S-52,S-120,10)
 // Nombre con «de» pequeño y la dirección debajo, en letras de bronce.
 const fuente='Optima, Candara, "Gill Sans", "Trebuchet MS", sans-serif'
 const partes=[['Arboleda',212],['de',112],['Sotileza',212]]
 g.textBaseline='alphabetic';g.textAlign='left'
 let ancho=0
 const medidas=partes.map(([t,h])=>{g.font=`500 ${h}px ${fuente}`;const w=g.measureText(t).width;ancho+=w;return w})
 ancho+=2*34
 const escala=Math.min(1,1400/Math.max(1,ancho))
 g.save();g.translate(600,520);g.scale(escala,1)
 let x=0
 partes.forEach(([t,h],i)=>{
  g.font=`500 ${h}px ${fuente}`
  g.fillStyle='rgba(255,255,255,.45)';g.fillText(t,x+3,4)
  g.fillStyle='#43301f';g.fillText(t,x,0)
  x+=medidas[i]+34
 })
 g.restore()
 g.font=`500 86px ${fuente}`;g.textAlign='center'
 g.fillStyle='rgba(255,255,255,.4)';g.fillText('Calle 128B No 60-57',600+ancho*escala/2+2,676)
 g.fillStyle='#43301f';g.fillText('Calle 128B No 60-57',600+ancho*escala/2,674)
 // Placa del número junto a la puerta.
 g.fillStyle='#24292b';g.fillRect(0,900,640,124)
 g.font=`600 92px ${fuente}`;g.fillStyle='#f1eee6';g.fillText('# 60-57',320,995)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 mats.letreroArboleda=new T.MeshPhongMaterial({map,specular:0x1a1816,shininess:18,emissive:0x0c0b0a})
 mats.vidrioArboleda=new T.MeshPhongMaterial({color:0xffffff,vertexColors:true,envMap:mats.env??null,combine:T.MixOperation,
  reflectivity:.42,specular:0x5a5c60,shininess:90,transparent:true,opacity:.3,depthWrite:false,side:T.DoubleSide})
 letrero='letreroArboleda';cristal='vidrioArboleda'
}
// Coordenadas del atlas (u0, v0, u1, v1) de la placa y del número.
const atlasPlaca=[0,1-880/1024,1,1],atlasNumero=[0,0,640/2048,124/1024]

// Cara con coordenadas propias de textura, orientada hacia +v del eje.
function caraUV(k,e,u,w,y,h,v,c,m,[a0,b0,a1,b1]){
 // La imagen se lee de izquierda a derecha con u decreciente.
 k.b.face(m,[k.pos(p(e,u+w,v),y),k.pos(p(e,u,v),y),k.pos(p(e,u,v),y+h),k.pos(p(e,u+w,v),y+h)],c,[a0,b0,a1,b0,a1,b1,a0,b1])
}
// Ventana de vidrio reflectante con habitación interior del shader.
function ventana(k,e,u,w,y,h,v,i){
 k.b.face('glass',[k.pos(p(e,u+w,v),y),k.pos(p(e,u,v),y),k.pos(p(e,u,v),y+h),k.pos(p(e,u+w,v),y+h)],vidrio,[i,-1024,i+1,-1024,i+1,-1023,i,-1023])
}
const dentro=([x,z],q)=>{let s=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const [a,b]=q[i],[c,d]=q[j];if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))s=!s}return s}

// Torres: 18 pisos de 2,62 m, ventanas pareadas de marco blanco en relieve,
// columnas de balcones en los paños cortos, rincones oscuros, cornisa y
// cuartos de máquinas. La torre oriental tiene el primer piso libre.
const altoPiso=2.62,calle=[F.dz,-F.dx].map(x=>-x)
function cuarto(k,c,e,w,d,h,y,n){
 const f={...e,a:c}
 const esquinas=[p(f,-w/2,-d/2),p(f,w/2,-d/2),p(f,w/2,d/2),p(f,-w/2,d/2)]
 for(const g of lados(esquinas)){
  k.b.face('clay',[k.pos(p(g,g.l),y),k.pos(g.a,y),k.pos(g.a,y+h),k.pos(p(g,g.l),y+h)],ladrillo,[g.l*.66,0,0,0,0,h*.66,g.l*.66,h*.66])
  if(n&&g.l>2.5){
   k.franja(g,g.l/2-.45,.9,y,2.05,.03,'#5b5f5e')
   if(n===2)for(let j=0;j<6;j++)k.franja(g,g.l/2-.38,.76,y+1.2+j*.12,.04,.05,'#8f9391')
  }
 }
 k.bloque(f,0,0,y+h,w+.4,d+.4,.16,'#9d978d')
 k.bloque(f,0,0,y+h+.16,w+.2,d+.2,.05,'#b5afa4')
}
function* torre(k,q,pisos,n,libre){
 let base=Infinity
 for(const r of q)base=Math.min(base,k.piso(r))
 const alto=pisos*altoPiso+1.1,y=base+alto
 const bordes=lados(q)
 let indice=0
 for(const e of bordes){
  const a=e.a,c=p(e,e.l),rincon=e.l<1.9
  k.b.face('clay',[k.pos(c,k.piso(c,-.35)),k.pos(a,k.piso(a,-.35)),k.pos(a,y),k.pos(c,y)],rincon?'#c8a594':ladrillo,[e.l*.66,0,0,0,0,(y-base)*.66,e.l*.66,(y-base)*.66])
  // Los rincones cortos leen como juntas verticales en sombra.
  if(rincon&&e.l>.35)k.franja(e,.05,e.l-.1,base+3.4,alto-3.8,.015,'#6c4031')
 }
 k.plano(q,()=>y,'#8d8880')
 for(const e of bordes){
  k.franja(e,0,e.l,base+2.95,.42,.05,concreto)
  if(n)k.bloque(e,e.l/2,.12,y-.42,e.l+.24,.32,.36,'#c2bcb1')
  else k.franja(e,0,e.l,y-.32,.32,.05,'#c2bcb1')
  if(n===2)k.bloque(e,e.l/2,.2,y-.47,e.l+.3,.12,.05,'#8f8a82')
 }
 yield
 for(const e of bordes){
  if(e.l<1.9)continue
  const cuenta=Math.max(1,Math.round(e.l/3.1)),paso=e.l/cuenta
  // Los paños entre 3,2 y 5,6 m llevan la columna de balcones.
  const balcon=n&&e.l>=3.2&&e.l<=5.6
  const normal=[e.dz,-e.dx],aCalle=normal[0]*calle[0]+normal[1]*calle[1]
  const portico=libre&&n&&e.l>3&&aCalle>.55
  // Franja vertical oscura al centro de los paños largos con número par de vanos.
  if(n&&e.l>8&&cuenta%2===0)k.franja(e,e.l/2-.2,.4,base+3.4,alto-3.8,.02,'#7d4a39')
  if(portico){
   // Primer piso libre: fondo en sombra, pilares de ladrillo y viga gris.
   k.franja(e,0,e.l,base-.3,3.25,.012,'#4b423c')
   const N=Math.max(1,Math.round(e.l/4.5))
   for(let j=0;j<=N;j++)k.bloque(e,Math.min(e.l-.3,Math.max(.3,e.l*j/N)),.3,base-.3,.6,.6,3.25,ladrilloPlano)
   k.bloque(e,e.l/2,.32,base+2.95,e.l+.05,.66,.5,'#8f8b84')
   if(n===2)k.bloque(e,e.l/2,.63,base+2.93,e.l,.04,.03,'#5f5c57')
  }
  for(let i=1;i<pisos;i++){
   const yp=base+i*altoPiso
   if(n===2&&e.l>6&&i%6===0)yield
   if(!n){ventana(k,e,e.l*.12,e.l*.76,yp+.95,1.3,.05,indice++);continue}
   if(balcon){
    // Puerta-ventana, losa con canto, antepecho bajo y baranda con pasamanos.
    ventana(k,e,.45,e.l-.9,yp+.05,2.25,.04,indice++)
    for(let j=1;j<4;j++)k.franja(e,.45+j*(e.l-.9)/4-.03,.06,yp+.05,2.25,.07,marco)
    k.bloque(e,e.l/2,.5,yp-.06,e.l-.1,1.0,.16,losa)
    k.bloque(e,e.l/2,.97,yp+.1,e.l-.1,.09,.55,'#d8d3c8')
    for(const s of [.1,e.l-.1])k.bloque(e,s,.55,yp+.1,.09,.9,.55,'#d8d3c8')
    if(n===2){
     k.barra(p(e,.12,.98),p(e,e.l-.12,.98),yp+1.02,yp+1.02,.03,'#e6e3db')
     for(let u=.35;u<e.l-.2;u+=.55)k.franja(e,u-.015,.03,yp+.66,.36,.98,'#e6e3db')
     k.bloque(e,e.l/2,1.0,yp-.08,e.l-.05,.04,.03,'#8f8a82')
    }
    continue
   }
   for(let j=0;j<cuenta;j++){
    const u=(j+.5)*paso,w=Math.min(1.55,paso-.75)
    if(w<.5)continue
    if(n===2){
     // Marco blanco con espesor, vidrio retirado, parteluz y alféizar.
     k.bloque(e,u,.04,yp+.88,w+.16,.08,1.5,marco)
     ventana(k,e,u-w/2,w,yp+.95,1.36,.085,indice++)
     k.franja(e,u-.025,.05,yp+.95,1.36,.12,marco)
     k.franja(e,u-w/2,w,yp+1.6,.04,.1175,marco)
     k.bloque(e,u,.1,yp+.8,w+.32,.2,.08,'#d7d1c6')
    }else{
     k.franja(e,u-w/2-.07,w+.14,yp+.88,1.49,.045,marco)
     ventana(k,e,u-w/2,w,yp+.95,1.35,.065,indice++)
    }
   }
  }
  yield
 }
 // Cuartos de máquinas y tanque sobre la cubierta, dentro de la planta.
 const larga=bordes.reduce((a,b)=>b.l>a.l?b:a),m=media(q)
 const candidatos=[m,p(larga,larga.l*.3,-6),p(larga,larga.l*.7,-6)].filter(c=>dentro(c,q))
 for(const [i,c] of candidatos.slice(0,2).entries()){
  cuarto(k,c,larga,i?3.4:4.4,3.4,2.6,y,n)
  if(n&&!i){
   const t=p({...larga,a:c},0,-2.6)
   if(dentro(t,q))k.barra(t,t,y,y+1.9,.75,'#a7a39b',.75)
  }
 }
 yield
}

// Cerramiento: muro bajo de ladrillo, reja de barrotes negros y pilastras.
function* cerramiento(k,a,b,n,pilastras=4.6){
 const e=linea(a,b),N=Math.max(1,Math.round(e.l/pilastras)),tramo=e.l/N
 const paso=n===2?.13:n?.26:0
 // Cada tramo entre pilastras sigue la pendiente de la calle.
 for(let i=0;i<=N;i++){
  const u=tramo*i,y=k.piso(p(e,u))
  k.bloque(e,u,0,y-.3,.5,.5,2.55,ladrilloPlano)
  k.bloque(e,u,0,y+2.25,.6,.6,.08,'#c4bdb1')
  if(n===2){
   k.barra(p(e,u),p(e,u),y+2.33,y+2.98,.018,hierro)
   for(const h of [2.55,2.75,2.92])k.bloque(e,u,.035,y+h-.03,.05,.05,.06,'#f1efe8')
  }
  if(i===N)break
  if(i%6===5)yield
  const y0=y,y1=k.piso(p(e,u+tramo)),ym=Math.max(y0,y1)
  k.bloque(e,u+tramo/2,0,Math.min(y0,y1)-.3,tramo,.3,ym-Math.min(y0,y1)+.92,ladrilloPlano)
  k.bloque(e,u+tramo/2,0,ym+.62,tramo,.36,.06,'#c4bdb1')
  for(const h of [.78,2.05])k.barra(p(e,u+.25),p(e,u+tramo-.25),y0+h,y1+h,.022,hierro)
  if(paso)for(let w=.4;w<tramo-.35;w+=paso){
   const yy=y0+(y1-y0)*w/tramo
   k.franja(e,u+w-.012,.024,yy+.66,1.46,0,hierro)
   if(n===2){
    const lateral={...e,a:p(e,u+w),dx:e.dz,dz:-e.dx}
    k.franja(lateral,-.012,.024,yy+.66,1.46,0,hierro)
   }
  }
  else k.franja(e,u+.25,tramo-.5,(y0+y1)/2+.68,1.4,0,'#3c4140')
  if(n===2)for(const h of [2.55,2.75,2.92])k.barra(p(e,u),p(e,u+tramo),y0+h,y1+h,.006,'#8b8f8d')
 }
 yield
}
function banca(k,e,u,v,n,alza=.33){
 const y=k.piso(p(e,u,v),alza)
 k.bloque(e,u,v,y+.38,1.9,.5,.08,'#d2ccc0')
 for(const s of [-.7,.7])k.bloque(e,u+s,v,y+.1,.32,.42,.3,ladrilloPlano)
}
function farol(k,q,n,h=3.2){
 const y=k.piso(q)
 k.barra(q,q,y+.2,y+h,.05,hierro,.04)
 k.b.box('solid','#262a29',q[0],h+.16,q[1],.34,.08,.34,0)
 if(n)k.b.box('warm','#ffffff',q[0],h-.02,q[1],.26,.18,.26,0)
}

// Mata redondeada por anillos con dos tonos alternos.
function mata(k,q,r,h,c,n){
 const y=k.piso(q,.3),lados=n?8:5,fase=q[0]*1.7
 const perfil=[[0,r*.72],[h*.3,r],[h*.7,r*.86],[h,r*.2],[h*1.03,0]]
 const oscuro='#'+c.slice(1).match(/../g).map(x=>Math.round(parseInt(x,16)*.82).toString(16).padStart(2,'0')).join('')
 const anillos=perfil.map(([dy,rr],fila)=>Array.from({length:lados},(_,i)=>{
  const a=fase+i*2*Math.PI/lados,w=rr*(1+.12*Math.sin(i*2.7+fila*.8))
  return k.pos([q[0]+w*Math.cos(a),q[1]+w*Math.sin(a)],y+dy)
 }))
 for(let j=1;j<anillos.length;j++)for(let i=0;i<lados;i++){
  const A=anillos[j-1],C=anillos[j],m=(i+1)%lados
  k.b.face('solid',[A[m],A[i],C[i],C[m]],(i+j)%2?c:oscuro,[0,0,1,0,1,1,0,1])
 }
}

// Coordenadas locales de la entrada (u, v), ver marco F.
const plaza=[[-6.2,4.1],[6.9,4.1],[6.5,6.6],[5.5,9.1],[4,11.9],[-.5,11.9],[-.5,13.4],[-1.4,13.4],[-1.4,17.6],[-12,17.6],[-12,11.4],[-8,10.6],[-6.6,9.2],[-6.2,7]]
const andador=[[6.9,4.1],[15.4,4.1],[15.4,6.6],[10.9,6.6],[10.9,7.1],[6.3,12.2],[4,11.9],[5.5,9.1],[6.5,6.6]]
const prado=[[-6.2,4.3],[-6.2,7],[-6.6,9.2],[-8,10.6],[-12.1,11.3],[-17,11.3],[-17,4.3]]
const caseta=[[-.5,11.9],[5.6,11.9],[5.6,16.6],[-.5,16.6]]
const muroLetrero=[[10.9,7.1],[6.3,12.2]]
const pilares=[[-12.3,12],[-1.6,12],[-12.3,19.6],[-1.6,19.6]]
const portonVehicular=[[-1.9,17.2],[-12,17.2]]
const curva=[[6.9,4.1],[6.5,6.6],[5.5,9.1],[4,11.9]]
const rejas=[
 [[15.4,6.6],[10.9,6.6]],
 [[44,4.4],[16.6,4.4]],[[16.6,4.4],[15.4,6.6]],
 [[-17,4.4],[-52,4.4]],[[-17,4.4],[-17,11.3]],
 [[-12.3,12],[-17,11.3]]
]
const bancas=[[6.72,10.6,-.84],[12.8,5.55,0]]

// Planta foliosa: dos láminas cruzadas con la textura de hojas.
function planta(k,q,h,r,c){
 const y=k.piso(q,.32)
 for(const a of [0,Math.PI/2,Math.PI/4]){
  const d=[Math.cos(a+q[0])*r,Math.sin(a+q[0])*r]
  k.b.face('ash',[k.pos([q[0]-d[0],q[1]-d[1]],y),k.pos([q[0]+d[0],q[1]+d[1]],y),k.pos([q[0]+d[0],q[1]+d[1]],y+h),k.pos([q[0]-d[0],q[1]-d[1]],y+h)],c,[0,0,1,0,1,1,0,1])
 }
}
// Losa con canto grueso y goterón en todo el borde.
function losaVolada(k,cub,y,e0,n){
 k.plano(cub.map(q=>P(...q)),()=>y+.4,'#8d8a84')
 k.plano([...cub].reverse().map(q=>P(...q)),()=>y,'#d5d1c8')
 for(let i=0;i<cub.length;i++){
  const e=linea(cub[(i+1)%cub.length],cub[i])
  k.bloque(e,e.l/2,-.06,y-.02,e.l+.12,.12,.44,'#8f8c85')
  if(n)k.bloque(e,e.l/2,-.22,y-.035,e.l-.3,.03,.03,'#66635e')
  if(n===2)k.bloque(e,e.l/2,-.06,y+.42,e.l+.14,.14,.03,'#a9a59d')
 }
 void e0
}
function* porteria(k,n){
 const L=(u,v)=>P(u,v)
 // Andén: cruce vehicular de concreto estampado en espina de pescado y
 // sardinel pintado de amarillo a cada lado.
 const cruce=[[-6.2,.15],[6.9,.15],[6.9,4.1],[-6.2,4.1]].map(q=>L(...q))
 k.plano(cruce,q=>k.piso(q,.31),'#c4c0b6','paving')
 if(n)for(let u=-6;u<6.6;u+=.95){
  for(const [a,b] of [[[u,.3],[u+.8,2.1]],[[u+.8,2.1],[u,3.95]]]){
   const e=linea(a,b)
   k.plano([p(e,0,-.03),p(e,e.l,-.03),p(e,e.l,.03),p(e,0,.03)],q=>k.piso(q,.318),'#85817a')
  }
 }
 for(const [a,b] of [[-8.2,-6.2],[6.9,8.9]]){
  const e=linea([b,0],[a,0])
  k.bloque(e,e.l/2,-.08,k.piso(p(e,e.l/2),-.02),e.l,.18,.27,'#d8b324')
 }
 yield
 // Plazoleta de adoquín y andador peatonal, separados por un sardinel
 // curvo de concreto hasta la puerta de la portería.
 k.plano(plaza.map(q=>L(...q)),q=>k.piso(q,.235),'#ffe0d2','pavers',.42)
 k.plano(andador.map(q=>L(...q)),q=>k.piso(q,.33),'#ffd8c8','pavers',.42)
 for(let i=1;i<curva.length;i++){
  const e=linea(curva[i-1],curva[i])
  k.bloque(e,e.l/2,0,k.piso(p(e,e.l/2),.05),e.l+.12,.22,.3,'#cdc8bd')
 }
 // Prado con borde bajo, setos amarillos (duranta), arbustos y plantas.
 k.plano(prado.map(q=>L(...q)),q=>k.piso(q,.3),'#86a35c','grass')
 for(let i=0;i<prado.length;i++){
  const e=linea(prado[i],prado[(i+1)%prado.length])
  if(e.l>.1)k.bloque(e,e.l/2,0,k.piso(p(e,e.l/2),.1),e.l+.1,.16,.26,'#c7c2b6')
 }
 const setos=[[-6.9,6.2,1.5,'#b3ab45'],[-7.3,8.1,1.4,'#aaa242'],[-8.7,9.6,1.3,'#b2a744'],[-10.5,10.2,1.3,'#8c9a42'],[-12.5,10.4,1.4,'#55753f'],[-14.6,10.2,1.5,'#4e6f3b'],[-16,8,1.4,'#5a7a43'],[-16,5.6,1.3,'#56763f']]
 for(const [u,v,r,c] of setos)mata(k,L(u,v),r*.62,.95+r*.25,c,n)
 if(n)for(let u=-6.4;u>-16;u-=1.7)mata(k,L(u,4.9),.5,.7,'#55743d',n)
 if(n===2){
  const tonos=['#a6b36a','#86ab57','#c2b955','#6f9a4f','#9fae5e']
  for(let i=0;i<26;i++){
   const u=-7.2-(i*2.37)%9.4,v=5.4+(i*1.73)%4.6
   planta(k,L(u,v),.55+.35*((i*7)%5)/4,.35+.1*(i%3),tonos[i%5])
  }
 }
 // Jardinera elevada junto al pórtico, como la isla de la foto nocturna.
 {
  const e=linea([-8.4,11.6],[-10.4,11.6]),y=k.piso(p(e,1),.24)
  k.bloque(e,1,0,y,2.2,1.1,.55,'#a7a296')
  k.bloque(e,1,0,y+.55,2.3,1.2,.06,'#c8c3b8')
  k.bloque(e,1,0,y+.5,2.0,.9,.08,'#4a3c2c')
  if(n)for(const [du,c] of [[.4,'#b9ae45'],[1,'#5f8a45'],[1.6,'#a7b25b']])mata({...k,piso:(q,o=0)=>y+.25+o},p(e,du),.38,.55,c,n)
  if(n===2)for(let i=0;i<6;i++)planta({...k,piso:(q,o=0)=>y+.26+o},p(e,.3+i*.28,(i%2-.5)*.4),.6,.3,i%2?'#84ab55':'#a1ab6a')
 }
 for(const [u,v] of [[-9.5,6.5],[-14,7.2]])farol(k,L(u,v),n,3.4)
 yield
 // Portería: caseta de ladrillo con ventanal transparente, puerta de vidrio
 // a la derecha, interior visible y losa gris volada con goterón.
 {
  const fr=linea([5.6,11.9],[-.5,11.9]),y=k.piso(L(2.5,11.9),.33)
  const atras=linea([-.5,11.9],[5.6,11.9])
  const fondo=linea([-.5,16.6],[5.6,16.6]),izq=linea([-.5,11.9],[-.5,16.6]),der=linea([5.6,16.6],[5.6,11.9])
  const muro=(e,u,w,a,b,v=0)=>{if(w>.01&&b>a){
   k.franja(e,u,w,y+a,b-a,v,ladrillo,'clay',.66)
  }}
  for(const e of [fondo,izq,der]){
   muro(e,0,e.l,-.3,2.95)
   const r=eje(p(e,e.l),e.a)
   k.franja(r,0,e.l,y,2.95,.2,'#ebe3d2')
  }
  // Frente con vanos: puerta 0,25-1,55 y ventanal 1,7-5,35 (u hacia el oriente).
  for(const [u,w,a,b] of [[0,.25,-.3,2.95],[.25,1.3,2.4,2.95],[1.55,.15,-.3,2.95],[1.7,3.65,-.3,.9],[1.7,3.65,2.75,2.95],[5.35,.75,-.3,2.95]]){
   muro(fr,u,w,a,b)
   k.franja(atras,6.1-u-w,w,y+Math.max(a,0),b-Math.max(a,0),.2,'#ebe3d2')
  }
  // Ventanal: marco perimetral y montantes de aluminio oscuro con espesor.
  k.plano([p(fr,1.7,0),p(fr,5.35,0),p(fr,5.35,-.2),p(fr,1.7,-.2)],()=>y+.9,'#d9d3c7')
  for(let i=0;i<=4;i++)k.bloque(fr,1.73+i*.8975,-.08,y+.9,.07,.16,1.85,'#262b2c')
  for(const h of [.9,2.33,2.7])k.bloque(fr,3.525,-.08,y+h,3.65,.16,.06,'#262b2c')
  k.franja(fr,1.7,3.65,y+.94,1.82,-.1,'#7f98a0',cristal)
  k.bloque(fr,3.525,.14,y+.82,3.85,.3,.08,'#cfc9bd')
  // Puerta: hoja de vidrio con marco, travesaño, manija y zócalo metálico.
  for(const u of [.28,1.52])k.bloque(fr,u,-.05,y,.07,.14,2.4,aluminio)
  k.bloque(fr,.9,-.05,y+2.33,1.31,.14,.07,aluminio)
  k.franja(fr,.32,1.16,y+.05,2.28,-.05,'#58737a',cristal)
  if(n){
   k.bloque(fr,.9,-.04,y+.02,1.2,.1,.24,'#b9bcb8','steel')
   k.bloque(fr,.9,-.04,y+1.12,1.2,.1,.05,aluminio)
   k.barra(p(fr,1.35,.08),p(fr,1.35,.08),y+.8,y+1.45,.022,'#e3e3dc')
   for(const yy of [.8,1.45])k.barra(p(fr,1.35,.02),p(fr,1.35,.08),y+yy,y+yy,.014,'#e3e3dc')
  }
  // Citófono con teclado, lámpara de pared y número de la dirección.
  k.bloque(fr,1.62,.03,y+1.12,.2,.06,.34,'#2a2b2a')
  if(n===2)for(let i=0;i<6;i++)k.bloque(fr,1.57+(i%2)*.1,.065,y+1.17+Math.floor(i/2)*.07,.05,.02,.04,'#c8c8c0')
  if(n)k.bloque(fr,1.62,.065,y+1.38,.1,.02,.05,'#1a2a35')
  caraUV(k,fr,5.45,.55,y+2.05,.11,.012,'#ffffff',letrero,atlasNumero)
  // Losa volada y luminarias empotradas.
  losaVolada(k,[[-1.1,11.15],[6.25,11.15],[6.25,17.15],[-1.1,17.15]],y+2.98,fr,n)
  for(const u of [1.0,3.6,5.4]){
   const q=L(u,11.55)
   k.b.box('warm','#ffffff',q[0],y+2.96-k.piso(q),q[1],.3,.03,.3,giroCalle)
  }
  if(n){
   const q=L(5.85,11.35)
   k.b.box('solid','#e5e4df',q[0],y+2.78-k.piso(q),q[1],.16,.16,.32,giroCalle)
   k.b.box('solid','#1d2023',q[0]-.05*F.dz,y+2.78-k.piso(q),q[1]+.05*F.dx,.08,.08,.1,giroCalle)
   k.barra(q,q,y+2.86,y+2.98,.03,'#d3d2cc')
  }
  // Interior: piso, mostrador bajo el ventanal, monitores, silla y lámpara.
  k.plano([[-.3,12.1],[5.4,12.1],[5.4,16.4],[-.3,16.4]].map(q=>L(...q)),()=>y+.02,'#bdb5a5')
  {
   const q=L(2.5,14.2)
   k.b.box('warm','#ffffff',q[0],y+2.93-k.piso(q),q[1],1.2,.03,.6,giroCalle)
  }
  if(n){
   k.bloque(fr,3.4,-.55,y,3.4,.6,.95,'#8a7058')
   k.bloque(fr,3.4,-.53,y+.95,3.5,.66,.05,'#d9d3c6')
   for(const [u,ang] of [[2.6,0],[3.5,.15]]){
    k.bloque(fr,u,-.62,y+1.0,.08,.08,.1,'#1c1f22')
    k.bloque(fr,u,-.6,y+1.1,.62,.05,.4,'#17191c')
    k.bloque(fr,u,-.57,y+1.13,.56,.01,.34,'#7aa0c4')
    void ang
   }
   // Silla del portero.
   const c=p(fr,3.1,-1.35),yc=y+.02
   k.barra(c,c,yc+.08,yc+.45,.03,'#2b2b2b')
   k.bloque(fr,3.1,-1.35,yc+.45,.48,.46,.08,'#2b3036')
   k.bloque(fr,3.1,-1.6,yc+.53,.46,.06,.55,'#2b3036')
   for(let j=0;j<5;j++){
    const a=j*Math.PI*2/5,t=[c[0]+.27*Math.cos(a),c[1]+.27*Math.sin(a)]
    k.barra(c,t,yc+.08,yc+.04,.018,'#2b2b2b')
   }
   // Casillero, cartelera de corcho y libro de minuta.
   k.bloque(fondo,1.0,-.45,y,1.1,.45,1.9,'#8c8f8d')
   k.bloque(fondo,3.6,-.22,y+1.3,1.3,.03,.8,'#b5875a')
   if(n===2){
    for(let j=0;j<6;j++)k.bloque(fondo,3.15+(j%3)*.3,-.24,y+1.42+Math.floor(j/3)*.32,.22,.01,.24,j%2?'#f3f0e6':'#e9d77a')
    k.bloque(fr,4.4,-.5,y+1.0,.35,.25,.04,'#2f4b6b')
   }
  }else k.franja(atras,.6,4.9,y,2.9,4.5,'#e7dfcb')
 }
 yield
 // Pórtico vehicular: losa de concreto sobre cuatro pilares de ladrillo y
 // portón corredizo de barrotes con riel.
 {
  const y=k.piso(L(-7,14),.24),cub=[[-13,11.4],[-.9,11.4],[-.9,20.2],[-13,20.2]]
  losaVolada(k,cub,y+3.9,null,n)
  for(const [u,v] of pilares){
   k.bloque(F,u,v,y-.3,.62,.62,4.2,ladrilloPlano)
   if(n){
    const e=linea([u+.31,v-.31],[u-.31,v-.31])
    k.franja(e,0,.62,y,3.9,.001,ladrillo,'clay',.66)
    k.franja(linea([u-.31,v+.31],[u+.31,v+.31]),0,.62,y,3.9,.001,ladrillo,'clay',.66)
    k.bloque(F,u,v,y+3.7,.7,.7,.12,'#c4bdb1')
   }
  }
  for(const u of [-3.5,-7,-10.5])for(const v of [12.6,15.5,18.6]){
   const q=L(u,v)
   k.b.box('warm','#ffffff',q[0],y+3.88-k.piso(q),q[1],.28,.03,.28,0)
   if(n)k.b.box('solid','#d8d6d0',q[0],y+3.885-k.piso(q),q[1],.36,.02,.36,giroCalle)
  }
  const pv=linea(...portonVehicular)
  // Riel en el piso, que sigue detrás del muro para la hoja abierta.
  k.barra(p(pv,-.2),p(pv,pv.l+5.5),y+.04,y+.04,.025,'#8e918f')
  k.bloque(pv,(pv.l+5.3)/2,0,y-.02,pv.l+5.7,.24,.04,'#7c7f7d')
  // Hoja: tubos superior e inferior, barrotes individuales con punta.
  for(const h of [.12,1.15,2.15])k.bloque(pv,pv.l/2,0,y+h,pv.l,.06,.06,'#c8cac6')
  const paso=n===2?.12:n?.24:.6
  for(let u=.1;u<pv.l;u+=paso){
   k.barra(p(pv,u),p(pv,u),y+.12,y+2.32,.016,'#c3c5c1')
   if(n===2)k.barra(p(pv,u),p(pv,u),y+2.32,y+2.42,.03,'#c3c5c1',.004)
  }
  for(const u of [0,pv.l])k.bloque(pv,u,0,y,.1,.1,2.3,'#bfc1bd')
  if(n){
   // Postes guía con rodillos superiores y motor junto al pilar.
   for(const u of [-.25,pv.l+.25])k.bloque(pv,u,.12,y,.14,.14,2.6,'#6f7371','steel')
   for(const u of [-.25,pv.l+.25])for(const s of [-.07,.07])k.bloque(pv,u,.12+s,y+2.28,.08,.05,.1,'#2c2f2e')
   k.bloque(pv,pv.l+.7,.45,y,.4,.3,.5,'#3a3d3c')
   k.bloque(pv,pv.l/2+.9,.06,y+1.4,.4,.02,.3,'#e0c23c')
  }
  k.plano([[-12,17.6],[-1.4,17.6],[-1.4,24],[-12,24]].map(q=>L(...q)),q=>k.piso(q,.235),'#a8a59e','paving')
 }
 yield
 // Muro del letrero: ladrillo con placa de piedra clara, logo de bronce y
 // el nombre tal como se ve en fotos de calle, en un atlas de canvas.
 {
  const m=linea(muroLetrero[0],muroLetrero[1]),y=k.piso(p(m,m.l/2),.33)
  k.bloque(m,m.l/2,0,y-.3,m.l+.2,.42,2.75,ladrilloPlano)
  k.bloque(m,m.l/2,0,y+2.45,m.l+.36,.56,.08,'#c9c3b7')
  for(const u of [0,m.l]){
   k.bloque(m,u,0,y-.3,.62,.62,2.95,ladrilloPlano)
   k.bloque(m,u,0,y+2.65,.7,.7,.08,'#c9c3b7')
  }
  for(const v of [.215,-.215])k.franja(v>0?m:linea(muroLetrero[1],muroLetrero[0]),.31,m.l-.62,y-.05,2.48,.215,ladrillo,'clay',.66)
  // u crece hacia la caseta; la placa ocupa la parte cercana a la calle.
  const c=2.55,ancho=4.0,alto=1.72
  k.bloque(m,c,.235,y+.42,ancho+.1,.05,alto+.1,'#aaa497')
  caraUV(k,m,c-ancho/2,ancho,y+.42,alto,.262,'#ffffff',letrero,atlasPlaca)
  if(n){
   // Tesela del logo en relieve sobre la placa (izquierda de quien lee).
   const ul=c+ancho/2-ancho*320/2048,yc=y+.42+alto*(1-390/880),r=.43
   for(const [du,dy,w,h] of [[0,r,2*r+.04,.035],[0,-r-.035,2*r+.04,.035],[r,-r,.035,2*r],[-r,-r,.035,2*r]])
    k.bloque(m,ul+du,.272,yc+dy,w,.025,h,'#6e5233')
  }
  // Reflectores al pie de la placa.
  for(const u of [c-1.3,c+1.3]){
   k.bloque(m,u,.55,y,.22,.22,.12,'#2d3130')
   if(n)k.bloque(m,u,.55,y+.12,.16,.16,.04,'#ffffff','warm')
  }
 }
 for(const [u,v,g] of bancas){
  const e=eje(P(u,v),P(u+Math.cos(g),v+Math.sin(g)))
  banca(k,e,0,0,n)
 }
 yield
 for(const [a,b] of rejas)yield* cerramiento(k,a,b,n)
}

// Cada cuerpo de colisión se registra en la celda que contiene su centro.
function cuerpos(){
 const r=[]
 const caja=(a,b,ancho)=>{
  const e=linea(a,b)
  r.push([...p(e,e.l/2),e.l,ancho,Math.atan2(e.dz,e.dx)])
 }
 caja([5.6,14.25],[-.5,14.25],4.7)
 caja(...muroLetrero,.62)
 for(const [a,b] of rejas)caja(a,b,.5)
 for(const q of pilares)caja([q[0]+.31,q[1]],[q[0]-.31,q[1]],.62)
 caja(...portonVehicular,.2)
 for(const [u,v,g] of bancas)caja([u+Math.cos(g)*.95,v+Math.sin(g)*.95],[u-Math.cos(g)*.95,v-Math.sin(g)*.95],.5)
 for(const [u,v] of [[-9.5,6.5],[-14,7.2]])r.push([...P(u,v),.14,.14,0])
 return r
}
export const solidos=cuerpos()
export function murosInstitucionales(id,rect){
 if(!celdasArboleda.includes(id))return
 for(const [x,z,w,d,a] of solidos)if(sector([x,z])===id)rect(x,z,w,d,a)
}

// Arbolado: se despeja la plazoleta y se añaden los cipreses de la portería.
const cipreses=[[-6.9,9.1,7.5],[1.6,23.5,11],[7.2,22.8,10],[-15.6,9.4,6]]
export function arboladoOnce(id,d){
 if(!celdasArboleda.includes(id))return
 d[3]=d[3].filter(t=>{
  const x=t[0]-F.a[0],z=t[1]-F.a[1],u=x*F.dx+z*F.dz,v=x*F.dz-z*F.dx
  return !(u>-13.5&&u<16&&v>3.8&&v<21)
 })
 for(const [u,v,h] of cipreses){
  const q=P(u,v)
  if(sector(q)===id&&!d[3].some(r=>Math.hypot(r[0]-q[0],r[1]-q[1])<1.5))d[3].push([...q,h,11])
 }
}

export function* dibujar(b,t,n,d,altura,T,mats){
 if(!celdasArboleda.includes(t.id))return
 materiales(T,mats)
 const k=util(b,altura,T)
 for(const [id,pisos,,q] of d[1]){
  if(!sustituye(id,t.id))continue
  yield* torre(k,orienta(q),Math.max(pisos,18),n,id===2212144694)
 }
 if(t.id==='-16_-11')yield* porteria(k,n)
}
