// Accesos de la T1 · andenes: bahías pintadas, bolardos, cintas de la fila, letreros
// de zona, carritos, cámaras y luz bajo el tablero. Una malla por acabado.
// No hay postes de luz: la iluminación sale de la marquesina y del tablero.
import {F1,F2} from './elDoradoPlano.js'
import {PORTICO} from './elDoradoLetrero.js'
import {bahiasSalidas,bahiasLlegadas,TAXIS,cintas,filaTaxi,llegadas,cotaPie,deBus,puertasDe,PISO1,PISO2} from './elDoradoAccesoVias.js'
const {PI,cos,sin,hypot,atan2,min,max,abs,round}=Math
// Letreros en un lienzo de 1024 de ancho: [título, renglón en inglés, fondo, tinta].
const azul='#1d3550',ambar='#ffc62b',blanco='#ffffff'
const TEXTOS=[
 ['TAXIS AUTORIZADOS','Authorized taxis',azul,ambar],['FILA DE TAXIS · INICIE AQUÍ','Taxi line starts here',azul,blanco],
 ['APLICACIONES Y PARTICULARES','App & private pick-up',azul,blanco],['VANS Y HOTELES','Hotel shuttles',azul,blanco],
 ['BUS K86 · TRANSMILENIO','Dual bus to Calle 26','#b3202c',blanco],['ALIMENTADOR 16-14','Feeder to Portal Eldorado','#23703a',blanco],
 ['SÓLO DEJAR PASAJEROS · MÁX. 3 MIN','Drop-off only · 3 min max',azul,blanco],['PASO PEATONAL · PARQUEADERO','Crosswalk to parking',azul,blanco],
 ['BUSES Y TURISMO','Coaches & tours',azul,blanco],['TAXI','',null,blanco],['BUS','',null,blanco],['APP','',null,blanco]
]
const FILA=80,ALTO=TEXTOS.length*FILA
function lienzo(T){
 if(typeof document==='undefined')return null
 const c=document.createElement('canvas');c.width=1024;c.height=ALTO;const g=c.getContext('2d');if(!g)return null
 for(const [i,[a,b,fondo,tinta]] of TEXTOS.entries()){
  const y=i*FILA;if(fondo){g.fillStyle=fondo;g.fillRect(0,y,1024,FILA)}
  g.fillStyle=tinta;g.textAlign='center';g.textBaseline='middle'
  if(b){g.font='bold 44px Arial';g.fillText(a,512,y+29,980);g.font='26px Arial';g.fillText(b,512,y+63,980)}
  else{g.font='bold 78px Arial';g.save();g.translate(512,y+42);g.scale(3.4,1);g.fillText(a,0,0);g.restore()}
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t
}
class Malla{
 constructor(){this.p=[];this.n=[];this.c=[];this.uv=[];this.i=[]}
 cara(q,n,c,uv){
  const b=this.p.length/3,[A,B,C]=q,x=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],y=[C[0]-A[0],C[1]-A[1],C[2]-A[2]]
  const bien=(x[1]*y[2]-x[2]*y[1])*n[0]+(x[2]*y[0]-x[0]*y[2])*n[1]+(x[0]*y[1]-x[1]*y[0])*n[2]>=0
  for(const [k,v] of q.entries()){this.p.push(...v);this.n.push(...n);this.c.push(c.r,c.g,c.b);this.uv.push(...(uv?.[k]??[0,0]))}
  for(let k=2;k<q.length;k++)this.i.push(b,b+(bien?k-1:k),b+(bien?k:k-1))
 }
 // Caja con centro (u,v) que mira hacia a: w a lo largo, d de fondo.
 caja(u,v,a,w,d,y0,y1,c){
  const f=[cos(a),sin(a)],l=[-f[1],f[0]],P=(s,t,y)=>[u+l[0]*s*w/2+f[0]*t*d/2,y,v+l[1]*s*w/2+f[1]*t*d/2]
  for(const [s,t,S,Z,n] of [[-1,1,1,1,[f[0],0,f[1]]],[1,-1,-1,-1,[-f[0],0,-f[1]]],[1,1,1,-1,[l[0],0,l[1]]],[-1,-1,-1,1,[-l[0],0,-l[1]]]])this.cara([P(s,t,y0),P(S,Z,y0),P(S,Z,y1),P(s,t,y1)],n,c)
  this.cara([P(-1,-1,y1),P(1,-1,y1),P(1,1,y1),P(-1,1,y1)],[0,1,0],c);this.cara([P(-1,-1,y0),P(1,-1,y0),P(1,1,y0),P(-1,1,y0)],[0,-1,0],c)
 }
 tubo(u,v,r,y0,y1,c,k=10,tapa=true){
  for(let i=0;i<k;i++){const a=i/k*2*PI,b=(i+1)/k*2*PI,m=(a+b)/2;this.cara([[u+r*cos(a),y0,v+r*sin(a)],[u+r*cos(b),y0,v+r*sin(b)],[u+r*cos(b),y1,v+r*sin(b)],[u+r*cos(a),y1,v+r*sin(a)]],[cos(m),0,sin(m)],c);if(tapa)this.cara([[u,y1,v],[u+r*cos(a),y1,v+r*sin(a)],[u+r*cos(b),y1,v+r*sin(b)]],[0,1,0],c)}
 }
 suelo(q,y,c,uv){this.cara(q.map(([u,v])=>[u,y,v]),[0,1,0],c,uv)}
 geometria(T,conUV){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3))
  if(conUV)g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));g.setIndex(this.i);g.computeBoundingSphere();return g
 }
}
export function anden(T,grupo,movil){
 const K={};const col=h=>K[h]??=new T.Color(h)
 const solido=new Malla(),pintura=new Malla(),luz=new Malla(),letras=new Malla(),marcas=new Malla(),estorbos=[]
 const amarillo=0xf0bd22,blancoP=0xe8e6dc,acero=0xb9bfc1,negro=0x26292c,concreto=0xaaa79e
 const uvDe=(i,margen=2)=>{const a=1-(i*FILA+margen)/ALTO,b=1-((i+1)*FILA-margen)/ALTO;return [[0,b],[1,b],[1,a],[0,a]]}
 // Letrero a dos caras colgado o puesto en (u,v), que mira hacia a.
 const letrero=(i,u,y,v,a,w=3.6,h=w*.078*2)=>{
  const f=[cos(a),sin(a)],l=[f[1],-f[0]],P=(s,t,k)=>[u+l[0]*s*w/2+f[0]*k,y+t*h/2,v+l[1]*s*w/2+f[1]*k]
  solido.caja(u,v,a,w+.08,.09,y-h/2-.04,y+h/2+.04,col(negro))
  for(const s of [1,-1])letras.cara([P(-s,-1,s*.05),P(s,-1,s*.05),P(s,1,s*.05),P(-s,1,s*.05)],[f[0]*s,0,f[1]*s],col(0xffffff),uvDe(i))
 }
 const colgado=(i,u,v,a,techo,w)=>{const y=techo-1.02,l=[-sin(a),cos(a)];letrero(i,u,y,v,a,w);for(const s of [-1,1])solido.caja(u+l[0]*s*(w/2-.3),v+l[1]*s*(w/2-.3),a,.035,.035,y,techo,col(negro))}
 const bolardo=(u,v,deck)=>{const y=cotaPie(u,v,deck);solido.tubo(u,v,.085,y-.02,y+.84,col(amarillo),movil?6:10);solido.tubo(u,v,.09,y+.6,y+.7,col(negro),movil?6:10,false);estorbos.push([u,v,.1,.1,0,deck])}
 // Bahías: líneas, tope pintado contra el sardinel y letra en el piso.
 const enBahia=(b,s,d)=>[b.u+cos(b.r)*s-sin(b.r)*d,b.v+sin(b.r)*s+cos(b.r)*d]
 const linea=(b,s0,d0,s1,d1,y,c)=>pintura.suelo([enBahia(b,s0,d0),enBahia(b,s1,d0),enBahia(b,s1,d1),enBahia(b,s0,d1)],y,col(c))
 const rotulo=(b,i,y,w=2.6,h=1.5)=>marcas.suelo([enBahia(b,-h/2,w/2-.1),enBahia(b,-h/2,-w/2-.1),enBahia(b,h/2,-w/2-.1),enBahia(b,h/2,w/2-.1)],y,col(0xf2efe4),uvDe(i))
 for(const b of [...bahiasSalidas,...bahiasLlegadas]){
  const deck=b.carril.deck,y=(deck?PISO2:PISO1-.013)+.012,bus=deBus(b),l=bus?7.4:deck?5.6:4.7,w=bus?1.42:1.14
  for(const s of [-l,l])linea(b,s-.06,-w,s+.06,w-.05,y,blancoP)
  for(let s=-l;s<l-.5;s+=1.6)linea(b,s,-w-.05,s+.8,-w+.05,y,blancoP)
  if(bus||b.tipo==='van')linea(b,-l,w-.22,l,w-.08,y,amarillo)
  if(!deck)rotulo(b,bus?10:11,y+.002)
  bolardo(...enBahia(b,l+(bus?.3:.2),w+(deck?.75:.95)),deck)
 }
 // Taxis: carril amarillo a lo largo de la fila.
 const enCarril=(s,d)=>{const o=llegadas.en(s,{});return [o.u-sin(o.r)*d,o.v+cos(o.r)*d]}
 const y0=PISO1-.001,s0=TAXIS.puestos.at(-1)-3,s1=TAXIS.puestos[0]+3
 for(let s=s0;s<s1-1;s+=2.4)pintura.suelo([enCarril(s,1.72),enCarril(s+1.3,1.72),enCarril(s+1.3,1.84),enCarril(s,1.84)],y0,col(amarillo))
 for(const [k,s] of TAXIS.puestos.entries()){const o=llegadas.en(s,{}),[u,v]=enCarril(s,TAXIS.d),b={u,v,r:o.r};if(k<3||k%2)rotulo(b,9,y0+.002,2.2,1.3);if(k<3)linea(b,2.35,-1.05,2.5,1.05,y0,blancoP)}
 for(const v of [37,29.4,10])bolardo(5.75,v,false)
 for(const v of [44.5,55.8,65.2,86])bolardo(5.75,v,false)
 // Cebras: al parqueadero por v≈68 y entre las puertas 2 y 3, con su letrero.
 for(let u=6.3;u<30.5;u+=1.05)if(!(u>17&&u<18.5))pintura.suelo([[u,66.4],[u+.52,66.4],[u+.52,69.8],[u,69.8]],y0,col(blancoP))
 // Fila de personas: postes con cinta retráctil.
 for(const [a,b,c,d] of cintas){
  const l=hypot(c-a,d-b),n=max(1,round(l/1.9)),r=atan2(d-b,c-a)
  for(let k=0;k<=n;k++){const u=a+(c-a)*k/n,v=b+(d-b)*k/n,y=cotaPie(u,v,false);solido.tubo(u,v,.16,y,y+.03,col(negro),8);solido.tubo(u,v,.03,y,y+.96,col(0xc9cdce),6)
   if(k<n)for(const [h,e] of [[.88,.05],[.5,.05]])solido.caja(u+(c-a)/n/2,v+(d-b)/n/2,r+PI/2,l/n,.012,y+h-e/2,y+h+e/2,col(h>.6?0xc4231f:0x1d3550))}
  estorbos.push([(a+c)/2,(b+d)/2,.05,l/2,r,false])
 }
 // Atril del despachador.
 {const y=cotaPie(5.5,18.35,false);solido.caja(5.35,18.3,PI,.5,.36,y,y+1.05,col(0x1d3550));solido.caja(5.35,18.3,PI,.56,.44,y+1.05,y+1.1,col(acero));estorbos.push([5.35,18.3,.25,.25,0,false])}
 // Letreros de zona, colgados del tablero o de la losa del andén.
 const bajoN=F2-.5,bajoS=F2-.27
 colgado(0,3.9,25.2,PI/2,bajoS,3.4);colgado(1,1.6,24.4,PI/2,bajoS,2.3)
 colgado(2,112,-28.4,0,bajoN,4.2);colgado(2,80,-28.4,0,bajoN,4.2);colgado(3,186,-28.4,0,bajoN,3.6);colgado(4,151,-28.4,0,bajoN,4);colgado(2,3.6,52,PI/2,bajoS,3.6);colgado(5,3.6,75,PI/2,bajoS,3.4);colgado(7,3.6,66,PI/2,bajoS,3.4)
 // Salidas: paletas bajas al borde del andén, entre dos bahías.
 for(const [k,b] of bahiasSalidas.entries())if(k%3===1||k===0){const [u,v]=enBahia(b,k?-6.05:-8.3,deBus(b)?2.6:2.35),y=cotaPie(u,v,true),a=b.r+PI;solido.caja(u,v,a,.12,.12,y,y+2.1,col(acero));letrero(k?6:8,u,y+2.3,v,a,1.9,.42);estorbos.push([u,v,.1,.1,0,true])}
 // Paradero del dual y del alimentador.
 for(const [u,v,a,deck] of [[156.6,-26.9,PI/2,false],[1.15,71.4,0,false]]){
  const y=cotaPie(u,v,deck),f=[cos(a),sin(a)],l=[-f[1],f[0]],Q=(s,t)=>[u+l[0]*s+f[0]*t,v+l[1]*s+f[1]*t]
  if(u<10)continue
  for(const s of [-2.3,0,2.3])solido.caja(...Q(s,-.5),a,.09,.09,y,y+2.45,col(negro))
  solido.caja(...Q(0,.05),a,5,1.5,y+2.45,y+2.55,col(0x1d3550));solido.caja(...Q(0,-.2),a,3.4,.38,y+.42,y+.48,col(acero));for(const s of [-1.4,1.4])solido.caja(...Q(s,-.2),a,.06,.3,y,y+.42,col(negro))
  luz.caja(...Q(0,.1),a,4.2,.12,y+2.42,y+2.45,col(0xfff0d4));estorbos.push([u,v,2.5,.55,a,false])
 }
 // Carritos portaequipaje encajados en hileras.
 const carrito=(u,v,a,y)=>{
  const f=[cos(a),sin(a)],l=[-f[1],f[0]],Q=(s,t)=>[u+l[0]*s+f[0]*t,v+l[1]*s+f[1]*t],c=col(acero)
  solido.caja(...Q(0,.05),a,.5,.86,y+.16,y+.2,c);for(const s of [-.25,.25]){solido.caja(...Q(s,-.4),a,.035,.035,y+.16,y+1.02,c);solido.caja(...Q(s*.9,.4),a,.05,.12,y,y+.13,col(negro));solido.caja(...Q(s,-.36),a,.05,.12,y,y+.13,col(negro))}
  solido.caja(...Q(0,-.42),a,.6,.05,y+1,y+1.06,col(0xc4231f));solido.caja(...Q(0,-.38),a,.46,.02,y+.28,y+.62,c)
 }
 const hilera=(u,v,a,n,deck)=>{const y=cotaPie(u,v,deck);for(let k=0;k<n;k++)carrito(u-cos(a)*k*.27,v-sin(a)*k*.27,a,y);estorbos.push([u-cos(a)*(n-1)*.135,v-sin(a)*(n-1)*.135,.3,.45+(n-1)*.135,a,deck])}
 const n=movil?5:9
 hilera(172,-30.6,PI,n,false);hilera(98,-30.6,PI,n,false);hilera(62,-30.6,0,n,false);hilera(.95,47.8,PI/2,n,false);hilera(.95,57,PI/2,n,false)
 hilera(176,-30.4,PI,n,true);hilera(103,-30.4,PI,n,true);hilera(1.2,34.2,PI/2,n,true)
 // Cámaras domo y tiras de luz bajo la losa; ninguna lámpara va en un poste.
 for(const u of [193,170.6,148.2,125.8,103.4,81,58.6]){solido.caja(u,-29.4,0,.16,.16,bajoN-.12,bajoN,col(0xe8e8e4));solido.tubo(u,-29.4,.11,bajoN-.26,bajoN-.12,col(negro),8)}
 for(const v of [8,33,58,83]){solido.caja(4.6,v,0,.16,.16,bajoS-.12,bajoS,col(0xe8e8e4));solido.tubo(4.6,v,.11,bajoS-.26,bajoS-.12,col(negro),8)}
 for(let u=50;u<214;u+=6)luz.caja(u,-26.4,0,.18,2.6,bajoN-.05,bajoN-.01,col(0xfff1d8))
 for(let v=2;v<86;v+=6)luz.caja(2.6,v,PI/2,.18,2.6,bajoS-.05,bajoS-.01,col(0xfff1d8))
 const mapa=lienzo(T),poner=(m,mat,nombre,uv)=>{if(!m.i.length)return;const o=new T.Mesh(m.geometria(T,uv),mat);o.name='El Dorado acceso · '+nombre;o.receiveShadow=true;o.castShadow=false;o.matrixAutoUpdate=false;grupo.add(o);o.updateMatrixWorld(true);return o}
 const capa={polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6}
 poner(solido,new T.MeshLambertMaterial({vertexColors:true}),'mobiliario del andén');poner(pintura,new T.MeshLambertMaterial({vertexColors:true,...capa}),'pintura de las bahías')
 poner(luz,new T.MeshBasicMaterial({vertexColors:true}),'luz del andén');poner(letras,new T.MeshBasicMaterial({map:mapa}),'letreros de zona',true)
 const o=poner(marcas,new T.MeshLambertMaterial({map:mapa,vertexColors:true,alphaTest:.4,...capa}),'letras en el piso',true);if(o)o.renderOrder=1
 // Patas del pórtico con el nombre del aeropuerto, en Salidas.
 for(const l of [-1,1])estorbos.push([PORTICO.u,PORTICO.v+l*PORTICO.luz/2,PORTICO.pata/2,PORTICO.fondo/2,0,true])
 return {estorbos,triangulos:[solido,pintura,luz,letras,marcas].reduce((s,m)=>s+m.i.length/3,0)}
}
