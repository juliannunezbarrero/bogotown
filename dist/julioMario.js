import {capitales,escribir} from './letraMinuscula.js'
// Catastro IDECA y referencias de Bermúdez Arquitectos. Eje paralelo a la
// fachada norte: u hacia oriente, v hacia la calle 170. Cotas y ejes en metros.
const principal='-20_-28',predio=2210067985
export const celdasJulioMario=[principal,'-19_-28','-20_-27','-19_-27','-20_-29']
export const sustituye=(id,celda)=>id===predio&&celda===principal
const ox=-5058,oz=-7349,angulo=Math.atan2(15.34,95.01)
const c=Math.cos(angulo),s=Math.sin(angulo)
export const puntoJulioMario=(u,v)=>[ox+u*c+v*s,oz+u*s-v*c]
const uv=(x,z)=>[(x-ox)*c+(z-oz)*s,(x-ox)*s-(z-oz)*c]
const normal=([x,z],[a,b],[p,q])=>(a-x)*(q-z)-(b-z)*(p-x)
const cemento='#dbd6c8',canto='#b7afa1',piedra='#cbcbc1',rosso='#9d7967'
const metal='#74756b',gris='#53584e',oscuro='#3c4b4e',verde='#637448'
const lados=(q)=>q.map((p,i)=>[p,q[(i+1)%q.length]])
const area=q=>lados(q).reduce((a,[p,z])=>a+normal(q[0],p,z),0)
const cuadro=(a,b,v,w)=>[[a,v],[b,v],[b,w],[a,w]]
// La explanada del acceso queda al oriente del centro del conjunto. Los
// cilindros y el primer peldaño se sitúan con la ortofoto de Esri.
const entrada=59
export const puntoAccesoJulioMario=(u,v)=>puntoJulioMario(u+entrada,v)
const conector=[[-4.5,-5,4.5,3],[-15,3,15,9],[-21,9,21,13.6]]
const gradas=Array.from({length:8},(_,i)=>({a:-15-i*.28,b:15+i*.28,v:13.6+i*4.8,w:18.4+i*4.8,h:1.24-(i+1)*.135}))
const rampas=[[-21,-17],[17,21]]
const alturaRampa=v=>.16+1.08*Math.max(0,Math.min(1,(54-v)/40.4))
const luminariasCasa=[[-24,18],[23,17],[-24,45],[23,45]]
const columnas=[[-4.04,-.2],[4.04,-.2]]
const chimeneas=[[-9.4,6.3],[7.7,5.4]]
const jardineras=Array.from({length:6},(_,i)=>{
 const v=19.0+i*5.5
 return i%2?[[-14.2,-8.7,v,v+2.7],[5.2,12.7,v,v+2.7]]:[[-12.1,-5.1,v,v+2.7],[8.4,15.2,v,v+2.7]]
}).flat()
function entre(u,v,a,b,vi,vf){return u>=a&&u<=b&&v>=vi&&v<=vf}
export function pisoJulioMario(x,z,previo){
 const [a0,v]=uv(x,z),u=a0-entrada
 let suelo=0
 if(conector.some(([a,vi,b,vf])=>entre(u,v,a,b,vi,vf)))suelo=1.24
 for(const {a,b,v:vi,w,h} of gradas)if(entre(u,v,a,b,vi,w))suelo=Math.max(suelo,h)
 for(const [a,b] of rampas)if(entre(u,v,a,b,13.6,54))suelo=Math.max(suelo,alturaRampa(v))
 if(entre(u,v,-21,21,52,59))suelo=Math.max(suelo,.16)
 return Math.abs(suelo-previo)<.49?suelo:0
}
const mobiliario={
 [principal]:{bancas:[[-2,-110],[-20,-117],[-22,-141]],faroles:[[-17,-109],[13,-128],[-21,-152]]},
 '-19_-28':{bancas:[[91,-93],[101,-104],[108,-111]],faroles:[[114,-88],[119,-126],[116,-146]]},
 '-20_-27':{bancas:[[31,-181],[43,-196]],faroles:[[36,-189]]},
 '-19_-27':{bancas:[[103,-191],[111,-179]],faroles:[[105,-187]]},
 '-20_-29':{bancas:[],faroles:[]}
}
function cesta(b,altura,T,punto=puntoJulioMario){
 const mundo=(q,y)=>{const [x,z]=punto(...q);return [x,y-altura(x,z),z]}
 const suelo=q=>altura(...punto(...q))
 const fase=q=>q.map(a=>a*.46)
 const base=(q,y,color,m='solid')=>{
  for(const t of T.ShapeUtils.triangulateShape(q.map(p=>new T.Vector2(...p)),[])){
   const pts=t.map(i=>q[i])
   if(area(pts)<0)pts.reverse()
   b.face(m,pts.map(p=>mundo(p,y(p))),color,pts.flatMap(fase))
  }
 }
 const sueloPintado=(q,h,color,m='paving')=>base(q,p=>suelo(p)+h,color,m)
 function pared(a,b0,abajo,arriba,col,mat='cement'){
  const largo=Math.hypot(a[0]-b0[0],a[1]-b0[1])
  const ai=abajo(a),bi=abajo(b0),as=arriba(a),bs=arriba(b0)
  b.face(mat,[mundo(a,ai),mundo(b0,bi),mundo(b0,bs),mundo(a,as)],col,[0,ai*.47,largo*.47,bi*.47,largo*.47,bs*.47,0,as*.47])
 }
 function tira(a,b0,v,y,h,col,mat='solid'){
  if(b0>a&&h>0)pared([b0,v],[a,v],()=>y,()=>y+h,col,mat)
 }
 function caja(u,v,y,w,d,h,col,mat='solid',giro=0){
  const [x,rel,z]=mundo([u,v],y+h/2)
  b.box(mat,col,x,rel,z,w,h,d,angulo+giro)
 }
 function barra(a,b0,ya,yb,r,col,r2=r,n=6){
  b.rod('solid',col,mundo(a,ya),mundo(b0,yb),r,r2,n)
 }
 function volumen(q,y,alto,col,techo=col,mat='cement'){
  for(const [a,b0] of lados(area(q)>0?q:[...q].reverse()))pared(a,b0,y,()=>alto,col,mat)
  base(q,()=>alto,techo,mat)
 }
 return {mundo,suelo,base,sueloPintado,pared,tira,caja,barra,volumen,b}
}
const tonosVidrio=['#49616b','#576f78','#53676a','#4a6166','#384e53','#587278']
function vidrio(k,n,a,b,v,y,h,paso){
 const cols=Math.ceil((b-a)/paso),w=(b-a)/cols,filas=n?Math.ceil(h/2.1):1
 for(let j=0;j<filas;j++){
  const alto=h/filas,py=y+j*alto
  for(let i=0;i<cols;i++){
   const u=a+i*w
   k.tira(u,u+w,v,py,alto,tonosVidrio[(i+2*j)%tonosVidrio.length])
   if(n)k.tira(u,u+.061,v+.042,py,alto,metal)
   if(n===2&&j===0)k.tira(u+.15,u+w-.16,v+.024,py+.14,.065,'#7d9896')
  }
  if(j)k.tira(a,b,v+.044,py-.033,.073,metal)
 }
 k.tira(a,b,v+.04,y-.04,.08,canto)
 k.tira(a,b,v+.04,y+h-.04,.08,canto)
}
// Nombre tallado en el dintel: capitales romanas en vector, iniciales mayores (foto de febrero de 2013).
const tallada=capitales(.1)
function tallado(k,frase,u,v,y,alto,color){
 const poner=q=>k.b.face('solid',q.map(([x,h])=>k.mundo([u-x,v],h)),color,q.flatMap(([x,h])=>[x*.46,h*.46]))
 let x=0
 for(const palabra of frase.split(' ')){
  for(const [i,l] of [...palabra].entries()){const h=i?alto*.84:alto,w=tallada[l][0]*h;escribir(poner,tallada,l,x+w/2,y,h,.1,14);x+=w+.1*alto}
  x+=.42*alto
 }
}
// El extremo norte del catastro incluye una proyección de cubierta.
 // El cerramiento público queda detrás del puente según la ortofoto.
function contorno(ring){
 return ring.map(p=>{const [u,v]=uv(...p);return [u,u>44&&v>10?-6.1+(v-13)*.20:v]})
}
export function huellasJulioMario(id,ring){
 if(id===predio)return [contorno(ring).map(p=>puntoJulioMario(...p))]
}
function* edificio(k,n,ring){
 const base=k.suelo([entrada,-3])+1.24
 const q=contorno(ring),limites=area(q)>0?q:[...q].reverse(),alto=base+10.5
 // La huella existente sigue resolviendo las colisiones. Una capa posterior
 // del cuerpo principal respalda el vidrio y deja visibles sus jambas.
 for(const [a,b] of lados(limites)){
  const l=Math.hypot(b[0]-a[0],b[1]-a[1])
  if(l<.05)continue
  const centro=(a[0]+b[0])*.5,v=(a[1]+b[1])*.5
  const col=centro<-33&&v<4?'#b59e8a':cemento
  k.pared(a,b,p=>k.suelo(p)-.34,()=>alto,col)
  if(n&&l>9){
   const dx=(b[0]-a[0])/l,dv=(b[1]-a[1])/l
   const offset=p=>[p[0]+dv*.023,p[1]-dx*.023]
   for(let y=base+.45;y<alto-.21;y+=1.44)
    k.pared(offset(a),offset(b),()=>y,()=>y+.022,canto,'solid')
  }
 }
 k.base(q,()=>alto,'#b5b3a8','cement')
 yield
 // El portal principal se abre bajo la cubierta horizontal, con cajas
 // laterales en concreto claro y galerías acristaladas enmarcadas.
 k.caja(67,-5.8,base+8.4,72.4,1.68,2.43,cemento,'cement')
 vidrio(k,n,34.3,100.8,-4.89,base-.55,8.95,n===2?2.9:n?5.7:13)
 for(const u of [32,42,71,88,102])k.caja(u,-4.88,base-1.12,1.25,.63,10.1,cemento,'cement')
 k.caja(100.6,-12.5,base-1,6.8,11.5,14.6,cemento,'cement')
 k.caja(-24,-10,base-1,51,13,5.85,cemento,'cement')
 vidrio(k,n,-45,1.7,-3.36,base+1.01,2.56,n===2?3.8:7.4)
 // Cubierta escalonada de la sala de lectura, lucernarios longitudinales
 // y terraza de ladrillo en el encuentro con el cuerpo de los teatros.
 k.caja(56,-44,alto-.03,53,28,1.04,'#dcd8c9','cement')
 const ladosClaros=cuadro(29.5,82.5,-30,-58),parteAlta=cuadro(35,77,-33.1,-54.1)
 for(const [i,[A,B]] of lados(ladosClaros).entries()){
  const C=parteAlta[(i+1)%4],D=parteAlta[i]
  k.b.face('cement',[k.mundo(A,alto+1.01),k.mundo(B,alto+1.01),k.mundo(C,alto+2.53),k.mundo(D,alto+2.53)],'#dbd9cb')
 }
 k.base(parteAlta,()=>alto+2.53,'#dedcd0','cement')
 for(let i=0;i<4;i++){
  const u=36+i*10
  const a=[u,-39],b=[u+6.3,-39],d=[u,-46],e=[u+6.3,-46],y=alto+2.535
  k.b.face('cement',[k.mundo(a,y),k.mundo(b,y),k.mundo(e,y+1.21),k.mundo(d,y+1.21)],'#e1e0d6')
  k.pared(e,d,()=>y,()=>y+1.21,'#586e70','solid')
  if(n)for(const t of [u+.35,u+3.15,u+6.01])k.caja(t,-46.015,y,.088,.071,1.16,'#6b7777')
 }
 for(let u=25;u<93;u+=5){
  const w=Math.min(93,u+5)
  k.base(cuadro(u,w,-26,-29.88),()=>alto+.03,'#b17d62','pavers')
  k.caja(u+(w-u)/2,-26,alto+.04,w-u,.18,.62,canto,'cement')
 }

 yield
 // Cajas escénicas y volumen curvo rosado detrás de la fachada pública.
 const teatro=[[-21,-9],[-46,-10],[-47,-17],[-39,-33],[-34,-41],[-7,-42],[1,-35]]
 k.volumen(teatro,()=>alto-.1,base+16.1,rosso,'#a39987')
 k.caja(3,-52,base+15.92,23,24,4.4,'#b18c73','cement')
 k.caja(-5,-43,base+19.63,8,2.6,.88,'#999486','cement')
 k.caja(-36,-21,base-.2,8.7,11.6,17.75,cemento,'cement')
 vidrio(k,n,-35,-10,-9.82,base+13.03,2.14,n===2?2.4:4.5)
 if(n){
  for(let i=0;i<5;i++)k.tira(-35,-10,-9.77,base+10.7+i*.91,.018,'#755f54')
  for(let i=0;i<5;i++){
   const u=-5+i*3.74
   for(const v of [-48,-56]){
    k.caja(u,v,base+20.31,2.97,6.49,.13,'#4e5c61')
    if(n===2)for(let j=0;j<5;j++)k.caja(u,v-2.55+j*1.27,base+20.445,2.97,.032,.012,'#899497')
   }
  }
 }
 yield
 // Vestíbulo norte, dintel de acceso, marquesina y puertas acristaladas.
 k.caja(entrada,-4.8,base+3.24,20,2.3,1.44,cemento,'cement')
 for(const a of [-8,8])k.caja(entrada+a,-4.7,base-.11,4,2.7,3.44,cemento,'cement')
 vidrio(k,n,entrada-5.97,entrada+5.97,-3.27,base,3.25,n===2?1.45:3.2)
 k.caja(entrada,-1.4,base+3.87,8.73,7.76,1.06,cemento,'cement')
 k.caja(entrada,-1.4,base+3.834,8.51,7.44,.053,'#af987d')
 for(const [a,v] of columnas){
  const u=a+entrada,y=k.suelo([u,v])+1.24
  k.barra([u,v],[u,v],y,base+3.95,.235,cemento,.21,n===2?14:8)
 }
 if(n===2)for(const a of [-2.8,2.8])for(const v of [-4.1,-2.7,-.5,1.3])
  k.caja(entrada+a,v,base+3.794,.27,.23,.038,'#76736a')
 if(n===2)tallado(k,'CENTRO CULTURAL BIBLIOTECA PÚBLICA JULIO MARIO SANTO DOMINGO',87,-4.945,base+9.34,.86,'#76746b')

 yield
}
function* plaza(k,n){
 for(const [a,v,b,w] of conector){
  for(let u=a;u<b;u+=6){
   const x=Math.min(b,u+6)
   for(let t=v;t<w;t+=5){
    const fin=Math.min(w,t+5)
    k.sueloPintado(cuadro(u,x,t,fin),1.24,'#ab7960','pavers')
   }
  }
  for(const u of [a,b]){
   for(let t=v;t<w;t+=5){
    const par=[[u,t],[u,Math.min(w,t+5)]]
    if(u===a)par.reverse()
    k.pared(...par,q=>k.suelo(q)-.07,q=>k.suelo(q)+1.24,canto,'solid')
   }
  }
  if(v===-5){
   for(const u of [a+.04,b-.04])for(let t=v+.3;t<w;t+=4){
    const A=[u,t],B=[u,Math.min(w,t+4)],ya=k.suelo(A)+1.24,yb=k.suelo(B)+1.24
    k.barra(A,A,ya,ya+1.05,.04,metal)
    for(const h of n?[.49,.79,1.05]:[.49,1.05])k.barra(A,B,ya+h,yb+h,.036,metal)
   }
  }
  yield
 }
 for(const {a,b,v,w,h} of gradas){
  for(let u=a;u<b;u+=6){
   const fin=Math.min(u+6,b)
   k.sueloPintado(cuadro(u,fin,v,w),h,piedra)
   k.pared([fin,w],[u,w],p=>k.suelo(p)+h-.135,p=>k.suelo(p)+h,canto,'solid')
   if(n===2)k.sueloPintado(cuadro(u+.01,Math.min(u+.038,fin),v,w),h+.004,'#aaa79a','solid')
  }
  yield
 }
 for(const [a,b] of rampas){
  for(let v=13.6;v<54;v+=3){
   const w=Math.min(54,v+3),arriba=q=>k.suelo(q)+alturaRampa(q[1])
   k.base(cuadro(a,b,v,w),arriba,piedra,'paving')
  }
 }
 k.sueloPintado(cuadro(-21,21,52,59),.165,piedra)
 for(const [u,v] of chimeneas){
  const q=[u,v],y=k.suelo(q)+1.24,N=n===2?36:n?22:12
  k.barra(q,q,y,y+5.03,2.38,cemento,2.38,N)
  k.barra(q,q,y+5.03,y+5.14,2.42,metal,2.34,N)
  k.barra(q,q,y+5.11,y+5.18,2.31,oscuro,2.27,N)
  if(n===2)for(let i=0;i<12;i++){
   const a=i*Math.PI/6,frente=[u+2.382*Math.cos(a),v+2.382*Math.sin(a)]
   for(const h of [1.03,2.91,4.46])k.barra(frente,frente,y+h,y+h+.049,.028,'#8f8980')
  }
 }
 yield
 const barandas=[[-15,-4.5,3],[4.5,15,3]]
 for(const [a,b,v] of barandas){
  for(let u=a;u<b;u+=4){
   const fin=Math.min(u+4,b),A=[u,v],B=[fin,v],ya=k.suelo(A)+1.24,yb=k.suelo(B)+1.24
   k.barra(A,A,ya,ya+1.09,.043,metal)
   for(const h of n?[.43,.78,1.09]:[.42,1.09])k.barra(A,B,ya+h,yb+h,.037,metal)
  }
 }
 for(const [a,b,v,w] of jardineras){
  const u=(a+b)/2,t=(v+w)/2,y=k.suelo([u,t])+.35
  k.caja(u,t,y,b-a,w-v,.36,canto,'cement')
  k.caja(u,t,y+.34,b-a-.24,w-v-.24,.13,'#756a54')
  const N=n===2?10:n?6:3
  for(let i=0;i<N;i++){
   const q=[a+.35+(b-a-.7)*(i+.5)/N,t+(i%2?-.47:.48)]
   k.barra(q,q,y+.46,y+.72+(i%4)*.061,.49, i%2?'#536b3e':'#667a48',.24,6)
  }
 }
 for(const [u,v] of luminariasCasa)luz(k,n,u,v)
 yield
}
function luz(k,n,u,v){
 const q=[u,v],y=k.suelo(q)
 k.barra(q,q,y,y+4.9,.064,gris,.039)
 for(const p of [-1,1]){
  const fin=[u+p*.62,v]
  k.barra(q,fin,y+4.07,y+5.64,.034,gris,.026)
  if(n)k.caja(fin[0],v,y+5.60,.38,.13,.092,metal)
 }
}
function banca(k,n,u,v){
 const y=k.suelo([u,v])
 k.caja(u,v,y+.41,1.94,.55,.12,'#817056')
 k.caja(u,v-.21,y+.57,1.94,.102,.32,'#847357')
 for(const a of [-.72,.72])k.caja(u+a,v,y,.093,.46,.42,gris)
 if(n)for(const a of [-.17,.03,.22])k.caja(u,v+a,y+.528,1.94,.032,.02,'#5f5441')
}
// Dos áreas infantiles al sur, distinguibles en la ortofoto por el
// pavimento claro y el suelo amortiguante. Mobiliario aproximado.
const juegos={
 '-20_-27':{u:71.5,v:-194.8,a:9.1,b:5.5,color:'#bc9979'},
 '-19_-27':{u:133.1,v:-176.7,a:8.65,b:5.2,color:'#b58b71'}
}
function infantil(k,n,{u,v,a,b,color}){
 const N=n===2?20:12
 const centro=[u,v]
 const borde=Array.from({length:N},(_,i)=>{
  const ang=i*2*Math.PI/N
  return [u+a*Math.cos(ang),v+b*Math.sin(ang)]
 })
 for(const [A,B] of lados(borde))k.sueloPintado([centro,A,B],.18,color,'paving')
 const y=k.suelo(centro)+.18
 for(const p of [-1,1]){
  for(const l of [-1,1]){
   k.barra([u+p*2.3,v+l*1.6],[u+p*1.8,v+l*.8],y,y+2.87,.084,'#665e46',.061)
  }
  k.barra([u+p*1.8,v-.8],[u+p*1.8,v+.8],y+2.87,y+2.87,.087,'#8c7553')
 }
 k.barra([u-1.8,v],[u+1.8,v],y+2.89,y+2.89,.087,'#8c7553')
 for(const p of [-.85,.85]){
  k.caja(u+p,v,y+.79,.51,.25,.065,'#63574b')
  for(const D of [-.166,.166])k.barra([u+p+D,v],[u+p+D,v],y+.85,y+2.87,.019,'#79766c')
 }
 if(n)for(let i=0;i<4;i++){
  const q=[u-4+i*.78,v+1.6],z=k.suelo(q)
  k.barra(q,q,z+.16,z+.58+(i%2)*.22,.17,'#a2825f',.21)
 }
}
// El atlas ya dibuja césped y senderos sinuosos. Estos tramos añaden la
// continuidad en los encuentros principales de las celdas, más mobiliario.
const senderos={
 [principal]:[[[-20.7,-116.4],[-1.9,-129.9],[5.9,-129.1],[17.6,-126.1],[28.9,-125.9]],
             [[28.9,-125.9],[32.9,-128.4],[41,-120],[55.2,-108.8],[69.4,-101.9],[82.9,-99.4]]],
 '-19_-28':[[[82.9,-99.4],[88.9,-98.3],[103.7,-105.7],[111.1,-115.7],[116.8,-126.3],[119,-137.6],[118.4,-148]]],
 '-20_-27':[[[33.5,-191.1],[35.7,-195.5],[49.7,-205],[68.6,-206.6],[79.2,-203.8],[92.4,-195.3],[97.6,-190.2]]],
 '-19_-27':[[[97.6,-190.2],[107.3,-180.5],[107.9,-179.1]]],
 '-20_-29':[[[28,62.1],[41.5,61.9],[57,62.5],[60,59]]]
}
function camino(k,tramo,n,id){
 for(const [i,[u,v]] of tramo.entries()){
  if(!i)continue
  const [a,b]=tramo[i-1],l=Math.hypot(u-a,v-b),r=(id==='-20_-29'?1.16:1.33)
  const x=-(v-b)*r/l,z=(u-a)*r/l
  const pasos=Math.ceil(l/4)
  for(let j=0;j<pasos;j++){
   const A=a+(u-a)*j/pasos,B=b+(v-b)*j/pasos,C=a+(u-a)*(j+1)/pasos,D=b+(v-b)*(j+1)/pasos
   k.sueloPintado([[A+x,B+z],[A-x,B-z],[C-x,D-z],[C+x,D+z]],.157,n?'#b29e83':'#aea08d')
  }
 }
}
export function arboladoOnce(id,d){
 if(id!==principal)return
 // El arbolado del inventario resulta válido fuera de la explanada y las
 // circulaciones. Se despeja el eje de entrada y se plantan los flancos.
 const urbano=d[3].filter(([x,z])=>{
  const [u,v]=uv(x,z)
  return !entre(u-entrada,v,-21,21,-5,55)
 })
 for(const [u,v,h,tipo] of [[24,30,15,3],[27,34,16,3],[23,38,17,3],[31,36,15,3],
  [26,47,16,3],[30,22,13,3],[88,13,10,4],[89,35,12,4],[92,49,12,4],[85,54,11,4]]){
  const [x,z]=puntoJulioMario(u,v)
  if(!urbano.some(q=>Math.hypot(q[0]-x,q[1]-z)<3))urbano.push([x,z,h,tipo])
 }
 d[3]=urbano
}
export function murosInstitucionales(id,rect){
 const m=mobiliario[id]
 if(!m)return
 const r=(u,v,w,d)=>rect(...puntoJulioMario(u,v),w,d,angulo)
 for(const [u,v] of m.bancas)r(u,v,1.94,.55)
 for(const [u,v] of m.faroles)r(u,v,.17,.17)
 const cancha=juegos[id]
 if(cancha){
  const {u,v}=cancha
  for(const a of [-2.3,2.3])for(const b of [-1.6,1.6])r(u+a,v+b,.18,.18)
 }
 if(id!==principal)return
 const acceso=(u,v,w,d)=>r(u+entrada,v,w,d)
 for(const [u,v] of columnas)acceso(u,v,.48,.48)
 for(const [u,v] of luminariasCasa)acceso(u,v,.16,.16)
 for(const [a,b,v,w] of jardineras)acceso((a+b)/2,(v+w)/2,b-a,w-v)
 for(const [u,v] of chimeneas){
  for(let i=-2;i<=2;i++){
   const semiancho=Math.sqrt(2.37**2-i**2)
   acceso(u,v+i,2*semiancho,.99)
  }
 }
 for(const u of [-4.5,4.5])acceso(u,-1,.12,7.8)
 acceso(0,-3.27,11.95,.18)
 acceso(-9.75,3,10.5,.15)
 acceso(9.75,3,10.5,.15)
}
export function* dibujar(b,t,n,d,altura,T){
 if(!celdasJulioMario.includes(t.id))return
 const k=cesta(b,altura,T)
 if(t.id===principal){
  const huella=d[1].find(([id])=>id===predio)
  if(huella)yield* edificio(k,n,huella[3])
  yield* plaza(cesta(b,altura,T,puntoAccesoJulioMario),n)
 }
 for(const tramo of senderos[t.id]){
  camino(k,tramo,n,t.id)
  yield
 }
 if(juegos[t.id]){
  infantil(k,n,juegos[t.id])
  yield
 }
 for(const [u,v] of mobiliario[t.id].bancas)banca(k,n,u,v)
 for(const [u,v] of mobiliario[t.id].faroles)luz(k,n,u,v)
 yield
}
