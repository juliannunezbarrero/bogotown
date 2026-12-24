// Salitre occidental, entre la 68, la 26, la Boyacá y La Esperanza: Salitre Plaza, Plaza Claro, la parroquia
// La Medalla Milagrosa, la plaza de Maloka y la Avenida del parque. Los conjuntos están en salitreBConjuntos.js.
// Volúmenes: Catastro, OSM y aérea. Fachadas: fotos de calle de 2012 a 2025. Los datos salen de source/salitre/zonaB.mjs.
import {franjas,arboles,muebles} from './salitreBDatos.js'
import {PAN,LAD,negro,dist,area,horario,centro,celdaDe,tono,taller,banca} from './salitreBPiezas.js'
import {palabra,salitrePlaza,exito,claro,plazaClaro,smartFit,playland,carulla,tugo,maloka,disco} from './salitreBTrazos.js'

const comercial=2211759616,centroClaro=2212242953,parroquia=2211759618
const hitos=new Set([comercial,centroClaro,parroquia])
export const celdasSalitreB=new Set('-15_20 -15_21 -16_18 -16_19 -16_20 -16_21 -17_18 -17_19 -17_20 -17_21 -18_18 -18_19 -18_20 -18_21 -19_17 -19_18 -19_19 -20_17 -20_18'.split(' '))
export const sustituye=id=>hitos.has(id)
const concreto=0xb5b3ab,blanco=0xeeeee9

// --- Salitre Plaza (Carrera 68B # 24-39) ------------------------------------------------------------
const pardo=0x795a46,teja=0xb9b7ae
// Láminas ventiladas de largos distintos con junta oscura.
function panel(f,s,y,w,a,n,semilla=3){
 f.pa('solid',tono(pardo,n?.42:1),s,y,w,a,.05)
 if(!n)return
 const filas=[1.7,.95,2.3,1.15,1.9,1.05]
 for(let Y=y,j=semilla;Y<y+a-.05;j++){
  let h=filas[j%6];if(y+a-Y-h<.6)h=y+a-Y
  for(let x=s,i=j*5;x<s+w-.05;i++){
   let l=n===2?[5.2,3.1,6.4,4.3][i%4]:w;if(s+w-x-l<1)l=s+w-x
   f.pa('solid',tono(pardo,.92+(i*7+j*3)%6*.035),x+.02,Y+.02,l-.045,h-.045,.09);x+=l
  }
  Y+=h
 }
}
function piedra(f,s,y,w,a,n,color=teja){
 f.pa('solid',tono(color,n?.6:1),s,y,w,a,.05)
 if(!n)return
 const m=Math.max(1,Math.round(a/1.15)),h=a/m,k=n===2?Math.max(1,Math.round(w/2.6)):1,q=w/k
 for(let j=0;j<m;j++)for(let i=0;i<k;i++)f.pa('solid',tono(color,.97+(i*5+j*3)%4*.025),s+i*q,y+j*h,q-.03,h-.035,.08)
}
// Bloques que el catastro no trae: la nave del norte y el vestíbulo de vidrio de la Carrera 68B.
const naveNorte=[[-4515.5,5169.6],[-4500.8,5153.2],[-4471.6,5170.6],[-4483.5,5190.6],[-4509.2,5172.6]]
const vestibulo=[[-4357.2,5251.1],[-4335,5267.8],[-4338,5282],[-4366.7,5264]]
const cubo=[[-4336.5,5282.6],[-4346.5,5296.5],[-4359,5287.6],[-4349,5273.7]]
const curvaA=[-4392,5226],curvaB=[-4450.4,5184],comba=1.9
function* salitrePlazaEdificio(k,ring){
 const {n,b,cara,plano,pos}=k,H=13.4,r=horario(ring),ladrillo=0xb5694a
 plano(r,H,0x8b8d88)
 for(let i=0;i<r.length;i++){
  const a=r[i],c=r[(i+1)%r.length],f=cara(a,c),L=f.L,m=[(a[0]+c[0])/2,(a[1]+c[1])/2]
  f.pa('solid',tono(pardo,.5),0,-.3,L,H+.3)
  f.pa('solid',0x5c4030,0,H-.12,L,.4,.12)
  if(L<1)continue
  if(m[0]>-4451.6&&m[0]<-4391&&m[1]<5228&&m[1]>5183){
   // Detrás de la fachada curva: vitrinas, cortinas metálicas y paneles amarillos del supermercado.
   f.pa('solid',0x3b3f42,0,0,L,4.7,.06)
   const q=L>6?Math.round(L/5.4):0,w=L/q
   for(let j=0;j<q;j++){if(j%3===1)f.pa('solid',0xf0c419,j*w+.3,.4,w-.6,3.4,.1);else if(j%3===2)f.vano(j*w+.3,.2,w-.6,3.5,0x5a6a70,negro,.12);else f.pa('steel',0x8d9193,j*w+.3,.1,w-.6,3.7,.1)}
  }else if(L>50&&L<70){
   // Carrera 68D: muro claro, muelle de carga bajo el volumen volado y cierre pardo.
   panel(f,0,1.3,8,H-1.5,n);piedra(f,8,.6,14,H-.8,n,0xcfcdc4)
   f.pa('solid',0x17191b,22,0,22,4.5,.07);panel(f,22,4.5,22,H-4.7,n,1)
   f.pa('glass',0x4a565e,24,8.6,18,1.25,.13);f.pa('solid',0xe9e9e4,27,3.75,8.5,.62,.16)
   palabra(f.lamina(31.25,3.9),'MUELLE DE CARGA',{alto:.32,peso:.15,color:0x2c2f31,n,d:.2})
   for(const s of [29,36.5])f.saliente('solid',concreto,s,0,.7,4.5,.5)
   panel(f,44,1.3,L-44,H-1.5,n,4)
   for(const [s,w] of [[0,8],[44,L-44]])f.pa(LAD,ladrillo,s,0,w,1.3,.1)
  }else if(L>100){
   // La Esperanza: láminas pardas, muro claro con el nombre y la puerta donde llega el puente.
   panel(f,0,1.4,82,H-1.6,n);f.pa(LAD,ladrillo,0,0,82,1.4,.1)
   piedra(f,82,4.4,20,H-4.2,n);f.pa(LAD,ladrillo,82,0,20,4.4,.1)
   salitrePlaza(f.lamina(92,8.6),-.6,0,2.5,{claro:false,n,d:.2})
   f.pa('solid',0x1c1f21,102.5,0,L-102.5,9.8,.07);f.vano(103.5,.2,5.6,3.2,0x4d5c64,negro,.12)
   for(const s of [102.3,109])f.saliente(PAN,concreto,s,0,.85,H+.4,.9)
   for(const y of [4.3,9.6])f.saliente(PAN,concreto,102.3,y,7.55,.55,.7)
  }else if(m[1]>5296&&L>30){
   // Bahía de vidrio al lado de la puerta y láminas hasta la esquina de la 68B.
   panel(f,0,1.2,L,H-1.4,n,2);f.pa(LAD,ladrillo,0,0,L,1.2,.1)
   if(L>40){f.pa('solid',0x9fa6aa,2.6,4.8,11.2,7.5,.14);f.cortina(2.8,5,10.8,7.1,3,1.8,0x6d8391,.18,0xb9c0c3)}
  }else panel(f,0,L>4?1:0,L,H-(L>4?1.2:.2),n,i)
  yield
 }
 {const f=cara([-4357.2,5251.1],[-4391.4,5226.5]);salitrePlaza(f.lamina(f.L*.52,8.3),-1,0,2.7,{n,d:.24})}
 // Fachada curva de la 24A, volada sobre la acera cubierta.
 const c=cara(curvaA,curvaB,comba),L=c.L,y0=4.7,D=.9,y1=H+.35,kx=n===2?20:10,filas=n?7:1,hf=(y1-y0)/filas
 for(let i=0;i<kx;i++){
  const s=L*i/kx,w=L/kx
  for(let j=0;j<filas;j++)c.pa('solid',tono(teja,.98+(i*3+j*5)%4*.02),s,y0+j*hf,w-(n===2?.035:0),hf-(n?.035:0),D)
  if(n)c.pa('solid',0x77756e,s,y0,w,y1-y0,D-.03)
  b.face('solid',[c.Q(s,y0,0),c.Q(s+w,y0,0),c.Q(s+w,y0,D),c.Q(s,y0,D)],0x8a887f)
  b.face('solid',[c.Q(s,y1,D),c.Q(s+w,y1,D),c.Q(s+w,y1,-1.2),c.Q(s,y1,-1.2)],0x9a988f)
 }
 b.face('solid',[c.Q(0,y0,0),c.Q(0,y0,D),c.Q(0,y1,D),c.Q(0,y1,0)],teja)
 b.face('solid',[c.Q(L,y0,D),c.Q(L,y0,0),c.Q(L,y1,0),c.Q(L,y1,D)],teja)
 yield
 const v=D+.05
 if(n)for(const t of [.06,.085,.11,.86,.885,.91,.935])c.vano(L*t-.35,11.4,.7,.7,0x3e4a52,0x8f8d84,v)
 if(n)for(const t of [.21,.265,.32,.68,.73,.78])c.vano(L*t-.7,11,1.4,1.4,0x4a5760,0x8f8d84,v)
 c.pa('solid',0xf2c51c,L*.155,6.3,L*.178,3.7,v+.02);exito(c.lamina(L*.244,7.35),0,0,1.75,{n,d:D+.2})
 // Valla verde del centro comercial, sin la foto de gente que trae la real.
 const vx=L*.402,vw=L*.207,g=c.lamina(vx,5.85)
 c.pa('solid',0x20262a,vx-.25,5.7,vw+.5,7,D+.04);c.pa('solid',0x3f7d4a,vx,5.85,vw,6.7,D+.08)
 if(n){g([[0,0],[4.6,0],[0,4.2]],0x2f6238,D+.1);g([[vw,0],[vw,3.4],[vw-3.6,0]],0x64a45a,D+.1);disco(g,vw-2.4,5.05,2.2,1.5,0xf3f4ef,D+.12)
  salitrePlaza((p,q,d)=>g(p,q===0xf0f1ee?0x4a4f52:q,d),vw-2.55,4.95,.75,{n:1,d:D+.15})}
 playland(c.lamina(L*.735,8),0,0,1.25,{n,d:D+.14});smartFit(c.lamina(L*.835,7.1),0,0,1.9,{n,d:D+.14})
 yield
 for(let i=0;i<8;i++)c.saliente(PAN,0x9b9a93,L*(i+.5)/8-.3,0,.6,y0,1.5,.9)
 if(n)for(let i=0;i<24;i++){const q=c.Q(L*(i+.5)/24,0,8.6);b.rod('solid',0x5d605e,q,[q[0],.75,q[2]],.15,.13,6)}
 for(const [i,f] of k.volumen(naveNorte,12.2,'solid',tono(pardo,.5),0x4d555a).entries())if(f.L>12){panel(f,0,1,f.L,11,n,i+1);f.pa(LAD,ladrillo,0,0,f.L,1,.1)}
 yield
 // Vestíbulo de vidrio con marco pardo inclinado.
 const Hv=11.8
 for(const f of k.volumen(vestibulo,Hv,'solid',0x6e4a33,0x59666c)){
  const e=f.L-.4
  if(f.L<20&&f.v<-.8){
   panel(f,0,0,f.L,Hv,n);b.face('glass',[f.Q(1.4,1,.13),f.Q(e,1,.13),f.Q(e,9.6,.13),f.Q(4.4,9.6,.13)],0x8399a2,[0,0,3,0,3,3,1,3])
   for(let j=1;j<5;j++){const y=1+j*1.72,s=1.4+3*(y-1)/8.6;f.pa('solid',0xd5d8d6,s,y,e-s,.09,.16)}
   f.pa('solid',0xb9bab4,f.L*.62,1,.5,8.6,.17);if(n)f.saliente(LAD,ladrillo,.3,0,f.L-.6,.75,1.5)
  }else if(f.L>20&&f.u<0){panel(f,0,9.6,f.L,Hv-9.6,n);f.cortina(.5,1,f.L-1,8.6,5,2.6,0x8399a2,.12,0xd5d8d6);f.pa(LAD,ladrillo,0,0,f.L,1,.1)}
 }
 yield
 // Cubo de piedra clara con el nombre, volado sobre la puerta oriental.
 const Hc=17.2,rc=horario(cubo)
 plano(rc,Hc,0xb0aea6);plano(rc,4.8,0x77756e,'solid',true)
 for(let i=0;i<4;i++){const f=cara(rc[i],rc[(i+1)%4]);piedra(f,0,4.8,f.L,Hc-4.8,n,0xc9c7be);if(f.u>.3&&f.v<-.5)salitrePlaza(f.lamina(f.L*.47,11.4),-.6,0,2.9,{claro:false,n,d:.24})}
 yield
 // Cubiertas: bóveda larga, lucernarios, techo verde, domo ovalado y nave blanca.
 const vb=cara([-4509,5234],[-4427,5292]),R=6.4,arcos=n?8:4,tr=n===2?12:n?6:2,bv=(i,s,e=0)=>{const t=Math.PI*i/arcos;return vb.Q(s,H+.1+e+3.6*Math.sin(t),R*Math.cos(t))}
 for(let i=0;i<arcos;i++){
  const lleno=n&&(i===3||i===4)
  for(let j=0;j<tr;j++){const s=vb.L*j/tr,w=vb.L/tr;b.face(lleno?'solid':'glass',[bv(i,s),bv(i,s+w),bv(i+1,s+w),bv(i+1,s)],lleno?0x23303a:0x5c7076)}
  if(n)for(let j=0;j<=tr;j++)b.rod('solid',0xa9b0b2,bv(i,vb.L*j/tr,.06),bv(i+1,vb.L*j/tr,.06),.06,.06,4)
  b.face('glass',[vb.Q(vb.L,H,0),bv(i,vb.L),bv(i+1,vb.L)],0x4f6067);b.face('glass',[vb.Q(0,H,0),bv(i+1,0),bv(i,0)],0x4f6067)
 }
 yield
 const piramide=(cx,cz,w,l,a,alto,color)=>{
  const u=[Math.cos(a),Math.sin(a)],p=(i,j)=>[cx+u[0]*w*i-u[1]*l*j,cz+u[1]*w*i+u[0]*l*j],q=[p(-1,-1),p(1,-1),p(1,1),p(-1,1)],t=pos([cx,cz],H+alto)
  for(let i=0;i<4;i++){const A=pos(q[i],H+.05),B=pos(q[(i+1)%4],H+.05);b.face('glass',[A,t,B],color);if(n)b.rod('solid',0xb9c0c1,A,t,.07,.07,4)}
 }
 for(const [x,z] of [[-4503.5,5191],[-4477,5190],[-4480,5210]])piramide(x,z,8.5,8.5,.62,5,0x55686f)
 piramide(-4447,5228,20,13.5,.62,6.5,0x527077)
 plano([[-4478.5,5230],[-4473.5,5236.5],[-4446,5264],[-4440,5257.5]],H+.12,0x8fa364)
 const od=n?20:10,o=(i,r,y)=>{const t=i*2*Math.PI/od;return pos([-4393+Math.cos(t)*20*r,5266+Math.sin(t)*15*r],H+y)}
 for(let i=0;i<od;i++){b.face('glass',[o(i,1,.05),o(i,.55,3),o(i+1,.55,3),o(i+1,1,.05)],0x4d686e);b.face('glass',[o(i,.55,3),o(0,0,3.9),o(i+1,.55,3)],0x59747a)}
 k.volumen([[-4400,5305],[-4369,5265.5],[-4347.5,5282],[-4376.5,5320]],H+2.6,'solid',0xdad8d0,0xecebe6,H-.1)
}

// --- Plaza Claro (Avenida 68 con La Esperanza) --------------------------------------------------------
// Pies de las cuatro torres: la cubierta de la aérea, corrida lo que se inclina con la altura.
const torresClaro=[
 {p:[[-4027.4,5190.6],[-3983.4,5199.3],[-3996.4,5260.3],[-4041.3,5252.4]],h:36.5,techo:0xcfc4ae},
 {p:[[-3966.3,5201.9],[-3938.8,5207.3],[-3947.7,5270.3],[-3976.7,5265.3]],h:36.5,techo:0x9b9c99},
 {p:[[-4027.5,5270.3],[-3999.5,5275.4],[-4008.6,5343.3],[-4037.8,5337.4]],h:34,losas:true,techo:0x8f918d},
 {p:[[-3980,5281.5],[-3934.3,5291.2],[-3947,5351.6],[-3991.6,5343.2]],h:36.5,techo:0x8c8e8c}
]
const azul=0x3f7fae
function* plazaClaroEdificio(k,ring){
 const {n,cara,plano}=k,Hp=12.2,r=horario(ring)
 plano(r,Hp,0x5b6a45)
 for(let i=0;i<r.length;i++){
  const f=cara(r[i],r[(i+1)%r.length]),L=f.L
  f.pa('solid',0x31566f,0,-.3,L,Hp+.3);if(L<1.5)continue
  f.cortina(0,0,L,Hp,3,1.7,azul);f.pa('solid',0xc3c8c9,0,Hp-.1,L,.45,.12)
  yield
 }
 // Costado de la Carrera 68A, de norte a sur, y costado de la Avenida 68, de sur a norte.
 const o=cara([-4025.6,5193],[-4052.6,5333.3]),e=cara([-3944.3,5357.6],[-3919.3,5224.8])
 o.pa('solid',0x1d2226,51,0,20,4.3,.14);o.saliente('solid',0xd4d6d3,50.5,4.3,21,.5,2.2)
 o.pa('solid',0xc43a2c,45.5,0,5.2,4.6,.18);o.vano(47,.1,2.2,3,0x30383c,negro,.22)
 for(const s of [54,60,66])o.vano(s,.1,4.6,3.4,0x6f8896,0x20262a,.2)
 for(const [f,s] of [[o,63],[e,86]]){f.pa('solid',0x23333f,s-7.4,5.2,14.6,5.6,.16);plazaClaro(f.lamina(s,7.6),0,0,2.15,{n,d:.3})}
 carulla(o.lamina(82,7.2),0,0,1.9,{n,d:.3});tugo(o.lamina(40,8),0,0,2.1,{n,d:.3})
 palabra(e.lamina(36,7.6),'DECATHLON',{alto:1.7,peso:.21,ancho:.95,sep:.05,sesgo:.1,color:blanco,n,d:.3})
 palabra(e.lamina(9.5,7.6),'STARK',{alto:1.9,peso:.24,ancho:.8,sep:.06,color:0xe58a2b,n,d:.3})
 e.saliente('solid',0xd9dcdb,74,0,2.4,15.5,1.4);e.pa('solid',0x1d2226,77,0,18,4.2,.14);e.saliente('solid',blanco,76.4,4.2,19,.55,2)
 yield
 for(const [i,t] of torresClaro.entries()){
  const q=horario(t.p),c=centro(q)
  plano(q,t.h,t.techo)
  k.volumen(q.map(p=>[c[0]+(p[0]-c[0])*.55,c[1]+(p[1]-c[1])*.6]),t.h+3.2,PAN,0xb9bab6,0xa7a8a4,t.h-.1)
  for(let j=0;j<4;j++){
   const f=cara(q[j],q[(j+1)%4]),L=f.L
   if(!t.losas){f.pa('solid',0x31566f,0,Hp,L,t.h-Hp);f.cortina(0,Hp,L,t.h-Hp,7,1.7,azul);f.pa('glass',0x9ccbe2,0,t.h,L,1.3,.05);if(n)f.pa('solid',0xdfe5e6,0,t.h+1.25,L,.08,.07)}
   else{
    // Bloque blanco: losa corrida en cada piso, antepecho de vidrio y ventanales de ritmo irregular.
    f.pa('solid',0xc9ccc9,0,Hp,L,t.h-Hp)
    const pisos=7,p=(t.h-Hp)/pisos,v=Math.max(2,Math.round(L/(n===2?3.2:6.5))),w=L/v
    for(let m=0;m<=pisos;m++){
     const Y=Hp+m*p;f.saliente('solid',0xf1f1ed,-1.3,Y-.18,L+2.6,.36,1.3)
     if(m===pisos)break
     if(n)f.pa('glass',0xb8c9cc,-1.25,Y+.18,L+2.5,.95,1.22)
     for(let x=0;x<v;x++){const lleno=(x*5+m*3)%4===0;f.pa(lleno?'solid':'glass',lleno?0xe6e7e3:0x6d7d83,x*w+.12,Y+.3,w-.24,p-.75,.06)}
    }
   }
   // Aviso de la compañía arriba, en la esquina norte que mira a la Avenida 68.
   if(i===3&&f.v<-.8)claro(f.lamina(L-8,t.h-3.6),0,0,2.4,{n,d:.26,sombra:0x5e1216})
   yield
  }
 }
}

// --- Parroquia La Medalla Milagrosa (Carrera 68B # 24-30) ---------------------------------------------
const nave=[[-4309,5312.9],[-4268.3,5318.3],[-4263.6,5335.6],[-4311.2,5329.4]]
const olivo=0xaaa48e
function* iglesia(k){
 const {n,b,cara,pos}=k,[NO,NE,SE,SO]=nave,muro=4.3
 const mix=(a,c,t)=>[a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t],alto=t=>6.1+7.6*Math.pow(Math.max(0,1-t),2.1),k2=n===2?14:n?8:4
 for(const [f,T] of [[cara(NE,NO),t=>1-t],[cara(SO,SE),t=>t]]){
  const L=f.L,w=L/k2,sur=f.u>0
  f.pa(PAN,olivo,0,-.3,L,muro+.3)
  for(let i=0;i<k2;i++){
   const s=L*i/k2,a=alto(T(i/k2)),c=alto(T((i+1)/k2))
   b.face('glass',[f.Q(s,muro,-.25),f.Q(s+w,muro,-.25),f.Q(s+w,c-.1,-.25),f.Q(s,a-.1,-.25)],0x3c474c,[0,0,1,0,1,1,0,1])
   if(n){f.pa('solid',0x23282a,s,muro,.09,a-muro-.1,-.2);for(const y of [6.4,8.4,10.4])if(Math.min(a,c)>y+.3)f.pa('solid',0x23282a,s,y,w,.07,-.2)}
  }
  f.saliente(PAN,0x8f8a78,0,muro-.05,L,.22,.2,-.3)
  if(n){for(let i=0;i<4;i++)f.vano((sur?14:L-18)+i*1.5,2.1,.55,1.5,0x3c474c);f.pa('solid',0xb9663f,sur?L*.62:L*.24,1.6,6.5,1.1,.06)}
  yield
 }
 {const f=cara(SE,NE);f.pa(PAN,olivo,0,-.3,f.L,6.4)}
 // Atrio: vidrio al fondo, paño terracota con el nombre, cilindro amarillo y aletas de concreto.
 const f=cara(NO,SO),L=f.L,H=alto(0)
 f.pa('glass',0x39444a,0,0,L,H,-.2)
 if(n){for(let s=1.6;s<L;s+=1.7)f.pa('solid',0x23282a,s,0,.08,H,-.15);for(let y=2;y<13;y+=1.9)f.pa('solid',0x23282a,0,y,L,.08,-.14)}
 f.saliente(PAN,olivo,-.4,-.1,1.6,6.3,1.8,-.4);f.saliente(PAN,olivo,1.1,-.1,5.9,5.9,.75,-.3);f.saliente('solid',0xbf6b43,1.3,-.05,5.5,4.9,.95,.7)
 const g=f.lamina(4.05,0)
 palabra(g,'PARROQUIA',{y:3.95,alto:.24,peso:.16,color:0x2b2320,n,d:.99});palabra(g,'LA MEDALLA MILAGROSA',{y:3.4,alto:.3,peso:.18,ancho:.86,color:0x2b2320,n,d:.99})
 f.vano(1.9,.05,2,2.5,0x9aa5a7,0xdadad4,1.02)
 const q=f.Q(8.7,0,.7),t=f.Q(8.7,8.4,.7),m=n?16:8,borde=i=>{const a=i*2*Math.PI/m;return [t[0]+1.25*Math.cos(a),t[1],t[2]+1.25*Math.sin(a)]}
 b.rod('solid',0xf1b91c,[q[0],-.2,q[2]],t,1.25,1.25,m);for(let i=0;i<m;i++)b.face('solid',[t,borde(i+1),borde(i)],0xf4c637)
 f.saliente(PAN,olivo,10.3,-.1,2.6,H-.3,.6,-.3);f.pa('solid',0x24282a,11,0,1.3,2.4,.64)
 f.saliente(PAN,olivo,L-3.6,-.1,3.8,6.1,1.5,-.3)
 yield
 // Cubierta alabeada: sube hacia la 68B, donde vuela sobre el atrio.
 const seg=n===2?14:n?8:4,t0=-.13,t1=1.03
 const pt=(i,lado,y)=>{const t=t0+(t1-t0)*i/seg,N=mix(NO,NE,t),S=mix(SO,SE,t),d=[(S[0]-N[0])/12,(S[1]-N[1])/12];return pos(lado?[S[0]+d[0],S[1]+d[1]]:[N[0]-d[0],N[1]-d[1]],alto(Math.max(-.13,t))+y)}
 for(let i=0;i<seg;i++){
  const j=i+1
  b.face('solid',[pt(i,1,.4),pt(j,1,.4),pt(j,0,.4),pt(i,0,.4)],0x8b8c86);b.face(PAN,[pt(i,0,0),pt(j,0,0),pt(j,1,0),pt(i,1,0)],0xa09d92)
  b.face('solid',[pt(i,1,0),pt(j,1,0),pt(j,1,.4),pt(i,1,.4)],0xbab7aa);b.face('solid',[pt(j,0,0),pt(i,0,0),pt(i,0,.4),pt(j,0,.4)],0xbab7aa)
 }
 b.face('solid',[pt(0,0,0),pt(0,1,0),pt(0,1,.4),pt(0,0,.4)],0xbab7aa);b.face('solid',[pt(seg,1,0),pt(seg,0,0),pt(seg,0,.4),pt(seg,1,.4)],0xbab7aa)
}

// --- Plaza de Maloka ----------------------------------------------------------------------------------
const columna=[-4530.6,5066.2]
const palmas=[[-4544,5071.5],[-4539.2,5074.5],[-4531.8,5077.4],[-4524,5083],[-4516.5,5087.5],[-4509,5092]]
const porticos=[[-4505.5,5099.5],[-4504.8,5094.5],[-4504.1,5089.5],[-4503.4,5084.5]]
const materas=[[[-4523.5,5069.2],[-4512.5,5075.5]],[[-4508.8,5077.5],[-4495.8,5078.2]]]
const bancasMaloka=[[-4541.5,5078.5],[-4534.5,5082.5],[-4527,5087],[-4519.5,5091.5]]
function* malokaPlaza(k){
 const {b,n,palo}=k,R=1.25,[x,z]=columna,m=n===2?18:10
 // Piso de ladrillo entre la plataforma y la avenida.
 const L=64.7,u=.8656,v=.5023,g=(i,j)=>[-4553+u*L*i/16-v*2.9*j,.2,5062+v*L*i/16+u*2.9*j]
 for(let i=0;i<16;i++)for(let j=0;j<4;j++)b.face('paving',[g(i,j+1),g(i+1,j+1),g(i+1,j),g(i,j)],tono(0xa8705a,.95+(i+j)%3*.04),[i*1.2,j*.9+.9,i*1.2+1.2,j*.9+.9,i*1.2+1.2,j*.9,i*1.2,j*.9])
 const p=(i,y)=>{const a=i*2*Math.PI/m;return [x+R*Math.cos(a),y,z+R*Math.sin(a)]}
 b.rod(PAN,0xb3b1a9,[x,-.1,z],[x,3.5,z],R,R,m);for(let i=0;i<m;i++)b.face('solid',[[x,3.5,z],p(i+1,3.5),p(i,3.5)],0xa3a199)
 // El nombre se curva sobre la columna, por los dos lados, y una cinta morada la corona.
 for(const giro of [Math.PI*.62,-Math.PI*.38])maloka((q,c,d)=>{
  let s=0;for(let i=0;i<q.length;i++){const [a,e]=q[i],[f,g]=q[(i+1)%q.length];s+=a*g-f*e}
  if(Math.abs(s)<1e-5)return
  b.face('solid',(s<0?q.slice().reverse():q).map(([w,y])=>{const a=giro-w/R,r=R+d;return [x+r*Math.cos(a),2.75+y,z+r*Math.sin(a)]}),c)
 },0,0,.52,{n,d:.05})
 const cinta=t=>{const a=t*Math.PI*3.4,r=.95-.25*t;return [x+Math.cos(a)*r,3.55+t*1.35,z+Math.sin(a)*r]},pasos=n===2?22:n?12:0
 for(let i=0;i<pasos;i++)b.rod('steel',0x7a2c6b,cinta(i/pasos),cinta((i+1)/pasos),.045,.045,5)
 yield
 for(const [a,c] of materas){
  const L=dist(a,c),u=(c[0]-a[0])/L,v=(c[1]-a[1])/L
  k.volumen([[a[0]-v*1.1,a[1]+u*1.1],[c[0]-v*1.1,c[1]+u*1.1],c,a],1.05,PAN,0xaaa8a0,0x5f6b45)
  if(n)for(let s=.7;s<L;s+=1.15)b.box('solid',s%2>1?0x5d7340:0x6d8449,a[0]+u*s-v*.55,1.28,a[1]+v*s+u*.55,1,.55,.85,Math.atan2(v,u))
 }
 for(const [X,Z] of porticos){for(const s of [-.7,.7])palo([X+s*.86,Z+s*.5],0,s>0?4.4:3.7,.13,0x8a9bab,'steel',8);b.rod('steel',0x8a9bab,[X-.6,3.7,Z-.35],[X+.6,4.4,Z+.35],.05,.05,5)}
 if(n)for(const [X,Z] of bancasMaloka)banca(k,X,Z,.52)
}

// --- Avenida del parque -------------------------------------------------------------------------------
function* avenida({b,n},id){
 const k={b},cinta=0xa7614a
 for(const [i,[x,z,X,Z,libre]] of (franjas[id]??[]).entries()){
  const L=Math.hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,p=(s,d)=>[x+u*s-v*d,.302,z+v*s+u*d],q=(s0,s1,d0,d1)=>[p(s0,d1),p(s1,d1),p(s1,d0),p(s0,d0)]
  const uv=(a)=>a.flatMap(([e,,f])=>[e*.3,f*.3])
  // El pasto llega al sardinel; detrás sigue el andén de losa con sus cintas de ladrillo.
  const pasto=q(0,L,.32,2.5);b.face('grass',pasto,0x99c67c,uv(pasto))
  if(libre&&n){b.face('paving',q(0,L,2.62,2.84),cinta);if(n===2){b.face('paving',q(0,L,4.9,5.12),cinta);if(i%2)b.face('paving',q(0,.22,2.84,4.9),cinta)}}
  if(i%40===39)yield
 }
 if(n)for(const [j,[x,z,a]] of muebles.entries())if(celdaDe(x,z)===id){
  if(j%2)banca(k,x,z,a)
  else for(const s of [-.42,.42]){
   // Canecas dobles de acero con tapa.
   const X=x+Math.cos(a)*s,Z=z+Math.sin(a)*s,m=n===2?10:6,acero=n===2?'steel':'solid'
   b.rod(acero,0x8f9698,[X,.25,Z],[X,.95,Z],.25,.25,m);b.rod(acero,0xa9b0b2,[X,1.12,Z],[X,1.2,Z],.31,.05,m);b.rod(acero,0x6d7476,[X,0,Z],[X,1.14,Z],.03,.03,4)
  }
 }
}

// --- Enlaces con el juego -------------------------------------------------------------------------------
export function arboladoOnce(id,d){
 if(!celdasSalitreB.has(id))return
 d[3]=d[3].filter(([x,z])=>dist([x,z],columna)>2.5)
 for(const a of arboles[id]??[])d[3].push(a.slice())
 for(const [x,z] of palmas)if(celdaDe(x,z)===id)d[3].push([x,z,13,6])
}
// Choque de lo que no trae el catastro: x, z, ancho, fondo y giro.
export const obstaculos=[[-4493,5170.8,30,20,.55],[-4349,5266.3,25,14,2.55],[...columna,2.2,2.2,0],...bancasMaloka.map(p=>[...p,1.8,.55,.52]),...muebles.map(([x,z,a])=>[x,z,1.6,.55,a])]
{
 const L=dist(curvaA,curvaB),u=(curvaB[0]-curvaA[0])/L,v=(curvaB[1]-curvaA[1])/L
 for(let i=0;i<8;i++){const t=(i+.5)/8,d=1.2+comba*4*t*(1-t);obstaculos.push([curvaA[0]+u*L*t-v*d,curvaA[1]+v*L*t+u*d,.6,.6,Math.atan2(v,u)])}
 for(const [a,c] of materas){const l=dist(a,c),e=(c[0]-a[0])/l,f=(c[1]-a[1])/l;obstaculos.push([(a[0]+c[0])/2-f*.55,(a[1]+c[1])/2+e*.55,l,1.1,Math.atan2(f,e)])}
 for(const p of porticos)for(const s of [-.7,.7])obstaculos.push([p[0]+s*.86,p[1]+s*.5,.26,.26,0])
}
export function murosInstitucionales(id,rect){
 if(celdasSalitreB.has(id))for(const o of obstaculos)if(celdaDe(o[0],o[1])===id)rect(...o)
}
const obras=new Map([[comercial,salitrePlazaEdificio],[centroClaro,plazaClaroEdificio],[parroquia,iglesia]])
export function* dibujar(b,t,n,d,altura,T){
 if(!celdasSalitreB.has(t.id))return
 const suelo=taller(b,altura,T,n)
 for(const [id,,,r] of d[1])if(hitos.has(id)){yield* obras.get(id)(taller(b,altura,T,n,altura(...centro(r))),r);yield}
 yield* avenida(suelo,t.id)
 if(celdaDe(...columna)===t.id)yield* malokaPlaza(suelo)
}
void area
