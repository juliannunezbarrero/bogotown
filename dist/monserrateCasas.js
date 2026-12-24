// Casas de la cumbre de Monserrate: convento, tiendas, restaurantes y puestos. Las usan el modelo de cerca y la silueta.
// Plantas: © colaboradores de OpenStreetMap (ODbL), reducidas a cuadriláteros. Cada una: q, planta en metros del juego;
// y, cota del piso; alto, del piso al alero; sube, del alero a la cumbrera; teja, color de la cubierta;
// junto, pegada al templo: también va en la silueta lejana.
import {aMundo,COLOR} from './santuarioMonserrate.js'
const {hypot,min,max,floor}=Math
const L=q=>q.map(p=>aMundo(...p)),cal=COLOR.cal,teja=COLOR.teja,zinc='#9fa29d'
export const casas=[
 // Convento y casa cural, contra el costado nororiental del templo.
 {n:'convento',junto:true,celda:'13_28',q:L([[31.9,51.9],[37.5,42],[51.3,69.2],[42.3,73.7]]),y:625.3,alto:6,sube:2.2,teja,pisos:2},
 {n:'convento bajo',junto:true,celda:'13_28',q:L([[26.3,41.9],[37.5,42],[31.9,51.9],[26.3,51.9]]),y:624.4,alto:5.6,sube:1.2,teja,pisos:2},
 {n:'casa cural',celda:'13_28',q:L([[33.9,67.6],[42.6,63.2],[46.7,71.5],[38,75.8]]),y:624.2,alto:5.8,sube:2,teja,pisos:2},
 {n:'hospedería',celda:'13_28',q:L([[39,83.2],[48.8,80.9],[54.8,105.5],[43.9,108]]),y:623.8,alto:4.6,sube:1.3,teja:'#8d8f8a',pisos:1,recta:true},
 {n:'almacén del santuario',celda:'13_28',q:L([[46.9,40.5],[58.2,36.1],[66.6,57.2],[55.2,61.7]]),y:626,alto:3.9,sube:2,teja,pisos:1,tienda:true},
 {n:'terraza baja',celda:'13_28',q:L([[55,22.5],[58.4,12.1],[72.8,17.8],[67,29]]),y:617.2,alto:3.4,sube:1.9,teja:'#9d4a37',pisos:1},
 {n:'terraza alta',celda:'13_28',q:L([[67,29],[72.8,17.8],[83.8,31.9],[75.8,38.6]]),y:617.2,alto:3.4,sube:1.9,teja:'#9d4a37',pisos:1},
 {n:'Cruz Roja y policía',celda:'13_28',q:L([[64,58.2],[70.3,55.8],[75.4,69.4],[69.1,71.7]]),y:627.4,alto:3,sube:1.2,teja,pisos:1},
 {n:'Casa de las Monjas',celda:'13_28',q:[[3350.3,7072.7],[3357.5,7087.8],[3347.1,7092.9],[3339.8,7077.8]],y:626.1,alto:3.4,sube:2,teja:'#9d4a37',pisos:1},
 // Restaurante Santa Clara: dos crujías en escuadra.
 {n:'Santa Clara',celda:'13_29',q:[[3434.4,7340.1],[3449.8,7351.8],[3444.1,7359.2],[3428.6,7347.4]],y:592.3,alto:4.2,sube:2.3,teja:'#a35e43',pisos:1,zocalo:'#3d5f86'},
 {n:'Santa Clara, ala',celda:'13_29',q:[[3428.6,7345],[3436,7352.6],[3430.7,7359.4],[3422.5,7353]],y:589.4,alto:4,sube:2,teja:'#a35e43',pisos:1,zocalo:'#3d5f86'},
 // Casa San Isidro: patio cubierto y galería de madera al occidente.
 {n:'San Isidro',celda:'13_29',q:[[3434.4,7313.3],[3447.7,7304.5],[3459.3,7322],[3445.9,7330.7]],y:600.8,alto:3.6,sube:2.6,teja:'#a35e43',pisos:1,galeria:true},
 {n:'San Isidro, ala',celda:'13_29',q:[[3451.2,7309.8],[3454.7,7307.5],[3468.9,7325],[3459.3,7331.3]],y:600.6,alto:3.3,sube:2,teja:'#a35e43',pisos:1}
]
// Corredor de artesanías y comidas (OSM 360394834 y 707119697): puestos a lado y lado, de sur a norte.
export const corredor=[[3372,7127],[3371.6,7115],[3371,7090],[3373,7076],[3374.5,7069.5],[3378,7061],[3383.5,7057.5],[3395,7048],[3408,7034],[3414.6,7015],[3418,7000],[3420.4,6981],[3427,6940.5]]
export const TECHOS=[zinc,'#b9bcb6','#8f938f',zinc,'#9d3d30','#3d6f9e',zinc,'#58b3b0','#a8aba5','#c06a48']
// Cuadrilátero en sentido fijo y sus cuatro frentes con la normal hacia afuera.
export function frentes(q){
 const c=[0,1].map(i=>q.reduce((s,p)=>s+p[i]/4,0))
 return q.map((a,i)=>{
  const b=q[(i+1)%4],l=hypot(b[0]-a[0],b[1]-a[1]);let nx=(b[1]-a[1])/l,nz=(a[0]-b[0])/l
  if(nx*((a[0]+b[0])/2-c[0])+nz*((a[1]+b[1])/2-c[1])<0){nx=-nx;nz=-nz}
  return {a,b,l,nx,nz,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}
 })
}
// Cubierta de cuatro aguas, o de dos si es recta; devuelve la cumbrera.
export function cubierta(k,q,y,sube,color,recta,n=1,vuelo=.55){
 const f=frentes(q),largo=f[0].l+f[2].l>=f[1].l+f[3].l?0:1
 // Se gira para que 0 y 2 sean los frentes largos.
 const p=[0,1,2,3].map(i=>q[(i+largo)%4]),g=frentes(p),c=[0,1].map(i=>p.reduce((s,v)=>s+v[i]/4,0))
 const e=p.map(([x,z])=>{const l=hypot(x-c[0],z-c[1]);return [x+(x-c[0])/l*vuelo*1.4,z+(z-c[1])/l*vuelo*1.4]})
 const medio=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],m1=medio(e[1],e[2]),m0=medio(e[3],e[0]),L_=hypot(m1[0]-m0[0],m1[1]-m0[1]),t=recta?0:min(.42,(g[1].l+g[3].l)*.25/L_)
 const r0=[m0[0]+(m1[0]-m0[0])*t,m0[1]+(m1[1]-m0[1])*t],r1=[m1[0]+(m0[0]-m1[0])*t,m1[1]+(m0[1]-m1[1])*t],E=i=>[e[i][0],y-.12,e[i][1]],R=r=>[r[0],y+sube,r[1]],s=[.15,.15,.15,.15]
 k([E(0),E(1),R(r1),R(r0)],color,'teja',[g[0].nx,1.5,g[0].nz],s);k([E(2),E(3),R(r0),R(r1)],color,'teja',[g[2].nx,1.5,g[2].nz],s)
 const punta=recta?[cal,'cal',0]:[color,'teja',1.5]
 k([E(1),E(2),R(r1)],punta[0],punta[1],[g[1].nx,punta[2],g[1].nz],s);k([E(3),E(0),R(r0)],punta[0],punta[1],[g[3].nx,punta[2],g[3].nz],s)
 if(!n)return
 for(let i=0;i<4;i++){const a=E(i),b=E((i+1)%4);k([[a[0],a[1]-.16,a[2]],[b[0],b[1]-.16,b[2]],b,a],COLOR.rojo,'solid',[g[i].nx,0,g[i].nz],s)}
 k([0,1,2,3].map(i=>{const a=E(i);return [a[0],a[1]-.16,a[2]]}),'#d9cdb8','solid',[0,-1,0],s)
}
// Muros con zócalo de piedra hasta el terreno y cubierta. Los vanos van partidos en el muro: nada se superpone.
export function casaSimple(k,c,suelo,n=0){
 for(const f of frentes(c.q)){
  const P=(s,y,d=0)=>[f.a[0]+f.dx*s+f.nx*d,y,f.a[1]+f.dz*s+f.nz*d],N=[f.nx,0,f.nz]
  const cara=(s,t,a,b,co,m,d=0,l=.2)=>{if(t-s>.02&&b-a>.02)k([P(s,a,d),P(t,a,d),P(t,b,d),P(s,b,d)],co,m,N,[l,l,l,l])}
  const pie=min(suelo(...f.a),suelo(...f.b),suelo((f.a[0]+f.b[0])/2,(f.a[1]+f.b[1])/2))-.6
  if(pie<c.y)cara(0,f.l,pie,c.y,COLOR.zocalo,'piedra')
  // De lejos no se distinguen las ventanas de las casas.
  if(!n){cara(0,f.l,c.y,c.y+c.alto,cal,'cal');continue}
  // Un vano cada 3,2 m; en las tiendas, puertas anchas.
  const paso=c.tienda?4:3.2,m=max(1,floor((f.l-.8)/paso)),w=c.tienda?2.6:1.15,x=i=>f.l*(i+.5)/m-w/2
  for(let p=0;p<c.pisos;p++){
   const y0=c.y+p*c.alto/c.pisos,y1=c.y+(p+1)*c.alto/c.pisos,h0=y0+(c.tienda?.05:.95),h1=min(y1-.35,y0+2.35)
   if(f.l<3){cara(0,f.l,y0,y1,cal,'cal');continue}
   cara(0,f.l,y0,h0,cal,'cal');cara(0,f.l,h1,y1,cal,'cal');let s=0
   for(let i=0;i<m;i++){
    cara(s,x(i),h0,h1,cal,'cal');s=x(i)+w
    cara(x(i),s,h0,h1,c.tienda?'#4a2f22':'#3a2c28','solid')
    if(n>1&&!c.tienda){const e=.09;cara(x(i)-e,s+e,h1,h1+e,COLOR.rojo,'solid',.04);cara(x(i)-e,s+e,h0-e,h0,COLOR.rojo,'solid',.06);cara(x(i)-e,x(i),h0,h1,COLOR.rojo,'solid',.04);cara(s,s+e,h0,h1,COLOR.rojo,'solid',.04);cara(x(i)+w/2-.03,x(i)+w/2+.03,h0,h1,COLOR.rojo,'solid',.03)}
   }
   cara(s,f.l,h0,h1,cal,'cal')
  }
  if(n>1&&c.zocalo)cara(0,f.l,c.y,c.y+.7,c.zocalo,'solid',.03)
 }
 cubierta(k,c.q,c.y+c.alto,c.sube,c.teja,c.recta,n)
}
