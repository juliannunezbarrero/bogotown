// Interior de la T1 · escaleras eléctricas y fijas. Lo que se mueve (peldaños)
// está en elDoradoMovil.js. El pavimento se corta alrededor de cada cuerpo, así
// ningún piso pasa por encima de los peldaños ni compite con ellos en profundidad.
import {F1,F2,rampas,descansoEsquina,cotaBanda,cierreBajo,PEINE,BALAUSTRADA,CUERPO,MEDIO} from './elDoradoPlano.js'
import {blanco,crema,acero,porcelana,cartel,vidrioClaro} from './elDoradoPiezas.js'
import {ACABADO} from './elDoradoLuz.js'
import {marco,pieza,puertaServicio,disco,torno,cromo,frio,calido} from './elDoradoDetalle.js'
const {PI,cos,sin,hypot,max,min,ceil,round}=Math
const DENTRO=.51,ALTO=.17,REMATE=BALAUSTRADA-.1,ARCO=.36,goma=0x15171a,amarillo=0xe2b32a
const en=r=>(s,d,y)=>[r.a[0]+r.u*s-r.v*d,y,r.a[1]+r.v*s+r.u*d]
// Huecos del piso de Llegadas bajo el embarque de cada eléctrica.
export const fosos=()=>rampas.filter(r=>r.sube).map(r=>{const p=en(r);return [[-CUERPO,-MEDIO],[1.2,-MEDIO],[1.2,MEDIO],[-CUERPO,MEDIO]].map(([s,d])=>{const q=p(s,d,0);return [q[0],q[2]]})})

function* eléctrica(o,R,r,vecina){
 // vecina: lado (+1 o -1) donde está la otra banda de la pareja.
 const p=en(r),H=s=>cotaBanda(r,s),l=r.l,x=cierreBajo(r),lat=[-r.v,0,r.u],dir=[r.u,0,r.v]
 const S=[-CUERPO,-REMATE,-.4,-.13,.13,.4,2,3.5,x,6.7,8.4,l-.4,l-.13,l+.13,l+.4,l+REMATE,l+CUERPO]
 const fondo=s=>s<=x?F1:H(s)-.95
 const vidrio={luz:[1,1,1,1],...vidrioClaro}
 for(const z of [-1,1]){
  const L=lat.map(k=>k*z),I=L.map(k=>-k),w=vecina===z
  for(let i=1;i<S.length;i++){
   const a=S[i-1],b=S[i],A=H(a),B=H(b),m=(B-A)/(b-a),q=1/hypot(1,m),sube=[-dir[0]*m*q,q,-dir[2]*m*q]
   const franja=(d0,h0,d1,h1,n,color)=>o.cara('muro',[p(a,d0*z,A+h0),p(b,d0*z,B+h0),p(b,d1*z,B+h1),p(a,d1*z,A+h1)],n,color)
   o.acabado=ACABADO.metal
   // Zócalo junto al peldaño, chaflán y cubierta de acero.
   franja(DENTRO,-.14,DENTRO,.10,I,0x8f9698);franja(DENTRO,.10,.565,ALTO,[I[0]*.79,.61,I[2]*.79],cromo)
   franja(.565,ALTO,w?.85:MEDIO,ALTO,sube,0xaeb4b5)
   if(!w){
    // Costado cerrado: hasta el piso mientras no se cabe debajo.
    o.acabado=ACABADO.laminado
    const f=a<x?F1:A-.95,g=b<=x?F1:B-.95
    for(const [k,j] of [[0,.5],[.5,1]])o.cara('muro',[p(a,MEDIO*z,f+(A+ALTO-f)*k),p(b,MEDIO*z,g+(B+ALTO-g)*k),p(b,MEDIO*z,g+(B+ALTO-g)*j),p(a,MEDIO*z,f+(A+ALTO-f)*j)],L,blanco)
   }
   // Cepillo de seguridad y luz bajo el pasamanos.
   o.fino=true;o.acabado=ACABADO.goma;franja(DENTRO-.012,.045,DENTRO-.004,.07,[I[0]*.7,.7,I[2]*.7],goma);o.fino=false
   if(a>=-REMATE-.01&&b<=l+REMATE+.01){
    o.cara('tabique',[p(a,.61*z,A+ALTO),p(b,.61*z,B+ALTO),p(b,.61*z,B+.89),p(a,.61*z,A+.89)],L,0xa9bdba,vidrio)
    o.acabado=ACABADO.luminoso;franja(.596,.872,.596,.888,I,frio)
   }
  }
  o.acabado=ACABADO.metal
  for(const [s,k] of [[-CUERPO,-1],[l+CUERPO,1]]){const y=H(s);o.cara('muro',[p(s,DENTRO*z,y),p(s,(w?.85:MEDIO)*z,y),p(s,(w?.85:MEDIO)*z,y+ALTO),p(s,DENTRO*z,y+ALTO)],dir.map(e=>e*k),cromo)}
  yield
  // Pasamanos continuo: recto arriba y media vuelta en cada punta.
  const via=[];for(let i=0;i<=8;i++){const a=PI*1.5-i/8*PI;via.push([-REMATE+ARCO*cos(a),F1+.56+ARCO*sin(a)])}
  for(const s of S)if(s>-REMATE+.01&&s<l+REMATE-.01)via.push([s,H(s)+.92])
  for(let i=0;i<=8;i++){const a=PI/2-i/8*PI;via.push([l+REMATE+ARCO*cos(a),F2+.56+ARCO*sin(a)])}
  const corte=[[.043,-.010],[.030,.022],[-.030,.022],[-.043,-.010],[-.022,-.026],[.022,-.026]]
  const norma=via.map((q,i)=>{const A=via[max(0,i-1)],B=via[min(via.length-1,i+1)],m=hypot(B[0]-A[0],B[1]-A[1]);return [-(B[1]-A[1])/m,(B[0]-A[0])/m]})
  o.acabado=ACABADO.goma
  for(let i=1;i<via.length;i++)for(let j=0;j<6;j++){
   const c=corte[j],d=corte[(j+1)%6],pt=(k,[e,f])=>p(via[k][0]+norma[k][0]*f,.61*z+e,via[k][1]+norma[k][1]*f)
   const e=(c[0]+d[0])/2,f=(c[1]+d[1])/2+.002,g=hypot(e,f*1.6)||1,n=norma[i]
   o.cara('muro',[pt(i-1,c),pt(i,c),pt(i,d),pt(i-1,d)],[lat[0]*e/g+dir[0]*n[0]*f*1.6/g,n[1]*f*1.6/g,lat[2]*e/g+dir[2]*n[0]*f*1.6/g],goma)
  }
  // Vidrio de las puntas.
  for(const [c,y,k] of [[-REMATE,F1,-1],[l+REMATE,F2,1]])o.cara('tabique',Array.from({length:9},(_,i)=>{const a=-PI/2+i/8*PI;return p(c+k*(ARCO-.02)*cos(a),.61*z,y+.56+(ARCO-.02)*sin(a))}),L,0xa9bdba,vidrio)
  yield
 }
 // Placas de acceso y peine, a ras: el piso está cortado debajo.
 for(const [e,k] of [[-CUERPO,1],[l+CUERPO,-1]]){
  const y=H(e),q=(a,b,w,h,c)=>o.cara('muro',[p(a,-w,h),p(b,-w,h),p(b,w,h),p(a,w,h)],[0,1,0],c),c=e+k*(CUERPO-PEINE)
  o.acabado=ACABADO.metal;q(e,c-k*.13,DENTRO,y,0x858b8d);q(c-k*.13,c,DENTRO,y,0xb7bcbd)
  o.fino=true
  q(e,e+k*.03,DENTRO,y+.003,0x55595b);q(c-k*.145,c-k*.13,DENTRO,y+.003,0x4a4e50)
  for(let i=0;i<17;i++){const d=-.48+i*.06;o.cara('muro',[p(c,d-.016,y+.007),p(c+k*.07,d-.007,y+.004),p(c+k*.07,d+.007,y+.004),p(c,d+.016,y+.007)],[0,1,0],amarillo)}
  for(const z of [-1,1]){
   const f=(a,b,d0,d1,h,c)=>o.cara('muro',[p(a,d0*z,y+h),p(b,d0*z,y+h),p(b,d1*z,y+h),p(a,d1*z,y+h)],[0,1,0],c);f(c-k*.13,c,.43,.51,.004,amarillo)
  }
  // Parada de emergencia sobre la cubierta y pictograma en la punta.
  const z=k,[bu,,bv]=p(e+k*.16,.645*z,y);torno(o,bu,bv,[[.05,y+ALTO],[.05,y+ALTO+.02],[.0001,y+ALTO+.02]],0xe7c22f,8);torno(o,bu,bv,[[.03,y+ALTO+.02],[.03,y+ALTO+.045],[.0001,y+ALTO+.05]],0xd0211c,8)
  const [cu,,cv]=p(e-k*.004,.62*z,y),entra=(k>0)===(r.sube>0);cartel(o,cu,y+.085,cv,Math.atan2(-r.v*k,-r.u*k),.13,.13,R.picto(entra?'eléctrica':'parada'),false)
  o.fino=false
 }
 yield
 // Parte de abajo: revestimiento con juntas, luces y cierre con puerta de servicio.
 const d0=vecina===-1?-.85:-MEDIO,d1=vecina===1?.85:MEDIO
 o.acabado=ACABADO.laminado
 for(let i=1;i<S.length;i++){const a=S[i-1],b=S[i];if(a<x-.01)continue;const m=(H(b)-H(a))/(b-a),q=1/hypot(1,m);o.cara('muro',[p(a,d0,fondo(a+1e-6)),p(b,d0,fondo(b)),p(b,d1,fondo(b)),p(a,d1,fondo(a+1e-6))],[dir[0]*m*q,-q,dir[2]*m*q],0xdedcd5)}
 o.cara('muro',[p(l+CUERPO,d0,F2-.95),p(l+CUERPO,d1,F2-.95),p(l+CUERPO,d1,F2-.5),p(l+CUERPO,d0,F2-.5)],dir,blanco)
 o.cara('muro',[p(x,d0,F1),p(x,d1,F1),p(x,d1,H(x)-.95),p(x,d0,H(x)-.95)],dir,0xd2d0c8)
 {const [u,,v]=p(x,0,0);puertaServicio(o,R,marco(u,v,[r.u,r.v]),0,F1,{w:.8,h:1.78,color:0xc9c8c2,texto:'Cuarto de máquinas',ingles:'Machine room'})}
 o.fino=true
 if(vecina){
  const z=-vecina;o.acabado=ACABADO.metal
  for(let s=-.6;s<l+1;s+=1.6){const f=s<x?F1:H(s)-.95;o.cara('muro',[p(s,(MEDIO+.003)*z,f),p(s+.012,(MEDIO+.003)*z,f),p(s+.012,(MEDIO+.003)*z,H(s)+ALTO),p(s,(MEDIO+.003)*z,H(s)+ALTO)],lat.map(k=>k*z),0x8b9092)}
 }
 o.acabado=ACABADO.luminoso;for(const s of [6.4,8,9.6]){const [u,y,v]=p(s,0,H(s)-.965);disco(o,u,y,v,.09,-1,calido,8)}
 o.fino=false;o.acabado=ACABADO.liso;yield
}

function* fija(o,R,r){
 const p=en(r),l=r.l,h=s=>r.y0+(r.y1-r.y0)*max(0,min(1,s/l)),w=r.ancho/2,c=ceil((r.y1-r.y0)/.168),dh=(r.y1-r.y0)/c,ds=l/c,x=cierreBajo(r)
 const dir=[r.u,0,r.v],lat=[-r.v,0,r.u],m=(r.y1-r.y0)/l,q=1/hypot(1,m)
 for(let i=0;i<c;i++){
  const y=r.y0+dh*(i+1),a=i*ds,b=(i+1)*ds,f=(s0,s1,c)=>o.cara('muro',[p(s0,-w,y),p(s0,w,y),p(s1,w,y),p(s1,-w,y)],[0,1,0],c)
  // Huella de piedra, nariz antideslizante y contrahuella remetida.
  o.acabado=ACABADO.goma;f(a-.02,a+.035,0x3a3d3f);o.acabado=ACABADO.piedra;f(a+.035,b,0xb7b2a7)
  o.cara('muro',[p(a,-w,y-dh),p(a,w,y-dh),p(a,w,y-.03),p(a,-w,y-.03)],[-r.u,0,-r.v],0x9a968c)
  o.acabado=ACABADO.goma;o.cara('muro',[p(a-.02,-w,y-.03),p(a-.02,w,y-.03),p(a-.02,w,y),p(a-.02,-w,y)],[-r.u,0,-r.v],0x2e3133)
  if(i%12===11)yield
 }
 yield
 const tramos=[0,.2,.4,.6,.8,1].map(k=>k*l)
 for(const z of [-1,1]){
  const f=z*(w+.03),g=z*(w+.17),L=lat.map(k=>k*z),I=L.map(k=>-k),e=z*(w+.10)
  for(let i=1;i<tramos.length;i++){
   const [a,b]=[tramos[i-1],tramos[i]]
   o.acabado=ACABADO.laminado;o.cara('muro',[p(a,g,h(a)-.42),p(b,g,h(b)-.42),p(b,g,h(b)+.24),p(a,g,h(a)+.24)],L,blanco)
   o.acabado=ACABADO.metal;o.cara('muro',[p(a,f,h(a)-.1),p(b,f,h(b)-.1),p(b,f,h(b)+.24),p(a,f,h(a)+.24)],I,0x9ca2a3);o.cara('muro',[p(a,f,h(a)+.24),p(b,f,h(b)+.24),p(b,g,h(b)+.24),p(a,g,h(a)+.24)],[-r.u*m*q,q,-r.v*m*q],acero)
   o.cara('tabique',[p(a,e,h(a)+.24),p(b,e,h(b)+.24),p(b,e,h(b)+.9),p(a,e,h(a)+.9)],L,0xa9bdba,{luz:[1,1,1,1],...vidrioClaro})
  }
  o.barra(p(0,e,h(0)+.98),p(l,e,h(l)+.98),.03,acero,8)
  // El pasamanos sigue horizontal 30 cm y baja al poste.
  for(const [s,k] of [[0,-1],[l,1]]){o.barra(p(s,e,h(s)+.98),p(s+k*.3,e,h(s)+.98),.03,acero,8);o.barra(p(s+k*.3,e,h(s)+1.01),p(s+k*.3,e,h(s)),.03,acero,8)
   o.cara('muro',[p(s,f,h(s)-(k<0?0:.42)),p(s,g,h(s)-(k<0?0:.42)),p(s,g,h(s)+.24),p(s,f,h(s)+.24)],dir.map(j=>j*k),blanco)}
  o.fino=true
  const n=round(l/1.45);for(let i=0;i<=n;i++){const s=min(l-.03,max(.03,l*i/n)),y=h(s);o.barra(p(s,e,y+.24),p(s,e,y+.96),.017,acero,5);for(const k of [.38,.8])o.barra(p(s-.05,e,y+k-.05*m),p(s+.05,e,y+k+.05*m),.026,cromo,4)}
  // Pasamanos bajo para niños, por dentro.
  o.barra(p(0,z*(w-.04),h(0)+.66),p(l,z*(w-.04),h(l)+.66),.02,acero,6)
  o.fino=false;yield
  // Cierre lateral hasta donde se cabe debajo.
  const s0=.42*l/(r.y1-r.y0);o.acabado=ACABADO.panel;o.cara('muro',[p(s0,g,r.y0),p(x,g,r.y0),p(x,g,h(x)-.42)],L,crema)
 }
 const W=w+.17
 o.acabado=ACABADO.laminado;for(const [a,b] of [[x,(x+l)/2],[(x+l)/2,l]])o.cara('muro',[p(a,-W,h(a)-.42),p(a,W,h(a)-.42),p(b,W,h(b)-.42),p(b,-W,h(b)-.42)],[r.u*m*q,-q,r.v*m*q],blanco)
 o.acabado=ACABADO.panel;o.cara('muro',[p(x,-W,r.y0),p(x,W,r.y0),p(x,W,h(x)-.42),p(x,-W,h(x)-.42)],dir,crema)
 {const [u,,v]=p(x,0,0);puertaServicio(o,R,marco(u,v,[r.u,r.v]),0,r.y0,{w:.85,h:1.82,texto:'Depósito de aseo',ingles:'Janitor'})}
 // Franjas podotáctiles de aviso al pie y en la cima.
 o.fino=true;o.acabado=ACABADO.goma
 for(const [s,y] of [[-.95,r.y0],[l+.3,r.y1]])for(let i=0;i<4;i++)o.cara('muro',[p(s+i*.15,-w,y+.006),p(s+i*.15,w,y+.006),p(s+i*.15+.12,w,y+.006),p(s+i*.15+.12,-w,y+.006)],[0,1,0],0xcaa445)
 o.fino=false;o.acabado=ACABADO.liso;yield
}

export function* escaleras(T,o,R){
 for(const [i,r] of rampas.entries())yield* r.sube?eléctrica(o,R,r,i%2?-1:1):fija(o,R,r)
 // Losa corta entre el cuerpo de las eléctricas y el borde del vacío.
 const e=[[179.2,-39.05-MEDIO],[179.5,-39.05-MEDIO],[179.5,-37.35+MEDIO],[179.2,-37.35+MEDIO]],s=[[-5.45-MEDIO,45.4],[-3.75+MEDIO,45.4],[-3.75+MEDIO,46],[-5.45-MEDIO,46]]
 const r=rampas[4],p=en(r),q=d=>{const a=p(r.l+CUERPO,d,0);return [a[0],a[2]]},b=[q(-MEDIO),descansoEsquina[1],descansoEsquina[2],q(1.7+MEDIO)]
 for(const c of [e,s,b]){
  yield* o.plano('piso',c,F2,1,porcelana,2);yield* o.plano('cielo',c,F2-.5,-1,crema,3)
  for(const [i,j] of c===s?[[1,2],[3,0]]:[[0,1],[2,3]]){
   const A=c[i],B=c[j],m=[0,1].map(k=>(c[0][k]+c[1][k]+c[2][k]+c[3][k])/4),L=hypot(B[0]-A[0],B[1]-A[1])
   let n=[(B[1]-A[1])/L,(A[0]-B[0])/L];if((A[0]-m[0])*n[0]+(A[1]-m[1])*n[1]<0)n=n.map(k=>-k)
   const M=marco((A[0]+B[0])/2,(A[1]+B[1])/2,n)
   o.acabado=ACABADO.laminado;pieza(o,M,-L/2,L/2,-.02,.05,F2-.62,F2+.05,blanco,'')
   if(L>1){o.acabado=ACABADO.luminoso;pieza(o,M,-L/2,L/2,.05,.056,F2-.59,F2-.56,calido,'pidat')}
  }
  o.acabado=ACABADO.liso;yield
 }
}
