// Línea 1 terminada, como se dibuja en las celdas cuando el metro está activado: estaciones con andenes laterales, puertas de
// andén, cubierta, pasarelas, escaleras, ascensores y edificios de acceso por pisos. El patio taller de El Corzo es de patioTaller.js.
// La planta y las cotas son de metroLinea.js; las primitivas, de metro.js. Cotas absolutas: metro.js descuenta el relieve.
import {asegurar,BORDE,PUERTAS,PASO,COCHES,ALTO_PISO} from './metroLinea.js'
import {bloque,barra,texto} from './metro.js'
const {abs,ceil,cos,floor,max,min,sin,PI}=Math

const granito='#c3beb4',borde='#d9a92c',hormigon='#a8a296',cubierta='#e3e0d8',techoArriba='#8e989b',vidrio='#5f7f88',vidrioClaro='#88a7ae'
const acero='#5d6467',rojo='#c8202e',blanco='#ecebe5',grisOscuro='#3b4144',madera='#9b7a55',verde='#2f7b5a',piso='#b8b2a6'

// Punto del marco de una estación: [x, y, z].
const P=(M,s,l,y)=>{const [x,z]=M.xz(s,l);return [x,y,z]}
const cara=(b,c,pts,m='solid')=>b.face(m,pts,c)
// Caja alineada con el marco.
function caja(b,M,c,s0,s1,l0,l1,y0,y1,m='solid',sinTapa=false){
 const a=P(M,s0,l0,y0),bq=P(M,s1,l0,y0),cq=P(M,s1,l1,y0),d=P(M,s0,l1,y0)
 const A=P(M,s0,l0,y1),B=P(M,s1,l0,y1),C=P(M,s1,l1,y1),D=P(M,s0,l1,y1)
 if(!sinTapa)cara(b,c,[A,B,C,D],m)
 cara(b,c,[d,cq,bq,a],m)
 cara(b,c,[a,bq,B,A],m);cara(b,c,[cq,d,D,C],m);cara(b,c,[bq,cq,C,B],m);cara(b,c,[d,a,A,D],m)
}
// Losa inclinada a lo largo de s: tapa y canto.
function losaS(b,M,c,s0,s1,l0,l1,y0,y1,grueso=.35,m='solid'){
 const T=[P(M,s0,l0,y0),P(M,s1,l0,y1),P(M,s1,l1,y1),P(M,s0,l1,y0)]
 cara(b,c,T,m)
 cara(b,'#9f998d',T.map(([x,y,z])=>[x,y-grueso,z]).reverse(),m)
 for(const [i,j] of [[0,1],[1,2],[2,3],[3,0]])cara(b,'#9f998d',[T[i],T[j],[T[j][0],T[j][1]-grueso,T[j][2]],[T[i][0],T[i][1]-grueso,T[i][2]]],m)
}
// Escalera de huellas y contrahuellas entre dos cotas, a lo largo de s, en l0..l1.
function escalera(b,M,s0,s1,l0,l1,y0,y1,n){
 if(n<2){losaS(b,M,granito,s0,s1,l0,l1,y0,y1,.3);return}
 const k=max(2,ceil(abs(y1-y0)/.17)),ds=(s1-s0)/k,dy=(y1-y0)/k
 for(let i=0;i<k;i++){
  const a=s0+ds*i,y=y0+dy*(i+(dy>0?1:0))
  cara(b,granito,[P(M,a,l0,y),P(M,a+ds,l0,y),P(M,a+ds,l1,y),P(M,a,l1,y)])
  const yc=y0+dy*i,yd=y0+dy*(i+1),sc=dy>0?a:a+ds
  cara(b,'#a39d91',[P(M,sc,l0,min(yc,yd)),P(M,sc,l1,min(yc,yd)),P(M,sc,l1,max(yc,yd)),P(M,sc,l0,max(yc,yd))])
 }
 // Fondo y pasamanos.
 cara(b,'#9f998d',[P(M,s0,l1,y0-.3),P(M,s1,l1,y1-.3),P(M,s1,l0,y1-.3),P(M,s0,l0,y0-.3)])
 for(const l of [l0+.05,l1-.05]){
  barra(b,acero,P(M,s0,l,y0+.95),P(M,s1,l,y1+.95),.028)
  cara(b,vidrioClaro,[P(M,s0,l,y0+.05),P(M,s1,l,y1+.05),P(M,s1,l,y1+.9),P(M,s0,l,y0+.9)])
 }
}
const signo=(b,M,txt,s,l,y,giro,n,fondo=rojo,alto=.62)=>{
 const [x,,z]=P(M,s,l,y),w=txt.length*.22+.4
 bloque(b,'solid',fondo,x,y,z,w,alto,.07,giro)
 if(n===2){const u=sin(giro)*.05,v=cos(giro)*.05;for(const k of [1,-1])texto(b,txt,x-u*k,y,z+v*k,giro,.036,blanco)}
}
const rotulo=t=>t.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g,'')
// Centros de las puertas de un tren detenido en la estación (los dos sentidos paran centrados).
let vanos=null
const vanosPuerta=()=>{if(!vanos){vanos=[];for(let k=0;k<COCHES;k++){const c=(k+.5)*PASO-COCHES*PASO/2;for(const d of PUERTAS)vanos.push(c+d)}}return vanos}

// Huecos en una franja l0..l1 (en |l|) de un andén: tramos de s libres entre s0 y s1.
function libres(s0,s1,huecos){
 let r=[[s0,s1]]
 for(const [u,v] of huecos)r=r.flatMap(([p,q])=>v<=p||u>=q?[[p,q]]:[[p,u],[v,q]].filter(([x,y])=>y-x>.05))
 return r
}
// ---------- Estación: un tramo de andén de desde..hasta (s absoluto) ----------
export function* dibujarTramoEstacion(b,i,desde,hasta,n){
 const e=asegurar(i),M=e.M,s0=desde-e.centro,s1=hasta-e.centro,y=e.yA,W=e.ancho
 // Andenes, con los huecos de las escaleras que suben del mezzanine.
 for(const m of [-1,1]){
  const huecos=e.escaleras.filter(q=>q.lado===m).map(q=>[abs(q.l0)<abs(q.l1)?abs(q.l0):abs(q.l1),abs(q.l0)<abs(q.l1)?abs(q.l1):abs(q.l0),q.s0,q.s1])
  const cortes=[...new Set([BORDE,W,...huecos.flatMap(([a,d])=>[a,d]).filter(v=>v>BORDE&&v<W)])].sort((a,d)=>a-d)
  for(let k=0;k+1<cortes.length;k++){
   const a=cortes[k],d=cortes[k+1],c=(a+d)/2
   for(const [u,v] of libres(s0,s1,huecos.filter(([p,q])=>c>p&&c<q).map(([,,u,v])=>[u,v])))
    // En tramos de 5 m para seguir el tablero, que no es recto.
    for(let w=u;w<v-.01;w+=5){const q=min(v,w+5);losaS(b,M,granito,w,q,m*a,m*d,y(w),y(q),.9)}
  }
  // Franja táctil amarilla y puertas de andén de media altura, con los vanos frente a las puertas del tren.
  if(n){
   cara(b,borde,[P(M,s0,m*BORDE,y(s0)+.006),P(M,s1,m*BORDE,y(s1)+.006),P(M,s1,m*(BORDE+.6),y(s1)+.006),P(M,s0,m*(BORDE+.6),y(s0)+.006)])
   const l=m*(BORDE+.08)
   let a=s0
   const cierra=(u,v)=>{if(v-u<.05)return;cara(b,vidrio,[P(M,u,l,y(u)+.05),P(M,v,l,y(v)+.05),P(M,v,l,y(v)+1.55),P(M,u,l,y(u)+1.55)]);if(n===2)barra(b,acero,P(M,u,l,y(u)+1.58),P(M,v,l,y(v)+1.58),.035)}
   for(const c of vanosPuerta()){if(c+.8<s0||c-.8>s1)continue;cierra(a,max(a,min(s1,c-.8)));a=min(s1,c+.8)
    if(n===2&&c>s0&&c<s1)for(const k of [-.8,.8])bloque(b,'solid',acero,...P(M,c+k,l,y(c)+.82),.09,1.6,.12,M.a)}
   cierra(a,s1)
  }
  // Fachada de la nave: antepecho y lamas verticales de aluminio con aberturas (ventilación natural, sin vidrio),
  // abierta donde llega la pasarela de un edificio.
  const bocas=e.puentes.filter(q=>(q.l0+q.l1)*m>0).map(q=>[q.s0,q.s1])
  for(const [u,v] of libres(s0,s1,bocas)){
   losaS(b,M,hormigon,u,v,m*W,m*(W+.25),y(u)+1.1,y(v)+1.1,1.1)
   if(n)for(let c=ceil(u/.9)*.9;c<v;c+=n===2?.9:1.8)bloque(b,'solid',n===2&&((c/.9)|0)%7===0?rojo:'#d9dcdc',...P(M,c,m*(W+.12),(y(c)+1.1+y(c)+5.4)/2),.08,4.3,.42,M.a+PI/2)
  }
 }
 // Cubierta metálica liviana de lado a lado, con franjas abiertas para la ventilación y la claraboya al centro.
 const arco=n===2?10:n?6:4,R=W+.6,alto=s=>y(s)+5.4
 const curva=j=>{const t=-1+2*j/arco;return [t*R,2.2*(1-t*t)]}
 for(let j=0;j<arco;j++){
  const [l0,h0]=curva(j),[l1,h1]=curva(j+1),claro=n&&abs(l0+l1)<R*.25,abierto=n&&(j===1||j===arco-2)
  if(abierto)continue
  cara(b,claro?vidrioClaro:cubierta,[P(M,s0,l0,alto(s0)+h0),P(M,s0,l1,alto(s0)+h1),P(M,s1,l1,alto(s1)+h1),P(M,s1,l0,alto(s1)+h0)])
  cara(b,techoArriba,[P(M,s1,l0,alto(s1)+h0+.18),P(M,s1,l1,alto(s1)+h1+.18),P(M,s0,l1,alto(s0)+h1+.18),P(M,s0,l0,alto(s0)+h0+.18)])
 }
 for(let s=ceil((s0+e.medio)/9)*9-e.medio;s<=s1;s+=9){
  for(const m of [-1,1])bloque(b,'solid',blanco,...P(M,s,m*(W-.2),(y(s)+alto(s))/2),.3,alto(s)-y(s),.3,M.a)
  if(n)for(let j=0;j<arco;j++){const [l0,h0]=curva(j),[l1,h1]=curva(j+1);barra(b,blanco,P(M,s,l0,alto(s)+h0-.12),P(M,s,l1,alto(s)+h1-.12),.08)}
 }
 // Letreros con el nombre, colgados sobre cada andén, mirando a las vías.
 const nombre='METRO  '+rotulo(e.nombre)
 if(n)for(const c of [-48,0,48])if(c>=s0&&c<s1)for(const m of [-1,1])signo(b,M,nombre,c,m*(BORDE+.9),y(c)+3.2,M.a+(m>0?0:PI),n)
 yield
}
// Pasarela liviana y aireada del edificio a la nave, a nivel del andén: piso, antepecho de vidrio, postes y cubierta.
function pasarela(b,e,q,n){
 const M=e.M,{s0,s1,l0,l1}=q,y=q.y0
 caja(b,M,piso,s0,s1,l0,l1,y-.4,y)
 caja(b,M,techoArriba,s0-.2,s1+.2,l0,l1,y+3,y+3.2)
 for(const s of [s0,s1]){
  caja(b,M,acero,s-.04,s+.04,l0,l1,y+1.02,y+1.1)
  if(n)cara(b,vidrioClaro,[P(M,s,l0,y+.05),P(M,s,l1,y+.05),P(M,s,l1,y+1.02),P(M,s,l0,y+1.02)])
  for(let l=min(l0,l1);l<=max(l0,l1);l+=3)caja(b,M,blanco,s-.07,s+.07,l-.07,l+.07,y,y+3)
 }
}
// Escalera eléctrica: peldaños, balaustradas de vidrio, pasamanos negros y peines en las puntas.
function electrica(b,M,s0,s1,l0,l1,y0,y1,n){
 const a=min(l0,l1)+.1,d=max(l0,l1)-.1
 losaS(b,M,'#8f9496',s0,s1,a,d,y0,y1,.6)
 if(n===2){const k=max(2,ceil(abs(y1-y0)/.2));for(let i=1;i<k;i++){const s=s0+(s1-s0)*i/k,yy=y0+(y1-y0)*i/k+.005;cara(b,'#5d6265',[P(M,s-.03,a,yy),P(M,s+.03,a,yy),P(M,s+.03,d,yy),P(M,s-.03,d,yy)])}}
 for(const l of [a,d]){
  if(n)cara(b,vidrioClaro,[P(M,s0,l,y0+.1),P(M,s1,l,y1+.1),P(M,s1,l,y1+.95),P(M,s0,l,y0+.95)])
  barra(b,'#1b1d1e',P(M,s0,l,y0+1),P(M,s1,l,y1+1),.045)
  caja(b,M,'#c9ccce',s0-.04,s0+.04,l-.08,l+.08,y0,y0+1)
  caja(b,M,'#c9ccce',s1-.04,s1+.04,l-.08,l+.08,y1,y1+1)
 }
 for(const [s,yy] of [[s0,y0],[s1,y1]])caja(b,M,acero,s-.6,s+.6,a,d,yy,yy+.02)
}
// Ascensor: estructura de perfiles de acero y vidrio, con la cabina y sus puertas en cada piso.
function ascensor(b,M,q,pisos,n){
 const r=.95,y0=pisos[0],y1=pisos.at(-1)+2.6
 for(const ds of [-r,r])for(const dl of [-r,r])caja(b,M,'#3c4447',q.s+ds-.06,q.s+ds+.06,q.l+dl-.06,q.l+dl+.06,y0,y1)
 for(const yy of [...pisos.map(v=>v+2.45),y1]){caja(b,M,'#3c4447',q.s-r,q.s+r,q.l-r-.06,q.l-r+.06,yy,yy+.12);caja(b,M,'#3c4447',q.s-r,q.s+r,q.l+r-.06,q.l+r+.06,yy,yy+.12)}
 // Cabina en el primer piso: piso, techo, laterales de vidrio y puertas de acero.
 caja(b,M,'#cfd3d4',q.s-.85,q.s+.85,q.l-.85,q.l+.85,y0,y0+.06)
 caja(b,M,'#cfd3d4',q.s-.85,q.s+.85,q.l-.85,q.l+.85,y0+2.3,y0+2.4)
 if(n)for(const yy of pisos){caja(b,M,'#9aa1a3',q.s-.9,q.s-.8,q.l-.55,q.l+.55,yy,yy+2.2);caja(b,M,'#3c4447',q.s-.93,q.s-.88,q.l-.6,q.l+.6,yy+2.2,yy+2.35)}
}

// ---------- Edificios de acceso ----------
// Fachadas: obra gris con murales e imágenes de color de gran formato (diseño aprobado para las 16 estaciones) y franjas de vidrio.
const MURAL=[['#f2c230','#c8202e','#2a6fb3'],['#2f8f4e','#f2c230','#e8722c'],['#c8202e','#7b3f98','#f2c230'],['#2a6fb3','#4cb6c9','#f2c230']]
export function* dibujarAccesos(b,i,n){
 const e=asegurar(i),M=e.M,paleta=MURAL[i%MURAL.length]
 for(const a of e.accesos){
  const {s0,s1,l0,l1}=a,arriba=a.mezz?a.yV:a.yA,top=arriba+ALTO_PISO
  // Losas de cada piso con su cielo raso, con los huecos de las escaleras.
  for(const [,yy] of a.niveles){
   // Hueco de cada tramo que llega a este piso: escalera fija (l±.8) y eléctrica al lado.
   const huecos=a.tramos.filter(t=>abs(max(t.y0,t.y1)-yy)<.05).map(t=>[min(t.s0,t.s1),max(t.s0,t.s1),min(t.l-.8,t.l+t.lado*1.95),max(t.l+.8,t.l+t.lado*1.95)])
   const ls=[...new Set([l0,l1,...huecos.flatMap(([,,p,q])=>[p,q]).map(v=>max(l0,min(l1,v)))])].sort((x,z)=>x-z)
   for(let k=0;k+1<ls.length;k++){
    const c=(ls[k]+ls[k+1])/2
    for(const [u,v] of libres(s0,s1,huecos.filter(([,,p,q])=>c>p&&c<q).map(([u,v])=>[u,v])))caja(b,M,yy===a.y1?'#b4ada0':piso,u,v,ls[k],ls[k+1],yy-.3,yy)
   }
   yield
  }
  caja(b,M,techoArriba,s0-.3,s1+.3,l0-.3,l1+.3,top,top+.45)
  const pisos=[a.y1,...a.niveles.slice(1).map(([,y])=>y),top]
  for(const [eje,v,lim0,lim1,adentro] of [['s',s0,l0,l1,1],['s',s1,l0,l1,-1],['l',l0,s0,s1,1],['l',l1,s0,s1,-1]]){
   const pt=(t,h)=>eje==='s'?P(M,v,t,h):P(M,t,v,h),pi=(t,h)=>eje==='s'?P(M,v+adentro*.12,t,h):P(M,t,v+adentro*.12,h)
   const calle=eje==='l'&&abs(v-(a.m>0?l0:l1))<.01||a.mezz
   for(let k=0;k+1<pisos.length;k++){
    const y0=pisos[k],y1=pisos[k+1]
    let huecos=[]
    const p=a.puerta
    if(k===0&&p.eje===eje&&abs(v-(eje==='s'?p.s:p.l))<.01){const c=eje==='s'?p.l:p.s;huecos.push([c-1.8,c+1.8,y0+2.6])}
    if(!a.mezz&&abs(y0-a.yA)<.01&&eje==='l'&&abs(v-(a.m>0?l0:l1))<.01)huecos.push([a.sb-1.8,a.sb+1.8,y0+3])
    let t=lim0
    // Módulos de 3 m: franja de vidrio en cada piso y, en los muros, paños de mural que arman figuras grandes de color.
    const panel=(u,w)=>{if(w-u<.05)return
     cara(b,hormigon,[pt(u,y0),pt(w,y0),pt(w,y0+.5),pt(u,y0+.5)])
     for(let c=u;c<w-.01;c+=3){
      const d=min(w,c+3),j=floor((c-lim0)/3),vid=calle?(j+k)%3===0:(j+k)%4===0
      const color=n?paleta[floor((j*.6+k*1.3+(eje==='s'?2:0))%3)]:'#a49c90'
      cara(b,vid?(n?vidrio:'#6e858a'):color,[pt(c,y0+.5),pt(d,y0+.5),pt(d,y1-.3),pt(c,y1-.3)])
     }
     cara(b,hormigon,[pt(u,y1-.3),pt(w,y1-.3),pt(w,y1),pt(u,y1)])
     // Por dentro, muro claro con la franja de ventanas: el mural es solo de la fachada.
     if(n){cara(b,'#dcd8cf',[pi(u,y0),pi(w,y0),pi(w,y0+1.1),pi(u,y0+1.1)]);cara(b,'#dcd8cf',[pi(u,y1-1),pi(w,y1-1),pi(w,y1-.3),pi(u,y1-.3)])
      for(let c=u;c<w-.01;c+=3){const d=min(w,c+3),j=floor((c-lim0)/3),vid=calle?(j+k)%3===0:(j+k)%4===0;cara(b,vid?vidrio:'#dcd8cf',[pi(c,y0+1.1),pi(d,y0+1.1),pi(d,y1-1),pi(c,y1-1)])}}}
    for(const [u,w,h] of huecos){panel(t,u);cara(b,hormigon,[pt(u,h),pt(w,h),pt(w,y1),pt(u,y1)]);t=w}
    panel(t,lim1)
   }
  }
  yield
  // Calle: letrero de la entrada, taquilla y punto de información.
  const p=a.puerta,afuera=a.mezz?[p.s-.4,p.l]:[p.s,p.l-a.m*.4],giro=a.mezz?M.a+PI/2:M.a+(a.m>0?PI:0)
  signo(b,M,'METRO  '+rotulo(e.nombre),afuera[0],afuera[1],a.y1+3.3,giro,n)
  if(n){
   const [ts,tl]=a.mezz?[s0+6,l1-2]:[(s0+s1)/2+6,a.m>0?l0+2.5:l1-2.5]
   caja(b,M,madera,ts-1.6,ts+1.6,tl-.5,tl+.5,a.y1,a.y1+1.1)
   // Vestíbulo o mezzanine: torniquetes en fila, taquilla y máquinas de recarga.
   const yv=a.yV,fs=a.mezz?s0+12:(s0+s1)/2+5,lc=a.mezz?(l0+l1)/2+3:(a.m>0?l0+4:l1-4),ancho=4
   for(let k=0;k<=4;k++){const l=lc-ancho/2+k*ancho/4;caja(b,M,acero,fs-.45,fs+.45,l-.1,l+.1,yv,yv+1.05)}
   caja(b,M,'#cfd4d6',fs-.06,fs+.06,lc-ancho/2,lc+ancho/2,yv+1.05,yv+1.1)
   for(const k of [0,1])caja(b,M,verde,fs+2+k*1.3,fs+2.8+k*1.3,lc+ancho/2+.3,lc+ancho/2+.9,yv,yv+1.7)
   if(n===2){
    signo(b,M,a.mezz?'NIVEL 2  MEZZANINE':'NIVEL 2  VESTIBULO',fs,lc,yv+2.6,M.a+PI/2,n,grisOscuro,.5)
    signo(b,M,'NIVEL 1  CALLE',(s0+s1)/2,(l0+l1)/2,a.y1+2.6,M.a+PI/2,n,grisOscuro,.5)
    if(!a.mezz)signo(b,M,'NIVEL 3  ANDEN',a.sb,(l0+l1)/2,a.yA+2.6,M.a+PI/2,n,grisOscuro,.5)
   }
  }
  // Escaleras fijas y eléctricas entre los pisos.
  for(const t of a.tramos){escalera(b,M,t.s0,t.s1,t.l-.8,t.l+.8,t.y0,t.y1,n);electrica(b,M,t.s0,t.s1,t.l+t.lado*.85,t.l+t.lado*1.95,t.y0,t.y1,n)}
  ascensor(b,M,a.asc,a.niveles.map(([,y])=>y),n)
  if(!a.mezz)pasarela(b,e,e.puentes.find(q=>q.acceso===a),n)
  yield
 }
}
