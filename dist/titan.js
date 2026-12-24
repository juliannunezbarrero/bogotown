import {llegadaTitan} from './titanVial.js'

// El predio se archiva por su punto de asignación. Su huella cruza dos celdas
// físicas, pero la malla completa se emite una vez y conserva la colisión base.
const celdaCentro='-16_0'
export const celdasTitan=[celdaCentro,'-17_0','-17_1']
export const predioTitan=2212156932
export const sustituye=(id,sector)=>id===predioTitan&&sector===celdaCentro

const cal='#dbd9cd',arena='#a9a89d',junta='#777970',losa='#888982'
const oscuro='#3b4544',marco='#535954',metal='#9a9e96',dorado='#af8150'
const vidrio=['#386563','#376059','#507670','#3f6965','#477476']
const oficinasVidrio=['#376398','#336396','#48689d','#345994']
const cubierta='#a29e90',piso='#aaa29a',hierba='#727a57'

// Contornos de los cuerpos superiores tomados de las partes de edificio OSM.
const torre=[
 [-4309.01,2.29],[-4315.38,-11.05],[-4317.6,-20.56],[-4317.63,-31.67],
 [-4315.01,-42.5],[-4305.72,-55.03],[-4298.42,-63.44],[-4271.87,-78.02],
 [-4258.27,-52.27],[-4287.45,-36.75],[-4295,-5.93]
]
const volumenCine=[[-4176.65,44.33],[-4156.66,-28.22],[-4102.22,-13.6],[-4122.21,58.91]]
const terraza=[[-4269,2],[-4181,22],[-4160,-2],[-4225,-23],[-4262,-25]]

const area=q=>q.reduce((s,p,i)=>s+p[0]*q[(i+1)%q.length][1]-p[1]*q[(i+1)%q.length][0],0)
const orienta=q=>area(q)>0?q:[...q].reverse()
function eje(a,b){
 const l=Math.hypot(b[0]-a[0],b[1]-a[1])
 return {a,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}
}
const punto=(e,u,v=0)=>[e.a[0]+e.dx*u+e.dz*v,e.a[1]+e.dz*u-e.dx*v]
const bordes=q=>orienta(q).map((a,i,p)=>eje(a,p[(i+1)%p.length]))
const rect=(e,u,l,v,d)=>[punto(e,u,v),punto(e,u+l,v),punto(e,u+l,v+d),punto(e,u,v+d)]
const frenteBoyaca=eje([-4327.8,-50],[-4321.7,-65.8])
const frentePrincipal=eje([-4315.8,-74],[-4286.6,-100.5])
const frente80=eje([-4270.1,43],[-4296.4,29.2])

function taller(b,altura,T){
 const pos=([x,z],y)=>[x,y-altura(x,z),z]
 const rasante=(q,y=0)=>altura(...q)+y
 function cara(e,q,v,color,m='solid'){
  const orden=area(q)>0?[...q].reverse():q
  b.face(m,orden.map(([u,y])=>pos(punto(e,u,v),y)),color,orden.flatMap(([u,y])=>[u*.23,y*.23]))
 }
 function franja(e,u,l,y,h,v,c,m){
  cara(e,[[u,y],[u+l,y],[u+l,y+h],[u,y+h]],v,c,m)
 }
 function plano(q,y,c,m='solid'){
  const cota=typeof y==='function'?y:()=>y
  for(const ids of T.ShapeUtils.triangulateShape(q.map(p=>new T.Vector2(...p)),[])){
   const t=ids.map(i=>q[i])
   if(area(t)>0)t.reverse()
   b.face(m,t.map(p=>pos(p,cota(p))),c,t.flatMap(([x,z])=>[x*.33,z*.33]))
  }
 }
 function bloque(e,u,v,y,l,h,d,c,m='solid'){
  const [x,z]=punto(e,u,v)
  b.box(m,c,x,y+h/2-altura(x,z),z,l,h,d,Math.atan2(e.dz,e.dx))
 }
 function tubo(a,z,y0,y1,r,c,s=r){
  b.rod('solid',c,pos(a,y0),pos(z,y1),r,s,6)
 }
 function cuerpo(q,y,h,c,techo=c){
  for(const e of bordes(q))franja(e,0,e.l,y,h,0,c)
  plano(q,y+h,techo)
 }
 return {cara,franja,plano,bloque,tubo,cuerpo,rasante,pos,b}
}

// Trazos en el plano de la fachada. La abscisa crece hacia la izquierda
// mirando desde la plaza. El mismo alfabeto sirve en las dos portadas.
const letras={
 A:['062046','1434'],B:['0006','003041423303','033344453606'],C:['40000646'],
 E:['40000646','0333'],I:['2026'],L:['000646'],N:['06004640'],
 P:['0600404303'],R:['0600404303','2346'],T:['0040','2026'],
 U:['00064640'],Z:['00400646'],2:['004043030646'],8:['0040460600','0343'],0:['0040460600']
}
function letrasSobre(k,e,centro,y,texto,s,v,c){
 const paso=l=>l===' '?3.6:l==='I'?2.5:6.1
 let u=centro+[...texto].reduce((sum,l)=>sum+paso(l),0)*s/2
 for(const l of texto){
  if(l!==' '){
   const eje=u-paso(l)*s*.5
   const trazo=(x0,y0,x1,y1)=>{
    const x=x1-x0,z=y1-y0,r=.457/Math.hypot(x,z),a=x*r,b=z*r
    const q=(i,j)=>[eje+(2-i)*s,y+(6.47-j)*s]
    k.cara(e,[q(x0-a-b,y0-b+a),q(x1+a-b,y1+b+a),q(x1+a+b,y1+b-a),q(x0-a+b,y0-b-a)],v,c)
   }
   for(const perfil of letras[l])for(let i=0;i<perfil.length-2;i+=2)
    trazo(...perfil.slice(i,i+4).split('').map(Number))
   if(l==='A'&&texto.startsWith('TIT')&&u>centro)trazo(2,-1.31,3.12,-2.18)
  }
  u-=paso(l)*s
 }
}
function marca(k,e,u,y,w,v){
 const p=(i,j)=>k.pos(punto(e,u+w*(.5-i),v),y+(j-.5)*w*.16)
 k.b.face('marcaTitan',[p(0,0),p(1,0),p(1,1),p(0,1)],'#ffffff',[0,0,1,0,1,1,0,1])
}

function* basamento(k,q,y,n){
 let i=0
 for(const e of bordes(q)){
  const [x,z]=punto(e,e.l/2)
  // Del puente de la 80 hacia el oriente, la piedra y los ventanales van en centrosRevisados.js.
  const sur=z>29&&x>-4269&&x<-4114,entrada=x<-4285||z>29||z<-90
  k.cara(e,[[0,k.rasante(e.a,-.6)],[e.l,k.rasante(punto(e,e.l),-.6)],[e.l,y+15.6],[0,y+15.6]],0,entrada?oscuro:arena)
  if(sur)continue
  k.franja(e,0,e.l,y+14.9,1.03,.25,cal)
  if(entrada&&e.l>9&&x<-4289&&z<30){
   const N=Math.ceil(e.l/12),w=e.l/N
   for(let j=0;j<N;j++){
    const u=w*j,v=u+w
    k.franja(e,u,w,y+.22,14.56,.073,vidrio[(i+j)%vidrio.length],'glass')
    if(n){
     for(let h=1;h<=8;h++){
      const f=h*1.61
      k.franja(e,u,w*(.29+f*.044),y+f,.042,.255,'#a5a49b')
     }
     const a=punto(e,u+w*.29,.25),b=punto(e,u+w*.51,.25),c=punto(e,u+w*.95,.25)
     k.tubo(a,b,y+.17,y+6.18,.09,marco)
     k.tubo(b,c,y+6.18,y+14.97,.09,marco)
    }
    for(const h of [3.04,6.01,8.95,11.90])
     k.franja(e,u,w,y+h,.095,.105,metal)
    const q=[[u,y+.17],[u+w*.29,y+.17],[u+w*.51,y+6.18],
     [u+w*.60,y+6.45],[v-w*.047,y+14.98],[u,y+14.98]]
    for(let l=1;l<q.length-1;l++)k.cara(e,[q[0],q[l],q[l+1]],.24,cal)
    if(n)for(let u0=u+w*.69;u0<v-.08;u0+=n===2?1.08:1.8)
     k.franja(e,u0,.080,y+.29,14.25,.113,marco)
   }
  }else if(e.l>4.5){
   const bahias=Math.max(1,Math.round(e.l/(n===2?4.4:n?6.4:12)))
   const w=e.l/bahias
   for(let j=0;j<bahias;j++){
    const u=j*w, tono=(i+j)%vidrio.length
    if(entrada){
     k.franja(e,u+.15,w-.30,y+.18,4.48,.062,vidrio[tono])
     k.franja(e,u+.15,w-.30,y+7.35,4.37,.062,vidrio[(tono+2)%vidrio.length])
     if(n){
      k.franja(e,u+w*.53,.085,y+.2,4.42,.09,metal)
      k.franja(e,u+.15,w-.30,y+2.73,.085,.09,marco)
     }
    }
    // Dos alturas de paneles trapezoidales, con ventanas hundidas entre placas.
    const a=u+(entrada?.15:.04),b=u+w-(entrada?.31:.08)
    k.cara(e,[[a,y+4.67],[b,y+4.67],[b-.10*w,y+7.04],[a,y+7.04]],.18,(i+j)%3?cal:'#b5b6aa')
    k.cara(e,[[a+.12*w,y+11.97],[b,y+11.97],[b,y+15.0],[a,y+15.0]],.22,(i+j)%4?cal:'#babaae')
    if(n===2&&entrada&&w>2.5)for(let u0=u+.43;u0<u+w-.38;u0+=.62)
     k.franja(e,u0,.19,y+11.79,3.17,.29,u0-u>.82?'#c0c0b1':dorado)
   }
  }
  if(++i%5===0)yield
 }
 k.plano(q,y+15.92,cubierta)
}

function* oficinas(k,y,n){
 for(const [i,e] of bordes(torre).entries()){
  // La piel de vidrio queda detrás de las losas y los perfiles de aluminio.
  k.franja(e,0,e.l,y+15.8,43.45,0,oficinasVidrio[i%oficinasVidrio.length],'glass')
  for(let p=0;p<12;p++){
   const h=y+16.01+p*3.54
   k.franja(e,0,e.l,h,.68,.078,'#354d56')
   k.franja(e,0,e.l,h+.55,.16,.185,'#b7c0bf')
   if(n)k.franja(e,0,e.l,h+.03,.082,.13,'#8b9898')
  }
  const bahias=Math.ceil(e.l/(n===2?1.5:n?3.1:7.0))
  const w=e.l/bahias
  for(let j=0;j<bahias;j++){
   const u=j*w
   k.franja(e,u,.098,y+16,42.61,.14,'#7f9294')
   if(n)for(let p=0;p<12;p++){
    const a=(j*17+i*3+p*13+j*p)%23
    if(a<5)k.franja(e,u+.111,w-.12,y+16.72+p*3.54,2.78,.061,a<2?'#51658f':'#325996','glass')
   }
  }
  k.franja(e,0,e.l,y+58.6,.85,.21,cal)
  yield
 }
 k.plano(torre,y+59.45,'#868681')
 // Pilastra del núcleo, reconocible por encima del remate curvo.
 const nucleo=eje([-4317.4,-39.5],[-4312.5,-51.3])
 k.cuerpo(rect(nucleo,-.3,nucleo.l+.3,-3.35,3.86),y+15.9,47.12,'#b2aca0','#9c978a')
 if(n){
  k.franja(nucleo,.4,nucleo.l-.8,y+58.5,3.93,.55,'#e1dfd1')
  marca(k,nucleo,nucleo.l*.53,y+60.45,11.3,.61)
  for(let i=0;i<12;i++)k.franja(nucleo,.37,nucleo.l-.74,y+16+i*3.54,.048,.55,'#907f6e')
  for(const u of [.16,nucleo.l-.2])k.bloque(nucleo,u,.59,y+16.1,.26,46.86,.44,cal)
 }
 k.bloque(frentePrincipal,27,-29,y+59.43,19,1.7,12,'#999991')
 k.bloque(frentePrincipal,27,-29,y+61.13,19.5,.35,12.5,metal)
}

function* cubiertaAlta(k,y,n){
 k.cuerpo(volumenCine,y+15.90,8.2,arena,'#cfcec3')
 const cubiertaCine=eje([-4161,32],[-4147,-20])
 for(let u=5;u<cubiertaCine.l-2;u+=6.2){
  k.bloque(cubiertaCine,u,10.5,y+24.11,.12,.058,26,'#a5a59b')
  if(n&&u%3<1.8){
   k.bloque(cubiertaCine,u,19,y+24.12,2.55,.75,2.16,'#a09e94')
   k.bloque(cubiertaCine,u,19,y+24.87,1.94,.08,1.60,'#888b82')
  }
 }
 for(const e of bordes(volumenCine)){
  k.franja(e,0,e.l,y+22.8,1.1,.09,cal)
  if(n)for(let u=1;u<e.l-1;u+=n===2?2.4:5)
   k.franja(e,u,.095,y+16.1,6.7,.11,junta)
  yield
 }
 const j=eje([-4261,-13],[-4193,5])
 for(const [u,v,l,d] of [[10,3,20,4],[45,5,27,3],[17,-11,35,4],[61,-12,13,6]]){
  k.bloque(j,u,v,y+16.02,l,.36,d,'#a69d8d')
  k.bloque(j,u,v,y+16.38,l-.44,.11,d-.44,hierba)
  if(n)for(let a=-l*.4;a<l*.43;a+=2.1)
   k.bloque(j,u+a,v,y+16.45,1.24,.52+Math.abs(Math.sin(a))*.40,d*.55,a%3>0?'#6e8054':'#819063')
 }
 k.plano(terraza,y+16.00,'#bdb19e','paving')
 // Marquesina textil sobre la terraza. El valle y las dos crestas dan forma
 // al perfil en todas las distancias, con paños más finos en el detalle.
 const tirante=eje([-4265,0],[-4167,29]),pasos=n===2?32:n?24:16
 const onda=(u,v)=>y+17.71+5.5*(1-(v/13)**2)+.54*Math.sin(u/tirante.l*Math.PI*16)**2
 for(let i=0;i<pasos;i++){
  const u=tirante.l*i/pasos,l=tirante.l/pasos
  for(const v of [-13,-6.5,0,6.5]){
   const e=rect(tirante,u,l,v,6.5)
   k.plano(e,q=>{
    const dx=q[0]-tirante.a[0],dz=q[1]-tirante.a[1]
    return onda(dx*tirante.dx+dz*tirante.dz,dx*tirante.dz-dz*tirante.dx)
   },Math.floor(16*i/pasos)%2?'#f0efea':'#abbdc4')
  }
 }
 for(const u of [1,25,49,73,97])for(const v of [-12.8,12.8]){
  const a=punto(tirante,u,v)
  k.tubo(a,a,y+16,onda(u,v),.13,metal)
 }
}

function portico(k,e,u,w,y,relativo,n,rotulo){
 const cota=y+relativo
 k.franja(e,u-w/2,w,cota,4.9,.325,oscuro)
 k.franja(e,u-w/2+.38,w-.76,cota+.23,4.52,.352,vidrio[1],'glass')
 const q=rect(e,u-w/2-1.6,w+3.2,.35,3.45)
 k.plano(q,cota+5.0,dorado)
 if(n){
  for(let j=0;j<13;j++)k.bloque(e,u, .51+j*.256,cota+4.93,w+3.2,.085,.222,j%3?'#875439':'#a06943')
  for(let j=-3;j<=3;j++){
   k.bloque(e,u+j*w/7,3.34,cota+4.896,.32,.05,.25,'#fff4cc')
   k.franja(e,u+j*w/7-.16,.32,cota+1.33,.22,.394,'#eed297')
  }
  for(const d of [-1,1]){
   k.bloque(e,u+d*(w/2-.23),.54,cota,.55,4.96,.65,metal)
   for(let j=0;j<3;j++){
    const a=u+d*(1+j*1.82)
    k.bloque(e,a,.395,cota+.11,.102,3.15,.114,marco)
    k.bloque(e,a+.16,.53,cota+.88,.054,1.01,.09,'#dbdfde')
   }
  }
 }
 k.plano(q,cota+5.32,cal)
 for(const lado of bordes(q))k.franja(lado,0,lado.l,cota+5,.32,0,arena)
 for(const s of [-1,1]){
  const a=punto(e,u+s*(w/2+.2),3.2),b=punto(e,u+s*(w/2+1.1),2.02)
  k.tubo(a,b,k.rasante(a),cota+5,.18,metal,.13)
 }
 if(n)for(let j=-4;j<=4;j++)
  k.franja(e,u+j*w/9,.087,cota+.20,j%2?4.5:3.1,.362,metal)
 k.franja(e,u-w/2,w,cota+3.31,.11,.37,marco)
 if(rotulo==='TITAN PLAZA'){
  k.bloque(e,u,.386,cota+3.45,7.6,1.31,.06,'#d8d6c9')
  marca(k,e,u,cota+4.10,7.15,.446)
 }else letrasSobre(k,e,u,cota+3.6,rotulo,.105,.382,'#faf8ee')
}

// El frente principal se compone de seis planos catastrales. El plano
// de los accesos se adelanta más que el saliente máximo de sus juntas.
function* entradas(k,y,n){
 for(const [base,u,w,d,rotulo,rel] of [[frentePrincipal,17.4,16,1.12,'TITAN PLAZA',.54],[frente80,15.8,13.2,.41,'PUERTA 2 CALLE 80',.39]]){
  const e=eje(punto(base,0,d),punto(base,base.l,d))
  const L=base===frente80?13.4:16.6
  const a=u-L,b=u+L
  k.franja(e,a,2*L,y+.08,15.35,0,oscuro)
  for(let j=0;j<12;j++){
   const x=a+j*L/6
   k.franja(e,x+.045,L/6-.09,y+.22,14.97,.04,vidrio[j%5],'glass')
   if(n)k.bloque(e,x,.105,y+.12,.086,15.08,.20,'#526568')
  }
  for(const h of [3.32,5.51,7.08,10.86,13.01,15.21])k.franja(e,a,2*L,y+h,.11,.17,metal)
  for(const lado of [-1,1]){
   const f=lado<0?a:b
   k.cara(e,[[f,y+.08],[f-lado*2.8,y+.08],[f-lado*5.95,y+15.46],[f,y+15.46]],.225,cal)
   const borde=eje(punto(e,f,0),punto(e,f,-1.89))
   const vuelta=lado<0?borde:eje(punto(e,f,-1.89),punto(e,f,0))
   k.franja(vuelta,0,vuelta.l,y+.08,15.36,0,arena)
   if(n)for(let j=1;j<10;j++){
    const l=2.82+j*.31
    k.franja(e,lado<0?f:f-l,l,y+j*1.51,.035,.245,arena)
   }
  }
  k.bloque(e,u,.03,y+15.41,2*L+.52,.52,1.56,cal)
  const l=Math.min(2*L-7.6,22.6)
  k.bloque(e,u,.29,y+7.25,l+.52,3.61,.25,'#242f30')
  k.franja(e,u-l/2,l,y+7.38,3.36,.445,'#eee9d8')
  marca(k,e,u,y+9.06,l*.92,.514)
  portico(k,e,u,w,y,rel,n,rotulo)
  yield
 }
 // Fachada de recepción del conector a Calle 80. El extremo exterior se
 // alinea con el eje OSM de la pasarela que termina en el centro comercial.
 const recibidor=eje([-4286.19,45.9],[-4289.55,43.74])
 const yAnden=k.rasante(llegadaTitan.slice(0,2),llegadaTitan[2])
 k.cuerpo(rect(recibidor,0,recibidor.l,-10.9,11.0),yAnden-.36,.36,cal)
 for(const u of [0,recibidor.l-.13]){
  const e=eje(punto(recibidor,u,0),punto(recibidor,u,-10.85))
  k.franja(e,0,e.l,yAnden,.95,0,vidrio[2],'glass')
  k.franja(e,0,e.l,yAnden+.95,.09,0,metal)
 }
 const marcoP=eje(punto(recibidor,0,-10.65),punto(recibidor,recibidor.l,-10.65))
 k.franja(marcoP,0,marcoP.l,yAnden+.035,3.03,0,vidrio[0],'glass')
 for(let u=0;u<marcoP.l-.03;u+=marcoP.l/5)
  k.franja(marcoP,u,.075,yAnden,3.12,.063,metal)
 k.bloque(recibidor,recibidor.l/2,-5.2,yAnden+3.04,recibidor.l+.6,.34,11.6,cal)
}

const plazas={
 '-17_0':{e:frentePrincipal,u:1.3,l:34,d:10.9,entrada:17.4,ancho:15.4},
 '-17_1':{e:frente80,u:.75,l:28,d:10.4,entrada:15.8,ancho:12.9}
}
function equipamiento(celda){
 const plaza=plazas[celda]
 if(!plaza)return []
 const {e,d}=plaza
 return [
  {e,u:4.4,v:d-2.4,l:3.4,w:1.35,tipo:'jardin'},
  {e,u:e.l-4.1,v:d-2.4,l:3.1,w:1.4,tipo:'jardin'},
  {e,u:4.2,v:d-4.05,l:1.8,w:.46,tipo:'banca'},
  {e,u:e.l-4.0,v:d-4.05,l:1.8,w:.46,tipo:'banca'},
  {e,u:7.1,v:d-1.0,l:.24,w:.24,tipo:'luz'},
  {e,u:e.l-7.1,v:d-1.0,l:.24,w:.24,tipo:'luz'}
 ]
}
export function murosInstitucionales(celda,guardar){
 for(const {e,u,v,l,w} of equipamiento(celda))guardar(...punto(e,u,v),l,w,Math.atan2(e.dz,e.dx))
}
export function arboladoOnce(celda,d){
 const plaza=plazas[celda]
 if(!plaza)return
 const {e,u,l,d:profundidad}=plaza
 d[3]=d[3].filter(([x,z])=>{
  const dx=x-e.a[0],dz=z-e.a[1]
  const avance=dx*e.dx+dz*e.dz,dist=dx*e.dz-dz*e.dx
  return avance<u||avance>u+l||dist<.35||dist>profundidad
 })
}
function* explanada(k,celda,n){
 const {e,u,l,d,entrada,ancho}=plazas[celda]
 const ras=q=>k.rasante(q,.198)
 for(let a=u;a<u+l-.02;a+=n===2?2.48:n?3.48:6.0){
  const b=Math.min(u+l,a+(n===2?2.48:n?3.48:6.0))
  const c=Math.floor(a*3)%3===0?'#b9afa2':piso
  k.plano(rect(e,a,b-a-.028,.28,d-.28),ras,celda==='-17_1'?'#a3674c':c,celda==='-17_1'?'pavers':'paving')
  if(n){
   k.plano(rect(e,a,b-a-.028,d-.76,.38),q=>k.rasante(q,.213),'#686969','pavers')
   k.plano(rect(e,a,b-a-.028,3.4,.21),q=>k.rasante(q,.214),'#8f8278','pavers')
  }
 }
 yield
 // Tres bandas bajas de granito rodean la aproximación central. Los dos
 // laterales se mantienen a ras para enlazar con el andén y la cicloruta.
 for(let i=0;i<3;i++){
  const v=.42+i*.53,alto=.41-i*.081
  const q=rect(e,entrada-ancho/2,ancho,v,.51)
  k.plano(q,p=>k.rasante(p,alto),'#b4aca1','paving')
  const f=eje(q[3],q[2])
  k.cara(f,[[0,k.rasante(f.a,alto-.06)],[f.l,k.rasante(q[2],alto-.06)],
   [f.l,k.rasante(q[2],alto)],[0,k.rasante(f.a,alto)]],0,'#89837d')
 }
 for(const s of [-1,1]){
  const u0=entrada+s*(ancho/2+1.25)-1.2
  k.plano(rect(e,u0,2.4,.43,2.16),q=>k.rasante(q,.217),'#a59e95','paving')
 }
 if(n)for(let i=0;i<Math.floor(ancho/.43);i++)
  k.plano(rect(e,entrada-ancho*.5+i*.43,.35,2.04,.34),q=>k.rasante(q,.217),'#bc9a61')
 for(const {u,v,l,w,tipo} of equipamiento(celda)){
  const q=punto(e,u,v),y=k.rasante(q)
  if(tipo==='jardin'){
   k.bloque(e,u,v,y,l,.48,w,'#9c9489')
   k.bloque(e,u,v,y+.48,l-.30,.043,w-.27,hierba)
   if(n)for(let x=-1.18;x<=1.18;x+=.47){
    k.bloque(e,u+x,v,y+.51,.42,.27+Math.abs(x)*.16,w*.55,x>0?'#73825a':'#667b4a')
    if(n===2)k.bloque(e,u+x+.03,v+.13,y+.77,.13,.18,.18,x>.05?'#938848':'#b39d67')
   }
  }
  if(tipo==='banca'){
   k.bloque(e,u,v,y+.44,l,.10,w,'#6d5545')
   for(const s of [-1,1])k.bloque(e,u+s*.69,v,y,.15,.44,w*.89,marco)
   if(n)k.bloque(e,u,v-.21,y+.54,l,.27,.065,'#77614e')
  }
  if(tipo==='luz'){
   k.tubo(q,q,y,y+5.65,.075,marco,.052)
   const a=punto(e,u,v-.44)
   k.tubo(q,a,y+5.56,y+5.61,.05,marco,.033)
   k.bloque(e,u,v-.65,y+5.56,.27,.13,.53,metal)
  }
 }
}
function* andenCalle80(k,n){
 const e=eje([-4268,45.9],[-4174.5,78.3])
 const pasos=Math.ceil(e.l/(n===2?3.1:n?4.8:8.2))
 for(let i=0;i<pasos;i++){
  const u=e.l*i/pasos,l=e.l/pasos
  for(const [v,d,c] of [[.05,3.5,'#a69d93'],[3.78,4.3,i%4?'#baad9f':'#b1a392']])
   k.plano(rect(e,u,l-.022,v,d),q=>k.rasante(q,.045),c,'paving')
  if(n)k.plano(rect(e,u,l-.022,8.21,.46),q=>k.rasante(q,.055),'#93877e','pavers')
  if(i%8===0)yield
 }
}
function* crucesDeBorde(k,n){
 // Ejes de los dos cruces peatonales levantados en OSM. Solo demarcación.
 for(const [a,b] of [
  [[-4373.45,-27.32],[-4351.25,-49.76]],
  [[-4301.77,-168.36],[-4277.7,-145.0]]
 ]){
  const e=eje(a,b),N=Math.floor(e.l/1.52)
  for(let i=0;i<N;i++){
   const u=(i+.25)*e.l/N
   k.plano(rect(e,u,.58,-1.47,2.94),q=>k.rasante(q,.087),'#b0afa0')
  }
  if(n)for(const u of [0,e.l-.6])
   k.plano(rect(e,u,.55,-1.47,2.94),q=>k.rasante(q,.093),'#b9a06a')
  yield
 }
}

export function* dibujar(b,t,n,d,altura,T){
 if(!celdasTitan.includes(t.id))return
 const k=taller(b,altura,T)
 if(t.id===celdaCentro){
  const casa=d[1].find(([id])=>id===predioTitan)
  if(!casa)return
  const q=orienta(casa[3])
  const y=altura(-4282,-24)
  yield* basamento(k,q,y,n)
  yield* oficinas(k,y,n)
  yield* cubiertaAlta(k,y,n)
  yield* entradas(k,y,n)
 }
 if(plazas[t.id])yield* explanada(k,t.id,n)
 if(t.id==='-17_1')yield* andenCalle80(k,n)
 if(t.id==='-17_0')yield* crucesDeBorde(k,n)
}
