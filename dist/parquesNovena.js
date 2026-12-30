// Lo que hay entre los conjuntos de la Carrera 9: el anillo de adoquín del parque San Carlos con su bahía de parqueo, la plazoleta
// de la 9 con 189, las cebras y cuadrículas de la 11A y los puestos con sombrilla del parque de la Calle 191.
// Todo calcado de la ortoimagen 2025 del Distrito: parquesNovenaDatos.js. Sin materiales nuevos.
import {centro,herramientas} from './nacional.js'
import {celdaDe,dentro} from './almacenesMarcas.js'
import {sombrilla} from './cedritosLocales.js'
import {piso} from './norteOriental.js'
import {tools} from './parquesSalitre.js'
import {bahia,cebras,cruces,discos,ejeOnce,losas,puestos,sendas,suelos} from './parquesNovenaDatos.js'
const {cos,floor,hypot,max,min,sin,PI}=Math
export const celdasParquesNovena=['-9_-38','-9_-39','-10_-38','-10_-39','-11_-39']
// La calzada va a 18,5 cm (ciudad.js): la pintura, apenas encima.
const blanco='#dcdcd6',PINTURA=.2

// Los senderos del mapa iban en línea recta por el prado: se llevan a la mitad del adoquín, que los tapa.
export function arboladoOnce(id,d){
 if(!celdasParquesNovena.includes(id))return
 for(const [de,n,a] of sendas)for(const [tipo,r] of d[2])if(tipo===6&&r.length===n&&hypot(r[0][0]-de[0],r[0][1]-de[1])<.3)r.splice(0,r.length,...a.map(q=>[...q]))
 d[3]=d[3].filter(p=>puestos.every(q=>hypot(p[0]-q[0],p[1]-q[1])>2.4))
}
export function obstaculosFerroviarios(id,rect){for(const [x,z] of puestos)if(celdaDe([x,z])===id)rect(x,z,1.7,1.1,0)}

const tira=([a,b],[c,d],m)=>{const l=hypot(c-a,d-b)||1,u=(c-a)/l*m,v=(d-b)/l*m;return [[a-v,b+u],[c-v,d+u],[c+v,d-u],[a+v,b-u]]}
/** Barras de una cebra de orilla a orilla: medio metro pintado y medio libre. */
export function barras([a,b,largo]){
 const L=hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=floor(L/1);
 return Array.from({length:n},(_,i)=>{const s=(L-n)/2+i+.5,c=[a[0]+u[0]*s,a[1]+u[1]*s],h=largo/2;return tira([c[0]-u[1]*h,c[1]+u[0]*h],[c[0]+u[1]*h,c[1]-u[0]*h],.24)})
}
/** Cuadrícula de no bloquear: el borde y diagonales en los dos sentidos, recortadas al contorno (convexo). */
export function cuadricula(p,paso=2.4){
 const o=p.map((a,i)=>[a,p[(i+1)%p.length]]),[a,b]=o[0],g=Math.atan2(b[1]-a[1],b[0]-a[0]),c=centro(p)
 for(const t of [g+PI/4,g-PI/4]){
  const u=[cos(t),sin(t)],v=[-u[1],u[0]],R=max(...p.map(q=>hypot(q[0]-c[0],q[1]-c[1])))
  for(let s=-floor(R/paso)*paso;s<=R;s+=paso){
   const m=[c[0]+v[0]*s,c[1]+v[1]*s],cortes=[]
   for(let i=0;i<p.length;i++){
    const q=p[i],r=p[(i+1)%p.length],e=[r[0]-q[0],r[1]-q[1]],w=u[0]*e[1]-u[1]*e[0];if(Math.abs(w)<1e-9)continue
    const x=q[0]-m[0],y=q[1]-m[1],h=(x*u[1]-y*u[0])/w;if(h>=0&&h<=1)cortes.push((x*e[1]-y*e[0])/w)
   }
   if(cortes.length<2)continue
   const i=min(...cortes),f=max(...cortes);if(f-i>.8)o.push([[m[0]+u[0]*i,m[1]+u[1]*i],[m[0]+u[0]*f,m[1]+u[1]*f]])
  }
 }
 return o.map(([a,b])=>tira(a,b,.075))
}
/** Línea amarilla por el eje de la 11A: en tramos de dos metros, y se corta en cebras, cuadrículas y bocacalles. */
export function lineaOnce(){
 const o=[],estorba=p=>cruces.some(c=>dentro(c,...p))||cebras.some(([a,b])=>hypot((a[0]+b[0])/2-p[0],(a[1]+b[1])/2-p[1])<5)
 for(let i=1;i<ejeOnce.length;i++){
  const a=ejeOnce[i-1],b=ejeOnce[i],L=hypot(b[0]-a[0],b[1]-a[1]),m=floor(L/2),P=s=>[a[0]+(b[0]-a[0])*s/L,a[1]+(b[1]-a[1])*s/L]
  for(let j=0;j<m;j++)if((i>1||j>5)&&![P(j*L/m),P((j+1)*L/m)].some(estorba))o.push(tira(P(j*L/m),P((j+1)*L/m),.07))
 }
 return o
}
export function puesto(k,[x,z,c]){
 const y=k.altura(x,z)+.2,g=.49,P=(s,h,o)=>[x+s*cos(g)-o*sin(g),y+h,z+s*sin(g)+o*cos(g)],q={b:k.b,n:k.n,Q:(s,h,o)=>{const [X,Y,Z]=P(s,h-.1,o);return k.punto([X,Z],Y)}} // punto() descuenta el terreno, como en el carrito
 sombrilla(q,0,0,c,1.35)
 const caja=(s,o,w,l,h,t,color,tapa=color)=>k.prisma([[s-w/2,o-l/2],[s+w/2,o-l/2],[s+w/2,o+l/2],[s-w/2,o+l/2]].map(v=>{const r=P(v[0],0,v[1]);return [r[0],r[2]]}),y+h,t,color,tapa)
 // Carro de dulces y tinto: cajón, repisa con cajas y dos ruedas.
 caja(0,-.1,1.35,.75,.35,.5,'#b8452f','#d9d5c8')
 if(k.n<2)return
 for(const s of [-.55,.55])caja(s,-.1,.1,.55,.02,.4,'#26282b')
 for(const [i,t] of ['#e0b53a','#3f7f56','#c8452f','#e8e4d8','#3f6f9a'].entries())caja(-.5+i*.25,-.2+i%2*.2,.2,.24,.85,.13+i%3*.05,t)
 for(const s of [.24,.44])k.prisma([[s-.05,.0],[s+.05,.0],[s+.05,.1],[s-.05,.1]].map(v=>{const r=P(v[0],0,v[1]+.12);return [r[0],r[2]]}),y+.85,.3,'#c9ced0','#26282b')
}
export function* dibujar(b,t,n,d,altura,T){
 if(!celdasParquesNovena.includes(t.id))return
 const k={...herramientas(b,altura,T),T,n},s=tools(b,altura,T,n),aqui=p=>celdaDe(centro(p))===t.id
 for(const [p,c] of suelos)if(aqui(p))yield* piso(k,s,p,.186,c,'paving')
 if(aqui(bahia))yield* piso(k,s,bahia,.195,'#7d7f80','road')
 if(!n)return
 for(const [x,z,r] of discos)if(celdaDe([x,z])===t.id)s.ground(Array.from({length:14},(_,i)=>[x+r*cos(i*PI/7),z+r*sin(i*PI/7)]),.19,'#aaa79c','paving')
 // Losas sueltas en el prado, una por paso.
 for(const [a,c] of losas){
  const L=hypot(c[0]-a[0],c[1]-a[1]),m=floor(L/.95),u=[(c[0]-a[0])/L,(c[1]-a[1])/L]
  for(let i=0;i<m;i++){const p=[a[0]+u[0]*(i+.5)*.95,a[1]+u[1]*(i+.5)*.95];if(celdaDe(p)===t.id)s.ground(tira([p[0]-u[0]*.27,p[1]-u[1]*.27],[p[0]+u[0]*.27,p[1]+u[1]*.27],.55),.175,'#b9b6ac','paving')}
 }
 yield
 for(const c of cebras)for(const q of barras(c))if(aqui(q))s.ground(q,PINTURA,blanco,'solid',n===2)
 yield
 for(const q of lineaOnce())if(aqui(q))s.ground(q,PINTURA,'#d9a92e','solid',n===2)
 for(const c of cruces)for(const q of cuadricula(c))if(aqui(q))s.ground(q,PINTURA,blanco,'solid',n===2)
 for(const p of puestos)if(celdaDe(p)===t.id)puesto(k,p)
 yield
}
