// Pintura de la avioneta: dos láminas de 1024. Los colores salen de la posición
// real de cada píxel en la chapa, así las franjas cruzan las piezas sin saltos.
import {deflateSync} from 'node:zlib'
import * as F from './forma.mjs'
const {abs,min,max,hypot,floor,sin,mezcla,paso,distancia,TINTAS,PI}=F
export const LADO=1024
// Reparto de la lámina del casco, en píxeles [x0,y0,ancho,alto] desde arriba.
export const R={
 frente:[2,2,1020,508],cola:[2,514,1020,282],deriva:[2,800,300,222],estab:[306,800,196,222],letras:[506,800,516,96],
 blanco:[508,904,44,44],rojo:[556,904,44,44],oro:[604,904,44,44],gris:[652,904,44,44],rejilla:[704,900,120,60],salida:[830,900,190,60]
}
export const FRENTE=[F.Z0,1.10],COLA=[1.10,F.Z1],ZDERIVA=[3.35,5.16],YDERIVA=[1.20,2.76],ZESTAB=[3.62,4.80]
export const ROTULO={z:[2.10,3.62],y:[1.235,1.505],alto:.172}
const en=([x,y,w,h],a,b)=>[(x+a*w)/LADO,1-(y+b*h)/LADO]
export const uvCasco=(z,v)=>z<=FRENTE[1]?en(R.frente,(z-FRENTE[0])/(FRENTE[1]-FRENTE[0]),v):en(R.cola,(z-COLA[0])/(COLA[1]-COLA[0]),v)
export const uvDeriva=(z,y)=>en(R.deriva,(z-ZDERIVA[0])/(ZDERIVA[1]-ZDERIVA[0]),1-(y-YDERIVA[0])/(YDERIVA[1]-YDERIVA[0]))
export const uvEstab=(s,z)=>en(R.estab,(z-ZESTAB[0])/(ZESTAB[1]-ZESTAB[0]),s/F.COLA.semi)
export const uvLetras=(z,y,derecha)=>{const u=(z-ROTULO.z[0])/(ROTULO.z[1]-ROTULO.z[0]);return en(R.letras,derecha?1-u:u,1-(y-ROTULO.y[0])/(ROTULO.y[1]-ROTULO.y[0]))}
export const uvPlano=n=>en(R[n],.5,.5)
export const uvParche=(n,a,b)=>en(R[n],a,b)
// Ala: cuatro filas, extradós e intradós de cada lado.
const FILA=LADO/4,LARGO=5.56
export const uvAla=(s,x,arriba,derecha)=>[(2+s/LARGO*1020)/LADO,1-((arriba?0:2)+(derecha?0:1)+(4+x*(FILA-8))/FILA)/4]

const ruido2=(x,y)=>{
 const h=(i,j)=>{const s=sin(i*127.1+j*311.7)*43758.5453;return s-floor(s)},i=floor(x),j=floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v)
 return mezcla(mezcla(h(i,j),h(i+1,j),a),mezcla(h(i,j+1),h(i+1,j+1),a),b)
}
const nube=(x,y)=>.55*ruido2(x,y)+.3*ruido2(x*2.3+9,y*2.3)+.15*ruido2(x*5.1,y*5.1+4)
const sobre=(c,d,a)=>c.map((v,i)=>mezcla(v,d[i],a)),oscuro=(c,a)=>sobre(c,[46,44,42],a)
// Franja: cuña roja del capó que se afina hacia la cola, con filete dorado.
const alto=z=>1.055+.06*paso(-1.2,-2.7,z)+.05*paso(.4,2,z)+.235*paso(1.6,4.6,z)
const bajo=z=>z<.35?mezcla(.50,alto(z)-.115,paso(-1.75,.35,z)):alto(z)-.115+.045*paso(.35,4.4,z)
function librea(z,y){
 const a=alto(z),b=bajo(z)
 if(y<a&&y>b)return TINTAS.rojo
 const g=.026-.008*paso(1,4.4,z)
 if(y>a+.022&&y<a+.022+g)return TINTAS.oro
 if(z>-1.02&&y<b-.020&&y>b-.020-g*.85*paso(-1.02,-.35,z))return TINTAS.oro
 return TINTAS.blanco
}
const puerta=F.redondear(F.PUERTA,.05),maletero=F.redondear(F.MALETERO,.05)
const JUNTAS=[-1.205,.262,1.10,1.88,2.05,3.66,4.20]
const anillos=new Map()
function casco(z,v){
 const llave=Math.round(z*1500);let anillo=anillos.get(llave);if(!anillo)anillos.set(llave,anillo=F.medioAnillo(z,96))
 const q=v*96,k=min(95,floor(q)),x=mezcla(anillo[k][0],anillo[k+1][0],q-k),y=mezcla(anillo[k][1],anillo[k+1][1],q-k),arco=v*anillo.largo
 let c=librea(z,y)
 const m=min(1,max(0,max(ROTULO.z[0]-z,z-ROTULO.z[1],ROTULO.y[0]-y,y-ROTULO.y[1])/.10))
 // Uso: polvo hacia la panza, tizne del escape y manchas suaves.
 const baja=paso(1.0,.56,y)*mezcla(1,.55,paso(.6,2,z))
 c=oscuro(c,m*(.045*nube(z*3,arco*3)+baja*(.10+.10*nube(z*2,arco*7))))
 if(y<1.0){const h=paso(-1.62,-1.38,z)*(1-paso(-.6,3.4,z));c=sobre(c,[32,29,27],.62*h*Math.exp(-1*((x-.12)/(.085+.05*paso(-1.4,2,z)))**2)*(.55+.45*nube(z*1.6,x*22)))}
 const linea=(d,g=.0021,f=.62)=>{if(abs(d)<g*2.2)c=oscuro(c,f*(1-paso(g*.6,g*2.2,abs(d))))}
 for(const j of JUNTAS)if(j<2||j>3.6||m>.5)linea(z-j)
 // Capó: partición horizontal, tapa del aceite y broches.
 if(z<-1.205&&z>-2.62){
  linea(y-1.13)
  for(let i=0;i<8;i++)for(const s of [1.155,1.105]){const d=hypot(z+2.5-i*.175,y-s);if(d<.0085)c=sobre(c,[150,152,152],.75*(1-paso(.006,.0085,d)));linea(d-.0085,.0012,.5)}
  if(y>1.4){const d=max(abs(z+1.72)-.10,abs(x)-.085);linea(d,.002,.7)}
 }
 if(z>-.95&&z<.24)linea(distancia(puerta,z,y),.0032,.85)
 if(z>1.05&&z<1.68)linea(distancia(maletero,z,y),.0025,.75)
 // Remaches junto a las juntas, las cuadernas y los larguerillos.
 if(m>.4){
  const punto=(a,b,cada,r=.0026)=>{const p=abs(b-Math.round(b/cada)*cada),d=hypot(a,p);if(d<r*1.5)c=oscuro(c,.30*(1-paso(r*.5,r*1.5,d)))}
  if(z>-1.2)for(const j of [...JUNTAS,1.38,2.45,2.85,3.25,4.44]){punto(z-j-.016,arco,.030);if(JUNTAS.includes(j))punto(z-j+.016,arco,.030)}
  if(z>1.12)for(const f of [.27,.52,.78])punto(arco-f*anillo.largo,z,.034)
 }
 return c
}
function deriva(z,y){
 // Dos bandas inclinadas que siguen el barrido.
 const d=z-(3.62+(y-1.7)*1.12)
 let c=TINTAS.blanco
 if(d>.30&&d<.86)c=TINTAS.rojo
 if(d>.215&&d<.265||d>.895&&d<.93)c=TINTAS.oro
 c=oscuro(c,.05*nube(z*4,y*4))
 for(const j of [1.98,2.34]){if(abs(y-j)<.002)c=oscuro(c,.35)}
 const b=F.DERIVA.bisagra(y)
 for(const e of [.05,.32]){const u=abs(z-(b-e)),p=abs(y-Math.round(y/.034)*.034);if(hypot(u,p)<.0045)c=oscuro(c,.30)}
 return c
}
function estab(s,z){
 let c=TINTAS.blanco
 const o=s+(z-4)*.10
 if(o>1.40)c=TINTAS.rojo
 if(o>1.31&&o<1.355)c=TINTAS.oro
 c=oscuro(c,.05*nube(z*4,s*4))
 for(const j of [.42,.80,1.18]){if(abs(s-j)<.002)c=oscuro(c,.35);const p=abs(z-Math.round(z/.036)*.036);if(z<4.36&&hypot(s-j-.014,p)<.0045)c=oscuro(c,.28)}
 return c
}
function ala(s,x,arriba,derecha){
 let c=TINTAS.blanco
 const e=F.estacion(min(5.5,s)),o=s-x*.30
 if(o>4.62)c=TINTAS.rojo
 if(o>4.49&&o<4.555)c=TINTAS.oro
 c=oscuro(c,(arriba?.05:.08)*nube(s*2,x*5)+(arriba?.03:.09)*paso(.2,1,x)*nube(s*9,x*1.4))
 const X=x*e.c,linea=(d,g=.0025,f=.5)=>{if(abs(d)<g*2)c=oscuro(c,f*(1-paso(g*.6,g*2,abs(d))))}
 const punto=(a,b,cada,r=.0034)=>{const p=abs(b-Math.round(b/cada)*cada),d=hypot(a,p);if(d<r*1.4)c=oscuro(c,.26*(1-paso(r*.5,r*1.4,d)))}
 if(x<F.BISAGRA){
  for(let k=0;k<14;k++)punto(s-.62-k*.345,X,.040)
  for(const l of [.10,.26,.715])punto((x-l)*e.c,s,.040)
  for(const j of [2.60,5.12])linea(s-j)
  linea((x-.105)*e.c,.002,.4)
  if(arriba){const d=hypot(s-1.62,(x-.40)*e.c);linea(d-.055,.003,.7)}
  else for(const j of [1.14,2.17,3.20,4.24]){const d=hypot(s-j,(x-.56)*e.c);linea(d-.058,.0025,.6);const a=Math.atan2(s-j,(x-.56)*e.c)/(PI/4);if(abs(d-.046)<.005&&abs(a-Math.round(a))*.036<.005)c=oscuro(c,.45)}
 }
 // Matrícula arriba a la derecha y abajo a la izquierda, con la letra hacia la nariz.
 if(arriba===derecha){const h=.38,d=F.letrero((s-1.22)/h,1-(e.le+X+.30)/h);if(d<0)c=TINTAS.tinta}
 if(!arriba&&s<1.3)c=oscuro(c,.10*paso(1.3,.5,s)*nube(s*7,x*2))
 return c
}
function lamina(f){
 const px=Buffer.alloc(LADO*LADO*3),K=3
 for(let y=0;y<LADO;y++)for(let x=0;x<LADO;x++){
  let r=0,g=0,b=0
  for(let i=0;i<K;i++)for(let j=0;j<K;j++){const c=f(x+(i+.5)/K,y+(j+.5)/K);r+=c[0];g+=c[1];b+=c[2]}
  const o=(y*LADO+x)*3;px[o]=r/9+.5;px[o+1]=g/9+.5;px[o+2]=b/9+.5
 }
 return px
}
const fila=(r,f)=>({r,f})
export function laminaCasco(){
 const zonas=[
  fila(R.frente,(a,b)=>casco(mezcla(...FRENTE,a),b)),fila(R.cola,(a,b)=>casco(mezcla(...COLA,a),b)),
  fila(R.deriva,(a,b)=>deriva(mezcla(...ZDERIVA,a),mezcla(YDERIVA[1],YDERIVA[0],b))),fila(R.estab,(a,b)=>estab(b*F.COLA.semi,mezcla(...ZESTAB,a))),
  fila(R.letras,(a,b)=>{
   const L=ROTULO.z[1]-ROTULO.z[0],h=ROTULO.alto,x=a*L-(L-F.largoMatricula*h)/2,H=ROTULO.y[1]-ROTULO.y[0],y=(1-b)*H-(H-h)/2
   return F.letrero(x/h,y/h)<0?TINTAS.tinta:TINTAS.blanco
  }),
  fila(R.blanco,()=>TINTAS.blanco),fila(R.rojo,()=>TINTAS.rojo),fila(R.oro,()=>TINTAS.oro),fila(R.gris,()=>[120,124,128]),
  fila(R.rejilla,(a,b)=>{const u=a*24%1,v=b*12%1;return u<.22||v<.22?[96,92,84]:[30,27,24]}),
  fila(R.salida,(a,b)=>[24+8*b,23+7*b,22+6*b])
 ]
 return lamina((x,y)=>{
  // Fuera de cada zona se repite su borde: los mipmaps no traen costuras.
  let mejor=zonas[0],d=1e9
  for(const z of zonas){const [X,Y,W,H]=z.r,e=max(X-x,x-X-W,Y-y,y-Y-H,0);if(e<d){d=e;mejor=z;if(!e)break}}
  const [X,Y,W,H]=mejor.r;return mejor.f(min(1,max(0,(x-X)/W)),min(1,max(0,(y-Y)/H)))
 })
}
export const laminaAla=()=>lamina((x,y)=>{const f=min(3,floor(y/FILA)),q=min(1,max(0,(y-f*FILA-4)/(FILA-8)));return ala(max(0,(x-2)/1020*LARGO),q,f<2,f%2===0)})
// PNG mínimo, RGB de 8 bits.
const TABLA=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^n>>>1:n>>>1;return n>>>0})
export function png(px,w,h){
 const crc=b=>{let c=~0>>>0;for(const v of b)c=TABLA[(c^v)&255]^c>>>8;return ~c>>>0}
 const trozo=(t,d)=>{const b=Buffer.alloc(12+d.length);b.writeUInt32BE(d.length,0);b.write(t,4,'latin1');d.copy(b,8);b.writeUInt32BE(crc(b.subarray(4,8+d.length)),8+d.length);return b}
 const cab=Buffer.alloc(13);cab.writeUInt32BE(w,0);cab.writeUInt32BE(h,4);cab.set([8,2,0,0,0],8)
 const crudo=Buffer.alloc(h*(w*3+1));for(let y=0;y<h;y++)px.copy(crudo,y*(w*3+1)+1,y*w*3,(y+1)*w*3)
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),trozo('IHDR',cab),trozo('IDAT',deflateSync(crudo,{level:6})),trozo('IEND',Buffer.alloc(0))])
}
