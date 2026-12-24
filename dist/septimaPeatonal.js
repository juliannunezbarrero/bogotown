// La coordenada longitudinal z crece hacia la Plaza de Bolívar.
// Eje levantado de la red ciclista de la ciudad, de calle 24 a calle 11.
const eje=[
 [7488.5,1668.2],[7491.3,1668.9],[7494.4,1669.5],[7693,1712.4],[7712.5,1716.6],[7897.4,1750.6],
 [7949,1759.1],[8007.2,1768.6],[8035.9,1772.7],[8125,1780.9],
 [8185.7,1789.5],[8205,1790.9],[8347.8,1801.1],[8461,1796.2],
 [8466,1795.9],[8521.9,1786],[8570.2,1781.1],[8717,1770.5],
 [8742.6,1768.7],[8898.2,1755.2],[8903.3,1751.9],[8905.3,1749]
]
// Anchos asimétricos hasta las bandas de fachada. En Santander y Las Nieves
// se conserva el ensanche de las plazas y queda abierto el paso a sus bordes.
const perfiles=[
 [7494.4,5,10.8],[7540,5,12],[7597,6,12],[7620,4.8,12],[7712,4.8,11.1],
 [7750,4.9,11.5],[7772,8.4,11.5],[7813,8,12.7],[7832,5.2,12.7],
 [7860,6.2,13.7],[7890,4.9,12.9],[7910,8.6,12.9],[7950,6.4,14.6],
 [8007,6.1,15.2],[8036,6,14.8],[8060,5.3,15.4],[8105,7.4,15.8],
 [8132,5,15.8],[8152,5.8,15.5],[8190,8.1,14.7],[8240,9.2,13.9],
 [8290,11.9,12.7],[8320,13.6,13.2],[8350,12,13.8],[8380,12,13.8],
 [8400,4.5,13.8],[8455,3.2,13.8],[8480,6.8,14.2],[8522,7.9,14.7],
 [8570,7.3,14.4],[8630,7.9,13.8],[8685,8.8,13.7],[8708,13,13.7],
 [8743,11,13.5],[8791,10.7,13.4],[8830,10.6,13.1],[8898,9.2,13.1],
 [8905.3,9.2,13.1]
]
const limites=[
 [7497.8,7591.6],[7602.7,7707.5],[7718.2,8004.6],[8029.8,8235.1],
 [8243.1,8681.1],[8687.9,8787.1],[8795.6,8905.3]
]
const cruces=[
 // Calle 23, Calle 22, Avenida 19, Calle 12B y Calle 12.
 // Las franjas interrumpen la superficie sin tocar el firme de la calzada.
 [7488.5,7497.8,.034,'verde'],[7591.6,7602.7,-.19],[7707.5,7718.2,.064],
 [8004.6,8029.8,.109,'ladrillo'],[8235.1,8243.1,.11],
 [8681.1,8687.9,.107],[8787.1,8795.6,.082]
]
const carros=[
 [8862,7.1,'dulces','#b25e66','#623d6f','#3f5369','#a97250','#434b5b'],
 [8654,-4.8,'tinto','#d1b088','#4d665b','#774b52','#bd8460','#604542'],
 [8322,7.5,'fruta','#d9ad54','#5c7f6c','#43777d','#906049','#ede0b8'],
 [7968,8.5,'tinto','#616e7e','#77494a','#b4865d','#ad754d','#5b3734'],
 [7779,-5.4,'dulces','#92555b','#8b6b47','#423d58','#89553c','#39424a'],
 [7653,8,'fruta','#8f9371','#57728b','#686253','#c18b64','#484f40']
]
const mobiliario=[
 [7534,6.15,'jardin'],[7839,7.45,'banca'],[8358,6.85,'banca'],
 [8840,6.17,'jardin'],[8883,6.17,'jardin']
]
const {abs,ceil,cos,floor,hypot,max,min,PI,sin}=Math
const zCelda=z=>floor((z+243)/256)
export const celdasSeptimaPeatonal=['6_30','7_30','7_31','7_32','7_33','7_34','7_35']
const entorno=new Set(celdasSeptimaPeatonal)
const pasoTextura=1.6
const claveAdoquin='adoquinSeptima',claveLosa='losaSeptima'

function interpolar(tabla,s,col){
 let k=1
 while(k+1<tabla.length&&s>tabla[k][0])k++
 const a=tabla[k-1],c=tabla[k],f=max(0,min(1,(s-a[0])/(c[0]-a[0])))
 return a[col]+(c[col]-a[col])*f
}
const xEje=s=>interpolar(eje,s,1)
const punto=(s,v)=>[xEje(s)+v,s]

// El otro eje de calle 23 atraviesa la Séptima. La prueba sobre todos los
// vértices conserva ese ramal y los tramos del puente en la geometría base.
export function ciclorutaOriginal(r){
 return r.length>1&&r.every(([x,z])=>z>=7488.49&&z<=8905.31&&abs(x-xEje(z))<.17)
}

const rebajes=cruces.map(([a,b,,tipo])=>{
 const x=xEje((a+b)/2),ancho=tipo==='verde'?6.75:tipo==='ladrillo'?5.75:1.91
 return [x-ancho,x+ancho,a-1.4,b+3.1]
})

// Un tramo de sardinel puede atravesar todo el rebaje con sus vértices
// fuera. Conservar sus dos extremos y terminar el andén junto al cruce.
export function bordesSeptima(bordes){
 const r=[]
 for(const borde of bordes){
  let tramo=[]
  const cerrar=()=>{
   if(tramo.length>1)r.push(tramo)
   tramo=[]
  }
  for(let k=1;k<borde.length;k++){
   const A=borde[k-1],B=borde[k],dx=B[0]-A[0],dz=B[1]-A[1]
   const cortar=(v,desde,hasta)=>{
    const p=(desde-A[v])/(v?dz:dx),q=(hasta-A[v])/(v?dz:dx)
    return [min(p,q),max(p,q)]
   }
   const cortes=[]
   for(const [x0,x1,z0,z1] of rebajes){
    if(max(A[0],B[0])<=x0||min(A[0],B[0])>=x1||
     max(A[1],B[1])<=z0||min(A[1],B[1])>=z1)continue
    const [a,b]=dx?cortar(0,x0,x1):[0,1], [s,t]=dz?cortar(1,z0,z1):[0,1]
    const inicio=max(a,s,0),fin=min(b,t,1)
    if(fin-inicio>1e-7)cortes.push([inicio,fin])
   }
   if(!cortes.length){
    if(!tramo.length)tramo.push(A)
    tramo.push(B)
    continue
   }
   const punto=f=>[A[0]+dx*f,A[1]+dz*f]
   let f=0
   for(const [desde,hasta] of cortes.sort((a,b)=>a[0]-b[0])){
    if(desde>f){
     if(!tramo.length)tramo.push(punto(f))
     tramo.push(punto(desde))
    }
    cerrar()
    f=max(f,hasta)
   }
   if(f<1)tramo.push(punto(f),B)
  }
  cerrar()
 }
 return r
}

function prepararPavimento(T,mats){
 if(!mats||mats[claveAdoquin])return
 for(const [clave,losas] of [[claveAdoquin,false],[claveLosa,true]]){
  const lado=128,datos=new Uint8ClampedArray(lado*lado*4)
  for(let y=0;y<lado;y++)for(let x=0;x<lado;x++){
   const pasoX=losas?64:16,pasoY=losas?64:8,hilera=floor(y/pasoY)
   const corrimiento=(hilera%2)*pasoX*.5
   const columna=floor((x+corrimiento)/pasoX)%(lado/pasoX)
   const vx=(x+corrimiento)%pasoX,vy=y%pasoY
   const junta=vx===0||vy===0,bisel=vx===1||vy===1||vx===pasoX-1||vy===pasoY-1
   const grano=((x*37+y*71+x*y*11)%13)-6
   const variacion=(columna*29+hilera*17+columna*hilera*7)%17-8
   const tono=junta?(losas?186:140)+grano:bisel?210+variacion+grano:242+variacion+grano
   const k=(y*lado+x)*4
   datos[k]=tono;datos[k+1]=tono;datos[k+2]=tono;datos[k+3]=255
  }
  const mapa=new T.DataTexture(datos,lado,lado)
  mapa.colorSpace=T.SRGBColorSpace
  mapa.wrapS=mapa.wrapT=T.RepeatWrapping
  mapa.magFilter=T.LinearFilter
  mapa.minFilter=T.LinearMipmapLinearFilter
  mapa.generateMipmaps=true
  mapa.anisotropy=4
  mapa.needsUpdate=true
  const material=mats.paint.clone()
  material.onBeforeCompile=mats.solid.onBeforeCompile
  material.customProgramCacheKey=()=>clave
  material.map=mapa
  material.name=losas?'Losa de la Séptima':'Adoquín de la Séptima'
  material.userData.sueloSeptima=true
  mats[clave]=material
 }
}

// Recorta las caras sobre los límites de las celdas. Los atributos del corte
// continúan en la celda contigua y siguen la misma coordenada de textura.
function cortar(p,eje,limite,signo){
 if(!p.length)return p
 const r=[]
 let a=p.at(-1),sa=(a[eje]-limite)*signo
 for(const b of p){
  const sb=(b[eje]-limite)*signo
  if((sa<0)!==(sb<0)){
   const f=sa/(sa-sb)
   r.push(a.map((v,k)=>v+f*(b[k]-v)))
  }
  if(sb>=0)r.push(b)
  a=b;sa=sb
 }
 return r
}

function superficie(b,id){
 const [i,j]=id.split('_').map(Number),x0=i*256-128,z0=j*256-243
 return (material,color,local,h)=>{
  let p=local.map(([s,v])=>[xEje(s)+v,s,v])
  p=cortar(cortar(cortar(cortar(p,0,x0,1),0,x0+256,-1),1,z0,1),1,z0+256,-1)
  for(let i=2;i<p.length;i++){
   const a=p[0],c=p[i-1],d=p[i]
   const cruz=(c[1]-a[1])*(d[0]-a[0])-(c[0]-a[0])*(d[1]-a[1])
   if(abs(cruz)<.000001)continue
   const q=cruz>0?[a,c,d]:[a,d,c]
   b.face(material,q.map(([x,z])=>[x,h,z]),color,q.flatMap(([,z,v])=>[v/pasoTextura,z/pasoTextura]))
  }
 }
}
const cinta=(s,t,a,b,c=a,d=b)=>[[s,a],[t,c],[t,d],[s,b]]

function pictograma(plano,s,v,sentido,n){
 const tinta='#fcf2d9',y=.226
 const P=([x,z])=>[s+sentido*z,v+sentido*x]
 const pol=(p,c=tinta)=>plano('paint',c,p.map(P),y)
 const linea=(a,b,ancho=.049)=>{
  const dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz),u=-dz*ancho/l,w=dx*ancho/l
  pol([[a[0]+u,a[1]+w],[b[0]+u,b[1]+w],[b[0]-u,b[1]-w],[a[0]-u,a[1]-w]])
 }
 // La flecha apunta en el mismo sentido de lectura que la bicicleta.
 pol([[-.07,-.58],[.07,-.58],[.07,-1.05],[-.07,-1.05]])
 pol([[-.26,-1.02],[.26,-1.02],[0,-1.36]])
 if(!n)return
 const N=n===2?14:9,r=.17,grueso=.035
 for(const x of [-.243,.243])for(let j=0;j<N;j++){
  const a=j*2*PI/N,b=(j+1)*2*PI/N
  const p=(t,d)=>[x+cos(t)*d,sin(t)*d*.98]
  pol([p(a,r),p(b,r),p(b,r-grueso),p(a,r-grueso)])
 }
 const trasera=[-.243,0],delantera=[.243,0],caja=[-.02,.002],sillin=[-.13,-.25],timon=[.14,-.23]
 for(const [a,b] of [[trasera,caja],[trasera,sillin],[caja,sillin],[sillin,timon],[caja,timon],[delantera,timon],[timon,[.12,-.32]],[[-.20,-.26],[-.058,-.26]]])linea(a,b,.025)
}

function* pavimento(plano,id,n){
 const j=Number(id.split('_')[1]),z0=j*256-243,z1=z0+256
 for(const [inicio,fin] of limites){
  const a=max(inicio,z0),b=min(fin,z1)
  if(a>=b)continue
  const hitos=[a,b,...eje.map(([s])=>s),...perfiles.map(([s])=>s)].filter(s=>s>=a&&s<=b)
  hitos.sort((s,t)=>s-t)
  for(let j=1;j<hitos.length;j++){
   const inicial=hitos[j-1],final=hitos[j]
   if(final-inicial<.0001)continue
   const pasos=ceil((final-inicial)/(n===2?3.8:n?5.5:7))
   for(let k=0;k<pasos;k++){
    const s=inicial+(final-inicial)*k/pasos,t=inicial+(final-inicial)*(k+1)/pasos
    const antiguo=(s+t)*.5>8465,gris=antiguo?'#d1c5b1':'#c3b8a9'
    const anchoV=q=>[-interpolar(perfiles,q,1),interpolar(perfiles,q,2)]
    const [i,d]=anchoV(s),[I,D]=anchoV(t)
    const adoquin=antiguo?'#ceb583':'#c1a688'
    const borde=max(i,-3.56),bordeFinal=max(I,-3.56)
    plano(claveLosa,gris,cinta(s,t,i,borde,I,bordeFinal),.204)
    plano(claveAdoquin,adoquin,cinta(s,t,borde,-1.52,bordeFinal,-1.52),.204)
    plano(claveAdoquin,antiguo?'#baa889':'#9a9384',cinta(s,t,-1.52,1.52),.206)
    plano(claveAdoquin,adoquin,cinta(s,t,1.52,4.65),.204)
    plano(claveLosa,gris,cinta(s,t,4.65,d,4.65,D),.204)
    for(const [l,r] of [[-1.73,-1.50],[1.50,1.73]])plano(claveLosa,'#ded1b6',cinta(s,t,l,r),.210)
    for(const v of [-3.72,4.67]){
     if(v<max(i,I)||v+.12>min(d,D))continue
     plano(claveLosa,'#cabda5',cinta(s,t,v-.04,v+.16),.210)
     plano('paint','#454640',cinta(s,t,v,v+.11),.214)
     if(n===2)for(let u=ceil(s/.22)*.22;u+.034<t;u+=.22)plano('paint','#8b8880',cinta(u,u+.034,v+.009,v+.101),.216)
    }
    yield
   }
  }
  if(n){
   for(let s=ceil((inicio+2.2)/5.2)*5.2;s+1.9<fin-1.7;s+=5.2){
    if(s+1.9<z0||s>z1)continue
    plano('paint','#e3bd56',cinta(s,s+1.9,-.050,.050),.222)
   }
  }
  for(let s=inicio+8;s<fin-5;s+=37){
   if(s<z0-2||s>z1+2)continue
   pictograma(plano,s,-.78,1,n)
   pictograma(plano,s,.78,-1,n)
   yield
  }
 }
 for(const [s,t,pendiente,tipo] of cruces){
  if(t+2<z0||s-2>z1)continue
  if(tipo){
   const verde=tipo==='verde',w=verde?6.65:5.85
   for(let u=s;u<t;u+=1.35){
    const a=min(u+1.35,t)
    plano(claveAdoquin,verde?'#947c70':'#ae8e7a',[[u,-w],[a,-w],[a,w],[u,w]],.206)
    if(verde)plano(claveAdoquin,'#a2a26b',cinta(u,a,-1.54,1.54),.213)
    yield
   }
   if(verde)for(let u=s+.3;u+.37<t;u+=.75)for(const [v,w] of [[-6.33,-2.08],[2.08,6.33]]){
    plano('paint','#f0e9dc',[[u+v*pendiente,v],[u+.37+v*pendiente,v],[u+.37+w*pendiente,w],[u+w*pendiente,w]],.223)
   }
  }
  const cota=tipo ? .224 : .211
  // Los cuadros delimitan el cruce manteniendo su firme vial.
  for(const v of [-1.53,1.29])for(let u=s+.25;u+.43<t;u+=1.08){
   const a=u+v*pendiente,c=a+.43
   plano('paint','#f2e9d8',cinta(a,c,v,v+.24),cota)
  }
  if(n&&(tipo==='verde'||t-s>20))for(let u=s+1.4;u+1.65<t-1;u+=5.2){
   plano('paint','#e4be58',cinta(u,u+1.65,-.045,.045),cota)
  }
  yield
 }
}

const giro=s=>Math.atan2(1,(xEje(s+.6)-xEje(s-.6))/1.2)

function jardinOBanca(b,n,s,v,tipo,altura){
 const [x,z]=punto(s,v),rumbo=giro(s),u=cos(rumbo),w=sin(rumbo)
 const y=altura(x,z)+.204
 const p=(a,h,c)=>{
  const X=x+u*a-w*c,Z=z+w*a+u*c
  return [X,y+h-altura(X,Z),Z]
 }
 const caja=(a,h,c,L,H,P,color)=>b.box('solid',color,...p(a,h,c),L,H,P,rumbo)
 const barra=(a,c,r,color)=>b.rod('solid',color,p(...a),p(...c),r,r,n===2?6:4)
 if(tipo==='banca'){
  for(const a of [-.57,.57]){
   caja(a,.19,0,.11,.38,.4,'#5e5a50')
   caja(a,.51,.18,.075,.47,.070,'#534f45')
  }
  for(const c of [-.15,-.05,.05,.15])caja(0,.427,c,1.56,.057,.088,'#937451')
  for(const h of [.57,.67,.77])caja(0,h,.20,1.56,.08,.046,'#8a6849')
  return
 }
 caja(0,.095,0,2.05,.19,.84,'#979183')
 caja(0,.191,0,1.90,.039,.72,'#625545')
 const verde='#425745'
 for(const signo of [-1,1])for(let a=-.72;a<=.73;a+=.36){
  for(let k=0;k<(n?7:4);k++){
   const t=k*.99+a*2,radio=.13+(k%3)*.041,c=signo*.17
   const alto=.30+.078*(k%4),punta=[a+cos(t)*radio,alto,c+sin(t)*radio]
   const base=[a,.20,c],mitad=[a+cos(t)*radio*.38,alto*.83,c+sin(t)*radio*.38]
   const P=[p(...base),p(mitad[0]-.045,mitad[1],mitad[2]+.042),p(...punta),p(mitad[0]+.045,mitad[1],mitad[2]-.042)]
   const color=['#849254','#a5a960','#657947','#92a660'][k%4]
   b.face('solid',P,color)
   b.face('solid',[...P].reverse(),color)
  }
 }
 for(const c of [-.36,.36])for(const a of [-.72,-.24,.24,.72]){
  const contar=n===2?7:4
  for(let k=1;k<=contar;k++){
   const aro=t=>[a+.245*cos(t),.17+.31*sin(t),c]
   barra(aro((k-1)*PI/contar),aro(k*PI/contar),.019,verde)
  }
 }
}

// Desplazamiento del vendedor en los ejes locales del carrito.
const dependienteU=.13,dependienteV=.93
function carrito(b,n,s,v,tipo,lona,panel,ropa,cuero,gorra,altura){
 const [x,z]=punto(s,v),rumbo=giro(s)
 const c=cos(rumbo),d=sin(rumbo),signo=Math.sign(v)
 const base=altura(x,z)+.21
 const P=(u,y,w)=>{
  const X=x+c*u-d*w,Z=z+d*u+c*w
  return [X,base+y-altura(X,Z),Z]
 }
 const caja=(u,y,w,a,h,p,color,m='solid')=>b.box(m,color,...P(u,y,w),a,h,p,rumbo)
 const varilla=(a,q,r,color,seg=6)=>b.rod('solid',color,P(...a),P(...q),r,r,seg)
 const disco=(a,q,r,final,color,seg=8)=>b.rod('solid',color,P(...a),P(...q),r,final,seg)
 const hierro='#49504e',llanta='#2f3330',acero='#b6b5a4'
 caja(0,.44,0,1.43,.13,.77,hierro)
 caja(0,.76,0,1.28,.45,.70,panel)
 caja(0,1.018,0,1.42,.065,.77,tipo==='fruta'?'#b7a27d':acero)
 for(const u of [-.48,.48]){
  varilla([u,.26,-.43],[u,.26,.43],.035,hierro)
  for(const w of [-.42,.42]){
   disco([u,.26,w-.049],[u,.26,w+.049],.225,.225,llanta,n===2?12:8)
   if(n)disco([u,.26,w-.055],[u,.26,w+.055],.139,.139,acero,n===2?10:6)
   if(n===2)disco([u,.26,w-.059],[u,.26,w+.059],.105,.105,hierro,9)
  }
 }
 const sombrilla=tipo!=='tinto'||s>8400
 if(sombrilla){
  varilla([-.22,1.02,0],[-.22,2.42,0],.026,hierro)
  const N=n===2?10:n?8:6
  for(let j=0;j<N;j++){
   const a=j*2*PI/N,d=(j+1)*2*PI/N,R=tipo==='fruta'?1.02:1.10
   const A=P(-.22,2.42,0),B=P(-.22+R*cos(a),2.04,R*sin(a)),C=P(-.22+R*cos(d),2.04,R*sin(d))
   const color=j%2?lona:tipo==='dulces'?'#d7868b':tipo==='fruta'?'#c3b989':'#d2bb91'
   b.face('solid',[A,C,B],color)
   b.face('solid',[A,B,C],color)
   if(n){
    const p=[C,B,P(-.22+R*cos(a),1.97,R*sin(a)),P(-.22+R*cos(d),1.97,R*sin(d))]
    b.face('solid',p,lona)
    b.face('solid',[...p].reverse(),lona)
   }
   if(n===2)varilla([-.22,2.384,0],[-.22+R*cos(a),2.027,R*sin(a)],.012,hierro,4)
  }
 }
 if(n){
  for(const w of [-.36,.36]){
   caja(0,.8,w,1.13,.09,.017,'#d8bc77')
   caja(0,.926,w,1.27,.027,.024,acero)
  }
  varilla([.62,.99,-.31],[.88,.91,-.31],.025,hierro)
  varilla([.88,.91,-.31],[.88,.91,.31],.025,hierro)
  varilla([.88,.91,.31],[.62,.99,.31],.025,hierro)
  if(tipo==='tinto'){
   for(const [u,w,r,h,color] of [[-.38,.12,.115,.29,'#b44034'],[-.08,.13,.108,.34,'#dfc98e'],[.2,.13,.106,.26,'#345b74']]){
    disco([u,1.05,w],[u,1.05+h,w],r,r-.008,color)
    disco([u,1.05+h,w],[u,1.10+h,w],r*.84,r*.79,hierro)
   }
   if(n===2)for(let i=0;i<4;i++)disco([.40+i*.052,1.06,-.23],[.40+i*.052,1.125,-.23],.023,.032,'#e7dec3')
  }else{
   for(const u of [-.37,.19]){
    caja(u,1.063,0,.47,.073,.56,tipo==='fruta'?'#9c7853':'#7c6263')
    for(let k=0;k<(n===2?12:6);k++){
     const a=u+(k%4)*.098-.147,w=floor(k/4)*.135-.135
     const color=(tipo==='fruta'?['#d38a38','#d4a347','#7b914e']:['#b95847','#d7b34e','#759196'])[(k+floor(u*10)+9)%3]
     if(tipo==='fruta')disco([a,1.09,w],[a,1.19,w],.052,.037,color)
     else caja(a,1.17,w,.072,.14,.05,color)
    }
   }
  }
 }
 // Vendedor de pie en la banda de mobiliario. Los pies se apoyan en la
 // pendiente local y la postura junto al mostrador cambia con la mano.
 const a=dependienteU,w=-signo*dependienteV,camisa=ropa,jeans='#41484e',zapato='#404039'
 for(const k of [-1,1]){
  const u=a+k*.093
  disco([u,.105,w],[u,.56,w+k*.018],.064,.096,jeans,n?7:5)
  disco([u,.56,w+k*.018],[a+k*.092,.81,w],.098,.103,jeans,n?7:5)
  caja(u,.063,w+signo*.046,.137,.121,.232,zapato)
 }
 disco([a,.78,w],[a-.026,1.263,w+signo*.025],.172,.213,camisa,n?8:6)
 disco([a-.026,1.25,w],[a-.026,1.36,w],.074,.071,cuero)
 disco([a-.024,1.34,w],[a-.018,1.56,w+signo*.023],.107,.081,cuero,n===2?10:7)
 disco([a-.02,1.54,w+signo*.022],[a-.022,1.63,w+signo*.025],.114,.088,gorra)
 caja(a-.02,1.55,w+signo*.108,.179,.033,.176,gorra)
 if(n===2){
  const frente=(u,y,z,l,h,p,color)=>caja(a-.02+u,y,w+signo*z,l,h,p,color)
  for(const lado of [-1,1]){
   frente(.036*lado,1.466,.098,.021,.013,.014,'#362923')
   frente(.036*lado,1.488,.095,.032,.009,.012,'#473127')
   frente(.094*lado,1.44,.008,.027,.048,.033,cuero)
  }
  frente(0,1.438,.107,.031,.039,.032,cuero)
  frente(0,1.397,.11,.047,.009,.012,'#744139')
  frente(0,1.59,.12,.064,.028,.012,'#e3d7b7')
  if(tipo!=='dulces'){
   const delantal=tipo==='fruta'?'#324e45':'#584438'
   frente(0,1.014,.213,.292,.361,.024,delantal)
   frente(0,.94,.23,.194,.094,.014,'#897761')
   for(const lado of [-1,1])frente(lado*.098,1.215,.213,.033,.116,.022,delantal)
  }
 }
 if(n)for(const k of [-1,1]){
  const hombro=[a+k*.205,1.23,w],codo=[a+k*.255,1.035,w+signo*.156],mano=[a+k*.18,1.06,w+signo*.40]
  disco(hombro,codo,.071,.052,camisa)
  disco(codo,mano,.054,.035,camisa)
  disco(mano,[mano[0],1.035,mano[2]+signo*.073],.042,.034,cuero)
 }
}

export function obstaculosCarritos(id,rect){
 if(!entorno.has(id))return
 for(const [s,v] of carros){
  if(id!=='7_'+zCelda(s))continue
  const [x,z]=punto(s,v),r=giro(s),c=cos(r),d=sin(r),w=-Math.sign(v)*dependienteV
  rect(x,z,1.76,.88,r)
  rect(x+c*dependienteU-d*w,z+d*dependienteU+c*w,.46,.36,r)
 }
 for(const [s,v,tipo] of mobiliario){
  if(id!=='7_'+zCelda(s))continue
  const jardin=tipo==='jardin'
  rect(...punto(s,v),jardin?2.05:1.56,jardin?.84:.45,giro(s))
 }
}

export {obstaculosCarritos as murosInstitucionales}

export function* dibujar(b,{id},n,_datos,altura,T,mats){
 if(!entorno.has(id))return
 prepararPavimento(T,mats)
 yield* pavimento(superficie(b,id),id,n)
 for(const [s,v,...detalles] of carros){
  if(id!=='7_'+zCelda(s))continue
  carrito(b,n,s,v,...detalles,altura)
  yield
 }
 for(const [s,v,tipo] of mobiliario){
  if(id!=='7_'+zCelda(s))continue
  jardinOBanca(b,n,s,v,tipo,altura)
  yield
 }
}

// El corredor no tiene bordillos vehiculares longitudinales. Reservar
// itinerarios a ambos lados sin fabricar una calzada para el tráfico.
export function arboladoOnce(id,d){
 if(id==='6_30'||!entorno.has(id))return
 const z0=Number(id.split('_')[1])*256-243
 const rutas=[]
 for(const [s,t] of limites){
  const a=max(z0,s+1),b=min(z0+256,t-1)
  if(b-a<14)continue
  const n=ceil((b-a)/30)
  for(let i=0;i<n;i++){
   const u=a+(b-a)*i/n,v=a+(b-a)*(i+1)/n
   // El sentido de la línea determina el lado hacia el cual se desplaza
   // la ruta de acera. La segunda persona camina por el costado exterior.
   rutas.push([punto(u,-2.23),punto(v,-2.23)],[punto(v,2.49),punto(u,2.49)])
  }
 }
 d.paseos=rutas
}
