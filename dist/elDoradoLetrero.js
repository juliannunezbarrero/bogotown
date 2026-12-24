// Letreros de El Dorado en volumen. En la T1, el logo sobre el pórtico de la puerta
// 9 de Salidas; en la T2, las letras históricas del Puente Aéreo. Trazados a mano
// sobre el logo público y fotos de la fachada; medidas aproximadas.
import {F2} from './elDoradoPlano.js'
const {PI,sin,cos,hypot,atan2,max,min}=Math

// Dibujo del logo, con y hacia abajo. La D va de 14 a 210 y el resto de 56 a 154.
export const LOGO={x0:16,x1:1416,y0:14,y1:210,letras:56,pie:154}
const arco=(x,y,rx,ry,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return [x+rx*cos(t),y+ry*sin(t)]})
// Trazo abierto con puntas redondas.
function trazo(p,g=10.5){
 const n=p.length,dir=i=>{const a=p[max(0,i-1)],b=p[min(n-1,i+1)];return atan2(b[1]-a[1],b[0]-a[0])}
 const lado=s=>p.map((q,i)=>{
  const a=dir(i),u=p[max(0,i-1)],v=p[min(n-1,i+1)]
  // Inglete: conserva el grosor en los quiebres.
  const t=i&&i<n-1?atan2(v[1]-q[1],v[0]-q[0])-atan2(q[1]-u[1],q[0]-u[0]):0,k=g/max(.5,cos(atan2(sin(t),cos(t))/2)),r=i&&i<n-1?atan2(q[1]-u[1],q[0]-u[0])+atan2(sin(t),cos(t))/2:a
  return [q[0]-s*sin(r)*k,q[1]+s*cos(r)*k]
 })
 const punta=(i,a)=>arco(...p[i],g,g,a-PI/2,a+PI/2,6).slice(1,-1)
 return [[...lado(-1),...punta(n-1,dir(n-1)),...lado(1).reverse(),...punta(0,dir(0)+PI)]]
}
// Contorno redondeado con su hueco: o, y la D con r pequeño a la izquierda.
const redondo=(a,b,c,d,ri,rd)=>[...arco(a+ri,b+ri,ri,ri,PI,1.5*PI,ri>20?8:3),...arco(c-rd,b+rd,rd,rd,-PI/2,0,8),...arco(c-rd,d-rd,rd,rd,0,PI/2,8),...arco(a+ri,d-ri,ri,ri,PI/2,PI,ri>20?8:3)]
const anillo=(a,b,ri)=>[redondo(a,56,b,154,ri,48),redondo(a+21,77,b-21,133,ri>20?27:2,27)]
export const logo=[
 // E y L
 trazo([[144.5,66.5],...arco(44,84,17.5,17.5,-PI/2,-PI,4),...arco(44,126,17.5,17.5,PI,PI/2,4),[144.5,143.5]]),
 trazo([[34,105.5],[134,105.5]]),
 trazo([[173.5,66.5],...arco(191,126,17.5,17.5,PI,PI/2,4),[292,143.5]]),
 // D con el avión recortado
 [[...arco(330,34,20,20,PI,1.5*PI,4),...arco(545,112,91,98,-PI/2,PI/2,20),...arco(330,190,20,20,PI/2,PI,4),
  [310,140],[425,129],[393,187],[432,187],[440,182],[497,123],[605,112],[497,102],[440,42],[432,37],[393,37],[425,96],[310,85]]],
 anillo(643,790,48),
 // R
 trazo([[808.5,143.5],[808.5,70],[812,66.5],...arco(908,86,19.5,19.5,-PI/2,PI/2,8),[814,105.5]]),
 trazo([[872,109],[927,143.5]]),
 // A
 trazo([[956,143.5],[1009,73],...arco(1026,83,18,18,-.8*PI,-.2*PI,5),[1043,73],[1096,143.5]]),
 trazo([[982,123.5],[1070,123.5]]),
 anillo(1114,1261,8),anillo(1269,1416,48)
]
// Letras de palo grueso del aviso histórico, en cuadros de 100 de alto.
const O=[[[12,0],[46,0],[58,12],[58,88],[46,100],[12,100],[0,88],[0,12]],[[22,20],[36,20],[36,80],[22,80]]]
const D=[[[0,0],[44,0],[58,14],[58,86],[44,100],[0,100]],[[22,20],[36,20],[36,80],[22,80]]]
const antiguas={
 E:[52,[[[0,0],[52,0],[52,20],[22,20],[22,40],[46,40],[46,59],[22,59],[22,80],[52,80],[52,100],[0,100]]]],
 L:[50,[[[0,0],[22,0],[22,80],[50,80],[50,100],[0,100]]]],
 D:[58,D],O:[58,O],
 R:[60,[[[0,0],[46,0],[58,12],[58,48],[49,57],[60,100],[37,100],[28,61],[22,61],[22,100],[0,100]],[[22,20],[36,20],[36,43],[22,43]]]],
 A:[64,[[[20,0],[44,0],[64,100],[41,100],[38,82],[26,82],[23,100],[0,100]],[[32,28],[36,64],[28,64]]]]
}
export const historico=[]
let ancho=0
for(const l of 'EL DORADO'){
 if(l===' '){ancho+=34;continue}
 const [w,r]=antiguas[l]
 historico.push(r.map(q=>q.map(([x,y])=>[x+ancho,y])));ancho+=w+12
}
export const ANCHO_HISTORICO=ancho-12

// Levanta los contornos: cara al frente y canto. P(x,y,d) lleva del dibujo al mundo.
function* volumen(b,T,formas,P,grueso,color,canto,cara){
 const giro=q=>q.reduce((s,[x,y],i)=>{const [X,Y]=q[(i+1)%q.length];return s+x*Y-X*y},0)
 for(const [borde,...huecos] of formas){
  const v=q=>q.map(p=>new T.Vector2(...p)),todos=[borde,...huecos].flat()
  // Con y hacia abajo, un giro negativo mira al frente.
  for(const t of T.ShapeUtils.triangulateShape(v(borde),huecos.map(v))){
   const q=t.map(i=>todos[i]);if(giro(q)>0)q.reverse()
   const f=q.map(([x,y])=>P(x,y,0));if(cara)cara(f);else b.face('solid',f,color)
  }
  for(const [k,r] of [borde,...huecos].entries()){
   const q=giro(r)>0===!k?r:r.toReversed()
   for(let i=0;i<q.length;i++){
    const a=q[i],c=q[(i+1)%q.length]
    if(hypot(a[0]-c[0],a[1]-c[1])<.01)continue
    b.face('solid',[P(...a,0),P(...c,0),P(...c,-grueso),P(...a,-grueso)],canto)
   }
  }
  yield
 }
}
// Pórtico: centro sobre la fachada sur (v), distancia a ella y luz entre patas.
export const PORTICO={v:79.5,u:3.6,luz:15.1,pata:.9,fondo:1.2}
// texto pinta el nombre en el dintel; cara, el dorado encendido de las letras.
export function* porticoT1(b,e,T,texto,cara){
 const {v,u,luz,pata,fondo}=PORTICO,blanco=0xdfe1df,sombra=0xb4b9ba,y=s=>e.nivel(s,u,F2)
 const bajo=4.65,alto=1.02,W=luz+pata
 e.caja('solid',blanco,v,y(v)+bajo+alto/2,u,W,alto,fondo)
 e.caja('solid',sombra,v,y(v)+bajo-.03,u,W-.1,.06,fondo-.1)
 for(const l of [-1,1]){const s=v+l*luz/2;e.caja('solid',blanco,s,y(s)+bajo/2,u,pata,bajo,fondo)}
 texto(v,y(v)+bajo+.2,u+fondo/2+.02,W*.86,.66)
 yield
 const k=12.7/(LOGO.x1-LOGO.x0),medio=(LOGO.x0+LOGO.x1)/2,piso=bajo+alto+.05,d=u+.3
 // El +s de la fachada queda a la izquierda de quien la mira.
 const P=(x,h,z)=>{const s=v-(x-medio)*k;return e.p(s,e.nivel(s,d+z,F2)+piso+(LOGO.y1-h)*k,d+z)}
 yield* volumen(b,T,logo,P,.2,0xd8a02c,0x8f6a26,cara)
 // Soportes entre el dintel y las letras.
 for(const x of [40,130,180,280,680,752,809,922,962,1090,1130,1220,1310,1376])b.rod('solid',0x6d7170,P(x,LOGO.y1+4,-.1),P(x,146,-.1),.03)
}
// Aviso histórico de la T2, parado sobre su base.
export function* letreroT2(b,e,T,s,y,d,alto){
 const k=alto/100,P=(x,h,z)=>e.p(s-(x-ANCHO_HISTORICO/2)*k,y+(100-h)*k,d+z)
 yield* volumen(b,T,historico,P,.42,0xf0a51e,0x23211e)
}
