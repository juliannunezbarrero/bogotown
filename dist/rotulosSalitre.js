// Letreros de la zona A de Salitre, dibujados en vector sobre la foto de cada fachada (marzo de 2025).
// Cada logo es una lista de contornos [color, [[x,y],...]] convexos o de cuatro puntos, con y hacia arriba,
// centrado en x y apoyado en y=0. Nada de fuentes, atlas ni materiales nuevos.
const {hypot,cos,sin,PI,max}=Math
// Cinta continua de ancho g: las esquinas se cortan a inglete, sin picos ni traslapos.
function cinta(p,g,cerrada=false){
 const n=p.length,r=[],lado=[]
 for(let i=0;i<n;i++){
  const a=p[i?i-1:cerrada?n-1:0],b=p[i],c=p[i<n-1?i+1:cerrada?0:n-1]
  let u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]]
  if(!hypot(...u))u=v;if(!hypot(...v))v=u
  const L=hypot(...u),M=hypot(...v),x=-u[1]/L-v[1]/M,y=u[0]/L+v[0]/M,k=g/2*2/max(.5,x*x+y*y)
  lado.push([x*k,y*k])
 }
 for(let i=cerrada?0:1;i<n;i++){
  const j=i?i-1:n-1,[a,b,s,t]=[p[j],p[i],lado[j],lado[i]]
  r.push([[a[0]-s[0],a[1]-s[1]],[b[0]-t[0],b[1]-t[1]],[b[0]+t[0],b[1]+t[1]],[a[0]+s[0],a[1]+s[1]]])
 }
 return r
}
const arco=(x,y,rx,ry,a,b,n=5)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return [x+rx*cos(t),y+ry*sin(t)]})
// Letras de palo seco con las proporciones de cada rótulo: ancho w y alto h a eje de trazo, grueso g y radio r.
function letra(c,w,h,g,r){
 const e=g/2,q=5,rr=Math.min(r,w/2,h/4)
 const izq=[...arco(w-rr,h-rr,rr,rr,0,90,q),...arco(rr,h-rr,rr,rr,90,180,q),...arco(rr,rr,rr,rr,180,270,q),...arco(w-rr,rr,rr,rr,270,360,q)]
 const barra=(x0,x1,y)=>[[x0,y-e],[x1,y-e],[x1,y+e],[x0,y+e]],palo=x=>[[x-e,-e],[x+e,-e],[x+e,h+e],[x-e,h+e]]
 const panza=(y0,y1,x=w)=>cinta([[e,y1],...arco(x-rr,y1-Math.min(rr,(y1-y0)/2),rr,Math.min(rr,(y1-y0)/2),90,0,q),...arco(x-rr,y0+Math.min(rr,(y1-y0)/2),rr,Math.min(rr,(y1-y0)/2),0,-90,q),[e,y0]],g)
 switch(c){
  case 'O':return [w,cinta(izq,g,true)]
  case 'B':return [w,[palo(0),...panza(h*.52,h,w*.92),...panza(0,h*.52)]]
  case 'C':return [w,cinta([[w,h*.66],...izq,[w,h*.34]],g)]
  case 'D':return [w,[palo(0),...panza(0,h)]]
  case 'E':return [w*.86,[palo(0),barra(e,w*.86,h),barra(e,w*.8,h*.52),barra(e,w*.86,0)]]
  case 'F':return [w*.84,[palo(0),barra(e,w*.84,h),barra(e,w*.76,h*.5)]]
  case 'G':return [w,[...cinta([[w,h*.7],...izq.slice(0,-1),[w,rr],[w,h*.46]],g),barra(w*.5,w+e,h*.46)]]
  case 'I':return [0,[palo(0)]]
  case 'L':return [w*.8,[palo(0),barra(e,w*.8,0)]]
  case 'T':return [w*.94,[barra(-e*.4,w*.94+e*.4,h),[[w*.47-e,-e],[w*.47+e,-e],[w*.47+e,h-e],[w*.47-e,h-e]]]]
  case 'R':return [w,[palo(0),...panza(h*.46,h),[[w*.42-e*.4,h*.46-e],[w*.42+g*.9,h*.46-e],[w+e*1.1,-e],[w-g*1.05,-e]].reverse()]]
  case 'P':return [w,[palo(0),...panza(h*.44,h)]]
  case 'N':return [w,[palo(0),palo(w),[[-e,h+e],[-e+g*1.15,h+e],[w+e,-e],[w+e-g*1.15,-e]].reverse()]]
  case 'M':return [w*1.3,[palo(0),palo(w*1.3),[[-e,h+e],[-e+g*1.15,h+e],[w*.65+e*1.1,h*.2],[w*.65-e*1.1,h*.2]].reverse(),[[w*1.3+e-g*1.15,h+e],[w*1.3+e,h+e],[w*.65+e*1.1,h*.2],[w*.65-e*1.1,h*.2]].reverse()]]
  case 'A':return [w*1.06,[[[-e,-e],[e*1.1,-e],[w*.53+e*.55,h+e],[w*.53-e*1.1,h+e]],[[w*1.06-e*1.1,-e],[w*1.06+e,-e],[w*.53+e*1.1,h+e],[w*.53-e*.55,h+e]],barra(w*.2,w*.86,h*.26)]]
  case 'S':{const k=h*.5;return [w,cinta([[w,h*.74],...arco(w-rr,h-rr,rr,rr,0,90,q),...arco(rr,h-rr,rr,rr,90,180,q),...arco(rr,k+rr,rr,rr,180,270,q),...arco(w-rr,k-rr,rr,rr,90,0,q),...arco(w-rr,rr,rr,rr,0,-90,q),...arco(rr,rr,rr,rr,270,180,q),[0,h*.26]],g)]}
  case 'W':return [w*1.4,[[[-e,h+e],[e*.5,-e],[e*2.6,-e],[e,h+e]],[[e*.6,-e],[e*2.6,-e],[w*.7+e*.8,h+e],[w*.7-e*.8,h+e]],[[w*1.4-e*2.6,-e],[w*1.4-e*.6,-e],[w*.7+e*.8,h+e],[w*.7-e*.8,h+e]],[[w*1.4-e*2.6,-e],[w*1.4-e*.5,-e],[w*1.4+e,h+e],[w*1.4-e,h+e]]]]
  case '&':return [w,[...cinta(arco(w*.44,h*.76,w*.27,h*.24,-60,240,8),g),...cinta([[w*.3,h*.56],[w,0]],g),...cinta([[w*.56,h*.56],...arco(w*.42,h*.24,w*.42,h*.26,120,300,8),[w,h*.42]],g)]]
 }
 return [w*.5,[]]
}
export function palabra(t,color,{w,h,g,r=w*.4,aire=g*.75,curva=0}){
 const piezas=[];let x=0
 for(const c of t){
  if(c===' '){x+=w*.75;continue}
  const [a,l]=letra(c,w,h-g,g,r)
  piezas.push([x+g/2,l]);x+=a+g+aire
 }
 const total=x-aire
 return piezas.flatMap(([d,l])=>l.map(p=>[color,p.map(([u,v])=>{const X=u+d-total/2;return [X,v+g/2+curva*(1-(2*X/total)**2)]})]))
}
const mover=(l,x,y,k=1)=>l.map(([c,p])=>[c,p.map(([u,v])=>[u*k+x,v*k+y])])
const rect=(x0,x1,y0,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]]
const disco=(c,x,y,r,n=14)=>Array.from({length:n/2-1},(_,i)=>{const P=k=>[x+r*cos(k*2*PI/n+PI/n),y+r*sin(k*2*PI/n+PI/n)];return [c,[P(i),P(i+1),P(n-2-i),P(n-1-i)]]})

// «—GE—» de Gran Estación: G y E muy anchas, de verticales gordas, unidas por la barra del medio que sigue
// a los dos lados. Debajo, CENTRO COMERCIAL en letra angosta del mismo ancho total.
export function logoGE(color,claro=false){
 const g=.17,H=1-g,arriba=(x,W)=>[[x+W,H],...arco(x+.2,H-.2,.2,.2,90,180,4),...arco(x+.2,.2,.2,.2,180,270,4),[x+W,0]]
 const c=p=>[color,p.map(([x,y])=>[x-1.33,y+g/2+.86])]
 const l=[...cinta(arriba(0,1.12),g),rect(1.12-.2,1.12,0,H/2),
  ...cinta(arriba(1.5,1.18),g),
  // Verticales reforzadas por dentro y barra continua.
  rect(0,g*.8,.05,H-.05),rect(1.5,1.5+g*.8,.05,H-.05),
  rect(.48,2.42,H/2-.065,H/2+.065),rect(2.74,3.62,H/2-.055,H/2+.055),rect(-.96,-.12,H/2-.055,H/2+.055)].map(c)
 return [...l,...palabra('CENTRO COMERCIAL',color,claro?{w:.165,h:.5,g:.058,r:.075}:{w:.165,h:.56,g:.082,r:.07,aire:.05})]
}
// «éxito»: minúsculas redondas y pesadas; el punto de la i cuelga debajo, en rojo.
export function logoExito(){
 const n='#161513',g=.23,r=.29,o=[]
 const pon=(x,l)=>o.push(...l.map(p=>[n,p.map(([u,v])=>[u+x,v])]))
 pon(0,[...cinta(arco(.31,.4,r,r+.01,0,318,16),.22),rect(.06,.71,.31,.46)]);pon(0,[[[.26,.86],[.44,.86],[.62,1.13],[.38,1.13]]])
 pon(.74,[[[0,0],[.29,0],[.76,.8],[.47,.8]],[[.47,0],[.76,0],[.29,.8],[0,.8]]])
 pon(1.62,[rect(0,g,0,.8)])
 pon(1.98,[rect(.1,.33,.28,1.06),...cinta(arco(.42,.31,.205,.2,180,290,6),g),rect(-.02,.58,.61,.8)])
 pon(2.68,cinta(arco(.36,.4,.3,.3,0,342,18),g,true))
 o.push(...disco('#d3202b',1.735,-.2,.15))
 return mover(o,-1.7,.36)
}
// Cine Colombia: dos C gruesas; la segunda entra en la boca de la primera.
export function logoCC(color){
 const c=(x,y)=>cinta(arco(x,y,.36,.36,42,318,16),.2).map(p=>[color,p])
 return [...c(-.3,.56),...c(.33,.46)]
}
export const logoCine=color=>[...mover(logoCC(color),0,.62,1.25),...palabra('CINE COLOMBIA','#33405f',{w:.13,h:.36,g:.06,r:.05,aire:.045})]
// «A C» con remates de la esquina de la Carrera 60. Las palabritas que las cruzan no se leen en la foto.
export function logoAC(color){
 const l=[[[0,.06],[.07,.06],[.42,1],[.37,1]],[[.62,.06],[.8,.06],[.46,1],[.36,1]],rect(.17,.62,.34,.39),rect(-.1,.2,0,.06),rect(.5,.92,0,.06)]
 const f=arco(1.62,.52,.5,.52,40,320,16),d=arco(1.67,.52,.4,.47,40,320,16)
 for(let i=0;i<16;i++)l.push([f[i],f[i+1],d[i+1],d[i]])
 l.push(rect(1.98,2.02,.72,1.03),rect(1.98,2.02,.02,.26))
 return l.map(p=>[color,p.map(([x,y])=>[x-.98,y])])
}
// Farmatodo: molinete de cuatro pétalos en cuadro celeste y nombre en mayúsculas anchas.
export function logoFarmatodo(){
 const b='#f1f4f6',o=[['#2f8fe0',rect(-3.95,-2.75,-.12,1.08)]]
 for(let k=0;k<4;k++){
  const a=k*PI/2+PI/4,P=(r,t)=>[-3.35+r*cos(a+t),.48+r*sin(a+t)]
  o.push([b,[P(.04,0),P(.3,-.5),P(.5,-.16),P(.46,.16)]],[b,[P(.04,0),P(.46,.16),P(.3,.42)]])
 }
 return [...o,...mover(palabra('FARMATODO',b,{w:.5,h:.86,g:.17,r:.24,aire:.06}),.68,.02)]
}
// Dislicores: nombre angosto en arco ascendente, con «MEGA STORE» debajo entre dos guiones.
export function logoDislicores(){
 const b='#e4e2dc',l=[...mover(palabra('DISLICORES',b,{w:.3,h:.95,g:.1,r:.12,aire:.13,curva:.16}),0,.62),...mover(palabra('MEGA STORE',b,{w:.15,h:.38,g:.065,r:.05,aire:.045}),0,0)]
 l.push([b,rect(-1.42,-1.24,.16,.2)],[b,rect(1.24,1.42,.16,.2)])
 // Sube hacia la cumbrera del tejado.
 return l.map(([c,p])=>[c,p.map(([x,y])=>[x,y+x*.13])])
}
export const logoCrepes=()=>palabra('CREPES & WAFFLES','#e9e4da',{w:.36,h:.62,g:.085,r:.18,aire:.13})
// Pone un logo en una cara: P(s,y) da el punto del mundo, con s de izquierda a derecha según se mira.
// Las piezas de más de cuatro lados no existen; la cara siempre sale hacia la calle.
export function poner(b,logo,P,s,y,k){
 for(const [c,p] of logo){
  const a=p.reduce((t,[u,v],i)=>{const [m,n]=p[(i+1)%p.length];return t+u*n-m*v},0)
  if(Math.abs(a)<1e-5)continue
  b.face('solid',(a>0?p:[...p].reverse()).map(([u,v])=>P(s+u*k,y+v*k)),parseInt(c.slice(1),16))
 }
}
