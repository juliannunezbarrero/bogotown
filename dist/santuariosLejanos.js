// Santuarios de los cerros en la malla de torresLejanas.js: se ven desde toda la ciudad y el modelo de cerca los releva
// cuando su celda se arma (la celda agrega el id a d.ids; cerros.js apaga entonces la silueta).
// Para agregar otro: {id, x, z, y, realce, dibujar(k,suelo)}. Monserrate va siempre de primero.
//   id       número que el módulo de cerca agrega a los ids de su celda; que no choque con un predio
//   x,z,y    pie del edificio; desde ahí crece con la distancia
//   realce   cuánto crece de más con la distancia (1 si falta): una estatua es mucho más angosta que un templo
//   dibujar  k(puntos [x,y,z] en orden, color, normal, baño por punto), y suelo(x,z), la malla lejana de 48 m.
//            Un baño de -1 marca lo que de lejos se oscurece como monte: zócalos. Con monte() se le pone
//            detrás una loma arbolada que sigue a la cámara; con -1.2, un árbol que sólo se ve de cerca.
// Los muros deben bajar por debajo de suelo(): la malla lejana queda a unos metros de la de cerca.
import {basilica,arboleda,aMundo,PISO} from './santuarioMonserrate.js'
import {casas,casaSimple} from './monserrateCasas.js'
import {santuario,EJE} from './santuarioGuadalupe.js'
import {ID_GUADALUPE,PISO as PISO_GUADALUPE,aMundo as enGuadalupe,cipreses,antenas} from './guadalupeDatos.js'
export const ID_MONSERRATE=99625014
// Ordena la cara para que mire hacia su normal (caras de un solo lado).
export function orientar(p,N){
 let x=0,y=0,z=0
 for(let i=1;i<p.length-1;i++){const a=p[0],b=p[i],c=p[i+1],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];x+=u[1]*v[2]-u[2]*v[1];y+=u[2]*v[0]-u[0]*v[2];z+=u[0]*v[1]-u[1]*v[0]}
 const l=Math.hypot(x,y,z)||1,s=x*N[0]+y*N[1]+z*N[2]<0?-1:1
 return {invertir:s<0,normal:[s*x/l,s*y/l,s*z/l]}
}
const [X,Z]=aMundo(13,28)
// Copa de cuatro lados: abajo ancha y arriba en punta, bastante para una mancha de monte.
function copa(k,x,z,y,h,bano=-1.2){
 const r=h*.2,aro=(f,t)=>Array.from({length:4},(_,i)=>[x+r*f*Math.cos(i*1.5708+h),y+h*t,z+r*f*Math.sin(i*1.5708+h)]),a=aro(1,.12),b=aro(.86,.62),p=[x,y+h,z],c=h%2?'#2b3a1f':'#23331c'
 for(let i=0;i<4;i++){const j=(i+1)%4,t=(i+.5)*1.5708+h,N=[Math.cos(t),.25,Math.sin(t)];k([a[i],a[j],b[j],b[i]],c,N,[bano,bano,bano,bano]);k([b[i],b[j],p],c,[N[0],.8,N[2]],[bano,bano,bano])}
}
// Fondo de monte: una loma de copas con baño -2, que torresLejanas.js pone siempre detrás del templo. ancho es la mitad
// de la base y alto se mide desde el piso del edificio, en metros; los lados caen como la ladera.
export function monte(k,x,z,y,ancho,alto){
 const n=28,q=Array.from({length:n+1},(_,i)=>{const s=i/n*2-1;return [x+s*ancho,y+alto-(alto+150)*Math.abs(s)**2.3+(i%2?1.5:-1)*(.6+.4*Math.sin(i*2.7+1)),z]}),b=[-2,-2,-2,-2]
 for(let i=0;i<n;i++){const p=[[q[i][0],y-190,z],[q[i+1][0],y-190,z],q[i+1],q[i]],c=i%3?'#23331c':'#2b3a1f';k(p,c,[0,1,0],b);k(p.toReversed(),c,[0,1,0],b)}
}
export const santuarios=[{id:ID_MONSERRATE,x:X,z:Z,y:PISO,dibujar(k,suelo){
 // Bajo el atrio y las casas la ladera cae varios metros: el zócalo la sigue hasta la malla lejana.
 const cara=(p,c,N,bano)=>{const o=orientar(p,N);k(o.invertir?p.toReversed():p,c,o.normal,o.invertir?bano.toReversed():bano)}
 const emitir=(p,c,tipo,N,bano)=>cara(p,tipo==='teja'?'#8a4030':c,N,tipo==='piedra'||tipo==='laja'?p.map(()=>-1):tipo==='cal'?bano.map(b=>Math.max(.95,b)):bano)
 const bajo=(x,z)=>suelo(x,z)-3
 for(const _ of basilica(emitir,0,bajo));
 // Sólo las casas pegadas al templo: las demás quedan bajo el filo o no llegan a un píxel.
 for(const c of casas)if(c.junto)casaSimple(emitir,c,bajo)
 for(const [u,v,y,h] of arboleda){const [x,z]=aMundo(u,v);copa(cara,x,z,Math.min(y,suelo(x,z)),h+Math.max(0,y-suelo(x,z)))}
 monte(k,X,Z,PISO,150,34)
}},{id:ID_GUADALUPE,...(([x,z])=>({x,z}))(enGuadalupe(...EJE)),y:PISO_GUADALUPE,realce:1.7,dibujar(k,suelo){
 const cara=(p,c,N,bano)=>{const o=orientar(p,Array.isArray(N[0])?[0,1,2].map(e=>N.reduce((s,v)=>s+v[e],0)):N);k(o.invertir?p.toReversed():p,c,o.normal,o.invertir?bano.toReversed():bano)}
 // De lejos la piedra se oscurece como monte y quedan la portada y la Virgen; la teja, más apagada. De noche, todo lo
 // blanco va con el baño entero: a esa distancia el modelado de los reflectores sólo le quitaría luz.
 // Se recorta contra el cielo, como en la realidad: contra una nube blanca se ve menos, y así se queda.
 for(const _ of santuario((p,c,tipo,N,bano)=>cara(p,tipo==='teja'?'#8a4030':c,N,tipo==='piedra'||tipo==='laja'?p.map(()=>-1):tipo==='cal'?bano.map(b=>Math.max(.95,b)):bano),0,(x,z)=>suelo(x,z)-3));
 // Los cipreses de verdad, al sur de la nave, sí se quedan: son la única masa oscura junto a la estatua.
 for(const [x,z,h] of cipreses)if(z>8480)copa(cara,x,z,suelo(x,z)-1,h+Math.max(0,PISO_GUADALUPE-3-suelo(x,z)),-1)
 // Las antenas se ven desde el centro, a la derecha de la estatua. Bajan de más: al crecer con la distancia quedarían en el aire.
 for(const [x,z,alto,w,tirantes] of antenas){const y=suelo(x,z)-2,a=tirantes?.55:w*.36,b=tirantes?.45:.5;for(let i=0;i<4;i++){const P=(r,i,h)=>[x+r*[-1,1,1,-1][i%4],y+h,z+r*[-1,-1,1,1][i%4]];cara([P(a,i,-28),P(a,i+1,-28),P(b,i+1,alto+2),P(b,i,alto+2)],tirantes?'#9a6a62':'#84776d',[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]][i],[0,0,0,0])}}
}}]
