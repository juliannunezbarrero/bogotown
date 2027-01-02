// Campamentos, materiales y maquinaria en los vacíos junto a la Línea 1. Las posiciones las calcula
// source/metro/lotes.py; el piso va en las celdas y los cerramientos en source/predios.
// Referencia: fotos de calle de la Avenida Primero de Mayo, agosto de 2024 y abril de 2025.
import {piezasMetro} from './metroObrasDatos.js'
import {piezasObra} from './calle13Datos.js' // Puente Aranda, Calle 13
import {bloque,barra,grua,formarCaja,metroActivo} from './metro.js'
const {cos,sin,PI,ceil,floor,hypot,atan2}=Math
// Largo, ancho, y si estorba el paso.
const talla={contenedor:[6.06,2.44],bano:[1.15,1.15],carpa:[4.6,3.6],varilla:[8.6,1.1],formaleta:[4,2],dovela:[5.2,2.9],monton:[5.6,4.6],tubos:[4.6,2.6],
 canasta:[7,1.5],estiba:[2.4,1.1],retro:[4,2.6],grua:[4.4,2.3],luz:[1.5,1.2],planta:[2.4,1],escombro:[3.8,3],senal:[.7,.3]}
const sectores=new Map()
function guardar(x,z,o){
 const id=floor((x+128)/256)+'_'+floor((z+243)/256)
 if(!sectores.has(id))sectores.set(id,[])
 sectores.get(id).push(o)
}
for(const [i,[tipo,...r]] of [...piezasMetro,...piezasObra].entries()){
 const metro=i<piezasMetro.length
 if(tipo!=='hilera'){const [x,z,a,k]=r;guardar(x,z,{tipo,x,z,a,k,metro});continue}
 // Cada tramo recto de la hilera se reparte en pedazos de una celda.
 for(let i=2;i<r.length;i+=2){
  const [x,z,X,Z]=r.slice(i-2,i+2),l=hypot(X-x,Z-z),n=ceil(l/24)
  for(let j=0;j<n;j++){
   const t=(j+.5)/n;guardar(x+(X-x)*t,z+(Z-z)*t,{tipo,x:x+(X-x)*t,z:z+(Z-z)*t,a:atan2(Z-z,X-x),l:l/n,k:i+j,metro})
  }
 }
}
export const sectoresObrasMetro=[...sectores.keys()]
// Con la Línea 1 en operación quedan solo las obras que no son del metro (calle 13).
// todas: también las del metro aunque la línea ya opere (para ubicar las casetas lejos de la obra).
export const piezasEnSector=(id,todas)=>{const l=sectores.get(id)??[];return metroActivo()&&!todas?l.filter(o=>!o.metro):l}
export function obstaculosObrasMetro(id,poligono,todas=false){
 for(const {tipo,x,z,a,l} of piezasEnSector(id,todas)){
  if(tipo==='hilera'){if(l>.5)poligono(formarCaja(x,z,l,.46,a))}
  // Bajo la carpa se pasa: estorban los parales y la mesa. El montón es redondo, no una caja.
  else if(tipo==='carpa'){const c=cos(a),s=sin(a);for(const [u,v] of [[-2.2,-1.7],[2.2,-1.7],[2.2,1.7],[-2.2,1.7]])poligono(formarCaja(x+c*u-s*v,z+s*u+c*v,.16,.16,a));poligono(formarCaja(x,z,2.2,.8,a))}
  else if(tipo==='monton'){const [L,W]=talla.monton,c=cos(a),s=sin(a);poligono(Array.from({length:8},(_,i)=>{const t=i*PI/4,u=cos(t)*L*.43,v=sin(t)*W*.43;return [x+c*u-s*v,z+s*u+c*v]}))}
  else poligono(formarCaja(x,z,...talla[tipo],a))
 }
}
const oxido='#7d4f3c',acero='#4b5357',madera='#a5845b',concreto='#aaa69c',naranja='#df5a26',blanco='#e4e0d4',amarillo='#e0a526',azul='#2f62a3',negro='#26282a'
const pinturas=['#2c5f9e','#e3e2dc','#3f7d5c','#c9c7bf','#b8502f','#2c5f9e'],tierras=['#8b6a49','#9a7a55','#a79a84','#7f6146','#b3a68e','#8f7350']
function maletin(P,k,n){
 // Barrera plástica de agua: base ancha, cuerpo angosto y la franja reflectiva.
 const c=k%4===3?blanco:naranja
 P.caja(c,0,0,0,1.86,.46,.3);P.caja(c,0,0,.3,1.8,.27,.62)
 if(n===2)P.caja(k%4===3?naranja:blanco,0,0,.55,1.4,.29,.13)
}
// Montón de tierra, arena o grava: dos anillos irregulares y una punta corrida.
function monton(P,color,L,W,H,k){
 const m=9,anillo=(r,h,f)=>Array.from({length:m},(_,i)=>{
  const t=2*PI*i/m,q=r*(1+.16*sin(3.1*i+k*1.7+f));return P.punto(cos(t)*q*L/2,sin(t)*q*W/2,h*(1+.13*cos(2.3*i+k)))
 })
 const a=anillo(1,-.12,0),b=anillo(.58,H*.62,1),p=P.punto(.07*L*cos(k),.07*W*sin(k),H)
 for(let i=0,j=m-1;i<m;j=i++){P.cara(color,[a[j],b[j],b[i],a[i]]);P.cara(color,[b[j],p,b[i]])}
}
const dibujo={
 contenedor(P,k,n){
  const c=pinturas[k]
  P.caja('#6d6a64',0,0,0,5.6,2.1,.14);P.caja(c,0,0,.14,6.06,2.44,2.5);if(n<2)return
  P.caja('#8f9290',0,0,2.64,6.12,2.5,.06)
  for(const s of [-1,1]){
   for(let u=-2.7;u<2.8;u+=.9)if(k%2||u<-1.4||u>1.5)P.caja(acero,u,s*1.225,.3,.05,.03,2.2)
   if(k%2===0){P.caja('#a7b7bd',.1,s*1.226,1.25,1.5,.04,.85);P.caja(blanco,.1,s*1.235,1.2,1.62,.03,.06)}
  }
  P.caja('#d8d5cb',-2.35,-1.235,.2,.86,.05,2.05);P.caja(acero,-2.05,-1.27,1.15,.05,.04,.16)
 },
 bano(P,k,n){
  const c=k%3?azul:'#d8b13a'
  P.caja(c,0,0,.05,1.1,1.1,2.1);P.caja('#e8e8e4',0,0,2.15,1.16,1.16,.16)
  if(n===2){P.caja('#dfe3e4',0,-.56,.2,.72,.03,1.82);P.caja(negro,.26,-.585,1.1,.06,.03,.12);P.caja(negro,.38,.38,2.3,.09,.09,.42)}
 },
 carpa(P,k,n){
  const c=k%2?azul:'#2c6f9d',e=[[-2.2,-1.7],[2.2,-1.7],[2.2,1.7],[-2.2,1.7]],p=P.punto(0,0,3.35)
  for(const [u,v] of e)P.caja(acero,u,v,0,.07,.07,2.25)
  for(let i=0,j=3;i<4;j=i++){
   const A=P.punto(...e[j],2.25),B=P.punto(...e[i],2.25)
   P.cara(c,[A,p,B]);if(n===2)P.cara(c,[P.punto(...e[j],2.02),A,B,P.punto(...e[i],2.02)])
  }
  if(n===2){P.caja(madera,0,0,.72,2.2,.8,.06);for(const u of [-.9,.9])P.caja(madera,u,0,0,.08,.7,.72)}
 },
 varilla(P,k,n){
  for(const u of [-3,0,3])P.caja(madera,u,0,0,.14,1.15,.14)
  for(let i=0;i<(n===2?4:1);i++)P.caja(i%2?oxido:'#8a5a44',.12*(i%3),n===2?-.39+.26*i:0,.14,8.4-.35*(i%2),n===2?.21:.95,n===2?.2+.05*((i+k)%3):.24)
  if(n===2)for(const u of [-3.4,3.2])P.caja(acero,u,0,.13,.04,1.02,.3)
 },
 formaleta(P,k,n){
  for(let i=0;i<4;i++)P.caja(i%2?'#2b5fa6':'#3b74bd',.06*i,.04*(i%2),.12+.2*i,3.9,1.9,.15)
  if(n===2)for(let u=-1.6;u<1.8;u+=.8)P.caja('#1f4478',u,0,.92,.08,1.9,.09)
  for(const u of [-1.3,1.3])P.caja(madera,u,0,0,.14,1.8,.12)
 },
 dovela(P,k,n){
  // Pedazo del tablero en U del viaducto, sobre tacos.
  for(const u of [-1.6,1.6])P.caja(madera,u,0,0,.3,1.9,.3)
  P.caja(concreto,0,0,.3,5,1.7,.26)
  for(const s of [-1,1]){
   P.cara(concreto,[P.punto(-2.5,s*.85,.3),P.punto(2.5,s*.85,.3),P.punto(2.5,s*1.4,1.75),P.punto(-2.5,s*1.4,1.75)])
   P.cara('#b6b2a8',[P.punto(-2.5,s*.7,.56),P.punto(2.5,s*.7,.56),P.punto(2.5,s*1.15,1.75),P.punto(-2.5,s*1.15,1.75)])
   P.cara('#c0bcb2',[P.punto(-2.5,s*1.15,1.75),P.punto(2.5,s*1.15,1.75),P.punto(2.5,s*1.4,1.75),P.punto(-2.5,s*1.4,1.75)])
   for(const u of [-2.5,2.5])P.cara('#9d998f',[P.punto(u,s*.85,.3),P.punto(u,s*.7,.56),P.punto(u,s*1.15,1.75),P.punto(u,s*1.4,1.75)])
  }
 },
 monton(P,k){monton(P,tierras[k],5.5,4.5,1.15+.22*(k%4),k)},
 escombro(P,k,n){
  monton(P,'#8d8478',3.7,2.9,.72,k)
  if(n===2)for(let i=0;i<7;i++){const t=i*2.4+k;P.caja(i%3?'#a39b8e':'#9c5b43',cos(t)*(.5+.17*i),sin(t)*(.35+.14*i),.62-.085*i,.55-.04*i,.34,.2)}
 },
 tubos(P,k,n){
  // Tubería de concreto arrumada, dos abajo y una encima.
  const m=n===2?10:6
  for(const [v,h] of [[-.62,.6],[.62,.6],[0,1.66]]){
   const aro=(u,r)=>Array.from({length:m},(_,i)=>P.punto(u,v+cos(2*PI*i/m)*r,h+sin(2*PI*i/m)*r)),a=aro(-2.2,.6),b=aro(2.2,.6)
   for(let i=0,j=m-1;i<m;j=i++)P.cara(concreto,[a[j],b[j],b[i],a[i]])
   if(n===2)for(const [e,q] of [[a,aro(-2.2,.46)],[b,aro(2.2,.46)]])for(let i=0,j=m-1;i<m;j=i++){P.cara('#beb9ae',[e[j],q[j],q[i],e[i]]);P.cara(negro,[q[j],q[i],P.punto(e===a?-2.15:2.15,v,h)])}
  }
 },
 canasta(P,k,n){
  // Armadura de una pila, acostada.
  const m=n===2?8:4,p=(u,i)=>P.punto(u,cos(2*PI*i/m)*.68,.8+sin(2*PI*i/m)*.68)
  for(const u of [-2.4,2.4])P.caja(madera,u,0,0,.16,1.3,.13)
  for(let i=0;i<m;i++)P.barra(oxido,p(-3.4,i),p(3.4,i),.022)
  for(let u=-3.2;u<3.4;u+=n===2?.8:2.1)for(let i=0;i<m;i++)P.barra('#8f5e47',p(u,i),p(u,(i+1)%m),.018)
 },
 estiba(P,k,n){
  for(const u of [-.62,.62]){
   P.caja(madera,u,0,0,1.1,1,.13)
   for(let i=0;i<(n===2?2+(k+(u>0))%3:1);i++)P.caja(k%2?'#b9ada0':'#8f9aa0',u+.04*(i%2),.03*(i%2),.13+.21*i,1,.9,.19)
  }
 },
 retro(P,k,n){
  for(const s of [-1,1])P.caja(negro,0,s*.95,0,3.6,.5,.72)
  P.caja(amarillo,-.35,0,.72,2.9,2.2,.95);P.caja('#51636a',.55,-.55,1.67,1.35,1,1.2);P.caja(amarillo,.55,-.55,2.87,1.45,1.1,.1)
  const a=P.punto(1,.45,1.4),b=P.punto(2.9,.45,4),c=P.punto(4.2,.45,2.7)
  P.barra(amarillo,a,b,.19);P.barra(amarillo,b,c,.16);if(n===2)P.barra(acero,P.punto(1.1,.45,1.2),P.punto(2.2,.45,3.05),.06)
  P.caja(acero,4.15,.45,1.75,.95,1.15,.8)
 },
 luz(P,k,n){
  P.caja(amarillo,0,0,.3,1.3,.9,.75);P.caja(acero,0,0,.12,1.5,.1,.14);P.caja(acero,0,0,1.05,.09,.09,5.2)
  for(const s of [-1,1])P.caja(blanco,.06,s*.36,6.2,.12,.6,.34)
  if(n===2)for(const s of [-1,1])P.caja(negro,0,s*.5,0,.5,.13,.5)
 },
 planta(P,k,n){P.caja(k%2?'#c9c4b8':'#3d7a55',0,0,.16,2.3,.95,1.2);P.caja(acero,0,0,0,2.4,.7,.16);if(n===2){P.caja(negro,.6,-.485,.5,.8,.02,.55);P.caja(negro,-.8,0,1.36,.1,.1,.4)}},
 senal(P,k){
  // Rombo naranja de obra con la flecha dibujada: desvío.
  const q=(u,h,d=0)=>P.punto(u,d,1.75+h)
  P.caja(acero,0,.04,0,.06,.05,2.2);P.caja(concreto,0,0,0,.6,.3,.14)
  P.cara(naranja,[q(-.52,0),q(0,-.52),q(.52,0),q(0,.52)]);const s=k%2?1:-1,f=-.012
  P.cara(negro,[q(-s*.24,-.05,f),q(s*.05,-.05,f),q(s*.05,.05,f),q(-s*.24,.05,f)]);P.cara(negro,[q(s*.03,-.16,f),q(s*.27,0,f),q(s*.03,.16,f)])
 }
}
export function* dibujarObrasMetro(b,id,n,altura){
 const lista=piezasEnSector(id)
 if(!n||!lista.length)return
 let cuenta=0
 for(const {tipo,x,z,a,k,l} of lista){
  if(n<2&&(tipo==='estiba'||tipo==='senal'||tipo==='planta'||tipo==='canasta'||tipo==='varilla'))continue
  const c=cos(a),s=sin(a),base=altura(x,z)+.15
  const pintar=(m,cara)=>b.face('solid',cara.map(([X,Y,Z])=>[X,Y-altura(X,Z),Z]),m)
  const local={face:(m,p,color,uv)=>b.face(m,p.map(([X,Y,Z])=>[X,Y-altura(X,Z),Z]),color,uv)}
  if(tipo==='grua'){grua(local,x,z,a,altura,n);continue}
  const eje=(du,db)=>{const X=x+c*du,Z=z+s*du,y=db??base
   const punto=(u,v,h)=>[X+c*u-s*v,y+h,Z+s*u+c*v]
   return {punto,cara:pintar,barra:(color,p,q,g)=>barra(local,color,p,q,g),
    caja(color,u,v,h,L,W,H){const [A,,B]=punto(u,v,0);bloque(local,'solid',color,A,y+h+H/2,B,L,H,W,a)}}
  }
  if(tipo==='hilera'){
   const m=Math.max(1,floor(l/2.05))
   // Cada maletín se apoya en su propio punto: la hilera sigue la pendiente.
   for(let i=0;i<m;i++){const u=(i+.5)*l/m-l/2;maletin(eje(u,altura(x+c*u,z+s*u)+.15),k+i,n)}
  }else dibujo[tipo](eje(0),k,n)
  if(++cuenta%6===0)yield
 }
}
