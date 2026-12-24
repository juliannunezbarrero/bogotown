import {detalleColina} from './parqueColina.js'
import {bulevarNiza,vecinosNiza,dibujarVecino,colisionesBulevar,arboladoBulevar} from './bulevarNiza.js'
// Predios catastrales por sector. El motor conserva las huellas de colisión.
// Centro Suba y Plaza Imperial se rehicieron en centrosRevisados.js.
const iglesia=2208126502,alcaldia=2207667764,subazar=2207671995
const colina=2212115972,niza=1239784888,campestre=2212599304
const andenesPortal=[2205521409,2205521412,2205521413,2205521416]
const huellas={
 '-25_-18':[alcaldia],'-24_-18':[iglesia],'-25_-17':[subazar],
 '-16_-18':[colina],'-14_-9':[niza,...vecinosNiza],'-15_-15':[campestre],'-30_-18':andenesPortal
}
export const celdasSuba=['-25_-18','-24_-18','-25_-17','-30_-18',
 '-16_-18','-24_-19','-23_-19','-22_-16','-23_-16','-15_-16','-15_-15','-14_-9']
export function sustituye(id,sector){return huellas[sector]?.includes(id)??false}

const piedra='#ae9b78',crema='#e5dbc2',ocre='#b3975d',teja='#805747',granate='#803f37'
const ventanas='#343b39',metal='#7f8b8b',ladrillo='#ae7159',verde='#536748',pavimento='#b8a98b'
const cruz=([x,z],[a,b],[c,d])=>(a-x)*(d-z)-(b-z)*(c-x)
const media=p=>p.reduce(([x,z],q)=>[x+q[0]/p.length,z+q[1]/p.length],[0,0])
const area=p=>p.reduce((ac,q,i)=>ac+cruz(p[0],q,p[(i+1)%p.length]),0)
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
function eje(a,b){
 const l=dist(a,b)
 return {a,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}
}
const p=(e,u,v=0)=>[e.a[0]+e.dx*u+e.dz*v,e.a[1]+e.dz*u-e.dx*v]
const orienta=q=>area(q)>0?q:[...q].reverse()
function lados(puntos){return orienta(puntos).map((a,i,q)=>eje(a,q[(i+1)%q.length])).filter(e=>e.l>.05)}
const desde=(lat,lon)=>{
 const a=(lon+74.0526848)*110954,b=(lat-4.6771797)*110585
 return [.889*a-.4579*b,-.4579*a-.889*b]
}
function cajaLocal(e,a,b,i,j){return [p(e,a,i),p(e,b,i),p(e,b,j),p(e,a,j)]}
function util(b,h,T){
 const pos=([x,z],y)=>[x,y-h(x,z),z]
 const piso=(q,y=0)=>h(...q)+y
 function plano(q,cota,c,m='solid'){
  for(const ijk of T.ShapeUtils.triangulateShape(q.map(([x,z])=>new T.Vector2(x,z)),[])){
   const t=ijk.map(i=>q[i])
   if(area(t)>0)t.reverse()
   b.face(m,t.map(q=>pos(q,cota(q))),c,t.flatMap(([x,z])=>[x*.25,z*.25]))
  }
 }
 function cara(e,q,v,c,m='solid'){
  const t=area(q)>0?[...q].reverse():q
  b.face(m,t.map(([u,y])=>pos(p(e,u,v),y)),c,t.flatMap(([u,y])=>[u*.4,y*.4]))
 }
 function franja(e,u,w,y,h,v,c,m){
  if(w>.015&&h>.015)cara(e,[[u,y],[u+w,y],[u+w,y+h],[u,y+h]],v,c,m)
 }
 function bloque(e,u,v,y,w,d,altura,c,m='solid'){
  const [x,z]=p(e,u,v)
  b.box(m,c,x,y+altura/2-h(x,z),z,w,altura,d,Math.atan2(e.dz,e.dx))
 }
 function barra(a,b0,ya,yb,r,c,s=r,m='solid'){
  b.rod(m,c,pos(a,ya),pos(b0,yb),r,s,5)
 }
 function muro(e,y,c){
  const pasos=Math.ceil(e.l/5)
  for(let i=0;i<pasos;i++){
   const a=p(e,e.l*i/pasos),b0=p(e,e.l*(i+1)/pasos)
   b.face('solid',[pos(b0,piso(b0,-.35)),pos(a,piso(a,-.35)),pos(a,y),pos(b0,y)],c)
  }
 }
 function cuerpo(q,y,c,azotea=c){
  for(const e of lados(q))muro(e,y,c)
  plano(q,()=>y,azotea)
 }
 function volumen(q,y,h,c){
  for(const e of lados(q))franja(e,0,e.l,y,h,0,c)
  plano(q,()=>y+h,c)
 }
 return {b,pos,piso,plano,cara,franja,bloque,barra,cuerpo,volumen}
}
function cubierta(k,e,a,b,w,y,h,n){
 const alero=v=>[p(e,a,v),p(e,b,v),p(e,b,0),p(e,a,0)]
 for(const f of [-w,w])k.plano(alero(f),q=>y+h*(1-Math.min(1,Math.abs((q[0]-e.a[0])*e.dz-(q[1]-e.a[1])*e.dx)/w)),teja)
 for(const [u,s] of [[a,1],[b,-1]]){
  const f=eje(p(e,u,s*w),p(e,u,-s*w))
  k.cara(f,[[0,y],[f.l,y],[f.l/2,y+h]],0,crema)
 }
 if(n)for(let u=a+.4;u<b;u+=n===2?.57:2.4)
  for(const v of [-w,w])k.barra(p(e,u,v),p(e,u),y+.025,y+h+.025,.035,'#966655',.026)
}
function arco(k,e,u,y,w,h,clave,v,c,marco,n){
 const pie=y+h-clave,N=n===2?12:7,r=w/2
 k.franja(e,u-r,w,y,h-clave,v,c)
 for(let j=0;j<N;j++){
  const a=Math.PI*(1-j/N),b=Math.PI*(1-(j+1)/N)
  const pa=[u+r*Math.cos(a),pie+clave*Math.sin(a)],pb=[u+r*Math.cos(b),pie+clave*Math.sin(b)]
  k.cara(e,[[u,pie],pa,pb],v,c)
  k.barra(p(e,pa[0],v+.035),p(e,pb[0],v+.035),pa[1],pb[1],.11,marco)
 }
 for(const s of [-1,1])k.franja(e,u+s*r-.095,.19,y,h-clave,v+.08,marco)
}
function circulo(k,e,u,y,r,c,m,v,n){
 for(let j=0,N=n===2?18:10;j<N;j++){
  const a=j*Math.PI*2/N,b=(j+1)*Math.PI*2/N
  k.cara(e,[[u,y],[u+r*Math.cos(a),y+r*Math.sin(a)],[u+r*Math.cos(b),y+r*Math.sin(b)]],v,c)
  if(m)k.barra(p(e,u+r*Math.cos(a),v+.025),p(e,u+r*Math.cos(b),v+.025),y+r*Math.sin(a),y+r*Math.sin(b),.07,m)
 }
}
function vano(k,e,u,y,w,h,marco,n,c=ventanas,v=.08){
 k.franja(e,u-w/2-.105,w+.21,y-.12,h+.24,v,marco)
 k.franja(e,u-w/2,w,y,h,v+.024,c)
 if(n){
  k.franja(e,u-.035,.07,y,h,v+.035,marco)
  k.franja(e,u-w/2,w,y+h*.52,.06,v+.035,marco)
  k.bloque(e,u,v+.051,y-.12,w+.26,.15,.075,marco)
 }
}
const letras={
 A:['01110','11011','11011','11111','11011'],B:['11110','11011','11110','11011','11110'],
 C:['01111','11000','11000','11000','01111'],D:['11110','11011','11011','11011','11110'],
 E:['11111','11000','11110','11000','11111'],I:['111','010','010','010','111'],
 L:['11000','11000','11000','11000','11111'],M:['10001','11011','10101','10001','10001'],
 N:['10001','11001','10101','10011','10001'],O:['01110','11011','11011','11011','01110'],
 P:['11110','11011','11110','11000','11000'],R:['11110','11011','11110','11011','11011'],
 S:['01111','11000','01110','00011','11110'],T:['11111','00100','00100','00100','00100'],
 U:['11011','11011','11011','11011','01110'],V:['11011','11011','11011','01010','00100'],
 Z:['11111','00010','00100','01000','11111']
}
function rotulo(k,e,u,y,texto,s,v,c){
 const longitud=[...texto].reduce((l,x)=>l+(letras[x]?.[0].length??2)+1,0)
 let x=u+longitud*s/2
 for(const letra of texto){
  const raster=letras[letra]
  if(raster)for(const [j,fila] of raster.entries())for(const filaPintada of fila.matchAll(/1+/g))
   k.franja(e,x-(filaPintada.index+filaPintada[0].length)*s,filaPintada[0].length*s,y+(4-j)*s,s+.004,v,c)
  x-=((raster?.[0].length??2)+1)*s
 }
}

function* templo(k,q,n){
 const frente=eje([-6259.4,-4691.7],[-6270.8,-4728.9])
 const base=k.piso(p(frente,17),.52)
 k.cuerpo(q,base+7.75,crema,teja)
 yield
 // Los faldones del colegio corren paralelos a la carrera 90.
 const colegio=eje([-6241.0,-4740.6],[-6217.9,-4643.8])
 cubierta(k,colegio,2,colegio.l-8,8.6,base+7.76,3,n)
 const murosColegio=[[-6232.7,-4625.6],[-6236.2,-4635],[-6249.7,-4664],[-6259.4,-4691.7],p(frente,9.4)]
 for(let i=1;i<murosColegio.length;i++){
  const e=eje(murosColegio[i-1],murosColegio[i])
  const N=Math.max(1,Math.floor(e.l/4.5))
  for(let j=0;j<N;j++){
   const u=(j+.5)*e.l/N,a=j*e.l/N
   const suelo=k.piso(p(e,u))
   const inferior=Math.min(suelo,base-1.35)
   for(const [y,h,c,v] of [[inferior-.25,.66,'#7c7564',.155],[inferior+.36,.71,granate,.15],[base+3.72,.19,granate,.151],[base+7.55,.19,granate,.15]])
    k.franja(e,a,e.l/N,y,h,v,c)
   k.franja(e,a+.116,.32,inferior+.88,base+7.54-(inferior+.88),.20,granate)
   for(const h of [1.03,4.48])vano(k,e,u,base+h,1.32,1.82,ocre,n,ventanas,.24)
   if(n===2)for(let k0=1;k0<4;k0++)k.franja(e,u-.51+k0*.24,.035,base+1.06,1.72,.28,'#575346')
  }
  yield
 }
 const ejeNave=eje(p(frente,19,-2),p(frente,19,-46))
 cubierta(k,ejeNave,1.6,ejeNave.l,6.45,base+12.2,4.4,n)
 k.volumen(cajaLocal(ejeNave,2,ejeNave.l,-6.4,6.4),base+7.5,4.72,crema)
 const ancho=18.5,fachada=eje(p(frente,9.1,.34),p(frente,9.1+ancho,.34))
 k.volumen(cajaLocal(fachada,0,ancho,-4.8,0),base,13.4,crema)
 k.cara(fachada,[[4.55,base+12.38],[13.95,base+12.38],[9.25,base+17.9]],.19,ocre)
 k.cara(fachada,[[5.4,base+12.5],[13.1,base+12.5],[9.25,base+17.05]],.22,crema)
 arco(k,fachada,9.25,base+.08,4,6.55,1.7,.24,'#48372c',ocre,n)
 arco(k,fachada,9.25,base+7.12,4.2,6.85,1.65,.22,ventanas,ocre,n)
 k.franja(fachada,9.13,.24,base+7.12,6.6,.28,crema)
 circulo(k,fachada,9.25,base+15.22,.55,'#59606f',ocre,.255,n)
 yield
 for(const u of [2.4,ancho-2.4]){
  k.volumen(cajaLocal(fachada,u-2.4,u+2.4,-4.8,.03),base+12.9,7.5,crema)
  for(const y of [1.28,8.49,12.76,16.05,20.27])
   k.bloque(fachada,u,-2.32,base+y,4.99,5.1,.29,ocre)
  arco(k,fachada,u,base+2.08,1.82,5.55,1.12,.09,ventanas,ocre,n)
  circulo(k,fachada,u,base+10.13,.87,ventanas,ocre,.115,n)
  arco(k,fachada,u,base+16.45,2.37,3.41,1.12,.105,ventanas,ocre,n)
  for(const s of [-1,1])k.franja(fachada,u+s*1.8-.19,.38,base+1.68,18.4,.12,crema)
  const c=p(fachada,u,-2.34),y=base+20.55
  for(let i=0;i<8;i++){
   const d=a=>[c[0]+2.19*Math.cos(a*Math.PI/4),c[1]+2.19*Math.sin(a*Math.PI/4)]
   k.b.face('solid',[k.pos(d(i+1),y),k.pos(d(i),y),k.pos(c,y+3.7)],i%2?teja:'#66554a')
  }
  k.barra(c,c,y+3.6,y+5.08,.065,'#544b3f')
  k.barra(p(fachada,u-.36,-2.34),p(fachada,u+.36,-2.34),y+4.68,y+4.68,.06,'#544b3f')
  yield
 }
 for(let i=0;i<5;i++){
  const v=.22+i*.32
  k.bloque(fachada,9.25,v,base-.13-i*.15,6.05+i*.23,.44,.20,piedra)
 }
}
function* alcaldiaLocal(k,q,n){
 const e=eje([-6323,-4641.2],[-6302.1,-4645.7])
 const y=k.piso(p(e,e.l/2),.68)
 k.cuerpo(q,y+6.95,'#e4ce94',teja)
 cubierta(k,eje([-6320.2,-4636.4],[-6301.8,-4609.5]),.4,27,7.85,y+6.98,2.22,n)
 k.franja(e,0,e.l,y-.58,.84,.08,'#9b6951')
 k.franja(e,0,e.l,y+3.05,.17,.105,granate)
 k.franja(e,0,e.l,y+6.68,.25,.105,granate)
 for(let i=0;i<6;i++){
  const u=(i+.5)*e.l/6
  vano(k,e,u,y+3.8,1.55,1.78,'#857447',n)
  if(i===2)arco(k,e,u,y,1.73,2.58,.51,.13,'#54433a','#a88858',n)
  else vano(k,e,u,y+.65,1.65,1.57,'#857447',n)
 }
 if(n)rotulo(k,e,e.l*.54,y+3.28,'ALCALDIA DE SUBA',.097,.14,'#694b35')
 yield
}

// Andén junto al colegio, surtidores de luz y dos jardines laterales de la plaza.
const plaza=[[-6344.8,-4710.2],[-6274.6,-4722.4],[-6259.4,-4661.7],[-6329.6,-4646.6]]
const xPlaza=eje(plaza[0],plaza[1])
const bancasPlaza=[[12,-12],[22,-16],[32,-21],[49,-24],[55,-54],[62,-50],[56,-55]]
const lucesPlaza=[[5,-6],[58,-7],[22,-42],[56,-51]]
function banca(k,e,u,v,n){
 const y=k.piso(p(e,u,v))
 k.bloque(e,u,v,y+.43,1.75,.57,.09,'#55443b')
 k.bloque(e,u,v-.223,y+.56,1.75,.12,.25,'#624f3d')
 if(n)for(const d of [-.69,.69])k.bloque(e,u+d,v,y,.10,.47,.45,'#393e3c')
}
function luz(k,e,u,v,n,h=5.4){
 const q=p(e,u,v),y=k.piso(q)
 k.barra(q,q,y,y+h,.065,'#545c57',.049)
 for(const s of [-1,1]){
  const a=p(e,u+s*.64,v)
  k.barra(q,a,y+h-.19,y+h,.042,'#616861')
  if(n)k.bloque(e,u+s*.6,v,y+h-.12,.55,.19,.097,'#73766d')
 }
}
function* plazaFundacional(k,n){
 const e=xPlaza
 const pasos=n===2?2.4:n?3.8:7.2
 for(let u=1;u<e.l-1;u+=pasos){
  const a=Math.min(e.l-1,u+pasos)
  for(let v=-59;v<-1;v+=pasos){
   const b=Math.min(-1,v+pasos),m=(u+a)/2,t=(v+b)/2
   if((m<18&&t<-22&&t>-52)||(m>52&&t<-30&&t>-53))continue
   const color=Math.abs(t+25)<pasos*.54||Math.abs(m-41)<pasos*.45?'#827f70':(Math.round(u+v)%3===0?'#bbb09a':'#c4b69b')
   k.plano(cajaLocal(e,u,a,v,b),q=>k.piso(q,.19),color,'paving')
  }
  yield
 }
 for(const [u,v] of bancasPlaza)banca(k,e,u,v,n)
 for(const [u,v] of lucesPlaza)luz(k,e,u,v,n,6.8)
 if(n)for(let u=6;u<e.l-7;u+=2.4){
  const a=p(e,u,-.21),y=k.piso(a)
  k.barra(a,a,y,y+.58,.135,'#535850',.105)
 }
}

const malls={
 [subazar]:{c:'#ae866e',e:[[-6279.5,-4358.3],[-6331.1,-4348.9]],h:9.7,name:'SUBAZAR',tipo:'subazar'},
 [colina]:{c:'#363e42',e:[[-4216.9,-4760.9],[-4243.9,-4853.1]],h:21.0,name:'PARQUE LA COLINA',tipo:'colina'}
}
function* centroComercial(k,q,s,n){
 const f=eje(...s.e)
 const y=k.piso(p(f,f.l/2),.6)
 k.cuerpo(q,y+s.h,s.c,s.tipo==='colina'?'#6c6c61':'#aca99b')
 yield
 const frenteHacia=p(f,f.l/2,30)
 for(const e of lados(q)){
  if(e.l<6)continue
  const centro=p(e,e.l/2)
  const vista=(frenteHacia[0]-centro[0])*e.dz-(frenteHacia[1]-centro[1])*e.dx
  k.franja(e,0,e.l,y+.08,2.44,.09,s.tipo==='colina'?'#4d5250':'#8d7869')
  if(s.tipo==='colina'){
   const paso=n===2?.64:n?1.25:2.9
   for(let h=3.2;h<s.h;h+=paso)
    k.franja(e,0,e.l,y+h,.24,.16,'#b3b7b0')
   if(e.l>11&&vista>0){
    k.franja(e,0,e.l,y+.42,3.33,.21,'#495653')
    for(let u=.9;u<e.l-1;u+=n===2?2.55:5.1)
     k.franja(e,u,.16,y+.44,3.33,.23,metal)
   }
  }else if(e.l>10){
   const paso=3.85,tonos=['#34494a','#506462','#455559']
   for(let u=.9,i=0;u<e.l-2.55;u+=n===2?paso:paso*1.85,i++){
    const w=Math.min(paso*.74,e.l-u)
    k.franja(e,u,w,y+.64,2.42,.145,tonos[i%3])
    k.franja(e,u,w,y+4.26,1.98,.145,tonos[(i+1)%3])
   }
   if(s.tipo==='subazar')k.franja(e,0,e.l,y+3.22,.53,.15,'#65935a')
  }
  yield
 }
 if(s.tipo==='subazar'){
  const u=f.l*.54,w=21.5
  k.franja(f,u-w/2-1.3,w+2.6,y,9.30,.30,'#72a163')
  arco(k,f,u,y+.1,10.45,8,4.6,.405,'#435959','#876c52',n)
  arco(k,f,u,y+8.04,21.5,8.18,8.11,.41,'#7a9592','#b9bab1',n)
  if(n)for(let a=-9;a<=9;a+=2.25){
   const h=8.1*Math.sqrt(1-(a/10.75)**2)
   k.franja(f,u+a-.048,.097,y+8.11,h,.443,'#82918a')
  }
  rotulo(k,f,u,y+10.4,s.name,.405,.51,'#c1ce9f')
  for(const a of [-6.1,6.1])k.bloque(f,u+a,.66,y,.52,.68,7.2,'#6f955f')
  for(let a=2;a<f.l-1.7;a+=4.63){
   if(Math.abs(a-u)>12)k.bloque(f,a,.34,y,.35,.53,6.25,'#4d793e')
  }
 }else if(s.tipo==='colina'){
  yield* detalleColina(k,eje,n,y,circulo)
 }
 yield
}

const enlacePortal=eje(desde(4.74787,-74.09534),desde(4.74758,-74.09415))
const rampasPortal=[-1,1].map(s=>{
 const u=s===1?enlacePortal.l:0
 return eje(p(enlacePortal,u),p(enlacePortal,u,s*18))
})
export const recorridoPortal=[p(rampasPortal[0],18),rampasPortal[0].a,rampasPortal[1].a,p(rampasPortal[1],18)]
// Un peatón a ras de calle puede pasar por debajo del tablero. El acceso
// elevado sólo se alcanza por el pie de una de las rampas transversales.
export function pisoPortal(x,z,previo,altura){
 const e=enlacePortal,techo=altura(...p(e,e.l/2))+5.99
 const suelo=altura(x,z)
 for(const r of [...rampasPortal,e]){
  const u=(x-r.a[0])*r.dx+(z-r.a[1])*r.dz
  if(u< (r===e?-1.46:-.05)||u>r.l+(r===e?1.46:.08))continue
  if(Math.abs((x-r.a[0])*r.dz-(z-r.a[1])*r.dx)>1.39)continue
  const t=r===e?0:Math.max(0,Math.min(1,(u-1.68)/(r.l-1.68)))
  const h=techo-suelo+(t?(altura(...p(r,r.l))+.24-techo)*t:0)
  if(Math.abs(h-previo)<.53)return Math.max(0,h)
 }
 return 0
}
const ceremonial=eje([-6035.6,-4985.4],[-6017,-5000])
function* portal(k,datos,n){
 for(const [id,, ,q] of datos[1]){
  if(!andenesPortal.includes(id))continue
  const e=lados(q).sort((a,b)=>b.l-a.l)[0],y=k.piso(p(e,e.l/2),4.42)
  k.plano(q,()=>y,'#858c84')
  k.plano(q,r=>k.piso(r,.38),'#acaba0','paving')
  if(id===2205521409){
   const cartel=lados(q).filter(f=>f.l>20).sort((a,b)=>p(a,a.l/2)[1]-p(b,b.l/2)[1])[0]
   if(cartel){
    k.franja(cartel,cartel.l*.38,12.8,y-.78,.88,.155,'#873e3c')
    rotulo(k,cartel,cartel.l*.38+6.40,y-.60,'PORTAL SUBA',.126,.18,'#ebe1d1')
   }
  }
  for(const lado of lados(q)){
   k.franja(lado,0,lado.l,y-.46,.45,.075,'#65706b')
   const baja=k.piso(p(lado,lado.l/2))
   if(lado.l>14)for(let u=.9;u<lado.l;u+=n===2?4.4:9.2){
    const z=k.piso(p(lado,u))
    k.franja(lado,u,.18,z,Math.max(.6,y-z),.10,'#778582')
    if(n&&u+2.4<lado.l)k.franja(lado,u+.17,2.18,baja+1.19,1.45,.08,'#829995')
   }
  }
  yield
 }
 const e=enlacePortal
 const y=k.piso(p(e,e.l/2),6.05)
 for(let u=0;u<e.l;u+=6.6){
  const a=Math.min(e.l,u+6.6),w=a-u,c=(u+a)*.5
  k.bloque(e,c,0,y-.38,w,3.36,.32,'#66716c')
  for(const v of [-1.72,1.72]){
   const inicio=v<0?Math.max(u,1.72):u,fin=v>0?Math.min(a,e.l-1.72):a
   if(fin<=inicio)continue
   k.bloque(e,(inicio+fin)/2,v,y-.46,fin-inicio,.19,.42,metal)
   k.barra(p(e,inicio,v),p(e,fin,v),y+1.32,y+1.32,.046,'#a0a6a4')
   k.barra(p(e,inicio,v),p(e,inicio,v),y-.08,y+1.32,.057,metal)
   k.barra(p(e,inicio,v),p(e,fin,v),y-.06,y+1.32,.038,metal)
   if(n){
    k.barra(p(e,inicio,v),p(e,fin,v),y+1.32,y-.08,.031,metal)
    k.barra(p(e,inicio,v),p(e,fin,v),y+.62,y+.62,.035,'#abada1')
   }
  }
  if(u%26.4<.05&&u>18&&u<e.l-19){
   // Dos pies en V por pórtico, más estribos separados del corredor central.
   for(const v of [-1.43,1.43]){
    const q=p(e,c,v),ini=p(e,c+1.9,v*1.36),fin=p(e,c-1.9,v*1.36)
    k.barra(ini,q,k.piso(ini,.44),y-.35,.143,metal,.158)
    k.barra(fin,q,k.piso(fin,.44),y-.35,.143,metal,.158)
    for(const a of [c+1.9,c-1.9])k.bloque(e,a,v*1.36,k.piso(p(e,a,v*1.36)),1.18,1.1,.54,'#a4a093')
   }
  }
  if(Math.round(u/6.6)%3===2)yield
 }
 for(const s of [-1,1]){
  // Descansillos y pasamanos en los extremos de la rampa.
  const u=s===1?e.l:0
  const r=rampasPortal[s===1?1:0]
  const extremo=p(r,r.l)
  k.bloque(e,u+s*.81,0,y-.38,1.62,3.36,.32,'#66716c')
  const z=k.piso(extremo,.24)
  for(let a=1.68;a<r.l;a+=2.2){
   const b=Math.min(r.l,a+2.2),c=(a+b)*.5
   const altura=q=>y-.06+(z-y+.06)*((q[0]-r.a[0])*r.dx+(q[1]-r.a[1])*r.dz-1.68)/(r.l-1.68)
   k.plano(cajaLocal(r,a,b,-1.62,1.62),altura,'#81847c')
   for(const v of [-1.64,1.64]){
    const A=p(r,a,v),B=p(r,b,v)
    k.barra(A,B,altura(A)+1.17,altura(B)+1.17,.046,metal)
    k.barra(A,A,altura(A),altura(A)+1.17,.05,metal)
   }
   if(n&&c<4.9)luz(k,r,c,2.45,0,3.7)
  }
  yield
 }
}

const senderos=[
 [[4.7422371,-74.0804082],[4.7422709,-74.0805459],[4.742352,-74.0807511],[4.7424402,-74.0809564],[4.7425195,-74.0811493]],
 [[4.7422487,-74.0804555],[4.742198,-74.0804529],[4.7421474,-74.0804362],[4.7420557,-74.0803813],[4.7419728,-74.0802893],[4.7419093,-74.0801955]],
 [[4.7421474,-74.0804362],[4.7419305,-74.0803778],[4.7417718,-74.0802751],[4.7416624,-74.0801725],[4.7415196,-74.0799955],[4.7414244,-74.0798345]],
 [[4.7418197,-74.0796628],[4.7415661,-74.0790886],[4.7414567,-74.078841],[4.7414226,-74.0787639]],
 [[4.7418808,-74.0796467],[4.7418718,-74.0789977],[4.7418635,-74.0783994]]
].map(r=>r.map(a=>desde(...a)))
const sector=q=>Math.floor((q[0]+128)/256)+'_'+Math.floor((q[1]+243)/256)
function* mirador(k,id,n){
 for(const ruta of senderos){
  for(let i=1;i<ruta.length;i++){
   const e=eje(ruta[i-1],ruta[i]),pasos=Math.ceil(e.l/3.5)
   for(let j=0;j<pasos;j++){
    const a=e.l*j/pasos,b=e.l*(j+1)/pasos
    if(sector(p(e,(a+b)*.5))!==id)continue
    k.plano(cajaLocal(e,a,b,-1.02,1.02),q=>k.piso(q,.195),'#b88c72','pavers')
   }
  }
  yield
 }
 if(id==='-24_-19'){
  const e=ceremonial
  const base=k.piso(p(e,1),.15)
  for(let i=0;i<7;i++){
   const a=i*.81,b=a+.81,t=(a+b)/2
   const y=Math.max(k.piso(p(e,t),.21),base+i*.157)
   k.plano(cajaLocal(e,a,b,-6.8,6.8),()=>y,'#b68b76','pavers')
   const f=eje(p(e,a,-6.8),p(e,a,6.8))
   k.franja(f,0,f.l,y-.23,.23,.014,'#9e6852')
   for(const v of [-6.9,6.9])k.bloque(e,t,v,k.piso(p(e,t,v),-.10),.83,.39,Math.max(.45,y-k.piso(p(e,t,v),-.32)+.48),'#aa7055')
  }
  for(let u=5.67;u<20;u+=3.4)
   k.plano(cajaLocal(e,u,Math.min(u+3.4,20),-6.8,6.8),q=>k.piso(q,.226),'#b89983','pavers')
  yield
 }
 if(id==='-23_-19'){
  const c=[-6008.2,-4995.2],N=n===2?42:n?28:20
  const y=k.piso(c,.22)
  const arco=(a,r)=>[c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r]
  for(let i=0;i<N;i++){
   const a=i*2*Math.PI/N,b=(i+1)*2*Math.PI/N
   for(const [r,s,color] of [[2.5,8.2,'#ae7b62'],[8.2,9.08,'#7b6056'],[9.08,15.7,'#b0836b'],[15.7,16.14,'#805a4b']])
    k.plano([arco(a,r),arco(a,s),arco(b,s),arco(b,r)],q=>k.piso(q,.223),color,'pavers')
   if(i%7===6)yield
  }
  const e=eje(arco(0,3),arco(Math.PI,3))
  const pedestal=eje([-6020.2,-5004.5],[-6010.7,-5011.3])
  for(let j=0;j<5;j++){
   const u=1.2+j*2.15,q=p(pedestal,u)
   const z=k.piso(q)
   k.bloque(pedestal,u,0,z,2.15,.39,.92,'#a87459')
  }
  k.bloque(e,3,0,y,4.16,2.77,.44,'#99694f')
  for(let i=0;i<5;i++){
   const a=(i+1.3)*Math.PI/8,q=arco(a,13.15)
   k.bloque(e,3+Math.cos(Math.PI-a)*13.15,Math.sin(a)*13.15,k.piso(q),.64,.73,3.4+(i%3)*.61,'#a5a08b')
  }
  yield
 }
}
const pasosEstacion=eje([-5769.5,-4300.1],[-5714.9,-4293.4])
const barreraCurva=[[-5936.9,-4335.0],[-5909.8,-4323.2],[-5899.8,-4318.5],[-5861.5,-4291.0],[-5840,-4298.1],[-5824.3,-4293.0]]
function* viaSuba(k,id,n){
 if(id==='-23_-16'){
  for(let i=1;i<barreraCurva.length;i++){
   const e=eje(barreraCurva[i-1],barreraCurva[i]),cuantos=Math.ceil(e.l/4.2)
   for(let j=0;j<cuantos;j++){
    const a=e.l*j/cuantos,b=e.l*(j+1)/cuantos
    for(const s of [-.22,.22]){
     const A=p(e,a,s),B=p(e,b,s)
     const cara=[k.pos(B,k.piso(B,.12)),k.pos(A,k.piso(A,.12)),k.pos(A,k.piso(A,.65)),k.pos(B,k.piso(B,.65))]
     k.b.face('solid',s>0?cara.reverse():cara,j%4===0?'#a8a298':'#b6aea0')
    }
    k.plano(cajaLocal(e,a,b,-.22,.22),q=>k.piso(q,.65),'#b5ad9f')
   }
   yield
  }
  return
 }
 const e=pasosEstacion
 for(let a=0;a<e.l;a+=5.45){
  const b=Math.min(e.l,a+5.45),w=b-a,u=(a+b)*.5
  const y=k.piso(p(e,u),.9)
  k.bloque(e,u,0,y-.46,w,4.22,.46,'#777b70')
  k.bloque(e,u,0,y+3.08,w,4.8,.26,'#5c685f')
  for(const s of [-1,1]){
   k.franja(e,a,w,y+.13,.61,s*2.04,'#818b85')
   k.franja(e,a,w,y+2.69,.32,s*2.02,'#88918b')
   k.franja(e,a,.15,y+.72,1.97,s*2.04,metal)
   if(n&&a+4<e.l){
    k.franja(e,a+2.6,.14,y+.73,1.96,s*2.08,metal)
    k.barra(p(e,a+.14,s*2.06),p(e,a+2.6,s*2.06),y+.75,y+2.72,.045,'#78857e')
   }
  }
  if(Math.round(a/5.45)%3===2)yield
 }
 if(n){
  const y=k.piso(p(e,27),4.25)
  k.franja(e,22.5,9,y,.95,2.17,'#823f3d')
  rotulo(k,e,27,y+.14,'ANGELES',.132,2.20,'#eee2d2')
 }
 yield
}
// El Bulevar Niza vive en bulevarNiza.js con su atlas de rótulos.
function* bulevar(k,q,n,T,mats){
 yield* bulevarNiza(k,q,n,{lados},T,mats)
}
const parqueCampestre=eje([-3886.3,-4083],[-3889.9,-4121.9])
function* campestreParque(k,n){
 const e=parqueCampestre
 const a=eje(p(e,7,15),p(e,30,75)),N=Math.ceil(a.l/4.5)
 for(let i=0;i<N;i++)
  k.plano(cajaLocal(a,a.l*i/N,a.l*(i+1)/N,-.77,.77),q=>k.piso(q,.19),'#aba596','paving')
 for(const [u,v] of [[7,12],[21,20],[11,66],[28,75]])banca(k,e,u,v,n)
 for(const [u,v] of [[14,8],[28,78]])luz(k,e,u,v,n,4.2)
 const deportes=eje([-3868.2,-4097.1],[-3853.1,-4111.5])
 for(const u of [1.8,18.7]){
  const q=p(deportes,u,-2.2),y=k.piso(q)
  k.barra(q,q,y,y+3.43,.061,'#789176')
  const B=p(deportes,u+1.2,-2.2)
  k.barra(q,B,y+3.35,y+3.35,.05,'#789176')
  k.bloque(deportes,u+1.2,-2.2,y+2.86,.09,1.38,.76,'#c0c4b5')
 }
 yield
}
function* residencial(k,q,n){
 const y=k.piso(media(q),17.47)
 k.cuerpo(q,y,'#b18469','#8f7f71')
 for(const e of lados(q)){
  if(e.l<4)continue
  const niveles=6
  for(let i=0;i<niveles;i++){
   const a=y-16.65+i*2.72
   k.franja(e,0,e.l,a,.22,.029,'#b9a193')
   for(let u=.78;u<e.l-1.4;u+=n===2?3.16:4.9)
    vano(k,e,u+.5,a+.48,n===2?1.25:1.43,1.22,'#92705f',0,i%3===0?'#575b4f':'#4d574f')
  }
  yield
 }
}

// Despejar plazas transitables y la faja de la pasarela. Añadir la hilera
// vegetal frente a Parque La Colina donde la cartografía carece de inventario.
const jardinesColina=[[-4227,-4746,7,3],[-4238,-4770,9,2],[-4244,-4803,7,2],
 [-4250,-4828,10,4],[-4252,-4859,8,2],[-4254,-4881,7,4]]
export function arboladoOnce(id,d){
 if(id==='-23_-19')d[3]=d[3].filter(q=>dist(q,[-6008.2,-4995.2])>15.7)
 if(id==='-24_-19')d[3]=d[3].filter(q=>{
  const x=q[0]-ceremonial.a[0],z=q[1]-ceremonial.a[1]
  const u=x*ceremonial.dx+z*ceremonial.dz,v=x*ceremonial.dz-z*ceremonial.dx
  return u<-.5||u>12||Math.abs(v)>7.1
 })
 if(id==='-30_-18')d[3]=d[3].filter(q=>{
  const x=q[0]-enlacePortal.a[0],z=q[1]-enlacePortal.a[1]
  const u=x*enlacePortal.dx+z*enlacePortal.dz,v=x*enlacePortal.dz-z*enlacePortal.dx
  return u<0||u>enlacePortal.l||Math.abs(v)>3.1
 })
 if(id==='-14_-9')arboladoBulevar(d)
 if(id==='-16_-18')for(const q of jardinesColina){
  if(!d[3].some(r=>dist(q,r)<2.5))d[3].push([...q])
 }
}
export function murosInstitucionales(id,rect){
 if(id==='-14_-9')colisionesBulevar(rect)
 if(id==='-25_-18'){
  const e=xPlaza,a=Math.atan2(e.dz,e.dx)
  for(const [u,v] of bancasPlaza)rect(...p(e,u,v),1.75,.57,a)
  for(const [u,v] of lucesPlaza)rect(...p(e,u,v),.17,.17,a)
 }
 if(id==='-15_-16'){
  const e=parqueCampestre,a=Math.atan2(e.dz,e.dx)
  for(const [u,v] of [[7,12],[21,20],[11,66],[28,75]])rect(...p(e,u,v),1.75,.57,a)
 }
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!celdasSuba.includes(t.id))return
 const k=util(b,altura,T)
 for(const [id,pisos,,q] of d[1]){
  if(!sustituye(id,t.id))continue
  if(vecinosNiza.has(id))yield* dibujarVecino(k,q,pisos,n,{lados,p})
  if(id===iglesia)yield* templo(k,q,n)
  if(id===alcaldia)yield* alcaldiaLocal(k,q,n)
  if(malls[id])yield* centroComercial(k,q,malls[id],n)
  if(id===niza)yield* bulevar(k,q,n,T,mats)
  if(id===campestre)yield* residencial(k,q,n)
 }
 if(t.id==='-25_-18')yield* plazaFundacional(k,n)
 if(t.id==='-30_-18')yield* portal(k,d,n)
 if(t.id==='-24_-19'||t.id==='-23_-19')yield* mirador(k,t.id,n)
 if(t.id==='-22_-16'||t.id==='-23_-16')yield* viaSuba(k,t.id,n)
 if(t.id==='-15_-16')yield* campestreParque(k,n)
}
