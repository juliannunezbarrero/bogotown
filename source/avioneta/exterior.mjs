// Chapa, alas, empenaje, tren, motor y vidrios de la avioneta.
import * as F from './forma.mjs'
import {Malla,tono,tubo,circulo,barra,lagrima,torno,caja,prisma,loft,esfera,resta,suma,cruz,punto,unir,N} from './malla.mjs'
import * as P from './pintura.mjs'
const {abs,min,max,hypot,sqrt,sin,cos,PI,sign,mezcla,paso,seccion,costado,medioAnillo,distancia,redondear,VENTANAS,estacion,naca,BISAGRA,COLA,DERIVA,RUEDAS,EJE}=F
const BLANCO=[1,1,1],blanco=P.uvPlano('blanco'),rojo=P.uvPlano('rojo')
export const METAL={aluminio:tono(0xb4b8bb),acero:tono(0x8c9094),cromo:tono(0xdfe3e6),quemado:tono(0x6a5648),oscuro:tono(0x45484b)}
export const MATE={caucho:tono(0x1b1c1d),negro:tono(0x101214),gris:tono(0x4a4e52),piso:tono(0x26282a)}

// Punto y normal de la chapa a partir de la proyección lateral, en el costado derecho.
export function enCasco(z,y,k=0){
 const e=.004,X=costado(z,y),p=[X,y,z]
 let n
 if(X<.02)n=unir([0,1,-(F.lomo(z+e)-F.lomo(z-e))/(2*e)*1])
 else n=unir([1,-(costado(z,y+e)-costado(z,y-e))/(2*e),-(costado(z+e,y)-costado(z-e,y))/(2*e)])
 return {p:suma(p,n,k),n}
}
const contornos=Object.fromEntries(Object.entries(VENTANAS).map(([k,v])=>[k,redondear(v,.075)]))
// Distancia a la ventana más cercana. Las laterales solo cortan los costados.
export const hueco=(y,z)=>min(...Object.values(contornos).map(c=>distancia(c,z,y)))
const zs=(a,b,k)=>Array.from({length:k},(_,i)=>mezcla(a,b,i/k))
const M=22
function anillosCasco(){
 return [-2.690,-2.686,-2.678,-2.665,-2.645,-2.62,-2.58,-2.54,-2.48,-2.40,-2.28,-2.15,-1.98,-1.80,-1.60,-1.42,-1.30,-1.232,-1.205,
  ...zs(-1.16,1.85,38),1.85,2.02,2.2,2.5,2.8,3.1,3.4,3.7,4.0,4.2,4.4,4.5,4.56]
}
function casco(){
 const cascoZ=anillosCasco(),m=new Malla(BLANCO)
 cascoZ.push(1.10);cascoZ.sort((a,b)=>a-b)
 const filas=cascoZ.map(z=>medioAnillo(z,M).map(([x,y])=>[x,y,z]))
 m.rejilla(filas,{uv:(i,j)=>[cascoZ[i],j/M]})
 const izq=m.copia().espejo()
 m.mas(izq)
 // Orientar hacia afuera del eje y coser las dos mitades.
 let s=0;const d=m.d
 for(let i=0;i<d.length;i+=3*N){const a=[d[i],d[i+1],d[i+2]],n=cruz(resta([d[i+N],d[i+N+1],d[i+N+2]],a),resta([d[i+2*N],d[i+2*N+1],d[i+2*N+2]],a));s+=n[0]*a[0]+n[1]*(a[1]-1.15)}
 if(s<0)m.voltear()
 m.suavizar(28)
 return m
}
// Bocas del capó en la vista de frente: (x,y).
const BOCAS=[{c:[.272,1.150],a:.082,b:.098,n:2.8},{c:[-.272,1.150],a:.082,b:.098,n:2.8},{c:[0,.862],a:.120,b:.040,n:3.2}]
const boca=(b,x,y)=>((abs(x-b.c[0])/b.a)**b.n+(abs(y-b.c[1])/b.b)**b.n)**(1/b.n)-1
// z de la nariz donde la chapa pasa por (x,y).
function narizZ(x,y){
 const dentro=z=>{const X=costado(z,y);const [,a,b]=seccion(z);return y>a&&y<b&&X>=abs(x)}
 let a=-2.69,b=-2.0;for(let k=0;k<40;k++){const m=(a+b)/2;dentro(m)?b=m:a=m}
 return (a+b)/2
}
// Barrer una sección [afuera del hueco, sobre la chapa] a lo largo de un contorno cerrado.
function marco(lista,perfil,color,uv,m=new Malla(color,uv)){
 const n=lista.length,filas=lista.map(({p,n:nn},i)=>{
  const t=unir(resta(lista[(i+1)%n].p,lista[(i+n-1)%n].p)),b=unir(cruz(t,nn))
  return perfil.map(([u,v])=>suma(suma(p,b,u),nn,v))
 })
 filas.push(filas[0])
 return m.rejilla(filas,{cierra:true})
}
// Recorrido completo del parabrisas o la luneta: costado derecho y su espejo.
function contorno3D(k){
 const c=contornos[k]
 if(k==='puerta'||k==='trasera')return [c.map(([z,y])=>enCasco(z,y))]
 // Abrir el contorno donde cruza el lomo.
 const bajo=([z,y])=>y<F.lomo(z)-1e-4,n=c.length,corte=(a,b)=>{let l=0,h=1;for(let i=0;i<30;i++){const m=(l+h)/2;bajo([mezcla(a[0],b[0],m),mezcla(a[1],b[1],m)])?l=m:h=m}return [mezcla(a[0],b[0],l),mezcla(a[1],b[1],l)]}
 let i0=c.findIndex((p,i)=>bajo(p)&&!bajo(c[(i+n-1)%n]))
 const abierto=[corte(c[i0],c[(i0+n-1)%n])]
 let i=i0;while(bajo(c[i%n])){abierto.push(c[i%n]);i++}
 abierto.push(corte(c[(i-1)%n],c[i%n]))
 // Densificar cerca del lomo, donde la chapa gira rápido hacia el centro.
 const denso=[];abierto.forEach((p,j)=>{denso.push(p);const q=abierto[j+1];if(!q)return;const a=enCasco(...p).p,b=enCasco(...q).p,h=Math.floor(hypot(...resta(a,b))/.045);for(let k=1;k<=h;k++)denso.push([mezcla(p[0],q[0],k/(h+1)),mezcla(p[1],q[1],k/(h+1))])})
 const der=denso.map(([z,y])=>enCasco(z,y))
 // Rellenar la parte alta a ancho parejo entre el último punto y el centro.
 const relleno=(p,q)=>{const r=[];for(let k=1;k<6;k++){const x=mezcla(p.p[0],0,k/6),z=mezcla(p.p[2],q[0],1-(1-k/6)**2),y=(()=>{let a=1.2,b=F.lomo(z);for(let i=0;i<30;i++){const m=(a+b)/2;costado(z,m)>x?a=m:b=m}return a})();r.push(enCasco(z,y));r.at(-1).p[0]=x}return r}
 return [[...der,...der.slice(1,-1).reverse().map(({p,n})=>({p:[-p[0],p[1],p[2]],n:[-n[0],n[1],n[2]]}))]]
}
// Superficie entre estaciones de un perfil, de `ta` a `tb` de la cuerda.
function pielAla(m,ss,xs,arriba,lado,color){
 const filas=ss.map(s=>{const e=estacion(s);return xs.map(x=>[lado*s,e.y+naca(x,e.g)[arriba?0:1]*e.c,e.le+x*e.c])})
 return m.mas(mirar(new Malla(BLANCO).rejilla(filas,{uv:(i,j)=>P.uvAla(ss[i],xs[j],arriba,lado>0),color}),[0,arriba?1:-1,0]))
}
const cosenos=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*(1-cos(PI*i/n))/2)
const nariz01=n=>Array.from({length:n+1},(_,i)=>BISAGRA*(i/n)**1.75)
function semiala(lado){
 const m=new Malla(BLANCO),ss=[.50,.60,.95,1.35,1.75,2.15,2.60,3.05,3.5,3.95,4.4,4.8,5.06,5.16,5.26,5.35,5.42,5.465,5.49,5.501],xs=nariz01(12)
 pielAla(m,ss,xs,true,lado);pielAla(m,ss,xs,false,lado)
 // Bordes de salida fijos: junto al fuselaje y en la punta.
 for(const tramo of [[.50,.594],[5.066,5.16,5.26,5.35,5.42,5.465,5.49,5.501]]){const x2=[BISAGRA,.83,.92,1];pielAla(m,tramo,x2,true,lado);pielAla(m,tramo,x2,false,lado)}
 m.suavizar(40)
 // Largueros y costillas de cierre.
 const k=new Malla([.35,.35,.35],blanco)
 const cara=(s0,s1)=>{const p=s=>{const e=estacion(s),h=naca(BISAGRA,e.g);return [[lado*s,e.y+h[0]*e.c,e.le+BISAGRA*e.c],[lado*s,e.y+h[1]*e.c,e.le+BISAGRA*e.c]]};k.rejilla([p(s0),p(s1)],{voltear:lado>0})}
 for(const [a,b] of [[.594,2.15],[2.15,2.60],[2.60,3.5],[3.5,4.4],[4.4,5.066]])cara(a,b)
 for(const [s,v] of [[.594,1],[5.066,-1]]){const e=estacion(s),r=[...[BISAGRA,.83,.92,1].map(x=>[lado*s,e.y+naca(x,e.g)[0]*e.c,e.le+x*e.c]),...[.92,.83,BISAGRA].map(x=>[lado*s,e.y+naca(x,e.g)[1]*e.c,e.le+x*e.c])];k.tapa(r,null,(lado*v>0))}
 k.suavizar(20)
 return m.mas(k)
}
// Flap o alerón con los nervios estampados de la chapa.
function movilAla([a,b],lado){
 const m=new Malla(BLANCO),x0=BISAGRA+.005,xs=[x0,x0+.012,.80,.815,.955,.970,1],ss=[],alto=[]
 const n=Math.round((b-a)/.165),d=(b-a-.012)/n
 for(let i=0;i<n;i++){const s=a+.006+i*d;ss.push(s,s+d*.40,s+d*.5,s+d*.60);alto.push(0,0,1,0)}
 ss.push(b-.006);alto.push(0)
 for(const arriba of [true,false]){
  const filas=ss.map((s,i)=>{const e=estacion(s);return xs.map((x,j)=>{const h=naca(x,e.g),medio=(h[0]+h[1])/2,q=j===0?medio+(h[arriba?0:1]-medio)*.45:h[arriba?0:1];return [lado*s,e.y+q*e.c+(arriba?1:-1)*(j>=3&&j<=4?.0042*alto[i]:0),e.le+x*e.c]})})
  m.mas(mirar(new Malla(BLANCO).rejilla(filas,{uv:(i,j)=>P.uvAla(ss[i],xs[j],arriba,lado>0)}),[0,arriba?1:-1,0]))
 }
 const r=(s)=>{const e=estacion(s),p=(x,k)=>[lado*s,e.y+naca(x,e.g)[k]*e.c,e.le+x*e.c];return [...xs.slice(1).map(x=>p(x,0)),...xs.slice(1,-1).reverse().map(x=>p(x,1))]}
 const t=(s,v)=>m.tapa(r(s),null,(lado*v>0),([,y,z])=>P.uvAla(s,.9,true,lado>0));t(ss[0],1);t(ss.at(-1),-1)
 // Frente del móvil.
 const f=ss.filter((_,i)=>i%4===0).map(s=>{const e=estacion(s),h=naca(x0,e.g),c=(h[0]+h[1])/2;return [0,1].map(k=>[lado*s,e.y+(c+(h[k]-c)*.45)*e.c,e.le+x0*e.c])})
 m.rejilla(f,{voltear:lado<0,uv:()=>blanco})
 return m.suavizar(12)
}
const ejeAla=(s,lado)=>{const e=estacion(s),h=naca(BISAGRA,e.g);return [lado*s,e.y+(h[0]+h[1])/2*e.c,e.le+BISAGRA*e.c]}
// Empenaje: estaciones con borde de ataque, bisagra y salida propios.
function pielSim(m,filasDe,xs,puntoDe,uvDe,voltear){
 for(const k of [1,-1])m.rejilla(filasDe.map((e,i)=>xs.map((x,j)=>puntoDe(e,x,k,i,j))),{uv:(i,j)=>uvDe(filasDe[i],xs[j]),voltear:(k>0)!==voltear})
}
const grueso=(x,g)=>naca(x,g,false)[0]
function estabilizador(lado){
 const m=new Malla(BLANCO),ss=[.04,.30,.60,.95,1.25,1.52,1.58,1.63,1.67,1.692],xs=nariz01(9).map(x=>x/BISAGRA)
 const pto=(s,t,k)=>{const l=COLA.le(s),z=mezcla(l,COLA.bisagra,t),c=COLA.te(s)-l;return [lado*s,COLA.y+k*grueso((z-l)/c,COLA.g(s))*c,z]}
 pielSim(m,ss,xs,(s,t,k)=>pto(s,t,k),(s,t)=>P.uvEstab(s,mezcla(COLA.le(s),COLA.bisagra,t)),lado<0)
 // Punta fija detrás de la bisagra.
 const p=[1.60,1.63,1.67,1.692],x2=[0,.5,1],pt=(s,t,k)=>{const l=COLA.le(s),z=mezcla(COLA.bisagra,COLA.te(s),t),c=COLA.te(s)-l;return [lado*s,COLA.y+k*grueso((z-l)/c,COLA.g(s))*c,z]}
 pielSim(m,p,x2,pt,(s,t)=>P.uvEstab(s,mezcla(COLA.bisagra,COLA.te(s),t)),lado<0)
 m.suavizar(40)
 const b=new Malla([.35,.35,.35],blanco);b.rejilla([.04,.6,1.25,1.60].map(s=>[pto(s,1,1),pto(s,1,-1)]),{voltear:lado>0})
 b.tapa([pt(1.60,0,1),pt(1.60,.5,1),pt(1.60,1,1),pt(1.60,.5,-1),pt(1.60,0,-1)],null,lado<0)
 const u=[1.692].map(s=>[...xs.map(t=>pto(s,t,1)),...x2.slice(1).map(t=>pt(s,t,1)),...x2.slice(1,-1).reverse().map(t=>pt(s,t,-1)),...xs.slice(1).reverse().map(t=>pto(s,t,-1))])[0]
 b.tapa(u,null,lado<0,()=>rojo)
 return m.mas(b.suavizar(20))
}
function elevador(lado){
 const m=new Malla(BLANCO),ss=[],alto=[],xs=[.022,.05,.16,.22,.86,.92,1],a=.125,b=1.592,n=10,d=(b-a)/n
 for(let i=0;i<n;i++){const s=a+i*d;ss.push(s,s+d*.40,s+d*.5,s+d*.6);alto.push(0,0,1,0)}
 ss.push(b);alto.push(0)
 const p=(s,t,k,h=0,j=1)=>{const l=COLA.le(s),z=mezcla(COLA.bisagra,COLA.te(s),t),c=COLA.te(s)-l;return [lado*s,COLA.y+k*(grueso((z-l)/c,COLA.g(s))*c*(j?1:.5)+h),z]}
 for(const k of [1,-1])m.rejilla(ss.map((s,i)=>xs.map((t,j)=>p(s,t,k,j===3||j===4?.0036*alto[i]:0,j))),{uv:(i,j)=>P.uvEstab(ss[i],mezcla(COLA.bisagra,COLA.te(ss[i]),xs[j])),voltear:(k>0)!==(lado<0)})
 m.rejilla(ss.filter((_,i)=>i%4===0).map(s=>[p(s,xs[0],1,0,0),p(s,xs[0],-1,0,0)]),{voltear:lado<0,uv:()=>blanco})
 for(const [s,v] of [[ss[0],1],[b,-1]])m.tapa([...xs.map((t,j)=>p(s,t,1,0,j)),...xs.slice(0,-1).reverse().map((t,j)=>p(s,t,-1,0,xs.length-2-j))],null,lado*v>0,()=>blanco)
 return m.suavizar(12)
}
function deriva(){
 const m=new Malla(BLANCO),ys=[1.50,1.72,1.95,2.2,2.45,2.60,2.66,2.70,2.725,2.738],xs=nariz01(9).map(x=>x/BISAGRA)
 const pto=(y,t,k)=>{const l=DERIVA.le(y),z=mezcla(l,DERIVA.bisagra(y),t),c=DERIVA.te(y)-l;return [k*grueso((z-l)/c,DERIVA.g(y))*c,y,z]}
 pielSim(m,ys,xs,pto,(y,t)=>P.uvDeriva(mezcla(DERIVA.le(y),DERIVA.bisagra(y),t),y),true)
 const p=[2.655,2.70,2.725,2.738],x2=[0,.5,1],pt=(y,t,k)=>{const l=DERIVA.le(y),z=mezcla(DERIVA.bisagra(y),DERIVA.te(y),t),c=DERIVA.te(y)-l;return [k*grueso((z-l)/c,DERIVA.g(y))*c,y,z]}
 pielSim(m,p,x2,pt,(y,t)=>P.uvDeriva(mezcla(DERIVA.bisagra(y),DERIVA.te(y),t),y),true)
 m.suavizar(40)
 const b=new Malla([.35,.35,.35],blanco)
 b.rejilla([1.24,1.72,2.2,2.655].map(y=>[pto(y,1,1),pto(y,1,-1)]))
 b.tapa([pt(2.655,0,1),pt(2.655,.5,1),pt(2.655,1,1),pt(2.655,.5,-1),pt(2.655,0,-1)],null,true)
 const y=2.738;b.tapa([...xs.map(t=>pto(y,t,1)),...x2.slice(1).map(t=>pt(y,t,1)),...x2.slice(1,-1).reverse().map(t=>pt(y,t,-1)),...xs.slice(1).reverse().map(t=>pto(y,t,-1))],null,false,()=>rojo)
 m.mas(b.suavizar(20))
 // Aleta dorsal: funde el lomo con el borde de ataque.
 const a=new Malla(BLANCO),z0=2.62,z1=4.00,f=[]
 for(let i=0;i<=12;i++){const t=i/12,z=mezcla(z0,z1,t),y0=F.lomo(z)-.02,cima=y0+.02+.34*t**1.9,w=.010+.026*t;f.push([1,.75,.35,0].map(q=>[w*(1+.6*q**3),mezcla(cima,y0,q),z]).concat([[0,cima+w*.5,z]]))}
 for(const k of [1,-1])a.mas(mirar(new Malla(BLANCO).rejilla(f.map(r=>r.map(([x,y,z])=>[k*x,y,z])),{uv:()=>blanco}),[k,0,0]))
 return m.mas(a.suavizar(45))
}
function timon(){
 const m=new Malla(BLANCO),ys=[],alto=[],xs=[.03,.07,.18,.24,.85,.92,1],a=1.235,b=2.648,n=9,d=(b-a)/n
 for(let i=0;i<n;i++){const s=a+i*d;ys.push(s,s+d*.40,s+d*.5,s+d*.6);alto.push(0,0,1,0)}
 ys.push(b);alto.push(0)
 const p=(y,t,k,h=0,j=1)=>{const l=min(DERIVA.le(max(1.9,y)),DERIVA.bisagra(y)-.6),z=mezcla(DERIVA.bisagra(y),DERIVA.te(y),t),c=DERIVA.te(y)-l;return [k*(grueso((z-l)/c,DERIVA.g(y))*c*(j?1:.5)+h),y,z]}
 for(const k of [1,-1])m.rejilla(ys.map((y,i)=>xs.map((t,j)=>p(y,t,k,j===3||j===4?.0036*alto[i]:0,j))),{uv:(i,j)=>P.uvDeriva(mezcla(DERIVA.bisagra(ys[i]),DERIVA.te(ys[i]),xs[j]),ys[i]),voltear:k<0})
 m.rejilla(ys.filter((_,i)=>i%4===0).map(y=>[p(y,xs[0],1,0,0),p(y,xs[0],-1,0,0)]),{uv:()=>blanco,voltear:true})
 for(const [y,v] of [[ys[0],-1],[b,1]])m.tapa([...xs.map((t,j)=>p(y,t,1,0,j)),...xs.slice(0,-1).reverse().map((t,j)=>p(y,t,-1,0,xs.length-2-j))],null,v<0,()=>blanco)
 return m.suavizar(12)
}
function rueda(r,w,disco){
 const goma=new Malla(),metal=new Malla(),q=w/2
 const c=MATE.caucho,s=tono(0x232425),p=[[r*.60,-q*.72],[r*.72,-q*.98],[r*.86,-q],[r*.955,-q*.80],[r*.992,-q*.50],[r*.992,-q*.34],[r*.965,-q*.30],[r*.965,-q*.20],[r,-q*.16],[r,q*.16],[r*.965,q*.20],[r*.965,q*.30],[r*.992,q*.34],[r*.992,q*.50],[r*.955,q*.80],[r*.86,q],[r*.72,q*.98],[r*.60,q*.72]]
 goma.mas(torno(p,24,{eje:'x',color:c,colores:p.map((_,i)=>i<4||i>12?s:c),quiebre:32}).afuera())
 for(const l of [-1,1]){
  const x=[[r*.20,q*.80],[r*.24,q*.62],[r*.44,q*.40],[r*.53,q*.60],[r*.60,q*.80],[r*.625,q*.74],[r*.60,q*.55]],t=torno([[1e-4,q*.80],...x],20,{color:METAL.aluminio,quiebre:30})
  // El torno sale mirando a -z o a +z según el lado.
  if(l<0)t.escalar(1,1,-1)
  t.girar('y',PI/2);const o=t.d;let v=0;for(let i=0;i<o.length;i+=N)v+=o[i+3]*l;if(v<0)t.voltear()
  metal.mas(t)
  for(let k=0;k<6;k++){const a=k*PI/3;metal.mas(torno([[1e-4,.006],[.0065,.006],[.0065,-.004]],6,{color:METAL.acero}).afuera().girar('y',PI/2).escalar(l,1,1).mover([l*q*.44,r*.36*cos(a),r*.36*sin(a)]))}
 }
 if(disco)for(const l of [disco]){const t=torno([[r*.34,-.004],[r*.66,-.004],[r*.66,.004],[r*.34,.004],[r*.34,-.004]],24,{eje:'x',color:METAL.acero}).afuera();metal.mas(t.mover([l*q*.96,0,0]))}
 return {goma,metal}
}
function helice(){
 const palas=new Malla(),metal=new Malla()
 for(const l of [1,-1]){
  const an=[],n=12,rr=[];for(let i=0;i<=n;i++)rr.push(i<2?[.07,.12][i]:mezcla(.17,.95,(i-2)/(n-2)))
  rr.forEach((r)=>{
   const f=paso(.09,.28,r),c=mezcla(.075,.158*sqrt(max(.10,1-(max(0,r-.55)/.425)**2.4))*(1-.10*paso(.3,0,r)),f),g=mezcla(.075,mezcla(.030,.009,paso(.2,.95,r)),f),tw=Math.atan2(1.42*.55,2*PI*r*.55+.18)
   const a=[];for(let j=0;j<10;j++){const t=2*PI*j/10,u=cos(t),v=sin(t);let x=u*c/2,y=(v*g/2)*(1-.35*f*max(0,u));if(f>.5&&v<0)y*=.35;a.push([l*(x*cos(tw)-y*sin(tw)),l*r,-y*cos(tw)-x*sin(tw)])}
   an.push(a)
  })
  const q=loft(an,{color:tono(0x222528),quiebre:48})
  q.pintar(([x,y])=>abs(y)>.875?tono(0xe6ab12):null);palas.mas(q)
 }
 // Cono pulido con plato trasero y cortes para las palas.
 const p=[];for(let i=0;i<=9;i++){const t=i/9;p.push([max(1e-4,.172*(1-t**2.15)**.62),-.305*t])}
 const cono=torno([[.10,.014],[.176,.014],[.176,-.004],...p],24,{color:METAL.cromo,quiebre:30}).afuera()
 metal.mas(cono)
 return {palas,metal}
}
function trenPrincipal(l){
 const pintura=new Malla(BLANCO),metal=new Malla(),mate=new Malla(),R=RUEDAS.principal
 // Ballesta de acero que sale de la panza y baja hacia la rueda.
 const linea=[[.36,.600],[.48,.596],[.62,.560],[.78,.480],[.94,.378],[1.08,.284],[1.165,.225],[1.195,.205]].map(([x,y],i)=>[l*x,y,R.z+.01*i/7])
 pintura.mas(tubo(linea,f=>{const c=mezcla(.135,.070,f),g=mezcla(.036,.027,f);return lagrima(c,g,6).map(([a,b])=>[a*.72,b])},{color:BLANCO,uv:blanco,quiebre:50}))
 // Carenado de la raíz y peldaño para subir.
 pintura.mas(esfera(.085,.055,.17,14,8,BLANCO,blanco).mover([l*.50,.592,R.z]))
 metal.mas(caja(.10,.010,.075,.003,METAL.oscuro).mover([l*.80,.512,R.z-.095]));metal.mas(barra([l*.78,.485,R.z-.02],[l*.80,.508,R.z-.095],.008,METAL.acero,undefined,6))
 // Eje, pinza de freno y manguera.
 metal.mas(barra([l*1.185,R.r,R.z],[l*(R.x+.075),R.r,R.z],.020,METAL.acero,undefined,10))
 metal.mas(caja(.052,.070,.085,.010,METAL.oscuro).mover([l*1.205,R.r-.005,R.z+.095]));for(const k of [-1,1])metal.mas(barra([l*1.17,R.r+k*.018,R.z+.095],[l*1.235,R.r+k*.018,R.z+.095],.008,METAL.acero,undefined,6))
 mate.mas(tubo([[l*.52,.575,R.z+.07],[l*.80,.455,R.z+.06],[l*1.06,.285,R.z+.055],[l*1.17,.215,R.z+.085]],()=>circulo(.006,5),{color:MATE.negro}))
 return {pintura,metal,mate}
}
function trenNariz(){
 // Origen en el suelo, bajo la rueda. Todo gira con los pedales.
 const metal=new Malla(),mate=new Malla(),pintura=new Malla(BLANCO),r=RUEDAS.nariz.r,u=[0,.90,.16]
 pintura.mas(barra([0,.40,.045],[0,.74,.105],.036,BLANCO,blanco,12))
 metal.mas(barra([0,.29,.026],[0,.42,.049],.024,METAL.cromo,undefined,12))
 metal.mas(torno([[.026,-.012],[.042,-.012],[.042,.012],[.026,.012]],12,{eje:'y',color:METAL.acero}).mover([0,.405,.046]))
 // Horquilla.
 for(const l of [-1,1])pintura.mas(tubo([[l*.022,.325,.03],[l*.070,.312,.022],[l*.086,.27,.012],[l*.084,r,0]],f=>[[.010,.028],[.013,0],[.010,-.028],[-.010,-.028],[-.013,0],[-.010,.028]].map(([a,b])=>[a,b*(1-.25*f)]),{color:BLANCO,uv:blanco}))
 pintura.mas(caja(.085,.045,.075,.012,BLANCO,blanco).mover([0,.315,.030]))
 metal.mas(barra([-.105,r,0],[.105,r,0],.013,METAL.acero,undefined,10))
 // Tijeras por detrás y amortiguador de vibración.
 for(const l of [-1,1]){metal.mas(barra([l*.016,.335,.065],[l*.010,.415,.150],.008,METAL.aluminio,undefined,6));metal.mas(barra([l*.016,.505,.085],[l*.010,.415,.150],.008,METAL.aluminio,undefined,6))}
 metal.mas(barra([-.022,.415,.150],[.022,.415,.150],.007,METAL.acero,undefined,6));metal.mas(barra([-.10,.555,.10],[.05,.555,.105],.013,METAL.oscuro,undefined,8))
 return {metal,mate,pintura}
}
export function exterior(){
 const L={fijo:{pintura:new Malla(BLANCO),ala:new Malla(BLANCO),metal:new Malla(),mate:new Malla(),vidrio:new Malla(),luz:new Malla(),destello:new Malla(),baliza:new Malla()}},g=L.fijo
 // Casco con las bocas del capó y las ventanas recortadas en la chapa.
 let m=casco()
 for(const b of BOCAS)m=m.cortar(q=>q[2]<-2.40&&q[5]<-.15?boca(b,q[0],q[1]):1)[1]
 const [luna,chapa]=m.cortar(q=>hueco(q[1],q[2]))
 // La matrícula ocupa su propio recuadro de la lámina en cada costado.
 const {z:[z0,z1],y:[y0,y1]}=P.ROTULO,[letras,resto]=chapa.cortar(q=>max(z0-q[2],q[2]-z1,y0-q[1],q[1]-y1))
 letras.mapear((p,n)=>P.uvLetras(p[2],p[1],p[0]>0));resto.mapear((p,n,u)=>P.uvCasco(u[0],u[1]))
 // Un triángulo a cada lado de la junta usa el trozo de lámina que le toca.
 for(let i=0,d=resto.d;i<d.length;i+=3*N){const z=(d[i+2]+d[i+N+2]+d[i+2*N+2])/3;if(z>1.10)for(let k=0;k<3;k++)if(abs(d[i+k*N+2]-1.10)<1e-6){const j=i+k*N,v=(1-d[j+7]*1)*P.LADO;const f=(v-P.R.frente[1])/P.R.frente[3];const [x,y,w,h]=P.R.cola;d[j+6]=x/P.LADO;d[j+7]=1-(y+f*h)/P.LADO}}
 g.pintura.mas(resto,letras)
 // Vidrio seis milímetros por dentro de la chapa.
 g.vidrio.mas(luna.copia().deformar((p,n)=>suma(p,n,-.006)))
 // Marcos: perfil de caucho y aluminio que cubre el canto de la chapa.
 for(const k of Object.keys(VENTANAS))for(const c of contorno3D(k)){
  const lat=k==='puerta'||k==='trasera',lados=lat?[c,c.map(({p,n})=>({p:[-p[0],p[1],p[2]],n:[-n[0],n[1],n[2]]})).reverse()]:[c]
  for(const l of lados){
   // Sentido del barrido: la sección sale siempre hacia la chapa.
   const cen=l.reduce((a,q)=>suma(a,q.p),[0,0,0]).map(v=>v/l.length),t=unir(resta(l[1].p,l[0].p)),b=cruz(t,l[0].n),r=punto(b,resta(l[0].p,cen))<0?l.slice().reverse():l
   const f=marco(r,[[-.007,.0015],[-.004,.0050],[.013,.0055],[.019,.0010],[.019,-.012],[-.007,-.014]],lat?METAL.aluminio:MATE.gris)
   const o=f.copia().suavizar(35);if(orienta(o,r)<0)o.voltear();g[lat?'metal':'mate'].mas(o)
   const d=marco(r,[[-.010,-.010],[-.013,-.042],[.026,-.054],[.034,-.030],[.004,-.010]],tono(lat?0x7d786e:0x3c3f42)).suavizar(35);if(orienta(d,r,-.028)<0)d.voltear();g.mate.mas(d)
  }
 }
 // Bocas de aire: labio, ducto y los cilindros al fondo.
 for(const b of BOCAS){
  const n=26,l=Array.from({length:n},(_,i)=>{const a=2*PI*i/n,c=cos(a),s=sin(a),x=b.c[0]+b.a*sign(c)*abs(c)**(2/b.n),y=b.c[1]+b.b*sign(s)*abs(s)**(2/b.n);return [x,y,narizZ(x,y)]})
  const hondo=(k,e)=>l.map(([x,y,z])=>[b.c[0]+(x-b.c[0])*e,b.c[1]+(y-b.c[1])*e,z+k])
  const d=new Malla(BLANCO,b.c[1]>1?rojo:rojo);d.rejilla([hondo(0,1),hondo(-.006,.965),hondo(.004,.93),hondo(.03,.92)],{cierra:true});centro(d,b.c,1);g.pintura.mas(d.suavizar(60))
  const e=new Malla(MATE.negro);e.rejilla([hondo(.03,.92),hondo(.16,.95)],{cierra:true});centro(e,b.c,-1);e.tapa(hondo(.16,.95));haciaZ(e,-1);g.mate.mas(e.suavizar(40))
  if(b.c[1]>1)for(let k=0;k<6;k++)g.metal.mas(caja(.125,.0035,.05,.001,METAL.oscuro).mover([b.c[0],b.c[1]-.062+k*.025,-2.50]))
  else{const t=new Malla(BLANCO);const h=hondo(.022,.92);t.tapa(h,null,false,([x,y])=>P.uvParche('rejilla',(x-b.c[0])/b.a/2+.5,(y-b.c[1])/b.b/2+.5));haciaZ(t,-1);g.pintura.mas(t.suavizar(30))}
 }
 // Labio de salida bajo el capó, escape y drenajes.
 {
  const f=[];for(let i=0;i<=6;i++){const t=i/6,z=mezcla(-1.62,-1.24,t),w=mezcla(.12,.27,sqrt(t)),h=.052*t**1.5;f.push(Array.from({length:11},(_,j)=>{const q=j/5-1;return [q*w,F.panza(z)+.004-h*(1-q**4)-.002,z]}))}
  const s=new Malla(BLANCO,rojo).rejilla(f);if(sumaY(s)>0)s.voltear();g.pintura.mas(s.suavizar(45))
  const t=new Malla(MATE.negro).rejilla([f.at(-1),f.at(-1).map(([x,y,z])=>[x,F.panza(z)+.006,z])]);haciaZ(t,1);g.mate.mas(t.suavizar(30))
 }
 const codo=[[.13,.72,-1.70],[.13,.60,-1.69],[.132,.535,-1.655],[.135,.490,-1.585],[.137,.468,-1.50]]
 g.metal.mas(tubo(codo,()=>circulo(.029,14),{color:METAL.quemado,tapas:false,quiebre:60}).pintar(([,y,z])=>{const t=paso(.62,.47,y);return METAL.quemado.map((v,i)=>mezcla(v,[.11,.10,.11][i],t))}))
 g.mate.mas(tubo(codo.slice(2).map((p,i)=>i===2?[p[0],p[1],p[2]-.001]:p),()=>circulo(.0255,14),{color:MATE.negro,tapas:false,quiebre:60}).voltear(),torno([[.0255,0],[.0295,0]],14,{color:METAL.quemado}).mover([.137,.468,-1.50]).girar('x',0))
 for(const x of [-.10,-.16])g.metal.mas(barra([x,.64,-1.40],[x,.545,-1.37],.006,METAL.aluminio,undefined,6))
 g.pintura.mas(caja(.035,.012,.09,.004,[.8,.8,.8],P.uvPlano('gris')).girar('x',.02).mover([-.30,1.548,-1.62]))
 // Alas, con la cubierta central sobre la cabina.
 for(const l of [1,-1])g.ala.mas(semiala(l))
 {
  const c=new Malla(BLANCO),xs=[...nariz01(12),.83,.92,1],s=[-.50,-.25,0,.25,.50],p=(q,x,k)=>{const e=estacion(abs(q));return [q,e.y+naca(x,e.g)[k]*e.c,e.le+x*e.c]}
  c.mas(mirar(new Malla(BLANCO).rejilla(s.map(q=>xs.map(x=>p(q,x,0))),{uv:(i,j)=>P.uvAla(abs(s[i]),xs[j],true,false)}),[0,1,0]))
  c.mas(mirar(new Malla(BLANCO).rejilla(s.map(q=>xs.slice(0,5).map(x=>p(q,x,1))),{uv:(i,j)=>P.uvAla(abs(s[i]),xs[j],false,true)}),[0,-1,0]))
  g.ala.mas(c.suavizar(40))
  // Cordón que sella la raíz contra el techo.
  for(const l of [1,-1]){const f=[];for(let i=0;i<=14;i++){const x=mezcla(.02,1,i/14),e=estacion(.57),y=e.y+naca(x,e.g)[1]*e.c,z=e.le+x*e.c;f.push([l*(costado(z,y-.02)+.004),y-.004,z])}g.pintura.mas(tubo(f,()=>circulo(.016,6),{color:BLANCO,uv:blanco,quiebre:60}))}
 }
 for(const l of [1,-1]){
  // Montante de perfil con sus carenados en los extremos.
  const A=[l*.545,.780,-.10],B=[l*2.62,estacion(2.62).y-.055,-.24],q=t=>[0,1,2].map(i=>mezcla(A[i],B[i],t))
  g.pintura.mas(tubo([0,.045,.09,.5,.91,.955,1].map(q),(f,i)=>lagrima([.185,.165,.112,.112,.112,.165,.185][i],[.062,.052,.034,.034,.034,.050,.060][i],7),{color:BLANCO,uv:blanco,quiebre:50}))
  g.pintura.mas(esfera(.05,.075,.15,12,7,BLANCO,blanco).mover([l*.552,.782,-.09]))
  // Manija y cerradura, bisagras y cierre de la puerta.
  const c=enCasco(.055,1.335,.006),mz=caja(.012,.026,.125,.005,METAL.aluminio).mover([l*c.p[0],1.335,.055]);g.metal.mas(mz)
  g.mate.mas(caja(.006,.034,.140,.002,MATE.negro).mover([l*(c.p[0]-.006),1.335,.055]));g.metal.mas(torno([[1e-4,.004],[.010,.004],[.010,-.004]],10,{eje:'x',color:METAL.cromo}).afuera().mover([l*c.p[0],1.285,.10]))
  for(const y of [.90,1.30]){const e=enCasco(-.915,y,.004);g.metal.mas(barra([l*e.p[0],y-.045,-.915],[l*e.p[0],y+.045,-.915],.008,METAL.acero,undefined,7))}
  // Peldaño bajo la puerta y antenas de comunicaciones.
  const e=enCasco(-.15,.66,0);g.metal.mas(caja(.09,.010,.10,.003,METAL.oscuro).mover([l*(e.p[0]+.045),.545,-.15]),barra([l*(e.p[0]-.03),.60,-.15],[l*(e.p[0]+.04),.548,-.15],.009,METAL.acero,undefined,6))
  const y=estacion(0).y+.10;g.pintura.mas(tubo([[l*.22,y-.02,.30],[l*.225,y+.13,.36],[l*.23,y+.36,.50]],f=>lagrima(mezcla(.085,.030,f),mezcla(.022,.009,f),5),{color:BLANCO,uv:blanco}))
  // Tren y ruedas.
  const t=trenPrincipal(l);g.pintura.mas(t.pintura);g.metal.mas(t.metal);g.mate.mas(t.mate)
  // Soportes de bisagra bajo el flap y el alerón.
  for(const s of [.95,1.65,2.38,3.15,3.95,4.72]){const a=ejeAla(s,l),h=naca(BISAGRA,estacion(s).g)[1]*estacion(s).c;g.metal.mas(prisma([[-.13,.004],[.06,.004],[.075,-.012],[.05,-.030],[-.02,-.026],[-.13,.0]],-.005,.005,tono(0xd4d6d2)).girar('y',PI/2).escalar(1,1,-1).mover([a[0],estacion(s).y+h,a[2]]))}
  // Descargadores de estática, luces y estrobos de punta.
  for(const s of [3.4,4.1,4.8]){const f=estacion(s);g.mate.mas(barra([l*s,f.y+naca(1,f.g)[0]*f.c,f.le+f.c-.01],[l*(s+.01),f.y-.004,f.le+f.c+.10],.0022,MATE.negro,undefined,4,.0010))}
  const p=estacion(5.40),z=p.le+.20*p.c,yy=p.y+.012;g.metal.mas(esfera(.030,.022,.085,10,6,METAL.aluminio).mover([l*5.475,yy,z+.03]))
  g.luz.mas(esfera(.026,.020,.040,9,5,tono(l>0?0x12e05a:0xf01c14)).mover([l*5.497,yy,z-.012]));g.destello.mas(esfera(.017,.022,.024,7,4,tono(0xffffff)).mover([l*5.500,yy+.004,z+.055]))
 }
 // Faros de rodaje y aterrizaje en el borde de ataque izquierdo.
 {
  const f=[],s0=3.02,s1=3.40;for(let i=0;i<=6;i++){const s=mezcla(s0,s1,i/6),e=estacion(s),r=[];for(const [x,k] of [[.075,0],[.045,0],[.02,0],[.006,0],[0,0],[.006,1],[.02,1],[.045,1]]){const h=naca(x,e.g)[k];r.push([-s,e.y+h*e.c*1.035+(k?-.001:.001),e.le+x*e.c-.004])}f.push(r)}
  const m=new Malla(tono(0x9fb0bb)).rejilla(f);haciaZ(m,-1);g.metal.mas(m.suavizar(60))
  // Dos faros que asoman apenas del borde.
  for(const s of [3.12,3.30]){
   const e=estacion(s),en=[-s,e.y+.001,e.le-.016],l=new Malla(tono(0xf4f6ff)).tapa(Array.from({length:14},(_,i)=>[.024*cos(2*PI*i/14),.024*sin(2*PI*i/14),0]),[0,0,-.003])
   g.luz.mas(mirar(l,[0,0,-1]).suavizar(60).mover(en))
   g.metal.mas(torno([[.0235,.003],[.0255,-.003],[.029,-.001],[.030,.030]],14,{color:METAL.cromo}).mover(en))
  }
 }
 // Pitot y toma de combustible bajo el ala izquierda; tapas de los tanques.
 {
  const e=estacion(2.95),y=e.y+naca(.18,e.g)[1]*e.c,z=e.le+.18*e.c
  g.metal.mas(tubo([[-2.95,y+.01,z],[-2.95,y-.115,z-.015]],()=>lagrima(.055,.016,5),{color:tono(0xd4d6d2)}));g.metal.mas(barra([-2.95,y-.112,z+.03],[-2.95,y-.112,z-.235],.0095,METAL.aluminio,undefined,10,.007))
  g.metal.mas(tubo([[-2.42,y+.03,-.02],[-2.42,y-.05,-.02],[-2.42,y-.062,-.045]],()=>circulo(.006,6),{color:METAL.aluminio}))
  for(const l of [1,-1]){const s=1.62,q=estacion(s),h=q.y+naca(.40,q.g)[0]*q.c;g.metal.mas(torno([[1e-4,.010],[.030,.010],[.036,.004],[.036,-.006]],16,{eje:'y',color:METAL.aluminio}).afuera().mover([l*s,h,q.le+.40*q.c]),caja(.044,.008,.008,.002,METAL.oscuro).mover([l*s,h+.012,q.le+.40*q.c]))}
 }
 // Cola: estabilizador, deriva, luz, argolla y antenas de navegación.
 for(const l of [1,-1])g.pintura.mas(estabilizador(l))
 g.pintura.mas(deriva())
 {const r=medioAnillo(4.56,16),q=[...r,...r.slice(1,-1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[x,y,4.56]),t=new Malla(BLANCO,rojo).tapa(q);haciaZ(t,1);g.pintura.mas(t.suavizar(20))}
 g.pintura.mas(caja(.012,.03,.10,.004,BLANCO,blanco).mover([0,1.215,4.36]));g.metal.mas(torno(Array.from({length:7},(_,i)=>[.018+.0045*cos(i*PI/3),.0045*sin(i*PI/3)]),12,{eje:'x',color:METAL.acero}).mover([0,1.178,4.34]))
 for(const l of [1,-1]){g.mate.mas(barra([l*.018,2.60,4.52],[l*.34,2.64,4.80],.0035,MATE.negro,undefined,5,.002));g.metal.mas(torno(Array.from({length:7},(_,i)=>[.016+.004*cos(i*PI/3),.004*sin(i*PI/3)]),12,{eje:'z',color:METAL.acero}).mover([l*2.50,estacion(2.5).y-.085,-.22]))}
 g.baliza.mas(torno([[.040,0],[.042,.030],[.034,.062],[.016,.080],[1e-4,.084]],10,{eje:'y',color:tono(0xff2a1c)}).afuera().mover([0,2.757,4.70]));g.metal.mas(torno([[1e-4,.022],[.046,.022],[.048,-.01],[.05,-.03]],14,{eje:'y',color:METAL.aluminio}).afuera().mover([0,2.742,4.70]))
 // Antena del transpondedor en la panza y del GPS en el techo.
 g.metal.mas(barra([.12,.565,.95],[.12,.485,.95],.004,METAL.aluminio,undefined,6),esfera(.010,.010,.010,8,5,METAL.aluminio).mover([.12,.482,.95]))
 g.pintura.mas(esfera(.045,.018,.058,12,6,BLANCO,blanco).mover([0,F.estacion(0).y+naca(.62,.12)[0]*1.63+.004,.27]))
 for(let k=0;k<3;k++)g.mate.mas(torno([[.004,0],[.008,0]],8,{color:MATE.negro}).mover([0,0,0]).girar('y',PI/2).mover([-enCasco(-1.32,1.02,.0015).p[0],1.02+k*.05,-1.36]))
 // Luz blanca de cola en la punta fija de la deriva.
 const ej={
  aleronI:{pivote:ejeAla(ALE0,-1),hasta:ejeAla(ALE1,-1)},aleronD:{pivote:ejeAla(ALE0,1),hasta:ejeAla(ALE1,1)},
  elevador:{pivote:[0,COLA.y,COLA.bisagra],hasta:[1,COLA.y,COLA.bisagra]},timon:{pivote:[0,1.24,DERIVA.bisagra(1.24)],hasta:[0,2.64,DERIVA.bisagra(2.64)]}
 }
 const nodo=(n,mats,{pivote,hasta})=>{
  const q=unir(resta(hasta,pivote));for(const m of Object.values(mats))m.mover(pivote.map(v=>-v))
  L[n]={...mats,pivote,eje:n==='aleronI'?q.map(v=>-v):q}
 }
 for(const l of [1,-1])g.ala.mas(movilAla(F.FLAP,l))
 nodo('aleronI',{ala:movilAla(F.ALERON,-1)},ej.aleronI);nodo('aleronD',{ala:movilAla(F.ALERON,1)},ej.aleronD)
 nodo('elevador',{pintura:new Malla(BLANCO).mas(elevador(1),elevador(-1))},ej.elevador)
 const cola=esfera(.016,.020,.026,7,4,tono(0xffffff)).mover([0,2.695,DERIVA.te(2.695)+.008]);g.luz.mas(cola)
 nodo('timon',{pintura:timon()},ej.timon)
 const tn=trenNariz();L.nariz={...tn,pivote:[0,0,RUEDAS.nariz.z],eje:[0,1,0]}
 const rn=rueda(RUEDAS.nariz.r,RUEDAS.nariz.w,0);L.ruedaN={mate:rn.goma,metal:rn.metal,pivote:[0,RUEDAS.nariz.r,0],eje:[1,0,0],padre:'nariz'}
 const R=RUEDAS.principal,rg=new Malla(),rm=new Malla()
 for(const l of [1,-1]){const q=rueda(R.r,R.w,-l);rg.mas(q.goma.mover([l*R.x,0,0]));rm.mas(q.metal.mover([l*R.x,0,0]))}
 L.ruedas={mate:rg,metal:rm,pivote:[0,R.r,R.z],eje:[1,0,0]}
 const h=helice();L.palas={mate:h.palas,pivote:[0,EJE,-2.735],eje:[0,0,1]};L.cono={metal:h.metal,pivote:[0,EJE,-2.700],eje:[0,0,1]}
 return {L,luna}
}
const [ALE0,ALE1]=F.ALERON
// Ayudas de orientación para superficies abiertas.
export function mirar(m,dir){
 let v=0;const d=m.d
 for(let i=0;i<d.length;i+=3*N){const a=[d[i],d[i+1],d[i+2]];v+=punto(dir,cruz(resta([d[i+N],d[i+N+1],d[i+N+2]],a),resta([d[i+2*N],d[i+2*N+1],d[i+2*N+2]],a)))}
 return v<0?m.voltear():m
}
function orienta(m,lista,k=0){
 let s=0;const d=m.d
 for(let i=0;i<d.length;i+=3*N){
  const p=[0,1,2].map(a=>(d[i+a]+d[i+N+a]+d[i+2*N+a])/3),a=[d[i],d[i+1],d[i+2]],n=cruz(resta([d[i+N],d[i+N+1],d[i+N+2]],a),resta([d[i+2*N],d[i+2*N+1],d[i+2*N+2]],a))
  let q=lista[0],e=1e9;for(const l of lista){const h=hypot(...resta(l.p,p));if(h<e){e=h;q=l}}
  s+=punto(n,resta(p,suma(q.p,q.n,k-.005)))
 }
 return s
}
function centro(m,[x,y],s){let v=0;const d=m.d;for(let i=0;i<d.length;i+=3*N){const a=[d[i],d[i+1],d[i+2]],n=cruz(resta([d[i+N],d[i+N+1],d[i+N+2]],a),resta([d[i+2*N],d[i+2*N+1],d[i+2*N+2]],a));v+=n[0]*(a[0]-x)+n[1]*(a[1]-y)}
 // Las paredes de un ducto miran hacia su eje.
 if(v>0)m.voltear();return m}
function haciaZ(m,s){if(!s)return;const d=m.d;for(let i=0;i<d.length;i+=3*N){const a=[d[i],d[i+1],d[i+2]],n=cruz(resta([d[i+N],d[i+N+1],d[i+N+2]],a),resta([d[i+2*N],d[i+2*N+1],d[i+2*N+2]],a));if(abs(n[2])>.7*hypot(...n)&&n[2]*s<0)for(let k=0;k<N;k++){const t=d[i+N+k];d[i+N+k]=d[i+2*N+k];d[i+2*N+k]=t}}}
function sumaY(m){let v=0;const d=m.d;for(let i=0;i<d.length;i+=3*N){const a=[d[i],d[i+1],d[i+2]];v+=cruz(resta([d[i+N],d[i+N+1],d[i+N+2]],a),resta([d[i+2*N],d[i+2*N+1],d[i+2*N+2]],a))[1]}return v}
