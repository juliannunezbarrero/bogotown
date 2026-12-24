// Interior de la T1 · edificio: pisos, cielos, fachada, muros, columnas, barandas
// y ascensores. Las escaleras están en elDoradoEscaleras.js; las señales y los
// aparatos, en elDoradoEquipos.js.
import {F1,F2,F3,TECHO,LOSA,NORTE,fachada,puertas,vacios,vacioEsquina,losa2,losa3,suelo1,equipajeN,equipajeS,filtroNal,filtroIntl,barandas,columnas,bloqueNal,ascensores,SEMI} from './elDoradoPlano.js'
import {blanco,crema,acero,oscuro,porcelana,lamas,cartel,sentidoFachada,vidrioClaro} from './elDoradoPiezas.js'
import {ACABADO,cortar} from './elDoradoLuz.js'
import {escaleras,fosos} from './elDoradoEscaleras.js'
import {equipos} from './elDoradoEquipos.js'
import {con,marco,tramo,pieza,moldura,torno,placas,listones,zocalo,tiraLuz,puertaServicio,redondo,cromo,calido} from './elDoradoDetalle.js'
const {PI,abs,cos,sin,hypot,max,min,ceil,round}=Math
const M2=TECHO-.02

// --- Pisos ----------------------------------------------------------------------
const semi=(p,a,b,c)=>{ // conserva a·u+b·v<=c
 const s=[];for(let i=0;i<p.length;i++){const A=p[i],B=p[(i+1)%p.length],f=a*A[0]+b*A[1]-c,g=a*B[0]+b*B[1]-c;if(f<=0)s.push(A);if(f<0&&g>0||f>0&&g<0){const t=f/(f-g);s.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t])}}
 return s
}
// Un hueco sólo parte las piezas que toca; las demás quedan enteras.
const toca=(p,h)=>[0,1].every(k=>min(...p.map(q=>q[k]))<max(...h.map(q=>q[k]))&&max(...p.map(q=>q[k]))>min(...h.map(q=>q[k])))
const area=p=>abs(p.reduce((s,[a,b],i)=>{const [c,d]=p[(i+1)%p.length];return s+a*d-c*b},0))/2
// Parte piezas convexas con otra convexa: lo de afuera y lo de adentro.
function partir(piezas,h){
 const giro=h.reduce((s,[a,b],i)=>{const [c,d]=h[(i+1)%h.length];return s+a*d-c*b},0)>0?1:-1,fuera=[],dentro=[]
 for(let p of piezas){
  if(!toca(p,h)){fuera.push(p);continue}
  for(let i=0;i<h.length&&p.length>2;i++){
   const [a,b]=h[i],[c,d]=h[(i+1)%h.length],x=(d-b)*giro,y=(a-c)*giro,k=x*a+y*b,q=semi(p,-x,-y,-k)
   if(q.length>2&&area(q)>1e-4)fuera.push(q)
   p=semi(p,x,y,k)
  }
  if(p.length>2&&area(p)>1e-4)dentro.push(p)
 }
 return [fuera,dentro]
}
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]]
function* caras(o,piezas,y,color){let k=0;for(const p of piezas){o.cara('piso',p.map(([u,v])=>[u,y,v]),[0,1,0],color);if(++k%60===0)yield}yield}
// Las franjas oscuras son parte del pavimento, no una lámina encima.
function* pavimento(T,o,contorno,y,color,franjas,huecos){
 let base=[];for(const t of T.ShapeUtils.triangulateShape(contorno.map(([u,v])=>new T.Vector2(u,v)),[]))for(const q of cortar(t.map(i=>contorno[i]),3))base.push(q)
 for(const h of huecos)base=partir(base,h)[0]
 yield
 for(const f of franjas){const [fuera,dentro]=partir(base,rect(...f));base=fuera;yield* caras(o,dentro,y,0x77726a)}
 yield* caras(o,base,y,color)
}
function* pisos(T,o){
 yield* pavimento(T,o,losa2,F2,porcelana,[[34,-55.2,212,-54.6],[-17.2,28,-16.6,44],...puertas.filter(q=>q.eje==='u').map(q=>q.c).map(u=>[u-.3,-54.6,u+.3,-33.2])],[])
 yield* pavimento(T,o,suelo1,F1,0xb9b3a6,[[30,-44.1,184,-43.6],[-13.9,-18,-13.4,87]],fosos())
 for(const [a,b,c,d] of [equipajeN,equipajeS,[-14.8,-54,27.5,-47.6]])yield* o.plano('piso',rect(a,b,c,d),F1-.002,1,0xa8a397,5)
 yield* o.plano('piso',filtroIntl,F2-.002,1,0xb5b1a8,4);yield* o.plano('piso',filtroNal,F2-.002,1,0xb5b1a8,4)
 for(const r of losa3){yield* o.plano('piso',rect(...r),F3,1,0xb4a68f);yield* o.plano('cielo',rect(...r),F3-.5,-1,crema)}
}

// --- Cielos: lamas, vigas, marco de la claraboya y ductos --------------------------
function* cielos(o){
 const envolvente=[...fachada,[-81,87.6],[-81,-44],[-59,-50],[-50,-78],[-6,-90],[12,-79],[16.6,-69],[215.9,-69]]
 yield* o.plano('cielo',envolvente,TECHO,-1,lamas,6)
 yield* o.plano('cielo',losa2,F2-LOSA,-1,crema);yield* o.plano('cielo',[[30,-76],[184.4,-76],[184.4,-69],[30,-69]],F2-LOSA,-1,crema,5)
 // Bajo el filtro internacional también hay losa: sin esto Llegadas se ve sin cielo.
 yield* o.plano('cielo',filtroIntl,F2-LOSA,-1,crema,4)
 yield
 // Vigas transversales sobre los ejes de columnas, con su ala inferior.
 const viga=(M,a,b)=>{pieza(o,M,a,b,-.06,.06,TECHO-.40,M2,0x3b3f42,'tpa');pieza(o,M,a,b,-.13,.13,TECHO-.45,TECHO-.40,0x44494c,'')}
 o.acabado=ACABADO.metal
 for(let u=43;u<214;u+=14.2){viga(marco(u,0,[1,0]),32.8,68.8);yield}
 for(const v of [-7,8,22.5,36.5,50.5,64.5,83]){viga(marco(0,v,[0,1]),-80.9,-.2);yield}
 // Marco y nervios de la claraboya, que recorre las dos alas con una curva.
 const luz=[];for(let u=215.4;u>14;u-=5.9)luz.push([u,-50]);for(let i=0;i<=11;i++){const a=-PI/2-i/11*PI/2;luz.push([14+30*cos(a),-20+30*sin(a)])}for(let v=-14.6;v<87.4;v+=5.9)luz.push([-16,v]);luz.push([-16,87.4])
 for(let i=1;i<luz.length;i++){
  const [A,B]=[luz[i-1],luz[i]],l=hypot(B[0]-A[0],B[1]-A[1]);if(l<.1)continue
  const M=tramo(A,B,[B[1]-A[1],A[0]-B[0]])
  for(const f of [-1.2,1.2])pieza(o,M,-.02,l+.02,f-.05,f+.05,TECHO-.2,M2,0xc9ccca,'tid')
  for(const s of [0,l/2])pieza(o,M,s-.03,s+.03,-1.15,1.15,TECHO-.1,M2,0xb9bdbc,'tpf')
  if(i%8===0)yield
 }
 yield
 // Ductos de aire a la vista, con acoples y toberas hacia el vestíbulo.
 for(const [A,B,n] of [[[58,-41.2],[212,-41.2],[0,-1]],[[-5.6,-12],[-5.6,44],[-1,0]]]){
  const l=hypot(B[0]-A[0],B[1]-A[1]),k=round(l/7),y=TECHO-1.15,p=s=>[A[0]+(B[0]-A[0])*s/l,y,A[1]+(B[1]-A[1])*s/l]
  for(let i=0;i<k;i++){
   const a=i*l/k,b=(i+1)*l/k,m=p((a+b)/2),q=p(a);o.barra(p(a),p(b),.33,0xa7adaf,10);o.barra(p(a-.06),p(a+.06),.37,0x8b9194,10)
   o.barra([m[0]+n[0]*.25,y-.14,m[2]+n[1]*.25],[m[0]+n[0]*.62,y-.34,m[2]+n[1]*.62],.13,0xd7dad9,7)
   o.barra([q[0],y+.3,q[2]],[q[0],TECHO,q[2]],.015,acero,3)
   if(i%5===4)yield
  }
 }
 o.acabado=ACABADO.liso;yield
}
// Bordes blancos de los vacíos con perfil y luz escondida. El alma queda a ras del
// piso donde desemboca una escalera: ahí no puede haber resalto.
function* bordes(o){
 const canto=(a,b,hacia,pasos=[],y=F2,alto=.80,labio=.06)=>{
  const M=tramo(a,b,hacia);let s=0
  const seccion=(c,d,alza)=>{
   if(d-c<.03)return
   o.acabado=ACABADO.laminado;moldura(o,M,c,d,[[-.02,y-alto],[.075,y-alto],[.075,y+alza],[-.09,y+alza],...(alza>0?[[-.09,y]]:[])],blanco,5)
   o.acabado=ACABADO.luminoso;pieza(o,M,c,d,.075,.08,y-alto+.05,y-alto+.09,calido,'pidat')
   o.acabado=ACABADO.metal;pieza(o,M,c,d,.075,.088,y-.30,y-.28,0x9aa1a2,'pid');o.acabado=ACABADO.liso
  }
  const medir=q=>(q[0]-M.p(0)[0])*M.t[0]+(q[1]-M.p(0)[1])*M.t[1]
  for(const [c,d] of pasos.map(q=>q.map(medir).sort((m,n)=>m-n)).sort((m,n)=>m[0]-n[0])){seccion(s,c,labio);seccion(c,d,-.004);s=d}
  seccion(s,M.l,labio)
 }
 const paso={0:[[[78,-39.88],[78,-36.92]]],1:[[[142.5,-39.88],[142.5,-36.92]]],2:[[[179.5,-39.8],[179.5,-36.6]]]}
 for(const [i,[a,b,c,d]] of vacios.entries()){
  if(i<3){canto([a,b],[c,b],[0,1]);canto([a,b],[a,d],[1,0],i===0?paso[0]:[]);canto([c,b],[c,d],[-1,0],i?paso[i]:[])}
  else{canto([a,b],[a,d],[1,0]);canto([a,b],[c,b],[0,1],[[[-6.2,b],[-3,b]]]);canto([a,d],[c,d],[0,-1])}
  yield
 }
 const q=vacioEsquina,centro=[18,-34],hacia=(a,b)=>[centro[0]-(a[0]+b[0])/2,centro[1]-(a[1]+b[1])/2]
 for(const [i,j] of [[0,5],[0,1],[4,3]])canto(q[i],q[j],hacia(q[i],q[j]))
 canto(q[5],q[4],hacia(q[5],q[4]),[[[26.65,-40.43],[27.95,-37.56]]])
 for(const [a,b,c,d] of losa3)for(const [A,B,n] of [[[a,b],[c,b],[0,-1]],[[a,d],[c,d],[0,1]],[[a,b],[a,d],[-1,0]],[[c,b],[c,d],[1,0]]]){
  if(a===-20&&n[0]<0||c===-20&&n[0]>0)continue
  canto(A,B,n,n[1]===-1&&a===-20?[[[-13.6,b],[-10.8,b]]]:c===-9.2&&n[0]>0?[[[c,78.9],[c,81.1]]]:[],F3,.52,.05)
 }
 canto([-20,43.4],[-20,75],[1,0],[],F3,.52,.05);yield
}

// --- Fachada por dentro --------------------------------------------------------------
const ALTURAS={1:[.36,1.465,2.57],2:[6.48,7.84,9.19,12.1,13.3,14.5]}
function* ventanal(o,R){
 for(let i=1;i<fachada.length;i++){
  const {a,b,l,nu,nv}=sentidoFachada(i),t=[(b[0]-a[0])/l,(b[1]-a[1])/l]
  const M={n:[nu,nv],t,l,p:(s,f=0)=>[a[0]+t[0]*s+nu*f,a[1]+t[1]*s+nv*f]},n=ceil(l/2.76)
  for(const nivel of [1,2]){
   const y0=nivel===1?F1:F2,y1=nivel===1?3.67:TECHO+.2
   const pasos=puertas.filter(q=>q.tramo===i&&q.num[nivel]).map(q=>[q.s,q.ancho/2]).sort((c,d)=>c[0]-d[0])
   // Tramos corridos entre puertas, y los que además tienen piso delante.
   const corridos=[];let s=0;for(const [c,m] of [...pasos,[l+.12,0]]){corridos.push([s,c-m-.12]);s=c+m+.12}
   corridos.at(-1)[1]=l
   for(const [d,e] of corridos)o.pared('vidrio',...M.p(d-(d?.12:0),.02),...M.p(e+(e<l?.12:0),.02),y0,y1,0x3d5350,1,8,{luz:[0,0,0,0]})
   for(const [c,m] of pasos)o.pared('vidrio',...M.p(c-m,.02),...M.p(c+m,.02),y0+2.72,y1,0x3d5350,1,8,{luz:[0,0,0,0]})
   yield
   // Montantes de aluminio de 23 cm de fondo sobre los mismos ejes de afuera.
   o.acabado=ACABADO.metal
   for(let j=0;j<=n;j++){
    const x=l*j/n;if(j===n&&i<fachada.length-1)continue
    const pie=pasos.some(([c,m])=>abs(x-c)<m+.14)?y0+3.12:y0+.1,alto=nivel===1?F2-.8:M2
    for(const [c,d] of nivel===1?[[pie,alto]]:[[pie,10.55],[10.9,alto]])pieza(o,M,x-.03,x+.03,.03,.24,c,d,0x939b9e,'pat')
    o.fino=true;if(pie<y0+1)for(const y of nivel===1?[1.465]:[7.84]){
     // Araña de acero que sujeta las cuatro esquinas del vidrio.
     const P=(q,h)=>{const [u,v]=M.p(q,.05);return [u,h,v]}
     for(const k of [-1,1])o.cara('muro',[P(x-.16,y-.16*k-.014),P(x-.16,y-.16*k+.014),P(x+.16,y+.16*k+.014),P(x+.16,y+.16*k-.014)],[nu,0,nv],cromo)
     for(const [q,h] of [[-1,-1],[1,-1],[1,1],[-1,1]])redondo(o,M,x+q*.16,.056,y+h*.16,.034,0xe3e6e6,4)
    }
    o.fino=false;if(j%16===15)yield
   }
   yield
   // Travesaños tubulares y viga del entrepiso.
   for(const y of ALTURAS[nivel])for(const [d,e] of y<y0+3?corridos:[[0,l]]){const k=max(1,ceil((e-d)/11));for(let j=0;j<k;j++){const [u,v]=M.p(d+(e-d)*j/k,.15),[U,V]=M.p(d+(e-d)*(j+1)/k,.15);o.barra([u,y,v],[U,y,V],.028,0xa9b0b2,4)}}
   if(nivel===2){pieza(o,M,0,l,.03,.30,10.55,10.9,0x8b9396,'pid');for(const [d,e] of corridos){
    // Repisa y viga perimetral con rejilla de aire tibio contra el vidrio.
    o.acabado=ACABADO.laminado;moldura(o,M,d,e,[[.30,F2-.8],[.30,F2+.1],[.04,F2+.1]],blanco,6,true);o.acabado=ACABADO.metal
    o.fino=true;for(const f of [.10,.14,.18,.22])pieza(o,M,d+.1,e-.1,f-.012,f,F2+.1,F2+.104,0x4a5053,'paidf');o.fino=false}
    for(const [c,m] of pasos){o.acabado=ACABADO.laminado;pieza(o,M,c-m-.12,c+m+.12,.03,.30,F2-.8,F2-.02,blanco,'ptid');o.acabado=ACABADO.metal}
   }else{pieza(o,M,0,l,.03,.055,3.60,F2-.78,0xd6d4cc,'patid');for(const [d,e] of corridos)moldura(o,M,d,e,[[.24,F1],[.24,F1+.1],[.04,F1+.1]],0x8b9294,6,true)}
   yield
   // Pasamanos de apoyo, sólo donde hay piso al frente.
   const huecos=nivel===1?[]:i===1?vacios.slice(0,3).map(q=>[a[0]-q[2],a[0]-q[0]]):i===8?[[45.4,74.6]]:i===3||i===4?[[0,l]]:[]
   let apoyo=corridos;for(const [c,d] of huecos)apoyo=apoyo.flatMap(([e,f])=>[[e,min(f,c)],[max(e,d),f]].filter(([g,h])=>h-g>.5))
   for(const [d,e] of apoyo){
    const k=max(1,ceil((e-d)/5.52)),h=y0+1.02;for(let j=0;j<k;j++){const [u,v]=M.p(d+(e-d)*j/k+(j?0:.05),.36),[U,V]=M.p(d+(e-d)*(j+1)/k-(j<k-1?0:.05),.36);o.barra([u,h,v],[U,h,V],.024,cromo,6)}
    o.fino=true;for(let j=0;j<=n;j++){const x=l*j/n;if(x>d+.04&&x<e-.04)pieza(o,M,x-.014,x+.014,.24,.36,h-.05,h-.028,cromo,'p')}o.fino=false
   }
   o.acabado=ACABADO.liso;yield
  }
  o.pared('muro',...M.p(0,.03),...M.p(l,.03),TECHO-.7,TECHO,0x8d9394,tramoLado(M),6);yield
 }
 // El costado occidental también es ventanal: por ahí se ve la plataforma.
 const M=marco(-81,0,[1,0]);o.acabado=ACABADO.metal
 for(let v=-41.2;v<87.4;v+=2.76)for(const [c,d] of [[F2+.95,10.6],[10.9,M2]])pieza(o,M,-v-.03,-v+.03,0,.2,c,d,0x939b9e,'pat')
 yield
 pieza(o,M,-87.6,44,0,.26,10.6,10.9,0x8b9396,'pid')
 for(const y of [7.84,9.19,12.1,13.3,14.5])for(let v=-44;v<87;v+=16.45)o.barra([-80.87,y,v],[-80.87,y,v+16.45],.026,0xa9b0b2,5)
 o.acabado=ACABADO.liso;yield
}
// Lado de Obra.pared que mira hacia la sala en el marco M.
const tramoLado=M=>M.t[1]*M.n[0]-M.t[0]*M.n[1]>0?1:-1

function* accesos(o,R){
 for(const q of puertas)for(const nivel of q.niveles){
  const y=nivel===1?F1:F2,M=marco(q.u,q.v,[-q.nu,-q.nv]),P=M.p,W=q.ancho/2,fijo=(W+1.3)/2,k0=(W-1.3)/1.2
  o.acabado=ACABADO.metal
  for(const s of [-W,-1.3,1.3,W]){pieza(o,M,s-.06,s+.06,-.06,.07,y,y+2.72,0xaab1b3,'');o.fino=true;pieza(o,M,s-.085,s+.085,-.085,.095,y,y+.12,cromo,'a');o.fino=false}
  pieza(o,M,-W-.06,W+.06,-.14,.16,y+2.62,y+3.1,oscuro,'')
  // Operador, sensores, umbral y vinilos de aviso en los paños fijos.
  o.fino=true
  pieza(o,M,-1.36,1.36,.16,.2,y+2.60,y+2.68,0x8a9194,'p');for(const s of [-.5,.5])pieza(o,M,s-.09,s+.09,.16,.24,y+2.68,y+2.75,0x15181a,'p')
  pieza(o,M,-W,W,-.1,.12,y,y+.008,0x9aa1a3,'a')
  for(const s of [-fijo,fijo])for(const h of [1.0,1.5]){const [a,b]=P(s-.56*k0,.035),[c,d]=P(s+.56*k0,.035);for(let k=0;k<7;k++){const z=k/7+.04,e=z+.07;o.cara('tabique',[[a+(c-a)*z,y+h,b+(d-b)*z],[a+(c-a)*e,y+h,b+(d-b)*e],[a+(c-a)*e,y+h+.06,b+(d-b)*e],[a+(c-a)*z,y+h+.06,b+(d-b)*z]],[M.n[0],0,M.n[1]],0xffffff,{luz:[1,1,1,1],alfa:.7})}}
  o.fino=false;o.acabado=ACABADO.liso
  for(const s of [-fijo,fijo]){const [u,v]=P(s-.6*k0,.01),[U,V]=P(s+.6*k0,.01);o.pared('tabique',u,v,U,V,y+.05,y+2.62,0x9db0ae,1,2,{luz:[1,1,1,1],alfa:.14})}
  const [x,z]=P(0,.175);cartel(o,x,y+2.86,z,M.a,2.6,.42,R.letrero('Salida · Puerta '+q.num[nivel],0x1b1d1f,'#f3c12c',360,58),false)
  // Tapete de acceso enmarcado, con rejilla limpiapiés.
  o.acabado=ACABADO.tela;const plano=(s0,s1,f0,f1,h,c)=>{const e=[P(s0,f0),P(s1,f0),P(s1,f1),P(s0,f1)].map(([u,v])=>[u,h,v]);o.cara('muro',e,[0,1,0],c)}
  plano(-1.4,1.4,.75,2.4,y+.012,0x2c2e30);o.acabado=ACABADO.metal;plano(-1.4,1.4,.16,.72,y+.012,0x6f7678)
  o.fino=true;for(const [a,b,c,d] of [[-1.45,1.45,.12,.16],[-1.45,1.45,2.4,2.45],[-1.45,-1.4,.12,2.45],[1.4,1.45,.12,2.45],[-1.4,1.4,.72,.75]])plano(a,b,c,d,y+.014,0xb0b6b7)
  for(let k=0;k<8;k++)plano(-1.4,1.4,.185+k*.066,.205+k*.066,y+.016,0x25282a)
  o.fino=false;o.acabado=ACABADO.liso;yield
 }
}

// --- Muros ---------------------------------------------------------------------------
function* muros(o,R){
 const alto=(u,v,U,V,y0,y1,c,lado=1,ex)=>o.pared('muro',u,v,U,V,y0,y1,c,lado,4,ex)
 const claro=[0xe3e0d7,0xdcd8cd,0xe7e5de],azar=(i,j)=>(i*37+j*61+i*j*13)%7
 const piel=(i,j)=>claro[azar(i,j)%3]
 // Ala norte: fondo de counters, dosel blanco y encima paneles de vidrio y malla dorada.
 o.acabado=ACABADO.perforado;alto(207,-69,53,-69,F2,F2+3.55,0xc39a5e,1,{luz:[.60,.45,.25,.01]});o.acabado=ACABADO.laminado
 o.caja(45,-69,216,-63.9,F2+3.55,F2+4.5,blanco,'');yield
 const N=marco(0,-68.95,[0,1])
 for(let u=16.6,i=0;u<215.8;u+=6.23,i++){
  const lejos=u<45,dorado=i%12>8,e=min(215.9,u+6.23);o.acabado=lejos?ACABADO.liso:dorado?ACABADO.perforado:ACABADO.panel
  alto(e,-68.95,u,-68.95,F2+(lejos?0:4.5),TECHO,lejos?crema:dorado?0x9a7633:i%2?0x93a7a3:0x9fb0ac,1)
 }
 yield
 o.acabado=ACABADO.metal
 for(let u=47.72;u<215;u+=6.23)pieza(o,N,u-.045,u+.045,0,.17,F2+4.5,TECHO,0x7d8587,'pat')
 for(let j=0;j<4;j++)pieza(o,N,45,215.9,0,.08,F2+5.7+j*1.32,F2+5.75+j*1.32,0x9aa4a4,'pid')
 yield
 // Extremo junto al filtro internacional: base de madera y placas claras.
 yield* listones(o,N,17,44.9,F2+.16,F2+3.1,0x96693f,.3);zocalo(o,N,16.8,44.9,F2)
 o.acabado=ACABADO.metal;pieza(o,N,16.8,44.9,0,.08,F2+3.1,F2+3.16,0xb98a35,'pid');tiraLuz(o,N,16.8,44.9,.06,F2+3.17,F2+3.2)
 yield* placas(o,N,16.8,44.9,F2+3.3,M2-.1,{w:3.1,h:1.75,tono:piel});yield
 // Cierre oriental de Salidas.
 alto(215.9,NORTE,215.9,-69,F2,TECHO,crema);// El muro de afuera entra unos centímetros: el revestimiento va por delante.
 const E=marco(215.74,0,[-1,0])
 yield* placas(o,E,-61.9,-33,F2+.16,M2-.1,{w:2.9,h:1.9,tono:(i,j)=>j===5?0xb79a68:piel(i,j)});zocalo(o,E,-61.9,-32.9,F2)
 // Oficina de la esquina nororiental y remate del dosel.
 o.acabado=ACABADO.laminado;o.caja(207,-69,215.9,-62,F2,F2+4.2,crema);o.caja(45,-69,53,-66.4,F2,F2+3.55,crema)
 const O=marco(0,-62,[0,1]),K=marco(0,-66.4,[0,1]),Q=marco(207,0,[-1,0])
 yield* placas(o,O,207,215.8,F2+.16,F2+4.2,{w:1.48,h:2.02,tono:piel});zocalo(o,O,207,215.8,F2);yield* placas(o,Q,-68.9,-62,F2+.16,F2+3.5,{w:1.7,h:1.7,tono:piel});zocalo(o,Q,-68.9,-62,F2)
 yield* placas(o,K,45,53,F2+.16,F2+3.5,{w:1.6,h:1.7,tono:piel});zocalo(o,K,45,53,F2)
 o.acabado=ACABADO.metal;pieza(o,O,206.9,215.9,-.1,.09,F2+4.2,F2+4.27,0x9aa1a3,'p');yield
 // Cierre sur: listones al pie, placas arriba y pilastras que cortan los 80 metros.
 alto(-81,87.6,0,87.6,F2,TECHO,crema);const S=marco(0,87.6,[0,-1])
 yield* listones(o,S,11,24.4,F2+.16,F2+3.3,0x96693f,.3);yield* listones(o,S,50,63.4,F2+.16,F2+3.3,0x96693f,.3)
 for(const [a,b] of [[.6,11],[24.4,50],[63.4,73.2]])yield* placas(o,S,a,b,F2+.16,F2+3.3,{w:2.6,h:1.57,tono:piel})
 yield* placas(o,S,.6,80.8,F2+3.42,M2-.1,{w:3.1,h:2.2,tono:(i,j)=>azar(i,j)===3?0xc9b78f:piel(i,j)})
 zocalo(o,S,.4,73.2,F2);o.acabado=ACABADO.metal;pieza(o,S,.4,80.8,0,.09,F2+3.3,F2+3.4,0x8d9496,'pid');tiraLuz(o,S,.4,80.8,.095,F2+3.34,F2+3.365)
 for(const s of [12.4,37.2,49.6,74.2]){o.acabado=ACABADO.panel;pieza(o,S,s-.24,s+.24,0,.16,F2,M2,0xc8c4b8,'pat')}
 yield
 // Costado occidental: antepecho y ventanal hacia la plataforma.
 o.acabado=ACABADO.panel;alto(-81,-44,-81,87.6,F2-.6,F2+.95,crema);o.acabado=ACABADO.liso;o.pared('vidrio',-81.05,-44,-81.05,87.6,F2+.95,TECHO,0x3d5350,-1,8,{luz:[0,0,0,0]})
 o.acabado=ACABADO.metal;o.barra([-80.72,F2+1.06,-44],[-80.72,F2+1.06,1.6],.026,cromo,6);o.barra([-80.72,F2+1.06,14.4],[-80.72,F2+1.06,21.6],.026,cromo,6);pieza(o,marco(-81,0,[1,0]),-87.6,44,0,.2,F2+.9,F2+.95,0x9ba2a4,'pid');zocalo(o,marco(-81,0,[1,0]),-1.8,12.8,F2);yield
 // Volumen oscuro del filtro nacional: placas, aletas de luz y base de madera.
 const c=[-51.3,-26.4]
 for(let i=0;i<4;i++){
  const a=bloqueNal[i],b=bloqueNal[(i+1)%4],m=[(a[0]+b[0])/2-c[0],(a[1]+b[1])/2-c[1]],W=tramo(a,b,m),frente=i<2
  o.acabado=ACABADO.panel;for(const l of [1,-1])alto(...a,...b,F2,TECHO,frente?0x3d4043:crema,l);yield
  if(!frente){yield* placas(o,W,.1,W.l-.1,F2+.16,M2-.1,{w:3.2,h:2.5,tono:piel});zocalo(o,W,0,W.l,F2);continue}
  yield* listones(o,W,.1,W.l-.1,F2+.16,F2+2.5,0x8a5f3a,.28)
  yield* placas(o,W,.1,W.l-.1,F2+2.62,M2-.1,{w:2.1,h:1.9,tono:(i,j)=>azar(i,j)===2?0x5a4a2c:[0x43474a,0x3a3e41,0x494e51][azar(j,i)%3]})
  zocalo(o,W,0,W.l,F2,.14,0x5b6164);o.acabado=ACABADO.metal;pieza(o,W,0,W.l,0,.09,F2+2.5,F2+2.6,0xb98a35,'pid');tiraLuz(o,W,.05,W.l-.05,.092,F2+2.46,F2+2.495);yield
 }
 // Fondos de los filtros: se ven a través del vidrio.
 const f=[[-59,-46],[-50,-78],[-6,-90],[12,-79],[16.6,-69]]
 for(let i=1;i<f.length;i++){
  o.acabado=ACABADO.panel;for(const l of [1,-1])alto(...f[i-1],...f[i],F2,TECHO,0xb9b6ad,l)
  const W=tramo(f[i-1],f[i],[-20-(f[i-1][0]+f[i][0])/2,-50-(f[i-1][1]+f[i][1])/2])
  yield* placas(o,W,.1,W.l-.1,F2+3.4,M2-.2,{w:4.4,h:3.3,tono:(i,j)=>azar(i,j)===4?0xa98a55:[0xc4c1b8,0xbab7ae][(i+j)%2]});yield* placas(o,W,.1,W.l-.1,F2+.16,F2+3.1,{w:2.6,h:2.9,tono:(i)=>i%4===3?0x4b5154:0xcdcac1})
  zocalo(o,W,0,W.l,F2);o.acabado=ACABADO.metal;pieza(o,W,0,W.l,0,.3,F2+3.1,F2+3.35,0xe2e0d9,'pid');tiraLuz(o,W,.05,W.l-.05,.27,F2+3.08,F2+3.1);pieza(o,W,.05,W.l-.05,.1,.24,F2+3.085,F2+3.1,calido,'pidtf',{acabado:ACABADO.luminoso});yield
 }
 {// Muelles de abordaje, al otro lado del control.
  const W=tramo(f[1],f[2],[0,1]);for(const [s,l] of [[W.l*.3,'A'],[W.l*.68,'B']]){const [u,v]=W.p(s,.2);pieza(o,W,s-1.45,s+1.45,0,.18,F2+3.7,F2+6.6,0x1b1d1f,'p');cartel(o,u,F2+5.15,v,W.a,2.6,2.6,R.muelle(l),false);puertaServicio(o,R,W,s,F2,{w:1.4,h:2.5,doble:true,color:0x33383b,texto:null,f:.03,rejilla:false})}
 }
 o.acabado=ACABADO.panel;alto(-81,-44,-60,-44,F2,TECHO,0xb9b6ad,-1);zocalo(o,marco(0,-44,[0,1]),-81,-60,F2);yield

 // --- Llegadas. El cierre crema es de elDoradoCounters.js; esto lo viste.
 const Y=F1+.16,ARRIBA=F2-LOSA-.02,L=marco(0,-42.8,[0,1])
 // Muro oriental: placas, nicho de madera, baños y franja de luz arriba.
 yield* placas(o,L,185,193.4,Y,F1+2.7,{w:1.4,h:2.54,sale:.04,tono:piel});yield* listones(o,L,193.4,198.6,Y,F1+4.6,0x96693f,.26);yield* placas(o,L,198.6,203,Y,F1+2.7,{w:1.47,h:2.54,sale:.04,tono:piel})
 yield* placas(o,L,185,193.4,F1+2.72,F1+4.6,{w:2.8,h:1.88,sale:.04,tono:piel});yield* placas(o,L,198.6,215.7,F1+2.72,F1+4.6,{w:2.85,h:1.88,sale:.04,tono:(i)=>i>1?0x565d60:piel(i,2)})
 yield* placas(o,L,203,215.7,Y,F1+2.7,{w:.64,h:.51,sale:.03,junta:.01,tono:(i,j)=>[0x8fa3a5,0x9db0b1,0x86999c][azar(i,j)%3],acabado:ACABADO.piedra})
 zocalo(o,L,185,215.8,F1);tiraLuz(o,L,185,215.8,.07,F1+4.63,F1+4.66)
 for(const [s,n] of [[204.6,'hombre'],[207.2,'mujer'],[209.8,'silla'],[212.4,'bebé']]){puertaServicio(o,R,L,s,F1,{w:n==='silla'?1.1:.95,color:0x3f474b,texto:null,f:.03,rejilla:false});const [u,v]=L.p(s,.066);cartel(o,u,F1+1.62,v,L.a,.34,.34,R.picto(n),false)}
 o.acabado=ACABADO.metal;pieza(o,L,203.4,213.6,.04,.34,F1+2.5,F1+2.62,0x2a2e30,'p');tiraLuz(o,L,203.5,213.5,.3,F1+2.485,F1+2.5);cartel(o,208.5,F1+3.3,-42.8+.2,PI/2,4.2,.72,R.fila('Baños','Restrooms','abajo','baño'),false);pieza(o,L,206.36,210.64,.03,.19,F1+2.9,F1+3.7,0x1b1d1f,'p')
 yield
 const G=marco(215.74,0,[-1,0]);yield* placas(o,G,-42.6,-32.9,Y,F1+4.6,{w:1.62,h:2.7,sale:.04,tono:(i,j)=>i===2||i===3?0xa07a48:piel(i,j)});zocalo(o,G,-42.7,-32.9,F1);tiraLuz(o,G,-42.7,-32.9,.07,F1+4.63,F1+4.66)
 // Cierre sur y tramos cortos de la crujía occidental.
 const Z=marco(0,87.6,[0,-1]);yield* placas(o,Z,.4,14.7,Y,F1+4.6,{w:1.6,h:2.7,sale:.04,tono:piel});zocalo(o,Z,.3,14.8,F1);tiraLuz(o,Z,.3,14.8,.07,F1+4.63,F1+4.66)
 const D=marco(-14.8,0,[1,0])
 for(const [a,b] of [[-87.5,-81.4],[18.1,30],[42,47.5]]){yield* placas(o,D,a,b,Y,ARRIBA-.2,{w:1.5,h:2.7,sale:.04,tono:a===18.1?(i,j)=>j?0x3b4144:piel(i,j):piel});zocalo(o,D,a,b,F1)}
 const J=marco(0,-47.6,[0,1]);yield* placas(o,J,-14.7,-6.2,Y,ARRIBA-.2,{w:1.4,h:2.7,sale:.04,tono:piel});zocalo(o,J,-14.8,-6.2,F1);yield* placas(o,J,24.1,27.4,Y,ARRIBA-.2,{w:1.6,h:2.7,sale:.04,tono:piel});zocalo(o,J,24.1,27.5,F1)
 const H=tramo([27.5,-47.6],[29.5,-44.9],[-1,1]);yield* placas(o,H,.05,H.l-.05,Y,ARRIBA-.2,{w:1.6,h:2.7,sale:.04,tono:piel});zocalo(o,H,0,H.l,F1)
 o.acabado=ACABADO.liso;yield
}

// --- Columnas -------------------------------------------------------------------------
function* pilares(o,R){
 for(const [i,[u,v,y0,y1,r]] of columnas.entries()){
  const alta=y1>F2+3,g=r*.94,pisos=y0<F2&&alta?[[F1,F2-LOSA],[F2,y1]]:[[y0,y1]]
  for(const [a,b] of pisos){
   o.acabado=ACABADO.metal;o.cilindro(u,v,g,a,min(b,TECHO+.1),0xa8a9a5,14)
   // Base de acero en dos escalones, anillo de unión y placa con el eje.
   torno(o,u,v,[[r+.05,a],[r+.05,a+.15],[g,a+.18]],0x7d8486,14)
   o.fino=true;torno(o,u,v,[[g+.014,a+2.78],[g+.014,a+2.865]],cromo,14)
   if(b<TECHO)torno(o,u,v,[[g,b-.12],[r+.07,b]],0xd9d7d0,14)
   const eje=v<-20&&u>30?'N'+(1+round((u-43)/14.2)):'S'+(i+1),n=v<-20?[0,1]:[1,0]
   for(const k of [1,-1])cartel(o,u+n[0]*k*(g+.02),a+2.56,v+n[1]*k*(g+.02),k>0?Math.atan2(n[1],n[0]):Math.atan2(-n[1],-n[0]),.34,.16,R.columna(eje),false)
   o.fino=false;o.acabado=ACABADO.liso
  }
  yield
 }
}

// --- Barandas de vidrio -------------------------------------------------------------------
function* antepechos(o){
 for(const [a,b,c,d,y] of barandas){
  const l=hypot(c-a,d-b);if(l<.05)continue
  const n=max(1,round(l/1.5)),M=tramo([a,b],[c,d],[b-d,c-a]),w=l/n
  for(let i=0;i<n;i++)o.pared('tabique',...M.p(i*w+.035),...M.p((i+1)*w-.035),y+.13,y+.97,0xa9bdba,1,3,{luz:[1,1,1,1],...vidrioClaro})
  o.acabado=ACABADO.metal
  for(let i=0,k=ceil(l/7);i<k;i++){const [u,v]=M.p(l*i/k),[U,V]=M.p(l*(i+1)/k);o.barra([u,y+1.07,v],[U,y+1.07,V],.027,acero,6)}
  for(let i=0;i<=n;i++){
   const s=min(l-.022,max(.022,i*w));pieza(o,M,s-.022,s+.022,-.03,.03,y,y+1.05,0x9fa6a8,'at')
   // Platina de anclaje y pinzas que aprietan el vidrio.
   o.fino=true;pieza(o,M,s-.06,s+.06,-.07,.07,y,y+.014,0x83898b,'aid')
   for(const h of [.27,.80])pieza(o,M,s-.075,s+.075,-.022,.022,y+h-.028,y+h+.028,cromo,'ida');o.fino=false
   if(i%8===7)yield
  }
  o.acabado=ACABADO.liso;yield
 }
}

// --- Fosos de los ascensores ----------------------------------------------------------------
function* fososAscensor(o,R){
 for(const a of ascensores){
  const {u,v,n}=a,fin=a.paradas.at(-1)+3.2,E=SEMI,M=marco(u,v,n),nombres=['Llegadas','Salidas','Nivel 3']
  for(const [b,c,d,e] of [[-E,-E,E,-E],[E,-E,E,E],[E,E,-E,E],[-E,E,-E,-E]]){
   if((e-c)*n[0]+(b-d)*n[1]>0)continue
   o.pared('tabique',u+b,v+c,u+d,v+e,F1,fin,0xa9c4c0,1,3,{luz:[1,1,1,1],alfa:.16})
  }
  o.acabado=ACABADO.metal
  for(const s of [-E,E])for(const f of [-E,E])pieza(o,M,s-.06,s+.06,f-.06,f+.06,F1,fin+.1,0xb0b6b7,'')
  // Travesaños del foso cada 1,45 m, zócalo y cubierta con equipo.
  for(let y=F1+1.45;y<fin-.3;y+=1.45){pieza(o,M,-E,E,-E-.03,-E+.03,y,y+.06,0xa3a9ab,'id');for(const s of [-E,E])pieza(o,M,s-.03,s+.03,-E,E,y,y+.06,0xa3a9ab,'pf')}
  pieza(o,M,-E-.08,E+.08,-E-.08,E+.08,fin,fin+.25,oscuro,'');pieza(o,M,-.6,.6,-.7,.5,fin+.25,fin+.7,0x5b6265,'a')
  yield
  for(const [k,y] of a.paradas.entries()){
   pieza(o,M,-E-.08,E+.08,E-.08,E+.12,y+2.3,y+2.62,0x2c3033,'');pieza(o,M,-.72,.72,E-.05,E+.1,y-.02,y+.008,0x8b9294,'a')
   for(const s of [-1,1]){pieza(o,M,min(s*.70,s*.76),max(s*.70,s*.76),E-.04,E+.06,y,y+2.3,0xb8bebf,'');const [x,z]=M.p(s*.76,E),[X,Z]=M.p(s*E,E);o.pared('tabique',x,z,X,Z,y,y+2.3,0xa9c4c0,1,2,{luz:[1,1,1,1],alfa:.3})}
   o.fino=true
   // Pantalla del piso, linternas de llegada y botonera de llamada.
   pieza(o,M,-.22,.22,E+.12,E+.13,y+2.38,y+2.55,0x0c0e10,'p');for(const [s,c] of [[-.12,0xffa53a],[.12,0x5b3c17]])pieza(o,M,s-.05,s+.05,E+.13,E+.132,y+2.43,y+2.5,c,'patid',{acabado:ACABADO.luminoso})
   pieza(o,M,.86,1.04,E+.06,E+.09,y+.88,y+1.3,cromo,'p');for(const h of k===0?[1.12]:k===a.paradas.length-1?[1.0]:[1.0,1.14]){redondo(o,M,.95,E+.092,y+h,.036,0x6b7072,8);redondo(o,M,.95,E+.094,y+h,.026,0xffe3a8,8,{acabado:ACABADO.luminoso})}
   o.fino=false
   const [x,z]=M.p(0,E+.17);pieza(o,M,-1.02,1.02,E-.02,E+.16,y+2.66,y+3.06,0x1b1d1f,'');cartel(o,x,y+2.86,z,M.a,2,.343,R.fila('Ascensor · '+nombres[k],'Elevator · Level '+(k+1),undefined,'ascensor'),false)
  }
  o.acabado=ACABADO.liso;yield
 }
}

export function* arquitectura(T,o,R){
 yield* pisos(T,o);yield* cielos(o);yield* bordes(o)
 yield* ventanal(o,R);yield* accesos(o,R);yield* muros(o,R);yield* pilares(o,R)
 yield* escaleras(T,o,R);yield* antepechos(o);yield* fososAscensor(o,R)
 yield* equipos(o,R)
 o.acabado=ACABADO.liso;o.fino=false
}
